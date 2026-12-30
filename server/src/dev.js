// Optional: Program awaits startAsync after its loads, and without this file the server starts with no passers-by. It only puts
// chars of the tables into the village.
import { CharHandler } from "./Handlers/CharHandler.js";
import { characterIdHex } from "./Models/Char/Ids.js";

const VILLAGE_LOCATION = "134@t01_partition.dat"; // channel 134, VillageTopic.locationKey

let lang = ""; // the server's language argument


const chatEmoticons = {
    HEROES_CHAT_EMOTICION_COMMAND_AGREE: { en: "+yes", cn: "+同意", tw: "+同意", kr: "+동의" },
    HEROES_CHAT_EMOTICION_COMMAND_ANGRY: { en: "+mad", cn: "+怒", tw: "+憤怒", kr: "+화남" },
    HEROES_CHAT_EMOTICION_COMMAND_BEST: { en: "+best", cn: "+赞", tw: "+讚", kr: "+짱" },
    HEROES_CHAT_EMOTICION_COMMAND_CALL: { en: "+call", cn: "+通话", tw: "+通話中", kr: "+전화중" },
    HEROES_CHAT_EMOTICION_COMMAND_CALM: { en: "+calm", cn: "+麻木", tw: "+無言", kr: "+덤덤" },
    HEROES_CHAT_EMOTICION_COMMAND_CELEBRATION: { en: "+yay", cn: "+祝贺", tw: "+恭喜", kr: "+축하" },
    HEROES_CHAT_EMOTICION_COMMAND_COFFEE: { en: "+coffee", cn: "+咖啡", tw: "+喝咖啡", kr: "+커피" },
    HEROES_CHAT_EMOTICION_COMMAND_COLD: { en: "+cold", cn: "+寒", tw: "+感冒", kr: "+추워" },
    HEROES_CHAT_EMOTICION_COMMAND_CONFIDENCE: { en: "+cool", cn: "+酷", tw: "+得意", kr: "+자신감" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2021_ANGRY: { en: "+gremmad", cn: "+很生气", tw: "+小鬼生氣", kr: "+뀨화남" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2021_ARGEE: { en: "+gremyes", cn: "+很同意", tw: "+小鬼同意", kr: "+뀨동의" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2021_BAMBOO: { en: "+bamboospear", cn: "+很不开心", tw: "+小鬼出征", kr: "+죽창" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2021_BEST: { en: "+grembest", cn: "+很赞", tw: "+小鬼比讚", kr: "+뀨짱" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2021_CRYING: { en: "+gremcry", cn: "+很哭泣", tw: "+小鬼哭哭", kr: "+뀨울음" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2021_EXCITE: { en: "+excited", cn: "+很开心", tw: "+小鬼興奮", kr: "+신남" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2021_HELLO: { en: "+gremhello", cn: "+很再见", tw: "+小鬼哈囉", kr: "+뀨안녕" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2021_LATTE: { en: "+inmyday", cn: "+拿铁", tw: "+小鬼擺老", kr: "+라떼" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2021_REJECTION: { en: "+gremno", cn: "+很拒绝", tw: "+小鬼拒絕", kr: "+뀨거부" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2021_SURPRISE: { en: "+gremwow", cn: "+很惊喜", tw: "+小鬼驚訝", kr: "+뀨놀람" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2022_ANGRY: { en: "+chiefmad", cn: "+很怒", tw: "+酋長憤怒", kr: "+칲화남" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2022_ARGEE: { en: "+chiefagree", cn: "+很愿意", tw: "+酋長同意", kr: "+칲동의" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2022_BEST: { en: "+chiefbest", cn: "+很称扬", tw: "+酋長比讚", kr: "+칲짱" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2022_CELEBRATION: { en: "+chiefhappy", cn: "+很祝贺", tw: "+酋長恭喜", kr: "+칲축하" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2022_CRYING: { en: "+chiefcry", cn: "+很沮丧", tw: "+酋長大哭", kr: "+칲울음" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2022_GLARE: { en: "+chiefeager", cn: "+很闪烁", tw: "+酋長瞪眼", kr: "+칲반짝" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2022_HELLO: { en: "+chiefhello", cn: "+很你好", tw: "+酋長打招呼", kr: "+칲안녕" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2022_QUESTION: { en: "+chiefidk", cn: "+很不知道", tw: "+酋長疑問", kr: "+칲몰라" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2022_STOP: { en: "+chiefstop", cn: "+很停止", tw: "+酋長停止", kr: "+칲멈춰" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2022_TIRED: { en: "+chiefsleepy", cn: "+很困", tw: "+酋長疲倦", kr: "+칲졸림" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2023_AGREE: { en: "+meowyes", cn: "+喵同意", tw: "+喵同意", kr: "+냥동의" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2023_ANGRY: { en: "+meowmad", cn: "+喵气气", tw: "+喵憤怒", kr: "+냥화남" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2023_BEST: { en: "+meowbest", cn: "+喵棒", tw: "+喵讚", kr: "+냥짱" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2023_CRYING: { en: "+meowcry", cn: "+喵哭哭", tw: "+喵大哭", kr: "+냥울음" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2023_GOOD: { en: "+meowyay", cn: "+喵庆祝", tw: "+喵恭喜", kr: "+냥축하" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2023_HAND: { en: "+meowhand", cn: "+喵招手", tw: "+喵掌", kr: "+냥손" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2023_HEART: { en: "+meowheart", cn: "+喵心", tw: "+喵愛心", kr: "+냥하트" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2023_HELLO: { en: "+meowhello", cn: "+喵好", tw: "+喵打招呼", kr: "+냥안녕" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2023_NO: { en: "+meowno", cn: "+喵拒绝", tw: "+喵拒絕", kr: "+냥거부" },
    HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2023_NYAM: { en: "+meowslurp", cn: "+喵呲溜", tw: "+喵流口水", kr: "+냥츄릅" },
    HEROES_CHAT_EMOTICION_COMMAND_CRYING: { en: "+cry", cn: "+哭", tw: "+大哭", kr: "+울음" },
    HEROES_CHAT_EMOTICION_COMMAND_DISAPPOINT: { en: "+sad", cn: "+失望", tw: "+錯愕", kr: "+실망" },
    HEROES_CHAT_EMOTICION_COMMAND_DIZZY: { en: "+dizzy", cn: "+晕", tw: "+昏迷", kr: "+빙글" },
    HEROES_CHAT_EMOTICION_COMMAND_DRUNK: { en: "+drunk", cn: "+喝醉", tw: "+喝醉", kr: "+취함" },
    HEROES_CHAT_EMOTICION_COMMAND_FIGHTING: { en: "+fight", cn: "+加油", tw: "+加油", kr: "+화이팅" },
    HEROES_CHAT_EMOTICION_COMMAND_HEART: { en: "+heart", cn: "+心", tw: "+愛心", kr: "+하트" },
    HEROES_CHAT_EMOTICION_COMMAND_HELLO: { en: "+hello", cn: "+你好", tw: "+打招呼", kr: "+안녕" },
    HEROES_CHAT_EMOTICION_COMMAND_HH: { en: "+haha", cn: "+呵呵", tw: "+呵呵", kr: "+흐흐" },
    HEROES_CHAT_EMOTICION_COMMAND_JOY: { en: "+joy", cn: "+开心", tw: "+大笑", kr: "+기쁨" },
    HEROES_CHAT_EMOTICION_COMMAND_KISS: { en: "+kiss", cn: "+亲亲", tw: "+親一個", kr: "+뽀뽀" },
    HEROES_CHAT_EMOTICION_COMMAND_LOVE: { en: "+love", cn: "+爱", tw: "+心動", kr: "+사랑" },
    HEROES_CHAT_EMOTICION_COMMAND_MERONG: { en: "+tongue", cn: "+顽皮", tw: "+吐舌頭", kr: "+메롱" },
    HEROES_CHAT_EMOTICION_COMMAND_PAIN: { en: "+pain", cn: "+生病", tw: "+發燒", kr: "+아픔" },
    HEROES_CHAT_EMOTICION_COMMAND_QUIET: { en: "+quiet", cn: "+嘘", tw: "+噓", kr: "+쉿" },
    HEROES_CHAT_EMOTICION_COMMAND_REJECTION: { en: "+no", cn: "+拒绝", tw: "+拒絕", kr: "+거부" },
    HEROES_CHAT_EMOTICION_COMMAND_SHY: { en: "+shy", cn: "+害羞", tw: "+害羞", kr: "+부끄" },
    HEROES_CHAT_EMOTICION_COMMAND_SIGH: { en: "+sigh", cn: "+叹气", tw: "+嘆氣", kr: "+한숨" },
    HEROES_CHAT_EMOTICION_COMMAND_SLEEPY: { en: "+sleepy", cn: "+困", tw: "+想睡覺", kr: "+졸림" },
    HEROES_CHAT_EMOTICION_COMMAND_SMILE: { en: "+smile", cn: "+微笑", tw: "+笑臉", kr: "+웃음" },
    HEROES_CHAT_EMOTICION_COMMAND_SURPRISE: { en: "+wow", cn: "+吓", tw: "+驚訝", kr: "+놀람" },
    HEROES_CHAT_EMOTICION_COMMAND_SWEAT: { en: "+sweat", cn: "+汗", tw: "+汗", kr: "+땀" },
    HEROES_CHAT_EMOTICION_COMMAND_WINK: { en: "+wink", cn: "+秋波", tw: "+眨眼睛", kr: "+윙크" },
};

// #901's lines: on approach, and answering a whisper
const lines901 = {
    tw: {
        near: ["滾", "走開", "離我遠一點"],
        whisper: ["閉嘴", "滾", "不要跟我說話"],
    },
    en: {
        near: ["Get lost", "Go away", "Stay away from me"],
        whisper: ["Shut up", "Get lost", "Stop talking to me"],
    },
    cn: {
        near: ["滚", "走开", "离我远一点"],
        whisper: ["闭嘴", "滚", "不要跟我说话"],
    },
    kr: {
        near: ["꺼져", "저리 가", "나한테서 떨어져"],
        whisper: ["닥쳐", "꺼져", "말 걸지 마"],
    },
};

// #903's lines: on approach, and answering a whisper (the trailing emoticons are the chat commands)
const lines903 = {
    tw: {
        near: [
            `不...不要...不要看我${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_SHY.tw} 不要看人家的裝備...`,
            `呀呀...好...好舒服呀${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_HEART.tw}`,
            `呀呀...身體好熱${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_PAIN.tw} 可以跟我悄悄話`,
        ],
        whisper: [
            `看看我下面塞了什麼${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_SHY.tw}`,
            `不准拍照打卡上傳喔${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2021_EXCITE.tw}`,
            `人家的捏捏被改造的好大阿${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2023_HEART.tw}`,
        ],
    },
    en: {
        near: [
            `don't...don't look at me${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_SHY.en}`,
            `feels...so good${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_HEART.en}`,
            `burning up${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_PAIN.en} Whisper me`,
        ],
        whisper: [
            `Look what I've tucked in down there${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_SHY.en}`,
            `No photos or uploads, okay${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2021_EXCITE.en}`,
            `${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2023_HEART.en}so big`,
        ],
    },
    cn: {
        near: [
            `不...不要...不要看我${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_SHY.cn} 不要看人家的装备...`,
            `呀呀...好...好舒服呀${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_HEART.cn}`,
            `呀呀...身体好热${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_PAIN.cn} 可以跟我悄悄话`,
        ],
        whisper: [
            `看看我下面塞了什么${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_SHY.cn}`,
            `不准拍照打卡上传喔${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2021_EXCITE.cn}`,
            `人家的捏捏被改造的好大啊${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2023_HEART.cn}`,
        ],
    },
    kr: {
        near: [
            `아...아니...보지 마${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_SHY.kr} 내 장비 보지 마...`,
            `아아...너무...기분 좋아${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_HEART.kr}`,
            `아아...몸이 뜨거워${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_PAIN.kr} 귓속말 해줘`,
        ],
        whisper: [
            `내 밑에 뭘 넣어놨는지 봐${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_SHY.kr}`,
            `사진 찍어서 올리면 안 돼${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2021_EXCITE.kr}`,
            `내 거 개조돼서 엄청 커졌어${chatEmoticons.HEROES_CHAT_EMOTICION_COMMAND_CONTEST_KOKR_2023_HEART.kr}`,
        ],
    },
};

/** @param {string[]} options @returns {string | null} one of them at random, null = none */
export function getRand(options) {
    return options.length === 0 ? null : options[Math.floor(Math.random() * options.length)];
}

// the 48 pose bytes of a pose: position, vector, two f32, yaw, motion A, motion B, f32, u32
function poseOf(x, y, z, yaw, motionA, motionB, word) {
    const pose = Buffer.alloc(48);
    pose.writeFloatBE(x, 0);
    pose.writeFloatBE(y, 4);
    pose.writeFloatBE(z, 8);
    pose.writeFloatBE(yaw, 32);
    pose.writeUInt16BE(motionA, 36);
    pose.writeUInt16BE(motionB, 38);
    pose.writeUInt32BE(word, 44);
    return pose;
}


export class DevBot901 {
    static CHAR_ID = 0x0800000000000385n; // Daoeepe
    static NEAR_DISTANCE = 20;
    static REPEAT_MS = 10000;

    /** @param {{ villageTopic: object, gmService: object, now: () => number }} deps */
    constructor({ villageTopic, gmService, now }) {
        this._villageTopic = villageTopic;
        this._gmService = gmService;
        this._now = now;
        this.state = { isKickedOut: false, lastSaidAt: null };
    }

    /** its channel while it stands as a passer-by; null once the real account logged in and kicked it out, and from then on @returns {string | null} */
    channel() {
        if (this.state.isKickedOut) return null;
        const member = this._villageTopic.member(characterIdHex(DevBot901.CHAR_ID));
        if (member?.isPasserBy !== true || member.location === null) {
            this.state.isKickedOut = true;
            return null;
        }
        return member.location.split("@")[0];
    }

    /** @param {{ charId: string, x: number, y: number }[]} members every member of its channel, itself included */
    async checkNearAsync(members) {
        const channel = this.channel();
        const self = members.find(member => member.charId === characterIdHex(DevBot901.CHAR_ID));
        if (channel === null || self === undefined) return;
        // distance = trunc((|dx| + |dy|) / 5)
        const near = members.filter(member => member !== self && Math.trunc((Math.abs(member.x - self.x) + Math.abs(member.y - self.y)) / 5) <= DevBot901.NEAR_DISTANCE);
        const now = this._now();
        if (near.length === 0 || (this.state.lastSaidAt !== null && now - this.state.lastSaidAt <= DevBot901.REPEAT_MS)) return;
        const line = getRand(lines901[lang].near);
        if (line === null) return;
        await this._gmService.sayAsync({ charId: String(DevBot901.CHAR_ID), channel, message: line });
        this.state.lastSaidAt = now;
    }

    /** @param {bigint} fromCharId @param {bigint | null} toCharId @param {string | null} message @returns {Promise<boolean>} true = the bot took it */
    async onWhisperAsync(fromCharId, toCharId, message) {
        if (toCharId !== DevBot901.CHAR_ID || this.channel() === null) return false;
        const line = getRand(lines901[lang].whisper);
        if (line !== null) await this._gmService.whisperAsync({ charId: String(DevBot901.CHAR_ID), targetCharId: String(fromCharId), message: line });
        return true;
    }
}

export class DevBot903 {
    static CHAR_ID = 0x0800000000000387n; // the seed char of account 903
    static NEAR_DISTANCE = 20;
    static REPEAT_MS = 10000;

    /** @param {{ villageTopic: object, gmService: object, now: () => number }} deps */
    constructor({ villageTopic, gmService, now }) {
        this._villageTopic = villageTopic;
        this._gmService = gmService;
        this._now = now;
        this.state = { isKickedOut: false, lastSaidAt: null };
    }

    /** its channel while it stands as a passer-by; null once the real account logged in and kicked it out, and from then on @returns {string | null} */
    channel() {
        if (this.state.isKickedOut) return null;
        const member = this._villageTopic.member(characterIdHex(DevBot903.CHAR_ID));
        if (member?.isPasserBy !== true || member.location === null) {
            this.state.isKickedOut = true;
            return null;
        }
        return member.location.split("@")[0];
    }

    /** @param {{ charId: string, x: number, y: number }[]} members every member of its channel, itself included */
    async checkNearAsync(members) {
        const channel = this.channel();
        const self = members.find(member => member.charId === characterIdHex(DevBot903.CHAR_ID));
        if (channel === null || self === undefined) return;
        // distance = trunc((|dx| + |dy|) / 5)
        const near = members.filter(member => member !== self && Math.trunc((Math.abs(member.x - self.x) + Math.abs(member.y - self.y)) / 5) <= DevBot903.NEAR_DISTANCE);
        const now = this._now();
        if (near.length === 0 || (this.state.lastSaidAt !== null && now - this.state.lastSaidAt <= DevBot903.REPEAT_MS)) return;
        const line = getRand(lines903[lang].near);
        if (line === null) return;
        await this._gmService.sayAsync({ charId: String(DevBot903.CHAR_ID), channel, message: line });
        this.state.lastSaidAt = now;
    }

    /** @param {bigint} fromCharId @param {bigint | null} toCharId @param {string | null} message @returns {Promise<boolean>} true = the bot took it */
    async onWhisperAsync(fromCharId, toCharId, message) {
        if (toCharId !== DevBot903.CHAR_ID || this.channel() === null) return false;
        const line = getRand(lines903[lang].whisper);
        if (line !== null) await this._gmService.whisperAsync({ charId: String(DevBot903.CHAR_ID), targetCharId: String(fromCharId), message: line });
        return true;
    }
}

// #905 stands in town taking craft commissions: the ad over her head, by the server's language, and the required levels of
// the equipment the recipes her commission menu lists make
const CHAR_905_ID = 576460752303424393n;
const craftAd905 = {
    tw: "快來！",
    cn: "快来！",
    en: "Come quick!",
    kr: "빨리 와요!",
};
const TOWN_CRAFT_905_REQUIRED_LEVELS = Object.freeze([120, 125]);

/**
 * the recipes whose made item (ManufactureMaterialInfo Type 0) is equipment (an EquipItemInfo row) of one of the required
 * levels (ItemClassInfo RequiredLevel)
 * @param {object} db3Repo @param {readonly number[]} requiredLevels @returns {Promise<string[]>}
 */
async function equipmentRecipeKeysOfLevelsAsync(db3Repo, requiredLevels) {
    const requiredLevelByItemClass = new Map((await db3Repo.selectItemClassesAsync()).map(row => [row.item_class_key, row.required_level]));
    const equipItemClasses = new Set((await db3Repo.selectEquipItemsAsync()).map(row => row.item_class_key));
    const recipeKeys = (await db3Repo.selectRecipeMadeItemsAsync())
        .filter(made => equipItemClasses.has(made.item_class_key) && requiredLevels.includes(requiredLevelByItemClass.get(made.item_class_key)))
        .map(made => made.recipe_key);
    return [...new Set(recipeKeys)];
}

// chars placed in the village at start: chars.id, location, the pose and, optionally, the object they use. The object's
// item class names the char's own item whose id it takes; every other field is the object as it stands.
const PASSERS_BY = [
    {
        charId: DevBot901.CHAR_ID,
        location: VILLAGE_LOCATION,
        pose: poseOf(83.14808654785156, -417.3484802246094, 5.996551036834717, -60.07612609863281, 31, 9, 0),
    },
    {
        charId: DevBot903.CHAR_ID,
        location: VILLAGE_LOCATION,
        pose: poseOf(279.7994079589844, -590.9190673828125, 1.5142251253128052, -87.0391845703125, 328, 268, 18),
        object: {
            itemClass: "object_create_rider",
            x: 279.7994079589844, y: -590.9190673828125, z: 1.51422119140625,
            pitch: "0x80000000", roll: 0, yaw: -87.03948974609375,
            occupied: 1, scale: 0.9799999594688416, modelIndex: 2, action: 4, actionActive: 0,
        },
    },
    {
        charId: CHAR_905_ID,
        location: VILLAGE_LOCATION,
        pose: poseOf(509.35198974609375, -642.4410400390625, 1.0026702880859375, 324.2510681152344, 122, 8, 10),
    },
    {
        charId: 576460752303424392n,
        location: VILLAGE_LOCATION,
        pose: poseOf(569.6688232421875, -648.5134887695312, 1.0026702880859375, 204.25106811523438, 36, 9, 0),
    },
    {
        charId: 576460752303424395n,
        location: VILLAGE_LOCATION,
        pose: Buffer.from("44059019c42e6da53f805780000000000000000080000000000000000000000042a8808c001a000a0000000000000001", "hex"),
    },
];

const CHECK_MS = 5000;

// the last id each identity sequence has given: new rows continue after it (new players at 1001)

// the dev bots for the services: WorldService hands every whisper to onWhisperAsync (true = a bot took it), the 5 s timer checkNearAsync
export class Dev {
    /** @param {{ bots: object[], villageTopic: object, logger: object }} deps */
    constructor({ bots, villageTopic, logger }) {
        this._bots = bots;
        this._villageTopic = villageTopic;
        this._logger = logger;
    }

    /** @param {bigint} fromCharId @param {bigint | null} toCharId @param {string | null} message @returns {Promise<boolean>} true = a bot took it */
    async onWhisperAsync(fromCharId, toCharId, message) {
        let isTaken = false;
        for (const bot of this._bots) if (await this._guardAsync(bot, () => bot.onWhisperAsync(fromCharId, toCharId, message)) === true) isTaken = true;
        return isTaken;
    }

    async checkNearAsync() {
        for (const bot of this._bots) {
            const channel = bot.channel();
            if (channel !== null) await this._guardAsync(bot, () => bot.checkNearAsync(this._villageTopic.channelMembers(channel)));
        }
    }

    async _guardAsync(bot, runAsync) {
        try {
            return await runAsync();
        } catch (error) {
            this._logger.logError(`dev bot ${bot.constructor.name} failed`, error);
        }
    }
}

export async function startAsync({ worldService, gmService, villageTopic, db3Repo, language, logger }) {
    lang = language;
    const recipeKeys = await equipmentRecipeKeysOfLevelsAsync(db3Repo, TOWN_CRAFT_905_REQUIRED_LEVELS);
    CharHandler.townCraftByCharId.set(CHAR_905_ID, Object.freeze({ adBalloonText: craftAd905[lang], recipeKeys: Object.freeze(recipeKeys) }));
    await worldService.dev2Async(PASSERS_BY);
    const dev = new Dev({ bots: [new DevBot901({ villageTopic, gmService, now: () => Date.now() }), new DevBot903({ villageTopic, gmService, now: () => Date.now() })], villageTopic, logger });
    worldService._dev = dev;
    setInterval(() => dev.checkNearAsync(), CHECK_MS).unref();
}
