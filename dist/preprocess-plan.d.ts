import { Effect } from "effect";
import { type Schema, type StateFor } from "./attributes.js";
import type { DiagnosticError, Diagnostics } from "./diagnostics.js";
import { RequiresReplacementTracker } from "./require-replacement.js";
type PreProcessResult<T = any> = Effect.Effect<T, DiagnosticError, Diagnostics | RequiresReplacementTracker>;
export declare const preprocessPlan: <TResourceSchema extends Schema>(schema: TResourceSchema, priorState: null | StateFor<TResourceSchema>, proposedNewState: null | StateFor<TResourceSchema>) => PreProcessResult<StateFor<TResourceSchema>>;
export {};
//# sourceMappingURL=preprocess-plan.d.ts.map