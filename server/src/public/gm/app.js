const { createApp, computed, onMounted, reactive, ref, toRaw, watch } = Vue;

const API = "/api/gm/";
const isPlainObject = value => value !== null && typeof value === "object" && !Array.isArray(value);
// the JSON fields of an item form, the shapes NewItem takes
const JSON_FIELD_CHECKS = {
    spiritList: (value, field) => Array.isArray(value) && value.length <= field.maxEntries && value.every(entry => isPlainObject(entry) && typeof entry.stat === "string" && Number.isSafeInteger(entry.amount)),
    gemKindList: value => Array.isArray(value) && value.every(entry => isPlainObject(entry) && typeof entry.gem_type === "string" && Number.isSafeInteger(entry.grade)),
    gemStoneList: value => Array.isArray(value) && value.every(entry => isPlainObject(entry) && Number.isSafeInteger(entry.socket_idx) && Number.isSafeInteger(entry.grade)
        && Number.isSafeInteger(entry.gemstone_info_id) && Array.isArray(entry.stats) && entry.stats.every(line => isPlainObject(line) && typeof line.stat === "string" && Number.isSafeInteger(line.amount))),
    statMap: value => isPlainObject(value) && Object.values(value).every(Number.isSafeInteger),
};
const ENCHANT_CHOICE_KEYS = { prefix_slots: "prefixes", suffix_slots: "suffixes" };
const SELECT_INT_KEYS = ["quality", "refine_order"];
const isClearedNumber = value => value === "" || value === null || (typeof value === "number" && Number.isNaN(value));
const JSON_FIELD_TYPES = new Set(Object.keys(JSON_FIELD_CHECKS));
const NON_NEGATIVE_KEYS = new Set(["durability_max", "durability", "color_set_idx", "enhance_level", "prefix_idx", "suffix_idx", "spirit_idx", "quality", "antibind", "ability", "refine_order"]);
const NEW_COLOUR_SET = () => [0, 0, 0, 0, 0];
// a colour set holds 5 colours or 6 (Color6); the sixth added starts as 0
const FORM_COLOURS_PER_SET = 5;
const WIRE_COLOURS_PER_SET = 6;
const ACCOUNT_LIST_LIMIT = 100;
// the GM page enters and shows activity period times in UTC+8
const UTC8_OFFSET_MS = 8 * 3600000;
// "YYYY-MM-DDTHH:MM" (a datetime-local value, UTC+8) -> unix ms = its time as UTC minus 8 hours; null = not a date-time
const unixMsOfUtc8Text = text => {
    const parts = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(text);
    return parts === null ? null : Date.UTC(Number(parts[1]), Number(parts[2]) - 1, Number(parts[3]), Number(parts[4]), Number(parts[5])) - UTC8_OFFSET_MS;
};
// unix ms -> "YYYY-MM-DDTHH:MM" in UTC+8
const utc8InputOf = milliseconds => new Date(milliseconds + UTC8_OFFSET_MS).toISOString().slice(0, 16);
const ITEM_LIST_LIMIT = 100;

