
import {Buffer} from "node:buffer";
globalThis.Buffer = Buffer;

import {AsyncLocalStorage} from "node:async_hooks";
globalThis.AsyncLocalStorage = AsyncLocalStorage;


const defaultDefineProperty = Object.defineProperty;
Object.defineProperty = function(o, p, a) {
  if(p=== '__import_unsupported' && Boolean(globalThis.__import_unsupported)) {
    return;
  }
  return defaultDefineProperty(o, p, a);
};

  
  
  globalThis.openNextDebug = false;globalThis.openNextVersion = "4.2.2";globalThis.nextVersion = "16.5.1";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __reExport = (target, mod, secondTarget) => (__copyProps(target, mod, "default"), secondTarget && __copyProps(secondTarget, mod, "default"));
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/@opennextjs/aws/dist/utils/error.js
function isOpenNextError(e) {
  try {
    return "__openNextInternal" in e;
  } catch {
    return false;
  }
}
var init_error = __esm({
  "node_modules/@opennextjs/aws/dist/utils/error.js"() {
  }
});

// node_modules/@opennextjs/aws/dist/adapters/logger.js
function debug(...args) {
  if (globalThis.openNextDebug) {
    console.log(...args);
  }
}
function warn(...args) {
  console.warn(...args);
}
function error(...args) {
  if (args.some((arg) => isDownplayedErrorLog(arg))) {
    return debug(...args);
  }
  if (args.some((arg) => isOpenNextError(arg))) {
    const error2 = args.find((arg) => isOpenNextError(arg));
    if (error2.logLevel < getOpenNextErrorLogLevel()) {
      return;
    }
    if (error2.logLevel === 0) {
      return console.log(...args.map((arg) => isOpenNextError(arg) ? `${arg.name}: ${arg.message}` : arg));
    }
    if (error2.logLevel === 1) {
      return warn(...args.map((arg) => isOpenNextError(arg) ? `${arg.name}: ${arg.message}` : arg));
    }
    return console.error(...args);
  }
  console.error(...args);
}
function getOpenNextErrorLogLevel() {
  const strLevel = process.env.OPEN_NEXT_ERROR_LOG_LEVEL ?? "1";
  switch (strLevel.toLowerCase()) {
    case "debug":
    case "0":
      return 0;
    case "error":
    case "2":
      return 2;
    default:
      return 1;
  }
}
var DOWNPLAYED_ERROR_LOGS, isDownplayedErrorLog;
var init_logger = __esm({
  "node_modules/@opennextjs/aws/dist/adapters/logger.js"() {
    init_error();
    DOWNPLAYED_ERROR_LOGS = [
      {
        clientName: "S3Client",
        commandName: "GetObjectCommand",
        errorName: "NoSuchKey"
      }
    ];
    isDownplayedErrorLog = (errorLog) => DOWNPLAYED_ERROR_LOGS.some((downplayedInput) => downplayedInput.clientName === errorLog?.clientName && downplayedInput.commandName === errorLog?.commandName && (downplayedInput.errorName === errorLog?.error?.name || downplayedInput.errorName === errorLog?.error?.Code));
  }
});

// node_modules/@opennextjs/aws/dist/http/util.js
function parseSetCookieHeader(cookies) {
  if (!cookies) {
    return [];
  }
  if (typeof cookies === "string") {
    return cookies.split(/(?<!Expires=\w+),/i).map((c) => c.trim());
  }
  return cookies;
}
function getQueryFromIterator(it) {
  const query = {};
  for (const [key, value] of it) {
    if (key in query) {
      if (Array.isArray(query[key])) {
        query[key].push(value);
      } else {
        query[key] = [query[key], value];
      }
    } else {
      query[key] = value;
    }
  }
  return query;
}
var init_util = __esm({
  "node_modules/@opennextjs/aws/dist/http/util.js"() {
    init_logger();
  }
});

// node_modules/cookie/dist/index.js
var require_dist = __commonJS({
  "node_modules/cookie/dist/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parseCookie = parseCookie;
    exports.parse = parseCookie;
    exports.stringifyCookie = stringifyCookie;
    exports.stringifySetCookie = stringifySetCookie;
    exports.serialize = stringifySetCookie;
    exports.parseSetCookie = parseSetCookie;
    exports.stringifySetCookie = stringifySetCookie;
    exports.serialize = stringifySetCookie;
    var cookieNameRegExp = /^[\u0021-\u003A\u003C\u003E-\u007E]+$/;
    var cookieValueRegExp = /^[\u0021-\u003A\u003C-\u007E]*$/;
    var domainValueRegExp = /^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i;
    var pathValueRegExp = /^[\u0020-\u003A\u003D-\u007E]*$/;
    var maxAgeRegExp = /^-?\d+$/;
    var __toString = Object.prototype.toString;
    var NullObject = /* @__PURE__ */ (() => {
      const C = function() {
      };
      C.prototype = /* @__PURE__ */ Object.create(null);
      return C;
    })();
    function parseCookie(str, options) {
      const obj = new NullObject();
      const len = str.length;
      if (len < 2)
        return obj;
      const dec = options?.decode || decode;
      let index = 0;
      do {
        const eqIdx = eqIndex(str, index, len);
        if (eqIdx === -1)
          break;
        const endIdx = endIndex(str, index, len);
        if (eqIdx > endIdx) {
          index = str.lastIndexOf(";", eqIdx - 1) + 1;
          continue;
        }
        const key = valueSlice(str, index, eqIdx);
        if (obj[key] === void 0) {
          obj[key] = dec(valueSlice(str, eqIdx + 1, endIdx));
        }
        index = endIdx + 1;
      } while (index < len);
      return obj;
    }
    function stringifyCookie(cookie, options) {
      const enc = options?.encode || encodeURIComponent;
      const cookieStrings = [];
      for (const name of Object.keys(cookie)) {
        const val = cookie[name];
        if (val === void 0)
          continue;
        if (!cookieNameRegExp.test(name)) {
          throw new TypeError(`cookie name is invalid: ${name}`);
        }
        const value = enc(val);
        if (!cookieValueRegExp.test(value)) {
          throw new TypeError(`cookie val is invalid: ${val}`);
        }
        cookieStrings.push(`${name}=${value}`);
      }
      return cookieStrings.join("; ");
    }
    function stringifySetCookie(_name, _val, _opts) {
      const cookie = typeof _name === "object" ? _name : { ..._opts, name: _name, value: String(_val) };
      const options = typeof _val === "object" ? _val : _opts;
      const enc = options?.encode || encodeURIComponent;
      if (!cookieNameRegExp.test(cookie.name)) {
        throw new TypeError(`argument name is invalid: ${cookie.name}`);
      }
      const value = cookie.value ? enc(cookie.value) : "";
      if (!cookieValueRegExp.test(value)) {
        throw new TypeError(`argument val is invalid: ${cookie.value}`);
      }
      let str = cookie.name + "=" + value;
      if (cookie.maxAge !== void 0) {
        if (!Number.isInteger(cookie.maxAge)) {
          throw new TypeError(`option maxAge is invalid: ${cookie.maxAge}`);
        }
        str += "; Max-Age=" + cookie.maxAge;
      }
      if (cookie.domain) {
        if (!domainValueRegExp.test(cookie.domain)) {
          throw new TypeError(`option domain is invalid: ${cookie.domain}`);
        }
        str += "; Domain=" + cookie.domain;
      }
      if (cookie.path) {
        if (!pathValueRegExp.test(cookie.path)) {
          throw new TypeError(`option path is invalid: ${cookie.path}`);
        }
        str += "; Path=" + cookie.path;
      }
      if (cookie.expires) {
        if (!isDate(cookie.expires) || !Number.isFinite(cookie.expires.valueOf())) {
          throw new TypeError(`option expires is invalid: ${cookie.expires}`);
        }
        str += "; Expires=" + cookie.expires.toUTCString();
      }
      if (cookie.httpOnly) {
        str += "; HttpOnly";
      }
      if (cookie.secure) {
        str += "; Secure";
      }
      if (cookie.partitioned) {
        str += "; Partitioned";
      }
      if (cookie.priority) {
        const priority = typeof cookie.priority === "string" ? cookie.priority.toLowerCase() : void 0;
        switch (priority) {
          case "low":
            str += "; Priority=Low";
            break;
          case "medium":
            str += "; Priority=Medium";
            break;
          case "high":
            str += "; Priority=High";
            break;
          default:
            throw new TypeError(`option priority is invalid: ${cookie.priority}`);
        }
      }
      if (cookie.sameSite) {
        const sameSite = typeof cookie.sameSite === "string" ? cookie.sameSite.toLowerCase() : cookie.sameSite;
        switch (sameSite) {
          case true:
          case "strict":
            str += "; SameSite=Strict";
            break;
          case "lax":
            str += "; SameSite=Lax";
            break;
          case "none":
            str += "; SameSite=None";
            break;
          default:
            throw new TypeError(`option sameSite is invalid: ${cookie.sameSite}`);
        }
      }
      return str;
    }
    function parseSetCookie(str, options) {
      const dec = options?.decode || decode;
      const len = str.length;
      const endIdx = endIndex(str, 0, len);
      const eqIdx = eqIndex(str, 0, endIdx);
      const setCookie = eqIdx === -1 ? { name: "", value: dec(valueSlice(str, 0, endIdx)) } : {
        name: valueSlice(str, 0, eqIdx),
        value: dec(valueSlice(str, eqIdx + 1, endIdx))
      };
      let index = endIdx + 1;
      while (index < len) {
        const endIdx2 = endIndex(str, index, len);
        const eqIdx2 = eqIndex(str, index, endIdx2);
        const attr = eqIdx2 === -1 ? valueSlice(str, index, endIdx2) : valueSlice(str, index, eqIdx2);
        const val = eqIdx2 === -1 ? void 0 : valueSlice(str, eqIdx2 + 1, endIdx2);
        switch (attr.toLowerCase()) {
          case "httponly":
            setCookie.httpOnly = true;
            break;
          case "secure":
            setCookie.secure = true;
            break;
          case "partitioned":
            setCookie.partitioned = true;
            break;
          case "domain":
            setCookie.domain = val;
            break;
          case "path":
            setCookie.path = val;
            break;
          case "max-age":
            if (val && maxAgeRegExp.test(val))
              setCookie.maxAge = Number(val);
            break;
          case "expires":
            if (!val)
              break;
            const date = new Date(val);
            if (Number.isFinite(date.valueOf()))
              setCookie.expires = date;
            break;
          case "priority":
            if (!val)
              break;
            const priority = val.toLowerCase();
            if (priority === "low" || priority === "medium" || priority === "high") {
              setCookie.priority = priority;
            }
            break;
          case "samesite":
            if (!val)
              break;
            const sameSite = val.toLowerCase();
            if (sameSite === "lax" || sameSite === "strict" || sameSite === "none") {
              setCookie.sameSite = sameSite;
            }
            break;
        }
        index = endIdx2 + 1;
      }
      return setCookie;
    }
    function endIndex(str, min, len) {
      const index = str.indexOf(";", min);
      return index === -1 ? len : index;
    }
    function eqIndex(str, min, max) {
      const index = str.indexOf("=", min);
      return index < max ? index : -1;
    }
    function valueSlice(str, min, max) {
      let start = min;
      let end = max;
      do {
        const code = str.charCodeAt(start);
        if (code !== 32 && code !== 9)
          break;
      } while (++start < end);
      while (end > start) {
        const code = str.charCodeAt(end - 1);
        if (code !== 32 && code !== 9)
          break;
        end--;
      }
      return str.slice(start, end);
    }
    function decode(str) {
      if (str.indexOf("%") === -1)
        return str;
      try {
        return decodeURIComponent(str);
      } catch (e) {
        return str;
      }
    }
    function isDate(val) {
      return __toString.call(val) === "[object Date]";
    }
  }
});

// node_modules/@opennextjs/aws/dist/overrides/converters/utils.js
function getQueryFromSearchParams(searchParams) {
  return getQueryFromIterator(searchParams.entries());
}
function parseCookies(cookieHeader) {
  return cookieHeader ? import_cookie.default.parse(cookieHeader) : {};
}
var import_cookie;
var init_utils = __esm({
  "node_modules/@opennextjs/aws/dist/overrides/converters/utils.js"() {
    import_cookie = __toESM(require_dist(), 1);
    init_util();
  }
});

// node_modules/@opennextjs/aws/dist/overrides/converters/edge.js
var edge_exports = {};
__export(edge_exports, {
  default: () => edge_default
});
import { Buffer as Buffer2 } from "node:buffer";
var NULL_BODY_STATUSES, converter, edge_default;
var init_edge = __esm({
  "node_modules/@opennextjs/aws/dist/overrides/converters/edge.js"() {
    init_util();
    init_utils();
    NULL_BODY_STATUSES = /* @__PURE__ */ new Set([101, 103, 204, 205, 304]);
    converter = {
      convertFrom: async (event) => {
        const url = new URL(event.url);
        const searchParams = url.searchParams;
        const query = getQueryFromSearchParams(searchParams);
        const headers = {};
        event.headers.forEach((value, key) => {
          headers[key] = value;
        });
        const rawPath = url.pathname;
        const method = event.method;
        const shouldHaveBody = method !== "GET" && method !== "HEAD";
        const body = shouldHaveBody ? Buffer2.from(await event.arrayBuffer()) : void 0;
        const cookies = parseCookies(event.headers.get("cookie"));
        return {
          type: "core",
          method,
          rawPath,
          url: event.url,
          body,
          headers,
          remoteAddress: event.headers.get("x-forwarded-for") ?? "::1",
          query,
          cookies
        };
      },
      convertTo: async (result) => {
        if ("internalEvent" in result) {
          const request = new Request(result.internalEvent.url, {
            body: result.internalEvent.body,
            method: result.internalEvent.method,
            headers: {
              ...result.internalEvent.headers,
              "x-forwarded-host": result.internalEvent.headers.host
            }
          });
          if (globalThis.__dangerous_ON_edge_converter_returns_request === true) {
            return request;
          }
          const cfCache = (result.isISR || result.internalEvent.rawPath.startsWith("/_next/image")) && process.env.DISABLE_CACHE !== "true" ? { cacheEverything: true } : {};
          return fetch(request, {
            // This is a hack to make sure that the response is cached by Cloudflare
            // See https://developers.cloudflare.com/workers/examples/cache-using-fetch/#caching-html-resources
            // @ts-expect-error - This is a Cloudflare specific option
            cf: cfCache
          });
        }
        const headers = new Headers();
        for (const [key, value] of Object.entries(result.headers)) {
          if (key === "set-cookie" && typeof value === "string") {
            const cookies = parseSetCookieHeader(value);
            for (const cookie of cookies) {
              headers.append(key, cookie);
            }
            continue;
          }
          if (Array.isArray(value)) {
            for (const v of value) {
              headers.append(key, v);
            }
          } else {
            headers.set(key, value);
          }
        }
        const body = NULL_BODY_STATUSES.has(result.statusCode) ? null : result.body;
        return new Response(body, {
          status: result.statusCode,
          headers
        });
      },
      name: "edge"
    };
    edge_default = converter;
  }
});

// node_modules/@opennextjs/aws/dist/overrides/wrappers/cloudflare-edge.js
var cloudflare_edge_exports = {};
__export(cloudflare_edge_exports, {
  default: () => cloudflare_edge_default
});
var cfPropNameMapping, handler, cloudflare_edge_default;
var init_cloudflare_edge = __esm({
  "node_modules/@opennextjs/aws/dist/overrides/wrappers/cloudflare-edge.js"() {
    cfPropNameMapping = {
      // The city name is percent-encoded.
      // See https://github.com/vercel/vercel/blob/4cb6143/packages/functions/src/headers.ts#L94C19-L94C37
      city: [encodeURIComponent, "x-open-next-city"],
      country: "x-open-next-country",
      regionCode: "x-open-next-region",
      latitude: "x-open-next-latitude",
      longitude: "x-open-next-longitude"
    };
    handler = async (handler3, converter2) => async (request, env, ctx) => {
      globalThis.process = process;
      for (const [key, value] of Object.entries(env)) {
        if (typeof value === "string") {
          process.env[key] = value;
        }
      }
      const internalEvent = await converter2.convertFrom(request);
      const cfProperties = request.cf;
      for (const [propName, mapping] of Object.entries(cfPropNameMapping)) {
        const propValue = cfProperties?.[propName];
        if (propValue != null) {
          const [encode, headerName] = Array.isArray(mapping) ? mapping : [null, mapping];
          internalEvent.headers[headerName] = encode ? encode(propValue) : propValue;
        }
      }
      const response = await handler3(internalEvent, {
        waitUntil: ctx.waitUntil.bind(ctx)
      });
      const result = await converter2.convertTo(response);
      return result;
    };
    cloudflare_edge_default = {
      wrapper: handler,
      name: "cloudflare-edge",
      supportStreaming: true,
      edgeRuntime: true
    };
  }
});

// node_modules/@opennextjs/aws/dist/overrides/originResolver/pattern-env.js
var pattern_env_exports = {};
__export(pattern_env_exports, {
  default: () => pattern_env_default
});
function initializeOnce() {
  if (initialized)
    return;
  cachedOrigins = JSON.parse(process.env.OPEN_NEXT_ORIGIN ?? "{}");
  const functions = globalThis.openNextConfig.functions ?? {};
  for (const key in functions) {
    if (key !== "default") {
      const value = functions[key];
      const regexes = [];
      for (const pattern of value.patterns) {
        const regexPattern = `/${pattern.replace(/\*\*/g, "(.*)").replace(/\*/g, "([^/]*)").replace(/\//g, "\\/").replace(/\?/g, ".")}`;
        regexes.push(new RegExp(regexPattern));
      }
      cachedPatterns.push({
        key,
        patterns: value.patterns,
        regexes
      });
    }
  }
  initialized = true;
}
var cachedOrigins, cachedPatterns, initialized, envLoader, pattern_env_default;
var init_pattern_env = __esm({
  "node_modules/@opennextjs/aws/dist/overrides/originResolver/pattern-env.js"() {
    init_logger();
    cachedPatterns = [];
    initialized = false;
    envLoader = {
      name: "env",
      resolve: async (_path) => {
        try {
          initializeOnce();
          for (const { key, patterns, regexes } of cachedPatterns) {
            for (const regex of regexes) {
              if (regex.test(_path)) {
                debug("Using origin", key, patterns);
                return cachedOrigins[key];
              }
            }
          }
          if (_path.startsWith("/_next/image") && cachedOrigins.imageOptimizer) {
            debug("Using origin", "imageOptimizer", _path);
            return cachedOrigins.imageOptimizer;
          }
          if (cachedOrigins.default) {
            debug("Using default origin", cachedOrigins.default, _path);
            return cachedOrigins.default;
          }
          return false;
        } catch (e) {
          error("Error while resolving origin", e);
          return false;
        }
      }
    };
    pattern_env_default = envLoader;
  }
});

// node_modules/@opennextjs/aws/dist/overrides/assetResolver/dummy.js
var dummy_exports = {};
__export(dummy_exports, {
  default: () => dummy_default
});
var resolver, dummy_default;
var init_dummy = __esm({
  "node_modules/@opennextjs/aws/dist/overrides/assetResolver/dummy.js"() {
    resolver = {
      name: "dummy"
    };
    dummy_default = resolver;
  }
});

// node_modules/@opennextjs/aws/dist/utils/stream.js
import { ReadableStream as ReadableStream2 } from "node:stream/web";
function toReadableStream(value, isBase64) {
  return new ReadableStream2({
    pull(controller) {
      controller.enqueue(Buffer.from(value, isBase64 ? "base64" : "utf8"));
      controller.close();
    }
  }, { highWaterMark: 0 });
}
function emptyReadableStream() {
  if (process.env.OPEN_NEXT_FORCE_NON_EMPTY_RESPONSE === "true") {
    return new ReadableStream2({
      pull(controller) {
        maybeSomethingBuffer ??= Buffer.from("SOMETHING");
        controller.enqueue(maybeSomethingBuffer);
        controller.close();
      }
    }, { highWaterMark: 0 });
  }
  return new ReadableStream2({
    start(controller) {
      controller.close();
    }
  });
}
var maybeSomethingBuffer;
var init_stream = __esm({
  "node_modules/@opennextjs/aws/dist/utils/stream.js"() {
  }
});

// node_modules/@opennextjs/aws/dist/overrides/proxyExternalRequest/fetch.js
var fetch_exports = {};
__export(fetch_exports, {
  default: () => fetch_default
});
var fetchProxy, fetch_default;
var init_fetch = __esm({
  "node_modules/@opennextjs/aws/dist/overrides/proxyExternalRequest/fetch.js"() {
    init_stream();
    fetchProxy = {
      name: "fetch-proxy",
      // @ts-ignore
      proxy: async (internalEvent) => {
        const { url, headers: eventHeaders, method, body } = internalEvent;
        const headers = Object.fromEntries(Object.entries(eventHeaders).filter(([key]) => !["cf-connecting-ip", "x-forwarded-host"].includes(key.toLowerCase())));
        if (eventHeaders.host) {
          headers["x-forwarded-host"] = eventHeaders.host;
        }
        const response = await fetch(url, {
          method,
          headers,
          body
        });
        const responseHeaders = {};
        response.headers.forEach((value, key) => {
          const cur = responseHeaders[key];
          if (cur === void 0) {
            responseHeaders[key] = value;
          } else if (Array.isArray(cur)) {
            cur.push(value);
          } else {
            responseHeaders[key] = [cur, value];
          }
        });
        return {
          type: "core",
          headers: responseHeaders,
          statusCode: response.status,
          isBase64Encoded: true,
          body: response.body ?? emptyReadableStream()
        };
      }
    };
    fetch_default = fetchProxy;
  }
});

// node-built-in-modules:node:async_hooks
var node_async_hooks_exports = {};
import * as node_async_hooks_star from "node:async_hooks";
var init_node_async_hooks = __esm({
  "node-built-in-modules:node:async_hooks"() {
    __reExport(node_async_hooks_exports, node_async_hooks_star);
  }
});

// .next/server/edge/chunks/[root-of-the-server]__1kj1os2nv3z5v._.js
var require_root_of_the_server_1kj1os2nv3z5v = __commonJS({
  ".next/server/edge/chunks/[root-of-the-server]__1kj1os2nv3z5v._.js"() {
    "use strict";
    (globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["chunks/[root-of-the-server]__1kj1os2nv3z5v._.js", (() => {
      "use strict";
      return [8946, (a, b, c) => {
        var d = { H: null, A: null };
        function e(a2) {
          var b2 = "https://react.dev/errors/" + a2;
          if (1 < arguments.length) {
            b2 += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var c2 = 2; c2 < arguments.length; c2++) b2 += "&args[]=" + encodeURIComponent(arguments[c2]);
          }
          return "Minified React error #" + a2 + "; visit " + b2 + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
        }
        var f = Array.isArray;
        function g() {
        }
        var h = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), j = /* @__PURE__ */ Symbol.for("react.fragment"), k = /* @__PURE__ */ Symbol.for("react.strict_mode"), l = /* @__PURE__ */ Symbol.for("react.profiler"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), n = /* @__PURE__ */ Symbol.for("react.suspense"), o = /* @__PURE__ */ Symbol.for("react.memo"), p = /* @__PURE__ */ Symbol.for("react.lazy"), q = /* @__PURE__ */ Symbol.for("react.activity"), r = /* @__PURE__ */ Symbol.for("react.view_transition"), s = Symbol.iterator, t = Object.prototype.hasOwnProperty, u = Object.assign;
        function v(a2, b2, c2) {
          var d2 = c2.ref;
          return { $$typeof: h, type: a2, key: b2, ref: void 0 !== d2 ? d2 : null, props: c2 };
        }
        function w(a2) {
          return "object" == typeof a2 && null !== a2 && a2.$$typeof === h;
        }
        var x = /\/+/g;
        function y(a2, b2) {
          var c2, d2;
          return "object" == typeof a2 && null !== a2 && null != a2.key ? (c2 = "" + a2.key, d2 = { "=": "=0", ":": "=2" }, "$" + c2.replace(/[=:]/g, function(a3) {
            return d2[a3];
          })) : b2.toString(36);
        }
        function z(a2, b2, c2) {
          if (null == a2) return a2;
          var d2 = [], j2 = 0;
          return !(function a3(b3, c3, d3, j3, k2) {
            var l2, m2, n2, o2 = typeof b3;
            ("undefined" === o2 || "boolean" === o2) && (b3 = null);
            var q2 = false;
            if (null === b3) q2 = true;
            else switch (o2) {
              case "bigint":
              case "string":
              case "number":
                q2 = true;
                break;
              case "object":
                switch (b3.$$typeof) {
                  case h:
                  case i:
                    q2 = true;
                    break;
                  case p:
                    return a3((q2 = b3._init)(b3._payload), c3, d3, j3, k2);
                }
            }
            if (q2) return k2 = k2(b3), q2 = "" === j3 ? "." + y(b3, 0) : j3, f(k2) ? (d3 = "", null != q2 && (d3 = q2.replace(x, "$&/") + "/"), a3(k2, c3, d3, "", function(a4) {
              return a4;
            })) : null != k2 && (w(k2) && (l2 = k2, m2 = d3 + (null == k2.key || b3 && b3.key === k2.key ? "" : ("" + k2.key).replace(x, "$&/") + "/") + q2, k2 = v(l2.type, m2, l2.props)), c3.push(k2)), 1;
            q2 = 0;
            var r2 = "" === j3 ? "." : j3 + ":";
            if (f(b3)) for (var t2 = 0; t2 < b3.length; t2++) o2 = r2 + y(j3 = b3[t2], t2), q2 += a3(j3, c3, d3, o2, k2);
            else if ("function" == typeof (t2 = null === (n2 = b3) || "object" != typeof n2 ? null : "function" == typeof (n2 = s && n2[s] || n2["@@iterator"]) ? n2 : null)) for (b3 = t2.call(b3), t2 = 0; !(j3 = b3.next()).done; ) o2 = r2 + y(j3 = j3.value, t2++), q2 += a3(j3, c3, d3, o2, k2);
            else if ("object" === o2) {
              if ("function" == typeof b3.then) return a3((function(a4) {
                switch (a4.status) {
                  case "fulfilled":
                    return a4.value;
                  case "rejected":
                    throw a4.reason;
                  default:
                    switch ("string" == typeof a4.status ? a4.then(g, g) : (a4.status = "pending", a4.then(function(b4) {
                      "pending" === a4.status && (a4.status = "fulfilled", a4.value = b4);
                    }, function(b4) {
                      "pending" === a4.status && (a4.status = "rejected", a4.reason = b4);
                    })), a4.status) {
                      case "fulfilled":
                        return a4.value;
                      case "rejected":
                        throw a4.reason;
                    }
                }
                throw a4;
              })(b3), c3, d3, j3, k2);
              throw Error(e(31, "[object Object]" === (c3 = String(b3)) ? "object with keys {" + Object.keys(b3).join(", ") + "}" : c3));
            }
            return q2;
          })(a2, d2, "", "", function(a3) {
            return b2.call(c2, a3, j2++);
          }), d2;
        }
        function A(a2) {
          if (-1 === a2._status) {
            var b2 = (0, a2._result)();
            b2.then(function(c2) {
              (0 === a2._status || -1 === a2._status) && (a2._status = 1, a2._result = c2, void 0 === b2.status && (b2.status = "fulfilled", b2.value = c2));
            }, function(c2) {
              (0 === a2._status || -1 === a2._status) && (a2._status = 2, a2._result = c2, void 0 === b2.status && (b2.status = "rejected", b2.reason = c2));
            }), -1 === a2._status && (a2._status = 0, a2._result = b2);
          }
          if (1 === a2._status) return a2._result.default;
          throw a2._result;
        }
        function B() {
          return /* @__PURE__ */ new WeakMap();
        }
        function C() {
          return { s: 0, v: void 0, o: null, p: null, u: null };
        }
        c.Activity = q, c.Children = { map: z, forEach: function(a2, b2, c2) {
          z(a2, function() {
            b2.apply(this, arguments);
          }, c2);
        }, count: function(a2) {
          var b2 = 0;
          return z(a2, function() {
            b2++;
          }), b2;
        }, toArray: function(a2) {
          return z(a2, function(a3) {
            return a3;
          }) || [];
        }, only: function(a2) {
          if (!w(a2)) throw Error(e(143));
          return a2;
        } }, c.Fragment = j, c.Profiler = l, c.StrictMode = k, c.Suspense = n, c.ViewTransition = r, c.__SERVER_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = d, c.cache = function(a2) {
          return function() {
            var b2 = d.A;
            if (!b2) return a2.apply(null, arguments);
            var c2 = b2.getCacheForType(B);
            void 0 === (b2 = c2.get(a2)) && (b2 = C(), c2.set(a2, b2)), c2 = 0;
            for (var e2 = arguments.length; c2 < e2; c2++) {
              var f2 = arguments[c2];
              if ("function" == typeof f2 || "object" == typeof f2 && null !== f2) {
                var g2 = b2.o;
                null === g2 && (b2.o = g2 = /* @__PURE__ */ new WeakMap()), void 0 === (b2 = g2.get(f2)) && (b2 = C(), g2.set(f2, b2));
              } else null === (g2 = b2.p) && (b2.p = g2 = /* @__PURE__ */ new Map()), void 0 === (b2 = g2.get(f2)) && (b2 = C(), g2.set(f2, b2));
            }
            if (1 === b2.s) return b2.v;
            if (2 === b2.s) throw b2.v;
            try {
              var h2 = a2.apply(null, arguments);
              return (c2 = b2).s = 1, c2.v = h2;
            } catch (a3) {
              throw (h2 = b2).s = 2, h2.v = a3, a3;
            }
          };
        }, c.cacheSignal = function() {
          var a2 = d.A;
          return a2 ? a2.cacheSignal() : null;
        }, c.captureOwnerStack = function() {
          return null;
        }, c.cloneElement = function(a2, b2, c2) {
          if (null == a2) throw Error(e(267, a2));
          var d2 = u({}, a2.props), f2 = a2.key;
          if (null != b2) for (g2 in void 0 !== b2.key && (f2 = "" + b2.key), b2) t.call(b2, g2) && "key" !== g2 && "__self" !== g2 && "__source" !== g2 && ("ref" !== g2 || void 0 !== b2.ref) && (d2[g2] = b2[g2]);
          var g2 = arguments.length - 2;
          if (1 === g2) d2.children = c2;
          else if (1 < g2) {
            for (var h2 = Array(g2), i2 = 0; i2 < g2; i2++) h2[i2] = arguments[i2 + 2];
            d2.children = h2;
          }
          return v(a2.type, f2, d2);
        }, c.createElement = function(a2, b2, c2) {
          var d2, e2 = {}, f2 = null;
          if (null != b2) for (d2 in void 0 !== b2.key && (f2 = "" + b2.key), b2) t.call(b2, d2) && "key" !== d2 && "__self" !== d2 && "__source" !== d2 && (e2[d2] = b2[d2]);
          var g2 = arguments.length - 2;
          if (1 === g2) e2.children = c2;
          else if (1 < g2) {
            for (var h2 = Array(g2), i2 = 0; i2 < g2; i2++) h2[i2] = arguments[i2 + 2];
            e2.children = h2;
          }
          if (a2 && a2.defaultProps) for (d2 in g2 = a2.defaultProps) void 0 === e2[d2] && (e2[d2] = g2[d2]);
          return v(a2, f2, e2);
        }, c.createRef = function() {
          return { current: null };
        }, c.forwardRef = function(a2) {
          return { $$typeof: m, render: a2 };
        }, c.isValidElement = w, c.lazy = function(a2) {
          return { $$typeof: p, _payload: { _status: -1, _result: a2 }, _init: A };
        }, c.memo = function(a2, b2) {
          return { $$typeof: o, type: a2, compare: void 0 === b2 ? null : b2 };
        }, c.use = function(a2) {
          return d.H.use(a2);
        }, c.useCallback = function(a2, b2) {
          return d.H.useCallback(a2, b2);
        }, c.useDebugValue = function() {
        }, c.useId = function() {
          return d.H.useId();
        }, c.useMemo = function(a2, b2) {
          return d.H.useMemo(a2, b2);
        }, c.version = "19.3.0-canary-89d7b2b4-20261123";
      }, 40049, (a, b, c) => {
        b.exports = a.r(8946);
      }, 40415, (a) => {
        a.i(53065), a.i(65664), a.i(7754);
        var b = a.i(53835), c = a.i(63072), d = a.i(51564), e = a.i(40049);
        let f = { current: null }, g = "function" == typeof e.cache ? e.cache : (a2) => a2, h = console.warn;
        function i(a2) {
          return function(...b2) {
            h(a2(...b2));
          };
        }
        g((a2) => {
          try {
            h(f.current);
          } finally {
            f.current = null;
          }
        });
        var j = a.i(87020);
        /* @__PURE__ */ new WeakMap(), i(function(a2, b2) {
          let c2 = a2 ? `Route "${a2}" ` : "This route ";
          return Error(`${c2}used ${b2}. \`cookies()\` returns a Promise and must be unwrapped with \`await\` or \`React.use()\` before accessing its properties. Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
        }), a.s([], 94447);
        var k = a.i(48047), l = a.i(90460), m = a.i(82453);
        class n extends Error {
          constructor(...a2) {
            super(...a2), this.code = "NEXT_STATIC_GEN_BAILOUT";
          }
        }
        var o = a.i(25753);
        function p() {
          let a2 = "headers", e2 = l.f.getStore(), f2 = m.f.getStore();
          if (e2) {
            var g2, h2;
            if (f2 && !(0, j.f)(f2)) throw Error(`Route ${e2.route} used \`headers()\` inside \`after()\` while rendering. This is not supported. If you need this data inside an \`after()\` callback, use \`headers()\` outside of the callback. See more info here: https://nextjs.org/docs/app/api-reference/functions/after`);
            if (e2.forceStatic) return r(k.f.seal(new Headers({})));
            if (f2) switch (f2.type) {
              case "cache": {
                let a3 = (g2 = e2.route, Error(`Route "${g2}": \`headers()\` can't be read inside \`"use cache"\`. Read it outside the cached function and pass what you need as an argument.
Learn more: https://nextjs.org/docs/messages/next-request-in-use-cache`));
                throw Error.captureStackTrace(a3, p), (0, d.Z)(a3), e2.invalidDynamicUsageError ??= a3, a3;
              }
              case "unstable-cache":
                throw h2 = e2.route, Error(`Route "${h2}": \`headers()\` can't be read inside \`unstable_cache()\`. Read it outside the cached function and pass what you need as an argument.
Learn more: https://nextjs.org/docs/app/api-reference/functions/unstable_cache`);
              case "build-time-generator":
                throw Error(`Route ${e2.route} used \`headers()\` inside \`${f2.functionName}\`. This is not supported because \`${f2.functionName}\` runs at build time without an HTTP request. Read more: https://nextjs.org/docs/messages/next-dynamic-api-wrong-context`);
            }
            if (e2.dynamicShouldError) throw new n(`Route ${e2.route} with \`dynamic = "error"\` couldn't be rendered statically because it used \`headers()\`. See more info here: https://nextjs.org/docs/app/building-your-application/rendering/static-and-dynamic#dynamic-rendering`);
            if (f2) switch (f2.type) {
              case "prerender":
                var i2 = e2, s = f2;
                let b2 = q.get(s);
                if (b2) return b2;
                let l2 = (0, d.I)(s.renderSignal, i2.route, "`headers()`", s);
                return q.set(s, l2), l2;
              case "prerender-client":
              case "validation-client":
                let m2 = "`headers`";
                throw new o.f(`${m2} must not be used within a client component. Next.js should be preventing ${m2} from being included in client components statically, but did not in this case.`);
              case "prerender-legacy":
                return (0, c.L)(a2, e2, f2);
              case "prerender-runtime": {
                let { stagedRendering: a3 } = f2;
                if (a3) return a3.delayUntilStage(d.Y.sessionData, "headers", f2.headers);
                return r(f2.headers);
              }
              case "private-cache":
                return r(f2.headers);
              case "request":
                if ((0, c.l)(f2), f2.asyncApiPromises) return f2.asyncApiPromises.headers;
                return r(f2.headers);
            }
          }
          (0, b.R)(a2);
        }
        let q = /* @__PURE__ */ new WeakMap();
        function r(a2) {
          let b2 = q.get(a2);
          if (b2) return b2;
          let c2 = Promise.resolve(a2);
          return q.set(a2, c2), c2;
        }
        i(function(a2, b2) {
          let c2 = a2 ? `Route "${a2}" ` : "This route ";
          return Error(`${c2}used ${b2}. \`headers()\` returns a Promise and must be unwrapped with \`await\` or \`React.use()\` before accessing its properties. Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
        }), a.s(["headers", 0, p], 28620), a.i(18368), /* @__PURE__ */ new WeakMap(), i(function(a2, b2) {
          let c2 = a2 ? `Route "${a2}" ` : "This route ";
          return Error(`${c2}used ${b2}. \`draftMode()\` returns a Promise and must be unwrapped with \`await\` or \`React.use()\` before accessing its properties. Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
        }), a.s([], 99304), a.i(94447), a.i(28620), a.i(99304), a.s(["headers", 0, p], 40415);
      }];
    })(), 78500, (a, b, c) => {
      b.exports = a.x("node:async_hooks", () => (init_node_async_hooks(), __toCommonJS(node_async_hooks_exports)));
    }, 35825, (a, b, c) => {
      self._ENTRIES ||= {};
      let d = Promise.resolve().then(() => a.i(58217));
      d.catch(() => {
      }), self._ENTRIES.middleware_middleware = new Proxy(d, { get(a2, b2) {
        if ("then" === b2) return (b3, c3) => a2.then(b3, c3);
        let c2 = (...c3) => a2.then((a3) => (0, a3[b2])(...c3));
        return c2.then = (c3, d2) => a2.then((a3) => a3[b2]).then(c3, d2), c2;
      } });
    }]);
  }
});

// node-built-in-modules:node:buffer
var node_buffer_exports = {};
import * as node_buffer_star from "node:buffer";
var init_node_buffer = __esm({
  "node-built-in-modules:node:buffer"() {
    __reExport(node_buffer_exports, node_buffer_star);
  }
});

// .next/server/edge/chunks/[root-of-the-server]__0av7oxxqbb51i._.js
var require_root_of_the_server_0av7oxxqbb51i = __commonJS({
  ".next/server/edge/chunks/[root-of-the-server]__0av7oxxqbb51i._.js"() {
    "use strict";
    (globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["chunks/[root-of-the-server]__0av7oxxqbb51i._.js", (() => {
      "use strict";
      return [58217, (a) => {
        let b, c, d, e, f, g, h, i, j, k;
        async function l() {
          return "_ENTRIES" in globalThis && _ENTRIES.middleware_instrumentation && await _ENTRIES.middleware_instrumentation;
        }
        a.i(74398);
        let m = null, n = null;
        function o() {
          return n || (n = (async function() {
            if ("phase-production-build" === process.env.NEXT_PHASE) return;
            m || (m = l());
            let a10 = await m;
            if (null == a10 ? void 0 : a10.register) try {
              await a10.register();
            } catch (a11) {
              throw a11.message = `An error occurred while loading instrumentation hook: ${a11.message}`, a11;
            }
          })()), n;
        }
        function p(a10) {
          return `The edge runtime does not support Node.js '${a10}' module.
Learn More: https://nextjs.org/docs/messages/node-module-in-edge-runtime`;
        }
        process !== a.g.process && (process.env = a.g.process.env, a.g.process = process);
        try {
          Object.defineProperty(globalThis, "__import_unsupported", { value: function(a10) {
            let b10 = new Proxy(function() {
            }, { get(b11, c10) {
              if ("then" === c10) return {};
              throw Error(p(a10));
            }, construct() {
              throw Error(p(a10));
            }, apply(c10, d10, e10) {
              if ("function" == typeof e10[0]) return e10[0](b10);
              throw Error(p(a10));
            } });
            return new Proxy({}, { get: () => b10 });
          }, enumerable: false, configurable: false });
        } catch {
        }
        o();
        class q extends Error {
          constructor({ page: a10 }) {
            super(`The middleware "${a10}" accepts an async API directly with the form:
  
  export function middleware(request, event) {
    return NextResponse.redirect('/new-location')
  }
  
  Read more: https://nextjs.org/docs/messages/middleware-new-signature
  `);
          }
        }
        class r extends Error {
          constructor() {
            super("The request.page has been deprecated in favour of `URLPattern`.\n  Read more: https://nextjs.org/docs/messages/middleware-request-page\n  ");
          }
        }
        class s extends Error {
          constructor() {
            super("The request.ua has been removed in favour of `userAgent` function.\n  Read more: https://nextjs.org/docs/messages/middleware-parse-user-agent\n  ");
          }
        }
        let t = "x-prerender-revalidate", u = "x-prerender-revalidate-if-generated", v = ".segments", w = ".segment.rsc", x = ".rsc", y = ".json", z = ".meta", A = /* @__PURE__ */ new Set(["traceparent", "tracestate"]), B = "x-next-cache-tags", C = "x-next-revalidated-tags", D = "_N_T_", E = { shared: "shared", reactServerComponents: "rsc", serverSideRendering: "ssr", actionBrowser: "action-browser", apiNode: "api-node", apiEdge: "api-edge", middleware: "middleware", instrument: "instrument", edgeAsset: "edge-asset", appPagesBrowser: "app-pages-browser", pagesDirBrowser: "pages-dir-browser", pagesDirEdge: "pages-dir-edge", pagesDirNode: "pages-dir-node" };
        function F(a10) {
          var b10, c10, d10, e10, f10, g10 = [], h10 = 0;
          function i10() {
            for (; h10 < a10.length && /\s/.test(a10.charAt(h10)); ) h10 += 1;
            return h10 < a10.length;
          }
          for (; h10 < a10.length; ) {
            for (b10 = h10, f10 = false; i10(); ) if ("," === (c10 = a10.charAt(h10))) {
              for (d10 = h10, h10 += 1, i10(), e10 = h10; h10 < a10.length && "=" !== (c10 = a10.charAt(h10)) && ";" !== c10 && "," !== c10; ) h10 += 1;
              h10 < a10.length && "=" === a10.charAt(h10) ? (f10 = true, h10 = e10, g10.push(a10.substring(b10, d10)), b10 = h10) : h10 = d10 + 1;
            } else h10 += 1;
            (!f10 || h10 >= a10.length) && g10.push(a10.substring(b10, a10.length));
          }
          return g10;
        }
        function G(a10) {
          let b10 = {}, c10 = [];
          if (a10) for (let [d10, e10] of a10.entries()) "set-cookie" === d10.toLowerCase() ? (c10.push(...F(e10)), b10[d10] = 1 === c10.length ? c10[0] : c10) : b10[d10] = e10;
          return b10;
        }
        function H(a10) {
          try {
            return String(new URL(String(a10)));
          } catch (b10) {
            throw Error(`URL is malformed "${String(a10)}". Please use only absolute URLs - https://nextjs.org/docs/messages/middleware-relative-urls`, { cause: b10 });
          }
        }
        ({ ...E, GROUP: { builtinReact: [E.reactServerComponents, E.actionBrowser], serverOnly: [E.reactServerComponents, E.actionBrowser, E.instrument, E.middleware], neutralTarget: [E.apiNode, E.apiEdge], clientOnly: [E.serverSideRendering, E.appPagesBrowser], bundled: [E.reactServerComponents, E.actionBrowser, E.serverSideRendering, E.appPagesBrowser, E.shared, E.instrument, E.middleware], appPages: [E.reactServerComponents, E.serverSideRendering, E.appPagesBrowser, E.actionBrowser] } });
        let I = /* @__PURE__ */ Symbol("response"), J = /* @__PURE__ */ Symbol("passThrough"), K = /* @__PURE__ */ Symbol("waitUntil");
        class L {
          constructor(a10, b10) {
            this[J] = false, this[K] = b10 ? { kind: "external", function: b10 } : { kind: "internal", promises: [] };
          }
          respondWith(a10) {
            this[I] || (this[I] = Promise.resolve(a10));
          }
          passThroughOnException() {
            this[J] = true;
          }
          waitUntil(a10) {
            if ("external" === this[K].kind) return (0, this[K].function)(a10);
            this[K].promises.push(a10);
          }
        }
        class M extends L {
          constructor(a10) {
            var b10;
            super(a10.request, null == (b10 = a10.context) ? void 0 : b10.waitUntil), this.sourcePage = a10.page;
          }
          get request() {
            throw new q({ page: this.sourcePage });
          }
          respondWith() {
            throw new q({ page: this.sourcePage });
          }
        }
        function N(a10) {
          return 47 === a10.charCodeAt(a10.length - 1) && a10.length > 1 ? a10.slice(0, -1) : a10;
        }
        function O(a10) {
          let b10 = a10.indexOf("#"), c10 = a10.indexOf("?"), d10 = c10 > -1 && (b10 < 0 || c10 < b10);
          return d10 || b10 > -1 ? { pathname: a10.substring(0, d10 ? c10 : b10), query: d10 ? a10.substring(c10, b10 > -1 ? b10 : void 0) : "", hash: b10 > -1 ? a10.slice(b10) : "" } : { pathname: a10, query: "", hash: "" };
        }
        function P(a10, b10) {
          if (!a10.startsWith("/") || !b10) return a10;
          let { pathname: c10, query: d10, hash: e10 } = O(a10);
          return `${b10}${c10}${d10}${e10}`;
        }
        function Q(a10, b10) {
          if (!a10.startsWith("/") || !b10) return a10;
          let { pathname: c10, query: d10, hash: e10 } = O(a10);
          return `${c10}${b10}${d10}${e10}`;
        }
        function R(a10, b10) {
          if ("string" != typeof a10) return false;
          let { pathname: c10 } = O(a10);
          return c10 === b10 || c10.startsWith(b10 + "/");
        }
        let S = /* @__PURE__ */ new WeakMap();
        function T(a10, b10) {
          let c10;
          if (!b10) return { pathname: a10 };
          let d10 = S.get(b10);
          d10 || (d10 = b10.map((a11) => a11.toLowerCase()), S.set(b10, d10));
          let e10 = a10.split("/", 2);
          if (!e10[1]) return { pathname: a10 };
          let f10 = e10[1].toLowerCase(), g10 = d10.indexOf(f10);
          return g10 < 0 ? { pathname: a10 } : (c10 = b10[g10], { pathname: a10 = a10.slice(c10.length + 1) || "/", detectedLocale: c10 });
        }
        function U(a10, b10) {
          let { basePath: c10, i18n: d10, trailingSlash: e10 } = b10.nextConfig ?? {}, f10 = { pathname: a10, trailingSlash: "/" !== a10 ? a10.endsWith("/") : e10 };
          c10 && R(f10.pathname, c10) && (f10.pathname = (function(a11, b11) {
            if (!R(a11, b11)) return a11;
            let c11 = a11.slice(b11.length);
            return c11.startsWith("/") ? c11 : `/${c11}`;
          })(f10.pathname, c10), f10.basePath = c10);
          let g10 = f10.pathname;
          if (f10.pathname.startsWith("/_next/data/") && f10.pathname.endsWith(".json")) {
            let a11 = f10.pathname.replace(/^\/_next\/data\//, "").replace(/\.json$/, "").split("/");
            f10.buildId = a11[0], g10 = "index" !== a11[1] ? `/${a11.slice(1).join("/")}` : "/", true === b10.parseData && (f10.pathname = g10);
          }
          if (d10) {
            let a11 = b10.i18nProvider ? b10.i18nProvider.analyze(f10.pathname) : T(f10.pathname, d10.locales);
            f10.locale = a11.detectedLocale, f10.pathname = a11.pathname ?? f10.pathname, !a11.detectedLocale && f10.buildId && (a11 = b10.i18nProvider ? b10.i18nProvider.analyze(g10) : T(g10, d10.locales)).detectedLocale && (f10.locale = a11.detectedLocale);
          }
          return f10;
        }
        let V = /^(?:127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}|\[::1\]|localhost)$/;
        function W(a10, b10) {
          let c10 = new URL(String(a10), b10 && String(b10));
          return V.test(c10.hostname) && (c10.hostname = "localhost"), c10;
        }
        let X = /* @__PURE__ */ Symbol("NextURLInternal");
        class Y {
          constructor(a10, b10, c10) {
            let d10, e10;
            "object" == typeof b10 && "pathname" in b10 || "string" == typeof b10 ? (d10 = b10, e10 = c10 || {}) : e10 = c10 || b10 || {}, this[X] = { url: W(a10, d10 ?? e10.base), options: e10, basePath: "" }, this.analyze();
          }
          analyze() {
            var a10, b10, c10, d10, e10;
            let f10 = U(this[X].url.pathname, { nextConfig: this[X].options.nextConfig, parseData: true, i18nProvider: this[X].options.i18nProvider }), g10 = (function(a11, b11) {
              let c11;
              if (b11?.host && !Array.isArray(b11.host)) c11 = b11.host.toString().split(":", 1)[0];
              else {
                if (!a11.hostname) return;
                c11 = a11.hostname;
              }
              return c11.toLowerCase();
            })(this[X].url, this[X].options.headers);
            this[X].domainLocale = this[X].options.i18nProvider ? this[X].options.i18nProvider.detectDomainLocale(g10) : (function(a11, b11, c11) {
              if (a11) {
                for (let d11 of (c11 && (c11 = c11.toLowerCase()), a11)) if (b11 === d11.domain?.split(":", 1)[0].toLowerCase() || c11 === d11.defaultLocale.toLowerCase() || d11.locales?.some((a12) => a12.toLowerCase() === c11)) return d11;
              }
            })(null == (b10 = this[X].options.nextConfig) || null == (a10 = b10.i18n) ? void 0 : a10.domains, g10);
            let h10 = (null == (c10 = this[X].domainLocale) ? void 0 : c10.defaultLocale) || (null == (e10 = this[X].options.nextConfig) || null == (d10 = e10.i18n) ? void 0 : d10.defaultLocale);
            this[X].url.pathname = f10.pathname, this[X].defaultLocale = h10, this[X].basePath = f10.basePath ?? "", this[X].buildId = f10.buildId, this[X].locale = f10.locale ?? h10, this[X].trailingSlash = f10.trailingSlash;
          }
          formatPathname() {
            var a10;
            let b10;
            return b10 = (function(a11, b11, c10, d10) {
              if (!b11 || b11 === c10) return a11;
              let e10 = a11.toLowerCase();
              return !d10 && (R(e10, "/api") || R(e10, `/${b11.toLowerCase()}`)) ? a11 : P(a11, `/${b11}`);
            })((a10 = { basePath: this[X].basePath, buildId: this[X].buildId, defaultLocale: this[X].options.forceLocale ? void 0 : this[X].defaultLocale, locale: this[X].locale, pathname: this[X].url.pathname, trailingSlash: this[X].trailingSlash }).pathname, a10.locale, a10.buildId ? void 0 : a10.defaultLocale, a10.ignorePrefix), (a10.buildId || !a10.trailingSlash) && (b10 = N(b10)), a10.buildId && (b10 = Q(P(b10, `/_next/data/${a10.buildId}`), "/" === a10.pathname ? "index.json" : ".json")), b10 = P(b10, a10.basePath), !a10.buildId && a10.trailingSlash ? b10.endsWith("/") ? b10 : Q(b10, "/") : N(b10);
          }
          formatSearch() {
            return this[X].url.search;
          }
          get buildId() {
            return this[X].buildId;
          }
          set buildId(a10) {
            this[X].buildId = a10;
          }
          get locale() {
            return this[X].locale ?? "";
          }
          set locale(a10) {
            var b10, c10;
            if (!this[X].locale || !(null == (c10 = this[X].options.nextConfig) || null == (b10 = c10.i18n) ? void 0 : b10.locales.includes(a10))) throw TypeError(`The NextURL configuration includes no locale "${a10}"`);
            this[X].locale = a10;
          }
          get defaultLocale() {
            return this[X].defaultLocale;
          }
          get domainLocale() {
            return this[X].domainLocale;
          }
          get searchParams() {
            return this[X].url.searchParams;
          }
          get host() {
            return this[X].url.host;
          }
          set host(a10) {
            this[X].url.host = a10;
          }
          get hostname() {
            return this[X].url.hostname;
          }
          set hostname(a10) {
            this[X].url.hostname = a10;
          }
          get port() {
            return this[X].url.port;
          }
          set port(a10) {
            this[X].url.port = a10;
          }
          get protocol() {
            return this[X].url.protocol;
          }
          set protocol(a10) {
            this[X].url.protocol = a10;
          }
          get href() {
            let a10 = this.formatPathname(), b10 = this.formatSearch();
            return `${this.protocol}//${this.host}${a10}${b10}${this.hash}`;
          }
          set href(a10) {
            this[X].url = W(a10), this.analyze();
          }
          get origin() {
            return this[X].url.origin;
          }
          get pathname() {
            return this[X].url.pathname;
          }
          set pathname(a10) {
            this[X].url.pathname = a10;
          }
          get hash() {
            return this[X].url.hash;
          }
          set hash(a10) {
            this[X].url.hash = a10;
          }
          get search() {
            return this[X].url.search;
          }
          set search(a10) {
            this[X].url.search = a10;
          }
          get password() {
            return this[X].url.password;
          }
          set password(a10) {
            this[X].url.password = a10;
          }
          get username() {
            return this[X].url.username;
          }
          set username(a10) {
            this[X].url.username = a10;
          }
          get basePath() {
            return this[X].basePath;
          }
          set basePath(a10) {
            this[X].basePath = a10.startsWith("/") ? a10 : `/${a10}`;
          }
          toString() {
            return this.href;
          }
          toJSON() {
            return this.href;
          }
          [/* @__PURE__ */ Symbol.for("edge-runtime.inspect.custom")]() {
            return { href: this.href, origin: this.origin, protocol: this.protocol, username: this.username, password: this.password, host: this.host, hostname: this.hostname, port: this.port, pathname: this.pathname, search: this.search, searchParams: this.searchParams, hash: this.hash };
          }
          clone() {
            return new Y(String(this), this[X].options);
          }
        }
        a.i(65664);
        var Z, $, _ = a.i(28042);
        let aa = /* @__PURE__ */ Symbol("internal request");
        class ab extends Request {
          constructor(a10, b10 = {}) {
            let c10 = "string" != typeof a10 && "url" in a10 ? a10.url : String(a10);
            H(c10), a10 instanceof Request ? super(a10, b10) : super(c10, b10);
            let d10 = new Y(c10, { headers: G(this.headers), nextConfig: b10.nextConfig });
            this[aa] = { cookies: new _.RequestCookies(this.headers), nextUrl: d10, url: d10.toString() };
          }
          [/* @__PURE__ */ Symbol.for("edge-runtime.inspect.custom")]() {
            return { cookies: this.cookies, nextUrl: this.nextUrl, url: this.url, bodyUsed: this.bodyUsed, cache: this.cache, credentials: this.credentials, destination: this.destination, headers: Object.fromEntries(this.headers), integrity: this.integrity, keepalive: this.keepalive, method: this.method, mode: this.mode, redirect: this.redirect, referrer: this.referrer, referrerPolicy: this.referrerPolicy, signal: this.signal };
          }
          get cookies() {
            return this[aa].cookies;
          }
          get nextUrl() {
            return this[aa].nextUrl;
          }
          get page() {
            throw new r();
          }
          get ua() {
            throw new s();
          }
          get url() {
            return this[aa].url;
          }
        }
        var ac = a.i(17536);
        let ad = /* @__PURE__ */ Symbol("internal response"), ae = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]);
        function af(a10, b10) {
          var c10;
          if (null == a10 || null == (c10 = a10.request) ? void 0 : c10.headers) {
            if (!(a10.request.headers instanceof Headers)) throw Error("request.headers must be an instance of Headers");
            let c11 = [];
            for (let [d10, e10] of a10.request.headers) b10.set("x-middleware-request-" + d10, e10), c11.push(d10);
            b10.set("x-middleware-override-headers", c11.join(","));
          }
        }
        class ag extends Response {
          constructor(a10, b10 = {}) {
            super(a10, b10);
            let c10 = this.headers, d10 = new Proxy(new _.ResponseCookies(c10), { get(a11, d11, e10) {
              switch (d11) {
                case "delete":
                case "set":
                  return (...e11) => {
                    let f10 = Reflect.apply(a11[d11], a11, e11), g10 = new Headers(c10);
                    return f10 instanceof _.ResponseCookies && c10.set("x-middleware-set-cookie", f10.getAll().map((a12) => (0, _.stringifyCookie)(a12)).join(",")), af(b10, g10), f10;
                  };
                default:
                  return ac.f.get(a11, d11, e10);
              }
            } });
            this[ad] = { cookies: d10, url: b10.url ? new Y(b10.url, { headers: G(c10), nextConfig: b10.nextConfig }) : void 0 };
          }
          [/* @__PURE__ */ Symbol.for("edge-runtime.inspect.custom")]() {
            return { cookies: this.cookies, url: this.url, body: this.body, bodyUsed: this.bodyUsed, headers: Object.fromEntries(this.headers), ok: this.ok, redirected: this.redirected, status: this.status, statusText: this.statusText, type: this.type };
          }
          get cookies() {
            return this[ad].cookies;
          }
          static json(a10, b10) {
            let c10 = Response.json(a10, b10);
            return new ag(c10.body, c10);
          }
          static redirect(a10, b10) {
            let c10 = "number" == typeof b10 ? b10 : (null == b10 ? void 0 : b10.status) ?? 307;
            if (!ae.has(c10)) throw RangeError('Failed to execute "redirect" on "response": Invalid status code');
            let d10 = "object" == typeof b10 ? b10 : {}, e10 = new Headers(null == d10 ? void 0 : d10.headers);
            return e10.set("Location", H(a10)), new ag(null, { ...d10, headers: e10, status: c10 });
          }
          static rewrite(a10, b10) {
            let c10 = new Headers(null == b10 ? void 0 : b10.headers);
            return c10.set("x-middleware-rewrite", H(a10)), af(b10, c10), new ag(null, { ...b10, headers: c10 });
          }
          static next(a10) {
            let b10 = new Headers(null == a10 ? void 0 : a10.headers);
            return b10.set("x-middleware-next", "1"), af(a10, b10), new ag(null, { ...a10, headers: b10 });
          }
        }
        function ah(a10, b10) {
          let c10 = "string" == typeof b10 ? new URL(b10) : b10, d10 = new URL(a10, b10), e10 = d10.origin === c10.origin;
          return { url: e10 ? d10.toString().slice(c10.origin.length) : d10.toString(), isRelative: e10 };
        }
        let ai = "next-router-prefetch", aj = ["rsc", "next-router-state-tree", ai, "next-hmr-refresh", "next-router-segment-prefetch"], ak = "_rsc";
        function al(a10) {
          return a10.startsWith("/") ? a10 : `/${a10}`;
        }
        function am(a10) {
          return al(a10.split("/").reduce((a11, b10, c10, d10) => b10 ? "(" === b10[0] && b10.endsWith(")") || "@" === b10[0] || ("page" === b10 || "route" === b10) && c10 === d10.length - 1 ? a11 : `${a11}/${b10}` : a11, ""));
        }
        var an = a.i(48047), ao = a.i(53065), ap = ((i6 = ap || {}).handleRequest = "BaseServer.handleRequest", i6.run = "BaseServer.run", i6.pipe = "BaseServer.pipe", i6.getStaticHTML = "BaseServer.getStaticHTML", i6.render = "BaseServer.render", i6.renderToResponseWithComponents = "BaseServer.renderToResponseWithComponents", i6.renderToResponse = "BaseServer.renderToResponse", i6.renderToHTML = "BaseServer.renderToHTML", i6.renderError = "BaseServer.renderError", i6.renderErrorToResponse = "BaseServer.renderErrorToResponse", i6.renderErrorToHTML = "BaseServer.renderErrorToHTML", i6.render404 = "BaseServer.render404", i6), aq = ((i7 = aq || {}).loadDefaultErrorComponents = "LoadComponents.loadDefaultErrorComponents", i7.loadComponents = "LoadComponents.loadComponents", i7.loadRouteModule = "LoadComponents.loadRouteModule", i7), ar = ((i8 = ar || {}).loadModule = "Instrumentation.loadModule", i8.register = "Instrumentation.register", i8), as = ((i9 = as || {}).getRequestHandler = "NextServer.getRequestHandler", i9.getRequestHandlerWithMetadata = "NextServer.getRequestHandlerWithMetadata", i9.getServer = "NextServer.getServer", i9.getServerRequestHandler = "NextServer.getServerRequestHandler", i9.createServer = "createServer.createServer", i9), at = ((ja = at || {}).compression = "NextNodeServer.compression", ja.getBuildId = "NextNodeServer.getBuildId", ja.createComponentTree = "NextNodeServer.createComponentTree", ja.clientComponentLoading = "NextNodeServer.clientComponentLoading", ja.getLayoutOrPageModule = "NextNodeServer.getLayoutOrPageModule", ja.generateStaticRoutes = "NextNodeServer.generateStaticRoutes", ja.generateFsStaticRoutes = "NextNodeServer.generateFsStaticRoutes", ja.generatePublicRoutes = "NextNodeServer.generatePublicRoutes", ja.generateImageRoutes = "NextNodeServer.generateImageRoutes.route", ja.sendRenderResult = "NextNodeServer.sendRenderResult", ja.proxyRequest = "NextNodeServer.proxyRequest", ja.runApi = "NextNodeServer.runApi", ja.render = "NextNodeServer.render", ja.imageOptimizer = "NextNodeServer.imageOptimizer", ja.getPagePath = "NextNodeServer.getPagePath", ja.getRoutesManifest = "NextNodeServer.getRoutesManifest", ja.findPageComponents = "NextNodeServer.findPageComponents", ja.getFontManifest = "NextNodeServer.getFontManifest", ja.getServerComponentManifest = "NextNodeServer.getServerComponentManifest", ja.getRequestHandler = "NextNodeServer.getRequestHandler", ja.renderToHTML = "NextNodeServer.renderToHTML", ja.renderError = "NextNodeServer.renderError", ja.renderErrorToHTML = "NextNodeServer.renderErrorToHTML", ja.render404 = "NextNodeServer.render404", ja.startResponse = "NextNodeServer.startResponse", ja.route = "route", ja.onProxyReq = "onProxyReq", ja.apiResolver = "apiResolver", ja.internalFetch = "internalFetch", ja), au = ((jb = au || {}).startServer = "startServer.startServer", jb), av = ((jc = av || {}).getServerSideProps = "Render.getServerSideProps", jc.getStaticProps = "Render.getStaticProps", jc.renderToString = "Render.renderToString", jc.renderDocument = "Render.renderDocument", jc.createBodyResult = "Render.createBodyResult", jc), aw = ((jd = aw || {}).renderToString = "AppRender.renderToString", jd.renderToReadableStream = "AppRender.renderToReadableStream", jd.getBodyResult = "AppRender.getBodyResult", jd.fetch = "AppRender.fetch", jd.waitShellReady = "AppRender.waitShellReady", jd.renderToNodeFizzStream = "AppRender.renderToNodeFizzStream", jd.instantInsights = "AppRender.instantInsights", jd.instantInsightsPrepareValidation = "AppRender.instantInsights.prepareValidation", jd.instantInsightsRunValidation = "AppRender.instantInsights.runValidation", jd.instantInsightsWarmup = "AppRender.instantInsights.warmup", jd.instantInsightsStaticShell = "AppRender.instantInsights.staticShell", jd.instantInsightsValidate = "AppRender.instantInsights.validate", jd.devValidation = "AppRender.devValidation", jd), ax = ((je = ax || {}).ensurePage = "DevBundlerService.ensurePage", je), ay = ((jf = ay || {}).executeRoute = "Router.executeRoute", jf), az = ((jg = az || {}).runHandler = "Node.runHandler", jg), aA = ((jh = aA || {}).runHandler = "AppRouteRouteHandlers.runHandler", jh), aB = ((ji = aB || {}).loadUserland = "AppRouteRouteModule.loadUserland", ji), aC = ((jj = aC || {}).prepare = "RouteModule.prepare", jj.loadManifests = "RouteModule.loadManifests", jj), aD = ((jk = aD || {}).generateMetadata = "ResolveMetadata.generateMetadata", jk.generateViewport = "ResolveMetadata.generateViewport", jk), aE = ((jl = aE || {}).execute = "Middleware.execute", jl), aF = ((jm = aF || {}).request = "Next.request", jm);
        let aG = /* @__PURE__ */ new Set(["Middleware.execute", "Next.request", "BaseServer.handleRequest", "Render.getServerSideProps", "Render.getStaticProps", "AppRender.fetch", "AppRender.getBodyResult", "AppRender.devValidation", "LoadComponents.loadRouteModule", "Render.renderDocument", "Node.runHandler", "AppRouteRouteHandlers.runHandler", "AppRouteRouteModule.loadUserland", "RouteModule.prepare", "Instrumentation.loadModule", "Instrumentation.register", "ResolveMetadata.generateMetadata", "ResolveMetadata.generateViewport", "NextNodeServer.createComponentTree", "NextNodeServer.findPageComponents", "NextNodeServer.getLayoutOrPageModule", "NextNodeServer.startResponse", "NextNodeServer.clientComponentLoading"]), aH = /* @__PURE__ */ new Set(["NextNodeServer.findPageComponents", "NextNodeServer.createComponentTree", "NextNodeServer.clientComponentLoading"]);
        function aI(a10) {
          return null !== a10 && "object" == typeof a10 && "then" in a10 && "function" == typeof a10.then;
        }
        let aJ = process.env.NEXT_OTEL_PERFORMANCE_PREFIX;
        function aK() {
        }
        /* @__PURE__ */ Symbol.for("@next/local-span-recorder@16.5.1");
        let { context: aL, propagation: aM, trace: aN, SpanStatusCode: aO, SpanKind: aP, ROOT_CONTEXT: aQ } = b = a.r(59110);
        class aR extends Error {
          constructor(a10, b10) {
            super(), this.bubble = a10, this.result = b10;
          }
        }
        let aS = (a10, b10, c10) => {
          "object" == typeof b10 && null !== b10 && b10 instanceof aR && b10.bubble ? a10.setAttribute("next.bubble", true) : (b10 && (a10.recordException(b10), a10.setAttribute("error.type", b10.name)), a10.setStatus({ code: aO.ERROR, message: null == b10 ? void 0 : b10.message })), a10.end(c10);
        }, aT = /* @__PURE__ */ new Map(), aU = b.createContextKey("next.rootSpanId"), aV = 0, aW = { set(a10, b10, c10) {
          a10.push({ key: b10, value: c10 });
        } }, aX = (d = new class a {
          getTracerInstance() {
            return aN.getTracer("next.js", "16.5.1");
          }
          isOpenTelemetryEnabled() {
            var a10, b10;
            let c10 = aN.getSpan(aL.active());
            if (null == c10 ? void 0 : c10.isRecording()) return true;
            let d10 = aN.getTracerProvider();
            return !("getDelegate" in d10) || (null == d10.getDelegate || null == (b10 = d10.getDelegate.call(d10)) || null == (a10 = b10.constructor) ? void 0 : a10.name) !== "NoopTracerProvider";
          }
          getContext() {
            return aL;
          }
          getTracePropagationData() {
            let a10 = aL.active(), b10 = [];
            return aM.inject(a10, b10, aW), b10;
          }
          getTraceContextHeaders() {
            let a10 = aL.active();
            if (!aN.getSpanContext(a10) || !this.isOpenTelemetryEnabled()) return;
            let b10 = {};
            aM.inject(a10, b10);
            let { traceparent: c10, tracestate: d10 } = b10;
            if (c10) return { traceparent: c10, tracestate: d10 };
          }
          hasActiveSpanContext() {
            let a10 = aN.getSpanContext(aL.active());
            return !!(a10 && aN.isSpanContextValid(a10));
          }
          getActiveScopeSpan() {
            var a10;
            return (null == (a10 = aK()) ? void 0 : a10.getLocalParentSpan(aN.getSpanContext(aL.active()))) ?? aN.getSpan(aL.active());
          }
          withPropagatedContext(a10, b10, c10, d10 = false) {
            let e10 = aL.active();
            if (!aJ && !this.isOpenTelemetryEnabled() && !aN.getSpanContext(e10)) return b10();
            if (d10) {
              let d11 = aM.extract(aQ, a10, c10);
              if (aN.getSpanContext(d11)) return aL.with(d11, b10);
              let f11 = aM.extract(e10, a10, c10);
              return aL.with(f11, b10);
            }
            if (aN.getSpanContext(e10)) return b10();
            let f10 = aM.extract(e10, a10, c10);
            return aL.with(f10, b10);
          }
          trace(...a10) {
            let [b10, c10, d10] = a10, e10 = !!aJ || this.isOpenTelemetryEnabled(), f10 = aK(), g10 = (null == f10 ? void 0 : f10.isLocalSpanRecordingEnabled()) ?? false, h10 = (null == f10 ? void 0 : f10.isLocalSpanSinkActive()) ?? false;
            if (!e10 && !g10) return "function" == typeof c10 ? c10() : d10();
            let { fn: i10, options: j10 } = "function" == typeof c10 ? { fn: c10, options: {} } : { fn: d10, options: { ...c10 } }, k2 = j10.spanName ?? b10, l2 = j10.parentSpan ?? this.getActiveScopeSpan(), m2 = l2 && (null == f10 ? void 0 : f10.isOpenTelemetryIsolatedSpan(l2)) ? l2 : void 0, n2 = !h10 && !m2 && (aG.has(b10) || "1" === process.env.NEXT_OTEL_VERBOSE);
            if (!(n2 || g10) || j10.hideSpan) return i10();
            let o2 = !m2 && j10.parentSpan ? this.getSpanContext(j10.parentSpan) : aL.active(), p2 = o2.getValue(aU), q2 = "number" != typeof p2 || !aT.has(p2), r2 = aV++;
            return j10.attributes = { "next.span_category": "nextjs", "next.span_name": k2, "next.span_type": b10, ...j10.attributes }, aL.with(o2.setValue(aU, r2), () => this.runWithActiveSpan(k2, j10, o2, e10 && n2, g10, l2, void 0 !== m2 || h10, (a11) => {
              let c11;
              aJ && b10 && aH.has(b10) && (c11 = "performance" in globalThis && "measure" in performance ? globalThis.performance.now() : void 0);
              let d11 = false, e11 = () => {
                !d11 && (d11 = true, aT.delete(r2), c11 && performance.measure(`${aJ}:next-${(b10.split(".").pop() || "").replace(/[A-Z]/g, (a12) => "-" + a12.toLowerCase())}`, { start: c11, end: performance.now() }));
              };
              if (q2 && aT.set(r2, new Map(Object.entries(j10.attributes ?? {}))), i10.length > 1) try {
                return i10(a11, (b11) => {
                  b11 ? aS(a11, b11, j10.endTime) : a11.end(j10.endTime);
                });
              } catch (b11) {
                throw aS(a11, b11, j10.endTime), b11;
              } finally {
                e11();
              }
              try {
                let b11 = i10(a11);
                if (aI(b11)) return b11.then((b12) => (a11.end(j10.endTime), b12)).catch((b12) => {
                  throw aS(a11, b12, j10.endTime), b12;
                }).finally(e11);
                return a11.end(j10.endTime), e11(), b11;
              } catch (b11) {
                throw aS(a11, b11, j10.endTime), e11(), b11;
              }
            }));
          }
          runWithActiveSpan(a10, b10, c10, d10, e10, f10, g10, h10) {
            if (d10) return this.getTracerInstance().startActiveSpan(a10, b10, (d11) => {
              if (!e10) return h10(d11);
              let i11 = this.createLocalRecordingSpan(a10, b10, c10, d11, f10, g10);
              return aK().withLocalSpan(i11, () => h10(i11), aN.getSpanContext(aL.active()));
            });
            let i10 = this.createLocalRecordingSpan(a10, b10, c10, void 0, f10, g10);
            return aK().withLocalSpan(i10, () => h10(i10), aN.getSpanContext(aL.active()));
          }
          createLocalRecordingSpan(a10, b10, c10, d10, e10, f10 = false) {
            let g10 = (null == e10 ? void 0 : e10.spanContext()) ?? aN.getSpanContext(c10), h10 = null == d10 ? void 0 : d10.spanContext();
            return aK().createLocalSpan({ name: a10, attributes: b10.attributes, links: b10.links, startTime: b10.startTime, delegateSpan: d10, publicParentSpan: aN.getSpan(c10), traceId: (null == h10 ? void 0 : h10.traceId) ?? (null == g10 ? void 0 : g10.traceId), spanId: null == h10 ? void 0 : h10.spanId, parentSpanId: null == g10 ? void 0 : g10.spanId, isolateOpenTelemetry: f10 });
          }
          wrap(...a10) {
            let b10 = this, [c10, d10, e10] = 3 === a10.length ? a10 : [a10[0], {}, a10[1]];
            return aG.has(c10) || "1" === process.env.NEXT_OTEL_VERBOSE ? function() {
              let a11 = d10;
              "function" == typeof a11 && "function" == typeof e10 && (a11 = a11.apply(this, arguments));
              let f10 = arguments.length - 1, g10 = arguments[f10];
              if ("function" != typeof g10) return b10.trace(c10, a11, () => e10.apply(this, arguments));
              {
                let d11 = b10.getContext().bind(aL.active(), g10);
                return b10.trace(c10, a11, (a12, b11) => (arguments[f10] = function(a13) {
                  return null == b11 || b11(a13), d11.apply(this, arguments);
                }, e10.apply(this, arguments)));
              }
            } : e10;
          }
          startSpan(...a10) {
            let [b10, c10] = a10, d10 = c10 ? { ...c10, attributes: { "next.span_category": "nextjs", ...c10.attributes } } : { attributes: { "next.span_category": "nextjs" } }, e10 = aK(), f10 = d10.parentSpan ?? this.getActiveScopeSpan(), g10 = f10 && (null == e10 ? void 0 : e10.isOpenTelemetryIsolatedSpan(f10)) ? f10 : void 0, h10 = !g10 && d10.parentSpan ? this.getSpanContext(d10.parentSpan) : aL.active(), i10 = (null == e10 ? void 0 : e10.isLocalSpanRecordingEnabled()) ?? false, j10 = (null == e10 ? void 0 : e10.isLocalSpanSinkActive()) ?? false;
            if (!i10) return this.getTracerInstance().startSpan(b10, d10, h10);
            let k2 = !j10 && !g10 && this.isOpenTelemetryEnabled() ? this.getTracerInstance().startSpan(b10, d10, h10) : void 0;
            return this.createLocalRecordingSpan(b10, d10, h10, k2, f10, void 0 !== g10 || j10);
          }
          getSpanContext(a10) {
            let b10 = aK(), c10 = (null == b10 ? void 0 : b10.isLocalRecordingSpan(a10)) ? b10.getOpenTelemetrySpan(a10) : a10;
            return c10 ? aN.setSpan(aL.active(), c10) : aN.deleteSpan(aL.active());
          }
          getRootSpanAttributes() {
            let a10 = aL.active().getValue(aU);
            return aT.get(a10);
          }
          setRootSpanAttribute(a10, b10) {
            let c10 = aL.active().getValue(aU), d10 = aT.get(c10);
            d10 && !d10.has(a10) && d10.set(a10, b10);
          }
          withSpan(a10, b10) {
            let c10 = aK();
            if (null == c10 ? void 0 : c10.isLocalRecordingSpan(a10)) {
              let d10 = c10.isOpenTelemetryIsolatedSpan(a10) ? aL.active() : this.getSpanContext(a10);
              return aL.with(d10, () => c10.withLocalSpan(a10, b10, aN.getSpanContext(d10)));
            }
            return aL.with(aN.setSpan(aL.active(), a10), b10);
          }
        }(), () => d), aY = "__prerender_bypass";
        /* @__PURE__ */ Symbol("__next_preview_data"), Symbol(aY);
        class aZ {
          constructor(a10, b10, c10, d10) {
            var e10;
            let f10 = a10 && (function(a11, b11) {
              if ("function" == typeof a11.get) {
                let c11 = an.f.from(a11);
                return { isOnDemandRevalidate: c11.get(t) === b11.previewModeId, revalidateOnlyGenerated: c11.has(u) };
              }
              return { isOnDemandRevalidate: a11[t] === b11.previewModeId, revalidateOnlyGenerated: a11.hasOwnProperty(u) };
            })(b10, a10).isOnDemandRevalidate, g10 = null == (e10 = c10.get(aY)) ? void 0 : e10.value;
            this._isEnabled = !!(!f10 && g10 && a10 && g10 === a10.previewModeId), this._previewModeId = null == a10 ? void 0 : a10.previewModeId, this._mutableCookies = d10;
          }
          get isEnabled() {
            return this._isEnabled;
          }
          enable() {
            if (!this._previewModeId) throw Error("Invariant: previewProps missing previewModeId this should never happen");
            this._mutableCookies.set({ name: aY, value: this._previewModeId, httpOnly: true, sameSite: "none", secure: true, path: "/" }), this._isEnabled = true;
          }
          disable() {
            this._mutableCookies.set({ name: aY, value: "", httpOnly: true, sameSite: "none", secure: true, path: "/", expires: /* @__PURE__ */ new Date(0) }), this._isEnabled = false;
          }
        }
        let a$ = new Set([...aj, "x-nextjs-request-id", "x-nextjs-html-request-id"].map((a10) => a10.toLowerCase()));
        function a_(a10, b10) {
          if ("x-middleware-set-cookie" in a10 && "string" == typeof a10["x-middleware-set-cookie"]) {
            let c10 = a10["x-middleware-set-cookie"], d10 = new Headers();
            for (let a11 of F(c10)) d10.append("set-cookie", a11);
            for (let a11 of new _.ResponseCookies(d10).getAll()) b10.set(a11);
          }
        }
        var a0 = a.i(53835), a1 = a.i(82453), a2 = a.i(99734), a3 = a.i(25753);
        a.i(7754);
        var a4 = a.i(90460), a5 = a.i(51615);
        function a6() {
        }
        new TextEncoder();
        let a7 = new TextEncoder();
        function a8(a10) {
          throw new a3.f("Node.js Readable cannot be converted to a web stream in the edge runtime");
        }
        function a9(a10) {
          return new ReadableStream({ start(b10) {
            b10.enqueue(a7.encode(a10)), b10.close();
          } });
        }
        function ba(a10) {
          return new ReadableStream({ start(b10) {
            b10.enqueue(a10), b10.close();
          } });
        }
        process.env.NEXT_PRIVATE_DEBUG_CACHE, /* @__PURE__ */ Symbol.for("@next/cache-handlers");
        let bb = /* @__PURE__ */ Symbol.for("@next/cache-handlers-map"), bc = /* @__PURE__ */ Symbol.for("@next/cache-handlers-set");
        /* @__PURE__ */ Symbol.for("@next/custom-cache-handlers-registration"), /* @__PURE__ */ Symbol.for("@next/cache-handlers-private"), /* @__PURE__ */ Symbol.for("@next/cache-handlers-built-in"), /* @__PURE__ */ Symbol.for("@next/cache-handlers-dev-fronts"), /* @__PURE__ */ Symbol.for("@next/cache-handlers-dev-tiered"), /* @__PURE__ */ Symbol.for("@next/cache-handlers-memory-disabled");
        let bd = globalThis;
        function be() {
          let a10 = bd[bb];
          if (a10) return a10.entries();
        }
        function bf(a10) {
          return { pendingRevalidatedTags: a10.pendingRevalidatedTags ? a10.pendingRevalidatedTags.map((a11) => ({ ...a11 })) : [], pendingRevalidates: { ...a10.pendingRevalidates }, pendingRevalidateWrites: a10.pendingRevalidateWrites ? [...a10.pendingRevalidateWrites] : [] };
        }
        function bg({ tag: a10, profile: b10 }) {
          return JSON.stringify([a10, typeof b10, b10]);
        }
        function bh(a10, b10) {
          let c10 = new Map(a10.pendingRevalidatedTags.map((a11) => [bg(a11), a11.revalidatedAt])), d10 = new Set(a10.pendingRevalidateWrites);
          return { pendingRevalidatedTags: b10.pendingRevalidatedTags.filter((a11) => {
            let b11 = c10.get(bg(a11));
            return void 0 === b11 || a11.revalidatedAt > b11;
          }), pendingRevalidates: Object.fromEntries(Object.entries(b10.pendingRevalidates).filter(([b11, c11]) => a10.pendingRevalidates[b11] !== c11)), pendingRevalidateWrites: b10.pendingRevalidateWrites.filter((a11) => !d10.has(a11)) };
        }
        function bi(a10, b10) {
          let c10 = [], d10 = (null == b10 ? void 0 : b10.pendingRevalidatedTags) ?? a10.pendingRevalidatedTags ?? [];
          return d10.length > 0 && c10.push((async function(a11, b11, c11) {
            if (0 === a11.length) return;
            let d11 = (function() {
              let a12 = bd[bc];
              if (a12) return Array.from(a12);
            })() ?? [], e10 = [], f10 = /* @__PURE__ */ new Map();
            for (let b12 of a11) {
              let a12, c12 = b12.profile;
              for (let [b13] of f10) if ("string" == typeof b13 && "string" == typeof c12 && b13 === c12 || "object" == typeof b13 && "object" == typeof c12 && JSON.stringify(b13) === JSON.stringify(c12) || b13 === c12) {
                a12 = b13;
                break;
              }
              let d12 = a12 || c12;
              f10.has(d12) || f10.set(d12, []), f10.get(d12).push(b12.tag);
            }
            for (let [a12, g10] of f10) {
              let f11;
              if (a12) {
                let b12;
                if ("object" == typeof a12) b12 = a12;
                else if ("string" == typeof a12 && !(b12 = null == c11 ? void 0 : c11.cacheLifeProfiles[a12])) throw Error(`Invalid profile provided "${a12}" must be configured under cacheLife in next.config or be "max"`);
                b12 && (f11 = { expire: b12.expire });
              }
              for (let b12 of d11) a12 ? e10.push(null == b12.updateTags ? void 0 : b12.updateTags.call(b12, g10, f11)) : e10.push(null == b12.updateTags ? void 0 : b12.updateTags.call(b12, g10));
              b11 && e10.push(b11.revalidateTag(g10, f11));
            }
            await Promise.all(e10);
          })(d10, a10.incrementalCache, a10)), c10.push(...Object.values((null == b10 ? void 0 : b10.pendingRevalidates) ?? a10.pendingRevalidates ?? {})), c10.push(...(null == b10 ? void 0 : b10.pendingRevalidateWrites) ?? a10.pendingRevalidateWrites ?? []), 0 !== c10.length && Promise.all(c10).then(() => void 0);
        }
        var bj = a.i(90044);
        a.i(44789);
        var bk = a.i(69487);
        class bl {
          constructor({ waitUntil: a10, onClose: b10, onTaskError: c10 }) {
            this.isRequestClosed = false, this.initialOnCloseError = null, this.workUnitStores = /* @__PURE__ */ new Set(), this.executedRevalidations = void 0, this.revalidateOnClose = void 0, this.waitUntil = a10, this.onClose = b10, this.onTaskError = c10, this.callbackQueue = new a2.default(), this.callbackQueue.pause();
            try {
              b10(() => {
                for (let a12 of (this.isRequestClosed = true, this.workUnitStores)) a12.phase = "after";
                let a11 = this.revalidateOnClose;
                this.revalidateOnClose = void 0, null == a11 || a11();
              });
            } catch (a11) {
              this.initialOnCloseError = { error: a11 };
            }
          }
          scheduleRevalidationsOnClose(a10) {
            !this.waitUntil || this.initialOnCloseError || this.isRequestClosed || this.revalidateOnClose || this.waitUntil(new Promise((b10, c10) => {
              this.revalidateOnClose = (0, bj.e)(() => {
                try {
                  let c11 = bf(a10), d10 = this.executedRevalidations;
                  this.executedRevalidations = void 0, b10(bi(a10, d10 ? bh(d10, c11) : c11) || void 0);
                } catch (a11) {
                  c10(a11);
                }
              });
            }));
          }
          executeRevalidations(a10) {
            let b10 = bi(a10);
            return this.scheduleRevalidationsOnClose(a10), this.revalidateOnClose && (this.executedRevalidations = bf(a10)), b10;
          }
          after(a10, b10) {
            if (this.initialOnCloseError) throw new a3.f("An onClose call failed, which means after() can't work correctly.", { cause: this.initialOnCloseError.error });
            if (this.workUnitStores.add(b10), aI(a10)) this.addThenable(a10);
            else if ("function" == typeof a10) this.addCallback(a10, b10);
            else throw Error("`after()`: Argument must be a promise or a function");
          }
          addThenable(a10) {
            this.waitUntil || bm(), this.waitUntil(new Promise((b10) => {
              a10.then(() => {
                b10();
              }, (a11) => {
                b10(), this.reportTaskError("promise", a11);
              });
            }));
          }
          addCallback(a10, b10) {
            this.waitUntil || bm();
            let c10 = bk.f.getStore(), d10 = c10 ? c10.rootTaskSpawnPhase : b10.phase;
            this.runCallbacksOnClosePromise || (this.runCallbacksOnClosePromise = this.runCallbacksOnClose(), this.waitUntil(this.runCallbacksOnClosePromise));
            let e10 = (0, bj.e)(async () => {
              try {
                b10.phase = "after", await bk.f.run({ rootTaskSpawnPhase: d10 }, () => a10());
              } catch (a11) {
                this.reportTaskError("function", a11);
              }
            });
            this.callbackQueue.add(e10);
          }
          async runCallbacksOnClose() {
            return this.isRequestClosed ? await new Promise((a10) => {
              setTimeout(a10, 0);
            }) : await new Promise((a10) => this.onClose(a10)), this.runCallbacks();
          }
          async runCallbacks() {
            if (0 === this.callbackQueue.size) return;
            let a10 = a4.f.getStore();
            if (!a10) throw new a3.f("Missing workStore in AfterContext.runCallbacks");
            return (async function(a11, b10) {
              if (!a11) return b10();
              let c10 = bf(a11);
              try {
                return await b10();
              } finally {
                let b11 = bh(c10, bf(a11));
                await bi(a11, b11);
              }
            })(a10, () => (this.callbackQueue.start(), this.callbackQueue.onIdle()));
          }
          reportTaskError(a10, b10) {
            if (console.error("promise" === a10 ? "A promise passed to `after()` rejected:" : "An error occurred in a function passed to `after()`:", b10), this.onTaskError) try {
              null == this.onTaskError || this.onTaskError.call(this, b10);
            } catch (a11) {
              console.error(new a3.f("`onTaskError` threw while handling an error thrown from an `after` task", { cause: a11 }));
            }
          }
        }
        function bm() {
          throw Error("`after()` will not work correctly, because `waitUntil` is not available in the current environment.");
        }
        function bn(a10) {
          let b10, c10 = { then: (d10, e10) => (b10 || (b10 = Promise.resolve(a10())), b10.then((a11) => {
            c10.value = a11;
          }).catch(() => {
          }), b10.then(d10, e10)) };
          return c10;
        }
        class bo {
          onClose(a10) {
            if (this.isClosed) throw Error("Cannot subscribe to a closed CloseController");
            this.target.addEventListener("close", a10), this.listeners++;
          }
          dispatchClose() {
            if (this.isClosed) throw Error("Cannot close a CloseController multiple times");
            this.listeners > 0 && this.target.dispatchEvent(new Event("close")), this.isClosed = true;
          }
          constructor() {
            this.target = new EventTarget(), this.listeners = 0, this.isClosed = false;
          }
        }
        let bp = "x-middleware-override-headers", bq = "x-middleware-request-";
        function br(a10) {
          let [, b10, c10] = (null == a10 ? void 0 : a10.toLowerCase().split("-")) ?? [];
          return b10 && c10 ? `${b10}-${c10}` : void 0;
        }
        function bs(a10) {
          return "traceparent" === a10 || "tracestate" === a10;
        }
        function bt(a10, b10, c10) {
          a10.set(bq + "traceparent", c10.traceparent), b10.push("traceparent"), c10.tracestate ? (a10.set(bq + "tracestate", c10.tracestate), b10.push("tracestate")) : a10.delete(bq + "tracestate"), a10.set(bp, b10.join(","));
        }
        function bu() {
          return { previewModeId: process.env.__NEXT_PREVIEW_MODE_ID || "", previewModeSigningKey: process.env.__NEXT_PREVIEW_MODE_SIGNING_KEY || "", previewModeEncryptionKey: process.env.__NEXT_PREVIEW_MODE_ENCRYPTION_KEY || "" };
        }
        let bv = /* @__PURE__ */ Symbol.for("@next/request-context"), bw = /[^\t\x20-\x7e]/, bx = /[^\t\x20-\x7e]+/g;
        function by(a10) {
          return bw.test(a10) ? a10.replace(bx, (a11) => encodeURIComponent(a11)) : a10;
        }
        let bz = /* @__PURE__ */ Symbol.for("NextInternalRequestMeta"), bA = { get default() {
          throw new a3.f("Proxy does not support `use cache`, so reading its `default` cacheLife profile is unexpected.");
        } };
        class bB extends ab {
          constructor(a10) {
            super(a10.input, a10.init), this.sourcePage = a10.page;
          }
          get request() {
            throw new q({ page: this.sourcePage });
          }
          respondWith() {
            throw new q({ page: this.sourcePage });
          }
          waitUntil() {
            throw new q({ page: this.sourcePage });
          }
        }
        let bC = { keys: (a10) => Array.from(a10.keys()), get: (a10, b10) => a10.get(b10) ?? void 0 }, bD = (a10, b10) => aX().withPropagatedContext(a10.headers, b10, bC), bE = false, bF = ["(..)(..)", "(.)", "(..)", "(...)"], bG = /\/[^/]*\[[^/]+\][^/]*(?=\/|$)/, bH = /\/\[[^/]+\](?=\/|$)/;
        class bI {
          constructor(a10 = []) {
            this.normalizers = a10;
          }
          push(a10) {
            this.normalizers.push(a10);
          }
          normalize(a10) {
            return this.normalizers.reduce((a11, b10) => b10.normalize(a11), a10);
          }
        }
        class bJ {
          normalize(a10) {
            return a10.replace(/%5F/g, "_");
          }
        }
        var bK = ((jn = {}).PAGES = "PAGES", jn.PAGES_API = "PAGES_API", jn.APP_PAGE = "APP_PAGE", jn.APP_ROUTE = "APP_ROUTE", jn.APP_ROUTE_GO = "APP_ROUTE_GO", jn.IMAGE = "IMAGE", jn);
        let bL = "route-cache", bM = new class extends bI {
          constructor() {
            super([{ normalize: am }, new bJ()]);
          }
          normalize(a10) {
            return super.normalize(a10);
          }
        }();
        function bN(a10, b10, c10, d10) {
          if (!c10) return false;
          let e10 = null === c10.dataRoute ? bK.APP_ROUTE : c10.dataRoute.endsWith(".json") ? bK.PAGES : c10.dataRoute.endsWith(".rsc") ? bK.APP_PAGE : void 0;
          return e10 === b10.kind && (("srcRoute" in c10 ? c10.srcRoute : c10.fallbackSourceRoute) ?? (e10 === bK.PAGES ? T(a10, d10).pathname : a10)) === (e10 === bK.PAGES ? b10.sourceRoute : bM.normalize(b10.sourceRoute));
        }
        function bO(b10, c10) {
          let d10;
          if (!c10) throw new a3.f("Response cache requires a source route");
          let { sourceRoute: e10 } = c10;
          return d10 = a.r(63398)().update(new TextEncoder().encode(e10)).digest("hex"), `/${bL}/${c10.kind}/${d10}/$${/^\/index(\/|$)/.test(b10) && !(function(a10, b11 = true) {
            return (void 0 !== a10.split("/").find((a11) => bF.find((b12) => a11.startsWith(b12))) && (a10 = (function(a11) {
              let b12, c11, d11;
              for (let e11 of a11.split("/")) if (c11 = bF.find((a12) => e11.startsWith(a12))) {
                [b12, d11] = a11.split(c11, 2);
                break;
              }
              if (!b12 || !c11 || !d11) throw Error(`Invalid interception route: ${a11}. Must be in the format /<intercepting route>/(..|...|..)(..)/<intercepted route>`);
              switch (b12 = am(b12), c11) {
                case "(.)":
                  d11 = "/" === b12 ? `/${d11}` : b12 + "/" + d11;
                  break;
                case "(..)":
                  if ("/" === b12) throw Error(`Invalid interception route: ${a11}. Cannot use (..) marker at the root level, use (.) instead.`);
                  d11 = b12.split("/").slice(0, -1).concat(d11).join("/");
                  break;
                case "(...)":
                  d11 = "/" + d11;
                  break;
                case "(..)(..)":
                  let e11 = b12.split("/");
                  if (e11.length <= 2) throw Error(`Invalid interception route: ${a11}. Cannot use (..)(..) marker at the root level or one level up.`);
                  d11 = e11.slice(0, -2).concat(d11).join("/");
                  break;
                default:
                  throw Error("Invariant: unexpected marker");
              }
              return { interceptingRoute: b12, interceptedRoute: d11 };
            })(a10).interceptedRoute), b11) ? bH.test(a10) : bG.test(a10);
          })(b10) ? `/index${b10}` : "/" === b10 ? "/index" : al(b10)}`;
        }
        var bP = ((jo = {}).APP_PAGE = "APP_PAGE", jo.APP_ROUTE = "APP_ROUTE", jo.PAGES = "PAGES", jo.FETCH = "FETCH", jo.REDIRECT = "REDIRECT", jo.IMAGE = "IMAGE", jo), bQ = ((jp = {}).APP_PAGE = "APP_PAGE", jp.APP_ROUTE = "APP_ROUTE", jp.PAGES = "PAGES", jp.FETCH = "FETCH", jp.IMAGE = "IMAGE", jp), bR = a.i(93627);
        class bS {
          constructor(a10, b10, c10) {
            this.prev = null, this.next = null, this.key = a10, this.data = b10, this.size = c10;
          }
        }
        class bT {
          constructor() {
            this.prev = null, this.next = null;
          }
        }
        class bU {
          constructor(a10, b10, c10) {
            this.cache = /* @__PURE__ */ new Map(), this.totalSize = 0, this.maxSize = a10, this.calculateSize = b10, this.onEvict = c10, this.head = new bT(), this.tail = new bT(), this.head.next = this.tail, this.tail.prev = this.head;
          }
          addToHead(a10) {
            a10.prev = this.head, a10.next = this.head.next, this.head.next.prev = a10, this.head.next = a10;
          }
          removeNode(a10) {
            a10.prev.next = a10.next, a10.next.prev = a10.prev;
          }
          moveToHead(a10) {
            this.removeNode(a10), this.addToHead(a10);
          }
          removeTail() {
            let a10 = this.tail.prev;
            return this.removeNode(a10), a10;
          }
          set(a10, b10) {
            let c10 = (null == this.calculateSize ? void 0 : this.calculateSize.call(this, b10, a10)) ?? 1;
            if (c10 <= 0) throw Error(`LRUCache: calculateSize returned ${c10}, but size must be > 0. Items with size 0 would never be evicted, causing unbounded cache growth.`);
            if (c10 > this.maxSize) return console.warn("Single item size exceeds maxSize"), false;
            let d10 = this.cache.get(a10);
            if (d10) d10.data = b10, this.totalSize = this.totalSize - d10.size + c10, d10.size = c10, this.moveToHead(d10);
            else {
              let d11 = new bS(a10, b10, c10);
              this.cache.set(a10, d11), this.addToHead(d11), this.totalSize += c10;
            }
            for (; this.totalSize > this.maxSize && this.cache.size > 0; ) {
              let a11 = this.removeTail();
              this.cache.delete(a11.key), this.totalSize -= a11.size, null == this.onEvict || this.onEvict.call(this, a11.key, a11.data);
            }
            return true;
          }
          has(a10) {
            return this.cache.has(a10);
          }
          get(a10) {
            let b10 = this.cache.get(a10);
            if (b10) return this.moveToHead(b10), b10.data;
          }
          *[Symbol.iterator]() {
            let a10 = this.head.next;
            for (; a10 && a10 !== this.tail; ) {
              let b10 = a10;
              yield [b10.key, b10.data], a10 = a10.next;
            }
          }
          remove(a10) {
            let b10 = this.cache.get(a10);
            b10 && (this.removeNode(b10), this.cache.delete(a10), this.totalSize -= b10.size);
          }
          get size() {
            return this.cache.size;
          }
          get currentSize() {
            return this.totalSize;
          }
        }
        let { env: bV, stdout: bW } = (null == (jq = globalThis) ? void 0 : jq.process) ?? {}, bX = bV && !bV.NO_COLOR && (bV.FORCE_COLOR || (null == bW ? void 0 : bW.isTTY) && !bV.CI && "dumb" !== bV.TERM);
        (null == bW ? void 0 : bW.isTTY) || bV.NEXT_PRIVATE_PROMPT_OUTPUT;
        let bY = (a10, b10, c10, d10) => {
          let e10 = a10.substring(0, d10) + c10, f10 = a10.substring(d10 + b10.length), g10 = f10.indexOf(b10);
          return ~g10 ? e10 + bY(f10, b10, c10, g10) : e10 + f10;
        }, bZ = (a10, b10, c10 = a10) => bX ? (d10) => {
          let e10 = "" + d10, f10 = e10.indexOf(b10, a10.length);
          return ~f10 ? a10 + bY(e10, b10, c10, f10) + b10 : a10 + e10 + b10;
        } : String, b$ = bZ("\x1B[1m", "\x1B[22m", "\x1B[22m\x1B[1m");
        bZ("\x1B[2m", "\x1B[22m", "\x1B[22m\x1B[2m"), bZ("\x1B[3m", "\x1B[23m"), bZ("\x1B[4m", "\x1B[24m"), bZ("\x1B[7m", "\x1B[27m"), bZ("\x1B[8m", "\x1B[28m"), bZ("\x1B[9m", "\x1B[29m"), bZ("\x1B[30m", "\x1B[39m");
        let b_ = bZ("\x1B[31m", "\x1B[39m"), b0 = bZ("\x1B[32m", "\x1B[39m"), b1 = bZ("\x1B[33m", "\x1B[39m");
        bZ("\x1B[34m", "\x1B[39m");
        let b2 = bZ("\x1B[35m", "\x1B[39m");
        bZ("\x1B[38;2;173;127;168m", "\x1B[39m"), bZ("\x1B[36m", "\x1B[39m");
        let b3 = bZ("\x1B[37m", "\x1B[39m");
        bZ("\x1B[90m", "\x1B[39m"), bZ("\x1B[40m", "\x1B[49m"), bZ("\x1B[41m", "\x1B[49m"), bZ("\x1B[42m", "\x1B[49m"), bZ("\x1B[43m", "\x1B[49m"), bZ("\x1B[44m", "\x1B[49m"), bZ("\x1B[45m", "\x1B[49m"), bZ("\x1B[46m", "\x1B[49m"), bZ("\x1B[47m", "\x1B[49m"), b3(b$("\u25CB")), b_(b$("\u2A2F")), b1(b$("\u26A0")), b3(b$(" ")), b0(b$("\u2713")), b2(b$("\xBB")), new bU(1e4, (a10) => a10.length), new bU(1e4, (a10) => a10.length);
        let b4 = "ResponseAborted";
        class b5 extends Error {
          constructor(...a10) {
            super(...a10), this.name = b4;
          }
        }
        function b6(a10) {
          return (null == a10 ? void 0 : a10.name) === "AbortError" || (null == a10 ? void 0 : a10.name) === b4;
        }
        let b7 = "performance" in globalThis && process.env.NEXT_OTEL_PERFORMANCE_PREFIX;
        function b8(a10) {
          return null !== a10 && "object" == typeof a10 && "function" == typeof a10.pipe && "function" == typeof a10.on && !(a10 instanceof ReadableStream);
        }
        class b9 {
          static #a = this.EMPTY = new b9(null, { metadata: {}, contentType: null });
          static fromStatic(a10, b10) {
            return new b9(a10, { metadata: {}, contentType: b10 });
          }
          constructor(a10, { contentType: b10, waitUntil: c10, metadata: d10 }) {
            this.response = a10, this.contentType = b10, this.metadata = d10, this.waitUntil = c10;
          }
          assignMetadata(a10) {
            Object.assign(this.metadata, a10);
          }
          get isNull() {
            return null === this.response;
          }
          get isDynamic() {
            return "string" != typeof this.response;
          }
          toUnchunkedString(a10 = false) {
            if (null === this.response) return "";
            if ("string" != typeof this.response) {
              if (!a10) throw new a3.f("dynamic responses cannot be unchunked. This is a bug in Next.js");
              return (async function(a11) {
                let b10 = new TextDecoder("utf-8", { fatal: true }), c10 = "";
                for await (let d10 of a11) c10 += b10.decode(d10, { stream: true });
                return c10 + b10.decode();
              })(this.readable);
            }
            return this.response;
          }
          get readable() {
            return null === this.response ? new ReadableStream({ start(a10) {
              a10.close();
            } }) : "string" == typeof this.response ? a9(this.response) : a5.Buffer.isBuffer(this.response) ? ba(this.response) : Array.isArray(this.response) ? (function(...a10) {
              if (0 === a10.length) return new ReadableStream({ start(a11) {
                a11.close();
              } });
              if (1 === a10.length) return a10[0];
              let { readable: b10, writable: c10 } = new TransformStream(), d10 = a10[0].pipeTo(c10, { preventClose: true }), e10 = 1;
              for (; e10 < a10.length - 1; e10++) {
                let b11 = a10[e10];
                d10 = d10.then(() => b11.pipeTo(c10, { preventClose: true }));
              }
              let f10 = a10[e10];
              return (d10 = d10.then(() => f10.pipeTo(c10))).catch(a6), b10;
            })(...this.response) : b8(this.response) ? a8(this.response) : this.response;
          }
          coerce() {
            return null === this.response ? [] : "string" == typeof this.response ? [a9(this.response)] : Array.isArray(this.response) ? this.response : a5.Buffer.isBuffer(this.response) ? [ba(this.response)] : b8(this.response) ? [a8(this.response)] : [this.response];
          }
          pipeThrough(a10) {
            this.response = this.readable.pipeThrough(a10);
          }
          unshift(a10) {
            this.response = this.coerce(), this.response.unshift(a10);
          }
          push(a10) {
            this.response = this.coerce(), this.response.push(a10);
          }
          async pipeTo(a10) {
            try {
              await this.readable.pipeTo(a10, { preventClose: true }), this.waitUntil && await this.waitUntil, await a10.close();
            } catch (b10) {
              if (b6(b10)) return void await a10.abort(b10);
              throw b10;
            }
          }
          async pipeToNodeResponse(a10) {
            null !== this.response && "string" != typeof this.response && !a5.Buffer.isBuffer(this.response) && !Array.isArray(this.response) && b8(this.response) ? await (async function(a11, b10, c10, d10) {
              try {
                let { errored: e10, destroyed: f10 } = b10;
                if (e10 || f10) return;
                let g10 = false, h10 = (0, bR.f)(), i10 = false, j10 = () => {
                  i10 && !a11.destroyed && (i10 = false, a11.resume());
                };
                b10.on("drain", j10), b10.once("close", () => {
                  b10.off("drain", j10), a11.destroy(), h10.resolve();
                }), a11.on("data", (c11) => {
                  if ("string" == typeof c11 ? c11 = a5.Buffer.from(c11) : a5.Buffer.isBuffer(c11) || (c11 = a5.Buffer.from(c11.buffer, c11.byteOffset, c11.byteLength)), !g10) {
                    if (g10 = true, "performance" in globalThis && process.env.NEXT_OTEL_PERFORMANCE_PREFIX) {
                      let a12 = null == d10 ? void 0 : d10.snapshot();
                      a12 && performance.measure(`${process.env.NEXT_OTEL_PERFORMANCE_PREFIX}:next-client-component-loading`, { start: a12.clientComponentLoadStart, end: a12.clientComponentLoadStart + a12.clientComponentLoadTimes });
                    }
                    b10.flushHeaders(), aX().trace(at.startResponse, { spanName: "start response" }, () => void 0);
                  }
                  let e11 = b10.write(c11);
                  "flush" in b10 && "function" == typeof b10.flush && b10.flush(), e11 || (i10 = true, a11.pause());
                }), a11.on("end", async () => {
                  c10 && await c10, b10.writableFinished || b10.end(), h10.resolve();
                }), a11.on("error", (a12) => {
                  b6(a12) || b10.destroy(a12), h10.resolve();
                }), await h10.promise;
              } catch (a12) {
                if (b6(a12)) return;
                throw Error("failed to pipe response", { cause: a12 });
              }
            })(this.response, a10, this.waitUntil, this.metadata.clientComponentLoadTracker) : await (async function(a11, b10, c10, d10) {
              try {
                let e10, { errored: f10, destroyed: g10 } = b10;
                if (f10 || g10) return;
                let h10 = (e10 = new AbortController(), b10.once("close", () => {
                  b10.writableFinished || e10.abort(new b5());
                }), e10), i10 = (function(a12, b11, c11) {
                  let d11 = false, e11 = (0, bR.f)();
                  function f11() {
                    e11.resolve();
                  }
                  a12.on("drain", f11), a12.once("close", () => {
                    a12.off("drain", f11), e11.resolve();
                  });
                  let g11 = (0, bR.f)();
                  return a12.once("finish", () => {
                    g11.resolve();
                  }), new WritableStream({ write: async (b12) => {
                    if (!d11) {
                      if (d11 = true, b7) {
                        let a13 = null == c11 ? void 0 : c11.snapshot();
                        a13 && performance.measure(`${process.env.NEXT_OTEL_PERFORMANCE_PREFIX}:next-client-component-loading`, { start: a13.clientComponentLoadStart, end: a13.clientComponentLoadStart + a13.clientComponentLoadTimes });
                      }
                      a12.flushHeaders(), aX().trace(at.startResponse, { spanName: "start response" }, () => void 0);
                    }
                    try {
                      let c12 = a12.write(b12);
                      "flush" in a12 && "function" == typeof a12.flush && a12.flush(), c12 || (await e11.promise, e11 = (0, bR.f)());
                    } catch (b13) {
                      throw a12.end(), Error("failed to write chunk to response", { cause: b13 });
                    }
                  }, abort: (b12) => {
                    a12.writableFinished || a12.destroy(b12);
                  }, close: async () => {
                    if (b11 && await b11, !a12.writableFinished) return a12.end(), g11.promise;
                  } });
                })(b10, c10, d10);
                await a11.pipeTo(i10, { signal: h10.signal });
              } catch (a12) {
                if (b6(a12)) return;
                throw Error("failed to pipe response", { cause: a12 });
              }
            })(this.readable, a10, this.waitUntil, this.metadata.clientComponentLoadTracker);
          }
        }
        function ca(a10, b10) {
          if (!a10) return b10;
          let c10 = parseInt(a10, 10);
          return Number.isFinite(c10) && c10 > 0 ? c10 : b10;
        }
        ca(process.env.NEXT_PRIVATE_RESPONSE_CACHE_TTL, 1e4), ca(process.env.NEXT_PRIVATE_RESPONSE_CACHE_MAX_SIZE, 150);
        var cb = a.i(68886);
        let cc = /* @__PURE__ */ new Map(), cd = (a10, b10) => {
          for (let c10 of a10) {
            let a11 = cc.get(c10), d10 = null == a11 ? void 0 : a11.expired;
            if ("number" == typeof d10 && d10 <= performance.timeOrigin + performance.now() && d10 > b10) return true;
          }
          return false;
        }, ce = (a10, b10) => {
          for (let c10 of a10) {
            let a11 = cc.get(c10), d10 = (null == a11 ? void 0 : a11.stale) ?? 0;
            if ("number" == typeof d10 && d10 > b10) return true;
          }
          return false;
        };
        class cf {
          constructor(a10) {
            this.fs = a10, this.tasks = [];
          }
          findOrCreateTask(a10) {
            for (let b11 of this.tasks) if (b11[0] === a10) return b11;
            let b10 = this.fs.mkdir(a10);
            b10.catch(() => {
            });
            let c10 = [a10, b10, []];
            return this.tasks.push(c10), c10;
          }
          append(a10, b10) {
            let c10 = this.findOrCreateTask(cb.default.dirname(a10)), d10 = c10[1].then(() => this.fs.writeFile(a10, b10));
            d10.catch(() => {
            }), c10[2].push(d10);
          }
          wait() {
            return Promise.all(this.tasks.flatMap((a10) => a10[2]));
          }
        }
        function cg(a10) {
          return (null == a10 ? void 0 : a10.length) || 0;
        }
        class ch {
          static #a = this.debug = !!process.env.NEXT_PRIVATE_DEBUG_CACHE;
          static #b = this.seedReads = /* @__PURE__ */ new Map();
          constructor(a10) {
            if (this.fs = a10.fs, this.flushToDisk = a10.flushToDisk, this.serverDistDir = a10.serverDistDir, this.revalidatedTags = a10.revalidatedTags, a10.maxMemoryCacheSize) if (ch.memoryCache) ch.debug && console.log("FileSystemCache: memory store already initialized");
            else {
              var b10;
              ch.debug && console.log("FileSystemCache: using memory store for fetch cache"), b10 = a10.maxMemoryCacheSize, c || (c = new bU(b10, function({ value: a11 }, b11) {
                var c10, d10;
                let e10;
                if (a11) if (a11.kind === bP.REDIRECT) e10 = JSON.stringify(a11.props).length;
                else if (a11.kind === bP.IMAGE) throw Error("invariant image should not be incremental-cache");
                else e10 = a11.kind === bP.FETCH ? JSON.stringify(a11.data || "").length : a11.kind === bP.APP_ROUTE ? a11.body.length : a11.kind === bP.APP_PAGE ? Math.max(1, a11.html.length + cg(a11.rscData) + ((null == (c10 = a11.postponed) ? void 0 : c10.length) || 0) + (function(a12) {
                  if (!a12) return 0;
                  let b12 = 0;
                  for (let [c11, d11] of a12) b12 += c11.length + cg(d11);
                  return b12;
                })(a11.segmentData)) : a11.html.length + ((null == (d10 = JSON.stringify(a11.pageData)) ? void 0 : d10.length) || 0);
                else e10 = 25;
                return b11.length + e10;
              })), ch.memoryCache = c;
            }
            else ch.debug && console.log("FileSystemCache: not using memory store for fetch cache");
          }
          resetRequestCache() {
          }
          getSeedReadState(a10) {
            return ch.seedReads.get(`${this.serverDistDir}:${a10}`);
          }
          beginSeedRead(a10) {
            let b10 = `${this.serverDistDir}:${a10}`, c10 = ch.seedReads.get(b10);
            return c10 || (c10 = { readers: 0, version: 0 }, ch.seedReads.set(b10, c10)), c10.readers++, { stateKey: b10, state: c10, version: c10.version };
          }
          finishSeedRead(a10, b10) {
            b10.readers--, 0 !== b10.readers || b10.promotion || ch.seedReads.delete(a10);
          }
          async revalidateTag(a10, b10) {
            if (a10 = "string" == typeof a10 ? [a10] : a10, ch.debug && console.log("FileSystemCache: revalidateTag", a10, b10), 0 === a10.length) return;
            let c10 = Math.floor(performance.timeOrigin + performance.now());
            for (let d10 of a10) {
              let a11 = cc.get(d10) || {};
              if (b10) {
                let e10 = { ...a11 };
                e10.stale = c10, void 0 !== b10.expire && (e10.expired = c10 + 1e3 * b10.expire), cc.set(d10, e10);
              } else cc.set(d10, { ...a11, expired: c10 });
            }
          }
          async get(...a10) {
            var b10, c10, d10, e10, f10, g10, h10, i10;
            let [j10, k2] = a10, { kind: l2 } = k2, m2 = null == (b10 = ch.memoryCache) ? void 0 : b10.get(j10), n2 = null == (c10 = this.getSeedReadState(j10)) ? void 0 : c10.promotion;
            !m2 && n2 && (await n2, m2 = null == (h10 = ch.memoryCache) ? void 0 : h10.get(j10)), ch.debug && (l2 === bQ.FETCH ? console.log("FileSystemCache: get", j10, k2.tags, l2, !!m2) : console.log("FileSystemCache: get", j10, l2, !!m2));
            let o2 = l2 === bQ.PAGES || l2 === bQ.APP_PAGE || l2 === bQ.APP_ROUTE;
            if (!m2 && o2 && j10.startsWith(`/${bL}/`), (null == m2 || null == (d10 = m2.value) ? void 0 : d10.kind) === bP.APP_PAGE || (null == m2 || null == (e10 = m2.value) ? void 0 : e10.kind) === bP.APP_ROUTE || (null == m2 || null == (f10 = m2.value) ? void 0 : f10.kind) === bP.PAGES) {
              let a11 = null == (i10 = m2.value.headers) ? void 0 : i10[B];
              if ("string" == typeof a11) {
                let b11 = a11.split(",");
                if (b11.length > 0 && cd(b11, m2.lastModified)) return ch.debug && console.log("FileSystemCache: expired tags", b11), null;
              }
            } else if ((null == m2 || null == (g10 = m2.value) ? void 0 : g10.kind) === bP.FETCH) {
              let a11 = k2.kind === bQ.FETCH ? [...k2.tags || [], ...k2.softTags || []] : [];
              if (a11.some((a12) => this.revalidatedTags.includes(a12))) return ch.debug && console.log("FileSystemCache: was revalidated", a11), null;
              if (cd(a11, m2.lastModified)) return ch.debug && console.log("FileSystemCache: expired tags", a11), null;
            }
            return m2 ?? null;
          }
          async promoteSeed(a10, b10, c10, d10, e10, f10, g10) {
            let h10 = this.fs.writeFileAtomic;
            if (!this.flushToDisk || !h10 || !c10.value) return;
            if (f10.promotion) return void await f10.promotion;
            let i10 = (async () => {
              let e11 = c10.value;
              if (!e11 || f10.version !== g10 || e11.kind !== bP.PAGES && e11.kind !== bP.APP_PAGE && e11.kind !== bP.APP_ROUTE) return;
              let i11 = d10.kind, j10 = this.getFilePath(e11.kind === bP.APP_ROUTE ? `${a10}.body` : `${a10}.html`, i11);
              if (this.fs.existsSync(j10)) return;
              let k2 = this.getFilePath(e11.kind === bP.APP_ROUTE ? `${b10}.body` : `${b10}.html`, i11), l2 = k2.replace(e11.kind === bP.APP_ROUTE ? /\.body$/ : /\.html$/, z), m2 = JSON.parse(await this.fs.readFile(l2, "utf8"));
              m2.routeCacheLastModified = c10.lastModified;
              let n2 = [];
              e11.kind !== bP.PAGES || d10.isFallback ? e11.kind === bP.APP_PAGE && (d10.isFallback || d10.isRoutePPREnabled && null != m2.postponed || n2.push({ path: this.getFilePath(`${a10}${x}`, i11), data: await this.fs.readFile(this.getFilePath(`${b10}${x}`, i11)) }), n2.push(...await Promise.all((m2.segmentPaths ?? []).map(async (c11) => ({ path: this.getFilePath(a10 + v + c11 + w, i11), data: await this.fs.readFile(this.getFilePath(b10 + v + c11 + w, i11)) }))))) : n2.push({ path: this.getFilePath(`${a10}${y}`, i11), data: await this.fs.readFile(this.getFilePath(`${b10}${y}`, i11)) });
              let o2 = new cf(this.fs);
              for (let a11 of n2) o2.append(a11.path, a11.data);
              if (await o2.wait(), f10.version !== g10) return;
              let p2 = j10.replace(e11.kind === bP.APP_ROUTE ? /\.body$/ : /\.html$/, z);
              await this.fs.mkdir(cb.default.dirname(p2)), await this.fs.writeFile(p2, JSON.stringify(m2)), f10.version !== g10 || this.fs.existsSync(j10) || await h10.call(this.fs, j10, await this.fs.readFile(k2));
            })();
            f10.promotion = i10.catch((a11) => {
              ch.debug && console.log("FileSystemCache: failed to promote build seed", a11);
            });
            try {
              await f10.promotion;
            } finally {
              f10.promotion && (f10.promotion = void 0), 0 === f10.readers && ch.seedReads.delete(e10);
            }
          }
          async set(a10, b10, c10) {
            var d10;
            let e10 = c10.fetchCache ? void 0 : c10.cacheControl, f10 = this.getSeedReadState(a10);
            f10 && f10.version++;
            let g10 = Math.floor(performance.timeOrigin + performance.now());
            if (null == (d10 = ch.memoryCache) || d10.set(a10, { value: b10, lastModified: g10, cacheControl: e10 }), ch.debug && console.log("FileSystemCache: set", a10), !this.flushToDisk || !b10) return;
            await (null == f10 ? void 0 : f10.promotion);
            let h10 = new cf(this.fs);
            if (b10.kind === bP.APP_ROUTE) {
              let c11 = this.getFilePath(`${a10}.body`, bQ.APP_ROUTE);
              h10.append(c11, b10.body);
              let d11 = { headers: b10.headers, status: b10.status, postponed: void 0, segmentPaths: void 0, prefetchHints: void 0, cacheControl: e10, routeCacheLastModified: g10 };
              h10.append(c11.replace(/\.body$/, z), JSON.stringify(d11, null, 2));
            } else if (b10.kind === bP.PAGES || b10.kind === bP.APP_PAGE) {
              let d11 = b10.kind === bP.APP_PAGE, f11 = this.getFilePath(`${a10}.html`, d11 ? bQ.APP_PAGE : bQ.PAGES);
              if (h10.append(f11, b10.html), c10.fetchCache || c10.isFallback || c10.isRoutePPREnabled && (b10.kind !== bP.APP_PAGE || null != b10.postponed) || h10.append(this.getFilePath(`${a10}${d11 ? x : y}`, d11 ? bQ.APP_PAGE : bQ.PAGES), d11 ? b10.rscData : JSON.stringify(b10.pageData)), (null == b10 ? void 0 : b10.kind) === bP.APP_PAGE) {
                let a11;
                if (b10.segmentData) {
                  a11 = [];
                  let c12 = f11.replace(/\.html$/, v);
                  for (let [d12, e11] of b10.segmentData) {
                    a11.push(d12);
                    let b11 = c12 + d12 + w;
                    h10.append(b11, e11);
                  }
                }
                let c11 = { headers: b10.headers, status: b10.status, postponed: b10.postponed, segmentPaths: a11, prefetchHints: void 0, cacheControl: e10, routeCacheLastModified: g10 };
                h10.append(f11.replace(/\.html$/, z), JSON.stringify(c11));
              } else {
                let a11 = { headers: b10.headers, status: b10.status, postponed: void 0, segmentPaths: void 0, prefetchHints: void 0, cacheControl: e10, routeCacheLastModified: g10 };
                h10.append(f11.replace(/\.html$/, z), JSON.stringify(a11));
              }
            } else if (b10.kind === bP.FETCH) {
              let d11 = this.getFilePath(a10, bQ.FETCH);
              h10.append(d11, JSON.stringify({ ...b10, tags: c10.fetchCache ? c10.tags : [], lastModified: g10 }));
            }
            await h10.wait();
          }
          getFilePath(a10, b10) {
            let c10;
            switch (b10) {
              case bQ.FETCH:
                c10 = cb.default.join(this.serverDistDir, "..", "cache", "fetch-cache");
                break;
              case bQ.PAGES:
                c10 = cb.default.join(this.serverDistDir, "pages");
                break;
              case bQ.IMAGE:
              case bQ.APP_PAGE:
              case bQ.APP_ROUTE:
                c10 = cb.default.join(this.serverDistDir, "app");
                break;
              default:
                throw Error(`Unexpected file path kind: ${b10}`);
            }
            (b10 === bQ.PAGES || b10 === bQ.APP_PAGE || b10 === bQ.APP_ROUTE) && a10.startsWith(`/${bL}/`) && (c10 = cb.default.join(this.serverDistDir, "."));
            let d10 = cb.default.join(c10, a10);
            if (!(d10.startsWith(c10 + cb.default.sep) || d10 === c10)) throw Error(`Invalid file path: ${d10}`);
            return d10;
          }
        }
        class ci {
          static #a = this.cacheControls = /* @__PURE__ */ new Map();
          constructor(a10, b10) {
            this.prerenderManifest = a10, this.locales = b10;
          }
          get(a10, b10) {
            let c10 = ci.cacheControls.get(bO(a10, b10));
            if (c10) return c10;
            let d10 = this.prerenderManifest.routes[a10];
            if (d10 && bN(a10, b10, d10, this.locales)) {
              let { initialRevalidateSeconds: a11, initialExpireSeconds: b11 } = d10;
              if (void 0 !== a11) return { revalidate: a11, expire: b11 };
            }
            let e10 = b10.kind === bK.PAGES ? T(a10, this.locales).pathname : a10, f10 = this.prerenderManifest.dynamicRoutes[e10];
            if (f10 && bN(a10, b10, f10, this.locales)) {
              let { fallbackRevalidate: a11, fallbackExpire: b11 } = f10;
              if (void 0 !== a11) return { revalidate: a11, expire: b11 };
            }
          }
          set(a10, b10) {
            ci.cacheControls.set(a10, b10);
          }
          clear() {
            ci.cacheControls.clear();
          }
        }
        function cj(a10) {
          let b10 = "buffer" in a10 ? new Uint8Array(a10.buffer, a10.byteOffset, a10.byteLength) : new Uint8Array(a10), c10 = "";
          for (let a11 of b10) c10 += a11.toString(16).padStart(2, "0");
          return c10;
        }
        async function ck(a10) {
          {
            let b10 = new TextEncoder().encode(a10);
            return cj(await crypto.subtle.digest("SHA-256", b10));
          }
        }
        a.i(67914);
        class cl {
          static #a = this.debug = !!process.env.NEXT_PRIVATE_DEBUG_CACHE;
          constructor({ fs: a10, dev: b10, flushToDisk: c10, minimalMode: d10, serverDistDir: e10, requestHeaders: f10, maxMemoryCacheSize: g10, previewProps: h10, prerenderManifest: i10, fetchCacheKeyPrefix: j10, CurCacheHandler: k2, allowedRevalidateHeaderKeys: l2, locales: m2 }) {
            var n2;
            this.locks = /* @__PURE__ */ new Map(), this.hasCustomCacheHandler = !!k2;
            let o2 = /* @__PURE__ */ Symbol.for("@next/cache-handlers"), p2 = globalThis;
            if (k2) cl.debug && console.log("IncrementalCache: using custom cache handler", k2.name);
            else {
              let b11 = p2[o2];
              (null == b11 ? void 0 : b11.FetchCache) ? (k2 = b11.FetchCache, cl.debug && console.log("IncrementalCache: using global FetchCache cache handler")) : a10 && e10 && (cl.debug && console.log("IncrementalCache: using filesystem cache handler"), k2 = ch);
            }
            process.env.__NEXT_TEST_MAX_ISR_CACHE && (g10 = parseInt(process.env.__NEXT_TEST_MAX_ISR_CACHE, 10)), this.dev = b10, this.disableForTestmode = "true" === process.env.NEXT_PRIVATE_TEST_PROXY, this.minimalMode = d10, this.requestHeaders = f10, this.allowedRevalidateHeaderKeys = l2, this.previewProps = h10, this.prerenderManifest = i10, this.locales = m2, this.cacheControls = new ci(this.prerenderManifest, m2), this.fetchCacheKeyPrefix = j10;
            let q2 = [];
            f10[t] === this.previewProps.previewModeId && (this.isOnDemandRevalidate = true), d10 && (q2 = this.revalidatedTags = (n2 = this.previewProps.previewModeId, "string" == typeof f10[C] && f10["x-next-revalidate-tag-token"] === n2 ? f10[C].split(",") : [])), k2 && (this.cacheHandler = new k2({ dev: b10, fs: a10, flushToDisk: c10, serverDistDir: e10, revalidatedTags: q2, maxMemoryCacheSize: g10, _requestHeaders: f10, fetchCacheKeyPrefix: j10 }));
          }
          calculateRevalidate(a10, b10, c10, d10) {
            if (c10) return Math.floor(performance.timeOrigin + performance.now() - 1e3);
            let e10 = a10 ? a10.revalidate : !d10 && 1;
            return "number" == typeof e10 ? 1e3 * e10 + b10 : e10;
          }
          resetRequestCache() {
            var a10, b10;
            null == (b10 = this.cacheHandler) || null == (a10 = b10.resetRequestCache) || a10.call(b10);
          }
          async lock(a10) {
            for (; ; ) {
              let b11 = this.locks.get(a10);
              if (cl.debug && console.log("IncrementalCache: lock get", a10, !!b11), !b11) break;
              await b11;
            }
            let { resolve: b10, promise: c10 } = (0, bR.f)();
            return cl.debug && console.log("IncrementalCache: successfully locked", a10), this.locks.set(a10, c10), () => {
              b10(), this.locks.delete(a10);
            };
          }
          async revalidateTag(a10, b10) {
            var c10;
            return null == (c10 = this.cacheHandler) ? void 0 : c10.revalidateTag(a10, b10);
          }
          async generateSimpleCacheKey(a10) {
            return ck(JSON.stringify(["v4", this.fetchCacheKeyPrefix || "", a10]));
          }
          async generateCacheKey(a10, b10 = {}) {
            let c10 = [], d10 = new TextEncoder(), e10 = null, f10 = b10.body;
            if (f10) if ("object" == typeof f10 && "byteLength" in f10) c10.push(`bytes:${cj(f10)}`), b10._ogBody = f10;
            else if ("function" == typeof f10.getReader) {
              let a11 = [];
              try {
                await f10.pipeTo(new WritableStream({ write(b11) {
                  a11.push("string" == typeof b11 ? d10.encode(b11) : b11);
                } }));
                let e11 = a11.reduce((a12, b11) => a12 + b11.length, 0), g11 = new Uint8Array(e11), h10 = 0;
                for (let b11 of a11) g11.set(b11, h10), h10 += b11.length;
                c10.push(`bytes:${cj(g11)}`), b10._ogBody = g11;
              } catch (a12) {
                console.error("Problem reading body", a12);
              }
            } else if ("function" == typeof f10.keys) for (let [a11, d11] of (e10 = "[object FormData]" === String(f10) ? "multipart/form-data; boundary=" : "application/x-www-form-urlencoded;charset=UTF-8", b10._ogBody = f10, f10.entries())) c10.push(`key:${a11}`), "string" == typeof d11 ? c10.push(`str:${d11}`) : c10.push("file", d11.name, d11.type, `bytes:${cj(await d11.arrayBuffer())}`);
            else if ("function" == typeof f10.arrayBuffer) {
              let a11 = await f10.arrayBuffer();
              c10.push("blob", f10.type, `bytes:${cj(a11)}`), b10._ogBody = new Blob([a11], { type: f10.type }), e10 = f10.type;
            } else if ("string" == typeof f10) c10.push(`str:${f10}`), b10._ogBody = f10, e10 = "text/plain;charset=UTF-8";
            else throw Error(`Unsupported body type: ${typeof f10}`);
            let g10 = "function" == typeof (b10.headers || {}).keys ? Object.fromEntries(b10.headers) : Object.assign({}, b10.headers);
            for (let a11 of A) a11 in g10 && delete g10[a11];
            return ck(JSON.stringify(["v4", this.fetchCacheKeyPrefix || "", a10, b10.method, e10, g10, b10.mode, b10.redirect, b10.credentials, b10.referrer, b10.referrerPolicy, b10.integrity, b10.cache, c10]));
          }
          async get(a10, b10) {
            var c10, d10, e10, f10, g10, h10, i10;
            let j10, k2;
            if (b10.kind === bQ.IMAGE) throw new a3.f("Images must use the image optimizer cache");
            if (b10.kind === bQ.FETCH) {
              let c11 = a4.f.getStore(), d11 = this.isOnDemandRevalidate || (null == c11 ? void 0 : c11.isOnDemandRevalidate), e11 = a1.f.getStore(), f11 = e11 ? (0, a0.O)(e11) : null;
              if (f11) {
                let d12 = f11.fetch.get(a10);
                if ((null == d12 ? void 0 : d12.kind) === bP.FETCH) {
                  if (![...b10.tags || [], ...b10.softTags || []].some((a11) => {
                    var b11, d13;
                    return (null == (b11 = this.revalidatedTags) ? void 0 : b11.includes(a11)) || (null == c11 || null == (d13 = c11.pendingRevalidatedTags) ? void 0 : d13.some((b12) => b12.tag === a11));
                  })) return cl.debug && console.log("IncrementalCache: rdc:hit", a10), { isStale: false, value: d12 };
                  cl.debug && console.log("IncrementalCache: rdc:revalidated-tag", a10);
                } else cl.debug && console.log("IncrementalCache: rdc:miss", a10);
              } else cl.debug && console.log("IncrementalCache: rdc:no-resume-data");
              if (d11) return null;
            }
            if (this.disableForTestmode || this.dev && (b10.kind !== bQ.FETCH || "no-cache" === this.requestHeaders["cache-control"])) return null;
            let l2 = a10, m2 = b10;
            if (b10.kind !== bQ.FETCH) {
              let { route: c11, ...d11 } = b10;
              l2 = bO(a10, c11), m2 = d11;
            }
            let n2 = await (null == (c10 = this.cacheHandler) ? void 0 : c10.get(l2, m2));
            if (b10.kind === bQ.FETCH) {
              if (!n2) return null;
              if ((null == (e10 = n2.value) ? void 0 : e10.kind) !== bP.FETCH) throw new a3.f(`Expected cached value for cache key ${JSON.stringify(a10)} to be a "FETCH" kind, got ${JSON.stringify(null == (f10 = n2.value) ? void 0 : f10.kind)} instead.`);
              let c11 = a4.f.getStore(), d11 = [...b10.tags || [], ...b10.softTags || []];
              if (d11.some((a11) => {
                var b11, d12;
                return (null == (b11 = this.revalidatedTags) ? void 0 : b11.includes(a11)) || (null == c11 || null == (d12 = c11.pendingRevalidatedTags) ? void 0 : d12.some((b12) => b12.tag === a11));
              })) return cl.debug && console.log("IncrementalCache: expired tag", a10), null;
              let g11 = a1.f.getStore();
              if (g11) {
                let b11 = (0, a0.O)(g11);
                (null == b11 ? void 0 : b11.mutable) && (cl.debug && console.log("IncrementalCache: rdc:set", a10), b11.fetch.set(a10, n2.value));
              }
              let h11 = b10.revalidate || n2.value.revalidate, i11 = (performance.timeOrigin + performance.now() - (n2.lastModified || 0)) / 1e3 > h11, j11 = n2.value.data;
              return cd(d11, n2.lastModified) ? null : (ce(d11, n2.lastModified) && (i11 = true), { isStale: i11, value: { kind: bP.FETCH, data: j11, revalidate: h11 } });
            }
            if ((null == n2 || null == (d10 = n2.value) ? void 0 : d10.kind) === bP.FETCH) throw new a3.f(`Expected cached value for cache key ${JSON.stringify(a10)} not to be a ${JSON.stringify(b10.kind)} kind, got "FETCH" instead.`);
            let o2 = null, { isFallback: p2 } = b10, q2 = this.cacheControls.get(a10, b10.route);
            if ((null == n2 ? void 0 : n2.cacheControl) && (q2 = n2.cacheControl, this.cacheControls.set(l2, q2)), (null == n2 ? void 0 : n2.lastModified) === -1) j10 = -1, k2 = -31536e6;
            else {
              let a11 = performance.timeOrigin + performance.now(), c11 = (null == n2 ? void 0 : n2.lastModified) || a11;
              k2 = this.calculateRevalidate(q2, c11, this.dev ?? false, b10.isFallback);
              let d11 = "number" == typeof (null == q2 ? void 0 : q2.expire) ? 1e3 * q2.expire + c11 : void 0;
              if (void 0 !== d11 && d11 < a11) j10 = -1;
              else if (void 0 === (j10 = false !== k2 && k2 < a11 || void 0) && ((null == n2 || null == (g10 = n2.value) ? void 0 : g10.kind) === bP.APP_PAGE || (null == n2 || null == (h10 = n2.value) ? void 0 : h10.kind) === bP.APP_ROUTE)) {
                let a12 = null == (i10 = n2.value.headers) ? void 0 : i10[B];
                if ("string" == typeof a12) {
                  let b11 = a12.split(",");
                  b11.length > 0 && (cd(b11, c11) ? j10 = -1 : ce(b11, c11) && (j10 = true));
                }
              }
            }
            return n2 && (o2 = { isStale: j10, cacheControl: q2, revalidateAfter: k2, value: n2.value, isFallback: p2 }), !n2 && this.prerenderManifest.notFoundRoutes.includes(a10) && bN(a10, b10.route, this.prerenderManifest.routes[a10], this.locales) && (o2 = { isStale: j10, value: null, cacheControl: q2, revalidateAfter: k2, isFallback: p2 }, this.set(a10, o2.value, { ...b10, cacheControl: q2 })), o2;
          }
          async set(a10, b10, c10) {
            if ("kind" in c10 && c10.kind === bQ.IMAGE) throw new a3.f("Images must use the image optimizer cache");
            if ((null == b10 ? void 0 : b10.kind) === bP.FETCH) {
              let c11 = a1.f.getStore(), d11 = c11 ? (0, a0.O)(c11) : null;
              (null == d11 ? void 0 : d11.mutable) && (cl.debug && console.log("IncrementalCache: rdc:set", a10), d11.fetch.set(a10, b10));
            }
            if (this.disableForTestmode || this.dev && !c10.fetchCache) return;
            let d10 = a10, e10 = c10;
            if (!c10.fetchCache) {
              let { route: b11, ...f11 } = c10;
              if (!b11) throw new a3.f("Response cache requires a source route");
              d10 = bO(a10, b11), e10 = f11;
            }
            let f10 = JSON.stringify(b10).length;
            if (c10.fetchCache && f10 > 2097152 && !this.hasCustomCacheHandler && !c10.isImplicitBuildTimeCache) {
              let b11 = `Failed to set Next.js data cache for ${c10.fetchUrl || a10}, items over 2MB can not be cached (${f10} bytes)`;
              if (this.dev) throw Error(b11);
              console.warn(b11);
              return;
            }
            try {
              var g10;
              !c10.fetchCache && c10.cacheControl && this.cacheControls.set(d10, c10.cacheControl), await (null == (g10 = this.cacheHandler) ? void 0 : g10.set(d10, b10, e10));
            } catch (b11) {
              console.warn("Failed to update prerender cache for", a10, b11);
            }
          }
        }
        var cm = { get url() {
          return a.F("node_modules/@clerk/shared/dist/getEnvVariable.mjs");
        }, env: { DEV: false, PROD: true, MODE: "production", BASE_URL: "/", SSR: true } };
        let cn = ["CI", "CONTINUOUS_INTEGRATION", "GITHUB_ACTIONS", "GITLAB_CI", "CIRCLECI", "TRAVIS", "BUILDKITE", "BITBUCKET_BUILD_NUMBER", "APPVEYOR", "CODEBUILD_BUILD_ID", "TF_BUILD", "TEAMCITY_VERSION", "JENKINS_URL", "HUDSON_URL", "BAMBOO_BUILDKEY", "CF_PAGES"], co = () => {
          try {
            return true;
          } catch {
          }
          return false;
        }, cp = /* @__PURE__ */ new Set(), cq = (a10, b10, c10) => {
          let d10 = co(), e10 = c10 ?? a10;
          cp.has(e10) || d10 || (cp.add(e10), console.warn(`Clerk - DEPRECATION WARNING: "${a10}" is deprecated and will be removed in the next major release.
${b10}`));
        }, cr = [".lcl.dev", ".lclstage.dev", ".lclclerk.com"], cs = [".accounts.dev", ".accountsstage.dev", ".accounts.lclclerk.com"], ct = [".lcl.dev", ".stg.dev", ".lclstage.dev", ".stgstage.dev", ".dev.lclclerk.com", ".stg.lclclerk.com", ".accounts.lclclerk.com", "accountsstage.dev", "accounts.dev"], cu = [".lcl.dev", "lclstage.dev", ".lclclerk.com", ".accounts.lclclerk.com"], cv = [".accountsstage.dev"], cw = "https://api.clerk.com", cx = "https://frontend-api.clerk.dev", cy = "/__clerk", cz = `To use an existing Clerk app, run:
npx clerk@latest link
npx clerk@latest env pull

For production keys, run:
npx clerk@latest env pull --instance prod`, cA = "Or copy keys from https://dashboard.clerk.com/~/api-keys into your .env file.", cB = `To create a new Clerk app, run:
npx clerk@latest init

'npx clerk@latest init' does not need a Clerk account and writes temporary dev keys.

${cz}

${cA}`, cC = `${cz}

${cA}`, cD = (a10) => "u" > typeof atob && "function" == typeof atob ? atob(a10) : void 0 !== globalThis.Buffer ? globalThis.Buffer.from(a10, "base64").toString() : a10, cE = "pk_live_";
        function cF(a10) {
          if (!a10.endsWith("$")) return false;
          let b10 = a10.slice(0, -1);
          return !b10.includes("$") && b10.includes(".");
        }
        function cG(a10, b10 = {}) {
          let c10;
          if (!(a10 = a10 || "") || !cH(a10)) {
            if (b10.fatal && !a10) throw Error(`Publishable key is missing.

${cB}`);
            if (b10.fatal && !cH(a10)) throw Error(`Publishable key not valid (expected format: pk_test_... or pk_live_...).

${cB}`);
            return null;
          }
          let d10 = a10.startsWith(cE) ? "production" : "development";
          try {
            c10 = cD(a10.split("_")[2]);
          } catch {
            if (b10.fatal) throw Error(`Publishable key not valid: Failed to decode key.

${cB}`);
            return null;
          }
          if (!cF(c10)) {
            if (b10.fatal) throw Error(`Publishable key not valid: Decoded key has invalid format.

${cB}`);
            return null;
          }
          let e10 = c10.slice(0, -1);
          return b10.proxyUrl ? e10 = b10.proxyUrl : "development" !== d10 && b10.domain && b10.isSatellite && (e10 = `clerk.${b10.domain}`), { instanceType: d10, frontendApi: e10 };
        }
        function cH(a10 = "") {
          try {
            if (!(a10.startsWith(cE) || a10.startsWith("pk_test_"))) return false;
            let b10 = a10.split("_");
            if (3 !== b10.length) return false;
            let c10 = b10[2];
            if (!c10) return false;
            return cF(cD(c10));
          } catch {
            return false;
          }
        }
        function cI(a10) {
          return a10.startsWith("live_") || a10.startsWith("pk_live_");
        }
        function cJ(a10) {
          return a10.startsWith("test_") || a10.startsWith("sk_test_");
        }
        let cK = { initialDelay: 125, maxDelayBetweenRetries: 0, factor: 2, shouldRetry: (a10, b10) => b10 < 5, retryImmediately: false, jitter: true }, cL = async (a10) => new Promise((b10) => setTimeout(b10, a10)), cM = (a10, b10) => b10 ? a10 * (1 + Math.random()) : a10;
        function cN(a10) {
          return function(b10) {
            let c10 = b10 ?? this;
            if (!c10) throw TypeError(`${a10.kind || a10.name} type guard requires an error object`);
            return !!a10.kind && "object" == typeof c10 && null !== c10 && "constructor" in c10 && c10.constructor?.kind === a10.kind || c10 instanceof a10;
          };
        }
        (({ regex: a10 }) => ({ urlWithParam: b10, entity: c10 }) => {
          let d10 = a10.exec(b10);
          if (d10) {
            let a11 = d10[1];
            if (a11 in c10) {
              let e10 = c10[a11];
              return b10.replace(d10[0], e10);
            }
          }
          return b10;
        })({ regex: /:(\w+)/ });
        var cO = class a10 extends Error {
          static kind = "ClerkError";
          clerkError = true;
          code;
          longMessage;
          docsUrl;
          cause;
          get name() {
            return this.constructor.name;
          }
          constructor(b10) {
            super(new.target.formatMessage(new.target.kind, b10.message, b10.code, b10.docsUrl), { cause: b10.cause }), Object.setPrototypeOf(this, a10.prototype), this.code = b10.code, this.docsUrl = b10.docsUrl, this.longMessage = b10.longMessage, this.cause = b10.cause;
          }
          toString() {
            return `[${this.name}]
Message:${this.message}`;
          }
          static formatMessage(a11, b10, c10, d10) {
            let e10 = "Clerk:", f10 = RegExp(e10.replace(" ", "\\s*"), "i");
            return b10 = b10.replace(f10, ""), b10 = `${e10} ${b10.trim()}

(code="${c10}")

`, d10 && (b10 += `

Docs: ${d10}`), b10;
          }
        };
        cN(class a10 extends cO {
          static kind = "ClerkRuntimeError";
          clerkRuntimeError = true;
          constructor(b10, c10) {
            super({ ...c10, message: b10 }), Object.setPrototypeOf(this, a10.prototype);
          }
        });
        var cP = class {
          static kind = "ClerkAPIError";
          code;
          message;
          longMessage;
          meta;
          constructor(a10) {
            let b10 = { code: a10.code, message: a10.message, longMessage: a10.long_message, meta: { paramName: a10.meta?.param_name, sessionId: a10.meta?.session_id, emailAddresses: a10.meta?.email_addresses, identifiers: a10.meta?.identifiers, zxcvbn: a10.meta?.zxcvbn, plan: a10.meta?.plan, isPlanUpgradePossible: a10.meta?.is_plan_upgrade_possible, seatsQuantityToAdd: a10.meta?.seats_quantity_to_add, seatsQuantity: a10.meta?.seats_quantity, traceId: a10.meta?.trace_id, kind: a10.meta?.kind, title: a10.meta?.title, description: a10.meta?.description, linkUrl: a10.meta?.link_url, linkText: a10.meta?.link_text, data: a10.meta?.data, providerError: a10.meta?.provider_error, remainingAttempts: a10.meta?.remaining_attempts, lockoutExpiresInSeconds: a10.meta?.lockout_expires_in_seconds } };
            this.code = b10.code, this.message = b10.message, this.longMessage = b10.longMessage, this.meta = b10.meta;
          }
        };
        function cQ(a10) {
          return new cP(a10);
        }
        cN(cP);
        var cR = class a10 extends cO {
          static kind = "ClerkAPIResponseError";
          status;
          clerkTraceId;
          retryAfter;
          errors;
          constructor(b10, c10) {
            let { data: d10, status: e10, clerkTraceId: f10, retryAfter: g10 } = c10;
            super({ ...c10, message: b10, code: "api_response_error" }), Object.setPrototypeOf(this, a10.prototype), this.status = e10, this.clerkTraceId = f10, this.retryAfter = g10, this.errors = (d10 || []).map((a11) => new cP(a11));
          }
          toString() {
            let a11 = `[${this.name}]
Message:${this.message}
Status:${this.status}
Serialized errors: ${this.errors.map((a12) => JSON.stringify(a12))}`;
            return this.clerkTraceId && (a11 += `
Clerk Trace ID: ${this.clerkTraceId}`), a11;
          }
          static formatMessage(a11, b10, c10, d10) {
            return b10;
          }
        };
        let cS = cN(cR), cT = Object.freeze({ InvalidProxyUrlErrorMessage: "The proxyUrl passed to Clerk is invalid. The expected value for proxyUrl is an absolute URL or a relative path with a leading '/'. (key={{url}})", InvalidPublishableKeyErrorMessage: `The publishableKey passed to Clerk is invalid (key={{key}}, expected format: pk_test_... or pk_live_...).

${cB}`, MissingPublishableKeyErrorMessage: `Clerk keys are missing from your environment.

${cB}`, MissingSecretKeyErrorMessage: `Missing secretKey.

${cC}`, MissingClerkProvider: "{{source}} can only be used within the <ClerkProvider /> component. Learn more: https://clerk.com/docs/components/clerk-provider" });
        function cU({ packageName: a10, customMessages: b10 }) {
          let c10 = a10;
          function d10(a11, b11) {
            if (!b11) return `${c10}: ${a11}`;
            let d11 = a11;
            for (let c11 of a11.matchAll(/{{([a-zA-Z0-9-_]+)}}/g)) {
              let a12 = (b11[c11[1]] || "").toString();
              d11 = d11.replace(`{{${c11[1]}}}`, a12);
            }
            return `${c10}: ${d11}`;
          }
          let e10 = { ...cT, ...b10 };
          return { setPackageName({ packageName: a11 }) {
            return "string" == typeof a11 && (c10 = a11), this;
          }, setMessages({ customMessages: a11 }) {
            return Object.assign(e10, a11 || {}), this;
          }, throwInvalidPublishableKeyError(a11) {
            throw Error(d10(e10.InvalidPublishableKeyErrorMessage, a11));
          }, throwInvalidProxyUrl(a11) {
            throw Error(d10(e10.InvalidProxyUrlErrorMessage, a11));
          }, throwMissingPublishableKeyError() {
            throw Error(d10(e10.MissingPublishableKeyErrorMessage));
          }, throwMissingSecretKeyError() {
            throw Error(d10(e10.MissingSecretKeyErrorMessage));
          }, throwMissingClerkProviderError(a11) {
            throw Error(d10(e10.MissingClerkProvider, a11));
          }, throw(a11) {
            throw Error(d10(a11));
          } };
        }
        var cV = cU({ packageName: "@clerk/backend" }), { isDevOrStagingUrl: cW } = (e = /* @__PURE__ */ new Map(), { isDevOrStagingUrl: (a10) => {
          if (!a10) return false;
          let b10 = "string" == typeof a10 ? a10 : a10.hostname, c10 = e.get(b10);
          return void 0 === c10 && (c10 = ct.some((a11) => b10.endsWith(a11)), e.set(b10, c10)), c10;
        } }), cX = "token-expired", cY = "token-invalid", cZ = "token-invalid-signature", c$ = "token-not-active-yet", c_ = "token-iat-in-the-future", c0 = "token-verification-failed", c1 = "jwk-remote-failed-to-load", c2 = "jwk-failed-to-resolve", c3 = "jwk-kid-mismatch", c4 = "Contact support@clerk.com", c5 = "Make sure that this is a valid Clerk-generated JWT.", c6 = "Set the CLERK_JWT_KEY environment variable.", c7 = class a10 extends Error {
          constructor({ action: b10, message: c10, reason: d10 }) {
            super(c10), Object.setPrototypeOf(this, a10.prototype), this.reason = d10, this.message = c10, this.action = b10;
          }
          getFullMessage() {
            return `${[this.message, this.action].filter((a11) => a11).join(" ")} (reason=${this.reason}, token-carrier=${this.tokenCarrier})`;
          }
        }, c8 = "token-invalid", c9 = "unexpected-error", da = "token-verification-failed", db = class a10 extends cO {
          constructor({ message: b10, code: c10, status: d10, action: e10 }) {
            super({ message: b10, code: c10 }), Object.setPrototypeOf(this, a10.prototype), this.status = d10, this.action = e10;
          }
          static formatMessage(a11, b10, c10, d10) {
            return b10;
          }
          getFullMessage() {
            return `${this.message} (code=${this.code}, status=${this.status || "n/a"})`;
          }
        };
        db.kind = "MachineTokenVerificationError";
        var dc = class a10 extends cO {
          constructor({ error: b10, errorDescription: c10, status: d10 }) {
            super({ message: c10 ? `${b10}: ${c10}` : b10, code: b10 }), Object.setPrototypeOf(this, a10.prototype), this.errorDescription = c10, this.status = d10;
          }
          get error() {
            return this.code;
          }
          static formatMessage(a11, b10, c10, d10) {
            return b10;
          }
        };
        dc.kind = "OAuthTokenExchangeError";
        let dd = crypto;
        var de = fetch.bind(globalThis), df = { crypto: dd, get fetch() {
          return de;
        }, AbortController: globalThis.AbortController, Blob: globalThis.Blob, FormData: globalThis.FormData, Headers: globalThis.Headers, Request: globalThis.Request, Response: globalThis.Response }, dg = (a10, b10) => (function(a11, b11, c10 = {}) {
          if (!b11.codes) {
            b11.codes = {};
            for (let a12 = 0; a12 < b11.chars.length; ++a12) b11.codes[b11.chars[a12]] = a12;
          }
          if (!c10.loose && a11.length * b11.bits & 7) throw SyntaxError("Invalid padding");
          let d10 = a11.length;
          for (; "=" === a11[d10 - 1]; ) if (--d10, !c10.loose && !((a11.length - d10) * b11.bits & 7)) throw SyntaxError("Invalid padding");
          let e10 = new (c10.out ?? Uint8Array)(d10 * b11.bits / 8 | 0), f10 = 0, g10 = 0, h10 = 0;
          for (let c11 = 0; c11 < d10; ++c11) {
            let d11 = b11.codes[a11[c11]];
            if (void 0 === d11) throw SyntaxError("Invalid character " + a11[c11]);
            g10 = g10 << b11.bits | d11, (f10 += b11.bits) >= 8 && (f10 -= 8, e10[h10++] = 255 & g10 >> f10);
          }
          if (f10 >= b11.bits || 255 & g10 << 8 - f10) throw SyntaxError("Unexpected end of data");
          return e10;
        })(a10, dh, b10), dh = { chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_", bits: 6 }, di = "RSASSA-PKCS1-v1_5";
        function dj(a10) {
          return { importParams: { name: di, hash: { name: a10 } }, signatureParams: { name: di }, kty: "RSA" };
        }
        var dk = { RS256: dj("SHA-256"), RS384: dj("SHA-384"), RS512: dj("SHA-512") }, dl = Object.keys(dk), dm = (a10) => Array.isArray(a10) && a10.length > 0 && a10.every((a11) => "string" == typeof a11), dn = (a10, b10) => {
          let c10 = [b10].flat().filter((a11) => !!a11);
          if (0 === c10.length) return;
          let d10 = a10 ? [a10].flat() : void 0;
          if (!dm(d10) || d10.some((a11) => 0 === a11.length)) throw new c7({ reason: c0, message: `Invalid OAuth audience claim (aud) ${JSON.stringify(a10)}. Expected a non-empty string or a non-empty array of non-empty strings.` });
          if (!d10.some((a11) => c10.includes(a11))) throw new c7({ reason: c0, message: `OAuth audience mismatch. Verification expected audience ${JSON.stringify(c10)}, but incoming token has aud ${JSON.stringify(a10)}.` });
        }, dp = (a10, b10) => {
          if (void 0 === a10 && void 0 === b10) return;
          let c10 = b10 ?? "JWT", d10 = Array.isArray(c10) ? c10 : [c10];
          if (!d10.includes(a10)) throw new c7({ action: c5, reason: cY, message: `Invalid JWT type ${JSON.stringify(a10)}. Expected "${d10.join(", ")}".` });
        }, dq = (a10) => {
          if (!dl.includes(a10)) throw new c7({ action: c5, reason: "token-invalid-algorithm", message: `Invalid JWT algorithm ${JSON.stringify(a10)}. Supported: ${dl}.` });
        };
        async function dr(a10, b10) {
          let c10, { header: d10, signature: e10, raw: f10 } = a10, g10 = new TextEncoder().encode([f10.header, f10.payload].join(".")), { importParams: h10, signatureParams: i10 } = (function(a11) {
            if (!dl.includes(a11)) throw Error(`Unsupported algorithm ${a11}, expected one of ${dl.join(",")}.`);
            return dk[a11];
          })(d10.alg);
          if ("object" == typeof b10 && !(function(a11, b11) {
            if (!dl.includes(b11)) return false;
            let { kty: c11 } = dk[b11];
            return a11.kty === c11 && (void 0 === a11.alg || a11.alg === b11);
          })(b10, d10.alg)) return { data: false };
          try {
            return c10 = await (function(a11, b11, c11) {
              if ("object" == typeof a11) return df.crypto.subtle.importKey("jwk", a11, b11, false, [c11]);
              let d11 = (function(a12) {
                let b12 = cD(a12.replace(/-----BEGIN.*?-----/g, "").replace(/-----END.*?-----/g, "").replace(/\s/g, "")), c12 = new Uint8Array(new ArrayBuffer(b12.length));
                for (let a13 = 0, d12 = b12.length; a13 < d12; a13++) c12[a13] = b12.charCodeAt(a13);
                return c12;
              })(a11), e11 = "sign" === c11 ? "pkcs8" : "spki";
              return df.crypto.subtle.importKey(e11, d11, b11, false, [c11]);
            })(b10, h10, "verify"), { data: await df.crypto.subtle.verify(i10, c10, e10, g10) };
          } catch (a11) {
            if ("string" == typeof b10 && !c10) return { data: false };
            return { errors: [new c7({ reason: cZ, message: a11?.message })] };
          }
        }
        function ds(a10) {
          return "object" == typeof a10 && null !== a10 && !Array.isArray(a10);
        }
        function dt(a10) {
          let b10, c10, d10, e10 = (a10 || "").toString().split(".");
          if (3 !== e10.length) return { errors: [new c7({ reason: cY, message: "Invalid JWT form. A JWT consists of three parts separated by dots." })] };
          let [f10, g10, h10] = e10, i10 = new TextDecoder();
          try {
            b10 = JSON.parse(i10.decode(dg(f10, { loose: true }))), c10 = JSON.parse(i10.decode(dg(g10, { loose: true }))), d10 = dg(h10, { loose: true });
          } catch {
            return { errors: [new c7({ reason: cY, message: "Invalid JWT form. The header, payload, or signature could not be decoded." })] };
          }
          return ds(b10) && ds(c10) ? { data: { header: b10, payload: c10, signature: d10, raw: { header: f10, payload: g10, signature: h10, text: a10 } } } : { errors: [new c7({ reason: cY, message: "Invalid JWT form. The header and payload must be JSON objects." })] };
        }
        async function du(a10, b10) {
          let { audience: c10, authorizedParties: d10, clockSkewInMs: e10, issuer: f10, key: g10, headerType: h10 } = b10, i10 = "number" == typeof e10 && Number.isFinite(e10) ? e10 : 5e3, { data: j10, errors: k2 } = dt(a10);
          if (k2) return { errors: k2 };
          let { header: l2, payload: m2 } = j10;
          try {
            let { typ: a11, alg: b11 } = l2;
            dp(a11, h10), dq(b11);
          } catch (a11) {
            return { errors: [a11] };
          }
          let { data: n2, errors: o2 } = await dr(j10, g10);
          if (o2) return { errors: [new c7({ action: c5, reason: c0, message: `Error verifying JWT signature. ${o2[0]}` })] };
          if (!n2) return { errors: [new c7({ reason: cZ, message: "JWT signature is invalid." })] };
          try {
            let { azp: a11, sub: b11, aud: e11, iss: g11, iat: h11, exp: j11, nbf: k3 } = m2;
            if ("string" != typeof b11) throw new c7({ action: c5, reason: c0, message: `Subject claim (sub) is required and must be a string. Received ${JSON.stringify(b11)}.` });
            let l3 = [c10].flat().filter((a12) => !!a12), n3 = [e11].flat().filter((a12) => !!a12);
            if (l3.length > 0 && n3.length > 0) {
              if ("string" == typeof e11) {
                if (!l3.includes(e11)) throw new c7({ action: c5, reason: c0, message: `Invalid JWT audience claim (aud) ${JSON.stringify(e11)}. Is not included in "${JSON.stringify(l3)}".` });
              } else if (dm(e11) && !e11.some((a12) => l3.includes(a12))) throw new c7({ action: c5, reason: c0, message: `Invalid JWT audience claim array (aud) ${JSON.stringify(e11)}. Is not included in "${JSON.stringify(l3)}".` });
            }
            if (d10 && 0 !== d10.length && (!a11 || !d10.includes(a11))) throw new c7({ reason: "token-invalid-authorized-parties", message: `Invalid JWT Authorized party claim (azp) ${JSON.stringify(a11)}. Expected "${d10}".` });
            let o3 = [f10].flat().filter((a12) => !!a12);
            if (0 !== o3.length && ("string" != typeof g11 || !o3.includes(g11))) throw new c7({ action: c5, reason: "token-invalid-issuer", message: `Invalid JWT issuer claim (iss) ${JSON.stringify(g11)}. Expected "${o3}".` });
            if ("number" != typeof j11) throw new c7({ action: c5, reason: c0, message: `Invalid JWT expiry date claim (exp) ${JSON.stringify(j11)}. Expected number.` });
            let p2 = new Date(Date.now()), q2 = /* @__PURE__ */ new Date(0);
            if (q2.setUTCSeconds(j11), q2.getTime() <= p2.getTime() - i10) throw new c7({ reason: cX, message: `JWT is expired. Expiry date: ${q2.toUTCString()}, Current date: ${p2.toUTCString()}.` });
            ((a12, b12) => {
              if (void 0 === a12) return;
              if ("number" != typeof a12) throw new c7({ action: c5, reason: c0, message: `Invalid JWT not before date claim (nbf) ${JSON.stringify(a12)}. Expected number.` });
              let c11 = new Date(Date.now()), d11 = /* @__PURE__ */ new Date(0);
              if (d11.setUTCSeconds(a12), d11.getTime() > c11.getTime() + b12) throw new c7({ reason: c$, message: `JWT cannot be used prior to not before date claim (nbf). Not before date: ${d11.toUTCString()}; Current date: ${c11.toUTCString()};` });
            })(k3, i10), ((a12, b12) => {
              if (void 0 === a12) return;
              if ("number" != typeof a12) throw new c7({ action: c5, reason: c0, message: `Invalid JWT issued at date claim (iat) ${JSON.stringify(a12)}. Expected number.` });
              let c11 = new Date(Date.now()), d11 = /* @__PURE__ */ new Date(0);
              if (d11.setUTCSeconds(a12), d11.getTime() > c11.getTime() + b12) throw new c7({ reason: c_, message: `JWT issued at date claim (iat) is in the future. Issued at date: ${d11.toUTCString()}; Current date: ${c11.toUTCString()};` });
            })(h11, i10);
          } catch (a11) {
            return { errors: [a11] };
          }
          return { data: m2 };
        }
        var dv = Object.create, dw = Object.defineProperty, dx = Object.getOwnPropertyDescriptor, dy = Object.getOwnPropertyNames, dz = Object.getPrototypeOf, dA = Object.prototype.hasOwnProperty, dB = (a10) => {
          throw TypeError(a10);
        }, dC = (a10, b10, c10) => b10.has(a10) || dB("Cannot " + c10), dD = (a10, b10, c10) => b10.has(a10) ? dB("Cannot add the same private member more than once") : b10 instanceof WeakSet ? b10.add(a10) : b10.set(a10, c10), dE = (a10, b10, c10) => (dC(a10, b10, "access private method"), c10);
        function dF(a10) {
          return a10 ? `https://${a10.replace(/clerk\.accountsstage\./, "accountsstage.").replace(/clerk\.accounts\.|clerk\./, "accounts.")}` : "";
        }
        let dG = /* @__PURE__ */ new Set(), dH = (a10) => {
          dG.has(a10) || (dG.add(a10), console.warn(a10));
        }, dI = (a10) => {
          let b10 = (c10) => {
            if (!c10) return c10;
            if (Array.isArray(c10)) return c10.map((a11) => "object" == typeof a11 || Array.isArray(a11) ? b10(a11) : a11);
            let d10 = { ...c10 };
            for (let c11 of Object.keys(d10)) {
              let e10 = a10(c11.toString());
              e10 !== c11 && (d10[e10] = d10[c11], delete d10[c11]), "object" == typeof d10[e10] && (d10[e10] = b10(d10[e10]));
            }
            return d10;
          };
          return b10;
        };
        function dJ(a10) {
          if ("boolean" == typeof a10) return a10;
          if (null == a10) return false;
          if ("string" == typeof a10) {
            if ("true" === a10.toLowerCase()) return true;
            if ("false" === a10.toLowerCase()) return false;
          }
          let b10 = parseInt(a10, 10);
          return !isNaN(b10) && b10 > 0;
        }
        function dK(a10) {
          return /^http(s)?:\/\//.test(a10 || "");
        }
        dI(function(a10) {
          return a10 ? a10.replace(/[A-Z]/g, (a11) => `_${a11.toLowerCase()}`) : "";
        }), dI(function(a10) {
          return a10 ? a10.replace(/([-_][a-z])/g, (a11) => a11.toUpperCase().replace(/-|_/, "")) : "";
        });
        let dL = [".vercel.app"];
        function dM(a10) {
          return dL.some((b10) => a10?.endsWith(b10)) ?? false;
        }
        function dN() {
          return "u" > typeof process && process.env ? process.env : {};
        }
        function dO(a10 = dN()) {
          return dJ(a10.CLERK_DISABLE_AUTO_PROXY);
        }
        let dP = { strict_mfa: { afterMinutes: 10, level: "multi_factor" }, strict: { afterMinutes: 10, level: "second_factor" }, moderate: { afterMinutes: 60, level: "second_factor" }, lax: { afterMinutes: 1440, level: "second_factor" } }, dQ = /* @__PURE__ */ new Set(["first_factor", "second_factor", "multi_factor"]), dR = /* @__PURE__ */ new Set(["strict_mfa", "strict", "moderate", "lax"]), dS = /* @__PURE__ */ new Set(["o", "org", "organization"]), dT = /* @__PURE__ */ new Set(["u", "user"]), dU = (a10) => "number" == typeof a10 && Number.isFinite(a10) && (-1 === a10 || a10 >= 0), dV = (a10, b10) => {
          let { org: c10, user: d10 } = dW(a10), [e10, f10] = b10.split(":"), g10 = void 0 !== f10, h10 = f10 || e10;
          if (g10 && !dS.has(e10) && !dT.has(e10)) throw Error(`Invalid scope: ${e10}`);
          if (g10) {
            if (dS.has(e10)) return c10.includes(h10);
            if (dT.has(e10)) return d10.includes(h10);
          }
          return [...c10, ...d10].includes(h10);
        }, dW = (a10) => {
          let b10 = [], c10 = [];
          if (!a10) return { org: b10, user: c10 };
          let d10 = a10.split(",");
          for (let a11 = 0; a11 < d10.length; a11++) {
            let e10 = d10[a11].trim(), f10 = e10.indexOf(":");
            if (-1 === f10) throw Error(`Invalid claim element (missing colon): ${e10}`);
            let g10 = e10.slice(0, f10), h10 = e10.slice(f10 + 1);
            "o" === g10 ? b10.push(h10) : "u" === g10 ? c10.push(h10) : ("ou" === g10 || "uo" === g10) && (b10.push(h10), c10.push(h10));
          }
          return { org: b10, user: c10 };
        };
        function dX(a10) {
          return a10.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1");
        }
        function dY(a10) {
          return a10 && a10.sensitive ? "" : "i";
        }
        function dZ(a10, b10, c10) {
          var d10;
          return a10 instanceof RegExp ? (function(a11, b11) {
            if (!b11) return a11;
            for (var c11 = /\((?:\?<(.*?)>)?(?!\?)/g, d11 = 0, e10 = c11.exec(a11.source); e10; ) b11.push({ name: e10[1] || d11++, prefix: "", suffix: "", modifier: "", pattern: "" }), e10 = c11.exec(a11.source);
            return a11;
          })(a10, b10) : Array.isArray(a10) ? (d10 = a10.map(function(a11) {
            return dZ(a11, b10, c10).source;
          }), new RegExp("(?:".concat(d10.join("|"), ")"), dY(c10))) : (function(a11, b11, c11) {
            void 0 === c11 && (c11 = {});
            for (var d11 = c11.strict, e10 = void 0 !== d11 && d11, f10 = c11.start, g10 = c11.end, h10 = c11.encode, i10 = void 0 === h10 ? function(a12) {
              return a12;
            } : h10, j10 = c11.delimiter, k2 = c11.endsWith, l2 = "[".concat(dX(void 0 === k2 ? "" : k2), "]|$"), m2 = "[".concat(dX(void 0 === j10 ? "/#?" : j10), "]"), n2 = void 0 === f10 || f10 ? "^" : "", o2 = 0; o2 < a11.length; o2++) {
              var p2 = a11[o2];
              if ("string" == typeof p2) n2 += dX(i10(p2));
              else {
                var q2 = dX(i10(p2.prefix)), r2 = dX(i10(p2.suffix));
                if (p2.pattern) if (b11 && b11.push(p2), q2 || r2) if ("+" === p2.modifier || "*" === p2.modifier) {
                  var s2 = "*" === p2.modifier ? "?" : "";
                  n2 += "(?:".concat(q2, "((?:").concat(p2.pattern, ")(?:").concat(r2).concat(q2, "(?:").concat(p2.pattern, "))*)").concat(r2, ")").concat(s2);
                } else n2 += "(?:".concat(q2, "(").concat(p2.pattern, ")").concat(r2, ")").concat(p2.modifier);
                else {
                  if ("+" === p2.modifier || "*" === p2.modifier) throw TypeError('Can not repeat "'.concat(p2.name, '" without a prefix and suffix'));
                  n2 += "(".concat(p2.pattern, ")").concat(p2.modifier);
                }
                else n2 += "(?:".concat(q2).concat(r2, ")").concat(p2.modifier);
              }
            }
            if (void 0 === g10 || g10) e10 || (n2 += "".concat(m2, "?")), n2 += c11.endsWith ? "(?=".concat(l2, ")") : "$";
            else {
              var t2 = a11[a11.length - 1], u2 = "string" == typeof t2 ? m2.indexOf(t2[t2.length - 1]) > -1 : void 0 === t2;
              e10 || (n2 += "(?:".concat(m2, "(?=").concat(l2, "))?")), u2 || (n2 += "(?=".concat(m2, "|").concat(l2, ")"));
            }
            return new RegExp(n2, dY(c11));
          })((function(a11, b11) {
            void 0 === b11 && (b11 = {});
            for (var c11 = (function(a12) {
              for (var b12 = [], c12 = 0; c12 < a12.length; ) {
                var d12 = a12[c12];
                if ("*" === d12 || "+" === d12 || "?" === d12) {
                  b12.push({ type: "MODIFIER", index: c12, value: a12[c12++] });
                  continue;
                }
                if ("\\" === d12) {
                  b12.push({ type: "ESCAPED_CHAR", index: c12++, value: a12[c12++] });
                  continue;
                }
                if ("{" === d12) {
                  b12.push({ type: "OPEN", index: c12, value: a12[c12++] });
                  continue;
                }
                if ("}" === d12) {
                  b12.push({ type: "CLOSE", index: c12, value: a12[c12++] });
                  continue;
                }
                if (":" === d12) {
                  for (var e11 = "", f11 = c12 + 1; f11 < a12.length; ) {
                    var g11 = a12.charCodeAt(f11);
                    if (g11 >= 48 && g11 <= 57 || g11 >= 65 && g11 <= 90 || g11 >= 97 && g11 <= 122 || 95 === g11) {
                      e11 += a12[f11++];
                      continue;
                    }
                    break;
                  }
                  if (!e11) throw TypeError("Missing parameter name at ".concat(c12));
                  b12.push({ type: "NAME", index: c12, value: e11 }), c12 = f11;
                  continue;
                }
                if ("(" === d12) {
                  var h11 = 1, i11 = "", f11 = c12 + 1;
                  if ("?" === a12[f11]) throw TypeError('Pattern cannot start with "?" at '.concat(f11));
                  for (; f11 < a12.length; ) {
                    if ("\\" === a12[f11]) {
                      i11 += a12[f11++] + a12[f11++];
                      continue;
                    }
                    if (")" === a12[f11]) {
                      if (0 == --h11) {
                        f11++;
                        break;
                      }
                    } else if ("(" === a12[f11] && (h11++, "?" !== a12[f11 + 1])) throw TypeError("Capturing groups are not allowed at ".concat(f11));
                    i11 += a12[f11++];
                  }
                  if (h11) throw TypeError("Unbalanced pattern at ".concat(c12));
                  if (!i11) throw TypeError("Missing pattern at ".concat(c12));
                  b12.push({ type: "PATTERN", index: c12, value: i11 }), c12 = f11;
                  continue;
                }
                b12.push({ type: "CHAR", index: c12, value: a12[c12++] });
              }
              return b12.push({ type: "END", index: c12, value: "" }), b12;
            })(a11), d11 = b11.prefixes, e10 = void 0 === d11 ? "./" : d11, f10 = b11.delimiter, g10 = void 0 === f10 ? "/#?" : f10, h10 = [], i10 = 0, j10 = 0, k2 = "", l2 = function(a12) {
              if (j10 < c11.length && c11[j10].type === a12) return c11[j10++].value;
            }, m2 = function(a12) {
              var b12 = l2(a12);
              if (void 0 !== b12) return b12;
              var d12 = c11[j10], e11 = d12.type, f11 = d12.index;
              throw TypeError("Unexpected ".concat(e11, " at ").concat(f11, ", expected ").concat(a12));
            }, n2 = function() {
              for (var a12, b12 = ""; a12 = l2("CHAR") || l2("ESCAPED_CHAR"); ) b12 += a12;
              return b12;
            }, o2 = function(a12) {
              for (var b12 = 0; b12 < g10.length; b12++) {
                var c12 = g10[b12];
                if (a12.indexOf(c12) > -1) return true;
              }
              return false;
            }, p2 = function(a12) {
              var b12 = h10[h10.length - 1], c12 = a12 || (b12 && "string" == typeof b12 ? b12 : "");
              if (b12 && !c12) throw TypeError('Must have text between two parameters, missing text after "'.concat(b12.name, '"'));
              return !c12 || o2(c12) ? "[^".concat(dX(g10), "]+?") : "(?:(?!".concat(dX(c12), ")[^").concat(dX(g10), "])+?");
            }; j10 < c11.length; ) {
              var q2 = l2("CHAR"), r2 = l2("NAME"), s2 = l2("PATTERN");
              if (r2 || s2) {
                var t2 = q2 || "";
                -1 === e10.indexOf(t2) && (k2 += t2, t2 = ""), k2 && (h10.push(k2), k2 = ""), h10.push({ name: r2 || i10++, prefix: t2, suffix: "", pattern: s2 || p2(t2), modifier: l2("MODIFIER") || "" });
                continue;
              }
              var u2 = q2 || l2("ESCAPED_CHAR");
              if (u2) {
                k2 += u2;
                continue;
              }
              if (k2 && (h10.push(k2), k2 = ""), l2("OPEN")) {
                var t2 = n2(), v2 = l2("NAME") || "", w2 = l2("PATTERN") || "", x2 = n2();
                m2("CLOSE"), h10.push({ name: v2 || (w2 ? i10++ : ""), pattern: v2 && !w2 ? p2(t2) : w2, prefix: t2, suffix: x2, modifier: l2("MODIFIER") || "" });
                continue;
              }
              m2("END");
            }
            return h10;
          })(a10, c10), b10, c10);
        }
        var d$ = (f = { "../../node_modules/.pnpm/cookie@1.1.1/node_modules/cookie/dist/index.js"(a10) {
          let b10;
          Object.defineProperty(a10, "__esModule", { value: true }), a10.parseCookie = j10, a10.parse = j10, a10.stringifyCookie = function(a11, b11) {
            let e11 = b11?.encode || encodeURIComponent, f11 = [];
            for (let b12 of Object.keys(a11)) {
              let g11 = a11[b12];
              if (void 0 === g11) continue;
              if (!c10.test(b12)) throw TypeError(`cookie name is invalid: ${b12}`);
              let h11 = e11(g11);
              if (!d10.test(h11)) throw TypeError(`cookie val is invalid: ${g11}`);
              f11.push(`${b12}=${h11}`);
            }
            return f11.join("; ");
          }, a10.stringifySetCookie = k2, a10.serialize = k2, a10.parseSetCookie = function(a11, b11) {
            let c11 = b11?.decode || o2, d11 = a11.length, e11 = l2(a11, 0, d11), f11 = m2(a11, 0, e11), h11 = -1 === f11 ? { name: "", value: c11(n2(a11, 0, e11)) } : { name: n2(a11, 0, f11), value: c11(n2(a11, f11 + 1, e11)) }, i11 = e11 + 1;
            for (; i11 < d11; ) {
              let b12 = l2(a11, i11, d11), c12 = m2(a11, i11, b12), e12 = -1 === c12 ? n2(a11, i11, b12) : n2(a11, i11, c12), f12 = -1 === c12 ? void 0 : n2(a11, c12 + 1, b12);
              switch (e12.toLowerCase()) {
                case "httponly":
                  h11.httpOnly = true;
                  break;
                case "secure":
                  h11.secure = true;
                  break;
                case "partitioned":
                  h11.partitioned = true;
                  break;
                case "domain":
                  h11.domain = f12;
                  break;
                case "path":
                  h11.path = f12;
                  break;
                case "max-age":
                  f12 && g10.test(f12) && (h11.maxAge = Number(f12));
                  break;
                case "expires":
                  if (!f12) break;
                  let j11 = new Date(f12);
                  Number.isFinite(j11.valueOf()) && (h11.expires = j11);
                  break;
                case "priority":
                  if (!f12) break;
                  let k3 = f12.toLowerCase();
                  ("low" === k3 || "medium" === k3 || "high" === k3) && (h11.priority = k3);
                  break;
                case "samesite":
                  if (!f12) break;
                  let o3 = f12.toLowerCase();
                  ("lax" === o3 || "strict" === o3 || "none" === o3) && (h11.sameSite = o3);
              }
              i11 = b12 + 1;
            }
            return h11;
          }, a10.stringifySetCookie = k2, a10.serialize = k2;
          var c10 = /^[\u0021-\u003A\u003C\u003E-\u007E]+$/, d10 = /^[\u0021-\u003A\u003C-\u007E]*$/, e10 = /^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i, f10 = /^[\u0020-\u003A\u003D-\u007E]*$/, g10 = /^-?\d+$/, h10 = Object.prototype.toString, i10 = ((b10 = function() {
          }).prototype = /* @__PURE__ */ Object.create(null), b10);
          function j10(a11, b11) {
            let c11 = new i10(), d11 = a11.length;
            if (d11 < 2) return c11;
            let e11 = b11?.decode || o2, f11 = 0;
            do {
              let b12 = m2(a11, f11, d11);
              if (-1 === b12) break;
              let g11 = l2(a11, f11, d11);
              if (b12 > g11) {
                f11 = a11.lastIndexOf(";", b12 - 1) + 1;
                continue;
              }
              let h11 = n2(a11, f11, b12);
              void 0 === c11[h11] && (c11[h11] = e11(n2(a11, b12 + 1, g11))), f11 = g11 + 1;
            } while (f11 < d11);
            return c11;
          }
          function k2(a11, b11, g11) {
            let i11 = "object" == typeof a11 ? a11 : { ...g11, name: a11, value: String(b11) }, j11 = ("object" == typeof b11 ? b11 : g11)?.encode || encodeURIComponent;
            if (!c10.test(i11.name)) throw TypeError(`argument name is invalid: ${i11.name}`);
            let k3 = i11.value ? j11(i11.value) : "";
            if (!d10.test(k3)) throw TypeError(`argument val is invalid: ${i11.value}`);
            let l3 = i11.name + "=" + k3;
            if (void 0 !== i11.maxAge) {
              if (!Number.isInteger(i11.maxAge)) throw TypeError(`option maxAge is invalid: ${i11.maxAge}`);
              l3 += "; Max-Age=" + i11.maxAge;
            }
            if (i11.domain) {
              if (!e10.test(i11.domain)) throw TypeError(`option domain is invalid: ${i11.domain}`);
              l3 += "; Domain=" + i11.domain;
            }
            if (i11.path) {
              if (!f10.test(i11.path)) throw TypeError(`option path is invalid: ${i11.path}`);
              l3 += "; Path=" + i11.path;
            }
            if (i11.expires) {
              var m3;
              if (m3 = i11.expires, "[object Date]" !== h10.call(m3) || !Number.isFinite(i11.expires.valueOf())) throw TypeError(`option expires is invalid: ${i11.expires}`);
              l3 += "; Expires=" + i11.expires.toUTCString();
            }
            if (i11.httpOnly && (l3 += "; HttpOnly"), i11.secure && (l3 += "; Secure"), i11.partitioned && (l3 += "; Partitioned"), i11.priority) switch ("string" == typeof i11.priority ? i11.priority.toLowerCase() : void 0) {
              case "low":
                l3 += "; Priority=Low";
                break;
              case "medium":
                l3 += "; Priority=Medium";
                break;
              case "high":
                l3 += "; Priority=High";
                break;
              default:
                throw TypeError(`option priority is invalid: ${i11.priority}`);
            }
            if (i11.sameSite) switch ("string" == typeof i11.sameSite ? i11.sameSite.toLowerCase() : i11.sameSite) {
              case true:
              case "strict":
                l3 += "; SameSite=Strict";
                break;
              case "lax":
                l3 += "; SameSite=Lax";
                break;
              case "none":
                l3 += "; SameSite=None";
                break;
              default:
                throw TypeError(`option sameSite is invalid: ${i11.sameSite}`);
            }
            return l3;
          }
          function l2(a11, b11, c11) {
            let d11 = a11.indexOf(";", b11);
            return -1 === d11 ? c11 : d11;
          }
          function m2(a11, b11, c11) {
            let d11 = a11.indexOf("=", b11);
            return d11 < c11 ? d11 : -1;
          }
          function n2(a11, b11, c11) {
            let d11 = b11, e11 = c11;
            do {
              let b12 = a11.charCodeAt(d11);
              if (32 !== b12 && 9 !== b12) break;
            } while (++d11 < e11);
            for (; e11 > d11; ) {
              let b12 = a11.charCodeAt(e11 - 1);
              if (32 !== b12 && 9 !== b12) break;
              e11--;
            }
            return a11.slice(d11, e11);
          }
          function o2(a11) {
            if (-1 === a11.indexOf("%")) return a11;
            try {
              return decodeURIComponent(a11);
            } catch (b11) {
              return a11;
            }
          }
        } }, function() {
          return g || (0, f[dy(f)[0]])((g = { exports: {} }).exports, g), g.exports;
        }), d_ = "https://api.clerk.com", d0 = "@clerk/backend@3.37.0", d1 = "2026-05-12", d2 = { Session: "__session", Refresh: "__refresh", ClientUat: "__client_uat", Handshake: "__clerk_handshake", DevBrowser: "__clerk_db_jwt", RedirectCount: "__clerk_redirect_count", HandshakeNonce: "__clerk_handshake_nonce" }, d3 = { ClerkSynced: "__clerk_synced", SuffixedCookies: "suffixed_cookies", ClerkRedirectUrl: "__clerk_redirect_url", DevBrowser: d2.DevBrowser, Handshake: d2.Handshake, HandshakeHelp: "__clerk_help", LegacyDevBrowser: "__dev_session", HandshakeReason: "__clerk_hs_reason", HandshakeNonce: d2.HandshakeNonce, HandshakeFormat: "format", Session: "__session" }, d4 = { NeedsSync: "false", Completed: "true" }, d5 = "accept", d6 = "x-clerk-auth-message", d7 = "authorization", d8 = "x-clerk-auth-reason", d9 = "x-clerk-auth-signature", ea = "x-clerk-auth-status", eb = "x-clerk-auth-token", ec = "cache-control", ed = "x-clerk-redirect-to", ee = "x-clerk-request-data", ef = "x-clerk-clerk-url", eg = "cloudfront-forwarded-proto", eh = "content-type", ei = "content-security-policy", ej = "content-security-policy-report-only", ek = "x-clerk-debug", el = "x-forwarded-host", em = "x-forwarded-proto", en = "host", eo = "location", ep = "x-nonce", eq = "origin", er = "referer", es = "sec-fetch-dest", et = "user-agent", eu = "reporting-endpoints", ev = "application/json", ew = (a10, b10, c10, d10, e10) => {
          if ("" === a10) return ex(b10.toString(), c10?.toString());
          let f10 = new URL(a10), g10 = c10 ? new URL(c10, f10) : void 0, h10 = new URL(b10, f10), i10 = `${f10.hostname}:${f10.port}` != `${h10.hostname}:${h10.port}`;
          return g10 && (i10 && e10 && g10.searchParams.set(d3.ClerkSynced, d4.NeedsSync), h10.searchParams.set("redirect_url", g10.toString())), i10 && d10 && h10.searchParams.set(d3.DevBrowser, d10), h10.toString();
        }, ex = (a10, b10) => {
          let c10;
          if (a10.startsWith("http")) c10 = new URL(a10);
          else {
            if (!b10 || !b10.startsWith("http")) throw Error("destination url or return back url should be an absolute path url!");
            let d10 = new URL(b10);
            c10 = new URL(a10, d10.origin);
          }
          return b10 && c10.searchParams.set("redirect_url", b10), c10.toString();
        };
        function ey(a10, b10) {
          return Object.keys(a10).reduce((a11, c10) => ({ ...a11, [c10]: b10[c10] || a11[c10] }), { ...a10 });
        }
        function ez(a10) {
          if (!a10 || "string" != typeof a10) throw Error("Missing Clerk Secret Key. Go to https://dashboard.clerk.com and get your key for your instance.");
        }
        var eA = { SessionToken: "session_token", ApiKey: "api_key", M2MToken: "m2m_token", OAuthToken: "oauth_token" }, eB = class {
          constructor(a10, b10, c10) {
            this.cookieSuffix = a10, this.clerkRequest = b10, this.originalFrontendApi = "";
            let d10 = (function({ publishableKey: a11, hasDomain: b11 = false, hasProxyUrl: c11 = false, environment: d11 = dN() }) {
              if (c11 || b11 || !cI(a11) || dO(d11) || "production" !== d11.VERCEL_TARGET_ENV) return "";
              let e10 = d11.VERCEL_PROJECT_PRODUCTION_URL;
              return e10 && dM((function(a12) {
                if (a12.startsWith("http://") || a12.startsWith("https://")) try {
                  return new URL(a12).hostname;
                } catch {
                  return "";
                }
                return a12.split("/")[0] || "";
              })(e10)) ? "/__clerk" : "";
            })({ publishableKey: c10.publishableKey ?? "", hasProxyUrl: !!c10.proxyUrl, hasDomain: !!c10.domain });
            d10 && (c10 = { ...c10, proxyUrl: `${b10.clerkUrl.origin}${d10}` }), c10.acceptsToken === eA.M2MToken || c10.acceptsToken === eA.ApiKey ? this.initHeaderValues() : (this.initPublishableKeyValues(c10), this.initHeaderValues(), this.initCookieValues(), this.initHandshakeValues()), Object.assign(this, c10), this.clerkUrl = this.clerkRequest.clerkUrl, this.proxyUrl?.startsWith("/") && (this.proxyUrl = `${this.clerkUrl.origin}${this.proxyUrl}`);
          }
          get sessionToken() {
            return this.sessionTokenInCookie || this.tokenInHeader;
          }
          usesSuffixedCookies() {
            let a10 = this.getSuffixedCookie(d2.ClientUat), b10 = this.getCookie(d2.ClientUat), c10 = this.getSuffixedCookie(d2.Session) || "", d10 = this.getCookie(d2.Session) || "";
            if (d10 && !this.tokenHasIssuer(d10)) return false;
            if (d10 && !this.tokenBelongsToInstance(d10)) return true;
            if (!a10 && !c10) return false;
            let { data: e10 } = dt(d10), f10 = e10?.payload.iat || 0, { data: g10 } = dt(c10), h10 = g10?.payload.iat || 0;
            if ("0" !== a10 && "0" !== b10 && f10 > h10 || "0" === a10 && "0" !== b10) return false;
            if ("production" !== this.instanceType) {
              let c11 = this.sessionExpired(g10);
              if ("0" !== a10 && "0" === b10 && c11) return false;
            }
            return !!a10 || !c10;
          }
          isCrossOriginReferrer() {
            if (!this.referrer || !this.clerkUrl.origin) return false;
            try {
              return new URL(this.referrer).origin !== this.clerkUrl.origin;
            } catch {
              return false;
            }
          }
          isKnownClerkReferrer() {
            if (!this.referrer) return false;
            try {
              let a10 = new URL(this.referrer), b10 = a10.hostname;
              if (this.frontendApi) {
                let a11 = this.frontendApi.startsWith("http") ? new URL(this.frontendApi).hostname : this.frontendApi;
                if (b10 === a11) return true;
              }
              if ("production" !== this.instanceType && (cr.some((a11) => b10.startsWith("accounts.") && b10.endsWith(a11)) || cs.some((a11) => b10.endsWith(a11) && !b10.endsWith(".clerk" + a11)))) return true;
              let c10 = dF(this.frontendApi);
              if (c10) {
                let b11 = new URL(c10).origin;
                if (a10.origin === b11) return true;
              }
              return false;
            } catch {
              return false;
            }
          }
          initPublishableKeyValues(a10) {
            cG(a10.publishableKey, { fatal: true }), this.publishableKey = a10.publishableKey;
            let b10 = a10.proxyUrl;
            b10?.startsWith("/") && (b10 = `${this.clerkRequest.clerkUrl.origin}${b10}`);
            let c10 = cG(this.publishableKey, { fatal: true, domain: a10.domain, isSatellite: a10.isSatellite });
            this.originalFrontendApi = c10.frontendApi;
            let d10 = cG(this.publishableKey, { fatal: true, proxyUrl: b10, domain: a10.domain, isSatellite: a10.isSatellite });
            this.instanceType = d10.instanceType, this.frontendApi = d10.frontendApi;
          }
          initHeaderValues() {
            this.method = this.clerkRequest.method, this.tokenInHeader = this.parseAuthorizationHeader(this.getHeader(d7)), this.origin = this.getHeader(eq), this.host = this.getHeader(en), this.forwardedHost = this.getHeader(el), this.forwardedProto = this.getHeader(eg) || this.getHeader(em), this.referrer = this.getHeader(er), this.secFetchDest = this.getHeader(es), this.accept = this.getHeader(d5);
          }
          initCookieValues() {
            this.sessionTokenInCookie = this.getSuffixedOrUnSuffixedCookie(d2.Session), this.refreshTokenInCookie = this.getSuffixedCookie(d2.Refresh), this.clientUat = Number.parseInt(this.getSuffixedOrUnSuffixedCookie(d2.ClientUat) || "") || 0;
          }
          initHandshakeValues() {
            this.devBrowserToken = this.getQueryParam(d3.DevBrowser) || this.getSuffixedOrUnSuffixedCookie(d2.DevBrowser), this.handshakeToken = this.getQueryParam(d3.Handshake) || this.getCookie(d2.Handshake), this.handshakeRedirectLoopCounter = Number(this.getCookie(d2.RedirectCount)) || 0, this.handshakeNonce = this.getQueryParam(d3.HandshakeNonce) || this.getCookie(d2.HandshakeNonce);
          }
          getQueryParam(a10) {
            return this.clerkRequest.clerkUrl.searchParams.get(a10);
          }
          getHeader(a10) {
            return this.clerkRequest.headers.get(a10) || void 0;
          }
          getCookie(a10) {
            return this.clerkRequest.cookies.get(a10) || void 0;
          }
          getSuffixedCookie(a10) {
            let b10;
            return this.getCookie((b10 = this.cookieSuffix, `${a10}_${b10}`)) || void 0;
          }
          getSuffixedOrUnSuffixedCookie(a10) {
            return this.usesSuffixedCookies() ? this.getSuffixedCookie(a10) : this.getCookie(a10);
          }
          parseAuthorizationHeader(a10) {
            if (!a10) return;
            let [b10, c10] = a10.split(" ", 2);
            return c10 ? "Bearer" === b10 ? c10 : void 0 : b10;
          }
          tokenHasIssuer(a10) {
            let { data: b10, errors: c10 } = dt(a10);
            return !c10 && !!b10.payload.iss;
          }
          tokenBelongsToInstance(a10) {
            if (!a10) return false;
            let { data: b10, errors: c10 } = dt(a10);
            if (c10 || "string" != typeof b10.payload.iss) return false;
            let d10 = b10.payload.iss.replace(/https?:\/\//gi, "");
            return this.originalFrontendApi === d10;
          }
          sessionExpired(a10) {
            return !!a10 && a10?.payload.exp <= (Date.now() / 1e3 | 0);
          }
        }, eC = RegExp("(?<!:)/{1,}", "g");
        function eD(...a10) {
          let b10 = a10.filter((a11) => a11).join("/").replace(eC, "/");
          for (let a11 of b10.split("/")) if ((function(a12) {
            let b11 = a12;
            for (let c10 = 0; c10 <= 10; c10++) {
              if (b11.split(/[/\\]/).some((a13) => "." === a13 || ".." === a13)) return true;
              if (10 === c10) throw Error(`joinPaths: too many layers of encoding in ${a12}`);
              try {
                let a13 = decodeURIComponent(b11);
                if (a13 === b11) break;
                b11 = a13;
              } catch {
                break;
              }
            }
            return false;
          })(a11)) throw Error(`joinPaths: "." and ".." path segments are not allowed (received "${b10}")`);
          return b10;
        }
        var eE = class {
          constructor(a10) {
            this.request = a10;
          }
          requireId(a10) {
            if (!a10) throw Error("A valid resource ID is required.");
          }
        }, eF = "/actor_tokens", eG = class extends eE {
          async create(a10) {
            return this.request({ method: "POST", path: eF, bodyParams: a10 });
          }
          async revoke(a10) {
            return this.requireId(a10), this.request({ method: "POST", path: eD(eF, a10, "revoke") });
          }
        }, eH = "/agents/tasks", eI = class extends eE {
          async create(a10) {
            return this.request({ method: "POST", path: eH, bodyParams: a10, options: { deepSnakecaseBodyParamKeys: true } });
          }
          async revoke(a10) {
            return this.requireId(a10), this.request({ method: "POST", path: eD(eH, a10, "revoke") });
          }
        }, eJ = "/accountless_applications", eK = class extends eE {
          async createAccountlessApplication(a10) {
            let b10 = a10?.requestHeaders ? Object.fromEntries(a10.requestHeaders.entries()) : void 0;
            return this.request({ method: "POST", path: eJ, headerParams: b10, queryParams: { source: a10?.source } });
          }
          async completeAccountlessApplicationOnboarding(a10) {
            let b10 = a10?.requestHeaders ? Object.fromEntries(a10.requestHeaders.entries()) : void 0;
            return this.request({ method: "POST", path: eD(eJ, "complete"), headerParams: b10, queryParams: { source: a10?.source } });
          }
        }, eL = "/allowlist_identifiers", eM = class extends eE {
          async getAllowlistIdentifierList(a10 = {}) {
            return this.request({ method: "GET", path: eL, queryParams: { ...a10, paginated: true } });
          }
          async createAllowlistIdentifier(a10) {
            return this.request({ method: "POST", path: eL, bodyParams: a10 });
          }
          async deleteAllowlistIdentifier(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(eL, a10) });
          }
        }, eN = "/api_keys", eO = class extends eE {
          async list(a10) {
            return this.request({ method: "GET", path: eN, queryParams: a10 });
          }
          async create(a10) {
            return this.request({ method: "POST", path: eN, bodyParams: a10 });
          }
          async get(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: eD(eN, a10) });
          }
          async update(a10) {
            let { apiKeyId: b10, ...c10 } = a10;
            return this.requireId(b10), this.request({ method: "PATCH", path: eD(eN, b10), bodyParams: c10 });
          }
          async delete(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(eN, a10) });
          }
          async revoke(a10) {
            let { apiKeyId: b10, revocationReason: c10 = null } = a10;
            return this.requireId(b10), this.request({ method: "POST", path: eD(eN, b10, "revoke"), bodyParams: { revocationReason: c10 } });
          }
          async getSecret(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: eD(eN, a10, "secret") });
          }
          async verify(a10) {
            return this.request({ method: "POST", path: eD(eN, "verify"), bodyParams: { secret: a10 } });
          }
        }, eP = class extends eE {
          async changeDomain(a10) {
            return this.request({ method: "POST", path: eD("/beta_features", "change_domain"), bodyParams: a10 });
          }
        }, eQ = "/blocklist_identifiers", eR = class extends eE {
          async getBlocklistIdentifierList(a10 = {}) {
            return this.request({ method: "GET", path: eQ, queryParams: a10 });
          }
          async createBlocklistIdentifier(a10) {
            return this.request({ method: "POST", path: eQ, bodyParams: a10 });
          }
          async deleteBlocklistIdentifier(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(eQ, a10) });
          }
        }, eS = "/clients", eT = class extends eE {
          async getClientList(a10 = {}) {
            return this.request({ method: "GET", path: eS, queryParams: { ...a10, paginated: true } });
          }
          async getClient(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: eD(eS, a10) });
          }
          verifyClient(a10) {
            return this.request({ method: "POST", path: eD(eS, "verify"), bodyParams: { token: a10 } });
          }
          async getHandshakePayload(a10) {
            return this.request({ method: "GET", path: eD(eS, "handshake_payload"), queryParams: a10 });
          }
        }, eU = "/domains", eV = class extends eE {
          async list() {
            return this.request({ method: "GET", path: eU });
          }
          async add(a10) {
            return this.request({ method: "POST", path: eU, bodyParams: a10 });
          }
          async update(a10) {
            let { domainId: b10, ...c10 } = a10;
            return this.requireId(b10), this.request({ method: "PATCH", path: eD(eU, b10), bodyParams: c10 });
          }
          async delete(a10) {
            return this.deleteDomain(a10);
          }
          async deleteDomain(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(eU, a10) });
          }
        }, eW = "/email_addresses", eX = class extends eE {
          async getEmailAddress(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: eD(eW, a10) });
          }
          async createEmailAddress(a10) {
            return this.request({ method: "POST", path: eW, bodyParams: a10 });
          }
          async updateEmailAddress(a10, b10 = {}) {
            return this.requireId(a10), this.request({ method: "PATCH", path: eD(eW, a10), bodyParams: b10 });
          }
          async deleteEmailAddress(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(eW, a10) });
          }
        }, eY = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2, l2, m2) {
            this.id = a11, this.fromEmailName = b10, this.emailAddressId = c10, this.toEmailAddress = d10, this.subject = e10, this.body = f10, this.bodyPlain = g10, this.status = h10, this.slug = i10, this.data = j10, this.deliveredByClerk = k2, this.userId = l2, this.suppressionReason = m2;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.from_email_name, b10.email_address_id, b10.to_email_address, b10.subject, b10.body, b10.body_plain, b10.status, b10.slug, b10.data, b10.delivered_by_clerk, b10.user_id, b10.suppression_reason);
          }
        }, eZ = "/email", e$ = /^[a-zA-Z0-9_-]{1,255}$/;
        function e_(a10) {
          if (void 0 !== a10 && ("string" != typeof a10 || !e$.test(a10))) throw Error("Idempotency key must contain only ASCII letters, digits, underscores, and hyphens and cannot exceed 255 characters.");
        }
        function e0(a10) {
          let { to: b10, replyTo: c10, ...d10 } = a10, { userId: e10, ...f10 } = b10;
          return { ...d10, to: { ...f10, ...void 0 !== e10 ? { user_id: e10 } : {} }, ...void 0 !== c10 ? { reply_to: c10 } : {} };
        }
        var e1 = class extends eE {
          async create(a10, b10 = {}) {
            let { idempotencyKey: c10 } = b10;
            return e_(c10), this.request({ method: "POST", path: eZ, bodyParams: e0(a10), ...void 0 !== c10 ? { headerParams: { "Idempotency-Key": c10 } } : {} });
          }
          async createBatch(a10) {
            if (a10.length < 1 || a10.length > 100) throw Error("A batch must contain between 1 and 100 messages.");
            for (let b10 of a10) e_(b10.idempotencyKey);
            return (await this.request({ method: "POST", path: `${eZ}/batch`, bodyParams: { messages: a10.map(({ idempotencyKey: a11, ...b10 }) => ({ ...e0(b10), ...void 0 !== a11 ? { idempotency_key: a11 } : {} })) } })).map((a11) => a11.email ? { index: a11.index, email: eY.fromJSON(a11.email), statusCode: a11.status_code } : { index: a11.index, errors: (a11.errors || []).map(cQ), statusCode: a11.status_code, retryAfterSeconds: a11.retry_after_seconds });
          }
          async get(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: `${eZ}/${a10}` });
          }
        }, e2 = "/enterprise_connections", e3 = class extends eE {
          async createEnterpriseConnection(a10) {
            return this.request({ method: "POST", path: e2, bodyParams: a10, options: { deepSnakecaseBodyParamKeys: true } });
          }
          async updateEnterpriseConnection(a10, b10) {
            return this.requireId(a10), this.request({ method: "PATCH", path: eD(e2, a10), bodyParams: b10, options: { deepSnakecaseBodyParamKeys: true } });
          }
          async getEnterpriseConnectionList(a10 = {}) {
            return this.request({ method: "GET", path: e2, queryParams: a10 });
          }
          async getEnterpriseConnection(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: eD(e2, a10) });
          }
          async deleteEnterpriseConnection(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(e2, a10) });
          }
        }, e4 = class extends eE {
          async verify(a10, b10 = {}) {
            let c10 = await this.request({ method: "POST", path: eD("/oauth_applications/access_tokens", "verify"), bodyParams: { access_token: a10 } });
            return dn(c10.aud, b10.audience), c10;
          }
        }, e5 = "/instance", e6 = class extends eE {
          async get() {
            return this.request({ method: "GET", path: e5 });
          }
          async update(a10) {
            return this.request({ method: "PATCH", path: e5, bodyParams: a10 });
          }
          async updateRestrictions(a10) {
            return this.request({ method: "PATCH", path: eD(e5, "restrictions"), bodyParams: a10 });
          }
          async getOrganizationSettings() {
            return this.request({ method: "GET", path: eD(e5, "organization_settings") });
          }
          async updateOrganizationSettings(a10) {
            return this.request({ method: "PATCH", path: eD(e5, "organization_settings"), bodyParams: a10 });
          }
        }, e7 = "/invitations", e8 = class extends eE {
          async getInvitationList(a10 = {}) {
            return this.request({ method: "GET", path: e7, queryParams: { ...a10, paginated: true } });
          }
          async createInvitation(a10) {
            return this.request({ method: "POST", path: e7, bodyParams: a10 });
          }
          async createInvitationBulk(a10) {
            return this.request({ method: "POST", path: eD(e7, "bulk"), bodyParams: a10 });
          }
          async revokeInvitation(a10) {
            return this.requireId(a10), this.request({ method: "POST", path: eD(e7, a10, "revoke") });
          }
          async deleteInvitation(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(e7, a10) });
          }
        }, e9 = "/machines", fa = class extends eE {
          async get(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: eD(e9, a10) });
          }
          async list(a10 = {}) {
            return this.request({ method: "GET", path: e9, queryParams: a10 });
          }
          async create(a10) {
            return this.request({ method: "POST", path: e9, bodyParams: a10 });
          }
          async update(a10) {
            let { machineId: b10, ...c10 } = a10;
            return this.requireId(b10), this.request({ method: "PATCH", path: eD(e9, b10), bodyParams: c10 });
          }
          async delete(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(e9, a10) });
          }
          async getSecretKey(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: eD(e9, a10, "secret_key") });
          }
          async rotateSecretKey(a10) {
            let { machineId: b10, previousTokenTtl: c10 } = a10;
            return this.requireId(b10), this.request({ method: "POST", path: eD(e9, b10, "secret_key", "rotate"), bodyParams: { previousTokenTtl: c10 } });
          }
          async createScope(a10, b10) {
            return this.requireId(a10), this.request({ method: "POST", path: eD(e9, a10, "scopes"), bodyParams: { toMachineId: b10 } });
          }
          async deleteScope(a10, b10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(e9, a10, "scopes", b10) });
          }
        };
        function fb(a10, b10) {
          if ("object" != typeof a10 || null === a10) return;
          let { iss: c10, sub: d10, act: e10 } = a10;
          if ("string" != typeof d10) return;
          let f10 = b10 > 0 ? fb(e10, b10 - 1) : void 0;
          return { ..."string" == typeof c10 ? { iss: c10 } : {}, sub: d10, ...f10 ? { act: f10 } : {} };
        }
        function fc(a10) {
          return "string" == typeof a10 && "" !== a10 ? a10 : void 0;
        }
        function fd(a10) {
          if (!Array.isArray(a10)) return;
          let b10 = [];
          for (let c10 of a10) {
            if ("object" != typeof c10 || null === c10) return;
            let { id: a11, name: d10 } = c10;
            if ("string" != typeof a11 || "" === a11 || "string" != typeof d10) return;
            b10.push({ id: a11, name: d10 });
          }
          return b10.length > 0 ? b10 : void 0;
        }
        var fe = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2, l2, m2, n2, o2) {
            this.id = a11, this.clientId = b10, this.type = c10, this.subject = d10, this.scopes = e10, this.revoked = f10, this.revocationReason = g10, this.expired = h10, this.expiration = i10, this.createdAt = j10, this.updatedAt = k2, this.aud = l2, this.act = m2, this.orgId = n2, this.grantedOrgs = o2;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.client_id, b10.type, b10.subject, b10.scopes, b10.revoked, b10.revocation_reason, b10.expired, b10.expiration, b10.created_at, b10.updated_at, b10.aud, fb(b10.act, 1), fc(b10.org_id), fd(b10.granted_orgs));
          }
          static fromJwtPayload(b10, c10 = 5e3) {
            return new a10(b10.jti ?? "", b10.client_id ?? "", "oauth_token", b10.sub, b10.scp ?? b10.scope?.split(" ") ?? [], false, null, 1e3 * b10.exp <= Date.now() - c10, 1e3 * b10.exp, 1e3 * b10.iat, 1e3 * b10.iat, void 0 === b10.aud ? void 0 : [b10.aud].flat(), fb(b10.act, 1), fc(b10.org_id), fd(b10.granted_orgs));
          }
        }, ff = /* @__PURE__ */ new Set(["iss", "sub", "exp", "nbf", "iat", "jti"]), fg = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2) {
            this.id = a11, this.subject = b10, this.scopes = c10, this.claims = d10, this.revoked = e10, this.revocationReason = f10, this.expired = g10, this.expiration = h10, this.createdAt = i10, this.updatedAt = j10, this.token = k2;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.subject, b10.scopes, b10.claims, b10.revoked, b10.revocation_reason, b10.expired, b10.expiration, b10.created_at, b10.updated_at, b10.token);
          }
          static fromJwtPayload(b10, c10 = 5e3) {
            return new a10(b10.jti ?? "", b10.sub, b10.scopes?.split(" ") ?? b10.aud ?? [], (function(a11) {
              let b11 = {};
              for (let c11 of Object.keys(a11)) ff.has(c11) || (b11[c11] = a11[c11]);
              return Object.keys(b11).length > 0 ? b11 : null;
            })(b10), false, null, 1e3 * b10.exp <= Date.now() - c10, 1e3 * b10.exp, 1e3 * b10.iat, 1e3 * b10.iat);
          }
        };
        function fh(a10) {
          return "cl_B7d4PD111AAA" !== a10;
        }
        function fi(a10) {
          let { data: b10, errors: c10 } = dt(a10);
          return !c10 && fh(b10?.header?.cat);
        }
        var fj = /* @__PURE__ */ new Map();
        function fk() {
          return /* @__PURE__ */ Object.create(null);
        }
        async function fl(a10) {
          let { pem: b10, ...c10 } = a10;
          return b10 ? b10.replace("-----BEGIN PUBLIC KEY-----", "").replace("-----END PUBLIC KEY-----", "").replace(/\\r|\\n|\s/g, "").replace(/-/g, "+").replace(/_/g, "/").replace(/[^A-Za-z0-9+/=]/g, "") : (async function(a11) {
            let { secretKey: b11, apiUrl: c11 = d_, apiVersion: d10 = "v1", kid: e10, skipJwksCache: f10 } = a11, g10 = (function(a12) {
              let b12 = fj.get(a12);
              if (!b12) {
                for (let [a13, b13] of fj) fm(b13) && fj.delete(a13);
                b12 = { keys: fk(), lastUpdatedAt: 0 }, fj.set(a12, b12);
              }
              return b12;
            })(`${c11}|${d10}|${b11 ?? ""}`);
            if (f10 || fm(g10) || !g10.keys[e10]) {
              if (!b11) throw new c7({ action: c4, message: "Failed to load JWKS from Clerk Backend or Frontend API.", reason: c1 });
              g10.refresh ?? (g10.refresh = (async function(a12, b12, c12, d11) {
                let { keys: e11 } = await (async (a13, b13 = {}) => {
                  var c13;
                  let d12, e12 = 0, { shouldRetry: f12, initialDelay: g11, maxDelayBetweenRetries: h11, factor: i10, retryImmediately: j10, jitter: k2, onBeforeRetry: l2 } = { ...cK, ...b13 }, m2 = (c13 = { initialDelay: g11, maxDelayBetweenRetries: h11, factor: i10, jitter: k2 }, d12 = 0, async () => {
                    let a14;
                    await cL((a14 = cM(a14 = c13.initialDelay * Math.pow(c13.factor, d12), c13.jitter), Math.min(c13.maxDelayBetweenRetries || a14, a14))), d12++;
                  });
                  for (; ; ) try {
                    return await a13();
                  } catch (a14) {
                    if (!f12(a14, ++e12)) throw a14;
                    l2 && await l2(e12), j10 && 1 === e12 ? await cL(cM(100, k2)) : await m2();
                  }
                })(() => (async function(a13, b13, c13) {
                  if (!b13) throw new c7({ action: "Set the CLERK_SECRET_KEY environment variable.", message: "Missing Clerk Secret Key or API Key. Go to https://dashboard.clerk.com and get your key for your instance.", reason: c1 });
                  let d12 = new URL(a13);
                  d12.pathname = eD(d12.pathname, c13, "/jwks");
                  let e12 = await df.fetch(d12.href, { headers: { Authorization: `Bearer ${b13}`, "Clerk-API-Version": d1, "Content-Type": "application/json", "User-Agent": d0 } });
                  if (!e12.ok) {
                    let a14 = await e12.json(), b14 = fn(a14?.errors, "clerk_key_invalid");
                    if (b14) throw new c7({ action: c4, message: b14.message, reason: "secret-key-invalid" });
                    throw new c7({ action: c4, message: `Error loading Clerk JWKS from ${d12.href} with code=${e12.status}`, reason: c1 });
                  }
                  return e12.json();
                })(b12, c12, d11));
                if (!e11 || !e11.length) throw new c7({ action: c4, message: "The JWKS endpoint did not contain any signing keys. Contact support@clerk.com.", reason: c1 });
                let f11 = fk();
                for (let a13 of e11) a13.kid && (f11[a13.kid] = a13);
                a12.keys = f11, a12.lastUpdatedAt = Date.now();
              })(g10, c11, b11, d10).finally(() => {
                g10.refresh = void 0;
              })), await g10.refresh;
            }
            let h10 = g10.keys[e10];
            if (!h10) throw new c7({ action: `Go to your Dashboard and validate your secret and public keys are correct. ${c4} if the issue persists.`, message: `Unable to find a signing key in JWKS that matches the kid='${e10}' of the provided session token. Please make sure that the __session cookie or the HTTP authorization header contain a Clerk-generated session JWT.`, reason: c3 });
            return h10;
          })(c10);
        }
        function fm(a10) {
          let b10 = Date.now() - a10.lastUpdatedAt >= 3e5;
          return b10 && (a10.keys = fk()), b10;
        }
        var fn = (a10, b10) => a10 ? a10.find((a11) => a11.code === b10) : null, fo = "mch_", fp = "oat_", fq = ["mt_", fp, "ak_"], fr = /^[a-zA-Z0-9\-_]+\.[a-zA-Z0-9\-_]+\.[a-zA-Z0-9\-_]+$/;
        function fs(a10) {
          return fr.test(a10);
        }
        var ft = ["at+jwt", "application/at+jwt"];
        function fu(a10) {
          if (!fs(a10)) return false;
          try {
            let { data: b10, errors: c10 } = dt(a10);
            return !c10 && !!b10 && ft.includes(b10.header.typ);
          } catch {
            return false;
          }
        }
        function fv(a10) {
          if (!fs(a10)) return false;
          try {
            let { data: b10, errors: c10 } = dt(a10);
            return !c10 && !!b10 && "string" == typeof b10.payload.sub && b10.payload.sub.startsWith(fo);
          } catch {
            return false;
          }
        }
        function fw(a10) {
          return fq.some((b10) => a10.startsWith(b10)) || fu(a10) || fv(a10);
        }
        function fx(a10) {
          if (a10.startsWith("mt_") || fv(a10)) return eA.M2MToken;
          if (a10.startsWith(fp) || fu(a10)) return eA.OAuthToken;
          if (a10.startsWith("ak_")) return eA.ApiKey;
          throw Error("Unknown machine token type");
        }
        var fy = (a10, b10) => !!a10 && ("any" === b10 || (Array.isArray(b10) ? b10 : [b10]).includes(a10)), fz = /* @__PURE__ */ new Set([eA.ApiKey, eA.M2MToken, eA.OAuthToken]);
        async function fA(a10, { kid: b10 }, c10, d10) {
          if (!c10.jwtKey && !c10.secretKey) return { error: new db({ action: c6, message: "Failed to resolve JWK during verification.", code: da }) };
          try {
            let e10 = await fl({ ...c10, kid: b10, pem: c10.jwtKey }), { data: f10, errors: g10 } = await du(a10, { key: e10, audience: c10.audience, clockSkewInMs: c10.clockSkewInMs, ...d10 ? { headerType: d10 } : {} });
            if (g10) return { error: new db({ code: da, message: g10[0].message }) };
            return { payload: f10 };
          } catch (a11) {
            return { error: new db({ code: da, message: a11.message }) };
          }
        }
        async function fB(a10, b10, c10) {
          let d10 = b10.header.cat;
          if (void 0 !== d10 && "cl_B7d4PD333AAA" !== d10) return { data: void 0, tokenType: eA.M2MToken, errors: [new db({ code: c8, message: "Invalid M2M JWT category." })] };
          let e10 = await fA(a10, b10.header, c10);
          return "error" in e10 ? { data: void 0, tokenType: eA.M2MToken, errors: [e10.error] } : { data: fg.fromJwtPayload(e10.payload, c10.clockSkewInMs), tokenType: eA.M2MToken, errors: void 0 };
        }
        var fC = "/m2m_tokens", fD = class extends eE {
          constructor(a10, b10 = {}) {
            let c10;
            super(a10), dD(this, js), dD(this, jr), dC(this, c10 = jr, "write to private field"), c10.set(this, b10);
          }
          async list(a10) {
            let { machineSecretKey: b10, ...c10 } = a10, d10 = dE(this, js, jt).call(this, { method: "GET", path: fC, queryParams: c10 }, b10);
            return this.request(d10);
          }
          async createToken(a10) {
            let { claims: b10 = null, machineSecretKey: c10, minRemainingTtlSeconds: d10, secondsUntilExpiration: e10 = null, tokenFormat: f10 = "opaque" } = a10 || {}, g10 = dE(this, js, jt).call(this, { method: "POST", path: fC, bodyParams: { secondsUntilExpiration: e10, claims: b10, minRemainingTtlSeconds: d10, tokenFormat: f10 } }, c10);
            return this.request(g10);
          }
          async revokeToken(a10) {
            let { m2mTokenId: b10, revocationReason: c10 = null, machineSecretKey: d10 } = a10;
            this.requireId(b10);
            let e10 = dE(this, js, jt).call(this, { method: "POST", path: eD(fC, b10, "revoke"), bodyParams: { revocationReason: c10 } }, d10);
            return this.request(e10);
          }
          async verify(a10) {
            let { token: b10, machineSecretKey: c10 } = a10;
            if (fv(b10)) return dE(this, js, ju).call(this, b10);
            let d10 = dE(this, js, jt).call(this, { method: "POST", path: eD(fC, "verify"), bodyParams: { token: b10 } }, c10);
            return this.request(d10);
          }
        };
        jr = /* @__PURE__ */ new WeakMap(), js = /* @__PURE__ */ new WeakSet(), jt = function(a10, b10) {
          return b10 ? { ...a10, headerParams: { ...a10.headerParams, Authorization: `Bearer ${b10}` } } : a10;
        }, ju = async function(a10) {
          let b10, c10;
          try {
            let { data: c11, errors: d11 } = dt(a10);
            if (d11) throw d11[0];
            b10 = c11;
          } catch (a11) {
            throw new db({ code: c8, message: a11.message });
          }
          let d10 = await fB(a10, b10, (dC(this, c10 = jr, "read from private field"), c10.get(this)));
          if (d10.errors) throw d10.errors[0];
          return d10.data;
        };
        var fE = class extends eE {
          async getJwks() {
            return this.request({ method: "GET", path: "/jwks" });
          }
        }, fF = "/jwt_templates", fG = class extends eE {
          async list(a10 = {}) {
            return this.request({ method: "GET", path: fF, queryParams: { ...a10, paginated: true } });
          }
          async get(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: eD(fF, a10) });
          }
          async create(a10) {
            return this.request({ method: "POST", path: fF, bodyParams: a10 });
          }
          async update(a10) {
            let { templateId: b10, ...c10 } = a10;
            return this.requireId(b10), this.request({ method: "PATCH", path: eD(fF, b10), bodyParams: c10 });
          }
          async delete(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(fF, a10) });
          }
        }, fH = "/organizations", fI = class extends eE {
          async getOrganizationList(a10) {
            return this.request({ method: "GET", path: fH, queryParams: a10 });
          }
          async createOrganization(a10) {
            return this.request({ method: "POST", path: fH, bodyParams: a10 });
          }
          async getOrganization(a10) {
            let { includeMembersCount: b10 } = a10, c10 = "organizationId" in a10 ? a10.organizationId : a10.slug;
            return this.requireId(c10), this.request({ method: "GET", path: eD(fH, c10), queryParams: { includeMembersCount: b10 } });
          }
          async updateOrganization(a10, b10) {
            this.requireId(a10);
            let { publicMetadata: c10, privateMetadata: d10, ...e10 } = b10, f10 = void 0 !== c10 || void 0 !== d10, g10 = Object.keys(e10).length > 0;
            return (f10 && cq("updateOrganization(organizationId, { publicMetadata | privateMetadata })", "Use updateOrganizationMetadata for partial updates (merge) or replaceOrganizationMetadata for full replacement."), f10) ? (g10 && await this.request({ method: "PATCH", path: eD(fH, a10), bodyParams: e10 }), this.request({ method: "PUT", path: eD(fH, a10, "metadata"), bodyParams: { publicMetadata: c10, privateMetadata: d10 } })) : this.request({ method: "PATCH", path: eD(fH, a10), bodyParams: e10 });
          }
          async updateOrganizationLogo(a10, b10) {
            this.requireId(a10);
            let c10 = new df.FormData();
            return c10.append("file", b10?.file), b10?.uploaderUserId && c10.append("uploader_user_id", b10?.uploaderUserId), this.request({ method: "PUT", path: eD(fH, a10, "logo"), formData: c10 });
          }
          async deleteOrganizationLogo(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(fH, a10, "logo") });
          }
          async updateOrganizationMetadata(a10, b10) {
            return this.requireId(a10), this.request({ method: "PATCH", path: eD(fH, a10, "metadata"), bodyParams: b10 });
          }
          async replaceOrganizationMetadata(a10, b10) {
            return this.requireId(a10), this.request({ method: "PUT", path: eD(fH, a10, "metadata"), bodyParams: b10 });
          }
          async deleteOrganization(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(fH, a10) });
          }
          async getOrganizationMembershipList(a10) {
            let { organizationId: b10, ...c10 } = a10;
            return this.requireId(b10), this.request({ method: "GET", path: eD(fH, b10, "memberships"), queryParams: c10 });
          }
          async getInstanceOrganizationMembershipList(a10) {
            return this.request({ method: "GET", path: "/organization_memberships", queryParams: a10 });
          }
          async createOrganizationMembership(a10) {
            let { organizationId: b10, ...c10 } = a10;
            return this.requireId(b10), this.request({ method: "POST", path: eD(fH, b10, "memberships"), bodyParams: c10 });
          }
          async updateOrganizationMembership(a10) {
            let { organizationId: b10, userId: c10, ...d10 } = a10;
            return this.requireId(b10), this.request({ method: "PATCH", path: eD(fH, b10, "memberships", c10), bodyParams: d10 });
          }
          async updateOrganizationMembershipMetadata(a10) {
            let { organizationId: b10, userId: c10, ...d10 } = a10;
            return this.request({ method: "PATCH", path: eD(fH, b10, "memberships", c10, "metadata"), bodyParams: d10 });
          }
          async deleteOrganizationMembership(a10) {
            let { organizationId: b10, userId: c10 } = a10;
            return this.requireId(b10), this.request({ method: "DELETE", path: eD(fH, b10, "memberships", c10) });
          }
          async getOrganizationInvitationList(a10) {
            let { organizationId: b10, ...c10 } = a10;
            return this.requireId(b10), this.request({ method: "GET", path: eD(fH, b10, "invitations"), queryParams: c10 });
          }
          async createOrganizationInvitation(a10) {
            let { organizationId: b10, ...c10 } = a10;
            return this.requireId(b10), this.request({ method: "POST", path: eD(fH, b10, "invitations"), bodyParams: c10 });
          }
          async createOrganizationInvitationBulk(a10, b10) {
            return this.requireId(a10), this.request({ method: "POST", path: eD(fH, a10, "invitations", "bulk"), bodyParams: b10 });
          }
          async getOrganizationInvitation(a10) {
            let { organizationId: b10, invitationId: c10 } = a10;
            return this.requireId(b10), this.requireId(c10), this.request({ method: "GET", path: eD(fH, b10, "invitations", c10) });
          }
          async revokeOrganizationInvitation(a10) {
            let { organizationId: b10, invitationId: c10, ...d10 } = a10;
            return this.requireId(b10), this.request({ method: "POST", path: eD(fH, b10, "invitations", c10, "revoke"), bodyParams: d10 });
          }
          async getOrganizationDomainList(a10) {
            let { organizationId: b10, ...c10 } = a10;
            return this.requireId(b10), this.request({ method: "GET", path: eD(fH, b10, "domains"), queryParams: c10 });
          }
          async createOrganizationDomain(a10) {
            let { organizationId: b10, ...c10 } = a10;
            return this.requireId(b10), this.request({ method: "POST", path: eD(fH, b10, "domains"), bodyParams: { ...c10, verified: c10.verified ?? true } });
          }
          async updateOrganizationDomain(a10) {
            let { organizationId: b10, domainId: c10, ...d10 } = a10;
            return this.requireId(b10), this.requireId(c10), this.request({ method: "PATCH", path: eD(fH, b10, "domains", c10), bodyParams: d10 });
          }
          async deleteOrganizationDomain(a10) {
            let { organizationId: b10, domainId: c10 } = a10;
            return this.requireId(b10), this.requireId(c10), this.request({ method: "DELETE", path: eD(fH, b10, "domains", c10) });
          }
        }, fJ = "/organization_permissions", fK = class extends eE {
          async getOrganizationPermissionList(a10 = {}) {
            return this.request({ method: "GET", path: fJ, queryParams: a10 });
          }
          async getOrganizationPermission(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: eD(fJ, a10) });
          }
          async createOrganizationPermission(a10) {
            return this.request({ method: "POST", path: fJ, bodyParams: a10 });
          }
          async updateOrganizationPermission(a10) {
            let { permissionId: b10, ...c10 } = a10;
            return this.requireId(b10), this.request({ method: "PATCH", path: eD(fJ, b10), bodyParams: c10 });
          }
          async deleteOrganizationPermission(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(fJ, a10) });
          }
        }, fL = "/organization_roles", fM = class extends eE {
          async getOrganizationRoleList(a10 = {}) {
            return this.request({ method: "GET", path: fL, queryParams: a10 });
          }
          async getOrganizationRole(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: eD(fL, a10) });
          }
          async createOrganizationRole(a10) {
            return this.request({ method: "POST", path: fL, bodyParams: a10 });
          }
          async updateOrganizationRole(a10) {
            let { organizationRoleId: b10, ...c10 } = a10;
            return this.requireId(b10), this.request({ method: "PATCH", path: eD(fL, b10), bodyParams: c10 });
          }
          async deleteOrganizationRole(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(fL, a10) });
          }
          async assignPermissionToOrganizationRole(a10) {
            let { organizationRoleId: b10, permissionId: c10 } = a10;
            return this.requireId(b10), this.requireId(c10), this.request({ method: "POST", path: eD(fL, b10, "permissions", c10) });
          }
          async removePermissionFromOrganizationRole(a10) {
            let { organizationRoleId: b10, permissionId: c10 } = a10;
            return this.requireId(b10), this.requireId(c10), this.request({ method: "DELETE", path: eD(fL, b10, "permissions", c10) });
          }
        }, fN = "/oauth_applications";
        function fO(a10) {
          return new URLSearchParams({ v: a10 }).toString().slice(2);
        }
        function fP(a10) {
          return new dc({ error: "invalid_request", errorDescription: a10 });
        }
        function fQ(a10) {
          return new dc({ error: "invalid_response", status: a10 });
        }
        var fR = /* @__PURE__ */ new Set(["localhost", "127.0.0.1", "[::1]"]);
        function fS(a10) {
          try {
            return new URL(a10);
          } catch {
            return;
          }
        }
        var fT = /^[A-Za-z][A-Za-z0-9+.-]*:\/\/(?:[A-Za-z0-9\-._~:/?@!$&'()*+,;=[\]]|%[0-9A-Fa-f]{2})*$/, fU = /^[\x21\x23-\x5B\x5D-\x7E]+$/;
        function fV(a10) {
          return "object" == typeof a10 && null !== a10;
        }
        function fW(a10, b10, c10) {
          return !(b10 in a10) || c10(a10[b10]);
        }
        function fX(a10) {
          return "string" == typeof a10;
        }
        function fY(a10) {
          return "number" == typeof a10 && Number.isSafeInteger(a10) && a10 >= 0;
        }
        var fZ = class extends eE {
          async list(a10 = {}) {
            return this.request({ method: "GET", path: fN, queryParams: a10 });
          }
          async get(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: eD(fN, a10) });
          }
          async create(a10) {
            return this.request({ method: "POST", path: fN, bodyParams: a10 });
          }
          async update(a10) {
            let { oauthApplicationId: b10, ...c10 } = a10;
            return this.requireId(b10), this.request({ method: "PATCH", path: eD(fN, b10), bodyParams: c10 });
          }
          async delete(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(fN, a10) });
          }
          async rotateSecret(a10) {
            return this.requireId(a10), this.request({ method: "POST", path: eD(fN, a10, "rotate_secret") });
          }
          async revokeToken(a10) {
            let { oauthApplicationId: b10, ...c10 } = a10;
            return this.requireId(b10), this.request({ method: "POST", path: eD(fN, b10, "revoke_token"), bodyParams: c10 });
          }
          async __experimental_exchangeToken(a10) {
            let b10;
            var c10, d10 = a10.resource;
            if (d10.includes("#")) throw fP("`resource` must not contain a fragment.");
            let e10 = fT.test(d10) ? fS(d10) : void 0;
            if (!e10) throw fP("`resource` must be an absolute URI.");
            if (!(function({ protocol: a11, hostname: b11 }) {
              return "https:" === a11 || "http:" === a11 && fR.has(b11);
            })(e10)) throw fP("`resource` must use https, or http on a loopback host.");
            var f10 = a10.scope;
            if (f10?.some((a11) => !fU.test(a11))) throw fP('Each `scope` element must be a non-empty scope token without spaces, `"`, `\\`, or non-ASCII characters.');
            if (!a10.clientId) throw Error("A valid client ID is required.");
            let g10 = (function({ publishableKey: a11, proxyUrl: b11 }) {
              if (b11) {
                let a12 = fS(b11);
                if (a12?.protocol !== "https:") throw Error("`proxyUrl` must be an absolute HTTPS URL to perform an OAuth token exchange.");
                if (/[?#]/.test(b11)) throw Error("`proxyUrl` must not contain a query or fragment to perform an OAuth token exchange.");
                return a12.pathname = `${a12.pathname.replace(/\/+$/, "")}/oauth/token`, a12.href;
              }
              let { frontendApi: c11 } = cG(a11, { fatal: true });
              return `https://${c11}/oauth/token`;
            })(a10), h10 = `${fO(a10.clientId)}:${fO(a10.clientSecret)}`, i10 = (b10 = new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:token-exchange", subject_token: a10.subjectToken, subject_token_type: "urn:ietf:params:oauth:token-type:access_token", resource: a10.resource }), a10.scope?.length && b10.set("scope", a10.scope.join(" ")), a10.organizationId && b10.set("organization_id", a10.organizationId), b10), j10 = { Accept: "application/json", Authorization: `Basic ${btoa(h10)}`, "Content-Type": "application/x-www-form-urlencoded" }, k2 = await df.fetch(g10, { method: "POST", headers: j10, body: i10, redirect: "manual" });
            if ("opaqueredirect" === k2.type || k2.status >= 300 && k2.status < 400) throw fQ(k2.status);
            let l2 = await k2.json().catch(() => void 0);
            if (!k2.ok) throw c10 = k2.status, fV(l2) && fX(l2.error) ? new dc({ error: l2.error, errorDescription: fX(l2.error_description) ? l2.error_description : void 0, status: c10 }) : fQ(c10);
            if (200 !== k2.status || !(fV(l2) && fX(l2.access_token) && l2.access_token.length > 0 && fX(l2.issued_token_type) && fX(l2.token_type) && fW(l2, "scope", fX) && fW(l2, "expires_in", fY) && fW(l2, "refresh_token", fX))) throw fQ(k2.status);
            return { accessToken: l2.access_token, issuedTokenType: l2.issued_token_type, tokenType: l2.token_type, expiresIn: l2.expires_in, scope: l2.scope ? l2.scope.split(" ").filter(Boolean) : void 0, refreshToken: l2.refresh_token };
          }
        }, f$ = "/phone_numbers", f_ = class extends eE {
          async getPhoneNumber(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: eD(f$, a10) });
          }
          async createPhoneNumber(a10) {
            return this.request({ method: "POST", path: f$, bodyParams: a10 });
          }
          async updatePhoneNumber(a10, b10 = {}) {
            return this.requireId(a10), this.request({ method: "PATCH", path: eD(f$, a10), bodyParams: b10 });
          }
          async deletePhoneNumber(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(f$, a10) });
          }
        }, f0 = class extends eE {
          async verify(a10) {
            return this.request({ method: "POST", path: "/proxy_checks", bodyParams: a10 });
          }
        }, f1 = "/redirect_urls", f2 = class extends eE {
          async getRedirectUrlList() {
            return this.request({ method: "GET", path: f1, queryParams: { paginated: true } });
          }
          async getRedirectUrl(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: eD(f1, a10) });
          }
          async createRedirectUrl(a10) {
            return this.request({ method: "POST", path: f1, bodyParams: a10 });
          }
          async deleteRedirectUrl(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(f1, a10) });
          }
        }, f3 = "/role_sets", f4 = class extends eE {
          async getRoleSetList(a10 = {}) {
            return this.request({ method: "GET", path: f3, queryParams: a10 });
          }
          async getRoleSet(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: eD(f3, a10) });
          }
          async createRoleSet(a10) {
            return this.request({ method: "POST", path: f3, bodyParams: a10 });
          }
          async updateRoleSet(a10) {
            let { roleSetKeyOrId: b10, ...c10 } = a10;
            return this.requireId(b10), this.request({ method: "PATCH", path: eD(f3, b10), bodyParams: c10 });
          }
          async addRolesToRoleSet(a10) {
            let { roleSetKeyOrId: b10, ...c10 } = a10;
            return this.requireId(b10), this.request({ method: "POST", path: eD(f3, b10, "roles"), bodyParams: c10 });
          }
          async replaceRoleInRoleSet(a10) {
            let { roleSetKeyOrId: b10, ...c10 } = a10;
            return this.requireId(b10), this.request({ method: "POST", path: eD(f3, b10, "roles", "replace"), bodyParams: c10 });
          }
          async replaceRoleSet(a10) {
            let { roleSetKeyOrId: b10, ...c10 } = a10;
            return this.requireId(b10), this.request({ method: "POST", path: eD(f3, b10, "replace"), bodyParams: c10 });
          }
        }, f5 = "/saml_connections", f6 = class extends eE {
          async getSamlConnectionList(a10 = {}) {
            return this.request({ method: "GET", path: f5, queryParams: a10 });
          }
          async createSamlConnection(a10) {
            return this.request({ method: "POST", path: f5, bodyParams: a10, options: { deepSnakecaseBodyParamKeys: true } });
          }
          async getSamlConnection(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: eD(f5, a10) });
          }
          async updateSamlConnection(a10, b10 = {}) {
            return this.requireId(a10), this.request({ method: "PATCH", path: eD(f5, a10), bodyParams: b10, options: { deepSnakecaseBodyParamKeys: true } });
          }
          async deleteSamlConnection(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(f5, a10) });
          }
        }, f7 = "/sessions", f8 = class extends eE {
          async getSessionList(a10 = {}) {
            return this.request({ method: "GET", path: f7, queryParams: { ...a10, paginated: true } });
          }
          async getSession(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: eD(f7, a10) });
          }
          async createSession(a10) {
            return this.request({ method: "POST", path: f7, bodyParams: a10 });
          }
          async updateSession(a10, b10) {
            return this.requireId(a10), this.request({ method: "PATCH", path: eD(f7, a10), bodyParams: b10 });
          }
          async revokeSession(a10, b10 = {}) {
            return this.requireId(a10), this.request({ method: "POST", path: eD(f7, a10, "revoke"), bodyParams: b10 });
          }
          async verifySession(a10, b10) {
            return this.requireId(a10), this.request({ method: "POST", path: eD(f7, a10, "verify"), bodyParams: { token: b10 } });
          }
          async getToken(a10, b10, c10) {
            this.requireId(a10);
            let d10 = { method: "POST", path: b10 ? eD(f7, a10, "tokens", b10) : eD(f7, a10, "tokens") };
            return void 0 !== c10 && (d10.bodyParams = { expires_in_seconds: c10 }), this.request(d10);
          }
          async refreshSession(a10, b10) {
            this.requireId(a10);
            let { suffixed_cookies: c10, ...d10 } = b10;
            return this.request({ method: "POST", path: eD(f7, a10, "refresh"), bodyParams: d10, queryParams: { suffixed_cookies: c10 } });
          }
        }, f9 = "/sign_in_tokens", ga = class extends eE {
          async createSignInToken(a10) {
            return this.request({ method: "POST", path: f9, bodyParams: a10 });
          }
          async revokeSignInToken(a10) {
            return this.requireId(a10), this.request({ method: "POST", path: eD(f9, a10, "revoke") });
          }
        }, gb = "/sign_ups", gc = class extends eE {
          async get(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: eD(gb, a10) });
          }
          async update(a10) {
            let { signUpAttemptId: b10, ...c10 } = a10;
            return this.request({ method: "PATCH", path: eD(gb, b10), bodyParams: c10 });
          }
        }, gd = class extends eE {
          async createTestingToken() {
            return this.request({ method: "POST", path: "/testing_tokens" });
          }
        }, ge = class a10 {
          constructor(a11, b10) {
            this.id = a11, this.type = b10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.type);
          }
        }, gf = class a10 {
          constructor(a11, b10, c10 = null, d10 = null, e10 = null, f10 = null, g10 = null) {
            this.status = a11, this.strategy = b10, this.externalVerificationRedirectURL = c10, this.attempts = d10, this.expireAt = e10, this.nonce = f10, this.message = g10;
          }
          static fromJSON(b10) {
            return new a10(b10.status, b10.strategy, b10.external_verification_redirect_url ? new URL(b10.external_verification_redirect_url) : null, b10.attempts, b10.expire_at, b10.nonce);
          }
        }, gg = class a10 {
          constructor(a11, b10, c10, d10) {
            this.id = a11, this.emailAddress = b10, this.verification = c10, this.linkedTo = d10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.email_address, b10.verification && gf.fromJSON(b10.verification), b10.linked_to.map((a11) => ge.fromJSON(a11)));
          }
        }, gh = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2, l2, m2) {
            this.id = a11, this.active = b10, this.allowIdpInitiated = c10, this.allowSubdomains = d10, this.disableAdditionalIdentifications = e10, this.domain = f10, this.logoPublicUrl = g10, this.name = h10, this.protocol = i10, this.provider = j10, this.syncUserAttributes = k2, this.createdAt = l2, this.updatedAt = m2;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.active, b10.allow_idp_initiated, b10.allow_subdomains, b10.disable_additional_identifications, b10.domain, b10.logo_public_url, b10.name, b10.protocol, b10.provider, b10.sync_user_attributes, b10.created_at, b10.updated_at);
          }
        }, gi = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2, l2, m2) {
            this.id = a11, this.active = b10, this.emailAddress = c10, this.enterpriseConnection = d10, this.firstName = e10, this.lastName = f10, this.protocol = g10, this.provider = h10, this.providerUserId = i10, this.publicMetadata = j10, this.verification = k2, this.lastAuthenticatedAt = l2, this.enterpriseConnectionId = m2;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.active, b10.email_address, b10.enterprise_connection && gh.fromJSON(b10.enterprise_connection), b10.first_name, b10.last_name, b10.protocol, b10.provider, b10.provider_user_id, b10.public_metadata, b10.verification && gf.fromJSON(b10.verification), b10.last_authenticated_at, b10.enterprise_connection_id);
          }
        }, gj = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2, l2, m2 = {}, n2, o2, p2) {
            this.id = a11, this.provider = b10, this.providerUserId = c10, this.identificationId = d10, this.externalId = e10, this.approvedScopes = f10, this.emailAddress = g10, this.firstName = h10, this.lastName = i10, this.imageUrl = j10, this.username = k2, this.phoneNumber = l2, this.publicMetadata = m2, this.label = n2, this.verification = o2, this.externalAccountId = p2;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.provider, b10.provider_user_id, b10.identification_id, b10.provider_user_id, b10.approved_scopes, b10.email_address, b10.first_name, b10.last_name, b10.image_url || "", b10.username, b10.phone_number, b10.public_metadata, b10.label, b10.verification && gf.fromJSON(b10.verification), b10.external_account_id);
          }
        }, gk = class a10 {
          constructor(a11, b10, c10, d10, e10, f10) {
            this.id = a11, this.phoneNumber = b10, this.reservedForSecondFactor = c10, this.defaultSecondFactor = d10, this.verification = e10, this.linkedTo = f10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.phone_number, b10.reserved_for_second_factor, b10.default_second_factor, b10.verification && gf.fromJSON(b10.verification), b10.linked_to.map((a11) => ge.fromJSON(a11)));
          }
        }, gl = class a10 {
          constructor(a11, b10, c10) {
            this.id = a11, this.web3Wallet = b10, this.verification = c10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.web3_wallet, b10.verification && gf.fromJSON(b10.verification));
          }
        }, gm = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2, l2, m2, n2, o2, p2, q2, r2, s2, t2 = {}, u2 = {}, v2 = {}, w2 = [], x2 = [], y2 = [], z2 = [], A2 = [], B2, C2, D2 = null, E2, F2, G2, H2 = null, I2 = false) {
            this.id = a11, this.passwordEnabled = b10, this.totpEnabled = c10, this.backupCodeEnabled = d10, this.twoFactorEnabled = e10, this.banned = f10, this.locked = g10, this.createdAt = h10, this.updatedAt = i10, this.imageUrl = j10, this.hasImage = k2, this.primaryEmailAddressId = l2, this.primaryPhoneNumberId = m2, this.primaryWeb3WalletId = n2, this.lastSignInAt = o2, this.externalId = p2, this.username = q2, this.firstName = r2, this.lastName = s2, this.publicMetadata = t2, this.privateMetadata = u2, this.unsafeMetadata = v2, this.emailAddresses = w2, this.phoneNumbers = x2, this.web3Wallets = y2, this.externalAccounts = z2, this.enterpriseAccounts = A2, this.lastActiveAt = B2, this.createOrganizationEnabled = C2, this.createOrganizationsLimit = D2, this.deleteSelfEnabled = E2, this.legalAcceptedAt = F2, this.locale = G2, this.timezone = H2, this.deprovisioned = I2, this._raw = null;
          }
          get raw() {
            return this._raw;
          }
          static fromJSON(b10) {
            let c10 = new a10(b10.id, b10.password_enabled, b10.totp_enabled, b10.backup_code_enabled, b10.two_factor_enabled, b10.banned, b10.locked, b10.created_at, b10.updated_at, b10.image_url, b10.has_image, b10.primary_email_address_id, b10.primary_phone_number_id, b10.primary_web3_wallet_id, b10.last_sign_in_at, b10.external_id, b10.username, b10.first_name, b10.last_name, b10.public_metadata, b10.private_metadata, b10.unsafe_metadata, (b10.email_addresses || []).map((a11) => gg.fromJSON(a11)), (b10.phone_numbers || []).map((a11) => gk.fromJSON(a11)), (b10.web3_wallets || []).map((a11) => gl.fromJSON(a11)), (b10.external_accounts || []).map((a11) => gj.fromJSON(a11)), (b10.enterprise_accounts || []).map((a11) => gi.fromJSON(a11)), b10.last_active_at, b10.create_organization_enabled, b10.create_organizations_limit, b10.delete_self_enabled, b10.legal_accepted_at, b10.locale, b10.timezone, b10.deprovisioned);
            return c10._raw = b10, c10;
          }
          get primaryEmailAddress() {
            return this.emailAddresses.find(({ id: a11 }) => a11 === this.primaryEmailAddressId) ?? null;
          }
          get primaryPhoneNumber() {
            return this.phoneNumbers.find(({ id: a11 }) => a11 === this.primaryPhoneNumberId) ?? null;
          }
          get primaryWeb3Wallet() {
            return this.web3Wallets.find(({ id: a11 }) => a11 === this.primaryWeb3WalletId) ?? null;
          }
          get fullName() {
            return [this.firstName, this.lastName].join(" ").trim() || null;
          }
        }, gn = "/users", go = class extends eE {
          async getUserList(a10 = {}) {
            let { limit: b10, offset: c10, orderBy: d10, startingAfter: e10, ...f10 } = a10, g10 = this.getCount(f10);
            g10.catch(() => {
            });
            let { data: h10 } = await this.getUserListWithoutCount(a10), i10 = (function(a11, { limit: b11, offset: c11 = 0, startingAfter: d11 }) {
              return d11 || !Number.isInteger(c11) || c11 < 0 ? void 0 : 0 === a11 ? 0 === c11 ? 0 : void 0 : void 0 !== b11 && Number.isInteger(b11) && !(b11 < 1) && !(b11 > 500) && a11 < b11 ? c11 + a11 : void 0;
            })(h10.length, { limit: b10, offset: c10, startingAfter: e10 }) ?? await g10;
            return { data: h10, totalCount: i10 };
          }
          async getUserListWithoutCount(a10 = {}) {
            return { data: await this.request({ method: "GET", path: gn, queryParams: a10 }) };
          }
          async searchUsers(a10 = {}) {
            let { metadata: b10, banned: c10, deprovisioned: d10, ...e10 } = a10, { data: f10, cursor: g10 } = await this.request({ method: "GET", path: gn, queryParams: { ...e10, banned: c10?.toString(), deprovisioned: d10?.toString(), metadata: b10?.map((a11) => JSON.stringify(a11)), pagination: "cursor" } });
            return { data: f10, cursor: { startingAfter: g10.starting_after, endingBefore: g10.ending_before, hasNextPage: g10.has_next_page, remainingCountExact: g10.remaining_count_exact, remainingCountAtLeast: g10.remaining_count_at_least } };
          }
          async getUser(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: eD(gn, a10) });
          }
          async createUser(a10) {
            return this.request({ method: "POST", path: gn, bodyParams: a10 });
          }
          async updateUser(a10, b10 = {}) {
            this.requireId(a10);
            let { publicMetadata: c10, privateMetadata: d10, unsafeMetadata: e10, ...f10 } = b10, g10 = void 0 !== c10 || void 0 !== d10 || void 0 !== e10, h10 = Object.keys(f10).length > 0;
            return (g10 && cq("updateUser(userId, { publicMetadata | privateMetadata | unsafeMetadata })", "Use updateUserMetadata for partial updates (merge) or replaceUserMetadata for full replacement."), g10) ? (h10 && await this.request({ method: "PATCH", path: eD(gn, a10), bodyParams: f10 }), this.request({ method: "PUT", path: eD(gn, a10, "metadata"), bodyParams: { publicMetadata: c10, privateMetadata: d10, unsafeMetadata: e10 } })) : this.request({ method: "PATCH", path: eD(gn, a10), bodyParams: f10 });
          }
          async replaceUserEmailAddress(a10, b10) {
            return this.requireId(a10), this.request({ method: "PUT", path: eD(gn, a10, "email_address"), bodyParams: b10 });
          }
          async replaceUserPhoneNumber(a10, b10) {
            return this.requireId(a10), this.request({ method: "PUT", path: eD(gn, a10, "phone_number"), bodyParams: b10 });
          }
          async updateUserProfileImage(a10, b10) {
            this.requireId(a10);
            let c10 = new df.FormData();
            return c10.append("file", b10?.file), this.request({ method: "POST", path: eD(gn, a10, "profile_image"), formData: c10 });
          }
          async updateUserMetadata(a10, b10) {
            return this.requireId(a10), this.request({ method: "PATCH", path: eD(gn, a10, "metadata"), bodyParams: b10 });
          }
          async replaceUserMetadata(a10, b10) {
            return this.requireId(a10), this.request({ method: "PUT", path: eD(gn, a10, "metadata"), bodyParams: b10 });
          }
          async deleteUser(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(gn, a10) });
          }
          async getCount(a10 = {}) {
            return this.request({ method: "GET", path: eD(gn, "count"), queryParams: a10 });
          }
          async getUserOauthAccessToken(a10, b10) {
            this.requireId(a10);
            let c10 = b10.startsWith("oauth_"), d10 = c10 ? b10 : `oauth_${b10}`;
            return c10 && cq("getUserOauthAccessToken(userId, provider)", "Remove the `oauth_` prefix from the `provider` argument."), this.request({ method: "GET", path: eD(gn, a10, "oauth_access_tokens", d10), queryParams: { paginated: true } });
          }
          async disableUserMFA(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(gn, a10, "mfa") });
          }
          async getOrganizationMembershipList(a10) {
            let { userId: b10, limit: c10, offset: d10 } = a10;
            return this.requireId(b10), this.request({ method: "GET", path: eD(gn, b10, "organization_memberships"), queryParams: { limit: c10, offset: d10 } });
          }
          async getOrganizationInvitationList(a10) {
            let { userId: b10, ...c10 } = a10;
            return this.requireId(b10), this.request({ method: "GET", path: eD(gn, b10, "organization_invitations"), queryParams: c10 });
          }
          async removePassword(a10, b10 = {}) {
            return this.requireId(a10), this.request({ method: "POST", path: eD(gn, a10, "remove_password"), bodyParams: b10 });
          }
          async verifyPassword(a10) {
            let { userId: b10, password: c10 } = a10;
            return this.requireId(b10), this.request({ method: "POST", path: eD(gn, b10, "verify_password"), bodyParams: { password: c10 } });
          }
          async verifyTOTP(a10) {
            let { userId: b10, code: c10 } = a10;
            return this.requireId(b10), this.request({ method: "POST", path: eD(gn, b10, "verify_totp"), bodyParams: { code: c10 } });
          }
          async banUser(a10) {
            return this.requireId(a10), this.request({ method: "POST", path: eD(gn, a10, "ban") });
          }
          async unbanUser(a10) {
            return this.requireId(a10), this.request({ method: "POST", path: eD(gn, a10, "unban") });
          }
          async lockUser(a10) {
            return this.requireId(a10), this.request({ method: "POST", path: eD(gn, a10, "lock") });
          }
          async unlockUser(a10) {
            return this.requireId(a10), this.request({ method: "POST", path: eD(gn, a10, "unlock") });
          }
          async deleteUserProfileImage(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(gn, a10, "profile_image") });
          }
          async deleteUserPasskey(a10) {
            return this.requireId(a10.userId), this.requireId(a10.passkeyIdentificationId), this.request({ method: "DELETE", path: eD(gn, a10.userId, "passkeys", a10.passkeyIdentificationId) });
          }
          async deleteUserWeb3Wallet(a10) {
            return this.requireId(a10.userId), this.requireId(a10.web3WalletIdentificationId), this.request({ method: "DELETE", path: eD(gn, a10.userId, "web3_wallets", a10.web3WalletIdentificationId) });
          }
          async deleteUserExternalAccount(a10) {
            return this.requireId(a10.userId), this.requireId(a10.externalAccountId), this.request({ method: "DELETE", path: eD(gn, a10.userId, "external_accounts", a10.externalAccountId) });
          }
          async deleteUserBackupCodes(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(gn, a10, "backup_code") });
          }
          async deleteUserTOTP(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(gn, a10, "totp") });
          }
          async setPasswordCompromised(a10, b10 = { revokeAllSessions: false }) {
            return this.requireId(a10), this.request({ method: "POST", path: eD(gn, a10, "password", "set_compromised"), bodyParams: b10 });
          }
          async unsetPasswordCompromised(a10) {
            return this.requireId(a10), this.request({ method: "POST", path: eD(gn, a10, "password", "unset_compromised") });
          }
          async mergeUser(a10, b10) {
            this.requireId(a10);
            let c10 = await this.request({ method: "POST", path: eD(gn, a10, "merge"), bodyParams: b10 });
            return { user: gm.fromJSON(c10.user), deletedUser: gm.fromJSON(c10.deleted_user) };
          }
        }, gp = "/waitlist_entries", gq = class extends eE {
          async list(a10 = {}) {
            return this.request({ method: "GET", path: gp, queryParams: a10 });
          }
          async create(a10) {
            return this.request({ method: "POST", path: gp, bodyParams: a10 });
          }
          async createBulk(a10) {
            return this.request({ method: "POST", path: eD(gp, "bulk"), bodyParams: a10 });
          }
          async invite(a10, b10 = {}) {
            return this.requireId(a10), this.request({ method: "POST", path: eD(gp, a10, "invite"), bodyParams: b10 });
          }
          async reject(a10) {
            return this.requireId(a10), this.request({ method: "POST", path: eD(gp, a10, "reject") });
          }
          async delete(a10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(gp, a10) });
          }
        }, gr = "/webhooks", gs = class extends eE {
          async createSvixApp() {
            return this.request({ method: "POST", path: eD(gr, "svix") });
          }
          async generateSvixAuthURL() {
            return this.request({ method: "POST", path: eD(gr, "svix_url") });
          }
          async deleteSvixApp() {
            return this.request({ method: "DELETE", path: eD(gr, "svix") });
          }
        }, gt = class extends eE {
          async getPoppyJson() {
            return (await this.request({ method: "GET", path: "/artifacts/well-known-poppy" })).data;
          }
        }, gu = "/billing", gv = class extends eE {
          async getPlanList(a10) {
            return this.request({ method: "GET", path: eD(gu, "plans"), queryParams: a10 });
          }
          async cancelSubscriptionItem(a10, b10) {
            return this.requireId(a10), this.request({ method: "DELETE", path: eD(gu, "subscription_items", a10), queryParams: b10 });
          }
          async extendSubscriptionItemFreeTrial(a10, b10) {
            return this.requireId(a10), this.request({ method: "POST", path: eD("/billing", "subscription_items", a10, "extend_free_trial"), bodyParams: b10 });
          }
          async getOrganizationBillingSubscription(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: eD("/organizations", a10, "billing", "subscription") });
          }
          async getUserBillingSubscription(a10) {
            return this.requireId(a10), this.request({ method: "GET", path: eD("/users", a10, "billing", "subscription") });
          }
        }, gw = (a10) => "object" == typeof a10 && null !== a10, gx = (a10) => gw(a10) && !(a10 instanceof RegExp) && !(a10 instanceof Error) && !(a10 instanceof Date) && !(globalThis.Blob && a10 instanceof globalThis.Blob), gy = /* @__PURE__ */ Symbol("mapObjectSkip"), gz = (a10, b10, c10, d10 = /* @__PURE__ */ new WeakMap()) => {
          if (c10 = { deep: false, target: {}, ...c10 }, d10.has(a10)) return d10.get(a10);
          d10.set(a10, c10.target);
          let { target: e10 } = c10;
          delete c10.target;
          let f10 = (a11) => a11.map((a12) => gx(a12) ? gz(a12, b10, c10, d10) : a12);
          if (Array.isArray(a10)) return f10(a10);
          for (let [g10, h10] of Object.entries(a10)) {
            let i10 = b10(g10, h10, a10);
            if (i10 === gy) continue;
            let [j10, k2, { shouldRecurse: l2 = true } = {}] = i10;
            "__proto__" !== j10 && (c10.deep && l2 && gx(k2) && (k2 = Array.isArray(k2) ? f10(k2) : gz(k2, b10, c10, d10)), e10[j10] = k2);
          }
          return e10;
        };
        function gA(a10, b10, c10) {
          if (!gw(a10)) throw TypeError(`Expected an object, got \`${a10}\` (${typeof a10})`);
          if (Array.isArray(a10)) throw TypeError("Expected an object, got an array");
          return gz(a10, b10, c10);
        }
        var gB = /([\p{Ll}\d])(\p{Lu})/gu, gC = /(\p{Lu})([\p{Lu}][\p{Ll}])/gu, gD = /(\d)\p{Ll}|(\p{L})\d/u, gE = /[^\p{L}\d]+/giu, gF = "$1\0$2";
        function gG(a10) {
          let b10 = a10.trim();
          b10 = (b10 = b10.replace(gB, gF).replace(gC, gF)).replace(gE, "\0");
          let c10 = 0, d10 = b10.length;
          for (; "\0" === b10.charAt(c10); ) c10++;
          if (c10 === d10) return [];
          for (; "\0" === b10.charAt(d10 - 1); ) d10--;
          return b10.slice(c10, d10).split(/\0/g);
        }
        function gH(a10) {
          let b10 = gG(a10);
          for (let a11 = 0; a11 < b10.length; a11++) {
            let c10 = b10[a11], d10 = gD.exec(c10);
            if (d10) {
              let e10 = d10.index + (d10[1] ?? d10[2]).length;
              b10.splice(a11, 1, c10.slice(0, e10), c10.slice(e10));
            }
          }
          return b10;
        }
        function gI(a10, b10) {
          return (function(a11, b11) {
            var c10;
            let [d10, e10, f10] = (function(a12, b12 = {}) {
              let c11 = b12.split ?? (b12.separateNumbers ? gH : gG), d11 = b12.prefixCharacters ?? "", e11 = b12.suffixCharacters ?? "", f11 = 0, g10 = a12.length;
              for (; f11 < a12.length; ) {
                let b13 = a12.charAt(f11);
                if (!d11.includes(b13)) break;
                f11++;
              }
              for (; g10 > f11; ) {
                let b13 = g10 - 1, c12 = a12.charAt(b13);
                if (!e11.includes(c12)) break;
                g10 = b13;
              }
              return [a12.slice(0, f11), c11(a12.slice(f11, g10)), a12.slice(g10)];
            })(a11, b11);
            return d10 + e10.map(false === (c10 = b11?.locale) ? (a12) => a12.toLowerCase() : (a12) => a12.toLocaleLowerCase(c10)).join(b11?.delimiter ?? " ") + f10;
          })(a10, { delimiter: "_", ...b10 });
        }
        var gJ = {}.constructor;
        function gK(a10, b10) {
          return a10.some((a11) => "string" == typeof a11 ? a11 === b10 : a11.test(b10));
        }
        function gL(a10, b10, c10) {
          return c10.shouldRecurse ? { shouldRecurse: c10.shouldRecurse(a10, b10) } : void 0;
        }
        var gM = function(a10, b10) {
          if (Array.isArray(a10)) {
            if (a10.some((a11) => a11.constructor !== gJ)) throw Error("obj must be array of plain objects");
            let c11 = (b10 = { deep: true, exclude: [], parsingOptions: {}, ...b10 }).snakeCase || ((a11) => gI(a11, b10.parsingOptions));
            return a10.map((a11) => gA(a11, (a12, d10) => [gK(b10.exclude, a12) ? a12 : c11(a12), d10, gL(a12, d10, b10)], b10));
          }
          if (a10.constructor !== gJ) throw Error("obj must be an plain object");
          let c10 = (b10 = { deep: true, exclude: [], parsingOptions: {}, ...b10 }).snakeCase || ((a11) => gI(a11, b10.parsingOptions));
          return gA(a10, (a11, d10) => [gK(b10.exclude, a11) ? a11 : c10(a11), d10, gL(a11, d10, b10)], b10);
        }, gN = class a10 {
          constructor(a11, b10, c10, d10) {
            this.publishableKey = a11, this.secretKey = b10, this.claimUrl = c10, this.apiKeysUrl = d10;
          }
          static fromJSON(b10) {
            return new a10(b10.publishable_key, b10.secret_key, b10.claim_url, b10.api_keys_url);
          }
        }, gO = class a10 {
          constructor(a11, b10, c10, d10) {
            this.agentId = a11, this.taskId = b10, this.agentTaskId = c10, this.url = d10;
          }
          static fromJSON(b10) {
            let c10 = b10.agent_task_id ?? b10.task_id ?? "";
            return new a10(b10.agent_id, c10, c10, b10.url);
          }
        }, gP = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10) {
            this.id = a11, this.status = b10, this.userId = c10, this.actor = d10, this.token = e10, this.url = f10, this.createdAt = g10, this.updatedAt = h10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.status, b10.user_id, b10.actor, b10.token, b10.url, b10.created_at, b10.updated_at);
          }
        }, gQ = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10) {
            this.id = a11, this.identifier = b10, this.identifierType = c10, this.createdAt = d10, this.updatedAt = e10, this.instanceId = f10, this.invitationId = g10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.identifier, b10.identifier_type, b10.created_at, b10.updated_at, b10.instance_id, b10.invitation_id);
          }
        }, gR = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2, l2, m2, n2, o2, p2) {
            this.id = a11, this.type = b10, this.name = c10, this.subject = d10, this.scopes = e10, this.claims = f10, this.revoked = g10, this.revocationReason = h10, this.expired = i10, this.expiration = j10, this.createdBy = k2, this.description = l2, this.lastUsedAt = m2, this.createdAt = n2, this.updatedAt = o2, this.secret = p2;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.type, b10.name, b10.subject, b10.scopes, b10.claims, b10.revoked, b10.revocation_reason, b10.expired, b10.expiration, b10.created_by, b10.description, b10.last_used_at, b10.created_at, b10.updated_at, b10.secret);
          }
        }, gS = class a10 {
          constructor(a11, b10, c10, d10, e10, f10) {
            this.id = a11, this.identifier = b10, this.identifierType = c10, this.createdAt = d10, this.updatedAt = e10, this.instanceId = f10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.identifier, b10.identifier_type, b10.created_at, b10.updated_at, b10.instance_id);
          }
        }, gT = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10) {
            this.id = a11, this.isMobile = b10, this.ipAddress = c10, this.city = d10, this.country = e10, this.browserVersion = f10, this.browserName = g10, this.deviceType = h10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.is_mobile, b10.ip_address, b10.city, b10.country, b10.browser_version, b10.browser_name, b10.device_type);
          }
        }, gU = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2, l2 = null) {
            this.id = a11, this.clientId = b10, this.userId = c10, this.status = d10, this.lastActiveAt = e10, this.expireAt = f10, this.abandonAt = g10, this.createdAt = h10, this.updatedAt = i10, this.lastActiveOrganizationId = j10, this.latestActivity = k2, this.actor = l2;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.client_id, b10.user_id, b10.status, b10.last_active_at, b10.expire_at, b10.abandon_at, b10.created_at, b10.updated_at, b10.last_active_organization_id, b10.latest_activity && gT.fromJSON(b10.latest_activity), b10.actor);
          }
        }, gV = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10) {
            this.id = a11, this.sessionIds = b10, this.sessions = c10, this.signInId = d10, this.signUpId = e10, this.lastActiveSessionId = f10, this.lastAuthenticationStrategy = g10, this.createdAt = h10, this.updatedAt = i10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.session_ids, b10.sessions.map((a11) => gU.fromJSON(a11)), b10.sign_in_id, b10.sign_up_id, b10.last_active_session_id, b10.last_authentication_strategy, b10.created_at, b10.updated_at);
          }
        }, gW = class a10 {
          constructor(a11, b10, c10) {
            this.host = a11, this.value = b10, this.required = c10;
          }
          static fromJSON(b10) {
            return new a10(b10.host, b10.value, b10.required);
          }
        }, gX = class a10 {
          constructor(a11) {
            this.cookies = a11;
          }
          static fromJSON(b10) {
            return new a10(b10.cookies);
          }
        }, gY = class a10 {
          constructor(a11, b10, c10, d10) {
            this.object = a11, this.id = b10, this.slug = c10, this.deleted = d10;
          }
          static fromJSON(b10) {
            return new a10(b10.object, b10.id || null, b10.slug || null, b10.deleted);
          }
        }, gZ = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10) {
            this.id = a11, this.name = b10, this.isSatellite = c10, this.frontendApiUrl = d10, this.developmentOrigin = e10, this.cnameTargets = f10, this.accountsPortalUrl = g10, this.proxyUrl = h10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.name, b10.is_satellite, b10.frontend_api_url, b10.development_origin, b10.cname_targets && b10.cname_targets.map((a11) => gW.fromJSON(a11)), b10.accounts_portal_url, b10.proxy_url);
          }
        }, g$ = class a10 {
          constructor(a11, b10, c10, d10, e10) {
            this.id = a11, this.name = b10, this.description = c10, this.slug = d10, this.avatarUrl = e10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.name, b10.description ?? null, b10.slug, b10.avatar_url ?? null);
          }
        }, g_ = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2, l2, m2, n2, o2, p2) {
            this.id = a11, this.name = b10, this.slug = c10, this.description = d10, this.isDefault = e10, this.isRecurring = f10, this.hasBaseFee = g10, this.publiclyVisible = h10, this.fee = i10, this.annualFee = j10, this.annualMonthlyFee = k2, this.forPayerType = l2, this.features = m2, this.avatarUrl = n2, this.freeTrialDays = o2, this.freeTrialEnabled = p2;
          }
          static fromJSON(b10) {
            let c10 = (a11) => a11 ? { amount: a11.amount, amountFormatted: a11.amount_formatted, currency: a11.currency, currencySymbol: a11.currency_symbol } : null;
            return new a10(b10.id, b10.name, b10.slug, b10.description ?? null, b10.is_default, b10.is_recurring, b10.has_base_fee, b10.publicly_visible, c10(b10.fee), c10(b10.annual_fee), c10(b10.annual_monthly_fee), b10.for_payer_type, (b10.features ?? []).map((a11) => g$.fromJSON(a11)), b10.avatar_url, b10.free_trial_days, b10.free_trial_enabled);
          }
        }, g0 = (a10) => ({ amount: a10.amount, amountFormatted: a10.amount_formatted, currency: a10.currency, currencySymbol: a10.currency_symbol }), g1 = (a10) => a10.map((a11) => ({ name: a11.name, blockSize: a11.block_size, tiers: a11.tiers.map((a12) => ({ quantity: a12.quantity, feePerBlock: g0(a12.fee_per_block), total: g0(a12.total) })) })), g2 = (a10) => {
          var b10;
          let c10, d10, e10;
          return { subtotal: g0(a10.subtotal), baseFee: a10.base_fee ? g0(a10.base_fee) : null, taxTotal: g0(a10.tax_total), grandTotal: g0(a10.grand_total), totalDueAfterFreeTrial: a10.total_due_after_free_trial ? g0(a10.total_due_after_free_trial) : a10.total_due_after_free_trial, credit: a10.credit ? g0(a10.credit) : a10.credit, credits: a10.credits ? { proration: (c10 = a10.credits).proration ? { amount: g0(c10.proration.amount), cycleDaysRemaining: c10.proration.cycle_days_remaining, cycleDaysTotal: c10.proration.cycle_days_total, cycleRemainingPercent: c10.proration.cycle_remaining_percent } : null, payer: c10.payer ? { remainingBalance: g0(c10.payer.remaining_balance), appliedAmount: g0(c10.payer.applied_amount) } : null, total: g0(c10.total) } : null, discounts: a10.discounts ? { proration: (b10 = a10.discounts).proration ? { amount: g0(b10.proration.amount), cycleDaysPassed: b10.proration.cycle_days_passed, cycleDaysTotal: b10.proration.cycle_days_total, cyclePassedPercent: b10.proration.cycle_passed_percent } : null, discount: b10.discount ? { amount: g0((d10 = b10.discount).amount), discountId: d10.discount_id, name: d10.name, effect: d10.effect, percentOff: d10.percent_off, amountOff: d10.amount_off ? g0(d10.amount_off) : void 0, promoCode: d10.promo_code, cyclesRemaining: d10.cycles_remaining, durationInCycles: d10.duration_in_cycles } : void 0, total: g0(b10.total) } : null, pastDue: a10.past_due ? g0(a10.past_due) : a10.past_due, totalDueNow: a10.total_due_now ? g0(a10.total_due_now) : void 0, perUnitTotals: a10.per_unit_totals ? g1(a10.per_unit_totals) : void 0, totalsDuePerPeriod: a10.totals_due_per_period ? { subtotal: g0((e10 = a10.totals_due_per_period).subtotal), baseFee: g0(e10.base_fee), taxTotal: g0(e10.tax_total), grandTotal: g0(e10.grand_total), perUnitTotals: e10.per_unit_totals ? g1(e10.per_unit_totals) : void 0 } : void 0, totalDuePerPeriod: a10.total_due_per_period ? g0(a10.total_due_per_period) : void 0 };
        }, g3 = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2, l2, m2, n2, o2, p2, q2, r2, s2, t2) {
            this.id = a11, this.instanceId = b10, this.status = c10, this.planPeriod = d10, this.periodStart = e10, this.nextPayment = f10, this.amount = g10, this.plan = h10, this.planId = i10, this.priceId = j10, this.createdAt = k2, this.updatedAt = l2, this.periodEnd = m2, this.canceledAt = n2, this.pastDueAt = o2, this.endedAt = p2, this.payerId = q2, this.isFreeTrial = r2, this.lifetimePaid = s2, this.seats = t2;
          }
          static fromJSON(b10) {
            let c10, d10 = b10.next_payment ? { amount: g0(b10.next_payment.amount), date: b10.next_payment.date, perUnitTotals: b10.next_payment.per_unit_totals ? g1(b10.next_payment.per_unit_totals) : void 0, totals: b10.next_payment.totals ? g2(b10.next_payment.totals) : void 0 } : b10.next_payment;
            return new a10(b10.id, b10.instance_id, b10.status, b10.plan_period, b10.period_start, d10, b10.amount ? g0(b10.amount) : void 0, b10.plan ? g_.fromJSON(b10.plan) : null, b10.plan_id ?? null, b10.price_id ?? null, b10.created_at, b10.updated_at, b10.period_end, b10.canceled_at, b10.past_due_at, b10.ended_at, b10.payer_id, b10.is_free_trial, b10.lifetime_paid ? g0(b10.lifetime_paid) : void 0, b10.seats ? { quantity: (c10 = b10.seats).quantity, tiers: c10.tiers ? c10.tiers.map((a11) => ({ quantity: a11.quantity, feePerBlock: g0(a11.fee_per_block), total: g0(a11.total) })) : void 0 } : void 0);
          }
        }, g4 = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2) {
            this.id = a11, this.instanceId = b10, this.status = c10, this.payerId = d10, this.createdAt = e10, this.updatedAt = f10, this.activeAt = g10, this.pastDueAt = h10, this.subscriptionItems = i10, this.nextPayment = j10, this.eligibleForFreeTrial = k2;
          }
          static fromJSON(b10) {
            let c10 = b10.next_payment ? { date: b10.next_payment.date, amount: g0(b10.next_payment.amount), perUnitTotals: b10.next_payment.per_unit_totals ? g1(b10.next_payment.per_unit_totals) : void 0, totals: b10.next_payment.totals ? g2(b10.next_payment.totals) : void 0 } : null;
            return new a10(b10.id, b10.instance_id, b10.status, b10.payer_id, b10.created_at, b10.updated_at, b10.active_at ?? null, b10.past_due_at ?? null, (b10.subscription_items ?? []).map((a11) => g3.fromJSON(a11)), c10, b10.eligible_for_free_trial ?? false);
          }
        }, g5 = class a10 {
          constructor(a11, b10, c10) {
            this.certificate = a11, this.issuedAt = b10, this.expiresAt = c10;
          }
          static fromJSON(b10) {
            return new a10(b10.certificate, b10.issued_at, b10.expires_at);
          }
        }, g6 = class a10 {
          constructor(a11, b10) {
            this.mode = a11, this.source = b10;
          }
          static fromJSON(b10) {
            return new a10(b10.mode, b10.source);
          }
        }, g7 = class a10 {
          constructor(a11, b10, c10, d10, e10) {
            this.name = a11, this.key = b10, this.ssoPath = c10, this.scimPath = d10, this.multiValued = e10;
          }
          static fromJSON(b10) {
            return new a10(b10.name, b10.key, b10.sso_path, b10.scim_path, b10.multi_valued);
          }
        }, g8 = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2, l2, m2, n2, o2, p2, q2, r2, s2) {
            this.id = a11, this.name = b10, this.idpEntityId = c10, this.idpSsoUrl = d10, this.idpCertificate = e10, this.idpCertificateIssuedAt = f10, this.idpCertificateExpiresAt = g10, this.idpMetadataUrl = h10, this.idpMetadata = i10, this.acsUrl = j10, this.spEntityId = k2, this.spMetadataUrl = l2, this.syncUserAttributes = m2, this.allowSubdomains = n2, this.allowIdpInitiated = o2, this.active = p2, this.forceAuthn = q2, this.loginHint = r2, this.idpCertificates = s2;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.name, b10.idp_entity_id, b10.idp_sso_url, b10.idp_certificate, b10.idp_certificate_issued_at, b10.idp_certificate_expires_at, b10.idp_metadata_url, b10.idp_metadata, b10.acs_url, b10.sp_entity_id, b10.sp_metadata_url, b10.sync_user_attributes, b10.allow_subdomains, b10.allow_idp_initiated, b10.active, b10.force_authn, g6.fromJSON(b10.login_hint), (b10.idp_certificates ?? []).map((a11) => g5.fromJSON(a11)));
          }
        }, g9 = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2, l2) {
            this.id = a11, this.name = b10, this.clientId = c10, this.discoveryUrl = d10, this.logoPublicUrl = e10, this.createdAt = f10, this.updatedAt = g10, this.providerKey = h10, this.authUrl = i10, this.tokenUrl = j10, this.userInfoUrl = k2, this.requiresPkce = l2;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.name, b10.client_id, b10.discovery_url, b10.logo_public_url, b10.created_at, b10.updated_at, b10.provider_key, b10.auth_url, b10.token_url, b10.user_info_url, b10.requires_pkce);
          }
        }, ha = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2, l2, m2, n2, o2, p2, q2, r2) {
            this.id = a11, this.name = b10, this.domains = c10, this.organizationId = d10, this.active = e10, this.syncUserAttributes = f10, this.allowSubdomains = g10, this.disableAdditionalIdentifications = h10, this.createdAt = i10, this.updatedAt = j10, this.samlConnection = k2, this.oauthConfig = l2, this.provider = m2, this.logoPublicUrl = n2, this.allowOrganizationAccountLinking = o2, this.authenticatable = p2, this.disableJitProvisioning = q2, this.customAttributes = r2;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.name, b10.domains, b10.organization_id ?? null, b10.active, b10.sync_user_attributes, b10.allow_subdomains, b10.disable_additional_identifications, b10.created_at, b10.updated_at, null != b10.saml_connection ? g8.fromJSON(b10.saml_connection) : null, null != b10.oauth_config ? g9.fromJSON(b10.oauth_config) : null, b10.provider, b10.logo_public_url, b10.allow_organization_account_linking, b10.authenticatable, b10.disable_jit_provisioning, b10.custom_attributes?.map((a11) => g7.fromJSON(a11)));
          }
        }, hb = class a10 {
          constructor(a11, b10, c10) {
            this.id = a11, this.environmentType = b10, this.allowedOrigins = c10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.environment_type, b10.allowed_origins);
          }
        }, hc = class a10 {
          constructor(a11, b10, c10, d10, e10) {
            this.allowlist = a11, this.blocklist = b10, this.blockEmailSubaddresses = c10, this.blockDisposableEmailDomains = d10, this.ignoreDotsForGmailAddresses = e10;
          }
          static fromJSON(b10) {
            return new a10(b10.allowlist, b10.blocklist, b10.block_email_subaddresses, b10.block_disposable_email_domains, b10.ignore_dots_for_gmail_addresses);
          }
        }, hd = class a10 {
          constructor(a11, b10, c10, d10, e10) {
            this.id = a11, this.restrictedToAllowlist = b10, this.fromEmailAddress = c10, this.progressiveSignUp = d10, this.enhancedEmailDeliverability = e10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.restricted_to_allowlist, b10.from_email_address, b10.progressive_sign_up, b10.enhanced_email_deliverability);
          }
        }, he = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10) {
            this.id = a11, this.emailAddress = b10, this.publicMetadata = c10, this.createdAt = d10, this.updatedAt = e10, this.status = f10, this.url = g10, this.revoked = h10, this._raw = null;
          }
          get raw() {
            return this._raw;
          }
          static fromJSON(b10) {
            let c10 = new a10(b10.id, b10.email_address, b10.public_metadata, b10.created_at, b10.updated_at, b10.status, b10.url, b10.revoked);
            return c10._raw = b10, c10;
          }
        }, hf = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10) {
            this.id = a11, this.name = b10, this.claims = c10, this.lifetime = d10, this.allowedClockSkew = e10, this.customSigningKey = f10, this.signingAlgorithm = g10, this.createdAt = h10, this.updatedAt = i10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.name, b10.claims, b10.lifetime, b10.allowed_clock_skew, b10.custom_signing_key, b10.signing_algorithm, b10.created_at, b10.updated_at);
          }
        }, hg = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10) {
            this.id = a11, this.name = b10, this.instanceId = c10, this.createdAt = d10, this.updatedAt = e10, this.scopedMachines = f10, this.defaultTokenTtl = g10, this.secretKey = h10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.name, b10.instance_id, b10.created_at, b10.updated_at, b10.scoped_machines.map((b11) => new a10(b11.id, b11.name, b11.instance_id, b11.created_at, b11.updated_at, [], b11.default_token_ttl)), b10.default_token_ttl, b10.secret_key);
          }
        }, hh = class a10 {
          constructor(a11, b10, c10, d10) {
            this.fromMachineId = a11, this.toMachineId = b10, this.createdAt = c10, this.deleted = d10;
          }
          static fromJSON(b10) {
            return new a10(b10.from_machine_id, b10.to_machine_id, b10.created_at, b10.deleted);
          }
        }, hi = class a10 {
          constructor(a11) {
            this.secret = a11;
          }
          static fromJSON(b10) {
            return new a10(b10.secret);
          }
        }, hj = class a10 {
          constructor(a11, b10, c10, d10 = {}, e10, f10, g10, h10, i10) {
            this.externalAccountId = a11, this.provider = b10, this.token = c10, this.publicMetadata = d10, this.label = e10, this.scopes = f10, this.tokenSecret = g10, this.expiresAt = h10, this.idToken = i10;
          }
          static fromJSON(b10) {
            return new a10(b10.external_account_id, b10.provider, b10.token, b10.public_metadata, b10.label || "", b10.scopes, b10.token_secret, b10.expires_at, b10.id_token);
          }
        }, hk = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2, l2, m2, n2, o2, p2, q2, r2, s2, t2) {
            this.id = a11, this.instanceId = b10, this.name = c10, this.clientId = d10, this.clientUri = e10, this.clientImageUrl = f10, this.dynamicallyRegistered = g10, this.consentScreenEnabled = h10, this.pkceRequired = i10, this.isPublic = j10, this.scopes = k2, this.redirectUris = l2, this.authorizeUrl = m2, this.tokenFetchUrl = n2, this.userInfoUrl = o2, this.discoveryUrl = p2, this.tokenIntrospectionUrl = q2, this.createdAt = r2, this.updatedAt = s2, this.clientSecret = t2;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.instance_id, b10.name, b10.client_id, b10.client_uri, b10.client_image_url, b10.dynamically_registered, b10.consent_screen_enabled, b10.pkce_required, b10.public, b10.scopes, b10.redirect_uris, b10.authorize_url, b10.token_fetch_url, b10.user_info_url, b10.discovery_url, b10.token_introspection_url, b10.created_at, b10.updated_at, b10.client_secret);
          }
        }, hl = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10 = {}, i10 = {}, j10, k2, l2, m2) {
            this.id = a11, this.name = b10, this.slug = c10, this.imageUrl = d10, this.hasImage = e10, this.createdAt = f10, this.updatedAt = g10, this.publicMetadata = h10, this.privateMetadata = i10, this.maxAllowedMemberships = j10, this.adminDeleteEnabled = k2, this.membersCount = l2, this.createdBy = m2, this._raw = null;
          }
          get raw() {
            return this._raw;
          }
          static fromJSON(b10) {
            let c10 = new a10(b10.id, b10.name, b10.slug, b10.image_url || "", b10.has_image, b10.created_at, b10.updated_at, b10.public_metadata, b10.private_metadata, b10.max_allowed_memberships, b10.admin_delete_enabled, b10.members_count, b10.created_by);
            return c10._raw = b10, c10;
          }
        }, hm = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2 = {}, l2 = {}, m2) {
            this.id = a11, this.emailAddress = b10, this.role = c10, this.roleName = d10, this.organizationId = e10, this.createdAt = f10, this.updatedAt = g10, this.expiresAt = h10, this.url = i10, this.status = j10, this.publicMetadata = k2, this.privateMetadata = l2, this.publicOrganizationData = m2, this._raw = null;
          }
          get raw() {
            return this._raw;
          }
          static fromJSON(b10) {
            let c10 = new a10(b10.id, b10.email_address, b10.role, b10.role_name, b10.organization_id, b10.created_at, b10.updated_at, b10.expires_at, b10.url, b10.status, b10.public_metadata, b10.private_metadata, b10.public_organization_data);
            return c10._raw = b10, c10;
          }
        }, hn = class a10 {
          constructor(a11, b10, c10, d10 = {}, e10 = {}, f10, g10, h10, i10) {
            this.id = a11, this.role = b10, this.permissions = c10, this.publicMetadata = d10, this.privateMetadata = e10, this.createdAt = f10, this.updatedAt = g10, this.organization = h10, this.publicUserData = i10, this._raw = null;
          }
          get raw() {
            return this._raw;
          }
          static fromJSON(b10) {
            let c10 = new a10(b10.id, b10.role, b10.permissions, b10.public_metadata, b10.private_metadata, b10.created_at, b10.updated_at, hl.fromJSON(b10.organization), ho.fromJSON(b10.public_user_data));
            return c10._raw = b10, c10;
          }
        }, ho = class a10 {
          constructor(a11, b10, c10, d10, e10, f10) {
            this.identifier = a11, this.firstName = b10, this.lastName = c10, this.imageUrl = d10, this.hasImage = e10, this.userId = f10;
          }
          static fromJSON(b10) {
            return new a10(b10.identifier, b10.first_name, b10.last_name, b10.image_url, b10.has_image, b10.user_id);
          }
        }, hp = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10) {
            this.enabled = a11, this.maxAllowedMemberships = b10, this.maxAllowedRoles = c10, this.maxAllowedPermissions = d10, this.creatorRole = e10, this.adminDeleteEnabled = f10, this.domainsEnabled = g10, this.slugDisabled = h10, this.domainsEnrollmentModes = i10, this.domainsDefaultRole = j10;
          }
          static fromJSON(b10) {
            return new a10(b10.enabled, b10.max_allowed_memberships, b10.max_allowed_roles, b10.max_allowed_permissions, b10.creator_role, b10.admin_delete_enabled, b10.domains_enabled, b10.slug_disabled, b10.domains_enrollment_modes, b10.domains_default_role);
          }
        }, hq = class a10 {
          constructor(a11, b10, c10, d10, e10, f10) {
            this.id = a11, this.name = b10, this.key = c10, this.description = d10, this.createdAt = e10, this.updatedAt = f10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.name, b10.key, b10.description, b10.created_at, b10.updated_at);
          }
        }, hr = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10) {
            this.id = a11, this.domainId = b10, this.lastRunAt = c10, this.proxyUrl = d10, this.successful = e10, this.createdAt = f10, this.updatedAt = g10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.domain_id, b10.last_run_at, b10.proxy_url, b10.successful, b10.created_at, b10.updated_at);
          }
        }, hs = class a10 {
          constructor(a11, b10, c10, d10) {
            this.id = a11, this.url = b10, this.createdAt = c10, this.updatedAt = d10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.url, b10.created_at, b10.updated_at);
          }
        }, ht = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10) {
            this.id = a11, this.name = b10, this.key = c10, this.description = d10, this.permissions = e10, this.isCreatorEligible = f10, this.createdAt = g10, this.updatedAt = h10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.name, b10.key, b10.description, (b10.permissions ?? []).map((a11) => hq.fromJSON(a11)), b10.is_creator_eligible, b10.created_at, b10.updated_at);
          }
        }, hu = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10) {
            this.id = a11, this.name = b10, this.key = c10, this.description = d10, this.createdAt = e10, this.updatedAt = f10, this.membersCount = g10, this.hasMembers = h10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.name, b10.key, b10.description, b10.created_at, b10.updated_at, b10.members_count, b10.has_members);
          }
        }, hv = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2, l2, m2) {
            this.id = a11, this.organizationId = b10, this.instanceId = c10, this.sourceRoleSetId = d10, this.destRoleSetId = e10, this.triggerType = f10, this.status = g10, this.migratedMembers = h10, this.mappings = i10, this.createdAt = j10, this.updatedAt = k2, this.startedAt = l2, this.completedAt = m2;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.organization_id, b10.instance_id, b10.source_role_set_id, b10.dest_role_set_id, b10.trigger_type, b10.status, b10.migrated_members, b10.mappings, b10.created_at, b10.updated_at, b10.started_at, b10.completed_at);
          }
        }, hw = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2) {
            this.id = a11, this.name = b10, this.key = c10, this.description = d10, this.roles = e10, this.defaultRole = f10, this.creatorRole = g10, this.type = h10, this.roleSetMigration = i10, this.createdAt = j10, this.updatedAt = k2;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.name, b10.key, b10.description, (b10.roles ?? []).map((a11) => hu.fromJSON(a11)), b10.default_role ? hu.fromJSON(b10.default_role) : null, b10.creator_role ? hu.fromJSON(b10.creator_role) : null, b10.type, b10.role_set_migration ? hv.fromJSON(b10.role_set_migration) : null, b10.created_at, b10.updated_at);
          }
        }, hx = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2, l2, m2, n2, o2, p2, q2, r2, s2, t2, u2, v2, w2, x2) {
            this.id = a11, this.name = b10, this.domain = c10, this.organizationId = d10, this.idpEntityId = e10, this.idpSsoUrl = f10, this.idpCertificate = g10, this.idpCertificateIssuedAt = h10, this.idpCertificateExpiresAt = i10, this.idpMetadataUrl = j10, this.idpMetadata = k2, this.acsUrl = l2, this.spEntityId = m2, this.spMetadataUrl = n2, this.active = o2, this.provider = p2, this.userCount = q2, this.syncUserAttributes = r2, this.allowSubdomains = s2, this.allowIdpInitiated = t2, this.createdAt = u2, this.updatedAt = v2, this.attributeMapping = w2, this.idpCertificates = x2;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.name, b10.domain, b10.organization_id, b10.idp_entity_id, b10.idp_sso_url, b10.idp_certificate, b10.idp_certificate_issued_at, b10.idp_certificate_expires_at, b10.idp_metadata_url, b10.idp_metadata, b10.acs_url, b10.sp_entity_id, b10.sp_metadata_url, b10.active, b10.provider, b10.user_count, b10.sync_user_attributes, b10.allow_subdomains, b10.allow_idp_initiated, b10.created_at, b10.updated_at, b10.attribute_mapping && hy.fromJSON(b10.attribute_mapping), (b10.idp_certificates ?? []).map((a11) => g5.fromJSON(a11)));
          }
        }, hy = class a10 {
          constructor(a11, b10, c10, d10) {
            this.userId = a11, this.emailAddress = b10, this.firstName = c10, this.lastName = d10;
          }
          static fromJSON(b10) {
            return new a10(b10.user_id, b10.email_address, b10.first_name, b10.last_name);
          }
        }, hz = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10) {
            this.id = a11, this.userId = b10, this.token = c10, this.status = d10, this.url = e10, this.createdAt = f10, this.updatedAt = g10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.user_id, b10.token, b10.status, b10.url, b10.created_at, b10.updated_at);
          }
        }, hA = class a10 {
          constructor(a11, b10) {
            this.nextAction = a11, this.supportedStrategies = b10;
          }
          static fromJSON(b10) {
            return new a10(b10.next_action, b10.supported_strategies);
          }
        }, hB = class a10 {
          constructor(a11, b10, c10, d10) {
            this.emailAddress = a11, this.phoneNumber = b10, this.web3Wallet = c10, this.externalAccount = d10;
          }
          static fromJSON(b10) {
            return new a10(b10.email_address && hA.fromJSON(b10.email_address), b10.phone_number && hA.fromJSON(b10.phone_number), b10.web3_wallet && hA.fromJSON(b10.web3_wallet), b10.external_account);
          }
        }, hC = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10, h10, i10, j10, k2, l2, m2, n2, o2, p2, q2, r2, s2, t2, u2, v2) {
            this.id = a11, this.status = b10, this.requiredFields = c10, this.optionalFields = d10, this.missingFields = e10, this.unverifiedFields = f10, this.verifications = g10, this.username = h10, this.emailAddress = i10, this.phoneNumber = j10, this.web3Wallet = k2, this.passwordEnabled = l2, this.firstName = m2, this.lastName = n2, this.customAction = o2, this.externalId = p2, this.createdSessionId = q2, this.createdUserId = r2, this.abandonAt = s2, this.legalAcceptedAt = t2, this.publicMetadata = u2, this.unsafeMetadata = v2;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.status, b10.required_fields, b10.optional_fields, b10.missing_fields, b10.unverified_fields, b10.verifications ? hB.fromJSON(b10.verifications) : null, b10.username, b10.email_address, b10.phone_number, b10.web3_wallet, b10.password_enabled, b10.first_name, b10.last_name, b10.custom_action, b10.external_id, b10.created_session_id, b10.created_user_id, b10.abandon_at, b10.legal_accepted_at, b10.public_metadata, b10.unsafe_metadata);
          }
        }, hD = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10) {
            this.id = a11, this.fromPhoneNumber = b10, this.toPhoneNumber = c10, this.message = d10, this.status = e10, this.phoneNumberId = f10, this.data = g10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.from_phone_number, b10.to_phone_number, b10.message, b10.status, b10.phone_number_id, b10.data);
          }
        }, hE = class a10 {
          constructor(a11) {
            this.jwt = a11;
          }
          static fromJSON(b10) {
            return new a10(b10.jwt);
          }
        }, hF = class a10 {
          constructor(a11, b10, c10, d10, e10, f10, g10) {
            this.id = a11, this.emailAddress = b10, this.status = c10, this.invitation = d10, this.createdAt = e10, this.updatedAt = f10, this.isLocked = g10;
          }
          static fromJSON(b10) {
            return new a10(b10.id, b10.email_address, b10.status, b10.invitation && he.fromJSON(b10.invitation), b10.created_at, b10.updated_at, b10.is_locked);
          }
        };
        function hG(a10) {
          if ("string" != typeof a10 && "object" in a10 && "deleted" in a10) return gY.fromJSON(a10);
          switch (a10.object) {
            case "accountless_application":
              return gN.fromJSON(a10);
            case "actor_token":
              return gP.fromJSON(a10);
            case "allowlist_identifier":
              return gQ.fromJSON(a10);
            case "api_key":
              return gR.fromJSON(a10);
            case "blocklist_identifier":
              return gS.fromJSON(a10);
            case "client":
              return gV.fromJSON(a10);
            case "cookies":
              return gX.fromJSON(a10);
            case "domain":
              return gZ.fromJSON(a10);
            case "email_address":
              return gg.fromJSON(a10);
            case "enterprise_account":
              return gi.fromJSON(a10);
            case "email":
              return eY.fromJSON(a10);
            case "clerk_idp_oauth_access_token":
              return fe.fromJSON(a10);
            case "instance":
              return hb.fromJSON(a10);
            case "instance_restrictions":
              return hc.fromJSON(a10);
            case "instance_settings":
              return hd.fromJSON(a10);
            case "invitation":
              return he.fromJSON(a10);
            case "jwt_template":
              return hf.fromJSON(a10);
            case "machine":
              return hg.fromJSON(a10);
            case "machine_scope":
              return hh.fromJSON(a10);
            case "machine_secret_key":
              return hi.fromJSON(a10);
            case "machine_to_machine_token":
              return fg.fromJSON(a10);
            case "oauth_access_token":
              return hj.fromJSON(a10);
            case "oauth_application":
              return hk.fromJSON(a10);
            case "organization":
              return hl.fromJSON(a10);
            case "organization_invitation":
              return hm.fromJSON(a10);
            case "organization_membership":
              return hn.fromJSON(a10);
            case "organization_settings":
              return hp.fromJSON(a10);
            case "permission":
              return hq.fromJSON(a10);
            case "phone_number":
              return gk.fromJSON(a10);
            case "proxy_check":
              return hr.fromJSON(a10);
            case "redirect_url":
              return hs.fromJSON(a10);
            case "role":
              return ht.fromJSON(a10);
            case "role_set":
              return hw.fromJSON(a10);
            case "enterprise_connection":
              return ha.fromJSON(a10);
            case "saml_connection":
              return hx.fromJSON(a10);
            case "sign_in_token":
              return hz.fromJSON(a10);
            case "agent_task":
              return gO.fromJSON(a10);
            case "sign_up_attempt":
              return hC.fromJSON(a10);
            case "session":
              return gU.fromJSON(a10);
            case "sms_message":
              return hD.fromJSON(a10);
            case "token":
              return hE.fromJSON(a10);
            case "total_count":
              return a10.total_count;
            case "user":
              return gm.fromJSON(a10);
            case "waitlist_entry":
              return hF.fromJSON(a10);
            case "commerce_plan":
              return g_.fromJSON(a10);
            case "commerce_subscription":
              return g4.fromJSON(a10);
            case "commerce_subscription_item":
              return g3.fromJSON(a10);
            case "feature":
              return g$.fromJSON(a10);
            default:
              return a10;
          }
        }
        function hH(a10) {
          var b10;
          return b10 = async (b11) => {
            let c10, { secretKey: d10, machineSecretKey: e10, useMachineSecretKey: f10 = false, requireSecretKey: g10 = true, apiUrl: h10 = d_, apiVersion: i10 = "v1", userAgent: j10 = d0, skipApiVersionInUrl: k2 = false } = a10, { path: l2, method: m2, queryParams: n2, headerParams: o2, bodyParams: p2, formData: q2, options: r2 } = b11, { deepSnakecaseBodyParamKeys: s2 = false } = r2 || {};
            g10 && ez(d10);
            let t2 = new URL(k2 ? eD(h10, l2) : eD(h10, i10, l2));
            if (n2) for (let [a11, b12] of Object.entries(gM({ ...n2 }))) b12 && [b12].flat().forEach((b13) => t2.searchParams.append(a11, b13));
            let u2 = new Headers({ "Clerk-API-Version": d1, [et]: j10, ...o2 }), v2 = d7;
            !u2.has(v2) && (f10 && e10 ? u2.set(v2, `Bearer ${e10}`) : d10 && u2.set(v2, `Bearer ${d10}`));
            try {
              if (q2 ? c10 = await df.fetch(t2.href, { method: m2, headers: u2, body: q2 }) : (u2.set("Content-Type", "application/json"), c10 = await df.fetch(t2.href, { method: m2, headers: u2, ...(() => {
                if (!("GET" !== m2 && p2 && Object.keys(p2).length > 0)) return null;
                let a12 = (a13) => gM(a13, { deep: s2 });
                return { body: JSON.stringify(Array.isArray(p2) ? p2.map(a12) : a12(p2)) };
              })() })), 204 === c10.status) return { data: void 0, errors: null };
              let a11 = c10?.headers && c10.headers?.get(eh) === ev, b12 = await (a11 ? c10.json() : c10.text());
              if (!c10.ok) return { data: null, errors: hK(b12), status: c10?.status, statusText: c10?.statusText, clerkTraceId: hI(b12, c10?.headers), retryAfter: hJ(c10?.headers) };
              return { ...(function(a12) {
                var b13, c11;
                let d11, e11;
                if (Array.isArray(a12)) return { data: a12.map((a13) => hG(a13)) };
                if ((b13 = a12) && "object" == typeof b13 && "m2m_tokens" in b13 && Array.isArray(b13.m2m_tokens)) return { data: d11 = a12.m2m_tokens.map((a13) => hG(a13)), totalCount: e11 = a12.total_count };
                return (c11 = a12) && "object" == typeof c11 && "data" in c11 && Array.isArray(c11.data) && void 0 !== c11.data ? (d11 = a12.data.map((a13) => hG(a13)), e11 = a12.total_count, a12.cursor) ? { data: d11, cursor: a12.cursor } : { data: d11, totalCount: e11 } : { data: hG(a12) };
              })(b12), errors: null };
            } catch (a11) {
              if (a11 instanceof Error) return { data: null, errors: [{ code: "unexpected_error", message: a11.message || "Unexpected error" }], clerkTraceId: hI(a11, c10?.headers) };
              return { data: null, errors: hK(a11), status: c10?.status, statusText: c10?.statusText, clerkTraceId: hI(a11, c10?.headers), retryAfter: hJ(c10?.headers) };
            }
          }, async (...a11) => {
            let { data: c10, errors: d10, totalCount: e10, cursor: f10, status: g10, statusText: h10, clerkTraceId: i10, retryAfter: j10 } = await b10(...a11);
            if (d10) {
              let a12 = new cR(h10 || "", { data: [], status: g10, clerkTraceId: i10, retryAfter: j10 });
              throw a12.errors = d10, a12;
            }
            return void 0 !== f10 ? { data: c10, cursor: f10 } : void 0 !== e10 ? { data: c10, totalCount: e10 } : c10;
          };
        }
        function hI(a10, b10) {
          return a10 && "object" == typeof a10 && "clerk_trace_id" in a10 && "string" == typeof a10.clerk_trace_id ? a10.clerk_trace_id : b10?.get("cf-ray") || "";
        }
        function hJ(a10) {
          let b10 = a10?.get("Retry-After");
          if (!b10) return;
          let c10 = parseInt(b10, 10);
          if (!isNaN(c10)) return c10;
        }
        function hK(a10) {
          if (a10 && "object" == typeof a10 && "errors" in a10) {
            let b10 = a10.errors;
            return b10.length > 0 ? b10.map(cQ) : [];
          }
          return [];
        }
        function hL(a10) {
          let b10 = hH(a10);
          return { __experimental_accountlessApplications: new eK(hH({ ...a10, requireSecretKey: false })), actorTokens: new eG(b10), agentTasks: new eI(b10), allowlistIdentifiers: new eM(b10), apiKeys: new eO(hH({ ...a10, skipApiVersionInUrl: true })), artifacts: new gt(b10), betaFeatures: new eP(b10), blocklistIdentifiers: new eR(b10), billing: new gv(b10), clients: new eT(b10), domains: new eV(b10), emailAddresses: new eX(b10), emails: new e1(b10), enterpriseConnections: new e3(b10), idPOAuthAccessToken: new e4(hH({ ...a10, skipApiVersionInUrl: true })), instance: new e6(b10), invitations: new e8(b10), jwks: new fE(b10), jwtTemplates: new fG(b10), machines: new fa(b10), m2m: new fD(hH({ ...a10, skipApiVersionInUrl: true, requireSecretKey: false, useMachineSecretKey: true }), { secretKey: a10.secretKey, apiUrl: a10.apiUrl, jwtKey: a10.jwtKey }), oauthApplications: new fZ(b10), organizations: new fI(b10), organizationPermissions: new fK(b10), organizationRoles: new fM(b10), phoneNumbers: new f_(b10), proxyChecks: new f0(b10), redirectUrls: new f2(b10), roleSets: new f4(b10), sessions: new f8(b10), signInTokens: new ga(b10), signUps: new gc(b10), testingTokens: new gd(b10), users: new go(b10), waitlistEntries: new gq(b10), webhooks: new gs(b10), samlConnections: new f6(b10) };
        }
        var hM = (a10) => () => {
          let b10 = { ...a10 };
          return b10.secretKey = (b10.secretKey || "").substring(0, 7), b10.machineSecretKey = (b10.machineSecretKey || "").substring(0, 7), b10.jwtKey = (b10.jwtKey || "").substring(0, 7), b10.sessionToken = (b10.sessionToken || "").substring(0, 7), b10.tokenInHeader = (b10.tokenInHeader || "").substring(0, 7), b10.sessionTokenInCookie = (b10.sessionTokenInCookie || "").substring(0, 7), b10.refreshTokenInCookie = (b10.refreshTokenInCookie || "").substring(0, 7), b10.devBrowserToken = (b10.devBrowserToken || "").substring(0, 7), b10.handshakeToken = (b10.handshakeToken || "").substring(0, 7), { ...b10 };
        };
        function hN(a10, b10) {
          return { tokenType: eA.SessionToken, sessionClaims: null, sessionId: null, sessionStatus: b10 ?? null, userId: null, actor: null, orgId: null, orgRole: null, orgSlug: null, orgPermissions: null, factorVerificationAge: null, getToken: () => Promise.resolve(null), has: () => false, debug: hM(a10), isAuthenticated: false };
        }
        function hO(a10, b10) {
          let c10 = { id: null, subject: null, scopes: null, has: () => false, getToken: () => Promise.resolve(null), debug: hM(b10), isAuthenticated: false };
          switch (a10) {
            case eA.ApiKey:
              return { ...c10, tokenType: a10, name: null, claims: null, scopes: null, userId: null, orgId: null };
            case eA.M2MToken:
              return { ...c10, tokenType: a10, claims: null, scopes: null, machineId: null };
            case eA.OAuthToken:
              return { ...c10, tokenType: a10, scopes: null, userId: null, clientId: null, orgId: null, grantedOrgs: null };
            default:
              throw Error(`Invalid token type: ${a10}`);
          }
        }
        function hP() {
          return { isAuthenticated: false, tokenType: null, getToken: () => Promise.resolve(null), has: () => false, debug: () => ({}) };
        }
        var hQ = ({ authObject: a10, acceptsToken: b10 = eA.SessionToken }) => {
          if ("any" === b10) return a10;
          if (Array.isArray(b10)) return fy(a10.tokenType, b10) ? a10 : hP();
          if (!fy(a10.tokenType, b10)) return fz.has(b10) ? hO(b10, a10.debug?.()) : hN(a10.debug?.());
          return a10;
        }, hR = "signed-out", hS = "handshake", hT = "satellite-needs-syncing", hU = "session-token-and-uat-missing", hV = "token-type-mismatch", hW = "unexpected-error";
        function hX(a10) {
          let { authenticateContext: b10, headers: c10 = new Headers(), token: d10 } = a10;
          return { status: "signed-in", reason: null, message: null, proxyUrl: b10.proxyUrl || "", publishableKey: b10.publishableKey || "", isSatellite: b10.isSatellite || false, domain: b10.domain || "", signInUrl: b10.signInUrl || "", signUpUrl: b10.signUpUrl || "", afterSignInUrl: b10.afterSignInUrl || "", afterSignUpUrl: b10.afterSignUpUrl || "", isSignedIn: true, isAuthenticated: true, tokenType: a10.tokenType, toAuth: ({ treatPendingAsSignedOut: c11 = true } = {}) => {
            if (a10.tokenType === eA.SessionToken) {
              let { sessionClaims: e11 } = a10, f11 = (function(a11, b11, c12) {
                let d11, { actor: e12, sessionId: f12, sessionStatus: g11, userId: h10, orgId: i10, orgRole: j10, orgSlug: k2, orgPermissions: l2, factorVerificationAge: m2 } = ((a12) => {
                  let b12, c13, d12, e13, f13 = a12.fva ?? null, g12 = a12.sts ?? null;
                  if (2 === a12.v) {
                    if (a12.o) {
                      b12 = a12.o?.id, d12 = a12.o?.slg, a12.o?.rol && (c13 = `org:${a12.o?.rol}`);
                      let { org: f14 } = dW(a12.fea), { permissions: g13, featurePermissionMap: h11 } = (({ per: a13, fpm: b13 }) => {
                        if (!a13 || !b13) return { permissions: [], featurePermissionMap: [] };
                        let c14 = a13.split(",").map((a14) => a14.trim());
                        return { permissions: c14, featurePermissionMap: b13.split(",").map((a14) => ((a15, b14) => {
                          if (!/^\d+$/.test(a15)) return;
                          let c15 = a15.replace(/^0+/, "") || "0", d13 = [];
                          for (; "0" !== c15; ) {
                            let a16 = "", b15 = 0;
                            for (let d14 = 0; d14 < c15.length; d14++) {
                              let e14 = 10 * b15 + c15.charCodeAt(d14) - 48, f15 = Math.floor(e14 / 2);
                              (a16 || 0 !== f15) && (a16 += f15), b15 = e14 % 2;
                            }
                            d13.push(b15), c15 = a16 || "0";
                          }
                          for (0 === d13.length && d13.push(0); d13.length < b14; ) d13.push(0);
                          return d13;
                        })(a14.trim(), c14.length) ?? []) };
                      })({ per: a12.o?.per, fpm: a12.o?.fpm });
                      e13 = (function({ features: a13, permissions: b13, featurePermissionMap: c14 }) {
                        if (!a13 || !b13 || !c14) return [];
                        let d13 = [];
                        for (let e14 = 0; e14 < a13.length; e14++) {
                          let f15 = a13[e14];
                          if (e14 >= c14.length) continue;
                          let g14 = c14[e14];
                          if (g14) for (let a14 = 0; a14 < g14.length && a14 < b13.length; a14++) 1 === g14[a14] && d13.push(`org:${f15}:${b13[a14]}`);
                        }
                        return d13;
                      })({ features: f14, featurePermissionMap: h11, permissions: g13 });
                    }
                  } else b12 = a12.org_id, c13 = a12.org_role, d12 = a12.org_slug, e13 = a12.org_permissions;
                  return { sessionClaims: a12, sessionId: a12.sid, sessionStatus: g12, actor: a12.act, userId: a12.sub, orgId: b12, orgRole: c13, orgSlug: d12, orgPermissions: e13, factorVerificationAge: f13 };
                })(c12), n2 = hL(a11), o2 = ((a12) => {
                  let b12 = a12.agt;
                  if ("object" == typeof b12 && null !== b12 && "id" in b12 && "string" == typeof b12.id && b12.id) return { type: "agent", sub: b12.id, ..."tsk" in b12 && "string" == typeof b12.tsk ? { task_id: b12.tsk } : {} };
                })(c12), p2 = ((a12) => {
                  let { fetcher: b12, sessionToken: c13, sessionId: d12 } = a12 || {};
                  return async (a13 = {}) => d12 ? a13.template || void 0 !== a13.expiresInSeconds ? b12(d12, a13.template, a13.expiresInSeconds) : c13 : null;
                })({ sessionId: f12, sessionToken: b11, fetcher: async (a12, b12, c13) => (await n2.sessions.getToken(a12, b12 || "", c13)).jwt });
                return { tokenType: eA.SessionToken, ...o2 ? { agent: o2 } : {}, actor: e12, sessionClaims: c12, sessionId: f12, sessionStatus: g11, userId: h10, orgId: i10, orgRole: j10, orgSlug: k2, orgPermissions: l2, factorVerificationAge: m2, getToken: p2, has: (d11 = { orgId: i10, orgRole: j10, orgPermissions: l2, userId: h10, factorVerificationAge: m2, features: c12.fea || "", plans: c12.pla || "" }, (a12) => {
                  let b12;
                  return !!d11.userId && (b12 = [((a13, b13) => {
                    let { orgId: c13, orgRole: d12, orgPermissions: e13 } = b13, f13 = void 0 !== a13.role, g12 = void 0 !== a13.permission;
                    return f13 || g12 ? f13 && "string" != typeof a13.role || g12 && "string" != typeof a13.permission || !c13 || f13 && ("string" != typeof d12 || !d12 || d12.replace(/^(org:)*/, "org:") !== a13.role.replace(/^(org:)*/, "org:")) || g12 && (!Array.isArray(e13) || !e13.includes(a13.permission.replace(/^(org:)*/, "org:"))) ? "fail" : "pass" : "skip";
                  })(a12, d11), ((a13, b13) => {
                    let { features: c13, plans: d12 } = b13, e13 = void 0 !== a13.feature, f13 = void 0 !== a13.plan;
                    if (!e13 && !f13) return "skip";
                    if (e13 && "string" != typeof a13.feature || f13 && "string" != typeof a13.plan) return "fail";
                    if (e13) {
                      if ("string" != typeof c13 || !c13) return "fail";
                      try {
                        if (!dV(c13, a13.feature)) return "fail";
                      } catch {
                        return "fail";
                      }
                    }
                    if (f13) {
                      if ("string" != typeof d12 || !d12) return "fail";
                      try {
                        if (!dV(d12, a13.plan)) return "fail";
                      } catch {
                        return "fail";
                      }
                    }
                    return "pass";
                  })(a12, d11), ((a13, { factorVerificationAge: b13 }) => {
                    if (void 0 === a13.reverification) return "skip";
                    if (!b13 || !Array.isArray(b13) || 2 !== b13.length || !dU(b13[0]) || !dU(b13[1])) return "fail";
                    let c13 = ((a14) => {
                      let b14, c14;
                      if (!a14) return false;
                      let d13 = "string" == typeof a14 && dR.has(a14), e14 = "object" == typeof a14 && (b14 = a14.level, dQ.has(b14)) && "number" == typeof (c14 = a14.afterMinutes) && c14 > 0;
                      return (!!d13 || !!e14) && ((a15) => "string" == typeof a15 ? dP[a15] : a15).bind(null, a14);
                    })(a13.reverification);
                    if (!c13) return "fail";
                    let { level: d12, afterMinutes: e13 } = c13(), [f13, g12] = b13;
                    if (-1 === f13 && -1 === g12) return "fail";
                    let h11 = -1 !== f13 && e13 > f13, i11 = -1 !== g12 && e13 > g12;
                    switch (d12) {
                      case "first_factor":
                        return h11 ? "pass" : "fail";
                      case "second_factor":
                        if (-1 === g12) return h11 ? "pass" : "fail";
                        return i11 ? "pass" : "fail";
                      case "multi_factor":
                        if (-1 === g12) return h11 ? "pass" : "fail";
                        if (-1 === f13) return "fail";
                        return h11 && i11 ? "pass" : "fail";
                    }
                  })(a12, d11)]).some((a13) => "pass" === a13) && b12.every((a13) => "pass" === a13 || "skip" === a13);
                }), debug: hM({ ...a11, sessionToken: b11 }), isAuthenticated: true };
              })(b10, d10, e11);
              return c11 && "pending" === f11.sessionStatus ? hN(void 0, f11.sessionStatus) : f11;
            }
            let { machineData: e10 } = a10;
            var f10 = a10.tokenType;
            let g10 = { id: e10.id, subject: e10.subject, getToken: () => Promise.resolve(d10), has: () => false, debug: hM(b10), isAuthenticated: true };
            switch (f10) {
              case eA.ApiKey:
                return { ...g10, tokenType: f10, name: e10.name, claims: e10.claims, scopes: e10.scopes, userId: e10.subject.startsWith("user_") ? e10.subject : null, orgId: e10.subject.startsWith("org_") ? e10.subject : null };
              case eA.M2MToken:
                return { ...g10, tokenType: f10, claims: e10.claims, scopes: e10.scopes, machineId: e10.subject };
              case eA.OAuthToken:
                return { ...g10, tokenType: f10, scopes: e10.scopes, userId: e10.subject, clientId: e10.clientId, orgId: e10.orgId ?? null, grantedOrgs: e10.grantedOrgs ?? null };
              default:
                throw Error(`Invalid token type: ${f10}`);
            }
          }, headers: c10, token: d10 };
        }
        function hY(a10) {
          let { authenticateContext: b10, headers: c10 = new Headers(), reason: d10, message: e10 = "", tokenType: f10 } = a10;
          return hZ({ status: hR, reason: d10, message: e10, proxyUrl: b10.proxyUrl || "", publishableKey: b10.publishableKey || "", isSatellite: b10.isSatellite || false, domain: b10.domain || "", signInUrl: b10.signInUrl || "", signUpUrl: b10.signUpUrl || "", afterSignInUrl: b10.afterSignInUrl || "", afterSignUpUrl: b10.afterSignUpUrl || "", isSignedIn: false, isAuthenticated: false, tokenType: f10, toAuth: () => f10 === eA.SessionToken ? hN({ ...b10, status: hR, reason: d10, message: e10 }) : hO(f10, { reason: d10, message: e10, headers: c10 }), headers: c10, token: null });
        }
        var hZ = (a10) => {
          let b10 = new Headers(a10.headers || {});
          if (a10.message) try {
            b10.set(d6, a10.message);
          } catch {
          }
          if (a10.reason) try {
            b10.set(d8, a10.reason);
          } catch {
          }
          if (a10.status) try {
            b10.set(ea, a10.status);
          } catch {
          }
          return a10.headers = b10, a10;
        }, h$ = (i = null != (h = d$()) ? dv(dz(h)) : {}, ((a10, b10, c10) => {
          if (b10 && "object" == typeof b10 || "function" == typeof b10) for (let d10 of dy(b10)) dA.call(a10, d10) || void 0 === d10 || dw(a10, d10, { get: () => b10[d10], enumerable: !(c10 = dx(b10, d10)) || c10.enumerable });
          return a10;
        })(h && h.__esModule ? i : dw(i, "default", { value: h, enumerable: true }), h)), h_ = class extends URL {
          isCrossOrigin(a10) {
            return this.origin !== new URL(a10.toString()).origin;
          }
        }, h0 = (...a10) => new h_(...a10), h1 = class extends Request {
          constructor(a10, b10) {
            let c10, d10 = "string" != typeof a10 && "url" in a10 ? a10.url : String(a10);
            b10 ? c10 = b10 : "string" != typeof a10 && (c10 = new Proxy(a10, { get(a11, b11) {
              if ("signal" !== b11 && "body" !== b11) return Reflect.get(a11, b11, a11);
            } })), super(d10, c10), this.clerkUrl = this.deriveUrlFromHeaders(this), this.cookies = this.parseCookies(this);
          }
          toJSON() {
            return { url: this.clerkUrl.href, method: this.method, headers: JSON.stringify(Object.fromEntries(this.headers)), clerkUrl: this.clerkUrl.toString(), cookies: JSON.stringify(Object.fromEntries(this.cookies)) };
          }
          deriveUrlFromHeaders(a10) {
            let b10 = new URL(a10.url), c10 = a10.headers.get(em), d10 = a10.headers.get(el), e10 = a10.headers.get(en), f10 = b10.protocol, g10 = this.getFirstValueFromHeader(d10) ?? e10, h10 = this.getFirstValueFromHeader(c10) ?? f10?.replace(/[:/]/, ""), i10 = g10 && h10 ? `${h10}://${g10}` : b10.origin;
            if (i10 === b10.origin) return h0(b10);
            try {
              return h0(b10.pathname + b10.search, i10);
            } catch {
              return h0(b10);
            }
          }
          getFirstValueFromHeader(a10) {
            return a10?.split(",")[0];
          }
          parseCookies(a10) {
            return new Map(Object.entries((0, h$.parse)(a10.headers.get("cookie") || "")));
          }
        }, h2 = (...a10) => a10[0] && "object" == typeof a10[0] && "clerkUrl" in a10[0] && "cookies" in a10[0] ? a10[0] : new h1(...a10), h3 = (a10) => a10.split(";")[0]?.split("=")[0], h4 = (a10) => a10.split(";")[0]?.split("=")[1];
        async function h5(a10, b10) {
          let { data: c10, errors: d10 } = dt(a10);
          if (d10) return { errors: d10 };
          let { header: e10 } = c10, { kid: f10 } = e10;
          if ("cl_B7d4PD222AAA" !== e10.cat && fh(e10.cat)) return ft.includes(e10.typ) ? { errors: [new c7({ reason: cY, message: "OAuth access tokens cannot be verified with verifyToken(). Use authenticateRequest(request, { acceptsToken: 'oauth_token', audience }) instead." })] } : { errors: [new c7({ action: c5, reason: cY, message: "Invalid session token category." })] };
          if (!b10.jwtKey && !b10.secretKey) return { errors: [new c7({ action: c6, message: "Failed to resolve JWK during verification.", reason: c2 })] };
          try {
            let c11 = await fl({ ...b10, kid: f10, pem: b10.jwtKey });
            return await du(a10, { ...b10, key: c11 });
          } catch (a11) {
            return { errors: [a11] };
          }
        }
        function h6(a10, b10, c10) {
          if (cS(b10)) {
            let d10, e10;
            switch (b10.status) {
              case 401:
                d10 = "secret-key-invalid", e10 = b10.errors[0]?.message || "Invalid secret key";
                break;
              case 404:
                d10 = c8, e10 = c10;
                break;
              default:
                d10 = c9, e10 = b10.errors[0]?.message || "Unexpected error";
            }
            return { data: void 0, tokenType: a10, errors: [new db({ message: e10, code: d10, status: b10.status })] };
          }
          return { data: void 0, tokenType: a10, errors: [new db({ message: "Unexpected error", code: c9, status: b10.status })] };
        }
        async function h7(a10, b10) {
          if (fs(a10)) {
            let c10;
            try {
              let { data: b11, errors: d10 } = dt(a10);
              if (d10) throw d10[0];
              c10 = b11;
            } catch (a11) {
              return { data: void 0, tokenType: eA.M2MToken, errors: [new db({ code: c8, message: a11.message })] };
            }
            return "string" == typeof c10.payload.sub && c10.payload.sub.startsWith(fo) ? fB(a10, c10, b10) : ft.includes(c10.header.typ) ? (async function(a11, b11, c11) {
              let { audience: d10, ...e10 } = c11, f10 = await fA(a11, b11.header, e10, ft);
              if ("error" in f10) return { data: void 0, tokenType: eA.OAuthToken, errors: [f10.error] };
              let g10 = (function(a12, b12) {
                try {
                  dn(a12, b12);
                } catch (a13) {
                  return new db({ code: da, message: a13.message });
                }
              })(f10.payload.aud, d10);
              return g10 ? { data: void 0, tokenType: eA.OAuthToken, errors: [g10] } : { data: fe.fromJwtPayload(f10.payload, c11.clockSkewInMs), tokenType: eA.OAuthToken, errors: void 0 };
            })(a10, c10, b10) : { data: void 0, tokenType: eA.OAuthToken, errors: [new db({ code: da, message: `Invalid JWT type: ${c10.header.typ ?? "missing"}. Expected one of: ${ft.join(", ")} for OAuth, or sub starting with 'mch_' for M2M` })] };
          }
          if (a10.startsWith("mt_")) return (async function(a11, b11) {
            try {
              let c10 = hL(b11);
              return { data: await c10.m2m.verify({ token: a11 }), tokenType: eA.M2MToken, errors: void 0 };
            } catch (a12) {
              return h6(eA.M2MToken, a12, "Machine token not found");
            }
          })(a10, b10);
          if (a10.startsWith(fp)) return (async function(a11, b11) {
            try {
              let c10 = hL(b11);
              return { data: await c10.idPOAuthAccessToken.verify(a11, { audience: b11.audience }), tokenType: eA.OAuthToken, errors: void 0 };
            } catch (a12) {
              if (a12 instanceof c7) return { data: void 0, tokenType: eA.OAuthToken, errors: [new db({ code: da, message: a12.message })] };
              return h6(eA.OAuthToken, a12, "OAuth token not found");
            }
          })(a10, b10);
          if (a10.startsWith("ak_")) return (async function(a11, b11) {
            try {
              let c10 = hL(b11);
              return { data: await c10.apiKeys.verify(a11), tokenType: eA.ApiKey, errors: void 0 };
            } catch (a12) {
              return h6(eA.ApiKey, a12, "API key not found");
            }
          })(a10, b10);
          throw Error("Unknown machine token type");
        }
        var h8 = class {
          constructor(a10, b10, c10) {
            this.authenticateContext = a10, this.options = b10, this.organizationMatcher = c10;
          }
          isRequestEligibleForHandshake() {
            let { accept: a10, method: b10, secFetchDest: c10 } = this.authenticateContext;
            return "GET" === b10 && !!("document" === c10 || "iframe" === c10 || !c10 && a10?.startsWith("text/html"));
          }
          buildRedirectToHandshake(a10) {
            if (!this.authenticateContext?.clerkUrl) throw Error("Missing clerkUrl in authenticateContext");
            let b10 = this.removeDevBrowserFromURL(this.authenticateContext.clerkUrl), c10 = this.authenticateContext.frontendApi.startsWith("http") ? this.authenticateContext.frontendApi : `https://${this.authenticateContext.frontendApi}`, d10 = new URL("v1/client/handshake", c10 = c10.replace(/\/+$/, "") + "/");
            d10.searchParams.append("redirect_url", b10?.href || ""), d10.searchParams.append("__clerk_api_version", d1), d10.searchParams.append(d3.SuffixedCookies, this.authenticateContext.usesSuffixedCookies().toString()), d10.searchParams.append(d3.HandshakeReason, a10), d10.searchParams.append(d3.HandshakeFormat, "nonce"), this.authenticateContext.sessionToken && d10.searchParams.append(d3.Session, this.authenticateContext.sessionToken), "development" === this.authenticateContext.instanceType && this.authenticateContext.devBrowserToken && d10.searchParams.append(d3.DevBrowser, this.authenticateContext.devBrowserToken);
            let e10 = this.getOrganizationSyncTarget(this.authenticateContext.clerkUrl, this.organizationMatcher);
            return e10 && this.getOrganizationSyncQueryParams(e10).forEach((a11, b11) => {
              d10.searchParams.append(b11, a11);
            }), new Headers({ [eo]: d10.href });
          }
          async getCookiesFromHandshake() {
            let a10 = [];
            if (this.authenticateContext.handshakeNonce) try {
              let b10 = await this.authenticateContext.apiClient?.clients.getHandshakePayload({ nonce: this.authenticateContext.handshakeNonce });
              b10 && a10.push(...b10.directives);
            } catch (a11) {
              console.error("Clerk: HandshakeService: error getting handshake payload:", a11);
            }
            else if (this.authenticateContext.handshakeToken) {
              let b10 = await (async function(a11, b11) {
                let { secretKey: c10, jwtKey: d10 } = b11, { data: e10, errors: f10 } = dt(a11);
                if (f10) throw f10[0];
                let { kid: g10 } = e10.header;
                if (!d10 && !c10) throw new c7({ action: c6, message: "Failed to resolve JWK during handshake verification.", reason: c2 });
                return (async function(a12, { key: b12 }) {
                  let { data: c11, errors: d11 } = dt(a12);
                  if (d11) throw d11[0];
                  let { header: e11, payload: f11 } = c11, { typ: g11, alg: h10 } = e11;
                  if (dp(g11), dq(h10), void 0 !== e11.cat && fh(e11.cat)) throw new c7({ action: c5, reason: cY, message: "Invalid handshake token category." });
                  let { data: i10, errors: j10 } = await dr(c11, b12);
                  if (j10) throw new c7({ reason: c0, message: `Error verifying handshake token. ${j10[0]}` });
                  if (!i10) throw new c7({ reason: cZ, message: "Handshake signature is invalid." });
                  return f11;
                })(a11, { key: await fl({ ...b11, kid: g10, pem: d10 }) });
              })(this.authenticateContext.handshakeToken, this.authenticateContext);
              b10 && Array.isArray(b10.handshake) && a10.push(...b10.handshake);
            }
            return a10;
          }
          async resolveHandshake() {
            let a10 = new Headers({ "Access-Control-Allow-Origin": "null", "Access-Control-Allow-Credentials": "true" }), b10 = await this.getCookiesFromHandshake(), c10 = "";
            if (b10.forEach((b11) => {
              a10.append("Set-Cookie", b11), h3(b11).startsWith(d2.Session) && (c10 = h4(b11));
            }), "development" === this.authenticateContext.instanceType) {
              let b11 = new URL(this.authenticateContext.clerkUrl);
              b11.searchParams.delete(d3.Handshake), b11.searchParams.delete(d3.HandshakeHelp), b11.searchParams.delete(d3.DevBrowser), b11.searchParams.delete(d3.HandshakeNonce), a10.append(eo, b11.toString()), a10.set(ec, "no-store");
            }
            if ("" === c10) return hY({ tokenType: eA.SessionToken, authenticateContext: this.authenticateContext, reason: "session-token-missing", message: "", headers: a10 });
            let { data: d10, errors: [e10] = [] } = await h5(c10, this.authenticateContext);
            if (d10) return hX({ tokenType: eA.SessionToken, authenticateContext: this.authenticateContext, sessionClaims: d10, headers: a10, token: c10 });
            if ("development" === this.authenticateContext.instanceType && (e10?.reason === cX || e10?.reason === c$ || e10?.reason === c_)) {
              let b11 = new c7({ action: e10.action, message: e10.message, reason: e10.reason });
              b11.tokenCarrier = "cookie", console.error(`Clerk: Clock skew detected. This usually means that your system clock is inaccurate. Clerk will attempt to account for the clock skew in development.

To resolve this issue, make sure your system's clock is set to the correct time (e.g. turn off and on automatic time synchronization).

---

${b11.getFullMessage()}`);
              let { data: d11, errors: [f10] = [] } = await h5(c10, { ...this.authenticateContext, clockSkewInMs: 864e5 });
              if (d11) return hX({ tokenType: eA.SessionToken, authenticateContext: this.authenticateContext, sessionClaims: d11, headers: a10, token: c10 });
              throw Error(f10?.message || "Clerk: Handshake retry failed.");
            }
            throw Error(e10?.message || "Clerk: Handshake failed.");
          }
          handleTokenVerificationErrorInDevelopment(a10) {
            if (a10.reason === cZ) throw Error("Clerk: Handshake token verification failed due to an invalid signature. If you have switched Clerk keys locally, clear your cookies and try again.");
            throw Error(`Clerk: Handshake token verification failed: ${a10.getFullMessage()}.`);
          }
          checkAndTrackRedirectLoop(a10) {
            if (3 === this.authenticateContext.handshakeRedirectLoopCounter) return true;
            let b10 = this.authenticateContext.handshakeRedirectLoopCounter + 1, c10 = d2.RedirectCount;
            return a10.append("Set-Cookie", `${c10}=${b10}; SameSite=Lax; HttpOnly; Max-Age=2`), false;
          }
          removeDevBrowserFromURL(a10) {
            let b10 = new URL(a10);
            return b10.searchParams.delete(d3.DevBrowser), b10.searchParams.delete(d3.LegacyDevBrowser), b10;
          }
          getOrganizationSyncTarget(a10, b10) {
            return b10.findTarget(a10);
          }
          getOrganizationSyncQueryParams(a10) {
            let b10 = /* @__PURE__ */ new Map();
            return "personalAccount" === a10.type && b10.set("organization_id", ""), "organization" === a10.type && (a10.organizationId && b10.set("organization_id", a10.organizationId), a10.organizationSlug && b10.set("organization_id", a10.organizationSlug)), b10;
          }
        }, h9 = class {
          constructor(a10) {
            this.organizationPattern = this.createMatcher(a10?.organizationPatterns), this.personalAccountPattern = this.createMatcher(a10?.personalAccountPatterns);
          }
          createMatcher(a10) {
            if (!a10) return null;
            try {
              var b10, c10, d10, e10, f10, g10, h10;
              try {
                return b10 = void 0, c10 = [], d10 = dZ(a10, c10, b10), e10 = c10, f10 = b10, void 0 === f10 && (f10 = {}), g10 = f10.decode, h10 = void 0 === g10 ? function(a11) {
                  return a11;
                } : g10, function(a11) {
                  var b11 = d10.exec(a11);
                  if (!b11) return false;
                  for (var c11 = b11[0], f11 = b11.index, g11 = /* @__PURE__ */ Object.create(null), i10 = 1; i10 < b11.length; i10++) !(function(a12) {
                    if (void 0 !== b11[a12]) {
                      var c12 = e10[a12 - 1];
                      "*" === c12.modifier || "+" === c12.modifier ? g11[c12.name] = b11[a12].split(c12.prefix + c12.suffix).map(function(a13) {
                        return h10(a13, c12);
                      }) : g11[c12.name] = h10(b11[a12], c12);
                    }
                  })(i10);
                  return { path: c11, index: f11, params: g11 };
                };
              } catch (a11) {
                throw Error(`Invalid path and options: Consult the documentation of path-to-regexp here: https://github.com/pillarjs/path-to-regexp/tree/6.x
${a11.message}`);
              }
            } catch (b11) {
              throw Error(`Invalid pattern "${a10}": ${b11}`);
            }
          }
          findTarget(a10) {
            let b10 = this.findOrganizationTarget(a10);
            return b10 || this.findPersonalAccountTarget(a10);
          }
          findOrganizationTarget(a10) {
            if (!this.organizationPattern) return null;
            try {
              let b10 = this.organizationPattern(a10.pathname);
              if (!b10 || !("params" in b10)) return null;
              let c10 = b10.params;
              if (c10.id) return { type: "organization", organizationId: c10.id };
              if (c10.slug) return { type: "organization", organizationSlug: c10.slug };
              return null;
            } catch (a11) {
              return console.error("Failed to match organization pattern:", a11), null;
            }
          }
          findPersonalAccountTarget(a10) {
            if (!this.personalAccountPattern) return null;
            try {
              return this.personalAccountPattern(a10.pathname) ? { type: "personalAccount" } : null;
            } catch (a11) {
              return console.error("Failed to match personal account pattern:", a11), null;
            }
          }
        }, ia = Object.values(eA);
        function ib(a10, b10, c10) {
          return fy(a10, b10) ? null : hY({ tokenType: "string" == typeof b10 ? b10 : a10, authenticateContext: c10, reason: hV });
        }
        var ic = (a10) => {
          let { isSignedIn: b10, isAuthenticated: c10, proxyUrl: d10, reason: e10, message: f10, publishableKey: g10, isSatellite: h10, domain: i10 } = a10;
          return { isSignedIn: b10, isAuthenticated: c10, proxyUrl: d10, reason: e10, message: f10, publishableKey: g10, isSatellite: h10, domain: i10 };
        }, id = { secretKey: "", machineSecretKey: "", jwtKey: "", apiUrl: void 0, apiVersion: void 0, userAgent: void 0, proxyUrl: "", publishableKey: "", isSatellite: false, domain: "", audience: "" }, ie = /* @__PURE__ */ new Set(["connection", "keep-alive", "proxy-authenticate", "proxy-authorization", "te", "trailer", "transfer-encoding", "upgrade"]);
        function ig(a10) {
          let b10 = a10.get("connection");
          return b10 ? new Set(b10.split(",").map((a11) => a11.trim().toLowerCase()).filter((a11) => a11.length > 0)) : /* @__PURE__ */ new Set();
        }
        var ih = /* @__PURE__ */ new Set(["content-encoding", "content-length"]);
        function ii(a10) {
          for (; a10.endsWith("/"); ) a10 = a10.slice(0, -1);
          return a10;
        }
        function ij(a10, b10, c10) {
          return new Response(JSON.stringify({ errors: [{ code: a10, message: b10 }] }), { status: c10, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
        }
        var ik = class extends Error {
          statusCode = 400;
          constructor(a10, b10) {
            super(`Malformed encoding in URL path: ${a10}`), this.name = "MalformedURLError", this.cause = b10;
          }
        };
        URLSearchParams, a.i(92999), a.i(51564), a.i(63072), new Set(Object.values({ NOT_FOUND: 404, FORBIDDEN: 403, UNAUTHORIZED: 401 }));
        let il = "NEXT_HTTP_ERROR_FALLBACK;404";
        a.i(64445), a.i(87020);
        let im = "x-middleware-rewrite", io = "x-middleware-next", ip = "Location", iq = "next-url", ir = "next-action", is = "x-nextjs-data", it = (a10, b10, c10) => (a10.headers.set(b10, c10), a10), iu = "__clerk_db_jwt";
        var iv = a.i(33445);
        let iw = /* @__PURE__ */ new Set(["sessionToken", "tokenInHeader", "sessionTokenInCookie", "secretKey", "jwtKey"]), ix = (a10) => {
          if (!a10 || "string" != typeof a10) return a10;
          try {
            return (a10 || "").replace(/^(sk_(live|test)_)(.+?)(.{3})$/, "$1*********$4");
          } catch {
            return "";
          }
        }, iy = (a10, b10) => b10 && iw.has(b10) && "string" == typeof a10 ? a10.substring(0, 7) : Array.isArray(a10) ? a10.map((a11) => iy(a11)) : a10 && "object" == typeof a10 ? Object.fromEntries(Object.entries(a10).map(([a11, b11]) => [a11, iy(b11, a11)])) : ix(a10), iz = (a10) => (Array.isArray(a10) ? a10 : [a10]).map((a11) => "string" == typeof a11 ? ix(a11) : JSON.stringify(iy(a11), null, 2)).join(", "), iA = /* @__PURE__ */ Symbol.for("clerk_use_cache_error");
        class iB extends (jw = Error, jv = iA, jw) {
          constructor(a10, b10) {
            super(a10), this.originalError = b10, this[jv] = true, this.name = "ClerkUseCacheError";
          }
        }
        let iC = /inside\s+["']use cache["']|["']use cache["'].*(?:headers|cookies)|(?:headers|cookies).*["']use cache["']/i, iD = /cache scope/i, iE = /dynamic data source/i, iF = /Route .*? needs to bail out of prerendering at this point because it used .*?./, iG = (a10) => {
          if (!(a10 instanceof Error) || !("message" in a10)) return false;
          let { message: b10 } = a10, c10 = b10.toLowerCase();
          return iF.test(b10) || c10.includes("dynamic server usage") || c10.includes("this page needs to bail out of prerendering") || c10.includes("during prerendering");
        }, iH = `Clerk: auth() and currentUser() cannot be called inside a "use cache" function. These functions access \`headers()\` internally, which is a dynamic API not allowed in cached contexts.

To fix this, call auth() outside the cached function and pass the values you need as arguments:

  import { auth, clerkClient } from '@clerk/nextjs/server';

  async function getCachedUser(userId: string) {
    "use cache";
    const client = await clerkClient();
    return client.users.getUser(userId);
  }

  // In your component/page:
  const { userId } = await auth();
  if (userId) {
    const user = await getCachedUser(userId);
  }`, iI = /* @__PURE__ */ Symbol.for("@clerk/shared.telemetryNoticeShown"), iJ = ["Attention: Clerk collects telemetry data from its SDKs when connected to development instances.", "The data collected is used to inform Clerk's product roadmap.", "To learn more, including how to opt-out from the telemetry program, visit: https://clerk.com/docs/telemetry."];
        var iK = class {
          #c;
          #d = 864e5;
          constructor(a10) {
            this.#c = a10;
          }
          isEventThrottled(a10) {
            let b10 = Date.now(), c10 = this.#e(a10), d10 = this.#c.getItem(c10);
            return !!d10 && !(b10 - d10 > this.#d) || (this.#c.setItem(c10, b10), false);
          }
          #e(a10) {
            let { sk: b10, pk: c10, payload: d10, ...e10 } = a10, f10 = { ...d10, ...e10 };
            return JSON.stringify(Object.keys({ ...d10, ...e10 }).sort().map((a11) => f10[a11]));
          }
        }, iL = class {
          #f = "clerk_telemetry_throttler";
          getItem(a10) {
            return this.#g()[a10];
          }
          setItem(a10, b10) {
            try {
              let c10 = this.#g();
              c10[a10] = b10, localStorage.setItem(this.#f, JSON.stringify(c10));
            } catch (a11) {
              a11 instanceof DOMException && ("QuotaExceededError" === a11.name || "NS_ERROR_DOM_QUOTA_REACHED" === a11.name) && localStorage.length > 0 && localStorage.removeItem(this.#f);
            }
          }
          removeItem(a10) {
            try {
              let b10 = this.#g();
              delete b10[a10], localStorage.setItem(this.#f, JSON.stringify(b10));
            } catch {
            }
          }
          #g() {
            try {
              let a10 = localStorage.getItem(this.#f);
              if (!a10) return {};
              return JSON.parse(a10);
            } catch {
              return {};
            }
          }
          static isSupported() {
            return false;
          }
        }, iM = class {
          #c = /* @__PURE__ */ new Map();
          #h = 1e4;
          getItem(a10) {
            return this.#c.size > this.#h ? void this.#c.clear() : this.#c.get(a10);
          }
          setItem(a10, b10) {
            this.#c.set(a10, b10);
          }
          removeItem(a10) {
            this.#c.delete(a10);
          }
        };
        let iN = /* @__PURE__ */ new Set(["error", "warn", "info", "debug", "trace"]);
        var iO = class {
          #i;
          #j;
          #k = {};
          #l = [];
          #m = null;
          constructor(a10) {
            this.#i = { maxBufferSize: a10.maxBufferSize ?? 5, samplingRate: a10.samplingRate ?? 1, perEventSampling: a10.perEventSampling ?? true, disabled: a10.disabled ?? false, debug: a10.debug ?? false, endpoint: "https://clerk-telemetry.com" }, a10.clerkVersion ? this.#k.clerkVersion = a10.clerkVersion ?? "" : this.#k.clerkVersion = "", this.#k.sdk = a10.sdk, this.#k.sdkVersion = a10.sdkVersion, this.#k.publishableKey = a10.publishableKey ?? "";
            let b10 = cG(a10.publishableKey);
            b10 && (this.#k.instanceType = b10.instanceType), a10.secretKey && (this.#k.secretKey = a10.secretKey.substring(0, 16));
            let c10 = iL.isSupported() ? new iL() : new iM();
            this.#j = new iK(c10), (function(a11 = {}) {
              if (!a11.skip) try {
                if (void 0 !== globalThis.EdgeRuntime || !("u" < typeof process) && process.env && cn.some((a12) => dJ(process.env[a12])) || globalThis[iI]) return;
                if ("u" > typeof console && "function" == typeof console.log) {
                  for (let a12 of iJ) console.log(a12);
                  console.log("");
                }
                globalThis[iI] = true;
              } catch {
              }
            })({ skip: !this.isEnabled });
          }
          get isEnabled() {
            return !("development" !== this.#k.instanceType || this.#i.disabled || "u" > typeof process && process.env && dJ(process.env.CLERK_TELEMETRY_DISABLED));
          }
          get isDebug() {
            return this.#i.debug || "u" > typeof process && process.env && dJ(process.env.CLERK_TELEMETRY_DEBUG);
          }
          record(a10) {
            try {
              let b10 = this.#n(a10.event, a10.payload);
              if (this.#o(b10.event, b10), !this.#p(b10, a10.eventSamplingRate)) return;
              this.#l.push({ kind: "event", value: b10 }), this.#q();
            } catch (a11) {
              console.error("[clerk/telemetry] Error recording telemetry event", a11);
            }
          }
          recordLog(a10) {
            try {
              if (!this.#r(a10)) return;
              let b10 = "string" == typeof a10?.level && iN.has(a10.level), c10 = "string" == typeof a10?.message && a10.message.trim().length > 0, d10 = null, e10 = a10?.timestamp;
              if ("number" == typeof e10 || "string" == typeof e10) {
                let a11 = new Date(e10);
                Number.isNaN(a11.getTime()) || (d10 = a11);
              }
              if (!b10 || !c10 || null === d10) {
                this.isDebug && "u" > typeof console && console.warn("[clerk/telemetry] Dropping invalid telemetry log entry", { levelIsValid: b10, messageIsValid: c10, timestampIsValid: null !== d10 });
                return;
              }
              let f10 = this.#s(), g10 = { sdk: f10.name, sdkv: f10.version, cv: this.#k.clerkVersion ?? "", lvl: a10.level, msg: a10.message, ts: d10.toISOString(), pk: this.#k.publishableKey || null, payload: this.#t(a10.context) };
              this.#l.push({ kind: "log", value: g10 }), this.#q();
            } catch (a11) {
              console.error("[clerk/telemetry] Error recording telemetry log entry", a11);
            }
          }
          #p(a10, b10) {
            return this.isEnabled && !this.isDebug && this.#u(a10, b10);
          }
          #r(a10) {
            return true;
          }
          #u(a10, b10) {
            let c10 = Math.random();
            return !!(c10 <= this.#i.samplingRate && (false === this.#i.perEventSampling || void 0 === b10 || c10 <= b10)) && !this.#j.isEventThrottled(a10);
          }
          #q() {
            this.#v();
          }
          #v() {
            let a10 = [...this.#l];
            if (this.#l = [], this.#m = null, 0 === a10.length) return;
            let b10 = a10.filter((a11) => "event" === a11.kind).map((a11) => a11.value), c10 = a10.filter((a11) => "log" === a11.kind).map((a11) => a11.value);
            b10.length > 0 && fetch(new URL("/v1/event", this.#i.endpoint), { headers: { "Content-Type": "application/json" }, keepalive: true, method: "POST", body: JSON.stringify({ events: b10 }) }).catch(() => void 0), c10.length > 0 && fetch(new URL("/v1/logs", this.#i.endpoint), { headers: { "Content-Type": "application/json" }, keepalive: true, method: "POST", body: JSON.stringify({ logs: c10 }) }).catch(() => void 0);
          }
          #o(a10, b10) {
            this.isDebug && (void 0 !== console.groupCollapsed ? (console.groupCollapsed("[clerk/telemetry]", a10), console.log(b10), console.groupEnd()) : console.log("[clerk/telemetry]", a10, b10));
          }
          #s() {
            return { name: this.#k.sdk, version: this.#k.sdkVersion };
          }
          #n(a10, b10) {
            let c10 = this.#s();
            return { event: a10, cv: this.#k.clerkVersion ?? "", it: this.#k.instanceType ?? "", sdk: c10.name, sdkv: c10.version, ...this.#k.publishableKey ? { pk: this.#k.publishableKey } : {}, ...this.#k.secretKey ? { sk: this.#k.secretKey } : {}, payload: b10 };
          }
          #t(a10) {
            if (null == a10 || "object" != typeof a10) return null;
            try {
              let b10 = JSON.parse(JSON.stringify(a10));
              if (b10 && "object" == typeof b10 && !Array.isArray(b10)) return b10;
              return null;
            } catch {
              return null;
            }
          }
        };
        process.env.NEXT_PUBLIC_CLERK_JS_VERSION, process.env.NEXT_PUBLIC_CLERK_JS_URL, process.env.NEXT_PUBLIC_CLERK_UI_URL, process.env.NEXT_PUBLIC_CLERK_UI_VERSION;
        let iP = process.env.CLERK_API_VERSION || "v1", iQ = process.env.CLERK_SECRET_KEY || "", iR = process.env.CLERK_MACHINE_SECRET_KEY || "", iS = "pk_test_ZW5oYW5jZWQtc3RhcmZpc2gtNDc2OS5jbGVyay5hY2NvdW50cy5kZXYk", iT = process.env.CLERK_ENCRYPTION_KEY || "", iU = process.env.CLERK_API_URL || (j = cG(iS)?.frontendApi, j?.startsWith("clerk.") && cr.some((a10) => j?.endsWith(a10)) ? cw : cu.some((a10) => j?.endsWith(a10)) ? "https://api.lclclerk.com" : cv.some((a10) => j?.endsWith(a10)) ? "https://api.clerkstage.dev" : cw), iV = process.env.NEXT_PUBLIC_CLERK_DOMAIN || "", iW = process.env.NEXT_PUBLIC_CLERK_PROXY_URL || "", iX = dJ(process.env.NEXT_PUBLIC_CLERK_IS_SATELLITE) || false, iY = process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL || "", iZ = process.env.NEXT_PUBLIC_CLERK_SIGN_UP_URL || "", i$ = dJ(process.env.NEXT_PUBLIC_CLERK_TELEMETRY_DISABLED), i_ = dJ(process.env.NEXT_PUBLIC_CLERK_TELEMETRY_DEBUG), i0 = dJ(process.env.NEXT_PUBLIC_CLERK_KEYLESS_DISABLED) || false, i1 = { secretKey: iQ, publishableKey: iS, apiUrl: iU, apiVersion: iP, userAgent: "@clerk/nextjs@7.12.4", proxyUrl: iW, domain: iV, isSatellite: iX, machineSecretKey: iR, sdkMetadata: { name: "@clerk/nextjs", version: "7.12.4", environment: "production" }, telemetry: { disabled: i$, debug: i_ } }, i2 = (a10) => {
          var b10;
          let c10, d10, e10, f10, g10, h10;
          return d10 = hL(c10 = { ...{ ...i1, ...a10 } }), e10 = ey(id, (b10 = { options: c10, apiClient: d10 }).options), f10 = b10.apiClient, g10 = { authenticateRequest: (a11, b11 = {}) => {
            let { apiUrl: c11, apiVersion: d11, userAgent: g11 } = e10, h11 = ey(e10, b11);
            return (async (a12, b12) => {
              let c12 = await (async (a13, b13) => new eB(b13.publishableKey ? await (async function(a14, b14 = globalThis.crypto.subtle) {
                var c13;
                let d13 = new TextEncoder().encode(a14);
                return (c13 = String.fromCharCode(...new Uint8Array(await b14.digest("sha-1", d13))), "u" > typeof btoa && "function" == typeof btoa ? btoa(c13) : void 0 !== globalThis.Buffer ? globalThis.Buffer.from(c13).toString("base64") : c13).replace(/\+/gi, "-").replace(/\//gi, "_").substring(0, 8);
              })(b13.publishableKey, df.crypto.subtle) : "", a13, b13))(h2(a12), b12), d12 = b12.acceptsToken ?? eA.SessionToken;
              if ("any" === d12 || ia.includes(d12) || Array.isArray(d12) && d12.every((a13) => ia.includes(a13)) || dH(`Clerk: Invalid acceptsToken: ${JSON.stringify(d12)}. Use 'any', one of ${ia.map((a13) => `'${a13}'`).join(", ")}, or an array of them. In a future version of Clerk, this will throw an error.`), d12 !== eA.M2MToken && (ez(c12.secretKey), c12.isSatellite)) {
                var e11 = c12.signInUrl, f11 = c12.secretKey;
                if (!e11 && cJ(f11)) throw Error("Missing signInUrl. Pass a signInUrl for dev instances if an app is satellite");
                if (c12.signInUrl && c12.origin && (function(a13, b13) {
                  let c13;
                  try {
                    c13 = new URL(a13);
                  } catch {
                    throw Error("The signInUrl needs to have a absolute url format.");
                  }
                  if (c13.origin === b13) throw Error("The signInUrl needs to be on a different origin than your satellite application.");
                })(c12.signInUrl, c12.origin), !(c12.proxyUrl || c12.domain)) throw Error("Missing domain and proxyUrl. A satellite application needs to specify a domain or a proxyUrl");
              }
              d12 === eA.M2MToken && (function(a13) {
                if (!a13.machineSecretKey && !a13.secretKey) throw Error("Machine token authentication requires either a Machine secret key or a Clerk secret key. Ensure a Clerk secret key or Machine secret key is set.");
              })(c12);
              let g12 = new h9(b12.organizationSyncOptions), h12 = new h8(c12, { organizationSyncOptions: b12.organizationSyncOptions }, g12);
              function i10(a13, b13, c13, d13) {
                if (!h12.isRequestEligibleForHandshake()) return hY({ tokenType: eA.SessionToken, authenticateContext: a13, reason: b13, message: c13 });
                let e12 = d13 ?? h12.buildRedirectToHandshake(b13);
                return (e12.get(eo) && e12.set(ec, "no-store"), h12.checkAndTrackRedirectLoop(e12)) ? (console.log(b13 === hT ? "Clerk: Satellite-domain authentication resulted in an infinite redirect loop. Check that this request is using a configured primary or satellite domain for the production instance. For preview deployments, use a development/staging Clerk instance or a supported configured preview-domain setup." : "Clerk: Refreshing the session token resulted in an infinite redirect loop. This usually means that your Clerk instance keys do not match - make sure to copy the correct publishable and secret keys from the Clerk dashboard."), hY({ tokenType: eA.SessionToken, authenticateContext: a13, reason: b13, message: c13 })) : (function(a14, b14, c14 = "", d14) {
                  return hZ({ status: hS, reason: b14, message: c14, publishableKey: a14.publishableKey || "", isSatellite: a14.isSatellite || false, domain: a14.domain || "", proxyUrl: a14.proxyUrl || "", signInUrl: a14.signInUrl || "", signUpUrl: a14.signUpUrl || "", afterSignInUrl: a14.afterSignInUrl || "", afterSignUpUrl: a14.afterSignUpUrl || "", isSignedIn: false, isAuthenticated: false, tokenType: eA.SessionToken, toAuth: () => null, headers: d14, token: null });
                })(a13, b13, c13, e12);
              }
              async function j10(d13, e12) {
                let f12;
                if (!(d13 instanceof c7)) return hY({ tokenType: eA.SessionToken, authenticateContext: c12, reason: hW });
                if (d13.reason === cX && c12.refreshTokenInCookie && "GET" === a12.method) {
                  let { data: d14, error: e13 } = await (async function(c13) {
                    let { data: d15, error: e14 } = await (async function(c14) {
                      if (!b12.apiClient) return { data: null, error: { message: "An apiClient is needed to perform token refresh.", cause: { reason: "missing-api-client" } } };
                      let { sessionToken: d16, refreshTokenInCookie: e15 } = c14;
                      if (!d16) return { data: null, error: { message: "Session token must be provided.", cause: { reason: "missing-session-token" } } };
                      if (!e15) return { data: null, error: { message: "Refresh token must be provided.", cause: { reason: "missing-refresh-token" } } };
                      let { data: f14, errors: g14 } = dt(d16);
                      if (!f14 || g14) return { data: null, error: { message: "Unable to decode the expired session token.", cause: { reason: "expired-session-token-decode-failed", errors: g14 } } };
                      if (!f14?.payload?.sid) return { data: null, error: { message: "Expired session token is missing the `sid` claim.", cause: { reason: "expired-session-token-missing-sid-claim" } } };
                      try {
                        return { data: (await b12.apiClient.sessions.refreshSession(f14.payload.sid, { format: "cookie", suffixed_cookies: c14.usesSuffixedCookies(), expired_token: d16 || "", refresh_token: e15 || "", request_origin: c14.clerkUrl.origin, request_headers: Object.fromEntries(Array.from(a12.headers.entries()).map(([a13, b13]) => [a13, [b13]])) })).cookies, error: null };
                      } catch (a13) {
                        if (!a13?.errors?.length) return { data: null, error: { message: "Unexpected Server/BAPI error", cause: { reason: "unexpected-bapi-error", errors: [a13] } } };
                        if ("unexpected_error" === a13.errors[0].code) return { data: null, error: { message: "Fetch unexpected error", cause: { reason: "fetch-error", errors: a13.errors } } };
                        return { data: null, error: { message: a13.errors[0].code, cause: { reason: a13.errors[0].code, errors: a13.errors } } };
                      }
                    })(c13);
                    if (!d15 || 0 === d15.length) return { data: null, error: e14 };
                    let f13 = new Headers(), g13 = "";
                    d15.forEach((a13) => {
                      f13.append("Set-Cookie", a13), h3(a13).startsWith(d2.Session) && (g13 = h4(a13));
                    });
                    let { data: h13, errors: i11 } = await h5(g13, c13);
                    return i11 ? { data: null, error: { message: "Clerk: unable to verify refreshed session token.", cause: { reason: "invalid-session-token", errors: i11 } } } : { data: { jwtPayload: h13, sessionToken: g13, headers: f13 }, error: null };
                  })(c12);
                  if (d14) return hX({ tokenType: eA.SessionToken, authenticateContext: c12, sessionClaims: d14.jwtPayload, headers: d14.headers, token: d14.sessionToken });
                  f12 = e13?.cause?.reason ? e13.cause.reason : "unexpected-sdk-error";
                } else f12 = "GET" !== a12.method ? "non-eligible-non-get" : c12.refreshTokenInCookie ? null : "non-eligible-no-refresh-cookie";
                return (d13.tokenCarrier = e12, [cX, c$, c_].includes(d13.reason) || "cookie" === e12 && d13.reason === c3) ? i10(c12, (({ tokenError: a13, refreshError: b13 }) => {
                  switch (a13) {
                    case cX:
                      return `session-token-expired-refresh-${b13}`;
                    case c$:
                      return "session-token-nbf";
                    case c_:
                      return "session-token-iat-in-the-future";
                    case c3:
                      return "session-token-kid-mismatch";
                    default:
                      return hW;
                  }
                })({ tokenError: d13.reason, refreshError: f12 }), d13.getFullMessage()) : hY({ tokenType: eA.SessionToken, authenticateContext: c12, reason: d13.reason, message: d13.getFullMessage() });
              }
              function k2(a13, b13) {
                return b13 instanceof db ? hY({ tokenType: a13, authenticateContext: c12, reason: b13.code, message: b13.getFullMessage() }) : hY({ tokenType: a13, authenticateContext: c12, reason: hW });
              }
              if (Array.isArray(d12) && !(function(a13, b13) {
                let c13 = null, { tokenInHeader: d13 } = b13;
                return d13 && (c13 = fw(d13) ? fx(d13) : eA.SessionToken), fy(c13 ?? eA.SessionToken, a13);
              })(d12, c12)) {
                let a13;
                return a13 = hP(), hZ({ status: hR, reason: hV, message: "", proxyUrl: "", publishableKey: "", isSatellite: false, domain: "", signInUrl: "", signUpUrl: "", afterSignInUrl: "", afterSignUpUrl: "", isSignedIn: false, isAuthenticated: false, tokenType: null, toAuth: () => a13, headers: new Headers(), token: null });
              }
              return c12.tokenInHeader ? "any" === d12 || Array.isArray(d12) ? (async function() {
                let { tokenInHeader: a13 } = c12;
                if (!a13) return j10(Error("Missing token in header"), "header");
                if (fw(a13)) {
                  let b14 = ib(fx(a13), d12, c12);
                  if (b14) return b14;
                  let { data: e13, tokenType: f12, errors: g13 } = await h7(a13, c12);
                  return g13 ? k2(f12, g13[0]) : hX({ tokenType: f12, authenticateContext: c12, machineData: e13, token: a13 });
                }
                if (fi(a13)) return hY({ tokenType: eA.SessionToken, authenticateContext: c12, reason: hV, message: "" });
                let { data: b13, errors: e12 } = await h5(a13, c12);
                return e12 ? j10(e12[0], "header") : hX({ tokenType: eA.SessionToken, authenticateContext: c12, sessionClaims: b13, token: a13 });
              })() : d12 === eA.SessionToken ? (async function() {
                let { tokenInHeader: a13 } = c12;
                if (fu(a13) || fv(a13) || fi(a13)) return hY({ tokenType: eA.SessionToken, authenticateContext: c12, reason: hV, message: "" });
                try {
                  let { data: b13, errors: d13 } = await h5(a13, c12);
                  if (d13) throw d13[0];
                  return hX({ tokenType: eA.SessionToken, authenticateContext: c12, sessionClaims: b13, headers: new Headers(), token: a13 });
                } catch (a14) {
                  return j10(a14, "header");
                }
              })() : (async function() {
                let { tokenInHeader: a13 } = c12;
                if (!a13) return j10(Error("Missing token in header"), "header");
                if (!fw(a13)) return hY({ tokenType: d12, authenticateContext: c12, reason: hV, message: "" });
                let b13 = ib(fx(a13), d12, c12);
                if (b13) return b13;
                let { data: e12, tokenType: f12, errors: g13 } = await h7(a13, c12);
                return g13 ? k2(f12, g13[0]) : hX({ tokenType: f12, authenticateContext: c12, machineData: e12, token: a13 });
              })() : d12 === eA.OAuthToken || d12 === eA.ApiKey || d12 === eA.M2MToken ? hY({ tokenType: d12, authenticateContext: c12, reason: "No token in header" }) : (async function() {
                var a13;
                let b13 = c12.clientUat, d13 = !!c12.sessionTokenInCookie, e12 = !!c12.devBrowserToken;
                if (c12.handshakeNonce || c12.handshakeToken) try {
                  return await h12.resolveHandshake();
                } catch (a14) {
                  a14 instanceof c7 && "development" === c12.instanceType ? h12.handleTokenVerificationErrorInDevelopment(a14) : console.error("Clerk: unable to resolve handshake:", a14);
                }
                let f12 = c12.isSatellite && "document" === c12.secFetchDest && "GET" === c12.method, k3 = c12.clerkUrl.searchParams.get(d3.ClerkSynced), l2 = k3 === d4.NeedsSync, m2 = k3 === d4.Completed, n2 = d13 || b13, o2 = true !== c12.satelliteAutoSync && !n2 && !l2;
                if ("production" === c12.instanceType && f12 && !m2) {
                  if (o2) return hY({ tokenType: eA.SessionToken, authenticateContext: c12, reason: hU });
                  if (!n2 || l2) return i10(c12, hT, "");
                }
                if ("development" === c12.instanceType && f12 && !m2) {
                  if (o2) return hY({ tokenType: eA.SessionToken, authenticateContext: c12, reason: hU });
                  if (!n2 || l2) {
                    let a14 = new URL(c12.signInUrl);
                    return a14.searchParams.append(d3.ClerkRedirectUrl, c12.clerkUrl.toString()), i10(c12, hT, "", new Headers({ [eo]: a14.toString() }));
                  }
                }
                let p2 = new URL(c12.clerkUrl).searchParams.get(d3.ClerkRedirectUrl);
                if ("development" === c12.instanceType && !c12.isSatellite && p2) {
                  let a14 = new URL(p2);
                  return c12.devBrowserToken && a14.searchParams.append(d3.DevBrowser, c12.devBrowserToken), a14.searchParams.set(d3.ClerkSynced, d4.Completed), i10(c12, "primary-responds-to-syncing", "", new Headers({ [eo]: a14.toString() }));
                }
                if ("development" === c12.instanceType && c12.clerkUrl.searchParams.has(d3.DevBrowser)) return i10(c12, "dev-browser-sync", "");
                if ("development" === c12.instanceType && !e12) return i10(c12, "dev-browser-missing", "");
                if (!b13 && !d13) return hY({ tokenType: eA.SessionToken, authenticateContext: c12, reason: hU });
                if (!b13 && d13) return i10(c12, "session-token-but-no-client-uat", "");
                if (b13 && !d13) return i10(c12, "client-uat-but-no-session-token", "");
                let { data: q2, errors: r2 } = dt(c12.sessionTokenInCookie);
                if (r2) return j10(r2[0], "cookie");
                if (fu(a13 = c12.sessionTokenInCookie) || fv(a13) || fi(c12.sessionTokenInCookie)) return hY({ tokenType: eA.SessionToken, authenticateContext: c12, reason: hV, message: "" });
                if (q2.payload.iat < c12.clientUat) return i10(c12, "session-token-iat-before-client-uat", "");
                try {
                  let { data: a14, errors: b14 } = await h5(c12.sessionTokenInCookie, c12);
                  if (b14) throw b14[0];
                  a14.azp || dH("Clerk: Session token from cookie is missing the azp claim. In a future version of Clerk, this token will be considered invalid. Please contact Clerk support if you see this warning.");
                  let d14 = hX({ tokenType: eA.SessionToken, authenticateContext: c12, sessionClaims: a14, headers: new Headers(), token: c12.sessionTokenInCookie });
                  if (!c12.isSatellite && "GET" === c12.method && "document" === c12.secFetchDest && c12.isCrossOriginReferrer() && !c12.isKnownClerkReferrer() && 0 === c12.handshakeRedirectLoopCounter) return i10(c12, "primary-domain-cross-origin-sync", "Cross-origin request from satellite domain requires handshake");
                  let e13 = d14.toAuth();
                  if (e13.userId) {
                    let a15 = (function(a16, b15) {
                      let c13 = g12.findTarget(a16.clerkUrl);
                      if (!c13) return null;
                      let d15 = false;
                      if ("organization" === c13.type && (c13.organizationSlug && c13.organizationSlug !== b15.orgSlug && (d15 = true), c13.organizationId && c13.organizationId !== b15.orgId && (d15 = true)), "personalAccount" === c13.type && b15.orgId && (d15 = true), !d15) return null;
                      if (a16.handshakeRedirectLoopCounter >= 3) return console.warn("Clerk: Organization activation handshake loop detected. This is likely due to an invalid organization ID or slug. Skipping organization activation."), null;
                      let e14 = i10(a16, "active-organization-mismatch", "");
                      return "handshake" !== e14.status ? null : e14;
                    })(c12, e13);
                    if (a15) return a15;
                  }
                  return d14;
                } catch (a14) {
                  return j10(a14, "cookie");
                }
              })();
            })(a11, { ...b11, ...h11, apiUrl: c11, apiVersion: d11, userAgent: g11, apiClient: f10 });
          }, debugRequestState: ic }, h10 = new iO({ publishableKey: c10.publishableKey, secretKey: c10.secretKey, samplingRate: 0.1, ...c10.sdkMetadata ? { sdk: c10.sdkMetadata.name, sdkVersion: c10.sdkMetadata.version } : {}, ...c10.telemetry || {} }), { ...d10, ...g10, telemetry: h10 };
        }, i3 = new (a.i(78500)).AsyncLocalStorage();
        function i4(a10, b10, c10) {
          return "function" == typeof a10 ? a10(b10) : void 0 !== a10 ? a10 : void 0 !== c10 ? c10 : void 0;
        }
        let i5 = false;
        var i6, i7, i8, i9, ja, jb, jc, jd, je, jf, jg, jh, ji, jj, jk, jl, jm, jn, jo, jp, jq, jr, js, jt, ju, jv, jw, jx, jy, jz, jA, jB, jC, jD = Object.defineProperty, jE = (null == (jx = "u" > typeof globalThis ? globalThis : void 0) ? void 0 : jx.crypto) || (null == (jy = a.g) ? void 0 : jy.crypto) || (null == (jz = "u" > typeof self ? self : void 0) ? void 0 : jz.crypto) || (null == (jB = null == (jA = "u" > typeof frames ? frames : void 0) ? void 0 : jA[0]) ? void 0 : jB.crypto);
        jC = jE ? (a10) => {
          let b10 = [];
          for (let c10 = 0; c10 < a10; c10 += 4) b10.push(jE.getRandomValues(new Uint32Array(1))[0]);
          return new jG(b10, a10);
        } : (a10) => {
          let b10 = [], c10 = (a11) => {
            let b11 = a11, c11 = 987654321;
            return () => {
              let a12 = ((c11 = 36969 * (65535 & c11) + (c11 >> 16) | 0) << 16) + (b11 = 18e3 * (65535 & b11) + (b11 >> 16) | 0) | 0;
              return a12 /= 4294967296, (a12 += 0.5) * (Math.random() > 0.5 ? 1 : -1);
            };
          };
          for (let d10 = 0, e10; d10 < a10; d10 += 4) {
            let a11 = c10(4294967296 * (e10 || Math.random()));
            e10 = 987654071 * a11(), b10.push(4294967296 * a11() | 0);
          }
          return new jG(b10, a10);
        };
        var jF = class {
          static create(...a10) {
            return new this(...a10);
          }
          mixIn(a10) {
            return Object.assign(this, a10);
          }
          clone() {
            let a10 = new this.constructor();
            return Object.assign(a10, this), a10;
          }
        }, jG = class extends jF {
          constructor(a10 = [], b10 = 4 * a10.length) {
            super();
            let c10 = a10;
            if (c10 instanceof ArrayBuffer && (c10 = new Uint8Array(c10)), (c10 instanceof Int8Array || c10 instanceof Uint8ClampedArray || c10 instanceof Int16Array || c10 instanceof Uint16Array || c10 instanceof Int32Array || c10 instanceof Uint32Array || c10 instanceof Float32Array || c10 instanceof Float64Array) && (c10 = new Uint8Array(c10.buffer, c10.byteOffset, c10.byteLength)), c10 instanceof Uint8Array) {
              let a11 = c10.byteLength, b11 = [];
              for (let d10 = 0; d10 < a11; d10 += 1) b11[d10 >>> 2] |= c10[d10] << 24 - d10 % 4 * 8;
              this.words = b11, this.sigBytes = a11;
            } else this.words = a10, this.sigBytes = b10;
          }
          toString(a10 = jH) {
            return a10.stringify(this);
          }
          concat(a10) {
            let b10 = this.words, c10 = a10.words, d10 = this.sigBytes, e10 = a10.sigBytes;
            if (this.clamp(), d10 % 4) for (let a11 = 0; a11 < e10; a11 += 1) {
              let e11 = c10[a11 >>> 2] >>> 24 - a11 % 4 * 8 & 255;
              b10[d10 + a11 >>> 2] |= e11 << 24 - (d10 + a11) % 4 * 8;
            }
            else for (let a11 = 0; a11 < e10; a11 += 4) b10[d10 + a11 >>> 2] = c10[a11 >>> 2];
            return this.sigBytes += e10, this;
          }
          clamp() {
            let { words: a10, sigBytes: b10 } = this;
            a10[b10 >>> 2] &= 4294967295 << 32 - b10 % 4 * 8, a10.length = Math.ceil(b10 / 4);
          }
          clone() {
            let a10 = super.clone.call(this);
            return a10.words = this.words.slice(0), a10;
          }
        };
        (k = "symbol" != typeof ($ = "random") ? $ + "" : $) in jG ? jD(jG, k, { enumerable: true, configurable: true, writable: true, value: jC }) : jG[k] = jC;
        var jH = { stringify(a10) {
          let { words: b10, sigBytes: c10 } = a10, d10 = [];
          for (let a11 = 0; a11 < c10; a11 += 1) {
            let c11 = b10[a11 >>> 2] >>> 24 - a11 % 4 * 8 & 255;
            d10.push((c11 >>> 4).toString(16)), d10.push((15 & c11).toString(16));
          }
          return d10.join("");
        }, parse(a10) {
          let b10 = a10.length, c10 = [];
          for (let d10 = 0; d10 < b10; d10 += 2) c10[d10 >>> 3] |= parseInt(a10.substr(d10, 2), 16) << 24 - d10 % 8 * 4;
          return new jG(c10, b10 / 2);
        } }, jI = { stringify(a10) {
          let { words: b10, sigBytes: c10 } = a10, d10 = [];
          for (let a11 = 0; a11 < c10; a11 += 1) {
            let c11 = b10[a11 >>> 2] >>> 24 - a11 % 4 * 8 & 255;
            d10.push(String.fromCharCode(c11));
          }
          return d10.join("");
        }, parse(a10) {
          let b10 = a10.length, c10 = [];
          for (let d10 = 0; d10 < b10; d10 += 1) c10[d10 >>> 2] |= (255 & a10.charCodeAt(d10)) << 24 - d10 % 4 * 8;
          return new jG(c10, b10);
        } }, jJ = { stringify(a10) {
          try {
            return decodeURIComponent(escape(jI.stringify(a10)));
          } catch {
            throw Error("Malformed UTF-8 data");
          }
        }, parse: (a10) => jI.parse(unescape(encodeURIComponent(a10))) }, jK = class extends jF {
          constructor() {
            super(), this._minBufferSize = 0;
          }
          reset() {
            this._data = new jG(), this._nDataBytes = 0;
          }
          _append(a10) {
            let b10 = a10;
            "string" == typeof b10 && (b10 = jJ.parse(b10)), this._data.concat(b10), this._nDataBytes += b10.sigBytes;
          }
          _process(a10) {
            let b10, { _data: c10, blockSize: d10 } = this, e10 = c10.words, f10 = c10.sigBytes, g10 = f10 / (4 * d10), h10 = (g10 = a10 ? Math.ceil(g10) : Math.max((0 | g10) - this._minBufferSize, 0)) * d10, i10 = Math.min(4 * h10, f10);
            if (h10) {
              for (let a11 = 0; a11 < h10; a11 += d10) this._doProcessBlock(e10, a11);
              b10 = e10.splice(0, h10), c10.sigBytes -= i10;
            }
            return new jG(b10, i10);
          }
          clone() {
            let a10 = super.clone.call(this);
            return a10._data = this._data.clone(), a10;
          }
        }, jL = class extends jK {
          constructor(a10) {
            super(), this.blockSize = 16, this.cfg = Object.assign(new jF(), a10), this.reset();
          }
          static _createHelper(a10) {
            return (b10, c10) => new a10(c10).finalize(b10);
          }
          static _createHmacHelper(a10) {
            return (b10, c10) => new jM(a10, c10).finalize(b10);
          }
          reset() {
            super.reset.call(this), this._doReset();
          }
          update(a10) {
            return this._append(a10), this._process(), this;
          }
          finalize(a10) {
            return a10 && this._append(a10), this._doFinalize();
          }
        }, jM = class extends jF {
          constructor(a10, b10) {
            super();
            let c10 = new a10();
            this._hasher = c10;
            let d10 = b10;
            "string" == typeof d10 && (d10 = jJ.parse(d10));
            let e10 = c10.blockSize, f10 = 4 * e10;
            d10.sigBytes > f10 && (d10 = c10.finalize(b10)), d10.clamp();
            let g10 = d10.clone();
            this._oKey = g10;
            let h10 = d10.clone();
            this._iKey = h10;
            let i10 = g10.words, j10 = h10.words;
            for (let a11 = 0; a11 < e10; a11 += 1) i10[a11] ^= 1549556828, j10[a11] ^= 909522486;
            g10.sigBytes = f10, h10.sigBytes = f10, this.reset();
          }
          reset() {
            let a10 = this._hasher;
            a10.reset(), a10.update(this._iKey);
          }
          update(a10) {
            return this._hasher.update(a10), this;
          }
          finalize(a10) {
            let b10 = this._hasher, c10 = b10.finalize(a10);
            return b10.reset(), b10.finalize(this._oKey.clone().concat(c10));
          }
        }, jN = { stringify(a10) {
          let { words: b10, sigBytes: c10 } = a10, d10 = this._map;
          a10.clamp();
          let e10 = [];
          for (let a11 = 0; a11 < c10; a11 += 3) {
            let f11 = (b10[a11 >>> 2] >>> 24 - a11 % 4 * 8 & 255) << 16 | (b10[a11 + 1 >>> 2] >>> 24 - (a11 + 1) % 4 * 8 & 255) << 8 | b10[a11 + 2 >>> 2] >>> 24 - (a11 + 2) % 4 * 8 & 255;
            for (let b11 = 0; b11 < 4 && a11 + 0.75 * b11 < c10; b11 += 1) e10.push(d10.charAt(f11 >>> 6 * (3 - b11) & 63));
          }
          let f10 = d10.charAt(64);
          if (f10) for (; e10.length % 4; ) e10.push(f10);
          return e10.join("");
        }, parse(a10) {
          let b10 = a10.length, c10 = this._map, d10 = this._reverseMap;
          if (!d10) {
            this._reverseMap = [], d10 = this._reverseMap;
            for (let a11 = 0; a11 < c10.length; a11 += 1) d10[c10.charCodeAt(a11)] = a11;
          }
          let e10 = c10.charAt(64);
          if (e10) {
            let c11 = a10.indexOf(e10);
            -1 !== c11 && (b10 = c11);
          }
          var f10 = b10, g10 = d10;
          let h10 = [], i10 = 0;
          for (let b11 = 0; b11 < f10; b11 += 1) if (b11 % 4) {
            let c11 = g10[a10.charCodeAt(b11 - 1)] << b11 % 4 * 2 | g10[a10.charCodeAt(b11)] >>> 6 - b11 % 4 * 2;
            h10[i10 >>> 2] |= c11 << 24 - i10 % 4 * 8, i10 += 1;
          }
          return jG.create(h10, i10);
        }, _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=" }, jO = [];
        for (let a10 = 0; a10 < 64; a10 += 1) jO[a10] = 4294967296 * Math.abs(Math.sin(a10 + 1)) | 0;
        var jP = (a10, b10, c10, d10, e10, f10, g10) => {
          let h10 = a10 + (b10 & c10 | ~b10 & d10) + e10 + g10;
          return (h10 << f10 | h10 >>> 32 - f10) + b10;
        }, jQ = (a10, b10, c10, d10, e10, f10, g10) => {
          let h10 = a10 + (b10 & d10 | c10 & ~d10) + e10 + g10;
          return (h10 << f10 | h10 >>> 32 - f10) + b10;
        }, jR = (a10, b10, c10, d10, e10, f10, g10) => {
          let h10 = a10 + (b10 ^ c10 ^ d10) + e10 + g10;
          return (h10 << f10 | h10 >>> 32 - f10) + b10;
        }, jS = (a10, b10, c10, d10, e10, f10, g10) => {
          let h10 = a10 + (c10 ^ (b10 | ~d10)) + e10 + g10;
          return (h10 << f10 | h10 >>> 32 - f10) + b10;
        }, jT = class extends jL {
          _doReset() {
            this._hash = new jG([1732584193, 4023233417, 2562383102, 271733878]);
          }
          _doProcessBlock(a10, b10) {
            for (let c11 = 0; c11 < 16; c11 += 1) {
              let d11 = b10 + c11, e11 = a10[d11];
              a10[d11] = (e11 << 8 | e11 >>> 24) & 16711935 | (e11 << 24 | e11 >>> 8) & 4278255360;
            }
            let c10 = this._hash.words, d10 = a10[b10 + 0], e10 = a10[b10 + 1], f10 = a10[b10 + 2], g10 = a10[b10 + 3], h10 = a10[b10 + 4], i10 = a10[b10 + 5], j10 = a10[b10 + 6], k2 = a10[b10 + 7], l2 = a10[b10 + 8], m2 = a10[b10 + 9], n2 = a10[b10 + 10], o2 = a10[b10 + 11], p2 = a10[b10 + 12], q2 = a10[b10 + 13], r2 = a10[b10 + 14], s2 = a10[b10 + 15], t2 = c10[0], u2 = c10[1], v2 = c10[2], w2 = c10[3];
            t2 = jP(t2, u2, v2, w2, d10, 7, jO[0]), w2 = jP(w2, t2, u2, v2, e10, 12, jO[1]), v2 = jP(v2, w2, t2, u2, f10, 17, jO[2]), u2 = jP(u2, v2, w2, t2, g10, 22, jO[3]), t2 = jP(t2, u2, v2, w2, h10, 7, jO[4]), w2 = jP(w2, t2, u2, v2, i10, 12, jO[5]), v2 = jP(v2, w2, t2, u2, j10, 17, jO[6]), u2 = jP(u2, v2, w2, t2, k2, 22, jO[7]), t2 = jP(t2, u2, v2, w2, l2, 7, jO[8]), w2 = jP(w2, t2, u2, v2, m2, 12, jO[9]), v2 = jP(v2, w2, t2, u2, n2, 17, jO[10]), u2 = jP(u2, v2, w2, t2, o2, 22, jO[11]), t2 = jP(t2, u2, v2, w2, p2, 7, jO[12]), w2 = jP(w2, t2, u2, v2, q2, 12, jO[13]), v2 = jP(v2, w2, t2, u2, r2, 17, jO[14]), u2 = jP(u2, v2, w2, t2, s2, 22, jO[15]), t2 = jQ(t2, u2, v2, w2, e10, 5, jO[16]), w2 = jQ(w2, t2, u2, v2, j10, 9, jO[17]), v2 = jQ(v2, w2, t2, u2, o2, 14, jO[18]), u2 = jQ(u2, v2, w2, t2, d10, 20, jO[19]), t2 = jQ(t2, u2, v2, w2, i10, 5, jO[20]), w2 = jQ(w2, t2, u2, v2, n2, 9, jO[21]), v2 = jQ(v2, w2, t2, u2, s2, 14, jO[22]), u2 = jQ(u2, v2, w2, t2, h10, 20, jO[23]), t2 = jQ(t2, u2, v2, w2, m2, 5, jO[24]), w2 = jQ(w2, t2, u2, v2, r2, 9, jO[25]), v2 = jQ(v2, w2, t2, u2, g10, 14, jO[26]), u2 = jQ(u2, v2, w2, t2, l2, 20, jO[27]), t2 = jQ(t2, u2, v2, w2, q2, 5, jO[28]), w2 = jQ(w2, t2, u2, v2, f10, 9, jO[29]), v2 = jQ(v2, w2, t2, u2, k2, 14, jO[30]), u2 = jQ(u2, v2, w2, t2, p2, 20, jO[31]), t2 = jR(t2, u2, v2, w2, i10, 4, jO[32]), w2 = jR(w2, t2, u2, v2, l2, 11, jO[33]), v2 = jR(v2, w2, t2, u2, o2, 16, jO[34]), u2 = jR(u2, v2, w2, t2, r2, 23, jO[35]), t2 = jR(t2, u2, v2, w2, e10, 4, jO[36]), w2 = jR(w2, t2, u2, v2, h10, 11, jO[37]), v2 = jR(v2, w2, t2, u2, k2, 16, jO[38]), u2 = jR(u2, v2, w2, t2, n2, 23, jO[39]), t2 = jR(t2, u2, v2, w2, q2, 4, jO[40]), w2 = jR(w2, t2, u2, v2, d10, 11, jO[41]), v2 = jR(v2, w2, t2, u2, g10, 16, jO[42]), u2 = jR(u2, v2, w2, t2, j10, 23, jO[43]), t2 = jR(t2, u2, v2, w2, m2, 4, jO[44]), w2 = jR(w2, t2, u2, v2, p2, 11, jO[45]), v2 = jR(v2, w2, t2, u2, s2, 16, jO[46]), u2 = jR(u2, v2, w2, t2, f10, 23, jO[47]), t2 = jS(t2, u2, v2, w2, d10, 6, jO[48]), w2 = jS(w2, t2, u2, v2, k2, 10, jO[49]), v2 = jS(v2, w2, t2, u2, r2, 15, jO[50]), u2 = jS(u2, v2, w2, t2, i10, 21, jO[51]), t2 = jS(t2, u2, v2, w2, p2, 6, jO[52]), w2 = jS(w2, t2, u2, v2, g10, 10, jO[53]), v2 = jS(v2, w2, t2, u2, n2, 15, jO[54]), u2 = jS(u2, v2, w2, t2, e10, 21, jO[55]), t2 = jS(t2, u2, v2, w2, l2, 6, jO[56]), w2 = jS(w2, t2, u2, v2, s2, 10, jO[57]), v2 = jS(v2, w2, t2, u2, j10, 15, jO[58]), u2 = jS(u2, v2, w2, t2, q2, 21, jO[59]), t2 = jS(t2, u2, v2, w2, h10, 6, jO[60]), w2 = jS(w2, t2, u2, v2, o2, 10, jO[61]), v2 = jS(v2, w2, t2, u2, f10, 15, jO[62]), u2 = jS(u2, v2, w2, t2, m2, 21, jO[63]), c10[0] = c10[0] + t2 | 0, c10[1] = c10[1] + u2 | 0, c10[2] = c10[2] + v2 | 0, c10[3] = c10[3] + w2 | 0;
          }
          _doFinalize() {
            let a10 = this._data, b10 = a10.words, c10 = 8 * this._nDataBytes, d10 = 8 * a10.sigBytes;
            b10[d10 >>> 5] |= 128 << 24 - d10 % 32;
            let e10 = Math.floor(c10 / 4294967296);
            b10[(d10 + 64 >>> 9 << 4) + 15] = (e10 << 8 | e10 >>> 24) & 16711935 | (e10 << 24 | e10 >>> 8) & 4278255360, b10[(d10 + 64 >>> 9 << 4) + 14] = (c10 << 8 | c10 >>> 24) & 16711935 | (c10 << 24 | c10 >>> 8) & 4278255360, a10.sigBytes = (b10.length + 1) * 4, this._process();
            let f10 = this._hash, g10 = f10.words;
            for (let a11 = 0; a11 < 4; a11 += 1) {
              let b11 = g10[a11];
              g10[a11] = (b11 << 8 | b11 >>> 24) & 16711935 | (b11 << 24 | b11 >>> 8) & 4278255360;
            }
            return f10;
          }
          clone() {
            let a10 = super.clone.call(this);
            return a10._hash = this._hash.clone(), a10;
          }
        };
        jL._createHelper(jT), jL._createHmacHelper(jT);
        var jU = class extends jF {
          constructor(a10) {
            super(), this.cfg = Object.assign(new jF(), { keySize: 4, hasher: jT, iterations: 1 }, a10);
          }
          compute(a10, b10) {
            let c10, { cfg: d10 } = this, e10 = d10.hasher.create(), f10 = jG.create(), g10 = f10.words, { keySize: h10, iterations: i10 } = d10;
            for (; g10.length < h10; ) {
              c10 && e10.update(c10), c10 = e10.update(a10).finalize(b10), e10.reset();
              for (let a11 = 1; a11 < i10; a11 += 1) c10 = e10.finalize(c10), e10.reset();
              f10.concat(c10);
            }
            return f10.sigBytes = 4 * h10, f10;
          }
        }, jV = class extends jK {
          constructor(a10, b10, c10) {
            super(), this.cfg = Object.assign(new jF(), c10), this._xformMode = a10, this._key = b10, this.reset();
          }
          static createEncryptor(a10, b10) {
            return this.create(this._ENC_XFORM_MODE, a10, b10);
          }
          static createDecryptor(a10, b10) {
            return this.create(this._DEC_XFORM_MODE, a10, b10);
          }
          static _createHelper(a10) {
            let b10 = (a11) => "string" == typeof a11 ? j1 : j0;
            return { encrypt: (c10, d10, e10) => b10(d10).encrypt(a10, c10, d10, e10), decrypt: (c10, d10, e10) => b10(d10).decrypt(a10, c10, d10, e10) };
          }
          reset() {
            super.reset.call(this), this._doReset();
          }
          process(a10) {
            return this._append(a10), this._process();
          }
          finalize(a10) {
            return a10 && this._append(a10), this._doFinalize();
          }
        };
        jV._ENC_XFORM_MODE = 1, jV._DEC_XFORM_MODE = 2, jV.keySize = 4, jV.ivSize = 4;
        var jW = class extends jF {
          constructor(a10, b10) {
            super(), this._cipher = a10, this._iv = b10;
          }
          static createEncryptor(a10, b10) {
            return this.Encryptor.create(a10, b10);
          }
          static createDecryptor(a10, b10) {
            return this.Decryptor.create(a10, b10);
          }
        };
        function jX(a10, b10, c10) {
          let d10, e10 = this._iv;
          e10 ? (d10 = e10, this._iv = void 0) : d10 = this._prevBlock;
          for (let e11 = 0; e11 < c10; e11 += 1) a10[b10 + e11] ^= d10[e11];
        }
        var jY = class extends jW {
        };
        jY.Encryptor = class extends jY {
          processBlock(a10, b10) {
            let c10 = this._cipher, { blockSize: d10 } = c10;
            jX.call(this, a10, b10, d10), c10.encryptBlock(a10, b10), this._prevBlock = a10.slice(b10, b10 + d10);
          }
        }, jY.Decryptor = class extends jY {
          processBlock(a10, b10) {
            let c10 = this._cipher, { blockSize: d10 } = c10, e10 = a10.slice(b10, b10 + d10);
            c10.decryptBlock(a10, b10), jX.call(this, a10, b10, d10), this._prevBlock = e10;
          }
        };
        var jZ = { pad(a10, b10) {
          let c10 = 4 * b10, d10 = c10 - a10.sigBytes % c10, e10 = d10 << 24 | d10 << 16 | d10 << 8 | d10, f10 = [];
          for (let a11 = 0; a11 < d10; a11 += 4) f10.push(e10);
          let g10 = jG.create(f10, d10);
          a10.concat(g10);
        }, unpad(a10) {
          let b10 = 255 & a10.words[a10.sigBytes - 1 >>> 2];
          a10.sigBytes -= b10;
        } }, j$ = class extends jV {
          constructor(a10, b10, c10) {
            super(a10, b10, Object.assign({ mode: jY, padding: jZ }, c10)), this.blockSize = 4;
          }
          reset() {
            let a10;
            super.reset.call(this);
            let { cfg: b10 } = this, { iv: c10, mode: d10 } = b10;
            this._xformMode === this.constructor._ENC_XFORM_MODE ? a10 = d10.createEncryptor : (a10 = d10.createDecryptor, this._minBufferSize = 1), this._mode = a10.call(d10, this, c10 && c10.words), this._mode.__creator = a10;
          }
          _doProcessBlock(a10, b10) {
            this._mode.processBlock(a10, b10);
          }
          _doFinalize() {
            let a10, { padding: b10 } = this.cfg;
            return this._xformMode === this.constructor._ENC_XFORM_MODE ? (b10.pad(this._data, this.blockSize), a10 = this._process(true)) : (a10 = this._process(true), b10.unpad(a10)), a10;
          }
        }, j_ = class extends jF {
          constructor(a10) {
            super(), this.mixIn(a10);
          }
          toString(a10) {
            return (a10 || this.formatter).stringify(this);
          }
        }, j0 = class extends jF {
          static encrypt(a10, b10, c10, d10) {
            let e10 = Object.assign(new jF(), this.cfg, d10), f10 = a10.createEncryptor(c10, e10), g10 = f10.finalize(b10), h10 = f10.cfg;
            return j_.create({ ciphertext: g10, key: c10, iv: h10.iv, algorithm: a10, mode: h10.mode, padding: h10.padding, blockSize: f10.blockSize, formatter: e10.format });
          }
          static decrypt(a10, b10, c10, d10) {
            let e10 = b10, f10 = Object.assign(new jF(), this.cfg, d10);
            return e10 = this._parse(e10, f10.format), a10.createDecryptor(c10, f10).finalize(e10.ciphertext);
          }
          static _parse(a10, b10) {
            return "string" == typeof a10 ? b10.parse(a10, this) : a10;
          }
        };
        j0.cfg = Object.assign(new jF(), { format: { stringify(a10) {
          let { ciphertext: b10, salt: c10 } = a10;
          return (c10 ? jG.create([1398893684, 1701076831]).concat(c10).concat(b10) : b10).toString(jN);
        }, parse(a10) {
          let b10, c10 = jN.parse(a10), d10 = c10.words;
          return 1398893684 === d10[0] && 1701076831 === d10[1] && (b10 = jG.create(d10.slice(2, 4)), d10.splice(0, 4), c10.sigBytes -= 16), j_.create({ ciphertext: c10, salt: b10 });
        } } });
        var j1 = class extends j0 {
          static encrypt(a10, b10, c10, d10) {
            let e10 = Object.assign(new jF(), this.cfg, d10), f10 = e10.kdf.execute(c10, a10.keySize, a10.ivSize, e10.salt, e10.hasher);
            e10.iv = f10.iv;
            let g10 = j0.encrypt.call(this, a10, b10, f10.key, e10);
            return g10.mixIn(f10), g10;
          }
          static decrypt(a10, b10, c10, d10) {
            let e10 = b10, f10 = Object.assign(new jF(), this.cfg, d10);
            e10 = this._parse(e10, f10.format);
            let g10 = f10.kdf.execute(c10, a10.keySize, a10.ivSize, e10.salt, f10.hasher);
            return f10.iv = g10.iv, j0.decrypt.call(this, a10, e10, g10.key, f10);
          }
        };
        j1.cfg = Object.assign(j0.cfg, { kdf: { execute(a10, b10, c10, d10, e10) {
          let f10, g10 = d10;
          g10 || (g10 = jG.random(8)), f10 = e10 ? jU.create({ keySize: b10 + c10, hasher: e10 }).compute(a10, g10) : jU.create({ keySize: b10 + c10 }).compute(a10, g10);
          let h10 = jG.create(f10.words.slice(b10), 4 * c10);
          return f10.sigBytes = 4 * b10, j_.create({ key: f10, iv: h10, salt: g10 });
        } } });
        var j2 = [], j3 = [], j4 = [], j5 = [], j6 = [], j7 = [], j8 = [], j9 = [], ka = [], kb = [], kc = [];
        for (let a10 = 0; a10 < 256; a10 += 1) a10 < 128 ? kc[a10] = a10 << 1 : kc[a10] = a10 << 1 ^ 283;
        var kd = 0, ke = 0;
        for (let a10 = 0; a10 < 256; a10 += 1) {
          let a11 = ke ^ ke << 1 ^ ke << 2 ^ ke << 3 ^ ke << 4;
          a11 = a11 >>> 8 ^ 255 & a11 ^ 99, j2[kd] = a11, j3[a11] = kd;
          let b10 = kc[kd], c10 = kc[b10], d10 = kc[c10], e10 = 257 * kc[a11] ^ 16843008 * a11;
          j4[kd] = e10 << 24 | e10 >>> 8, j5[kd] = e10 << 16 | e10 >>> 16, j6[kd] = e10 << 8 | e10 >>> 24, j7[kd] = e10, e10 = 16843009 * d10 ^ 65537 * c10 ^ 257 * b10 ^ 16843008 * kd, j8[a11] = e10 << 24 | e10 >>> 8, j9[a11] = e10 << 16 | e10 >>> 16, ka[a11] = e10 << 8 | e10 >>> 24, kb[a11] = e10, kd ? (kd = b10 ^ kc[kc[kc[d10 ^ b10]]], ke ^= kc[kc[ke]]) : kd = ke = 1;
        }
        var kf = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54], kg = class extends j$ {
          _doReset() {
            let a10;
            if (this._nRounds && this._keyPriorReset === this._key) return;
            this._keyPriorReset = this._key;
            let b10 = this._keyPriorReset, c10 = b10.words, d10 = b10.sigBytes / 4;
            this._nRounds = d10 + 6;
            let e10 = (this._nRounds + 1) * 4;
            this._keySchedule = [];
            let f10 = this._keySchedule;
            for (let b11 = 0; b11 < e10; b11 += 1) b11 < d10 ? f10[b11] = c10[b11] : (a10 = f10[b11 - 1], b11 % d10 ? d10 > 6 && b11 % d10 == 4 && (a10 = j2[a10 >>> 24] << 24 | j2[a10 >>> 16 & 255] << 16 | j2[a10 >>> 8 & 255] << 8 | j2[255 & a10]) : a10 = (j2[(a10 = a10 << 8 | a10 >>> 24) >>> 24] << 24 | j2[a10 >>> 16 & 255] << 16 | j2[a10 >>> 8 & 255] << 8 | j2[255 & a10]) ^ kf[b11 / d10 | 0] << 24, f10[b11] = f10[b11 - d10] ^ a10);
            this._invKeySchedule = [];
            let g10 = this._invKeySchedule;
            for (let b11 = 0; b11 < e10; b11 += 1) {
              let c11 = e10 - b11;
              a10 = b11 % 4 ? f10[c11] : f10[c11 - 4], b11 < 4 || c11 <= 4 ? g10[b11] = a10 : g10[b11] = j8[j2[a10 >>> 24]] ^ j9[j2[a10 >>> 16 & 255]] ^ ka[j2[a10 >>> 8 & 255]] ^ kb[j2[255 & a10]];
            }
          }
          encryptBlock(a10, b10) {
            this._doCryptBlock(a10, b10, this._keySchedule, j4, j5, j6, j7, j2);
          }
          decryptBlock(a10, b10) {
            let c10 = a10[b10 + 1];
            a10[b10 + 1] = a10[b10 + 3], a10[b10 + 3] = c10, this._doCryptBlock(a10, b10, this._invKeySchedule, j8, j9, ka, kb, j3), c10 = a10[b10 + 1], a10[b10 + 1] = a10[b10 + 3], a10[b10 + 3] = c10;
          }
          _doCryptBlock(a10, b10, c10, d10, e10, f10, g10, h10) {
            let i10 = this._nRounds, j10 = a10[b10] ^ c10[0], k2 = a10[b10 + 1] ^ c10[1], l2 = a10[b10 + 2] ^ c10[2], m2 = a10[b10 + 3] ^ c10[3], n2 = 4;
            for (let a11 = 1; a11 < i10; a11 += 1) {
              let a12 = d10[j10 >>> 24] ^ e10[k2 >>> 16 & 255] ^ f10[l2 >>> 8 & 255] ^ g10[255 & m2] ^ c10[n2];
              n2 += 1;
              let b11 = d10[k2 >>> 24] ^ e10[l2 >>> 16 & 255] ^ f10[m2 >>> 8 & 255] ^ g10[255 & j10] ^ c10[n2];
              n2 += 1;
              let h11 = d10[l2 >>> 24] ^ e10[m2 >>> 16 & 255] ^ f10[j10 >>> 8 & 255] ^ g10[255 & k2] ^ c10[n2];
              n2 += 1;
              let i11 = d10[m2 >>> 24] ^ e10[j10 >>> 16 & 255] ^ f10[k2 >>> 8 & 255] ^ g10[255 & l2] ^ c10[n2];
              n2 += 1, j10 = a12, k2 = b11, l2 = h11, m2 = i11;
            }
            let o2 = (h10[j10 >>> 24] << 24 | h10[k2 >>> 16 & 255] << 16 | h10[l2 >>> 8 & 255] << 8 | h10[255 & m2]) ^ c10[n2];
            n2 += 1;
            let p2 = (h10[k2 >>> 24] << 24 | h10[l2 >>> 16 & 255] << 16 | h10[m2 >>> 8 & 255] << 8 | h10[255 & j10]) ^ c10[n2];
            n2 += 1;
            let q2 = (h10[l2 >>> 24] << 24 | h10[m2 >>> 16 & 255] << 16 | h10[j10 >>> 8 & 255] << 8 | h10[255 & k2]) ^ c10[n2];
            n2 += 1;
            let r2 = (h10[m2 >>> 24] << 24 | h10[j10 >>> 16 & 255] << 16 | h10[k2 >>> 8 & 255] << 8 | h10[255 & l2]) ^ c10[n2];
            n2 += 1, a10[b10] = o2, a10[b10 + 1] = p2, a10[b10 + 2] = q2, a10[b10 + 3] = r2;
          }
        };
        kg.keySize = 8;
        var kh = j$._createHelper(kg), ki = [], kj = class extends jL {
          _doReset() {
            this._hash = new jG([1732584193, 4023233417, 2562383102, 271733878, 3285377520]);
          }
          _doProcessBlock(a10, b10) {
            let c10 = this._hash.words, d10 = c10[0], e10 = c10[1], f10 = c10[2], g10 = c10[3], h10 = c10[4];
            for (let c11 = 0; c11 < 80; c11 += 1) {
              if (c11 < 16) ki[c11] = 0 | a10[b10 + c11];
              else {
                let a11 = ki[c11 - 3] ^ ki[c11 - 8] ^ ki[c11 - 14] ^ ki[c11 - 16];
                ki[c11] = a11 << 1 | a11 >>> 31;
              }
              let i10 = (d10 << 5 | d10 >>> 27) + h10 + ki[c11];
              c11 < 20 ? i10 += (e10 & f10 | ~e10 & g10) + 1518500249 : c11 < 40 ? i10 += (e10 ^ f10 ^ g10) + 1859775393 : c11 < 60 ? i10 += (e10 & f10 | e10 & g10 | f10 & g10) - 1894007588 : i10 += (e10 ^ f10 ^ g10) - 899497514, h10 = g10, g10 = f10, f10 = e10 << 30 | e10 >>> 2, e10 = d10, d10 = i10;
            }
            c10[0] = c10[0] + d10 | 0, c10[1] = c10[1] + e10 | 0, c10[2] = c10[2] + f10 | 0, c10[3] = c10[3] + g10 | 0, c10[4] = c10[4] + h10 | 0;
          }
          _doFinalize() {
            let a10 = this._data, b10 = a10.words, c10 = 8 * this._nDataBytes, d10 = 8 * a10.sigBytes;
            return b10[d10 >>> 5] |= 128 << 24 - d10 % 32, b10[(d10 + 64 >>> 9 << 4) + 14] = Math.floor(c10 / 4294967296), b10[(d10 + 64 >>> 9 << 4) + 15] = c10, a10.sigBytes = 4 * b10.length, this._process(), this._hash;
          }
          clone() {
            let a10 = super.clone.call(this);
            return a10._hash = this._hash.clone(), a10;
          }
        }, kk = (jL._createHelper(kj), jL._createHmacHelper(kj));
        (null == (Z = iv.default) ? void 0 : Z.version) && isNaN(parseInt(iv.default.version.split(".")[0], 10));
        let kl = `
Missing domain and proxyUrl. A satellite application needs to specify a domain or a proxyUrl.

1) With middleware
   e.g. export default clerkMiddleware({domain:'YOUR_DOMAIN',isSatellite:true});
2) With environment variables e.g.
   NEXT_PUBLIC_CLERK_DOMAIN='YOUR_DOMAIN'
   NEXT_PUBLIC_CLERK_IS_SATELLITE='true'
   `, km = `
Invalid signInUrl. A satellite application requires a signInUrl for development instances.
Check if signInUrl is missing from your configuration or if it is not an absolute URL

1) With middleware
   e.g. export default clerkMiddleware({signInUrl:'SOME_URL', isSatellite:true});
2) With environment variables e.g.
   NEXT_PUBLIC_CLERK_SIGN_IN_URL='SOME_URL'
   NEXT_PUBLIC_CLERK_IS_SATELLITE='true'`, kn = `Clerk: Unable to decrypt request data.

Refresh the page if your .env file was just updated. If the issue persists, ensure the encryption key is valid and properly set.

For more information, see: https://clerk.com/docs/reference/nextjs/clerk-middleware#dynamic-keys. (code=encryption_key_invalid)`, ko = cU({ packageName: "@clerk/nextjs" }), kp = "x-middleware-override-headers", kq = "x-middleware-request", kr = (a10, b10, c10) => {
          a10.headers.get(kp) || (a10.headers.set(kp, [...b10.headers.keys()]), b10.headers.forEach((b11, c11) => {
            a10.headers.set(`${kq}-${c11}`, b11);
          })), Object.entries(c10).forEach(([b11, c11]) => {
            a10.headers.set(kp, `${a10.headers.get(kp)},${b11}`), a10.headers.set(`${kq}-${b11}`, c11);
          });
        }, ks = (a10) => ag.redirect(a10, { headers: { [ed]: "true" } }), kt = "clerk_keyless_dummy_key";
        function ku() {
          if (co()) throw Error("Clerk: Unable to decrypt request data, this usually means the encryption key is invalid. Ensure the encryption key is properly set. For more information, see: https://clerk.com/docs/reference/nextjs/clerk-middleware#dynamic-keys. (code=encryption_key_invalid)");
          throw Error(kn);
        }
        function kv(a10, b10) {
          return JSON.parse(kh.decrypt(a10, b10).toString(jJ));
        }
        let kw = "https://*.protect.clerk.com", kx = `${kw}:*`;
        class ky {
          static createDefaultDirectives() {
            return Object.entries(this.DEFAULT_DIRECTIVES).reduce((a10, [b10, c10]) => (a10[b10] = new Set(c10), a10), {});
          }
          static isKeyword(a10) {
            return this.KEYWORDS.has(a10.replace(/^'|'$/g, ""));
          }
          static formatValue(a10) {
            let b10 = a10.replace(/^'|'$/g, "");
            return this.isKeyword(b10) ? `'${b10}'` : a10;
          }
          static handleDirectiveValues(a10) {
            let b10 = /* @__PURE__ */ new Set();
            return a10.includes("'none'") || a10.includes("none") ? b10.add("'none'") : a10.forEach((a11) => b10.add(this.formatValue(a11))), b10;
          }
        }
        ky.KEYWORDS = /* @__PURE__ */ new Set(["none", "self", "strict-dynamic", "unsafe-eval", "unsafe-hashes", "unsafe-inline"]), ky.DEFAULT_DIRECTIVES = { "connect-src": ["self", "https://clerk-telemetry.com", "https://*.clerk-telemetry.com", "https://api.stripe.com", "https://maps.googleapis.com", "https://img.clerk.com", kx], "default-src": ["self"], "form-action": ["self"], "frame-src": ["self", "https://challenges.cloudflare.com", "https://*.js.stripe.com", "https://js.stripe.com", "https://hooks.stripe.com", kw], "img-src": ["self", "https://img.clerk.com"], "script-src": ["self", "unsafe-inline", "https:", "http:", "https://*.js.stripe.com", "https://js.stripe.com", "https://maps.googleapis.com", kw], "style-src": ["self", "unsafe-inline"], "worker-src": ["self", "blob:"] };
        let kz = "CLERK_PROTECT_REDIRECT_TO_SIGN_IN", kA = "CLERK_PROTECT_REDIRECT_TO_SIGN_UP", kB = { NOT_FOUND: 404, FORBIDDEN: 403, UNAUTHORIZED: 401 }, kC = new Set(Object.values(kB)), kD = "NEXT_HTTP_ERROR_FALLBACK";
        function kE(a10) {
          if (!(function(a11) {
            if ("object" != typeof a11 || null === a11 || !("digest" in a11) || "string" != typeof a11.digest) return false;
            let [b11, c10] = a11.digest.split(";");
            return b11 === kD && kC.has(Number(c10));
          })(a10)) return;
          let [, b10] = a10.digest.split(";");
          return Number(b10);
        }
        let kF = "NEXT_REDIRECT";
        function kG(a10, b10, c10 = "replace", d10 = 307) {
          let e10 = Error(kF);
          throw e10.digest = `${kF};${c10};${a10};${d10};`, e10.clerk_digest = "CLERK_PROTECT_REDIRECT_TO_URL", Object.assign(e10, b10), e10;
        }
        function kH(a10, b10) {
          return null === b10 ? "" : b10 || a10;
        }
        function kI(a10) {
          if ("object" != typeof a10 || null === a10 || !("digest" in a10) || "string" != typeof a10.digest) return false;
          let b10 = a10.digest.split(";"), [c10, d10] = b10, e10 = b10.slice(2, -2).join(";"), f10 = Number(b10.at(-2));
          return c10 === kF && ("replace" === d10 || "push" === d10) && "string" == typeof e10 && !isNaN(f10) && 307 === f10;
        }
        function kJ() {
          let a10 = Error(kD);
          throw a10.digest = `${kD};${kB.UNAUTHORIZED}`, a10;
        }
        let kK = ["role", "permission", "feature", "plan", "reverification"], kL = (a10) => {
          var b10, c10;
          return !!a10.headers.get(iq) && ((null == (b10 = a10.headers.get(d5)) ? void 0 : b10.includes("text/x-component")) || (null == (c10 = a10.headers.get(eh)) ? void 0 : c10.includes("multipart/form-data")) || !!a10.headers.get(ir));
        }, kM = (a10) => !!a10.headers.get(iq) && !kL(a10) || kN(), kN = () => {
          let a10 = globalThis.fetch;
          if (!("__nextPatched" in a10 && true === a10.__nextPatched)) return false;
          let { page: b10 } = a10.__nextGetStaticStore().getStore() || {};
          return !!b10;
        }, kO = (a10) => !!a10.headers.get(is), kP = ((a10) => {
          let b10;
          if (cq("createRouteMatcher", "Use resource-based auth checks instead. Move auth checks into each page, layout, API route, or Server Function that accesses protected data. Middleware-based auth checks rely on path matching, which can diverge from how Next.js routes requests and leave protected resources reachable. For a migration guide, see: https://clerk.com/docs/guides/development/upgrading/upgrade-guides/migrate-from-create-route-matcher"), "function" == typeof a10) return (b11) => a10(b11);
          let c10 = (b10 = [a10 || ""].flat().filter(Boolean).map((a11) => a11 instanceof RegExp ? a11 : ((a12) => {
            try {
              return dZ(a12);
            } catch (b11) {
              throw Error(`Invalid path: ${a12}.
Consult the documentation of path-to-regexp here: https://github.com/pillarjs/path-to-regexp/tree/6.x
${b11.message}`);
            }
          })(a11)), (a11) => b10.some((b11) => b11.test(((a12) => {
            try {
              a12 = decodeURI(a12);
            } catch (b12) {
              throw new ik(a12, b12);
            }
            return a12.replace(/\/\/+/g, "/");
          })(a11))));
          return (a11) => c10(a11.nextUrl.pathname);
        })(["/dashboard(.*)", "/station(.*)"]), kQ = ((...b10) => {
          let c10, d10, e10, f10, [g10, h10] = [(c10 = b10)[0] instanceof Request ? c10[0] : void 0, c10[0] instanceof Request ? c10[1] : void 0], [i10, j10] = ["function" == typeof (d10 = b10)[0] ? d10[0] : void 0, (2 === d10.length ? d10[1] : "function" == typeof d10[0] ? {} : d10[0]) || {}], k2 = (e10 = "clerkMiddleware", f10 = (b11) => async (c11, d11) => {
            var e11, f11, g11, h11, k3;
            let l2 = "function" == typeof j10 ? await j10(c11) : j10, m2 = (e11 = l2.publishableKey || iS, f11 = () => ko.throwMissingPublishableKeyError(), e11 || f11(), e11), n2 = (g11 = l2.secretKey || iQ, h11 = () => ko.throwMissingSecretKeyError(), g11 || h11(), g11), o2 = new URL(c11.nextUrl.href), p2 = l2.frontendApiProxy, q2 = l2.proxyUrl || iW || l2.domain || iV;
            if (!p2 && !q2 && !dO() && cI(m2) && dM(o2.hostname) && (p2 = { enabled: true }), p2) {
              let a10, b12, { enabled: d12, path: e12 = cy } = p2;
              if (("function" == typeof d12 ? d12(o2) : d12) && (k3 = { proxyPath: e12 }, a10 = ii(k3?.proxyPath || cy), (b12 = new URL(c11.url)).pathname === a10 || b12.pathname.startsWith(a10 + "/"))) return (async function(a11, b13) {
                let c12, d13, e13, f12 = ii(b13?.proxyPath || cy), g12 = b13?.publishableKey || ("u" > typeof process ? process.env?.CLERK_PUBLISHABLE_KEY : void 0), h12 = b13?.secretKey || ("u" > typeof process ? process.env?.CLERK_SECRET_KEY : void 0);
                if (!g12) return ij("proxy_configuration_error", "Missing publishableKey. Provide it in options or set CLERK_PUBLISHABLE_KEY environment variable.", 500);
                if (!h12) return ij("proxy_configuration_error", "Missing secretKey. Provide it in options or set CLERK_SECRET_KEY environment variable.", 500);
                let i11 = new URL(a11.url);
                if (!(i11.pathname === f12 || i11.pathname.startsWith(f12 + "/"))) return ij("proxy_path_mismatch", `Request path "${i11.pathname}" does not match proxy path "${f12}"`, 400);
                try {
                  let a12;
                  c12 = (function(a13) {
                    let b14 = new URL(a13);
                    if ("http:" !== b14.protocol && "https:" !== b14.protocol) throw Error("FAPI URL must use http or https");
                    if (b14.username || b14.password || b14.search || b14.hash) throw Error("FAPI URL must not include credentials, a query string, or a hash");
                    return ii(b14.toString());
                  })(b13?.fapiUrl || ("u" > typeof process ? process.env?.CLERK_FAPI_URL : void 0) || (a12 = cG(g12)?.frontendApi, a12?.startsWith("clerk.") && cr.some((b14) => a12?.endsWith(b14)) ? cx : cu.some((b14) => a12?.endsWith(b14)) ? "https://frontend-api.lclclerk.com" : cv.some((b14) => a12?.endsWith(b14)) ? "https://frontend-api.clerkstage.dev" : cx));
                } catch (a12) {
                  return ij("proxy_configuration_error", a12 instanceof Error ? a12.message : "Invalid FAPI URL", 500);
                }
                let j11 = new URL(c12).host, k4 = i11.pathname.slice(f12.length) || "/", l3 = new URL(`${c12}${k4}`);
                if (l3.search = i11.search, l3.host !== j11) return ij("proxy_request_failed", "Resolved target does not match the expected host", 400);
                let m3 = new Headers(), n3 = ig(a11.headers);
                a11.headers.forEach((a12, b14) => {
                  let c13 = b14.toLowerCase();
                  ie.has(c13) || n3.has(c13) || m3.set(b14, a12);
                });
                let o3 = (d13 = a11.headers.get("x-forwarded-proto")?.split(",")[0]?.trim(), e13 = a11.headers.get("x-forwarded-host")?.split(",")[0]?.trim(), d13 && e13 ? `${d13}://${e13}` : i11.origin), p3 = `${o3}${f12}`;
                m3.set("Clerk-Proxy-Url", p3), m3.set("Clerk-Secret-Key", h12), m3.set("Host", j11), m3.set("Accept-Encoding", "identity"), m3.has("X-Forwarded-Host") || m3.set("X-Forwarded-Host", i11.host), m3.has("X-Forwarded-Proto") || m3.set("X-Forwarded-Proto", i11.protocol.replace(":", ""));
                let q3 = (function(a12) {
                  let b14 = a12.headers.get("cf-connecting-ip");
                  if (b14) return b14;
                  let c13 = a12.headers.get("x-real-ip");
                  if (c13) return c13;
                  let d14 = a12.headers.get("x-forwarded-for");
                  if (d14) return d14.split(",")[0]?.trim();
                })(a11);
                q3 && m3.set("X-Forwarded-For", q3);
                let r3 = null !== a11.body;
                try {
                  let b14 = { method: a11.method, headers: m3, redirect: "manual" };
                  r3 && (b14.duplex = "half", b14.body = a11.body);
                  let d14 = await fetch(l3.toString(), b14), e14 = ig(d14.headers), f13 = new Headers();
                  d14.headers.forEach((a12, b15) => {
                    let c13 = b15.toLowerCase();
                    ie.has(c13) || ih.has(c13) || e14.has(c13) || ("set-cookie" === c13 ? f13.append(b15, a12) : f13.set(b15, a12));
                  });
                  let g13 = d14.headers.get("location");
                  if (g13) try {
                    let a12 = new URL(g13, c12);
                    if (a12.host === j11) {
                      let b15 = `${p3}${a12.pathname}${a12.search}${a12.hash}`;
                      f13.set("Location", b15);
                    }
                  } catch {
                  }
                  let h13 = new Response(d14.body, { status: d14.status, statusText: d14.statusText, headers: f13 });
                  for (let a12 of ih) h13.headers.delete(a12);
                  return h13;
                } catch (b14) {
                  let a12 = b14 instanceof Error ? b14.message : "Unknown error";
                  return ij("proxy_request_failed", `Failed to proxy request to Clerk FAPI: ${a12}`, 502);
                }
              })(c11, { proxyPath: e12, publishableKey: m2, secretKey: n2 });
            }
            let r2 = { publishableKey: m2, secretKey: n2, signInUrl: l2.signInUrl || iY, signUpUrl: l2.signUpUrl || iZ, ...l2 }, s2 = /* @__PURE__ */ new Map([["requestData", r2]]);
            return i3.run(s2, async () => {
              var e12;
              let f12 = await (async () => {
                var b12, c12, d12, e13, f13, g13;
                let h13;
                try {
                  let b13 = (d12 = await (async function() {
                    try {
                      let { headers: b14 } = await Promise.resolve().then(() => a.i(40415)), c13 = await b14();
                      return new ab("https://placeholder.com", { headers: c13 });
                    } catch (a10) {
                      if (a10 && iG(a10)) throw a10;
                      if (a10 && ((a11) => {
                        if (!(a11 instanceof Error)) return false;
                        let { message: b14 } = a11;
                        return !!(iC.test(b14) || iD.test(b14) && iE.test(b14));
                      })(a10)) throw new iB(`${iH}

Original error: ${a10.message}`, a10);
                      throw Error(`Clerk: auth(), currentUser() and clerkClient(), are only supported in App Router (/app directory).
If you're using /pages, try getAuth() instead.
Original error: ${a10}`);
                    }
                  })(), e13 = ee, (function(a10) {
                    try {
                      let { headers: b14, nextUrl: c13, cookies: d13 } = a10 || {};
                      return "function" == typeof (null == b14 ? void 0 : b14.get) && "function" == typeof (null == c13 ? void 0 : c13.searchParams.get) && "function" == typeof (null == d13 ? void 0 : d13.get);
                    } catch {
                      return false;
                    }
                  })(d12) || (function(a10) {
                    try {
                      let { headers: b14 } = a10 || {};
                      return "function" == typeof (null == b14 ? void 0 : b14.get);
                    } catch {
                      return false;
                    }
                  })(d12) ? d12.headers.get(e13) : d12.headers[e13] || d12.headers[e13.toLowerCase()] || (null == (g13 = null == (f13 = d12.socket) ? void 0 : f13._httpMessage) ? void 0 : g13.getHeader(e13)));
                  h13 = (function(a10) {
                    if (!a10) return {};
                    let b14 = co() ? iT || iQ : iT || iQ || kt;
                    try {
                      return kv(a10, b14);
                    } catch {
                      if (i5) try {
                        return kv(a10, kt);
                      } catch {
                        ku();
                      }
                      ku();
                    }
                  })(b13);
                } catch (a10) {
                  if (a10 && iG(a10) || a10 && a10 instanceof Error && iA in a10) throw a10;
                }
                let i11 = null != (c12 = null == (b12 = i3.getStore()) ? void 0 : b12.get("requestData")) ? c12 : h13;
                return (null == i11 ? void 0 : i11.secretKey) || (null == i11 ? void 0 : i11.publishableKey) ? i2(i11) : i2({});
              })();
              if (r2.poppy) {
                let a10 = h2(c11).clerkUrl;
                if ("/.well-known/poppy.json" === a10.pathname || "/.well-known/oauth-protected-resource" === a10.pathname) {
                  if ("GET" !== c11.method) return new Response(null, { status: 405, headers: { Allow: "GET" } });
                  let b12 = await f12.artifacts.getPoppyJson(), d12 = { "Cache-Control": "no-store" };
                  if ("/.well-known/poppy.json" === a10.pathname) return Response.json(b12, { headers: d12 });
                  let { organization: g13, auth: h13 } = b12;
                  return Response.json({ resource: `https://${g13.domain}`, resource_name: (null == (e12 = g13.name) ? void 0 : e12.trim()) ? g13.name : void 0, authorization_servers: [h13.issuer], scopes_supported: Object.keys(h13.scopes), bearer_methods_supported: ["header"] }, { headers: d12 });
                }
              }
              r2.debug && b11.enable();
              let g12 = h2(c11);
              b11.debug("options", r2), b11.debug("url", () => g12.toJSON());
              let h12 = c11.headers.get(d7);
              h12 && h12.startsWith("Basic ") && b11.debug("Basic Auth detected");
              let j11 = c11.headers.get(ei);
              j11 && b11.debug("Content-Security-Policy detected", () => ({ value: j11 }));
              let k4 = await f12.authenticateRequest(g12, ((a10, b12) => {
                let c12 = b12;
                if (b12.frontendApiProxy && !b12.proxyUrl) {
                  let { enabled: d12, path: e13 = cy } = b12.frontendApiProxy, f13 = new URL(a10.url);
                  if ("function" == typeof d12 ? d12(f13) : d12) {
                    let a11 = `${f13.origin}${e13}`;
                    c12 = { ...b12, proxyUrl: a11 };
                  }
                }
                return { ...c12, ...((a11, b13) => {
                  let c13, d12 = i4(null == b13 ? void 0 : b13.proxyUrl, a11.clerkUrl, iW);
                  c13 = d12 && !dK(d12) ? new URL(d12, a11.clerkUrl).toString() : d12;
                  let e13 = i4(b13.isSatellite, new URL(a11.url), iX), f13 = i4(b13.domain, new URL(a11.url), iV), g13 = (null == b13 ? void 0 : b13.signInUrl) || iY;
                  if (e13 && !c13 && !f13) throw Error(kl);
                  if (e13 && !dK(g13) && cJ(b13.secretKey || iQ)) throw Error(km);
                  return { proxyUrl: c13, isSatellite: e13, domain: f13, signInUrl: g13 };
                })(a10, c12), acceptsToken: "any" };
              })(g12, r2));
              return (async function({ clerkRequest: a10, request: b12, event: c12, requestState: d12, handler: e13, options: f13, resolvedParams: g13, logger: h13 }) {
                var i11, j12, k5, l3, m3;
                let n3, o3, p3, q3, r3, s3, t2, u2, { publishableKey: v2 } = f13;
                h13.debug("requestState", () => ({ status: d12.status, headers: JSON.stringify(Object.fromEntries(d12.headers)), reason: d12.reason }));
                let w2 = d12.headers.get(eo);
                if (w2) {
                  !(function({ locationHeader: a12, requestStateHeaders: b13, publishableKey: c13 }) {
                    let d13 = !("u" < typeof process) && !!process.env && (!!process.env.NETLIFY || !!process.env.NETLIFY_FUNCTIONS_TOKEN || "string" == typeof process.env.URL && process.env.URL.endsWith("netlify.app")), e14 = c13.startsWith("test_") || c13.startsWith("pk_test_");
                    if (d13 && e14 && !a12.includes("__clerk_handshake")) {
                      let c14 = new URL(a12);
                      c14.searchParams.append("__clerk_netlify_cache_bust", Date.now().toString()), b13.set("Location", c14.toString());
                    }
                  })({ locationHeader: w2, requestStateHeaders: d12.headers, publishableKey: d12.publishableKey });
                  let a11 = ag.redirect(d12.headers.get(eo) || w2);
                  return d12.headers.forEach((b13, c13) => {
                    c13 !== eo && a11.headers.append(c13, b13);
                  }), a11;
                }
                if (d12.status === hS) throw Error("Clerk: handshake status without redirect");
                let x2 = d12.toAuth();
                h13.debug("auth", () => ({ auth: x2, debug: x2.debug() }));
                let y2 = (n3 = a10, (a11 = {}) => {
                  var b13;
                  kG(b13 = n3.clerkUrl.toString(), { clerk_digest: kz, returnBackUrl: kH(b13, a11.returnBackUrl) });
                }), z2 = (o3 = a10, (a11 = {}) => {
                  var b13;
                  kG(b13 = o3.clerkUrl.toString(), { clerk_digest: kA, returnBackUrl: kH(b13, a11.returnBackUrl) });
                }), A2 = await (p3 = a10, q3 = x2, r3 = y2, async (a11, b13) => (function(a12) {
                  let { redirectToSignIn: b14, authObject: c13, redirect: d13, notFound: e14, request: f14, unauthorized: g14 } = a12;
                  return async (...a13) => {
                    var h14, i12, j13, k6, l4, m4, n4, o4;
                    let p4 = ((a14) => {
                      if (!a14) return;
                      if ("function" == typeof a14) return a14;
                      let b15 = {};
                      for (let c14 of kK) void 0 !== a14[c14] && (b15[c14] = a14[c14]);
                      if (0 !== Object.keys(b15).length) return b15;
                    })(a13[0]), q4 = (null == (h14 = a13[0]) ? void 0 : h14.unauthenticatedUrl) || (null == (i12 = a13[1]) ? void 0 : i12.unauthenticatedUrl), r4 = (null == (j13 = a13[0]) ? void 0 : j13.unauthorizedUrl) || (null == (k6 = a13[1]) ? void 0 : k6.unauthorizedUrl), s4 = (null == (l4 = a13[0]) ? void 0 : l4.token) || (null == (m4 = a13[1]) ? void 0 : m4.token) || eA.SessionToken, t3 = () => c13.tokenType === eA.SessionToken && fy(eA.SessionToken, s4) ? r4 ? d13(r4) : e14() : g14();
                    if (!fy(c13.tokenType, s4)) return t3();
                    if (c13.tokenType !== eA.SessionToken) {
                      if (!c13.isAuthenticated) return t3();
                    } else if ("pending" === c13.sessionStatus || !c13.userId) {
                      return q4 ? d13(q4) : "document" === (n4 = f14).headers.get(es) || "iframe" === n4.headers.get(es) || (null == (o4 = n4.headers.get(d5)) ? void 0 : o4.includes("text/html")) || kM(n4) || kO(n4) ? b14() : kL(f14) ? g14() : e14();
                    }
                    return p4 ? "function" == typeof p4 ? p4(c13.has) ? c13 : t3() : c13.has(p4) ? c13 : t3() : c13;
                  };
                })({ request: p3, redirect: (a12) => kG(a12, { redirectUrl: a12 }), notFound: () => (function() {
                  let a12 = Error(il);
                  throw a12.digest = il, a12;
                })(), unauthorized: kJ, authObject: hQ({ authObject: q3, acceptsToken: (null == a11 ? void 0 : a11.token) || (null == b13 ? void 0 : b13.token) || eA.SessionToken }), redirectToSignIn: r3 })(a11, b13)), B2 = (s3 = d12, t2 = y2, u2 = z2, async (a11) => {
                  var b13;
                  let c13 = s3.toAuth({ treatPendingAsSignedOut: null == a11 ? void 0 : a11.treatPendingAsSignedOut }), d13 = null != (b13 = null == a11 ? void 0 : a11.acceptsToken) ? b13 : eA.SessionToken, e14 = hQ({ authObject: c13, acceptsToken: d13 });
                  return e14.tokenType === eA.SessionToken && fy(eA.SessionToken, d13) ? Object.assign(e14, { redirectToSignIn: t2, redirectToSignUp: u2 }) : e14;
                });
                B2.protect = A2;
                let C2 = ag.next();
                try {
                  C2 = await (null == e13 ? void 0 : e13(B2, b12, c12)) || C2;
                } catch (c13) {
                  C2 = ((a11, b13, c14, d13) => {
                    var e14;
                    if (a11 instanceof Error && "MalformedURLError" === a11.name) return new ag(null, { status: 400, statusText: "Bad Request" });
                    if (kE(a11) === kB.UNAUTHORIZED) {
                      let a12 = new ag(null, { status: 401 }), b14 = d13.toAuth();
                      if (b14 && b14.tokenType === eA.OAuthToken) {
                        let b15 = cG(d13.publishableKey);
                        return it(a12, "WWW-Authenticate", `Bearer resource_metadata="https://${null == b15 ? void 0 : b15.frontendApi}/.well-known/oauth-protected-resource"`);
                      }
                      return a12;
                    }
                    if ("object" == typeof a11 && null !== a11 && "digest" in a11 && "NEXT_NOT_FOUND" === a11.digest || kE(a11) === kB.NOT_FOUND) return it(ag.rewrite(new URL(`/clerk_${Date.now()}`, c14.url)), d8, "protect-rewrite");
                    let f14 = !!kI(a11) && "clerk_digest" in a11 && a11.clerk_digest === kz, g14 = !!kI(a11) && "clerk_digest" in a11 && a11.clerk_digest === kA;
                    if (f14 || g14) {
                      let c15 = ((a12) => {
                        let { publishableKey: b14, redirectAdapter: c16, signInUrl: d14, signUpUrl: e15, baseUrl: f15, sessionStatus: g16, isSatellite: h14 } = a12, i12 = cG(b14), j13 = i12?.frontendApi, k6 = i12?.instanceType === "development", l4 = dF(j13), m4 = "pending" === g16, n4 = (b15, { returnBackUrl: d15 }) => c16(ew(f15, `${b15}/tasks`, d15, k6 ? a12.devBrowserToken : null, h14));
                        return { redirectToSignUp: ({ returnBackUrl: b15 } = {}) => {
                          e15 || l4 || cV.throwMissingPublishableKeyError();
                          let g17 = `${l4}/sign-up`, i13 = e15 || (function(a13) {
                            if (!a13) return;
                            let b16 = new URL(a13, f15);
                            return b16.pathname = `${b16.pathname}/create`, b16.toString();
                          })(d14) || g17;
                          return m4 ? n4(i13, { returnBackUrl: b15 }) : c16(ew(f15, i13, b15, k6 ? a12.devBrowserToken : null, h14));
                        }, redirectToSignIn: ({ returnBackUrl: b15 } = {}) => {
                          d14 || l4 || cV.throwMissingPublishableKeyError();
                          let e16 = `${l4}/sign-in`, g17 = d14 || e16;
                          return m4 ? n4(g17, { returnBackUrl: b15 }) : c16(ew(f15, g17, b15, k6 ? a12.devBrowserToken : null, h14));
                        } };
                      })({ redirectAdapter: ks, baseUrl: b13.clerkUrl, signInUrl: d13.signInUrl, signUpUrl: d13.signUpUrl, publishableKey: d13.publishableKey, sessionStatus: null == (e14 = d13.toAuth()) ? void 0 : e14.sessionStatus, isSatellite: d13.isSatellite }), { returnBackUrl: g15 } = a11;
                      return c15[f14 ? "redirectToSignIn" : "redirectToSignUp"]({ returnBackUrl: g15 });
                    }
                    if (kI(a11)) return ks(a11.redirectUrl);
                    throw a11;
                  })(c13, a10, b12, d12);
                }
                if (f13.contentSecurityPolicy) {
                  let b13, c13, d13, e14, { headers: g14 } = (k5 = (null != (j12 = null == (i11 = cG(v2)) ? void 0 : i11.frontendApi) ? j12 : "").replace("$", ""), l3 = f13.contentSecurityPolicy, b13 = [], d13 = l3.strict ? (c13 = new Uint8Array(16), crypto.getRandomValues(c13), btoa(Array.from(c13, (a11) => String.fromCharCode(a11)).join(""))) : void 0, e14 = (function(a11, b14, c14, d14) {
                    let e15 = Object.entries(ky.DEFAULT_DIRECTIVES).reduce((a12, [b15, c15]) => (a12[b15] = new Set(c15), a12), {});
                    if (e15["connect-src"].add(b14), a11 && (e15["script-src"].delete("http:"), e15["script-src"].delete("https:"), e15["script-src"].add("'strict-dynamic'"), d14 && e15["script-src"].add(`'nonce-${d14}'`)), c14) {
                      let a12 = /* @__PURE__ */ new Map();
                      Object.entries(c14).forEach(([b15, c15]) => {
                        let d15 = Array.isArray(c15) ? c15 : [c15];
                        ky.DEFAULT_DIRECTIVES[b15] ? (function(a13, b16, c16) {
                          if (c16.includes("'none'") || c16.includes("none")) {
                            a13[b16] = /* @__PURE__ */ new Set(["'none'"]);
                            return;
                          }
                          let d16 = /* @__PURE__ */ new Set();
                          a13[b16].forEach((a14) => {
                            d16.add(ky.formatValue(a14));
                          }), c16.forEach((a14) => {
                            d16.add(ky.formatValue(a14));
                          }), a13[b16] = d16;
                        })(e15, b15, d15) : (function(a13, b16, c16) {
                          if (c16.includes("'none'") || c16.includes("none")) return a13.set(b16, /* @__PURE__ */ new Set(["'none'"]));
                          let d16 = /* @__PURE__ */ new Set();
                          c16.forEach((a14) => {
                            let b17 = ky.formatValue(a14);
                            d16.add(b17);
                          }), a13.set(b16, d16);
                        })(a12, b15, d15);
                      }), a12.forEach((a13, b15) => {
                        e15[b15] = a13;
                      });
                    }
                    return Object.entries(e15).sort(([a12], [b15]) => a12.localeCompare(b15)).map(([a12, b15]) => {
                      let c15 = Array.from(b15).map((a13) => ({ raw: a13, formatted: ky.formatValue(a13) }));
                      return `${a12} ${c15.map((a13) => a13.formatted).join(" ")}`;
                    }).join("; ");
                  })(null != (m3 = l3.strict) && m3, k5, l3.directives, d13), l3.reportTo && (e14 += "; report-to csp-endpoint", b13.push([eu, `csp-endpoint="${l3.reportTo}"`])), l3.reportOnly ? b13.push([ej, e14]) : b13.push([ei, e14]), d13 && b13.push([ep, d13]), { headers: b13 }), n4 = {};
                  g14.forEach(([a11, b14]) => {
                    it(C2, a11, b14), n4[a11] = b14;
                  }), kr(C2, a10, n4), h13.debug("Clerk generated CSP", () => ({ headers: g14 }));
                }
                return d12.headers && d12.headers.forEach((a11, b13) => {
                  b13 === ei && h13.debug("Content-Security-Policy detected", () => ({ value: a11 })), C2.headers.append(b13, a11);
                }), C2.headers.get(ip) ? (h13.debug("handlerResult is redirect"), ((a11, b13, c13) => {
                  let d13 = b13.headers.get("location");
                  if ("true" === b13.headers.get(ed) && d13 && cJ(c13.secretKey) && a11.clerkUrl.isCrossOrigin(d13)) {
                    var e14;
                    let c14, f14, g14, h14 = a11.cookies.get(iu) || "", i12 = (e14 = new URL(d13), f14 = (c14 = new URL(e14)).searchParams.get(iu), c14.searchParams.delete(iu), (g14 = f14 || h14) && c14.searchParams.set(iu, g14), c14);
                    return ag.redirect(i12.href, b13);
                  }
                  return b13;
                })(a10, C2, f13)) : (f13.debug && kr(C2, a10, { [ek]: "true" }), !(function(a11, b13, c13, d13, e14, f14) {
                  let g14, { reason: h14, message: i12, status: j13, token: k6 } = c13;
                  if (b13 || (b13 = ag.next()), b13.headers.get(ip)) return;
                  "1" === b13.headers.get(io) && (b13.headers.delete(io), g14 = new URL(a11.url));
                  let l4 = b13.headers.get(im);
                  if (l4) {
                    let b14 = new URL(a11.url);
                    if ((g14 = new URL(l4)).origin !== b14.origin) return;
                  }
                  if (g14) {
                    let c14 = (function(a12, b14, c15) {
                      var d14;
                      let e15 = (a13) => !a13 || !Object.values(a13).some((a14) => void 0 !== a14);
                      if (e15(a12) && e15(b14) && !c15) return;
                      if (a12.secretKey && !iT) throw Error("Clerk: Missing `CLERK_ENCRYPTION_KEY`. Required for propagating `secretKey` middleware option. See docs: https://clerk.com/docs/references/nextjs/clerk-middleware#dynamic-keys. (code=encryption_key_missing)");
                      let f15 = co() ? iT || (d14 = () => ko.throwMissingSecretKeyError(), iQ || d14(), iQ) : iT || iQ || kt;
                      return kh.encrypt(JSON.stringify({ ...b14, ...a12, machineAuthObject: null != c15 ? c15 : void 0 }), f15).toString();
                    })(d13, e14, f14);
                    kr(b13, a11, { [ea]: j13, [eb]: k6 || "", [d9]: k6 ? kk(k6, (null == d13 ? void 0 : d13.secretKey) || iQ || e14.secretKey || "").toString() : "", [d6]: i12 || "", [d8]: h14 || "", [ef]: a11.clerkUrl.toString(), ...c14 ? { [ee]: c14 } : {} }), b13.headers.set(im, g14.href);
                  }
                })(a10, C2, d12, g13, {}, "session_token" === x2.tokenType ? null : ((a11) => {
                  let { debug: b13, getToken: c13, has: d13, ...e14 } = a11;
                  return e14;
                })(x2)), C2);
              })({ clerkRequest: g12, request: c11, event: d11, requestState: k4, handler: i10, options: r2, resolvedParams: l2, logger: b11 });
            });
          }, (...a10) => {
            let b11 = ("string" == typeof e10 ? () => {
              let a11 = [], b12 = false;
              return { enable: () => {
                b12 = true;
              }, debug: (...c12) => {
                b12 && a11.push(c12.map((a12) => "function" == typeof a12 ? a12() : a12));
              }, commit: () => {
                if (b12) {
                  for (let b13 of (console.log(`[clerk debug start: ${e10}]`), a11)) {
                    let a12 = iz(b13);
                    a12 = a12.split("\n").map((a13) => `  ${a13}`).join("\n"), process.env.VERCEL && (a12 = (function(a13) {
                      let b14 = new TextEncoder(), c12 = new TextDecoder("utf-8"), d11 = b14.encode(a13).slice(0, 4096);
                      return c12.decode(d11).replace(/\uFFFD/g, "");
                    })(a12)), console.log(a12);
                  }
                  console.log(`[clerk debug end: ${e10}] (@clerk/nextjs=7.12.4,next=${iv.default.version},timestamp=${Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3)})`);
                }
              } };
            } : e10)(), c11 = f10(b11);
            try {
              let d11 = c11(...a10);
              if ("object" == typeof d11 && "then" in d11 && "function" == typeof d11.then) return d11.then((a11) => (b11.commit(), a11)).catch((a11) => {
                throw b11.commit(), a11;
              });
              return b11.commit(), d11;
            } catch (a11) {
              throw b11.commit(), a11;
            }
          });
          return g10 && h10 ? k2(g10, h10) : k2;
        })(async (a10, b10) => {
          kP(b10) && await a10.protect();
        });
        a.s(["config", 0, { matcher: ["/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)", "/(api|trpc)(.*)"] }, "default", 0, kQ], 33022);
        let kR = { ...a.i(33022) }, kS = "/middleware", kT = kR.middleware || kR.default;
        if ("function" != typeof kT) throw new class extends Error {
          constructor(a10) {
            super(a10), this.stack = "";
          }
        }(`The Middleware file "${kS}" must export a function named \`middleware\` or a default function.`);
        let kU = async (b10) => {
          let c10, d10;
          try {
            return await (async function(b11) {
              var c11, d11, e10, f10, g10, h10, i10;
              let j10, k2, l2, m2, n2, p2, q2;
              !(function() {
                if (!bE && (bE = true, "true" === process.env.NEXT_PRIVATE_TEST_PROXY)) {
                  let { interceptTestApis: b12, wrapRequestHandler: c12 } = a.r(94165);
                  b12(), bD = c12(bD);
                }
              })(), await o();
              let r2 = b11.skipProxyUrlNormalize ?? void 0, s2 = void 0 !== globalThis.__BUILD_MANIFEST;
              b11.request.url = b11.request.url.replace(/\.rsc($|\?)/, "$1");
              let t2 = b11.bypassNextUrl ? new URL(b11.request.url) : new Y(b11.request.url, { headers: b11.request.headers, nextConfig: b11.request.nextConfig });
              for (let a10 of [...t2.searchParams.keys()]) {
                let b12 = t2.searchParams.getAll(a10), c12 = (function(a11) {
                  for (let b13 of ["nxtP", "nxtI"]) if (a11 !== b13 && a11.startsWith(b13)) return a11.substring(b13.length);
                  return null;
                })(a10);
                if (c12) {
                  for (let a11 of (t2.searchParams.delete(c12), b12)) t2.searchParams.append(c12, a11);
                  t2.searchParams.delete(a10);
                }
              }
              let u2 = process.env.__NEXT_BUILD_ID || "";
              "buildId" in t2 && (u2 = t2.buildId || "", t2.buildId = "");
              let v2 = (function(a10) {
                let b12 = new Headers();
                for (let [c12, d12] of Object.entries(a10)) for (let a11 of Array.isArray(d12) ? d12 : [d12]) void 0 !== a11 && ("number" == typeof a11 && (a11 = a11.toString()), b12.append(c12, a11));
                return b12;
              })(b11.request.headers), w2 = v2.has("x-nextjs-data"), x2 = "1" === v2.get("rsc");
              w2 && "/index" === t2.pathname && (t2.pathname = "/");
              let y2 = /* @__PURE__ */ new Map();
              if (!s2 && !r2) for (let a10 of aj) {
                let b12 = v2.get(a10);
                null !== b12 && (y2.set(a10, b12), v2.delete(a10));
              }
              let z2 = r2 ? new URL(b11.request.url) : t2, A2 = z2.searchParams.get(ak), B2 = new bB({ page: b11.page, input: r2 ? z2.toString() : ((p2 = (n2 = "string" == typeof z2) ? new URL(z2) : z2).searchParams.delete(ak), n2 ? p2.toString() : p2).toString(), init: { body: b11.request.body, headers: v2, method: b11.request.method, nextConfig: b11.request.nextConfig, signal: b11.request.signal } });
              b11.skipProxyUrlNormalize && Object.defineProperty(B2, "url", { value: z2.toString() }), b11.request.requestMeta && (g10 = b11.request.requestMeta, B2[bz] = g10), w2 && Object.defineProperty(B2, "__isData", { enumerable: false, value: true }), !globalThis.__incrementalCacheShared && b11.IncrementalCache && (globalThis.__incrementalCache = new b11.IncrementalCache({ CurCacheHandler: b11.incrementalCacheHandler, minimalMode: true, fetchCacheKeyPrefix: "", dev: false, requestHeaders: b11.request.headers, previewProps: bu(), prerenderManifest: { version: -1, routes: {}, dynamicRoutes: {}, notFoundRoutes: [], preview: bu() } }));
              let C2 = b11.request.waitUntil ?? (null == (q2 = globalThis[bv], c11 = null == q2 ? void 0 : q2.get()) ? void 0 : c11.waitUntil), E2 = new M({ request: B2, page: b11.page, context: C2 ? { waitUntil: C2 } : void 0 }), F2 = "/middleware" === (h10 = b11.page) || "/src/middleware" === h10 || "/proxy" === h10 || "/src/proxy" === h10;
              if ((j10 = await bD(B2, () => {
                if (F2) {
                  let a10 = E2.waitUntil.bind(E2), c12 = new bo(), d12 = aX(), e11 = () => {
                    let e12 = new Headers(B2.headers);
                    return (l2 = (function(a11, b12) {
                      if (!b12) return;
                      let c13 = a11.get("traceparent"), d13 = br(c13);
                      if (c13 && d13 && d13 === br(b12.traceparent)) {
                        let b13 = a11.get("tracestate");
                        return b13 ? { traceparent: c13, tracestate: b13 } : { traceparent: c13, tracestate: void 0 };
                      }
                      return b12;
                    })(e12, d12.getTraceContextHeaders())) && (m2 = e12), d12.trace(aE.execute, { spanName: `middleware ${B2.method}`, startTime: b11.emitInstrumentationSpans ? b11.requestStartTime : void 0, attributes: { "http.target": B2.nextUrl.pathname, "http.method": B2.method } }, async () => {
                      null == b11.emitInstrumentationSpans || b11.emitInstrumentationSpans.call(b11);
                      try {
                        var d13, e13, f11, g11, h11, i11;
                        let j11 = bu(), l3 = await (async function(a11) {
                          let b12 = /* @__PURE__ */ new Set();
                          for (let a12 of (() => {
                            let a13 = ["/layout"];
                            if ("/".startsWith("/")) {
                              let b13 = "/".indexOf("/", 1);
                              for (; ; ) {
                                -1 === b13 && (b13 = 1);
                                let c14 = "/".slice(0, b13);
                                if (c14 && (c14.endsWith("/page") || c14.endsWith("/route") || (c14 = `${c14}${!c14.endsWith("/") ? "/" : ""}layout`), a13.push(c14)), 1 === b13) break;
                                b13 = "/".indexOf("/", b13 + 1);
                              }
                            }
                            return a13;
                          })()) a12 = by(`${D}${a12}`), b12.add(a12);
                          if (a11 && 1) {
                            let c14 = by(`${D}${a11}`);
                            b12.add(c14);
                          }
                          b12.has(`${D}/`) && b12.add(`${D}/index`), b12.has(`${D}/index`) && b12.add(`${D}/`);
                          let c13 = Array.from(b12);
                          return { tags: c13, expirationsByCacheKind: (function(a12) {
                            let b13 = /* @__PURE__ */ new Map(), c14 = be();
                            if (c14) for (let [d14, e14] of c14) "getExpiration" in e14 && b13.set(d14, bn(async () => e14.getExpiration(a12)));
                            return b13;
                          })(c13) };
                        })(B2.nextUrl.pathname), m3 = (f11 = B2.nextUrl, g11 = (a11) => {
                          k2 = a11;
                        }, h11 = void 0, (function(a11) {
                          let { phase: b12, headers: c13, onUpdateCookies: d14, url: e14, rootParams: f12, implicitTags: g12, resumeDataCache: h12, previewProps: i12, isHmrRefresh: j12, serverComponentsHmrCache: k3, hmrRefreshHash: l4, stagedFallbackParams: m4 } = a11, n4 = {};
                          return { type: "request", phase: b12, implicitTags: g12, url: { pathname: e14.pathname, search: e14.search ?? "" }, rootParams: f12, get headers() {
                            return n4.headers || (n4.headers = an.f.seal(an.f.from(c13), a$)), n4.headers;
                          }, get cookies() {
                            if (!n4.cookies) {
                              let a12 = new _.RequestCookies(an.f.from(c13));
                              a_(c13, a12), n4.cookies = ao.Z.seal(a12);
                            }
                            return n4.cookies;
                          }, set cookies(a12) {
                            n4.cookies = a12;
                          }, get mutableCookies() {
                            if (!n4.mutableCookies) {
                              let a12, b13 = (a12 = new _.RequestCookies(an.f.from(c13)), ao.M.wrap(a12, d14));
                              a_(c13, b13), n4.mutableCookies = b13;
                            }
                            return n4.mutableCookies;
                          }, get userspaceMutableCookies() {
                            return n4.userspaceMutableCookies || (n4.userspaceMutableCookies = (0, ao.H)(this)), n4.userspaceMutableCookies;
                          }, get draftMode() {
                            return n4.draftMode || (n4.draftMode = new aZ(i12, c13, this.cookies, this.mutableCookies)), n4.draftMode;
                          }, resumeDataCache: h12 ?? null, isHmrRefresh: j12, serverComponentsHmrCache: k3 || globalThis.__serverComponentsHmrCache, hmrRefreshHash: l4, stagedFallbackParams: m4, usedDynamic: false };
                        })({ phase: "action", headers: B2.headers, onUpdateCookies: g11, url: f11, rootParams: {}, implicitTags: l3, resumeDataCache: null, previewProps: j11, isHmrRefresh: false, serverComponentsHmrCache: void 0, hmrRefreshHash: h11, stagedFallbackParams: null })), n3 = (i11 = { page: "/", renderOpts: { cacheLifeProfiles: bA, staticPageGenerationTimeout: 0, cacheComponents: false, validationLevel: "warning", experimental: { isRoutePPREnabled: false, authInterrupts: !!(null == (e13 = b11.request.nextConfig) || null == (d13 = e13.experimental) ? void 0 : d13.authInterrupts), useCacheTimeout: 0, durableUseCacheEntries: false }, waitUntil: a10, onClose: c12.onClose.bind(c12), onAfterTaskError: void 0 }, isPrefetchRequest: "1" === B2.headers.get(ai), buildId: u2 ?? "", deploymentId: false, previouslyRevalidatedTags: [] }, (function({ page: a11, renderOpts: b12, isPrefetchRequest: c13, buildId: d14, deploymentId: e14, previouslyRevalidatedTags: f12, nonce: g12 }, h12) {
                          let i12 = { page: a11, route: am(a11), incrementalCache: b12.incrementalCache || globalThis.__incrementalCache, cacheLifeProfiles: b12.cacheLifeProfiles, useCacheTimeout: b12.experimental.useCacheTimeout, durableUseCacheEntries: b12.experimental.durableUseCacheEntries, staticPageGenerationTimeout: b12.staticPageGenerationTimeout, isBuildTimePrerendering: b12.isBuildTimePrerendering, fetchCache: b12.fetchCache, isOnDemandRevalidate: b12.isOnDemandRevalidate, requestId: void 0, htmlRequestId: void 0, isDraftMode: b12.isDraftMode, isPrefetchRequest: c13, buildId: d14, deploymentId: e14, reactLoadableManifest: (null == b12 ? void 0 : b12.reactLoadableManifest) || {}, assetPrefix: (null == b12 ? void 0 : b12.assetPrefix) || "", nonce: g12, afterContext: (function(a12) {
                            let { waitUntil: b13, onClose: c14, onAfterTaskError: d15 } = a12;
                            return new bl({ waitUntil: b13, onClose: c14, onTaskError: d15 });
                          })(b12), cacheComponentsEnabled: b12.cacheComponents, validationLevel: b12.validationLevel, previouslyRevalidatedTags: f12, requestStartTime: performance.timeOrigin + performance.now(), refreshTagsByCacheKind: (function() {
                            let a12 = /* @__PURE__ */ new Map(), b13 = be();
                            if (b13) for (let [c14, d15] of b13) "refreshTags" in d15 && a12.set(c14, bn(async () => d15.refreshTags()));
                            return a12;
                          })(), runInCleanSnapshot: (0, bj.O)(), shouldTrackFetchMetrics: h12, clientComponentLoadTracker: void 0, reactServerErrorsByDigest: /* @__PURE__ */ new Map() };
                          return b12.store = i12, i12;
                        })(i11, false));
                        return await a4.f.run(n3, () => a1.f.run(m3, b11.handler, B2, E2));
                      } finally {
                        setTimeout(() => {
                          c12.dispatchClose();
                        }, 0);
                      }
                    });
                  };
                  return d12.isOpenTelemetryEnabled() && !d12.hasActiveSpanContext() ? d12.trace(aF.request, { spanName: B2.method, kind: aP.SERVER, startTime: b11.requestStartTime, attributes: { "http.target": B2.nextUrl.pathname, "http.method": B2.method } }, e11) : e11();
                }
                return b11.handler(B2, E2);
              })) && !(j10 instanceof Response)) throw TypeError("Expected an instance of Response to be returned");
              j10 && !F2 && j10.headers.has("x-middleware-set-cookie") && (j10 = new Response(j10.body, j10)).headers.delete("x-middleware-set-cookie"), j10 && k2 && j10.headers.set("set-cookie", k2);
              let G2 = null == j10 ? void 0 : j10.headers.get("x-middleware-rewrite"), H2 = false;
              if (j10 && G2 && (x2 || !s2)) {
                let a10 = new Y(G2, { forceLocale: true, headers: b11.request.headers, nextConfig: b11.request.nextConfig });
                r2 || s2 || a10.host !== B2.nextUrl.host || (a10.buildId = u2 || a10.buildId, H2 = !!(a10.locale && !U(new URL(G2).pathname, { nextConfig: b11.request.nextConfig, parseData: true }).locale), j10.headers.set("x-middleware-rewrite", String(a10)));
                let { url: c12, isRelative: g11 } = ah(a10.toString(), t2.toString());
                !s2 && w2 && j10.headers.set("x-nextjs-rewrite", c12);
                let h11 = !g11 && (null == (f10 = b11.request.nextConfig) || null == (e10 = f10.experimental) || null == (d11 = e10.clientParamParsingOrigins) ? void 0 : d11.some((b12) => new RegExp(b12).test(a10.origin)));
                x2 && (g11 || h11) && (t2.pathname !== a10.pathname && j10.headers.set("x-nextjs-rewritten-path", a10.pathname), t2.search !== a10.search && j10.headers.set("x-nextjs-rewritten-query", a10.search.slice(1)));
              }
              if (j10 && G2 && x2 && A2) {
                let a10 = new URL(G2);
                a10.searchParams.has(ak) || (a10.searchParams.set(ak, A2), j10.headers.set("x-middleware-rewrite", a10.toString()), H2 = false);
              }
              let I2 = null == j10 ? void 0 : j10.headers.get("Location");
              if (j10 && I2 && !s2) {
                let a10 = new Y(I2, { forceLocale: false, headers: b11.request.headers, nextConfig: b11.request.nextConfig });
                j10 = new Response(j10.body, j10), r2 || a10.host !== t2.host || (a10.buildId = u2 || a10.buildId, j10.headers.set("Location", ah(a10, t2).url)), w2 && (j10.headers.delete("Location"), j10.headers.set("x-nextjs-redirect", (i10 = a10.toString(), ah(i10, t2.toString()).url)));
              }
              let J2 = j10 || ag.next();
              m2 && (function(a10, b12, c12) {
                if (!c12 || !a10.has("x-middleware-next") && !a10.has("x-middleware-rewrite")) return;
                let d12 = a10.get(bp);
                if (!d12) {
                  if (b12.get("traceparent") === c12.traceparent && b12.get("tracestate") === (c12.tracestate ?? null)) return;
                  let d13 = [];
                  for (let [c13, e12] of b12) bs(c13) || (a10.set(bq + c13, e12), d13.push(c13));
                  bt(a10, d13, c12);
                  return;
                }
                let e11 = d12.split(",").map((a11) => a11.trim()).filter(Boolean);
                e11.includes("traceparent") && a10.get(bq + "traceparent") !== b12.get("traceparent") || bt(a10, e11.filter((a11) => !bs(a11)), c12);
              })(J2.headers, m2, l2);
              let L2 = J2.headers.get("x-middleware-override-headers"), N2 = [];
              if (L2) {
                for (let [a10, b12] of y2) J2.headers.set(`x-middleware-request-${a10}`, b12), N2.push(a10);
                N2.length > 0 && J2.headers.set("x-middleware-override-headers", L2 + "," + N2.join(","));
              }
              return { response: J2, waitUntil: ("internal" === E2[K].kind ? Promise.all(E2[K].promises).then(() => {
              }) : void 0) ?? Promise.resolve(), fetchMetrics: B2.fetchMetrics, rewriteLocaleWasInferred: H2 };
            })({ ...b10, IncrementalCache: cl, incrementalCacheHandler: null, page: kS, handler: async (...a10) => {
              try {
                return await kT(...a10);
              } catch (e10) {
                let b11 = a10[0], c11 = new URL(b11.url), d11 = c11.pathname + c11.search;
                throw await (async function(...a11) {
                  let b12 = await l();
                  try {
                    var c12;
                    await (null == b12 || null == (c12 = b12.onRequestError) ? void 0 : c12.call(b12, ...a11));
                  } catch (a12) {
                    console.error("Error in instrumentation.onRequestError:", a12);
                  }
                })(e10, { path: d11, method: b11.method, headers: Object.fromEntries(b11.headers.entries()) }, { routerKind: "Pages Router", routePath: "/proxy", routeType: "proxy", revalidateReason: void 0 }), e10;
              }
            }, emitInstrumentationSpans: c10, requestStartTime: d10 });
          } catch (a10) {
            try {
              null == c10 || c10();
            } catch {
            }
            throw a10;
          }
        };
        a.s(["default", 0, kU, "handler", 0, async function(a10, b10) {
          let c10 = await kU({ request: { url: a10.url, method: a10.method, headers: G(a10.headers), nextConfig: { basePath: "", i18n: "", trailingSlash: false, experimental: { cacheLife: { default: { stale: 300, revalidate: 900, expire: 4294967294 }, seconds: { stale: 30, revalidate: 1, expire: 60 }, minutes: { stale: 300, revalidate: 60, expire: 3600 }, hours: { stale: 300, revalidate: 3600, expire: 86400 }, days: { stale: 300, revalidate: 86400, expire: 604800 }, weeks: { stale: 300, revalidate: 604800, expire: 2592e3 }, max: { stale: 300, revalidate: 2592e3, expire: 31536e3 } }, authInterrupts: false, clientParamParsingOrigins: [] } }, page: { name: kS }, body: "GET" !== a10.method && "HEAD" !== a10.method ? a10.body ?? void 0 : void 0, waitUntil: b10.waitUntil, requestMeta: b10.requestMeta, signal: b10.signal || new AbortController().signal } });
          return null == b10.waitUntil || b10.waitUntil.call(b10, c10.waitUntil), c10.response;
        }], 58217);
      }, 25085, (a, b, c) => {
        Object.defineProperty(c, "__esModule", { value: true });
        var d = { getTestReqInfo: function() {
          return i;
        }, withRequest: function() {
          return h;
        } };
        for (var e in d) Object.defineProperty(c, e, { enumerable: true, get: d[e] });
        let f = new (a.r(78500)).AsyncLocalStorage();
        function g(a2, b2) {
          let c2 = b2.header(a2, "next-test-proxy-port");
          if (!c2) return;
          let d2 = b2.url(a2);
          return { url: d2, proxyPort: Number(c2), testData: b2.header(a2, "next-test-data") || "" };
        }
        function h(a2, b2, c2) {
          let d2 = g(a2, b2);
          return d2 ? f.run(d2, c2) : c2();
        }
        function i(a2, b2) {
          let c2 = f.getStore();
          return c2 || (a2 && b2 ? g(a2, b2) : void 0);
        }
      }, 28325, (a, b, c) => {
        var d = a.i(51615);
        Object.defineProperty(c, "__esModule", { value: true });
        var e = { handleProxyFetch: function() {
          return i;
        }, interceptFetch: function() {
          return j;
        }, reader: function() {
          return h;
        } };
        for (var f in e) Object.defineProperty(c, f, { enumerable: true, get: e[f] });
        let g = a.r(25085), h = { url: (a2) => a2.url, header: (a2, b2) => a2.headers.get(b2) };
        async function i(a2, b2) {
          let c2 = (0, g.getTestReqInfo)(b2, h);
          if (!c2) return null;
          let { testData: e2, proxyPort: f2 } = c2, i2 = await (async function(a3, b3) {
            let { url: c3, method: e3, headers: f3, body: g2, cache: h2, credentials: i3, integrity: j3, mode: k2, redirect: l2, referrer: m, referrerPolicy: n } = b3;
            return { testData: a3, api: "fetch", request: { url: c3, method: e3, headers: [...Array.from(f3), ["next-test-stack", (function() {
              let a4 = (Error().stack ?? "").split("\n");
              for (let b4 = 1; b4 < a4.length; b4++) if (a4[b4].length > 0) {
                a4 = a4.slice(b4);
                break;
              }
              return (a4 = (a4 = (a4 = a4.filter((a5) => !a5.includes("/next/dist/"))).slice(0, 5)).map((a5) => a5.replace("webpack-internal:///(rsc)/", "").trim())).join("    ");
            })()]], body: g2 ? d.Buffer.from(await b3.arrayBuffer()).toString("base64") : null, cache: h2, credentials: i3, integrity: j3, mode: k2, redirect: l2, referrer: m, referrerPolicy: n } };
          })(e2, b2), j2 = await a2(`http://localhost:${f2}`, { method: "POST", body: JSON.stringify(i2), headers: { "next-test-internal": "1" }, next: { internal: true } });
          if (!j2.ok) throw Error(`Proxy request failed: ${j2.status}`);
          let k = await j2.json(), { api: l } = k;
          switch (l) {
            case "continue":
              return null;
            case "abort":
            case "unhandled":
              throw Error(`Proxy request aborted [${b2.method} ${b2.url}]`);
            case "fetch":
              return (function(a3) {
                let { status: b3, headers: c3, body: e3 } = a3.response;
                return new Response(e3 ? d.Buffer.from(e3, "base64") : null, { status: b3, headers: new Headers(c3) });
              })(k);
            default:
              return l;
          }
        }
        function j(b2) {
          return a.g.fetch = async function(a2, c2) {
            var d2;
            if (null == c2 || null == (d2 = c2.next) ? void 0 : d2.internal) return b2(a2, c2);
            let e2 = new Request(a2, c2);
            return await i(b2, e2) ?? (e2.headers.set("next-test-internal", "1"), b2(e2));
          }, () => {
            a.g.fetch = b2;
          };
        }
      }, 94165, (a, b, c) => {
        Object.defineProperty(c, "__esModule", { value: true });
        var d = { interceptTestApis: function() {
          return h;
        }, wrapRequestHandler: function() {
          return i;
        } };
        for (var e in d) Object.defineProperty(c, e, { enumerable: true, get: d[e] });
        let f = a.r(25085), g = a.r(28325);
        function h() {
          return (0, g.interceptFetch)(a.g.fetch);
        }
        function i(a2) {
          return (b2, c2) => (0, f.withRequest)(b2, g.reader, () => a2(b2, c2));
        }
      }];
    })(), 51615, (a, b, c) => {
      b.exports = a.x("node:buffer", () => (init_node_buffer(), __toCommonJS(node_buffer_exports)));
    }, 59110, (a, b, c) => {
      (() => {
        "use strict";
        let c2, d, e, f, g;
        var h, i, j, k, l, m, n, o, p, q, r, s, t, u, v, w, x = { 912: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.ContextAPI = void 0;
          let d2 = c3(108), e2 = c3(221), f2 = c3(44), g2 = "context", h2 = new d2.NoopContextManager();
          b2.ContextAPI = class a3 {
            static getInstance() {
              return this._instance || (this._instance = new a3()), this._instance;
            }
            setGlobalContextManager(a4) {
              return (0, e2.registerGlobal)(g2, a4, f2.DiagAPI.instance());
            }
            active() {
              return this._getContextManager().active();
            }
            with(a4, b3, c4, ...d3) {
              return this._getContextManager().with(a4, b3, c4, ...d3);
            }
            bind(a4, b3) {
              return this._getContextManager().bind(a4, b3);
            }
            _getContextManager() {
              return (0, e2.getGlobal)(g2) || h2;
            }
            disable() {
              this._getContextManager().disable(), (0, e2.unregisterGlobal)(g2, f2.DiagAPI.instance());
            }
          };
        }, 44: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.DiagAPI = void 0;
          let d2 = c3(757), e2 = c3(412), f2 = c3(711), g2 = c3(221);
          b2.DiagAPI = class a3 {
            constructor() {
              function a4(a5) {
                return function(...b4) {
                  let c4 = (0, g2.getGlobal)("diag");
                  if (c4) return c4[a5](...b4);
                };
              }
              let b3 = this;
              b3.setLogger = (a5, c4 = { logLevel: f2.DiagLogLevel.INFO }) => {
                var d3, h2, i2;
                if (a5 === b3) {
                  let a6 = Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
                  return b3.error(null != (d3 = a6.stack) ? d3 : a6.message), false;
                }
                "number" == typeof c4 && (c4 = { logLevel: c4 });
                let j2 = (0, g2.getGlobal)("diag"), k2 = (0, e2.createLogLevelDiagLogger)(null != (h2 = c4.logLevel) ? h2 : f2.DiagLogLevel.INFO, a5);
                if (j2 && !c4.suppressOverrideMessage) {
                  let a6 = null != (i2 = Error().stack) ? i2 : "<failed to generate stacktrace>";
                  j2.warn(`Current logger will be overwritten from ${a6}`), k2.warn(`Current logger will overwrite one already registered from ${a6}`);
                }
                return (0, g2.registerGlobal)("diag", k2, b3, true);
              }, b3.disable = () => {
                (0, g2.unregisterGlobal)("diag", b3);
              }, b3.createComponentLogger = (a5) => new d2.DiagComponentLogger(a5), b3.verbose = a4("verbose"), b3.debug = a4("debug"), b3.info = a4("info"), b3.warn = a4("warn"), b3.error = a4("error");
            }
            static instance() {
              return this._instance || (this._instance = new a3()), this._instance;
            }
          };
        }, 262: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.MetricsAPI = void 0;
          let d2 = c3(586), e2 = c3(221), f2 = c3(44), g2 = "metrics";
          b2.MetricsAPI = class a3 {
            static getInstance() {
              return this._instance || (this._instance = new a3()), this._instance;
            }
            setGlobalMeterProvider(a4) {
              return (0, e2.registerGlobal)(g2, a4, f2.DiagAPI.instance());
            }
            getMeterProvider() {
              return (0, e2.getGlobal)(g2) || d2.NOOP_METER_PROVIDER;
            }
            getMeter(a4, b3, c4) {
              return this.getMeterProvider().getMeter(a4, b3, c4);
            }
            disable() {
              (0, e2.unregisterGlobal)(g2, f2.DiagAPI.instance());
            }
          };
        }, 25: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.PropagationAPI = void 0;
          let d2 = c3(221), e2 = c3(19), f2 = c3(92), g2 = c3(398), h2 = c3(504), i2 = c3(44), j2 = "propagation", k2 = new e2.NoopTextMapPropagator();
          b2.PropagationAPI = class a3 {
            constructor() {
              this.createBaggage = h2.createBaggage, this.getBaggage = g2.getBaggage, this.getActiveBaggage = g2.getActiveBaggage, this.setBaggage = g2.setBaggage, this.deleteBaggage = g2.deleteBaggage;
            }
            static getInstance() {
              return this._instance || (this._instance = new a3()), this._instance;
            }
            setGlobalPropagator(a4) {
              return (0, d2.registerGlobal)(j2, a4, i2.DiagAPI.instance());
            }
            inject(a4, b3, c4 = f2.defaultTextMapSetter) {
              return this._getGlobalPropagator().inject(a4, b3, c4);
            }
            extract(a4, b3, c4 = f2.defaultTextMapGetter) {
              return this._getGlobalPropagator().extract(a4, b3, c4);
            }
            fields() {
              return this._getGlobalPropagator().fields();
            }
            disable() {
              (0, d2.unregisterGlobal)(j2, i2.DiagAPI.instance());
            }
            _getGlobalPropagator() {
              return (0, d2.getGlobal)(j2) || k2;
            }
          };
        }, 397: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.TraceAPI = void 0;
          let d2 = c3(221), e2 = c3(498), f2 = c3(477), g2 = c3(793), h2 = c3(44), i2 = "trace";
          b2.TraceAPI = class a3 {
            constructor() {
              this._proxyTracerProvider = new e2.ProxyTracerProvider(), this.wrapSpanContext = f2.wrapSpanContext, this.isSpanContextValid = f2.isSpanContextValid, this.deleteSpan = g2.deleteSpan, this.getSpan = g2.getSpan, this.getActiveSpan = g2.getActiveSpan, this.getSpanContext = g2.getSpanContext, this.setSpan = g2.setSpan, this.setSpanContext = g2.setSpanContext;
            }
            static getInstance() {
              return this._instance || (this._instance = new a3()), this._instance;
            }
            setGlobalTracerProvider(a4) {
              let b3 = (0, d2.registerGlobal)(i2, this._proxyTracerProvider, h2.DiagAPI.instance());
              return b3 && this._proxyTracerProvider.setDelegate(a4), b3;
            }
            getTracerProvider() {
              return (0, d2.getGlobal)(i2) || this._proxyTracerProvider;
            }
            getTracer(a4, b3) {
              return this.getTracerProvider().getTracer(a4, b3);
            }
            disable() {
              (0, d2.unregisterGlobal)(i2, h2.DiagAPI.instance()), this._proxyTracerProvider = new e2.ProxyTracerProvider();
            }
          };
        }, 398: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.deleteBaggage = b2.setBaggage = b2.getActiveBaggage = b2.getBaggage = void 0;
          let d2 = c3(912), e2 = (0, c3(23).createContextKey)("OpenTelemetry Baggage Key");
          function f2(a3) {
            return a3.getValue(e2) || void 0;
          }
          b2.getBaggage = f2, b2.getActiveBaggage = function() {
            return f2(d2.ContextAPI.getInstance().active());
          }, b2.setBaggage = function(a3, b3) {
            return a3.setValue(e2, b3);
          }, b2.deleteBaggage = function(a3) {
            return a3.deleteValue(e2);
          };
        }, 152: (a2, b2) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.BaggageImpl = void 0, b2.BaggageImpl = class a3 {
            constructor(a4) {
              this._entries = a4 ? new Map(a4) : /* @__PURE__ */ new Map();
            }
            getEntry(a4) {
              let b3 = this._entries.get(a4);
              if (b3) return Object.assign({}, b3);
            }
            getAllEntries() {
              return Array.from(this._entries.entries()).map(([a4, b3]) => [a4, b3]);
            }
            setEntry(b3, c3) {
              let d2 = new a3(this._entries);
              return d2._entries.set(b3, c3), d2;
            }
            removeEntry(b3) {
              let c3 = new a3(this._entries);
              return c3._entries.delete(b3), c3;
            }
            removeEntries(...b3) {
              let c3 = new a3(this._entries);
              for (let a4 of b3) c3._entries.delete(a4);
              return c3;
            }
            clear() {
              return new a3();
            }
          };
        }, 647: (a2, b2) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.baggageEntryMetadataSymbol = void 0, b2.baggageEntryMetadataSymbol = /* @__PURE__ */ Symbol("BaggageEntryMetadata");
        }, 504: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.baggageEntryMetadataFromString = b2.createBaggage = void 0;
          let d2 = c3(44), e2 = c3(152), f2 = c3(647), g2 = d2.DiagAPI.instance();
          b2.createBaggage = function(a3 = {}) {
            return new e2.BaggageImpl(new Map(Object.entries(a3)));
          }, b2.baggageEntryMetadataFromString = function(a3) {
            return "string" != typeof a3 && (g2.error(`Cannot create baggage metadata from unknown type: ${typeof a3}`), a3 = ""), { __TYPE__: f2.baggageEntryMetadataSymbol, toString: () => a3 };
          };
        }, 778: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.context = void 0, b2.context = c3(912).ContextAPI.getInstance();
        }, 108: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.NoopContextManager = void 0;
          let d2 = c3(23);
          b2.NoopContextManager = class {
            active() {
              return d2.ROOT_CONTEXT;
            }
            with(a3, b3, c4, ...d3) {
              return b3.call(c4, ...d3);
            }
            bind(a3, b3) {
              return b3;
            }
            enable() {
              return this;
            }
            disable() {
              return this;
            }
          };
        }, 23: (a2, b2) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.ROOT_CONTEXT = b2.createContextKey = void 0, b2.createContextKey = function(a3) {
            return Symbol.for(a3);
          }, b2.ROOT_CONTEXT = new class a3 {
            constructor(b3) {
              let c3 = this;
              c3._currentContext = b3 ? new Map(b3) : /* @__PURE__ */ new Map(), c3.getValue = (a4) => c3._currentContext.get(a4), c3.setValue = (b4, d2) => {
                let e2 = new a3(c3._currentContext);
                return e2._currentContext.set(b4, d2), e2;
              }, c3.deleteValue = (b4) => {
                let d2 = new a3(c3._currentContext);
                return d2._currentContext.delete(b4), d2;
              };
            }
          }();
        }, 304: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.diag = void 0, b2.diag = c3(44).DiagAPI.instance();
        }, 757: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.DiagComponentLogger = void 0;
          let d2 = c3(221);
          function e2(a3, b3, c4) {
            let e3 = (0, d2.getGlobal)("diag");
            if (e3) return c4.unshift(b3), e3[a3](...c4);
          }
          b2.DiagComponentLogger = class {
            constructor(a3) {
              this._namespace = a3.namespace || "DiagComponentLogger";
            }
            debug(...a3) {
              return e2("debug", this._namespace, a3);
            }
            error(...a3) {
              return e2("error", this._namespace, a3);
            }
            info(...a3) {
              return e2("info", this._namespace, a3);
            }
            warn(...a3) {
              return e2("warn", this._namespace, a3);
            }
            verbose(...a3) {
              return e2("verbose", this._namespace, a3);
            }
          };
        }, 83: (a2, b2) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.DiagConsoleLogger = void 0;
          let c3 = [{ n: "error", c: "error" }, { n: "warn", c: "warn" }, { n: "info", c: "info" }, { n: "debug", c: "debug" }, { n: "verbose", c: "trace" }];
          b2.DiagConsoleLogger = class {
            constructor() {
              for (let a3 = 0; a3 < c3.length; a3++) this[c3[a3].n] = /* @__PURE__ */ (function(a4) {
                return function(...b3) {
                  if (console) {
                    let c4 = console[a4];
                    if ("function" != typeof c4 && (c4 = console.log), "function" == typeof c4) return c4.apply(console, b3);
                  }
                };
              })(c3[a3].c);
            }
          };
        }, 412: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.createLogLevelDiagLogger = void 0;
          let d2 = c3(711);
          b2.createLogLevelDiagLogger = function(a3, b3) {
            function c4(c5, d3) {
              let e2 = b3[c5];
              return "function" == typeof e2 && a3 >= d3 ? e2.bind(b3) : function() {
              };
            }
            return a3 < d2.DiagLogLevel.NONE ? a3 = d2.DiagLogLevel.NONE : a3 > d2.DiagLogLevel.ALL && (a3 = d2.DiagLogLevel.ALL), b3 = b3 || {}, { error: c4("error", d2.DiagLogLevel.ERROR), warn: c4("warn", d2.DiagLogLevel.WARN), info: c4("info", d2.DiagLogLevel.INFO), debug: c4("debug", d2.DiagLogLevel.DEBUG), verbose: c4("verbose", d2.DiagLogLevel.VERBOSE) };
          };
        }, 711: (a2, b2) => {
          var c3;
          Object.defineProperty(b2, "__esModule", { value: true }), b2.DiagLogLevel = void 0, (c3 = b2.DiagLogLevel || (b2.DiagLogLevel = {}))[c3.NONE = 0] = "NONE", c3[c3.ERROR = 30] = "ERROR", c3[c3.WARN = 50] = "WARN", c3[c3.INFO = 60] = "INFO", c3[c3.DEBUG = 70] = "DEBUG", c3[c3.VERBOSE = 80] = "VERBOSE", c3[c3.ALL = 9999] = "ALL";
        }, 221: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.unregisterGlobal = b2.getGlobal = b2.registerGlobal = void 0;
          let d2 = c3(678), e2 = c3(652), f2 = c3(662), g2 = e2.VERSION.split(".")[0], h2 = /* @__PURE__ */ Symbol.for(`opentelemetry.js.api.${g2}`), i2 = d2._globalThis;
          b2.registerGlobal = function(a3, b3, c4, d3 = false) {
            var f3;
            let g3 = i2[h2] = null != (f3 = i2[h2]) ? f3 : { version: e2.VERSION };
            if (!d3 && g3[a3]) {
              let b4 = Error(`@opentelemetry/api: Attempted duplicate registration of API: ${a3}`);
              return c4.error(b4.stack || b4.message), false;
            }
            if (g3.version !== e2.VERSION) {
              let b4 = Error(`@opentelemetry/api: Registration of version v${g3.version} for ${a3} does not match previously registered API v${e2.VERSION}`);
              return c4.error(b4.stack || b4.message), false;
            }
            return g3[a3] = b3, c4.debug(`@opentelemetry/api: Registered a global for ${a3} v${e2.VERSION}.`), true;
          }, b2.getGlobal = function(a3) {
            var b3, c4;
            let d3 = null == (b3 = i2[h2]) ? void 0 : b3.version;
            if (d3 && (0, f2.isCompatible)(d3)) return null == (c4 = i2[h2]) ? void 0 : c4[a3];
          }, b2.unregisterGlobal = function(a3, b3) {
            b3.debug(`@opentelemetry/api: Unregistering a global for ${a3} v${e2.VERSION}.`);
            let c4 = i2[h2];
            c4 && delete c4[a3];
          };
        }, 662: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.isCompatible = b2._makeCompatibilityCheck = void 0;
          let d2 = c3(652), e2 = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/;
          function f2(a3) {
            let b3 = /* @__PURE__ */ new Set([a3]), c4 = /* @__PURE__ */ new Set(), d3 = a3.match(e2);
            if (!d3) return () => false;
            let f3 = { major: +d3[1], minor: +d3[2], patch: +d3[3], prerelease: d3[4] };
            if (null != f3.prerelease) return function(b4) {
              return b4 === a3;
            };
            function g2(a4) {
              return c4.add(a4), false;
            }
            return function(a4) {
              if (b3.has(a4)) return true;
              if (c4.has(a4)) return false;
              let d4 = a4.match(e2);
              if (!d4) return g2(a4);
              let h2 = { major: +d4[1], minor: +d4[2], patch: +d4[3], prerelease: d4[4] };
              if (null != h2.prerelease || f3.major !== h2.major) return g2(a4);
              if (0 === f3.major) return f3.minor === h2.minor && f3.patch <= h2.patch ? (b3.add(a4), true) : g2(a4);
              return f3.minor <= h2.minor ? (b3.add(a4), true) : g2(a4);
            };
          }
          b2._makeCompatibilityCheck = f2, b2.isCompatible = f2(d2.VERSION);
        }, 120: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.metrics = void 0, b2.metrics = c3(262).MetricsAPI.getInstance();
        }, 532: (a2, b2) => {
          var c3;
          Object.defineProperty(b2, "__esModule", { value: true }), b2.ValueType = void 0, (c3 = b2.ValueType || (b2.ValueType = {}))[c3.INT = 0] = "INT", c3[c3.DOUBLE = 1] = "DOUBLE";
        }, 440: (a2, b2) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.createNoopMeter = b2.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC = b2.NOOP_OBSERVABLE_GAUGE_METRIC = b2.NOOP_OBSERVABLE_COUNTER_METRIC = b2.NOOP_UP_DOWN_COUNTER_METRIC = b2.NOOP_HISTOGRAM_METRIC = b2.NOOP_COUNTER_METRIC = b2.NOOP_METER = b2.NoopObservableUpDownCounterMetric = b2.NoopObservableGaugeMetric = b2.NoopObservableCounterMetric = b2.NoopObservableMetric = b2.NoopHistogramMetric = b2.NoopUpDownCounterMetric = b2.NoopCounterMetric = b2.NoopMetric = b2.NoopMeter = void 0;
          class c3 {
            createHistogram(a3, c4) {
              return b2.NOOP_HISTOGRAM_METRIC;
            }
            createCounter(a3, c4) {
              return b2.NOOP_COUNTER_METRIC;
            }
            createUpDownCounter(a3, c4) {
              return b2.NOOP_UP_DOWN_COUNTER_METRIC;
            }
            createObservableGauge(a3, c4) {
              return b2.NOOP_OBSERVABLE_GAUGE_METRIC;
            }
            createObservableCounter(a3, c4) {
              return b2.NOOP_OBSERVABLE_COUNTER_METRIC;
            }
            createObservableUpDownCounter(a3, c4) {
              return b2.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC;
            }
            addBatchObservableCallback(a3, b3) {
            }
            removeBatchObservableCallback(a3) {
            }
          }
          b2.NoopMeter = c3;
          class d2 {
          }
          b2.NoopMetric = d2;
          class e2 extends d2 {
            add(a3, b3) {
            }
          }
          b2.NoopCounterMetric = e2;
          class f2 extends d2 {
            add(a3, b3) {
            }
          }
          b2.NoopUpDownCounterMetric = f2;
          class g2 extends d2 {
            record(a3, b3) {
            }
          }
          b2.NoopHistogramMetric = g2;
          class h2 {
            addCallback(a3) {
            }
            removeCallback(a3) {
            }
          }
          b2.NoopObservableMetric = h2;
          class i2 extends h2 {
          }
          b2.NoopObservableCounterMetric = i2;
          class j2 extends h2 {
          }
          b2.NoopObservableGaugeMetric = j2;
          class k2 extends h2 {
          }
          b2.NoopObservableUpDownCounterMetric = k2, b2.NOOP_METER = new c3(), b2.NOOP_COUNTER_METRIC = new e2(), b2.NOOP_HISTOGRAM_METRIC = new g2(), b2.NOOP_UP_DOWN_COUNTER_METRIC = new f2(), b2.NOOP_OBSERVABLE_COUNTER_METRIC = new i2(), b2.NOOP_OBSERVABLE_GAUGE_METRIC = new j2(), b2.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC = new k2(), b2.createNoopMeter = function() {
            return b2.NOOP_METER;
          };
        }, 586: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.NOOP_METER_PROVIDER = b2.NoopMeterProvider = void 0;
          let d2 = c3(440);
          class e2 {
            getMeter(a3, b3, c4) {
              return d2.NOOP_METER;
            }
          }
          b2.NoopMeterProvider = e2, b2.NOOP_METER_PROVIDER = new e2();
        }, 678: function(a2, b2, c3) {
          var d2 = this && this.__createBinding || (Object.create ? function(a3, b3, c4, d3) {
            void 0 === d3 && (d3 = c4), Object.defineProperty(a3, d3, { enumerable: true, get: function() {
              return b3[c4];
            } });
          } : function(a3, b3, c4, d3) {
            void 0 === d3 && (d3 = c4), a3[d3] = b3[c4];
          }), e2 = this && this.__exportStar || function(a3, b3) {
            for (var c4 in a3) "default" === c4 || Object.prototype.hasOwnProperty.call(b3, c4) || d2(b3, a3, c4);
          };
          Object.defineProperty(b2, "__esModule", { value: true }), e2(c3(59), b2);
        }, 460: (b2, c3) => {
          Object.defineProperty(c3, "__esModule", { value: true }), c3._globalThis = void 0, c3._globalThis = "object" == typeof globalThis ? globalThis : a.g;
        }, 59: function(a2, b2, c3) {
          var d2 = this && this.__createBinding || (Object.create ? function(a3, b3, c4, d3) {
            void 0 === d3 && (d3 = c4), Object.defineProperty(a3, d3, { enumerable: true, get: function() {
              return b3[c4];
            } });
          } : function(a3, b3, c4, d3) {
            void 0 === d3 && (d3 = c4), a3[d3] = b3[c4];
          }), e2 = this && this.__exportStar || function(a3, b3) {
            for (var c4 in a3) "default" === c4 || Object.prototype.hasOwnProperty.call(b3, c4) || d2(b3, a3, c4);
          };
          Object.defineProperty(b2, "__esModule", { value: true }), e2(c3(460), b2);
        }, 27: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.propagation = void 0, b2.propagation = c3(25).PropagationAPI.getInstance();
        }, 19: (a2, b2) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.NoopTextMapPropagator = void 0, b2.NoopTextMapPropagator = class {
            inject(a3, b3) {
            }
            extract(a3, b3) {
              return a3;
            }
            fields() {
              return [];
            }
          };
        }, 92: (a2, b2) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.defaultTextMapSetter = b2.defaultTextMapGetter = void 0, b2.defaultTextMapGetter = { get(a3, b3) {
            if (null != a3) return a3[b3];
          }, keys: (a3) => null == a3 ? [] : Object.keys(a3) }, b2.defaultTextMapSetter = { set(a3, b3, c3) {
            null != a3 && (a3[b3] = c3);
          } };
        }, 816: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.trace = void 0, b2.trace = c3(397).TraceAPI.getInstance();
        }, 374: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.NonRecordingSpan = void 0;
          let d2 = c3(546);
          b2.NonRecordingSpan = class {
            constructor(a3 = d2.INVALID_SPAN_CONTEXT) {
              this._spanContext = a3;
            }
            spanContext() {
              return this._spanContext;
            }
            setAttribute(a3, b3) {
              return this;
            }
            setAttributes(a3) {
              return this;
            }
            addEvent(a3, b3) {
              return this;
            }
            setStatus(a3) {
              return this;
            }
            updateName(a3) {
              return this;
            }
            end(a3) {
            }
            isRecording() {
              return false;
            }
            recordException(a3, b3) {
            }
          };
        }, 637: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.NoopTracer = void 0;
          let d2 = c3(912), e2 = c3(793), f2 = c3(374), g2 = c3(477), h2 = d2.ContextAPI.getInstance();
          b2.NoopTracer = class {
            startSpan(a3, b3, c4 = h2.active()) {
              var d3;
              if (null == b3 ? void 0 : b3.root) return new f2.NonRecordingSpan();
              let i2 = c4 && (0, e2.getSpanContext)(c4);
              return "object" == typeof (d3 = i2) && "string" == typeof d3.spanId && "string" == typeof d3.traceId && "number" == typeof d3.traceFlags && (0, g2.isSpanContextValid)(i2) ? new f2.NonRecordingSpan(i2) : new f2.NonRecordingSpan();
            }
            startActiveSpan(a3, b3, c4, d3) {
              let f3, g3, i2;
              if (arguments.length < 2) return;
              2 == arguments.length ? i2 = b3 : 3 == arguments.length ? (f3 = b3, i2 = c4) : (f3 = b3, g3 = c4, i2 = d3);
              let j2 = null != g3 ? g3 : h2.active(), k2 = this.startSpan(a3, f3, j2), l2 = (0, e2.setSpan)(j2, k2);
              return h2.with(l2, i2, void 0, k2);
            }
          };
        }, 76: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.NoopTracerProvider = void 0;
          let d2 = c3(637);
          b2.NoopTracerProvider = class {
            getTracer(a3, b3, c4) {
              return new d2.NoopTracer();
            }
          };
        }, 779: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.ProxyTracer = void 0;
          let d2 = new (c3(637)).NoopTracer();
          b2.ProxyTracer = class {
            constructor(a3, b3, c4, d3) {
              this._provider = a3, this.name = b3, this.version = c4, this.options = d3;
            }
            startSpan(a3, b3, c4) {
              return this._getTracer().startSpan(a3, b3, c4);
            }
            startActiveSpan(a3, b3, c4, d3) {
              let e2 = this._getTracer();
              return Reflect.apply(e2.startActiveSpan, e2, arguments);
            }
            _getTracer() {
              if (this._delegate) return this._delegate;
              let a3 = this._provider.getDelegateTracer(this.name, this.version, this.options);
              return a3 ? (this._delegate = a3, this._delegate) : d2;
            }
          };
        }, 498: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.ProxyTracerProvider = void 0;
          let d2 = c3(779), e2 = new (c3(76)).NoopTracerProvider();
          b2.ProxyTracerProvider = class {
            getTracer(a3, b3, c4) {
              var e3;
              return null != (e3 = this.getDelegateTracer(a3, b3, c4)) ? e3 : new d2.ProxyTracer(this, a3, b3, c4);
            }
            getDelegate() {
              var a3;
              return null != (a3 = this._delegate) ? a3 : e2;
            }
            setDelegate(a3) {
              this._delegate = a3;
            }
            getDelegateTracer(a3, b3, c4) {
              var d3;
              return null == (d3 = this._delegate) ? void 0 : d3.getTracer(a3, b3, c4);
            }
          };
        }, 312: (a2, b2) => {
          var c3;
          Object.defineProperty(b2, "__esModule", { value: true }), b2.SamplingDecision = void 0, (c3 = b2.SamplingDecision || (b2.SamplingDecision = {}))[c3.NOT_RECORD = 0] = "NOT_RECORD", c3[c3.RECORD = 1] = "RECORD", c3[c3.RECORD_AND_SAMPLED = 2] = "RECORD_AND_SAMPLED";
        }, 793: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.getSpanContext = b2.setSpanContext = b2.deleteSpan = b2.setSpan = b2.getActiveSpan = b2.getSpan = void 0;
          let d2 = c3(23), e2 = c3(374), f2 = c3(912), g2 = (0, d2.createContextKey)("OpenTelemetry Context Key SPAN");
          function h2(a3) {
            return a3.getValue(g2) || void 0;
          }
          function i2(a3, b3) {
            return a3.setValue(g2, b3);
          }
          b2.getSpan = h2, b2.getActiveSpan = function() {
            return h2(f2.ContextAPI.getInstance().active());
          }, b2.setSpan = i2, b2.deleteSpan = function(a3) {
            return a3.deleteValue(g2);
          }, b2.setSpanContext = function(a3, b3) {
            return i2(a3, new e2.NonRecordingSpan(b3));
          }, b2.getSpanContext = function(a3) {
            var b3;
            return null == (b3 = h2(a3)) ? void 0 : b3.spanContext();
          };
        }, 285: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.TraceStateImpl = void 0;
          let d2 = c3(240);
          b2.TraceStateImpl = class a3 {
            constructor(a4) {
              this._internalState = /* @__PURE__ */ new Map(), a4 && this._parse(a4);
            }
            set(a4, b3) {
              let c4 = this._clone();
              return c4._internalState.has(a4) && c4._internalState.delete(a4), c4._internalState.set(a4, b3), c4;
            }
            unset(a4) {
              let b3 = this._clone();
              return b3._internalState.delete(a4), b3;
            }
            get(a4) {
              return this._internalState.get(a4);
            }
            serialize() {
              return this._keys().reduce((a4, b3) => (a4.push(b3 + "=" + this.get(b3)), a4), []).join(",");
            }
            _parse(a4) {
              !(a4.length > 512) && (this._internalState = a4.split(",").reverse().reduce((a5, b3) => {
                let c4 = b3.trim(), e2 = c4.indexOf("=");
                if (-1 !== e2) {
                  let f2 = c4.slice(0, e2), g2 = c4.slice(e2 + 1, b3.length);
                  (0, d2.validateKey)(f2) && (0, d2.validateValue)(g2) && a5.set(f2, g2);
                }
                return a5;
              }, /* @__PURE__ */ new Map()), this._internalState.size > 32 && (this._internalState = new Map(Array.from(this._internalState.entries()).reverse().slice(0, 32))));
            }
            _keys() {
              return Array.from(this._internalState.keys()).reverse();
            }
            _clone() {
              let b3 = new a3();
              return b3._internalState = new Map(this._internalState), b3;
            }
          };
        }, 240: (a2, b2) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.validateValue = b2.validateKey = void 0;
          let c3 = "[_0-9a-z-*/]", d2 = `[a-z]${c3}{0,255}`, e2 = `[a-z0-9]${c3}{0,240}@[a-z]${c3}{0,13}`, f2 = RegExp(`^(?:${d2}|${e2})$`), g2 = /^[ -~]{0,255}[!-~]$/, h2 = /,|=/;
          b2.validateKey = function(a3) {
            return f2.test(a3);
          }, b2.validateValue = function(a3) {
            return g2.test(a3) && !h2.test(a3);
          };
        }, 87: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.createTraceState = void 0;
          let d2 = c3(285);
          b2.createTraceState = function(a3) {
            return new d2.TraceStateImpl(a3);
          };
        }, 546: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.INVALID_SPAN_CONTEXT = b2.INVALID_TRACEID = b2.INVALID_SPANID = void 0;
          let d2 = c3(731);
          b2.INVALID_SPANID = "0000000000000000", b2.INVALID_TRACEID = "00000000000000000000000000000000", b2.INVALID_SPAN_CONTEXT = { traceId: b2.INVALID_TRACEID, spanId: b2.INVALID_SPANID, traceFlags: d2.TraceFlags.NONE };
        }, 613: (a2, b2) => {
          var c3;
          Object.defineProperty(b2, "__esModule", { value: true }), b2.SpanKind = void 0, (c3 = b2.SpanKind || (b2.SpanKind = {}))[c3.INTERNAL = 0] = "INTERNAL", c3[c3.SERVER = 1] = "SERVER", c3[c3.CLIENT = 2] = "CLIENT", c3[c3.PRODUCER = 3] = "PRODUCER", c3[c3.CONSUMER = 4] = "CONSUMER";
        }, 477: (a2, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.wrapSpanContext = b2.isSpanContextValid = b2.isValidSpanId = b2.isValidTraceId = void 0;
          let d2 = c3(546), e2 = c3(374), f2 = /^([0-9a-f]{32})$/i, g2 = /^[0-9a-f]{16}$/i;
          function h2(a3) {
            return f2.test(a3) && a3 !== d2.INVALID_TRACEID;
          }
          function i2(a3) {
            return g2.test(a3) && a3 !== d2.INVALID_SPANID;
          }
          b2.isValidTraceId = h2, b2.isValidSpanId = i2, b2.isSpanContextValid = function(a3) {
            return h2(a3.traceId) && i2(a3.spanId);
          }, b2.wrapSpanContext = function(a3) {
            return new e2.NonRecordingSpan(a3);
          };
        }, 854: (a2, b2) => {
          var c3;
          Object.defineProperty(b2, "__esModule", { value: true }), b2.SpanStatusCode = void 0, (c3 = b2.SpanStatusCode || (b2.SpanStatusCode = {}))[c3.UNSET = 0] = "UNSET", c3[c3.OK = 1] = "OK", c3[c3.ERROR = 2] = "ERROR";
        }, 731: (a2, b2) => {
          var c3;
          Object.defineProperty(b2, "__esModule", { value: true }), b2.TraceFlags = void 0, (c3 = b2.TraceFlags || (b2.TraceFlags = {}))[c3.NONE = 0] = "NONE", c3[c3.SAMPLED = 1] = "SAMPLED";
        }, 652: (a2, b2) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.VERSION = void 0, b2.VERSION = "1.6.0";
        } }, y = {};
        function z(a2) {
          var b2 = y[a2];
          if (void 0 !== b2) return b2.exports;
          var c3 = y[a2] = { exports: {} }, d2 = true;
          try {
            x[a2].call(c3.exports, c3, c3.exports, z), d2 = false;
          } finally {
            d2 && delete y[a2];
          }
          return c3.exports;
        }
        z.ab = "/ROOT/node_modules/next/dist/compiled/@opentelemetry/api/";
        var A = {};
        Object.defineProperty(A, "__esModule", { value: true }), A.trace = A.propagation = A.metrics = A.diag = A.context = A.INVALID_SPAN_CONTEXT = A.INVALID_TRACEID = A.INVALID_SPANID = A.isValidSpanId = A.isValidTraceId = A.isSpanContextValid = A.createTraceState = A.TraceFlags = A.SpanStatusCode = A.SpanKind = A.SamplingDecision = A.ProxyTracerProvider = A.ProxyTracer = A.defaultTextMapSetter = A.defaultTextMapGetter = A.ValueType = A.createNoopMeter = A.DiagLogLevel = A.DiagConsoleLogger = A.ROOT_CONTEXT = A.createContextKey = A.baggageEntryMetadataFromString = void 0, h = z(504), Object.defineProperty(A, "baggageEntryMetadataFromString", { enumerable: true, get: function() {
          return h.baggageEntryMetadataFromString;
        } }), i = z(23), Object.defineProperty(A, "createContextKey", { enumerable: true, get: function() {
          return i.createContextKey;
        } }), Object.defineProperty(A, "ROOT_CONTEXT", { enumerable: true, get: function() {
          return i.ROOT_CONTEXT;
        } }), j = z(83), Object.defineProperty(A, "DiagConsoleLogger", { enumerable: true, get: function() {
          return j.DiagConsoleLogger;
        } }), k = z(711), Object.defineProperty(A, "DiagLogLevel", { enumerable: true, get: function() {
          return k.DiagLogLevel;
        } }), l = z(440), Object.defineProperty(A, "createNoopMeter", { enumerable: true, get: function() {
          return l.createNoopMeter;
        } }), m = z(532), Object.defineProperty(A, "ValueType", { enumerable: true, get: function() {
          return m.ValueType;
        } }), n = z(92), Object.defineProperty(A, "defaultTextMapGetter", { enumerable: true, get: function() {
          return n.defaultTextMapGetter;
        } }), Object.defineProperty(A, "defaultTextMapSetter", { enumerable: true, get: function() {
          return n.defaultTextMapSetter;
        } }), o = z(779), Object.defineProperty(A, "ProxyTracer", { enumerable: true, get: function() {
          return o.ProxyTracer;
        } }), p = z(498), Object.defineProperty(A, "ProxyTracerProvider", { enumerable: true, get: function() {
          return p.ProxyTracerProvider;
        } }), q = z(312), Object.defineProperty(A, "SamplingDecision", { enumerable: true, get: function() {
          return q.SamplingDecision;
        } }), r = z(613), Object.defineProperty(A, "SpanKind", { enumerable: true, get: function() {
          return r.SpanKind;
        } }), s = z(854), Object.defineProperty(A, "SpanStatusCode", { enumerable: true, get: function() {
          return s.SpanStatusCode;
        } }), t = z(731), Object.defineProperty(A, "TraceFlags", { enumerable: true, get: function() {
          return t.TraceFlags;
        } }), u = z(87), Object.defineProperty(A, "createTraceState", { enumerable: true, get: function() {
          return u.createTraceState;
        } }), v = z(477), Object.defineProperty(A, "isSpanContextValid", { enumerable: true, get: function() {
          return v.isSpanContextValid;
        } }), Object.defineProperty(A, "isValidTraceId", { enumerable: true, get: function() {
          return v.isValidTraceId;
        } }), Object.defineProperty(A, "isValidSpanId", { enumerable: true, get: function() {
          return v.isValidSpanId;
        } }), w = z(546), Object.defineProperty(A, "INVALID_SPANID", { enumerable: true, get: function() {
          return w.INVALID_SPANID;
        } }), Object.defineProperty(A, "INVALID_TRACEID", { enumerable: true, get: function() {
          return w.INVALID_TRACEID;
        } }), Object.defineProperty(A, "INVALID_SPAN_CONTEXT", { enumerable: true, get: function() {
          return w.INVALID_SPAN_CONTEXT;
        } }), c2 = z(778), Object.defineProperty(A, "context", { enumerable: true, get: function() {
          return c2.context;
        } }), d = z(304), Object.defineProperty(A, "diag", { enumerable: true, get: function() {
          return d.diag;
        } }), e = z(120), Object.defineProperty(A, "metrics", { enumerable: true, get: function() {
          return e.metrics;
        } }), f = z(27), Object.defineProperty(A, "propagation", { enumerable: true, get: function() {
          return f.propagation;
        } }), g = z(816), Object.defineProperty(A, "trace", { enumerable: true, get: function() {
          return g.trace;
        } }), A.default = { context: c2.context, diag: d.diag, metrics: e.metrics, propagation: f.propagation, trace: g.trace }, b.exports = A;
      })();
    }, 71498, (a, b, c) => {
      (() => {
        "use strict";
        "u" > typeof __nccwpck_require__ && (__nccwpck_require__.ab = "/ROOT/node_modules/next/dist/compiled/cookie/");
        var a2, c2, d, e, f = {};
        f.parse = function(b2, c3) {
          if ("string" != typeof b2) throw TypeError("argument str must be a string");
          for (var e2 = {}, f2 = b2.split(d), g = (c3 || {}).decode || a2, h = 0; h < f2.length; h++) {
            var i = f2[h], j = i.indexOf("=");
            if (!(j < 0)) {
              var k = i.substr(0, j).trim(), l = i.substr(++j, i.length).trim();
              '"' == l[0] && (l = l.slice(1, -1)), void 0 == e2[k] && (e2[k] = (function(a3, b3) {
                try {
                  return b3(a3);
                } catch (b4) {
                  return a3;
                }
              })(l, g));
            }
          }
          return e2;
        }, f.serialize = function(a3, b2, d2) {
          var f2 = d2 || {}, g = f2.encode || c2;
          if ("function" != typeof g) throw TypeError("option encode is invalid");
          if (!e.test(a3)) throw TypeError("argument name is invalid");
          var h = g(b2);
          if (h && !e.test(h)) throw TypeError("argument val is invalid");
          var i = a3 + "=" + h;
          if (null != f2.maxAge) {
            var j = f2.maxAge - 0;
            if (isNaN(j) || !isFinite(j)) throw TypeError("option maxAge is invalid");
            i += "; Max-Age=" + Math.floor(j);
          }
          if (f2.domain) {
            if (!e.test(f2.domain)) throw TypeError("option domain is invalid");
            i += "; Domain=" + f2.domain;
          }
          if (f2.path) {
            if (!e.test(f2.path)) throw TypeError("option path is invalid");
            i += "; Path=" + f2.path;
          }
          if (f2.expires) {
            if ("function" != typeof f2.expires.toUTCString) throw TypeError("option expires is invalid");
            i += "; Expires=" + f2.expires.toUTCString();
          }
          if (f2.httpOnly && (i += "; HttpOnly"), f2.secure && (i += "; Secure"), f2.sameSite) switch ("string" == typeof f2.sameSite ? f2.sameSite.toLowerCase() : f2.sameSite) {
            case true:
            case "strict":
              i += "; SameSite=Strict";
              break;
            case "lax":
              i += "; SameSite=Lax";
              break;
            case "none":
              i += "; SameSite=None";
              break;
            default:
              throw TypeError("option sameSite is invalid");
          }
          return i;
        }, a2 = decodeURIComponent, c2 = encodeURIComponent, d = /; */, e = /^[\u0009\u0020-\u007e\u0080-\u00ff]+$/, b.exports = f;
      })();
    }, 63398, (a, b, c) => {
      var d = { 226: (a2, b2, c2) => {
        "use strict";
        var d2 = c2(302), e2 = c2(551);
        function f2() {
          this.pending = null, this.pendingTotal = 0, this.blockSize = this.constructor.blockSize, this.outSize = this.constructor.outSize, this.hmacStrength = this.constructor.hmacStrength, this.padLength = this.constructor.padLength / 8, this.endian = "big", this._delta8 = this.blockSize / 8, this._delta32 = this.blockSize / 32;
        }
        b2.BlockHash = f2, f2.prototype.update = function(a3, b3) {
          if (a3 = d2.toArray(a3, b3), this.pending ? this.pending = this.pending.concat(a3) : this.pending = a3, this.pendingTotal += a3.length, this.pending.length >= this._delta8) {
            var c3 = (a3 = this.pending).length % this._delta8;
            this.pending = a3.slice(a3.length - c3, a3.length), 0 === this.pending.length && (this.pending = null), a3 = d2.join32(a3, 0, a3.length - c3, this.endian);
            for (var e3 = 0; e3 < a3.length; e3 += this._delta32) this._update(a3, e3, e3 + this._delta32);
          }
          return this;
        }, f2.prototype.digest = function(a3) {
          return this.update(this._pad()), e2(null === this.pending), this._digest(a3);
        }, f2.prototype._pad = function() {
          var a3 = this.pendingTotal, b3 = this._delta8, c3 = b3 - (a3 + this.padLength) % b3, d3 = Array(c3 + this.padLength);
          d3[0] = 128;
          for (var e3 = 1; e3 < c3; e3++) d3[e3] = 0;
          if (a3 <<= 3, "big" === this.endian) {
            for (var f3 = 8; f3 < this.padLength; f3++) d3[e3++] = 0;
            d3[e3++] = 0, d3[e3++] = 0, d3[e3++] = 0, d3[e3++] = 0, d3[e3++] = a3 >>> 24 & 255, d3[e3++] = a3 >>> 16 & 255, d3[e3++] = a3 >>> 8 & 255, d3[e3++] = 255 & a3;
          } else for (d3[e3++] = 255 & a3, d3[e3++] = a3 >>> 8 & 255, d3[e3++] = a3 >>> 16 & 255, d3[e3++] = a3 >>> 24 & 255, d3[e3++] = 0, d3[e3++] = 0, d3[e3++] = 0, d3[e3++] = 0, f3 = 8; f3 < this.padLength; f3++) d3[e3++] = 0;
          return d3;
        };
      }, 563: (a2, b2, c2) => {
        "use strict";
        var d2 = c2(302), e2 = c2(226), f2 = c2(101), g = c2(551), h = d2.sum32, i = d2.sum32_4, j = d2.sum32_5, k = f2.ch32, l = f2.maj32, m = f2.s0_256, n = f2.s1_256, o = f2.g0_256, p = f2.g1_256, q = e2.BlockHash, r = [1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298];
        function s() {
          if (!(this instanceof s)) return new s();
          q.call(this), this.h = [1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225], this.k = r, this.W = Array(64);
        }
        d2.inherits(s, q), a2.exports = s, s.blockSize = 512, s.outSize = 256, s.hmacStrength = 192, s.padLength = 64, s.prototype._update = function(a3, b3) {
          for (var c3 = this.W, d3 = 0; d3 < 16; d3++) c3[d3] = a3[b3 + d3];
          for (; d3 < c3.length; d3++) c3[d3] = i(p(c3[d3 - 2]), c3[d3 - 7], o(c3[d3 - 15]), c3[d3 - 16]);
          var e3 = this.h[0], f3 = this.h[1], q2 = this.h[2], r2 = this.h[3], s2 = this.h[4], t = this.h[5], u = this.h[6], v = this.h[7];
          for (g(this.k.length === c3.length), d3 = 0; d3 < c3.length; d3++) {
            var w = j(v, n(s2), k(s2, t, u), this.k[d3], c3[d3]), x = h(m(e3), l(e3, f3, q2));
            v = u, u = t, t = s2, s2 = h(r2, w), r2 = q2, q2 = f3, f3 = e3, e3 = h(w, x);
          }
          this.h[0] = h(this.h[0], e3), this.h[1] = h(this.h[1], f3), this.h[2] = h(this.h[2], q2), this.h[3] = h(this.h[3], r2), this.h[4] = h(this.h[4], s2), this.h[5] = h(this.h[5], t), this.h[6] = h(this.h[6], u), this.h[7] = h(this.h[7], v);
        }, s.prototype._digest = function(a3) {
          return "hex" === a3 ? d2.toHex32(this.h, "big") : d2.split32(this.h, "big");
        };
      }, 101: (a2, b2, c2) => {
        "use strict";
        var d2 = c2(302).rotr32;
        function e2(a3, b3, c3) {
          return a3 & b3 ^ a3 & c3 ^ b3 & c3;
        }
        b2.ft_1 = function(a3, b3, c3, d3) {
          var f2;
          return 0 === a3 ? (f2 = b3) & c3 ^ ~f2 & d3 : 1 === a3 || 3 === a3 ? b3 ^ c3 ^ d3 : 2 === a3 ? e2(b3, c3, d3) : void 0;
        }, b2.ch32 = function(a3, b3, c3) {
          return a3 & b3 ^ ~a3 & c3;
        }, b2.maj32 = e2, b2.p32 = function(a3, b3, c3) {
          return a3 ^ b3 ^ c3;
        }, b2.s0_256 = function(a3) {
          return d2(a3, 2) ^ d2(a3, 13) ^ d2(a3, 22);
        }, b2.s1_256 = function(a3) {
          return d2(a3, 6) ^ d2(a3, 11) ^ d2(a3, 25);
        }, b2.g0_256 = function(a3) {
          return d2(a3, 7) ^ d2(a3, 18) ^ a3 >>> 3;
        }, b2.g1_256 = function(a3) {
          return d2(a3, 17) ^ d2(a3, 19) ^ a3 >>> 10;
        };
      }, 302: (a2, b2, c2) => {
        "use strict";
        var d2 = c2(551);
        function e2(a3) {
          return (a3 >>> 24 | a3 >>> 8 & 65280 | a3 << 8 & 16711680 | (255 & a3) << 24) >>> 0;
        }
        function f2(a3) {
          return 1 === a3.length ? "0" + a3 : a3;
        }
        function g(a3) {
          if (7 === a3.length) return "0" + a3;
          if (6 === a3.length) return "00" + a3;
          if (5 === a3.length) return "000" + a3;
          if (4 === a3.length) return "0000" + a3;
          if (3 === a3.length) return "00000" + a3;
          else if (2 === a3.length) return "000000" + a3;
          else if (1 === a3.length) return "0000000" + a3;
          else return a3;
        }
        b2.inherits = c2(638), b2.toArray = function(a3, b3) {
          if (Array.isArray(a3)) return a3.slice();
          if (!a3) return [];
          var c3 = [];
          if ("string" == typeof a3) if (b3) {
            if ("hex" === b3) for ((a3 = a3.replace(/[^a-z0-9]+/gi, "")).length % 2 != 0 && (a3 = "0" + a3), e3 = 0; e3 < a3.length; e3 += 2) c3.push(parseInt(a3[e3] + a3[e3 + 1], 16));
          } else for (var d3 = 0, e3 = 0; e3 < a3.length; e3++) {
            var f3, g2, h = a3.charCodeAt(e3);
            h < 128 ? c3[d3++] = h : (h < 2048 ? c3[d3++] = h >> 6 | 192 : ((f3 = a3, g2 = e3, (64512 & f3.charCodeAt(g2)) != 55296 || g2 < 0 || g2 + 1 >= f3.length ? 1 : (64512 & f3.charCodeAt(g2 + 1)) != 56320) ? c3[d3++] = h >> 12 | 224 : (h = 65536 + ((1023 & h) << 10) + (1023 & a3.charCodeAt(++e3)), c3[d3++] = h >> 18 | 240, c3[d3++] = h >> 12 & 63 | 128), c3[d3++] = h >> 6 & 63 | 128), c3[d3++] = 63 & h | 128);
          }
          else for (e3 = 0; e3 < a3.length; e3++) c3[e3] = 0 | a3[e3];
          return c3;
        }, b2.toHex = function(a3) {
          for (var b3 = "", c3 = 0; c3 < a3.length; c3++) b3 += f2(a3[c3].toString(16));
          return b3;
        }, b2.htonl = e2, b2.toHex32 = function(a3, b3) {
          for (var c3 = "", d3 = 0; d3 < a3.length; d3++) {
            var f3 = a3[d3];
            "little" === b3 && (f3 = e2(f3)), c3 += g(f3.toString(16));
          }
          return c3;
        }, b2.zero2 = f2, b2.zero8 = g, b2.join32 = function(a3, b3, c3, e3) {
          var f3, g2 = c3 - b3;
          d2(g2 % 4 == 0);
          for (var h = Array(g2 / 4), i = 0, j = b3; i < h.length; i++, j += 4) f3 = "big" === e3 ? a3[j] << 24 | a3[j + 1] << 16 | a3[j + 2] << 8 | a3[j + 3] : a3[j + 3] << 24 | a3[j + 2] << 16 | a3[j + 1] << 8 | a3[j], h[i] = f3 >>> 0;
          return h;
        }, b2.split32 = function(a3, b3) {
          for (var c3 = Array(4 * a3.length), d3 = 0, e3 = 0; d3 < a3.length; d3++, e3 += 4) {
            var f3 = a3[d3];
            "big" === b3 ? (c3[e3] = f3 >>> 24, c3[e3 + 1] = f3 >>> 16 & 255, c3[e3 + 2] = f3 >>> 8 & 255, c3[e3 + 3] = 255 & f3) : (c3[e3 + 3] = f3 >>> 24, c3[e3 + 2] = f3 >>> 16 & 255, c3[e3 + 1] = f3 >>> 8 & 255, c3[e3] = 255 & f3);
          }
          return c3;
        }, b2.rotr32 = function(a3, b3) {
          return a3 >>> b3 | a3 << 32 - b3;
        }, b2.rotl32 = function(a3, b3) {
          return a3 << b3 | a3 >>> 32 - b3;
        }, b2.sum32 = function(a3, b3) {
          return a3 + b3 >>> 0;
        }, b2.sum32_3 = function(a3, b3, c3) {
          return a3 + b3 + c3 >>> 0;
        }, b2.sum32_4 = function(a3, b3, c3, d3) {
          return a3 + b3 + c3 + d3 >>> 0;
        }, b2.sum32_5 = function(a3, b3, c3, d3, e3) {
          return a3 + b3 + c3 + d3 + e3 >>> 0;
        }, b2.sum64 = function(a3, b3, c3, d3) {
          var e3 = a3[b3], f3 = d3 + a3[b3 + 1] >>> 0;
          a3[b3] = +(f3 < d3) + c3 + e3 >>> 0, a3[b3 + 1] = f3;
        }, b2.sum64_hi = function(a3, b3, c3, d3) {
          return +(b3 + d3 >>> 0 < b3) + a3 + c3 >>> 0;
        }, b2.sum64_lo = function(a3, b3, c3, d3) {
          return b3 + d3 >>> 0;
        }, b2.sum64_4_hi = function(a3, b3, c3, d3, e3, f3, g2, h) {
          var i, j = b3;
          return a3 + c3 + e3 + g2 + (i = 0 + +((j = j + d3 >>> 0) < b3) + +((j = j + f3 >>> 0) < f3) + +((j = j + h >>> 0) < h)) >>> 0;
        }, b2.sum64_4_lo = function(a3, b3, c3, d3, e3, f3, g2, h) {
          return b3 + d3 + f3 + h >>> 0;
        }, b2.sum64_5_hi = function(a3, b3, c3, d3, e3, f3, g2, h, i, j) {
          var k, l = b3;
          return a3 + c3 + e3 + g2 + i + (k = 0 + +((l = l + d3 >>> 0) < b3) + +((l = l + f3 >>> 0) < f3) + +((l = l + h >>> 0) < h) + +((l = l + j >>> 0) < j)) >>> 0;
        }, b2.sum64_5_lo = function(a3, b3, c3, d3, e3, f3, g2, h, i, j) {
          return b3 + d3 + f3 + h + j >>> 0;
        }, b2.rotr64_hi = function(a3, b3, c3) {
          return (b3 << 32 - c3 | a3 >>> c3) >>> 0;
        }, b2.rotr64_lo = function(a3, b3, c3) {
          return (a3 << 32 - c3 | b3 >>> c3) >>> 0;
        }, b2.shr64_hi = function(a3, b3, c3) {
          return a3 >>> c3;
        }, b2.shr64_lo = function(a3, b3, c3) {
          return (a3 << 32 - c3 | b3 >>> c3) >>> 0;
        };
      }, 638: (a2) => {
        "function" == typeof Object.create ? a2.exports = function(a3, b2) {
          b2 && (a3.super_ = b2, a3.prototype = Object.create(b2.prototype, { constructor: { value: a3, enumerable: false, writable: true, configurable: true } }));
        } : a2.exports = function(a3, b2) {
          if (b2) {
            a3.super_ = b2;
            var c2 = function() {
            };
            c2.prototype = b2.prototype, a3.prototype = new c2(), a3.prototype.constructor = a3;
          }
        };
      }, 551: (a2) => {
        function b2(a3, b3) {
          if (!a3) throw Error(b3 || "Assertion failed");
        }
        a2.exports = b2, b2.equal = function(a3, b3, c2) {
          if (a3 != b3) throw Error(c2 || "Assertion failed: " + a3 + " != " + b3);
        };
      } }, e = {};
      function f(a2) {
        var b2 = e[a2];
        if (void 0 !== b2) return b2.exports;
        var c2 = e[a2] = { exports: {} }, g = true;
        try {
          d[a2](c2, c2.exports, f), g = false;
        } finally {
          g && delete e[a2];
        }
        return c2.exports;
      }
      f.ab = "/ROOT/node_modules/next/dist/compiled/hash.js/sha256/", b.exports = f(563);
    }, 99734, (a, b, c) => {
      (() => {
        "use strict";
        let a2, c2, d, e, f;
        var g = { 234: (a3) => {
          var b2 = Object.prototype.hasOwnProperty, c3 = "~";
          function d2() {
          }
          function e2(a4, b3, c4) {
            this.fn = a4, this.context = b3, this.once = c4 || false;
          }
          function f2(a4, b3, d3, f3, g3) {
            if ("function" != typeof d3) throw TypeError("The listener must be a function");
            var h3 = new e2(d3, f3 || a4, g3), i2 = c3 ? c3 + b3 : b3;
            return a4._events[i2] ? a4._events[i2].fn ? a4._events[i2] = [a4._events[i2], h3] : a4._events[i2].push(h3) : (a4._events[i2] = h3, a4._eventsCount++), a4;
          }
          function g2(a4, b3) {
            0 == --a4._eventsCount ? a4._events = new d2() : delete a4._events[b3];
          }
          function h2() {
            this._events = new d2(), this._eventsCount = 0;
          }
          Object.create && (d2.prototype = /* @__PURE__ */ Object.create(null), new d2().__proto__ || (c3 = false)), h2.prototype.eventNames = function() {
            var a4, d3, e3 = [];
            if (0 === this._eventsCount) return e3;
            for (d3 in a4 = this._events) b2.call(a4, d3) && e3.push(c3 ? d3.slice(1) : d3);
            return Object.getOwnPropertySymbols ? e3.concat(Object.getOwnPropertySymbols(a4)) : e3;
          }, h2.prototype.listeners = function(a4) {
            var b3 = c3 ? c3 + a4 : a4, d3 = this._events[b3];
            if (!d3) return [];
            if (d3.fn) return [d3.fn];
            for (var e3 = 0, f3 = d3.length, g3 = Array(f3); e3 < f3; e3++) g3[e3] = d3[e3].fn;
            return g3;
          }, h2.prototype.listenerCount = function(a4) {
            var b3 = c3 ? c3 + a4 : a4, d3 = this._events[b3];
            return d3 ? d3.fn ? 1 : d3.length : 0;
          }, h2.prototype.emit = function(a4, b3, d3, e3, f3, g3) {
            var h3 = c3 ? c3 + a4 : a4;
            if (!this._events[h3]) return false;
            var i2, j2, k = this._events[h3], l = arguments.length;
            if (k.fn) {
              switch (k.once && this.removeListener(a4, k.fn, void 0, true), l) {
                case 1:
                  return k.fn.call(k.context), true;
                case 2:
                  return k.fn.call(k.context, b3), true;
                case 3:
                  return k.fn.call(k.context, b3, d3), true;
                case 4:
                  return k.fn.call(k.context, b3, d3, e3), true;
                case 5:
                  return k.fn.call(k.context, b3, d3, e3, f3), true;
                case 6:
                  return k.fn.call(k.context, b3, d3, e3, f3, g3), true;
              }
              for (j2 = 1, i2 = Array(l - 1); j2 < l; j2++) i2[j2 - 1] = arguments[j2];
              k.fn.apply(k.context, i2);
            } else {
              var m, n = k.length;
              for (j2 = 0; j2 < n; j2++) switch (k[j2].once && this.removeListener(a4, k[j2].fn, void 0, true), l) {
                case 1:
                  k[j2].fn.call(k[j2].context);
                  break;
                case 2:
                  k[j2].fn.call(k[j2].context, b3);
                  break;
                case 3:
                  k[j2].fn.call(k[j2].context, b3, d3);
                  break;
                case 4:
                  k[j2].fn.call(k[j2].context, b3, d3, e3);
                  break;
                default:
                  if (!i2) for (m = 1, i2 = Array(l - 1); m < l; m++) i2[m - 1] = arguments[m];
                  k[j2].fn.apply(k[j2].context, i2);
              }
            }
            return true;
          }, h2.prototype.on = function(a4, b3, c4) {
            return f2(this, a4, b3, c4, false);
          }, h2.prototype.once = function(a4, b3, c4) {
            return f2(this, a4, b3, c4, true);
          }, h2.prototype.removeListener = function(a4, b3, d3, e3) {
            var f3 = c3 ? c3 + a4 : a4;
            if (!this._events[f3]) return this;
            if (!b3) return g2(this, f3), this;
            var h3 = this._events[f3];
            if (h3.fn) h3.fn !== b3 || e3 && !h3.once || d3 && h3.context !== d3 || g2(this, f3);
            else {
              for (var i2 = 0, j2 = [], k = h3.length; i2 < k; i2++) (h3[i2].fn !== b3 || e3 && !h3[i2].once || d3 && h3[i2].context !== d3) && j2.push(h3[i2]);
              j2.length ? this._events[f3] = 1 === j2.length ? j2[0] : j2 : g2(this, f3);
            }
            return this;
          }, h2.prototype.removeAllListeners = function(a4) {
            var b3;
            return a4 ? (b3 = c3 ? c3 + a4 : a4, this._events[b3] && g2(this, b3)) : (this._events = new d2(), this._eventsCount = 0), this;
          }, h2.prototype.off = h2.prototype.removeListener, h2.prototype.addListener = h2.prototype.on, h2.prefixed = c3, h2.EventEmitter = h2, a3.exports = h2;
        }, 274: (a3) => {
          a3.exports = (a4, b2) => (b2 = b2 || (() => {
          }), a4.then((a5) => new Promise((a6) => {
            a6(b2());
          }).then(() => a5), (a5) => new Promise((a6) => {
            a6(b2());
          }).then(() => {
            throw a5;
          })));
        }, 294: (a3, b2) => {
          Object.defineProperty(b2, "__esModule", { value: true }), b2.default = function(a4, b3, c3) {
            let d2 = 0, e2 = a4.length;
            for (; e2 > 0; ) {
              let f2 = e2 / 2 | 0, g2 = d2 + f2;
              0 >= c3(a4[g2], b3) ? (d2 = ++g2, e2 -= f2 + 1) : e2 = f2;
            }
            return d2;
          };
        }, 838: (a3, b2, c3) => {
          Object.defineProperty(b2, "__esModule", { value: true });
          let d2 = c3(294);
          b2.default = class {
            constructor() {
              this._queue = [];
            }
            enqueue(a4, b3) {
              let c4 = { priority: (b3 = Object.assign({ priority: 0 }, b3)).priority, run: a4 };
              if (this.size && this._queue[this.size - 1].priority >= b3.priority) return void this._queue.push(c4);
              let e2 = d2.default(this._queue, c4, (a5, b4) => b4.priority - a5.priority);
              this._queue.splice(e2, 0, c4);
            }
            dequeue() {
              let a4 = this._queue.shift();
              return null == a4 ? void 0 : a4.run;
            }
            filter(a4) {
              return this._queue.filter((b3) => b3.priority === a4.priority).map((a5) => a5.run);
            }
            get size() {
              return this._queue.length;
            }
          };
        }, 138: (a3, b2, c3) => {
          let d2 = c3(274);
          class e2 extends Error {
            constructor(a4) {
              super(a4), this.name = "TimeoutError";
            }
          }
          let f2 = (a4, b3, c4) => new Promise((f3, g2) => {
            if ("number" != typeof b3 || b3 < 0) throw TypeError("Expected `milliseconds` to be a positive number");
            if (1 / 0 === b3) return void f3(a4);
            let h2 = setTimeout(() => {
              if ("function" == typeof c4) {
                try {
                  f3(c4());
                } catch (a5) {
                  g2(a5);
                }
                return;
              }
              let d3 = "string" == typeof c4 ? c4 : `Promise timed out after ${b3} milliseconds`, h3 = c4 instanceof Error ? c4 : new e2(d3);
              "function" == typeof a4.cancel && a4.cancel(), g2(h3);
            }, b3);
            d2(a4.then(f3, g2), () => {
              clearTimeout(h2);
            });
          });
          a3.exports = f2, a3.exports.default = f2, a3.exports.TimeoutError = e2;
        } }, h = {};
        function i(a3) {
          var b2 = h[a3];
          if (void 0 !== b2) return b2.exports;
          var c3 = h[a3] = { exports: {} }, d2 = true;
          try {
            g[a3](c3, c3.exports, i), d2 = false;
          } finally {
            d2 && delete h[a3];
          }
          return c3.exports;
        }
        i.ab = "/ROOT/node_modules/next/dist/compiled/p-queue/";
        var j = {};
        Object.defineProperty(j, "__esModule", { value: true }), a2 = i(234), c2 = i(138), d = i(838), e = () => {
        }, f = new c2.TimeoutError(), j.default = class extends a2 {
          constructor(a3) {
            var b2, c3, f2, g2;
            if (super(), this._intervalCount = 0, this._intervalEnd = 0, this._pendingCount = 0, this._resolveEmpty = e, this._resolveIdle = e, !("number" == typeof (a3 = Object.assign({ carryoverConcurrencyCount: false, intervalCap: 1 / 0, interval: 0, concurrency: 1 / 0, autoStart: true, queueClass: d.default }, a3)).intervalCap && a3.intervalCap >= 1)) throw TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${null != (c3 = null == (b2 = a3.intervalCap) ? void 0 : b2.toString()) ? c3 : ""}\` (${typeof a3.intervalCap})`);
            if (void 0 === a3.interval || !(Number.isFinite(a3.interval) && a3.interval >= 0)) throw TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${null != (g2 = null == (f2 = a3.interval) ? void 0 : f2.toString()) ? g2 : ""}\` (${typeof a3.interval})`);
            this._carryoverConcurrencyCount = a3.carryoverConcurrencyCount, this._isIntervalIgnored = 1 / 0 === a3.intervalCap || 0 === a3.interval, this._intervalCap = a3.intervalCap, this._interval = a3.interval, this._queue = new a3.queueClass(), this._queueClass = a3.queueClass, this.concurrency = a3.concurrency, this._timeout = a3.timeout, this._throwOnTimeout = true === a3.throwOnTimeout, this._isPaused = false === a3.autoStart;
          }
          get _doesIntervalAllowAnother() {
            return this._isIntervalIgnored || this._intervalCount < this._intervalCap;
          }
          get _doesConcurrentAllowAnother() {
            return this._pendingCount < this._concurrency;
          }
          _next() {
            this._pendingCount--, this._tryToStartAnother(), this.emit("next");
          }
          _resolvePromises() {
            this._resolveEmpty(), this._resolveEmpty = e, 0 === this._pendingCount && (this._resolveIdle(), this._resolveIdle = e, this.emit("idle"));
          }
          _onResumeInterval() {
            this._onInterval(), this._initializeIntervalIfNeeded(), this._timeoutId = void 0;
          }
          _isIntervalPaused() {
            let a3 = Date.now();
            if (void 0 === this._intervalId) {
              let b2 = this._intervalEnd - a3;
              if (!(b2 < 0)) return void 0 === this._timeoutId && (this._timeoutId = setTimeout(() => {
                this._onResumeInterval();
              }, b2)), true;
              this._intervalCount = this._carryoverConcurrencyCount ? this._pendingCount : 0;
            }
            return false;
          }
          _tryToStartAnother() {
            if (0 === this._queue.size) return this._intervalId && clearInterval(this._intervalId), this._intervalId = void 0, this._resolvePromises(), false;
            if (!this._isPaused) {
              let a3 = !this._isIntervalPaused();
              if (this._doesIntervalAllowAnother && this._doesConcurrentAllowAnother) {
                let b2 = this._queue.dequeue();
                return !!b2 && (this.emit("active"), b2(), a3 && this._initializeIntervalIfNeeded(), true);
              }
            }
            return false;
          }
          _initializeIntervalIfNeeded() {
            this._isIntervalIgnored || void 0 !== this._intervalId || (this._intervalId = setInterval(() => {
              this._onInterval();
            }, this._interval), this._intervalEnd = Date.now() + this._interval);
          }
          _onInterval() {
            0 === this._intervalCount && 0 === this._pendingCount && this._intervalId && (clearInterval(this._intervalId), this._intervalId = void 0), this._intervalCount = this._carryoverConcurrencyCount ? this._pendingCount : 0, this._processQueue();
          }
          _processQueue() {
            for (; this._tryToStartAnother(); ) ;
          }
          get concurrency() {
            return this._concurrency;
          }
          set concurrency(a3) {
            if (!("number" == typeof a3 && a3 >= 1)) throw TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${a3}\` (${typeof a3})`);
            this._concurrency = a3, this._processQueue();
          }
          async add(a3, b2 = {}) {
            return new Promise((d2, e2) => {
              let g2 = async () => {
                this._pendingCount++, this._intervalCount++;
                try {
                  let g3 = void 0 === this._timeout && void 0 === b2.timeout ? a3() : c2.default(Promise.resolve(a3()), void 0 === b2.timeout ? this._timeout : b2.timeout, () => {
                    (void 0 === b2.throwOnTimeout ? this._throwOnTimeout : b2.throwOnTimeout) && e2(f);
                  });
                  d2(await g3);
                } catch (a4) {
                  e2(a4);
                }
                this._next();
              };
              this._queue.enqueue(g2, b2), this._tryToStartAnother(), this.emit("add");
            });
          }
          async addAll(a3, b2) {
            return Promise.all(a3.map(async (a4) => this.add(a4, b2)));
          }
          start() {
            return this._isPaused && (this._isPaused = false, this._processQueue()), this;
          }
          pause() {
            this._isPaused = true;
          }
          clear() {
            this._queue = new this._queueClass();
          }
          async onEmpty() {
            if (0 !== this._queue.size) return new Promise((a3) => {
              let b2 = this._resolveEmpty;
              this._resolveEmpty = () => {
                b2(), a3();
              };
            });
          }
          async onIdle() {
            if (0 !== this._pendingCount || 0 !== this._queue.size) return new Promise((a3) => {
              let b2 = this._resolveIdle;
              this._resolveIdle = () => {
                b2(), a3();
              };
            });
          }
          get size() {
            return this._queue.size;
          }
          sizeBy(a3) {
            return this._queue.filter(a3).length;
          }
          get pending() {
            return this._pendingCount;
          }
          get isPaused() {
            return this._isPaused;
          }
          get timeout() {
            return this._timeout;
          }
          set timeout(a3) {
            this._timeout = a3;
          }
        }, b.exports = j;
      })();
    }, 54846, (a, b, c) => {
      !(function() {
        "use strict";
        var a2 = { 431: function(a3) {
          function b2(a4) {
            if ("string" != typeof a4) throw TypeError("Path must be a string. Received " + JSON.stringify(a4));
          }
          function c3(a4, b3) {
            for (var c4, d3 = "", e = 0, f = -1, g = 0, h = 0; h <= a4.length; ++h) {
              if (h < a4.length) c4 = a4.charCodeAt(h);
              else if (47 === c4) break;
              else c4 = 47;
              if (47 === c4) {
                if (f === h - 1 || 1 === g) ;
                else if (f !== h - 1 && 2 === g) {
                  if (d3.length < 2 || 2 !== e || 46 !== d3.charCodeAt(d3.length - 1) || 46 !== d3.charCodeAt(d3.length - 2)) {
                    if (d3.length > 2) {
                      var i = d3.lastIndexOf("/");
                      if (i !== d3.length - 1) {
                        -1 === i ? (d3 = "", e = 0) : e = (d3 = d3.slice(0, i)).length - 1 - d3.lastIndexOf("/"), f = h, g = 0;
                        continue;
                      }
                    } else if (2 === d3.length || 1 === d3.length) {
                      d3 = "", e = 0, f = h, g = 0;
                      continue;
                    }
                  }
                  b3 && (d3.length > 0 ? d3 += "/.." : d3 = "..", e = 2);
                } else d3.length > 0 ? d3 += "/" + a4.slice(f + 1, h) : d3 = a4.slice(f + 1, h), e = h - f - 1;
                f = h, g = 0;
              } else 46 === c4 && -1 !== g ? ++g : g = -1;
            }
            return d3;
          }
          var d2 = { resolve: function() {
            for (var a4, d3, e = "", f = false, g = arguments.length - 1; g >= -1 && !f; g--) g >= 0 ? d3 = arguments[g] : (void 0 === a4 && (a4 = ""), d3 = a4), b2(d3), 0 !== d3.length && (e = d3 + "/" + e, f = 47 === d3.charCodeAt(0));
            if (e = c3(e, !f), f) if (e.length > 0) return "/" + e;
            else return "/";
            return e.length > 0 ? e : ".";
          }, normalize: function(a4) {
            if (b2(a4), 0 === a4.length) return ".";
            var d3 = 47 === a4.charCodeAt(0), e = 47 === a4.charCodeAt(a4.length - 1);
            return (0 !== (a4 = c3(a4, !d3)).length || d3 || (a4 = "."), a4.length > 0 && e && (a4 += "/"), d3) ? "/" + a4 : a4;
          }, isAbsolute: function(a4) {
            return b2(a4), a4.length > 0 && 47 === a4.charCodeAt(0);
          }, join: function() {
            if (0 == arguments.length) return ".";
            for (var a4, c4 = 0; c4 < arguments.length; ++c4) {
              var e = arguments[c4];
              b2(e), e.length > 0 && (void 0 === a4 ? a4 = e : a4 += "/" + e);
            }
            return void 0 === a4 ? "." : d2.normalize(a4);
          }, relative: function(a4, c4) {
            if (b2(a4), b2(c4), a4 === c4 || (a4 = d2.resolve(a4)) === (c4 = d2.resolve(c4))) return "";
            for (var e = 1; e < a4.length && 47 === a4.charCodeAt(e); ++e) ;
            for (var f = a4.length, g = f - e, h = 1; h < c4.length && 47 === c4.charCodeAt(h); ++h) ;
            for (var i = c4.length - h, j = g < i ? g : i, k = -1, l = 0; l <= j; ++l) {
              if (l === j) {
                if (i > j) {
                  if (47 === c4.charCodeAt(h + l)) return c4.slice(h + l + 1);
                  else if (0 === l) return c4.slice(h + l);
                } else g > j && (47 === a4.charCodeAt(e + l) ? k = l : 0 === l && (k = 0));
                break;
              }
              var m = a4.charCodeAt(e + l);
              if (m !== c4.charCodeAt(h + l)) break;
              47 === m && (k = l);
            }
            var n = "";
            for (l = e + k + 1; l <= f; ++l) (l === f || 47 === a4.charCodeAt(l)) && (0 === n.length ? n += ".." : n += "/..");
            return n.length > 0 ? n + c4.slice(h + k) : (h += k, 47 === c4.charCodeAt(h) && ++h, c4.slice(h));
          }, _makeLong: function(a4) {
            return a4;
          }, dirname: function(a4) {
            if (b2(a4), 0 === a4.length) return ".";
            for (var c4 = a4.charCodeAt(0), d3 = 47 === c4, e = -1, f = true, g = a4.length - 1; g >= 1; --g) if (47 === (c4 = a4.charCodeAt(g))) {
              if (!f) {
                e = g;
                break;
              }
            } else f = false;
            return -1 === e ? d3 ? "/" : "." : d3 && 1 === e ? "//" : a4.slice(0, e);
          }, basename: function(a4, c4) {
            if (void 0 !== c4 && "string" != typeof c4) throw TypeError('"ext" argument must be a string');
            b2(a4);
            var d3, e = 0, f = -1, g = true;
            if (void 0 !== c4 && c4.length > 0 && c4.length <= a4.length) {
              if (c4.length === a4.length && c4 === a4) return "";
              var h = c4.length - 1, i = -1;
              for (d3 = a4.length - 1; d3 >= 0; --d3) {
                var j = a4.charCodeAt(d3);
                if (47 === j) {
                  if (!g) {
                    e = d3 + 1;
                    break;
                  }
                } else -1 === i && (g = false, i = d3 + 1), h >= 0 && (j === c4.charCodeAt(h) ? -1 == --h && (f = d3) : (h = -1, f = i));
              }
              return e === f ? f = i : -1 === f && (f = a4.length), a4.slice(e, f);
            }
            for (d3 = a4.length - 1; d3 >= 0; --d3) if (47 === a4.charCodeAt(d3)) {
              if (!g) {
                e = d3 + 1;
                break;
              }
            } else -1 === f && (g = false, f = d3 + 1);
            return -1 === f ? "" : a4.slice(e, f);
          }, extname: function(a4) {
            b2(a4);
            for (var c4 = -1, d3 = 0, e = -1, f = true, g = 0, h = a4.length - 1; h >= 0; --h) {
              var i = a4.charCodeAt(h);
              if (47 === i) {
                if (!f) {
                  d3 = h + 1;
                  break;
                }
                continue;
              }
              -1 === e && (f = false, e = h + 1), 46 === i ? -1 === c4 ? c4 = h : 1 !== g && (g = 1) : -1 !== c4 && (g = -1);
            }
            return -1 === c4 || -1 === e || 0 === g || 1 === g && c4 === e - 1 && c4 === d3 + 1 ? "" : a4.slice(c4, e);
          }, format: function(a4) {
            var b3, c4;
            if (null === a4 || "object" != typeof a4) throw TypeError('The "pathObject" argument must be of type Object. Received type ' + typeof a4);
            return b3 = a4.dir || a4.root, c4 = a4.base || (a4.name || "") + (a4.ext || ""), b3 ? b3 === a4.root ? b3 + c4 : b3 + "/" + c4 : c4;
          }, parse: function(a4) {
            b2(a4);
            var c4, d3 = { root: "", dir: "", base: "", ext: "", name: "" };
            if (0 === a4.length) return d3;
            var e = a4.charCodeAt(0), f = 47 === e;
            f ? (d3.root = "/", c4 = 1) : c4 = 0;
            for (var g = -1, h = 0, i = -1, j = true, k = a4.length - 1, l = 0; k >= c4; --k) {
              if (47 === (e = a4.charCodeAt(k))) {
                if (!j) {
                  h = k + 1;
                  break;
                }
                continue;
              }
              -1 === i && (j = false, i = k + 1), 46 === e ? -1 === g ? g = k : 1 !== l && (l = 1) : -1 !== g && (l = -1);
            }
            return -1 === g || -1 === i || 0 === l || 1 === l && g === i - 1 && g === h + 1 ? -1 !== i && (0 === h && f ? d3.base = d3.name = a4.slice(1, i) : d3.base = d3.name = a4.slice(h, i)) : (0 === h && f ? (d3.name = a4.slice(1, g), d3.base = a4.slice(1, i)) : (d3.name = a4.slice(h, g), d3.base = a4.slice(h, i)), d3.ext = a4.slice(g, i)), h > 0 ? d3.dir = a4.slice(0, h - 1) : f && (d3.dir = "/"), d3;
          }, sep: "/", delimiter: ":", win32: null, posix: null };
          d2.posix = d2, a3.exports = d2;
        } }, c2 = {};
        function d(b2) {
          var e = c2[b2];
          if (void 0 !== e) return e.exports;
          var f = c2[b2] = { exports: {} }, g = true;
          try {
            a2[b2](f, f.exports, d), g = false;
          } finally {
            g && delete c2[b2];
          }
          return f.exports;
        }
        d.ab = "/ROOT/node_modules/next/dist/compiled/path-browserify/", b.exports = d(431);
      })();
    }, 67914, (a, b, c) => {
      (() => {
        "use strict";
        "u" > typeof __nccwpck_require__ && (__nccwpck_require__.ab = "/ROOT/node_modules/next/dist/compiled/path-to-regexp/");
        var a2 = {};
        (() => {
          function b2(a3, b3) {
            void 0 === b3 && (b3 = {});
            for (var c3 = (function(a4) {
              for (var b4 = [], c4 = 0; c4 < a4.length; ) {
                var d3 = a4[c4];
                if ("*" === d3 || "+" === d3 || "?" === d3) {
                  b4.push({ type: "MODIFIER", index: c4, value: a4[c4++] });
                  continue;
                }
                if ("\\" === d3) {
                  b4.push({ type: "ESCAPED_CHAR", index: c4++, value: a4[c4++] });
                  continue;
                }
                if ("{" === d3) {
                  b4.push({ type: "OPEN", index: c4, value: a4[c4++] });
                  continue;
                }
                if ("}" === d3) {
                  b4.push({ type: "CLOSE", index: c4, value: a4[c4++] });
                  continue;
                }
                if (":" === d3) {
                  for (var e2 = "", f3 = c4 + 1; f3 < a4.length; ) {
                    var g3 = a4.charCodeAt(f3);
                    if (g3 >= 48 && g3 <= 57 || g3 >= 65 && g3 <= 90 || g3 >= 97 && g3 <= 122 || 95 === g3) {
                      e2 += a4[f3++];
                      continue;
                    }
                    break;
                  }
                  if (!e2) throw TypeError("Missing parameter name at ".concat(c4));
                  b4.push({ type: "NAME", index: c4, value: e2 }), c4 = f3;
                  continue;
                }
                if ("(" === d3) {
                  var h3 = 1, i2 = "", f3 = c4 + 1;
                  if ("?" === a4[f3]) throw TypeError('Pattern cannot start with "?" at '.concat(f3));
                  for (; f3 < a4.length; ) {
                    if ("\\" === a4[f3]) {
                      i2 += a4[f3++] + a4[f3++];
                      continue;
                    }
                    if (")" === a4[f3]) {
                      if (0 == --h3) {
                        f3++;
                        break;
                      }
                    } else if ("(" === a4[f3] && (h3++, "?" !== a4[f3 + 1])) throw TypeError("Capturing groups are not allowed at ".concat(f3));
                    i2 += a4[f3++];
                  }
                  if (h3) throw TypeError("Unbalanced pattern at ".concat(c4));
                  if (!i2) throw TypeError("Missing pattern at ".concat(c4));
                  b4.push({ type: "PATTERN", index: c4, value: i2 }), c4 = f3;
                  continue;
                }
                b4.push({ type: "CHAR", index: c4, value: a4[c4++] });
              }
              return b4.push({ type: "END", index: c4, value: "" }), b4;
            })(a3), d2 = b3.prefixes, f2 = void 0 === d2 ? "./" : d2, g2 = b3.delimiter, h2 = void 0 === g2 ? "/#?" : g2, i = [], j = 0, k = 0, l = "", m = function(a4) {
              if (k < c3.length && c3[k].type === a4) return c3[k++].value;
            }, n = function(a4) {
              var b4 = m(a4);
              if (void 0 !== b4) return b4;
              var d3 = c3[k], e2 = d3.type, f3 = d3.index;
              throw TypeError("Unexpected ".concat(e2, " at ").concat(f3, ", expected ").concat(a4));
            }, o = function() {
              for (var a4, b4 = ""; a4 = m("CHAR") || m("ESCAPED_CHAR"); ) b4 += a4;
              return b4;
            }, p = function(a4) {
              for (var b4 = 0; b4 < h2.length; b4++) {
                var c4 = h2[b4];
                if (a4.indexOf(c4) > -1) return true;
              }
              return false;
            }, q = function(a4) {
              var b4 = i[i.length - 1], c4 = a4 || (b4 && "string" == typeof b4 ? b4 : "");
              if (b4 && !c4) throw TypeError('Must have text between two parameters, missing text after "'.concat(b4.name, '"'));
              return !c4 || p(c4) ? "[^".concat(e(h2), "]+?") : "(?:(?!".concat(e(c4), ")[^").concat(e(h2), "])+?");
            }; k < c3.length; ) {
              var r = m("CHAR"), s = m("NAME"), t = m("PATTERN");
              if (s || t) {
                var u = r || "";
                -1 === f2.indexOf(u) && (l += u, u = ""), l && (i.push(l), l = ""), i.push({ name: s || j++, prefix: u, suffix: "", pattern: t || q(u), modifier: m("MODIFIER") || "" });
                continue;
              }
              var v = r || m("ESCAPED_CHAR");
              if (v) {
                l += v;
                continue;
              }
              if (l && (i.push(l), l = ""), m("OPEN")) {
                var u = o(), w = m("NAME") || "", x = m("PATTERN") || "", y = o();
                n("CLOSE"), i.push({ name: w || (x ? j++ : ""), pattern: w && !x ? q(u) : x, prefix: u, suffix: y, modifier: m("MODIFIER") || "" });
                continue;
              }
              n("END");
            }
            return i;
          }
          function c2(a3, b3) {
            void 0 === b3 && (b3 = {});
            var c3 = f(b3), d2 = b3.encode, e2 = void 0 === d2 ? function(a4) {
              return a4;
            } : d2, g2 = b3.validate, h2 = void 0 === g2 || g2, i = a3.map(function(a4) {
              if ("object" == typeof a4) return new RegExp("^(?:".concat(a4.pattern, ")$"), c3);
            });
            return function(b4) {
              for (var c4 = "", d3 = 0; d3 < a3.length; d3++) {
                var f2 = a3[d3];
                if ("string" == typeof f2) {
                  c4 += f2;
                  continue;
                }
                var g3 = b4 ? b4[f2.name] : void 0, j = "?" === f2.modifier || "*" === f2.modifier, k = "*" === f2.modifier || "+" === f2.modifier;
                if (Array.isArray(g3)) {
                  if (!k) throw TypeError('Expected "'.concat(f2.name, '" to not repeat, but got an array'));
                  if (0 === g3.length) {
                    if (j) continue;
                    throw TypeError('Expected "'.concat(f2.name, '" to not be empty'));
                  }
                  for (var l = 0; l < g3.length; l++) {
                    var m = e2(g3[l], f2);
                    if (h2 && !i[d3].test(m)) throw TypeError('Expected all "'.concat(f2.name, '" to match "').concat(f2.pattern, '", but got "').concat(m, '"'));
                    c4 += f2.prefix + m + f2.suffix;
                  }
                  continue;
                }
                if ("string" == typeof g3 || "number" == typeof g3) {
                  var m = e2(String(g3), f2);
                  if (h2 && !i[d3].test(m)) throw TypeError('Expected "'.concat(f2.name, '" to match "').concat(f2.pattern, '", but got "').concat(m, '"'));
                  c4 += f2.prefix + m + f2.suffix;
                  continue;
                }
                if (!j) {
                  var n = k ? "an array" : "a string";
                  throw TypeError('Expected "'.concat(f2.name, '" to be ').concat(n));
                }
              }
              return c4;
            };
          }
          function d(a3, b3, c3) {
            void 0 === c3 && (c3 = {});
            var d2 = c3.decode, e2 = void 0 === d2 ? function(a4) {
              return a4;
            } : d2;
            return function(c4) {
              var d3 = a3.exec(c4);
              if (!d3) return false;
              for (var f2 = d3[0], g2 = d3.index, h2 = /* @__PURE__ */ Object.create(null), i = 1; i < d3.length; i++) !(function(a4) {
                if (void 0 !== d3[a4]) {
                  var c5 = b3[a4 - 1];
                  "*" === c5.modifier || "+" === c5.modifier ? h2[c5.name] = d3[a4].split(c5.prefix + c5.suffix).map(function(a5) {
                    return e2(a5, c5);
                  }) : h2[c5.name] = e2(d3[a4], c5);
                }
              })(i);
              return { path: f2, index: g2, params: h2 };
            };
          }
          function e(a3) {
            return a3.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1");
          }
          function f(a3) {
            return a3 && a3.sensitive ? "" : "i";
          }
          function g(a3, b3, c3) {
            void 0 === c3 && (c3 = {});
            for (var d2 = c3.strict, g2 = void 0 !== d2 && d2, h2 = c3.start, i = c3.end, j = c3.encode, k = void 0 === j ? function(a4) {
              return a4;
            } : j, l = c3.delimiter, m = c3.endsWith, n = "[".concat(e(void 0 === m ? "" : m), "]|$"), o = "[".concat(e(void 0 === l ? "/#?" : l), "]"), p = void 0 === h2 || h2 ? "^" : "", q = 0; q < a3.length; q++) {
              var r = a3[q];
              if ("string" == typeof r) p += e(k(r));
              else {
                var s = e(k(r.prefix)), t = e(k(r.suffix));
                if (r.pattern) if (b3 && b3.push(r), s || t) if ("+" === r.modifier || "*" === r.modifier) {
                  var u = "*" === r.modifier ? "?" : "";
                  p += "(?:".concat(s, "((?:").concat(r.pattern, ")(?:").concat(t).concat(s, "(?:").concat(r.pattern, "))*)").concat(t, ")").concat(u);
                } else p += "(?:".concat(s, "(").concat(r.pattern, ")").concat(t, ")").concat(r.modifier);
                else {
                  if ("+" === r.modifier || "*" === r.modifier) throw TypeError('Can not repeat "'.concat(r.name, '" without a prefix and suffix'));
                  p += "(".concat(r.pattern, ")").concat(r.modifier);
                }
                else p += "(?:".concat(s).concat(t, ")").concat(r.modifier);
              }
            }
            if (void 0 === i || i) g2 || (p += "".concat(o, "?")), p += c3.endsWith ? "(?=".concat(n, ")") : "$";
            else {
              var v = a3[a3.length - 1], w = "string" == typeof v ? o.indexOf(v[v.length - 1]) > -1 : void 0 === v;
              g2 || (p += "(?:".concat(o, "(?=").concat(n, "))?")), w || (p += "(?=".concat(o, "|").concat(n, ")"));
            }
            return new RegExp(p, f(c3));
          }
          function h(a3, c3, d2) {
            if (a3 instanceof RegExp) {
              var e2;
              if (!c3) return a3;
              for (var i = /\((?:\?<(.*?)>)?(?!\?)/g, j = 0, k = i.exec(a3.source); k; ) c3.push({ name: k[1] || j++, prefix: "", suffix: "", modifier: "", pattern: "" }), k = i.exec(a3.source);
              return a3;
            }
            return Array.isArray(a3) ? (e2 = a3.map(function(a4) {
              return h(a4, c3, d2).source;
            }), new RegExp("(?:".concat(e2.join("|"), ")"), f(d2))) : g(b2(a3, d2), c3, d2);
          }
          Object.defineProperty(a2, "__esModule", { value: true }), a2.pathToRegexp = a2.tokensToRegexp = a2.regexpToFunction = a2.match = a2.tokensToFunction = a2.compile = a2.parse = void 0, a2.parse = b2, a2.compile = function(a3, d2) {
            return c2(b2(a3, d2), d2);
          }, a2.tokensToFunction = c2, a2.match = function(a3, b3) {
            var c3 = [];
            return d(h(a3, c3, b3), c3, b3);
          }, a2.regexpToFunction = d, a2.tokensToRegexp = g, a2.pathToRegexp = h;
        })(), b.exports = a2;
      })();
    }, 64445, (a, b, c) => {
      var d = { 943: function(b2, c2) {
        !(function(d2) {
          "use strict";
          var e2 = "function", f2 = "undefined", g = "object", h = "string", i = "major", j = "model", k = "name", l = "type", m = "vendor", n = "version", o = "architecture", p = "console", q = "mobile", r = "tablet", s = "smarttv", t = "wearable", u = "embedded", v = "Amazon", w = "Apple", x = "ASUS", y = "BlackBerry", z = "Browser", A = "Chrome", B = "Firefox", C = "Google", D = "Huawei", E = "Microsoft", F = "Motorola", G = "Opera", H = "Samsung", I = "Sharp", J = "Sony", K = "Xiaomi", L = "Zebra", M = "Facebook", N = "Chromium OS", O = "Mac OS", P = function(a2, b3) {
            var c3 = {};
            for (var d3 in a2) b3[d3] && b3[d3].length % 2 == 0 ? c3[d3] = b3[d3].concat(a2[d3]) : c3[d3] = a2[d3];
            return c3;
          }, Q = function(a2) {
            for (var b3 = {}, c3 = 0; c3 < a2.length; c3++) b3[a2[c3].toUpperCase()] = a2[c3];
            return b3;
          }, R = function(a2, b3) {
            return typeof a2 === h && -1 !== S(b3).indexOf(S(a2));
          }, S = function(a2) {
            return a2.toLowerCase();
          }, T = function(a2, b3) {
            if (typeof a2 === h) return a2 = a2.replace(/^\s\s*/, ""), typeof b3 === f2 ? a2 : a2.substring(0, 350);
          }, U = function(a2, b3) {
            for (var c3, d3, f3, h2, i2, j2, k2 = 0; k2 < b3.length && !i2; ) {
              var l2 = b3[k2], m2 = b3[k2 + 1];
              for (c3 = d3 = 0; c3 < l2.length && !i2 && l2[c3]; ) if (i2 = l2[c3++].exec(a2)) for (f3 = 0; f3 < m2.length; f3++) j2 = i2[++d3], typeof (h2 = m2[f3]) === g && h2.length > 0 ? 2 === h2.length ? typeof h2[1] == e2 ? this[h2[0]] = h2[1].call(this, j2) : this[h2[0]] = h2[1] : 3 === h2.length ? typeof h2[1] !== e2 || h2[1].exec && h2[1].test ? this[h2[0]] = j2 ? j2.replace(h2[1], h2[2]) : void 0 : this[h2[0]] = j2 ? h2[1].call(this, j2, h2[2]) : void 0 : 4 === h2.length && (this[h2[0]] = j2 ? h2[3].call(this, j2.replace(h2[1], h2[2])) : void 0) : this[h2] = j2 || void 0;
              k2 += 2;
            }
          }, V = function(a2, b3) {
            for (var c3 in b3) if (typeof b3[c3] === g && b3[c3].length > 0) {
              for (var d3 = 0; d3 < b3[c3].length; d3++) if (R(b3[c3][d3], a2)) return "?" === c3 ? void 0 : c3;
            } else if (R(b3[c3], a2)) return "?" === c3 ? void 0 : c3;
            return a2;
          }, W = { ME: "4.90", "NT 3.11": "NT3.51", "NT 4.0": "NT4.0", 2e3: "NT 5.0", XP: ["NT 5.1", "NT 5.2"], Vista: "NT 6.0", 7: "NT 6.1", 8: "NT 6.2", 8.1: "NT 6.3", 10: ["NT 6.4", "NT 10.0"], RT: "ARM" }, X = { browser: [[/\b(?:crmo|crios)\/([\w\.]+)/i], [n, [k, "Chrome"]], [/edg(?:e|ios|a)?\/([\w\.]+)/i], [n, [k, "Edge"]], [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i], [k, n], [/opios[\/ ]+([\w\.]+)/i], [n, [k, G + " Mini"]], [/\bopr\/([\w\.]+)/i], [n, [k, G]], [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer)[\/ ]?([\w\.]*)/i, /(avant |iemobile|slim)(?:browser)?[\/ ]?([\w\.]*)/i, /(ba?idubrowser)[\/ ]?([\w\.]+)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|bolt|iron|vivaldi|iridium|phantomjs|bowser|quark|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|qq|duckduckgo)\/([-\w\.]+)/i, /(heytap|ovi)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i], [k, n], [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i], [n, [k, "UC" + z]], [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i], [n, [k, "WeChat(Win) Desktop"]], [/micromessenger\/([\w\.]+)/i], [n, [k, "WeChat"]], [/konqueror\/([\w\.]+)/i], [n, [k, "Konqueror"]], [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i], [n, [k, "IE"]], [/ya(?:search)?browser\/([\w\.]+)/i], [n, [k, "Yandex"]], [/(avast|avg)\/([\w\.]+)/i], [[k, /(.+)/, "$1 Secure " + z], n], [/\bfocus\/([\w\.]+)/i], [n, [k, B + " Focus"]], [/\bopt\/([\w\.]+)/i], [n, [k, G + " Touch"]], [/coc_coc\w+\/([\w\.]+)/i], [n, [k, "Coc Coc"]], [/dolfin\/([\w\.]+)/i], [n, [k, "Dolphin"]], [/coast\/([\w\.]+)/i], [n, [k, G + " Coast"]], [/miuibrowser\/([\w\.]+)/i], [n, [k, "MIUI " + z]], [/fxios\/([-\w\.]+)/i], [n, [k, B]], [/\bqihu|(qi?ho?o?|360)browser/i], [[k, "360 " + z]], [/(oculus|samsung|sailfish|huawei)browser\/([\w\.]+)/i], [[k, /(.+)/, "$1 " + z], n], [/(comodo_dragon)\/([\w\.]+)/i], [[k, /_/g, " "], n], [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|baiduboxapp|2345Explorer)[\/ ]?([\w\.]+)/i], [k, n], [/(metasr)[\/ ]?([\w\.]+)/i, /(lbbrowser)/i, /\[(linkedin)app\]/i], [k], [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i], [[k, M], n], [/(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(chromium|instagram)[\/ ]([-\w\.]+)/i], [k, n], [/\bgsa\/([\w\.]+) .*safari\//i], [n, [k, "GSA"]], [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i], [n, [k, "TikTok"]], [/headlesschrome(?:\/([\w\.]+)| )/i], [n, [k, A + " Headless"]], [/ wv\).+(chrome)\/([\w\.]+)/i], [[k, A + " WebView"], n], [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i], [n, [k, "Android " + z]], [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i], [k, n], [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i], [n, [k, "Mobile Safari"]], [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i], [n, k], [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i], [k, [n, V, { "1.0": "/8", 1.2: "/1", 1.3: "/3", "2.0": "/412", "2.0.2": "/416", "2.0.3": "/417", "2.0.4": "/419", "?": "/" }]], [/(webkit|khtml)\/([\w\.]+)/i], [k, n], [/(navigator|netscape\d?)\/([-\w\.]+)/i], [[k, "Netscape"], n], [/mobile vr; rv:([\w\.]+)\).+firefox/i], [n, [k, B + " Reality"]], [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror|klar)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(polaris|lynx|dillo|icab|doris|amaya|w3m|netsurf|sleipnir|obigo|mosaic|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /(links) \(([\w\.]+)/i, /panasonic;(viera)/i], [k, n], [/(cobalt)\/([\w\.]+)/i], [k, [n, /master.|lts./, ""]]], cpu: [[/(?:(amd|x(?:(?:86|64)[-_])?|wow|win)64)[;\)]/i], [[o, "amd64"]], [/(ia32(?=;))/i], [[o, S]], [/((?:i[346]|x)86)[;\)]/i], [[o, "ia32"]], [/\b(aarch64|arm(v?8e?l?|_?64))\b/i], [[o, "arm64"]], [/\b(arm(?:v[67])?ht?n?[fl]p?)\b/i], [[o, "armhf"]], [/windows (ce|mobile); ppc;/i], [[o, "arm"]], [/((?:ppc|powerpc)(?:64)?)(?: mac|;|\))/i], [[o, /ower/, "", S]], [/(sun4\w)[;\)]/i], [[o, "sparc"]], [/((?:avr32|ia64(?=;))|68k(?=\))|\barm(?=v(?:[1-7]|[5-7]1)l?|;|eabi)|(?=atmel )avr|(?:irix|mips|sparc)(?:64)?\b|pa-risc)/i], [[o, S]]], device: [[/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i], [j, [m, H], [l, r]], [/\b((?:s[cgp]h|gt|sm)-\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]([-\w]+)/i, /sec-(sgh\w+)/i], [j, [m, H], [l, q]], [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i], [j, [m, w], [l, q]], [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i], [j, [m, w], [l, r]], [/(macintosh);/i], [j, [m, w]], [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i], [j, [m, I], [l, q]], [/\b((?:ag[rs][23]?|bah2?|sht?|btv)-a?[lw]\d{2})\b(?!.+d\/s)/i], [j, [m, D], [l, r]], [/(?:huawei|honor)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i], [j, [m, D], [l, q]], [/\b(poco[\w ]+)(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite)?)(?: bui|\))/i], [[j, /_/g, " "], [m, K], [l, q]], [/\b(mi[-_ ]?(?:pad)(?:[\w_ ]+))(?: bui|\))/i], [[j, /_/g, " "], [m, K], [l, r]], [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i], [j, [m, "OPPO"], [l, q]], [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i], [j, [m, "Vivo"], [l, q]], [/\b(rmx[12]\d{3})(?: bui|;|\))/i], [j, [m, "Realme"], [l, q]], [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i], [j, [m, F], [l, q]], [/\b(mz60\d|xoom[2 ]{0,2}) build\//i], [j, [m, F], [l, r]], [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i], [j, [m, "LG"], [l, r]], [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv)\w+)/i, /\blg-?([\d\w]+) bui/i], [j, [m, "LG"], [l, q]], [/(ideatab[-\w ]+)/i, /lenovo ?(s[56]000[-\w]+|tab(?:[\w ]+)|yt[-\d\w]{6}|tb[-\d\w]{6})/i], [j, [m, "Lenovo"], [l, r]], [/(?:maemo|nokia).*(n900|lumia \d+)/i, /nokia[-_ ]?([-\w\.]*)/i], [[j, /_/g, " "], [m, "Nokia"], [l, q]], [/(pixel c)\b/i], [j, [m, C], [l, r]], [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i], [j, [m, C], [l, q]], [/droid.+ (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i], [j, [m, J], [l, q]], [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i], [[j, "Xperia Tablet"], [m, J], [l, r]], [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i], [j, [m, "OnePlus"], [l, q]], [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i], [j, [m, v], [l, r]], [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i], [[j, /(.+)/g, "Fire Phone $1"], [m, v], [l, q]], [/(playbook);[-\w\),; ]+(rim)/i], [j, m, [l, r]], [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i], [j, [m, y], [l, q]], [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i], [j, [m, x], [l, r]], [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i], [j, [m, x], [l, q]], [/(nexus 9)/i], [j, [m, "HTC"], [l, r]], [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i], [m, [j, /_/g, " "], [l, q]], [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i], [j, [m, "Acer"], [l, r]], [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i], [j, [m, "Meizu"], [l, q]], [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus|dell|meizu|motorola|polytron)[-_ ]?([-\w]*)/i, /(hp) ([\w ]+\w)/i, /(asus)-?(\w+)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w]+)/i, /(jolla)/i, /(oppo) ?([\w ]+) bui/i], [m, j, [l, q]], [/(kobo)\s(ereader|touch)/i, /(archos) (gamepad2?)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i], [m, j, [l, r]], [/(surface duo)/i], [j, [m, E], [l, r]], [/droid [\d\.]+; (fp\du?)(?: b|\))/i], [j, [m, "Fairphone"], [l, q]], [/(u304aa)/i], [j, [m, "AT&T"], [l, q]], [/\bsie-(\w*)/i], [j, [m, "Siemens"], [l, q]], [/\b(rct\w+) b/i], [j, [m, "RCA"], [l, r]], [/\b(venue[\d ]{2,7}) b/i], [j, [m, "Dell"], [l, r]], [/\b(q(?:mv|ta)\w+) b/i], [j, [m, "Verizon"], [l, r]], [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i], [j, [m, "Barnes & Noble"], [l, r]], [/\b(tm\d{3}\w+) b/i], [j, [m, "NuVision"], [l, r]], [/\b(k88) b/i], [j, [m, "ZTE"], [l, r]], [/\b(nx\d{3}j) b/i], [j, [m, "ZTE"], [l, q]], [/\b(gen\d{3}) b.+49h/i], [j, [m, "Swiss"], [l, q]], [/\b(zur\d{3}) b/i], [j, [m, "Swiss"], [l, r]], [/\b((zeki)?tb.*\b) b/i], [j, [m, "Zeki"], [l, r]], [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i], [[m, "Dragon Touch"], j, [l, r]], [/\b(ns-?\w{0,9}) b/i], [j, [m, "Insignia"], [l, r]], [/\b((nxa|next)-?\w{0,9}) b/i], [j, [m, "NextBook"], [l, r]], [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i], [[m, "Voice"], j, [l, q]], [/\b(lvtel\-)?(v1[12]) b/i], [[m, "LvTel"], j, [l, q]], [/\b(ph-1) /i], [j, [m, "Essential"], [l, q]], [/\b(v(100md|700na|7011|917g).*\b) b/i], [j, [m, "Envizen"], [l, r]], [/\b(trio[-\w\. ]+) b/i], [j, [m, "MachSpeed"], [l, r]], [/\btu_(1491) b/i], [j, [m, "Rotor"], [l, r]], [/(shield[\w ]+) b/i], [j, [m, "Nvidia"], [l, r]], [/(sprint) (\w+)/i], [m, j, [l, q]], [/(kin\.[onetw]{3})/i], [[j, /\./g, " "], [m, E], [l, q]], [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i], [j, [m, L], [l, r]], [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i], [j, [m, L], [l, q]], [/smart-tv.+(samsung)/i], [m, [l, s]], [/hbbtv.+maple;(\d+)/i], [[j, /^/, "SmartTV"], [m, H], [l, s]], [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i], [[m, "LG"], [l, s]], [/(apple) ?tv/i], [m, [j, w + " TV"], [l, s]], [/crkey/i], [[j, A + "cast"], [m, C], [l, s]], [/droid.+aft(\w)( bui|\))/i], [j, [m, v], [l, s]], [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i], [j, [m, I], [l, s]], [/(bravia[\w ]+)( bui|\))/i], [j, [m, J], [l, s]], [/(mitv-\w{5}) bui/i], [j, [m, K], [l, s]], [/Hbbtv.*(technisat) (.*);/i], [m, j, [l, s]], [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i], [[m, T], [j, T], [l, s]], [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i], [[l, s]], [/(ouya)/i, /(nintendo) ([wids3utch]+)/i], [m, j, [l, p]], [/droid.+; (shield) bui/i], [j, [m, "Nvidia"], [l, p]], [/(playstation [345portablevi]+)/i], [j, [m, J], [l, p]], [/\b(xbox(?: one)?(?!; xbox))[\); ]/i], [j, [m, E], [l, p]], [/((pebble))app/i], [m, j, [l, t]], [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i], [j, [m, w], [l, t]], [/droid.+; (glass) \d/i], [j, [m, C], [l, t]], [/droid.+; (wt63?0{2,3})\)/i], [j, [m, L], [l, t]], [/(quest( 2| pro)?)/i], [j, [m, M], [l, t]], [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i], [m, [l, u]], [/(aeobc)\b/i], [j, [m, v], [l, u]], [/droid .+?; ([^;]+?)(?: bui|\) applew).+? mobile safari/i], [j, [l, q]], [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i], [j, [l, r]], [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i], [[l, r]], [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i], [[l, q]], [/(android[-\w\. ]{0,9});.+buil/i], [j, [m, "Generic"]]], engine: [[/windows.+ edge\/([\w\.]+)/i], [n, [k, "EdgeHTML"]], [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i], [n, [k, "Blink"]], [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i], [k, n], [/rv\:([\w\.]{1,9})\b.+(gecko)/i], [n, k]], os: [[/microsoft (windows) (vista|xp)/i], [k, n], [/(windows) nt 6\.2; (arm)/i, /(windows (?:phone(?: os)?|mobile))[\/ ]?([\d\.\w ]*)/i, /(windows)[\/ ]?([ntce\d\. ]+\w)(?!.+xbox)/i], [k, [n, V, W]], [/(win(?=3|9|n)|win 9x )([nt\d\.]+)/i], [[k, "Windows"], [n, V, W]], [/ip[honead]{2,4}\b(?:.*os ([\w]+) like mac|; opera)/i, /ios;fbsv\/([\d\.]+)/i, /cfnetwork\/.+darwin/i], [[n, /_/g, "."], [k, "iOS"]], [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i], [[k, O], [n, /_/g, "."]], [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i], [n, k], [/(android|webos|qnx|bada|rim tablet os|maemo|meego|sailfish)[-\/ ]?([\w\.]*)/i, /(blackberry)\w*\/([\w\.]*)/i, /(tizen|kaios)[\/ ]([\w\.]+)/i, /\((series40);/i], [k, n], [/\(bb(10);/i], [n, [k, y]], [/(?:symbian ?os|symbos|s60(?=;)|series60)[-\/ ]?([\w\.]*)/i], [n, [k, "Symbian"]], [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i], [n, [k, B + " OS"]], [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i], [n, [k, "webOS"]], [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i], [n, [k, "watchOS"]], [/crkey\/([\d\.]+)/i], [n, [k, A + "cast"]], [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i], [[k, N], n], [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux) ?([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i], [k, n], [/(sunos) ?([\w\.\d]*)/i], [[k, "Solaris"], n], [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i], [k, n]] }, Y = function(a2, b3) {
            if (typeof a2 === g && (b3 = a2, a2 = void 0), !(this instanceof Y)) return new Y(a2, b3).getResult();
            var c3 = typeof d2 !== f2 && d2.navigator ? d2.navigator : void 0, p2 = a2 || (c3 && c3.userAgent ? c3.userAgent : ""), s2 = c3 && c3.userAgentData ? c3.userAgentData : void 0, t2 = b3 ? P(X, b3) : X, u2 = c3 && c3.userAgent == p2;
            return this.getBrowser = function() {
              var a3, b4 = {};
              return b4[k] = void 0, b4[n] = void 0, U.call(b4, p2, t2.browser), b4[i] = typeof (a3 = b4[n]) === h ? a3.replace(/[^\d\.]/g, "").split(".")[0] : void 0, u2 && c3 && c3.brave && typeof c3.brave.isBrave == e2 && (b4[k] = "Brave"), b4;
            }, this.getCPU = function() {
              var a3 = {};
              return a3[o] = void 0, U.call(a3, p2, t2.cpu), a3;
            }, this.getDevice = function() {
              var a3 = {};
              return a3[m] = void 0, a3[j] = void 0, a3[l] = void 0, U.call(a3, p2, t2.device), u2 && !a3[l] && s2 && s2.mobile && (a3[l] = q), u2 && "Macintosh" == a3[j] && c3 && typeof c3.standalone !== f2 && c3.maxTouchPoints && c3.maxTouchPoints > 2 && (a3[j] = "iPad", a3[l] = r), a3;
            }, this.getEngine = function() {
              var a3 = {};
              return a3[k] = void 0, a3[n] = void 0, U.call(a3, p2, t2.engine), a3;
            }, this.getOS = function() {
              var a3 = {};
              return a3[k] = void 0, a3[n] = void 0, U.call(a3, p2, t2.os), u2 && !a3[k] && s2 && "Unknown" != s2.platform && (a3[k] = s2.platform.replace(/chrome os/i, N).replace(/macos/i, O)), a3;
            }, this.getResult = function() {
              return { ua: this.getUA(), browser: this.getBrowser(), engine: this.getEngine(), os: this.getOS(), device: this.getDevice(), cpu: this.getCPU() };
            }, this.getUA = function() {
              return p2;
            }, this.setUA = function(a3) {
              return p2 = typeof a3 === h && a3.length > 350 ? T(a3, 350) : a3, this;
            }, this.setUA(p2), this;
          };
          if (Y.VERSION = "1.0.35", Y.BROWSER = Q([k, n, i]), Y.CPU = Q([o]), Y.DEVICE = Q([j, m, l, p, q, s, r, t, u]), Y.ENGINE = Y.OS = Q([k, n]), typeof c2 !== f2) b2.exports && (c2 = b2.exports = Y), c2.UAParser = Y;
          else if (typeof define === e2 && define.amd) a.r, void 0 !== Y && a.v(Y);
          else typeof d2 !== f2 && (d2.UAParser = Y);
          var Z = typeof d2 !== f2 && (d2.jQuery || d2.Zepto);
          if (Z && !Z.ua) {
            var $ = new Y();
            Z.ua = $.getResult(), Z.ua.get = function() {
              return $.getUA();
            }, Z.ua.set = function(a2) {
              $.setUA(a2);
              var b3 = $.getResult();
              for (var c3 in b3) Z.ua[c3] = b3[c3];
            };
          }
        })(this);
      } }, e = {};
      function f(a2) {
        var b2 = e[a2];
        if (void 0 !== b2) return b2.exports;
        var c2 = e[a2] = { exports: {} }, g = true;
        try {
          d[a2].call(c2.exports, c2, c2.exports, f), g = false;
        } finally {
          g && delete e[a2];
        }
        return c2.exports;
      }
      f.ab = "/ROOT/node_modules/next/dist/compiled/ua-parser-js/", b.exports = f(943);
    }, 74398, (a, b, c) => {
    }, 68886, (a, b, c) => {
      b.exports = a.r(54846);
    }, 33445, (a, b, c) => {
      b.exports = { name: "next", version: "16.5.1", description: "The React Framework", main: "./dist/server/next.js", license: "MIT", repository: { type: "git", url: "vercel/next.js" }, bugs: "https://github.com/vercel/next.js/issues", homepage: "https://nextjs.org", types: "index.d.ts", files: ["AGENTS.md", "analyze", "dist", "app.js", "app.d.ts", "babel.js", "babel.d.ts", "client.js", "client.d.ts", "compat", "cache.js", "cache.d.ts", "constants.js", "constants.d.ts", "document.js", "document.d.ts", "dynamic.js", "dynamic.d.ts", "error.js", "error.d.ts", "future", "legacy", "script.js", "script.d.ts", "server.js", "server.d.ts", "head.js", "head.d.ts", "image.js", "image.d.ts", "link.js", "link.d.ts", "offline.js", "offline.d.ts", "form.js", "form.d.ts", "router.js", "router.d.ts", "jest.js", "jest.d.ts", "og.js", "og.d.ts", "root-params.js", "root-params.d.ts", "types.d.ts", "types.js", "index.d.ts", "types/global.d.ts", "types/compiled.d.ts", "image-types/global.d.ts", "navigation-types/navigation.d.ts", "navigation-types/compat/navigation.d.ts", "font", "go", "navigation.js", "navigation.d.ts", "headers.js", "headers.d.ts", "navigation-types", "web-vitals.js", "web-vitals.d.ts", "experimental/image-optimizer-transform.js", "experimental/image-optimizer-transform.d.ts", "experimental/testing/server.js", "experimental/testing/server.d.ts", "experimental/testmode/playwright.js", "experimental/testmode/playwright.d.ts", "experimental/testmode/playwright/msw.js", "experimental/testmode/playwright/msw.d.ts", "experimental/testmode/proxy.js", "experimental/testmode/proxy.d.ts"], bin: { next: "./dist/bin/next" }, dependencies: { "@next/env": "16.5.1", "@next/safe-image-optimization": "0.0.5", "@swc/helpers": "0.5.24", "baseline-browser-mapping": "^2.9.19", "caniuse-lite": "^1.0.30001579", postcss: "8.5.23", "styled-jsx": "5.1.6" }, peerDependencies: { "@opentelemetry/api": "^1.1.0", "@playwright/test": "^1.51.1", "babel-plugin-react-compiler": "*", react: "^18.2.0 || 19.0.0-rc-de68d2f4-20241204 || ^19.0.0", "react-dom": "^18.2.0 || 19.0.0-rc-de68d2f4-20241204 || ^19.0.0", sass: "^1.3.0" }, peerDependenciesMeta: { "babel-plugin-react-compiler": { optional: true }, sass: { optional: true }, "@opentelemetry/api": { optional: true }, "@playwright/test": { optional: true } }, optionalDependencies: { sharp: "^0.35.6", "@next/swc-darwin-arm64": "16.5.1", "@next/swc-darwin-x64": "16.5.1", "@next/swc-linux-arm64-gnu": "16.5.1", "@next/swc-linux-arm64-musl": "16.5.1", "@next/swc-linux-x64-gnu": "16.5.1", "@next/swc-linux-x64-musl": "16.5.1", "@next/swc-win32-arm64-msvc": "16.5.1", "@next/swc-win32-x64-msvc": "16.5.1" }, keywords: ["react", "framework", "nextjs", "web", "server", "node", "front-end", "backend", "cli", "vercel"], engines: { node: ">=20.9.0" } };
    }]);
  }
});

// .next/server/edge/chunks/node_modules_next_dist_0gk0j_il2l4ah._.js
var require_node_modules_next_dist_0gk0j_il2l4ah = __commonJS({
  ".next/server/edge/chunks/node_modules_next_dist_0gk0j_il2l4ah._.js"() {
    "use strict";
    (() => {
      "use strict";
      (globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["chunks/node_modules_next_dist_0gk0j_il2l4ah._.js", 28042, (a, b, c) => {
        var d = Object.defineProperty, e = Object.getOwnPropertyDescriptor, f = Object.getOwnPropertyNames, g = Object.prototype.hasOwnProperty, h = {}, i = { RequestCookies: () => p, ResponseCookies: () => q, parseCookie: () => l, parseSetCookie: () => m, stringifyCookie: () => k };
        for (var j in i) d(h, j, { get: i[j], enumerable: true });
        function k(a2) {
          var b2;
          let c2 = ["path" in a2 && a2.path && `Path=${a2.path}`, "expires" in a2 && (a2.expires || 0 === a2.expires) && `Expires=${("number" == typeof a2.expires ? new Date(a2.expires) : a2.expires).toUTCString()}`, "maxAge" in a2 && "number" == typeof a2.maxAge && `Max-Age=${a2.maxAge}`, "domain" in a2 && a2.domain && `Domain=${a2.domain}`, "secure" in a2 && a2.secure && "Secure", "httpOnly" in a2 && a2.httpOnly && "HttpOnly", "sameSite" in a2 && a2.sameSite && `SameSite=${a2.sameSite}`, "partitioned" in a2 && a2.partitioned && "Partitioned", "priority" in a2 && a2.priority && `Priority=${a2.priority}`].filter(Boolean), d2 = `${a2.name}=${encodeURIComponent(null != (b2 = a2.value) ? b2 : "")}`;
          return 0 === c2.length ? d2 : `${d2}; ${c2.join("; ")}`;
        }
        function l(a2) {
          let b2 = /* @__PURE__ */ new Map();
          for (let c2 of a2.split(/; */)) {
            if (!c2) continue;
            let a3 = c2.indexOf("=");
            if (-1 === a3) {
              b2.set(c2, "true");
              continue;
            }
            let [d2, e2] = [c2.slice(0, a3), c2.slice(a3 + 1)];
            try {
              b2.set(d2, decodeURIComponent(null != e2 ? e2 : "true"));
            } catch {
            }
          }
          return b2;
        }
        function m(a2) {
          if (!a2) return;
          let [[b2, c2], ...d2] = l(a2), { domain: e2, expires: f2, httponly: g2, maxage: h2, path: i2, samesite: j2, secure: k2, partitioned: m2, priority: p2 } = Object.fromEntries(d2.map(([a3, b3]) => [a3.toLowerCase().replace(/-/g, ""), b3]));
          {
            var q2, r, s = { name: b2, value: decodeURIComponent(c2), domain: e2, ...f2 && { expires: new Date(f2) }, ...g2 && { httpOnly: true }, ..."string" == typeof h2 && { maxAge: Number(h2) }, path: i2, ...j2 && { sameSite: n.includes(q2 = (q2 = j2).toLowerCase()) ? q2 : void 0 }, ...k2 && { secure: true }, ...p2 && { priority: o.includes(r = (r = p2).toLowerCase()) ? r : void 0 }, ...m2 && { partitioned: true } };
            let a3 = {};
            for (let b3 in s) s[b3] && (a3[b3] = s[b3]);
            return a3;
          }
        }
        b.exports = ((a2, b2, c2) => {
          if (b2 && "object" == typeof b2 || "function" == typeof b2) for (let h2 of f(b2)) g.call(a2, h2) || void 0 === h2 || d(a2, h2, { get: () => b2[h2], enumerable: !(c2 = e(b2, h2)) || c2.enumerable });
          return a2;
        })(d({}, "__esModule", { value: true }), h);
        var n = ["strict", "lax", "none"], o = ["low", "medium", "high"], p = class {
          constructor(a2) {
            this._parsed = /* @__PURE__ */ new Map(), this._headers = a2;
            let b2 = a2.get("cookie");
            if (b2) for (let [a3, c2] of l(b2)) this._parsed.set(a3, { name: a3, value: c2 });
          }
          [Symbol.iterator]() {
            return this._parsed[Symbol.iterator]();
          }
          get size() {
            return this._parsed.size;
          }
          get(...a2) {
            let b2 = "string" == typeof a2[0] ? a2[0] : a2[0].name;
            return this._parsed.get(b2);
          }
          getAll(...a2) {
            var b2;
            let c2 = Array.from(this._parsed);
            if (!a2.length) return c2.map(([a3, b3]) => b3);
            let d2 = "string" == typeof a2[0] ? a2[0] : null == (b2 = a2[0]) ? void 0 : b2.name;
            return c2.filter(([a3]) => a3 === d2).map(([a3, b3]) => b3);
          }
          has(a2) {
            return this._parsed.has(a2);
          }
          set(...a2) {
            let [b2, c2] = 1 === a2.length ? [a2[0].name, a2[0].value] : a2, d2 = this._parsed;
            return d2.set(b2, { name: b2, value: c2 }), this._headers.set("cookie", Array.from(d2).map(([a3, b3]) => k(b3)).join("; ")), this;
          }
          delete(a2) {
            let b2 = this._parsed, c2 = Array.isArray(a2) ? a2.map((a3) => b2.delete(a3)) : b2.delete(a2);
            return this._headers.set("cookie", Array.from(b2).map(([a3, b3]) => k(b3)).join("; ")), c2;
          }
          clear() {
            return this.delete(Array.from(this._parsed.keys())), this;
          }
          [/* @__PURE__ */ Symbol.for("edge-runtime.inspect.custom")]() {
            return `RequestCookies ${JSON.stringify(Object.fromEntries(this._parsed))}`;
          }
          toString() {
            return [...this._parsed.values()].map((a2) => `${a2.name}=${encodeURIComponent(a2.value)}`).join("; ");
          }
        }, q = class {
          constructor(a2) {
            var b2, c2, d2;
            this._parsed = /* @__PURE__ */ new Map(), this._headers = a2;
            let e2 = null != (d2 = null != (c2 = null == (b2 = a2.getSetCookie) ? void 0 : b2.call(a2)) ? c2 : a2.get("set-cookie")) ? d2 : [];
            for (let a3 of Array.isArray(e2) ? e2 : (function(a4) {
              if (!a4) return [];
              var b3, c3, d3, e3, f2, g2 = [], h2 = 0;
              function i2() {
                for (; h2 < a4.length && /\s/.test(a4.charAt(h2)); ) h2 += 1;
                return h2 < a4.length;
              }
              for (; h2 < a4.length; ) {
                for (b3 = h2, f2 = false; i2(); ) if ("," === (c3 = a4.charAt(h2))) {
                  for (d3 = h2, h2 += 1, i2(), e3 = h2; h2 < a4.length && "=" !== (c3 = a4.charAt(h2)) && ";" !== c3 && "," !== c3; ) h2 += 1;
                  h2 < a4.length && "=" === a4.charAt(h2) ? (f2 = true, h2 = e3, g2.push(a4.substring(b3, d3)), b3 = h2) : h2 = d3 + 1;
                } else h2 += 1;
                (!f2 || h2 >= a4.length) && g2.push(a4.substring(b3, a4.length));
              }
              return g2;
            })(e2)) {
              let b3 = m(a3);
              b3 && this._parsed.set(b3.name, b3);
            }
          }
          get(...a2) {
            let b2 = "string" == typeof a2[0] ? a2[0] : a2[0].name;
            return this._parsed.get(b2);
          }
          getAll(...a2) {
            var b2;
            let c2 = Array.from(this._parsed.values());
            if (!a2.length) return c2;
            let d2 = "string" == typeof a2[0] ? a2[0] : null == (b2 = a2[0]) ? void 0 : b2.name;
            return c2.filter((a3) => a3.name === d2);
          }
          has(a2) {
            return this._parsed.has(a2);
          }
          set(...a2) {
            let [b2, c2, d2] = 1 === a2.length ? [a2[0].name, a2[0].value, a2[0]] : a2, e2 = this._parsed;
            return e2.set(b2, (function(a3 = { name: "", value: "" }) {
              return "number" == typeof a3.expires && (a3.expires = new Date(a3.expires)), a3.maxAge && (a3.expires = new Date(Date.now() + 1e3 * a3.maxAge)), (null === a3.path || void 0 === a3.path) && (a3.path = "/"), a3;
            })({ name: b2, value: c2, ...d2 })), (function(a3, b3) {
              for (let [, c3] of (b3.delete("set-cookie"), a3)) {
                let a4 = k(c3);
                b3.append("set-cookie", a4);
              }
            })(e2, this._headers), this;
          }
          delete(...a2) {
            let [b2, c2] = "string" == typeof a2[0] ? [a2[0]] : [a2[0].name, a2[0]];
            return this.set({ ...c2, name: b2, value: "", expires: /* @__PURE__ */ new Date(0) });
          }
          [/* @__PURE__ */ Symbol.for("edge-runtime.inspect.custom")]() {
            return `ResponseCookies ${JSON.stringify(Object.fromEntries(this._parsed))}`;
          }
          toString() {
            return [...this._parsed.values()].map(k).join("; ");
          }
        };
      }, 7583, (a) => {
        var b = a.i(51247);
        a.s(["f", () => b.f]);
      }, 92999, 51247, (a) => {
        let b = (0, a.i(90044).H)("action-async-storage");
        a.s(["f", 0, b], 51247), a.s([], 92999);
      }, 44789, 69487, (a) => {
        let b = (0, a.i(90044).H)("after-task-async-storage");
        a.s([], 44789), a.s(["f", 0, b], 69487);
      }, 63072, 18368, (a) => {
        class b extends Error {
          constructor(a2) {
            super(`Dynamic server usage: ${a2}`), this.description = a2, this.digest = "DYNAMIC_SERVER_USAGE";
          }
        }
        function c(a2) {
          let b2 = Error(a2);
          return b2.digest = "NEXT_PRERENDER_INTERRUPTED", b2;
        }
        a.s(["f", 0, b], 18368), a.i(53835), a.s(["L", 0, function(a2, c2, d) {
          let e = new b(`Route ${c2.route} couldn't be rendered statically because it used \`${a2}\`. See more info here: https://nextjs.org/docs/messages/dynamic-server-error`);
          throw d.revalidate = 0, c2.dynamicUsageDescription = a2, c2.dynamicUsageStack = e.stack, e;
        }, "P", 0, function(a2, b2, d, e) {
          if (false === e.controller.signal.aborted) {
            let f, g;
            f = c(`Route ${a2} needs to bail out of prerendering at this point because it used ${b2}.`), e.controller.abort(f), (g = e.dynamicTracking) && g.dynamicAccesses.push({ stack: g.isDebugDynamicAccesses ? Error().stack : void 0, expression: b2 });
            let h = e.dynamicTracking;
            h && null === h.syncDynamicErrorWithStack && (h.syncDynamicErrorWithStack = d);
          }
          throw c(`Route ${a2} needs to bail out of prerendering at this point because it used ${b2}.`);
        }, "l", 0, function(a2) {
          switch (a2.type) {
            case "cache":
            case "unstable-cache":
            case "private-cache":
              return;
          }
        }], 63072);
      }, 53201, (a) => {
        var b, c, d = ((b = {})[b.None = 0] = "None", b[b.Shell = 1] = "Shell", b[b.Prefetch = 2] = "Prefetch", b[b.Navigation = 3] = "Navigation", b), e = ((c = e || {})[c.LessConstrained = 1] = "LessConstrained", c[c.Compatible = 2] = "Compatible", c[c.MoreConstrained = 3] = "MoreConstrained", c[c.Incompatible = 4] = "Incompatible", c);
        a.s(["f", 0, d]);
      }, 82453, (a) => {
        var b = a.i(9939);
        a.s(["f", () => b.f]);
      }, 51564, (a) => {
        var b, c = a.i(25753), d = a.i(53201);
        a.i(93627);
        var e = ((b = {})[b.Before = 1] = "Before", b[b.ShellStatic = 10] = "ShellStatic", b[b.PrefetchStatic_prefetchApi = 11] = "PrefetchStatic_prefetchApi", b[b.PrefetchStatic = 12] = "PrefetchStatic", b[b.NavigationStatic = 13] = "NavigationStatic", b[b.ShellRuntime = 20] = "ShellRuntime", b[b.PrefetchRuntime_prefetchApi = 21] = "PrefetchRuntime_prefetchApi", b[b.PrefetchRuntime = 22] = "PrefetchRuntime", b[b.NavigationRuntime = 23] = "NavigationRuntime", b[b.Dynamic = 30] = "Dynamic", b[b.Abandoned = 40] = "Abandoned", b);
        a.i(7754);
        var f = a.i(90460);
        a.i(53835);
        class g extends Error {
          constructor(a2, b2) {
            super(`During prerendering, ${b2} rejects when the prerender is complete. Typically these errors are handled by React but if you move ${b2} to a different context by using \`setTimeout\`, \`after\`, or similar functions you may observe this error and you should handle it in that context. This occurred at route "${a2}".`), this.route = a2, this.expression = b2, this.digest = "HANGING_PROMISE_REJECTION";
          }
        }
        let h = /* @__PURE__ */ new WeakMap();
        function i(a2, b2) {
          !(function(a3, b3) {
            if ("prerender" === a3.type) {
              let f2, { prerenderDataTracking: g2, stagedRendering: h2, controller: i2 } = a3;
              if (!g2 || !h2 || i2.signal.aborted) return;
              let { currentStage: n2 } = h2;
              switch (n2) {
                case e.ShellStatic:
                case e.PrefetchStatic:
                case e.NavigationStatic:
                  f2 = n2;
                  break;
                case e.Before:
                case e.PrefetchStatic_prefetchApi:
                case e.ShellRuntime:
                case e.PrefetchRuntime_prefetchApi:
                case e.PrefetchRuntime:
                case e.NavigationRuntime:
                case e.Dynamic:
                case e.Abandoned:
                  console.error(new c.f(`Unexpected trackRuntimeDataAccessed in the ${e[n2]} stage.`));
                  return;
              }
              let o2 = a3.ensureStaticLevel ?? d.f.None;
              {
                let a4 = j(f2, o2);
                null !== a4 && (null == m || m(b3, a4), k(g2, a4), l(g2, h2, a4));
              }
            }
          })(a2, b2);
        }
        function j(a2, b2) {
          var c2, f2;
          let g2 = (function(a3) {
            switch (a3) {
              case d.f.None:
                return e.ShellStatic;
              case d.f.Shell:
                return e.PrefetchStatic;
              case d.f.Prefetch:
                return e.NavigationStatic;
              case d.f.Navigation:
                return null;
            }
          })(b2);
          return null === g2 ? null : (c2 = a2) < (f2 = g2) ? f2 : c2;
        }
        function k(a2, b2) {
          b2 <= e.ShellStatic && (a2.shouldAttemptStaticShell = false), b2 <= e.PrefetchStatic && (a2.shouldAttemptStaticPrefetch = false), b2 <= e.NavigationStatic && (a2.shouldAttemptStaticNavigation = false);
        }
        function l(a2, b2, c2) {
          let { runtimeDataAccessed: d2 } = a2;
          b2.currentStage >= c2 ? d2.resolve(true) : b2.onStage(c2, d2.resolve.bind(null, true));
        }
        let m = process.env.NEXT_PRIVATE_DEBUG_RUNTIME_DATA ? (a2, b2) => {
          let c2, { route: d2 } = f.f.getStore();
          switch (b2) {
            case e.ShellStatic:
              c2 = "shell";
              break;
            case e.PrefetchStatic:
              c2 = "prefetch";
              break;
            case e.NavigationStatic:
              c2 = "navigation";
          }
          console.log(`Route '${d2}': deopting to a runtime ${c2} because it used ${a2}`);
        } : void 0, n = process.env.NEXT_PRIVATE_DEBUG_RUNTIME_DATA ? () => {
          let { route: a2 } = f.f.getStore();
          console.log(`Route '${a2}': marking upgradeable fallback as runtime prefetchable`);
        } : void 0;
        function o() {
        }
        class p extends Promise {
          #a;
          static get [Symbol.species]() {
            return Promise;
          }
          static from(a2, b2) {
            let c2 = new p(a2.then.bind(a2));
            return c2.#a = b2, Promise.prototype.then.call(c2, void 0, o), c2;
          }
          then(a2, b2) {
            let c2 = this.#a;
            if (c2) try {
              c2();
            } catch (a3) {
              console.error(a3);
            }
            return Promise.prototype.then.call(this, a2, b2);
          }
          constructor(...a2) {
            super(...a2), this.#a = null;
          }
        }
        let q = { sessionData: e.ShellRuntime, staticUrlData: { prefetchApi: { static: e.PrefetchStatic_prefetchApi, runtime: e.PrefetchRuntime_prefetchApi }, static: e.PrefetchStatic, runtime: e.PrefetchRuntime }, runtimeUrlData: e.PrefetchRuntime };
        a.s(["I", 0, function(a2, b2, c2, d2) {
          var e2, f2;
          return e2 = (function(a3, b3) {
            if (a3.aborted) return Promise.reject(b3);
            {
              let c3 = new Promise((c4, d3) => {
                let e3 = d3.bind(null, b3), f3 = h.get(a3);
                if (f3) f3.push(e3);
                else {
                  let b4 = [e3];
                  h.set(a3, b4), a3.addEventListener("abort", () => {
                    for (let a4 = 0; a4 < b4.length; a4++) b4[a4]();
                  }, { once: true });
                }
              });
              return c3.catch(o), c3;
            }
          })(a2, new g(b2, c2)), f2 = i.bind(null, d2, c2), p.from(e2, f2);
        }, "Y", 0, q, "Z", 0, function(a2) {
          return a2;
        }, "n", 0, function(a2, b2, c2) {
          return b2.stagedRendering ? b2.stagedRendering.delayUntilStage(c2, void 0, a2) : new Promise((b3) => {
            setTimeout(() => {
              b3(a2);
            }, 0);
          });
        }], 51564);
      }, 87020, (a) => {
        a.i(92999);
        var b = a.i(7583);
        a.i(44789);
        var c = a.i(69487);
        a.s(["f", 0, function(a2) {
          switch (a2.phase) {
            case "action":
            case "render":
              return true;
            case "after": {
              let a3 = b.f.getStore();
              if (a3 && (a3.isAppRoute || a3.isAction)) return true;
              let d = c.f.getStore();
              if (d) return "action" === d.rootTaskSpawnPhase;
              return false;
            }
          }
        }]);
      }, 48047, (a) => {
        var b = a.i(17536);
        class c extends Error {
          constructor() {
            super("Headers cannot be modified. Read more: https://nextjs.org/docs/app/api-reference/functions/headers");
          }
          static callable() {
            throw new c();
          }
        }
        class d extends Headers {
          constructor(a2) {
            super(), this.headers = new Proxy(a2, { get(c2, d2, e) {
              if ("symbol" == typeof d2) return b.f.get(c2, d2, e);
              let f = d2.toLowerCase(), g = Object.keys(a2).find((a3) => a3.toLowerCase() === f);
              if (void 0 !== g) return b.f.get(c2, g, e);
            }, set(c2, d2, e, f) {
              if ("symbol" == typeof d2) return b.f.set(c2, d2, e, f);
              let g = d2.toLowerCase(), h = Object.keys(a2).find((a3) => a3.toLowerCase() === g);
              return b.f.set(c2, h ?? d2, e, f);
            }, has(c2, d2) {
              if ("symbol" == typeof d2) return b.f.has(c2, d2);
              let e = d2.toLowerCase(), f = Object.keys(a2).find((a3) => a3.toLowerCase() === e);
              return void 0 !== f && b.f.has(c2, f);
            }, deleteProperty(c2, d2) {
              if ("symbol" == typeof d2) return b.f.deleteProperty(c2, d2);
              let e = d2.toLowerCase(), f = Object.keys(a2).find((a3) => a3.toLowerCase() === e);
              return void 0 === f || b.f.deleteProperty(c2, f);
            } });
          }
          static seal(a2, d2) {
            let e, f = d2 && d2.size > 0 ? (a3) => d2.has(a3.toLowerCase()) : null, g = new Proxy(a2, { get(a3, d3, f2) {
              switch (d3) {
                case "append":
                case "delete":
                case "set":
                  return c.callable;
                case Symbol.iterator:
                  return e[Symbol.iterator];
                case "get":
                case "has":
                case "getSetCookie":
                case "keys":
                case "values":
                case "entries":
                case "forEach":
                  return e[d3];
                default:
                  return b.f.get(a3, d3, f2);
              }
            } });
            return e = f ? /* @__PURE__ */ (function(a3, b2, c2) {
              function* d3() {
                for (let b3 of a3.entries()) c2(b3[0]) || (yield b3);
              }
              return { entries: d3, [Symbol.iterator]: d3, get: (b3) => c2(b3) ? null : a3.get(b3), has: (b3) => !c2(b3) && a3.has(b3), getSetCookie: () => c2("set-cookie") ? [] : a3.getSetCookie(), *keys() {
                for (let b3 of a3.keys()) c2(b3) || (yield b3);
              }, *values() {
                for (let [, a4] of d3()) yield a4;
              }, forEach(a4, c3) {
                for (let [e2, f2] of d3()) a4.call(c3, f2, e2, b2);
              } };
            })(a2, g, f) : { get: a2.get.bind(a2), has: a2.has.bind(a2), getSetCookie: a2.getSetCookie.bind(a2), keys: a2.keys.bind(a2), values: a2.values.bind(a2), entries: a2.entries.bind(a2), [Symbol.iterator]: a2[Symbol.iterator].bind(a2), forEach(b2, c2) {
              for (let [d3, e2] of a2.entries()) b2.call(c2, e2, d3, g);
            } }, g;
          }
          static fresh(a2) {
            return new Proxy(a2, { get: (a3, c2, d2) => b.f.get(a3, c2, d2) });
          }
          merge(a2) {
            return Array.isArray(a2) ? a2.join(", ") : a2;
          }
          static from(a2) {
            return a2 instanceof Headers ? a2 : new d(a2);
          }
          append(a2, b2) {
            let c2 = this.headers[a2];
            "string" == typeof c2 ? this.headers[a2] = [c2, b2] : Array.isArray(c2) ? c2.push(b2) : this.headers[a2] = b2;
          }
          delete(a2) {
            delete this.headers[a2];
          }
          get(a2) {
            let b2 = this.headers[a2];
            return void 0 !== b2 ? this.merge(b2) : null;
          }
          has(a2) {
            return void 0 !== this.headers[a2];
          }
          set(a2, b2) {
            this.headers[a2] = b2;
          }
          forEach(a2, b2) {
            for (let [c2, d2] of this.entries()) a2.call(b2, d2, c2, this);
          }
          *entries() {
            for (let a2 of Object.keys(this.headers)) {
              let b2 = a2.toLowerCase(), c2 = this.get(b2);
              yield [b2, c2];
            }
          }
          *keys() {
            for (let a2 of Object.keys(this.headers)) {
              let b2 = a2.toLowerCase();
              yield b2;
            }
          }
          *values() {
            for (let a2 of Object.keys(this.headers)) {
              let b2 = this.get(a2);
              yield b2;
            }
          }
          [Symbol.iterator]() {
            return this.entries();
          }
        }
        a.s(["f", 0, d]);
      }, 53065, 90044, 7754, 90460, 9939, 53835, (a) => {
        a.i(65664);
        var b = a.i(28042), c = a.i(17536);
        let d = Error("Invariant: AsyncLocalStorage accessed in runtime where it is not available");
        class e {
          disable() {
            throw d;
          }
          getStore() {
          }
          run() {
            throw d;
          }
          exit() {
            throw d;
          }
          enterWith() {
            throw d;
          }
          static bind(a2) {
            return a2;
          }
        }
        let f = "u" > typeof globalThis && globalThis.AsyncLocalStorage;
        function g(a2) {
          let b2 = /* @__PURE__ */ Symbol.for(`@next/${a2}@16.5.1`), c2 = globalThis;
          return c2[b2] ??= f ? new f() : new e();
        }
        a.s(["H", 0, g, "O", 0, function() {
          return f ? f.snapshot() : function(a2, ...b2) {
            return a2(...b2);
          };
        }, "e", 0, function(a2) {
          return f ? f.bind(a2) : e.bind(a2);
        }], 90044);
        let h = g("work-async-storage");
        a.s([], 7754), a.s(["f", 0, h], 90460);
        class i extends Error {
          constructor() {
            super("Cookies can only be modified in a Server Action or Route Handler. Read more: https://nextjs.org/docs/app/api-reference/functions/cookies#options");
          }
          static callable() {
            throw new i();
          }
        }
        let j = /* @__PURE__ */ Symbol.for("next.mutated.cookies");
        function k(a2, b2) {
          if ("action" !== a2.phase) throw new i();
        }
        a.s(["H", 0, function(a2) {
          let b2 = new Proxy(a2.mutableCookies, { get(d2, e2, f2) {
            switch (e2) {
              case "delete":
                return function(...c2) {
                  return k(a2, "cookies().delete"), d2.delete(...c2), b2;
                };
              case "set":
                return function(...c2) {
                  return k(a2, "cookies().set"), d2.set(...c2), b2;
                };
              default:
                return c.f.get(d2, e2, f2);
            }
          } });
          return b2;
        }, "M", 0, class {
          static wrap(a2, d2) {
            let e2 = new b.ResponseCookies(new Headers());
            for (let b2 of a2.getAll()) e2.set(b2);
            let f2 = [], g2 = /* @__PURE__ */ new Set(), i2 = () => {
              let a3 = h.getStore();
              if (a3 && (a3.pathWasRevalidated = 1), f2 = e2.getAll().filter((a4) => g2.has(a4.name)), d2) {
                let a4 = [];
                for (let c2 of f2) {
                  let d3 = new b.ResponseCookies(new Headers());
                  d3.set(c2), a4.push(d3.toString());
                }
                d2(a4);
              }
            }, k2 = new Proxy(e2, { get(a3, b2, d3) {
              switch (b2) {
                case j:
                  return f2;
                case "delete":
                  return function(...b3) {
                    g2.add("string" == typeof b3[0] ? b3[0] : b3[0].name);
                    try {
                      return a3.delete(...b3), k2;
                    } finally {
                      i2();
                    }
                  };
                case "set":
                  return function(...b3) {
                    g2.add("string" == typeof b3[0] ? b3[0] : b3[0].name);
                    try {
                      return a3.set(...b3), k2;
                    } finally {
                      i2();
                    }
                  };
                default:
                  return c.f.get(a3, b2, d3);
              }
            } });
            return k2;
          }
        }, "Z", 0, class {
          static seal(a2) {
            return new Proxy(a2, { get(a3, b2, d2) {
              switch (b2) {
                case "clear":
                case "delete":
                case "set":
                  return i.callable;
                default:
                  return c.f.get(a3, b2, d2);
              }
            } });
          }
          static fresh(a2) {
            return new Proxy(a2, { get: (a3, b2, d2) => c.f.get(a3, b2, d2) });
          }
        }], 53065);
        let l = g("work-unit-async-storage");
        a.s(["f", 0, l], 9939), a.s(["O", 0, function(a2) {
          switch (a2.type) {
            case "request":
            case "prerender":
            case "prerender-runtime":
            case "prerender-client":
            case "validation-client":
              return a2.resumeDataCache;
            case "cache":
            case "private-cache":
            case "unstable-cache":
            case "prerender-legacy":
            case "build-time-generator":
              return null;
            default:
              return a2;
          }
        }, "R", 0, function(a2) {
          throw Error(`\`${a2}\` was called outside a request scope. Read more: https://nextjs.org/docs/messages/next-dynamic-api-wrong-context`);
        }], 53835);
      }, 65664, 17536, (a) => {
        a.i(28042), a.s([], 65664), a.s(["f", 0, class {
          static get(a2, b, c) {
            let d = Reflect.get(a2, b, c);
            return "function" == typeof d ? d.bind(a2) : d;
          }
          static set(a2, b, c, d) {
            return Reflect.set(a2, b, c, d);
          }
          static has(a2, b) {
            return Reflect.has(a2, b);
          }
          static deleteProperty(a2, b) {
            return Reflect.deleteProperty(a2, b);
          }
        }], 17536);
      }, 25753, (a) => {
        a.s(["f", 0, class extends Error {
          constructor(a2, b) {
            super(`Invariant: ${a2.endsWith(".") ? a2 : a2 + "."} This is a bug in Next.js.`, b), this.name = "InvariantError";
          }
        }]);
      }, 93627, (a) => {
        a.s(["f", 0, function() {
          let a2, b, c = new Promise((c2, d) => {
            a2 = c2, b = d;
          });
          return { resolve: a2, reject: b, promise: c };
        }]);
      }]);
    })();
  }
});

// .next/server/edge/chunks/turbopack-node_modules_next_dist_esm_build_templates_edge-wrapper_0do9vfx5v1p_x.js
var require_turbopack_node_modules_next_dist_esm_build_templates_edge_wrapper_0do9vfx5v1p_x = __commonJS({
  ".next/server/edge/chunks/turbopack-node_modules_next_dist_esm_build_templates_edge-wrapper_0do9vfx5v1p_x.js"() {
    "use strict";
    (globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["chunks/turbopack-node_modules_next_dist_esm_build_templates_edge-wrapper_0do9vfx5v1p_x.js", { otherChunks: ["chunks/[root-of-the-server]__1kj1os2nv3z5v._.js", "chunks/[root-of-the-server]__0av7oxxqbb51i._.js", "chunks/node_modules_next_dist_0gk0j_il2l4ah._.js"], runtimeModuleIds: [35825] }]), (() => {
      let e;
      var t, r = globalThis.TURBOPACK;
      if (void 0 === r) r = [];
      else if (!Array.isArray(r)) return;
      var n = ((t = n || {})[t.Runtime = 0] = "Runtime", t[t.Parent = 1] = "Parent", t[t.Update = 2] = "Update", t);
      let o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new WeakMap();
      function i(e2, t2) {
        this.m = e2, this.e = t2;
      }
      let u = i.prototype;
      u.M = o;
      let a = Object.prototype.hasOwnProperty, s = "u" > typeof Symbol && Symbol.toStringTag;
      function f(e2, t2, r2) {
        a.call(e2, t2) || Object.defineProperty(e2, t2, r2);
      }
      function c(e2, t2) {
        let r2 = e2.get(t2);
        if (r2?.error) throw r2.error;
        return r2;
      }
      function d(e2, t2) {
        let r2 = e2.get(t2);
        return void 0 === r2 && (r2 = p(t2), e2.set(t2, r2)), r2;
      }
      function p(e2) {
        return { exports: {}, error: void 0, id: e2, namespaceObject: void 0 };
      }
      function h(e2, t2, r2) {
        f(e2, "__esModule", { value: true }), s && f(e2, s, { value: "Module" });
        let n2 = 0;
        for (; n2 < t2.length; ) {
          let r3 = t2[n2++], o2 = t2[n2++];
          if ("number" == typeof o2) if (0 === o2) f(e2, r3, { value: t2[n2++], enumerable: true, writable: false });
          else throw Error(`unexpected tag: ${o2}`);
          else "function" == typeof t2[n2] ? f(e2, r3, { get: o2, set: t2[n2++], enumerable: true }) : f(e2, r3, { get: o2, enumerable: true });
        }
        r2 || Object.seal(e2);
      }
      function m(e2, t2, r2) {
        let n2, o2;
        null != t2 ? o2 = (n2 = d(this.c, t2)).exports : (n2 = this.m, o2 = this.e), n2.namespaceObject = o2, h(o2, e2, r2);
      }
      function g(e2, t2, r2, n2) {
        let o2 = Reflect.getOwnPropertyDescriptor(r2, n2);
        if (o2) {
          if ("value" in o2) return void e2.push(t2, 0, o2.value);
          if (o2.get) return void e2.push(t2, o2.get);
        }
        e2.push(t2, () => r2[n2]);
      }
      function y(e2, t2) {
        (null != t2 ? d(this.c, t2) : this.m).exports = e2;
      }
      u.s = m, u.S = function(e2, t2) {
        let r2 = [], n2 = 0;
        for (; n2 < e2.length; ) {
          let t3 = e2[n2++], o2 = n2;
          for (; n2 < e2.length && 0 !== e2[n2]; ) n2++;
          let l2 = n2;
          n2++;
          let i2 = "string" == typeof t3 || "number" == typeof t3 ? v.call(this, t3) : t3;
          if (l2 - o2 == 1) {
            let t4 = e2[o2].split(",");
            for (let e3 = 0; e3 < t4.length; e3 += 2) g(r2, t4[e3], i2, t4[e3 + 1]);
          } else for (let t4 = o2; t4 < l2; t4 += 2) g(r2, e2[t4], i2, e2[t4 + 1]);
        }
        m.call(this, r2, t2);
      }, u.j = function(e2, t2) {
        let r2, n2;
        null != t2 ? n2 = (r2 = d(this.c, t2)).exports : (r2 = this.m, n2 = this.e);
        let o2 = (function(e3, t3) {
          let r3 = l.get(e3);
          if (!r3) {
            l.set(e3, r3 = []);
            let n3 = (e4) => {
              if ("default" !== e4) {
                for (let t4 of r3) if (a.call(t4, e4)) return t4;
              }
            };
            e3.exports = e3.namespaceObject = new Proxy(t3, { get(e4, t4) {
              if (a.call(e4, t4) || "default" === t4 || "__esModule" === t4) return Reflect.get(e4, t4);
              let r4 = n3(t4);
              return r4 && Reflect.get(r4, t4);
            }, set: () => false, defineProperty: () => false, deleteProperty: () => false, has: (e4, t4) => !!Reflect.has(e4, t4) || "default" !== t4 && "__esModule" !== t4 && void 0 !== n3(t4), ownKeys(e4) {
              let t4 = Reflect.ownKeys(e4);
              for (let e5 of r3) for (let r4 of Reflect.ownKeys(e5)) "default" === r4 || t4.includes(r4) || t4.push(r4);
              return t4;
            }, getOwnPropertyDescriptor(e4, t4) {
              let r4 = Reflect.getOwnPropertyDescriptor(e4, t4);
              if (r4 || "default" === t4 || "__esModule" === t4) return r4;
              let o3 = n3(t4);
              if (o3) return { enumerable: true, configurable: true, get: () => Reflect.get(o3, t4) };
            } });
          }
          return r3;
        })(r2, n2);
        "object" == typeof e2 && null !== e2 && o2.push(e2);
      }, u.v = y, u.n = function(e2, t2) {
        let r2;
        (r2 = null != t2 ? d(this.c, t2) : this.m).exports = r2.namespaceObject = e2;
      };
      let b = Object.getPrototypeOf ? (e2) => Object.getPrototypeOf(e2) : (e2) => e2.__proto__, _ = [null, b({}), b([]), b(b)];
      function w(e2, t2, r2) {
        let n2 = [], o2 = -1;
        for (let t3 = e2; ("object" == typeof t3 || "function" == typeof t3) && !_.includes(t3); t3 = b(t3)) for (let r3 of Object.getOwnPropertyNames(t3)) n2.push(r3, /* @__PURE__ */ (function(e3, t4) {
          return () => e3[t4];
        })(e2, r3)), -1 === o2 && "default" === r3 && (o2 = n2.length - 1);
        return r2 && o2 >= 0 || (o2 >= 0 ? n2.splice(o2, 1, 0, e2) : n2.push("default", 0, e2)), h(t2, n2), t2;
      }
      function O(e2) {
        return "function" == typeof e2 ? function(...t2) {
          return e2.apply(this, t2);
        } : /* @__PURE__ */ Object.create(null);
      }
      function v(e2) {
        let t2 = I(e2, this.m);
        if (t2.namespaceObject) return t2.namespaceObject;
        let r2 = t2.exports;
        return t2.namespaceObject = w(r2, O(r2), r2 && r2.__esModule);
      }
      function k(e2) {
        return (0, I(e2, this.m).exports)(v.bind(this));
      }
      function P(e2) {
        let t2 = e2.indexOf("#");
        -1 !== t2 && (e2 = e2.substring(0, t2));
        let r2 = e2.indexOf("?");
        return -1 !== r2 && (e2 = e2.substring(0, r2)), e2;
      }
      function R(e2) {
        return "string" == typeof e2 ? e2 : e2.path;
      }
      u.i = v, u.A = k, u.t = "function" == typeof __require ? __require : function() {
        throw Error("Unexpected use of runtime require");
      }, u.r = function(e2) {
        return I(e2, this.m).exports;
      }, u.f = function(e2, t2 = 0) {
        let r2 = this, n2 = this.m, o2 = {};
        for (let l3 = 0; l3 < e2.length; l3 += 2) {
          let i2, u2, a2 = e2[l3 + 1];
          "function" == typeof a2 ? i2 = u2 = a2 : (i2 = () => a2, u2 = 0 === t2 ? () => void 0 === a2 ? {} : I(a2, n2).exports : void 0 === a2 ? () => Promise.resolve({}) : 1 === t2 ? () => Promise.resolve().then(() => v.call(r2, a2)) : () => k.call(r2, a2)), o2[e2[l3]] = { id: i2, module: u2 };
        }
        function l2(e3) {
          if (e3 = P(e3), a.call(o2, e3)) return o2[e3].module();
          let t3 = Error(`Cannot find module '${e3}'`);
          throw t3.code = "MODULE_NOT_FOUND", t3;
        }
        return l2.keys = () => Object.keys(o2), l2.resolve = (e3) => {
          if (e3 = P(e3), a.call(o2, e3)) return o2[e3].id();
          let t3 = Error(`Cannot find module '${e3}'`);
          throw t3.code = "MODULE_NOT_FOUND", t3;
        }, l2.import = async (e3) => await l2(e3), l2;
      };
      let j = function(e2) {
        let t2 = new URL(e2, "x:/"), r2 = {};
        for (let e3 in t2) r2[e3] = t2[e3];
        for (let t3 in r2.href = e2, r2.pathname = e2.replace(/[?#].*/, ""), r2.origin = r2.protocol = "", r2.toString = r2.toJSON = (...t4) => e2, r2) Object.defineProperty(this, t3, { enumerable: true, configurable: true, value: r2[t3] });
      };
      function x(e2, t2) {
        throw Error(`Invariant: ${t2(e2)}`);
      }
      j.prototype = URL.prototype, u.U = j, u.z = function(e2) {
        throw Error("dynamic usage of require is not supported");
      }, u.g = globalThis;
      let C = i.prototype, U = "string" == typeof TURBOPACK_CHUNK_BASE_PATH ? TURBOPACK_CHUNK_BASE_PATH : "", M = /* @__PURE__ */ new Map(), $ = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new Map();
      function T(e2, t2, r2) {
        e2.set(t2, r2), r2.catch(() => {
          e2.get(t2) === r2 && e2.delete(t2);
        });
      }
      C.l = function(e2) {
        return (async function(e3, t2, r2) {
          let n2;
          if ("string" == typeof r2) return (function(e4, t3, r3) {
            return S(e4, t3, q(r3));
          })(e3, t2, r2);
          let l2 = r2.included || [], i2 = l2.map((e4) => !!o.has(e4) || M.get(e4));
          if (i2.length > 0 && i2.every((e4) => e4)) return void await Promise.all(i2);
          for (let o2 of (n2 = S(e3, t2, q(r2.path)), l2)) M.has(o2) || T(M, o2, n2);
          await n2;
        })(n.Parent, this.m.id, e2);
      };
      let A = Promise.resolve(void 0), K = /* @__PURE__ */ new WeakMap();
      function S(t2, r2, o2) {
        let l2 = e.loadChunkCached(t2, o2), i2 = K.get(l2);
        if (void 0 === i2) {
          let e2 = K.set.bind(K, l2, A);
          i2 = l2.then(e2).catch((e3) => {
            let l3;
            switch (t2) {
              case n.Runtime:
                l3 = `as a runtime dependency of chunk ${r2}`;
                break;
              case n.Parent:
                l3 = `from module ${r2}`;
                break;
              case n.Update:
                l3 = "from an HMR update";
                break;
              default:
                x(t2, (e4) => `Unknown source type: ${e4}`);
            }
            let i3 = Error(`Failed to load chunk ${o2} ${l3}${e3 ? `: ${e3}` : ""}`, e3 ? { cause: e3 } : void 0);
            throw i3.name = "ChunkLoadError", i3;
          }), K.set(l2, i2);
        }
        return i2;
      }
      C.L = function(e2) {
        var t2, r2;
        return t2 = n.Parent, r2 = this.m.id, S(t2, r2, e2);
      };
      C.R = function(e2) {
        let t2 = I(e2, this.m).exports;
        return t2?.default ?? t2;
      }, C.P = function(e2) {
        return `/ROOT/${e2 ?? ""}`;
      }, C.F = function(e2, t2) {
        return `file:///${encodeURIComponent(t2 ?? "ROOT")}/${e2.split("/").map(encodeURIComponent).join("/")}`;
      }, C.q = function(e2, t2) {
        y.call(this, `${e2}`, t2);
      };
      let N = /[^A-Za-z0-9\-_.!~*'()/]/;
      function q(e2, t2 = U) {
        let r2 = N.test(e2) ? e2.split("/").map(encodeURIComponent).join("/") : e2;
        return `${t2}${r2}`;
      }
      C.b = U, C.X = "", C.h = q;
      let B = /* @__PURE__ */ new Map();
      u.c = B;
      let I = (e2, t2) => c(B, e2) ?? H(e2, n.Parent, t2.id);
      function H(e2, t2, r2) {
        let n2 = o.get(e2);
        if ("function" != typeof n2) throw Error((function(e3, t3, r3) {
          let n3;
          switch (t3) {
            case 0:
              n3 = `as a runtime entry of chunk ${r3}`;
              break;
            case 1:
              n3 = `because it was required from module ${r3}`;
              break;
            case 2:
              n3 = "because of an HMR update";
              break;
            default:
              x(t3, (e4) => `Unknown source type: ${e4}`);
          }
          return `Module ${e3} was instantiated ${n3}, but the module factory is not available.`;
        })(e2, t2, r2));
        let l2 = p(e2), u2 = l2.exports;
        B.set(e2, l2);
        let a2 = new i(l2, u2);
        try {
          n2(a2, l2, u2);
        } catch (e3) {
          throw l2.error = e3, e3;
        }
        return l2.namespaceObject && l2.exports !== l2.namespaceObject && w(l2.exports, l2.namespaceObject), l2;
      }
      function L(t2) {
        let r2;
        if (!Array.isArray(t2)) return e.registerChunk(void 0, t2);
        let n2 = (function(e2) {
          if ("string" == typeof e2) return e2;
          if (e2) return { src: e2.getAttribute("src") };
          if ("u" > typeof TURBOPACK_NEXT_CHUNK_URLS) return { src: TURBOPACK_NEXT_CHUNK_URLS.pop() };
          throw Error("chunk path empty but not in a worker");
        })(t2[0]);
        return 2 === t2.length ? r2 = t2[1] : (r2 = void 0, !(function e2(t3, r3, n3) {
          let l2 = r3, i2 = t3[l2];
          for (Array.isArray(i2) && (e2(i2, 0, n3), l2++); l2 < t3.length; ) {
            let e3, r4 = l2 + 1;
            for (; r4 < t3.length && "function" != typeof t3[r4]; ) r4++;
            if (r4 === t3.length) throw Error("malformed chunk format, expected a factory function");
            let i3 = t3[r4];
            for (let n4 = l2; n4 < r4; n4++) {
              let r5 = t3[n4], l3 = o.get(r5);
              if (l3) {
                e3 = l3;
                break;
              }
            }
            let u2 = e3 ?? i3, a2 = false;
            for (let e4 = l2; e4 < r4; e4++) {
              let r5 = t3[e4];
              o.has(r5) || (a2 || (u2 === i3 && Object.defineProperty(i3, "name", { value: "module evaluation" }), a2 = true), o.set(r5, u2), n3?.(r5));
            }
            l2 = r4 + 1;
          }
        })(t2, 1)), e.registerChunk(n2, r2);
      }
      function D(e2, t2, r2 = false) {
        let n2;
        try {
          n2 = t2();
        } catch (t3) {
          throw Error(`Failed to load external module ${e2}: ${t3}`);
        }
        return !r2 || n2.__esModule ? n2 : w(n2, O(n2), true);
      }
      u.y = async function(e2) {
        let t2;
        try {
          t2 = await import(e2);
        } catch (t3) {
          throw Error(`Failed to load external module ${e2}: ${t3}`);
        }
        return t2 && t2.__esModule && t2.default && "default" in t2.default ? w(t2.default, O(t2), true) : t2;
      }, D.resolve = (e2, t2) => __require.resolve(e2, t2), u.x = D, e = { registerChunk(e2, t2) {
        if (null == e2) throw Error("inline entry registration is not supported");
        let r2 = (function(e3) {
          if ("string" == typeof e3) return e3;
          let t3 = decodeURIComponent(e3.src.replace(/[?#].*$/, ""));
          return t3.startsWith(U) ? t3.slice(U.length) : t3;
        })(e2);
        F.add(r2), (function(e3) {
          let t3 = z.get(e3);
          if (null != t3) {
            for (let r3 of t3) r3.requiredChunks.delete(e3), 0 === r3.requiredChunks.size && W(r3.runtimeModuleIds, r3.chunkPath);
            z.delete(e3);
          }
        })(r2), null != t2 && (0 === t2.otherChunks.length ? W(t2.runtimeModuleIds, r2) : (function(e3, t3, r3) {
          let n2 = /* @__PURE__ */ new Set(), o2 = { runtimeModuleIds: r3, chunkPath: e3, requiredChunks: n2 };
          for (let e4 of t3) {
            let t4 = R(e4);
            if (F.has(t4)) continue;
            n2.add(t4);
            let r4 = z.get(t4);
            null == r4 && (r4 = /* @__PURE__ */ new Set(), z.set(t4, r4)), r4.add(o2);
          }
          0 === o2.requiredChunks.size && W(o2.runtimeModuleIds, o2.chunkPath);
        })(r2, t2.otherChunks.filter((e3) => (function(e4) {
          let t3, r3 = e4.indexOf("?");
          if (-1 !== r3) t3 = r3;
          else {
            let r4 = e4.indexOf("#");
            t3 = -1 !== r4 ? r4 : e4.length;
          }
          return t3 >= 3 && e4.startsWith(".js", t3 - 3);
        })(R(e3))), t2.runtimeModuleIds));
      }, loadChunkCached(e2, t2) {
        throw Error("chunk loading is not supported");
      } };
      let F = /* @__PURE__ */ new Set(), z = /* @__PURE__ */ new Map();
      function W(e2, t2) {
        for (let r2 of e2) c(B, r2) ?? H(r2, n.Runtime, t2);
      }
      globalThis.TURBOPACK = { push: L }, r.forEach(L);
    })();
  }
});

// node_modules/@opennextjs/aws/dist/core/edgeFunctionHandler.js
var edgeFunctionHandler_exports = {};
__export(edgeFunctionHandler_exports, {
  default: () => edgeFunctionHandler
});
async function edgeFunctionHandler(request) {
  const path3 = new URL(request.url).pathname;
  const routes = globalThis._ROUTES;
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(path3);
  } catch {
  }
  const correspondingRoute = routes.find((route) => route.regex.some((r) => {
    const regex = new RegExp(r);
    return regex.test(path3) || decodedPath !== void 0 && regex.test(decodedPath);
  }));
  if (!correspondingRoute) {
    throw new Error(`No route found for ${request.url}`);
  }
  const entry = await self._ENTRIES[`middleware_${correspondingRoute.name}`];
  const result = await entry.default({
    page: correspondingRoute.page,
    request: {
      ...request,
      page: {
        name: correspondingRoute.name
      }
    }
  });
  globalThis.__openNextAls.getStore()?.pendingPromiseRunner.add(result.waitUntil);
  const response = result.response;
  return response;
}
var init_edgeFunctionHandler = __esm({
  "node_modules/@opennextjs/aws/dist/core/edgeFunctionHandler.js"() {
    globalThis._ENTRIES = {};
    globalThis.self = globalThis;
    globalThis._ROUTES = [{ "name": "middleware", "page": "/", "regex": ["^(?:\\/(_next\\/data\\/[^/]{1,}))?(?:\\/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*))(\\.json|\\.rsc|\\.segments\\/.+\\.segment\\.rsc)?[\\/#\\?]?$", "^(?:\\/(_next\\/data\\/[^/]{1,}))?(?:\\/(api|trpc))(.*)(\\.json|\\.rsc|\\.segments\\/.+\\.segment\\.rsc)?[\\/#\\?]?$"] }];
    require_root_of_the_server_1kj1os2nv3z5v();
    require_root_of_the_server_0av7oxxqbb51i();
    require_node_modules_next_dist_0gk0j_il2l4ah();
    require_turbopack_node_modules_next_dist_esm_build_templates_edge_wrapper_0do9vfx5v1p_x();
  }
});

// node_modules/@opennextjs/aws/dist/utils/cacheHeaders.js
var CACHE_CONTROL_HEADER = "cache-control";
var OPEN_NEXT_CACHE_HEADER = "x-opennext-cache";
var CACHE_TAGS_HEADER = "x-next-cache-tags";
var ISR_HEADER = "x-isr";
var PRERENDER_REVALIDATE_HEADER = "x-prerender-revalidate";
var NO_STORE_CACHE_CONTROL = "private, no-cache, no-store, max-age=0, must-revalidate";
function fixCacheControlForError(headers, statusCode) {
  if (process.env.OPEN_NEXT_DANGEROUSLY_SET_ERROR_HEADERS === "true") {
    return;
  }
  if (statusCode === 404 || statusCode === 500) {
    headers[CACHE_CONTROL_HEADER] = NO_STORE_CACHE_CONTROL;
  }
}

// node_modules/@opennextjs/aws/dist/utils/promise.js
init_logger();

// node_modules/@opennextjs/aws/dist/utils/requestCache.js
var RequestCache = class {
  _caches = /* @__PURE__ */ new Map();
  /**
   * Returns the Map registered under `key`.
   * If no Map exists yet for that key, a new empty Map is created, stored, and returned.
   * Repeated calls with the same key always return the **same** Map instance.
   */
  getOrCreate(key) {
    let cache = this._caches.get(key);
    if (!cache) {
      cache = /* @__PURE__ */ new Map();
      this._caches.set(key, cache);
    }
    return cache;
  }
};

// node_modules/@opennextjs/aws/dist/utils/promise.js
var DetachedPromise = class {
  resolve;
  reject;
  promise;
  constructor() {
    let resolve;
    let reject;
    this.promise = new Promise((res, rej) => {
      resolve = res;
      reject = rej;
    });
    this.resolve = resolve;
    this.reject = reject;
  }
};
var DetachedPromiseRunner = class {
  promises = [];
  /**
   * Create a deferred promise tracked by this runner.
   *
   * @returns The tracked promise and its resolve/reject functions.
   */
  withResolvers() {
    const detachedPromise = new DetachedPromise();
    this.add(detachedPromise.promise);
    return detachedPromise;
  }
  /**
   * Track background work and handle failures immediately.
   *
   * @param promise Work to await, including work registered during an active drain.
   * @returns Nothing; failures are logged rather than propagated.
   */
  add(promise) {
    this.promises.push(promise.then(() => {
    }, error));
  }
  /**
   * Drain tracked work, including additions made while earlier work is pending.
   *
   * Work started after the drain has settled still needs a new runtime waitUntil.
   * @returns Resolves when all work registered during this drain has settled.
   */
  async await() {
    debug(`Awaiting ${this.promises.length} detached promises`);
    let awaited = 0;
    while (awaited < this.promises.length) {
      const batch = this.promises.slice(awaited);
      awaited = this.promises.length;
      await Promise.all(batch);
    }
  }
};
async function awaitAllDetachedPromise() {
  const store = globalThis.__openNextAls.getStore();
  const promisesToAwait = store?.pendingPromiseRunner.await() ?? Promise.resolve();
  if (store?.waitUntil) {
    store.waitUntil(promisesToAwait);
    return;
  }
  await promisesToAwait;
}
function provideNextAfterProvider() {
  const NEXT_REQUEST_CONTEXT_SYMBOL = /* @__PURE__ */ Symbol.for("@next/request-context");
  const VERCEL_REQUEST_CONTEXT_SYMBOL = /* @__PURE__ */ Symbol.for("@vercel/request-context");
  const nextAfterContext = {
    get: () => {
      const store = globalThis.__openNextAls.getStore();
      return {
        waitUntil: store?.waitUntil ?? ((promise) => store?.pendingPromiseRunner.add(promise))
      };
    }
  };
  globalThis[NEXT_REQUEST_CONTEXT_SYMBOL] = nextAfterContext;
  if (process.env.EMULATE_VERCEL_REQUEST_CONTEXT) {
    globalThis[VERCEL_REQUEST_CONTEXT_SYMBOL] = nextAfterContext;
  }
}
function runWithOpenNextRequestContext({ isISRRevalidation, waitUntil, requestId = Math.random().toString(36) }, fn) {
  return globalThis.__openNextAls.run({
    requestId,
    pendingPromiseRunner: new DetachedPromiseRunner(),
    isISRRevalidation,
    waitUntil,
    writtenTags: /* @__PURE__ */ new Set(),
    requestCache: new RequestCache()
  }, async () => {
    provideNextAfterProvider();
    let result;
    try {
      result = await fn();
    } finally {
      await awaitAllDetachedPromise();
    }
    return result;
  });
}

// node_modules/@opennextjs/aws/dist/adapters/middleware.js
init_logger();

// node_modules/@opennextjs/aws/dist/core/createGenericHandler.js
init_logger();

// node_modules/@opennextjs/aws/dist/core/resolve.js
async function resolveConverter(converter2) {
  if (typeof converter2 === "function") {
    return converter2();
  }
  const m_1 = await Promise.resolve().then(() => (init_edge(), edge_exports));
  return m_1.default;
}
async function resolveWrapper(wrapper) {
  if (typeof wrapper === "function") {
    return wrapper();
  }
  const m_1 = await Promise.resolve().then(() => (init_cloudflare_edge(), cloudflare_edge_exports));
  return m_1.default;
}
async function resolveOriginResolver(originResolver) {
  if (typeof originResolver === "function") {
    return originResolver();
  }
  const m_1 = await Promise.resolve().then(() => (init_pattern_env(), pattern_env_exports));
  return m_1.default;
}
async function resolveAssetResolver(assetResolver) {
  if (typeof assetResolver === "function") {
    return assetResolver();
  }
  const m_1 = await Promise.resolve().then(() => (init_dummy(), dummy_exports));
  return m_1.default;
}
async function resolveProxyRequest(proxyRequest) {
  if (typeof proxyRequest === "function") {
    return proxyRequest();
  }
  const m_1 = await Promise.resolve().then(() => (init_fetch(), fetch_exports));
  return m_1.default;
}

// node_modules/@opennextjs/aws/dist/core/createGenericHandler.js
async function createGenericHandler(handler3) {
  const config = await import("./open-next.config.mjs").then((m) => m.default);
  globalThis.openNextConfig = config;
  const handlerConfig = config[handler3.type];
  const override = handlerConfig && "override" in handlerConfig ? handlerConfig.override : void 0;
  const converter2 = await resolveConverter(override?.converter);
  const { name, wrapper } = await resolveWrapper(override?.wrapper);
  debug("Using wrapper", name);
  return wrapper(handler3.handler, converter2);
}

// node_modules/@opennextjs/aws/dist/core/routing/util.js
import crypto2 from "node:crypto";
import { parse as parseQs, stringify as stringifyQs } from "node:querystring";

// node_modules/@opennextjs/aws/dist/adapters/config/index.js
init_logger();
import path from "node:path";
globalThis.__dirname ??= "";
var NEXT_DIR = path.join(__dirname, ".next");
var OPEN_NEXT_DIR = path.join(__dirname, ".open-next");
debug({ NEXT_DIR, OPEN_NEXT_DIR });
var NextConfig = { "env": {}, "webpack": null, "typescript": { "ignoreBuildErrors": false }, "typedRoutes": false, "distDir": ".next", "cleanDistDir": true, "assetPrefix": "", "cacheMaxMemorySize": 52428800, "configOrigin": "next.config.ts", "useFileSystemPublicRoutes": true, "generateEtags": true, "pageExtensions": ["tsx", "ts", "jsx", "js"], "instrumentationClientInject": [], "instrumentationInject": [], "poweredByHeader": true, "compress": true, "images": { "deviceSizes": [640, 750, 828, 1080, 1200, 1920, 2048, 3840], "imageSizes": [32, 48, 64, 96, 128, 256, 384], "path": "/_next/image", "loader": "default", "loaderFile": "", "domains": [], "disableStaticImages": false, "minimumCacheTTL": 14400, "formats": ["image/webp"], "maximumRedirects": 3, "maximumResponseBody": 5e7, "dangerouslyAllowLocalIP": false, "dangerouslyAllowSVG": false, "contentSecurityPolicy": "script-src 'none'; frame-src 'none'; sandbox;", "contentDispositionType": "attachment", "localPatterns": [{ "pathname": "**", "search": "" }], "remotePatterns": [], "qualities": [75], "unoptimized": false, "customCacheHandler": false }, "devIndicators": { "position": "bottom-left" }, "onDemandEntries": { "maxInactiveAge": 6e4, "pagesBufferLength": 5 }, "basePath": "", "sassOptions": {}, "trailingSlash": false, "i18n": null, "productionBrowserSourceMaps": false, "excludeDefaultMomentLocales": true, "reactProductionProfiling": false, "reactStrictMode": null, "reactMaxHeadersLength": 6e3, "httpAgentOptions": { "keepAlive": true }, "logging": { "serverFunctions": true, "browserToTerminal": "warn" }, "compiler": {}, "expireTime": 31536e3, "staticPageGenerationTimeout": 60, "output": "standalone", "modularizeImports": { "@mui/icons-material": { "transform": "@mui/icons-material/{{member}}" }, "lodash": { "transform": "lodash/{{member}}" } }, "outputFileTracingRoot": "C:\\Users\\eladr\\Documents\\VS code\\\u05DE\u05E1\u05E4\u05E8\u05D4\\barber-loyalty", "enablePrerenderSourceMaps": true, "cacheComponents": false, "cacheLife": { "default": { "stale": 300, "revalidate": 900, "expire": 4294967294 }, "seconds": { "stale": 30, "revalidate": 1, "expire": 60 }, "minutes": { "stale": 300, "revalidate": 60, "expire": 3600 }, "hours": { "stale": 300, "revalidate": 3600, "expire": 86400 }, "days": { "stale": 300, "revalidate": 86400, "expire": 604800 }, "weeks": { "stale": 300, "revalidate": 604800, "expire": 2592e3 }, "max": { "stale": 300, "revalidate": 2592e3, "expire": 31536e3 } }, "cacheHandlers": {}, "deprecated": {}, "experimental": { "agentUpgrade": "security", "agentFeedback": false, "coldCacheBadge": false, "collapseAdapterRoutes": true, "devValidationWorker": true, "useSkewCookie": false, "cssChunking": true, "multiZoneDraftMode": false, "appNavFailHandling": false, "parallelRouteMetadata": false, "prerenderEarlyExit": true, "serverMinification": true, "linkNoTouchStart": false, "caseSensitiveRoutes": false, "cachedNavigations": false, "dynamicOnHover": false, "reactBrowserBailout": true, "useOffline": false, "varyParams": true, "optimisticRouting": true, "concurrentRouterQueue": false, "instrumentationClientRouterTransitionEvents": false, "prefetchInlining": { "maxSize": 2048, "maxBundleSize": 10240 }, "preloadEntriesOnStart": true, "clientRouterFilter": true, "clientRouterFilterRedirects": false, "fetchCacheKeyPrefix": "", "proxyPrefetch": "flexible", "optimisticClientCache": true, "manualClientBasePath": false, "cpus": 11, "memoryBasedWorkersCount": false, "imgOptConcurrency": null, "imgOptOperationCache": null, "imgOptTimeoutInSeconds": 7, "imgOptMaxInputPixels": 268402689, "imgOptSequentialRead": null, "imgOptMozjpeg": true, "imgOptSafeMode": { "nextImage": false }, "isrFlushToDisk": true, "workerThreads": false, "optimizeCss": false, "nextScriptWorkers": false, "scrollRestoration": false, "externalDir": false, "devMemoryThresholdRestart": true, "disableOptimizedLoading": false, "gzipSize": true, "craCompat": false, "esmExternals": true, "fullySpecified": false, "swcTraceProfiling": false, "forceSwcTransforms": false, "requestInsights": false, "largePageDataBytes": 128e3, "typedEnv": false, "parallelServerCompiles": false, "parallelServerBuildTraces": false, "ppr": false, "authInterrupts": false, "webpackMemoryOptimizations": false, "optimizeServerReact": true, "strictRouteTypes": false, "useTypeScriptCli": true, "removeUncaughtErrorAndRejectionListeners": false, "validateRSCRequestHeaders": true, "staleTimes": { "dynamic": 0, "static": 300 }, "reactDebugChannel": true, "serverComponentsHmrCache": true, "serverComponentsHmrCancellation": false, "staticGenerationMaxConcurrency": 8, "staticGenerationMinPagesPerWorker": 25, "transitionIndicator": false, "gestureTransition": false, "hydrationChangeEvent": false, "prepareNavigation": false, "inlineCss": false, "useCache": false, "durableUseCacheEntries": true, "useCacheStaticRootParamTracking": false, "globalNotFound": false, "explicitParallelRouteChildren": true, "strictRouteMatching": true, "browserDebugInfoInTerminal": "warn", "disableResumeDataCacheCompression": false, "proxyClientMaxBodySize": 10485760, "hideLogsAfterAbort": false, "mcpServer": true, "exposeRuntimeErrorsToHMR": false, "turbopackFileSystemCacheForDev": true, "turbopackFileSystemCacheForBuild": true, "turbopackStaleOutputMaxAge": 6048e5, "turbopackInferModuleSideEffects": true, "turbopackPluginRuntimeStrategy": "childProcesses", "turbopackSharedRuntime": true, "turbopackMemoryEvictionMode": "auto", "turbopackGcOptions": {}, "turbopackMinifyBeforeChunking": true, "optimizePackageImports": ["lucide-react", "date-fns", "lodash-es", "ramda", "antd", "react-bootstrap", "ahooks", "@ant-design/icons", "@headlessui/react", "@headlessui-float/react", "@heroicons/react/20/solid", "@heroicons/react/24/solid", "@heroicons/react/24/outline", "@visx/visx", "@tremor/react", "rxjs", "@mui/material", "@mui/icons-material", "recharts", "react-use", "effect", "@effect/schema", "@effect/platform", "@effect/platform-node", "@effect/platform-browser", "@effect/platform-bun", "@effect/sql", "@effect/sql-mssql", "@effect/sql-mysql2", "@effect/sql-pg", "@effect/sql-sqlite-node", "@effect/sql-sqlite-bun", "@effect/sql-sqlite-wasm", "@effect/sql-sqlite-react-native", "@effect/rpc", "@effect/rpc-http", "@effect/typeclass", "@effect/experimental", "@effect/opentelemetry", "@material-ui/core", "@material-ui/icons", "@tabler/icons-react", "mui-core", "react-icons/ai", "react-icons/bi", "react-icons/bs", "react-icons/cg", "react-icons/ci", "react-icons/di", "react-icons/fa", "react-icons/fa6", "react-icons/fc", "react-icons/fi", "react-icons/gi", "react-icons/go", "react-icons/gr", "react-icons/hi", "react-icons/hi2", "react-icons/im", "react-icons/io", "react-icons/io5", "react-icons/lia", "react-icons/lib", "react-icons/lu", "react-icons/md", "react-icons/pi", "react-icons/ri", "react-icons/rx", "react-icons/si", "react-icons/sl", "react-icons/tb", "react-icons/tfi", "react-icons/ti", "react-icons/vsc", "react-icons/wi"], "useCacheTimeout": 54, "instantInsights": { "validationLevel": "warning" }, "trustHostHeader": false, "isExperimentalCompile": false }, "htmlLimitedBots": "[\\w-]-Google|Google-[\\w-]|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|Yeti|googleweblight", "bundlePagesRouterDependencies": false, "configFileName": "next.config.ts", "repoRoot": "C:\\Users\\eladr\\Documents\\VS code\\\u05DE\u05E1\u05E4\u05E8\u05D4\\barber-loyalty", "turbopack": { "root": "C:\\Users\\eladr\\Documents\\VS code\\\u05DE\u05E1\u05E4\u05E8\u05D4\\barber-loyalty" }, "distDirRoot": ".next" };
var BuildId = "r50xSEIqQ1EvX8TSfEcV5";
var RoutesManifest = { "basePath": "", "caseSensitive": false, "rewrites": { "beforeFiles": [], "afterFiles": [], "fallback": [] }, "redirects": [{ "source": "/:path+/", "destination": "/:path+", "internal": true, "priority": true, "statusCode": 308, "regex": "^(?:/((?:[^/]+?)(?:/(?:[^/]+?))*))/$" }], "routes": { "static": [{ "page": "/", "regex": "^/(?:/)?$", "routeKeys": {}, "namedRegex": "^/(?:/)?$" }, { "page": "/_global-error", "regex": "^/_global\\-error(?:/)?$", "routeKeys": {}, "namedRegex": "^/_global\\-error(?:/)?$" }, { "page": "/_not-found", "regex": "^/_not\\-found(?:/)?$", "routeKeys": {}, "namedRegex": "^/_not\\-found(?:/)?$" }, { "page": "/api/shop", "regex": "^/api/shop(?:/)?$", "routeKeys": {}, "namedRegex": "^/api/shop(?:/)?$" }, { "page": "/api/stamps", "regex": "^/api/stamps(?:/)?$", "routeKeys": {}, "namedRegex": "^/api/stamps(?:/)?$" }, { "page": "/dashboard", "regex": "^/dashboard(?:/)?$", "routeKeys": {}, "namedRegex": "^/dashboard(?:/)?$" }, { "page": "/favicon.ico", "regex": "^/favicon\\.ico(?:/)?$", "routeKeys": {}, "namedRegex": "^/favicon\\.ico(?:/)?$" }], "dynamic": [{ "page": "/card/[slug]", "regex": "^/card/([^/]+?)(?:/)?$", "routeKeys": { "nxtPslug": "nxtPslug" }, "namedRegex": "^/card/(?<nxtPslug>[^/]+?)(?:/)?$" }, { "page": "/station/[slug]", "regex": "^/station/([^/]+?)(?:/)?$", "routeKeys": { "nxtPslug": "nxtPslug" }, "namedRegex": "^/station/(?<nxtPslug>[^/]+?)(?:/)?$" }], "data": { "static": [], "dynamic": [] } }, "locales": [] };
var ConfigHeaders = [];
var PrerenderManifest = { "version": 4, "routes": { "/_global-error": { "routeType": "page", "response": "complete", "compute": "static", "htmlSize": 9551, "experimentalBypassFor": [{ "type": "header", "key": "next-action" }, { "type": "header", "key": "content-type", "value": "multipart/form-data;.*" }], "initialRevalidateSeconds": false, "srcRoute": "/_global-error", "dataRoute": "/_global-error.rsc", "allowHeader": ["host", "x-matched-path", "x-prerender-revalidate", "x-prerender-revalidate-if-generated", "x-next-revalidated-tags", "x-next-revalidate-tag-token"] }, "/_not-found": { "initialStatus": 404, "routeType": "page", "response": "complete", "compute": "static", "htmlSize": 11344, "experimentalBypassFor": [{ "type": "header", "key": "next-action" }, { "type": "header", "key": "content-type", "value": "multipart/form-data;.*" }], "initialRevalidateSeconds": false, "srcRoute": "/_not-found", "dataRoute": "/_not-found.rsc", "allowHeader": ["host", "x-matched-path", "x-prerender-revalidate", "x-prerender-revalidate-if-generated", "x-next-revalidated-tags", "x-next-revalidate-tag-token"] }, "/dashboard": { "routeType": "page", "response": "complete", "compute": "static", "htmlSize": 10661, "experimentalBypassFor": [{ "type": "header", "key": "next-action" }, { "type": "header", "key": "content-type", "value": "multipart/form-data;.*" }], "initialRevalidateSeconds": false, "srcRoute": "/dashboard", "dataRoute": "/dashboard.rsc", "allowHeader": ["host", "x-matched-path", "x-prerender-revalidate", "x-prerender-revalidate-if-generated", "x-next-revalidated-tags", "x-next-revalidate-tag-token"] }, "/favicon.ico": { "initialHeaders": { "cache-control": "public, max-age=0, must-revalidate", "content-type": "image/x-icon", "x-next-cache-tags": "_N_T_/layout,_N_T_/favicon.ico/layout,_N_T_/favicon.ico/route,_N_T_/favicon.ico" }, "routeType": "route", "response": "complete", "compute": "static", "experimentalBypassFor": [{ "type": "header", "key": "next-action" }, { "type": "header", "key": "content-type", "value": "multipart/form-data;.*" }], "initialRevalidateSeconds": false, "srcRoute": "/favicon.ico", "dataRoute": null, "allowHeader": ["host", "x-matched-path", "x-prerender-revalidate", "x-prerender-revalidate-if-generated", "x-next-revalidated-tags", "x-next-revalidate-tag-token"] } }, "dynamicRoutes": {}, "notFoundRoutes": [], "preview": { "previewModeId": "c792ab173e603a32c7e47a7ad14ef1a6", "previewModeSigningKey": "c8c731c89f6172346beae8d9e2f2fdabf579056cacc960eb348abd01440bd056", "previewModeEncryptionKey": "ae8315037894539829e37fc2aee4a872bd0eb1972c8cf3dd693fd1631ae03da7" } };
var MiddlewareManifest = { "version": 3, "middleware": { "/": { "files": ["server/edge/chunks/[root-of-the-server]__1kj1os2nv3z5v._.js", "server/edge/chunks/[root-of-the-server]__0av7oxxqbb51i._.js", "server/edge/chunks/node_modules_next_dist_0gk0j_il2l4ah._.js", "server/edge/chunks/turbopack-node_modules_next_dist_esm_build_templates_edge-wrapper_0do9vfx5v1p_x.js"], "name": "middleware", "page": "/", "entrypoint": "server/edge/chunks/turbopack-node_modules_next_dist_esm_build_templates_edge-wrapper_0do9vfx5v1p_x.js", "matchers": [{ "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?(?:\\/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*))(\\.json|\\.rsc|\\.segments\\/.+\\.segment\\.rsc)?[\\/#\\?]?$", "originalSource": "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)" }, { "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?(?:\\/(api|trpc))(.*)(\\.json|\\.rsc|\\.segments\\/.+\\.segment\\.rsc)?[\\/#\\?]?$", "originalSource": "/(api|trpc)(.*)" }], "wasm": [], "assets": [], "env": { "__NEXT_BUILD_ID": "r50xSEIqQ1EvX8TSfEcV5", "NEXT_SERVER_ACTIONS_ENCRYPTION_KEY": "NulAchH0at0TjhOAYFwlqlpA9h4UYPukHbHsY08l2H4=", "__NEXT_PREVIEW_MODE_ID": "c792ab173e603a32c7e47a7ad14ef1a6", "__NEXT_PREVIEW_MODE_ENCRYPTION_KEY": "ae8315037894539829e37fc2aee4a872bd0eb1972c8cf3dd693fd1631ae03da7", "__NEXT_PREVIEW_MODE_SIGNING_KEY": "c8c731c89f6172346beae8d9e2f2fdabf579056cacc960eb348abd01440bd056" } } }, "sortedMiddleware": ["/"], "functions": {} };
var AppPathsManifest = { "/_global-error/page": "app/_global-error/page.js", "/_not-found/page": "app/_not-found/page.js", "/api/shop/route": "app/api/shop/route.js", "/api/stamps/route": "app/api/stamps/route.js", "/card/[slug]/page": "app/card/[slug]/page.js", "/dashboard/page": "app/dashboard/page.js", "/favicon.ico/route": "app/favicon.ico/route.js", "/page": "app/page.js", "/station/[slug]/page": "app/station/[slug]/page.js" };
var AppPathRoutesManifest = { "/_global-error/page": "/_global-error", "/_not-found/page": "/_not-found", "/api/shop/route": "/api/shop", "/api/stamps/route": "/api/stamps", "/card/[slug]/page": "/card/[slug]", "/dashboard/page": "/dashboard", "/favicon.ico/route": "/favicon.ico", "/page": "/", "/station/[slug]/page": "/station/[slug]" };
var FunctionsConfigManifest = { "version": 1, "functions": {} };
var PagesManifest = { "/404": "pages/404.html", "/500": "pages/500.html" };
process.env.NEXT_BUILD_ID = BuildId;
process.env.OPEN_NEXT_BUILD_ID = "r50xSEIqQ1EvX8TSfEcV5";
process.env.NEXT_PREVIEW_MODE_ID = PrerenderManifest?.preview?.previewModeId;

// node_modules/@opennextjs/aws/dist/http/openNextResponse.js
init_logger();
import { Transform } from "node:stream";
init_util();

// node_modules/@opennextjs/aws/dist/core/routing/util.js
init_util();
init_logger();
import { ReadableStream as ReadableStream3 } from "node:stream/web";

// node_modules/@opennextjs/aws/dist/utils/binary.js
var commonBinaryMimeTypes = /* @__PURE__ */ new Set([
  "application/octet-stream",
  // Docs
  "application/epub+zip",
  "application/msword",
  "application/pdf",
  "application/rtf",
  "application/vnd.amazon.ebook",
  "application/vnd.ms-excel",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  // Fonts
  "font/otf",
  "font/woff",
  "font/woff2",
  // Images
  "image/bmp",
  "image/gif",
  "image/jpeg",
  "image/png",
  "image/tiff",
  "image/vnd.microsoft.icon",
  "image/webp",
  // Audio
  "audio/3gpp",
  "audio/aac",
  "audio/basic",
  "audio/flac",
  "audio/mpeg",
  "audio/ogg",
  "audio/wavaudio/webm",
  "audio/x-aiff",
  "audio/x-midi",
  "audio/x-wav",
  // Video
  "video/3gpp",
  "video/mp2t",
  "video/mpeg",
  "video/ogg",
  "video/quicktime",
  "video/webm",
  "video/x-msvideo",
  // Archives
  "application/java-archive",
  "application/vnd.apple.installer+xml",
  "application/x-7z-compressed",
  "application/x-apple-diskimage",
  "application/x-bzip",
  "application/x-bzip2",
  "application/x-gzip",
  "application/x-java-archive",
  "application/x-rar-compressed",
  "application/x-tar",
  "application/x-zip",
  "application/zip",
  // Serialized data
  "application/x-protobuf"
]);
function isBinaryContentType(contentType) {
  if (!contentType)
    return false;
  const value = contentType.split(";")[0];
  return commonBinaryMimeTypes.has(value);
}

// node_modules/@opennextjs/aws/dist/core/routing/i18n/index.js
init_stream();
init_logger();

// node_modules/@opennextjs/aws/dist/core/routing/i18n/accept-header.js
function parse(raw, preferences, options) {
  const lowers = /* @__PURE__ */ new Map();
  const header = raw.replace(/[ \t]/g, "");
  if (preferences) {
    let pos = 0;
    for (const preference of preferences) {
      const lower = preference.toLowerCase();
      lowers.set(lower, { orig: preference, pos: pos++ });
      if (options.prefixMatch) {
        const parts2 = lower.split("-");
        while (parts2.pop(), parts2.length > 0) {
          const joined = parts2.join("-");
          if (!lowers.has(joined)) {
            lowers.set(joined, { orig: preference, pos: pos++ });
          }
        }
      }
    }
  }
  const parts = header.split(",");
  const selections = [];
  const map = /* @__PURE__ */ new Set();
  for (let i = 0; i < parts.length; ++i) {
    const part = parts[i];
    if (!part) {
      continue;
    }
    const params = part.split(";");
    if (params.length > 2) {
      throw new Error(`Invalid ${options.type} header`);
    }
    const token = params[0].toLowerCase();
    if (!token) {
      throw new Error(`Invalid ${options.type} header`);
    }
    const selection = { token, pos: i, q: 1 };
    if (preferences && lowers.has(token)) {
      selection.pref = lowers.get(token).pos;
    }
    map.add(selection.token);
    if (params.length === 2) {
      const q = params[1];
      const [key, value] = q.split("=");
      if (!value || key !== "q" && key !== "Q") {
        throw new Error(`Invalid ${options.type} header`);
      }
      const score = Number.parseFloat(value);
      if (score === 0) {
        continue;
      }
      if (Number.isFinite(score) && score <= 1 && score >= 1e-3) {
        selection.q = score;
      }
    }
    selections.push(selection);
  }
  selections.sort((a, b) => {
    if (b.q !== a.q) {
      return b.q - a.q;
    }
    if (b.pref !== a.pref) {
      if (a.pref === void 0) {
        return 1;
      }
      if (b.pref === void 0) {
        return -1;
      }
      return a.pref - b.pref;
    }
    return a.pos - b.pos;
  });
  const values = selections.map((selection) => selection.token);
  if (!preferences || !preferences.length) {
    return values;
  }
  const preferred = [];
  for (const selection of values) {
    if (selection === "*") {
      for (const [preference, value] of lowers) {
        if (!map.has(preference)) {
          preferred.push(value.orig);
        }
      }
    } else {
      const lower = selection.toLowerCase();
      if (lowers.has(lower)) {
        preferred.push(lowers.get(lower).orig);
      }
    }
  }
  return preferred;
}
function acceptLanguage(header = "", preferences) {
  return parse(header, preferences, {
    type: "accept-language",
    prefixMatch: true
  })[0] || void 0;
}

// node_modules/@opennextjs/aws/dist/core/routing/i18n/index.js
function isLocalizedPath(path3) {
  const segment = path3.split("/", 2)[1]?.toLowerCase();
  return NextConfig.i18n?.locales.some((locale) => locale.toLowerCase() === segment) ?? false;
}
function getLocaleFromCookie(cookies) {
  const i18n = NextConfig.i18n;
  const nextLocale = cookies.NEXT_LOCALE?.toLowerCase();
  return nextLocale ? i18n?.locales.find((locale) => nextLocale === locale.toLowerCase()) : void 0;
}
function normalizeDomainHost(host) {
  return host.split(":", 1)[0].toLowerCase();
}
function detectDomainLocale({ hostname, detectedLocale }) {
  const i18n = NextConfig.i18n;
  const domains = i18n?.domains;
  if (!domains) {
    return;
  }
  const lowercasedLocale = detectedLocale?.toLowerCase();
  const requestHostname = hostname && normalizeDomainHost(hostname);
  for (const domain of domains) {
    if (requestHostname === normalizeDomainHost(domain.domain) || lowercasedLocale === domain.defaultLocale.toLowerCase() || domain.locales?.some((locale) => lowercasedLocale === locale.toLowerCase())) {
      return domain;
    }
  }
}
function detectLocale(internalEvent, i18n, localeSource = "preferred") {
  const domainLocale = detectDomainLocale({
    hostname: internalEvent.headers.host
  });
  if (localeSource === "default" || i18n.localeDetection === false) {
    return domainLocale?.defaultLocale ?? i18n.defaultLocale;
  }
  const cookiesLocale = getLocaleFromCookie(internalEvent.cookies);
  const preferredLocale = acceptLanguage(internalEvent.headers["accept-language"], i18n?.locales);
  debug({
    cookiesLocale,
    preferredLocale,
    defaultLocale: i18n.defaultLocale,
    domainLocale
  });
  return domainLocale?.defaultLocale ?? cookiesLocale ?? preferredLocale ?? i18n.defaultLocale;
}
function localizePath(internalEvent, localeSource = "preferred") {
  const { rawPath } = internalEvent;
  if (!NextConfig.i18n)
    return rawPath;
  const basePath = NextConfig.basePath;
  const prefix = basePath && (rawPath === basePath || rawPath.startsWith(`${basePath}/`)) ? basePath : "";
  return prefix + localizePathname(internalEvent, rawPath.slice(prefix.length), localeSource);
}
function localizePathname(internalEvent, pathname, localeSource = "preferred") {
  const i18n = NextConfig.i18n;
  if (!i18n || isLocalizedPath(pathname)) {
    return pathname;
  }
  return `/${detectLocale(internalEvent, i18n, localeSource)}${pathname}`;
}
function handleLocaleRedirect(internalEvent) {
  const i18n = NextConfig.i18n;
  if (!i18n || i18n.localeDetection === false || internalEvent.rawPath !== "/") {
    return false;
  }
  const preferredLocale = acceptLanguage(internalEvent.headers["accept-language"], i18n?.locales);
  const detectedLocale = detectLocale(internalEvent, i18n);
  const domainLocale = detectDomainLocale({
    hostname: internalEvent.headers.host
  });
  const preferredDomain = detectDomainLocale({
    detectedLocale: preferredLocale
  });
  if (domainLocale && preferredDomain) {
    const isPDomain = preferredDomain.domain === domainLocale.domain;
    const isPLocale = preferredDomain.defaultLocale === preferredLocale;
    if (!isPDomain || !isPLocale) {
      const scheme = `http${preferredDomain.http ? "" : "s"}`;
      const rlocale = isPLocale ? "" : preferredLocale;
      return {
        type: "core",
        statusCode: 307,
        headers: {
          Location: `${scheme}://${preferredDomain.domain}/${rlocale}`
        },
        body: emptyReadableStream(),
        isBase64Encoded: false
      };
    }
  }
  const defaultLocale = domainLocale?.defaultLocale ?? i18n.defaultLocale;
  if (detectedLocale.toLowerCase() !== defaultLocale.toLowerCase()) {
    const nextUrl = constructNextUrl(internalEvent.url, `/${detectedLocale}${NextConfig.trailingSlash ? "/" : ""}`);
    const queryString = convertToQueryString(internalEvent.query);
    return {
      type: "core",
      statusCode: 307,
      headers: {
        Location: `${nextUrl}${queryString}`
      },
      body: emptyReadableStream(),
      isBase64Encoded: false
    };
  }
  return false;
}

// node_modules/@opennextjs/aws/dist/core/routing/queue.js
function generateShardId(rawPath, maxConcurrency, prefix) {
  let a = cyrb128(rawPath);
  let t = a += 1831565813;
  t = Math.imul(t ^ t >>> 15, t | 1);
  t ^= t + Math.imul(t ^ t >>> 7, t | 61);
  const randomFloat = ((t ^ t >>> 14) >>> 0) / 4294967296;
  const randomInt = Math.floor(randomFloat * maxConcurrency);
  return `${prefix}-${randomInt}`;
}
function generateMessageGroupId(rawPath) {
  const maxConcurrency = Number.parseInt(process.env.MAX_REVALIDATE_CONCURRENCY ?? "10");
  return generateShardId(rawPath, maxConcurrency, "revalidate");
}
function cyrb128(str) {
  let h1 = 1779033703;
  let h2 = 3144134277;
  let h3 = 1013904242;
  let h4 = 2773480762;
  for (let i = 0, k; i < str.length; i++) {
    k = str.charCodeAt(i);
    h1 = h2 ^ Math.imul(h1 ^ k, 597399067);
    h2 = h3 ^ Math.imul(h2 ^ k, 2869860233);
    h3 = h4 ^ Math.imul(h3 ^ k, 951274213);
    h4 = h1 ^ Math.imul(h4 ^ k, 2716044179);
  }
  h1 = Math.imul(h3 ^ h1 >>> 18, 597399067);
  h2 = Math.imul(h4 ^ h2 >>> 22, 2869860233);
  h3 = Math.imul(h1 ^ h3 >>> 17, 951274213);
  h4 = Math.imul(h2 ^ h4 >>> 19, 2716044179);
  h1 ^= h2 ^ h3 ^ h4, h2 ^= h1, h3 ^= h1, h4 ^= h1;
  return h1 >>> 0;
}

// node_modules/@opennextjs/aws/dist/core/routing/util.js
function isExternal(url, host) {
  if (!url)
    return false;
  const pattern = /^https?:\/\//;
  if (!pattern.test(url))
    return false;
  if (host) {
    try {
      const parsedUrl = new URL(url);
      return parsedUrl.host !== host;
    } catch {
      return !url.includes(host);
    }
  }
  return true;
}
function convertFromQueryString(query) {
  if (query === "")
    return {};
  return getQueryFromIterator(new URLSearchParams(query).entries());
}
function getUrlParts(url, isExternal2) {
  const hashIndex = url.indexOf("#");
  const hash = hashIndex === -1 ? "" : url.slice(hashIndex);
  const urlWithoutHash = hashIndex === -1 ? url : url.slice(0, hashIndex);
  if (!isExternal2) {
    const regex2 = /\/([^?]*)\??(.*)/;
    const match3 = urlWithoutHash.match(regex2);
    return {
      hostname: "",
      pathname: urlWithoutHash.startsWith("/") ? `/${match3?.[1] ?? ""}` : "",
      protocol: "",
      queryString: match3?.[2] ?? "",
      hash
    };
  }
  const regex = /^(https?:)\/\/?([^\/\s?]+)(\/[^?]*)?(\?.*)?/;
  const match2 = urlWithoutHash.match(regex);
  if (!match2) {
    throw new Error(`Invalid external URL: ${url}`);
  }
  return {
    protocol: match2[1] ?? "https:",
    hostname: match2[2],
    pathname: match2[3] ?? "",
    queryString: match2[4]?.slice(1) ?? "",
    hash
  };
}
function constructNextUrl(baseUrl, path3) {
  const nextBasePath = NextConfig.basePath ?? "";
  const url = new URL(`${nextBasePath}${path3}`, baseUrl);
  return url.href;
}
function removeBasePath(path3) {
  const basePath = NextConfig.basePath;
  if (!basePath) {
    return path3;
  }
  if (path3 === basePath) {
    return "/";
  }
  return path3.startsWith(`${basePath}/`) ? path3.slice(basePath.length) : path3;
}
function convertToQueryString(query) {
  const searchParams = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((entry) => searchParams.append(key, entry));
    } else {
      searchParams.append(key, value);
    }
  });
  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : "";
}
function getMiddlewareMatch(middlewareManifest2, functionsManifest) {
  if (functionsManifest?.functions?.["/_middleware"]) {
    return functionsManifest.functions["/_middleware"].matchers?.map(({ regexp }) => new RegExp(regexp)) ?? [/.*/];
  }
  const rootMiddleware = middlewareManifest2.middleware["/"];
  if (!rootMiddleware?.matchers)
    return [];
  return rootMiddleware.matchers.map(({ regexp }) => new RegExp(regexp));
}
function escapeRegex(str, { isPath } = {}) {
  const result = str.replaceAll("(.)", "_\xB51_").replaceAll("(..)", "_\xB52_").replaceAll("(...)", "_\xB53_");
  return isPath ? result : result.replaceAll("+", "_\xB54_");
}
function unescapeRegex(str) {
  return str.replaceAll("_\xB51_", "(.)").replaceAll("_\xB52_", "(..)").replaceAll("_\xB53_", "(...)").replaceAll("_\xB54_", "+");
}
function convertBodyToReadableStream(method, body) {
  if (method === "GET" || method === "HEAD")
    return void 0;
  if (!body)
    return void 0;
  return new ReadableStream3({
    start(controller) {
      controller.enqueue(body);
      controller.close();
    }
  });
}
function normalizeLocationHeader(location, baseUrl, encodeQuery = false) {
  if (!URL.canParse(location)) {
    return location;
  }
  const locationURL = new URL(location);
  const origin = new URL(baseUrl).origin;
  let search = locationURL.search;
  if (encodeQuery && search) {
    search = `?${stringifyQs(parseQs(search.slice(1)))}`;
  }
  const href = `${locationURL.origin}${locationURL.pathname}${search}${locationURL.hash}`;
  if (locationURL.origin === origin) {
    return href.slice(origin.length);
  }
  return href;
}

// node_modules/@opennextjs/aws/dist/core/routingHandler.js
init_logger();
init_stream();

// node_modules/@opennextjs/aws/dist/core/routing/cacheInterceptor.js
import { createHash as createHash3 } from "node:crypto";

// node_modules/@opennextjs/aws/dist/utils/normalize-path.js
import path2 from "node:path";
function normalizeRepeatedSlashes(url) {
  const urlNoQuery = url.host + url.pathname;
  return `${url.protocol}//${urlNoQuery.replace(/\\/g, "/").replace(/\/\/+/g, "/")}${url.search}`;
}
function escapePathDelimiters(segment, escapeEncoded) {
  return segment.replace(new RegExp(`([/#?]${escapeEncoded ? "|%(2f|23|3f|5c)" : ""})`, "gi"), (char) => encodeURIComponent(char));
}
function decodePathParams(pathname) {
  return pathname.split("/").map((segment) => escapePathDelimiters(decodeURIComponent(segment), true)).join("/");
}

// node_modules/@opennextjs/aws/dist/core/routing/cacheInterceptor.js
init_stream();

// node_modules/@opennextjs/aws/dist/utils/cache.js
init_logger();
import { Buffer as Buffer3 } from "node:buffer";
import { createHash } from "node:crypto";

// node_modules/@opennextjs/aws/dist/utils/semver.js
function compareSemver(v1, operator, v2) {
  let versionDiff = 0;
  if (v1 === "latest") {
    versionDiff = 1;
  } else {
    if (/^[^\d]/.test(v1)) {
      v1 = v1.substring(1);
    }
    if (/^[^\d]/.test(v2)) {
      v2 = v2.substring(1);
    }
    const [major1, minor1 = 0, patch1 = 0] = v1.split(".").map(Number);
    const [major2, minor2 = 0, patch2 = 0] = v2.split(".").map(Number);
    if (Number.isNaN(major1) || Number.isNaN(major2)) {
      throw new Error("The major version is required.");
    }
    if (major1 !== major2) {
      versionDiff = major1 - major2;
    } else if (minor1 !== minor2) {
      versionDiff = minor1 - minor2;
    } else if (patch1 !== patch2) {
      versionDiff = patch1 - patch2;
    }
  }
  switch (operator) {
    case "=":
      return versionDiff === 0;
    case ">=":
      return versionDiff >= 0;
    case "<=":
      return versionDiff <= 0;
    case ">":
      return versionDiff > 0;
    case "<":
      return versionDiff < 0;
    default:
      throw new Error(`Unsupported operator: ${operator}`);
  }
}

// node_modules/@opennextjs/aws/dist/utils/cache.js
async function isStale(key, tags, lastModified) {
  if (!compareSemver(globalThis.nextVersion, ">=", "16.0.0")) {
    return false;
  }
  if (globalThis.openNextConfig.dangerous?.disableTagCache) {
    return false;
  }
  if (globalThis.tagCache.mode === "nextMode") {
    return tags.length === 0 ? false : await globalThis.tagCache.isStale?.(tags, lastModified) ?? false;
  }
  return await globalThis.tagCache.isStale?.(key, lastModified) ?? false;
}
async function hasBeenRevalidated(key, tags, cacheEntry) {
  if (globalThis.openNextConfig.dangerous?.disableTagCache) {
    return false;
  }
  const value = cacheEntry.value;
  if (!value) {
    return true;
  }
  if ("type" in cacheEntry && cacheEntry.type === "page") {
    return false;
  }
  const lastModified = cacheEntry.lastModified ?? Date.now();
  if (globalThis.tagCache.mode === "nextMode") {
    return tags.length === 0 ? false : await globalThis.tagCache.hasBeenRevalidated(tags, lastModified);
  }
  const _lastModified = await globalThis.tagCache.getLastModified(key, lastModified);
  return _lastModified === -1;
}
async function reportTagCacheResult(entry, result) {
  try {
    await entry.onTagCacheResult?.(result);
  } catch (e) {
    error("Failed to report the tag cache result", e);
  }
}
function getTagsFromValue(value) {
  if (!value) {
    return [];
  }
  try {
    const cacheTags = value.meta?.headers?.[CACHE_TAGS_HEADER]?.split(",") ?? [];
    return cacheTags;
  } catch (e) {
    return [];
  }
}

// node_modules/@opennextjs/aws/dist/utils/routeCacheKey.js
import { createHash as createHash2 } from "node:crypto";
var ROUTE_CACHE_DIRECTORY = "route-cache";
var DYNAMIC_ROUTE_REGEX = /\/\[[^/]+?\](?=\/|$)/;
function useRouteCacheKeys(nextVersion) {
  return compareSemver(nextVersion, ">=", "15.5.27") && compareSemver(nextVersion, "<", "16.0.0") || compareSemver(nextVersion, ">=", "16.3.8");
}
function normalizePagePath(page) {
  if (/^\/index(\/|$)/.test(page) && !DYNAMIC_ROUTE_REGEX.test(page)) {
    return `/index${page}`;
  }
  if (page === "/") {
    return "/index";
  }
  return page.startsWith("/") ? page : `/${page}`;
}
function normalizeAppPath(entry) {
  const pathname = entry.split("/").reduce((acc, segment, index, segments) => {
    if (!segment)
      return acc;
    if (segment.startsWith("(") && segment.endsWith(")"))
      return acc;
    if (segment.startsWith("@"))
      return acc;
    if ((segment === "page" || segment === "route") && index === segments.length - 1) {
      return acc;
    }
    return `${acc}/${segment}`;
  }, "");
  return pathname === "" ? "/" : pathname;
}
function compareAppPaths(a, b) {
  const aHasSlot = a.includes("/@");
  const bHasSlot = b.includes("/@");
  if (aHasSlot && !bHasSlot)
    return -1;
  if (!aHasSlot && bHasSlot)
    return 1;
  return a.localeCompare(b);
}
function selectAppPageEntry(route, appPaths) {
  let entry;
  for (const appPath of appPaths) {
    if (normalizeAppPath(appPath).replace(/%5F/g, "_") !== route)
      continue;
    if (entry === void 0 || compareAppPaths(entry, appPath) < 0) {
      entry = appPath;
    }
  }
  return entry;
}
function getRouteCacheOwner(sourceRoute, { appPaths, pagesManifest }) {
  const appEntry = selectAppPageEntry(sourceRoute, appPaths);
  if (appEntry) {
    return {
      kind: appEntry.endsWith("/route") ? "APP_ROUTE" : "APP_PAGE",
      sourceRoute: appEntry
    };
  }
  if (Object.hasOwn(pagesManifest, sourceRoute)) {
    return { kind: "PAGES", sourceRoute };
  }
  return void 0;
}
function normalizeLocalePath(pathname, locales) {
  const segment = pathname.split("/", 2)[1]?.toLowerCase();
  const locale = locales?.find((l) => l.toLowerCase() === segment);
  if (!locale) {
    return pathname;
  }
  return pathname.slice(locale.length + 1) || "/";
}
function getDynamicRouteCachePathname(pathname, locales) {
  if (normalizeLocalePath(pathname, locales) !== "/index") {
    return pathname;
  }
  return pathname.slice(0, -"/index".length) || "/";
}
function getPrerenderRouteCacheKey(pathname, manifests) {
  const { routes, dynamicRoutes } = manifests.prerenderManifest;
  const prerender = Object.hasOwn(routes, pathname) ? routes[pathname] : void 0;
  const fallback = !prerender && Object.hasOwn(dynamicRoutes, pathname) ? dynamicRoutes[pathname] : void 0;
  if (!prerender && !fallback) {
    return void 0;
  }
  const sourceRoute = prerender ? prerender.srcRoute : fallback?.fallbackSourceRoute ?? pathname;
  let owner;
  if (sourceRoute) {
    owner = getRouteCacheOwner(sourceRoute, manifests);
  } else {
    owner = getRouteCacheOwner(pathname, manifests);
    if (!owner && manifests.locales?.length) {
      const pagesOwner = getRouteCacheOwner(normalizeLocalePath(pathname, manifests.locales), manifests);
      owner = pagesOwner?.kind === "PAGES" ? pagesOwner : void 0;
    }
  }
  return owner ? getRouteCacheKey(pathname, owner) : void 0;
}
function getRouteCacheKey(pathname, owner) {
  const source = createHash2("sha256").update(owner.sourceRoute).digest("hex");
  return `/${ROUTE_CACHE_DIRECTORY}/${owner.kind}/${source}/$${normalizePagePath(pathname)}`;
}

// node_modules/@opennextjs/aws/dist/core/routing/cacheInterceptor.js
init_logger();

// node_modules/@opennextjs/aws/dist/core/routing/routeMatcher.js
var optionalLocalePrefixRegex = `^/(?:${RoutesManifest.locales.map((locale) => `${locale}/?`).join("|")})?`;
var optionalBasepathPrefixRegex = RoutesManifest.basePath ? `^${RoutesManifest.basePath}/?` : "^/";
var optionalPrefix = optionalLocalePrefixRegex.replace("^/", optionalBasepathPrefixRegex);
function routeMatcher(routeDefinitions) {
  const regexp = routeDefinitions.map((route) => ({
    page: route.page,
    regexp: new RegExp(route.regex.replace("^/", optionalPrefix))
  }));
  const appPathsSet = /* @__PURE__ */ new Set();
  const routePathsSet = /* @__PURE__ */ new Set();
  for (const [k, v] of Object.entries(AppPathRoutesManifest)) {
    if (k.endsWith("page")) {
      appPathsSet.add(v);
    } else if (k.endsWith("route")) {
      routePathsSet.add(v);
    }
  }
  return function matchRoute(path3) {
    const foundRoutes = regexp.filter((route) => route.regexp.test(path3));
    return foundRoutes.map((foundRoute) => {
      let routeType = "page";
      if (appPathsSet.has(foundRoute.page)) {
        routeType = "app";
      } else if (routePathsSet.has(foundRoute.page)) {
        routeType = "route";
      }
      return {
        route: foundRoute.page,
        type: routeType
      };
    });
  };
}
var staticRouteMatcher = routeMatcher([
  ...RoutesManifest.routes.static,
  ...getStaticAPIRoutes()
]);
var dynamicRouteMatcher = routeMatcher(RoutesManifest.routes.dynamic);
function getStaticAPIRoutes() {
  const createRouteDefinition = (route) => ({
    page: route,
    regex: `^${route}(?:/)?$`
  });
  const dynamicRoutePages = new Set(RoutesManifest.routes.dynamic.map(({ page }) => page));
  const pagesStaticAPIRoutes = Object.keys(PagesManifest).filter((route) => route.startsWith("/api/") && !dynamicRoutePages.has(route)).map(createRouteDefinition);
  const appPathsStaticAPIRoutes = Object.values(AppPathRoutesManifest).filter((route) => (route.startsWith("/api/") || route === "/api") && !dynamicRoutePages.has(route)).map(createRouteDefinition);
  return [...pagesStaticAPIRoutes, ...appPathsStaticAPIRoutes];
}

// node_modules/@opennextjs/aws/dist/core/routing/cacheInterceptor.js
var CACHE_ONE_YEAR = 60 * 60 * 24 * 365;
var CACHE_ONE_MONTH = 60 * 60 * 24 * 30;
function computeFinalRevalidate(path3, revalidate) {
  const routes = PrerenderManifest?.routes ?? {};
  const effectiveRevalidate = revalidate === void 0 && Object.hasOwn(routes, path3) ? routes[path3].initialRevalidateSeconds : revalidate;
  return effectiveRevalidate === void 0 || effectiveRevalidate === false ? CACHE_ONE_YEAR : effectiveRevalidate;
}
function getCacheTiming(path3, revalidate, lastModified) {
  const finalRevalidate = computeFinalRevalidate(path3, revalidate);
  const isSSG = finalRevalidate === CACHE_ONE_YEAR;
  const age = Math.round((Date.now() - (lastModified ?? 0)) / 1e3);
  const remainingTtl = Math.max(finalRevalidate - age, 1);
  return {
    revalidate,
    isSSG,
    remainingTtl,
    isStaleFromTime: !isSSG && remainingTtl === 1
  };
}
var VARY_HEADER = "RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Router-Segment-Prefetch, Next-Url";
var NEXT_SEGMENT_PREFETCH_HEADER = "next-router-segment-prefetch";
var NEXT_PRERENDER_HEADER = "x-nextjs-prerender";
var NEXT_POSTPONED_HEADER = "x-nextjs-postponed";
var MIDDLEWARE_SET_COOKIE_HEADER = "x-middleware-set-cookie";
function getCachedResponseHeaders(headers) {
  const result = {};
  for (const [key, value] of Object.entries(headers ?? {})) {
    const lowerKey = key.toLowerCase();
    if (value === void 0 || lowerKey === MIDDLEWARE_SET_COOKIE_HEADER || lowerKey === CACHE_TAGS_HEADER) {
      continue;
    }
    result[key] = value;
  }
  return result;
}
async function computeCacheControl(timing, body, host, lastModified, isStaleFromTag, revalidationPath, revalidationKey) {
  const { revalidate, isSSG, remainingTtl, isStaleFromTime } = timing;
  const hash = (str) => createHash3("md5").update(str).digest("hex");
  const etag = `"${hash(body)}"`;
  if (revalidate === 0) {
    return {
      [CACHE_CONTROL_HEADER]: NO_STORE_CACHE_CONTROL,
      [OPEN_NEXT_CACHE_HEADER]: "ERROR",
      etag
    };
  }
  const isStale2 = isStaleFromTime || isStaleFromTag;
  if (!isSSG || isStaleFromTag) {
    const sMaxAge = isStaleFromTag ? 1 : remainingTtl;
    debug("sMaxAge", {
      remainingTtl,
      lastModified,
      revalidate,
      isStaleFromTag
    });
    if (isStale2) {
      let url = NextConfig.trailingSlash && revalidationPath !== "/" ? `${revalidationPath}/` : revalidationPath;
      if (NextConfig.basePath) {
        url = `${NextConfig.basePath}${url}`;
      }
      await globalThis.queue.send({
        MessageBody: {
          host,
          url,
          eTag: etag,
          lastModified: lastModified ?? Date.now()
        },
        // The body differs per request type and per segment, so it must not be part of the id.
        MessageDeduplicationId: hash(`${revalidationKey}-${lastModified}`),
        MessageGroupId: generateMessageGroupId(revalidationKey)
      });
    }
    return {
      [CACHE_CONTROL_HEADER]: `s-maxage=${sMaxAge}, stale-while-revalidate=${CACHE_ONE_MONTH}`,
      [OPEN_NEXT_CACHE_HEADER]: isStale2 ? "STALE" : "HIT",
      etag
    };
  }
  return {
    [CACHE_CONTROL_HEADER]: `s-maxage=${CACHE_ONE_YEAR}, stale-while-revalidate=${CACHE_ONE_MONTH}`,
    [OPEN_NEXT_CACHE_HEADER]: "HIT",
    etag
  };
}
function getBodyForAppRouter(event, cachedValue) {
  if (cachedValue.type !== "app") {
    throw new Error("getBodyForAppRouter called with non-app cache value");
  }
  const segmentHeader = event.headers[NEXT_SEGMENT_PREFETCH_HEADER];
  if (typeof segmentHeader === "string" && cachedValue.segmentData) {
    if (Object.hasOwn(cachedValue.segmentData, segmentHeader)) {
      return {
        body: cachedValue.segmentData[segmentHeader],
        additionalHeaders: {
          [NEXT_PRERENDER_HEADER]: "1",
          [NEXT_POSTPONED_HEADER]: "2"
        }
      };
    }
    return void 0;
  }
  if (cachedValue.rsc === void 0) {
    return void 0;
  }
  return { body: cachedValue.rsc, additionalHeaders: {} };
}
async function generateResult(event, timing, cachedValue, lastModified, isStaleFromTag, revalidationPath, revalidationKey) {
  debug("Returning result from experimental cache");
  let body;
  let type = "application/octet-stream";
  let isDataRequest = false;
  let additionalHeaders = {};
  if (cachedValue.type === "app") {
    isDataRequest = event.headers.rsc === "1";
    if (isDataRequest) {
      const appRouterResult = getBodyForAppRouter(event, cachedValue);
      body = appRouterResult?.body;
      additionalHeaders = appRouterResult?.additionalHeaders ?? {};
    } else {
      body = cachedValue.html;
    }
    type = isDataRequest ? "text/x-component" : "text/html; charset=utf-8";
  } else if (cachedValue.type === "page") {
    isDataRequest = Boolean(event.query.__nextDataReq);
    body = isDataRequest ? JSON.stringify(cachedValue.json) : cachedValue.html;
    type = isDataRequest ? "application/json" : "text/html; charset=utf-8";
  } else {
    throw new Error("generateResult called with unsupported cache value type, only 'app' and 'page' are supported");
  }
  if (body === void 0) {
    debug("Missing body in the cache entry, falling back to the server");
    return void 0;
  }
  const cacheControl = await computeCacheControl(timing, body, event.headers.host, lastModified, isStaleFromTag, revalidationPath, revalidationKey);
  const statusCode = computeStatusCode(event.rewriteStatusCode, cachedValue.meta?.status);
  const headers = {
    ...cacheControl,
    "content-type": type,
    ...getCachedResponseHeaders(cachedValue.meta?.headers),
    vary: VARY_HEADER,
    ...additionalHeaders
  };
  fixCacheControlForError(headers, statusCode);
  return {
    type: "core",
    statusCode,
    body: toReadableStream(body, false),
    isBase64Encoded: false,
    headers
  };
}
function computeStatusCode(rewriteStatusCode, cachedStatusCode) {
  if (cachedStatusCode !== void 0 && cachedStatusCode !== 200) {
    return cachedStatusCode;
  }
  return rewriteStatusCode ?? cachedStatusCode ?? 200;
}
var routeCacheManifests;
function getRouteCacheManifests() {
  routeCacheManifests ??= {
    prerenderManifest: {
      routes: PrerenderManifest?.routes ?? {},
      dynamicRoutes: PrerenderManifest?.dynamicRoutes ?? {}
    },
    appPaths: Object.keys(AppPathsManifest ?? {}),
    pagesManifest: PagesManifest ?? {},
    locales: NextConfig.i18n?.locales
  };
  return routeCacheManifests;
}
function getCacheKey(event, localizedPath, resolvedRoutes) {
  if (!useRouteCacheKeys(globalThis.nextVersion)) {
    const isISR = Object.keys(PrerenderManifest?.routes ?? {}).includes(localizedPath) || Object.values(PrerenderManifest?.dynamicRoutes ?? {}).some((dr) => new RegExp(dr.routeRegex).test(localizedPath));
    if (!isISR)
      return void 0;
    return localizedPath === "/" ? "/index" : localizedPath;
  }
  const manifests = getRouteCacheManifests();
  if (Object.hasOwn(manifests.prerenderManifest.routes, localizedPath)) {
    const manifestKey = getPrerenderRouteCacheKey(localizedPath, manifests);
    const selectedRoute = resolvedRoutes?.[0];
    if (resolvedRoutes && !selectedRoute)
      return void 0;
    if (!selectedRoute)
      return manifestKey;
    const selectedOwner = getRouteCacheOwner(selectedRoute.route, manifests);
    if (!selectedOwner)
      return void 0;
    const selectedKey = getRouteCacheKey(localizedPath, selectedOwner);
    return selectedKey === manifestKey ? manifestKey : void 0;
  }
  const dynamicRoute = resolvedRoutes ? resolvedRoutes[0] : dynamicRouteMatcher(event.rawPath)[0];
  const dynamicPrerender = dynamicRoute ? manifests.prerenderManifest.dynamicRoutes[dynamicRoute.route] : void 0;
  if (!dynamicRoute || !dynamicPrerender || dynamicPrerender.fallback !== null) {
    return void 0;
  }
  const owner = getRouteCacheOwner(dynamicRoute.route, manifests);
  return owner ? getRouteCacheKey(getDynamicRouteCachePathname(localizedPath, manifests.locales), owner) : void 0;
}
async function cacheInterceptor(event, resolvedRoutes) {
  if (Boolean(event.headers["next-action"]) || Boolean(event.headers[PRERENDER_REVALIDATE_HEADER]))
    return event;
  if (event.method !== "GET" && event.method !== "HEAD")
    return event;
  const cookies = event.headers.cookie || "";
  const hasPreviewData = cookies.includes("__prerender_bypass") || cookies.includes("__next_preview_data");
  if (hasPreviewData) {
    debug("Preview mode detected, passing through to handler");
    return event;
  }
  const pathWithoutBasePath = removeBasePath(event.rawPath);
  let localizedPath = localizePathname(event, pathWithoutBasePath);
  localizedPath = localizedPath.replace(/\/$/, "");
  const revalidationPath = localizedPath || "/";
  try {
    localizedPath = decodePathParams(localizedPath) || "/";
  } catch {
    return event;
  }
  debug("Checking cache for", localizedPath, PrerenderManifest);
  const cacheKey = getCacheKey(event, localizedPath, resolvedRoutes);
  debug("cacheKey", cacheKey);
  if (cacheKey) {
    try {
      const cachedData = await globalThis.incrementalCache.get(cacheKey);
      debug("cached data in interceptor", cachedData);
      if (!cachedData?.value) {
        return event;
      }
      const { lastModified } = cachedData;
      const tags = getTagsFromValue(cachedData.value);
      const isRevalidated = !cachedData.shouldBypassTagCache && (cachedData.value.type === "app" || cachedData.value.type === "route") && await hasBeenRevalidated(cacheKey, tags, cachedData);
      const isStaleFromTag = !isRevalidated && !cachedData.shouldBypassTagCache && await isStale(cacheKey, tags, lastModified ?? Date.now());
      const timing = getCacheTiming(localizedPath, cachedData.value.revalidate, lastModified);
      await reportTagCacheResult(cachedData, {
        hasBeenRevalidated: isRevalidated,
        isStaleFromTag,
        isStaleFromTime: timing.isStaleFromTime
      });
      if (isRevalidated) {
        return event;
      }
      const host = event.headers.host;
      switch (cachedData?.value?.type) {
        case "app":
        case "page": {
          const result = await generateResult(event, timing, cachedData.value, lastModified, isStaleFromTag, revalidationPath, cacheKey);
          return result ?? event;
        }
        case "redirect": {
          const cacheControl = await computeCacheControl(timing, "", host, lastModified, isStaleFromTag, revalidationPath, cacheKey);
          return {
            type: "core",
            statusCode: cachedData.value.meta?.status ?? 307,
            body: emptyReadableStream(),
            headers: {
              ...getCachedResponseHeaders(cachedData.value.meta?.headers),
              ...cacheControl
            },
            isBase64Encoded: false
          };
        }
        case "route": {
          const cacheControl = await computeCacheControl(timing, cachedData.value.body, host, lastModified, isStaleFromTag, revalidationPath, cacheKey);
          const isBinary = isBinaryContentType(String(cachedData.value.meta?.headers?.["content-type"]));
          const statusCode = computeStatusCode(event.rewriteStatusCode, cachedData.value.meta?.status);
          const headers = {
            ...cacheControl,
            ...getCachedResponseHeaders(cachedData.value.meta?.headers),
            vary: VARY_HEADER
          };
          fixCacheControlForError(headers, statusCode);
          return {
            type: "core",
            statusCode,
            body: toReadableStream(cachedData.value.body, isBinary),
            headers,
            isBase64Encoded: isBinary
          };
        }
        default:
          return event;
      }
    } catch (e) {
      debug("Error while fetching cache", e);
      return event;
    }
  }
  return event;
}

// node_modules/path-to-regexp/dist.es2015/index.js
function lexer(str) {
  var tokens = [];
  var i = 0;
  while (i < str.length) {
    var char = str[i];
    if (char === "*" || char === "+" || char === "?") {
      tokens.push({ type: "MODIFIER", index: i, value: str[i++] });
      continue;
    }
    if (char === "\\") {
      tokens.push({ type: "ESCAPED_CHAR", index: i++, value: str[i++] });
      continue;
    }
    if (char === "{") {
      tokens.push({ type: "OPEN", index: i, value: str[i++] });
      continue;
    }
    if (char === "}") {
      tokens.push({ type: "CLOSE", index: i, value: str[i++] });
      continue;
    }
    if (char === ":") {
      var name = "";
      var j = i + 1;
      while (j < str.length) {
        var code = str.charCodeAt(j);
        if (
          // `0-9`
          code >= 48 && code <= 57 || // `A-Z`
          code >= 65 && code <= 90 || // `a-z`
          code >= 97 && code <= 122 || // `_`
          code === 95
        ) {
          name += str[j++];
          continue;
        }
        break;
      }
      if (!name)
        throw new TypeError("Missing parameter name at ".concat(i));
      tokens.push({ type: "NAME", index: i, value: name });
      i = j;
      continue;
    }
    if (char === "(") {
      var count = 1;
      var pattern = "";
      var j = i + 1;
      if (str[j] === "?") {
        throw new TypeError('Pattern cannot start with "?" at '.concat(j));
      }
      while (j < str.length) {
        if (str[j] === "\\") {
          pattern += str[j++] + str[j++];
          continue;
        }
        if (str[j] === ")") {
          count--;
          if (count === 0) {
            j++;
            break;
          }
        } else if (str[j] === "(") {
          count++;
          if (str[j + 1] !== "?") {
            throw new TypeError("Capturing groups are not allowed at ".concat(j));
          }
        }
        pattern += str[j++];
      }
      if (count)
        throw new TypeError("Unbalanced pattern at ".concat(i));
      if (!pattern)
        throw new TypeError("Missing pattern at ".concat(i));
      tokens.push({ type: "PATTERN", index: i, value: pattern });
      i = j;
      continue;
    }
    tokens.push({ type: "CHAR", index: i, value: str[i++] });
  }
  tokens.push({ type: "END", index: i, value: "" });
  return tokens;
}
function parse2(str, options) {
  if (options === void 0) {
    options = {};
  }
  var tokens = lexer(str);
  var _a = options.prefixes, prefixes = _a === void 0 ? "./" : _a, _b = options.delimiter, delimiter = _b === void 0 ? "/#?" : _b;
  var result = [];
  var key = 0;
  var i = 0;
  var path3 = "";
  var tryConsume = function(type) {
    if (i < tokens.length && tokens[i].type === type)
      return tokens[i++].value;
  };
  var mustConsume = function(type) {
    var value2 = tryConsume(type);
    if (value2 !== void 0)
      return value2;
    var _a2 = tokens[i], nextType = _a2.type, index = _a2.index;
    throw new TypeError("Unexpected ".concat(nextType, " at ").concat(index, ", expected ").concat(type));
  };
  var consumeText = function() {
    var result2 = "";
    var value2;
    while (value2 = tryConsume("CHAR") || tryConsume("ESCAPED_CHAR")) {
      result2 += value2;
    }
    return result2;
  };
  var isSafe = function(value2) {
    for (var _i = 0, delimiter_1 = delimiter; _i < delimiter_1.length; _i++) {
      var char2 = delimiter_1[_i];
      if (value2.indexOf(char2) > -1)
        return true;
    }
    return false;
  };
  var safePattern = function(prefix2) {
    var prev = result[result.length - 1];
    var prevText = prefix2 || (prev && typeof prev === "string" ? prev : "");
    if (prev && !prevText) {
      throw new TypeError('Must have text between two parameters, missing text after "'.concat(prev.name, '"'));
    }
    if (!prevText || isSafe(prevText))
      return "[^".concat(escapeString(delimiter), "]+?");
    return "(?:(?!".concat(escapeString(prevText), ")[^").concat(escapeString(delimiter), "])+?");
  };
  while (i < tokens.length) {
    var char = tryConsume("CHAR");
    var name = tryConsume("NAME");
    var pattern = tryConsume("PATTERN");
    if (name || pattern) {
      var prefix = char || "";
      if (prefixes.indexOf(prefix) === -1) {
        path3 += prefix;
        prefix = "";
      }
      if (path3) {
        result.push(path3);
        path3 = "";
      }
      result.push({
        name: name || key++,
        prefix,
        suffix: "",
        pattern: pattern || safePattern(prefix),
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    var value = char || tryConsume("ESCAPED_CHAR");
    if (value) {
      path3 += value;
      continue;
    }
    if (path3) {
      result.push(path3);
      path3 = "";
    }
    var open = tryConsume("OPEN");
    if (open) {
      var prefix = consumeText();
      var name_1 = tryConsume("NAME") || "";
      var pattern_1 = tryConsume("PATTERN") || "";
      var suffix = consumeText();
      mustConsume("CLOSE");
      result.push({
        name: name_1 || (pattern_1 ? key++ : ""),
        pattern: name_1 && !pattern_1 ? safePattern(prefix) : pattern_1,
        prefix,
        suffix,
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    mustConsume("END");
  }
  return result;
}
function compile(str, options) {
  return tokensToFunction(parse2(str, options), options);
}
function tokensToFunction(tokens, options) {
  if (options === void 0) {
    options = {};
  }
  var reFlags = flags(options);
  var _a = options.encode, encode = _a === void 0 ? function(x) {
    return x;
  } : _a, _b = options.validate, validate = _b === void 0 ? true : _b;
  var matches = tokens.map(function(token) {
    if (typeof token === "object") {
      return new RegExp("^(?:".concat(token.pattern, ")$"), reFlags);
    }
  });
  return function(data) {
    var path3 = "";
    for (var i = 0; i < tokens.length; i++) {
      var token = tokens[i];
      if (typeof token === "string") {
        path3 += token;
        continue;
      }
      var value = data ? data[token.name] : void 0;
      var optional = token.modifier === "?" || token.modifier === "*";
      var repeat = token.modifier === "*" || token.modifier === "+";
      if (Array.isArray(value)) {
        if (!repeat) {
          throw new TypeError('Expected "'.concat(token.name, '" to not repeat, but got an array'));
        }
        if (value.length === 0) {
          if (optional)
            continue;
          throw new TypeError('Expected "'.concat(token.name, '" to not be empty'));
        }
        for (var j = 0; j < value.length; j++) {
          var segment = encode(value[j], token);
          if (validate && !matches[i].test(segment)) {
            throw new TypeError('Expected all "'.concat(token.name, '" to match "').concat(token.pattern, '", but got "').concat(segment, '"'));
          }
          path3 += token.prefix + segment + token.suffix;
        }
        continue;
      }
      if (typeof value === "string" || typeof value === "number") {
        var segment = encode(String(value), token);
        if (validate && !matches[i].test(segment)) {
          throw new TypeError('Expected "'.concat(token.name, '" to match "').concat(token.pattern, '", but got "').concat(segment, '"'));
        }
        path3 += token.prefix + segment + token.suffix;
        continue;
      }
      if (optional)
        continue;
      var typeOfMessage = repeat ? "an array" : "a string";
      throw new TypeError('Expected "'.concat(token.name, '" to be ').concat(typeOfMessage));
    }
    return path3;
  };
}
function match(str, options) {
  var keys = [];
  var re = pathToRegexp(str, keys, options);
  return regexpToFunction(re, keys, options);
}
function regexpToFunction(re, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.decode, decode = _a === void 0 ? function(x) {
    return x;
  } : _a;
  return function(pathname) {
    var m = re.exec(pathname);
    if (!m)
      return false;
    var path3 = m[0], index = m.index;
    var params = /* @__PURE__ */ Object.create(null);
    var _loop_1 = function(i2) {
      if (m[i2] === void 0)
        return "continue";
      var key = keys[i2 - 1];
      if (key.modifier === "*" || key.modifier === "+") {
        params[key.name] = m[i2].split(key.prefix + key.suffix).map(function(value) {
          return decode(value, key);
        });
      } else {
        params[key.name] = decode(m[i2], key);
      }
    };
    for (var i = 1; i < m.length; i++) {
      _loop_1(i);
    }
    return { path: path3, index, params };
  };
}
function escapeString(str) {
  return str.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1");
}
function flags(options) {
  return options && options.sensitive ? "" : "i";
}
function regexpToRegexp(path3, keys) {
  if (!keys)
    return path3;
  var groupsRegex = /\((?:\?<(.*?)>)?(?!\?)/g;
  var index = 0;
  var execResult = groupsRegex.exec(path3.source);
  while (execResult) {
    keys.push({
      // Use parenthesized substring match if available, index otherwise
      name: execResult[1] || index++,
      prefix: "",
      suffix: "",
      modifier: "",
      pattern: ""
    });
    execResult = groupsRegex.exec(path3.source);
  }
  return path3;
}
function arrayToRegexp(paths, keys, options) {
  var parts = paths.map(function(path3) {
    return pathToRegexp(path3, keys, options).source;
  });
  return new RegExp("(?:".concat(parts.join("|"), ")"), flags(options));
}
function stringToRegexp(path3, keys, options) {
  return tokensToRegexp(parse2(path3, options), keys, options);
}
function tokensToRegexp(tokens, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.strict, strict = _a === void 0 ? false : _a, _b = options.start, start = _b === void 0 ? true : _b, _c = options.end, end = _c === void 0 ? true : _c, _d = options.encode, encode = _d === void 0 ? function(x) {
    return x;
  } : _d, _e = options.delimiter, delimiter = _e === void 0 ? "/#?" : _e, _f = options.endsWith, endsWith = _f === void 0 ? "" : _f;
  var endsWithRe = "[".concat(escapeString(endsWith), "]|$");
  var delimiterRe = "[".concat(escapeString(delimiter), "]");
  var route = start ? "^" : "";
  for (var _i = 0, tokens_1 = tokens; _i < tokens_1.length; _i++) {
    var token = tokens_1[_i];
    if (typeof token === "string") {
      route += escapeString(encode(token));
    } else {
      var prefix = escapeString(encode(token.prefix));
      var suffix = escapeString(encode(token.suffix));
      if (token.pattern) {
        if (keys)
          keys.push(token);
        if (prefix || suffix) {
          if (token.modifier === "+" || token.modifier === "*") {
            var mod = token.modifier === "*" ? "?" : "";
            route += "(?:".concat(prefix, "((?:").concat(token.pattern, ")(?:").concat(suffix).concat(prefix, "(?:").concat(token.pattern, "))*)").concat(suffix, ")").concat(mod);
          } else {
            route += "(?:".concat(prefix, "(").concat(token.pattern, ")").concat(suffix, ")").concat(token.modifier);
          }
        } else {
          if (token.modifier === "+" || token.modifier === "*") {
            throw new TypeError('Can not repeat "'.concat(token.name, '" without a prefix and suffix'));
          }
          route += "(".concat(token.pattern, ")").concat(token.modifier);
        }
      } else {
        route += "(?:".concat(prefix).concat(suffix, ")").concat(token.modifier);
      }
    }
  }
  if (end) {
    if (!strict)
      route += "".concat(delimiterRe, "?");
    route += !options.endsWith ? "$" : "(?=".concat(endsWithRe, ")");
  } else {
    var endToken = tokens[tokens.length - 1];
    var isEndDelimited = typeof endToken === "string" ? delimiterRe.indexOf(endToken[endToken.length - 1]) > -1 : endToken === void 0;
    if (!strict) {
      route += "(?:".concat(delimiterRe, "(?=").concat(endsWithRe, "))?");
    }
    if (!isEndDelimited) {
      route += "(?=".concat(delimiterRe, "|").concat(endsWithRe, ")");
    }
  }
  return new RegExp(route, flags(options));
}
function pathToRegexp(path3, keys, options) {
  if (path3 instanceof RegExp)
    return regexpToRegexp(path3, keys);
  if (Array.isArray(path3))
    return arrayToRegexp(path3, keys, options);
  return stringToRegexp(path3, keys, options);
}

// node_modules/@opennextjs/aws/dist/utils/forwardedAction.js
var FORWARDED_ACTION_PLACEHOLDER = "_forwarded-action";

// node_modules/@opennextjs/aws/dist/core/routing/matcher.js
init_stream();
init_logger();
var compiledRegExps = /* @__PURE__ */ new Map();
function getCompiledRegExp(pattern, flags2 = "") {
  const key = `/${pattern}/${flags2}`;
  let regExp = compiledRegExps.get(key);
  if (!regExp) {
    regExp = new RegExp(pattern, flags2);
    compiledRegExps.set(key, regExp);
  }
  regExp.lastIndex = 0;
  return regExp;
}
function getCustomRouteFlags() {
  return RoutesManifest.caseSensitive ? "" : "i";
}
function matchHasValue(value, pattern) {
  if (!value)
    return false;
  if (!pattern)
    return true;
  const candidate = Array.isArray(value) ? value.at(-1) : value;
  return candidate !== void 0 && getCompiledRegExp(`^${pattern}$`).test(candidate);
}
function getHostname(headers) {
  return headers.host?.split(":", 1)[0].toLowerCase();
}
function getSafeParamName(name) {
  return name.replaceAll(/[^a-zA-Z]/g, "");
}
var routeHasMatcher = (headers, cookies, query) => (redirect) => {
  switch (redirect.type) {
    case "header":
      return matchHasValue(headers[redirect.key.toLowerCase()], redirect.value);
    case "cookie":
      return matchHasValue(cookies[redirect.key], redirect.value);
    case "query":
      return matchHasValue(query[redirect.key], redirect.value);
    case "host":
      return matchHasValue(getHostname(headers), redirect.value);
    default:
      return false;
  }
};
function checkHas(matcher, has, inverted = false) {
  return has ? has.reduce((acc, cur) => {
    if (acc === false)
      return false;
    return inverted ? !matcher(cur) : matcher(cur);
  }, true) : true;
}
var getParamsFromSource = (source) => (value) => {
  debug("value", value);
  const _match = source(value);
  return _match ? _match.params : {};
};
var computeParamHas = (headers, cookies, query) => (has) => {
  if (!has.value) {
    let key;
    let value;
    switch (has.type) {
      case "header":
        key = has.key.toLowerCase();
        value = headers[key];
        break;
      case "cookie":
        key = has.key;
        value = cookies[key];
        break;
      case "query":
        key = has.key;
        value = query[key];
        break;
      case "host":
        return {};
    }
    return value ? { [getSafeParamName(key)]: value } : {};
  }
  const matcher = getCompiledRegExp(`^${has.value}$`);
  const fromSource = (value, implicitKey) => {
    const matches = value.match(matcher);
    if (matches?.groups)
      return matches.groups;
    return implicitKey && matches?.[0] ? { [implicitKey]: matches[0] } : {};
  };
  switch (has.type) {
    case "header":
      return fromSource(headers[has.key.toLowerCase()] ?? "");
    case "cookie":
      return fromSource(cookies[has.key] ?? "");
    case "query":
      return fromSource(Array.isArray(query[has.key]) ? query[has.key].at(-1) ?? "" : query[has.key] ?? "");
    case "host":
      return fromSource(getHostname(headers) ?? "", "host");
  }
};
function compileNonPath(value, params) {
  if (!value.includes(":"))
    return value;
  let compiledValue = value;
  for (const key of Object.keys(params)) {
    if (!compiledValue.includes(`:${key}`))
      continue;
    const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    compiledValue = compiledValue.replace(getCompiledRegExp(`:${escapedKey}\\*`, "g"), `:${key}--ESCAPED_PARAM_ASTERISKS`).replace(getCompiledRegExp(`:${escapedKey}\\?`, "g"), `:${key}--ESCAPED_PARAM_QUESTION`).replace(getCompiledRegExp(`:${escapedKey}\\+`, "g"), `:${key}--ESCAPED_PARAM_PLUS`).replace(getCompiledRegExp(`:${escapedKey}(?!\\w)`, "g"), `--ESCAPED_PARAM_COLON${key}`);
  }
  compiledValue = compiledValue.replace(/(:|\*|\?|\+|\(|\)|\{|\})/g, "\\$1").replaceAll("--ESCAPED_PARAM_PLUS", "+").replaceAll("--ESCAPED_PARAM_COLON", ":").replaceAll("--ESCAPED_PARAM_QUESTION", "?").replaceAll("--ESCAPED_PARAM_ASTERISKS", "*");
  return compile(`/${compiledValue}`, { validate: false })(params).slice(1);
}
function compileQueryString(queryString, params) {
  return queryString.split("&").map((part) => {
    const separator = part.indexOf("=");
    if (separator === -1)
      return part;
    const key = part.slice(0, separator + 1);
    return `${key}${compileNonPath(part.slice(separator + 1), params)}`;
  }).join("&");
}
function getNextConfigHeaders(event, configHeaders) {
  if (!configHeaders) {
    return {};
  }
  const matcher = routeHasMatcher(event.headers, event.cookies, event.query);
  const computeHas = computeParamHas(event.headers, event.cookies, event.query);
  const requestHeaders = {};
  const localizedRawPath = localizePath(event);
  for (const { headers, has, missing, regex, source, locale } of configHeaders) {
    const path3 = locale === false ? event.rawPath : localizedRawPath;
    if (getCompiledRegExp(regex, getCustomRouteFlags()).test(path3) && checkHas(matcher, has) && checkHas(matcher, missing, true)) {
      const fromSource = match(source);
      const _match = fromSource(path3);
      const params = {
        ..._match ? _match.params : {},
        ...has?.reduce((acc, cur) => {
          return Object.assign(acc, computeHas(cur));
        }, {})
      };
      const hasParams = Object.keys(params).length > 0;
      headers.forEach((h) => {
        try {
          const key = hasParams ? compileNonPath(h.key, params) : h.key;
          const value = hasParams ? compileNonPath(h.value, params) : h.value;
          requestHeaders[key.toLowerCase()] = value;
        } catch {
          debug(`Error matching header ${h.key} with value ${h.value}`);
          requestHeaders[h.key.toLowerCase()] = h.value;
        }
      });
    }
  }
  return requestHeaders;
}
function handleRewrites(event, rewrites, appendParamsToQuery = true, flags2 = "") {
  const { rawPath, headers, query, cookies, url } = event;
  const localizedRawPath = localizePath(event);
  const matcher = routeHasMatcher(headers, cookies, query);
  const computeHas = computeParamHas(headers, cookies, query);
  const rewrite = rewrites.find((route) => {
    const path3 = route.locale === false ? rawPath : localizedRawPath;
    return getCompiledRegExp(route.regex, flags2).test(path3) && checkHas(matcher, route.has) && checkHas(matcher, route.missing, true);
  });
  let finalQuery = query;
  let rewrittenUrl = url;
  const isExternalRewrite = isExternal(rewrite?.destination);
  debug("isExternalRewrite", isExternalRewrite);
  if (rewrite) {
    const { pathname, protocol, hostname, queryString, hash } = getUrlParts(rewrite.destination, isExternalRewrite);
    const pathToUse = rewrite.locale === false ? rawPath : localizedRawPath;
    debug("urlParts", { pathname, protocol, hostname, queryString, hash });
    const compileOptions = { validate: false };
    const toDestinationPath = compile(escapeRegex(pathname, { isPath: true }), compileOptions);
    const toDestinationHost = compile(escapeRegex(hostname).replace(/:(\d+)$/, "\\:$1"), { ...compileOptions, encode: encodeURIComponent });
    const params = {
      // params for the source
      ...getParamsFromSource(match(escapeRegex(rewrite.source, { isPath: true })))(pathToUse),
      // params for the has
      ...rewrite.has?.reduce((acc, cur) => {
        return Object.assign(acc, computeHas(cur));
      }, {})
    };
    const isUsingParams = Object.keys(params).length > 0;
    const queryParams = Object.fromEntries(Object.entries(params).filter(([key]) => key !== "nextInternalLocale"));
    const destinationParams = [
      ...parse2(escapeRegex(`${pathname}${hash}`, { isPath: true })),
      ...hostname ? parse2(escapeRegex(hostname).replace(/:(\d+)$/, "\\:$1")) : []
    ].flatMap((token) => typeof token === "string" ? [] : [String(token.name)]);
    let rewrittenQuery = queryString;
    let rewrittenHost = hostname;
    let rewrittenHash = hash;
    let rewrittenPath = unescapeRegex(toDestinationPath(params));
    if (pathname.startsWith("/") && !rewrittenPath.startsWith("/")) {
      rewrittenPath = `/${rewrittenPath}`;
    }
    if (isUsingParams) {
      rewrittenHost = unescapeRegex(toDestinationHost(params));
      rewrittenQuery = compileQueryString(queryString, params);
      rewrittenHash = compileNonPath(hash, params);
    }
    if (NextConfig.i18n && !isExternalRewrite) {
      const basePath = NextConfig.basePath ?? "";
      const pathPrefix = basePath && rewrittenPath.startsWith(`${basePath}/`) ? basePath : "";
      const pathname2 = rewrittenPath.slice(pathPrefix.length);
      const localeEnd = pathname2.indexOf("/", 1);
      if (localeEnd !== -1 && pathname2.startsWith("/api/", localeEnd) && isLocalizedPath(pathname2)) {
        rewrittenPath = `${pathPrefix}${pathname2.slice(localeEnd)}`;
      }
    }
    rewrittenUrl = isExternalRewrite ? `${protocol}//${rewrittenHost}${rewrittenPath}` : new URL(rewrittenPath, event.url).href;
    const destinationQuery = convertFromQueryString(rewrittenQuery);
    finalQuery = {
      ...query,
      ...!appendParamsToQuery || Object.keys(queryParams).some((key) => destinationParams.includes(key)) ? {} : queryParams,
      ...destinationQuery
    };
    rewrittenUrl += convertToQueryString(finalQuery);
    rewrittenUrl += rewrittenHash;
    debug("rewrittenUrl", { rewrittenUrl, finalQuery, isUsingParams });
  }
  return {
    internalEvent: {
      ...event,
      query: finalQuery,
      rawPath: new URL(rewrittenUrl).pathname,
      url: rewrittenUrl
    },
    __rewrite: rewrite,
    isExternalRewrite
  };
}
function handleBeforeFilesRewrites(event, rewrites) {
  let result = {
    internalEvent: event,
    __rewrite: void 0,
    isExternalRewrite: false
  };
  for (const rewrite of rewrites) {
    const rewriteResult = handleRewrites(result.internalEvent, [rewrite]);
    if (!rewriteResult.__rewrite)
      continue;
    result = rewriteResult;
    if (result.isExternalRewrite)
      break;
  }
  return result;
}
function handleRepeatedSlashRedirect(event) {
  if (event.rawPath.match(/(\\|\/\/)/)) {
    return {
      type: event.type,
      statusCode: 308,
      headers: {
        Location: normalizeRepeatedSlashes(new URL(event.url))
      },
      body: emptyReadableStream(),
      isBase64Encoded: false
    };
  }
  return false;
}
function handleTrailingSlashRedirect(event) {
  const url = new URL(event.rawPath, "http://localhost");
  if (
    // Someone is trying to redirect to a different origin, let's not do that
    url.host !== "localhost" || NextConfig.skipTrailingSlashRedirect
  ) {
    return false;
  }
  const emptyBody = emptyReadableStream();
  if (NextConfig.trailingSlash && // Data requests (`/_next/data/<buildId>/*.json`) are never redirected, as with Next.js.
  // The header is set by `fixDataPage`, a client supplied value is removed by the routing handler.
  // The `__nextDataReq` query parameter can not be used as it is set by the client.
  event.headers["x-nextjs-data"] !== "1" && !event.rawPath.endsWith("/") && !event.rawPath.match(/[\w-]+\.[\w]+$/g)) {
    const headersLocation = event.url.split("?");
    return {
      type: event.type,
      statusCode: 308,
      headers: {
        Location: `${headersLocation[0]}/${headersLocation[1] ? `?${headersLocation[1]}` : ""}`
      },
      body: emptyBody,
      isBase64Encoded: false
    };
  }
  if (!NextConfig.trailingSlash && event.rawPath.endsWith("/") && event.rawPath !== "/") {
    const queryIndex = event.url.indexOf("?");
    const pathname = queryIndex === -1 ? event.url : event.url.slice(0, queryIndex);
    const search = queryIndex === -1 ? "" : event.url.slice(queryIndex + 1);
    let query = search;
    if (event.headers["x-nextjs-data"] === "1") {
      query = query.split("&").filter((param) => param !== "__nextDataReq=1").join("&");
    }
    return {
      type: event.type,
      statusCode: 308,
      headers: {
        Location: `${pathname.replace(/\/$/, "")}${query ? `?${query}` : ""}`
      },
      body: emptyBody,
      isBase64Encoded: false
    };
  }
  return false;
}
function handleRedirects(event, redirects) {
  const repeatedSlashRedirect = handleRepeatedSlashRedirect(event);
  if (repeatedSlashRedirect)
    return repeatedSlashRedirect;
  const trailingSlashRedirect = handleTrailingSlashRedirect(event);
  if (trailingSlashRedirect)
    return trailingSlashRedirect;
  const localeRedirect = handleLocaleRedirect(event);
  if (localeRedirect)
    return localeRedirect;
  const { internalEvent, __rewrite } = handleRewrites(event, redirects.filter((r) => !r.internal), false, getCustomRouteFlags());
  if (__rewrite && !__rewrite.internal) {
    return {
      type: event.type,
      statusCode: __rewrite.statusCode ?? 308,
      headers: {
        Location: internalEvent.url
      },
      body: emptyReadableStream(),
      isBase64Encoded: false
    };
  }
}
function fixDataPage(internalEvent, buildId) {
  const { rawPath, query } = internalEvent;
  const basePath = NextConfig.basePath ?? "";
  const dataPrefix = `${basePath}/_next/data/`;
  if (!rawPath.startsWith("/_next/data/") && !rawPath.startsWith(dataPrefix)) {
    return internalEvent;
  }
  const dataPattern = `${dataPrefix}${buildId}/`;
  if (!rawPath.startsWith(dataPattern)) {
    return {
      type: internalEvent.type,
      statusCode: 404,
      body: toReadableStream("{}"),
      headers: {
        "Content-Type": "application/json"
      },
      isBase64Encoded: false
    };
  }
  if (rawPath.endsWith(".json")) {
    const newPath = `${basePath}${rawPath.slice(dataPattern.length - 1, -".json".length).replace(/^\/index$/, "/")}`;
    query.__nextDataReq = "1";
    return {
      ...internalEvent,
      rawPath: newPath,
      query,
      headers: {
        ...internalEvent.headers,
        "x-nextjs-data": "1"
      },
      // Concatenate with the origin rather than resolving `newPath` as a relative URL
      // so that the path can never change the origin (e.g. `//evil.com/x`)
      url: new URL(`${new URL(internalEvent.url).origin}${newPath}${convertToQueryString(query)}`).href
    };
  }
  return internalEvent;
}
function isForwardedServerAction({ method, headers }, path3, routeRegex) {
  if (method !== "POST" || headers["next-action"] === void 0 || !headers["x-action-forwarded"]) {
    return false;
  }
  const params = getCompiledRegExp(routeRegex).exec(path3)?.slice(1);
  return params?.every((param) => param?.split("/").every((segment) => segment === FORWARDED_ACTION_PLACEHOLDER)) ?? false;
}
function handleFallbackFalse(internalEvent, prerenderManifest) {
  const basePath = NextConfig.basePath ?? "";
  const path3 = removeBasePath(internalEvent.rawPath);
  if (basePath && path3 === internalEvent.rawPath) {
    return {
      event: internalEvent,
      isISR: false
    };
  }
  const { dynamicRoutes = {}, routes = {} } = prerenderManifest ?? {};
  const prerenderedFallbackRoutes = Object.entries(dynamicRoutes).filter(([, { fallback }]) => fallback === false);
  const routeFallback = prerenderedFallbackRoutes.some(([, { routeRegex }]) => getCompiledRegExp(routeRegex).test(path3));
  const locales = NextConfig.i18n?.locales;
  const routesAlreadyHaveLocale = locales?.includes(path3.split("/")[1]) || // If we don't use locales, we don't need to add the default locale
  locales === void 0;
  let localizedPath = routesAlreadyHaveLocale ? path3 : `/${NextConfig.i18n?.defaultLocale}${path3}`;
  if (
    // Not if localizedPath is "/" tho, because that would not make it find `isPregenerated` below since it would be try to match an empty string.
    localizedPath !== "/" && NextConfig.trailingSlash && localizedPath.endsWith("/")
  ) {
    localizedPath = localizedPath.slice(0, -1);
  }
  const matchedStaticRoute = staticRouteMatcher(`${basePath}${localizedPath}`);
  const prerenderedFallbackRoutesName = prerenderedFallbackRoutes.map(([name]) => name);
  const matchedRoutes = dynamicRouteMatcher(`${basePath}${localizedPath}`);
  const matchedDynamicRoute = matchedRoutes.filter(({ route }) => !prerenderedFallbackRoutesName.includes(route));
  const [routedTo] = matchedRoutes;
  const isForwardedAction = routedTo?.type === "app" && prerenderedFallbackRoutesName.includes(routedTo.route) && isForwardedServerAction(internalEvent, path3, dynamicRoutes[routedTo.route].routeRegex);
  let isPregenerated = false;
  try {
    isPregenerated = Object.hasOwn(routes, decodePathParams(localizedPath));
  } catch {
  }
  if (routeFallback && !isPregenerated && matchedStaticRoute.length === 0 && matchedDynamicRoute.length === 0 && !isForwardedAction) {
    return {
      event: {
        ...internalEvent,
        rawPath: "/404",
        url: constructNextUrl(internalEvent.url, "/404"),
        headers: {
          ...internalEvent.headers,
          "x-invoke-status": "404"
        }
      },
      isISR: false
    };
  }
  return {
    event: internalEvent,
    isISR: !isForwardedAction && (routeFallback || isPregenerated)
  };
}

// node_modules/@opennextjs/aws/dist/core/routing/middleware.js
init_util();
init_stream();
init_utils();
var middlewareManifest = MiddlewareManifest;
var functionsConfigManifest = FunctionsConfigManifest;
var middleMatch = getMiddlewareMatch(middlewareManifest, functionsConfigManifest);
var REDIRECTS = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]);
var MIDDLEWARE_SET_COOKIE_HEADER2 = "x-middleware-set-cookie";
function defaultMiddlewareLoader() {
  return Promise.resolve().then(() => (init_edgeFunctionHandler(), edgeFunctionHandler_exports));
}
async function handleMiddleware(internalEvent, initialSearch, middlewareLoader = defaultMiddlewareLoader) {
  const headers = internalEvent.headers;
  if (headers[ISR_HEADER] && headers[PRERENDER_REVALIDATE_HEADER] === PrerenderManifest?.preview?.previewModeId)
    return internalEvent;
  const normalizedPath = localizePath(internalEvent);
  const matchPaths = /* @__PURE__ */ new Set([
    normalizedPath,
    localizePath(internalEvent, "default")
  ]);
  const hasMatch = [...matchPaths].some((path3) => {
    let decodedPath;
    try {
      decodedPath = decodeURIComponent(path3);
    } catch {
    }
    return middleMatch.some((r) => r.test(path3) || decodedPath !== void 0 && r.test(decodedPath));
  });
  if (!hasMatch)
    return internalEvent;
  const initialUrl = new URL(normalizedPath, internalEvent.url);
  initialUrl.search = initialSearch;
  const url = initialUrl.href;
  const middleware = await middlewareLoader();
  const result = await middleware.default({
    // `geo` is pre Next 15.
    geo: {
      // The city name is percent-encoded.
      // See https://github.com/vercel/vercel/blob/4cb6143/packages/functions/src/headers.ts#L94C19-L94C37
      city: decodeURIComponent(headers["x-open-next-city"]),
      country: headers["x-open-next-country"],
      region: headers["x-open-next-region"],
      latitude: headers["x-open-next-latitude"],
      longitude: headers["x-open-next-longitude"]
    },
    headers,
    method: internalEvent.method || "GET",
    nextConfig: {
      basePath: NextConfig.basePath,
      i18n: NextConfig.i18n,
      trailingSlash: NextConfig.trailingSlash
    },
    url,
    body: convertBodyToReadableStream(internalEvent.method, internalEvent.body)
  });
  const statusCode = result.status;
  const responseHeaders = result.headers;
  const reqHeaders = {};
  const resHeaders = {};
  let middlewareSetCookie;
  const filteredHeaders = [
    "x-middleware-override-headers",
    "x-middleware-next",
    "x-middleware-rewrite",
    "x-middleware-redirect",
    "x-middleware-refresh",
    // We need to drop `content-encoding` because it will be decoded
    "content-encoding"
  ];
  const xMiddlewareKey = "x-middleware-request-";
  responseHeaders.forEach((value, key) => {
    const normalizedKey = key.toLowerCase();
    if (normalizedKey.startsWith(xMiddlewareKey)) {
      const k = normalizedKey.substring(xMiddlewareKey.length);
      reqHeaders[k] = value;
    } else {
      if (filteredHeaders.includes(normalizedKey))
        return;
      if (normalizedKey === MIDDLEWARE_SET_COOKIE_HEADER2) {
        middlewareSetCookie = value;
        return;
      }
      if (normalizedKey === "set-cookie")
        return;
      if (REDIRECTS.has(statusCode) && normalizedKey === "location") {
        resHeaders[normalizedKey] = normalizeLocationHeader(value, internalEvent.url);
      } else {
        resHeaders[normalizedKey] = value;
      }
    }
  });
  const setCookies = responseHeaders.getSetCookie().flatMap((maybeCompoundCookie) => parseSetCookieHeader(maybeCompoundCookie));
  if (setCookies.length > 0) {
    resHeaders["set-cookie"] = setCookies;
  }
  const overrideHeaders = responseHeaders.get("x-middleware-override-headers");
  const overriddenHeaders = overrideHeaders === null ? void 0 : new Set(overrideHeaders.split(",").map((key) => key.trim().toLowerCase()));
  const newHeaders = Object.fromEntries([...Object.entries(internalEvent.headers), ...Object.entries(reqHeaders)].map(([key, value]) => [key.toLowerCase(), value]).filter(([key]) => !overriddenHeaders || overriddenHeaders.has(key)));
  if (middlewareSetCookie !== void 0) {
    newHeaders[MIDDLEWARE_SET_COOKIE_HEADER2] = middlewareSetCookie;
  }
  const rewriteUrl = responseHeaders.get("x-middleware-rewrite");
  let isExternalRewrite = false;
  let middlewareQuery = internalEvent.query;
  let newUrl = internalEvent.url;
  if (rewriteUrl) {
    newUrl = rewriteUrl;
    if (isExternal(newUrl, internalEvent.headers.host)) {
      isExternalRewrite = true;
    } else {
      const rewriteUrlObject = new URL(rewriteUrl);
      middlewareQuery = getQueryFromSearchParams(rewriteUrlObject.searchParams);
      if ("__nextDataReq" in internalEvent.query) {
        middlewareQuery.__nextDataReq = internalEvent.query.__nextDataReq;
      }
    }
  }
  if (!rewriteUrl && !responseHeaders.get("x-middleware-next")) {
    const body = result.body ?? emptyReadableStream();
    return {
      type: internalEvent.type,
      statusCode,
      headers: resHeaders,
      body,
      isBase64Encoded: false
    };
  }
  return {
    responseHeaders: resHeaders,
    url: newUrl,
    rawPath: new URL(newUrl).pathname,
    type: internalEvent.type,
    headers: newHeaders,
    body: internalEvent.body,
    method: internalEvent.method,
    query: middlewareQuery,
    cookies: internalEvent.cookies,
    remoteAddress: internalEvent.remoteAddress,
    isExternalRewrite,
    rewriteStatusCode: rewriteUrl && !isExternalRewrite ? statusCode : void 0
  };
}

// node_modules/@opennextjs/aws/dist/core/routing/routeParamPlaceholder.js
var PLACEHOLDER_REGEX = /\[\[\.\.\.[^\]]+\]\]|\[(?:\.\.\.)?[^\]]+\]/g;
var OPENING_BRACKET_REGEX = /\[|%5b/i;
function hasRouteParamPlaceholder(pathname) {
  if (!OPENING_BRACKET_REGEX.test(pathname)) {
    return false;
  }
  const placeholders = new Set(dynamicRouteMatcher(pathname).filter(({ type }) => type === "app").flatMap(({ route }) => route.match(PLACEHOLDER_REGEX) ?? []));
  return placeholders.size > 0 && pathname.split("/").some((segment) => placeholders.has(safeDecode(segment)));
}
function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return "";
  }
}

// node_modules/@opennextjs/aws/dist/core/routingHandler.js
var MIDDLEWARE_HEADER_PREFIX = "x-middleware-response-";
var MIDDLEWARE_HEADER_PREFIX_LEN = MIDDLEWARE_HEADER_PREFIX.length;
var INTERNAL_HEADER_PREFIX = "x-opennext-";
var NEXT_CONFIG_HEADER_PREFIX = `${INTERNAL_HEADER_PREFIX}next-config-response-`;
var NEXT_CONFIG_HEADER_PREFIX_LEN = NEXT_CONFIG_HEADER_PREFIX.length;
var INTERNAL_HEADER_INITIAL_URL = `${INTERNAL_HEADER_PREFIX}initial-url`;
var INTERNAL_HEADER_LOCALE = `${INTERNAL_HEADER_PREFIX}locale`;
var INTERNAL_HEADER_RESOLVED_ROUTES = `${INTERNAL_HEADER_PREFIX}resolved-routes`;
var INTERNAL_HEADER_REWRITE_STATUS_CODE = `${INTERNAL_HEADER_PREFIX}rewrite-status-code`;
var INTERNAL_EVENT_REQUEST_ID = `${INTERNAL_HEADER_PREFIX}request-id`;
var geoHeaderToNextHeader = {
  "x-open-next-city": "x-vercel-ip-city",
  "x-open-next-country": "x-vercel-ip-country",
  "x-open-next-region": "x-vercel-ip-country-region",
  "x-open-next-latitude": "x-vercel-ip-latitude",
  "x-open-next-longitude": "x-vercel-ip-longitude"
};
var NEXT_INTERNAL_HEADERS = [
  "x-middleware-rewrite",
  "x-middleware-redirect",
  "x-middleware-set-cookie",
  "x-middleware-skip",
  "x-middleware-override-headers",
  "x-middleware-next",
  "x-now-route-matches",
  "x-matched-path",
  "x-nextjs-data",
  "x-next-resume-state-length",
  "next-resume"
];
function applyResponseHeaders(eventOrResult, nextConfigHeaders, middlewareHeaders) {
  const isResult = isInternalResult(eventOrResult);
  const headers = eventOrResult.headers;
  const addHeaders = (source, keyPrefix) => {
    for (const [key, value] of Object.entries(source)) {
      if (value) {
        headers[keyPrefix + key] = Array.isArray(value) ? value.join(",") : value;
      }
    }
  };
  addHeaders(middlewareHeaders, isResult ? "" : MIDDLEWARE_HEADER_PREFIX);
  addHeaders(nextConfigHeaders, isResult ? "" : NEXT_CONFIG_HEADER_PREFIX);
}
async function routingHandler(initialEvent, { assetResolver }) {
  let event = initialEvent;
  try {
    const { origin, pathname: normalizedPath } = new URL(event.url);
    if (normalizedPath !== event.rawPath) {
      const queryIndex = event.url.indexOf("?");
      event = {
        ...event,
        rawPath: normalizedPath,
        url: `${origin}${normalizedPath}${queryIndex === -1 ? "" : event.url.slice(queryIndex)}`
      };
    }
    for (const [openNextGeoName, nextGeoName] of Object.entries(geoHeaderToNextHeader)) {
      const value = event.headers[openNextGeoName];
      if (value) {
        event.headers[nextGeoName] = value;
      }
    }
    for (const key of Object.keys(event.headers)) {
      const lowerCaseKey = key.toLowerCase();
      if (lowerCaseKey.startsWith(INTERNAL_HEADER_PREFIX) || lowerCaseKey.startsWith(MIDDLEWARE_HEADER_PREFIX) || NEXT_INTERNAL_HEADERS.includes(lowerCaseKey)) {
        delete event.headers[key];
      }
    }
    let nextConfigHeaders = getNextConfigHeaders(event, ConfigHeaders);
    let eventOrResult = fixDataPage(event, BuildId);
    if (isInternalResult(eventOrResult)) {
      return eventOrResult;
    }
    if (eventOrResult.rawPath !== new URL(eventOrResult.url).pathname) {
      return {
        type: eventOrResult.type,
        statusCode: 404,
        body: emptyReadableStream(),
        headers: {
          "cache-control": NO_STORE_CACHE_CONTROL
        },
        isBase64Encoded: false
      };
    }
    const redirect = handleRedirects(eventOrResult, RoutesManifest.redirects);
    if (redirect) {
      redirect.headers.Location = normalizeLocationHeader(redirect.headers.Location, event.url, true);
      debug("redirect", redirect);
      return redirect;
    }
    const middlewareEventOrResult = await handleMiddleware(
      eventOrResult,
      // We need to pass the initial search without any decoding
      // TODO: we'd need to refactor InternalEvent to include the initial querystring directly
      // Should be done in another PR because it is a breaking change
      new URL(event.url).search
    );
    if (isInternalResult(middlewareEventOrResult)) {
      return middlewareEventOrResult;
    }
    const middlewareHeadersPrioritized = globalThis.openNextConfig.dangerous?.middlewareHeadersOverrideNextConfigHeaders ?? false;
    const middlewareHeaders = middlewareEventOrResult.responseHeaders ?? {};
    if (middlewareHeadersPrioritized) {
      nextConfigHeaders = Object.fromEntries(Object.entries(nextConfigHeaders).filter(([key]) => !Object.hasOwn(middlewareHeaders, key)));
    }
    let isExternalRewrite = middlewareEventOrResult.isExternalRewrite ?? false;
    eventOrResult = middlewareEventOrResult;
    if (!isExternalRewrite) {
      const beforeRewrite = handleBeforeFilesRewrites(eventOrResult, RoutesManifest.rewrites.beforeFiles);
      eventOrResult = beforeRewrite.internalEvent;
      isExternalRewrite = beforeRewrite.isExternalRewrite;
      if (!isExternalRewrite) {
        const assetResult = await assetResolver?.maybeGetAssetResult?.(eventOrResult);
        if (assetResult) {
          applyResponseHeaders(assetResult, nextConfigHeaders, middlewareHeaders);
          return assetResult;
        }
      }
    }
    const foundStaticRoute = staticRouteMatcher(eventOrResult.rawPath);
    const isStaticRoute = !isExternalRewrite && foundStaticRoute.length > 0;
    if (!(isStaticRoute || isExternalRewrite)) {
      const afterRewrite = handleRewrites(eventOrResult, RoutesManifest.rewrites.afterFiles);
      eventOrResult = afterRewrite.internalEvent;
      isExternalRewrite = afterRewrite.isExternalRewrite;
    }
    let isISR = false;
    if (!isExternalRewrite) {
      const fallbackResult = handleFallbackFalse(eventOrResult, PrerenderManifest);
      eventOrResult = fallbackResult.event;
      isISR = fallbackResult.isISR;
    }
    const foundDynamicRoute = dynamicRouteMatcher(eventOrResult.rawPath);
    const isDynamicRoute = !isExternalRewrite && foundDynamicRoute.length > 0;
    if (!(isDynamicRoute || isStaticRoute || isExternalRewrite)) {
      const fallbackRewrites = handleRewrites(eventOrResult, RoutesManifest.rewrites.fallback);
      eventOrResult = fallbackRewrites.internalEvent;
      isExternalRewrite = fallbackRewrites.isExternalRewrite;
    }
    const isNextImageRoute = eventOrResult.rawPath.startsWith("/_next/image");
    const isRouteFoundBeforeAllRewrites = isStaticRoute || isDynamicRoute || isExternalRewrite;
    let resolvedRoutes = [
      ...staticRouteMatcher(eventOrResult.rawPath),
      ...dynamicRouteMatcher(eventOrResult.rawPath)
    ];
    if (!(isRouteFoundBeforeAllRewrites || isNextImageRoute || // We need to check again once all rewrites have been applied
    staticRouteMatcher(eventOrResult.rawPath).length > 0 || dynamicRouteMatcher(eventOrResult.rawPath).length > 0) || // Next.js versions before 16.4.5 treat a param whose value is its placeholder (e.g. `[slug]`) as unresolved.
    // Next.js receives both the rawPath and the URL pathname, which is normalized (e.g. dot segments).
    !isExternalRewrite && [eventOrResult.rawPath, new URL(eventOrResult.url).pathname].some(hasRouteParamPlaceholder)) {
      resolvedRoutes = [];
      eventOrResult = {
        ...eventOrResult,
        rawPath: "/404",
        url: constructNextUrl(eventOrResult.url, "/404"),
        headers: {
          ...eventOrResult.headers,
          "x-middleware-response-cache-control": NO_STORE_CACHE_CONTROL
        }
      };
    }
    if (globalThis.openNextConfig.dangerous?.enableCacheInterception && !isExternalRewrite && !isInternalResult(eventOrResult)) {
      debug("Cache interception enabled");
      eventOrResult = await cacheInterceptor(eventOrResult, resolvedRoutes);
      if (isInternalResult(eventOrResult)) {
        applyResponseHeaders(eventOrResult, nextConfigHeaders, middlewareHeaders);
        return eventOrResult;
      }
    }
    applyResponseHeaders(eventOrResult, nextConfigHeaders, middlewareHeaders);
    debug("resolvedRoutes", resolvedRoutes);
    return {
      internalEvent: eventOrResult,
      isExternalRewrite,
      origin: false,
      isISR,
      resolvedRoutes,
      initialURL: event.url,
      locale: NextConfig.i18n ? detectLocale(eventOrResult, NextConfig.i18n) : void 0,
      rewriteStatusCode: middlewareEventOrResult.rewriteStatusCode
    };
  } catch (e) {
    error("Error in routingHandler", e);
    return {
      internalEvent: {
        type: "core",
        method: "GET",
        rawPath: "/500",
        url: constructNextUrl(event.url, "/500"),
        headers: {
          ...event.headers
        },
        query: event.query,
        cookies: event.cookies,
        remoteAddress: event.remoteAddress
      },
      isExternalRewrite: false,
      origin: false,
      isISR: false,
      resolvedRoutes: [],
      initialURL: event.url,
      locale: NextConfig.i18n ? detectLocale(event, NextConfig.i18n) : void 0
    };
  }
}
function isInternalResult(eventOrResult) {
  return eventOrResult != null && "statusCode" in eventOrResult;
}

// node_modules/@opennextjs/aws/dist/adapters/middleware.js
globalThis.internalFetch = fetch;
globalThis.__openNextAls = new AsyncLocalStorage();
var defaultHandler = async (internalEvent, options) => {
  const middlewareConfig = globalThis.openNextConfig.middleware;
  const originResolver = await resolveOriginResolver(middlewareConfig?.originResolver);
  const externalRequestProxy = await resolveProxyRequest(middlewareConfig?.override?.proxyExternalRequest);
  const assetResolver = await resolveAssetResolver(middlewareConfig?.assetResolver);
  const requestId = Math.random().toString(36);
  return runWithOpenNextRequestContext({
    isISRRevalidation: internalEvent.headers[ISR_HEADER] === "1",
    waitUntil: options?.waitUntil,
    requestId
  }, async () => {
    const result = await routingHandler(internalEvent, { assetResolver });
    if ("internalEvent" in result) {
      debug("Middleware intercepted event", internalEvent);
      if (!result.isExternalRewrite) {
        const origin = await originResolver.resolve(result.internalEvent.rawPath);
        return {
          type: "middleware",
          internalEvent: {
            ...result.internalEvent,
            headers: {
              ...result.internalEvent.headers,
              [INTERNAL_HEADER_INITIAL_URL]: result.initialURL,
              [INTERNAL_HEADER_RESOLVED_ROUTES]: JSON.stringify(result.resolvedRoutes),
              [INTERNAL_EVENT_REQUEST_ID]: requestId,
              [INTERNAL_HEADER_REWRITE_STATUS_CODE]: String(result.rewriteStatusCode)
            }
          },
          isExternalRewrite: result.isExternalRewrite,
          origin,
          isISR: result.isISR,
          initialURL: result.initialURL,
          resolvedRoutes: result.resolvedRoutes
        };
      }
      try {
        return externalRequestProxy.proxy(result.internalEvent);
      } catch (e) {
        error("External request failed.", e);
        return {
          type: "middleware",
          internalEvent: {
            ...result.internalEvent,
            headers: {
              ...result.internalEvent.headers,
              [INTERNAL_EVENT_REQUEST_ID]: requestId
            },
            rawPath: "/500",
            url: constructNextUrl(result.internalEvent.url, "/500"),
            method: "GET"
          },
          // On error we need to rewrite to the 500 page which is an internal rewrite
          isExternalRewrite: false,
          origin: false,
          isISR: result.isISR,
          initialURL: result.internalEvent.url,
          resolvedRoutes: [{ route: "/500", type: "page" }]
        };
      }
    }
    if (process.env.OPEN_NEXT_REQUEST_ID_HEADER || globalThis.openNextDebug) {
      result.headers[INTERNAL_EVENT_REQUEST_ID] = requestId;
    }
    debug("Middleware response", result);
    return result;
  });
};
var handler2 = await createGenericHandler({
  handler: defaultHandler,
  type: "middleware"
});
var middleware_default = {
  fetch: handler2
};
export {
  middleware_default as default,
  handler2 as handler
};
