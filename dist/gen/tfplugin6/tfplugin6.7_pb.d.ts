import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv2";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tfplugin6/tfplugin6.7.proto.
 */
export declare const file_tfplugin6_tfplugin6_7: GenFile;
/**
 * DynamicValue is an opaque encoding of terraform data, with the field name
 * indicating the encoding scheme used.
 *
 * @generated from message tfplugin6.DynamicValue
 */
export type DynamicValue = Message<"tfplugin6.DynamicValue"> & {
    /**
     * @generated from field: bytes msgpack = 1;
     */
    msgpack: Uint8Array;
    /**
     * @generated from field: bytes json = 2;
     */
    json: Uint8Array;
};
/**
 * Describes the message tfplugin6.DynamicValue.
 * Use `create(DynamicValueSchema)` to create a new message.
 */
export declare const DynamicValueSchema: GenMessage<DynamicValue>;
/**
 * @generated from message tfplugin6.Diagnostic
 */
export type Diagnostic = Message<"tfplugin6.Diagnostic"> & {
    /**
     * @generated from field: tfplugin6.Diagnostic.Severity severity = 1;
     */
    severity: Diagnostic_Severity;
    /**
     * @generated from field: string summary = 2;
     */
    summary: string;
    /**
     * @generated from field: string detail = 3;
     */
    detail: string;
    /**
     * @generated from field: tfplugin6.AttributePath attribute = 4;
     */
    attribute?: AttributePath;
};
/**
 * Describes the message tfplugin6.Diagnostic.
 * Use `create(DiagnosticSchema)` to create a new message.
 */
export declare const DiagnosticSchema: GenMessage<Diagnostic>;
/**
 * @generated from enum tfplugin6.Diagnostic.Severity
 */
export declare enum Diagnostic_Severity {
    /**
     * @generated from enum value: INVALID = 0;
     */
    INVALID = 0,
    /**
     * @generated from enum value: ERROR = 1;
     */
    ERROR = 1,
    /**
     * @generated from enum value: WARNING = 2;
     */
    WARNING = 2
}
/**
 * Describes the enum tfplugin6.Diagnostic.Severity.
 */
export declare const Diagnostic_SeveritySchema: GenEnum<Diagnostic_Severity>;
/**
 * @generated from message tfplugin6.FunctionError
 */
export type FunctionError = Message<"tfplugin6.FunctionError"> & {
    /**
     * @generated from field: string text = 1;
     */
    text: string;
    /**
     * The optional function_argument records the index position of the
     * argument which caused the error.
     *
     * @generated from field: optional int64 function_argument = 2;
     */
    functionArgument?: bigint;
};
/**
 * Describes the message tfplugin6.FunctionError.
 * Use `create(FunctionErrorSchema)` to create a new message.
 */
export declare const FunctionErrorSchema: GenMessage<FunctionError>;
/**
 * @generated from message tfplugin6.AttributePath
 */
export type AttributePath = Message<"tfplugin6.AttributePath"> & {
    /**
     * @generated from field: repeated tfplugin6.AttributePath.Step steps = 1;
     */
    steps: AttributePath_Step[];
};
/**
 * Describes the message tfplugin6.AttributePath.
 * Use `create(AttributePathSchema)` to create a new message.
 */
export declare const AttributePathSchema: GenMessage<AttributePath>;
/**
 * @generated from message tfplugin6.AttributePath.Step
 */
export type AttributePath_Step = Message<"tfplugin6.AttributePath.Step"> & {
    /**
     * @generated from oneof tfplugin6.AttributePath.Step.selector
     */
    selector: {
        /**
         * Set "attribute_name" to represent looking up an attribute
         * in the current object value.
         *
         * @generated from field: string attribute_name = 1;
         */
        value: string;
        case: "attributeName";
    } | {
        /**
         * Set "element_key_*" to represent looking up an element in
         * an indexable collection type.
         *
         * @generated from field: string element_key_string = 2;
         */
        value: string;
        case: "elementKeyString";
    } | {
        /**
         * @generated from field: int64 element_key_int = 3;
         */
        value: bigint;
        case: "elementKeyInt";
    } | {
        case: undefined;
        value?: undefined;
    };
};
/**
 * Describes the message tfplugin6.AttributePath.Step.
 * Use `create(AttributePath_StepSchema)` to create a new message.
 */
export declare const AttributePath_StepSchema: GenMessage<AttributePath_Step>;
/**
 * @generated from message tfplugin6.StopProvider
 */
export type StopProvider = Message<"tfplugin6.StopProvider"> & {};
/**
 * Describes the message tfplugin6.StopProvider.
 * Use `create(StopProviderSchema)` to create a new message.
 */
export declare const StopProviderSchema: GenMessage<StopProvider>;
/**
 * @generated from message tfplugin6.StopProvider.Request
 */
export type StopProvider_Request = Message<"tfplugin6.StopProvider.Request"> & {};
/**
 * Describes the message tfplugin6.StopProvider.Request.
 * Use `create(StopProvider_RequestSchema)` to create a new message.
 */
export declare const StopProvider_RequestSchema: GenMessage<StopProvider_Request>;
/**
 * @generated from message tfplugin6.StopProvider.Response
 */
export type StopProvider_Response = Message<"tfplugin6.StopProvider.Response"> & {
    /**
     * @generated from field: string Error = 1;
     */
    Error: string;
};
/**
 * Describes the message tfplugin6.StopProvider.Response.
 * Use `create(StopProvider_ResponseSchema)` to create a new message.
 */
export declare const StopProvider_ResponseSchema: GenMessage<StopProvider_Response>;
/**
 * RawState holds the stored state for a resource to be upgraded by the
 * provider. It can be in one of two formats, the current json encoded format
 * in bytes, or the legacy flatmap format as a map of strings.
 *
 * @generated from message tfplugin6.RawState
 */
export type RawState = Message<"tfplugin6.RawState"> & {
    /**
     * @generated from field: bytes json = 1;
     */
    json: Uint8Array;
    /**
     * @generated from field: map<string, string> flatmap = 2;
     */
    flatmap: {
        [key: string]: string;
    };
};
/**
 * Describes the message tfplugin6.RawState.
 * Use `create(RawStateSchema)` to create a new message.
 */
export declare const RawStateSchema: GenMessage<RawState>;
/**
 * Schema is the configuration schema for a Resource or Provider.
 *
 * @generated from message tfplugin6.Schema
 */
export type Schema = Message<"tfplugin6.Schema"> & {
    /**
     * The version of the schema.
     * Schemas are versioned, so that providers can upgrade a saved resource
     * state when the schema is changed.
     *
     * @generated from field: int64 version = 1;
     */
    version: bigint;
    /**
     * Block is the top level configuration block for this schema.
     *
     * @generated from field: tfplugin6.Schema.Block block = 2;
     */
    block?: Schema_Block;
};
/**
 * Describes the message tfplugin6.Schema.
 * Use `create(SchemaSchema)` to create a new message.
 */
export declare const SchemaSchema: GenMessage<Schema>;
/**
 * @generated from message tfplugin6.Schema.Block
 */
export type Schema_Block = Message<"tfplugin6.Schema.Block"> & {
    /**
     * @generated from field: int64 version = 1;
     */
    version: bigint;
    /**
     * @generated from field: repeated tfplugin6.Schema.Attribute attributes = 2;
     */
    attributes: Schema_Attribute[];
    /**
     * @generated from field: repeated tfplugin6.Schema.NestedBlock block_types = 3;
     */
    blockTypes: Schema_NestedBlock[];
    /**
     * @generated from field: string description = 4;
     */
    description: string;
    /**
     * @generated from field: tfplugin6.StringKind description_kind = 5;
     */
    descriptionKind: StringKind;
    /**
     * @generated from field: bool deprecated = 6;
     */
    deprecated: boolean;
};
/**
 * Describes the message tfplugin6.Schema.Block.
 * Use `create(Schema_BlockSchema)` to create a new message.
 */
export declare const Schema_BlockSchema: GenMessage<Schema_Block>;
/**
 * @generated from message tfplugin6.Schema.Attribute
 */
export type Schema_Attribute = Message<"tfplugin6.Schema.Attribute"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: bytes type = 2;
     */
    type: Uint8Array;
    /**
     * @generated from field: tfplugin6.Schema.Object nested_type = 10;
     */
    nestedType?: Schema_Object;
    /**
     * @generated from field: string description = 3;
     */
    description: string;
    /**
     * @generated from field: bool required = 4;
     */
    required: boolean;
    /**
     * @generated from field: bool optional = 5;
     */
    optional: boolean;
    /**
     * @generated from field: bool computed = 6;
     */
    computed: boolean;
    /**
     * @generated from field: bool sensitive = 7;
     */
    sensitive: boolean;
    /**
     * @generated from field: tfplugin6.StringKind description_kind = 8;
     */
    descriptionKind: StringKind;
    /**
     * @generated from field: bool deprecated = 9;
     */
    deprecated: boolean;
};
/**
 * Describes the message tfplugin6.Schema.Attribute.
 * Use `create(Schema_AttributeSchema)` to create a new message.
 */