const FIELD_LABELS = {
    quantity: "数量", expires_at: "到期时间", durability_max: "最大耐久", durability: "耐久", color_sets: "配色方案", color_set_idx: "当前配色方案",
    enhance_level: "强化等级", prefix_slots: "前缀附魔", prefix_idx: "当前前缀槽", suffix_slots: "后缀附魔", suffix_idx: "当前后缀槽",
    spirit_slots: "精灵石", spirit_idx: "当前精灵石槽", quality: "品质", antibind: "解绑次数", is_restored: "已复原", ability: "能力 ID",
    refine_order: "精炼阶段", refine_stats: "精炼属性", gem_kinds: "宝石孔", gem_stones: "宝石", x: "X", y: "Y", rotation: "旋转", scale: "尺寸",
    surface: "表面", clip: "裁剪", blend: "混合", body_shape_name: "体型名称", skin: "肤色", eye: "瞳色", eyebrow_type: "眉型", eyebrow_color: "眉色",
    face_shininess: "面部光泽", body_shininess: "身体光泽", body_shape: "体型", stored_value: "储存值", look: "外观", hairtone_match: "发色匹配",
    eyebrow_brightness: "眉毛亮度", skin_sss: "皮肤通透度", beard_brightness: "胡须亮度", is_bound: "已绑定",
};
const BASE_PART_LABELS = { body: "身体", hair: "发型", eyebrow: "眉毛", inner: "内衣" };
const BASE_NUMBER_KEYS = ["look", "color_set_idx", "eyebrow_brightness", "face_shininess", "body_shininess", "beard_brightness"];
const BASE_COLOUR_KEYS = ["skin", "skin_sss", "eye"];
const ITEM_NUMBER_KEYS = ["quantity", "durability", "durability_max", "enhance_level", "color_set_idx", "quality", "antibind", "ability", "refine_order", "prefix_idx", "suffix_idx", "spirit_idx", "expires_at"];
const ITEM_BOOL_KEYS = ["is_bound", "is_restored"];
const SLIDER_LABELS = {
    height: "身高", bust: "胸围", fat: "胖瘦", waist: "腰围", waist2: "腰围 2", arm: "手臂", leg: "腿部", shoulder: "肩宽", shoulder2: "肩宽 2", muscle: "肌肉", head: "头部", lower: "下身",
};
// 后端 meta.charGrants 只给出英文 label，这里按 key 显示中文，未收录的 key 回退到后端 label
const CHAR_GRANT_LABELS = { maxSkills: "满职业技能", ownedEmotions: "家具与表情动作", heroPathEnd: "完成引导任务与提示" };
const grantLabel = grant => CHAR_GRANT_LABELS[grant.key] ?? grant.label;
// 后端 itemTemplates.json 的字段说明（field.meaning）为英文，这里按原文映射为中文，未收录的回退原文
const FIELD_MEANING_LABELS = {
    "pieces": "数量（个）",
    "unix ms; default = none. db3 ItemClassInfo.ExpireIn (seconds) gives the usual length of timed classes": "到期时间（Unix 毫秒）；默认无。db3 ItemClassInfo.ExpireIn（秒）给出限时物品的常规时长",
    "maximum durability; follows enhance_level": "最大耐久；随强化等级变化",
    "current durability": "当前耐久",
    "the item's colours; the first three are the visible ones": "物品颜色；前三个为可见颜色",
    "dye presets; COLOR_EX_0..4 seen": "染色预设；已见 COLOR_EX_0..4",
    "set in use": "当前使用的配色方案",
    "+N; 0 = no attribute. enhance_kind follows the table: ENHANCE, or ENHANCE_ACC when the type is in EnhanceAccessoryInfo": "+N；0 = 无属性。enhance_kind 依表决定：ENHANCE，若类型在 EnhanceAccessoryInfo 中则为 ENHANCE_ACC",
    "the EnchantInfo EnchantClass of a prefix enchant per slot; EMPTY = an opened slot without an enchant": "每个槽位前缀附魔的 EnchantInfo EnchantClass；EMPTY = 已开启但未附魔的槽位",
    "prefix slot in use": "当前使用的前缀槽位",
    "the EnchantInfo EnchantClass of a suffix enchant per slot; EMPTY = an opened slot without an enchant": "每个槽位后缀附魔的 EnchantInfo EnchantClass；EMPTY = 已开启但未附魔的槽位",
    "suffix slot in use": "当前使用的后缀槽位",
    "spirit stones: [{ stat, amount (whole number, signed) }]": "精灵石：[{ stat, amount（整数，可正可负） }]",
    "spirit slot in use": "当前使用的精灵石槽位",
    "QualityStatInfo.Quality of the class QualityType": "品质类型（QualityType）的 QualityStatInfo.Quality 值",
    "uses left of the anti-bind": "剩余解绑次数",
    "restored item": "已复原物品",
    "ability id": "能力 ID",
    "refine stage: an ItemTuningInfo Order of the class TuningGroup": "精炼阶段：TuningGroup 类的 ItemTuningInfo Order",
    "refined stat values: { IndependenceType: 0 to IncreaseValueMax } of the class TuningGroup": "精炼属性值：TuningGroup 类的 { IndependenceType: 0 至 IncreaseValueMax }",
    "the stone sockets of the bracelet: [{ gem_type, grade }]": "手镯的宝石孔：[{ gem_type, grade }]",
    "a stone per socket: [{ socket_idx, grade (= the socket grade), gemstone_info_id (GemstoneInfo ID), stats: [{ stat, amount }] }]": "每个宝石孔一颗宝石：[{ socket_idx, grade（= 宝石孔等级）, gemstone_info_id（GemstoneInfo ID）, stats: [{ stat, amount }] }]",
    "paint x": "彩绘 X 坐标",
    "paint y": "彩绘 Y 坐标",
    "rotation": "旋转",
    "size": "尺寸",
    "body painting only": "仅身体彩绘",
    "shape name in the bag": "背包中显示的体型名称",
    "skin colour": "肤色",
    "eye colour": "瞳色",
    "eyebrow look": "眉型外观",
    "eyebrow colour": "眉色",
    "face shine": "面部光泽",
    "body shine": "身体光泽",
    "height, bust (classes that have it) and the class sliders": "身高、胸围（部分职业有）以及职业专属体型参数",
    "clone avatar mark": "克隆时装标记",
    "costume type shown": "显示的时装类型",
    "hair tone": "发色",
    "-1 = none": "-1 = 无",
    "the amount, e.g. AP": "数值，例如 AP",
    "mate_create_*: VALUE seen in db3 recipes (mate_create_hell_lady[VALUE:15]) and read by the client's use router": "mate_create_*：db3 配方中的 VALUE（如 mate_create_hell_lady[VALUE:15]），由客户端使用路由读取",
};
const meaningOf = field => FIELD_MEANING_LABELS[field.meaning] ?? field.meaning;
// 后端报错类型（answer.error）与报错文案（answer.message）为英文，这里在前端译为中文；未匹配到的原样返回
const ERROR_KIND_LABELS = { BadRequestError: "请求无效", ForbiddenError: "禁止访问", NotFoundError: "未找到", ConflictError: "冲突", UnknownError: "未知错误" };
const SERVER_MESSAGE_RULES = [
    [/^limit must be 1 to (\d+)$/, "limit 必须为 1 至 $1"],
    [/^no sn (\d+)$/, "找不到 SN 为 $1 的账号"],
    [/^sn must be 9 digits$/, "SN 必须为 9 位数字"],
    [/^chars must be a list of \{ name, classId \}$/, "chars 必须为 { name, classId } 列表"],
    [/^secondPassword must be digits or empty$/, "二级密码只能为数字或留空"],
    [/^an account with chars needs a second password$/, "账号下已有角色时必须设置二级密码"],
    [/^char name (.+) is given twice \(names ignore case\)$/, "角色名 $1 重复（角色名不区分大小写）"],
    [/^sn (\d+) already exists$/, "SN $1 已存在"],
    [/^a character name is already taken$/, "该角色名已被占用"],
    [/^char name (.+) is taken$/, "角色名 $1 已被占用"],
    [/^familyName must be text$/, "家族名必须为文本"],
    [/^nexonCash must be a whole number from 0 to (\d+)$/, "nPoint 必须为 0 至 $1 的整数"],
    [/^gold2nd must be a whole number from 0 to (\d+)$/, "第二货币必须为 0 至 $1 的整数"],
    [/^charId must be digits$/, "charId 必须为数字"],
    [/^grant must be one of (.+)$/, "grant 必须为以下之一：$1"],
    [/^no char (\d+)$/, "找不到角色 $1"],
    [/^no activity period (\d+)$/, "找不到活动周期 $1"],
    [/^periodId must be digits$/, "periodId 必须为数字"],
    [/^activityKey must be one of (.+)$/, "activityKey 必须为以下之一：$1"],
    [/^db3Id is required: a whole number or null$/, "db3Id 为必填项：整数或 null"],
    [/^a (.+) period needs its db3Id$/, "活动 $1 的周期必须填写 db3Id"],
    [/^a (.+) period has no db3Id: give null$/, "活动 $1 的周期没有 db3Id：请填 null"],
    [/^startedAt, endedAt and rewardEndedAt must be unix ms$/, "开始时间、结束时间和奖励截止时间必须为 Unix 毫秒时间戳"],
    [/^startedAt must be before endedAt$/, "开始时间必须早于结束时间"],
    [/^rewardEndedAt must not be before endedAt$/, "奖励截止时间不能早于结束时间"],
    [/^guildId must be digits$/, "guildId 必须为数字"],
    [/^rank must be one of (.+)$/, "职位必须为以下之一：$1"],
    [/^title must be text$/, "头衔必须为文本"],
    [/^no guild (\d+)$/, "找不到公会 $1"],
    [/^(.+) is already in the guild (.+)$/, "$1 已在公会 $2 中"],
    [/^name must be text$/, "角色名必须为文本"],
    [/^no level (\d+)$/, "不存在等级 $1"],
    [/^exp must be a count$/, "经验必须为非负整数"],
    [/^ap must be a count$/, "AP 必须为非负整数"],
    [/^vocation must be one of (.+)$/, "阵营必须为以下之一：$1"],
    [/^the GM char cannot be deleted$/, "GM 角色不能删除"],
    [/^no base item (\S+) on char (\S+)$/, "角色 $2 上找不到基础外观 $1"],
    [/^no item (\S+) on char (\S+)$/, "角色 $2 上找不到物品 $1"],
    [/^items must be a list with an item$/, "items 必须为至少包含一个物品的列表"],
    [/^not enough room in the character's bags$/, "角色背包空间不足"],
    [/^item (\S+) is worn, take it off first$/, "物品 $1 正在穿戴中，请先卸下"],
    [/^item (\S+) is the account gold, which is never deleted$/, "物品 $1 是账号金币，不能删除"],
    [/^item (\S+) is still named by another row \((.+)\), take it off first$/, "物品 $1 仍被其他数据行引用（$2），请先卸下"],
    [/^no class (\d+)$/, "不存在职业 $1"],
    [/^give charId or sn$/, "请提供 charId 或 sn"],
    [/^title is required$/, "标题为必填项"],
    [/^content must be text$/, "内容必须为文本"],
    [/^items must be a list$/, "items 必须为列表"],
    [/^expiresAt must be unix ms$/, "expiresAt 必须为 Unix 毫秒时间戳"],
    [/^at most (\d+) items in a mail$/, "每封邮件最多 $1 个物品"],
    [/^sn (\d+) has no character$/, "SN $1 下没有角色"],
    [/^char (.+) is not online$/, "角色 $1 不在线"],
    [/^candidate must be one of (.+)$/, "candidate 必须为以下之一：$1"],
    [/^featherClass must be (.+) or (.+)$/, "featherClass 必须为 $1 或 $2"],
    [/^casterName is required$/, "施法者名称为必填项"],
    [/^targetName is required$/, "目标名称为必填项"],
    [/^no char is named (.+)$/, "找不到名为 $1 的角色"],
    [/^emotionId must be a whole number$/, "emotionId 必须为整数"],
    [/^no emotion (\d+) for class (.+)$/, "职业 $2 没有表情 $1"],
    [/^emotion (\d+) has no text or voice to send$/, "表情 $1 没有可发送的文本或语音"],
    [/^no hot spring powder (.+)$/, "找不到温泉粉 $1"],
    [/^message is required$/, "消息内容为必填项"],
    [/^text is required$/, "内容为必填项"],
    [/^text must be under (\d+) UTF-8 bytes$/, "内容必须少于 $1 个 UTF-8 字节"],
    [/^char (.+) stands in no village location of channel (\d+)$/, "角色 $1 不在频道 $2 的村庄位置"],
    [/^channel must be a decimal number$/, "频道必须为十进制数字"],
    [/^val must be a JSON object$/, "val 必须为 JSON 对象"],
    [/^(.+): item_class_key cannot change, the item keeps the category and place of its class$/, "$1：item_class_key 不可更改，物品需保持其所属类的分类与位置"],
    [/^(.+): (\S+) is not a field the GM edits on kind (\S+); keep it as stored$/, "$1：$2 不是 GM 可在类型 $3 上编辑的字段，请保持原值"],
    [/^(.+): (\S+) is not a valid (\S+)$/, "$1：$2 不是合法的 $3 值"],
    [/^(.+): at enhance level (\d+) the max durability is (\d+) and the durability would fall below 0; set durability too$/, "$1：强化等级 $2 下最大耐久为 $3，当前耐久会低于 0，请同时设置耐久"],
    [/^(.+): enhance_level must be a whole number from 0$/, "$1：强化等级必须为不小于 0 的整数"],
    [/^(.+): the class has no EnhanceType with enhance recipes, it takes no enhance level$/, "$1：该物品类没有带强化配方的 EnhanceType，不能设置强化等级"],
    [/^(.+): enhance_level (\d+) is above the max (\d+) of (\S+)$/, "$1：强化等级 $2 超过 $3 的上限 $4"],
    [/^(.+): quantity must be a positive integer$/, "$1：数量必须为正整数"],
    [/^(.+): quantity (\d+) is above the max stack (\d+)$/, "$1：数量 $2 超过最大堆叠 $3"],
    [/^(.+): is_bound is required, true or false$/, "$1：is_bound 为必填项，true 或 false"],
    [/^(.+): (\S+) is not a field of kind (\S+)$/, "$1：$2 不是类型 $3 的字段"],
];
const localizeServerText = message => {
    if (typeof message !== "string") return message;
    for (const [pattern, text] of SERVER_MESSAGE_RULES) {
        if (pattern.test(message)) return message.replace(pattern, text);
    }
    return message;
};

const result = reactive({ title: "", text: "" });
const showResult = (title, value) => Object.assign(result, { title, text: typeof value === "string" ? value : JSON.stringify(value, null, 2) });

async function api(method, path, body) {
    const title = `${method} ${API}${path}`;
    const options = body === undefined ? { method } : { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) };
    const response = await fetch(API + path, options);
    const text = await response.text();
    const answer = text === "" ? null : JSON.parse(text);
    showResult(`${title} -> ${response.status}`, answer);
    if (!response.ok) throw new Error(answer?.error === undefined ? `HTTP ${response.status}` : `${ERROR_KIND_LABELS[answer.error] ?? answer.error}：${localizeServerText(answer.message)}`);
    return answer;
}

