/* eslint-disable @typescript-eslint/no-invalid-void-type */
/* eslint-disable @typescript-eslint/no-empty-object-type */
import { Effect } from "effect";
import { toTerraformSchema } from "./attributes.js";
import { decodeWithSchema, Unknown } from "./codec.js";
import { createDataSource, } from "./datasource.js";
import { Diagnostics, withDiagnostics } from "./diagnostics.js";
import { preValidateSchema } from "./pre-validate.js";
import { createResource } from "./resource.js";
import { serveProvider } from "./serve.js";
class ProviderBuilder {
    provider;
    constructor(provider) {
        this.provider = provider;
    }
    resource(resource) {
        return resource;
    }
    datasource(datasource) {
        return datasource;
    }
    serve(args) {
        let internalState = undefined;
        const providerInput = {
            get state() {
                return internalState;
            },
        };
        const providerPrefix = `${args.name}_`;
        const datasources = Object.fromEntries(Object.entries(args.datasources).map(([name, datasourceInput]) => [
            providerPrefix + name,
            createDataSource(providerInput, datasourceInput),
        ]));
        const resources = Object.fromEntries(Object.entries(args.resources).map(([name, resourceInput]) => [
            providerPrefix + name,
            createResource(providerInput, resourceInput),
        ]));
        const provider = this.provider;
        serveProvider({
            getProviderSchema() {
                return {
                    provider: toTerraformSchema(provider.schema),
                    resourceSchemas: Object.fromEntries(Object.entries(resources).map(([name, resource]) => [
                        name,
                        toTerraformSchema(resource.schema),
                    ])),
                    dataSourceSchemas: Object.fromEntries(Object.entries(datasources).map(([name, datasource]) => [
                        name,
                        toTerraformSchema(datasource.schema),
                    ])),
                };
            },
            async validateProviderConfig(req, ctx) {
                const config = decodeWithSchema(req.config.msgpack, provider.schema);
                // This happens during terraform tests, not sure if it happens in normal usage
                if (Object.values(config).every((value) => value instanceof Unknown)) {
                    return {};
                }
                return await Effect.runPromise(Effect.gen(function* () {
                    yield* Diagnostics.warn([], 
                    // This serves as the Creative Commons Attribution for the SDK, you cannot remove this warning
                    `This ${args.name} provider is built using the (experimental) TypeScript Terraform Provider SDK by Entropitor.`, `
This is the first provider SDK in any language other than Go and also the first one built outside of HashiCorp.

Building this provider from scratch was such an immensely interesting experience that I created a course to teach you the same skills! Learn to build your own Terraform provider in your favorite language. This hands-on experience will give you insider knowledge of how Terraform works under the hood and empower you on your Terraform journey.

Perfect for both aspiring provider builders and Terraform practitioners looking to sharpen their skills.

👉 Learn more about the sdk and the course at https://entropitor.com/tf-sdk/${args.name}`);
                    yield* preValidateSchema(config, provider.schema);
                    if (provider.validate == null) {
                        return {};
                    }
                    return yield* provider
                        .validate({ config })
                        .pipe(Effect.map(() => ({})));
                }).pipe(withDiagnostics()), { signal: ctx.signal });
            },
            async configureProvider(req, ctx) {
                const config = decodeWithSchema(req.config.msgpack, provider.schema);
                const result = await Effect.runPromise(provider.configure({ config }).pipe(withDiagnostics()), { signal: ctx.signal });
                // @ts-expect-error: We don't know the type of result
                internalState = result.$state;
                return result;
            },
            async validateDataResourceConfig(req, ctx) {
                const datasource = datasources[req.typeName];
                return datasource.validateDataResourceConfig(req, ctx);
            },
            async readDataSource(req, ctx) {
                const datasource = datasources[req.typeName];
                return datasource.readDataSource(req, ctx);
            },
            async validateResourceConfig(req, ctx) {
                const resource = resources[req.typeName];
                return resource.validateResourceConfig(req, ctx);
            },
            async planResourceChange(req, ctx) {
                const resource = resources[req.typeName];
                return resource.planResourceChange(req, ctx);
            },
            async applyResourceChange(req, ctx) {
                const resource = resources[req.typeName];
                return resource.applyResourceChange(req, ctx);
            },
            async readResource(req, ctx) {
                const resource = resources[req.typeName];
                return resource.readResource(req, ctx);
            },
            async importResourceState(req, ctx) {
                const resource = resources[req.typeName];
                return resource.importResource(req, ctx);
            },
            upgradeResourceState(req) {
                return {
                    upgradedState: { json: req.rawState.json },
                };
            },
        });
    }
}
export const providerBuilder = (args) => {
    return new ProviderBuilder(args);
};
//# sourceMappingURL=provider.js.map