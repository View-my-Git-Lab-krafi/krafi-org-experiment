var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { a4 as NOOP_MIDDLEWARE_HEADER } from "./astro/server_BvsHFOkY.mjs";
const NOOP_MIDDLEWARE_FN = async (_ctx, next) => {
  const response = await next();
  response.headers.set(NOOP_MIDDLEWARE_HEADER, "true");
  return response;
};
export {
  NOOP_MIDDLEWARE_FN as N
};