export declare const Schema_AttributeSchema: GenMessage<Schema_Attribute>;
/**
 * @generated from message tfplugin6.Schema.NestedBlock
 */
export type Schema_NestedBlock = Message<"tfplugin6.Schema.NestedBlock"> & {
    /**
     * @generated from field: string type_name = 1;
     */
    typeName: string;
    /**
     * @generated from field: tfplugin6.Schema.Block block = 2;
     */
    block?: Schema_Block;
    /**
     * @generated from field: tfplugin6.Schema.NestedBlock.NestingMode nesting = 3;
     */
    nesting: Schema_NestedBlock_NestingMode;
    /**
     * @generated from field: int64 min_items = 4;
     */
    minItems: bigint;
    /**
     * @generated from field: int64 max_items = 5;
     */
    maxItems: bigint;
};
/**
 * Describes the message tfplugin6.Schema.NestedBlock.
 * Use `create(Schema_NestedBlockSchema)` to create a new message.
 */
export declare const Schema_NestedBlockSchema: GenMessage<Schema_NestedBlock>;
/**
 * @generated from enum tfplugin6.Schema.NestedBlock.NestingMode
 */
export declare enum Schema_NestedBlock_NestingMode {
    /**
     * @generated from enum value: INVALID = 0;
     */
    INVALID = 0,
    /**
     * @generated from enum value: SINGLE = 1;
     */
    SINGLE = 1,
    /**
     * @generated from enum value: LIST = 2;
     */
    LIST = 2,
    /**
     * @generated from enum value: SET = 3;
     */
    SET = 3,
    /**
     * @generated from enum value: MAP = 4;
     */
    MAP = 4,
    /**
     * @generated from enum value: GROUP = 5;
     */
    GROUP = 5
}
/**
 * Describes the enum tfplugin6.Schema.NestedBlock.NestingMode.
 */
export declare const Schema_NestedBlock_NestingModeSchema: GenEnum<Schema_NestedBlock_NestingMode>;
/**
 * @generated from message tfplugin6.Schema.Object
 */
export type Schema_Object = Message<"tfplugin6.Schema.Object"> & {
    /**
     * @generated from field: repeated tfplugin6.Schema.Attribute attributes = 1;
     */
    attributes: Schema_Attribute[];
    /**
     * @generated from field: tfplugin6.Schema.Object.NestingMode nesting = 3;
     */
    nesting: Schema_Object_NestingMode;
    /**
     * MinItems and MaxItems were never used in the protocol, and have no
     * effect on validation.
     *
     * @generated from field: int64 min_items = 4 [deprecated = true];
     * @deprecated
     */
    minItems: bigint;
    /**
     * @generated from field: int64 max_items = 5 [deprecated = true];
     * @deprecated
     */
    maxItems: bigint;
};
/**
 * Describes the message tfplugin6.Schema.Object.
 * Use `create(Schema_ObjectSchema)` to create a new message.
 */
export declare const Schema_ObjectSchema: GenMessage<Schema_Object>;
/**
 * @generated from enum tfplugin6.Schema.Object.NestingMode
 */
export declare enum Schema_Object_NestingMode {
    /**
     * @generated from enum value: INVALID = 0;
     */
    INVALID = 0,
    /**
     * @generated from enum value: SINGLE = 1;
     */
    SINGLE = 1,
    /**
     * @generated from enum value: LIST = 2;
     */
    LIST = 2,
    /**
     * @generated from enum value: SET = 3;
     */
    SET = 3,
    /**
     * @generated from enum value: MAP = 4;
     */
    MAP = 4
}
/**
 * Describes the enum tfplugin6.Schema.Object.NestingMode.
 */
export declare const Schema_Object_NestingModeSchema: GenEnum<Schema_Object_NestingMode>;
/**
 * @generated from message tfplugin6.Function
 */
export type Function = Message<"tfplugin6.Function"> & {
    /**
     * parameters is the ordered list of positional function parameters.
     *
     * @generated from field: repeated tfplugin6.Function.Parameter parameters = 1;
     */
    parameters: Function_Parameter[];
    /**
     * variadic_parameter is an optional final parameter which accepts
     * zero or more argument values, in which Terraform will send an
     * ordered list of the parameter type.
     *
     * @generated from field: tfplugin6.Function.Parameter variadic_parameter = 2;
     */
    variadicParameter?: Function_Parameter;
    /**
     * Return is the function return parameter.
     *
     * @generated from field: tfplugin6.Function.Return return = 3;
     */
    return?: Function_Return;
    /**
     * summary is the human-readable shortened documentation for the function.
     *
     * @generated from field: string summary = 4;
     */
    summary: string;
    /**
     * description is human-readable documentation for the function.
     *
     * @generated from field: string description = 5;
     */
    description: string;
    /**
     * description_kind is the formatting of the description.
     *
     * @generated from field: tfplugin6.StringKind description_kind = 6;
     */
    descriptionKind: StringKind;
    /**
     * deprecation_message is human-readable documentation if the
     * function is deprecated.
     *
     * @generated from field: string deprecation_message = 7;
     */
    deprecationMessage: string;
};
/**
 * Describes the message tfplugin6.Function.
 * Use `create(FunctionSchema)` to create a new message.
 */
export declare const FunctionSchema: GenMessage<Function>;
/**
 * @generated from message tfplugin6.Function.Parameter
 */
export type Function_Parameter = Message<"tfplugin6.Function.Parameter"> & {
    /**
     * name is the human-readable display name for the parameter.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * type is the type constraint for the parameter.
     *
     * @generated from field: bytes type = 2;
     */
    type: Uint8Array;
    /**
     * allow_null_value when enabled denotes that a null argument value can
     * be passed to the provider. When disabled, Terraform returns an error
     * if the argument value is null.
     *
     * @generated from field: bool allow_null_value = 3;
     */
    allowNullValue: boolean;
    /**
     * allow_unknown_values when enabled denotes that only wholly known
     * argument values will be passed to the provider. When disabled,
     * Terraform skips the function call entirely and assumes an unknown
     * value result from the function.
     *
     * @generated from field: bool allow_unknown_values = 4;
     */
    allowUnknownValues: boolean;
    /**
     * description is human-readable documentation for the parameter.
     *
     * @generated from field: string description = 5;
     */
    description: string;
    /**
     * description_kind is the formatting of the description.
     *
     * @generated from field: tfplugin6.StringKind description_kind = 6;
     */
    descriptionKind: StringKind;
};
/**
 * Describes the message tfplugin6.Function.Parameter.
 * Use `create(Function_ParameterSchema)` to create a new message.
 */
export declare const Function_ParameterSchema: GenMessage<Function_Parameter>;
/**
 * @generated from message tfplugin6.Function.Return
 */
export type Function_Return = Message<"tfplugin6.Function.Return"> & {
    /**
     * type is the type constraint for the function result.
     *
     * @generated from field: bytes type = 1;
     */
    type: Uint8Array;
};
/**
 * Describes the message tfplugin6.Function.Return.
 * Use `create(Function_ReturnSchema)` to create a new message.
 */
export declare const Function_ReturnSchema: GenMessage<Function_Return>;
/**
 * ServerCapabilities allows providers to communicate extra information
 * regarding supported protocol features. This is used to indicate
 * availability of certain forward-compatible changes which may be optional
 * in a major protocol version, but cannot be tested for directly.
 *
 * @generated from message tfplugin6.ServerCapabilities
 */
export type ServerCapabilities = Message<"tfplugin6.ServerCapabilities"> & {
    /**
     * The plan_destroy capability signals that a provider expects a call
     * to PlanResourceChange when a resource is going to be destroyed.
     *
     * @generated from field: bool plan_destroy = 1;
     */
    planDestroy: boolean;
    /**
     * The get_provider_schema_optional capability indicates that this
     * provider does not require calling GetProviderSchema to operate
     * normally, and the caller can used a cached copy of the provider's
     * schema.
     *
     * @generated from field: bool get_provider_schema_optional = 2;
     */
    getProviderSchemaOptional: boolean;
    /**
     * The move_resource_state capability signals that a provider supports the
     * MoveResourceState RPC.
     *
     * @generated from field: bool move_resource_state = 3;
     */
    moveResourceState: boolean;
};
/**
 * Describes the message tfplugin6.ServerCapabilities.
 * Use `create(ServerCapabilitiesSchema)` to create a new message.
 */
export declare const ServerCapabilitiesSchema: GenMessage<ServerCapabilities>;
/**
 * ClientCapabilities allows Terraform to publish information regarding
 * supported protocol features. This is used to indicate availability of
 * certain forward-compatible changes which may be optional in a major
 * protocol version, but cannot be tested for directly.
 *
 * @generated from message tfplugin6.ClientCapabilities
 */
