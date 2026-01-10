var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import "./chunks/astro-designed-error-pages_Cf-dmJpC.mjs";
import "./chunks/astro/server_BvsHFOkY.mjs";
import { s as sequence } from "./chunks/index_Byutyv3N.mjs";
const onRequest$1 = (context, next) => {
  var _a2;
  if (context.isPrerendered) {
    (_a2 = context.locals).runtime ?? (_a2.runtime = {
      env: process.env
    });
  }
  return next();
};
const onRequest = sequence(
  onRequest$1
);
export {
  onRequest
};
