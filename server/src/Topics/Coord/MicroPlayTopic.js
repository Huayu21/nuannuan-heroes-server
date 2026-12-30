/*
 * MicroPlay coordination state of the party legs on :27005 (runtime only, never written).
 *   party    : { partyId, serviceKey }   serviceKey "party:<partyId>" (a ship's party) | "solo:<n>" (a solo boarding's party, a leg's party of one)
 *   tickets  : "ticket:secret" -> { party, owner }   minted with each 855 (a party's, or a solo boarding's party of one); owner = { kind: "player", charId, ownerId,
 *              ownerSn } | { kind: "userDs", ownerId, ownerSn }
 *   services : serviceKey -> { serviceId, entities [entity] in join order, entityById }   one service per ship (the ship room and its battle)
 *   entity   : { entityId, socket, party, owner, announced, mirrorPushed, probeClockPair, mirrorAddress }
 *              mirrorAddress = { address, port } its UDP socket as the mirror saw its probe, null before
 *   pairs    : "low:high" entity ids -> { token, weights [f64, f64], endpointPairs Map entityId -> 12B, routeAgreed }
 *              token and weights go to both ends in their announces of each other
 * Entity ids: the first id is 0x2500; ids are handed out 3 apart so that id - 1 (the service of a ship's first
 * entity) and id - 2 (the announce companion id) never meet another id.
 * Tickets count up from the first party ticket 0x1B90.
 */
export class MicroPlayTopic {
    static FIRST_ENTITY_ID = 0x2500;
    static ENTITY_ID_STEP = 3;
    static FIRST_TICKET = 0x1b90;
    static UNBOUND_OWNER = Object.freeze({ kind: "player", charId: null, ownerId: 0n, ownerSn: 0 });

    // a player's legs are owned by 08 + its 7-byte character id and its sn
    static playerOwner(charId, sn) {
        return { kind: "player", charId, ownerId: BigInt(`0x08${charId}`), ownerSn: Number(sn) };
    }

    constructor() {
        this._tickets = new Map();
        this._partyTicketKeysByPartyId = new Map();
        this._soloTicketKeysBySn = new Map();
        this._partyByPartyId = new Map();
        this._services = new Map();
        this._entityBySocket = new Map();
        this._pairs = new Map();
        this._pairKeysByEntityId = new Map();
        this._nextEntityId = MicroPlayTopic.FIRST_ENTITY_ID;
        this._nextTicket = MicroPlayTopic.FIRST_TICKET;
        this._nextSoloServiceNo = 1;
    }

    _shipParty(partyId) {
        const partyKey = String(partyId);
        if (!this._partyByPartyId.has(partyKey)) this._partyByPartyId.set(partyKey, { partyId, serviceKey: `party:${partyKey}` });
        return this._partyByPartyId.get(partyKey);
    }

    // a solo boarding's party: a service of its own leg only
    soloParty(partyId) {
        const serviceKey = `solo:${this._nextSoloServiceNo}`;
        this._nextSoloServiceNo += 1;
        return { partyId, serviceKey };
    }

    // ticketSecret = the caller's random u32 (855 connectWord40)
    mintPartyTicket(partyId, owner, ticketSecret) {
        const minted = this._mintTicket(this._shipParty(partyId), owner, ticketSecret);
        MicroPlayTopic._addToIndex(this._partyTicketKeysByPartyId, String(partyId), minted.key);
        return minted.ticket;
    }

    mintSoloTicket(partyId, owner, ticketSecret) {
        const minted = this._mintTicket(this.soloParty(partyId), owner, ticketSecret);
        MicroPlayTopic._addToIndex(this._soloTicketKeysBySn, owner.ownerSn, minted.key);
        return minted.ticket;
    }

    _mintTicket(party, owner, ticketSecret) {
        const ticket = this._nextTicket;
        this._nextTicket = (this._nextTicket + 1) >>> 0;
        const key = `${ticket}:${ticketSecret >>> 0}`;
        this._tickets.set(key, { party, owner });
        return { key, ticket: { ticket, ticketSecret: ticketSecret >>> 0 } };
    }

    static _addToIndex(index, indexKey, member) {
        if (!index.has(indexKey)) index.set(indexKey, new Set());
        index.get(indexKey).add(member);
    }

    // the solo tickets of an sn (dropped on settlement, abandon and logout)
    forgetSoloTickets(sn) {
        const keys = this._soloTicketKeysBySn.get(Number(sn));
        if (keys === undefined) return;
        this._soloTicketKeysBySn.delete(Number(sn));
        for (const key of keys) this._tickets.delete(key);
    }

    ticketOf(ticket, ticketSecret) {
        return this._tickets.get(`${ticket}:${ticketSecret}`) ?? null;
    }

