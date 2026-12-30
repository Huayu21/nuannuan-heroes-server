import { Tag } from "./Tag.js";

// (the state of a placed object)
export class ObjectState extends Tag {
    static GUID = "FA71CBDD19843AB2B389A2BD6C79D137";
    static PRESENT = 1;
    static NOT_FRESH = Object.freeze({ JUST_PLACED: 0, UPDATE: 1 });

    /**
     * @param {number} tag the packet's wire code
     * @param {{ ownerCharId: string, objectId: string, state: object }} object PlacedObjectTopic entry
     * @param {number} notFresh NOT_FRESH
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, object, notFresh) {
        const { state } = object;
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u64(BigInt(object.ownerCharId)),
            this._f32(state.x),
            this._f32(state.y),
            this._f32(state.z),
            this._f32(state.pitch),
            this._f32(state.roll),
            this._f32(state.yaw),
            this._str(state.itemClass),
            this._u8(state.occupied),
            this._f32(state.scale),
            this._u8(state.modelIndex),
            this._u32(state.action),
            this._u8(state.actionActive),
            this._u8(notFresh),
            this._u64(BigInt(object.objectId)),
        ]));
    }
}
