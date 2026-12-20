/* eslint-disable @typescript-eslint/no-use-before-define */
import { ExtensionCodec, decode as msgpackDecode, encode as msgpackEncode, } from "@msgpack/msgpack";
import { UnionAttribute, } from "./attributes.js";
import { unreachable } from "./utils/unreachable.js";
export class Unknown {
    buffer;
    _unknown = "UnknownValue";
    // @ts-expect-error unused argument
    constructor(buffer) {
        this.buffer = buffer;
    }
}
const extensionCodec = new ExtensionCodec();
extensionCodec.register({
    type: 0,
    encode: (object) => {
        if (object instanceof Unknown) {
            return encode([]);
        }
        return null;
    },
    decode: (data) => {
        return new Unknown(data);
    },
});
const encode = (value) => msgpackEncode(value, { extensionCodec });
export const decode = (value) => msgpackDecode(value, { extensionCodec });
const encodeObject = (value, fields) => {
    if (value == null || value instanceof Unknown) {
        return value;
    }
    return Object.fromEntries(Object.entries(fields).flatMap(([fieldName, field]) => {
        if (field instanceof UnionAttribute) {
            return field.alternatives.flatMap((alternative) => Object.entries(encodeObject(value, alternative)));
        }
        return [[fieldName, encodeAttribute(value[fieldName], field)]];
    }));
};
const getTypeOf = (value) => {
    // ["object",{"$type":"string","createdAt":"string","status":"string"}]
    switch (typeof value) {
        case "boolean":
            return "bool";
        case "number":
        case "string":
            return typeof value;
        case "object":
            if (Array.isArray(value)) {
                return ["list", getTypeOf(value[0])];
            }
            if (value instanceof Set) {
                return ["set", getTypeOf(value.values().next().value)];
            }
            return [
                "object",
                Object.fromEntries(Object.entries(value).map(([key, childValue]) => [
                    key,
                    getTypeOf(childValue),
                ])),
            ];
    }
};
const encodeAttribute = (value, attribute) => {
    switch (attribute.type) {
        case "any": {
            const type = getTypeOf(value);
            return [Buffer.from(JSON.stringify(type)), value];
        }
        case "array":
        case "boolean":
        case "custom":
        case "number":
        case "string":
            return value;
        case "list":
            if (value == null || value instanceof Unknown) {
                return value;
            }
            return value.map((item) => encodeObject(item, attribute.fields));
        case "object":
            return encodeObject(value, attribute.fields);
        default:
            return unreachable(attribute);
    }
};
export const encodeWithSchema = (state, schema) => {
    return encode(encodeObject(state, schema.attributes));
};
const postDecodeObject = (value, fields) => {
    if (value == null || value instanceof Unknown) {
        return value;
    }
    return Object.fromEntries(Object.entries(fields).flatMap(([fieldName, field]) => {
        if (field instanceof UnionAttribute) {
            return field.alternatives.flatMap((alternative) => Object.entries(postDecodeObject(value, alternative)));
        }
        return [[fieldName, postDecodeAttribute(value[fieldName], field)]];
    }));
};
const postDecodeAttribute = (value, attribute) => {
    switch (attribute.type) {
        case "any":
            // First entry in the tuple is the type
            return value[1];
        case "array":
        case "boolean":
        case "custom":
        case "number":
        case "string":
            return value;
        case "list":
            if (value == null || value instanceof Unknown) {
                return value;
            }
            return value.map((item) => postDecodeObject(item, attribute.fields));
        case "object":
            return postDecodeObject(value, attribute.fields);
        default:
            return unreachable(attribute);
    }
};
export const decodeWithSchema = (buffer, schema) => {
    return postDecodeObject(decode(buffer), schema.attributes);
};
//# sourceMappingURL=codec.js.map