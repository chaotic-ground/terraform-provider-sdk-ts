import type { HandlerContext } from "@connectrpc/connect";
import { Effect } from "effect";
import type { ConfigFor, Schema, StateFor } from "./attributes.js";
import type { DiagnosticError } from "./diagnostics.js";
import { type Diagnostics } from "./diagnostics.js";
import type { ReadDataSource_Request, ValidateDataResourceConfig_Request } from "./gen/tfplugin6/tfplugin6.7_pb.js";
import type { ProviderForResources } from "./provider.js";
type ReadRequest<TDataSourceSchema extends Schema> = {
    config: ConfigFor<TDataSourceSchema>;
};
type ReadResponse<TDataSourceSchema extends Schema> = {
    state: StateFor<TDataSourceSchema>;
};
type ValidateRequest<TDataSourceSchema extends Schema> = {
    config: ConfigFor<TDataSourceSchema>;
};
type ValidateResponse<_TDataSourceSchema extends Schema> = {};
export type IDataSource<TDataSourceSchema extends Schema, TProviderState> = {
    read: (req: NoInfer<ReadRequest<TDataSourceSchema>>, providerState: TProviderState) => Effect.Effect<NoInfer<ReadResponse<TDataSourceSchema>>, DiagnosticError, Diagnostics>;
    schema: TDataSourceSchema;
    validate?: (req: NoInfer<ValidateRequest<TDataSourceSchema>>, providerState: TProviderState) => Effect.Effect<NoInfer<ValidateResponse<TDataSourceSchema>> | void, DiagnosticError, Diagnostics>;
};
export type DataSource = ReturnType<typeof createDataSource>;
export declare const createDataSource: <TDataSourceSchema extends Schema, TState>(provider: ProviderForResources<TState>, datasource: IDataSource<TDataSourceSchema, TState>) => {
    schema: TDataSourceSchema;
    validateDataResourceConfig(req: ValidateDataResourceConfig_Request, ctx: HandlerContext): Promise<{
        diagnostics: import("./diagnostics.js").DiagnosticMessage[];
    }>;
    readDataSource(req: ReadDataSource_Request, ctx: HandlerContext): Promise<{
        diagnostics: import("./diagnostics.js").DiagnosticMessage[];
    } | ({
        state: {
            msgpack: Uint8Array<ArrayBufferLike>;
        };
    } & {
        diagnostics: import("./diagnostics.js").DiagnosticMessage[];
    })>;
};
export {};
//# sourceMappingURL=datasource.d.ts.map