// a colour int = (high << 24 | rgb) >>> 0
const highOf = colour => colour >>> 24;
const rgbTextOf = colour => `#${(colour & 0xFFFFFF).toString(16).toUpperCase().padStart(6, "0")}`;
const colourOf = (high, rgb) => ((high << 24) | rgb) >>> 0;

function rgbOf(text) {
    const hex = /^#?([0-9a-fA-F]{6})$/.exec(text.trim());
    if (hex !== null) return parseInt(hex[1], 16);
    const parts = /^(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})$/.exec(text.trim());
    if (parts === null || parts.slice(1).some(part => Number(part) > 255)) return null;
    return (Number(parts[1]) << 16) | (Number(parts[2]) << 8) | Number(parts[3]);
}

const ColourInput = {
    props: { modelValue: { type: Number, required: true } },
    emits: ["update:modelValue"],
    setup(props, { emit }) {
        const isWrong = ref(false);
        const changeRgb = event => {
            const rgb = rgbOf(event.target.value);
            isWrong.value = rgb === null;
            if (rgb !== null) emit("update:modelValue", colourOf(highOf(props.modelValue), rgb));
        };
        const changePicker = event => { isWrong.value = false; emit("update:modelValue", colourOf(highOf(props.modelValue), parseInt(event.target.value.slice(1), 16))); };
        const changeHigh = event => emit("update:modelValue", colourOf(Math.min(255, Math.max(0, Number(event.target.value) || 0)), props.modelValue & 0xFFFFFF));
        return { isWrong, changeRgb, changePicker, changeHigh, highOf, rgbTextOf, pickerValue: () => rgbTextOf(props.modelValue).toLowerCase() };
    },
    template: `<span class="inline-flex items-center gap-1">
        <input class="w-9 h-9 p-0 rounded border border-slate-300 cursor-pointer bg-white" type="color" :value="pickerValue()" title="点击选择颜色" @input="changePicker">
        <input class="gm-input w-24" :class="{ 'border-red-500': isWrong }" :value="rgbTextOf(modelValue)" title="#RRGGBB 或 R,G,B" @change="changeRgb">
        <input class="gm-input w-14" type="number" min="0" max="255" :value="highOf(modelValue)" title="高字节（0~255）" @change="changeHigh">
    </span>`,
};

