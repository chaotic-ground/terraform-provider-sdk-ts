/**
 * ////// Information about what a provider supports/expects
 *
 * @generated from service tfplugin6.Provider
 */
export declare const Provider: {
    readonly typeName: "tfplugin6.Provider";
    readonly methods: {
        /**
         * GetMetadata returns upfront information about server capabilities and
         * supported resource types without requiring the server to instantiate all
         * schema information, which may be memory intensive. This RPC is optional,
         * where clients may receive an unimplemented RPC error. Clients should
         * ignore the error and call the GetProviderSchema RPC as a fallback.
         *
         * @generated from rpc tfplugin6.Provider.GetMetadata
         */
        readonly getMetadata: {
            readonly name: "GetMetadata";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
        /**
         * GetSchema returns schema information for the provider, data resources,
         * and managed resources.
         *
         * @generated from rpc tfplugin6.Provider.GetProviderSchema
         */
        readonly getProviderSchema: {
            readonly name: "GetProviderSchema";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
        /**
         * @generated from rpc tfplugin6.Provider.ValidateProviderConfig
         */
        readonly validateProviderConfig: {
            readonly name: "ValidateProviderConfig";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
        /**
         * @generated from rpc tfplugin6.Provider.ValidateResourceConfig
         */
        readonly validateResourceConfig: {
            readonly name: "ValidateResourceConfig";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
        /**
         * @generated from rpc tfplugin6.Provider.ValidateDataResourceConfig
         */
        readonly validateDataResourceConfig: {
            readonly name: "ValidateDataResourceConfig";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
        /**
         * @generated from rpc tfplugin6.Provider.UpgradeResourceState
         */
        readonly upgradeResourceState: {
            readonly name: "UpgradeResourceState";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
        /**
         * ////// One-time initialization, called before other functions below
         *
         * @generated from rpc tfplugin6.Provider.ConfigureProvider
         */
        readonly configureProvider: {
            readonly name: "ConfigureProvider";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
        /**
         * ////// Managed Resource Lifecycle
         *
         * @generated from rpc tfplugin6.Provider.ReadResource
         */
        readonly readResource: {
            readonly name: "ReadResource";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
        /**
         * @generated from rpc tfplugin6.Provider.PlanResourceChange
         */
        readonly planResourceChange: {
            readonly name: "PlanResourceChange";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
        /**
         * @generated from rpc tfplugin6.Provider.ApplyResourceChange
         */
        readonly applyResourceChange: {
            readonly name: "ApplyResourceChange";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
        /**
         * @generated from rpc tfplugin6.Provider.ImportResourceState
         */
        readonly importResourceState: {
            readonly name: "ImportResourceState";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
        /**
         * @generated from rpc tfplugin6.Provider.MoveResourceState
         */
        readonly moveResourceState: {
            readonly name: "MoveResourceState";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
        /**
         * @generated from rpc tfplugin6.Provider.ReadDataSource
         */
        readonly readDataSource: {
            readonly name: "ReadDataSource";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
        /**
         * ////// Ephemeral Resource Lifecycle
         *
         * @generated from rpc tfplugin6.Provider.ValidateEphemeralResourceConfig
         */
        readonly validateEphemeralResourceConfig: {
            readonly name: "ValidateEphemeralResourceConfig";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
        /**
         * @generated from rpc tfplugin6.Provider.OpenEphemeralResource
         */
        readonly openEphemeralResource: {
            readonly name: "OpenEphemeralResource";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
        /**
         * @generated from rpc tfplugin6.Provider.RenewEphemeralResource
         */
        readonly renewEphemeralResource: {
            readonly name: "RenewEphemeralResource";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
        /**
         * @generated from rpc tfplugin6.Provider.CloseEphemeralResource
         */
        readonly closeEphemeralResource: {
            readonly name: "CloseEphemeralResource";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
        /**
         * GetFunctions returns the definitions of all functions.
         *
         * @generated from rpc tfplugin6.Provider.GetFunctions
         */
        readonly getFunctions: {
            readonly name: "GetFunctions";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
        /**
         * ////// Provider-contributed Functions
         *
         * @generated from rpc tfplugin6.Provider.CallFunction
         */
        readonly callFunction: {
            readonly name: "CallFunction";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
        /**
         * ////// Graceful Shutdown
         *
         * @generated from rpc tfplugin6.Provider.StopProvider
         */
        readonly stopProvider: {
            readonly name: "StopProvider";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
    };
};
//# sourceMappingURL=tfplugin6.7_connect.d.ts.map