import { TCPController } from "../TCPController.js";
import { VillageWire } from "../../../Models/Wires/VillageWire.js";
import { SocialRequests } from "../../../Models/Social/SocialRequests.js";

export class VillageTCPController extends TCPController {
    static REQUEST_HANDLERS = new Map([
        [VillageWire.TOKEN.REGISTER, "_onRegisterAsync"],
        [VillageWire.TOKEN.POLL, "_onPollAsync"],
        [VillageWire.TOKEN.MOTION, "_onMotionAsync"],
        [SocialRequests.TOKEN.SAY, "_onSayAsync"],
        [SocialRequests.TOKEN.EMOTION_TEXT, "_onEmotionTextAsync"],
        [SocialRequests.TOKEN.VOICE, "_onVoiceAsync"],
        [SocialRequests.TOKEN.OBJECT_ACTION, "_onObjectActionAsync"],
    ]);

    constructor({ logger, villageTopic, worldService }) {
        super({ logger });
        this._villageTopic = villageTopic;
        this._worldService = worldService;
        this._lastMotionKeys = new WeakMap();
    }

    onConnect(socket) {
        super.onConnect(socket);
        this._villageTopic.connectVillage(socket);
        this.keepOnClose(socket, () => this._worldService.pushVillageClosedAsync(socket));
        this._villageTopic.fireVillageTask(socket, () => this._worldService.pushConnectAsync(socket));
    }

    onData(socket, data) {
        super.onData(socket, data);
        let bodies;
        try {
            bodies = this._villageTopic.acceptVillageData(socket, data);
        } catch (error) {
            this._logger.logError("village c2s decode failed", error, data);
            return;
        }
        for (const body of bodies) this._villageTopic.fireVillageTask(socket, () => this._dispatchAsync(socket, body), body);
    }

    _logMotionChange(socket, pose) {
        const key = pose.subarray(32).toString("hex");
        if (this._lastMotionKeys.get(socket) === key) return;
        this._lastMotionKeys.set(socket, key);
        this._logger.debug(`village <- motion motionA=${pose.readUInt16BE(36)} motionB=${pose.readUInt16BE(38)} f32=${pose.readFloatBE(40)} word=0x${pose.readUInt32BE(44).toString(16)}, pose ${pose.toString("hex")}`);
    }

    async _dispatchAsync(socket, body) {
        const handlerName = VillageTCPController.REQUEST_HANDLERS.get(VillageWire.requestToken(body));
        if (handlerName !== undefined) return await this[handlerName].call(this, socket, body);
        return this._logger.debug(`village <- ${VillageWire.requestToken(body)}:${body.length}B -> no answer, body ${body.subarray(16, 272).toString("hex")}`);
    }

    async _onRegisterAsync(socket, body) {
        if (body.length === VillageWire.REGISTER_LENGTH) return await this._worldService.pushRegisterAsync(socket, VillageWire.registerCharId(body));
        return await this._worldService.bindRegisterAsync(socket, VillageWire.registerCharId(body));
    }

    async _onPollAsync(socket, body) {
        if (VillageWire.isLeavePoll(body)) return await this._worldService.pushLeavePollAsync(socket);
        const { fileId, cell } = VillageWire.pollPartition(body);
        return await this._worldService.pushPollAsync(socket, fileId, cell);
    }

    async _onMotionAsync(socket, body) {
        const pose = VillageWire.motionPose2(body);
        this._logMotionChange(socket, pose);
        return await this._worldService.pushMotionAsync(socket, pose);
    }

    async _onSayAsync(socket, body) {
        const { message, sayWord } = SocialRequests.say2(body);
        this._logger.debug(`village <- say message=${JSON.stringify(message)} sayWord=0x${sayWord.toString(16)}, body ${body.subarray(16).toString("hex")}`);
        return await this._worldService.pushSayAsync(socket, message, sayWord);
    }

    async _onEmotionTextAsync(socket, body) {
        const text = SocialRequests.emotionText2(body);
        this._logger.debug(`village <- emotion text text=${JSON.stringify(text)}, body ${body.subarray(16).toString("hex")}`);
        return await this._worldService.pushEmotionTextAsync(socket, text);
    }

    async _onVoiceAsync(socket, body) {
        const voice = SocialRequests.voice2(body);
        this._logger.debug(`village <- voice voice=${JSON.stringify(voice)}, body ${body.subarray(16).toString("hex")}`);
        return await this._worldService.pushVoiceAsync(socket, voice);
    }

    async _onObjectActionAsync(socket, body) {
        const { objectId, action, actionActive } = SocialRequests.objectAction2(body);
        this._logger.debug(`village <- object action objectId=${objectId} action=${action} actionActive=${actionActive}, body ${body.subarray(16).toString("hex")}`);
        return await this._worldService.pushObjectActionAsync(socket, objectId, action, actionActive);
    }
}