const ItemForm = {
    components: { ColourInput },
    props: { form: Object, index: Number, meta: Object, receiver: Object, bodyTemplate: Object, hasRedRemove: Boolean },
    emits: ["remove"],
    setup(props) {
        const form = props.form;
        const isSearching = ref(false);
        const searchError = ref("");
        const kind = computed(() => (form.item === null ? null : props.meta.itemKinds[form.item.kind]));
        const fields = computed(() => fieldsOfForm(form, props.meta).filter(field => field.key !== "quantity"));
        const search = async () => {
            isSearching.value = true;
            searchError.value = "";
            try {
                form.matches = await api("GET", `items?query=${encodeURIComponent(form.query)}&category=${encodeURIComponent(form.category)}`);
            } catch (error) {
                searchError.value = error.message;
            } finally {
                isSearching.value = false;
            }
        };
        const pick = item => {
            form.item = item;
            form.matches = [];
            startValues(form, props.meta, props.bodyTemplate);
        };
        watch(() => props.bodyTemplate, () => { if (form.item?.kind === "bodyshape") startValues(form, props.meta, props.bodyTemplate); });
        const addColourSet = key => form.values[key].push(NEW_COLOUR_SET());
        const addClassDefaultColourSet = key => form.values[key].push([...form.item.defaultColours]);
        const toggleColour6 = colourSet => (colourSet.length === WIRE_COLOURS_PER_SET ? colourSet.splice(FORM_COLOURS_PER_SET) : colourSet.push(0));
        const selectChoicesOf = key => (key === "quality" ? form.item.limits.qualities : form.item.limits.refineOrders);
        const enchantChoicesOf = key => [props.meta.itemRules.emptySlot, ...props.meta.itemRules[ENCHANT_CHOICE_KEYS[key]]];
        const hintOf = field => {
            const rules = props.meta.itemRules;
            if (field.key === "refine_stats") return `允许范围：${Object.entries(form.item.limits.refineStats).map(([stat, max]) => `${stat} 0 至 ${max}`).join("，")}`;
            if (field.key === "spirit_slots") return `[{"stat":"ATK","amount":-3}]，amount 为整数`;
            if (field.key === "gem_kinds") return `[{"gem_type":"ruby","grade":5}]，gem_type 取值 ${rules.gemTypes.join(" | ")}`;
            if (field.key === "gem_stones") return `[{"socket_idx":0,"grade":5,"gemstone_info_id":${rules.gemstoneIds[0] ?? 0},"stats":[{"stat":"ATK","amount":11}]}]，stat 取值 ${rules.gemStats.join(" | ")}，grade 需与对应宝石孔等级一致，gemstone_info_id 取值 ${rules.gemstoneIds[0] ?? ""} 至 ${rules.gemstoneIds.at(-1) ?? ""}`;
            return "";
        };
        return {
            kind, fields, isSearching, searchError, search, pick, addColourSet, addClassDefaultColourSet, toggleColour6, WIRE_COLOURS_PER_SET, selectChoicesOf, enchantChoicesOf, hintOf, meaningOf, SELECT_INT_KEYS,
            label: key => FIELD_LABELS[key] ?? key, sliderLabel: key => SLIDER_LABELS[key] ?? key, JSON_FIELD_TYPES, ITEM_LIST_LIMIT,
        };
    },
    template: `<section class="gm-card">
        <div class="gm-row">
            <h2 class="gm-title">物品 {{ index + 1 }}</h2>
            <select class="gm-input" v-model="form.category" @change="search"><option value="">全部分类</option><option v-for="category in meta.categories" :key="category" :value="category">{{ category }}</option></select>
            <input class="gm-input w-96" v-model="form.query" placeholder="名称或物品类（留空 = 显示该分类前 100 项）" @keyup.enter="search">
            <button class="gm-button" :disabled="isSearching" @click="search">搜索</button>
            <button v-if="hasRedRemove" class="gm-danger ml-auto" title="移除此行" @click="$emit('remove')">-</button>
            <button v-else class="gm-link ml-auto text-sm" @click="$emit('remove')">移除</button>
        </div>
        <p v-if="searchError" class="bg-red-50 border border-red-200 text-red-800 rounded px-3 py-2 text-sm">{{ searchError }}</p>
        <p v-if="form.matches.length >= ITEM_LIST_LIMIT" class="text-sm text-amber-700">仅显示前 {{ ITEM_LIST_LIMIT }} 项：请输入部分名称以缩小范围。</p>
        <ul v-if="form.matches.length" class="text-sm max-h-48 overflow-auto">
            <li v-for="match in form.matches" :key="match.itemClass"><button class="gm-link" @click="pick(match)">{{ match.name || "（未命名）" }}</button> <span class="gm-label">{{ match.itemClass }} {{ match.category }}</span></li>
        </ul>
        <template v-if="form.item">
            <p class="text-sm"><b>{{ form.item.name || "（未命名）" }}</b> <span class="gm-label">{{ form.item.itemClass }}，{{ form.item.category }}，{{ form.item.kind }}，最大堆叠 {{ form.item.maxStack }}</span></p>
            <p v-if="kind.needsReceiverClass && !bodyTemplate" class="text-sm text-amber-700">请先选择收件人：此物品仅适用于收件人的职业。</p>
            <div class="gm-row">
                <label v-if="kind.quantityFixed === undefined"><span class="gm-label block">数量</span><input class="gm-input w-24" type="number" min="1" :max="form.item.maxStack" v-model.number="form.quantity"></label>
                <label class="flex items-center gap-1 text-sm" title="勾选 = 物品绑定到接收者"><input type="checkbox" v-model="form.isBound">绑定</label>
                <template v-for="field in fields" :key="field.key">
                    <label v-if="SELECT_INT_KEYS.includes(field.key)"><span class="gm-label block" :title="meaningOf(field)">{{ label(field.key) }}</span><select class="gm-input" v-model="form.values[field.key]"><option value="">无</option><option v-for="choice in selectChoicesOf(field.key)" :key="choice" :value="choice">{{ choice }}</option></select></label>
                    <label v-else-if="field.key === 'enhance_level'"><span class="gm-label block" :title="meaningOf(field)">{{ label(field.key) }}（0 至 {{ form.item.limits.maxEnhanceLevel }}）</span><input class="gm-input w-24" type="number" min="0" :max="form.item.limits.maxEnhanceLevel" v-model.number="form.values[field.key]"></label>
                    <label v-else-if="field.type === 'int'"><span class="gm-label block" :title="meaningOf(field)">{{ label(field.key) }}</span><input class="gm-input w-24" type="number" v-model.number="form.values[field.key]" :placeholder="field.derived || field.key === 'durability' ? '自动' : ''"></label>
                    <label v-else-if="field.type === 'text'"><span class="gm-label block" :title="meaningOf(field)">{{ label(field.key) }}</span><input class="gm-input w-36" v-model="form.values[field.key]"></label>
                    <label v-else-if="field.type === 'bool'" class="flex items-center gap-1 text-sm" :title="meaningOf(field)"><input type="checkbox" v-model="form.values[field.key]">{{ label(field.key) }}</label>
                    <label v-else-if="field.type === 'datetime'"><span class="gm-label block" :title="meaningOf(field)">{{ label(field.key) }}</span><input class="gm-input" type="datetime-local" v-model="form.values[field.key]"></label>
                    <label v-else-if="field.type === 'colour'"><span class="gm-label block" :title="meaningOf(field)">{{ label(field.key) }}</span><colour-input v-model="form.values[field.key]"></colour-input></label>
                </template>
            </div>
            <template v-for="field in fields" :key="field.key">
                <div v-if="field.type === 'colourSets'" class="space-y-1">
                    <span class="gm-label block">{{ label(field.key) }}</span>
                    <p v-if="!form.values[field.key].length" class="gm-label">无配色：物品不携带配色方案（如商店或掉落物品）</p>
                    <div v-for="(colourSet, setIndex) in form.values[field.key]" :key="setIndex" class="gm-row">
                        <span class="gm-label">配色 {{ setIndex + 1 }}</span>
                        <colour-input v-for="(colour, colourIndex) in colourSet" :key="colourIndex" v-model="colourSet[colourIndex]"></colour-input>
                        <button class="gm-link text-sm" :title="colourSet.length === WIRE_COLOURS_PER_SET ? '恢复为 5 色' : '添加第 6 色（Color6）'" @click="toggleColour6(colourSet)">{{ colourSet.length === WIRE_COLOURS_PER_SET ? "- 第 6 色" : "+ 第 6 色" }}</button>
                        <button class="gm-link text-sm" @click="form.values[field.key].splice(setIndex, 1)">移除</button>
                    </div>
                    <div v-if="form.values[field.key].length < field.maxSets" class="gm-row">
                        <button class="gm-link text-sm" @click="addColourSet(field.key)">添加配色方案</button>
                        <button v-if="form.item.defaultColours" class="gm-link text-sm" title="将该职业的 CustomizeDefaultInfo 默认颜色添加为一组配色" @click="addClassDefaultColourSet(field.key)">使用职业默认配色</button>
                    </div>
                </div>
                <div v-else-if="field.type === 'classSliders' && bodyTemplate" class="space-y-1">
                    <span class="gm-label block">{{ label(field.key) }}（{{ bodyTemplate.classId }}）</span>
                    <div class="gm-row">
                        <label v-for="(limit, slider) in bodyTemplate.limits" :key="slider"><span class="gm-label block">{{ sliderLabel(slider) }} {{ limit.min }} ~ {{ limit.max }}</span><input class="gm-input w-20" type="number" step="0.01" v-model.number="form.values[field.key][slider]"></label>
                    </div>
                </div>
                <div v-else-if="field.type === 'enchantList'" class="gm-row">
                    <span class="gm-label" :title="meaningOf(field)">{{ label(field.key) }}</span>
                    <select v-for="(slot, slotIndex) in form.values[field.key]" :key="slotIndex" class="gm-input" v-model="form.values[field.key][slotIndex]">
                        <option value="">槽位 {{ slotIndex + 1 }}：无</option>
                        <option v-for="choice in enchantChoicesOf(field.key)" :key="choice" :value="choice">{{ choice }}</option>
                    </select>
                </div>
                <label v-else-if="JSON_FIELD_TYPES.has(field.type)" class="block"><span class="gm-label block" :title="meaningOf(field)">{{ label(field.key) }}（JSON）</span><input class="gm-input w-full font-mono" v-model="form.texts[field.key]"><span v-if="hintOf(field)" class="gm-label block">{{ hintOf(field) }}</span></label>
            </template>
        </template>
    </section>`,
};

