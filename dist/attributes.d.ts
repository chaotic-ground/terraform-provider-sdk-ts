import type { MessageInitShape } from "@bufbuild/protobuf";
import { type Pipeable } from "effect/Pipeable";
import { type Schema_Attribute, type Schema_AttributeSchema, Schema_Object_NestingMode, type SchemaSchema } from "./gen/tfplugin6/tfplugin6.7_pb.js";
import type { ForceTypescriptComputation } from "./utils/ForceTypescriptComputation.js";
type SchemaMessage = MessageInitShape<typeof SchemaSchema>;
type SchemaAttributeMessage = MessageInitShape<typeof Schema_AttributeSchema>;
type AttributeType = {
    type: "any";
} | {
    type: "array";
    itemType: IAttributeType<any>;
} | {
    type: "boolean";
} | {
    type: "custom";
    custom: IAttributeType<any>;
} | {
    type: "list";
    fields: Record<string, Attribute>;
} | {
    type: "number";
} | {
    type: "object";
    fields: Record<string, Attribute>;
} | {
    type: "string";
};
type Presence = "computed" | "computed_if_not_given" | "optional" | "required" | "required_to_be_computed";
export type Attribute<TAttributeType extends AttributeType = AttributeType, TPresence extends Presence = Presence> = TAttributeType & {
    description?: string;
    requiresReplacementOnChange?: boolean;
} & {
    presence: TPresence;
};
declare abstract class BaseAttribute implements Pipeable {
    readonly description?: string;
    pipe<A>(this: A): A;
    pipe<A, B = never>(this: A, ab: (_: A) => B): B;
    pipe<A, B = never, C = never>(this: A, ab: (_: A) => B, bc: (_: B) => C): C;
    pipe<A, B = never, C = never, D = never>(this: A, ab: (_: A) => B, bc: (_: B) => C, cd: (_: C) => D): D;
    pipe<A, B = never, C = never, D = never, E = never>(this: A, ab: (_: A) => B, bc: (_: B) => C, cd: (_: C) => D, de: (_: D) => E): E;
}
declare class CustomAttribute<TType extends IAttributeType<any>, TPresence extends Presence> extends BaseAttribute {
    readonly custom: TType;
    readonly presence: TPresence;
    readonly type = "custom";
    constructor(custom: TType, presence: TPresence);
}
declare class PrimitiveAttribute<TType extends "any" | "boolean" | "number" | "string", TPresence extends Presence> extends BaseAttribute {
    readonly type: TType;
    readonly presence: TPresence;
    constructor(type: TType, presence: TPresence);
}
declare class ArrayAttribute<TItemType extends IAttributeType<any>, TPresence extends Presence> extends BaseAttribute {
    readonly itemType: TItemType;
    readonly presence: TPresence;
    readonly type = "array";
    constructor(itemType: TItemType, presence: TPresence);
}
export type AttributeFields = Record<string, Attribute>;
export type Fields = Record<string, Attribute | UnionAttribute<any>>;
declare class CompositeAttribute<TType extends "list" | "object", TPresence extends Presence, TFields extends Fields> extends BaseAttribute {
    readonly type: TType;
    readonly presence: TPresence;
    readonly fields: TFields;
    constructor(type: TType, presence: TPresence, fields: TFields);
}
export declare class UnionAttribute<TAlternatives extends AttributeFields[] = AttributeFields[]> extends BaseAttribute {
    readonly alternatives: TAlternatives;
    readonly presence: "union";
    constructor(alternatives: TAlternatives, presence?: "union");
    fieldNamesIfAllAlternativesAreSingleRequiredFields(): null | string[];
}
export declare const attributeListFrom: (fields: Fields, insideUnion?: boolean) => SchemaAttributeMessage[];
export type Schema<TFields extends Fields = Fields> = {
    attributes: TFields;
    description?: string;
};
export declare const toTerraformSchema: (schema: Schema) => SchemaMessage;
declare class SchemaInternal<TFields extends Fields> implements Pipeable {
    readonly attributes: TFields;
    constructor(attributes: TFields);
    pipe<A>(this: A): A;
    pipe<A, B = never>(this: A, ab: (_: A) => B): B;
    pipe<A, B = never, C = never>(this: A, ab: (_: A) => B, bc: (_: B) => C): C;
    pipe<A, B = never, C = never, D = never>(this: A, ab: (_: A) => B, bc: (_: B) => C, cd: (_: C) => D): D;
    pipe<A, B = never, C = never, D = never, E = never>(this: A, ab: (_: A) => B, bc: (_: B) => C, cd: (_: C) => D, de: (_: D) => E): E;
    toTerraformSchema(): import("./gen/tfplugin6/tfplugin6.7_pb.js").Schema | {
        readonly $typeName?: undefined;
        version?: bigint | undefined;
        block?: (import("./gen/tfplugin6/tfplugin6.7_pb.js").Schema_Block | {
            readonly $typeName?: undefined;
            version?: bigint | undefined;
            attributes?: (Schema_Attribute | {
                readonly $typeName?: undefined;
                name?: string | undefined;
                type?: Uint8Array<ArrayBufferLike> | undefined;
                nestedType?: (import("./gen/tfplugin6/tfplugin6.7_pb.js").Schema_Object | {
                    readonly $typeName?: undefined;
                    attributes?: (Schema_Attribute | /*elided*/ any)[] | undefined;
                    nesting?: Schema_Object_NestingMode | undefined;
                    minItems?: bigint | undefined;
                    maxItems?: bigint | undefined;
                }) | undefined;
                description?: string | undefined;
                required?: boolean | undefined;
                optional?: boolean | undefined;
                computed?: boolean | undefined;
                sensitive?: boolean | undefined;
                descriptionKind?: import("./gen/tfplugin6/tfplugin6.7_pb.js").StringKind | undefined;
                deprecated?: boolean | undefined;
            })[] | undefined;
            blockTypes?: (import("./gen/tfplugin6/tfplugin6.7_pb.js").Schema_NestedBlock | {
                readonly $typeName?: undefined;
                typeName?: string | undefined;
                block?: (import("./gen/tfplugin6/tfplugin6.7_pb.js").Schema_Block | /*elided*/ any) | undefined;
                nesting?: import("./gen/tfplugin6/tfplugin6.7_pb.js").Schema_NestedBlock_NestingMode | undefined;
                minItems?: bigint | undefined;
                maxItems?: bigint | undefined;
            })[] | undefined;
            description?: string | undefined;
            descriptionKind?: import("./gen/tfplugin6/tfplugin6.7_pb.js").StringKind | undefined;
            deprecated?: boolean | undefined;
        }) | undefined;
    };
}
export type IAttributeType<T> = {
    _T: T;
    readonly originialType: AttributeType;
};
declare class StringAttributeType implements IAttributeType<string> {
    readonly _T: string;
    readonly originialType: {
        readonly type: "string";
    };
}
export declare const attributeType: {
    string: StringAttributeType;
};
export declare const transform: <TFrom, TResult>(originalType: IAttributeType<TFrom>, fn: (value: TFrom) => TResult) => IAttributeType<TResult>;
export declare const tf: {
    optional: {
        boolean: () => PrimitiveAttribute<"boolean", "optional">;
        array: <T>(itemType: IAttributeType<T>) => ArrayAttribute<IAttributeType<T>, "optional">;
        custom: <T>(customType: IAttributeType<T>) => CustomAttribute<IAttributeType<T>, "optional">;
        string: () => PrimitiveAttribute<"string", "optional">;
        number: () => PrimitiveAttribute<"number", "optional">;
        object: <TFields extends Fields>(fields: TFields) => CompositeAttribute<"object", "optional", TFields>;
        list: <TFields extends Fields>(fields: TFields) => CompositeAttribute<"list", "optional", TFields>;
    };
    required: {
        any: () => PrimitiveAttribute<"any", "required">;
        boolean: () => PrimitiveAttribute<"boolean", "required">;
        custom: <T>(customType: IAttributeType<T>) => CustomAttribute<IAttributeType<T>, "required">;
        string: () => PrimitiveAttribute<"string", "required">;
        number: () => PrimitiveAttribute<"number", "required">;
        object: <TFields extends Fields>(fields: TFields) => CompositeAttribute<"object", "required", TFields>;
        list: <TFields extends Fields>(fields: TFields) => CompositeAttribute<"list", "required", TFields>;
    };
    computed: {
        boolean: () => PrimitiveAttribute<"boolean", "computed">;
        string: () => PrimitiveAttribute<"string", "computed">;
        number: () => PrimitiveAttribute<"number", "computed">;
        object: <TFields extends Fields>(fields: TFields) => CompositeAttribute<"object", "computed", TFields>;
        list: <TFields extends Fields>(fields: TFields) => CompositeAttribute<"list", "computed", TFields>;
    };
    computedIfNotGiven: {
        boolean: () => PrimitiveAttribute<"boolean", "computed_if_not_given">;
        custom: <T>(customType: IAttributeType<T>) => CustomAttribute<IAttributeType<T>, "computed_if_not_given">;
        string: () => PrimitiveAttribute<"string", "computed_if_not_given">;
        number: () => PrimitiveAttribute<"number", "computed_if_not_given">;
        object: <TFields extends Fields>(fields: TFields) => CompositeAttribute<"object", "computed_if_not_given", TFields>;
        list: <TFields extends Fields>(fields: TFields) => CompositeAttribute<"list", "computed_if_not_given", TFields>;
    };
    alwaysComputed: {
        boolean: () => PrimitiveAttribute<"boolean", "required_to_be_computed">;
        string: () => PrimitiveAttribute<"string", "required_to_be_computed">;
        number: () => PrimitiveAttribute<"number", "required_to_be_computed">;
        object: <TFields extends Fields>(fields: TFields) => CompositeAttribute<"object", "required_to_be_computed", TFields>;
        list: <TFields extends Fields>(fields: TFields) => CompositeAttribute<"list", "required_to_be_computed", TFields>;
    };
    union: <TAlternatives extends AttributeFields[]>(...alternatives: TAlternatives) => UnionAttribute<TAlternatives>;
};
export declare const schema: <TFields extends Fields>(fields: TFields) => SchemaInternal<TFields>;
export declare const withDescription: (description: string) => <T extends Attribute | Schema>(attributeOrSchema: T) => T & {
    description: string;
};
export declare const requiresReplacementOnChange: () => <T extends Attribute | Schema>(attributeOrSchema: T) => T & {
    requiresReplacementOnChange: boolean;
};
type ConfigForAttribute<TAttribute extends AttributeType> = ForceTypescriptComputation<TAttribute extends {
    type: "custom";
} ? TAttribute["custom"]["_T"] : TAttribute extends {
    type: "string";
} ? string : TAttribute extends {
    type: "number";
} ? number : TAttribute extends {
    type: "boolean";
} ? boolean : TAttribute extends {
    type: "any";
} ? unknown : TAttribute extends {
    type: "array";
} ? Array<TAttribute["itemType"]["_T"]> : TAttribute extends {
    type: "object";
} ? {
    [TField in keyof TAttribute["fields"] as TAttribute["fields"][TField]["presence"] extends ("computed" | "required_to_be_computed") ? never : TField]: ConfigForAttribute<TAttribute["fields"][TField]>;
} : TAttribute extends {
    type: "list";
} ? Array<{
    [TField in keyof TAttribute["fields"] as TAttribute["fields"][TField]["presence"] extends ("computed" | "required_to_be_computed") ? never : TField]: ConfigForAttribute<TAttribute["fields"][TField]>;
}> : never>;
type UnionToIntersection<U> = (U extends any ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
type UnionAttributeFields<TSchema extends Schema> = {
    [TField in keyof TSchema["attributes"]]: TSchema["attributes"][TField] extends (UnionAttribute<any>) ? TField : never;
}[keyof TSchema["attributes"]];
type Element<T> = T extends any[] ? T[number] : never;
export type ConfigForNormalAttributes<TSchema extends Schema> = {
    [TField in keyof TSchema["attributes"] as TSchema["attributes"][TField]["presence"] extends ("computed" | "union") ? never : TField]: TSchema["attributes"][TField] extends (infer TAttribute extends Attribute) ? TAttribute["presence"] extends "computed_if_not_given" | "optional" ? ConfigForAttribute<TAttribute> | null : ConfigForAttribute<TAttribute> : never;
};
type ConfigForUnionAttributes<TSchema extends Schema> = UnionAttributeFields<TSchema> extends never ? {} : Element<UnionToIntersection<{
    [TField in UnionAttributeFields<TSchema>]: TSchema["attributes"][TField] extends (UnionAttribute<Array<infer TAlternative extends AttributeFields>>) ? [
        TAlternative extends Fields ? ConfigForNormalAttributes<{
            attributes: TAlternative;
        }> : never
    ] : never;
}[UnionAttributeFields<TSchema>]>>;
export type ConfigFor<TSchema extends Schema> = ForceTypescriptComputation<ConfigForNormalAttributes<TSchema> & ConfigForUnionAttributes<TSchema>>;
type OptionalPresenceInState = "computed" | "optional";
type StateForOptionalAttributes<TSchema extends Schema> = {
    [TField in keyof TSchema["attributes"] as TSchema["attributes"][TField]["presence"] extends (OptionalPresenceInState) ? TField : never]+?: TSchema["attributes"][TField] extends (infer TAttribute extends Attribute) ? ConfigForAttribute<TAttribute> | undefined : never;
};
type StateForRequiredAttribute<TSchema extends Schema> = {
    [TField in keyof TSchema["attributes"] as TSchema["attributes"][TField]["presence"] extends ("union" | OptionalPresenceInState) ? never : TField]: TSchema["attributes"][TField] extends (infer TAttribute extends Attribute) ? ConfigForAttribute<TAttribute> : never;
};
type StateForUnionAttributes<TSchema extends Schema> = UnionAttributeFields<TSchema> extends never ? {} : Element<UnionToIntersection<{
    [TField in UnionAttributeFields<TSchema>]: TSchema["attributes"][TField] extends (UnionAttribute<Array<infer TAlternative extends AttributeFields>>) ? [
        TAlternative extends Fields ? StateForNormalAttributes<{
            attributes: TAlternative;
        }> : never
    ] : never;
}[UnionAttributeFields<TSchema>]>>;
type StateForNormalAttributes<TSchema extends Schema> = StateForOptionalAttributes<TSchema> & StateForRequiredAttribute<TSchema>;
export type StateFor<TSchema extends Schema> = ForceTypescriptComputation<StateForNormalAttributes<TSchema> & StateForUnionAttributes<TSchema>>;
export {};
//# sourceMappingURL=attributes.d.ts.map