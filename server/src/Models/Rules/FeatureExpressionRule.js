/** @typedef {{ kind: "or" | "and", parts: FeatureNode[] } | { kind: "not", part: FeatureNode } | { kind: "name", name: string } | { kind: "empty" }} FeatureNode */

/*
 * A db3 Feature expression, read leniently: names joined by || or | (or), && or & or ; or nothing (and, binds tighter), ! (not)
 * and ( ) groups; spaces are ignored, a missing ) closes at the end, a stray ) is skipped, an empty operand is on.
 *   expression := and ('||' and)*
 *   and        := not ('&&'? not)*
 *   not        := '!' not | '(' expression ')'? | name | (empty)
 */
export class FeatureExpressionRule {
    static TOKEN = /\s*(\|\|?|&&?|;|!|\(|\)|[^\s|&;!()]+)/y;
    static OR = "||";
    static AND = "&&";

    /**
     * the Feature filter of a language mark (e.g. "zhTW"): a method feature -> on, judged leniently (on when not shown to be off):
     * - empty (null, "", spaces) -> on
     * - !<mark> anywhere -> off
     * - else the expression, a name being: a known feature -> its features value; the mark -> on; any other -> on, unless a "_"
     *   part of it is an excluded mark (case ignored)
     * @param {string} mark
     * @param {{ features: Map<string, boolean>, excludedMarks: string[] }} options features = the dictionary of known features
     * @returns {(feature: unknown) => boolean}
     */
    static filterOf(mark, { features, excludedMarks }) {
        const ownMark = mark.toLowerCase();
        const excluded = new Set(excludedMarks.map(excludedMark => excludedMark.toLowerCase()));
        const isNameOn = name => {
            const known = features.get(name);
            if (known !== undefined) return known;
            const parts = name.toLowerCase().split("_");
            return parts.includes(ownMark) || !parts.some(part => excluded.has(part));
        };
        const isOnByText = new Map();
        return feature => {
            if (feature === null || feature === undefined) return true;
            const text = String(feature);
            if (text.trim() === "") return true;
            let isOn = isOnByText.get(text);
            if (isOn === undefined) {
                const node = FeatureExpressionRule.parse(text);
                isOn = !FeatureExpressionRule.negatedNames(node).some(name => name.toLowerCase() === ownMark) && FeatureExpressionRule.isNodeOn(node, isNameOn);
                isOnByText.set(text, isOn);
            }
            return isOn;
        };
    }

    /** @param {string} text @returns {FeatureNode} */
    static parse(text) {
        const { OR, AND } = FeatureExpressionRule;
        const tokens = FeatureExpressionRule._tokensOf(text);
        let at = 0;
        const peek = () => tokens[at];
        const startsOperand = token => token !== undefined && token !== OR && token !== AND && token !== ")";
        const group = (kind, parts) => (parts.length === 1 ? parts[0] : { kind, parts });
        const expression = () => {
            const parts = [and()];
            while (peek() === OR) {
                at += 1;
                parts.push(and());
            }
            return group("or", parts);
        };
        const and = () => {
            const parts = [not()];
            for (;;) {
                if (peek() === AND) at += 1;
                else if (!startsOperand(peek())) break;
                parts.push(not());
            }
            return group("and", parts);
        };
        const not = () => {
            const token = peek();
            if (token === "!") {
                at += 1;
                return { kind: "not", part: not() };
            }
            if (token === "(") {
                at += 1;
                const inner = expression();
                if (peek() === ")") at += 1;
                return inner;
            }
            if (!startsOperand(token)) return { kind: "empty" };
            at += 1;
            return { kind: "name", name: token };
        };
        const parts = [expression()];
        while (at < tokens.length) {
            at += 1;
            if (at < tokens.length) parts.push(expression());
        }
        return group("or", parts);
    }

    /** @param {FeatureNode} node @param {(name: string) => boolean} isNameOn @returns {boolean} */
    static isNodeOn(node, isNameOn) {
        switch (node.kind) {
            case "or": return node.parts.some(part => FeatureExpressionRule.isNodeOn(part, isNameOn));
            case "and": return node.parts.every(part => FeatureExpressionRule.isNodeOn(part, isNameOn));
            case "not": return !FeatureExpressionRule.isNodeOn(node.part, isNameOn);
            case "name": return isNameOn(node.name);
            default: return true;
        }
    }

    /** the names written as !name anywhere in the expression @param {FeatureNode} node @returns {string[]} */
    static negatedNames(node) {
        switch (node.kind) {
            case "or":
            case "and": return node.parts.flatMap(part => FeatureExpressionRule.negatedNames(part));
            case "not": return node.part.kind === "name" ? [node.part.name] : FeatureExpressionRule.negatedNames(node.part);
            default: return [];
        }
    }

    /** @param {string} text @returns {string[]} the tokens, | as ||, & and ; as && */
    static _tokensOf(text) {
        const { TOKEN, OR, AND } = FeatureExpressionRule;
        const tokens = [];
        let at = 0;
        for (;;) {
            TOKEN.lastIndex = at;
            const match = TOKEN.exec(text);
            if (match === null) break;
            const token = match[1];
            tokens.push(token === "|" ? OR : token === "&" || token === ";" ? AND : token);
            at = TOKEN.lastIndex;
        }
        return tokens;
    }
}
