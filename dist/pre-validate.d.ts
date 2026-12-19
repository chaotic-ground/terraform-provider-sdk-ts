import { Effect } from "effect";
import { type Schema } from "./attributes.js";
import { type DiagnosticError, Diagnostics } from "./diagnostics.js";
export declare const preValidateSchema: (value: unknown, schema: Schema) => Effect.Effect<undefined | void, DiagnosticError, Diagnostics>;
//# sourceMappingURL=pre-validate.d.ts.map