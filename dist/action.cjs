var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e2) {
    throw mod = 0, e2;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/semver/internal/constants.js
var require_constants = __commonJS({
  "node_modules/semver/internal/constants.js"(exports2, module2) {
    "use strict";
    var SEMVER_SPEC_VERSION = "2.0.0";
    var MAX_LENGTH = 256;
    var MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER || /* istanbul ignore next */
    9007199254740991;
    var MAX_SAFE_COMPONENT_LENGTH = 16;
    var MAX_SAFE_BUILD_LENGTH = MAX_LENGTH - 6;
    var WHITESPACE_CHARACTERS = [
      "	",
      "\n",
      "\v",
      "\f",
      "\r",
      " ",
      "\xA0",
      "\u1680",
      "\u2000",
      "\u2001",
      "\u2002",
      "\u2003",
      "\u2004",
      "\u2005",
      "\u2006",
      "\u2007",
      "\u2008",
      "\u2009",
      "\u200A",
      "\u2028",
      "\u2029",
      "\u202F",
      "\u205F",
      "\u3000",
      "\uFEFF"
    ];
    var RELEASE_TYPES = [
      "major",
      "premajor",
      "minor",
      "preminor",
      "patch",
      "prepatch",
      "prerelease"
    ];
    module2.exports = {
      MAX_LENGTH,
      MAX_SAFE_COMPONENT_LENGTH,
      MAX_SAFE_BUILD_LENGTH,
      MAX_SAFE_INTEGER,
      WHITESPACE_CHARACTERS,
      RELEASE_TYPES,
      SEMVER_SPEC_VERSION,
      FLAG_INCLUDE_PRERELEASE: 1,
      FLAG_LOOSE: 2
    };
  }
});

// node_modules/semver/internal/debug.js
var require_debug = __commonJS({
  "node_modules/semver/internal/debug.js"(exports2, module2) {
    "use strict";
    var debug = typeof process === "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...args) => console.error("SEMVER", ...args) : () => {
    };
    module2.exports = debug;
  }
});