export type ClientCapabilities = Message<"tfplugin6.ClientCapabilities"> & {
    /**
     * The deferral_allowed capability signals that the client is able to
     * handle deferred responses from the provider.
     *
     * @generated from field: bool deferral_allowed = 1;
     */
    deferralAllowed: boolean;
};
/**
 * Describes the message tfplugin6.ClientCapabilities.
 * Use `create(ClientCapabilitiesSchema)` to create a new message.
 */
export declare const ClientCapabilitiesSchema: GenMessage<ClientCapabilities>;
/**
 * Deferred is a message that indicates that change is deferred for a reason.
 *
 * @generated from message tfplugin6.Deferred
 */
export type Deferred = Message<"tfplugin6.Deferred"> & {
    /**
     * reason is the reason for deferring the change.
     *
     * @generated from field: tfplugin6.Deferred.Reason reason = 1;
     */
    reason: Deferred_Reason;
};
/**
 * Describes the message tfplugin6.Deferred.
 * Use `create(DeferredSchema)` to create a new message.
 */
export declare const DeferredSchema: GenMessage<Deferred>;
/**
 * Reason is the reason for deferring the change.
 *
 * @generated from enum tfplugin6.Deferred.Reason
 */
export declare enum Deferred_Reason {
    /**
     * UNKNOWN is the default value, and should not be used.
     *
     * @generated from enum value: UNKNOWN = 0;
     */
    UNKNOWN = 0,
    /**
     * RESOURCE_CONFIG_UNKNOWN is used when the config is partially unknown and
     * the real values need to be known before the change can be planned.
     *
     * @generated from enum value: RESOURCE_CONFIG_UNKNOWN = 1;
     */
    RESOURCE_CONFIG_UNKNOWN = 1,
    /**
     * PROVIDER_CONFIG_UNKNOWN is used when parts of the provider configuration
     * are unknown, e.g. the provider configuration is only known after the
     * apply is done.
     *
     * @generated from enum value: PROVIDER_CONFIG_UNKNOWN = 2;
     */
    PROVIDER_CONFIG_UNKNOWN = 2,
    /**
     * ABSENT_PREREQ is used when a hard dependency has not been satisfied.
     *
     * @generated from enum value: ABSENT_PREREQ = 3;
     */
    ABSENT_PREREQ = 3
}
/**
 * Describes the enum tfplugin6.Deferred.Reason.
 */
export declare const Deferred_ReasonSchema: GenEnum<Deferred_Reason>;
/**
 * @generated from message tfplugin6.GetMetadata
 */
export type GetMetadata = Message<"tfplugin6.GetMetadata"> & {};
/**
 * Describes the message tfplugin6.GetMetadata.
 * Use `create(GetMetadataSchema)` to create a new message.
 */
export declare const GetMetadataSchema: GenMessage<GetMetadata>;
/**
 * @generated from message tfplugin6.GetMetadata.Request
 */
export type GetMetadata_Request = Message<"tfplugin6.GetMetadata.Request"> & {};
/**
 * Describes the message tfplugin6.GetMetadata.Request.
 * Use `create(GetMetadata_RequestSchema)` to create a new message.
 */
export declare const GetMetadata_RequestSchema: GenMessage<GetMetadata_Request>;
/**
 * @generated from message tfplugin6.GetMetadata.Response
 */
export type GetMetadata_Response = Message<"tfplugin6.GetMetadata.Response"> & {
    /**
     * @generated from field: tfplugin6.ServerCapabilities server_capabilities = 1;
     */
    serverCapabilities?: ServerCapabilities;
    /**
     * @generated from field: repeated tfplugin6.Diagnostic diagnostics = 2;
     */
    diagnostics: Diagnostic[];
    /**
     * @generated from field: repeated tfplugin6.GetMetadata.DataSourceMetadata data_sources = 3;
     */
    dataSources: GetMetadata_DataSourceMetadata[];
    /**
     * @generated from field: repeated tfplugin6.GetMetadata.ResourceMetadata resources = 4;
     */
    resources: GetMetadata_ResourceMetadata[];
    /**
     * functions returns metadata for any functions.
     *
     * @generated from field: repeated tfplugin6.GetMetadata.FunctionMetadata functions = 5;
     */
    functions: GetMetadata_FunctionMetadata[];
    /**
     * @generated from field: repeated tfplugin6.GetMetadata.EphemeralMetadata ephemeral_resources = 6;
     */
    ephemeralResources: GetMetadata_EphemeralMetadata[];
};
/**
 * Describes the message tfplugin6.GetMetadata.Response.
 * Use `create(GetMetadata_ResponseSchema)` to create a new message.
 */
export declare const GetMetadata_ResponseSchema: GenMessage<GetMetadata_Response>;
/**
 * @generated from message tfplugin6.GetMetadata.EphemeralMetadata
 */
export type GetMetadata_EphemeralMetadata = Message<"tfplugin6.GetMetadata.EphemeralMetadata"> & {
    /**
     * @generated from field: string type_name = 1;
     */
    typeName: string;
};
/**
 * Describes the message tfplugin6.GetMetadata.EphemeralMetadata.
 * Use `create(GetMetadata_EphemeralMetadataSchema)` to create a new message.
 */
export declare const GetMetadata_EphemeralMetadataSchema: GenMessage<GetMetadata_EphemeralMetadata>;
/**
 * @generated from message tfplugin6.GetMetadata.FunctionMetadata
 */
export type GetMetadata_FunctionMetadata = Message<"tfplugin6.GetMetadata.FunctionMetadata"> & {
    /**
     * name is the function name.
     *
     * @generated from field: string name = 1;
     */
    name: string;
};
/**
 * Describes the message tfplugin6.GetMetadata.FunctionMetadata.
 * Use `create(GetMetadata_FunctionMetadataSchema)` to create a new message.
 */
export declare const GetMetadata_FunctionMetadataSchema: GenMessage<GetMetadata_FunctionMetadata>;
/**
 * @generated from message tfplugin6.GetMetadata.DataSourceMetadata
 */
export type GetMetadata_DataSourceMetadata = Message<"tfplugin6.GetMetadata.DataSourceMetadata"> & {
    /**
     * @generated from field: string type_name = 1;
     */
    typeName: string;
};
/**
 * Describes the message tfplugin6.GetMetadata.DataSourceMetadata.
 * Use `create(GetMetadata_DataSourceMetadataSchema)` to create a new message.
 */
export declare const GetMetadata_DataSourceMetadataSchema: GenMessage<GetMetadata_DataSourceMetadata>;
/**
 * @generated from message tfplugin6.GetMetadata.ResourceMetadata
 */
export type GetMetadata_ResourceMetadata = Message<"tfplugin6.GetMetadata.ResourceMetadata"> & {
    /**
     * @generated from field: string type_name = 1;
     */
    typeName: string;
};
/**
 * Describes the message tfplugin6.GetMetadata.ResourceMetadata.
 * Use `create(GetMetadata_ResourceMetadataSchema)` to create a new message.
 */
export declare const GetMetadata_ResourceMetadataSchema: GenMessage<GetMetadata_ResourceMetadata>;
/**
 * @generated from message tfplugin6.GetProviderSchema
 */
export type GetProviderSchema = Message<"tfplugin6.GetProviderSchema"> & {};
/**
 * Describes the message tfplugin6.GetProviderSchema.
 * Use `create(GetProviderSchemaSchema)` to create a new message.
 */
export declare const GetProviderSchemaSchema: GenMessage<GetProviderSchema>;
/**
 * @generated from message tfplugin6.GetProviderSchema.Request
 */
export type GetProviderSchema_Request = Message<"tfplugin6.GetProviderSchema.Request"> & {};
/**
 * Describes the message tfplugin6.GetProviderSchema.Request.
 * Use `create(GetProviderSchema_RequestSchema)` to create a new message.
 */
export declare const GetProviderSchema_RequestSchema: GenMessage<GetProviderSchema_Request>;
/**
 * @generated from message tfplugin6.GetProviderSchema.Response
 */
export type GetProviderSchema_Response = Message<"tfplugin6.GetProviderSchema.Response"> & {
    /**
     * @generated from field: tfplugin6.Schema provider = 1;
     */
    provider?: Schema;
    /**
     * @generated from field: map<string, tfplugin6.Schema> resource_schemas = 2;
     */
    resourceSchemas: {
        [key: string]: Schema;
    };
    /**
     * @generated from field: map<string, tfplugin6.Schema> data_source_schemas = 3;
     */
    dataSourceSchemas: {
        [key: string]: Schema;
    };
    /**
     * @generated from field: map<string, tfplugin6.Function> functions = 7;
     */
    functions: {
        [key: string]: Function;
    };
    /**
     * @generated from field: map<string, tfplugin6.Schema> ephemeral_resource_schemas = 8;
     */
    ephemeralResourceSchemas: {
        [key: string]: Schema;
    };
    /**
     * @generated from field: repeated tfplugin6.Diagnostic diagnostics = 4;
     */
    diagnostics: Diagnostic[];
    /**
     * @generated from field: tfplugin6.Schema provider_meta = 5;
     */
    providerMeta?: Schema;
    /**
     * @generated from field: tfplugin6.ServerCapabilities server_capabilities = 6;
     */
    serverCapabilities?: ServerCapabilities;
};
/**
 * Describes the message tfplugin6.GetProviderSchema.Response.
 * Use `create(GetProviderSchema_ResponseSchema)` to create a new message.
 */
