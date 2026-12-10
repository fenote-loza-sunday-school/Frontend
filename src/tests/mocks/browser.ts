import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";

/** Dev-only (NEXT_PUBLIC_USE_MOCKS=true). Never imported in production code paths. */
export const worker = setupWorker(...handlers);