// one base look item: the form fields and the JSON text show the same val; "Save" sends it. The class ranges are hints, not limits
const BaseItemForm = {
    components: { ColourInput },
    props: { entry: Object, limits: Object },
    emits: ["save"],
    setup(props, { emit }) {
        const val = ref(JSON.parse(JSON.stringify(props.entry.val)));
        const text = ref(JSON.stringify(val.value, null, 2));
        const isTextWrong = ref(false);
        watch(() => props.entry, entry => { val.value = JSON.parse(JSON.stringify(entry.val)); });
        watch(val, value => { text.value = JSON.stringify(value, null, 2); }, { deep: true });
        const changeText = () => {
            try {
                val.value = JSON.parse(text.value);
                isTextWrong.value = false;
            } catch {
                isTextWrong.value = true;
            }
        };
        const present = keys => keys.filter(key => val.value[key] !== undefined);
        return {
            val, text, isTextWrong, changeText, present, BASE_NUMBER_KEYS, BASE_COLOUR_KEYS,
            title: BASE_PART_LABELS[props.entry.part] ?? props.entry.part, label: key => FIELD_LABELS[key] ?? key,
            sliderHint: key => [SLIDER_LABELS[key] ?? key, ...(props.limits[key] ? [props.limits[key].min, "~", props.limits[key].max] : [])].join(" "),
            save: () => emit("save", props.entry.itemId, val.value),
        };
    },
    template: `<div class="border-t border-slate-200 pt-2 space-y-2">
        <div class="gm-row">
            <h3 class="gm-title text-sm mr-auto">{{ title }} <span class="gm-label">{{ entry.itemId }}，{{ entry.category }}</span></h3>
            <button class="gm-button" :disabled="isTextWrong" @click="save">保存</button>
        </div>
        <div class="gm-row">
            <label v-for="key in present(BASE_NUMBER_KEYS)" :key="key"><span class="gm-label block">{{ label(key) }}</span><input class="gm-input w-24" type="number" v-model.number="val[key]"></label>
            <label v-for="key in present(BASE_COLOUR_KEYS)" :key="key"><span class="gm-label block">{{ label(key) }}</span><colour-input v-model="val[key]"></colour-input></label>
        </div>
        <div v-if="val.color_sets" class="space-y-1">
            <span class="gm-label block">颜色</span>
            <div v-for="(colourSet, setIndex) in val.color_sets" :key="setIndex" class="gm-row">
                <span class="gm-label">配色 {{ setIndex + 1 }}</span>
                <colour-input v-for="(colour, colourIndex) in colourSet" :key="colourIndex" v-model="colourSet[colourIndex]"></colour-input>
            </div>
        </div>
        <div v-if="val.body_shape" class="space-y-1">
            <span class="gm-label block">体型</span>
            <div class="gm-row">
                <label v-for="(value, slider) in val.body_shape" :key="slider"><span class="gm-label block">{{ sliderHint(slider) }}</span><input class="gm-input w-24" type="number" step="0.01" v-model.number="val.body_shape[slider]"></label>
            </div>
        </div>
        <details class="text-sm">
            <summary class="gm-label cursor-pointer">JSON</summary>
            <textarea class="gm-input w-full font-mono text-xs" :class="{ 'border-red-500': isTextWrong }" rows="10" v-model="text" @change="changeText"></textarea>
        </details>
    </div>`,
};

// one held item: the known keys show as fields, the JSON text holds the whole val; "Save" sends it, "Delete" removes the item
const CharItemForm = {
    components: { ColourInput },
    props: { entry: Object },
    emits: ["save", "delete"],
    setup(props, { emit }) {
        const val = ref(JSON.parse(JSON.stringify(props.entry.val)));
        const text = ref(JSON.stringify(val.value, null, 2));
        const isTextWrong = ref(false);
        watch(() => props.entry, entry => { val.value = JSON.parse(JSON.stringify(entry.val)); });
        watch(val, value => { text.value = JSON.stringify(value, null, 2); }, { deep: true });
        const changeText = () => {
            try {
                val.value = JSON.parse(text.value);
                isTextWrong.value = false;
            } catch {
                isTextWrong.value = true;
            }
        };
        const present = keys => keys.filter(key => val.value[key] !== undefined);
        const place = () => (props.entry.tabNo === undefined ? "随身" : `背包页 ${props.entry.tabNo}${props.entry.slotIdx === null ? "" : `，槽位 ${props.entry.slotIdx}`}`);
        const limitsText = () => {
            const limits = props.entry.limits;
            if (limits === null) return "";
            return [
                `最大数量 ${limits.maxQuantity}`,
                limits.maxEnhanceLevel === null ? "不可强化" : `强化 0 至 ${limits.maxEnhanceLevel}`,
                limits.qualities.length === 0 ? "无品质" : `品质 ${limits.qualities.join("、")}`,
                limits.refineOrders.length === 0 ? "不可精炼" : `精炼阶段 ${limits.refineOrders.join("、")}，${Object.entries(limits.refineStats).map(([stat, max]) => `${stat} 0 至 ${max}`).join("、")}`,
            ].join("；");
        };
        const savedVal = () => Object.fromEntries(Object.entries(toRaw(val.value)).filter(([key, value]) => !(ITEM_NUMBER_KEYS.includes(key) && isClearedNumber(value))));
        return {
            val, text, isTextWrong, changeText, present, place, limitsText, ITEM_NUMBER_KEYS, ITEM_BOOL_KEYS,
            label: key => FIELD_LABELS[key] ?? key,
            save: () => emit("save", props.entry.itemId, savedVal()),
            remove: () => emit("delete", props.entry.itemId),
        };
    },
    template: `<div class="border-t border-slate-200 pt-2 space-y-2">
        <div class="gm-row">
            <h3 class="gm-title text-sm mr-auto">{{ entry.name || entry.itemClass || "（物品）" }} <span class="gm-label">{{ entry.itemClass }}，{{ entry.category }}，{{ place() }}，{{ entry.itemId }}</span></h3>
            <button class="gm-button" :disabled="isTextWrong" @click="save">保存</button>
            <button class="gm-danger" @click="remove">删除</button>
        </div>
        <p v-if="limitsText()" class="gm-label">{{ limitsText() }}</p>
        <div class="gm-row">
            <label v-for="key in present(ITEM_NUMBER_KEYS)" :key="key"><span class="gm-label block">{{ label(key) }}</span><input class="gm-input w-28" type="number" v-model.number="val[key]"></label>
            <label v-for="key in present(ITEM_BOOL_KEYS)" :key="key" class="flex items-center gap-1 text-sm"><input type="checkbox" v-model="val[key]">{{ label(key) }}</label>
        </div>
        <div v-if="val.color_sets" class="space-y-1">
            <span class="gm-label block">颜色</span>
            <div v-for="(colourSet, setIndex) in val.color_sets" :key="setIndex" class="gm-row">
                <span class="gm-label">配色 {{ setIndex + 1 }}</span>
                <colour-input v-for="(colour, colourIndex) in colourSet" :key="colourIndex" v-model="colourSet[colourIndex]"></colour-input>
            </div>
        </div>
        <details class="text-sm">
            <summary class="gm-label cursor-pointer">JSON</summary>
            <textarea class="gm-input w-full font-mono text-xs" :class="{ 'border-red-500': isTextWrong }" rows="8" v-model="text" @change="changeText"></textarea>
        </details>
    </div>`,
};

function isOffered(field, limits) {
    if (field.key === "enhance_level") return limits.maxEnhanceLevel !== null;
    if (field.key === "quality") return limits.qualities.length > 0;
    if (field.key === "refine_order" || field.key === "refine_stats") return limits.refineOrders.length > 0;
    return true;
}

function fieldsOfForm(form, meta) {
    const kind = meta.itemKinds[form.item.kind];
    return [...kind.groups.flatMap(group => meta.fieldTemplates[group]), ...(kind.extra ?? [])]
        .filter(field => (field.categories?.includes(form.item.category) ?? true) && isOffered(field, form.item.limits));
}

// the form starts from the class's defaults; durability stays empty: the server fills it (it follows the enhance level); colour sets
// start empty (no colour), the GM adds them
function startValues(form, meta, bodyTemplate) {
    const defaults = { ...form.item.defaults, ...(form.item.kind === "bodyshape" ? bodyTemplate?.defaults ?? {} : {}) };
    form.quantity = 1;
    form.values = {};
    form.texts = {};
    for (const field of fieldsOfForm(form, meta)) {
        const value = defaults[field.key] ?? field.default;
        if (JSON_FIELD_TYPES.has(field.type)) form.texts[field.key] = JSON.stringify(value ?? (field.type === "statMap" ? {} : []));
        else if (field.type === "enchantList") form.values[field.key] = Array.from({ length: field.maxEntries }, (none, slotIndex) => value?.[slotIndex] ?? "");
        else if (field.type === "colourSets") form.values[field.key] = [];
        else if (field.type === "colour") form.values[field.key] = value ?? 0;
        else if (field.type === "classSliders") form.values[field.key] = { ...(value ?? {}) };
        else if (field.key === "durability" || field.key === "durability_max") form.values[field.key] = "";
        else form.values[field.key] = value ?? "";
    }
}

