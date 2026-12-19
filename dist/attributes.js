/* eslint-disable @typescript-eslint/no-empty-object-type */
import assert from "assert";
import { pipeArguments } from "effect/Pipeable";
import { Schema_Object_NestingMode, } from "./gen/tfplugin6/tfplugin6.7_pb.js";
import { unreachable } from "./utils/unreachable.js";
class BaseAttribute {
    description;
    pipe() {
        // eslint-disable-next-line prefer-rest-params
        return pipeArguments(this, arguments);
    }
}
class CustomAttribute extends BaseAttribute {
    custom;
    presence;
    type = "custom";
    constructor(custom, presence) {
        super();
        this.custom = custom;
        this.presence = presence;
    }
}
class PrimitiveAttribute extends BaseAttribute {
    type;
    presence;
    constructor(type, presence) {
        super();
        this.type = type;
        this.presence = presence;
    }
}
class ArrayAttribute extends BaseAttribute {
    itemType;
    presence;
    type = "array";
    constructor(itemType, presence) {
        super();
        this.itemType = itemType;
        this.presence = presence;
    }
}
class CompositeAttribute extends BaseAttribute {
    type;
    presence;
    fields;
    constructor(type, presence, fields) {
        super();
        this.type = type;
        this.presence = presence;
        this.fields = fields;
    }
}
export class UnionAttribute extends BaseAttribute {
    alternatives;
    presence;
    constructor(alternatives, presence = "union") {
        super();
        this.alternatives = alternatives;
        this.presence = presence;
    }
    fieldNamesIfAllAlternativesAreSingleRequiredFields() {
        const names = this.alternatives.map((alternative) => {
            const keys = Object.keys(alternative);
            return (keys.length === 1 && alternative[keys[0]].presence === "required") ?
                keys[0]
                : null;
        });
        const filteredNames = names.filter((name) => name != null);
        return filteredNames.length === names.length ? filteredNames : null;
    }
}
const presenceFrom = (attr, insideUnion) => {
    switch (attr.presence) {
        case "computed":
        case "required_to_be_computed":
            return { required: false, optional: false, computed: true };
        case "computed_if_not_given":
            return { required: false, optional: true, computed: true };
        case "optional":
            return { required: false, optional: true, computed: false };
        case "required":
            if (insideUnion) {
                return { required: false, optional: true, computed: false };
            }
            return { required: true, optional: false, computed: false };
        default:
            return unreachable(attr.presence);
    }
};
const typeFrom = (attr) => {
    switch (attr.type) {
        case "any":
            return { type: Buffer.from('"dynamic"') };
        case "array": {
            const itemType = typeFrom(attr.itemType.originialType);
            assert(itemType.type != null, "array item type must be a primitive");
            return { type: Buffer.from(`["list",${itemType.type.toString()}]`) };
        }
        case "boolean":
            return { type: Buffer.from('"bool"') };
        case "custom":
            return typeFrom(attr.custom.originialType);
        case "list":
            return {
                nestedType: {
                    nesting: Schema_Object_NestingMode.LIST,
                    // eslint-disable-next-line @typescript-eslint/no-use-before-define
                    attributes: attributeListFrom(attr.fields),
                },
            };
        case "number":
            return { type: Buffer.from('"number"') };
        case "object":
            return {
                nestedType: {
                    nesting: Schema_Object_NestingMode.SINGLE,
                    // eslint-disable-next-line @typescript-eslint/no-use-before-define
                    attributes: attributeListFrom(attr.fields),
                },
            };
        case "string":
            return { type: Buffer.from('"string"') };
        default:
            return unreachable(attr);
    }
};
export const attributeListFrom = (fields, insideUnion = false) => {
    return Object.entries(fields).flatMap(([name, attr]) => {
        if (attr instanceof UnionAttribute) {
            return attr.alternatives.flatMap((alternative) => attributeListFrom(alternative, true));
        }
        return [
            {
                name,
                ...(attr.description != null ?
                    { description: attr.description }
                    : {}),
                ...presenceFrom(attr, insideUnion),
                ...typeFrom(attr),
            },
        ];
    });
};
export const toTerraformSchema = (schema) => {
    return {
        block: {
            attributes: attributeListFrom(schema.attributes),
            ...(schema.description != null ?
                { description: schema.description }
                : {}),
        },
    };
};
class SchemaInternal {
    attributes;
    constructor(attributes) {
        this.attributes = attributes;
    }
    pipe() {
        // eslint-disable-next-line prefer-rest-params
        return pipeArguments(this, arguments);
    }
    toTerraformSchema() {
        return toTerraformSchema(this);
    }
}
class StringAttributeType {
    _T;
    originialType = { type: "string" };
}
class TransformAttributeType {
    originalAttributeType;
    fn;
    _T;
    get originialType() {
        return this.originalAttributeType.originialType;
    }
    constructor(originalAttributeType, fn) {
        this.originalAttributeType = originalAttributeType;
        this.fn = fn;
    }
}
export const attributeType = {
    string: new StringAttributeType(),
};
export const transform = (originalType, fn) => {
    return new TransformAttributeType(originalType, fn);
};
export const tf = {
    optional: {
        boolean: () => new PrimitiveAttribute("boolean", "optional"),
        array: (itemType) => new ArrayAttribute(itemType, "optional"),
        custom: (customType) => new CustomAttribute(customType, "optional"),
        string: () => new PrimitiveAttribute("string", "optional"),
        number: () => new PrimitiveAttribute("number", "optional"),
        object: (fields) => new CompositeAttribute("object", "optional", fields),
        list: (fields) => new CompositeAttribute("list", "optional", fields),
    },
    required: {
        any: () => new PrimitiveAttribute("any", "required"),
        boolean: () => new PrimitiveAttribute("boolean", "required"),
        custom: (customType) => new CustomAttribute(customType, "required"),
        string: () => new PrimitiveAttribute("string", "required"),
        number: () => new PrimitiveAttribute("number", "required"),
        object: (fields) => new CompositeAttribute("object", "required", fields),
        list: (fields) => new CompositeAttribute("list", "required", fields),
    },
    computed: {
        boolean: () => new PrimitiveAttribute("boolean", "computed"),
        string: () => new PrimitiveAttribute("string", "computed"),
        number: () => new PrimitiveAttribute("number", "computed"),
        object: (fields) => new CompositeAttribute("object", "computed", fields),
        list: (fields) => new CompositeAttribute("list", "computed", fields),
    },
    computedIfNotGiven: {
        boolean: () => new PrimitiveAttribute("boolean", "computed_if_not_given"),
        custom: (customType) => new CustomAttribute(customType, "computed_if_not_given"),
        string: () => new PrimitiveAttribute("string", "computed_if_not_given"),
        number: () => new PrimitiveAttribute("number", "computed_if_not_given"),
        object: (fields) => new CompositeAttribute("object", "computed_if_not_given", fields),
        list: (fields) => new CompositeAttribute("list", "computed_if_not_given", fields),
    },
    // TODO: rename to computed and make computed nullableComputed instead
    // or move it into computed.nullable and computed.nonNullable
    // and maybe do the same for computedIfNotGiven
    alwaysComputed: {
        boolean: () => new PrimitiveAttribute("boolean", "required_to_be_computed"),
        string: () => new PrimitiveAttribute("string", "required_to_be_computed"),
        number: () => new PrimitiveAttribute("number", "required_to_be_computed"),
        object: (fields) => new CompositeAttribute("object", "required_to_be_computed", fields),
        list: (fields) => new CompositeAttribute("list", "required_to_be_computed", fields),
    },
    union: (...alternatives) => new UnionAttribute(alternatives),
};
export const schema = (fields) => new SchemaInternal(fields);
export const withDescription = (description) => (attributeOrSchema) => ({
    ...attributeOrSchema,
    description,
});
export const requiresReplacementOnChange = () => (attributeOrSchema) => ({
    ...attributeOrSchema,
    requiresReplacementOnChange: true,
});
//# sourceMappingURL=attributes.js.map