export declare const GetProviderSchema_ResponseSchema: GenMessage<GetProviderSchema_Response>;
/**
 * @generated from message tfplugin6.ValidateProviderConfig
 */
export type ValidateProviderConfig = Message<"tfplugin6.ValidateProviderConfig"> & {};
/**
 * Describes the message tfplugin6.ValidateProviderConfig.
 * Use `create(ValidateProviderConfigSchema)` to create a new message.
 */
export declare const ValidateProviderConfigSchema: GenMessage<ValidateProviderConfig>;
/**
 * @generated from message tfplugin6.ValidateProviderConfig.Request
 */
export type ValidateProviderConfig_Request = Message<"tfplugin6.ValidateProviderConfig.Request"> & {
    /**
     * @generated from field: tfplugin6.DynamicValue config = 1;
     */
    config?: DynamicValue;
};
/**
 * Describes the message tfplugin6.ValidateProviderConfig.Request.
 * Use `create(ValidateProviderConfig_RequestSchema)` to create a new message.
 */
export declare const ValidateProviderConfig_RequestSchema: GenMessage<ValidateProviderConfig_Request>;
/**
 * @generated from message tfplugin6.ValidateProviderConfig.Response
 */
export type ValidateProviderConfig_Response = Message<"tfplugin6.ValidateProviderConfig.Response"> & {
    /**
     * @generated from field: repeated tfplugin6.Diagnostic diagnostics = 2;
     */
    diagnostics: Diagnostic[];
};
/**
 * Describes the message tfplugin6.ValidateProviderConfig.Response.
 * Use `create(ValidateProviderConfig_ResponseSchema)` to create a new message.
 */
export declare const ValidateProviderConfig_ResponseSchema: GenMessage<ValidateProviderConfig_Response>;
/**
 * @generated from message tfplugin6.UpgradeResourceState
 */
export type UpgradeResourceState = Message<"tfplugin6.UpgradeResourceState"> & {};
/**
 * Describes the message tfplugin6.UpgradeResourceState.
 * Use `create(UpgradeResourceStateSchema)` to create a new message.
 */
export declare const UpgradeResourceStateSchema: GenMessage<UpgradeResourceState>;
/**
 * Request is the message that is sent to the provider during the
 * UpgradeResourceState RPC.
 *
 * This message intentionally does not include configuration data as any
 * configuration-based or configuration-conditional changes should occur
 * during the PlanResourceChange RPC. Additionally, the configuration is
 * not guaranteed to exist (in the case of resource destruction), be wholly
 * known, nor match the given prior state, which could lead to unexpected
 * provider behaviors for practitioners.
 *
 * @generated from message tfplugin6.UpgradeResourceState.Request
 */
export type UpgradeResourceState_Request = Message<"tfplugin6.UpgradeResourceState.Request"> & {
    /**
     * @generated from field: string type_name = 1;
     */
    typeName: string;
    /**
     * version is the schema_version number recorded in the state file
     *
     * @generated from field: int64 version = 2;
     */
    version: bigint;
    /**
     * raw_state is the raw states as stored for the resource.  Core does
     * not have access to the schema of prior_version, so it's the
     * provider's responsibility to interpret this value using the
     * appropriate older schema. The raw_state will be the json encoded
     * state, or a legacy flat-mapped format.
     *
     * @generated from field: tfplugin6.RawState raw_state = 3;
     */
    rawState?: RawState;
};
/**
 * Describes the message tfplugin6.UpgradeResourceState.Request.
 * Use `create(UpgradeResourceState_RequestSchema)` to create a new message.
 */
export declare const UpgradeResourceState_RequestSchema: GenMessage<UpgradeResourceState_Request>;
/**
 * @generated from message tfplugin6.UpgradeResourceState.Response
 */
export type UpgradeResourceState_Response = Message<"tfplugin6.UpgradeResourceState.Response"> & {
    /**
     * new_state is a msgpack-encoded data structure that, when interpreted with
     * the _current_ schema for this resource type, is functionally equivalent
     * to that which was given in prior_state_raw.
     *
     * @generated from field: tfplugin6.DynamicValue upgraded_state = 1;
     */
    upgradedState?: DynamicValue;
    /**
     * diagnostics describes any errors encountered during migration that could
     * not be safely resolved, and warnings about any possibly-risky assumptions
     * made in the upgrade process.
     *
     * @generated from field: repeated tfplugin6.Diagnostic diagnostics = 2;
     */
    diagnostics: Diagnostic[];
};
/**
 * Describes the message tfplugin6.UpgradeResourceState.Response.
 * Use `create(UpgradeResourceState_ResponseSchema)` to create a new message.
 */
export declare const UpgradeResourceState_ResponseSchema: GenMessage<UpgradeResourceState_Response>;
/**
 * @generated from message tfplugin6.ValidateResourceConfig
 */
export type ValidateResourceConfig = Message<"tfplugin6.ValidateResourceConfig"> & {};
/**
 * Describes the message tfplugin6.ValidateResourceConfig.
 * Use `create(ValidateResourceConfigSchema)` to create a new message.
 */
export declare const ValidateResourceConfigSchema: GenMessage<ValidateResourceConfig>;
/**
 * @generated from message tfplugin6.ValidateResourceConfig.Request
 */
export type ValidateResourceConfig_Request = Message<"tfplugin6.ValidateResourceConfig.Request"> & {
    /**
     * @generated from field: string type_name = 1;
     */
    typeName: string;
    /**
     * @generated from field: tfplugin6.DynamicValue config = 2;
     */
    config?: DynamicValue;
};
/**
 * Describes the message tfplugin6.ValidateResourceConfig.Request.
 * Use `create(ValidateResourceConfig_RequestSchema)` to create a new message.
 */
export declare const ValidateResourceConfig_RequestSchema: GenMessage<ValidateResourceConfig_Request>;
/**
 * @generated from message tfplugin6.ValidateResourceConfig.Response
 */
export type ValidateResourceConfig_Response = Message<"tfplugin6.ValidateResourceConfig.Response"> & {
    /**
     * @generated from field: repeated tfplugin6.Diagnostic diagnostics = 1;
     */
    diagnostics: Diagnostic[];
};
/**
 * Describes the message tfplugin6.ValidateResourceConfig.Response.
 * Use `create(ValidateResourceConfig_ResponseSchema)` to create a new message.
 */
export declare const ValidateResourceConfig_ResponseSchema: GenMessage<ValidateResourceConfig_Response>;
/**
 * @generated from message tfplugin6.ValidateDataResourceConfig
 */
export type ValidateDataResourceConfig = Message<"tfplugin6.ValidateDataResourceConfig"> & {};
/**
 * Describes the message tfplugin6.ValidateDataResourceConfig.
 * Use `create(ValidateDataResourceConfigSchema)` to create a new message.
 */
export declare const ValidateDataResourceConfigSchema: GenMessage<ValidateDataResourceConfig>;
/**
 * @generated from message tfplugin6.ValidateDataResourceConfig.Request
 */
export type ValidateDataResourceConfig_Request = Message<"tfplugin6.ValidateDataResourceConfig.Request"> & {
    /**
     * @generated from field: string type_name = 1;
     */
    typeName: string;
    /**
     * @generated from field: tfplugin6.DynamicValue config = 2;
     */
    config?: DynamicValue;
};
/**
 * Describes the message tfplugin6.ValidateDataResourceConfig.Request.
 * Use `create(ValidateDataResourceConfig_RequestSchema)` to create a new message.
 */
export declare const ValidateDataResourceConfig_RequestSchema: GenMessage<ValidateDataResourceConfig_Request>;
/**
 * @generated from message tfplugin6.ValidateDataResourceConfig.Response
 */
export type ValidateDataResourceConfig_Response = Message<"tfplugin6.ValidateDataResourceConfig.Response"> & {
    /**
     * @generated from field: repeated tfplugin6.Diagnostic diagnostics = 1;
     */
    diagnostics: Diagnostic[];
};
/**
 * Describes the message tfplugin6.ValidateDataResourceConfig.Response.
 * Use `create(ValidateDataResourceConfig_ResponseSchema)` to create a new message.
 */
export declare const ValidateDataResourceConfig_ResponseSchema: GenMessage<ValidateDataResourceConfig_Response>;
/**
 * @generated from message tfplugin6.ValidateEphemeralResourceConfig
 */
export type ValidateEphemeralResourceConfig = Message<"tfplugin6.ValidateEphemeralResourceConfig"> & {};
/**
 * Describes the message tfplugin6.ValidateEphemeralResourceConfig.
 * Use `create(ValidateEphemeralResourceConfigSchema)` to create a new message.
 */
export declare const ValidateEphemeralResourceConfigSchema: GenMessage<ValidateEphemeralResourceConfig>;
/**
 * @generated from message tfplugin6.ValidateEphemeralResourceConfig.Request
 */