function fieldValueOf(form, field) {
    const value = form.values[field.key];
    if (JSON_FIELD_TYPES.has(field.type)) {
        try {
            return JSON.parse(form.texts[field.key]);
        } catch {
            throw new Error(`${FIELD_LABELS[field.key] ?? field.key}：JSON 格式无效`);
        }
    }
    if (field.type === "enchantList") {
        const lastFilled = value.findLastIndex(slot => slot !== "");
        return lastFilled < 0 ? undefined : value.slice(0, lastFilled + 1);
    }
    if (field.type === "datetime") return value === "" ? undefined : new Date(value).getTime();
    if (field.type === "bool") return value === true ? true : undefined;
    if (field.type === "int") return value === "" || value === field.default ? undefined : Number(value);
    if (field.type === "text") return value === "" ? undefined : value;
    if (field.type === "colourSets") return value.length === 0 ? undefined : structuredClone(toRaw(value));
    return value;
}

// one item of POST /api/gm/mails and POST chars/{charId}/items: { itemClass, quantity, is_bound, ...the fields left different from
// nothing }; the colour set in use goes only with colour sets
function itemRequestOf(form, meta) {
    if (form.item === null) throw new Error("尚未选择物品");
    const fields = fieldsOfForm(form, meta).filter(field => field.key !== "quantity");
    const filled = Object.fromEntries(fields.map(field => [field.key, fieldValueOf(form, field)]).filter(([, value]) => value !== undefined));
    if (filled.color_sets === undefined) delete filled.color_set_idx;
    return { itemClass: form.item.itemClass, quantity: Number(form.quantity), is_bound: form.isBound, ...filled };
}

function fieldProblemsOf(form, field, bodyTemplate) {
    const value = form.values[field.key];
    const name = FIELD_LABELS[field.key] ?? field.key;
    if (JSON_FIELD_TYPES.has(field.type)) {
        try {
            return JSON_FIELD_CHECKS[field.type](JSON.parse(form.texts[field.key]), field) ? [] : [`${name}：JSON 结构不正确`];
        } catch {
            return [`${name}：JSON 格式无效`];
        }
    }
    if (field.type === "classSliders") {
        return Object.entries(bodyTemplate.limits).filter(([slider, { min, max }]) => !Number.isFinite(value[slider]) || value[slider] < min || value[slider] > max)
            .map(([slider, { min, max }]) => `${SLIDER_LABELS[slider] ?? slider} 必须在 ${min} 至 ${max} 之间`);
    }
    if (field.type === "enchantList") {
        const lastFilled = value.findLastIndex(slot => slot !== "");
        return value.slice(0, lastFilled + 1).includes("") ? [`${name}：前面的槽位为空，请为其选择附魔或选择“EMPTY”（空槽）`] : [];
    }
    if (field.type === "datetime") return value === "" || new Date(value).getTime() > Date.now() ? [] : [`${name} 必须是未来的时间`];
    if (field.type === "text") return value === "" && field.default === undefined ? [`${name} 为必填项`] : [];
    if (field.type !== "int" || value === "") return [];
    if (!Number.isSafeInteger(value)) return [`${name} 必须是整数`];
    if (field.key === "enhance_level" && value > form.item.limits.maxEnhanceLevel) return [`${name} 必须为 0 至 ${form.item.limits.maxEnhanceLevel}`];
    return value < 0 && NON_NEGATIVE_KEYS.has(field.key) ? [`${name} 不能为负数`] : [];
}

// what is wrong with a form before it goes to the server, in words for the page; [] = it can be saved
function itemProblemsOf(form, meta, bodyTemplate) {
    if (form.item === null) return ["请先选择物品"];
    const kind = meta.itemKinds[form.item.kind];
    if (kind.needsReceiverClass && !bodyTemplate) return ["此物品需要角色的职业信息"];
    const maxQuantity = kind.quantityFixed ?? Math.max(1, form.item.maxStack);
    const { durability = "", durability_max: durabilityMax = "", color_set_idx: colourSetIdx = "", color_sets: colourSets } = form.values;
    return [
        ...(Number.isSafeInteger(form.quantity) && form.quantity >= 1 && form.quantity <= maxQuantity ? [] : [`数量必须为 1 至 ${maxQuantity}`]),
        ...fieldsOfForm(form, meta).filter(field => field.key !== "quantity").flatMap(field => fieldProblemsOf(form, field, bodyTemplate)),
        ...(durability !== "" && durabilityMax !== "" && durability > durabilityMax ? ["耐久不能超过最大耐久"] : []),
        ...(colourSets !== undefined && colourSets.length > 0 && colourSetIdx !== "" && colourSetIdx >= colourSets.length ? [`当前配色方案序号必须小于 ${colourSets.length}`] : []),
        ...(colourSets !== undefined && colourSets.length === 0 && colourSetIdx !== "" && colourSetIdx !== 0 ? ["设置了当前配色方案但尚未添加配色：请添加一组配色，或将其改回 0"] : []),
        ...(typeof form.isBound === "boolean" ? [] : ["“绑定”必须为勾选或未勾选状态"]),
    ];
}

let nextFormId = 1;
// isBound: the Bound checkbox, unticked until the GM ticks it
const newItemForm = () => reactive({ id: nextFormId++, category: "", query: "", matches: [], item: null, quantity: 1, isBound: false, values: {}, texts: {} });

