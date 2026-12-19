import type { MessageInitShape } from "@bufbuild/protobuf";
import { Effect } from "effect";
import { type AttributePath_Step, type AttributePathSchema } from "./gen/tfplugin6/tfplugin6.7_pb.js";
export type AttributePath = Array<AttributePath_Step["selector"]>;
export declare const attributePath: {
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
};
export type RequiresReplacementMessage = MessageInitShape<typeof AttributePathSchema>;
declare const RequiresReplacementTracker_base: import("effect/Context").TagClass<RequiresReplacementTracker, "RequiresReplacementTracker", {
    requiresReplacements: RequiresReplacementMessage[];
    add(path: AttributePath): void;
}> & Effect.Tag.Proxy<RequiresReplacementTracker, {
    requiresReplacements: RequiresReplacementMessage[];
    add(path: AttributePath): void;
}> & {
    use: <X>(body: (_: {
        requiresReplacements: RequiresReplacementMessage[];
        add(path: AttributePath): void;
    }) => X) => [X] extends [Effect.Effect<infer A, infer E, infer R>] ? Effect.Effect<A, E, R | RequiresReplacementTracker> : [X] extends [PromiseLike<infer A_1>] ? Effect.Effect<A_1, import("effect/Cause").UnknownException, RequiresReplacementTracker> : Effect.Effect<X, never, RequiresReplacementTracker>;
};
export declare class RequiresReplacementTracker extends RequiresReplacementTracker_base {
}
export declare const provideRequiresReplacement: () => <A, E, R>(self: Effect.Effect<A, E, R>) => Effect.Effect<A, E, Exclude<R, RequiresReplacementTracker>>;
export declare const withTrackedReplacements: () => <A extends void | {}, E extends {
    _tag: string;
}, R>(effect: Effect.Effect<A, E, R>) => Effect.Effect<readonly [A, RequiresReplacementMessage[]], E, Exclude<R, RequiresReplacementTracker>>;
export {};
//# sourceMappingURL=require-replacement.d.ts.map