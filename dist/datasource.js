import { Effect } from "effect";
import { decodeWithSchema, encodeWithSchema } from "./codec.js";
import { withDiagnostics } from "./diagnostics.js";
import { preValidateSchema } from "./pre-validate.js";
export const createDataSource = (provider, datasource) => {
    return {
        schema: datasource.schema,
        async validateDataResourceConfig(req, ctx) {
            const config = decodeWithSchema(req.config.msgpack, datasource.schema);
            return await Effect.runPromise(Effect.gen(function* () {
                yield* preValidateSchema(config, datasource.schema);
                if (datasource.validate === undefined) {
                    return {};
                }
                return yield* datasource
                    .validate({ config }, provider.state)
                    .pipe(Effect.map(() => ({})));
            }).pipe(withDiagnostics()), { signal: ctx.signal });
        },
        async readDataSource(req, ctx) {
            const config = decodeWithSchema(req.config.msgpack, datasource.schema);
            return await Effect.runPromise(datasource.read({ config }, provider.state).pipe(Effect.map((resp) => ({
                state: {
                    msgpack: encodeWithSchema(resp.state, datasource.schema),
                },
            })), withDiagnostics()), { signal: ctx.signal });
        },
    };
};
//# sourceMappingURL=datasource.js.map