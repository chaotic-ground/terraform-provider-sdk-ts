import type { ServiceImpl } from "@connectrpc/connect";
import { Provider } from "./gen/tfplugin6/tfplugin6.7_pb.js";
type BuiltProvider = Partial<ServiceImpl<typeof Provider>>;
export declare const serveProvider: (provider: BuiltProvider) => void;
export {};
//# sourceMappingURL=serve.d.ts.map