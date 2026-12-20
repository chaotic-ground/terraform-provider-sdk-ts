import { type Schema } from "./attributes.js";
export declare class Unknown {
    private readonly buffer?;
    _unknown: string;
    constructor(buffer?: (Buffer | Uint8Array) | undefined);
}
type Decodable = ArrayBufferLike | ArrayBufferView | ArrayLike<number>;
export declare const decode: (value: Decodable) => any;
export declare const encodeWithSchema: (state: unknown, schema: Schema) => Uint8Array<ArrayBufferLike>;
export declare const decodeWithSchema: (buffer: Decodable, schema: Schema) => any;
export {};
//# sourceMappingURL=codec.d.ts.map