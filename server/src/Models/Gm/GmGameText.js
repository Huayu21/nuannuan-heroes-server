import { GmCatalog } from "./GmCatalog.js";

export class GmGameText {
    constructor(bytes) {
        this._textByToken = GmCatalog.textByTokenOf(bytes);
        this._charClasses = GmCatalog.charClassesOf(this._textByToken);
    }

    selectTextByToken() {
        return this._textByToken;
    }

    selectCharClasses() {
        return this._charClasses;
    }
}