createApp({
    components: { ItemForm, BaseItemForm, CharItemForm },
    setup() {
        const tab = ref("sn");
        const tabs = [{ id: "sn", label: "账号" }, { id: "char", label: "角色" }, { id: "mail", label: "邮件" }, { id: "chat", label: "聊天" }, { id: "world", label: "GM" }, { id: "activity", label: "活动" }];
        const senderTabs = ["chat", "world"];
        const errorText = ref("");
        const meta = ref({ classes: [], charTemplates: [], charGrants: [], itemKinds: {}, fieldTemplates: {}, itemsPerMail: 5, itemRules: { prefixes: [], suffixes: [], emptySlot: "", gemTypes: [], gemStats: [], gemstoneIds: [] } });
        const guarded = work => async (...args) => {
            errorText.value = "";
            try {
                return await work(...args);
            } catch (error) {
                errorText.value = error.message;
                return undefined;
            }
        };

        const newCharClasses = computed(() => meta.value.classes.filter(({ classId }) => meta.value.charTemplates.some(template => template.classId === classId)));
        const classLabel = classId => {
            const charClass = meta.value.classes.find(entry => entry.classId === classId);
            return charClass === undefined ? String(classId) : charClass.name || charClass.classKey;
        };
        const charTemplateOf = classId => meta.value.charTemplates.find(template => template.classId === classId) ?? null;

        // ---- sn
        const accounts = ref([]);
        const snFilter = ref("");
        const account = ref(null);
        const accountEdit = reactive({ familyName: "", secondPassword: "", nexonCash: null, gold2nd: null });
        const newAccount = reactive({ sn: "", secondPassword: "", chars: [] });
        let nextNewAccountCharId = 1;
        const newCharForm = () => ({ name: "", classId: null });
        const isCharValid = ({ name, classId }) => name.trim() !== "" && newCharClasses.value.some(charClass => charClass.classId === classId);
        // every row needs a name and a class, no two names differ only in case, and an account with characters needs a second
        // password (no row: an account without characters); the server checks the same
        const isNewAccountValid = computed(() => {
            const keys = newAccount.chars.map(row => row.name.toLowerCase());
            const isSecondPasswordValid = /^\d*$/.test(newAccount.secondPassword) && (newAccount.chars.length === 0 || newAccount.secondPassword !== "");
            return /^\d{9}$/.test(newAccount.sn) && isSecondPasswordValid && newAccount.chars.every((row, index) => isCharValid(row) && keys.indexOf(keys[index]) === index);
        });
        const isAccountEditValid = computed(() => account.value === null || account.value.chars.length === 0 || accountEdit.secondPassword !== "");
        const addNewAccountChar = () => newAccount.chars.push({ id: nextNewAccountCharId++, ...newCharForm() });
        const removeNewAccountChar = index => newAccount.chars.splice(index, 1);
        const newChar = reactive(newCharForm());
        const canAddChar = computed(() => typeof account.value?.secondPassword === "string" && account.value.secondPassword.length > 0);
        const isNewCharValid = computed(() => canAddChar.value && isCharValid(newChar));
        const filteredAccounts = computed(() => accounts.value.filter(({ sn, familyName }) => sn.includes(snFilter.value) || (familyName ?? "").includes(snFilter.value)));
        const loadAccounts = guarded(async () => { accounts.value = await api("GET", `sns?limit=${ACCOUNT_LIST_LIMIT}`); });
        const accountMails = ref([]);
        const sharedItems = ref(null);
        const openAccount = guarded(async sn => {
            accountMails.value = await api("GET", `sns/${sn}/mails`);
            sharedItems.value = (await api("GET", `sns/${sn}/items`)).items;
            account.value = await api("GET", `sns/${sn}`);
            Object.assign(accountEdit, { familyName: account.value.familyName ?? "", secondPassword: account.value.secondPassword ?? "", nexonCash: account.value.nexonCash, gold2nd: account.value.gold2nd });
        });
        const addAccount = guarded(async () => {
            if (!isNewAccountValid.value) throw new Error("请输入 9 位 SN。添加角色需要填写二级密码、使用不重复的角色名并选择职业。");
            const { sn } = await api("POST", "sns", { sn: newAccount.sn, secondPassword: newAccount.secondPassword, chars: newAccount.chars.map(({ name, classId }) => ({ name, classId })) });
            Object.assign(newAccount, { sn: "", secondPassword: "", chars: [] });
            await loadAccounts();
            await openAccount(sn);
        });
        const saveAccount = guarded(async () => {
            account.value = await api("PUT", `sns/${account.value.sn}`, { ...accountEdit });
            await loadAccounts();
        });
        const saveSharedItem = guarded(async (itemId, val) => { sharedItems.value = (await api("PUT", `sns/${account.value.sn}/items/${itemId}`, { val })).items; });
        const deleteSharedItem = guarded(async itemId => {
            if (!window.confirm("确定删除此共享仓库物品吗？此操作无法撤销。")) return;
            await api("DELETE", `sns/${account.value.sn}/items/${itemId}`);
            sharedItems.value = (await api("GET", `sns/${account.value.sn}/items`)).items;
        });
        const addChar = guarded(async () => {
            if (!isNewCharValid.value) return;
            const { sn } = account.value;
            await api("POST", `sns/${sn}/chars`, { ...newChar });
            Object.assign(newChar, newCharForm());
            await loadAccounts();
            if (account.value.sn === sn) await openAccount(sn);
        });

        // ---- char
        const charSearch = ref("");
        const charMatches = ref([]);
        const char = ref(null);
        const charEdit = reactive({ name: "", level: 1, exp: 0, ap: 0, vocation: -1 });
        const charMails = ref([]);
        const baseItems = ref(null);
        const charItems = ref(null);
        const charBodyTemplate = ref(null);
        const charItemForms = ref([]);
        const isSavingCharItems = ref(false);
        const charItemProblems = ref([]);
        const charItemNotice = ref("");
        const addCharItemForm = () => {
            charItemNotice.value = "";
            charItemForms.value.push(newItemForm());
        };
        const removeCharItemForm = index => {
            charItemForms.value.splice(index, 1);
            charItemProblems.value = [];
        };
        const findChars = guarded(async () => { charMatches.value = await api("GET", `chars?name=${encodeURIComponent(charSearch.value)}`); });
        const openChar = guarded(async charId => {
            charMails.value = await api("GET", `chars/${charId}/mails`);
            baseItems.value = await api("GET", `chars/${charId}/base-items`);
            charItems.value = (await api("GET", `chars/${charId}/items`)).items;
            char.value = await api("GET", `chars/${charId}`);
            charBodyTemplate.value = (await api("GET", `meta?classId=${char.value.classId}`)).bodyTemplate;
            charGuild.value = await api("GET", `chars/${charId}/guild`);
            charItemForms.value = [];
            charItemProblems.value = [];
            charItemNotice.value = "";
            Object.assign(charEdit, { name: char.value.name, level: char.value.level, exp: char.value.exp, ap: char.value.ap, vocation: char.value.vocation });
            tab.value = "char";
        });
        const saveChar = guarded(async () => { char.value = await api("PUT", `chars/${char.value.charId}`, { ...charEdit }); });
        const applyCharGrant = guarded(async grant => {
            await api("POST", `chars/${char.value.charId}/grants/${grant}`, {});
            await openChar(char.value.charId);
        });
        const sendEmotionTrigger = guarded(async candidate => {
            await api("POST", `chars/${char.value.charId}/emotion-trigger`, { candidate });
        });
        const featherCasterName = ref("MikoCatTWT");
        const featherTargetName = ref("");
        const featherRevive = ref(null);
        const reviveByGuildFeather = guarded(async featherClass => {
            featherRevive.value = await api("POST", "guild-feather-revive", { casterName: featherCasterName.value, targetName: featherTargetName.value, featherClass });
        });
        const saveBaseItem = guarded(async (itemId, val) => { baseItems.value = await api("PUT", `chars/${char.value.charId}/base-items/${itemId}`, { val }); });
        const saveCharItem = guarded(async (itemId, val) => { charItems.value = (await api("PUT", `chars/${char.value.charId}/items/${itemId}`, { val })).items; });
        const deleteCharItem = guarded(async itemId => {
            if (!window.confirm("确定删除此物品吗？此操作无法撤销。")) return;
            await api("DELETE", `chars/${char.value.charId}/items/${itemId}`);
            charItems.value = (await api("GET", `chars/${char.value.charId}/items`)).items;
        });
        // every row is checked first; the server adds them all or none
        const saveCharItemForms = async () => {
            const forms = charItemForms.value;
            charItemNotice.value = "";
            charItemProblems.value = forms.flatMap((form, index) => itemProblemsOf(form, meta.value, charBodyTemplate.value).map(problem => `物品 ${index + 1}：${problem}`));
            if (charItemProblems.value.length > 0) return;
            isSavingCharItems.value = true;
            try {
                const items = forms.map(form => itemRequestOf(form, meta.value));
                charItems.value = (await api("POST", `chars/${char.value.charId}/items`, { items })).items;
                charItemNotice.value = `已添加 ${forms.map(form => `${form.item.name || form.item.itemClass} ×${form.quantity}`).join("、")}`;
                charItemForms.value = [];
            } catch (error) {
                charItemProblems.value = [error.message];
            } finally {
                isSavingCharItems.value = false;
            }
        };
        // a mail or attachment edit in either box: the open char's and account's boxes are read again
        const reloadMailboxes = async () => {
            if (char.value !== null) charMails.value = await api("GET", `chars/${char.value.charId}/mails`);
            if (account.value !== null) accountMails.value = await api("GET", `sns/${account.value.sn}/mails`);
        };
        const saveMailItem = guarded(async (mailId, itemId, val) => {
            await api("PUT", `mails/${mailId}/items/${itemId}`, { val });
            await reloadMailboxes();
        });
        const deleteMailItem = guarded(async (mailId, itemId) => {
            if (!window.confirm("确定删除此附件吗？此操作无法撤销。")) return;
            await api("DELETE", `mails/${mailId}/items/${itemId}`);
            await reloadMailboxes();
        });
        const deleteMail = guarded(async mailId => {
            if (!window.confirm("确定删除此邮件及其全部附件吗？此操作无法撤销。")) return;
            await api("DELETE", `mails/${mailId}`);
            await reloadMailboxes();
        });
        const deleteChar = guarded(async () => {
            if (!window.confirm(`确定删除角色 ${char.value.name} 吗？该角色名将被占用，无法再次使用。`)) return;
            await api("DELETE", `chars/${char.value.charId}`);
            char.value = null;
            await findChars();
        });

        // ---- mail
        const receiverSearch = ref("");
        const receiverMatches = ref([]);
        const receiver = ref(null);
        const bodyTemplate = ref(null);
        // box "char" = the receiver's char box, "account" = the box of the receiver's account (its first character makes the items)
        const mail = reactive({ box: "char", title: "", content: "", forms: [] });
        const itemsPerMail = computed(() => meta.value.itemsPerMail);
        const findReceivers = guarded(async () => { receiverMatches.value = await api("GET", `chars?name=${encodeURIComponent(receiverSearch.value)}`); });
        const pickReceiver = guarded(async picked => {
            receiver.value = picked;
            bodyTemplate.value = (await api("GET", `meta?classId=${picked.classId}`)).bodyTemplate;
            showResult("收件人", picked);
        });
        const mailToChar = guarded(async picked => {
            await pickReceiver(picked);
            mail.box = "char";
            tab.value = "mail";
        });
        const mailToAccount = guarded(async picked => {
            await pickReceiver({ ...picked.chars[0], sn: picked.sn });
            mail.box = "account";
            tab.value = "mail";
        });
        const mailRequest = () => ({
            ...(mail.box === "account" ? { sn: receiver.value?.sn ?? "" } : { charId: receiver.value?.charId ?? "" }),
            title: mail.title, content: mail.content, items: mail.forms.map(form => itemRequestOf(form, meta.value)), expiresAt: null,
        });
        const previewMail = guarded(async () => showResult("POST /api/gm/mails（尚未发送）", mailRequest()));
        const sendMail = guarded(async () => {
            await api("POST", "mails", mailRequest());
        });
        const addItemForm = () => mail.forms.push(newItemForm());

        // ---- chat: lines sent as a char (the sender need not be online, no megaphone item used)
        const chat = reactive({ search: "", matches: [], sender: null, targetSearch: "", targetMatches: [], target: null, channel: "134", megaphoneChannel: "134", message: "", hotSpringChannel: "134", hotSpringPowder: "" });
        const findChatSenders = guarded(async () => { chat.matches = await api("GET", `chars?name=${encodeURIComponent(chat.search)}`); });
        const findChatTargets = guarded(async () => { chat.targetMatches = await api("GET", `chars?name=${encodeURIComponent(chat.targetSearch)}`); });
        const chatSend = (path, extra) => guarded(async () => {
            if (chat.sender === null) throw new Error("请先选择发送者");
            await api("POST", `chat/${path}`, { charId: chat.sender.charId, message: chat.message, ...extra() });
        });
        const sendSay = chatSend("say", () => ({ channel: chat.channel }));
        const sendWhisper = chatSend("whisper", () => {
            if (chat.target === null) throw new Error("请先选择悄悄话目标");
            return { targetCharId: chat.target.charId };
        });
        const sendChannelMegaphone = chatSend("channel-megaphone", () => ({ channel: chat.megaphoneChannel }));
        const sendWorldMegaphone = chatSend("world-megaphone", () => ({}));
        const systemNotice = reactive({ text: "", outcome: "" });
        const sendSystemNotice = guarded(async () => {
            systemNotice.outcome = "";
            try {
                const { receivers } = await api("POST", "broadcast/notice", { text: systemNotice.text });
                systemNotice.outcome = `已发送给 ${receivers} 名玩家`;
            } catch (error) {
                systemNotice.outcome = error.message;
                throw error;
            }
        });
        const pourHotSpring = guarded(async () => {
            if (chat.sender === null) throw new Error("请先选择发送者");
            await api("POST", "hot-spring/pour", { charId: chat.sender.charId, channel: chat.hotSpringChannel, itemClass: chat.hotSpringPowder });
        });

        // ---- guild of the open char: it joins a guild (written to the database; the client shows it from the char's next world load)
        const guilds = ref([]);
        const charGuild = ref(null);
        const guildJoin = reactive({ guildId: "", rank: null, title: "" });
        const GUILD_RANK_LABELS = { MASTER: "会长", OFFICER: "副会长", MEMBER: "成员", JUNIOR: "见习成员" };
        const guildRankLabel = rank => {
            const entry = (meta.value.guildRanks ?? []).find(row => row.rank === rank);
            return entry === undefined ? String(rank) : GUILD_RANK_LABELS[entry.key] ?? entry.key;
        };
        const loadGuilds = guarded(async () => { guilds.value = await api("GET", "guilds"); });
        const joinGuild = guarded(async () => {
            charGuild.value = await api("POST", `chars/${char.value.charId}/guild`, { guildId: guildJoin.guildId, rank: guildJoin.rank, title: guildJoin.title });
            await loadGuilds();
        });

        // ---- activity periods: one row per period of an activity, times entered and shown in UTC+8
        const activityPeriods = ref([]);
        const newPeriodForm = () => ({ periodId: null, activityKey: "", db3Id: "", startedAt: "", endedAt: "", rewardEndedAt: "" });
        const periodForm = reactive(newPeriodForm());
        const resetPeriodForm = () => Object.assign(periodForm, newPeriodForm());
        const loadActivityPeriods = guarded(async () => { activityPeriods.value = await api("GET", "activity-periods"); });
        const editActivityPeriod = period => Object.assign(periodForm, {
            periodId: period.periodId, activityKey: period.activityKey, db3Id: period.db3Id === null ? "" : String(period.db3Id),
            startedAt: utc8InputOf(period.startedAt), endedAt: utc8InputOf(period.endedAt), rewardEndedAt: utc8InputOf(period.rewardEndedAt),
        });
        const saveActivityPeriod = guarded(async () => {
            const db3IdText = String(periodForm.db3Id).trim();
            if (db3IdText !== "" && !/^\d+$/.test(db3IdText)) throw new Error("db3 ID 必须为整数或留空");
            const request = {
                activityKey: periodForm.activityKey, db3Id: db3IdText === "" ? null : Number(db3IdText),
                startedAt: unixMsOfUtc8Text(periodForm.startedAt), endedAt: unixMsOfUtc8Text(periodForm.endedAt), rewardEndedAt: unixMsOfUtc8Text(periodForm.rewardEndedAt),
            };
            if (request.startedAt === null || request.endedAt === null || request.rewardEndedAt === null) throw new Error("请填写开始时间、结束时间和奖励截止时间（精确到小时和分钟）");
            if (periodForm.periodId === null) await api("POST", "activity-periods", request);
            else await api("PUT", `activity-periods/${periodForm.periodId}`, request);
            resetPeriodForm();
            await loadActivityPeriods();
        });
        const deleteActivityPeriod = guarded(async periodId => {
            if (!window.confirm(`确定删除活动周期 ${periodId} 吗？此操作无法撤销。`)) return;
            await api("DELETE", `activity-periods/${periodId}`);
            if (periodForm.periodId === periodId) resetPeriodForm();
            await loadActivityPeriods();
        });

        onMounted(guarded(async () => {
            meta.value = await api("GET", "meta");
            await loadAccounts();
            await loadGuilds();
            await loadActivityPeriods();
        }));

        return {
            tab, tabs, senderTabs, errorText, meta, result, newCharClasses, classLabel, charTemplateOf, grantLabel,
            accounts, snFilter, filteredAccounts, account, accountMails, sharedItems, saveSharedItem, deleteSharedItem, saveMailItem, deleteMailItem, deleteMail, accountEdit, newAccount, isAccountEditValid, isNewAccountValid, addNewAccountChar, removeNewAccountChar, newChar, canAddChar, isNewCharValid, loadAccounts, openAccount, addAccount, saveAccount, addChar,
            charSearch, charMatches, char, charEdit, charMails, baseItems, charItems, charBodyTemplate, charItemForms, isSavingCharItems, charItemProblems, charItemNotice,
            findChars, openChar, saveChar, applyCharGrant, sendEmotionTrigger, featherCasterName, featherTargetName, featherRevive, reviveByGuildFeather, saveBaseItem, saveCharItem, deleteCharItem, addCharItemForm, removeCharItemForm, saveCharItemForms, deleteChar,
            chat, findChatSenders, findChatTargets, sendSay, sendWhisper, sendChannelMegaphone, sendWorldMegaphone, systemNotice, sendSystemNotice, pourHotSpring,
            guilds, charGuild, guildJoin, guildRankLabel, loadGuilds, joinGuild,
            activityPeriods, periodForm, resetPeriodForm, loadActivityPeriods, editActivityPeriod, saveActivityPeriod, deleteActivityPeriod,
            receiverSearch, receiverMatches, receiver, bodyTemplate, mail, itemsPerMail, findReceivers, pickReceiver, mailToChar, mailToAccount, previewMail, sendMail, addItemForm,
            pretty: value => JSON.stringify(value, null, 2),
            dateText: milliseconds => new Date(milliseconds).toLocaleString("zh-CN"),
            utc8Text: milliseconds => utc8InputOf(milliseconds).replace("T", " "),
            featherLabel: value => ({ guild_advanced_feather: "高级羽毛", guild_highest_feather: "顶级羽毛" })[value] ?? value,
        };
    },
}).mount("#app");
