export class VillagePlace {
    constructor() {
        // where the character is now: channel of the last village endpoint, partition file id / cell of the last
        // village enter / channel enter (0 = inn, NPC dialog, loading)
        this.channel = null;
        this.credential = null;
        this.partitionId = 0;
        this.cell = 0;
        // the 48 pose bytes of the last village enter (null = none)
        this.pose = null;
    }
}
