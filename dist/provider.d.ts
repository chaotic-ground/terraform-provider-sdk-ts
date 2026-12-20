import { Effect } from "effect";
import type { ConfigFor, Schema } from "./attributes.js";
import { type IDataSource } from "./datasource.js";
import type { DiagnosticError } from "./diagnostics.js";
import { Diagnostics } from "./diagnostics.js";
import { type IResource } from "./resource.js";
type ValidateRequest<TProviderSchema extends Schema> = {
    config: ConfigFor<TProviderSchema>;
};
type ValidateResponse<_TProviderSchema extends Schema> = {};
type ConfigureRequest<TProviderSchema extends Schema> = {
    config: ConfigFor<TProviderSchema>;
};
type ConfigureResponse<TInternalState> = {
    $state: TInternalState;
};
export type IProvider<TProviderSchema extends Schema, TInternalState> = {
    configure: (req: NoInfer<ConfigureRequest<TProviderSchema>>) => Effect.Effect<ConfigureResponse<TInternalState>, DiagnosticError, Diagnostics>;
    schema: TProviderSchema;
    validate?: (req: NoInfer<ValidateRequest<TProviderSchema>>) => Effect.Effect<NoInfer<ValidateResponse<TProviderSchema>> | void, DiagnosticError, Diagnostics>;
};
export type ProviderForResources<TState> = {
    state: TState;
};
declare class ProviderBuilder<TProviderSchema extends Schema, TInternalState> {
    readonly provider: IProvider<TProviderSchema, TInternalState>;
    constructor(provider: IProvider<TProviderSchema, TInternalState>);
    resource<TResourceSchema extends Schema>(resource: IResource<TResourceSchema, NoInfer<TInternalState>>): IResource<TResourceSchema, NoInfer<TInternalState>>;
    datasource<TDataSourceSchema extends Schema>(datasource: IDataSource<TDataSourceSchema, NoInfer<TInternalState>>): IDataSource<TDataSourceSchema, NoInfer<TInternalState>>;
    serve(args: {
        name: string;
        resources: Record<string, IResource<any, NoInfer<TInternalState>>>;
        datasources: Record<string, IDataSource<any, NoInfer<TInternalState>>>;
    }): void;
}
export type ProviderStateFor<TProvider> = TProvider extends ProviderBuilder<any, infer TInternalState> ? TInternalState : never;
export declare const providerBuilder: <TProviderSchema extends Schema, TInternalState>(args: IProvider<TProviderSchema, TInternalState>) => ProviderBuilder<TProviderSchema, TInternalState>;
export {};
//# sourceMappingURL=provider.d.ts.map