export type ValidateEphemeralResourceConfig_Request = Message<"tfplugin6.ValidateEphemeralResourceConfig.Request"> & {
    /**
     * @generated from field: string type_name = 1;
     */
    typeName: string;
    /**
     * @generated from field: tfplugin6.DynamicValue config = 2;
     */
    config?: DynamicValue;
};
/**
 * Describes the message tfplugin6.ValidateEphemeralResourceConfig.Request.
 * Use `create(ValidateEphemeralResourceConfig_RequestSchema)` to create a new message.
 */
export declare const ValidateEphemeralResourceConfig_RequestSchema: GenMessage<ValidateEphemeralResourceConfig_Request>;
/**
 * @generated from message tfplugin6.ValidateEphemeralResourceConfig.Response
 */
export type ValidateEphemeralResourceConfig_Response = Message<"tfplugin6.ValidateEphemeralResourceConfig.Response"> & {
    /**
     * @generated from field: repeated tfplugin6.Diagnostic diagnostics = 1;
     */
    diagnostics: Diagnostic[];
};
/**
 * Describes the message tfplugin6.ValidateEphemeralResourceConfig.Response.
 * Use `create(ValidateEphemeralResourceConfig_ResponseSchema)` to create a new message.
 */
export declare const ValidateEphemeralResourceConfig_ResponseSchema: GenMessage<ValidateEphemeralResourceConfig_Response>;
/**
 * @generated from message tfplugin6.ConfigureProvider
 */
export type ConfigureProvider = Message<"tfplugin6.ConfigureProvider"> & {};
/**
 * Describes the message tfplugin6.ConfigureProvider.
 * Use `create(ConfigureProviderSchema)` to create a new message.
 */
export declare const ConfigureProviderSchema: GenMessage<ConfigureProvider>;
/**
 * @generated from message tfplugin6.ConfigureProvider.Request
 */
export type ConfigureProvider_Request = Message<"tfplugin6.ConfigureProvider.Request"> & {
    /**
     * @generated from field: string terraform_version = 1;
     */
    terraformVersion: string;
    /**
     * @generated from field: tfplugin6.DynamicValue config = 2;
     */
    config?: DynamicValue;
    /**
     * @generated from field: tfplugin6.ClientCapabilities client_capabilities = 3;
     */
    clientCapabilities?: ClientCapabilities;
};
/**
 * Describes the message tfplugin6.ConfigureProvider.Request.
 * Use `create(ConfigureProvider_RequestSchema)` to create a new message.
 */
export declare const ConfigureProvider_RequestSchema: GenMessage<ConfigureProvider_Request>;
/**
 * @generated from message tfplugin6.ConfigureProvider.Response
 */
export type ConfigureProvider_Response = Message<"tfplugin6.ConfigureProvider.Response"> & {
    /**
     * @generated from field: repeated tfplugin6.Diagnostic diagnostics = 1;
     */
    diagnostics: Diagnostic[];
};
/**
 * Describes the message tfplugin6.ConfigureProvider.Response.
 * Use `create(ConfigureProvider_ResponseSchema)` to create a new message.
 */
export declare const ConfigureProvider_ResponseSchema: GenMessage<ConfigureProvider_Response>;
/**
 * @generated from message tfplugin6.ReadResource
 */
export type ReadResource = Message<"tfplugin6.ReadResource"> & {};
/**
 * Describes the message tfplugin6.ReadResource.
 * Use `create(ReadResourceSchema)` to create a new message.
 */
export declare const ReadResourceSchema: GenMessage<ReadResource>;
/**
 * Request is the message that is sent to the provider during the
 * ReadResource RPC.
 *
 * This message intentionally does not include configuration data as any
 * configuration-based or configuration-conditional changes should occur
 * during the PlanResourceChange RPC. Additionally, the configuration is
 * not guaranteed to be wholly known nor match the given prior state, which
 * could lead to unexpected provider behaviors for practitioners.
 *
 * @generated from message tfplugin6.ReadResource.Request
 */
export type ReadResource_Request = Message<"tfplugin6.ReadResource.Request"> & {
    /**
     * @generated from field: string type_name = 1;
     */
    typeName: string;
    /**
     * @generated from field: tfplugin6.DynamicValue current_state = 2;
     */
    currentState?: DynamicValue;
    /**
     * @generated from field: bytes private = 3;
     */
    private: Uint8Array;
    /**
     * @generated from field: tfplugin6.DynamicValue provider_meta = 4;
     */
    providerMeta?: DynamicValue;
    /**
     * @generated from field: tfplugin6.ClientCapabilities client_capabilities = 5;
     */
    clientCapabilities?: ClientCapabilities;
};
/**
 * Describes the message tfplugin6.ReadResource.Request.
 * Use `create(ReadResource_RequestSchema)` to create a new message.
 */
export declare const ReadResource_RequestSchema: GenMessage<ReadResource_Request>;
/**
 * @generated from message tfplugin6.ReadResource.Response
 */
export type ReadResource_Response = Message<"tfplugin6.ReadResource.Response"> & {
    /**
     * @generated from field: tfplugin6.DynamicValue new_state = 1;
     */
    newState?: DynamicValue;
    /**
     * @generated from field: repeated tfplugin6.Diagnostic diagnostics = 2;
     */
    diagnostics: Diagnostic[];
    /**
     * @generated from field: bytes private = 3;
     */
    private: Uint8Array;
    /**
     * deferred is set if the provider is deferring the change. If set the
     * caller needs to handle the deferral.
     *
     * @generated from field: tfplugin6.Deferred deferred = 4;
     */
    deferred?: Deferred;
};
/**
 * Describes the message tfplugin6.ReadResource.Response.
 * Use `create(ReadResource_ResponseSchema)` to create a new message.
 */
export declare const ReadResource_ResponseSchema: GenMessage<ReadResource_Response>;
/**
 * @generated from message tfplugin6.PlanResourceChange
 */
export type PlanResourceChange = Message<"tfplugin6.PlanResourceChange"> & {};
/**
 * Describes the message tfplugin6.PlanResourceChange.
 * Use `create(PlanResourceChangeSchema)` to create a new message.
 */
export declare const PlanResourceChangeSchema: GenMessage<PlanResourceChange>;
/**
 * @generated from message tfplugin6.PlanResourceChange.Request
 */
export type PlanResourceChange_Request = Message<"tfplugin6.PlanResourceChange.Request"> & {
    /**
     * @generated from field: string type_name = 1;
     */
    typeName: string;
    /**
     * @generated from field: tfplugin6.DynamicValue prior_state = 2;
     */
    priorState?: DynamicValue;
    /**
     * @generated from field: tfplugin6.DynamicValue proposed_new_state = 3;
     */
    proposedNewState?: DynamicValue;
    /**
     * @generated from field: tfplugin6.DynamicValue config = 4;
     */
    config?: DynamicValue;
    /**
     * @generated from field: bytes prior_private = 5;
     */
    priorPrivate: Uint8Array;
    /**
     * @generated from field: tfplugin6.DynamicValue provider_meta = 6;
     */
    providerMeta?: DynamicValue;
    /**
     * @generated from field: tfplugin6.ClientCapabilities client_capabilities = 7;
     */
    clientCapabilities?: ClientCapabilities;
};
/**
 * Describes the message tfplugin6.PlanResourceChange.Request.
 * Use `create(PlanResourceChange_RequestSchema)` to create a new message.
 */
export declare const PlanResourceChange_RequestSchema: GenMessage<PlanResourceChange_Request>;
/**
 * @generated from message tfplugin6.PlanResourceChange.Response
 */
export type PlanResourceChange_Response = Message<"tfplugin6.PlanResourceChange.Response"> & {
    /**
     * @generated from field: tfplugin6.DynamicValue planned_state = 1;
     */
    plannedState?: DynamicValue;
    /**
     * @generated from field: repeated tfplugin6.AttributePath requires_replace = 2;
     */
    requiresReplace: AttributePath[];
    /**
     * @generated from field: bytes planned_private = 3;
     */
    plannedPrivate: Uint8Array;
    /**
     * @generated from field: repeated tfplugin6.Diagnostic diagnostics = 4;
     */
    diagnostics: Diagnostic[];
    /**
     * This may be set only by the helper/schema "SDK" in the main Terraform
     * repository, to request that Terraform Core >=0.12 permit additional
     * inconsistencies that can result from the legacy SDK type system
     * and its imprecise mapping to the >=0.12 type system.
     * The change in behavior implied by this flag makes sense only for the
     * specific details of the legacy SDK type system, and are not a general
     * mechanism to avoid proper type handling in providers.
     *
     *     ====              DO NOT USE THIS              ====
     *     ==== THIS MUST BE LEFT UNSET IN ALL OTHER SDKS ====
     *     ====              DO NOT USE THIS              ====
     *
     * @generated from field: bool legacy_type_system = 5;
     */
    legacyTypeSystem: boolean;
    /**
     * deferred is set if the provider is deferring the change. If set the
     * caller needs to handle the deferral.
     *
     * @generated from field: tfplugin6.Deferred deferred = 6;
     */
    deferred?: Deferred;
};
/**
 * Describes the message tfplugin6.PlanResourceChange.Response.
 * Use `create(PlanResourceChange_ResponseSchema)` to create a new message.
 */
