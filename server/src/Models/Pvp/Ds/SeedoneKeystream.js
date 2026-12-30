// Seedone keystream of the engine (seedone family), used by the channel B codec.
// Wire formula:
//   V = (seed * 0x14D) mod 2^32; rsl[0] = V; rsl[V % 64] = V
//   src = IsaacInit(rsl) (golden 4x mix, pass1, pass2, no trailing generate)
//   refill once -> keystream = low byte of dest[255..0], refill per 256 bytes
//   (flat stream, no boundary-word skip)

const BLOCK_WORDS = 256;
const HALF_WORDS = 128;
const SEED_MULTIPLIER = 0x14d;
const GOLDEN_GAMMA = 0x9e3779b9;

function isaacMix(r) {
    let [a, b, c, d, e, f, g, h] = r;
    a = (a ^ (b << 11)) >>> 0;
    d = (d + a) >>> 0;
    b = ((b + c) >>> 0 ^ (c >>> 2)) >>> 0;
    e = (e + b) >>> 0;
    c = ((c + d) >>> 0 ^ (d << 8)) >>> 0;
    f = (f + c) >>> 0;
    d = ((d + e) >>> 0 ^ (e >>> 16)) >>> 0;
    g = (g + d) >>> 0;
    e = ((e + f) >>> 0 ^ (f << 10)) >>> 0;
    h = (h + e) >>> 0;
    f = ((f + g) >>> 0 ^ (g >>> 4)) >>> 0;
    a = (a + f) >>> 0;
    g = ((g + h) >>> 0 ^ (h << 8)) >>> 0;
    b = (b + g) >>> 0;
    h = ((h + a) >>> 0 ^ (a >>> 9)) >>> 0;
    c = (c + h) >>> 0;
    a = (a + b) >>> 0;
    r[0] = a; r[1] = b; r[2] = c; r[3] = d; r[4] = e; r[5] = f; r[6] = g; r[7] = h;
}

function seededRsl(seed) {
    const v = Number((BigInt(seed >>> 0) * BigInt(SEED_MULTIPLIER)) & 0xffffffffn);
    const rsl = new Uint32Array(BLOCK_WORDS);
    rsl[0] = v;
    rsl[v % 64] = v;
    return rsl;
}

function isaacInitMemory(rsl) {
    const r = new Array(8).fill(GOLDEN_GAMMA);
    for (let i = 0; i < 4; i += 1) isaacMix(r);
    const mem = new Uint32Array(BLOCK_WORDS);
    for (const table of [rsl, mem]) {
        for (let j = 0; j < BLOCK_WORDS; j += 8) {
            for (let k = 0; k < 8; k += 1) r[k] = (r[k] + table[j + k]) >>> 0;
            isaacMix(r);
            for (let k = 0; k < 8; k += 1) mem[j + k] = r[k];
        }
    }
    return mem;
}

const chainShl13 = (v) => ((v << 13) ^ v) >>> 0;
const chainShr6 = (v) => ((v >>> 6) ^ v) >>> 0;
const chainShl2 = (v) => ((v << 2) ^ v) >>> 0;
const chainShr16 = (v) => ((v >>> 16) ^ v) >>> 0;

class SeedoneState {
    constructor(seed) {
        this.src = isaacInitMemory(seededRsl(seed));
        this.dest = new Uint32Array(BLOCK_WORDS);
        this.seed1 = 0;
        this.seed2 = 0;
        this.blockCounter = 0;
        this.refill();
    }

    evolve(index, chainConstant, addend) {
        const { src, dest } = this;
        const previous = src[index];
        const updated = (src[(previous >>> 2) & 0xff] + addend + chainConstant) >>> 0;
        src[index] = updated;
        dest[index] = (previous + src[(updated >>> 10) & 0xff]) >>> 0;
    }

    mixHalf(firstWord, chain, firstAddend, messageOffset) {
        const { src, dest } = this;
        const messageAt = (word, step) => src[word + messageOffset + step];
        for (let word = firstWord; word < firstWord + HALF_WORDS; word += 4) {
            const firstChain = (chainShl13(chain) + messageAt(word, 0)) >>> 0;
            this.evolve(word, firstChain, word === 0 ? firstAddend : dest[word - 1]);
            chain = (chainShr6(firstChain) + messageAt(word, 1)) >>> 0;
            const secondChain = (chainShl2(chain) + messageAt(word, 2)) >>> 0;
            this.evolve(word + 1, chain, dest[word]);
            this.evolve(word + 2, secondChain, dest[word + 1]);
            chain = (chainShr16(secondChain) + messageAt(word, 3)) >>> 0;
            this.evolve(word + 3, chain, dest[word + 2]);
        }
        return chain;
    }

    refill() {
        this.blockCounter = (this.blockCounter + 1) >>> 0;
        const blockConstant = (this.blockCounter + this.seed2) >>> 0;
        let chain = this.mixHalf(0, this.seed1, blockConstant, HALF_WORDS);
        chain = this.mixHalf(HALF_WORDS, chain, blockConstant, -HALF_WORDS);
        this.seed1 = chain;
        this.seed2 = this.dest[BLOCK_WORDS - 1];
    }
}

// Continuous flat keystream for one direction of one connection.
export class SeedoneKeystream {
    constructor(seed) {
        this._state = new SeedoneState(seed);
        this._nextWord = BLOCK_WORDS - 1;
    }

    take(count) {
        const out = Buffer.alloc(count);
        for (let i = 0; i < count; i += 1) {
            if (this._nextWord < 0) {
                this._state.refill();
                this._nextWord = BLOCK_WORDS - 1;
            }
            out[i] = this._state.dest[this._nextWord] & 0xff;
            this._nextWord -= 1;
        }
        return out;
    }

    xorInPlace(buffer) {
        const ks = this.take(buffer.length);
        for (let i = 0; i < buffer.length; i += 1) buffer[i] ^= ks[i];
        return buffer;
    }
}