// node_modules/semver/internal/re.js
var require_re = __commonJS({
  "node_modules/semver/internal/re.js"(exports2, module2) {
    "use strict";
    var {
      MAX_SAFE_COMPONENT_LENGTH,
      MAX_SAFE_BUILD_LENGTH,
      MAX_LENGTH
    } = require_constants();
    var debug = require_debug();
    exports2 = module2.exports = {};
    var re2 = exports2.re = [];
    var safeRe = exports2.safeRe = [];
    var src = exports2.src = [];
    var safeSrc = exports2.safeSrc = [];
    var t2 = exports2.t = {};
    var R2 = 0;
    var LETTERDASHNUMBER = "[a-zA-Z0-9-]";
    var safeRegexReplacements = [
      ["\\s", 1],
      ["\\d", MAX_LENGTH],
      [LETTERDASHNUMBER, MAX_SAFE_BUILD_LENGTH]
    ];
    var makeSafeRegex = (value) => {
      for (const [token, max] of safeRegexReplacements) {
        value = value.split(`${token}*`).join(`${token}{0,${max}}`).split(`${token}+`).join(`${token}{1,${max}}`);
      }
      return value;
    };
    var createToken = (name, value, isGlobal) => {
      const safe2 = makeSafeRegex(value);
      const index = R2++;
      debug(name, index, value);
      t2[name] = index;
      src[index] = value;
      safeSrc[index] = safe2;
      re2[index] = new RegExp(value, isGlobal ? "g" : void 0);
      safeRe[index] = new RegExp(safe2, isGlobal ? "g" : void 0);
    };
    createToken("NUMERICIDENTIFIER", "0|[1-9]\\d*");
    createToken("NUMERICIDENTIFIERLOOSE", "\\d+");
    createToken("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${LETTERDASHNUMBER}*`);
    createToken("MAINVERSION", `(${src[t2.NUMERICIDENTIFIER]})\\.(${src[t2.NUMERICIDENTIFIER]})\\.(${src[t2.NUMERICIDENTIFIER]})`);
    createToken("MAINVERSIONLOOSE", `(${src[t2.NUMERICIDENTIFIERLOOSE]})\\.(${src[t2.NUMERICIDENTIFIERLOOSE]})\\.(${src[t2.NUMERICIDENTIFIERLOOSE]})`);
    createToken("PRERELEASEIDENTIFIER", `(?:${src[t2.NONNUMERICIDENTIFIER]}|${src[t2.NUMERICIDENTIFIER]})`);
    createToken("PRERELEASEIDENTIFIERLOOSE", `(?:${src[t2.NONNUMERICIDENTIFIER]}|${src[t2.NUMERICIDENTIFIERLOOSE]})`);
    createToken("PRERELEASE", `(?:-(${src[t2.PRERELEASEIDENTIFIER]}(?:\\.${src[t2.PRERELEASEIDENTIFIER]})*))`);
    createToken("PRERELEASELOOSE", `(?:-?(${src[t2.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${src[t2.PRERELEASEIDENTIFIERLOOSE]})*))`);
    createToken("BUILDIDENTIFIER", `${LETTERDASHNUMBER}+`);
    createToken("BUILD", `(?:\\+(${src[t2.BUILDIDENTIFIER]}(?:\\.${src[t2.BUILDIDENTIFIER]})*))`);
    createToken("FULLPLAIN", `v?${src[t2.MAINVERSION]}${src[t2.PRERELEASE]}?${src[t2.BUILD]}?`);
    createToken("FULL", `^${src[t2.FULLPLAIN]}$`);
    createToken("LOOSEPLAIN", `[v=\\s]*${src[t2.MAINVERSIONLOOSE]}${src[t2.PRERELEASELOOSE]}?${src[t2.BUILD]}?`);
    createToken("LOOSE", `^${src[t2.LOOSEPLAIN]}$`);
    createToken("GTLT", "((?:<|>)?=?)");
    createToken("XRANGEIDENTIFIERLOOSE", `${src[t2.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);
    createToken("XRANGEIDENTIFIER", `${src[t2.NUMERICIDENTIFIER]}|x|X|\\*`);
    createToken("XRANGEPLAIN", `[v=\\s]*(${src[t2.XRANGEIDENTIFIER]})(?:\\.(${src[t2.XRANGEIDENTIFIER]})(?:\\.(${src[t2.XRANGEIDENTIFIER]})(?:${src[t2.PRERELEASE]})?${src[t2.BUILD]}?)?)?`);
    createToken("XRANGEPLAINLOOSE", `[v=\\s]*(${src[t2.XRANGEIDENTIFIERLOOSE]})(?:\\.(${src[t2.XRANGEIDENTIFIERLOOSE]})(?:\\.(${src[t2.XRANGEIDENTIFIERLOOSE]})(?:${src[t2.PRERELEASELOOSE]})?${src[t2.BUILD]}?)?)?`);
    createToken("XRANGE", `^${src[t2.GTLT]}\\s*${src[t2.XRANGEPLAIN]}$`);
    createToken("XRANGELOOSE", `^${src[t2.GTLT]}\\s*${src[t2.XRANGEPLAINLOOSE]}$`);
    createToken("COERCEPLAIN", `${"(^|[^\\d])(\\d{1,"}${MAX_SAFE_COMPONENT_LENGTH}})(?:\\.(\\d{1,${MAX_SAFE_COMPONENT_LENGTH}}))?(?:\\.(\\d{1,${MAX_SAFE_COMPONENT_LENGTH}}))?`);
    createToken("COERCE", `${src[t2.COERCEPLAIN]}(?:$|[^\\d])`);
    createToken("COERCEFULL", src[t2.COERCEPLAIN] + `(?:${src[t2.PRERELEASE]})?(?:${src[t2.BUILD]})?(?:$|[^\\d])`);
    createToken("COERCERTL", src[t2.COERCE], true);
    createToken("COERCERTLFULL", src[t2.COERCEFULL], true);
    createToken("LONETILDE", "(?:~>?)");
    createToken("TILDETRIM", `(\\s*)${src[t2.LONETILDE]}\\s+`, true);
    exports2.tildeTrimReplace = "$1~";
    createToken("TILDE", `^${src[t2.LONETILDE]}${src[t2.XRANGEPLAIN]}$`);
    createToken("TILDELOOSE", `^${src[t2.LONETILDE]}${src[t2.XRANGEPLAINLOOSE]}$`);
    createToken("LONECARET", "(?:\\^)");
    createToken("CARETTRIM", `(\\s*)${src[t2.LONECARET]}\\s+`, true);
    exports2.caretTrimReplace = "$1^";
    createToken("CARET", `^${src[t2.LONECARET]}${src[t2.XRANGEPLAIN]}$`);
    createToken("CARETLOOSE", `^${src[t2.LONECARET]}${src[t2.XRANGEPLAINLOOSE]}$`);
    createToken("COMPARATORLOOSE", `^${src[t2.GTLT]}\\s*(${src[t2.LOOSEPLAIN]})$|^$`);
    createToken("COMPARATOR", `^${src[t2.GTLT]}\\s*(${src[t2.FULLPLAIN]})$|^$`);
    createToken("COMPARATORTRIM", `(\\s*)${src[t2.GTLT]}\\s*(${src[t2.LOOSEPLAIN]}|${src[t2.XRANGEPLAIN]})`, true);
    exports2.comparatorTrimReplace = "$1$2$3";
    createToken("HYPHENRANGE", `^\\s*(${src[t2.XRANGEPLAIN]})\\s+-\\s+(${src[t2.XRANGEPLAIN]})\\s*$`);
    createToken("HYPHENRANGELOOSE", `^\\s*(${src[t2.XRANGEPLAINLOOSE]})\\s+-\\s+(${src[t2.XRANGEPLAINLOOSE]})\\s*$`);
    createToken("STAR", "(<|>)?=?\\s*\\*");
    createToken("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
    createToken("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
  }
});

// node_modules/semver/internal/parse-options.js
var require_parse_options = __commonJS({
  "node_modules/semver/internal/parse-options.js"(exports2, module2) {
    "use strict";
    var looseOption = Object.freeze({ loose: true });
    var emptyOpts = Object.freeze({});
    var parseOptions = (options) => {
      if (!options) {
        return emptyOpts;
      }
      if (typeof options !== "object") {
        return looseOption;
      }
      return options;
    };
    module2.exports = parseOptions;
  }
});

// node_modules/semver/internal/identifiers.js
var require_identifiers = __commonJS({
  "node_modules/semver/internal/identifiers.js"(exports2, module2) {
    "use strict";
    var numeric = /^[0-9]+$/;
    var compareIdentifiers = (a, b) => {
      if (typeof a === "number" && typeof b === "number") {
        return a === b ? 0 : a < b ? -1 : 1;
      }
      const anum = numeric.test(a);
      const bnum = numeric.test(b);
      if (anum && bnum) {
        a = +a;
        b = +b;
      }
      return a === b ? 0 : anum && !bnum ? -1 : bnum && !anum ? 1 : a < b ? -1 : 1;
    };
    var rcompareIdentifiers = (a, b) => compareIdentifiers(b, a);
    module2.exports = {
      compareIdentifiers,
      rcompareIdentifiers
    };
  }
});

// node_modules/semver/classes/semver.js
var require_semver = __commonJS({
  "node_modules/semver/classes/semver.js"(exports2, module2) {
    "use strict";
    var debug = require_debug();
    var { MAX_LENGTH, MAX_SAFE_INTEGER } = require_constants();
    var { safeRe: re2, t: t2 } = require_re();
    var parseOptions = require_parse_options();
    var { compareIdentifiers } = require_identifiers();
    var isPrereleaseIdentifier = (prerelease, identifier) => {
      const identifiers = identifier.split(".");
      if (identifiers.length > prerelease.length) {
        return false;
      }
      for (let i2 = 0; i2 < identifiers.length; i2++) {
        if (compareIdentifiers(prerelease[i2], identifiers[i2]) !== 0) {
          return false;
        }
      }
      return true;
    };
    var SemVer = class _SemVer {
      constructor(version, options) {
        options = parseOptions(options);
        if (version instanceof _SemVer) {
          if (version.loose === !!options.loose && version.includePrerelease === !!options.includePrerelease) {
            return version;
          } else {
            version = version.version;
          }
        } else if (typeof version !== "string") {
          throw new TypeError(`Invalid version. Must be a string. Got type "${typeof version}".`);
        }
        if (version.length > MAX_LENGTH) {
          throw new TypeError(
            `version is longer than ${MAX_LENGTH} characters`
          );
        }
        debug("SemVer", version, options);
        this.options = options;
        this.loose = !!options.loose;
        this.includePrerelease = !!options.includePrerelease;
        const m2 = version.trim().match(options.loose ? re2[t2.LOOSE] : re2[t2.FULL]);
        if (!m2) {
          throw new TypeError(`Invalid Version: ${version}`);
        }
        this.raw = version;
        this.major = +m2[1];
        this.minor = +m2[2];
        this.patch = +m2[3];
        if (this.major > MAX_SAFE_INTEGER || this.major < 0) {
          throw new TypeError("Invalid major version");
        }
        if (this.minor > MAX_SAFE_INTEGER || this.minor < 0) {
          throw new TypeError("Invalid minor version");
        }
        if (this.patch > MAX_SAFE_INTEGER || this.patch < 0) {
          throw new TypeError("Invalid patch version");
        }
        if (!m2[4]) {
          this.prerelease = [];
        } else {
          this.prerelease = m2[4].split(".").map((id) => {
            if (/^[0-9]+$/.test(id)) {
              const num = +id;
              if (num >= 0 && num < MAX_SAFE_INTEGER) {
                return num;
              }
            }
            return id;
          });
        }
        this.build = m2[5] ? m2[5].split(".") : [];
        this.format();
      }
      format() {
        this.version = `${this.major}.${this.minor}.${this.patch}`;
        if (this.prerelease.length) {
          this.version += `-${this.prerelease.join(".")}`;
        }
        return this.version;
      }
      toString() {
        return this.version;
      }
      compare(other) {
        debug("SemVer.compare", this.version, this.options, other);
        if (!(other instanceof _SemVer)) {
          if (typeof other === "string" && other === this.version) {
            return 0;
          }
          other = new _SemVer(other, this.options);
        }
        if (other.version === this.version) {
          return 0;
        }
        return this.compareMain(other) || this.comparePre(other);
      }
      compareMain(other) {
        if (!(other instanceof _SemVer)) {
          other = new _SemVer(other, this.options);
        }
        if (this.major < other.major) {
          return -1;
        }
        if (this.major > other.major) {
          return 1;
        }
        if (this.minor < other.minor) {
          return -1;
        }
        if (this.minor > other.minor) {
          return 1;
        }
        if (this.patch < other.patch) {
          return -1;
        }
        if (this.patch > other.patch) {
          return 1;
        }
        return 0;
      }
      comparePre(other) {
        if (!(other instanceof _SemVer)) {
          other = new _SemVer(other, this.options);
        }
        if (this.prerelease.length && !other.prerelease.length) {
          return -1;
        } else if (!this.prerelease.length && other.prerelease.length) {
          return 1;
        } else if (!this.prerelease.length && !other.prerelease.length) {
          return 0;
        }
        let i2 = 0;
        do {
          const a = this.prerelease[i2];
          const b = other.prerelease[i2];
          debug("prerelease compare", i2, a, b);
          if (a === void 0 && b === void 0) {
            return 0;
          } else if (b === void 0) {
            return 1;
          } else if (a === void 0) {
            return -1;
          } else if (a === b) {
            continue;
          } else {
            return compareIdentifiers(a, b);
          }
        } while (++i2);
      }
      compareBuild(other) {
        if (!(other instanceof _SemVer)) {
          other = new _SemVer(other, this.options);
        }
        let i2 = 0;
        do {
          const a = this.build[i2];
          const b = other.build[i2];
          debug("build compare", i2, a, b);
          if (a === void 0 && b === void 0) {
            return 0;
          } else if (b === void 0) {
            return 1;
          } else if (a === void 0) {
            return -1;
          } else if (a === b) {
            continue;
          } else {
            return compareIdentifiers(a, b);
          }
        } while (++i2);
      }
      // preminor will bump the version up to the next minor release, and immediately
      // down to pre-release. premajor and prepatch work the same way.
      inc(release, identifier, identifierBase) {
        if (release.startsWith("pre")) {
          if (!identifier && identifierBase === false) {
            throw new Error("invalid increment argument: identifier is empty");
          }
          if (identifier) {
            const match = `-${identifier}`.match(this.options.loose ? re2[t2.PRERELEASELOOSE] : re2[t2.PRERELEASE]);
            if (!match || match[1] !== identifier) {
              throw new Error(`invalid identifier: ${identifier}`);
            }
          }
        }
        switch (release) {
          case "premajor":
            this.prerelease.length = 0;
            this.patch = 0;
            this.minor = 0;
            this.major++;
            this.inc("pre", identifier, identifierBase);
            break;
          case "preminor":
            this.prerelease.length = 0;
            this.patch = 0;
            this.minor++;
            this.inc("pre", identifier, identifierBase);
            break;
          case "prepatch":
            this.prerelease.length = 0;
            this.inc("patch", identifier, identifierBase);
            this.inc("pre", identifier, identifierBase);
            break;
          // If the input is a non-prerelease version, this acts the same as
          // prepatch.
          case "prerelease":
            if (this.prerelease.length === 0) {
              this.inc("patch", identifier, identifierBase);
            }
            this.inc("pre", identifier, identifierBase);
            break;
          case "release":
            if (this.prerelease.length === 0) {
              throw new Error(`version ${this.raw} is not a prerelease`);
            }
            this.prerelease.length = 0;
            break;
          case "major":
            if (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) {
              this.major++;
            }
            this.minor = 0;
            this.patch = 0;
            this.prerelease = [];
            break;
          case "minor":
            if (this.patch !== 0 || this.prerelease.length === 0) {
              this.minor++;
            }
            this.patch = 0;
            this.prerelease = [];
            break;
          case "patch":
            if (this.prerelease.length === 0) {
              this.patch++;
            }
            this.prerelease = [];
            break;
          // This probably shouldn't be used publicly.
          // 1.0.0 'pre' would become 1.0.0-0 which is the wrong direction.
          case "pre": {
            const base = Number(identifierBase) ? 1 : 0;
            if (this.prerelease.length === 0) {
              this.prerelease = [base];
            } else {
              let i2 = this.prerelease.length;
              while (--i2 >= 0) {
                if (typeof this.prerelease[i2] === "number") {
                  this.prerelease[i2]++;
                  i2 = -2;
                }
              }
              if (i2 === -1) {
                if (identifier === this.prerelease.join(".") && identifierBase === false) {
                  throw new Error("invalid increment argument: identifier already exists");
                }
                this.prerelease.push(base);
              }
            }
            if (identifier) {
              let prerelease = [identifier, base];
              if (identifierBase === false) {
                prerelease = [identifier];
              }
              if (isPrereleaseIdentifier(this.prerelease, identifier)) {
                const prereleaseBase = this.prerelease[identifier.split(".").length];
                if (isNaN(prereleaseBase)) {
                  this.prerelease = prerelease;
                }
              } else {
                this.prerelease = prerelease;
              }
            }
            break;
          }
          default:
            throw new Error(`invalid increment argument: ${release}`);
        }
        this.raw = this.format();
        if (this.build.length) {
          this.raw += `+${this.build.join(".")}`;
        }
        return this;
      }
    };
    module2.exports = SemVer;
  }
});

// node_modules/semver/functions/parse.js
var require_parse = __commonJS({
  "node_modules/semver/functions/parse.js"(exports2, module2) {
    "use strict";
    var SemVer = require_semver();
    var parse = (version, options, throwErrors = false) => {
      if (version instanceof SemVer) {
        return version;
      }
      try {
        return new SemVer(version, options);
      } catch (er2) {
        if (!throwErrors) {
          return null;
        }
        throw er2;
      }
    };
    module2.exports = parse;
  }
});

// node_modules/semver/functions/valid.js
var require_valid = __commonJS({
  "node_modules/semver/functions/valid.js"(exports2, module2) {
    "use strict";
    var parse = require_parse();
    var valid = (version, options) => {
      const v2 = parse(version, options);
      return v2 ? v2.version : null;
    };
    module2.exports = valid;
  }
});

// node_modules/semver/functions/clean.js
var require_clean = __commonJS({
  "node_modules/semver/functions/clean.js"(exports2, module2) {
    "use strict";
    var parse = require_parse();
    var clean = (version, options) => {
      const s2 = parse(version.trim().replace(/^[=v]+/, ""), options);
      return s2 ? s2.version : null;
    };
    module2.exports = clean;
  }
});

// node_modules/semver/functions/inc.js
var require_inc = __commonJS({
  "node_modules/semver/functions/inc.js"(exports2, module2) {
    "use strict";
    var SemVer = require_semver();
    var inc = (version, release, options, identifier, identifierBase) => {
      if (typeof options === "string") {
        identifierBase = identifier;
        identifier = options;
        options = void 0;
      }
      try {
        return new SemVer(
          version instanceof SemVer ? version.version : version,
          options
        ).inc(release, identifier, identifierBase).version;
      } catch (er2) {
        return null;
      }
    };
    module2.exports = inc;
  }
});

// node_modules/semver/functions/diff.js
var require_diff = __commonJS({
  "node_modules/semver/functions/diff.js"(exports2, module2) {
    "use strict";
    var parse = require_parse();
    var diff = (version1, version2) => {
      const v1 = parse(version1, null, true);
      const v2 = parse(version2, null, true);
      const comparison = v1.compare(v2);
      if (comparison === 0) {
        return null;
      }
      const v1Higher = comparison > 0;
      const highVersion = v1Higher ? v1 : v2;
      const lowVersion = v1Higher ? v2 : v1;
      const highHasPre = !!highVersion.prerelease.length;
      const lowHasPre = !!lowVersion.prerelease.length;
      if (lowHasPre && !highHasPre) {
        if (!lowVersion.patch && !lowVersion.minor) {
          return "major";
        }
        if (lowVersion.compareMain(highVersion) === 0) {
          if (lowVersion.minor && !lowVersion.patch) {
            return "minor";
          }
          return "patch";
        }
      }
      const prefix = highHasPre ? "pre" : "";
      if (v1.major !== v2.major) {
        return prefix + "major";
      }
      if (v1.minor !== v2.minor) {
        return prefix + "minor";
      }
      if (v1.patch !== v2.patch) {
        return prefix + "patch";
      }
      return "prerelease";
    };
    module2.exports = diff;
  }
});

// node_modules/semver/functions/major.js
var require_major = __commonJS({
  "node_modules/semver/functions/major.js"(exports2, module2) {
    "use strict";
    var SemVer = require_semver();
    var major = (a, loose) => new SemVer(a, loose).major;
    module2.exports = major;
  }
});

// node_modules/semver/functions/minor.js
var require_minor = __commonJS({
  "node_modules/semver/functions/minor.js"(exports2, module2) {
    "use strict";
    var SemVer = require_semver();
    var minor = (a, loose) => new SemVer(a, loose).minor;
    module2.exports = minor;
  }
});

// node_modules/semver/functions/patch.js
var require_patch = __commonJS({
  "node_modules/semver/functions/patch.js"(exports2, module2) {
    "use strict";
    var SemVer = require_semver();
    var patch = (a, loose) => new SemVer(a, loose).patch;
    module2.exports = patch;
  }
});

// node_modules/semver/functions/prerelease.js
var require_prerelease = __commonJS({
  "node_modules/semver/functions/prerelease.js"(exports2, module2) {
    "use strict";
    var parse = require_parse();
    var prerelease = (version, options) => {
      const parsed = parse(version, options);
      return parsed && parsed.prerelease.length ? parsed.prerelease : null;
    };
    module2.exports = prerelease;
  }
});

// node_modules/semver/functions/compare.js
var require_compare = __commonJS({
  "node_modules/semver/functions/compare.js"(exports2, module2) {
    "use strict";
    var SemVer = require_semver();
    var compare = (a, b, loose) => new SemVer(a, loose).compare(new SemVer(b, loose));
    module2.exports = compare;
  }
});

// node_modules/semver/functions/rcompare.js
var require_rcompare = __commonJS({
  "node_modules/semver/functions/rcompare.js"(exports2, module2) {
    "use strict";
    var compare = require_compare();
    var rcompare = (a, b, loose) => compare(b, a, loose);
    module2.exports = rcompare;
  }
});

// node_modules/semver/functions/compare-loose.js
var require_compare_loose = __commonJS({
  "node_modules/semver/functions/compare-loose.js"(exports2, module2) {
    "use strict";
    var compare = require_compare();
    var compareLoose = (a, b) => compare(a, b, true);
    module2.exports = compareLoose;
  }
});

// node_modules/semver/functions/compare-build.js
var require_compare_build = __commonJS({
  "node_modules/semver/functions/compare-build.js"(exports2, module2) {
    "use strict";
    var SemVer = require_semver();
    var compareBuild = (a, b, loose) => {
      const versionA = new SemVer(a, loose);
      const versionB = new SemVer(b, loose);
      return versionA.compare(versionB) || versionA.compareBuild(versionB);
    };
    module2.exports = compareBuild;
  }
});

// node_modules/semver/functions/sort.js
var require_sort = __commonJS({
  "node_modules/semver/functions/sort.js"(exports2, module2) {
    "use strict";
    var compareBuild = require_compare_build();
    var sort = (list, loose) => list.sort((a, b) => compareBuild(a, b, loose));
    module2.exports = sort;
  }
});

// node_modules/semver/functions/rsort.js
var require_rsort = __commonJS({
  "node_modules/semver/functions/rsort.js"(exports2, module2) {
    "use strict";
    var compareBuild = require_compare_build();
    var rsort = (list, loose) => list.sort((a, b) => compareBuild(b, a, loose));
    module2.exports = rsort;
  }
});

// node_modules/semver/functions/gt.js
var require_gt = __commonJS({
  "node_modules/semver/functions/gt.js"(exports2, module2) {
    "use strict";
    var compare = require_compare();
    var gt = (a, b, loose) => compare(a, b, loose) > 0;
    module2.exports = gt;
  }
});

// node_modules/semver/functions/lt.js
var require_lt = __commonJS({
  "node_modules/semver/functions/lt.js"(exports2, module2) {
    "use strict";
    var compare = require_compare();
    var lt2 = (a, b, loose) => compare(a, b, loose) < 0;
    module2.exports = lt2;
  }
});

// node_modules/semver/functions/eq.js
var require_eq = __commonJS({
  "node_modules/semver/functions/eq.js"(exports2, module2) {
    "use strict";
    var compare = require_compare();
    var eq = (a, b, loose) => compare(a, b, loose) === 0;
    module2.exports = eq;
  }
});

// node_modules/semver/functions/neq.js
var require_neq = __commonJS({
  "node_modules/semver/functions/neq.js"(exports2, module2) {
    "use strict";
    var compare = require_compare();
    var neq = (a, b, loose) => compare(a, b, loose) !== 0;
    module2.exports = neq;
  }
});

// node_modules/semver/functions/gte.js
var require_gte = __commonJS({
  "node_modules/semver/functions/gte.js"(exports2, module2) {
    "use strict";
    var compare = require_compare();
    var gte = (a, b, loose) => compare(a, b, loose) >= 0;
    module2.exports = gte;
  }
});

// node_modules/semver/functions/lte.js
var require_lte = __commonJS({
  "node_modules/semver/functions/lte.js"(exports2, module2) {
    "use strict";
    var compare = require_compare();
    var lte = (a, b, loose) => compare(a, b, loose) <= 0;
    module2.exports = lte;
  }
});

// node_modules/semver/functions/cmp.js
var require_cmp = __commonJS({
  "node_modules/semver/functions/cmp.js"(exports2, module2) {
    "use strict";
    var eq = require_eq();
    var neq = require_neq();
    var gt = require_gt();
    var gte = require_gte();
    var lt2 = require_lt();
    var lte = require_lte();
    var cmp = (a, op, b, loose) => {
      switch (op) {
        case "===":
          if (typeof a === "object") {
            a = a.version;
          }
          if (typeof b === "object") {
            b = b.version;
          }
          return a === b;
        case "!==":
          if (typeof a === "object") {
            a = a.version;
          }
          if (typeof b === "object") {
            b = b.version;
          }
          return a !== b;
        case "":
        case "=":
        case "==":
          return eq(a, b, loose);
        case "!=":
          return neq(a, b, loose);
        case ">":
          return gt(a, b, loose);
        case ">=":
          return gte(a, b, loose);
        case "<":
          return lt2(a, b, loose);
        case "<=":
          return lte(a, b, loose);
        default:
          throw new TypeError(`Invalid operator: ${op}`);
      }
    };
    module2.exports = cmp;
  }
});

// node_modules/semver/functions/coerce.js
var require_coerce = __commonJS({
  "node_modules/semver/functions/coerce.js"(exports2, module2) {
    "use strict";
    var SemVer = require_semver();
    var parse = require_parse();
    var { safeRe: re2, t: t2 } = require_re();
    var coerce = (version, options) => {
      if (version instanceof SemVer) {
        return version;
      }
      if (typeof version === "number") {
        version = String(version);
      }
      if (typeof version !== "string") {
        return null;
      }
      options = options || {};
      let match = null;
      if (!options.rtl) {
        match = version.match(options.includePrerelease ? re2[t2.COERCEFULL] : re2[t2.COERCE]);
      } else {
        const coerceRtlRegex = options.includePrerelease ? re2[t2.COERCERTLFULL] : re2[t2.COERCERTL];
        let next;
        while ((next = coerceRtlRegex.exec(version)) && (!match || match.index + match[0].length !== version.length)) {
          if (!match || next.index + next[0].length !== match.index + match[0].length) {
            match = next;
          }
          coerceRtlRegex.lastIndex = next.index + next[1].length + next[2].length;
        }
        coerceRtlRegex.lastIndex = -1;
      }
      if (match === null) {
        return null;
      }
      const major = match[2];
      const minor = match[3] || "0";
      const patch = match[4] || "0";
      const prerelease = options.includePrerelease && match[5] ? `-${match[5]}` : "";
      const build = options.includePrerelease && match[6] ? `+${match[6]}` : "";
      return parse(`${major}.${minor}.${patch}${prerelease}${build}`, options);
    };
    module2.exports = coerce;
  }
});

// node_modules/semver/functions/truncate.js
var require_truncate = __commonJS({
  "node_modules/semver/functions/truncate.js"(exports2, module2) {
    "use strict";
    var parse = require_parse();
    var constants = require_constants();
    var SemVer = require_semver();
    var truncate = (version, truncation, options) => {
      if (!constants.RELEASE_TYPES.includes(truncation)) {
        return null;
      }
      const clonedVersion = cloneInputVersion(version, options);
      return clonedVersion && doTruncation(clonedVersion, truncation);
    };
    var cloneInputVersion = (version, options) => {
      const versionStringToParse = version instanceof SemVer ? version.version : version;
      return parse(versionStringToParse, options);
    };
    var doTruncation = (version, truncation) => {
      if (isPrerelease(truncation)) {
        return version.version;
      }
      version.prerelease = [];
      switch (truncation) {
        case "major":
          version.minor = 0;
          version.patch = 0;
          break;
        case "minor":
          version.patch = 0;
          break;
      }
      return version.format();
    };
    var isPrerelease = (type) => {
      return type.startsWith("pre");
    };
    module2.exports = truncate;
  }
});

// node_modules/semver/internal/lrucache.js
var require_lrucache = __commonJS({
  "node_modules/semver/internal/lrucache.js"(exports2, module2) {
    "use strict";
    var LRUCache = class {
      constructor() {
        this.max = 1e3;
        this.map = /* @__PURE__ */ new Map();
      }
      get(key) {
        const value = this.map.get(key);
        if (value === void 0) {
          return void 0;
        } else {
          this.map.delete(key);
          this.map.set(key, value);
          return value;
        }
      }
      delete(key) {
        return this.map.delete(key);
      }
      set(key, value) {
        const deleted = this.delete(key);
        if (!deleted && value !== void 0) {
          if (this.map.size >= this.max) {
            const firstKey = this.map.keys().next().value;
            this.delete(firstKey);
          }
          this.map.set(key, value);
        }
        return this;
      }
    };
    module2.exports = LRUCache;
  }
});

// node_modules/semver/internal/trim-comparator-whitespace.js
var require_trim_comparator_whitespace = __commonJS({
  "node_modules/semver/internal/trim-comparator-whitespace.js"(exports2, module2) {
    "use strict";
    var {
      MAX_LENGTH,
      MAX_SAFE_BUILD_LENGTH,
      WHITESPACE_CHARACTERS
    } = require_constants();
    var whitespace = new Uint8Array(65536);
    for (const char of WHITESPACE_CHARACTERS) {
      whitespace[char.charCodeAt(0)] = 1;
    }
    var isWhitespace = (char) => char !== void 0 && whitespace[char.charCodeAt(0)] === 1;
    var isVersionPrefix = (char) => char === "v" || char === "=" || isWhitespace(char);
    var isDigit = (char) => char !== void 0 && char >= "0" && char <= "9";
    var isLetter = (char) => char !== void 0 && (char >= "a" && char <= "z" || char >= "A" && char <= "Z");
    var isIdentifierCharacter = (char) => isDigit(char) || isLetter(char) || char === "-";
    var isVersionStart = (char) => isDigit(char) || char === "x" || char === "X" || char === "*";
    var findDigitsEndIndex = (range, start, limit, digitRuns) => {
      if (!isDigit(range[start])) {
        return start;
      }
      if (start >= digitRuns.start && start < digitRuns.end) {
        return Math.min(start + limit, digitRuns.end);
      }
      if (start >= digitRuns.previousStart && start < digitRuns.previousEnd) {
        return Math.min(start + limit, digitRuns.previousEnd);
      }
      let end = start + 1;
      while (isDigit(range[end])) {
        end++;
      }
      digitRuns.previousStart = digitRuns.start;
      digitRuns.previousEnd = digitRuns.end;
      digitRuns.start = start;
      digitRuns.end = end;
      return Math.min(start + limit, end);
    };
    var findVersionNumberEndIndex = (range, start, loose, digitRuns) => {
      if (!loose && range[start] === "0") {
        return start + 1;
      }
      return findDigitsEndIndex(range, start, loose ? MAX_LENGTH : MAX_LENGTH + 1, digitRuns);
    };
    var findPrereleaseIdentifierEndIndex = (range, start, loose, digitRuns) => {
      const digitsEnd = findDigitsEndIndex(range, start, MAX_LENGTH, digitRuns);
      if (isLetter(range[digitsEnd]) || range[digitsEnd] === "-") {
        let end = digitsEnd + 1;
        const limit = end + MAX_SAFE_BUILD_LENGTH;
        while (end < limit && isIdentifierCharacter(range[end])) {
          end++;
        }
        return end;
      }
      return findVersionNumberEndIndex(range, start, loose, digitRuns);
    };
    var findPrereleaseEndIndex = (range, start, loose, digitRuns) => {
      const hyphen = range[start] === "-";
      if (!loose && !hyphen) {
        return start;
      }
      const identifierStart = start + (hyphen ? 1 : 0);
      let end = findPrereleaseIdentifierEndIndex(range, identifierStart, loose, digitRuns);
      if (end === identifierStart) {
        if (!loose || !hyphen) {
          return start;
        }
        end = findPrereleaseIdentifierEndIndex(range, start, loose, digitRuns);
      }
      while (range[end] === ".") {
        const next = findPrereleaseIdentifierEndIndex(range, end + 1, loose, digitRuns);
        if (next === end + 1) {
          break;
        }
        end = next;
      }
      return end;
    };
    var findBuildIdentifierEndIndex = (range, start) => {
      let end = start;
      while (end - start < MAX_SAFE_BUILD_LENGTH && isIdentifierCharacter(range[end])) {
        end++;
      }
      return end;
    };
    var findBuildEndIndex = (range, start) => {
      if (range[start] !== "+") {
        return start;
      }
      let end = findBuildIdentifierEndIndex(range, start + 1);
      if (end === start + 1) {
        return start;
      }
      while (range[end] === ".") {
        const next = findBuildIdentifierEndIndex(range, end + 1);
        if (next === end + 1) {
          break;
        }
        end = next;
      }
      return end;
    };
    var findLooseFullVersionEndIndex = (range, start, digitRuns) => {
      let end = start;
      for (let component = 0; component < 3; component++) {
        const next = findVersionNumberEndIndex(range, end, true, digitRuns);
        if (next === end) {
          return start;
        }
        end = next;
        if (component < 2) {
          if (range[end] !== ".") {
            return start;
          }
          end++;
        }
      }
      const prereleaseEnd = findPrereleaseEndIndex(range, end, true, digitRuns);
      return findBuildEndIndex(range, prereleaseEnd);
    };
    var findPartialVersionComponentEndIndex = (range, start, digitRuns) => {
      if (isDigit(range[start])) {
        return findVersionNumberEndIndex(range, start, false, digitRuns);
      }
      return isVersionStart(range[start]) ? start + 1 : start;
    };
    var findPartialVersionEndIndex = (range, start, digitRuns) => {
      let end = findPartialVersionComponentEndIndex(range, start, digitRuns);
      for (let component = 0; component < 2; component++) {
        if (range[end] !== ".") {
          return end;
        }
        const next = findPartialVersionComponentEndIndex(range, end + 1, digitRuns);
        if (next === end + 1) {
          return end;
        }
        end = next;
      }
      const prereleaseEnd = findPrereleaseEndIndex(range, end, false, digitRuns);
      return findBuildEndIndex(range, prereleaseEnd);
    };
    var findVersionEndIndex = (range, start, digitRuns) => {
      const fullVersionEnd = findLooseFullVersionEndIndex(range, start, digitRuns);
      return fullVersionEnd !== start ? fullVersionEnd : findPartialVersionEndIndex(range, start, digitRuns);
    };
    var findRemovableWhitespaceIndex = (range, matchStart) => {
      let position = matchStart;
      if (isWhitespace(range[position])) {
        position++;
      }
      if (range[position] === "<" || range[position] === ">") {
        position++;
      }
      if (range[position] === "=") {
        position++;
      }
      return isWhitespace(range[position]) ? position : -1;
    };
    var trimComparatorWhitespace = (range) => {
      let result = "";
      let copyFrom = 0;
      let cursor = 0;
      const digitRuns = { start: -1, end: -1, previousStart: -1, previousEnd: -1 };
      while (cursor < range.length) {
        const matchStart = cursor;
        if (range[cursor] === "<" || range[cursor] === ">") {
          cursor++;
        } else if (!isVersionPrefix(range[cursor]) && !isVersionStart(range[cursor])) {
          cursor++;
          continue;
        }
        while (cursor < range.length && isVersionPrefix(range[cursor])) {
          cursor++;
        }
        if (!isVersionStart(range[cursor])) {
          continue;
        }
        const whitespacePosition = findRemovableWhitespaceIndex(range, matchStart);
        if (whitespacePosition !== -1) {
          result += range.slice(copyFrom, whitespacePosition);
          copyFrom = whitespacePosition + 1;
        }
        cursor = findVersionEndIndex(range, cursor, digitRuns);
      }
      return result + range.slice(copyFrom);
    };
    module2.exports = trimComparatorWhitespace;
  }
});

// node_modules/semver/classes/range.js
var require_range = __commonJS({
  "node_modules/semver/classes/range.js"(exports2, module2) {
    "use strict";
    var SPACE_CHARACTERS = /\s+/g;
    var Range = class _Range {
      constructor(range, options) {
        options = parseOptions(options);
        if (range instanceof _Range) {
          if (range.loose === !!options.loose && range.includePrerelease === !!options.includePrerelease) {
            return range;
          } else {
            return new _Range(range.raw, options);
          }
        }
        if (range instanceof Comparator) {
          this.raw = range.value;
          this.set = [[range]];
          this.formatted = void 0;
          return this;
        }
        this.options = options;
        this.loose = !!options.loose;
        this.includePrerelease = !!options.includePrerelease;
        this.raw = range.trim().replace(SPACE_CHARACTERS, " ");
        this.set = this.raw.split("||").map((r2) => this.parseRange(r2.trim())).filter((c2) => c2.length);
        if (!this.set.length) {
          throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
        }
        if (this.set.length > 1) {
          const first = this.set[0];
          this.set = this.set.filter((c2) => !isNullSet(c2[0]));
          if (this.set.length === 0) {
            this.set = [first];
          } else if (this.set.length > 1) {
            for (const c2 of this.set) {
              if (c2.length === 1 && isAny(c2[0])) {
                this.set = [c2];
                break;
              }
            }
          }
        }
        this.formatted = void 0;
      }
      get range() {
        if (this.formatted === void 0) {
          this.formatted = "";
          for (let i2 = 0; i2 < this.set.length; i2++) {
            if (i2 > 0) {
              this.formatted += "||";
            }
            const comps = this.set[i2];
            for (let k2 = 0; k2 < comps.length; k2++) {
              if (k2 > 0) {
                this.formatted += " ";
              }
              this.formatted += comps[k2].toString().trim();
            }
          }
        }
        return this.formatted;
      }
      format() {
        return this.range;
      }
      toString() {
        return this.range;
      }
      parseRange(range) {
        range = range.replace(BUILDSTRIPRE, "");
        const memoOpts = (this.options.includePrerelease && FLAG_INCLUDE_PRERELEASE) | (this.options.loose && FLAG_LOOSE);
        const memoKey = memoOpts + ":" + range;
        const cached = cache.get(memoKey);
        if (cached) {
          return cached;
        }
        const loose = this.options.loose;
        const hr = loose ? re2[t2.HYPHENRANGELOOSE] : re2[t2.HYPHENRANGE];
        range = range.replace(hr, hyphenReplace(this.options.includePrerelease));
        debug("hyphen replace", range);
        range = trimComparatorWhitespace(range);
        debug("comparator trim", range);
        range = range.replace(re2[t2.TILDETRIM], tildeTrimReplace);
        debug("tilde trim", range);
        range = range.replace(re2[t2.CARETTRIM], caretTrimReplace);
        debug("caret trim", range);
        let rangeList = range.split(" ").map((comp) => parseComparator(comp, this.options)).join(" ").split(/\s+/).map((comp) => replaceGTE0(comp, this.options));
        if (loose) {
          rangeList = rangeList.filter((comp) => {
            debug("loose invalid filter", comp, this.options);
            return !!comp.match(re2[t2.COMPARATORLOOSE]);
          });
        }
        debug("range list", rangeList);
        const rangeMap = /* @__PURE__ */ new Map();
        const comparators = rangeList.map((comp) => new Comparator(comp, this.options));
        for (const comp of comparators) {
          if (isNullSet(comp)) {
            return [comp];
          }
          rangeMap.set(comp.value, comp);
        }
        if (rangeMap.size > 1 && rangeMap.has("")) {
          rangeMap.delete("");
        }
        const result = [...rangeMap.values()];
        cache.set(memoKey, result);
        return result;
      }
      intersects(range, options) {
        if (!(range instanceof _Range)) {
          throw new TypeError("a Range is required");
        }
        return this.set.some((thisComparators) => {
          return isSatisfiable(thisComparators, options) && range.set.some((rangeComparators) => {
            return isSatisfiable(rangeComparators, options) && thisComparators.every((thisComparator) => {
              return rangeComparators.every((rangeComparator) => {
                return thisComparator.intersects(rangeComparator, options);
              });
            });
          });
        });
      }
      // if ANY of the sets match ALL of its comparators, then pass
      test(version) {
        if (!version) {
          return false;
        }
        if (typeof version === "string") {
          try {
            version = new SemVer(version, this.options);
          } catch (er2) {
            return false;
          }
        }
        for (let i2 = 0; i2 < this.set.length; i2++) {
          if (testSet(this.set[i2], version, this.options)) {
            return true;
          }
        }
        return false;
      }
    };
    module2.exports = Range;
    var LRU = require_lrucache();
    var cache = new LRU();
    var parseOptions = require_parse_options();
    var Comparator = require_comparator();
    var debug = require_debug();
    var SemVer = require_semver();
    var trimComparatorWhitespace = require_trim_comparator_whitespace();
    var {
      safeRe: re2,
      src,
      t: t2,
      tildeTrimReplace,
      caretTrimReplace
    } = require_re();
    var { FLAG_INCLUDE_PRERELEASE, FLAG_LOOSE } = require_constants();
    var BUILDSTRIPRE = new RegExp(src[t2.BUILD], "g");
    var isNullSet = (c2) => c2.value === "<0.0.0-0";
    var isAny = (c2) => c2.value === "";
    var isSatisfiable = (comparators, options) => {
      let result = true;
      const remainingComparators = comparators.slice();
      let testComparator = remainingComparators.pop();
      while (result && remainingComparators.length) {
        result = remainingComparators.every((otherComparator) => {
          return testComparator.intersects(otherComparator, options);
        });
        testComparator = remainingComparators.pop();
      }
      return result;
    };
    var parseComparator = (comp, options) => {
      comp = comp.replace(re2[t2.BUILD], "");
      debug("comp", comp, options);
      comp = replaceCarets(comp, options);
      debug("caret", comp);
      comp = replaceTildes(comp, options);
      debug("tildes", comp);
      comp = replaceXRanges(comp, options);
      debug("xrange", comp);
      comp = replaceStars(comp, options);
      debug("stars", comp);
      return comp;
    };
    var isX = (id) => !id || id.toLowerCase() === "x" || id === "*";
    var invalidXRangeOrder = (M2, m2, p2) => isX(M2) && !isX(m2) || isX(m2) && p2 && !isX(p2);
    var replaceTildes = (comp, options) => {
      return comp.trim().split(/\s+/).map((c2) => replaceTilde(c2, options)).join(" ");
    };
    var replaceTilde = (comp, options) => {
      const r2 = options.loose ? re2[t2.TILDELOOSE] : re2[t2.TILDE];
      const z = options.includePrerelease ? "-0" : "";
      return comp.replace(r2, (_2, M2, m2, p2, pr) => {
        debug("tilde", comp, _2, M2, m2, p2, pr);
        let ret;
        if (isX(M2)) {
          ret = "";
        } else if (isX(m2)) {
          ret = `>=${M2}.0.0${z} <${+M2 + 1}.0.0-0`;
        } else if (isX(p2)) {
          ret = `>=${M2}.${m2}.0${z} <${M2}.${+m2 + 1}.0-0`;
        } else if (pr) {
          debug("replaceTilde pr", pr);
          ret = `>=${M2}.${m2}.${p2}-${pr} <${M2}.${+m2 + 1}.0-0`;
        } else {
          ret = `>=${M2}.${m2}.${p2} <${M2}.${+m2 + 1}.0-0`;
        }
        debug("tilde return", ret);
        return ret;
      });
    };
    var replaceCarets = (comp, options) => {
      return comp.trim().split(/\s+/).map((c2) => replaceCaret(c2, options)).join(" ");
    };
    var replaceCaret = (comp, options) => {
      debug("caret", comp, options);
      const r2 = options.loose ? re2[t2.CARETLOOSE] : re2[t2.CARET];
      const z = options.includePrerelease ? "-0" : "";
      return comp.replace(r2, (_2, M2, m2, p2, pr) => {
        debug("caret", comp, _2, M2, m2, p2, pr);
        let ret;
        if (isX(M2)) {
          ret = "";
        } else if (isX(m2)) {
          ret = `>=${M2}.0.0${z} <${+M2 + 1}.0.0-0`;
        } else if (isX(p2)) {
          if (M2 === "0") {
            ret = `>=${M2}.${m2}.0${z} <${M2}.${+m2 + 1}.0-0`;
          } else {
            ret = `>=${M2}.${m2}.0${z} <${+M2 + 1}.0.0-0`;
          }
        } else if (pr) {
          debug("replaceCaret pr", pr);
          if (M2 === "0") {
            if (m2 === "0") {
              ret = `>=${M2}.${m2}.${p2}-${pr} <${M2}.${m2}.${+p2 + 1}-0`;
            } else {
              ret = `>=${M2}.${m2}.${p2}-${pr} <${M2}.${+m2 + 1}.0-0`;
            }
          } else {
            ret = `>=${M2}.${m2}.${p2}-${pr} <${+M2 + 1}.0.0-0`;
          }
        } else {
          debug("no pr");
          if (M2 === "0") {
            if (m2 === "0") {
              ret = `>=${M2}.${m2}.${p2} <${M2}.${m2}.${+p2 + 1}-0`;
            } else {
              ret = `>=${M2}.${m2}.${p2} <${M2}.${+m2 + 1}.0-0`;
            }
          } else {
            ret = `>=${M2}.${m2}.${p2} <${+M2 + 1}.0.0-0`;
          }
        }
        debug("caret return", ret);
        return ret;
      });
    };
    var replaceXRanges = (comp, options) => {
      debug("replaceXRanges", comp, options);
      return comp.split(/\s+/).map((c2) => replaceXRange(c2, options)).join(" ");
    };
    var replaceXRange = (comp, options) => {
      comp = comp.trim();
      const r2 = options.loose ? re2[t2.XRANGELOOSE] : re2[t2.XRANGE];
      return comp.replace(r2, (ret, gtlt, M2, m2, p2, pr) => {
        debug("xRange", comp, ret, gtlt, M2, m2, p2, pr);
        if (invalidXRangeOrder(M2, m2, p2)) {
          return comp;
        }
        const xM = isX(M2);
        const xm = xM || isX(m2);
        const xp = xm || isX(p2);
        const anyX = xp;
        if (gtlt === "=" && anyX) {
          gtlt = "";
        }
        pr = options.includePrerelease ? "-0" : "";
        if (xM) {
          if (gtlt === ">" || gtlt === "<") {
            ret = "<0.0.0-0";
          } else {
            ret = "*";
          }
        } else if (gtlt && anyX) {
          if (xm) {
            m2 = 0;
          }
          p2 = 0;
          if (gtlt === ">") {
            gtlt = ">=";
            if (xm) {
              M2 = +M2 + 1;
              m2 = 0;
              p2 = 0;
            } else {
              m2 = +m2 + 1;
              p2 = 0;
            }
          } else if (gtlt === "<=") {
            gtlt = "<";
            if (xm) {
              M2 = +M2 + 1;
            } else {
              m2 = +m2 + 1;
            }
          }
          if (gtlt === "<") {
            pr = "-0";
          }
          ret = `${gtlt + M2}.${m2}.${p2}${pr}`;
        } else if (xm) {
          ret = `>=${M2}.0.0${pr} <${+M2 + 1}.0.0-0`;
        } else if (xp) {
          ret = `>=${M2}.${m2}.0${pr} <${M2}.${+m2 + 1}.0-0`;
        }
        debug("xRange return", ret);
        return ret;
      });
    };
    var replaceStars = (comp, options) => {
      debug("replaceStars", comp, options);
      return comp.trim().replace(re2[t2.STAR], "");
    };
    var replaceGTE0 = (comp, options) => {
      debug("replaceGTE0", comp, options);
      return comp.trim().replace(re2[options.includePrerelease ? t2.GTE0PRE : t2.GTE0], "");
    };
    var hyphenReplace = (incPr) => ($0, from, fM, fm, fp, fpr, fb, to, tM, tm, tp, tpr) => {
      if (isX(fM)) {
        from = "";
      } else if (isX(fm)) {
        from = `>=${fM}.0.0${incPr ? "-0" : ""}`;
      } else if (isX(fp)) {
        from = `>=${fM}.${fm}.0${incPr ? "-0" : ""}`;
      } else if (fpr) {
        from = `>=${from}`;
      } else {
        from = `>=${from}${incPr ? "-0" : ""}`;
      }
      if (isX(tM)) {
        to = "";
      } else if (isX(tm)) {
        to = `<${+tM + 1}.0.0-0`;
      } else if (isX(tp)) {
        to = `<${tM}.${+tm + 1}.0-0`;
      } else if (tpr) {
        to = `<=${tM}.${tm}.${tp}-${tpr}`;
      } else if (incPr) {
        to = `<${tM}.${tm}.${+tp + 1}-0`;
      } else {
        to = `<=${to}`;
      }
      return `${from} ${to}`.trim();
    };
    var testSet = (set, version, options) => {
      for (let i2 = 0; i2 < set.length; i2++) {
        if (!set[i2].test(version)) {
          return false;
        }
      }
      if (version.prerelease.length && !options.includePrerelease) {
        for (let i2 = 0; i2 < set.length; i2++) {
          debug(set[i2].semver);
          if (set[i2].semver === Comparator.ANY) {
            continue;
          }
          if (set[i2].semver.prerelease.length > 0) {
            const allowed = set[i2].semver;
            if (allowed.major === version.major && allowed.minor === version.minor && allowed.patch === version.patch) {
              return true;
            }
          }
        }
        return false;
      }
      return true;
    };
  }
});

// node_modules/semver/classes/comparator.js
var require_comparator = __commonJS({
  "node_modules/semver/classes/comparator.js"(exports2, module2) {
    "use strict";
    var ANY = /* @__PURE__ */ Symbol("SemVer ANY");
    var Comparator = class _Comparator {
      static get ANY() {
        return ANY;
      }
      constructor(comp, options) {
        options = parseOptions(options);
        if (comp instanceof _Comparator) {
          if (comp.loose === !!options.loose) {
            return comp;
          } else {
            comp = comp.value;
          }
        }
        comp = comp.trim().split(/\s+/).join(" ");
        debug("comparator", comp, options);
        this.options = options;
        this.loose = !!options.loose;
        this.parse(comp);
        if (this.semver === ANY) {
          this.value = "";
        } else {
          this.value = this.operator + this.semver.version;
        }
        debug("comp", this);
      }
      parse(comp) {
        const r2 = this.options.loose ? re2[t2.COMPARATORLOOSE] : re2[t2.COMPARATOR];
        const m2 = comp.match(r2);
        if (!m2) {
          throw new TypeError(`Invalid comparator: ${comp}`);
        }
        this.operator = m2[1] !== void 0 ? m2[1] : "";
        if (this.operator === "=") {
          this.operator = "";
        }
        if (!m2[2]) {
          this.semver = ANY;
        } else {
          this.semver = new SemVer(m2[2], this.options.loose);
        }
      }
      toString() {
        return this.value;
      }
      test(version) {
        debug("Comparator.test", version, this.options.loose);
        if (this.semver === ANY || version === ANY) {
          return true;
        }
        if (typeof version === "string") {
          try {
            version = new SemVer(version, this.options);
          } catch (er2) {
            return false;
          }
        }
        return cmp(version, this.operator, this.semver, this.options);
      }
      intersects(comp, options) {
        if (!(comp instanceof _Comparator)) {
          throw new TypeError("a Comparator is required");
        }
        if (this.operator === "") {
          if (this.value === "") {
            return true;
          }
          return new Range(comp.value, options).test(this.value);
        } else if (comp.operator === "") {
          if (comp.value === "") {
            return true;
          }
          return new Range(this.value, options).test(comp.semver);
        }
        options = parseOptions(options);
        if (options.includePrerelease && (this.value === "<0.0.0-0" || comp.value === "<0.0.0-0")) {
          return false;
        }
        if (!options.includePrerelease && (this.value.startsWith("<0.0.0") || comp.value.startsWith("<0.0.0"))) {
          return false;
        }
        if (this.operator.startsWith(">") && comp.operator.startsWith(">")) {
          return true;
        }
        if (this.operator.startsWith("<") && comp.operator.startsWith("<")) {
          return true;
        }
        if (this.semver.version === comp.semver.version && this.operator.includes("=") && comp.operator.includes("=")) {
          return true;
        }
        if (cmp(this.semver, "<", comp.semver, options) && this.operator.startsWith(">") && comp.operator.startsWith("<")) {
          return true;
        }
        if (cmp(this.semver, ">", comp.semver, options) && this.operator.startsWith("<") && comp.operator.startsWith(">")) {
          return true;
        }
        return false;
      }
    };
    module2.exports = Comparator;
    var parseOptions = require_parse_options();
    var { safeRe: re2, t: t2 } = require_re();
    var cmp = require_cmp();
    var debug = require_debug();
    var SemVer = require_semver();
    var Range = require_range();
  }
});

// node_modules/semver/functions/satisfies.js
var require_satisfies = __commonJS({
  "node_modules/semver/functions/satisfies.js"(exports2, module2) {
    "use strict";
    var Range = require_range();
    var satisfies = (version, range, options) => {
      try {
        range = new Range(range, options);
      } catch (er2) {
        return false;
      }
      return range.test(version);
    };
    module2.exports = satisfies;
  }
});

// node_modules/semver/ranges/to-comparators.js
var require_to_comparators = __commonJS({
  "node_modules/semver/ranges/to-comparators.js"(exports2, module2) {
    "use strict";
    var Range = require_range();
    var toComparators = (range, options) => new Range(range, options).set.map((comp) => comp.map((c2) => c2.value).join(" ").trim().split(" "));
    module2.exports = toComparators;
  }
});

// node_modules/semver/ranges/max-satisfying.js
var require_max_satisfying = __commonJS({
  "node_modules/semver/ranges/max-satisfying.js"(exports2, module2) {
    "use strict";
    var SemVer = require_semver();
    var Range = require_range();
    var maxSatisfying = (versions, range, options) => {
      let max = null;
      let maxSV = null;
      let rangeObj = null;
      try {
        rangeObj = new Range(range, options);
      } catch (er2) {
        return null;
      }
      versions.forEach((v2) => {
        if (rangeObj.test(v2)) {
          if (!max || maxSV.compare(v2) === -1) {
            max = v2;
            maxSV = new SemVer(max, options);
          }
        }
      });
      return max;
    };
    module2.exports = maxSatisfying;
  }
});

// node_modules/semver/ranges/min-satisfying.js
var require_min_satisfying = __commonJS({
  "node_modules/semver/ranges/min-satisfying.js"(exports2, module2) {
    "use strict";
    var SemVer = require_semver();
    var Range = require_range();
    var minSatisfying = (versions, range, options) => {
      let min = null;
      let minSV = null;
      let rangeObj = null;
      try {
        rangeObj = new Range(range, options);
      } catch (er2) {
        return null;
      }
      versions.forEach((v2) => {
        if (rangeObj.test(v2)) {
          if (!min || minSV.compare(v2) === 1) {
            min = v2;
            minSV = new SemVer(min, options);
          }
        }
      });
      return min;
    };
    module2.exports = minSatisfying;
  }
});

// node_modules/semver/ranges/min-version.js
var require_min_version = __commonJS({
  "node_modules/semver/ranges/min-version.js"(exports2, module2) {
    "use strict";
    var SemVer = require_semver();
    var Range = require_range();
    var gt = require_gt();
    var minVersion = (range, loose) => {
      range = new Range(range, loose);
      let minver = new SemVer("0.0.0");
      if (range.test(minver)) {
        return minver;
      }
      minver = new SemVer("0.0.0-0");
      if (range.test(minver)) {
        return minver;
      }
      minver = null;
      for (let i2 = 0; i2 < range.set.length; ++i2) {
        const comparators = range.set[i2];
        let setMin = null;
        comparators.forEach((comparator) => {
          const compver = new SemVer(comparator.semver.version);
          switch (comparator.operator) {
            case ">":
              if (compver.prerelease.length === 0) {
                compver.patch++;
              } else {
                compver.prerelease.push(0);
              }
              compver.raw = compver.format();
            /* fallthrough */
            case "":
            case ">=":
              if (!setMin || gt(compver, setMin)) {
                setMin = compver;
              }
              break;
            case "<":
            case "<=":
              break;
            /* istanbul ignore next */
            default:
              throw new Error(`Unexpected operation: ${comparator.operator}`);
          }
        });
        if (setMin && (!minver || gt(minver, setMin))) {
          minver = setMin;
        }
      }
      if (minver && range.test(minver)) {
        return minver;
      }
      return null;
    };
    module2.exports = minVersion;
  }
});

// node_modules/semver/ranges/valid.js
var require_valid2 = __commonJS({
  "node_modules/semver/ranges/valid.js"(exports2, module2) {
    "use strict";
    var Range = require_range();
    var validRange = (range, options) => {
      try {
        return new Range(range, options).range || "*";
      } catch (er2) {
        return null;
      }
    };
    module2.exports = validRange;
  }
});

// node_modules/semver/ranges/outside.js
var require_outside = __commonJS({
  "node_modules/semver/ranges/outside.js"(exports2, module2) {
    "use strict";
    var SemVer = require_semver();
    var Comparator = require_comparator();
    var { ANY } = Comparator;
    var Range = require_range();
    var satisfies = require_satisfies();
    var gt = require_gt();
    var lt2 = require_lt();
    var lte = require_lte();
    var gte = require_gte();
    var outside = (version, range, hilo, options) => {
      version = new SemVer(version, options);
      range = new Range(range, options);
      let gtfn, ltefn, ltfn, comp, ecomp;
      switch (hilo) {
        case ">":
          gtfn = gt;
          ltefn = lte;
          ltfn = lt2;
          comp = ">";
          ecomp = ">=";
          break;
        case "<":
          gtfn = lt2;
          ltefn = gte;
          ltfn = gt;
          comp = "<";
          ecomp = "<=";
          break;
        default:
          throw new TypeError('Must provide a hilo val of "<" or ">"');
      }
      if (satisfies(version, range, options)) {
        return false;
      }
      for (let i2 = 0; i2 < range.set.length; ++i2) {
        const comparators = range.set[i2];
        let high = null;
        let low = null;
        comparators.forEach((comparator) => {
          if (comparator.semver === ANY) {
            comparator = new Comparator(">=0.0.0");
          }
          high = high || comparator;
          low = low || comparator;
          if (gtfn(comparator.semver, high.semver, options)) {
            high = comparator;
          } else if (ltfn(comparator.semver, low.semver, options)) {
            low = comparator;
          }
        });
        if (high.operator === comp || high.operator === ecomp) {
          return false;
        }
        if ((!low.operator || low.operator === comp) && ltefn(version, low.semver)) {
          return false;
        } else if (low.operator === ecomp && ltfn(version, low.semver)) {
          return false;
        }
      }
      return true;
    };
    module2.exports = outside;
  }
});

// node_modules/semver/ranges/gtr.js
var require_gtr = __commonJS({
  "node_modules/semver/ranges/gtr.js"(exports2, module2) {
    "use strict";
    var outside = require_outside();
    var gtr = (version, range, options) => outside(version, range, ">", options);
    module2.exports = gtr;
  }
});

// node_modules/semver/ranges/ltr.js
var require_ltr = __commonJS({
  "node_modules/semver/ranges/ltr.js"(exports2, module2) {
    "use strict";
    var outside = require_outside();
    var ltr = (version, range, options) => outside(version, range, "<", options);
    module2.exports = ltr;
  }
});

// node_modules/semver/ranges/intersects.js
var require_intersects = __commonJS({
  "node_modules/semver/ranges/intersects.js"(exports2, module2) {
    "use strict";
    var Range = require_range();
    var intersects = (r1, r2, options) => {
      r1 = new Range(r1, options);
      r2 = new Range(r2, options);
      return r1.intersects(r2, options);
    };
    module2.exports = intersects;
  }
});

// node_modules/semver/ranges/simplify.js
var require_simplify = __commonJS({
  "node_modules/semver/ranges/simplify.js"(exports2, module2) {
    "use strict";
    var satisfies = require_satisfies();
    var compare = require_compare();
    module2.exports = (versions, range, options) => {
      const set = [];
      let first = null;
      let prev = null;
      const v2 = versions.sort((a, b) => compare(a, b, options));
      for (const version of v2) {
        const included = satisfies(version, range, options);
        if (included) {
          prev = version;
          if (!first) {
            first = version;
          }
        } else {
          if (prev) {
            set.push([first, prev]);
          }
          prev = null;
          first = null;
        }
      }
      if (first) {
        set.push([first, null]);
      }
      const ranges = [];
      for (const [min, max] of set) {
        if (min === max) {
          ranges.push(min);
        } else if (!max && min === v2[0]) {
          ranges.push("*");
        } else if (!max) {
          ranges.push(`>=${min}`);
        } else if (min === v2[0]) {
          ranges.push(`<=${max}`);
        } else {
          ranges.push(`${min} - ${max}`);
        }
      }
      const simplified = ranges.join(" || ");
      const original = typeof range.raw === "string" ? range.raw : String(range);
      return simplified.length < original.length ? simplified : range;
    };
  }
});

// node_modules/semver/ranges/subset.js
var require_subset = __commonJS({
  "node_modules/semver/ranges/subset.js"(exports2, module2) {
    "use strict";
    var Range = require_range();
    var Comparator = require_comparator();
    var { ANY } = Comparator;
    var satisfies = require_satisfies();
    var compare = require_compare();
    var subset = (sub, dom, options = {}) => {
      if (sub === dom) {
        return true;
      }
      sub = new Range(sub, options);
      dom = new Range(dom, options);
      let sawNonNull = false;
      OUTER: for (const simpleSub of sub.set) {
        for (const simpleDom of dom.set) {
          const isSub = simpleSubset(simpleSub, simpleDom, options);
          sawNonNull = sawNonNull || isSub !== null;
          if (isSub) {
            continue OUTER;
          }
        }
        if (sawNonNull) {
          return false;
        }
      }
      return true;
    };
    var minimumVersionWithPreRelease = [new Comparator(">=0.0.0-0")];
    var minimumVersion = [new Comparator(">=0.0.0")];
    var simpleSubset = (sub, dom, options) => {
      if (sub === dom) {
        return true;
      }
      if (sub.length === 1 && sub[0].semver === ANY) {
        if (dom.length === 1 && dom[0].semver === ANY) {
          return true;
        } else if (options.includePrerelease) {
          sub = minimumVersionWithPreRelease;
        } else {
          sub = minimumVersion;
        }
      }
      if (dom.length === 1 && dom[0].semver === ANY) {
        if (options.includePrerelease) {
          return true;
        } else {
          dom = minimumVersion;
        }
      }
      const eqSet = /* @__PURE__ */ new Set();
      let gt, lt2;
      for (const c2 of sub) {
        if (c2.operator === ">" || c2.operator === ">=") {
          gt = higherGT(gt, c2, options);
        } else if (c2.operator === "<" || c2.operator === "<=") {
          lt2 = lowerLT(lt2, c2, options);
        } else {
          eqSet.add(c2.semver);
        }
      }
      if (eqSet.size > 1) {
        return null;
      }
      let gtltComp;
      if (gt && lt2) {
        gtltComp = compare(gt.semver, lt2.semver, options);
        if (gtltComp > 0) {
          return null;
        } else if (gtltComp === 0 && (gt.operator !== ">=" || lt2.operator !== "<=")) {
          return null;
        }
      }
      for (const eq of eqSet) {
        if (gt && !satisfies(eq, String(gt), options)) {
          return null;
        }
        if (lt2 && !satisfies(eq, String(lt2), options)) {
          return null;
        }
        for (const c2 of dom) {
          if (!satisfies(eq, String(c2), options)) {
            return false;
          }
        }
        return true;
      }
      let higher, lower;
      let hasDomLT, hasDomGT;
      let needDomLTPre = lt2 && !options.includePrerelease && lt2.semver.prerelease.length ? lt2.semver : false;
      let needDomGTPre = gt && !options.includePrerelease && gt.semver.prerelease.length ? gt.semver : false;
      if (needDomLTPre && needDomLTPre.prerelease.length === 1 && lt2.operator === "<" && needDomLTPre.prerelease[0] === 0) {
        needDomLTPre = false;
      }
      for (const c2 of dom) {
        hasDomGT = hasDomGT || c2.operator === ">" || c2.operator === ">=";
        hasDomLT = hasDomLT || c2.operator === "<" || c2.operator === "<=";
        if (gt) {
          if (needDomGTPre) {
            if (c2.semver.prerelease && c2.semver.prerelease.length && c2.semver.major === needDomGTPre.major && c2.semver.minor === needDomGTPre.minor && c2.semver.patch === needDomGTPre.patch) {
              needDomGTPre = false;
            }
          }
          if (c2.operator === ">" || c2.operator === ">=") {
            higher = higherGT(gt, c2, options);
            if (higher === c2 && higher !== gt) {
              return false;
            }
          } else if (gt.operator === ">=" && !c2.test(gt.semver)) {
            return false;
          }
        }
        if (lt2) {
          if (needDomLTPre) {
            if (c2.semver.prerelease && c2.semver.prerelease.length && c2.semver.major === needDomLTPre.major && c2.semver.minor === needDomLTPre.minor && c2.semver.patch === needDomLTPre.patch) {
              needDomLTPre = false;
            }
          }
          if (c2.operator === "<" || c2.operator === "<=") {
            lower = lowerLT(lt2, c2, options);
            if (lower === c2 && lower !== lt2) {
              return false;
            }
          } else if (lt2.operator === "<=" && !c2.test(lt2.semver)) {
            return false;
          }
        }
        if (!c2.operator && (lt2 || gt) && gtltComp !== 0) {
          return false;
        }
      }
      if (gt && hasDomLT && !lt2 && gtltComp !== 0) {
        return false;
      }
      if (lt2 && hasDomGT && !gt && gtltComp !== 0) {
        return false;
      }
      if (needDomGTPre || needDomLTPre) {
        return false;
      }
      return true;
    };
    var higherGT = (a, b, options) => {
      if (!a) {
        return b;
      }
      const comp = compare(a.semver, b.semver, options);
      return comp > 0 ? a : comp < 0 ? b : b.operator === ">" && a.operator === ">=" ? b : a;
    };
    var lowerLT = (a, b, options) => {
      if (!a) {
        return b;
      }
      const comp = compare(a.semver, b.semver, options);
      return comp < 0 ? a : comp > 0 ? b : b.operator === "<" && a.operator === "<=" ? b : a;
    };
    module2.exports = subset;
  }
});

// node_modules/semver/index.js
var require_semver2 = __commonJS({
  "node_modules/semver/index.js"(exports2, module2) {
    "use strict";
    var internalRe = require_re();
    var constants = require_constants();
    var SemVer = require_semver();
    var identifiers = require_identifiers();
    var parse = require_parse();
    var valid = require_valid();
    var clean = require_clean();
    var inc = require_inc();
    var diff = require_diff();
    var major = require_major();
    var minor = require_minor();
    var patch = require_patch();
    var prerelease = require_prerelease();
    var compare = require_compare();
    var rcompare = require_rcompare();
    var compareLoose = require_compare_loose();
    var compareBuild = require_compare_build();
    var sort = require_sort();
    var rsort = require_rsort();
    var gt = require_gt();
    var lt2 = require_lt();
    var eq = require_eq();
    var neq = require_neq();
    var gte = require_gte();
    var lte = require_lte();
    var cmp = require_cmp();
    var coerce = require_coerce();
    var truncate = require_truncate();
    var Comparator = require_comparator();
    var Range = require_range();
    var satisfies = require_satisfies();
    var toComparators = require_to_comparators();
    var maxSatisfying = require_max_satisfying();
    var minSatisfying = require_min_satisfying();
    var minVersion = require_min_version();
    var validRange = require_valid2();
    var outside = require_outside();
    var gtr = require_gtr();
    var ltr = require_ltr();
    var intersects = require_intersects();
    var simplifyRange = require_simplify();
    var subset = require_subset();
    module2.exports = {
      parse,
      valid,
      clean,
      inc,
      diff,
      major,
      minor,
      patch,
      prerelease,
      compare,
      rcompare,
      compareLoose,
      compareBuild,
      sort,
      rsort,
      gt,
      lt: lt2,
      eq,
      neq,
      gte,
      lte,
      cmp,
      coerce,
      truncate,
      Comparator,
      Range,
      satisfies,
      toComparators,
      maxSatisfying,
      minSatisfying,
      minVersion,
      validRange,
      outside,
      gtr,
      ltr,
      intersects,
      simplifyRange,
      subset,
      SemVer,
      re: internalRe.re,
      src: internalRe.src,
      tokens: internalRe.t,
      SEMVER_SPEC_VERSION: constants.SEMVER_SPEC_VERSION,
      RELEASE_TYPES: constants.RELEASE_TYPES,
      compareIdentifiers: identifiers.compareIdentifiers,
      rcompareIdentifiers: identifiers.rcompareIdentifiers
    };
  }
});

// action.mjs
var import_node_fs = require("node:fs");
var import_node_path2 = require("node:path");

// run.mjs
var import_promises = require("node:timers/promises");

// node_modules/tar/dist/esm/index.min.js
var t = __toESM(require("node:fs/promises"), 1);
var import_node_path = require("node:path");
var import_node_buffer = require("node:buffer");
var i = __toESM(require("node:zlib"), 1);
var s = (e2) => ArrayBuffer.isView(e2) && e2[Symbol.toStringTag] === `Uint8Array`;
var c = (e2) => Object.prototype.toString.call(e2) === `[object ArrayBuffer]`;
var l = (e2) => typeof e2?.size == `number` && typeof e2.stream == `function`;
var u = (e2) => typeof e2?.getReader == `function`;
var d = new TextDecoder(`utf-8`, { ignoreBOM: true });
var f = new TextEncoder();
var p = (e2) => {
  let t2 = e2.length;
  for (let n2 = 0; n2 < e2.length; n2++) {
    let r2 = e2.charCodeAt(n2);
    r2 < 128 || (r2 < 2048 ? t2 += 1 : r2 >= 55296 && r2 <= 56319 && (e2.charCodeAt(n2 + 1) & 64512) == 56320 ? (t2 += 2, n2++) : t2 += 2);
  }
  return t2;
};
var m = (e2, t2 = 0, n2 = e2.length) => {
  let r2 = ``;
  for (let i2 = t2; i2 < n2; i2++) {
    let a = e2[i2];
    if (a >= 128) return d.decode(e2.subarray(t2, n2));
    r2 += String.fromCharCode(a);
  }
  return r2;
};
var h = (e2, t2, n2, r2) => {
  let { written: i2 } = f.encodeInto(e2, t2.subarray(n2, n2 + r2));
  t2.fill(0, n2 + i2, n2 + r2);
};
var g = (e2, t2, n2) => {
  for (let r2 = 0; r2 < e2.length; r2++) t2[n2 + r2] = e2.charCodeAt(r2);
};
var ee = (e2, t2) => {
  if (Number.isSafeInteger(e2)) e2 < 0 ? ne(e2, t2) : te(e2, t2);
  else throw Error(`cannot encode number outside of javascript safe integer range`);
  return t2;
};
var te = (e2, t2) => {
  t2[0] = 128;
  for (var n2 = t2.length; n2 > 1; n2--) t2[n2 - 1] = e2 & 255, e2 = Math.floor(e2 / 256);
};
var ne = (e2, t2) => {
  t2[0] = 255;
  var n2 = false;
  e2 *= -1;
  for (var r2 = t2.length; r2 > 1; r2--) {
    var i2 = e2 & 255;
    e2 = Math.floor(e2 / 256), n2 ? t2[r2 - 1] = oe(i2) : i2 === 0 ? t2[r2 - 1] = 0 : (n2 = true, t2[r2 - 1] = se(i2));
  }
};
var re = (e2) => {
  let t2 = e2[0], n2 = t2 === 128 ? ae(e2.subarray(1, e2.length)) : t2 === 255 ? ie(e2) : null;
  if (n2 === null) throw Error(`invalid base256 encoding`);
  if (!Number.isSafeInteger(n2)) throw Error(`parsed number outside of javascript safe integer range`);
  return n2;
};
var ie = (e2) => {
  for (var t2 = e2.length, n2 = 0, r2 = false, i2 = t2 - 1; i2 > -1; i2--) {
    var a = Number(e2[i2]), o;
    r2 ? o = oe(a) : a === 0 ? o = a : (r2 = true, o = se(a)), o !== 0 && (n2 -= o * 256 ** (t2 - i2 - 1));
  }
  return n2;
};
var ae = (e2) => {
  for (var t2 = e2.length, n2 = 0, r2 = t2 - 1; r2 > -1; r2--) {
    var i2 = Number(e2[r2]);
    i2 !== 0 && (n2 += i2 * 256 ** (t2 - r2 - 1));
  }
  return n2;
};
var oe = (e2) => (255 ^ e2) & 255;
var se = (e2) => (255 ^ e2) + 1 & 255;
var _ = (e2) => {
  let t2 = e2.charCodeAt(0) === 47, n2 = [];
  for (let r3 of e2.split(`/`)) r3 !== `` && r3 !== `.` && (r3 === `..` ? n2.length && n2[n2.length - 1] !== `..` ? n2.pop() : t2 || n2.push(r3) : n2.push(r3));
  let r2 = n2.length && e2.charCodeAt(e2.length - 1) === 47, i2 = n2.join(`/`) + (r2 ? `/` : ``);
  return t2 ? `/` + i2 : i2 || (e2.endsWith(`/`) ? `./` : `.`);
};
var v = (e2) => {
  let t2 = e2.length;
  for (; t2 > 1 && e2.charCodeAt(t2 - 1) === 47; ) t2--;
  let n2 = e2.lastIndexOf(`/`, t2 - 1);
  return n2 === -1 ? `.` : n2 === 0 ? `/` : n2 === 1 && e2.charCodeAt(0) === 47 ? `//` : e2.slice(0, n2);
};
var le = (e2) => {
  let t2 = e2.length;
  for (; t2 > 0 && e2.charCodeAt(t2 - 1) === 47; ) t2--;
  return e2.slice(e2.lastIndexOf(`/`, t2 - 1) + 1, t2);
};
var x = (e2) => nt.has(e2);
var nt = /* @__PURE__ */ new Map([[`0`, `File`], [``, `OldFile`], [`1`, `Link`], [`2`, `SymbolicLink`], [`3`, `CharacterDevice`], [`4`, `BlockDevice`], [`5`, `Directory`], [`6`, `FIFO`], [`7`, `ContiguousFile`], [`g`, `GlobalExtendedHeader`], [`x`, `ExtendedHeader`], [`A`, `SolarisACL`], [`D`, `GNUDumpDir`], [`I`, `Inode`], [`K`, `NextFileHasLongLinkpath`], [`L`, `NextFileHasLongPath`], [`M`, `ContinuationFile`], [`N`, `OldGnuLongPath`], [`S`, `SparseFile`], [`V`, `TapeVolumeHeader`], [`X`, `OldExtendedHeader`]]);
var rt = new Map(Array.from(nt).map((e2) => [e2[1], e2[0]]));
var it = (e2) => e2 === void 0 || e2 < 0 ? void 0 : e2;
var S = class {
  cksumValid = false;
  needPax = false;
  nullBlock = false;
  block;
  path;
  mode;
  uid;
  gid;
  size;
  cksum;
  #e = `Unsupported`;
  linkpath;
  uname;
  gname;
  devmaj = 0;
  devmin = 0;
  atime;
  ctime;
  mtime;
  charset;
  comment;
  sparse;
  constructor(e2, t2 = 0, n2, r2) {
    s(e2) ? this.decode(e2, t2 || 0, n2, r2) : e2 && this.#t(e2);
  }
  decode(e2, t2, n2, r2) {
    if (t2 ||= 0, !e2 || !(e2.length >= t2 + 512)) throw Error(`need 512 bytes for header`);
    let i2 = C(e2, t2 + 156, 1), a = /^[xgXLK]$/.test(i2), o = a ? void 0 : n2, s2 = a ? void 0 : r2;
    if (this.path = o?.path ?? C(e2, t2, 100), this.mode = o?.mode ?? s2?.mode ?? w(e2, t2 + 100, 8), this.uid = o?.uid ?? s2?.uid ?? w(e2, t2 + 108, 8), this.gid = o?.gid ?? s2?.gid ?? w(e2, t2 + 116, 8), this.size = it(o?.size ?? lt(e2, t2 + 124)), this.mtime = o?.mtime ?? s2?.mtime ?? ot(e2, t2 + 136, 12), this.cksum = ut(e2, t2 + 148), s2 && this.#t(s2, true), o && this.#t(o), x(i2) && (this.#e = i2 || `0`), this.#e === `5` && (this.size = 0), this.#e === `0` && this.path.slice(-1) === `/` && (this.#e = `5`), this.linkpath = C(e2, t2 + 157, 100), m(e2, t2 + 257, t2 + 263) === `ustar\0`) {
      if (this.uname = o?.uname ?? s2?.uname ?? C(e2, t2 + 265, 32), this.gname = o?.gname ?? s2?.gname ?? C(e2, t2 + 297, 32), this.devmaj = o?.devmaj ?? s2?.devmaj ?? w(e2, t2 + 329, 8) ?? 0, this.devmin = o?.devmin ?? s2?.devmin ?? w(e2, t2 + 337, 8) ?? 0, e2[t2 + 475] !== 0) {
        let n3 = C(e2, t2 + 345, 155);
        n3 && (this.path = n3 + `/` + this.path);
      } else {
        let i3 = C(e2, t2 + 345, 130);
        i3 && (this.path = i3 + `/` + this.path), this.atime = n2?.atime ?? r2?.atime ?? ot(e2, t2 + 476, 12), this.ctime = n2?.ctime ?? r2?.ctime ?? ot(e2, t2 + 488, 12);
      }
    }
    let c2 = 256, l2 = 0;
    for (let n3 = t2; n3 < t2 + 148; n3++) c2 += e2[n3], l2 += e2[n3] >> 7;
    for (let n3 = t2 + 156; n3 < t2 + 512; n3++) c2 += e2[n3], l2 += e2[n3] >> 7;
    this.cksumValid = c2 === this.cksum || c2 - 256 * l2 === this.cksum, this.cksum === void 0 && c2 === 256 && (this.nullBlock = true);
  }
  #t(e2, t2 = false) {
    Object.assign(this, Object.fromEntries(Object.entries(e2).filter(([e3, n2]) => !(n2 == null || e3 === `size` && (t2 || Number(n2) < 0) || e3 === `path` && t2 || e3 === `linkpath` && t2 || e3 === `global`))));
  }
  encode(e2, t2 = 0) {
    if (e2 ||= this.block = /* @__PURE__ */ new Uint8Array(512), this.#e === `Unsupported` && (this.#e = `0`), !(e2.length >= t2 + 512)) throw Error(`need 512 bytes for header`);
    let n2 = this.ctime || this.atime ? 130 : 155, r2 = at(this.path || ``, n2), i2 = r2[0], a = r2[1];
    this.needPax = !!r2[2], this.needPax = E(e2, t2, 100, i2) || this.needPax, this.needPax = T(e2, t2 + 100, 8, this.mode) || this.needPax, this.needPax = T(e2, t2 + 108, 8, this.uid) || this.needPax, this.needPax = T(e2, t2 + 116, 8, this.gid) || this.needPax, this.needPax = T(e2, t2 + 124, 12, this.size) || this.needPax, this.needPax = sn(e2, t2 + 136, 12, this.mtime) || this.needPax, e2[t2 + 156] = Number(this.#e.codePointAt(0)), this.needPax = E(e2, t2 + 157, 100, this.linkpath) || this.needPax, g(`ustar\x0000`, e2, t2 + 257), this.needPax = E(e2, t2 + 265, 32, this.uname) || this.needPax, this.needPax = E(e2, t2 + 297, 32, this.gname) || this.needPax, this.needPax = T(e2, t2 + 329, 8, this.devmaj) || this.needPax, this.needPax = T(e2, t2 + 337, 8, this.devmin) || this.needPax, this.needPax = E(e2, t2 + 345, n2, a) || this.needPax, e2[t2 + 475] === 0 ? (this.needPax = E(e2, t2 + 345, 130, a) || this.needPax, this.needPax = sn(e2, t2 + 476, 12, this.atime) || this.needPax, this.needPax = sn(e2, t2 + 488, 12, this.ctime) || this.needPax) : this.needPax = E(e2, t2 + 345, 155, a) || this.needPax;
    let o = 256;
    for (let n3 = t2; n3 < t2 + 148; n3++) o += e2[n3];
    for (let n3 = t2 + 156; n3 < t2 + 512; n3++) o += e2[n3];
    return this.cksum = o, T(e2, t2 + 148, 8, this.cksum), this.cksumValid = true, this.needPax;
  }
  get type() {
    return this.#e === `Unsupported` ? this.#e : nt.get(this.#e);
  }
  get typeKey() {
    return this.#e;
  }
  set type(e2) {
    let t2 = String(rt.get(e2));
    if (x(t2) || t2 === `Unsupported`) this.#e = t2;
    else if (x(e2)) this.#e = e2;
    else throw TypeError(`invalid entry type: ` + e2);
  }
};
var at = (e2, t2) => {
  if (p(e2) < 100) return [e2, ``, false];
  let n2 = e2.charAt(0) === `/` ? `/` : `.`, r2 = v(e2), i2 = le(e2), a = true;
  do {
    if (r2.length <= t2 && p(r2) <= t2) {
      if (!a) {
        let t3 = r2.length, n3 = e2.length;
        for (; e2.charCodeAt(t3) === 47; ) t3++;
        for (; n3 > t3 && e2.charCodeAt(n3 - 1) === 47; ) n3--;
        i2 = _(e2.slice(t3, n3));
      }
      return p(i2) <= 100 ? [i2, r2, false] : [i2.slice(0, 99), r2, true];
    }
    r2 = v(r2), a = false;
  } while (r2 !== n2);
  return [e2.slice(0, 99), ``, true];
};
var C = (e2, t2, n2) => {
  let r2 = t2, i2 = Math.min(t2 + n2, e2.length);
  for (; r2 < i2 && e2[r2] !== 0; ) r2++;
  return m(e2, t2, r2);
};
var ot = (e2, t2, n2) => st(w(e2, t2, n2));
var st = (e2) => e2 === void 0 ? void 0 : /* @__PURE__ */ new Date(e2 * 1e3);
var w = (e2, t2, n2) => Number(e2[t2]) & 128 ? ct(e2.subarray(t2, t2 + n2)) : tn(e2, t2, n2);
var ct = (e2) => {
  try {
    return re(e2);
  } catch {
  }
};
var lt = (e2, t2) => {
  if (Number(e2[t2]) & 128) return w(e2, t2, 12);
  let n2 = Math.min(t2 + 12, e2.length), r2 = t2;
  for (; r2 < n2 && e2[r2] === 32; ) r2++;
  let i2 = 0, a = 0;
  for (; r2 < n2 && (a = e2[r2] - 48) >= 0 && a < 8; ) i2 = i2 * 8 + a, r2++;
  for (; r2 < n2 && e2[r2] === 32; ) r2++;
  for (; r2 < n2; ) if (e2[r2++] !== 0) return;
  return i2;
};
var ut = (e2, t2) => {
  let n2 = Math.min(t2 + 8, e2.length), r2 = t2;
  for (; r2 < n2 && dt(e2[r2]); ) r2++;
  let i2 = r2, a = 0, o = 0;
  for (; r2 < n2 && (o = e2[r2] - 48) >= 0 && o < 8; ) a = a * 8 + o, r2++;
  if (r2 !== i2) return r2 === n2 || e2[r2] === 0 || dt(e2[r2]) ? a : void 0;
};
var dt = (e2) => e2 === 32 || e2 >= 9 && e2 <= 13;
var en = (e2) => isNaN(e2) ? void 0 : e2;
var tn = (e2, t2, n2) => {
  let r2 = Number(e2[t2]) - 48;
  if (!(r2 >= 0 && r2 < 8)) return en(parseInt(C(e2, t2, n2).trim(), 8));
  let i2 = Math.min(t2 + n2, e2.length), a = 0, o = t2;
  for (; o < i2 && (r2 = e2[o] - 48) >= 0 && r2 < 8; ) a = a * 8 + r2, o++;
  return a;
};
var nn = { 12: 8589934591, 8: 2097151 };
var T = (e2, t2, n2, r2) => r2 === void 0 ? false : r2 > nn[n2] || r2 < 0 ? (ee(r2, e2.subarray(t2, t2 + n2)), true) : (rn(e2, t2, n2, r2), false);
var rn = (e2, t2, n2, r2) => g(an(r2, n2), e2, t2);
var an = (e2, t2) => on(Math.floor(e2).toString(8), t2);
var on = (e2, t2) => (e2.length === t2 - 1 ? e2 : `0`.repeat(t2 - e2.length - 2) + e2 + ` `) + `\0`;
var sn = (e2, t2, n2, r2) => r2 !== void 0 && T(e2, t2, n2, Math.floor(r2.getTime() / 1e3));
var E = (e2, t2, n2, r2) => r2 !== void 0 && (h(r2, e2, t2, n2), r2.length !== p(r2) || r2.length > n2);
var cn = /^\d+$/;
var ln = class e {
  atime;
  mtime;
  ctime;
  charset;
  comment;
  gid;
  uid;
  gname;
  uname;
  linkpath;
  dev;
  ino;
  nlink;
  path;
  size;
  mode;
  sparse;
  global;
  constructor(e2, t2 = false) {
    this.atime = e2.atime, this.charset = e2.charset, this.comment = e2.comment, this.ctime = e2.ctime, this.dev = e2.dev, this.gid = e2.gid, this.global = t2, this.gname = e2.gname, this.ino = e2.ino, this.linkpath = e2.linkpath, this.mtime = e2.mtime, this.nlink = e2.nlink, this.path = e2.path, this.size = e2.size, this.sparse = e2.sparse, this.uid = e2.uid, this.uname = e2.uname;
  }
  encode() {
    let e2 = this.encodeBody();
    if (e2 === ``) return /* @__PURE__ */ new Uint8Array();
    let t2 = p(e2), n2 = 512 * Math.ceil(1 + t2 / 512), r2 = new Uint8Array(n2);
    return new S({ path: (`PaxHeader/` + le(this.path ?? ``)).slice(0, 99), mode: this.mode || 420, uid: this.uid, gid: this.gid, size: t2, mtime: this.mtime, type: this.global ? `GlobalExtendedHeader` : `ExtendedHeader`, linkpath: ``, uname: this.uname || ``, gname: this.gname || ``, devmaj: 0, devmin: 0, atime: this.atime, ctime: this.ctime }).encode(r2), h(e2, r2, 512, t2), r2;
  }
  encodeBody() {
    return this.encodeField(`path`) + this.encodeField(`ctime`) + this.encodeField(`atime`) + this.encodeField(`dev`) + this.encodeField(`ino`) + this.encodeField(`nlink`) + this.encodeField(`charset`) + this.encodeField(`comment`) + this.encodeField(`gid`) + this.encodeField(`gname`) + this.encodeField(`linkpath`) + this.encodeField(`mtime`) + this.encodeField(`size`) + this.encodeField(`uid`) + this.encodeField(`uname`);
  }
  encodeField(e2) {
    if (this[e2] === void 0) return ``;
    let t2 = this[e2], n2 = typeof t2 == `object` ? t2.getTime() / 1e3 : t2, r2 = ` ` + (e2 === `dev` || e2 === `ino` || e2 === `nlink` ? `SCHILY.` : ``) + e2 + `=` + n2 + `
`, i2 = p(r2), a = Math.floor(Math.log(i2) / Math.log(10)) + 1;
    return i2 + a >= 10 ** a && (a += 1), a + i2 + r2;
  }
  static parse(t2, n2, r2 = false) {
    return e.parseBytes(new TextEncoder().encode(t2), n2, r2);
  }
  static parseBytes(t2, n2, r2 = false) {
    return new e(un(dn(t2), n2), r2);
  }
};
var un = (e2, t2) => t2 ? Object.assign({}, t2, e2) : e2;
var dn = (e2) => {
  let t2 = /* @__PURE__ */ Object.create(null), n2 = 0;
  for (; n2 < e2.length && e2[n2] !== 0; ) {
    let r2 = n2;
    for (; r2 < e2.length && e2[r2] >= 48 && e2[r2] <= 57; ) r2++;
    let i2 = n2 + Number(m(e2, n2, r2));
    if (r2 === n2 || e2[r2] !== 32 || e2[r2 + 1] === 32 || e2[r2 + 1] === 9 || i2 <= r2 + 1 || i2 > e2.length || e2[i2 - 1] !== 10) throw Error(`invalid PAX record`);
    er(t2, m(e2, r2 + 1, i2 - 1)), n2 = i2;
  }
  return t2;
};
var er = (e2, t2) => {
  let n2 = t2.split(`=`);
  if (n2.length === 1) throw Error(`invalid PAX record`);
  let r2 = n2.shift();
  if (!r2) return e2;
  let i2 = r2.replace(/^SCHILY\.(dev|ino|nlink)/, `$1`);
  i2.startsWith(`GNU.sparse.`) && (e2.sparse = true);
  let a = n2.join(`=`), o = a.indexOf(`\0`), s2 = o === -1 ? a : a.slice(0, o);
  switch (i2) {
    case `path`:
    case `linkpath`:
    case `type`:
    case `charset`:
    case `comment`:
    case `gname`:
    case `uname`:
      e2[i2] = s2;
      break;
    case `ctime`:
    case `atime`:
    case `mtime`:
      let t3 = /* @__PURE__ */ new Date(Number(s2) * 1e3);
      isNaN(t3.getTime()) || (e2[i2] = t3);
      break;
    case `size`:
      if (!cn.test(a) || !Number.isSafeInteger(+a)) throw Error(`invalid PAX size`);
      e2[i2] = +a;
      break;
    case `gid`:
    case `uid`:
    case `dev`:
    case `ino`:
    case `nlink`:
    case `mode`:
      if (!cn.test(s2.trim())) break;
      let n3 = +s2;
      if (!Number.isSafeInteger(n3)) break;
      e2[i2] = n3;
  }
  return e2;
};
var D = { name: `gzip`, headLength: 2, detect: (e2) => e2[0] === 31 && e2[1] === 139, decompress: () => new DecompressionStream(`gzip`), compress: (e2) => {
  let t2 = new CompressionStream(`gzip`);
  if (!e2?.portable) return t2;
  let n2 = 0;
  return { writable: t2.writable, readable: t2.readable.pipeThrough(new TransformStream({ transform: (e3, t3) => {
    n2 <= 9 && n2 + e3.length > 9 && (e3[9 - n2] = 255), n2 += e3.length, t3.enqueue(e3);
  } })) };
} };
var tr = { C: `cwd`, f: `file`, z: `gzip`, P: `preservePaths`, U: `unlink`, "strip-components": `strip`, stripComponents: `strip`, "keep-newer": `newer`, keepNewer: `newer`, "keep-newer-files": `newer`, keepNewerFiles: `newer`, k: `keep`, "keep-existing": `keep`, keepExisting: `keep`, m: `noMtime`, "no-mtime": `noMtime`, p: `preserveOwner`, L: `follow`, h: `follow`, onentry: `onEntry`, onReadEntry: `onEntry` };
var O = (e2) => {
  let t2 = Object.assign(/* @__PURE__ */ Object.create(null), e2);
  for (let [e3, n2] of Object.entries(tr)) t2[e3] !== void 0 && (t2[n2] ??= t2[e3]), delete t2[e3];
  return t2.noChmod === false && (t2.chmod ??= true), delete t2.noChmod, t2;
};
var k = (e2) => {
  if (e2.length === 1) return new Uint8Array(e2[0]);
  let t2 = 0;
  for (let n3 of e2) t2 += n3.length;
  let n2 = new Uint8Array(t2), r2 = 0;
  for (let t3 of e2) n2.set(t3, r2), r2 += t3.length;
  return n2;
};
var A = (e2, t2) => Object.assign(/* @__PURE__ */ Object.create(null), e2, t2);
var j = (e2, t2, n2) => {
  if (t2 == null || t2 === 0) return n2;
  if (t2 === 1 / 0 || Number.isInteger(t2) && Number(t2) > 0) return t2;
  throw TypeError(`${e2} must be a positive integer`);
};
var nr = /* @__PURE__ */ new Set([`File`, `OldFile`, `ContiguousFile`]);
var rr = /* @__PURE__ */ new Set([`File`, `OldFile`, `Link`, `SymbolicLink`, `CharacterDevice`, `BlockDevice`, `Directory`, `FIFO`, `ContiguousFile`, `GNUDumpDir`, `SparseFile`]);
var M = (e2) => e2.replaceAll(`\\`, `/`);
var ir = class {
  header;
  extended;
  globalExtended;
  type;
  path;
  mode;
  uid;
  gid;
  uname;
  gname;
  size;
  mtime;
  atime;
  ctime;
  linkpath;
  devmaj;
  devmin;
  dev;
  ino;
  nlink;
  absolute;
  ignore;
  invalid = false;
  unsupported = false;
  constructor(e2, t2, n2, r2 = false) {
    if (!e2.path) throw Error(`no path provided for tar.ReadEntry`);
    this.header = e2, this.extended = t2, this.globalExtended = n2, this.type = e2.sparse && nr.has(e2.type) ? `SparseFile` : e2.type, this.ignore = !rr.has(this.type), this.path = r2 ? M(e2.path) : e2.path, this.mode = e2.mode && e2.mode & 4095, this.uid = e2.uid, this.gid = e2.gid, this.uname = e2.uname, this.gname = e2.gname, this.size = e2.size ?? 0, this.mtime = e2.mtime, this.atime = e2.atime, this.ctime = e2.ctime;
    let i2 = this.type === `Link` || this.type === `SymbolicLink`;
    this.linkpath = i2 && e2.linkpath ? r2 ? M(e2.linkpath) : e2.linkpath : void 0, this.devmaj = e2.devmaj, this.devmin = e2.devmin, n2 && this.#e(n2), t2 && (this.#e(t2), t2.path != null && (this.path = r2 ? M(t2.path) : t2.path), i2 && t2.linkpath != null && (this.linkpath = r2 ? M(t2.linkpath) : t2.linkpath));
  }
  #e(e2) {
    e2.uid != null && (this.uid = e2.uid), e2.gid != null && (this.gid = e2.gid), e2.uname != null && (this.uname = e2.uname), e2.gname != null && (this.gname = e2.gname), e2.mtime != null && (this.mtime = e2.mtime), e2.atime != null && (this.atime = e2.atime), e2.ctime != null && (this.ctime = e2.ctime), e2.dev != null && (this.dev = e2.dev), e2.ino != null && (this.ino = e2.ino), e2.nlink != null && (this.nlink = e2.nlink);
  }
};
var ar = new TextDecoder();
var or = (e2) => {
  let t2 = ``;
  for (let n2 of e2) t2 += ar.decode(n2, { stream: true });
  return t2 + ar.decode();
};
var sr = () => /* @__PURE__ */ TypeError(`Body has already been consumed`);
var cr = class extends ir {
  #e;
  #t = false;
  #n;
  constructor(e2, t2, n2, r2, i2) {
    super(e2, t2, n2, r2), this.#e = i2;
  }
  get bodyUsed() {
    return this.#t;
  }
  get body() {
    if (this.#n) return this.#n;
    let e2 = false;
    return this.#n = new ReadableStream({ pull: async (t2) => {
      e2 ||= (this.#r(), true);
      let [n2] = await this.#a(1);
      n2 ? t2.enqueue(n2) : t2.close();
    } }, { highWaterMark: 0 });
  }
  #r() {
    if (this.#t) throw sr();
    this.#t = true;
  }
  #i(e2, t2 = 1 / 0) {
    let n2 = this.#e;
    for (; n2 && e2.length < t2; ) {
      let t3 = n2.readBody(this);
      if (t3 === null) break;
      if (t3 === void 0) return false;
      e2.push(t3);
    }
    return true;
  }
  async #a(e2) {
    let t2 = [];
    for (; !this.#i(t2, e2); ) await this.#e?.fill();
    return t2;
  }
  async bytes() {
    this.#r();
    let e2 = [];
    for (; !this.#i(e2); ) await this.#e?.fill();
    return k(e2);
  }
  async arrayBuffer() {
    return (await this.bytes()).buffer;
  }
  async text() {
    return this.#r(), or(await this.#a());
  }
  async blob() {
    return this.#r(), new Blob(await this.#a());
  }
};
var ur = (e2, t2, n2, r2) => (e2.file && (r2.file = e2.file), r2.code = typeof n2 == `object` && n2.code || t2, r2.tarCode = t2, r2);
var dr = (e2, t2, n2, r2 = {}) => Object.assign(typeof n2 == `object` ? n2 : /* @__PURE__ */ Error(`${t2}: ${n2}`), ur(e2, t2, n2, r2));
var N = (e2, t2, n2, r2 = {}) => {
  let i2 = Object.hasOwn(r2, `recoverable`) && r2.recoverable === false;
  if (e2.strict || i2) throw dr(e2, t2, n2, r2);
  ur(e2, t2, n2, r2), typeof n2 == `object` && (r2 = Object.assign(n2, r2), n2 = n2.message), e2.onwarn?.(t2, n2, r2);
};
var ei = { type: `entryEnd` };
var ti = { type: `end` };
var ni = /* @__PURE__ */ new Set([`ExtendedHeader`, `OldExtendedHeader`, `GlobalExtendedHeader`, `NextFileHasLongPath`, `NextFileHasLongLinkpath`]);
var ri = /* @__PURE__ */ new Set([`Link`, `SymbolicLink`, `CharacterDevice`, `BlockDevice`, `FIFO`, `TapeVolumeHeader`]);
var ii = (e2, t2, n2) => {
  for (let r2 = 0; r2 < n2; r2++) if (!e2[t2 + r2 * 24] || !e2[t2 + r2 * 24 + 12]) return false;
  return true;
};
var ai = (e2) => {
  let t2 = e2.indexOf(0);
  return m(e2, 0, t2 === -1 ? e2.length : t2);
};
var oi = class {
  maxMetaEntrySize;
  position = 0;
  offset = 0;
  #e;
  #t;
  #n;
  #r = [];
  #i;
  #a = 0;
  #o;
  #s = 0;
  #c = 0;
  #l;
  #u;
  #d;
  #f = 0;
  #p = 0;
  #m = 0;
  #h;
  #g;
  #_;
  #v;
  #y;
  #b = false;
  #x;
  #S = false;
  #C = false;
  #w = 0;
  constructor(e2 = {}, t2) {
    e2 = this.#e = A(e2), this.maxMetaEntrySize = e2.maxMetaEntrySize || 1048576, this.#t = e2.filter;
    let n2 = e2.platform === `win32`;
    this.#n = t2 ?? ((e3, t3, r2) => new ir(e3, t3, r2, n2));
  }
  warn(e2, t2, n2) {
    N(this.#e, e2, t2, n2);
  }
  push(e2) {
    this.#b || this.#r.push(e2);
  }
  end() {
    this.#b = true;
  }
  get bodyRemain() {
    let e2 = this.#i, t2 = this.#c;
    return t2 !== 2 && t2 !== 3 || this.#r.length || e2 && this.#a < e2.length ? 0 : this.#m;
  }
  skipBody() {
    this.#C = this.#c === 2, this.offset += this.#m, this.#p = this.#m = 0, this.#T();
  }
  next() {
    if (this.#C) return this.#C = false, ei;
    for (; ; ) {
      let e2 = this.#i, t2 = this.#a;
      if (!e2 || t2 === e2.length) {
        if (e2 = this.#i = this.#r.shift(), t2 = this.#a = 0, !e2) {
          if (!this.#b || this.#w === 2) return;
          let e3 = this.#E();
          if (e3) return e3;
        }
        continue;
      }
      let n2 = e2.length - t2, r2 = this.#c;
      if (r2 <= 1) {
        let r3;
        if (this.#s === 0 && n2 >= 512) this.#a = t2 + 512, r3 = this.#D(e2, t2);
        else {
          let i3 = this.#o ??= /* @__PURE__ */ new Uint8Array(512), a2 = Math.min(512 - this.#s, n2);
          if (i3.set(e2.subarray(t2, t2 + a2), this.#s), this.#a = t2 + a2, this.#s += a2, this.#s < 512) continue;
          this.#s = 0, r3 = this.#D(i3, 0);
        }
        if (r3) return r3;
        continue;
      }
      let i2 = this.#m, a = n2 < i2 ? n2 : i2, o = this.#p, s2 = a < o ? a : o;
      this.#a = t2 + a, this.offset += a, this.#m = i2 - a, this.#p = o - s2;
      let c2 = a === i2;
      if (r2 === 4) {
        let n3 = this.#d;
        n3.set(e2.subarray(t2, t2 + s2), this.#f), this.#f += s2, c2 && (this.#T(), this.#j(n3));
      } else if (c2 && this.#T(), r2 !== 3) {
        if (s2 === 0) {
          if (c2) return ei;
        } else return this.#C = c2, { type: `body`, data: s2 === e2.length ? e2 : e2.subarray(t2, t2 + s2) };
      }
    }
  }
  #T() {
    let e2 = this.#l;
    e2 && (this.position = this.offset, this.#l = void 0), !e2?.invalid && !this.#S && (this.#x = true), this.#S = false, this.#c = 1;
  }
  #E() {
    let e2 = this.#c;
    if (e2 > 1) {
      let t2 = this.#l, n2 = (512 - this.#m % 512) % 512, r2 = this.#m + n2;
      this.#l = void 0, this.#d = void 0, this.#c = 1, !t2?.invalid && !this.#S && (this.#x = true), this.#S = false, this.#C = e2 === 2, this.warn(`TAR_BAD_ARCHIVE`, `Truncated input (needed ${r2} more bytes, only ${n2} available)`, { entry: t2, header: this.#u });
    } else {
      if (this.#C) return this.#C = false, ei;
      if (this.#y) this.#y = void 0, this.warn(`TAR_BAD_ARCHIVE`, `Truncated input (in the extension blocks of a GNU sparse header)`, { header: this.#u });
      else return this.#w === 0 && (this.#w = 1, e2 === 0 || this.#x === false) && this.warn(`TAR_BAD_ARCHIVE`, `Unrecognized archive format`), this.#w = 2, ti;
    }
  }
  #D(e2, t2) {
    this.offset += 512, this.#x === void 0 && (this.#x = false);
    let n2 = this.#y;
    if (n2) {
      let r3 = this.#u;
      if (!e2[t2 + 504]) return this.#y = void 0, this.#O(r3, n2.ex);
      ii(e2, t2, 21) || this.#A(`GNU sparse extension block with an unused extent`, r3);
      return;
    }
    let r2 = this.#h, i2 = this.#g, a = this.#_;
    (i2 !== void 0 || a !== void 0) && (r2 = Object.assign(/* @__PURE__ */ Object.create(null), r2), r2.path ??= i2, r2.linkpath ??= a);
    let o = new S(e2, t2, r2, this.#v);
    if (o.nullBlock) {
      this.#b = true, this.#i = void 0, this.#r.length = 0, this.#s = 0, this.#c = 1;
      return;
    }
    let s2 = o.type, c2 = ni.has(s2);
    if (!o.cksumValid) {
      this.#k(o, `checksum failure`, false);
      return;
    }
    let l2 = m(e2, t2 + 257, t2 + 265);
    e2[t2 + 345] && l2.startsWith(`ustar`) && l2[5] !== `\0` && l2 !== `ustar  \0` && this.#A(`prefix with an unknown ustar magic`, o);
    let u2 = o.size;
    u2 === void 0 && this.#A(`invalid size`, o), (u2 && ri.has(s2) || s2 === `Directory` && r2?.size) && this.#A(`${s2} entry with a body`, o), u2 && !c2 && s2 !== `GNUDumpDir` && o.path?.endsWith(`/`) && this.#A(`entry with a body and a directory name`, o);
    let d2 = false;
    if (e2[t2 + 482]) {
      let n3 = l2 === `ustar  \0`;
      s2 === `SparseFile` ? (n3 && ii(e2, t2 + 386, 4) || this.#A(`GNU sparse extension without the GNU magic and 4 extents`, o), d2 = true) : n3 && e2[t2 + 386] && this.#A(`GNU sparse extension in a ${s2} header`, o);
    }
    if (!o.path && !c2) d2 && this.#A(`path is required`, o), this.#k(o, `path is required`, true);
    else if ((s2 === `Link` || s2 === `SymbolicLink`) && !(r2?.linkpath ?? o.linkpath)) this.#k(o, `linkpath required`, true);
    else if (this.#u = o, this.#p = u2, this.#m = 512 * Math.ceil(u2 / 512), u2 || (this.#x = true), c2) u2 > this.maxMetaEntrySize && this.#A(`${s2} entry larger than maxMetaEntrySize`, o), (s2 === `NextFileHasLongPath` ? i2 !== void 0 : s2 === `NextFileHasLongLinkpath` ? a !== void 0 : s2 !== `GlobalExtendedHeader` && this.#h) && this.#A(`two ${s2} entries for one entry`, o), this.#h && s2.startsWith(`NextFile`) && this.#A(`${s2} entry after a PAX header`, o), u2 > 0 && (this.#d = new Uint8Array(u2), this.#f = 0, this.#c = 4);
    else if (d2) this.#y = { ex: r2 };
    else return this.#O(o, r2);
  }
  #O(e2, t2) {
    let n2 = e2.size;
    this.#h = this.#g = this.#_ = void 0;
    let r2 = this.#n(e2, t2, this.#v);
    return !r2.ignore && this.#t && !this.#t(r2.path, r2) && (r2.ignore = true), n2 ? (this.#l = r2, this.#c = r2.ignore ? 3 : 2) : (this.#c = 1, this.position = this.offset, this.#C = !r2.ignore), { type: `entry`, entry: r2 };
  }
  #k(e2, t2, n2) {
    this.#h = this.#g = this.#_ = void 0;
    let r2 = n2 ? e2.size : 0;
    r2 && (this.#u = e2, this.#p = r2, this.#m = 512 * Math.ceil(r2 / 512), this.#c = 3, this.#S = true), this.warn(`TAR_ENTRY_INVALID`, t2, { header: e2 });
  }
  #A(e2, t2) {
    throw this.#b = true, this.#i = this.#d = void 0, this.#r.length = 0, this.#s = 0, this.#c = 1, this.#w = 2, dr(this.#e, `TAR_BAD_ARCHIVE`, e2, { header: t2, recoverable: false });
  }
  #j(e2) {
    let t2 = this.#u, n2 = t2.type;
    if (n2 === `NextFileHasLongPath`) {
      this.#g = ai(e2);
      return;
    }
    if (n2 === `NextFileHasLongLinkpath`) {
      this.#_ = ai(e2);
      return;
    }
    let r2 = n2 === `GlobalExtendedHeader`, i2;
    try {
      i2 = ln.parseBytes(e2, r2 ? this.#v : void 0, r2);
    } catch (e3) {
      this.#A(e3.message, t2);
    }
    r2 ? ((i2.size !== void 0 || i2.path !== void 0 || i2.linkpath !== void 0) && this.#A(`size or path in a global PAX header`, t2), this.#v = i2) : ((i2.path !== void 0 && this.#g !== void 0 || i2.linkpath !== void 0 && this.#_ !== void 0) && this.#A(`PAX name after a GNU long name`, t2), this.#h = i2);
  }
};
var si = 65536;
var ci = /* @__PURE__ */ Symbol.for(`tar.readFile.skip`);
var li = class {
  pos = 0;
  size = 0;
  #e;
  #t = si;
  constructor(e2) {
    this.#e = j(`maxReadSize`, e2, 16777216);
  }
  next() {
    let e2 = Math.min(this.#t, this.#e, this.size - this.pos);
    return this.#t *= 2, e2;
  }
  skip(e2) {
    return e2 < 1048576 || this.pos + e2 > this.size ? false : (this.pos += e2, this.#t = si, true);
  }
};
async function* ui(e2, t2, n2) {
  let r2 = await e2.open(t2, `r`);
  try {
    n2.size = (await r2.stat()).size;
    for (let e3; e3 = n2.next(); ) {
      let t3 = new Uint8Array(e3), { bytesRead: i2 } = await r2.read(t3, 0, e3, n2.pos);
      if (!i2) break;
      n2.pos += i2, yield i2 < e3 ? t3.subarray(0, i2) : t3;
    }
  } finally {
    await r2.close().catch(() => {
    });
  }
}
var ea = (e2, t2, n2) => {
  let r2 = new li(n2);
  return Object.assign(ui(e2, t2, r2), { [ci]: (e3) => r2.skip(e3) });
};
var na = () => {
};
var ra = (e2) => Math.max(512, ...e2.map((e3) => e3.headLength));
var ia = (e2) => {
  try {
    let t2 = new S(e2);
    return t2.cksumValid || t2.nullBlock;
  } catch {
    return false;
  }
};
var P = (e2, t2, n2 = ``) => e2.find((e3) => e3.detect(t2)) ?? (ia(t2) ? void 0 : e2.find((e3) => e3.extensions?.some((e4) => n2.endsWith(e4))));
var aa = (e2) => typeof e2.maxDecompressionRatio == `number` ? e2.maxDecompressionRatio : 1e3;
var F = (e2, t2) => dr(e2, `TAR_ABORT`, t2, { recoverable: false });
var oa = (e2, t2, n2) => F(e2, /* @__PURE__ */ Error(`max decompression ratio exceeded: ${t2.toFixed(2)} > ${n2}`));
var sa = () => /* @__PURE__ */ TypeError(`The body of an entry cannot be read after a later entry`);
var ca = class {
  parser;
  current;
  ended = false;
  constructor(e2) {
    this.parser = e2;
  }
  entry() {
    if (this.current = void 0, this.ended) return null;
    for (let e2; e2 = this.parser.next(); ) {
      if (e2.type === `end`) return this.ended = true, null;
      if (e2.type === `entry` && !e2.entry.ignore) return this.current = e2.entry;
    }
  }
  body(e2) {
    if (e2 !== this.current) throw sa();
    let t2 = this.parser.next();
    if (t2) return t2.type === `body` ? t2.data : (this.current = void 0, null);
  }
};
var la = (e2, t2) => {
  if (e2.current) return;
  let n2 = e2.parser.bodyRemain;
  n2 && t2[ci]?.(n2) && e2.parser.skipBody();
};
var ua = (e2) => {
  if (s(e2)) return [e2].values();
  if (c(e2)) return [new Uint8Array(e2)].values();
  if (l(e2) && (e2 = e2.stream()), u(e2)) {
    let t2 = e2.getReader();
    return { next: () => t2.read(), return: () => t2.cancel() };
  }
  return Symbol.asyncIterator in e2 ? e2[Symbol.asyncIterator]() : e2[Symbol.iterator]();
};
var I = class {
  parser;
  #e;
  #t;
  #n;
  #r;
  #i;
  #a;
  #o = false;
  constructor(e2, t2 = {}) {
    t2 = A(t2);
    let n2 = t2.platform === `win32`;
    this.parser = new oi(t2, (e3, t3, r2) => new cr(e3, t3, r2, n2, this)), this.#e = new ca(this.parser), this.#t = t2, this.#n = ua(e2);
  }
  poll() {
    return this.#o ? null : this.#e.entry();
  }
  readBody(e2) {
    return this.#e.body(e2);
  }
  fill() {
    return this.#a ??= this.#s();
  }
  async #s() {
    try {
      let e2 = this.#r ??= await this.#c(this.#n), t2 = this.#i;
      this.#i = void 0, e2 === this.#n && la(this.#e, e2);
      let n2 = t2 ? { value: t2, done: false } : await e2.next();
      n2.done ? this.parser.end() : this.parser.push(n2.value);
    } finally {
      this.#a = void 0;
    }
  }
  async #c(e2) {
    let t2 = this.#t, n2 = [...t2.codecs ?? [], D], r2 = ra(n2), i2;
    for (; !i2 || i2.length < r2; ) {
      let t3 = await e2.next();
      if (t3.done) break;
      i2 = i2 ? k([i2, t3.value]) : t3.value;
    }
    let a = i2 && P(n2, i2, t2.file);
    if (!a) return this.#i = i2, e2;
    let o = 0, s2 = 0, { readable: c2, writable: l2 } = a.decompress(), u2 = l2.getWriter(), d2 = c2.getReader(), f2 = false;
    (async () => {
      try {
        for (; ; ) {
          if (await u2.ready, f2) return;
          let t3 = i2 ? { value: i2, done: false } : await e2.next();
          if (i2 = void 0, f2) return;
          if (t3.done) return await u2.close();
          o += t3.value.length, await u2.write(t3.value);
        }
      } catch (e3) {
        f2 || await u2.abort(e3).catch(na);
      }
    })();
    let p2 = aa(t2);
    return { next: async () => {
      let e3 = await d2.read().catch((e4) => {
        throw F(t2, e4);
      });
      if (!e3.done) {
        s2 += e3.value.length;
        let n3 = s2 / o;
        if (n3 > p2) throw oa(t2, n3, p2);
      }
      return e3;
    }, return: async () => (f2 = true, await d2.cancel().catch(na), await u2.abort().catch(na), await e2.return?.(), { value: void 0, done: true }) };
  }
  async next() {
    try {
      for (; ; ) {
        let e2 = this.poll();
        if (e2) return { value: e2, done: false };
        if (e2 === null) break;
        await this.fill();
      }
    } catch (e2) {
      throw await this.return(), e2;
    }
    return this.return();
  }
  async return() {
    return this.#o || (this.#o = true, this.#e.current = void 0, await (this.#r ?? this.#n).return?.()), { value: void 0, done: true };
  }
  [Symbol.asyncIterator]() {
    return this;
  }
};
var R = [`|`, `<`, `>`, `?`, `:`];
var no = R.map((e2) => String.fromCodePoint(61440 + Number(e2.codePointAt(0))));
var ro = new Map(R.map((e2, t2) => [e2, no[t2]]));
var io = new Map(no.map((e2, t2) => [e2, R[t2]]));
var ns = (e2) => {
  let t2 = e2.length - 1, n2 = -1;
  for (; t2 > -1 && e2.charAt(t2) === `/`; ) n2 = t2, t2--;
  return n2 === -1 ? e2 : e2.slice(0, n2);
};
var rs = new TextEncoder();
var K = 65536;
var ol = 4 * K;
var ou = (e2) => e2.length > 2 && e2.startsWith(`./`) && e2.charAt(2) !== `/` ? e2.slice(2) : e2;
var q = (e2, t2) => {
  let n2 = (e3) => ou(ns(e3)), r2 = new Set(e2.map(n2)), i2 = new Set(r2), a = 0;
  for (let e3 of r2) a = Math.max(a, e3.length);
  let o = (e3) => {
    let t3 = n2(e3), o2 = t3.charAt(0) === `/` ? `/` : `.`, s2 = false;
    for (let e4 = t3.length; e4 > 0; e4 = t3.lastIndexOf(`/`, e4 - 1)) {
      if (e4 > a) continue;
      let n3 = t3.slice(0, e4);
      if (n3 !== o2 && r2.has(n3) && (s2 = true, i2.delete(n3), !i2.size)) break;
    }
    return s2;
  };
  return [(e3, n3) => {
    let r3 = !t2 || t2(e3, n3);
    return o(e3) && r3;
  }, (e3) => {
    for (let t3 of i2) N(e3, `TAR_ENTRY_ERROR`, `${t3}: not found in archive`, { path: t3 });
  }];
};
var su = () => /* @__PURE__ */ TypeError(`list needs input, or file and fs`);
var cu = async (e2, t2) => {
  let n2 = O(e2), { input: r2, file: i2, fs: a, onEntry: o } = n2, s2 = r2 ?? (i2 && a ? ea(a, i2, n2.maxReadSize) : void 0);
  if (!s2) throw su();
  let [c2, l2] = t2?.length ? q(t2, n2.filter) : [];
  c2 && (n2.filter = c2);
  let u2 = new I(s2, n2);
  try {
    for (; ; ) {
      let e3 = u2.poll();
      if (e3 === null) break;
      e3 === void 0 ? await u2.fill() : o && await o(e3);
    }
  } finally {
    await u2.return();
  }
  l2?.(n2);
};
var lm = 65536;
var um = (e2, t2 = false, n2) => {
  let r2, i2, a = false, o = false, s2, c2, l2 = t2 ? new Uint8Array(lm) : void 0, u2 = 0, d2 = (t3) => new Promise((n3) => {
    s2 = n3, e2.write(t3, () => n3());
  }), f2 = async (e3) => {
    u2 && await d2(e3.subarray(0, u2)), u2 = 0;
  }, p2 = () => {
    o = true, s2?.(), c2?.();
  }, m2 = () => {
    p2(), e2.destroy();
  };
  return e2.pause(), e2.on(`data`, (t3) => {
    o || (n2?.(t3), n2 = void 0, a = false, e2.pause(), r2.enqueue(t3));
  }), e2.on(`end`, () => {
    o || r2.close();
  }), e2.on(`error`, (e3) => {
    r2.error(e3), i2.error(e3), p2();
  }), e2.on(`close`, p2), { readable: new ReadableStream({ start: (e3) => {
    r2 = e3;
  }, pull: () => {
    a = true, c2?.(), e2.resume();
  }, cancel: (e3) => {
    i2.error(e3), m2();
  } }, { highWaterMark: 0 }), writable: new WritableStream({ start: (e3) => {
    i2 = e3;
    let { signal: t3 } = e3;
    t3.addEventListener(`abort`, () => {
      r2.error(t3.reason), m2();
    });
  }, write: async (e3) => {
    l2 ? (u2 + e3.length > lm && await f2(l2), e3.length > lm ? await d2(e3) : (l2.set(e3, u2), u2 += e3.length)) : await d2(e3), !a && !o && await new Promise((e4) => c2 = e4);
  }, close: async () => {
    l2 && await f2(l2), await new Promise((t3) => {
      s2 = t3, e2.end();
    });
  } }) };
};
var dm = (e2) => e2 >= import_node_buffer.constants.MAX_LENGTH ? {} : { maxOutputLength: Math.max(1, Math.floor(e2)) };
var eh = (e2, t2, n2, r2, i2) => ({ ...e2, decompress: () => um(n2({ chunkSize: 262144 })), compress: (e3) => um(t2(e3), true), decompressSync: (e3, { maxOutputLength: t3 }) => {
  try {
    return i2(e3, dm(t3));
  } catch (e4) {
    throw e4?.code === `ERR_BUFFER_TOO_LARGE` ? Error(`max decompression ratio exceeded: the output is larger than ${t3} bytes`) : e4;
  }
}, compressSync: r2 });
var th = (e2) => {
  e2[9] = 255;
};
var nh = (e2 = i) => {
  let { createBrotliCompress: t2, createBrotliDecompress: n2, brotliCompressSync: r2, brotliDecompressSync: a, createZstdCompress: o, createZstdDecompress: s2, zstdCompressSync: c2, zstdDecompressSync: l2 } = e2, u2 = [{ ...eh({ name: `gzip`, headLength: 2, detect: (e3) => e3[0] === 31 && e3[1] === 139 }, e2.createGzip, e2.createGunzip, e2.gzipSync, e2.gunzipSync), compress: ({ portable: t3, ...n3 } = {}) => um(e2.createGzip(n3), true, t3 ? th : void 0), compressSync: (t3, { portable: n3, ...r3 } = {}) => {
    let i2 = e2.gzipSync(t3, r3);
    return n3 && th(i2), i2;
  } }];
  return t2 && n2 && r2 && a && u2.push(eh({ name: `brotli`, headLength: 0, detect: () => false, extensions: [`.tar.br`, `.tbr`] }, t2, n2, r2, a)), o && s2 && c2 && l2 && u2.push(eh({ name: `zstd`, headLength: 4, detect: (e3) => e3[0] === 40 && e3[1] === 181 && e3[2] === 47 && e3[3] === 253 }, o, s2, c2, l2)), u2;
};
var Z = t;
var rh = process.platform === `win32` ? `win32` : `posix`;
var ih = nh();
var $ = (e2, t2, r2) => {
  let i2 = O(e2);
  return i2.fs ??= t2, i2.platform ??= rh, i2.codecs = [...i2.codecs ?? [], ...ih], r2 && (i2.cwd = (0, import_node_path.resolve)(i2.cwd ?? ``), i2.processUid ??= process.getuid?.(), i2.processGid ??= process.getgid?.(), i2.processUname ??= process.env.USER, i2.chmod && (i2.processUmask ??= process.umask())), i2;
};
var sh = (e2, t2) => cu($(e2, Z, false), t2);

// check.mjs
var import_semver = __toESM(require_semver2(), 1);
async function manifest(file) {
  const entries = [], roots = /* @__PURE__ */ new Set();
  await sh({ file, strict: true, async onEntry(entry) {
    const path = entry.path.replace(/^\.\//, "");
    if (!path) return;
    const root = path.split("/")[0];
    roots.add(root);
    if (root === "." || root === ".." || !root || path !== root + "/package.json") return;
    const chunks = [];
    entries.push(chunks);
    if (entry.type === "File" && entry.size <= 1024 * 1024)
      chunks.push(Buffer.from(await entry.text()));
  } });
  if (roots.size !== 1 || entries.length !== 1 || !entries[0].length) throw Error("Expected one regular top-level folder/package.json up to 1 MiB in " + file);
  const pkg = JSON.parse(Buffer.concat(entries[0]).toString());
  if (!pkg || typeof pkg.name !== "string" || !pkg.name || !import_semver.default.valid(pkg.version))
    throw Error("Invalid package name or version in " + file);
  return pkg;
}
function direct(pkg) {
  const bundled = pkg.bundleDependencies ?? pkg.bundledDependencies;
  if (bundled === true) return [];
  return Object.entries(pkg.dependencies ?? {}).filter(([name]) => !Object.hasOwn(pkg.optionalDependencies ?? {}, name) && !(Array.isArray(bundled) && bundled.includes(name)));
}
function resolveSpec(name, spec) {
  if (typeof spec !== "string") return null;
  if (!spec.startsWith("npm:")) return import_semver.default.validRange(spec) ? { target: name, range: spec } : null;
  const match = /^npm:((?:@[a-z0-9._-]+\/)?[a-z0-9_-][a-z0-9._-]*)@(.+)$/i.exec(spec);
  if (!match || !match[2].trim() || !import_semver.default.validRange(match[2])) return null;
  return { target: match[1], range: match[2] };
}
function check(packages, history = /* @__PURE__ */ new Map(), at2 = (/* @__PURE__ */ new Date()).toISOString()) {
  const cutoff = Date.parse(at2);
  if (!Number.isFinite(cutoff)) throw Error("Invalid cutoff");
  const byName = new Map(packages.map((p2) => [p2.name, p2]));
  if (byName.size !== packages.length) throw Error("Use one version per package in a batch");
  const edges = new Map(packages.map((p2) => [p2.name, []]));
  const checks = [];
  for (const pkg of packages) for (const [name, spec] of direct(pkg)) {
    const row = { from: pkg.name, name, spec };
    checks.push(row);
    if (typeof spec === "string" && spec.startsWith("workspace:")) {
      row.status = "workspace-leak";
      continue;
    }
    const resolved = resolveSpec(name, spec);
    if (!resolved) {
      row.status = "unsupported";
      continue;
    }
    const { target, range } = resolved;
    if (spec.startsWith("npm:")) Object.assign(row, resolved);
    const times = history.get(target);
    const matches = Object.entries(times ?? {}).filter(([v2, t2]) => import_semver.default.valid(v2) && import_semver.default.satisfies(v2, range) && Number.isFinite(Date.parse(t2))).sort((a, b) => Date.parse(a[1]) - Date.parse(b[1]));
    const first = matches[0];
    if (first) [row.firstVersion, row.firstPublished] = first;
    if (first && Date.parse(first[1]) <= cutoff) row.status = "available";
    else if (byName.has(target) && import_semver.default.satisfies(byName.get(target).version, range)) {
      row.status = "batch";
      edges.get(pkg.name).push(target);
    } else if (first) row.status = "published-later";
    else if (times && Object.keys(times).some((v2) => import_semver.default.valid(v2))) row.status = "no-match";
    else row.status = byName.has(target) ? "batch-mismatch" : "unchecked";
  }
  const order = [], cycles = [], done = /* @__PURE__ */ new Set(), stack = [];
  function visit(name) {
    if (done.has(name)) return;
    if (stack.includes(name)) {
      cycles.push([...stack.slice(stack.indexOf(name)), name]);
      return;
    }
    stack.push(name);
    for (const dep of edges.get(name)) visit(dep);
    stack.pop();
    done.add(name);
    order.push(name);
  }
  for (const name of edges.keys()) visit(name);
  const stages = [];
  const levels = /* @__PURE__ */ new Map();
  if (!cycles.length) for (const name of order) {
    const level = edges.get(name).reduce((max, dep) => Math.max(max, levels.get(dep) + 1), 0);
    levels.set(name, level);
    (stages[level] ??= []).push(name);
  }
  const notices = [];
  for (const pkg of packages) for (const [name, spec] of Object.entries(pkg.optionalDependencies ?? {})) {
    if (!Object.hasOwn(pkg.dependencies ?? {}, name)) continue;
    const resolved = resolveSpec(name, spec);
    if (!resolved) continue;
    const { target, range } = resolved;
    const times = history.get(target);
    if (!times) continue;
    const first = Object.entries(times).filter(([v2]) => import_semver.default.valid(v2) && import_semver.default.satisfies(v2, range)).sort((a, b) => Date.parse(a[1]) - Date.parse(b[1]))[0];
    if (first && Date.parse(first[1]) > cutoff)
      notices.push({ from: pkg.name, name, spec, status: "optional-later", firstPublished: first[1] });
  }
  const blocked = checks.some((r2) => r2.status === "workspace-leak");
  const review = cycles.length || checks.some((r2) => !["available", "batch"].includes(r2.status));
  return { status: blocked ? "blocked" : review ? "review" : "ready", order: cycles.length ? null : order, stages, cycles, checks, notices };
}
async function lookup(name) {
  if (!/^(?:@[a-z0-9._-]+\/)?[a-z0-9_-][a-z0-9._-]*$/i.test(name)) throw Error("Invalid registry name");
  const response = await fetch(
    "https://registry.npmjs.org/" + name.replaceAll("/", "%2f"),
    { redirect: "error", signal: AbortSignal.timeout(45e3) }
  );
  if (!response.ok) throw Error(name + " HTTP " + response.status);
  const data = await response.json();
  if (data.name !== name || !data.time) throw Error("Missing history for " + name);
  return Object.fromEntries(Object.keys(data.versions).filter((v2) => data.time[v2]).map((v2) => [v2, data.time[v2]]));
}

// run.mjs
function bounded(value, limit, label) {
  if (!/^\d+$/.test(String(value)) || Number(value) > limit) throw Error(label + " must be 0.." + limit);
  return Number(value);
}
async function evaluate(packages, options = {}, fetchTimes = lookup, sleep = import_promises.setTimeout) {
  const retries = bounded(options.retries ?? 0, 10, "retries");
  const delay = bounded(options.delay ?? 10, 300, "delay");
  if (options.at !== void 0 && retries) throw Error("Cannot retry a fixed historical cutoff");
  const permitted = new Set(options.allow);
  const history = /* @__PURE__ */ new Map();
  const initial = check(packages, history, options.at);
  const wanted = /* @__PURE__ */ new Set();
  for (const p2 of packages) for (const [name, spec] of direct(p2)) {
    const target = resolveSpec(name, spec)?.target;
    if (target && permitted.has(target)) wanted.add(target);
  }
  for (const p2 of packages) for (const [name, spec] of Object.entries(p2.optionalDependencies ?? {})) {
    const target = resolveSpec(name, spec)?.target;
    if (Object.hasOwn(p2.dependencies ?? {}, name) && target && permitted.has(target)) wanted.add(target);
  }
  let pending = [...wanted];
  let result = initial;
  const attempts = [];
  for (let round = 0; pending.length && round <= retries; round++) {
    if (round) await sleep(delay * 1e3);
    const failed = [];
    const queue = [...pending];
    async function worker() {
      while (queue.length) {
        const name = queue.shift();
        try {
          history.set(name, await fetchTimes(name));
        } catch {
          failed.push(name);
        }
      }
    }
    await Promise.all(Array.from({ length: Math.min(4, pending.length) }, worker));
    result = check(packages, history, options.at);
    attempts.push({ queried: pending, failed: failed.sort(), status: result.status });
    if (result.status !== "review") break;
    pending = [...new Set(result.checks.filter((c2) => ["unchecked", "no-match", "published-later", "batch-mismatch"].includes(c2.status)).map((c2) => c2.target ?? c2.name).filter((name) => wanted.has(name)))];
  }
  return { ...result, attempts };
}
async function run(files, options) {
  if (!files.length) throw Error("At least one .tgz path is required");
  const packages = [];
  for (const file of files) packages.push(await manifest(file));
  const result = await evaluate(packages, options);
  result.files = Object.fromEntries(packages.map((p2, i2) => [p2.name, files[i2]]));
  return result;
}
function exitCode(result, strict) {
  return result.status === "blocked" ? 1 : result.status === "review" && strict ? 2 : 0;
}

// action.mjs
var lines = (key) => (process.env["INPUT_" + key] ?? "").split(/\r?\n/).map((s2) => s2.trim()).filter(Boolean);
var safe = (value) => JSON.stringify(value).replaceAll("##[", "##\\u005b");
async function main() {
  const root = (0, import_node_fs.realpathSync)(process.env.GITHUB_WORKSPACE);
  const files = lines("FILES").map((path) => {
    if ((0, import_node_path2.isAbsolute)(path) || !path.endsWith(".tgz")) throw Error("Expected relative .tgz paths");
    const file = (0, import_node_fs.realpathSync)((0, import_node_path2.resolve)(root, path));
    const rel = (0, import_node_path2.relative)(root, file);
    if ((0, import_node_path2.isAbsolute)(rel) || rel.split(import_node_path2.sep)[0] === ".." || !(0, import_node_fs.statSync)(file).isFile()) throw Error("Expected files inside the workspace");
    return file;
  });
  const strict = process.env.INPUT_STRICT ?? "true";
  if (!["true", "false"].includes(strict)) throw Error("strict must be true or false");
  const result = await run(files, { allow: lines("ALLOW"), retries: process.env.INPUT_RETRIES, delay: process.env.INPUT_DELAY });
  const output = { status: result.status, order: JSON.stringify(result.order), stages: JSON.stringify(result.stages), rounds: result.attempts.length };
  for (const [name, value] of Object.entries(output)) (0, import_node_fs.appendFileSync)(process.env.GITHUB_OUTPUT, name + "=" + value + "\n");
  console.log("Release checks", safe(output));
  for (const a of result.attempts) console.log("Registry check", safe(a));
  for (const cycle of result.cycles) console.log("Cycle", safe(cycle));
  for (const c2 of [...result.checks, ...result.notices]) if (c2.status !== "available") console.log("Dependency", safe(c2));
  process.exitCode = exitCode(result, strict === "true");
}
main().catch((e2) => {
  console.error("Release check failed", safe(e2.message));
  process.exitCode = 2;
});