export declare const PlanResourceChange_ResponseSchema: GenMessage<PlanResourceChange_Response>;
/**
 * @generated from message tfplugin6.ApplyResourceChange
 */
export type ApplyResourceChange = Message<"tfplugin6.ApplyResourceChange"> & {};
/**
 * Describes the message tfplugin6.ApplyResourceChange.
 * Use `create(ApplyResourceChangeSchema)` to create a new message.
 */
export declare const ApplyResourceChangeSchema: GenMessage<ApplyResourceChange>;
/**
 * @generated from message tfplugin6.ApplyResourceChange.Request
 */
export type ApplyResourceChange_Request = Message<"tfplugin6.ApplyResourceChange.Request"> & {
    /**
     * @generated from field: string type_name = 1;
     */
    typeName: string;
    /**
     * @generated from field: tfplugin6.DynamicValue prior_state = 2;
     */
    priorState?: DynamicValue;
    /**
     * @generated from field: tfplugin6.DynamicValue planned_state = 3;
     */
    plannedState?: DynamicValue;
    /**
     * @generated from field: tfplugin6.DynamicValue config = 4;
     */
    config?: DynamicValue;
    /**
     * @generated from field: bytes planned_private = 5;
     */
    plannedPrivate: Uint8Array;
    /**
     * @generated from field: tfplugin6.DynamicValue provider_meta = 6;
     */
    providerMeta?: DynamicValue;
};
/**
 * Describes the message tfplugin6.ApplyResourceChange.Request.
 * Use `create(ApplyResourceChange_RequestSchema)` to create a new message.
 */
export declare const ApplyResourceChange_RequestSchema: GenMessage<ApplyResourceChange_Request>;
/**
 * @generated from message tfplugin6.ApplyResourceChange.Response
 */
export type ApplyResourceChange_Response = Message<"tfplugin6.ApplyResourceChange.Response"> & {
    /**
     * @generated from field: tfplugin6.DynamicValue new_state = 1;
     */
    newState?: DynamicValue;
    /**
     * @generated from field: bytes private = 2;
     */
    private: Uint8Array;
    /**
     * @generated from field: repeated tfplugin6.Diagnostic diagnostics = 3;
     */
    diagnostics: Diagnostic[];
    /**
     * This may be set only by the helper/schema "SDK" in the main Terraform
     * repository, to request that Terraform Core >=0.12 permit additional
     * inconsistencies that can result from the legacy SDK type system
     * and its imprecise mapping to the >=0.12 type system.
     * The change in behavior implied by this flag makes sense only for the
     * specific details of the legacy SDK type system, and are not a general
     * mechanism to avoid proper type handling in providers.
     *
     *     ====              DO NOT USE THIS              ====
     *     ==== THIS MUST BE LEFT UNSET IN ALL OTHER SDKS ====
     *     ====              DO NOT USE THIS              ====
     *
     * @generated from field: bool legacy_type_system = 4;
     */
    legacyTypeSystem: boolean;
};
/**
 * Describes the message tfplugin6.ApplyResourceChange.Response.
 * Use `create(ApplyResourceChange_ResponseSchema)` to create a new message.
 */
export declare const ApplyResourceChange_ResponseSchema: GenMessage<ApplyResourceChange_Response>;
/**
 * @generated from message tfplugin6.ImportResourceState
 */
export type ImportResourceState = Message<"tfplugin6.ImportResourceState"> & {};
/**
 * Describes the message tfplugin6.ImportResourceState.
 * Use `create(ImportResourceStateSchema)` to create a new message.
 */
export declare const ImportResourceStateSchema: GenMessage<ImportResourceState>;
/**
 * @generated from message tfplugin6.ImportResourceState.Request
 */
export type ImportResourceState_Request = Message<"tfplugin6.ImportResourceState.Request"> & {
    /**
     * @generated from field: string type_name = 1;
     */
    typeName: string;
    /**
     * @generated from field: string id = 2;
     */
    id: string;
    /**
     * @generated from field: tfplugin6.ClientCapabilities client_capabilities = 3;
     */
    clientCapabilities?: ClientCapabilities;
};
/**
 * Describes the message tfplugin6.ImportResourceState.Request.
 * Use `create(ImportResourceState_RequestSchema)` to create a new message.
 */
export declare const ImportResourceState_RequestSchema: GenMessage<ImportResourceState_Request>;
/**
 * @generated from message tfplugin6.ImportResourceState.ImportedResource
 */
export type ImportResourceState_ImportedResource = Message<"tfplugin6.ImportResourceState.ImportedResource"> & {
    /**
     * @generated from field: string type_name = 1;
     */
    typeName: string;
    /**
     * @generated from field: tfplugin6.DynamicValue state = 2;
     */
    state?: DynamicValue;
    /**
     * @generated from field: bytes private = 3;
     */
    private: Uint8Array;
};
/**
 * Describes the message tfplugin6.ImportResourceState.ImportedResource.
 * Use `create(ImportResourceState_ImportedResourceSchema)` to create a new message.
 */
export declare const ImportResourceState_ImportedResourceSchema: GenMessage<ImportResourceState_ImportedResource>;
/**
 * @generated from message tfplugin6.ImportResourceState.Response
 */
export type ImportResourceState_Response = Message<"tfplugin6.ImportResourceState.Response"> & {
    /**
     * @generated from field: repeated tfplugin6.ImportResourceState.ImportedResource imported_resources = 1;
     */
    importedResources: ImportResourceState_ImportedResource[];
    /**
     * @generated from field: repeated tfplugin6.Diagnostic diagnostics = 2;
     */
    diagnostics: Diagnostic[];
    /**
     * deferred is set if the provider is deferring the change. If set the
     * caller needs to handle the deferral.
     *
     * @generated from field: tfplugin6.Deferred deferred = 3;
     */
    deferred?: Deferred;
};
/**
 * Describes the message tfplugin6.ImportResourceState.Response.
 * Use `create(ImportResourceState_ResponseSchema)` to create a new message.
 */
export declare const ImportResourceState_ResponseSchema: GenMessage<ImportResourceState_Response>;
/**
 * @generated from message tfplugin6.MoveResourceState
 */
export type MoveResourceState = Message<"tfplugin6.MoveResourceState"> & {};
/**
 * Describes the message tfplugin6.MoveResourceState.
 * Use `create(MoveResourceStateSchema)` to create a new message.
 */
export declare const MoveResourceStateSchema: GenMessage<MoveResourceState>;
/**
 * @generated from message tfplugin6.MoveResourceState.Request
 */
export type MoveResourceState_Request = Message<"tfplugin6.MoveResourceState.Request"> & {
    /**
     * The address of the provider the resource is being moved from.
     *
     * @generated from field: string source_provider_address = 1;
     */
    sourceProviderAddress: string;
    /**
     * The resource type that the resource is being moved from.
     *
     * @generated from field: string source_type_name = 2;
     */
    sourceTypeName: string;
    /**
     * The schema version of the resource type that the resource is being
     * moved from.
     *
     * @generated from field: int64 source_schema_version = 3;
     */
    sourceSchemaVersion: bigint;
    /**
     * The raw state of the resource being moved. Only the json field is
     * populated, as there should be no legacy providers using the flatmap
     * format that support newly introduced RPCs.
     *
     * @generated from field: tfplugin6.RawState source_state = 4;
     */
    sourceState?: RawState;
    /**
     * The resource type that the resource is being moved to.
     *
     * @generated from field: string target_type_name = 5;
     */
    targetTypeName: string;
    /**
     * The private state of the resource being moved.
     *
     * @generated from field: bytes source_private = 6;
     */
    sourcePrivate: Uint8Array;
};
/**
 * Describes the message tfplugin6.MoveResourceState.Request.
 * Use `create(MoveResourceState_RequestSchema)` to create a new message.
 */
export declare const MoveResourceState_RequestSchema: GenMessage<MoveResourceState_Request>;
/**
 * @generated from message tfplugin6.MoveResourceState.Response
 */
export type MoveResourceState_Response = Message<"tfplugin6.MoveResourceState.Response"> & {
    /**
     * The state of the resource after it has been moved.
     *
     * @generated from field: tfplugin6.DynamicValue target_state = 1;
     */
    targetState?: DynamicValue;
    /**
     * Any diagnostics that occurred during the move.
     *
     * @generated from field: repeated tfplugin6.Diagnostic diagnostics = 2;
     */
    diagnostics: Diagnostic[];
    /**
     * The private state of the resource after it has been moved.
     *
     * @generated from field: bytes target_private = 3;
     */
    targetPrivate: Uint8Array;
};
/**
 * Describes the message tfplugin6.MoveResourceState.Response.
 * Use `create(MoveResourceState_ResponseSchema)` to create a new message.
 */
