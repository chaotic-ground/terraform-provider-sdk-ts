import { Effect } from "effect";
import { decodeWithSchema, encodeWithSchema } from "./codec.js";
import { withDiagnostics } from "./diagnostics.js";
import { Diagnostic_Severity, } from "./gen/tfplugin6/tfplugin6.7_pb.js";
import { preValidateSchema } from "./pre-validate.js";
import { preprocessPlan } from "./preprocess-plan.js";
import { withTrackedReplacements, } from "./require-replacement.js";
export class RemoteResourceNotFound {
    _tag = "RemoteResourceNotFound";
}
export const createResource = (provider, resource) => {
    return {
        schema: resource.schema,
        async validateResourceConfig(req, ctx) {
            const config = decodeWithSchema(req.config.msgpack, resource.schema);
            return await Effect.runPromise(Effect.gen(function* () {
                yield* preValidateSchema(config, resource.schema);
                if (resource.validate == null) {
                    return {};
                }
                return yield* resource.validate(config, provider.state);
            }).pipe(withDiagnostics()), { signal: ctx.signal });
        },
        async planResourceChange(req, ctx) {
            const [response, requiresReplace] = await Effect.runPromise(Effect.gen(function* () {
                const priorState = decodeWithSchema(req.priorState.msgpack, resource.schema);
                const proposedNewState = yield* preprocessPlan(resource.schema, priorState, decodeWithSchema(req.proposedNewState.msgpack, resource.schema));
                if (resource.plan == null) {
                    return {
                        plannedState: {
                            msgpack: encodeWithSchema(proposedNewState, resource.schema),
                        },
                    };
                }
                const config = decodeWithSchema(req.config.msgpack, resource.schema);
                const same = req.proposedNewState?.msgpack.length ===
                    req.priorState?.msgpack.length &&
                    req.proposedNewState?.msgpack.every((byte, index) => byte === req.priorState?.msgpack[index]);
                return yield* resource
                    .plan({
                    config,
                    priorState,
                    proposedNewState,
                    proposedNewStateIsPriorState: same ?? false,
                }, provider.state)
                    .pipe(Effect.map((response) => ({
                    plannedState: {
                        msgpack: encodeWithSchema(response.plannedState, resource.schema),
                    },
                })));
            }).pipe(withDiagnostics(), withTrackedReplacements()), { signal: ctx.signal });
            return {
                ...response,
                requiresReplace,
            };
        },
        async applyResourceChange(req, ctx) {
            const config = decodeWithSchema(req.config.msgpack, resource.schema);
            const priorState = decodeWithSchema(req.priorState.msgpack, resource.schema);
            return await Effect.runPromise(Effect.gen(function* () {
                if (priorState == null) {
                    const response = yield* resource.create({ config: config, priorState: null }, provider.state);
                    return {
                        newState: {
                            msgpack: encodeWithSchema(response.newState, resource.schema),
                        },
                    };
                }
                else if (config != null) {
                    const response = yield* resource.update({ config, priorState }, provider.state);
                    return {
                        newState: {
                            msgpack: encodeWithSchema(response.newState, resource.schema),
                        },
                    };
                }
                else {
                    yield* resource.delete({ config: null, priorState }, provider.state);
                    return {
                        newState: {
                            msgpack: encodeWithSchema(null, resource.schema),
                        },
                    };
                }
            }).pipe(withDiagnostics()), { signal: ctx.signal });
        },
        async readResource(req, ctx) {
            const savedState = decodeWithSchema(req.currentState.msgpack, resource.schema);
            if (savedState == null) {
                return {
                    newState: { msgpack: encodeWithSchema(null, resource.schema) },
                };
            }
            return await Effect.runPromise(resource.read({ savedState }, provider.state).pipe(Effect.catchTag("RemoteResourceNotFound", () => Effect.succeed({
                currentState: null,
            })), Effect.map((response) => ({
                newState: {
                    msgpack: encodeWithSchema(response.currentState, resource.schema),
                },
            })), withDiagnostics()), { signal: ctx.signal });
        },
        async importResource(req, ctx) {
            if (resource.import == null) {
                return {
                    diagnostics: [
                        {
                            severity: Diagnostic_Severity.ERROR,
                            summary: "Import not supported",
                            detail: `Resource ${req.typeName} does not support being imported.`,
                        },
                    ],
                };
            }
            const resourceId = req.id;
            return await Effect.runPromise(resource.import({ resourceId }, provider.state).pipe(Effect.map((response) => ({
                importedResources: [
                    {
                        typeName: req.typeName,
                        state: {
                            msgpack: encodeWithSchema(response.currentState, resource.schema),
                        },
                    },
                ],
            })), withDiagnostics()), { signal: ctx.signal });
        },
    };
};
//# sourceMappingURL=resource.js.map