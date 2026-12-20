import type { MessageInitShape } from "@bufbuild/protobuf";
import type { HandlerContext } from "@connectrpc/connect";
import { Effect } from "effect";
import type { ConfigFor, Schema, StateFor } from "./attributes.js";
import type { DiagnosticError, Diagnostics } from "./diagnostics.js";
import { type ApplyResourceChange_Request, Diagnostic_Severity, type ImportResourceState_Request, type ImportResourceState_ResponseSchema, type PlanResourceChange_Request, type PlanResourceChange_ResponseSchema, type ReadResource_Request, type ValidateResourceConfig_Request } from "./gen/tfplugin6/tfplugin6.7_pb.js";
import type { ProviderForResources } from "./provider.js";
import { type RequiresReplacementTracker } from "./require-replacement.js";
type PlanRequest<TResourceSchema extends Schema> = {
    config: ConfigFor<TResourceSchema>;
    priorState: null | StateFor<TResourceSchema>;
    proposedNewState: StateFor<TResourceSchema>;
    proposedNewStateIsPriorState: boolean;
};
type ReadRequest<TResourceSchema extends Schema> = {
    savedState: StateFor<TResourceSchema>;
};
type ImportRequest<_TResourceSchema extends Schema> = {
    resourceId: string;
};
type CreateRequest<TResourceSchema extends Schema> = {
    config: ConfigFor<TResourceSchema>;
    priorState: null;
};
type UpdateRequest<TResourceSchema extends Schema> = {
    config: ConfigFor<TResourceSchema>;
    priorState: StateFor<TResourceSchema>;
};
type DeleteRequest<TResourceSchema extends Schema> = {
    config: null;
    priorState: StateFor<TResourceSchema>;
};
type PlanResponse<TResourceSchema extends Schema> = {
    plannedState: StateFor<TResourceSchema>;
};
type ReadResponse<TResourceSchema extends Schema> = {
    currentState: null | StateFor<TResourceSchema>;
};
type ImportResponse<TResourceSchema extends Schema> = {
    currentState: StateFor<TResourceSchema>;
};
type CreateResponse<TResourceSchema extends Schema> = {
    newState: StateFor<TResourceSchema>;
};
type UpdateResponse<TResourceSchema extends Schema> = {
    newState: StateFor<TResourceSchema>;
};
type DeleteResponse<_TResourceSchema extends Schema> = {};
export declare class RemoteResourceNotFound {
    readonly _tag = "RemoteResourceNotFound";
}
export type IResource<TResourceSchema extends Schema, TProviderState> = {
    create: (req: NoInfer<CreateRequest<TResourceSchema>>, providerState: TProviderState) => Effect.Effect<NoInfer<CreateResponse<TResourceSchema>>, DiagnosticError, Diagnostics>;
    delete: (req: NoInfer<DeleteRequest<TResourceSchema>>, providerState: TProviderState) => Effect.Effect<NoInfer<DeleteResponse<TResourceSchema>> | void, DiagnosticError, Diagnostics>;
    import?: (req: NoInfer<ImportRequest<TResourceSchema>>, providerState: TProviderState) => Effect.Effect<NoInfer<ImportResponse<TResourceSchema>>, DiagnosticError, Diagnostics>;
    plan?: (req: NoInfer<PlanRequest<TResourceSchema>>, providerState: TProviderState) => Effect.Effect<NoInfer<PlanResponse<TResourceSchema>>, DiagnosticError, Diagnostics | RequiresReplacementTracker>;
    read: (req: NoInfer<ReadRequest<TResourceSchema>>, providerState: TProviderState) => Effect.Effect<NoInfer<ReadResponse<TResourceSchema>>, DiagnosticError | RemoteResourceNotFound, Diagnostics>;
    schema: TResourceSchema;
    update: (req: NoInfer<UpdateRequest<TResourceSchema>>, providerState: TProviderState) => Effect.Effect<NoInfer<UpdateResponse<TResourceSchema>>, DiagnosticError, Diagnostics>;
    validate?: (config: NoInfer<ConfigFor<TResourceSchema>>, providerState: TProviderState) => Effect.Effect<void, never, Diagnostics>;
};
export type Resource = ReturnType<typeof createResource>;
export declare const createResource: <TResourceSchema extends Schema, TState>(provider: ProviderForResources<TState>, resource: IResource<TResourceSchema, NoInfer<TState>>) => {
    schema: TResourceSchema;
    validateResourceConfig(req: ValidateResourceConfig_Request, ctx: HandlerContext): Promise<{
        diagnostics: import("./diagnostics.js").DiagnosticMessage[];
    } | (void & {
        diagnostics: import("./diagnostics.js").DiagnosticMessage[];
    })>;
    planResourceChange(req: PlanResourceChange_Request, ctx: HandlerContext): Promise<MessageInitShape<typeof PlanResourceChange_ResponseSchema>>;
    applyResourceChange(req: ApplyResourceChange_Request, ctx: HandlerContext): Promise<{
        diagnostics: import("./diagnostics.js").DiagnosticMessage[];
    } | ({
        newState: {
            msgpack: Uint8Array<ArrayBufferLike>;
        };
    } & {
        diagnostics: import("./diagnostics.js").DiagnosticMessage[];
    })>;
    readResource(req: ReadResource_Request, ctx: HandlerContext): Promise<import("./gen/tfplugin6/tfplugin6.7_pb.js").ReadResource_Response | {
        readonly $typeName?: undefined;
        newState?: (import("./gen/tfplugin6/tfplugin6.7_pb.js").DynamicValue | {
            readonly $typeName?: undefined;
            msgpack?: Uint8Array<ArrayBufferLike> | undefined;
            json?: Uint8Array<ArrayBufferLike> | undefined;
        }) | undefined;
        diagnostics?: (import("./gen/tfplugin6/tfplugin6.7_pb.js").Diagnostic | {
            readonly $typeName?: undefined;
            severity?: Diagnostic_Severity | undefined;
            summary?: string | undefined;
            detail?: string | undefined;
            attribute?: (import("./gen/tfplugin6/tfplugin6.7_pb.js").AttributePath | {
                readonly $typeName?: undefined;
                steps?: (import("./gen/tfplugin6/tfplugin6.7_pb.js").AttributePath_Step | {
                    readonly $typeName?: undefined;
                    selector?: {
                        value: string;
                        case: "attributeName";
                    } | {
                        value: string;
                        case: "elementKeyString";
                    } | {
                        value: bigint;
                        case: "elementKeyInt";
                    } | {
                        case: undefined;
                        value?: undefined;
                    } | undefined;
                })[] | undefined;
            }) | undefined;
        })[] | undefined;
        private?: Uint8Array<ArrayBufferLike> | undefined;
        deferred?: (import("./gen/tfplugin6/tfplugin6.7_pb.js").Deferred | {
            readonly $typeName?: undefined;
            reason?: import("./gen/tfplugin6/tfplugin6.7_pb.js").Deferred_Reason | undefined;
        }) | undefined;
    }>;
    importResource(req: ImportResourceState_Request, ctx: HandlerContext): Promise<MessageInitShape<typeof ImportResourceState_ResponseSchema>>;
};
export {};
//# sourceMappingURL=resource.d.ts.map