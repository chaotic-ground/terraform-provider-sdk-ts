import { Effect, pipe } from "effect";
import { Diagnostic_Severity, } from "./gen/tfplugin6/tfplugin6.7_pb.js";
export const diagnosticsPath = {
    attribute: (name) => ({ case: "attributeName", value: name }),
    elementKey: (name) => ({ case: "elementKeyString", value: name }),
    elementIndex: (index) => ({
        case: "elementKeyInt",
        value: BigInt(index),
    }),
    for: (...attributes) => attributes.map((attribute) => typeof attribute === "string" ?
        diagnosticsPath.attribute(attribute)
        : diagnosticsPath.elementIndex(attribute)),
};
export const pathFromDiagnostic = (diagnostic) => diagnostic.attribute?.steps?.map((step) => step.selector);
export const errorDiagnostic = (path, summary, detail) => ({
    severity: Diagnostic_Severity.ERROR,
    summary,
    detail: detail ?? "",
    attribute: {
        steps: path.map((step) => ({ selector: step })),
    },
});
export class DiagnosticError {
    diagnostic;
    _tag = "DiagnosticError";
    constructor(diagnostic) {
        this.diagnostic = diagnostic;
    }
    static from(steps, summary, detail) {
        return new DiagnosticError(errorDiagnostic(steps, summary, detail));
    }
}
export class Diagnostics extends Effect.Tag("Diagnostics")() {
}
export const provideDiagnostics = () => Effect.provideService(Diagnostics, {
    diagnostics: [],
    add(diagnostic) {
        this.diagnostics.push(diagnostic);
    },
    warn(steps, summary, detail) {
        this.diagnostics.push({
            severity: Diagnostic_Severity.WARNING,
            summary,
            detail: detail ?? "",
            attribute: {
                steps: steps.map((step) => ({ selector: step })),
            },
        });
    },
    error(steps, summary, detail) {
        this.diagnostics.push(errorDiagnostic(steps, summary, detail));
    },
    crit(steps, summary, detail) {
        return Effect.fail(DiagnosticError.from(steps, summary, detail));
    },
});
export const withDiagnostics = () => (effect) => 
// @ts-expect-error: TypeScript can't seem to infer that we are removing DiagnosticError from E
pipe(Effect.Do, Effect.bind("result", () => effect.pipe(
// @ts-expect-error: We don't know if there is another error with the same tag or not
Effect.catchTag("DiagnosticError", (error) => Effect.gen(function* () {
    yield* Diagnostics.add(error.diagnostic);
    return {};
})))), Effect.bind("diagnostics", () => Diagnostics.diagnostics), Effect.map(({ result, diagnostics }) => ({ ...result, diagnostics })), provideDiagnostics());
//# sourceMappingURL=diagnostics.js.map