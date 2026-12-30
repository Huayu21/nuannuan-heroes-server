import { CharacterRows } from "../Models/Char/CharacterRows.js";
import { TagManager } from "../Models/TagManager.js";
import { HotSpringPour } from "../Models/Village/HotSpringPour.js";
/** @import { HotSpringTopic, HotSpringPowder } from "../Topics/Village/HotSpringTopic.js" */
/** @import { VillageTopic } from "../Topics/Village/VillageTopic.js" */
/** @import { WorldTopic } from "../Topics/World/WorldTopic.js" */
/** @import { HotSpringPotionTable } from "../Repos/Db3/Tables/HotSpringPotionTable.js" */
export class VillageHandler {
    /** a say line of a char to a village location, the sender online or not @param {string | null} location @returns {Promise<number>} the receivers */
    static async sayAsync({ charRepo, userRepo, villageTopic }, charId, location, message, word) {
        const Tag = TagManager.Say;
        const code = TagManager.tagOf(Tag);
        const { char_name } = CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId));
        const family = await userRepo.selectUserFamilyAsync(charId);
        return villageTopic.broadcastToLocation(location, [Tag.serialize(char_name, family, message, word)], String(code));
    }

    /** a whisper line of a char to the receiver's world leg, the sender online or not */
    static async whisperAsync({ charRepo, userRepo, worldTopic }, charId, receiverSn, message, word) {
        const Tag = TagManager.Whisper;
        const code = TagManager.tagOf(Tag);
        const { char_name } = CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId));
        const family = await userRepo.selectUserFamilyAsync(charId);
        worldTopic.pushWorld(receiverSn, [Tag.serialize(char_name, family, message, word)], String(code));
    }

    /** a megaphone line of a char @returns {Promise<{ frames: Buffer[], label: string }>} */
    static async megaphoneLineAsync({ charRepo, userRepo }, charId, isChannel, message, word) {
        const Tag = TagManager.Megaphone;
        const code = TagManager.tagOf(Tag);
        const { char_name } = CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId));
        const family = await userRepo.selectUserFamilyAsync(charId);
        return { frames: [Tag.serialize({ isBlessphone: 0, isChannel, message, word }, char_name, family)], label: String(code) };
    }

    /**
     * the powder takes its spring: a potion of HotSpringPotionInfo.AllAnnounce 1 first gets SystemMessage the town's high-class
     * potion notice to every player in the world, then HotSpringPoured of it goes to every player of the pourer's location
     * @param {{ hotSpringTopic: HotSpringTopic, villageTopic: VillageTopic, worldTopic: WorldTopic }} topics
     * @param {HotSpringPotionTable} potion @param {HotSpringPowder} powder @param {string | null} location the pourer's @param {string} label
     * @returns {number} the players of the location it reached
     */
    static pour({ hotSpringTopic, villageTopic, worldTopic }, potion, powder, location, label) {
        const Tag = TagManager.HotSpringPoured;
        const SystemMessage = TagManager.SystemMessage;
        const code = TagManager.tagOf(Tag);
        hotSpringTopic.pour(powder);
        if (potion.all_announce === HotSpringPour.ALL_ANNOUNCE) {
            const notice = SystemMessage.serialize(HotSpringPour.noticeKeyOf(powder.town_no), [String(powder.channel_no), powder.owner_name, powder.powder_item_class_key], SystemMessage.ANNOUNCE_KIND);
            worldTopic.pushWorldAll([notice], String(TagManager.tagOf(SystemMessage)));
        }
        return villageTopic.broadcastToLocation(location, [Tag.serialize([powder])], `${label} ${code}`);
    }

    /**
     * the frames a leaving member's channel gets: its leave frame, then the removal of the object it had placed
     * @param {object} member @returns {Buffer[]}
     */
    static removalOf(member) {
        const CharLeave = TagManager.CharLeave;
        const ObjectRemoved = TagManager.ObjectRemoved;
        const frames = [CharLeave.serialize(member.charId)];
        if (member.state.object) frames.push(ObjectRemoved.serialize(member.state.object, ObjectRemoved.TAKEN_BACK.LEFT_VIEW));
        return frames;
    }

    /**
     * the sn's character leaves its village channel, if it is in one (idempotent)
     * @param {object} worldTopic @param {object} villageTopic @param {string} sn @returns {boolean} true = it was a member
     */
    static leaveOfSn(worldTopic, villageTopic, sn) {
        const member = villageTopic.memberBySn(sn);
        if (member === null) return false;
        villageTopic.leave(member.charId, VillageHandler.removalOf(member));
        return true;
    }
}