    // the leg's entity, created at the accept (its id goes out in the establish); joining the service = being announced
    createEntity(socket, { party, owner }) {
        const entityId = this._nextEntityId;
        this._nextEntityId += MicroPlayTopic.ENTITY_ID_STEP;
        const entity = { entityId, socket, party, owner, announced: false, mirrorPushed: false, probeClockPair: null, mirrorAddress: null };
        this._entityBySocket.set(socket, entity);
        return entity;
    }

    entityOfSocket(socket) {
        return this._entityBySocket.get(socket) ?? null;
    }

    // the entity whose probe start carried this 16B pair
    entityOfProbe(clockPair) {
        for (const entity of this._entityBySocket.values()) if (entity.probeClockPair !== null && entity.probeClockPair.equals(clockPair)) return entity;
        return null;
    }

    entityOfMirrorAddress(address, port) {
        for (const entity of this._entityBySocket.values()) if (entity.mirrorAddress !== null && entity.mirrorAddress.address === address && entity.mirrorAddress.port === port) return entity;
        return null;
    }

    // a ship's service id = its first entity id - 1
    serviceOf(party, firstEntityId) {
        if (!this._services.has(party.serviceKey)) this._services.set(party.serviceKey, { serviceId: firstEntityId - 1, entities: [], entityById: new Map() });
        return this._services.get(party.serviceKey);
    }

    existingService(party) {
        return this._services.get(party.serviceKey) ?? null;
    }

    announce(entity) {
        const service = this.serviceOf(entity.party, entity.entityId);
        const others = service.entities.slice();
        service.entities.push(entity);
        service.entityById.set(entity.entityId, entity);
        entity.announced = true;
        return { service, others };
    }

    peer(entity, peerId) {
        return this.existingService(entity.party)?.entityById.get(peerId) ?? null;
    }

    // token, weights = the caller's random u32 and two random units for a new pair
    pair(entityIdA, entityIdB, token, weights) {
        const key = entityIdA < entityIdB ? `${entityIdA}:${entityIdB}` : `${entityIdB}:${entityIdA}`;
        if (!this._pairs.has(key)) {
            this._pairs.set(key, { token: token >>> 0, weights, endpointPairs: new Map(), routeAgreed: false });
            MicroPlayTopic._addToIndex(this._pairKeysByEntityId, entityIdA, key);
            MicroPlayTopic._addToIndex(this._pairKeysByEntityId, entityIdB, key);
        }
        return this._pairs.get(key);
    }

    // removes the socket's entity; returns { entity, remaining } or null
    leave(socket) {
        const entity = this._entityBySocket.get(socket);
        if (entity === undefined) return null;
        this._entityBySocket.delete(socket);
        const service = this._services.get(entity.party.serviceKey);
        if (service === undefined) return { entity, remaining: [] };
        service.entities = service.entities.filter((candidate) => candidate !== entity);
        if (service.entityById.get(entity.entityId) === entity) service.entityById.delete(entity.entityId);
        this._forgetPairsOf(entity.entityId);
        if (service.entities.length === 0) this._services.delete(entity.party.serviceKey);
        return { entity, remaining: service.entities.slice() };
    }

    _forgetPairsOf(entityId) {
        const keys = this._pairKeysByEntityId.get(entityId);
        if (keys === undefined) return;
        this._pairKeysByEntityId.delete(entityId);
        for (const key of keys) {
            this._pairs.delete(key);
            for (const pairedId of key.split(":").map(Number)) this._forgetPairKey(pairedId, key);
        }
    }

    _forgetPairKey(entityId, key) {
        const keys = this._pairKeysByEntityId.get(entityId);
        if (keys === undefined) return;
        keys.delete(key);
        if (keys.size === 0) this._pairKeysByEntityId.delete(entityId);
    }

    renumberParty(partyId, newPartyId) {
        const party = this._partyByPartyId.get(String(partyId));
        if (party === undefined) return;
        this._partyByPartyId.delete(String(partyId));
        const service = this._services.get(party.serviceKey);
        this._services.delete(party.serviceKey);
        party.partyId = newPartyId;
        party.serviceKey = `party:${newPartyId}`;
        this._partyByPartyId.set(String(newPartyId), party);
        if (service !== undefined) this._services.set(party.serviceKey, service);
    }

    // tickets of a party that is gone or renumbered are dropped with it
    forgetParty(partyId) {
        const keys = this._partyTicketKeysByPartyId.get(String(partyId));
        this._partyTicketKeysByPartyId.delete(String(partyId));
        if (keys !== undefined) for (const key of keys) this._tickets.delete(key);
        this._partyByPartyId.delete(String(partyId));
    }
}
