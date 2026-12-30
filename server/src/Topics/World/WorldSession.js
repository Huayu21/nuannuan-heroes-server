export class WorldSession {
    constructor(sn) {
        this.sn = sn;
        this.worldSocket = null;
        this.worldWriter = null;
        this.worldLegHandles = null;
        this.charHandles = null;
        // unix ms the running stretch in the world began (online with a char picked), null = not in the world
        this.inWorldSinceMs = null;
        this.resetWorldLogin();
    }

    resetWorldLogin() {
        this.charId = null;
        // the equipmentSetTabs order as the client's .NET Dictionary holds it (EquipmentSetState); made again at every
        // world load
        this.equipmentSetState = null;
        this.secwinPassed = false;
        this.secwinFailCount = 0;
        this.villageZoneId = null;
        this.previousWorldRequestWasArrival = false;
        // true from a town arrival's guild dialog list until the next quick slot refresh ask or channel change
        this.isTownArrivalAsked = false;
        // false from the departure to a fight until the client reports the village entered again (world C5B49D87): a poll in
        // between comes from a client still loading the village, which drops a snapshot sent then
        this.villageViewLoaded = true;
        // per village entry (reset at every channel enter): whether the client reported the village entered (world C5B49D87),
        // and the location whose register snapshot waits for that report (null = none waits)
        this.isVillageEntryReported = false;
        this.pendingVillageSnapshotLocation = null;
        this.answeredOnce = new Set();
        this.isShopCatalogSent = false;
        this.expedition = null;
        this.expeditionBoardingCount = 0;
        // true from a party's 832 until the client arrives in the village: its reload requests belong to the party flow
        this.isReloadingAfterPartyMove = false;
        this.npcTalk = WorldSession.newNpcTalk();
        // the time of the last world login (539 online seconds = now - this)
        this.loggedInAtMs = null;
        // true from the wallet a create, delete or cancel pushes after its roster until the client's next wallet probe, which then gets no second wallet
        this.isWalletSentByRoster = false;
        // true after the session's first shop catalog ask took the category tree; later asks get the death state + wallet
        this.isShopTreeSent = false;
        // the char's last bath in a hot spring powder (553): { channel_no, town_no, powder_item_class_key, owner_name, bathed_at unix ms }, null = none
        this.hotSpringBath = null;
        // the level potion used this login: { itemId, applyCount }, null = none
        this.levelPotion = null;
        // the guild a char joined this login, its connect not yet answered with the join's flush; null = none
        this.guildJoinPendingId = null;
        this.isWaitingToSendChannelAfterPick = false;
        // unix ms of the last outfit slot select (the dress room cooldown), null = none this login
        this.outfitSelectedAtMs = null;
        // the item-bound quick-slot rows of the session (381's table): slot -> { uid, key }, the binds and moves of this login
        this.quickSlotItemRows = new Map();
        // the units the world lane carries into a fight: ship.pet { petUid, petName, infoId, level, exp, hunger,
        // stats, skillRows, state present/recalled, summonCount }, ship.mate { mateUid, mateId, state operating/stopped }
        this.shipPet = null;
        this.shipMate = null;
        // true from the select gacha window open until its first voucher list ask (answered with the voucher states)
        this.isSelectGachaStatesDue = false;
        // the gold market's rows of the seller's gold after a sell posting, sent before the next table (null = none), and whether a buy
        // waits for the mailbox and the wallet after the next table
        this.goldMarketSoldRows = null;
        this.isGoldMarketBought = false;
        // the sender's changed item rows of the last mail sent, { rows, usedUpItemIds }, sent at the client's send completion (null = none)
        this.sentMailDebit = null;
        // the temporary exchange's listings of the last search (ExchangeReflect.listingsOf) by listing id text, and the next id to give
        this.exchangeListings = new Map();
        this.nextExchangeListingId = 1n;
        // the dress cart's index of each stored row this login (DressCart.freshIndices on the first cart ask), null = not asked yet
        this.dressCartIndices = null;
        // the gem a bracelet gem change replaced, by bracelet uid text, kept for its rollback (1555) this login
        this.gemRollbacks = new Map();
        // the item tuning (refining) session open this login: { sessionUid, targetUid }, null = none
        this.itemTuning = null;
        this.guildHouseVisit = null;
        this.isBattleReadyPetListSent = false;
        this.isEnhancePointsSentAtBattleEnd = false;
    }

    // per world load: 946 counter (valueU32 of the first 946 after a world load = 1), the open dialog, first greeting done
    // tutorialStoryline: the storyline whose dialog last started a UI tutorial; tutorialResend: { storylineKey, remaining } the
    // tutorial-guide board re-sends after a UI tutorial finished; signedOrderByBuilding: the signed boards of each building as last sent
    static newNpcTalk() {
        return { dialogCount: 0, dialog: null, greeted: false, tutorialStoryline: null, tutorialResend: null, signedOrderByBuilding: new Map() };
    }

    get onExpedition() {
        return this.expedition !== null;
    }

    setCharacter(charId) {
        this.charId = charId;
        this.guildHouseVisit = null;
        this.dressCartIndices = null;
        this.villageZoneId = null;
        this.previousWorldRequestWasArrival = false;
        this.isTownArrivalAsked = false;
        this.isBattleReadyPetListSent = false;
        this.isEnhancePointsSentAtBattleEnd = false;
    }

    startVillageEntry() {
        this.isVillageEntryReported = false;
        this.pendingVillageSnapshotLocation = null;
    }

    // the client reports the village entered
    villageEntered() {
        this.villageViewLoaded = true;
        this.isVillageEntryReported = true;
    }

    // the register snapshot of this village entry waits for the client's village entered report
    holdVillageSnapshot(location) {
        this.pendingVillageSnapshotLocation = location;
    }

    clearPendingVillageSnapshot() {
        this.pendingVillageSnapshotLocation = null;
    }

    // the departure to a fight: the village is out of view until the client reports it entered again
    boardExpedition(expedition) {
        this.expedition = expedition;
        this.expeditionBoardingCount += 1;
        this.villageViewLoaded = false;
    }

    enterStage(stage) {
        this.expedition = { ...this.expedition, stage };
    }

    // the Hero's Path step the battle reached: { season, reachedIndex, departureLevel, lastStepAt }
    heroPathReached(heroPath) {
        this.expedition = { ...this.expedition, heroPath };
    }

    // the Hero's Path ship the char boarded: { slot, key, departedAt unix ms }
    heroPathBoarded(boarding) {
        this.expedition = { ...this.expedition, heroPathBoarding: boarding, isHeroPathFirstZoneLoaded: false };
    }

    // the battle given up and how (BattleService.ABANDON_FORM): the close asks that follow answer by it
    abandonedAs(form) {
        this.expedition = { ...this.expedition, abandonForm: form };
    }

    // the pet summoned in the battle: { petId, summonedAt unix ms }, null = recalled
    petSummonedInBattle(petSummon) {
        this.expedition = { ...this.expedition, petSummon };
    }

    // the bless rolls of the battle's ready, paid at its win
    blessBonusesRolled(bonuses) {
        this.expedition = { ...this.expedition, blessBonuses: bonuses };
    }

    blessStonesUsed() {
        this.expedition = { ...this.expedition, blessTokensToUse: [] };
    }

    // the solo fight load 2 is answered: the rest of it answers the client's next zone change notification
    fightLoad2Answered() {
        this.expedition = { ...this.expedition, isFightLoad2ZoneChangeAwaited: true };
    }

    fightLoad2ZoneChangeAnswered() {
        this.expedition = { ...this.expedition, isFightLoad2ZoneChangeAwaited: false };
    }

    // a Hero's Path season battle's first zone loaded: its later zone changes are sector changes
    heroPathFirstZoneLoaded() {
        this.expedition = { ...this.expedition, isHeroPathFirstZoneLoaded: true };
    }

    // a party back to dock lives on under a new id
    backToDock(stage) {
        if (this.expedition !== null) this.enterStage(stage);
    }

    endExpedition() {
        this.expedition = null;
        this.isReloadingAfterPartyMove = false;
    }

    // a party's 832 moved the char to the village
    movedByParty() {
        this.isReloadingAfterPartyMove = true;
    }

    arrivedAfterPartyMove() {
        this.isReloadingAfterPartyMove = false;
    }

    openNpcDialog(dialog, isGreeted) {
        this.npcTalk.greeted ||= isGreeted;
        this.npcTalk.dialog = dialog;
    }

    battleReadyPetListSent() {
        this.isBattleReadyPetListSent = true;
    }

    enhancePointsSentAtBattleEnd() {
        this.isEnhancePointsSentAtBattleEnd = true;
    }

    secondPasswordTried(isPassed) {
        this.secwinPassed = isPassed;
        if (!isPassed) this.secwinFailCount += 1;
    }
}
