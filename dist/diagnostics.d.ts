import type { MessageInitShape } from "@bufbuild/protobuf";
import { Effect } from "effect";
import { type AttributePath_Step, type DiagnosticSchema } from "./gen/tfplugin6/tfplugin6.7_pb.js";
export type DiagnosticPath = Array<AttributePath_Step["selector"]>;
export declare const diagnosticsPath: {
    attribute: (name: string) => {
        readonly case: "attributeName";
        readonly value: string;
    };
    elementKey: (name: string) => {
        readonly case: "elementKeyString";
        readonly value: string;
    };
    elementIndex: (index: bigint | number) => {
        readonly case: "elementKeyInt";
        readonly value: bigint;
    };
    for: (...attributes: Array<number | string>) => ({
        readonly case: "attributeName";
        readonly value: string;
    } | {
        readonly case: "elementKeyInt";
        readonly value: bigint;
    })[];
};
export declare const pathFromDiagnostic: (diagnostic: DiagnosticMessage) => DiagnosticPath | undefined;
export type DiagnosticMessage = MessageInitShape<typeof DiagnosticSchema>;
export declare const errorDiagnostic: (path: DiagnosticPath, summary: string, detail?: string) => DiagnosticMessage;
export declare class DiagnosticError {
    readonly diagnostic: DiagnosticMessage;
    readonly _tag = "DiagnosticError";
    constructor(diagnostic: DiagnosticMessage);
    static from(steps: DiagnosticPath, summary: string, detail?: string): DiagnosticError;
}
declare const Diagnostics_base: import("effect/Context").TagClass<Diagnostics, "Diagnostics", {
    diagnostics: DiagnosticMessage[];
    add(diagnostic: DiagnosticMessage): void;
    warn(steps: DiagnosticPath, summary: string, detail?: string): void;
    error(steps: DiagnosticPath, summary: string, detail?: string): void;
    crit(steps: DiagnosticPath, summary: string, detail?: string): Effect.Effect<never, DiagnosticError>;
}> & Effect.Tag.Proxy<Diagnostics, {
    diagnostics: DiagnosticMessage[];
    add(diagnostic: DiagnosticMessage): void;
    warn(steps: DiagnosticPath, summary: string, detail?: string): void;
    error(steps: DiagnosticPath, summary: string, detail?: string): void;
    crit(steps: DiagnosticPath, summary: string, detail?: string): Effect.Effect<never, DiagnosticError>;
}> & {
    use: <X>(body: (_: {
        diagnostics: DiagnosticMessage[];
        add(diagnostic: DiagnosticMessage): void;
        warn(steps: DiagnosticPath, summary: string, detail?: string): void;
        error(steps: DiagnosticPath, summary: string, detail?: string): void;
        crit(steps: DiagnosticPath, summary: string, detail?: string): Effect.Effect<never, DiagnosticError>;
    }) => X) => [X] extends [Effect.Effect<infer A, infer E, infer R>] ? Effect.Effect<A, E, Diagnostics | R> : [X] extends [PromiseLike<infer A_1>] ? Effect.Effect<A_1, import("effect/Cause").UnknownException, Diagnostics> : Effect.Effect<X, never, Diagnostics>;
};
export declare class Diagnostics extends Diagnostics_base {
}
export declare const provideDiagnostics: () => <A, E, R>(self: Effect.Effect<A, E, R>) => Effect.Effect<A, E, Exclude<R, Diagnostics>>;
export declare const withDiagnostics: () => <A extends void | {}, E extends {
    _tag: string;
}, R>(effect: Effect.Effect<A, DiagnosticError | E, R>) => Effect.Effect<(A | {}) & {
    diagnostics: DiagnosticMessage[];
}, Exclude<E, DiagnosticError>, Exclude<R, Diagnostics>>;
export {};
//# sourceMappingURL=diagnostics.d.ts.map