export declare const MoveResourceState_ResponseSchema: GenMessage<MoveResourceState_Response>;
/**
 * @generated from message tfplugin6.ReadDataSource
 */
export type ReadDataSource = Message<"tfplugin6.ReadDataSource"> & {};
/**
 * Describes the message tfplugin6.ReadDataSource.
 * Use `create(ReadDataSourceSchema)` to create a new message.
 */
export declare const ReadDataSourceSchema: GenMessage<ReadDataSource>;
/**
 * @generated from message tfplugin6.ReadDataSource.Request
 */
export type ReadDataSource_Request = Message<"tfplugin6.ReadDataSource.Request"> & {
    /**
     * @generated from field: string type_name = 1;
     */
    typeName: string;
    /**
     * @generated from field: tfplugin6.DynamicValue config = 2;
     */
    config?: DynamicValue;
    /**
     * @generated from field: tfplugin6.DynamicValue provider_meta = 3;
     */
    providerMeta?: DynamicValue;
    /**
     * @generated from field: tfplugin6.ClientCapabilities client_capabilities = 4;
     */
    clientCapabilities?: ClientCapabilities;
};
/**
 * Describes the message tfplugin6.ReadDataSource.Request.
 * Use `create(ReadDataSource_RequestSchema)` to create a new message.
 */
export declare const ReadDataSource_RequestSchema: GenMessage<ReadDataSource_Request>;
/**
 * @generated from message tfplugin6.ReadDataSource.Response
 */
export type ReadDataSource_Response = Message<"tfplugin6.ReadDataSource.Response"> & {
    /**
     * @generated from field: tfplugin6.DynamicValue state = 1;
     */
    state?: DynamicValue;
    /**
     * @generated from field: repeated tfplugin6.Diagnostic diagnostics = 2;
     */
    diagnostics: Diagnostic[];
    /**
     * deferred is set if the provider is deferring the change. If set the
     * caller needs to handle the deferral.
     *
     * @generated from field: tfplugin6.Deferred deferred = 3;
     */
    deferred?: Deferred;
};
/**
 * Describes the message tfplugin6.ReadDataSource.Response.
 * Use `create(ReadDataSource_ResponseSchema)` to create a new message.
 */
export declare const ReadDataSource_ResponseSchema: GenMessage<ReadDataSource_Response>;
/**
 * @generated from message tfplugin6.OpenEphemeralResource
 */
export type OpenEphemeralResource = Message<"tfplugin6.OpenEphemeralResource"> & {};
/**
 * Describes the message tfplugin6.OpenEphemeralResource.
 * Use `create(OpenEphemeralResourceSchema)` to create a new message.
 */
export declare const OpenEphemeralResourceSchema: GenMessage<OpenEphemeralResource>;
/**
 * @generated from message tfplugin6.OpenEphemeralResource.Request
 */
export type OpenEphemeralResource_Request = Message<"tfplugin6.OpenEphemeralResource.Request"> & {
    /**
     * @generated from field: string type_name = 1;
     */
    typeName: string;
    /**
     * @generated from field: tfplugin6.DynamicValue config = 2;
     */
    config?: DynamicValue;
    /**
     * @generated from field: tfplugin6.ClientCapabilities client_capabilities = 3;
     */
    clientCapabilities?: ClientCapabilities;
};
/**
 * Describes the message tfplugin6.OpenEphemeralResource.Request.
 * Use `create(OpenEphemeralResource_RequestSchema)` to create a new message.
 */
export declare const OpenEphemeralResource_RequestSchema: GenMessage<OpenEphemeralResource_Request>;
/**
 * @generated from message tfplugin6.OpenEphemeralResource.Response
 */
export type OpenEphemeralResource_Response = Message<"tfplugin6.OpenEphemeralResource.Response"> & {
    /**
     * @generated from field: repeated tfplugin6.Diagnostic diagnostics = 1;
     */
    diagnostics: Diagnostic[];
    /**
     * @generated from field: optional google.protobuf.Timestamp renew_at = 2;
     */
    renewAt?: Timestamp;
    /**
     * @generated from field: tfplugin6.DynamicValue result = 3;
     */
    result?: DynamicValue;
    /**
     * @generated from field: optional bytes private = 4;
     */
    private?: Uint8Array;
    /**
     * @generated from field: tfplugin6.Deferred deferred = 5;
     */
    deferred?: Deferred;
};
/**
 * Describes the message tfplugin6.OpenEphemeralResource.Response.
 * Use `create(OpenEphemeralResource_ResponseSchema)` to create a new message.
 */
export declare const OpenEphemeralResource_ResponseSchema: GenMessage<OpenEphemeralResource_Response>;
/**
 * @generated from message tfplugin6.RenewEphemeralResource
 */
export type RenewEphemeralResource = Message<"tfplugin6.RenewEphemeralResource"> & {};
/**
 * Describes the message tfplugin6.RenewEphemeralResource.
 * Use `create(RenewEphemeralResourceSchema)` to create a new message.
 */
export declare const RenewEphemeralResourceSchema: GenMessage<RenewEphemeralResource>;
/**
 * @generated from message tfplugin6.RenewEphemeralResource.Request
 */
export type RenewEphemeralResource_Request = Message<"tfplugin6.RenewEphemeralResource.Request"> & {
    /**
     * @generated from field: string type_name = 1;
     */
    typeName: string;
    /**
     * @generated from field: optional bytes private = 2;
     */
    private?: Uint8Array;
};
/**
 * Describes the message tfplugin6.RenewEphemeralResource.Request.
 * Use `create(RenewEphemeralResource_RequestSchema)` to create a new message.
 */
export declare const RenewEphemeralResource_RequestSchema: GenMessage<RenewEphemeralResource_Request>;
/**
 * @generated from message tfplugin6.RenewEphemeralResource.Response
 */
export type RenewEphemeralResource_Response = Message<"tfplugin6.RenewEphemeralResource.Response"> & {
    /**
     * @generated from field: repeated tfplugin6.Diagnostic diagnostics = 1;
     */
    diagnostics: Diagnostic[];
    /**
     * @generated from field: optional google.protobuf.Timestamp renew_at = 2;
     */
    renewAt?: Timestamp;
    /**
     * @generated from field: optional bytes private = 3;
     */
    private?: Uint8Array;
};
/**
 * Describes the message tfplugin6.RenewEphemeralResource.Response.
 * Use `create(RenewEphemeralResource_ResponseSchema)` to create a new message.
 */
export declare const RenewEphemeralResource_ResponseSchema: GenMessage<RenewEphemeralResource_Response>;
/**
 * @generated from message tfplugin6.CloseEphemeralResource
 */
export type CloseEphemeralResource = Message<"tfplugin6.CloseEphemeralResource"> & {};
/**
 * Describes the message tfplugin6.CloseEphemeralResource.
 * Use `create(CloseEphemeralResourceSchema)` to create a new message.
 */
export declare const CloseEphemeralResourceSchema: GenMessage<CloseEphemeralResource>;
/**
 * @generated from message tfplugin6.CloseEphemeralResource.Request
 */
export type CloseEphemeralResource_Request = Message<"tfplugin6.CloseEphemeralResource.Request"> & {
    /**
     * @generated from field: string type_name = 1;
     */
    typeName: string;
    /**
     * @generated from field: optional bytes private = 2;
     */
    private?: Uint8Array;
};
/**
 * Describes the message tfplugin6.CloseEphemeralResource.Request.
 * Use `create(CloseEphemeralResource_RequestSchema)` to create a new message.
 */
export declare const CloseEphemeralResource_RequestSchema: GenMessage<CloseEphemeralResource_Request>;
/**
 * @generated from message tfplugin6.CloseEphemeralResource.Response
 */
export type CloseEphemeralResource_Response = Message<"tfplugin6.CloseEphemeralResource.Response"> & {
    /**
     * @generated from field: repeated tfplugin6.Diagnostic diagnostics = 1;
     */
    diagnostics: Diagnostic[];
};
/**
 * Describes the message tfplugin6.CloseEphemeralResource.Response.
 * Use `create(CloseEphemeralResource_ResponseSchema)` to create a new message.
 */
export declare const CloseEphemeralResource_ResponseSchema: GenMessage<CloseEphemeralResource_Response>;
/**
 * @generated from message tfplugin6.GetFunctions
 */
export type GetFunctions = Message<"tfplugin6.GetFunctions"> & {};
/**
 * Describes the message tfplugin6.GetFunctions.
 * Use `create(GetFunctionsSchema)` to create a new message.
 */
export declare const GetFunctionsSchema: GenMessage<GetFunctions>;
/**
 * @generated from message tfplugin6.GetFunctions.Request
 */
export type GetFunctions_Request = Message<"tfplugin6.GetFunctions.Request"> & {};
/**
 * Describes the message tfplugin6.GetFunctions.Request.
 * Use `create(GetFunctions_RequestSchema)` to create a new message.
 */
