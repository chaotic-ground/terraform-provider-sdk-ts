import { Effect, pipe } from "effect";
import {} from "./gen/tfplugin6/tfplugin6.7_pb.js";
export const attributePath = {
    attribute: (name) => ({ case: "attributeName", value: name }),
    elementKey: (name) => ({ case: "elementKeyString", value: name }),
    elementIndex: (index) => ({
        case: "elementKeyInt",
        value: BigInt(index),
    }),
};
export class RequiresReplacementTracker extends Effect.Tag("RequiresReplacementTracker")() {
}
export const provideRequiresReplacement = () => Effect.provideService(RequiresReplacementTracker, {
    requiresReplacements: [],
    add(path) {
        this.requiresReplacements.push({
            steps: path.map((step) => ({ selector: step })),
        });
    },
});
export const withTrackedReplacements = () => (effect) => pipe(Effect.Do, Effect.bind("result", () => effect), Effect.bind("replacements", () => RequiresReplacementTracker.requiresReplacements), Effect.map(({ result, replacements }) => [result, replacements]), provideRequiresReplacement());
//# sourceMappingURL=require-replacement.js.map