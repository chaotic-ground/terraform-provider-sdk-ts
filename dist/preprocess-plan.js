/* eslint-disable @typescript-eslint/no-use-before-define */
import { Effect } from "effect";
import { UnionAttribute, } from "./attributes.js";
import { Unknown } from "./codec.js";
import { attributePath, RequiresReplacementTracker, } from "./require-replacement.js";
import { unreachable } from "./utils/unreachable.js";
const preprocessObject = (prior, proposed, fields, path, operation) => Effect.gen(function* () {
    if (proposed == null || proposed instanceof Unknown) {
        return proposed;
    }
    const newEntries = yield* Effect.all(Object.entries(fields).map(([fieldName, field]) => Effect.gen(function* () {
        if (field instanceof UnionAttribute) {
            const effects = field.alternatives.map((alternative) => preprocessObject(prior, proposed, alternative, path, operation).pipe(Effect.map((x) => Object.entries(x))));
            return (yield* Effect.all(effects)).flat();
        }
        const attributeResult = yield* preprocessAttribute(prior?.[fieldName], proposed?.[fieldName], field, [...path, attributePath.attribute(fieldName)], operation);
        return [[fieldName, attributeResult]];
    })));
    return Object.fromEntries(newEntries.flat());
});
const shouldPlanComputed = (attribute) => {
    switch (attribute.presence) {
        case "computed":
        case "computed_if_not_given":
        case "required_to_be_computed":
            return true;
        case "optional":
        case "required":
            return false;
        default:
            return unreachable(attribute.presence);
    }
};
const preprocessAttribute = (prior, proposed, attribute, path, operation) => Effect.gen(function* () {
    if (attribute.requiresReplacementOnChange && operation === "update") {
        yield* RequiresReplacementTracker.add(path);
    }
    if (shouldPlanComputed(attribute) && proposed == null) {
        return prior ?? new Unknown();
    }
    switch (attribute.type) {
        case "any":
        case "array":
        case "boolean":
        case "custom":
        case "number":
        case "string":
            return proposed;
        case "list": {
            const effects = proposed.map((proposedItem, index) => preprocessObject(prior?.[index], proposedItem, attribute.fields, [...path, attributePath.elementIndex(index)], operation));
            return yield* Effect.all(effects);
        }
        case "object":
            return yield* preprocessObject(prior, proposed, attribute.fields, path, operation);
        default:
            return unreachable(attribute);
    }
});
export const preprocessPlan = (schema, priorState, proposedNewState) => {
    const operation = priorState == null ? "create" : "update";
    return preprocessObject(priorState, proposedNewState, schema.attributes, [], operation);
};
//# sourceMappingURL=preprocess-plan.js.map