export declare const GetFunctions_RequestSchema: GenMessage<GetFunctions_Request>;
/**
 * @generated from message tfplugin6.GetFunctions.Response
 */
export type GetFunctions_Response = Message<"tfplugin6.GetFunctions.Response"> & {
    /**
     * functions is a mapping of function names to definitions.
     *
     * @generated from field: map<string, tfplugin6.Function> functions = 1;
     */
    functions: {
        [key: string]: Function;
    };
    /**
     * diagnostics is any warnings or errors.
     *
     * @generated from field: repeated tfplugin6.Diagnostic diagnostics = 2;
     */
    diagnostics: Diagnostic[];
};
/**
 * Describes the message tfplugin6.GetFunctions.Response.
 * Use `create(GetFunctions_ResponseSchema)` to create a new message.
 */
export declare const GetFunctions_ResponseSchema: GenMessage<GetFunctions_Response>;
/**
 * @generated from message tfplugin6.CallFunction
 */
export type CallFunction = Message<"tfplugin6.CallFunction"> & {};
/**
 * Describes the message tfplugin6.CallFunction.
 * Use `create(CallFunctionSchema)` to create a new message.
 */
export declare const CallFunctionSchema: GenMessage<CallFunction>;
/**
 * @generated from message tfplugin6.CallFunction.Request
 */
export type CallFunction_Request = Message<"tfplugin6.CallFunction.Request"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: repeated tfplugin6.DynamicValue arguments = 2;
     */
    arguments: DynamicValue[];
};
/**
 * Describes the message tfplugin6.CallFunction.Request.
 * Use `create(CallFunction_RequestSchema)` to create a new message.
 */
export declare const CallFunction_RequestSchema: GenMessage<CallFunction_Request>;
/**
 * @generated from message tfplugin6.CallFunction.Response
 */
export type CallFunction_Response = Message<"tfplugin6.CallFunction.Response"> & {
    /**
     * @generated from field: tfplugin6.DynamicValue result = 1;
     */
    result?: DynamicValue;
    /**
     * @generated from field: tfplugin6.FunctionError error = 2;
     */
    error?: FunctionError;
};
/**
 * Describes the message tfplugin6.CallFunction.Response.
 * Use `create(CallFunction_ResponseSchema)` to create a new message.
 */
export declare const CallFunction_ResponseSchema: GenMessage<CallFunction_Response>;
/**
 * @generated from enum tfplugin6.StringKind
 */
export declare enum StringKind {
    /**
     * @generated from enum value: PLAIN = 0;
     */
    PLAIN = 0,
    /**
     * @generated from enum value: MARKDOWN = 1;
     */
    MARKDOWN = 1
}
/**
 * Describes the enum tfplugin6.StringKind.
 */
export declare const StringKindSchema: GenEnum<StringKind>;
/**
 * ////// Information about what a provider supports/expects
 *
 * @generated from service tfplugin6.Provider
 */
export declare const Provider: GenService<{
    /**
     * GetMetadata returns upfront information about server capabilities and
     * supported resource types without requiring the server to instantiate all
     * schema information, which may be memory intensive. This RPC is optional,
     * where clients may receive an unimplemented RPC error. Clients should
     * ignore the error and call the GetProviderSchema RPC as a fallback.
     *
     * @generated from rpc tfplugin6.Provider.GetMetadata
     */
    getMetadata: {
        methodKind: "unary";
        input: typeof GetMetadata_RequestSchema;
        output: typeof GetMetadata_ResponseSchema;
    };
    /**
     * GetSchema returns schema information for the provider, data resources,
     * and managed resources.
     *
     * @generated from rpc tfplugin6.Provider.GetProviderSchema
     */
    getProviderSchema: {
        methodKind: "unary";
        input: typeof GetProviderSchema_RequestSchema;
        output: typeof GetProviderSchema_ResponseSchema;
    };
    /**
     * @generated from rpc tfplugin6.Provider.ValidateProviderConfig
     */
    validateProviderConfig: {
        methodKind: "unary";
        input: typeof ValidateProviderConfig_RequestSchema;
        output: typeof ValidateProviderConfig_ResponseSchema;
    };
    /**
     * @generated from rpc tfplugin6.Provider.ValidateResourceConfig
     */
    validateResourceConfig: {
        methodKind: "unary";
        input: typeof ValidateResourceConfig_RequestSchema;
        output: typeof ValidateResourceConfig_ResponseSchema;
    };
    /**
     * @generated from rpc tfplugin6.Provider.ValidateDataResourceConfig
     */
    validateDataResourceConfig: {
        methodKind: "unary";
        input: typeof ValidateDataResourceConfig_RequestSchema;
        output: typeof ValidateDataResourceConfig_ResponseSchema;
    };
    /**
     * @generated from rpc tfplugin6.Provider.UpgradeResourceState
     */
    upgradeResourceState: {
        methodKind: "unary";
        input: typeof UpgradeResourceState_RequestSchema;
        output: typeof UpgradeResourceState_ResponseSchema;
    };
    /**
     * ////// One-time initialization, called before other functions below
     *
     * @generated from rpc tfplugin6.Provider.ConfigureProvider
     */
    configureProvider: {
        methodKind: "unary";
        input: typeof ConfigureProvider_RequestSchema;
        output: typeof ConfigureProvider_ResponseSchema;
    };
    /**
     * ////// Managed Resource Lifecycle
     *
     * @generated from rpc tfplugin6.Provider.ReadResource
     */
    readResource: {
        methodKind: "unary";
        input: typeof ReadResource_RequestSchema;
        output: typeof ReadResource_ResponseSchema;
    };
    /**
     * @generated from rpc tfplugin6.Provider.PlanResourceChange
     */
    planResourceChange: {
        methodKind: "unary";
        input: typeof PlanResourceChange_RequestSchema;
        output: typeof PlanResourceChange_ResponseSchema;
    };
    /**
     * @generated from rpc tfplugin6.Provider.ApplyResourceChange
     */
    applyResourceChange: {
        methodKind: "unary";
        input: typeof ApplyResourceChange_RequestSchema;
        output: typeof ApplyResourceChange_ResponseSchema;
    };
    /**
     * @generated from rpc tfplugin6.Provider.ImportResourceState
     */
    importResourceState: {
        methodKind: "unary";
        input: typeof ImportResourceState_RequestSchema;
        output: typeof ImportResourceState_ResponseSchema;
    };
    /**
     * @generated from rpc tfplugin6.Provider.MoveResourceState
     */
    moveResourceState: {
        methodKind: "unary";
        input: typeof MoveResourceState_RequestSchema;
        output: typeof MoveResourceState_ResponseSchema;
    };
    /**
     * @generated from rpc tfplugin6.Provider.ReadDataSource
     */
    readDataSource: {
        methodKind: "unary";
        input: typeof ReadDataSource_RequestSchema;
        output: typeof ReadDataSource_ResponseSchema;
    };
    /**
     * ////// Ephemeral Resource Lifecycle
     *
     * @generated from rpc tfplugin6.Provider.ValidateEphemeralResourceConfig
     */
    validateEphemeralResourceConfig: {
        methodKind: "unary";
        input: typeof ValidateEphemeralResourceConfig_RequestSchema;
        output: typeof ValidateEphemeralResourceConfig_ResponseSchema;
    };
    /**
     * @generated from rpc tfplugin6.Provider.OpenEphemeralResource
     */
    openEphemeralResource: {
        methodKind: "unary";
        input: typeof OpenEphemeralResource_RequestSchema;
        output: typeof OpenEphemeralResource_ResponseSchema;
    };
    /**
     * @generated from rpc tfplugin6.Provider.RenewEphemeralResource
     */
    renewEphemeralResource: {
        methodKind: "unary";
        input: typeof RenewEphemeralResource_RequestSchema;
        output: typeof RenewEphemeralResource_ResponseSchema;
    };
    /**
     * @generated from rpc tfplugin6.Provider.CloseEphemeralResource
     */
    closeEphemeralResource: {
        methodKind: "unary";
        input: typeof CloseEphemeralResource_RequestSchema;
        output: typeof CloseEphemeralResource_ResponseSchema;
    };
    /**
     * GetFunctions returns the definitions of all functions.
     *
     * @generated from rpc tfplugin6.Provider.GetFunctions
     */
    getFunctions: {
        methodKind: "unary";
        input: typeof GetFunctions_RequestSchema;
        output: typeof GetFunctions_ResponseSchema;
    };
    /**
     * ////// Provider-contributed Functions
     *
     * @generated from rpc tfplugin6.Provider.CallFunction
     */
    callFunction: {
        methodKind: "unary";
        input: typeof CallFunction_RequestSchema;
        output: typeof CallFunction_ResponseSchema;
    };
    /**
     * ////// Graceful Shutdown
     *
     * @generated from rpc tfplugin6.Provider.StopProvider
     */
    stopProvider: {
        methodKind: "unary";
        input: typeof StopProvider_RequestSchema;
        output: typeof StopProvider_ResponseSchema;
    };
}>;
//# sourceMappingURL=tfplugin6.7_pb.d.ts.map