"use strict";
(() => {
  var s1 = Object.create;
  var rd = Object.defineProperty;
  var f1 = Object.getOwnPropertyDescriptor;
  var i1 = Object.getOwnPropertyNames;
  var r1 = Object.getPrototypeOf, d1 = Object.prototype.hasOwnProperty;
  var ya = (e, a) => () => {
    try {
      return a || e((a = { exports: {} }).exports, a), a.exports;
    } catch (t) {
      throw a = 0, t;
    }
  };
  var n1 = (e, a, t, l) => {
    if (a && typeof a == "object" || typeof a == "function")
      for (let o of i1(a))
        !d1.call(e, o) && o !== t && rd(e, o, { get: () => a[o], enumerable: !(l = f1(a, o)) || l.enumerable });
    return e;
  };
  var he = (e, a, t) => (t = e != null ? s1(r1(e)) : {}, n1(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    a || !e || !e.__esModule ? rd(t, "default", { value: e, enumerable: !0 }) : t,
    e
  ));

  // node_modules/react/cjs/react.production.js
  var wd = ya((O) => {
    "use strict";
    var of = /* @__PURE__ */ Symbol.for("react.transitional.element"), c1 = /* @__PURE__ */ Symbol.for("react.portal"), p1 = /* @__PURE__ */ Symbol.for("react.fragment"), m1 = /* @__PURE__ */ Symbol.for("react.strict_mode"), h1 = /* @__PURE__ */ Symbol.for("react.profiler"), g1 = /* @__PURE__ */ Symbol.for("react.consumer"), L1 = /* @__PURE__ */ Symbol.for("react.context"), y1 = /* @__PURE__ */ Symbol.for("react.forward_ref"), x1 = /* @__PURE__ */ Symbol.for("react.suspense"), w1 = /* @__PURE__ */ Symbol.for("react.memo"), md = /* @__PURE__ */ Symbol.for("react.lazy"), b1 = /* @__PURE__ */ Symbol.for("react.activity"), dd = Symbol.iterator;
    function S1(e) {
      return e === null || typeof e != "object" ? null : (e = dd && e[dd] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var hd = {
      isMounted: function() {
        return !1;
      },
      enqueueForceUpdate: function() {
      },
      enqueueReplaceState: function() {
      },
      enqueueSetState: function() {
      }
    }, gd = Object.assign, Ld = {};
    function ol(e, a, t) {
      this.props = e, this.context = a, this.refs = Ld, this.updater = t || hd;
    }
    ol.prototype.isReactComponent = {};
    ol.prototype.setState = function(e, a) {
      if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, e, a, "setState");
    };
    ol.prototype.forceUpdate = function(e) {
      this.updater.enqueueForceUpdate(this, e, "forceUpdate");
    };
    function yd() {
    }
    yd.prototype = ol.prototype;
    function uf(e, a, t) {
      this.props = e, this.context = a, this.refs = Ld, this.updater = t || hd;
    }
    var sf = uf.prototype = new yd();
    sf.constructor = uf;
    gd(sf, ol.prototype);
    sf.isPureReactComponent = !0;
    var nd = Array.isArray;
    function lf() {
    }
    var $ = { H: null, A: null, T: null, S: null }, xd = Object.prototype.hasOwnProperty;
    function ff(e, a, t) {
      var l = t.ref;
      return {
        $$typeof: of,
        type: e,
        key: a,
        ref: l !== void 0 ? l : null,
        props: t
      };
    }
    function C1(e, a) {
      return ff(e.type, a, e.props);
    }
    function rf(e) {
      return typeof e == "object" && e !== null && e.$$typeof === of;
    }
    function v1(e) {
      var a = { "=": "=0", ":": "=2" };
      return "$" + e.replace(/[=:]/g, function(t) {
        return a[t];
      });
    }
    var cd = /\/+/g;
    function tf(e, a) {
      return typeof e == "object" && e !== null && e.key != null ? v1("" + e.key) : a.toString(36);
    }
    function I1(e) {
      switch (e.status) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw e.reason;
        default:
          switch (typeof e.status == "string" ? e.then(lf, lf) : (e.status = "pending", e.then(
            function(a) {
              e.status === "pending" && (e.status = "fulfilled", e.value = a);
            },
            function(a) {
              e.status === "pending" && (e.status = "rejected", e.reason = a);
            }
          )), e.status) {
            case "fulfilled":
              return e.value;
            case "rejected":
              throw e.reason;
          }
      }
      throw e;
    }
    function ll(e, a, t, l, o) {
      var u = typeof e;
      (u === "undefined" || u === "boolean") && (e = null);
      var s = !1;
      if (e === null) s = !0;
      else
        switch (u) {
          case "bigint":
          case "string":
          case "number":
            s = !0;
            break;
          case "object":
            switch (e.$$typeof) {
              case of:
              case c1:
                s = !0;
                break;
              case md:
                return s = e._init, ll(
                  s(e._payload),
                  a,
                  t,
                  l,
                  o
                );
            }
        }
      if (s)
        return o = o(e), s = l === "" ? "." + tf(e, 0) : l, nd(o) ? (t = "", s != null && (t = s.replace(cd, "$&/") + "/"), ll(o, a, t, "", function(r) {
          return r;
        })) : o != null && (rf(o) && (o = C1(
          o,
          t + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(
            cd,
            "$&/"
          ) + "/") + s
        )), a.push(o)), 1;
      s = 0;
      var f = l === "" ? "." : l + ":";
      if (nd(e))
        for (var i = 0; i < e.length; i++)
          l = e[i], u = f + tf(l, i), s += ll(
            l,
            a,
            t,
            u,
            o
          );
      else if (i = S1(e), typeof i == "function")
        for (e = i.call(e), i = 0; !(l = e.next()).done; )
          l = l.value, u = f + tf(l, i++), s += ll(
            l,
            a,
            t,
            u,
            o
          );
      else if (u === "object") {
        if (typeof e.then == "function")
          return ll(
            I1(e),
            a,
            t,
            l,
            o
          );
        throw a = String(e), Error(
          "Objects are not valid as a React child (found: " + (a === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : a) + "). If you meant to render a collection of children, use an array instead."
        );
      }
      return s;
    }
    function Lu(e, a, t) {
      if (e == null) return e;
      var l = [], o = 0;
      return ll(e, l, "", "", function(u) {
        return a.call(t, u, o++);
      }), l;
    }
    function k1(e) {
      if (e._status === -1) {
        var a = e._result;
        a = a(), a.then(
          function(t) {
            (e._status === 0 || e._status === -1) && (e._status = 1, e._result = t);
          },
          function(t) {
            (e._status === 0 || e._status === -1) && (e._status = 2, e._result = t);
          }
        ), e._status === -1 && (e._status = 0, e._result = a);
      }
      if (e._status === 1) return e._result.default;
      throw e._result;
    }
    var pd = typeof reportError == "function" ? reportError : function(e) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var a = new window.ErrorEvent("error", {
          bubbles: !0,
          cancelable: !0,
          message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
          error: e
        });
        if (!window.dispatchEvent(a)) return;
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", e);
        return;
      }
      console.error(e);
    }, A1 = {
      map: Lu,
      forEach: function(e, a, t) {
        Lu(
          e,
          function() {
            a.apply(this, arguments);
          },
          t
        );
      },
      count: function(e) {
        var a = 0;
        return Lu(e, function() {
          a++;
        }), a;
      },
      toArray: function(e) {
        return Lu(e, function(a) {
          return a;
        }) || [];
      },
      only: function(e) {
        if (!rf(e))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return e;
      }
    };
    O.Activity = b1;
    O.Children = A1;
    O.Component = ol;
    O.Fragment = p1;
    O.Profiler = h1;
    O.PureComponent = uf;
    O.StrictMode = m1;
    O.Suspense = x1;
    O.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = $;
    O.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function(e) {
        return $.H.useMemoCache(e);
      }
    };
    O.cache = function(e) {
      return function() {
        return e.apply(null, arguments);
      };
    };
    O.cacheSignal = function() {
      return null;
    };
    O.cloneElement = function(e, a, t) {
      if (e == null)
        throw Error(
          "The argument must be a React element, but you passed " + e + "."
        );
      var l = gd({}, e.props), o = e.key;
      if (a != null)
        for (u in a.key !== void 0 && (o = "" + a.key), a)
          !xd.call(a, u) || u === "key" || u === "__self" || u === "__source" || u === "ref" && a.ref === void 0 || (l[u] = a[u]);
      var u = arguments.length - 2;
      if (u === 1) l.children = t;
      else if (1 < u) {
        for (var s = Array(u), f = 0; f < u; f++)
          s[f] = arguments[f + 2];
        l.children = s;
      }
      return ff(e.type, o, l);
    };
    O.createContext = function(e) {
      return e = {
        $$typeof: L1,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null
      }, e.Provider = e, e.Consumer = {
        $$typeof: g1,
        _context: e
      }, e;
    };
    O.createElement = function(e, a, t) {
      var l, o = {}, u = null;
      if (a != null)
        for (l in a.key !== void 0 && (u = "" + a.key), a)
          xd.call(a, l) && l !== "key" && l !== "__self" && l !== "__source" && (o[l] = a[l]);
      var s = arguments.length - 2;
      if (s === 1) o.children = t;
      else if (1 < s) {
        for (var f = Array(s), i = 0; i < s; i++)
          f[i] = arguments[i + 2];
        o.children = f;
      }
      if (e && e.defaultProps)
        for (l in s = e.defaultProps, s)
          o[l] === void 0 && (o[l] = s[l]);
      return ff(e, u, o);
    };
    O.createRef = function() {
      return { current: null };
    };
    O.forwardRef = function(e) {
      return { $$typeof: y1, render: e };
    };
    O.isValidElement = rf;
    O.lazy = function(e) {
      return {
        $$typeof: md,
        _payload: { _status: -1, _result: e },
        _init: k1
      };
    };
    O.memo = function(e, a) {
      return {
        $$typeof: w1,
        type: e,
        compare: a === void 0 ? null : a
      };
    };
    O.startTransition = function(e) {
      var a = $.T, t = {};
      $.T = t;
      try {
        var l = e(), o = $.S;
        o !== null && o(t, l), typeof l == "object" && l !== null && typeof l.then == "function" && l.then(lf, pd);
      } catch (u) {
        pd(u);
      } finally {
        a !== null && t.types !== null && (a.types = t.types), $.T = a;
      }
    };
    O.unstable_useCacheRefresh = function() {
      return $.H.useCacheRefresh();
    };
    O.use = function(e) {
      return $.H.use(e);
    };
    O.useActionState = function(e, a, t) {
      return $.H.useActionState(e, a, t);
    };
    O.useCallback = function(e, a) {
      return $.H.useCallback(e, a);
    };
    O.useContext = function(e) {
      return $.H.useContext(e);
    };
    O.useDebugValue = function() {
    };
    O.useDeferredValue = function(e, a) {
      return $.H.useDeferredValue(e, a);
    };
    O.useEffect = function(e, a) {
      return $.H.useEffect(e, a);
    };
    O.useEffectEvent = function(e) {
      return $.H.useEffectEvent(e);
    };
    O.useId = function() {
      return $.H.useId();
    };
    O.useImperativeHandle = function(e, a, t) {
      return $.H.useImperativeHandle(e, a, t);
    };
    O.useInsertionEffect = function(e, a) {
      return $.H.useInsertionEffect(e, a);
    };
    O.useLayoutEffect = function(e, a) {
      return $.H.useLayoutEffect(e, a);
    };
    O.useMemo = function(e, a) {
      return $.H.useMemo(e, a);
    };
    O.useOptimistic = function(e, a) {
      return $.H.useOptimistic(e, a);
    };
    O.useReducer = function(e, a, t) {
      return $.H.useReducer(e, a, t);
    };
    O.useRef = function(e) {
      return $.H.useRef(e);
    };
    O.useState = function(e) {
      return $.H.useState(e);
    };
    O.useSyncExternalStore = function(e, a, t) {
      return $.H.useSyncExternalStore(
        e,
        a,
        t
      );
    };
    O.useTransition = function() {
      return $.H.useTransition();
    };
    O.version = "19.2.8";
  });

  // node_modules/react/index.js
  var de = ya((kL, bd) => {
    "use strict";
    bd.exports = wd();
  });

  // node_modules/scheduler/cjs/scheduler.production.js
  var Dd = ya((le) => {
    "use strict";
    function pf(e, a) {
      var t = e.length;
      e.push(a);
      e: for (; 0 < t; ) {
        var l = t - 1 >>> 1, o = e[l];
        if (0 < yu(o, a))
          e[l] = a, e[t] = o, t = l;
        else break e;
      }
    }
    function xa(e) {
      return e.length === 0 ? null : e[0];
    }
    function wu(e) {
      if (e.length === 0) return null;
      var a = e[0], t = e.pop();
      if (t !== a) {
        e[0] = t;
        e: for (var l = 0, o = e.length, u = o >>> 1; l < u; ) {
          var s = 2 * (l + 1) - 1, f = e[s], i = s + 1, r = e[i];
          if (0 > yu(f, t))
            i < o && 0 > yu(r, f) ? (e[l] = r, e[i] = t, l = i) : (e[l] = f, e[s] = t, l = s);
          else if (i < o && 0 > yu(r, t))
            e[l] = r, e[i] = t, l = i;
          else break e;
        }
      }
      return a;
    }
    function yu(e, a) {
      var t = e.sortIndex - a.sortIndex;
      return t !== 0 ? t : e.id - a.id;
    }
    le.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function" ? (Sd = performance, le.unstable_now = function() {
      return Sd.now();
    }) : (df = Date, Cd = df.now(), le.unstable_now = function() {
      return df.now() - Cd;
    });
    var Sd, df, Cd, Ba = [], Ja = [], M1 = 1, aa = null, Ee = 3, mf = !1, oo = !1, uo = !1, hf = !1, kd = typeof setTimeout == "function" ? setTimeout : null, Ad = typeof clearTimeout == "function" ? clearTimeout : null, vd = typeof setImmediate < "u" ? setImmediate : null;
    function xu(e) {
      for (var a = xa(Ja); a !== null; ) {
        if (a.callback === null) wu(Ja);
        else if (a.startTime <= e)
          wu(Ja), a.sortIndex = a.expirationTime, pf(Ba, a);
        else break;
        a = xa(Ja);
      }
    }
    function gf(e) {
      if (uo = !1, xu(e), !oo)
        if (xa(Ba) !== null)
          oo = !0, sl || (sl = !0, ul());
        else {
          var a = xa(Ja);
          a !== null && Lf(gf, a.startTime - e);
        }
    }
    var sl = !1, so = -1, Md = 5, Td = -1;
    function Bd() {
      return hf ? !0 : !(le.unstable_now() - Td < Md);
    }
    function nf() {
      if (hf = !1, sl) {
        var e = le.unstable_now();
        Td = e;
        var a = !0;
        try {
          e: {
            oo = !1, uo && (uo = !1, Ad(so), so = -1), mf = !0;
            var t = Ee;
            try {
              a: {
                for (xu(e), aa = xa(Ba); aa !== null && !(aa.expirationTime > e && Bd()); ) {
                  var l = aa.callback;
                  if (typeof l == "function") {
                    aa.callback = null, Ee = aa.priorityLevel;
                    var o = l(
                      aa.expirationTime <= e
                    );
                    if (e = le.unstable_now(), typeof o == "function") {
                      aa.callback = o, xu(e), a = !0;
                      break a;
                    }
                    aa === xa(Ba) && wu(Ba), xu(e);
                  } else wu(Ba);
                  aa = xa(Ba);
                }
                if (aa !== null) a = !0;
                else {
                  var u = xa(Ja);
                  u !== null && Lf(
                    gf,
                    u.startTime - e
                  ), a = !1;
                }
              }
              break e;
            } finally {
              aa = null, Ee = t, mf = !1;
            }
            a = void 0;
          }
        } finally {
          a ? ul() : sl = !1;
        }
      }
    }
    var ul;
    typeof vd == "function" ? ul = function() {
      vd(nf);
    } : typeof MessageChannel < "u" ? (cf = new MessageChannel(), Id = cf.port2, cf.port1.onmessage = nf, ul = function() {
      Id.postMessage(null);
    }) : ul = function() {
      kd(nf, 0);
    };
    var cf, Id;
    function Lf(e, a) {
      so = kd(function() {
        e(le.unstable_now());
      }, a);
    }
    le.unstable_IdlePriority = 5;
    le.unstable_ImmediatePriority = 1;
    le.unstable_LowPriority = 4;
    le.unstable_NormalPriority = 3;
    le.unstable_Profiling = null;
    le.unstable_UserBlockingPriority = 2;
    le.unstable_cancelCallback = function(e) {
      e.callback = null;
    };
    le.unstable_forceFrameRate = function(e) {
      0 > e || 125 < e ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Md = 0 < e ? Math.floor(1e3 / e) : 5;
    };
    le.unstable_getCurrentPriorityLevel = function() {
      return Ee;
    };
    le.unstable_next = function(e) {
      switch (Ee) {
        case 1:
        case 2:
        case 3:
          var a = 3;
          break;
        default:
          a = Ee;
      }
      var t = Ee;
      Ee = a;
      try {
        return e();
      } finally {
        Ee = t;
      }
    };
    le.unstable_requestPaint = function() {
      hf = !0;
    };
    le.unstable_runWithPriority = function(e, a) {
      switch (e) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          e = 3;
      }
      var t = Ee;
      Ee = e;
      try {
        return a();
      } finally {
        Ee = t;
      }
    };
    le.unstable_scheduleCallback = function(e, a, t) {
      var l = le.unstable_now();
      switch (typeof t == "object" && t !== null ? (t = t.delay, t = typeof t == "number" && 0 < t ? l + t : l) : t = l, e) {
        case 1:
          var o = -1;
          break;
        case 2:
          o = 250;
          break;
        case 5:
          o = 1073741823;
          break;
        case 4:
          o = 1e4;
          break;
        default:
          o = 5e3;
      }
      return o = t + o, e = {
        id: M1++,
        callback: a,
        priorityLevel: e,
        startTime: t,
        expirationTime: o,
        sortIndex: -1
      }, t > l ? (e.sortIndex = t, pf(Ja, e), xa(Ba) === null && e === xa(Ja) && (uo ? (Ad(so), so = -1) : uo = !0, Lf(gf, t - l))) : (e.sortIndex = o, pf(Ba, e), oo || mf || (oo = !0, sl || (sl = !0, ul()))), e;
    };
    le.unstable_shouldYield = Bd;
    le.unstable_wrapCallback = function(e) {
      var a = Ee;
      return function() {
        var t = Ee;
        Ee = a;
        try {
          return e.apply(this, arguments);
        } finally {
          Ee = t;
        }
      };
    };
  });

  // node_modules/scheduler/index.js
  var Od = ya((ML, Rd) => {
    "use strict";
    Rd.exports = Dd();
  });

  // node_modules/react-dom/cjs/react-dom.production.js
  var Hd = ya((Ue) => {
    "use strict";
    var T1 = de();
    function Ed(e) {
      var a = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++)
          a += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function $a() {
    }
    var He = {
      d: {
        f: $a,
        r: function() {
          throw Error(Ed(522));
        },
        D: $a,
        C: $a,
        L: $a,
        m: $a,
        X: $a,
        S: $a,
        M: $a
      },
      p: 0,
      findDOMNode: null
    }, B1 = /* @__PURE__ */ Symbol.for("react.portal");
    function D1(e, a, t) {
      var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: B1,
        key: l == null ? null : "" + l,
        children: e,
        containerInfo: a,
        implementation: t
      };
    }
    var fo = T1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function bu(e, a) {
      if (e === "font") return "";
      if (typeof a == "string")
        return a === "use-credentials" ? a : "";
    }
    Ue.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = He;
    Ue.createPortal = function(e, a) {
      var t = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!a || a.nodeType !== 1 && a.nodeType !== 9 && a.nodeType !== 11)
        throw Error(Ed(299));
      return D1(e, a, null, t);
    };
    Ue.flushSync = function(e) {
      var a = fo.T, t = He.p;
      try {
        if (fo.T = null, He.p = 2, e) return e();
      } finally {
        fo.T = a, He.p = t, He.d.f();
      }
    };
    Ue.preconnect = function(e, a) {
      typeof e == "string" && (a ? (a = a.crossOrigin, a = typeof a == "string" ? a === "use-credentials" ? a : "" : void 0) : a = null, He.d.C(e, a));
    };
    Ue.prefetchDNS = function(e) {
      typeof e == "string" && He.d.D(e);
    };
    Ue.preinit = function(e, a) {
      if (typeof e == "string" && a && typeof a.as == "string") {
        var t = a.as, l = bu(t, a.crossOrigin), o = typeof a.integrity == "string" ? a.integrity : void 0, u = typeof a.fetchPriority == "string" ? a.fetchPriority : void 0;
        t === "style" ? He.d.S(
          e,
          typeof a.precedence == "string" ? a.precedence : void 0,
          {
            crossOrigin: l,
            integrity: o,
            fetchPriority: u
          }
        ) : t === "script" && He.d.X(e, {
          crossOrigin: l,
          integrity: o,
          fetchPriority: u,
          nonce: typeof a.nonce == "string" ? a.nonce : void 0
        });
      }
    };
    Ue.preinitModule = function(e, a) {
      if (typeof e == "string")
        if (typeof a == "object" && a !== null) {
          if (a.as == null || a.as === "script") {
            var t = bu(
              a.as,
              a.crossOrigin
            );
            He.d.M(e, {
              crossOrigin: t,
              integrity: typeof a.integrity == "string" ? a.integrity : void 0,
              nonce: typeof a.nonce == "string" ? a.nonce : void 0
            });
          }
        } else a == null && He.d.M(e);
    };
    Ue.preload = function(e, a) {
      if (typeof e == "string" && typeof a == "object" && a !== null && typeof a.as == "string") {
        var t = a.as, l = bu(t, a.crossOrigin);
        He.d.L(e, t, {
          crossOrigin: l,
          integrity: typeof a.integrity == "string" ? a.integrity : void 0,
          nonce: typeof a.nonce == "string" ? a.nonce : void 0,
          type: typeof a.type == "string" ? a.type : void 0,
          fetchPriority: typeof a.fetchPriority == "string" ? a.fetchPriority : void 0,
          referrerPolicy: typeof a.referrerPolicy == "string" ? a.referrerPolicy : void 0,
          imageSrcSet: typeof a.imageSrcSet == "string" ? a.imageSrcSet : void 0,
          imageSizes: typeof a.imageSizes == "string" ? a.imageSizes : void 0,
          media: typeof a.media == "string" ? a.media : void 0
        });
      }
    };
    Ue.preloadModule = function(e, a) {
      if (typeof e == "string")
        if (a) {
          var t = bu(a.as, a.crossOrigin);
          He.d.m(e, {
            as: typeof a.as == "string" && a.as !== "script" ? a.as : void 0,
            crossOrigin: t,
            integrity: typeof a.integrity == "string" ? a.integrity : void 0
          });
        } else He.d.m(e);
    };
    Ue.requestFormReset = function(e) {
      He.d.r(e);
    };
    Ue.unstable_batchedUpdates = function(e, a) {
      return e(a);
    };
    Ue.useFormState = function(e, a, t) {
      return fo.H.useFormState(e, a, t);
    };
    Ue.useFormStatus = function() {
      return fo.H.useHostTransitionStatus();
    };
    Ue.version = "19.2.8";
  });

  // node_modules/react-dom/index.js
  var zd = ya((BL, qd) => {
    "use strict";
    function Ud() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ud);
        } catch (e) {
          console.error(e);
        }
    }
    Ud(), qd.exports = Hd();
  });

  // node_modules/react-dom/cjs/react-dom-client.production.js
  var Qm = ya((Ws) => {
    "use strict";
    var Le = Od(), nc = de(), R1 = zd();
    function S(e) {
      var a = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++)
          a += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function cc(e) {
      return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
    }
    function Yo(e) {
      var a = e, t = e;
      if (e.alternate) for (; a.return; ) a = a.return;
      else {
        e = a;
        do
          a = e, (a.flags & 4098) !== 0 && (t = a.return), e = a.return;
        while (e);
      }
      return a.tag === 3 ? t : null;
    }
    function pc(e) {
      if (e.tag === 13) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function mc(e) {
      if (e.tag === 31) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function Nd(e) {
      if (Yo(e) !== e)
        throw Error(S(188));
    }
    function O1(e) {
      var a = e.alternate;
      if (!a) {
        if (a = Yo(e), a === null) throw Error(S(188));
        return a !== e ? null : e;
      }
      for (var t = e, l = a; ; ) {
        var o = t.return;
        if (o === null) break;
        var u = o.alternate;
        if (u === null) {
          if (l = o.return, l !== null) {
            t = l;
            continue;
          }
          break;
        }
        if (o.child === u.child) {
          for (u = o.child; u; ) {
            if (u === t) return Nd(o), e;
            if (u === l) return Nd(o), a;
            u = u.sibling;
          }
          throw Error(S(188));
        }
        if (t.return !== l.return) t = o, l = u;
        else {
          for (var s = !1, f = o.child; f; ) {
            if (f === t) {
              s = !0, t = o, l = u;
              break;
            }
            if (f === l) {
              s = !0, l = o, t = u;
              break;
            }
            f = f.sibling;
          }
          if (!s) {
            for (f = u.child; f; ) {
              if (f === t) {
                s = !0, t = u, l = o;
                break;
              }
              if (f === l) {
                s = !0, l = u, t = o;
                break;
              }
              f = f.sibling;
            }
            if (!s) throw Error(S(189));
          }
        }
        if (t.alternate !== l) throw Error(S(190));
      }
      if (t.tag !== 3) throw Error(S(188));
      return t.stateNode.current === t ? e : a;
    }
    function hc(e) {
      var a = e.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return e;
      for (e = e.child; e !== null; ) {
        if (a = hc(e), a !== null) return a;
        e = e.sibling;
      }
      return null;
    }
    var te = Object.assign, E1 = /* @__PURE__ */ Symbol.for("react.element"), Su = /* @__PURE__ */ Symbol.for("react.transitional.element"), go = /* @__PURE__ */ Symbol.for("react.portal"), cl = /* @__PURE__ */ Symbol.for("react.fragment"), gc = /* @__PURE__ */ Symbol.for("react.strict_mode"), Qf = /* @__PURE__ */ Symbol.for("react.profiler"), Lc = /* @__PURE__ */ Symbol.for("react.consumer"), za = /* @__PURE__ */ Symbol.for("react.context"), Wi = /* @__PURE__ */ Symbol.for("react.forward_ref"), Jf = /* @__PURE__ */ Symbol.for("react.suspense"), $f = /* @__PURE__ */ Symbol.for("react.suspense_list"), Ki = /* @__PURE__ */ Symbol.for("react.memo"), et = /* @__PURE__ */ Symbol.for("react.lazy"), ei = /* @__PURE__ */ Symbol.for("react.activity"), H1 = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), Pd = Symbol.iterator;
    function io(e) {
      return e === null || typeof e != "object" ? null : (e = Pd && e[Pd] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var U1 = /* @__PURE__ */ Symbol.for("react.client.reference");
    function ai(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === U1 ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case cl:
          return "Fragment";
        case Qf:
          return "Profiler";
        case gc:
          return "StrictMode";
        case Jf:
          return "Suspense";
        case $f:
          return "SuspenseList";
        case ei:
          return "Activity";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case go:
            return "Portal";
          case za:
            return e.displayName || "Context";
          case Lc:
            return (e._context.displayName || "Context") + ".Consumer";
          case Wi:
            var a = e.render;
            return e = e.displayName, e || (e = a.displayName || a.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case Ki:
            return a = e.displayName || null, a !== null ? a : ai(e.type) || "Memo";
          case et:
            a = e._payload, e = e._init;
            try {
              return ai(e(a));
            } catch {
            }
        }
      return null;
    }
    var Lo = Array.isArray, R = nc.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, X = R1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, qt = {
      pending: !1,
      data: null,
      method: null,
      action: null
    }, ti = [], pl = -1;
    function va(e) {
      return { current: e };
    }
    function ve(e) {
      0 > pl || (e.current = ti[pl], ti[pl] = null, pl--);
    }
    function J(e, a) {
      pl++, ti[pl] = e.current, e.current = a;
    }
    var Ca = va(null), Eo = va(null), nt = va(null), as = va(null);
    function ts(e, a) {
      switch (J(nt, a), J(Eo, e), J(Ca, null), a.nodeType) {
        case 9:
        case 11:
          e = (e = a.documentElement) && (e = e.namespaceURI) ? Yn(e) : 0;
          break;
        default:
          if (e = a.tagName, a = a.namespaceURI)
            a = Yn(a), e = qm(a, e);
          else
            switch (e) {
              case "svg":
                e = 1;
                break;
              case "math":
                e = 2;
                break;
              default:
                e = 0;
            }
      }
      ve(Ca), J(Ca, e);
    }
    function Dl() {
      ve(Ca), ve(Eo), ve(nt);
    }
    function li(e) {
      e.memoizedState !== null && J(as, e);
      var a = Ca.current, t = qm(a, e.type);
      a !== t && (J(Eo, e), J(Ca, t));
    }
    function ls(e) {
      Eo.current === e && (ve(Ca), ve(Eo)), as.current === e && (ve(as), Vo._currentValue = qt);
    }
    var yf, Fd;
    function Ot(e) {
      if (yf === void 0)
        try {
          throw Error();
        } catch (t) {
          var a = t.stack.trim().match(/\n( *(at )?)/);
          yf = a && a[1] || "", Fd = -1 < t.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < t.stack.indexOf("@") ? "@unknown:0:0" : "";
        }
      return `
` + yf + e + Fd;
    }
    var xf = !1;
    function wf(e, a) {
      if (!e || xf) return "";
      xf = !0;
      var t = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var l = {
          DetermineComponentFrameRoot: function() {
            try {
              if (a) {
                var y = function() {
                  throw Error();
                };
                if (Object.defineProperty(y.prototype, "props", {
                  set: function() {
                    throw Error();
                  }
                }), typeof Reflect == "object" && Reflect.construct) {
                  try {
                    Reflect.construct(y, []);
                  } catch (m) {
                    var n = m;
                  }
                  Reflect.construct(e, [], y);
                } else {
                  try {
                    y.call();
                  } catch (m) {
                    n = m;
                  }
                  e.call(y.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (m) {
                  n = m;
                }
                (y = e()) && typeof y.catch == "function" && y.catch(function() {
                });
              }
            } catch (m) {
              if (m && n && typeof m.stack == "string")
                return [m.stack, n.stack];
            }
            return [null, null];
          }
        };
        l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
        var o = Object.getOwnPropertyDescriptor(
          l.DetermineComponentFrameRoot,
          "name"
        );
        o && o.configurable && Object.defineProperty(
          l.DetermineComponentFrameRoot,
          "name",
          { value: "DetermineComponentFrameRoot" }
        );
        var u = l.DetermineComponentFrameRoot(), s = u[0], f = u[1];
        if (s && f) {
          var i = s.split(`
`), r = f.split(`
`);
          for (o = l = 0; l < i.length && !i[l].includes("DetermineComponentFrameRoot"); )
            l++;
          for (; o < r.length && !r[o].includes(
            "DetermineComponentFrameRoot"
          ); )
            o++;
          if (l === i.length || o === r.length)
            for (l = i.length - 1, o = r.length - 1; 1 <= l && 0 <= o && i[l] !== r[o]; )
              o--;
          for (; 1 <= l && 0 <= o; l--, o--)
            if (i[l] !== r[o]) {
              if (l !== 1 || o !== 1)
                do
                  if (l--, o--, 0 > o || i[l] !== r[o]) {
                    var g = `
` + i[l].replace(" at new ", " at ");
                    return e.displayName && g.includes("<anonymous>") && (g = g.replace("<anonymous>", e.displayName)), g;
                  }
                while (1 <= l && 0 <= o);
              break;
            }
        }
      } finally {
        xf = !1, Error.prepareStackTrace = t;
      }
      return (t = e ? e.displayName || e.name : "") ? Ot(t) : "";
    }
    function q1(e, a) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return Ot(e.type);
        case 16:
          return Ot("Lazy");
        case 13:
          return e.child !== a && a !== null ? Ot("Suspense Fallback") : Ot("Suspense");
        case 19:
          return Ot("SuspenseList");
        case 0:
        case 15:
          return wf(e.type, !1);
        case 11:
          return wf(e.type.render, !1);
        case 1:
          return wf(e.type, !0);
        case 31:
          return Ot("Activity");
        default:
          return "";
      }
    }
    function Gd(e) {
      try {
        var a = "", t = null;
        do
          a += q1(e, t), t = e, e = e.return;
        while (e);
        return a;
      } catch (l) {
        return `
Error generating stack: ` + l.message + `
` + l.stack;
      }
    }
    var oi = Object.prototype.hasOwnProperty, Yi = Le.unstable_scheduleCallback, bf = Le.unstable_cancelCallback, z1 = Le.unstable_shouldYield, N1 = Le.unstable_requestPaint, je = Le.unstable_now, P1 = Le.unstable_getCurrentPriorityLevel, yc = Le.unstable_ImmediatePriority, xc = Le.unstable_UserBlockingPriority, os = Le.unstable_NormalPriority, F1 = Le.unstable_LowPriority, wc = Le.unstable_IdlePriority, G1 = Le.log, _1 = Le.unstable_setDisableYieldValue, jo = null, Ze = null;
    function st(e) {
      if (typeof G1 == "function" && _1(e), Ze && typeof Ze.setStrictMode == "function")
        try {
          Ze.setStrictMode(jo, e);
        } catch {
        }
    }
    var Qe = Math.clz32 ? Math.clz32 : W1, X1 = Math.log, V1 = Math.LN2;
    function W1(e) {
      return e >>>= 0, e === 0 ? 32 : 31 - (X1(e) / V1 | 0) | 0;
    }
    var Cu = 256, vu = 262144, Iu = 4194304;
    function Et(e) {
      var a = e & 42;
      if (a !== 0) return a;
      switch (e & -e) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return e & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return e & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return e;
      }
    }
    function Bs(e, a, t) {
      var l = e.pendingLanes;
      if (l === 0) return 0;
      var o = 0, u = e.suspendedLanes, s = e.pingedLanes;
      e = e.warmLanes;
      var f = l & 134217727;
      return f !== 0 ? (l = f & ~u, l !== 0 ? o = Et(l) : (s &= f, s !== 0 ? o = Et(s) : t || (t = f & ~e, t !== 0 && (o = Et(t))))) : (f = l & ~u, f !== 0 ? o = Et(f) : s !== 0 ? o = Et(s) : t || (t = l & ~e, t !== 0 && (o = Et(t)))), o === 0 ? 0 : a !== 0 && a !== o && (a & u) === 0 && (u = o & -o, t = a & -a, u >= t || u === 32 && (t & 4194048) !== 0) ? a : o;
    }
    function Zo(e, a) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & a) === 0;
    }
    function K1(e, a) {
      switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return a + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return a + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function bc() {
      var e = Iu;
      return Iu <<= 1, (Iu & 62914560) === 0 && (Iu = 4194304), e;
    }
    function Sf(e) {
      for (var a = [], t = 0; 31 > t; t++) a.push(e);
      return a;
    }
    function Qo(e, a) {
      e.pendingLanes |= a, a !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
    }
    function Y1(e, a, t, l, o, u) {
      var s = e.pendingLanes;
      e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= t, e.entangledLanes &= t, e.errorRecoveryDisabledLanes &= t, e.shellSuspendCounter = 0;
      var f = e.entanglements, i = e.expirationTimes, r = e.hiddenUpdates;
      for (t = s & ~t; 0 < t; ) {
        var g = 31 - Qe(t), y = 1 << g;
        f[g] = 0, i[g] = -1;
        var n = r[g];
        if (n !== null)
          for (r[g] = null, g = 0; g < n.length; g++) {
            var m = n[g];
            m !== null && (m.lane &= -536870913);
          }
        t &= ~y;
      }
      l !== 0 && Sc(e, l, 0), u !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(s & ~a));
    }
    function Sc(e, a, t) {
      e.pendingLanes |= a, e.suspendedLanes &= ~a;
      var l = 31 - Qe(a);
      e.entangledLanes |= a, e.entanglements[l] = e.entanglements[l] | 1073741824 | t & 261930;
    }
    function Cc(e, a) {
      var t = e.entangledLanes |= a;
      for (e = e.entanglements; t; ) {
        var l = 31 - Qe(t), o = 1 << l;
        o & a | e[l] & a && (e[l] |= a), t &= ~o;
      }
    }
    function vc(e, a) {
      var t = a & -a;
      return t = (t & 42) !== 0 ? 1 : ji(t), (t & (e.suspendedLanes | a)) !== 0 ? 0 : t;
    }
    function ji(e) {
      switch (e) {
        case 2:
          e = 1;
          break;
        case 8:
          e = 4;
          break;
        case 32:
          e = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          e = 128;
          break;
        case 268435456:
          e = 134217728;
          break;
        default:
          e = 0;
      }
      return e;
    }
    function Zi(e) {
      return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
    }
    function Ic() {
      var e = X.p;
      return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Ym(e.type));
    }
    function _d(e, a) {
      var t = X.p;
      try {
        return X.p = e, a();
      } finally {
        X.p = t;
      }
    }
    var vt = Math.random().toString(36).slice(2), Ae = "__reactFiber$" + vt, _e = "__reactProps$" + vt, Gl = "__reactContainer$" + vt, ui = "__reactEvents$" + vt, j1 = "__reactListeners$" + vt, Z1 = "__reactHandles$" + vt, Xd = "__reactResources$" + vt, Jo = "__reactMarker$" + vt;
    function Qi(e) {
      delete e[Ae], delete e[_e], delete e[ui], delete e[j1], delete e[Z1];
    }
    function ml(e) {
      var a = e[Ae];
      if (a) return a;
      for (var t = e.parentNode; t; ) {
        if (a = t[Gl] || t[Ae]) {
          if (t = a.alternate, a.child !== null || t !== null && t.child !== null)
            for (e = $n(e); e !== null; ) {
              if (t = e[Ae]) return t;
              e = $n(e);
            }
          return a;
        }
        e = t, t = e.parentNode;
      }
      return null;
    }
    function _l(e) {
      if (e = e[Ae] || e[Gl]) {
        var a = e.tag;
        if (a === 5 || a === 6 || a === 13 || a === 31 || a === 26 || a === 27 || a === 3)
          return e;
      }
      return null;
    }
    function yo(e) {
      var a = e.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return e.stateNode;
      throw Error(S(33));
    }
    function vl(e) {
      var a = e[Xd];
      return a || (a = e[Xd] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), a;
    }
    function Ce(e) {
      e[Jo] = !0;
    }
    var kc = /* @__PURE__ */ new Set(), Ac = {};
    function Kt(e, a) {
      Rl(e, a), Rl(e + "Capture", a);
    }
    function Rl(e, a) {
      for (Ac[e] = a, e = 0; e < a.length; e++)
        kc.add(a[e]);
    }
    var Q1 = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), Vd = {}, Wd = {};
    function J1(e) {
      return oi.call(Wd, e) ? !0 : oi.call(Vd, e) ? !1 : Q1.test(e) ? Wd[e] = !0 : (Vd[e] = !0, !1);
    }
    function Pu(e, a, t) {
      if (J1(a))
        if (t === null) e.removeAttribute(a);
        else {
          switch (typeof t) {
            case "undefined":
            case "function":
            case "symbol":
              e.removeAttribute(a);
              return;
            case "boolean":
              var l = a.toLowerCase().slice(0, 5);
              if (l !== "data-" && l !== "aria-") {
                e.removeAttribute(a);
                return;
              }
          }
          e.setAttribute(a, "" + t);
        }
    }
    function ku(e, a, t) {
      if (t === null) e.removeAttribute(a);
      else {
        switch (typeof t) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(a);
            return;
        }
        e.setAttribute(a, "" + t);
      }
    }
    function Da(e, a, t, l) {
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(t);
            return;
        }
        e.setAttributeNS(a, t, "" + l);
      }
    }
    function la(e) {
      switch (typeof e) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return e;
        case "object":
          return e;
        default:
          return "";
      }
    }
    function Mc(e) {
      var a = e.type;
      return (e = e.nodeName) && e.toLowerCase() === "input" && (a === "checkbox" || a === "radio");
    }
    function $1(e, a, t) {
      var l = Object.getOwnPropertyDescriptor(
        e.constructor.prototype,
        a
      );
      if (!e.hasOwnProperty(a) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
        var o = l.get, u = l.set;
        return Object.defineProperty(e, a, {
          configurable: !0,
          get: function() {
            return o.call(this);
          },
          set: function(s) {
            t = "" + s, u.call(this, s);
          }
        }), Object.defineProperty(e, a, {
          enumerable: l.enumerable
        }), {
          getValue: function() {
            return t;
          },
          setValue: function(s) {
            t = "" + s;
          },
          stopTracking: function() {
            e._valueTracker = null, delete e[a];
          }
        };
      }
    }
    function si(e) {
      if (!e._valueTracker) {
        var a = Mc(e) ? "checked" : "value";
        e._valueTracker = $1(
          e,
          a,
          "" + e[a]
        );
      }
    }
    function Tc(e) {
      if (!e) return !1;
      var a = e._valueTracker;
      if (!a) return !0;
      var t = a.getValue(), l = "";
      return e && (l = Mc(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== t ? (a.setValue(e), !0) : !1;
    }
    function us(e) {
      if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var e0 = /[\n"\\]/g;
    function sa(e) {
      return e.replace(
        e0,
        function(a) {
          return "\\" + a.charCodeAt(0).toString(16) + " ";
        }
      );
    }
    function fi(e, a, t, l, o, u, s, f) {
      e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), a != null ? s === "number" ? (a === 0 && e.value === "" || e.value != a) && (e.value = "" + la(a)) : e.value !== "" + la(a) && (e.value = "" + la(a)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), a != null ? ii(e, s, la(a)) : t != null ? ii(e, s, la(t)) : l != null && e.removeAttribute("value"), o == null && u != null && (e.defaultChecked = !!u), o != null && (e.checked = o && typeof o != "function" && typeof o != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.name = "" + la(f) : e.removeAttribute("name");
    }
    function Bc(e, a, t, l, o, u, s, f) {
      if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), a != null || t != null) {
        if (!(u !== "submit" && u !== "reset" || a != null)) {
          si(e);
          return;
        }
        t = t != null ? "" + la(t) : "", a = a != null ? "" + la(a) : t, f || a === e.value || (e.value = a), e.defaultValue = a;
      }
      l = l ?? o, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = f ? e.checked : !!l, e.defaultChecked = !!l, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), si(e);
    }
    function ii(e, a, t) {
      a === "number" && us(e.ownerDocument) === e || e.defaultValue === "" + t || (e.defaultValue = "" + t);
    }
    function Il(e, a, t, l) {
      if (e = e.options, a) {
        a = {};
        for (var o = 0; o < t.length; o++)
          a["$" + t[o]] = !0;
        for (t = 0; t < e.length; t++)
          o = a.hasOwnProperty("$" + e[t].value), e[t].selected !== o && (e[t].selected = o), o && l && (e[t].defaultSelected = !0);
      } else {
        for (t = "" + la(t), a = null, o = 0; o < e.length; o++) {
          if (e[o].value === t) {
            e[o].selected = !0, l && (e[o].defaultSelected = !0);
            return;
          }
          a !== null || e[o].disabled || (a = e[o]);
        }
        a !== null && (a.selected = !0);
      }
    }
    function Dc(e, a, t) {
      if (a != null && (a = "" + la(a), a !== e.value && (e.value = a), t == null)) {
        e.defaultValue !== a && (e.defaultValue = a);
        return;
      }
      e.defaultValue = t != null ? "" + la(t) : "";
    }
    function Rc(e, a, t, l) {
      if (a == null) {
        if (l != null) {
          if (t != null) throw Error(S(92));
          if (Lo(l)) {
            if (1 < l.length) throw Error(S(93));
            l = l[0];
          }
          t = l;
        }
        t == null && (t = ""), a = t;
      }
      t = la(a), e.defaultValue = t, l = e.textContent, l === t && l !== "" && l !== null && (e.value = l), si(e);
    }
    function Ol(e, a) {
      if (a) {
        var t = e.firstChild;
        if (t && t === e.lastChild && t.nodeType === 3) {
          t.nodeValue = a;
          return;
        }
      }
      e.textContent = a;
    }
    var a0 = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " "
      )
    );
    function Kd(e, a, t) {
      var l = a.indexOf("--") === 0;
      t == null || typeof t == "boolean" || t === "" ? l ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "" : l ? e.setProperty(a, t) : typeof t != "number" || t === 0 || a0.has(a) ? a === "float" ? e.cssFloat = t : e[a] = ("" + t).trim() : e[a] = t + "px";
    }
    function Oc(e, a, t) {
      if (a != null && typeof a != "object")
        throw Error(S(62));
      if (e = e.style, t != null) {
        for (var l in t)
          !t.hasOwnProperty(l) || a != null && a.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
        for (var o in a)
          l = a[o], a.hasOwnProperty(o) && t[o] !== l && Kd(e, o, l);
      } else
        for (var u in a)
          a.hasOwnProperty(u) && Kd(e, u, a[u]);
    }
    function Ji(e) {
      if (e.indexOf("-") === -1) return !1;
      switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return !1;
        default:
          return !0;
      }
    }
    var t0 = /* @__PURE__ */ new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"]
    ]), l0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Fu(e) {
      return l0.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
    }
    function Na() {
    }
    var ri = null;
    function $i(e) {
      return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
    }
    var hl = null, kl = null;
    function Yd(e) {
      var a = _l(e);
      if (a && (e = a.stateNode)) {
        var t = e[_e] || null;
        e: switch (e = a.stateNode, a.type) {
          case "input":
            if (fi(
              e,
              t.value,
              t.defaultValue,
              t.defaultValue,
              t.checked,
              t.defaultChecked,
              t.type,
              t.name
            ), a = t.name, t.type === "radio" && a != null) {
              for (t = e; t.parentNode; ) t = t.parentNode;
              for (t = t.querySelectorAll(
                'input[name="' + sa(
                  "" + a
                ) + '"][type="radio"]'
              ), a = 0; a < t.length; a++) {
                var l = t[a];
                if (l !== e && l.form === e.form) {
                  var o = l[_e] || null;
                  if (!o) throw Error(S(90));
                  fi(
                    l,
                    o.value,
                    o.defaultValue,
                    o.defaultValue,
                    o.checked,
                    o.defaultChecked,
                    o.type,
                    o.name
                  );
                }
              }
              for (a = 0; a < t.length; a++)
                l = t[a], l.form === e.form && Tc(l);
            }
            break e;
          case "textarea":
            Dc(e, t.value, t.defaultValue);
            break e;
          case "select":
            a = t.value, a != null && Il(e, !!t.multiple, a, !1);
        }
      }
    }
    var Cf = !1;
    function Ec(e, a, t) {
      if (Cf) return e(a, t);
      Cf = !0;
      try {
        var l = e(a);
        return l;
      } finally {
        if (Cf = !1, (hl !== null || kl !== null) && (Gs(), hl && (a = hl, e = kl, kl = hl = null, Yd(a), e)))
          for (a = 0; a < e.length; a++) Yd(e[a]);
      }
    }
    function Ho(e, a) {
      var t = e.stateNode;
      if (t === null) return null;
      var l = t[_e] || null;
      if (l === null) return null;
      t = l[a];
      e: switch (a) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          (l = !l.disabled) || (e = e.type, l = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !l;
          break e;
        default:
          e = !1;
      }
      if (e) return null;
      if (t && typeof t != "function")
        throw Error(
          S(231, a, typeof t)
        );
      return t;
    }
    var Xa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), di = !1;
    if (Xa)
      try {
        fl = {}, Object.defineProperty(fl, "passive", {
          get: function() {
            di = !0;
          }
        }), window.addEventListener("test", fl, fl), window.removeEventListener("test", fl, fl);
      } catch {
        di = !1;
      }
    var fl, ft = null, er = null, Gu = null;
    function Hc() {
      if (Gu) return Gu;
      var e, a = er, t = a.length, l, o = "value" in ft ? ft.value : ft.textContent, u = o.length;
      for (e = 0; e < t && a[e] === o[e]; e++) ;
      var s = t - e;
      for (l = 1; l <= s && a[t - l] === o[u - l]; l++) ;
      return Gu = o.slice(e, 1 < l ? 1 - l : void 0);
    }
    function _u(e) {
      var a = e.keyCode;
      return "charCode" in e ? (e = e.charCode, e === 0 && a === 13 && (e = 13)) : e = a, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
    }
    function Au() {
      return !0;
    }
    function jd() {
      return !1;
    }
    function Xe(e) {
      function a(t, l, o, u, s) {
        this._reactName = t, this._targetInst = o, this.type = l, this.nativeEvent = u, this.target = s, this.currentTarget = null;
        for (var f in e)
          e.hasOwnProperty(f) && (t = e[f], this[f] = t ? t(u) : u[f]);
        return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Au : jd, this.isPropagationStopped = jd, this;
      }
      return te(a.prototype, {
        preventDefault: function() {
          this.defaultPrevented = !0;
          var t = this.nativeEvent;
          t && (t.preventDefault ? t.preventDefault() : typeof t.returnValue != "unknown" && (t.returnValue = !1), this.isDefaultPrevented = Au);
        },
        stopPropagation: function() {
          var t = this.nativeEvent;
          t && (t.stopPropagation ? t.stopPropagation() : typeof t.cancelBubble != "unknown" && (t.cancelBubble = !0), this.isPropagationStopped = Au);
        },
        persist: function() {
        },
        isPersistent: Au
      }), a;
    }
    var Yt = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function(e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0
    }, Ds = Xe(Yt), $o = te({}, Yt, { view: 0, detail: 0 }), o0 = Xe($o), vf, If, ro, Rs = te({}, $o, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: ar,
      button: 0,
      buttons: 0,
      relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
      },
      movementX: function(e) {
        return "movementX" in e ? e.movementX : (e !== ro && (ro && e.type === "mousemove" ? (vf = e.screenX - ro.screenX, If = e.screenY - ro.screenY) : If = vf = 0, ro = e), vf);
      },
      movementY: function(e) {
        return "movementY" in e ? e.movementY : If;
      }
    }), Zd = Xe(Rs), u0 = te({}, Rs, { dataTransfer: 0 }), s0 = Xe(u0), f0 = te({}, $o, { relatedTarget: 0 }), kf = Xe(f0), i0 = te({}, Yt, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), r0 = Xe(i0), d0 = te({}, Yt, {
      clipboardData: function(e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      }
    }), n0 = Xe(d0), c0 = te({}, Yt, { data: 0 }), Qd = Xe(c0), p0 = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified"
    }, m0 = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta"
    }, h0 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    };
    function g0(e) {
      var a = this.nativeEvent;
      return a.getModifierState ? a.getModifierState(e) : (e = h0[e]) ? !!a[e] : !1;
    }
    function ar() {
      return g0;
    }
    var L0 = te({}, $o, {
      key: function(e) {
        if (e.key) {
          var a = p0[e.key] || e.key;
          if (a !== "Unidentified") return a;
        }
        return e.type === "keypress" ? (e = _u(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? m0[e.keyCode] || "Unidentified" : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: ar,
      charCode: function(e) {
        return e.type === "keypress" ? _u(e) : 0;
      },
      keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function(e) {
        return e.type === "keypress" ? _u(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      }
    }), y0 = Xe(L0), x0 = te({}, Rs, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0
    }), Jd = Xe(x0), w0 = te({}, $o, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: ar
    }), b0 = Xe(w0), S0 = te({}, Yt, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), C0 = Xe(S0), v0 = te({}, Rs, {
      deltaX: function(e) {
        return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
      },
      deltaY: function(e) {
        return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
      },
      deltaZ: 0,
      deltaMode: 0
    }), I0 = Xe(v0), k0 = te({}, Yt, {
      newState: 0,
      oldState: 0
    }), A0 = Xe(k0), M0 = [9, 13, 27, 32], tr = Xa && "CompositionEvent" in window, bo = null;
    Xa && "documentMode" in document && (bo = document.documentMode);
    var T0 = Xa && "TextEvent" in window && !bo, Uc = Xa && (!tr || bo && 8 < bo && 11 >= bo), $d = " ", en = !1;
    function qc(e, a) {
      switch (e) {
        case "keyup":
          return M0.indexOf(a.keyCode) !== -1;
        case "keydown":
          return a.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function zc(e) {
      return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
    }
    var gl = !1;
    function B0(e, a) {
      switch (e) {
        case "compositionend":
          return zc(a);
        case "keypress":
          return a.which !== 32 ? null : (en = !0, $d);
        case "textInput":
          return e = a.data, e === $d && en ? null : e;
        default:
          return null;
      }
    }
    function D0(e, a) {
      if (gl)
        return e === "compositionend" || !tr && qc(e, a) ? (e = Hc(), Gu = er = ft = null, gl = !1, e) : null;
      switch (e) {
        case "paste":
          return null;
        case "keypress":
          if (!(a.ctrlKey || a.altKey || a.metaKey) || a.ctrlKey && a.altKey) {
            if (a.char && 1 < a.char.length)
              return a.char;
            if (a.which) return String.fromCharCode(a.which);
          }
          return null;
        case "compositionend":
          return Uc && a.locale !== "ko" ? null : a.data;
        default:
          return null;
      }
    }
    var R0 = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0
    };
    function an(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a === "input" ? !!R0[e.type] : a === "textarea";
    }
    function Nc(e, a, t, l) {
      hl ? kl ? kl.push(l) : kl = [l] : hl = l, a = Cs(a, "onChange"), 0 < a.length && (t = new Ds(
        "onChange",
        "change",
        null,
        t,
        l
      ), e.push({ event: t, listeners: a }));
    }
    var So = null, Uo = null;
    function O0(e) {
      Em(e, 0);
    }
    function Os(e) {
      var a = yo(e);
      if (Tc(a)) return e;
    }
    function tn(e, a) {
      if (e === "change") return a;
    }
    var Pc = !1;
    Xa && (Xa ? (Tu = "oninput" in document, Tu || (Af = document.createElement("div"), Af.setAttribute("oninput", "return;"), Tu = typeof Af.oninput == "function"), Mu = Tu) : Mu = !1, Pc = Mu && (!document.documentMode || 9 < document.documentMode));
    var Mu, Tu, Af;
    function ln() {
      So && (So.detachEvent("onpropertychange", Fc), Uo = So = null);
    }
    function Fc(e) {
      if (e.propertyName === "value" && Os(Uo)) {
        var a = [];
        Nc(
          a,
          Uo,
          e,
          $i(e)
        ), Ec(O0, a);
      }
    }
    function E0(e, a, t) {
      e === "focusin" ? (ln(), So = a, Uo = t, So.attachEvent("onpropertychange", Fc)) : e === "focusout" && ln();
    }
    function H0(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Os(Uo);
    }
    function U0(e, a) {
      if (e === "click") return Os(a);
    }
    function q0(e, a) {
      if (e === "input" || e === "change")
        return Os(a);
    }
    function z0(e, a) {
      return e === a && (e !== 0 || 1 / e === 1 / a) || e !== e && a !== a;
    }
    var $e = typeof Object.is == "function" ? Object.is : z0;
    function qo(e, a) {
      if ($e(e, a)) return !0;
      if (typeof e != "object" || e === null || typeof a != "object" || a === null)
        return !1;
      var t = Object.keys(e), l = Object.keys(a);
      if (t.length !== l.length) return !1;
      for (l = 0; l < t.length; l++) {
        var o = t[l];
        if (!oi.call(a, o) || !$e(e[o], a[o]))
          return !1;
      }
      return !0;
    }
    function on(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function un(e, a) {
      var t = on(e);
      e = 0;
      for (var l; t; ) {
        if (t.nodeType === 3) {
          if (l = e + t.textContent.length, e <= a && l >= a)
            return { node: t, offset: a - e };
          e = l;
        }
        e: {
          for (; t; ) {
            if (t.nextSibling) {
              t = t.nextSibling;
              break e;
            }
            t = t.parentNode;
          }
          t = void 0;
        }
        t = on(t);
      }
    }
    function Gc(e, a) {
      return e && a ? e === a ? !0 : e && e.nodeType === 3 ? !1 : a && a.nodeType === 3 ? Gc(e, a.parentNode) : "contains" in e ? e.contains(a) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(a) & 16) : !1 : !1;
    }
    function _c(e) {
      e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
      for (var a = us(e.document); a instanceof e.HTMLIFrameElement; ) {
        try {
          var t = typeof a.contentWindow.location.href == "string";
        } catch {
          t = !1;
        }
        if (t) e = a.contentWindow;
        else break;
        a = us(e.document);
      }
      return a;
    }
    function lr(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a && (a === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || a === "textarea" || e.contentEditable === "true");
    }
    var N0 = Xa && "documentMode" in document && 11 >= document.documentMode, Ll = null, ni = null, Co = null, ci = !1;
    function sn(e, a, t) {
      var l = t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
      ci || Ll == null || Ll !== us(l) || (l = Ll, "selectionStart" in l && lr(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
        anchorNode: l.anchorNode,
        anchorOffset: l.anchorOffset,
        focusNode: l.focusNode,
        focusOffset: l.focusOffset
      }), Co && qo(Co, l) || (Co = l, l = Cs(ni, "onSelect"), 0 < l.length && (a = new Ds(
        "onSelect",
        "select",
        null,
        a,
        t
      ), e.push({ event: a, listeners: l }), a.target = Ll)));
    }
    function Rt(e, a) {
      var t = {};
      return t[e.toLowerCase()] = a.toLowerCase(), t["Webkit" + e] = "webkit" + a, t["Moz" + e] = "moz" + a, t;
    }
    var yl = {
      animationend: Rt("Animation", "AnimationEnd"),
      animationiteration: Rt("Animation", "AnimationIteration"),
      animationstart: Rt("Animation", "AnimationStart"),
      transitionrun: Rt("Transition", "TransitionRun"),
      transitionstart: Rt("Transition", "TransitionStart"),
      transitioncancel: Rt("Transition", "TransitionCancel"),
      transitionend: Rt("Transition", "TransitionEnd")
    }, Mf = {}, Xc = {};
    Xa && (Xc = document.createElement("div").style, "AnimationEvent" in window || (delete yl.animationend.animation, delete yl.animationiteration.animation, delete yl.animationstart.animation), "TransitionEvent" in window || delete yl.transitionend.transition);
    function jt(e) {
      if (Mf[e]) return Mf[e];
      if (!yl[e]) return e;
      var a = yl[e], t;
      for (t in a)
        if (a.hasOwnProperty(t) && t in Xc)
          return Mf[e] = a[t];
      return e;
    }
    var Vc = jt("animationend"), Wc = jt("animationiteration"), Kc = jt("animationstart"), P0 = jt("transitionrun"), F0 = jt("transitionstart"), G0 = jt("transitioncancel"), Yc = jt("transitionend"), jc = /* @__PURE__ */ new Map(), pi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
    pi.push("scrollEnd");
    function ma(e, a) {
      jc.set(e, a), Kt(a, [e]);
    }
    var ss = typeof reportError == "function" ? reportError : function(e) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var a = new window.ErrorEvent("error", {
          bubbles: !0,
          cancelable: !0,
          message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
          error: e
        });
        if (!window.dispatchEvent(a)) return;
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", e);
        return;
      }
      console.error(e);
    }, ta = [], xl = 0, or = 0;
    function Es() {
      for (var e = xl, a = or = xl = 0; a < e; ) {
        var t = ta[a];
        ta[a++] = null;
        var l = ta[a];
        ta[a++] = null;
        var o = ta[a];
        ta[a++] = null;
        var u = ta[a];
        if (ta[a++] = null, l !== null && o !== null) {
          var s = l.pending;
          s === null ? o.next = o : (o.next = s.next, s.next = o), l.pending = o;
        }
        u !== 0 && Zc(t, o, u);
      }
    }
    function Hs(e, a, t, l) {
      ta[xl++] = e, ta[xl++] = a, ta[xl++] = t, ta[xl++] = l, or |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
    }
    function ur(e, a, t, l) {
      return Hs(e, a, t, l), fs(e);
    }
    function Zt(e, a) {
      return Hs(e, null, null, a), fs(e);
    }
    function Zc(e, a, t) {
      e.lanes |= t;
      var l = e.alternate;
      l !== null && (l.lanes |= t);
      for (var o = !1, u = e.return; u !== null; )
        u.childLanes |= t, l = u.alternate, l !== null && (l.childLanes |= t), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (o = !0)), e = u, u = u.return;
      return e.tag === 3 ? (u = e.stateNode, o && a !== null && (o = 31 - Qe(t), e = u.hiddenUpdates, l = e[o], l === null ? e[o] = [a] : l.push(a), a.lane = t | 536870912), u) : null;
    }
    function fs(e) {
      if (50 < Ro)
        throw Ro = 0, Ei = null, Error(S(185));
      for (var a = e.return; a !== null; )
        e = a, a = e.return;
      return e.tag === 3 ? e.stateNode : null;
    }
    var wl = {};
    function _0(e, a, t, l) {
      this.tag = e, this.key = t, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = a, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function Ke(e, a, t, l) {
      return new _0(e, a, t, l);
    }
    function sr(e) {
      return e = e.prototype, !(!e || !e.isReactComponent);
    }
    function Fa(e, a) {
      var t = e.alternate;
      return t === null ? (t = Ke(
        e.tag,
        a,
        e.key,
        e.mode
      ), t.elementType = e.elementType, t.type = e.type, t.stateNode = e.stateNode, t.alternate = e, e.alternate = t) : (t.pendingProps = a, t.type = e.type, t.flags = 0, t.subtreeFlags = 0, t.deletions = null), t.flags = e.flags & 65011712, t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, a = e.dependencies, t.dependencies = a === null ? null : { lanes: a.lanes, firstContext: a.firstContext }, t.sibling = e.sibling, t.index = e.index, t.ref = e.ref, t.refCleanup = e.refCleanup, t;
    }
    function Qc(e, a) {
      e.flags &= 65011714;
      var t = e.alternate;
      return t === null ? (e.childLanes = 0, e.lanes = a, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, e.type = t.type, a = t.dependencies, e.dependencies = a === null ? null : {
        lanes: a.lanes,
        firstContext: a.firstContext
      }), e;
    }
    function Xu(e, a, t, l, o, u) {
      var s = 0;
      if (l = e, typeof e == "function") sr(e) && (s = 1);
      else if (typeof e == "string")
        s = Wg(
          e,
          t,
          Ca.current
        ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
      else
        e: switch (e) {
          case ei:
            return e = Ke(31, t, a, o), e.elementType = ei, e.lanes = u, e;
          case cl:
            return zt(t.children, o, u, a);
          case gc:
            s = 8, o |= 24;
            break;
          case Qf:
            return e = Ke(12, t, a, o | 2), e.elementType = Qf, e.lanes = u, e;
          case Jf:
            return e = Ke(13, t, a, o), e.elementType = Jf, e.lanes = u, e;
          case $f:
            return e = Ke(19, t, a, o), e.elementType = $f, e.lanes = u, e;
          default:
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case za:
                  s = 10;
                  break e;
                case Lc:
                  s = 9;
                  break e;
                case Wi:
                  s = 11;
                  break e;
                case Ki:
                  s = 14;
                  break e;
                case et:
                  s = 16, l = null;
                  break e;
              }
            s = 29, t = Error(
              S(130, e === null ? "null" : typeof e, "")
            ), l = null;
        }
      return a = Ke(s, t, a, o), a.elementType = e, a.type = l, a.lanes = u, a;
    }
    function zt(e, a, t, l) {
      return e = Ke(7, e, l, a), e.lanes = t, e;
    }
    function Tf(e, a, t) {
      return e = Ke(6, e, null, a), e.lanes = t, e;
    }
    function Jc(e) {
      var a = Ke(18, null, null, 0);
      return a.stateNode = e, a;
    }
    function Bf(e, a, t) {
      return a = Ke(
        4,
        e.children !== null ? e.children : [],
        e.key,
        a
      ), a.lanes = t, a.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
      }, a;
    }
    var fn = /* @__PURE__ */ new WeakMap();
    function fa(e, a) {
      if (typeof e == "object" && e !== null) {
        var t = fn.get(e);
        return t !== void 0 ? t : (a = {
          value: e,
          source: a,
          stack: Gd(a)
        }, fn.set(e, a), a);
      }
      return {
        value: e,
        source: a,
        stack: Gd(a)
      };
    }
    var bl = [], Sl = 0, is = null, zo = 0, oa = [], ua = 0, wt = null, wa = 1, ba = "";
    function Ua(e, a) {
      bl[Sl++] = zo, bl[Sl++] = is, is = e, zo = a;
    }
    function $c(e, a, t) {
      oa[ua++] = wa, oa[ua++] = ba, oa[ua++] = wt, wt = e;
      var l = wa;
      e = ba;
      var o = 32 - Qe(l) - 1;
      l &= ~(1 << o), t += 1;
      var u = 32 - Qe(a) + o;
      if (30 < u) {
        var s = o - o % 5;
        u = (l & (1 << s) - 1).toString(32), l >>= s, o -= s, wa = 1 << 32 - Qe(a) + o | t << o | l, ba = u + e;
      } else
        wa = 1 << u | t << o | l, ba = e;
    }
    function fr(e) {
      e.return !== null && (Ua(e, 1), $c(e, 1, 0));
    }
    function ir(e) {
      for (; e === is; )
        is = bl[--Sl], bl[Sl] = null, zo = bl[--Sl], bl[Sl] = null;
      for (; e === wt; )
        wt = oa[--ua], oa[ua] = null, ba = oa[--ua], oa[ua] = null, wa = oa[--ua], oa[ua] = null;
    }
    function ep(e, a) {
      oa[ua++] = wa, oa[ua++] = ba, oa[ua++] = wt, wa = a.id, ba = a.overflow, wt = e;
    }
    var Me = null, ae = null, F = !1, ct = null, ia = !1, mi = Error(S(519));
    function bt(e) {
      var a = Error(
        S(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
          ""
        )
      );
      throw No(fa(a, e)), mi;
    }
    function rn(e) {
      var a = e.stateNode, t = e.type, l = e.memoizedProps;
      switch (a[Ae] = e, a[_e] = l, t) {
        case "dialog":
          z("cancel", a), z("close", a);
          break;
        case "iframe":
        case "object":
        case "embed":
          z("load", a);
          break;
        case "video":
        case "audio":
          for (t = 0; t < _o.length; t++)
            z(_o[t], a);
          break;
        case "source":
          z("error", a);
          break;
        case "img":
        case "image":
        case "link":
          z("error", a), z("load", a);
          break;
        case "details":
          z("toggle", a);
          break;
        case "input":
          z("invalid", a), Bc(
            a,
            l.value,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name,
            !0
          );
          break;
        case "select":
          z("invalid", a);
          break;
        case "textarea":
          z("invalid", a), Rc(a, l.value, l.defaultValue, l.children);
      }
      t = l.children, typeof t != "string" && typeof t != "number" && typeof t != "bigint" || a.textContent === "" + t || l.suppressHydrationWarning === !0 || Um(a.textContent, t) ? (l.popover != null && (z("beforetoggle", a), z("toggle", a)), l.onScroll != null && z("scroll", a), l.onScrollEnd != null && z("scrollend", a), l.onClick != null && (a.onclick = Na), a = !0) : a = !1, a || bt(e, !0);
    }
    function dn(e) {
      for (Me = e.return; Me; )
        switch (Me.tag) {
          case 5:
          case 31:
          case 13:
            ia = !1;
            return;
          case 27:
          case 3:
            ia = !0;
            return;
          default:
            Me = Me.return;
        }
    }
    function il(e) {
      if (e !== Me) return !1;
      if (!F) return dn(e), F = !0, !1;
      var a = e.tag, t;
      if ((t = a !== 3 && a !== 27) && ((t = a === 5) && (t = e.type, t = !(t !== "form" && t !== "button") || Ni(e.type, e.memoizedProps)), t = !t), t && ae && bt(e), dn(e), a === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(S(317));
        ae = Jn(e);
      } else if (a === 31) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(S(317));
        ae = Jn(e);
      } else
        a === 27 ? (a = ae, It(e.type) ? (e = _i, _i = null, ae = e) : ae = a) : ae = Me ? da(e.stateNode.nextSibling) : null;
      return !0;
    }
    function Gt() {
      ae = Me = null, F = !1;
    }
    function Df() {
      var e = ct;
      return e !== null && (Fe === null ? Fe = e : Fe.push.apply(
        Fe,
        e
      ), ct = null), e;
    }
    function No(e) {
      ct === null ? ct = [e] : ct.push(e);
    }
    var hi = va(null), Qt = null, Pa = null;
    function tt(e, a, t) {
      J(hi, a._currentValue), a._currentValue = t;
    }
    function Ga(e) {
      e._currentValue = hi.current, ve(hi);
    }
    function gi(e, a, t) {
      for (; e !== null; ) {
        var l = e.alternate;
        if ((e.childLanes & a) !== a ? (e.childLanes |= a, l !== null && (l.childLanes |= a)) : l !== null && (l.childLanes & a) !== a && (l.childLanes |= a), e === t) break;
        e = e.return;
      }
    }
    function Li(e, a, t, l) {
      var o = e.child;
      for (o !== null && (o.return = e); o !== null; ) {
        var u = o.dependencies;
        if (u !== null) {
          var s = o.child;
          u = u.firstContext;
          e: for (; u !== null; ) {
            var f = u;
            u = o;
            for (var i = 0; i < a.length; i++)
              if (f.context === a[i]) {
                u.lanes |= t, f = u.alternate, f !== null && (f.lanes |= t), gi(
                  u.return,
                  t,
                  e
                ), l || (s = null);
                break e;
              }
            u = f.next;
          }
        } else if (o.tag === 18) {
          if (s = o.return, s === null) throw Error(S(341));
          s.lanes |= t, u = s.alternate, u !== null && (u.lanes |= t), gi(s, t, e), s = null;
        } else s = o.child;
        if (s !== null) s.return = o;
        else
          for (s = o; s !== null; ) {
            if (s === e) {
              s = null;
              break;
            }
            if (o = s.sibling, o !== null) {
              o.return = s.return, s = o;
              break;
            }
            s = s.return;
          }
        o = s;
      }
    }
    function Xl(e, a, t, l) {
      e = null;
      for (var o = a, u = !1; o !== null; ) {
        if (!u) {
          if ((o.flags & 524288) !== 0) u = !0;
          else if ((o.flags & 262144) !== 0) break;
        }
        if (o.tag === 10) {
          var s = o.alternate;
          if (s === null) throw Error(S(387));
          if (s = s.memoizedProps, s !== null) {
            var f = o.type;
            $e(o.pendingProps.value, s.value) || (e !== null ? e.push(f) : e = [f]);
          }
        } else if (o === as.current) {
          if (s = o.alternate, s === null) throw Error(S(387));
          s.memoizedState.memoizedState !== o.memoizedState.memoizedState && (e !== null ? e.push(Vo) : e = [Vo]);
        }
        o = o.return;
      }
      e !== null && Li(
        a,
        e,
        t,
        l
      ), a.flags |= 262144;
    }
    function rs(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!$e(
          e.context._currentValue,
          e.memoizedValue
        ))
          return !0;
        e = e.next;
      }
      return !1;
    }
    function _t(e) {
      Qt = e, Pa = null, e = e.dependencies, e !== null && (e.firstContext = null);
    }
    function Te(e) {
      return ap(Qt, e);
    }
    function Bu(e, a) {
      return Qt === null && _t(e), ap(e, a);
    }
    function ap(e, a) {
      var t = a._currentValue;
      if (a = { context: a, memoizedValue: t, next: null }, Pa === null) {
        if (e === null) throw Error(S(308));
        Pa = a, e.dependencies = { lanes: 0, firstContext: a }, e.flags |= 524288;
      } else Pa = Pa.next = a;
      return t;
    }
    var X0 = typeof AbortController < "u" ? AbortController : function() {
      var e = [], a = this.signal = {
        aborted: !1,
        addEventListener: function(t, l) {
          e.push(l);
        }
      };
      this.abort = function() {
        a.aborted = !0, e.forEach(function(t) {
          return t();
        });
      };
    }, V0 = Le.unstable_scheduleCallback, W0 = Le.unstable_NormalPriority, pe = {
      $$typeof: za,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0
    };
    function rr() {
      return {
        controller: new X0(),
        data: /* @__PURE__ */ new Map(),
        refCount: 0
      };
    }
    function eu(e) {
      e.refCount--, e.refCount === 0 && V0(W0, function() {
        e.controller.abort();
      });
    }
    var vo = null, yi = 0, El = 0, Al = null;
    function K0(e, a) {
      if (vo === null) {
        var t = vo = [];
        yi = 0, El = Er(), Al = {
          status: "pending",
          value: void 0,
          then: function(l) {
            t.push(l);
          }
        };
      }
      return yi++, a.then(nn, nn), a;
    }
    function nn() {
      if (--yi === 0 && vo !== null) {
        Al !== null && (Al.status = "fulfilled");
        var e = vo;
        vo = null, El = 0, Al = null;
        for (var a = 0; a < e.length; a++) (0, e[a])();
      }
    }
    function Y0(e, a) {
      var t = [], l = {
        status: "pending",
        value: null,
        reason: null,
        then: function(o) {
          t.push(o);
        }
      };
      return e.then(
        function() {
          l.status = "fulfilled", l.value = a;
          for (var o = 0; o < t.length; o++) (0, t[o])(a);
        },
        function(o) {
          for (l.status = "rejected", l.reason = o, o = 0; o < t.length; o++)
            (0, t[o])(void 0);
        }
      ), l;
    }
    var cn = R.S;
    R.S = function(e, a) {
      hm = je(), typeof a == "object" && a !== null && typeof a.then == "function" && K0(e, a), cn !== null && cn(e, a);
    };
    var Nt = va(null);
    function dr() {
      var e = Nt.current;
      return e !== null ? e : Q.pooledCache;
    }
    function Vu(e, a) {
      a === null ? J(Nt, Nt.current) : J(Nt, a.pool);
    }
    function tp() {
      var e = dr();
      return e === null ? null : { parent: pe._currentValue, pool: e };
    }
    var Vl = Error(S(460)), nr = Error(S(474)), Us = Error(S(542)), ds = { then: function() {
    } };
    function pn(e) {
      return e = e.status, e === "fulfilled" || e === "rejected";
    }
    function lp(e, a, t) {
      switch (t = e[t], t === void 0 ? e.push(a) : t !== a && (a.then(Na, Na), a = t), a.status) {
        case "fulfilled":
          return a.value;
        case "rejected":
          throw e = a.reason, hn(e), e;
        default:
          if (typeof a.status == "string") a.then(Na, Na);
          else {
            if (e = Q, e !== null && 100 < e.shellSuspendCounter)
              throw Error(S(482));
            e = a, e.status = "pending", e.then(
              function(l) {
                if (a.status === "pending") {
                  var o = a;
                  o.status = "fulfilled", o.value = l;
                }
              },
              function(l) {
                if (a.status === "pending") {
                  var o = a;
                  o.status = "rejected", o.reason = l;
                }
              }
            );
          }
          switch (a.status) {
            case "fulfilled":
              return a.value;
            case "rejected":
              throw e = a.reason, hn(e), e;
          }
          throw Pt = a, Vl;
      }
    }
    function Ht(e) {
      try {
        var a = e._init;
        return a(e._payload);
      } catch (t) {
        throw t !== null && typeof t == "object" && typeof t.then == "function" ? (Pt = t, Vl) : t;
      }
    }
    var Pt = null;
    function mn() {
      if (Pt === null) throw Error(S(459));
      var e = Pt;
      return Pt = null, e;
    }
    function hn(e) {
      if (e === Vl || e === Us)
        throw Error(S(483));
    }
    var Ml = null, Po = 0;
    function Du(e) {
      var a = Po;
      return Po += 1, Ml === null && (Ml = []), lp(Ml, e, a);
    }
    function no(e, a) {
      a = a.props.ref, e.ref = a !== void 0 ? a : null;
    }
    function Ru(e, a) {
      throw a.$$typeof === E1 ? Error(S(525)) : (e = Object.prototype.toString.call(a), Error(
        S(
          31,
          e === "[object Object]" ? "object with keys {" + Object.keys(a).join(", ") + "}" : e
        )
      ));
    }
    function op(e) {
      function a(p, d) {
        if (e) {
          var h = p.deletions;
          h === null ? (p.deletions = [d], p.flags |= 16) : h.push(d);
        }
      }
      function t(p, d) {
        if (!e) return null;
        for (; d !== null; )
          a(p, d), d = d.sibling;
        return null;
      }
      function l(p) {
        for (var d = /* @__PURE__ */ new Map(); p !== null; )
          p.key !== null ? d.set(p.key, p) : d.set(p.index, p), p = p.sibling;
        return d;
      }
      function o(p, d) {
        return p = Fa(p, d), p.index = 0, p.sibling = null, p;
      }
      function u(p, d, h) {
        return p.index = h, e ? (h = p.alternate, h !== null ? (h = h.index, h < d ? (p.flags |= 67108866, d) : h) : (p.flags |= 67108866, d)) : (p.flags |= 1048576, d);
      }
      function s(p) {
        return e && p.alternate === null && (p.flags |= 67108866), p;
      }
      function f(p, d, h, x) {
        return d === null || d.tag !== 6 ? (d = Tf(h, p.mode, x), d.return = p, d) : (d = o(d, h), d.return = p, d);
      }
      function i(p, d, h, x) {
        var k = h.type;
        return k === cl ? g(
          p,
          d,
          h.props.children,
          x,
          h.key
        ) : d !== null && (d.elementType === k || typeof k == "object" && k !== null && k.$$typeof === et && Ht(k) === d.type) ? (d = o(d, h.props), no(d, h), d.return = p, d) : (d = Xu(
          h.type,
          h.key,
          h.props,
          null,
          p.mode,
          x
        ), no(d, h), d.return = p, d);
      }
      function r(p, d, h, x) {
        return d === null || d.tag !== 4 || d.stateNode.containerInfo !== h.containerInfo || d.stateNode.implementation !== h.implementation ? (d = Bf(h, p.mode, x), d.return = p, d) : (d = o(d, h.children || []), d.return = p, d);
      }
      function g(p, d, h, x, k) {
        return d === null || d.tag !== 7 ? (d = zt(
          h,
          p.mode,
          x,
          k
        ), d.return = p, d) : (d = o(d, h), d.return = p, d);
      }
      function y(p, d, h) {
        if (typeof d == "string" && d !== "" || typeof d == "number" || typeof d == "bigint")
          return d = Tf(
            "" + d,
            p.mode,
            h
          ), d.return = p, d;
        if (typeof d == "object" && d !== null) {
          switch (d.$$typeof) {
            case Su:
              return h = Xu(
                d.type,
                d.key,
                d.props,
                null,
                p.mode,
                h
              ), no(h, d), h.return = p, h;
            case go:
              return d = Bf(
                d,
                p.mode,
                h
              ), d.return = p, d;
            case et:
              return d = Ht(d), y(p, d, h);
          }
          if (Lo(d) || io(d))
            return d = zt(
              d,
              p.mode,
              h,
              null
            ), d.return = p, d;
          if (typeof d.then == "function")
            return y(p, Du(d), h);
          if (d.$$typeof === za)
            return y(
              p,
              Bu(p, d),
              h
            );
          Ru(p, d);
        }
        return null;
      }
      function n(p, d, h, x) {
        var k = d !== null ? d.key : null;
        if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
          return k !== null ? null : f(p, d, "" + h, x);
        if (typeof h == "object" && h !== null) {
          switch (h.$$typeof) {
            case Su:
              return h.key === k ? i(p, d, h, x) : null;
            case go:
              return h.key === k ? r(p, d, h, x) : null;
            case et:
              return h = Ht(h), n(p, d, h, x);
          }
          if (Lo(h) || io(h))
            return k !== null ? null : g(p, d, h, x, null);
          if (typeof h.then == "function")
            return n(
              p,
              d,
              Du(h),
              x
            );
          if (h.$$typeof === za)
            return n(
              p,
              d,
              Bu(p, h),
              x
            );
          Ru(p, h);
        }
        return null;
      }
      function m(p, d, h, x, k) {
        if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
          return p = p.get(h) || null, f(d, p, "" + x, k);
        if (typeof x == "object" && x !== null) {
          switch (x.$$typeof) {
            case Su:
              return p = p.get(
                x.key === null ? h : x.key
              ) || null, i(d, p, x, k);
            case go:
              return p = p.get(
                x.key === null ? h : x.key
              ) || null, r(d, p, x, k);
            case et:
              return x = Ht(x), m(
                p,
                d,
                h,
                x,
                k
              );
          }
          if (Lo(x) || io(x))
            return p = p.get(h) || null, g(d, p, x, k, null);
          if (typeof x.then == "function")
            return m(
              p,
              d,
              h,
              Du(x),
              k
            );
          if (x.$$typeof === za)
            return m(
              p,
              d,
              h,
              Bu(d, x),
              k
            );
          Ru(d, x);
        }
        return null;
      }
      function b(p, d, h, x) {
        for (var k = null, T = null, v = d, M = d = 0, B = null; v !== null && M < h.length; M++) {
          v.index > M ? (B = v, v = null) : B = v.sibling;
          var D = n(
            p,
            v,
            h[M],
            x
          );
          if (D === null) {
            v === null && (v = B);
            break;
          }
          e && v && D.alternate === null && a(p, v), d = u(D, d, M), T === null ? k = D : T.sibling = D, T = D, v = B;
        }
        if (M === h.length)
          return t(p, v), F && Ua(p, M), k;
        if (v === null) {
          for (; M < h.length; M++)
            v = y(p, h[M], x), v !== null && (d = u(
              v,
              d,
              M
            ), T === null ? k = v : T.sibling = v, T = v);
          return F && Ua(p, M), k;
        }
        for (v = l(v); M < h.length; M++)
          B = m(
            v,
            p,
            M,
            h[M],
            x
          ), B !== null && (e && B.alternate !== null && v.delete(
            B.key === null ? M : B.key
          ), d = u(
            B,
            d,
            M
          ), T === null ? k = B : T.sibling = B, T = B);
        return e && v.forEach(function(U) {
          return a(p, U);
        }), F && Ua(p, M), k;
      }
      function C(p, d, h, x) {
        if (h == null) throw Error(S(151));
        for (var k = null, T = null, v = d, M = d = 0, B = null, D = h.next(); v !== null && !D.done; M++, D = h.next()) {
          v.index > M ? (B = v, v = null) : B = v.sibling;
          var U = n(p, v, D.value, x);
          if (U === null) {
            v === null && (v = B);
            break;
          }
          e && v && U.alternate === null && a(p, v), d = u(U, d, M), T === null ? k = U : T.sibling = U, T = U, v = B;
        }
        if (D.done)
          return t(p, v), F && Ua(p, M), k;
        if (v === null) {
          for (; !D.done; M++, D = h.next())
            D = y(p, D.value, x), D !== null && (d = u(D, d, M), T === null ? k = D : T.sibling = D, T = D);
          return F && Ua(p, M), k;
        }
        for (v = l(v); !D.done; M++, D = h.next())
          D = m(v, p, M, D.value, x), D !== null && (e && D.alternate !== null && v.delete(D.key === null ? M : D.key), d = u(D, d, M), T === null ? k = D : T.sibling = D, T = D);
        return e && v.forEach(function(Ie) {
          return a(p, Ie);
        }), F && Ua(p, M), k;
      }
      function I(p, d, h, x) {
        if (typeof h == "object" && h !== null && h.type === cl && h.key === null && (h = h.props.children), typeof h == "object" && h !== null) {
          switch (h.$$typeof) {
            case Su:
              e: {
                for (var k = h.key; d !== null; ) {
                  if (d.key === k) {
                    if (k = h.type, k === cl) {
                      if (d.tag === 7) {
                        t(
                          p,
                          d.sibling
                        ), x = o(
                          d,
                          h.props.children
                        ), x.return = p, p = x;
                        break e;
                      }
                    } else if (d.elementType === k || typeof k == "object" && k !== null && k.$$typeof === et && Ht(k) === d.type) {
                      t(
                        p,
                        d.sibling
                      ), x = o(d, h.props), no(x, h), x.return = p, p = x;
                      break e;
                    }
                    t(p, d);
                    break;
                  } else a(p, d);
                  d = d.sibling;
                }
                h.type === cl ? (x = zt(
                  h.props.children,
                  p.mode,
                  x,
                  h.key
                ), x.return = p, p = x) : (x = Xu(
                  h.type,
                  h.key,
                  h.props,
                  null,
                  p.mode,
                  x
                ), no(x, h), x.return = p, p = x);
              }
              return s(p);
            case go:
              e: {
                for (k = h.key; d !== null; ) {
                  if (d.key === k)
                    if (d.tag === 4 && d.stateNode.containerInfo === h.containerInfo && d.stateNode.implementation === h.implementation) {
                      t(
                        p,
                        d.sibling
                      ), x = o(d, h.children || []), x.return = p, p = x;
                      break e;
                    } else {
                      t(p, d);
                      break;
                    }
                  else a(p, d);
                  d = d.sibling;
                }
                x = Bf(h, p.mode, x), x.return = p, p = x;
              }
              return s(p);
            case et:
              return h = Ht(h), I(
                p,
                d,
                h,
                x
              );
          }
          if (Lo(h))
            return b(
              p,
              d,
              h,
              x
            );
          if (io(h)) {
            if (k = io(h), typeof k != "function") throw Error(S(150));
            return h = k.call(h), C(
              p,
              d,
              h,
              x
            );
          }
          if (typeof h.then == "function")
            return I(
              p,
              d,
              Du(h),
              x
            );
          if (h.$$typeof === za)
            return I(
              p,
              d,
              Bu(p, h),
              x
            );
          Ru(p, h);
        }
        return typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint" ? (h = "" + h, d !== null && d.tag === 6 ? (t(p, d.sibling), x = o(d, h), x.return = p, p = x) : (t(p, d), x = Tf(h, p.mode, x), x.return = p, p = x), s(p)) : t(p, d);
      }
      return function(p, d, h, x) {
        try {
          Po = 0;
          var k = I(
            p,
            d,
            h,
            x
          );
          return Ml = null, k;
        } catch (v) {
          if (v === Vl || v === Us) throw v;
          var T = Ke(29, v, null, p.mode);
          return T.lanes = x, T.return = p, T;
        }
      };
    }
    var Xt = op(!0), up = op(!1), at = !1;
    function cr(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null
      };
    }
    function xi(e, a) {
      e = e.updateQueue, a.updateQueue === e && (a.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        callbacks: null
      });
    }
    function pt(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function mt(e, a, t) {
      var l = e.updateQueue;
      if (l === null) return null;
      if (l = l.shared, (_ & 2) !== 0) {
        var o = l.pending;
        return o === null ? a.next = a : (a.next = o.next, o.next = a), l.pending = a, a = fs(e), Zc(e, null, t), a;
      }
      return Hs(e, l, a, t), fs(e);
    }
    function Io(e, a, t) {
      if (a = a.updateQueue, a !== null && (a = a.shared, (t & 4194048) !== 0)) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, Cc(e, t);
      }
    }
    function Rf(e, a) {
      var t = e.updateQueue, l = e.alternate;
      if (l !== null && (l = l.updateQueue, t === l)) {
        var o = null, u = null;
        if (t = t.firstBaseUpdate, t !== null) {
          do {
            var s = {
              lane: t.lane,
              tag: t.tag,
              payload: t.payload,
              callback: null,
              next: null
            };
            u === null ? o = u = s : u = u.next = s, t = t.next;
          } while (t !== null);
          u === null ? o = u = a : u = u.next = a;
        } else o = u = a;
        t = {
          baseState: l.baseState,
          firstBaseUpdate: o,
          lastBaseUpdate: u,
          shared: l.shared,
          callbacks: l.callbacks
        }, e.updateQueue = t;
        return;
      }
      e = t.lastBaseUpdate, e === null ? t.firstBaseUpdate = a : e.next = a, t.lastBaseUpdate = a;
    }
    var wi = !1;
    function ko() {
      if (wi) {
        var e = Al;
        if (e !== null) throw e;
      }
    }
    function Ao(e, a, t, l) {
      wi = !1;
      var o = e.updateQueue;
      at = !1;
      var u = o.firstBaseUpdate, s = o.lastBaseUpdate, f = o.shared.pending;
      if (f !== null) {
        o.shared.pending = null;
        var i = f, r = i.next;
        i.next = null, s === null ? u = r : s.next = r, s = i;
        var g = e.alternate;
        g !== null && (g = g.updateQueue, f = g.lastBaseUpdate, f !== s && (f === null ? g.firstBaseUpdate = r : f.next = r, g.lastBaseUpdate = i));
      }
      if (u !== null) {
        var y = o.baseState;
        s = 0, g = r = i = null, f = u;
        do {
          var n = f.lane & -536870913, m = n !== f.lane;
          if (m ? (P & n) === n : (l & n) === n) {
            n !== 0 && n === El && (wi = !0), g !== null && (g = g.next = {
              lane: 0,
              tag: f.tag,
              payload: f.payload,
              callback: null,
              next: null
            });
            e: {
              var b = e, C = f;
              n = a;
              var I = t;
              switch (C.tag) {
                case 1:
                  if (b = C.payload, typeof b == "function") {
                    y = b.call(I, y, n);
                    break e;
                  }
                  y = b;
                  break e;
                case 3:
                  b.flags = b.flags & -65537 | 128;
                case 0:
                  if (b = C.payload, n = typeof b == "function" ? b.call(I, y, n) : b, n == null) break e;
                  y = te({}, y, n);
                  break e;
                case 2:
                  at = !0;
              }
            }
            n = f.callback, n !== null && (e.flags |= 64, m && (e.flags |= 8192), m = o.callbacks, m === null ? o.callbacks = [n] : m.push(n));
          } else
            m = {
              lane: n,
              tag: f.tag,
              payload: f.payload,
              callback: f.callback,
              next: null
            }, g === null ? (r = g = m, i = y) : g = g.next = m, s |= n;
          if (f = f.next, f === null) {
            if (f = o.shared.pending, f === null)
              break;
            m = f, f = m.next, m.next = null, o.lastBaseUpdate = m, o.shared.pending = null;
          }
        } while (!0);
        g === null && (i = y), o.baseState = i, o.firstBaseUpdate = r, o.lastBaseUpdate = g, u === null && (o.shared.lanes = 0), Ct |= s, e.lanes = s, e.memoizedState = y;
      }
    }
    function sp(e, a) {
      if (typeof e != "function")
        throw Error(S(191, e));
      e.call(a);
    }
    function fp(e, a) {
      var t = e.callbacks;
      if (t !== null)
        for (e.callbacks = null, e = 0; e < t.length; e++)
          sp(t[e], a);
    }
    var Hl = va(null), ns = va(0);
    function gn(e, a) {
      e = Ya, J(ns, e), J(Hl, a), Ya = e | a.baseLanes;
    }
    function bi() {
      J(ns, Ya), J(Hl, Hl.current);
    }
    function pr() {
      Ya = ns.current, ve(Hl), ve(ns);
    }
    var ea = va(null), ra = null;
    function lt(e) {
      var a = e.alternate;
      J(ie, ie.current & 1), J(ea, e), ra === null && (a === null || Hl.current !== null || a.memoizedState !== null) && (ra = e);
    }
    function Si(e) {
      J(ie, ie.current), J(ea, e), ra === null && (ra = e);
    }
    function ip(e) {
      e.tag === 22 ? (J(ie, ie.current), J(ea, e), ra === null && (ra = e)) : ot(e);
    }
    function ot() {
      J(ie, ie.current), J(ea, ea.current);
    }
    function We(e) {
      ve(ea), ra === e && (ra = null), ve(ie);
    }
    var ie = va(0);
    function cs(e) {
      for (var a = e; a !== null; ) {
        if (a.tag === 13) {
          var t = a.memoizedState;
          if (t !== null && (t = t.dehydrated, t === null || Fi(t) || Gi(t)))
            return a;
        } else if (a.tag === 19 && (a.memoizedProps.revealOrder === "forwards" || a.memoizedProps.revealOrder === "backwards" || a.memoizedProps.revealOrder === "unstable_legacy-backwards" || a.memoizedProps.revealOrder === "together")) {
          if ((a.flags & 128) !== 0) return a;
        } else if (a.child !== null) {
          a.child.return = a, a = a.child;
          continue;
        }
        if (a === e) break;
        for (; a.sibling === null; ) {
          if (a.return === null || a.return === e) return null;
          a = a.return;
        }
        a.sibling.return = a.return, a = a.sibling;
      }
      return null;
    }
    var Va = 0, E = null, Z = null, ne = null, ps = !1, Tl = !1, Vt = !1, ms = 0, Fo = 0, Bl = null, j0 = 0;
    function se() {
      throw Error(S(321));
    }
    function mr(e, a) {
      if (a === null) return !1;
      for (var t = 0; t < a.length && t < e.length; t++)
        if (!$e(e[t], a[t])) return !1;
      return !0;
    }
    function hr(e, a, t, l, o, u) {
      return Va = u, E = a, a.memoizedState = null, a.updateQueue = null, a.lanes = 0, R.H = e === null || e.memoizedState === null ? Np : kr, Vt = !1, u = t(l, o), Vt = !1, Tl && (u = dp(
        a,
        t,
        l,
        o
      )), rp(e), u;
    }
    function rp(e) {
      R.H = Go;
      var a = Z !== null && Z.next !== null;
      if (Va = 0, ne = Z = E = null, ps = !1, Fo = 0, Bl = null, a) throw Error(S(300));
      e === null || me || (e = e.dependencies, e !== null && rs(e) && (me = !0));
    }
    function dp(e, a, t, l) {
      E = e;
      var o = 0;
      do {
        if (Tl && (Bl = null), Fo = 0, Tl = !1, 25 <= o) throw Error(S(301));
        if (o += 1, ne = Z = null, e.updateQueue != null) {
          var u = e.updateQueue;
          u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
        }
        R.H = Pp, u = a(t, l);
      } while (Tl);
      return u;
    }
    function Z0() {
      var e = R.H, a = e.useState()[0];
      return a = typeof a.then == "function" ? au(a) : a, e = e.useState()[0], (Z !== null ? Z.memoizedState : null) !== e && (E.flags |= 1024), a;
    }
    function gr() {
      var e = ms !== 0;
      return ms = 0, e;
    }
    function Lr(e, a, t) {
      a.updateQueue = e.updateQueue, a.flags &= -2053, e.lanes &= ~t;
    }
    function yr(e) {
      if (ps) {
        for (e = e.memoizedState; e !== null; ) {
          var a = e.queue;
          a !== null && (a.pending = null), e = e.next;
        }
        ps = !1;
      }
      Va = 0, ne = Z = E = null, Tl = !1, Fo = ms = 0, Bl = null;
    }
    function qe() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return ne === null ? E.memoizedState = ne = e : ne = ne.next = e, ne;
    }
    function re() {
      if (Z === null) {
        var e = E.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = Z.next;
      var a = ne === null ? E.memoizedState : ne.next;
      if (a !== null)
        ne = a, Z = e;
      else {
        if (e === null)
          throw E.alternate === null ? Error(S(467)) : Error(S(310));
        Z = e, e = {
          memoizedState: Z.memoizedState,
          baseState: Z.baseState,
          baseQueue: Z.baseQueue,
          queue: Z.queue,
          next: null
        }, ne === null ? E.memoizedState = ne = e : ne = ne.next = e;
      }
      return ne;
    }
    function qs() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function au(e) {
      var a = Fo;
      return Fo += 1, Bl === null && (Bl = []), e = lp(Bl, e, a), a = E, (ne === null ? a.memoizedState : ne.next) === null && (a = a.alternate, R.H = a === null || a.memoizedState === null ? Np : kr), e;
    }
    function zs(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return au(e);
        if (e.$$typeof === za) return Te(e);
      }
      throw Error(S(438, String(e)));
    }
    function xr(e) {
      var a = null, t = E.updateQueue;
      if (t !== null && (a = t.memoCache), a == null) {
        var l = E.alternate;
        l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (a = {
          data: l.data.map(function(o) {
            return o.slice();
          }),
          index: 0
        })));
      }
      if (a == null && (a = { data: [], index: 0 }), t === null && (t = qs(), E.updateQueue = t), t.memoCache = a, t = a.data[a.index], t === void 0)
        for (t = a.data[a.index] = Array(e), l = 0; l < e; l++)
          t[l] = H1;
      return a.index++, t;
    }
    function Wa(e, a) {
      return typeof a == "function" ? a(e) : a;
    }
    function Wu(e) {
      var a = re();
      return wr(a, Z, e);
    }
    function wr(e, a, t) {
      var l = e.queue;
      if (l === null) throw Error(S(311));
      l.lastRenderedReducer = t;
      var o = e.baseQueue, u = l.pending;
      if (u !== null) {
        if (o !== null) {
          var s = o.next;
          o.next = u.next, u.next = s;
        }
        a.baseQueue = o = u, l.pending = null;
      }
      if (u = e.baseState, o === null) e.memoizedState = u;
      else {
        a = o.next;
        var f = s = null, i = null, r = a, g = !1;
        do {
          var y = r.lane & -536870913;
          if (y !== r.lane ? (P & y) === y : (Va & y) === y) {
            var n = r.revertLane;
            if (n === 0)
              i !== null && (i = i.next = {
                lane: 0,
                revertLane: 0,
                gesture: null,
                action: r.action,
                hasEagerState: r.hasEagerState,
                eagerState: r.eagerState,
                next: null
              }), y === El && (g = !0);
            else if ((Va & n) === n) {
              r = r.next, n === El && (g = !0);
              continue;
            } else
              y = {
                lane: 0,
                revertLane: r.revertLane,
                gesture: null,
                action: r.action,
                hasEagerState: r.hasEagerState,
                eagerState: r.eagerState,
                next: null
              }, i === null ? (f = i = y, s = u) : i = i.next = y, E.lanes |= n, Ct |= n;
            y = r.action, Vt && t(u, y), u = r.hasEagerState ? r.eagerState : t(u, y);
          } else
            n = {
              lane: y,
              revertLane: r.revertLane,
              gesture: r.gesture,
              action: r.action,
              hasEagerState: r.hasEagerState,
              eagerState: r.eagerState,
              next: null
            }, i === null ? (f = i = n, s = u) : i = i.next = n, E.lanes |= y, Ct |= y;
          r = r.next;
        } while (r !== null && r !== a);
        if (i === null ? s = u : i.next = f, !$e(u, e.memoizedState) && (me = !0, g && (t = Al, t !== null)))
          throw t;
        e.memoizedState = u, e.baseState = s, e.baseQueue = i, l.lastRenderedState = u;
      }
      return o === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
    }
    function Of(e) {
      var a = re(), t = a.queue;
      if (t === null) throw Error(S(311));
      t.lastRenderedReducer = e;
      var l = t.dispatch, o = t.pending, u = a.memoizedState;
      if (o !== null) {
        t.pending = null;
        var s = o = o.next;
        do
          u = e(u, s.action), s = s.next;
        while (s !== o);
        $e(u, a.memoizedState) || (me = !0), a.memoizedState = u, a.baseQueue === null && (a.baseState = u), t.lastRenderedState = u;
      }
      return [u, l];
    }
    function np(e, a, t) {
      var l = E, o = re(), u = F;
      if (u) {
        if (t === void 0) throw Error(S(407));
        t = t();
      } else t = a();
      var s = !$e(
        (Z || o).memoizedState,
        t
      );
      if (s && (o.memoizedState = t, me = !0), o = o.queue, br(mp.bind(null, l, o, e), [
        e
      ]), o.getSnapshot !== a || s || ne !== null && ne.memoizedState.tag & 1) {
        if (l.flags |= 2048, Ul(
          9,
          { destroy: void 0 },
          pp.bind(
            null,
            l,
            o,
            t,
            a
          ),
          null
        ), Q === null) throw Error(S(349));
        u || (Va & 127) !== 0 || cp(l, a, t);
      }
      return t;
    }
    function cp(e, a, t) {
      e.flags |= 16384, e = { getSnapshot: a, value: t }, a = E.updateQueue, a === null ? (a = qs(), E.updateQueue = a, a.stores = [e]) : (t = a.stores, t === null ? a.stores = [e] : t.push(e));
    }
    function pp(e, a, t, l) {
      a.value = t, a.getSnapshot = l, hp(a) && gp(e);
    }
    function mp(e, a, t) {
      return t(function() {
        hp(a) && gp(e);
      });
    }
    function hp(e) {
      var a = e.getSnapshot;
      e = e.value;
      try {
        var t = a();
        return !$e(e, t);
      } catch {
        return !0;
      }
    }
    function gp(e) {
      var a = Zt(e, 2);
      a !== null && Ge(a, e, 2);
    }
    function Ci(e) {
      var a = qe();
      if (typeof e == "function") {
        var t = e;
        if (e = t(), Vt) {
          st(!0);
          try {
            t();
          } finally {
            st(!1);
          }
        }
      }
      return a.memoizedState = a.baseState = e, a.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Wa,
        lastRenderedState: e
      }, a;
    }
    function Lp(e, a, t, l) {
      return e.baseState = t, wr(
        e,
        Z,
        typeof l == "function" ? l : Wa
      );
    }
    function Q0(e, a, t, l, o) {
      if (Ps(e)) throw Error(S(485));
      if (e = a.action, e !== null) {
        var u = {
          payload: o,
          action: e,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function(s) {
            u.listeners.push(s);
          }
        };
        R.T !== null ? t(!0) : u.isTransition = !1, l(u), t = a.pending, t === null ? (u.next = a.pending = u, yp(a, u)) : (u.next = t.next, a.pending = t.next = u);
      }
    }
    function yp(e, a) {
      var t = a.action, l = a.payload, o = e.state;
      if (a.isTransition) {
        var u = R.T, s = {};
        R.T = s;
        try {
          var f = t(o, l), i = R.S;
          i !== null && i(s, f), Ln(e, a, f);
        } catch (r) {
          vi(e, a, r);
        } finally {
          u !== null && s.types !== null && (u.types = s.types), R.T = u;
        }
      } else
        try {
          u = t(o, l), Ln(e, a, u);
        } catch (r) {
          vi(e, a, r);
        }
    }
    function Ln(e, a, t) {
      t !== null && typeof t == "object" && typeof t.then == "function" ? t.then(
        function(l) {
          yn(e, a, l);
        },
        function(l) {
          return vi(e, a, l);
        }
      ) : yn(e, a, t);
    }
    function yn(e, a, t) {
      a.status = "fulfilled", a.value = t, xp(a), e.state = t, a = e.pending, a !== null && (t = a.next, t === a ? e.pending = null : (t = t.next, a.next = t, yp(e, t)));
    }
    function vi(e, a, t) {
      var l = e.pending;
      if (e.pending = null, l !== null) {
        l = l.next;
        do
          a.status = "rejected", a.reason = t, xp(a), a = a.next;
        while (a !== l);
      }
      e.action = null;
    }
    function xp(e) {
      e = e.listeners;
      for (var a = 0; a < e.length; a++) (0, e[a])();
    }
    function wp(e, a) {
      return a;
    }
    function xn(e, a) {
      if (F) {
        var t = Q.formState;
        if (t !== null) {
          e: {
            var l = E;
            if (F) {
              if (ae) {
                a: {
                  for (var o = ae, u = ia; o.nodeType !== 8; ) {
                    if (!u) {
                      o = null;
                      break a;
                    }
                    if (o = da(
                      o.nextSibling
                    ), o === null) {
                      o = null;
                      break a;
                    }
                  }
                  u = o.data, o = u === "F!" || u === "F" ? o : null;
                }
                if (o) {
                  ae = da(
                    o.nextSibling
                  ), l = o.data === "F!";
                  break e;
                }
              }
              bt(l);
            }
            l = !1;
          }
          l && (a = t[0]);
        }
      }
      return t = qe(), t.memoizedState = t.baseState = a, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: wp,
        lastRenderedState: a
      }, t.queue = l, t = Up.bind(
        null,
        E,
        l
      ), l.dispatch = t, l = Ci(!1), u = Ir.bind(
        null,
        E,
        !1,
        l.queue
      ), l = qe(), o = {
        state: a,
        dispatch: null,
        action: e,
        pending: null
      }, l.queue = o, t = Q0.bind(
        null,
        E,
        o,
        u,
        t
      ), o.dispatch = t, l.memoizedState = e, [a, t, !1];
    }
    function wn(e) {
      var a = re();
      return bp(a, Z, e);
    }
    function bp(e, a, t) {
      if (a = wr(
        e,
        a,
        wp
      )[0], e = Wu(Wa)[0], typeof a == "object" && a !== null && typeof a.then == "function")
        try {
          var l = au(a);
        } catch (s) {
          throw s === Vl ? Us : s;
        }
      else l = a;
      a = re();
      var o = a.queue, u = o.dispatch;
      return t !== a.memoizedState && (E.flags |= 2048, Ul(
        9,
        { destroy: void 0 },
        J0.bind(null, o, t),
        null
      )), [l, u, e];
    }
    function J0(e, a) {
      e.action = a;
    }
    function bn(e) {
      var a = re(), t = Z;
      if (t !== null)
        return bp(a, t, e);
      re(), a = a.memoizedState, t = re();
      var l = t.queue.dispatch;
      return t.memoizedState = e, [a, l, !1];
    }
    function Ul(e, a, t, l) {
      return e = { tag: e, create: t, deps: l, inst: a, next: null }, a = E.updateQueue, a === null && (a = qs(), E.updateQueue = a), t = a.lastEffect, t === null ? a.lastEffect = e.next = e : (l = t.next, t.next = e, e.next = l, a.lastEffect = e), e;
    }
    function Sp() {
      return re().memoizedState;
    }
    function Ku(e, a, t, l) {
      var o = qe();
      E.flags |= e, o.memoizedState = Ul(
        1 | a,
        { destroy: void 0 },
        t,
        l === void 0 ? null : l
      );
    }
    function Ns(e, a, t, l) {
      var o = re();
      l = l === void 0 ? null : l;
      var u = o.memoizedState.inst;
      Z !== null && l !== null && mr(l, Z.memoizedState.deps) ? o.memoizedState = Ul(a, u, t, l) : (E.flags |= e, o.memoizedState = Ul(
        1 | a,
        u,
        t,
        l
      ));
    }
    function Sn(e, a) {
      Ku(8390656, 8, e, a);
    }
    function br(e, a) {
      Ns(2048, 8, e, a);
    }
    function $0(e) {
      E.flags |= 4;
      var a = E.updateQueue;
      if (a === null)
        a = qs(), E.updateQueue = a, a.events = [e];
      else {
        var t = a.events;
        t === null ? a.events = [e] : t.push(e);
      }
    }
    function Cp(e) {
      var a = re().memoizedState;
      return $0({ ref: a, nextImpl: e }), function() {
        if ((_ & 2) !== 0) throw Error(S(440));
        return a.impl.apply(void 0, arguments);
      };
    }
    function vp(e, a) {
      return Ns(4, 2, e, a);
    }
    function Ip(e, a) {
      return Ns(4, 4, e, a);
    }
    function kp(e, a) {
      if (typeof a == "function") {
        e = e();
        var t = a(e);
        return function() {
          typeof t == "function" ? t() : a(null);
        };
      }
      if (a != null)
        return e = e(), a.current = e, function() {
          a.current = null;
        };
    }
    function Ap(e, a, t) {
      t = t != null ? t.concat([e]) : null, Ns(4, 4, kp.bind(null, a, e), t);
    }
    function Sr() {
    }
    function Mp(e, a) {
      var t = re();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      return a !== null && mr(a, l[1]) ? l[0] : (t.memoizedState = [e, a], e);
    }
    function Tp(e, a) {
      var t = re();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      if (a !== null && mr(a, l[1]))
        return l[0];
      if (l = e(), Vt) {
        st(!0);
        try {
          e();
        } finally {
          st(!1);
        }
      }
      return t.memoizedState = [l, a], l;
    }
    function Cr(e, a, t) {
      return t === void 0 || (Va & 1073741824) !== 0 && (P & 261930) === 0 ? e.memoizedState = a : (e.memoizedState = t, e = Lm(), E.lanes |= e, Ct |= e, t);
    }
    function Bp(e, a, t, l) {
      return $e(t, a) ? t : Hl.current !== null ? (e = Cr(e, t, l), $e(e, a) || (me = !0), e) : (Va & 42) === 0 || (Va & 1073741824) !== 0 && (P & 261930) === 0 ? (me = !0, e.memoizedState = t) : (e = Lm(), E.lanes |= e, Ct |= e, a);
    }
    function Dp(e, a, t, l, o) {
      var u = X.p;
      X.p = u !== 0 && 8 > u ? u : 8;
      var s = R.T, f = {};
      R.T = f, Ir(e, !1, a, t);
      try {
        var i = o(), r = R.S;
        if (r !== null && r(f, i), i !== null && typeof i == "object" && typeof i.then == "function") {
          var g = Y0(
            i,
            l
          );
          Mo(
            e,
            a,
            g,
            Je(e)
          );
        } else
          Mo(
            e,
            a,
            l,
            Je(e)
          );
      } catch (y) {
        Mo(
          e,
          a,
          { then: function() {
          }, status: "rejected", reason: y },
          Je()
        );
      } finally {
        X.p = u, s !== null && f.types !== null && (s.types = f.types), R.T = s;
      }
    }
    function eg() {
    }
    function Ii(e, a, t, l) {
      if (e.tag !== 5) throw Error(S(476));
      var o = Rp(e).queue;
      Dp(
        e,
        o,
        a,
        qt,
        t === null ? eg : function() {
          return Op(e), t(l);
        }
      );
    }
    function Rp(e) {
      var a = e.memoizedState;
      if (a !== null) return a;
      a = {
        memoizedState: qt,
        baseState: qt,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Wa,
          lastRenderedState: qt
        },
        next: null
      };
      var t = {};
      return a.next = {
        memoizedState: t,
        baseState: t,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Wa,
          lastRenderedState: t
        },
        next: null
      }, e.memoizedState = a, e = e.alternate, e !== null && (e.memoizedState = a), a;
    }
    function Op(e) {
      var a = Rp(e);
      a.next === null && (a = e.alternate.memoizedState), Mo(
        e,
        a.next.queue,
        {},
        Je()
      );
    }
    function vr() {
      return Te(Vo);
    }
    function Ep() {
      return re().memoizedState;
    }
    function Hp() {
      return re().memoizedState;
    }
    function ag(e) {
      for (var a = e.return; a !== null; ) {
        switch (a.tag) {
          case 24:
          case 3:
            var t = Je();
            e = pt(t);
            var l = mt(a, e, t);
            l !== null && (Ge(l, a, t), Io(l, a, t)), a = { cache: rr() }, e.payload = a;
            return;
        }
        a = a.return;
      }
    }
    function tg(e, a, t) {
      var l = Je();
      t = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Ps(e) ? qp(a, t) : (t = ur(e, a, t, l), t !== null && (Ge(t, e, l), zp(t, a, l)));
    }
    function Up(e, a, t) {
      var l = Je();
      Mo(e, a, t, l);
    }
    function Mo(e, a, t, l) {
      var o = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (Ps(e)) qp(a, o);
      else {
        var u = e.alternate;
        if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = a.lastRenderedReducer, u !== null))
          try {
            var s = a.lastRenderedState, f = u(s, t);
            if (o.hasEagerState = !0, o.eagerState = f, $e(f, s))
              return Hs(e, a, o, 0), Q === null && Es(), !1;
          } catch {
          }
        if (t = ur(e, a, o, l), t !== null)
          return Ge(t, e, l), zp(t, a, l), !0;
      }
      return !1;
    }
    function Ir(e, a, t, l) {
      if (l = {
        lane: 2,
        revertLane: Er(),
        gesture: null,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Ps(e)) {
        if (a) throw Error(S(479));
      } else
        a = ur(
          e,
          t,
          l,
          2
        ), a !== null && Ge(a, e, 2);
    }
    function Ps(e) {
      var a = e.alternate;
      return e === E || a !== null && a === E;
    }
    function qp(e, a) {
      Tl = ps = !0;
      var t = e.pending;
      t === null ? a.next = a : (a.next = t.next, t.next = a), e.pending = a;
    }
    function zp(e, a, t) {
      if ((t & 4194048) !== 0) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, Cc(e, t);
      }
    }
    var Go = {
      readContext: Te,
      use: zs,
      useCallback: se,
      useContext: se,
      useEffect: se,
      useImperativeHandle: se,
      useLayoutEffect: se,
      useInsertionEffect: se,
      useMemo: se,
      useReducer: se,
      useRef: se,
      useState: se,
      useDebugValue: se,
      useDeferredValue: se,
      useTransition: se,
      useSyncExternalStore: se,
      useId: se,
      useHostTransitionStatus: se,
      useFormState: se,
      useActionState: se,
      useOptimistic: se,
      useMemoCache: se,
      useCacheRefresh: se
    };
    Go.useEffectEvent = se;
    var Np = {
      readContext: Te,
      use: zs,
      useCallback: function(e, a) {
        return qe().memoizedState = [
          e,
          a === void 0 ? null : a
        ], e;
      },
      useContext: Te,
      useEffect: Sn,
      useImperativeHandle: function(e, a, t) {
        t = t != null ? t.concat([e]) : null, Ku(
          4194308,
          4,
          kp.bind(null, a, e),
          t
        );
      },
      useLayoutEffect: function(e, a) {
        return Ku(4194308, 4, e, a);
      },
      useInsertionEffect: function(e, a) {
        Ku(4, 2, e, a);
      },
      useMemo: function(e, a) {
        var t = qe();
        a = a === void 0 ? null : a;
        var l = e();
        if (Vt) {
          st(!0);
          try {
            e();
          } finally {
            st(!1);
          }
        }
        return t.memoizedState = [l, a], l;
      },
      useReducer: function(e, a, t) {
        var l = qe();
        if (t !== void 0) {
          var o = t(a);
          if (Vt) {
            st(!0);
            try {
              t(a);
            } finally {
              st(!1);
            }
          }
        } else o = a;
        return l.memoizedState = l.baseState = o, e = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: o
        }, l.queue = e, e = e.dispatch = tg.bind(
          null,
          E,
          e
        ), [l.memoizedState, e];
      },
      useRef: function(e) {
        var a = qe();
        return e = { current: e }, a.memoizedState = e;
      },
      useState: function(e) {
        e = Ci(e);
        var a = e.queue, t = Up.bind(null, E, a);
        return a.dispatch = t, [e.memoizedState, t];
      },
      useDebugValue: Sr,
      useDeferredValue: function(e, a) {
        var t = qe();
        return Cr(t, e, a);
      },
      useTransition: function() {
        var e = Ci(!1);
        return e = Dp.bind(
          null,
          E,
          e.queue,
          !0,
          !1
        ), qe().memoizedState = e, [!1, e];
      },
      useSyncExternalStore: function(e, a, t) {
        var l = E, o = qe();
        if (F) {
          if (t === void 0)
            throw Error(S(407));
          t = t();
        } else {
          if (t = a(), Q === null)
            throw Error(S(349));
          (P & 127) !== 0 || cp(l, a, t);
        }
        o.memoizedState = t;
        var u = { value: t, getSnapshot: a };
        return o.queue = u, Sn(mp.bind(null, l, u, e), [
          e
        ]), l.flags |= 2048, Ul(
          9,
          { destroy: void 0 },
          pp.bind(
            null,
            l,
            u,
            t,
            a
          ),
          null
        ), t;
      },
      useId: function() {
        var e = qe(), a = Q.identifierPrefix;
        if (F) {
          var t = ba, l = wa;
          t = (l & ~(1 << 32 - Qe(l) - 1)).toString(32) + t, a = "_" + a + "R_" + t, t = ms++, 0 < t && (a += "H" + t.toString(32)), a += "_";
        } else
          t = j0++, a = "_" + a + "r_" + t.toString(32) + "_";
        return e.memoizedState = a;
      },
      useHostTransitionStatus: vr,
      useFormState: xn,
      useActionState: xn,
      useOptimistic: function(e) {
        var a = qe();
        a.memoizedState = a.baseState = e;
        var t = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null
        };
        return a.queue = t, a = Ir.bind(
          null,
          E,
          !0,
          t
        ), t.dispatch = a, [e, a];
      },
      useMemoCache: xr,
      useCacheRefresh: function() {
        return qe().memoizedState = ag.bind(
          null,
          E
        );
      },
      useEffectEvent: function(e) {
        var a = qe(), t = { impl: e };
        return a.memoizedState = t, function() {
          if ((_ & 2) !== 0)
            throw Error(S(440));
          return t.impl.apply(void 0, arguments);
        };
      }
    }, kr = {
      readContext: Te,
      use: zs,
      useCallback: Mp,
      useContext: Te,
      useEffect: br,
      useImperativeHandle: Ap,
      useInsertionEffect: vp,
      useLayoutEffect: Ip,
      useMemo: Tp,
      useReducer: Wu,
      useRef: Sp,
      useState: function() {
        return Wu(Wa);
      },
      useDebugValue: Sr,
      useDeferredValue: function(e, a) {
        var t = re();
        return Bp(
          t,
          Z.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = Wu(Wa)[0], a = re().memoizedState;
        return [
          typeof e == "boolean" ? e : au(e),
          a
        ];
      },
      useSyncExternalStore: np,
      useId: Ep,
      useHostTransitionStatus: vr,
      useFormState: wn,
      useActionState: wn,
      useOptimistic: function(e, a) {
        var t = re();
        return Lp(t, Z, e, a);
      },
      useMemoCache: xr,
      useCacheRefresh: Hp
    };
    kr.useEffectEvent = Cp;
    var Pp = {
      readContext: Te,
      use: zs,
      useCallback: Mp,
      useContext: Te,
      useEffect: br,
      useImperativeHandle: Ap,
      useInsertionEffect: vp,
      useLayoutEffect: Ip,
      useMemo: Tp,
      useReducer: Of,
      useRef: Sp,
      useState: function() {
        return Of(Wa);
      },
      useDebugValue: Sr,
      useDeferredValue: function(e, a) {
        var t = re();
        return Z === null ? Cr(t, e, a) : Bp(
          t,
          Z.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = Of(Wa)[0], a = re().memoizedState;
        return [
          typeof e == "boolean" ? e : au(e),
          a
        ];
      },
      useSyncExternalStore: np,
      useId: Ep,
      useHostTransitionStatus: vr,
      useFormState: bn,
      useActionState: bn,
      useOptimistic: function(e, a) {
        var t = re();
        return Z !== null ? Lp(t, Z, e, a) : (t.baseState = e, [e, t.queue.dispatch]);
      },
      useMemoCache: xr,
      useCacheRefresh: Hp
    };
    Pp.useEffectEvent = Cp;
    function Ef(e, a, t, l) {
      a = e.memoizedState, t = t(l, a), t = t == null ? a : te({}, a, t), e.memoizedState = t, e.lanes === 0 && (e.updateQueue.baseState = t);
    }
    var ki = {
      enqueueSetState: function(e, a, t) {
        e = e._reactInternals;
        var l = Je(), o = pt(l);
        o.payload = a, t != null && (o.callback = t), a = mt(e, o, l), a !== null && (Ge(a, e, l), Io(a, e, l));
      },
      enqueueReplaceState: function(e, a, t) {
        e = e._reactInternals;
        var l = Je(), o = pt(l);
        o.tag = 1, o.payload = a, t != null && (o.callback = t), a = mt(e, o, l), a !== null && (Ge(a, e, l), Io(a, e, l));
      },
      enqueueForceUpdate: function(e, a) {
        e = e._reactInternals;
        var t = Je(), l = pt(t);
        l.tag = 2, a != null && (l.callback = a), a = mt(e, l, t), a !== null && (Ge(a, e, t), Io(a, e, t));
      }
    };
    function Cn(e, a, t, l, o, u, s) {
      return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, s) : a.prototype && a.prototype.isPureReactComponent ? !qo(t, l) || !qo(o, u) : !0;
    }
    function vn(e, a, t, l) {
      e = a.state, typeof a.componentWillReceiveProps == "function" && a.componentWillReceiveProps(t, l), typeof a.UNSAFE_componentWillReceiveProps == "function" && a.UNSAFE_componentWillReceiveProps(t, l), a.state !== e && ki.enqueueReplaceState(a, a.state, null);
    }
    function Wt(e, a) {
      var t = a;
      if ("ref" in a) {
        t = {};
        for (var l in a)
          l !== "ref" && (t[l] = a[l]);
      }
      if (e = e.defaultProps) {
        t === a && (t = te({}, t));
        for (var o in e)
          t[o] === void 0 && (t[o] = e[o]);
      }
      return t;
    }
    function Fp(e) {
      ss(e);
    }
    function Gp(e) {
      console.error(e);
    }
    function _p(e) {
      ss(e);
    }
    function hs(e, a) {
      try {
        var t = e.onUncaughtError;
        t(a.value, { componentStack: a.stack });
      } catch (l) {
        setTimeout(function() {
          throw l;
        });
      }
    }
    function In(e, a, t) {
      try {
        var l = e.onCaughtError;
        l(t.value, {
          componentStack: t.stack,
          errorBoundary: a.tag === 1 ? a.stateNode : null
        });
      } catch (o) {
        setTimeout(function() {
          throw o;
        });
      }
    }
    function Ai(e, a, t) {
      return t = pt(t), t.tag = 3, t.payload = { element: null }, t.callback = function() {
        hs(e, a);
      }, t;
    }
    function Xp(e) {
      return e = pt(e), e.tag = 3, e;
    }
    function Vp(e, a, t, l) {
      var o = t.type.getDerivedStateFromError;
      if (typeof o == "function") {
        var u = l.value;
        e.payload = function() {
          return o(u);
        }, e.callback = function() {
          In(a, t, l);
        };
      }
      var s = t.stateNode;
      s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
        In(a, t, l), typeof o != "function" && (ht === null ? ht = /* @__PURE__ */ new Set([this]) : ht.add(this));
        var f = l.stack;
        this.componentDidCatch(l.value, {
          componentStack: f !== null ? f : ""
        });
      });
    }
    function lg(e, a, t, l, o) {
      if (t.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
        if (a = t.alternate, a !== null && Xl(
          a,
          t,
          o,
          !0
        ), t = ea.current, t !== null) {
          switch (t.tag) {
            case 31:
            case 13:
              return ra === null ? ws() : t.alternate === null && fe === 0 && (fe = 3), t.flags &= -257, t.flags |= 65536, t.lanes = o, l === ds ? t.flags |= 16384 : (a = t.updateQueue, a === null ? t.updateQueue = /* @__PURE__ */ new Set([l]) : a.add(l), Vf(e, l, o)), !1;
            case 22:
              return t.flags |= 65536, l === ds ? t.flags |= 16384 : (a = t.updateQueue, a === null ? (a = {
                transitions: null,
                markerInstances: null,
                retryQueue: /* @__PURE__ */ new Set([l])
              }, t.updateQueue = a) : (t = a.retryQueue, t === null ? a.retryQueue = /* @__PURE__ */ new Set([l]) : t.add(l)), Vf(e, l, o)), !1;
          }
          throw Error(S(435, t.tag));
        }
        return Vf(e, l, o), ws(), !1;
      }
      if (F)
        return a = ea.current, a !== null ? ((a.flags & 65536) === 0 && (a.flags |= 256), a.flags |= 65536, a.lanes = o, l !== mi && (e = Error(S(422), { cause: l }), No(fa(e, t)))) : (l !== mi && (a = Error(S(423), {
          cause: l
        }), No(
          fa(a, t)
        )), e = e.current.alternate, e.flags |= 65536, o &= -o, e.lanes |= o, l = fa(l, t), o = Ai(
          e.stateNode,
          l,
          o
        ), Rf(e, o), fe !== 4 && (fe = 2)), !1;
      var u = Error(S(520), { cause: l });
      if (u = fa(u, t), Do === null ? Do = [u] : Do.push(u), fe !== 4 && (fe = 2), a === null) return !0;
      l = fa(l, t), t = a;
      do {
        switch (t.tag) {
          case 3:
            return t.flags |= 65536, e = o & -o, t.lanes |= e, e = Ai(t.stateNode, l, e), Rf(t, e), !1;
          case 1:
            if (a = t.type, u = t.stateNode, (t.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (ht === null || !ht.has(u))))
              return t.flags |= 65536, o &= -o, t.lanes |= o, o = Xp(o), Vp(
                o,
                e,
                t,
                l
              ), Rf(t, o), !1;
        }
        t = t.return;
      } while (t !== null);
      return !1;
    }
    var Ar = Error(S(461)), me = !1;
    function ke(e, a, t, l) {
      a.child = e === null ? up(a, null, t, l) : Xt(
        a,
        e.child,
        t,
        l
      );
    }
    function kn(e, a, t, l, o) {
      t = t.render;
      var u = a.ref;
      if ("ref" in l) {
        var s = {};
        for (var f in l)
          f !== "ref" && (s[f] = l[f]);
      } else s = l;
      return _t(a), l = hr(
        e,
        a,
        t,
        s,
        u,
        o
      ), f = gr(), e !== null && !me ? (Lr(e, a, o), Ka(e, a, o)) : (F && f && fr(a), a.flags |= 1, ke(e, a, l, o), a.child);
    }
    function An(e, a, t, l, o) {
      if (e === null) {
        var u = t.type;
        return typeof u == "function" && !sr(u) && u.defaultProps === void 0 && t.compare === null ? (a.tag = 15, a.type = u, Wp(
          e,
          a,
          u,
          l,
          o
        )) : (e = Xu(
          t.type,
          null,
          l,
          a,
          a.mode,
          o
        ), e.ref = a.ref, e.return = a, a.child = e);
      }
      if (u = e.child, !Mr(e, o)) {
        var s = u.memoizedProps;
        if (t = t.compare, t = t !== null ? t : qo, t(s, l) && e.ref === a.ref)
          return Ka(e, a, o);
      }
      return a.flags |= 1, e = Fa(u, l), e.ref = a.ref, e.return = a, a.child = e;
    }
    function Wp(e, a, t, l, o) {
      if (e !== null) {
        var u = e.memoizedProps;
        if (qo(u, l) && e.ref === a.ref)
          if (me = !1, a.pendingProps = l = u, Mr(e, o))
            (e.flags & 131072) !== 0 && (me = !0);
          else
            return a.lanes = e.lanes, Ka(e, a, o);
      }
      return Mi(
        e,
        a,
        t,
        l,
        o
      );
    }
    function Kp(e, a, t, l) {
      var o = l.children, u = e !== null ? e.memoizedState : null;
      if (e === null && a.stateNode === null && (a.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), l.mode === "hidden") {
        if ((a.flags & 128) !== 0) {
          if (u = u !== null ? u.baseLanes | t : t, e !== null) {
            for (l = a.child = e.child, o = 0; l !== null; )
              o = o | l.lanes | l.childLanes, l = l.sibling;
            l = o & ~u;
          } else l = 0, a.child = null;
          return Mn(
            e,
            a,
            u,
            t,
            l
          );
        }
        if ((t & 536870912) !== 0)
          a.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Vu(
            a,
            u !== null ? u.cachePool : null
          ), u !== null ? gn(a, u) : bi(), ip(a);
        else
          return l = a.lanes = 536870912, Mn(
            e,
            a,
            u !== null ? u.baseLanes | t : t,
            t,
            l
          );
      } else
        u !== null ? (Vu(a, u.cachePool), gn(a, u), ot(a), a.memoizedState = null) : (e !== null && Vu(a, null), bi(), ot(a));
      return ke(e, a, o, t), a.child;
    }
    function xo(e, a) {
      return e !== null && e.tag === 22 || a.stateNode !== null || (a.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), a.sibling;
    }
    function Mn(e, a, t, l, o) {
      var u = dr();
      return u = u === null ? null : { parent: pe._currentValue, pool: u }, a.memoizedState = {
        baseLanes: t,
        cachePool: u
      }, e !== null && Vu(a, null), bi(), ip(a), e !== null && Xl(e, a, l, !0), a.childLanes = o, null;
    }
    function Yu(e, a) {
      return a = gs(
        { mode: a.mode, children: a.children },
        e.mode
      ), a.ref = e.ref, e.child = a, a.return = e, a;
    }
    function Tn(e, a, t) {
      return Xt(a, e.child, null, t), e = Yu(a, a.pendingProps), e.flags |= 2, We(a), a.memoizedState = null, e;
    }
    function og(e, a, t) {
      var l = a.pendingProps, o = (a.flags & 128) !== 0;
      if (a.flags &= -129, e === null) {
        if (F) {
          if (l.mode === "hidden")
            return e = Yu(a, l), a.lanes = 536870912, xo(null, e);
          if (Si(a), (e = ae) ? (e = Nm(
            e,
            ia
          ), e = e !== null && e.data === "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: wt !== null ? { id: wa, overflow: ba } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = Jc(e), t.return = a, a.child = t, Me = a, ae = null)) : e = null, e === null) throw bt(a);
          return a.lanes = 536870912, null;
        }
        return Yu(a, l);
      }
      var u = e.memoizedState;
      if (u !== null) {
        var s = u.dehydrated;
        if (Si(a), o)
          if (a.flags & 256)
            a.flags &= -257, a = Tn(
              e,
              a,
              t
            );
          else if (a.memoizedState !== null)
            a.child = e.child, a.flags |= 128, a = null;
          else throw Error(S(558));
        else if (me || Xl(e, a, t, !1), o = (t & e.childLanes) !== 0, me || o) {
          if (l = Q, l !== null && (s = vc(l, t), s !== 0 && s !== u.retryLane))
            throw u.retryLane = s, Zt(e, s), Ge(l, e, s), Ar;
          ws(), a = Tn(
            e,
            a,
            t
          );
        } else
          e = u.treeContext, ae = da(s.nextSibling), Me = a, F = !0, ct = null, ia = !1, e !== null && ep(a, e), a = Yu(a, l), a.flags |= 4096;
        return a;
      }
      return e = Fa(e.child, {
        mode: l.mode,
        children: l.children
      }), e.ref = a.ref, a.child = e, e.return = a, e;
    }
    function ju(e, a) {
      var t = a.ref;
      if (t === null)
        e !== null && e.ref !== null && (a.flags |= 4194816);
      else {
        if (typeof t != "function" && typeof t != "object")
          throw Error(S(284));
        (e === null || e.ref !== t) && (a.flags |= 4194816);
      }
    }
    function Mi(e, a, t, l, o) {
      return _t(a), t = hr(
        e,
        a,
        t,
        l,
        void 0,
        o
      ), l = gr(), e !== null && !me ? (Lr(e, a, o), Ka(e, a, o)) : (F && l && fr(a), a.flags |= 1, ke(e, a, t, o), a.child);
    }
    function Bn(e, a, t, l, o, u) {
      return _t(a), a.updateQueue = null, t = dp(
        a,
        l,
        t,
        o
      ), rp(e), l = gr(), e !== null && !me ? (Lr(e, a, u), Ka(e, a, u)) : (F && l && fr(a), a.flags |= 1, ke(e, a, t, u), a.child);
    }
    function Dn(e, a, t, l, o) {
      if (_t(a), a.stateNode === null) {
        var u = wl, s = t.contextType;
        typeof s == "object" && s !== null && (u = Te(s)), u = new t(l, u), a.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = ki, a.stateNode = u, u._reactInternals = a, u = a.stateNode, u.props = l, u.state = a.memoizedState, u.refs = {}, cr(a), s = t.contextType, u.context = typeof s == "object" && s !== null ? Te(s) : wl, u.state = a.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (Ef(
          a,
          t,
          s,
          l
        ), u.state = a.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (s = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), s !== u.state && ki.enqueueReplaceState(u, u.state, null), Ao(a, l, u, o), ko(), u.state = a.memoizedState), typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !0;
      } else if (e === null) {
        u = a.stateNode;
        var f = a.memoizedProps, i = Wt(t, f);
        u.props = i;
        var r = u.context, g = t.contextType;
        s = wl, typeof g == "object" && g !== null && (s = Te(g));
        var y = t.getDerivedStateFromProps;
        g = typeof y == "function" || typeof u.getSnapshotBeforeUpdate == "function", f = a.pendingProps !== f, g || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f || r !== s) && vn(
          a,
          u,
          l,
          s
        ), at = !1;
        var n = a.memoizedState;
        u.state = n, Ao(a, l, u, o), ko(), r = a.memoizedState, f || n !== r || at ? (typeof y == "function" && (Ef(
          a,
          t,
          y,
          l
        ), r = a.memoizedState), (i = at || Cn(
          a,
          t,
          i,
          l,
          n,
          r,
          s
        )) ? (g || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (a.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), a.memoizedProps = l, a.memoizedState = r), u.props = l, u.state = r, u.context = s, l = i) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !1);
      } else {
        u = a.stateNode, xi(e, a), s = a.memoizedProps, g = Wt(t, s), u.props = g, y = a.pendingProps, n = u.context, r = t.contextType, i = wl, typeof r == "object" && r !== null && (i = Te(r)), f = t.getDerivedStateFromProps, (r = typeof f == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s !== y || n !== i) && vn(
          a,
          u,
          l,
          i
        ), at = !1, n = a.memoizedState, u.state = n, Ao(a, l, u, o), ko();
        var m = a.memoizedState;
        s !== y || n !== m || at || e !== null && e.dependencies !== null && rs(e.dependencies) ? (typeof f == "function" && (Ef(
          a,
          t,
          f,
          l
        ), m = a.memoizedState), (g = at || Cn(
          a,
          t,
          g,
          l,
          n,
          m,
          i
        ) || e !== null && e.dependencies !== null && rs(e.dependencies)) ? (r || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, m, i), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
          l,
          m,
          i
        )), typeof u.componentDidUpdate == "function" && (a.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (a.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && n === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && n === e.memoizedState || (a.flags |= 1024), a.memoizedProps = l, a.memoizedState = m), u.props = l, u.state = m, u.context = i, l = g) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && n === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && n === e.memoizedState || (a.flags |= 1024), l = !1);
      }
      return u = l, ju(e, a), l = (a.flags & 128) !== 0, u || l ? (u = a.stateNode, t = l && typeof t.getDerivedStateFromError != "function" ? null : u.render(), a.flags |= 1, e !== null && l ? (a.child = Xt(
        a,
        e.child,
        null,
        o
      ), a.child = Xt(
        a,
        null,
        t,
        o
      )) : ke(e, a, t, o), a.memoizedState = u.state, e = a.child) : e = Ka(
        e,
        a,
        o
      ), e;
    }
    function Rn(e, a, t, l) {
      return Gt(), a.flags |= 256, ke(e, a, t, l), a.child;
    }
    var Hf = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    };
    function Uf(e) {
      return { baseLanes: e, cachePool: tp() };
    }
    function qf(e, a, t) {
      return e = e !== null ? e.childLanes & ~t : 0, a && (e |= Ye), e;
    }
    function Yp(e, a, t) {
      var l = a.pendingProps, o = !1, u = (a.flags & 128) !== 0, s;
      if ((s = u) || (s = e !== null && e.memoizedState === null ? !1 : (ie.current & 2) !== 0), s && (o = !0, a.flags &= -129), s = (a.flags & 32) !== 0, a.flags &= -33, e === null) {
        if (F) {
          if (o ? lt(a) : ot(a), (e = ae) ? (e = Nm(
            e,
            ia
          ), e = e !== null && e.data !== "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: wt !== null ? { id: wa, overflow: ba } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = Jc(e), t.return = a, a.child = t, Me = a, ae = null)) : e = null, e === null) throw bt(a);
          return Gi(e) ? a.lanes = 32 : a.lanes = 536870912, null;
        }
        var f = l.children;
        return l = l.fallback, o ? (ot(a), o = a.mode, f = gs(
          { mode: "hidden", children: f },
          o
        ), l = zt(
          l,
          o,
          t,
          null
        ), f.return = a, l.return = a, f.sibling = l, a.child = f, l = a.child, l.memoizedState = Uf(t), l.childLanes = qf(
          e,
          s,
          t
        ), a.memoizedState = Hf, xo(null, l)) : (lt(a), Ti(a, f));
      }
      var i = e.memoizedState;
      if (i !== null && (f = i.dehydrated, f !== null)) {
        if (u)
          a.flags & 256 ? (lt(a), a.flags &= -257, a = zf(
            e,
            a,
            t
          )) : a.memoizedState !== null ? (ot(a), a.child = e.child, a.flags |= 128, a = null) : (ot(a), f = l.fallback, o = a.mode, l = gs(
            { mode: "visible", children: l.children },
            o
          ), f = zt(
            f,
            o,
            t,
            null
          ), f.flags |= 2, l.return = a, f.return = a, l.sibling = f, a.child = l, Xt(
            a,
            e.child,
            null,
            t
          ), l = a.child, l.memoizedState = Uf(t), l.childLanes = qf(
            e,
            s,
            t
          ), a.memoizedState = Hf, a = xo(null, l));
        else if (lt(a), Gi(f)) {
          if (s = f.nextSibling && f.nextSibling.dataset, s) var r = s.dgst;
          s = r, l = Error(S(419)), l.stack = "", l.digest = s, No({ value: l, source: null, stack: null }), a = zf(
            e,
            a,
            t
          );
        } else if (me || Xl(e, a, t, !1), s = (t & e.childLanes) !== 0, me || s) {
          if (s = Q, s !== null && (l = vc(s, t), l !== 0 && l !== i.retryLane))
            throw i.retryLane = l, Zt(e, l), Ge(s, e, l), Ar;
          Fi(f) || ws(), a = zf(
            e,
            a,
            t
          );
        } else
          Fi(f) ? (a.flags |= 192, a.child = e.child, a = null) : (e = i.treeContext, ae = da(
            f.nextSibling
          ), Me = a, F = !0, ct = null, ia = !1, e !== null && ep(a, e), a = Ti(
            a,
            l.children
          ), a.flags |= 4096);
        return a;
      }
      return o ? (ot(a), f = l.fallback, o = a.mode, i = e.child, r = i.sibling, l = Fa(i, {
        mode: "hidden",
        children: l.children
      }), l.subtreeFlags = i.subtreeFlags & 65011712, r !== null ? f = Fa(
        r,
        f
      ) : (f = zt(
        f,
        o,
        t,
        null
      ), f.flags |= 2), f.return = a, l.return = a, l.sibling = f, a.child = l, xo(null, l), l = a.child, f = e.child.memoizedState, f === null ? f = Uf(t) : (o = f.cachePool, o !== null ? (i = pe._currentValue, o = o.parent !== i ? { parent: i, pool: i } : o) : o = tp(), f = {
        baseLanes: f.baseLanes | t,
        cachePool: o
      }), l.memoizedState = f, l.childLanes = qf(
        e,
        s,
        t
      ), a.memoizedState = Hf, xo(e.child, l)) : (lt(a), t = e.child, e = t.sibling, t = Fa(t, {
        mode: "visible",
        children: l.children
      }), t.return = a, t.sibling = null, e !== null && (s = a.deletions, s === null ? (a.deletions = [e], a.flags |= 16) : s.push(e)), a.child = t, a.memoizedState = null, t);
    }
    function Ti(e, a) {
      return a = gs(
        { mode: "visible", children: a },
        e.mode
      ), a.return = e, e.child = a;
    }
    function gs(e, a) {
      return e = Ke(22, e, null, a), e.lanes = 0, e;
    }
    function zf(e, a, t) {
      return Xt(a, e.child, null, t), e = Ti(
        a,
        a.pendingProps.children
      ), e.flags |= 2, a.memoizedState = null, e;
    }
    function On(e, a, t) {
      e.lanes |= a;
      var l = e.alternate;
      l !== null && (l.lanes |= a), gi(e.return, a, t);
    }
    function Nf(e, a, t, l, o, u) {
      var s = e.memoizedState;
      s === null ? e.memoizedState = {
        isBackwards: a,
        rendering: null,
        renderingStartTime: 0,
        last: l,
        tail: t,
        tailMode: o,
        treeForkCount: u
      } : (s.isBackwards = a, s.rendering = null, s.renderingStartTime = 0, s.last = l, s.tail = t, s.tailMode = o, s.treeForkCount = u);
    }
    function jp(e, a, t) {
      var l = a.pendingProps, o = l.revealOrder, u = l.tail;
      l = l.children;
      var s = ie.current, f = (s & 2) !== 0;
      if (f ? (s = s & 1 | 2, a.flags |= 128) : s &= 1, J(ie, s), ke(e, a, l, t), l = F ? zo : 0, !f && e !== null && (e.flags & 128) !== 0)
        e: for (e = a.child; e !== null; ) {
          if (e.tag === 13)
            e.memoizedState !== null && On(e, t, a);
          else if (e.tag === 19)
            On(e, t, a);
          else if (e.child !== null) {
            e.child.return = e, e = e.child;
            continue;
          }
          if (e === a) break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === a)
              break e;
            e = e.return;
          }
          e.sibling.return = e.return, e = e.sibling;
        }
      switch (o) {
        case "forwards":
          for (t = a.child, o = null; t !== null; )
            e = t.alternate, e !== null && cs(e) === null && (o = t), t = t.sibling;
          t = o, t === null ? (o = a.child, a.child = null) : (o = t.sibling, t.sibling = null), Nf(
            a,
            !1,
            o,
            t,
            u,
            l
          );
          break;
        case "backwards":
        case "unstable_legacy-backwards":
          for (t = null, o = a.child, a.child = null; o !== null; ) {
            if (e = o.alternate, e !== null && cs(e) === null) {
              a.child = o;
              break;
            }
            e = o.sibling, o.sibling = t, t = o, o = e;
          }
          Nf(
            a,
            !0,
            t,
            null,
            u,
            l
          );
          break;
        case "together":
          Nf(
            a,
            !1,
            null,
            null,
            void 0,
            l
          );
          break;
        default:
          a.memoizedState = null;
      }
      return a.child;
    }
    function Ka(e, a, t) {
      if (e !== null && (a.dependencies = e.dependencies), Ct |= a.lanes, (t & a.childLanes) === 0)
        if (e !== null) {
          if (Xl(
            e,
            a,
            t,
            !1
          ), (t & a.childLanes) === 0)
            return null;
        } else return null;
      if (e !== null && a.child !== e.child)
        throw Error(S(153));
      if (a.child !== null) {
        for (e = a.child, t = Fa(e, e.pendingProps), a.child = t, t.return = a; e.sibling !== null; )
          e = e.sibling, t = t.sibling = Fa(e, e.pendingProps), t.return = a;
        t.sibling = null;
      }
      return a.child;
    }
    function Mr(e, a) {
      return (e.lanes & a) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && rs(e)));
    }
    function ug(e, a, t) {
      switch (a.tag) {
        case 3:
          ts(a, a.stateNode.containerInfo), tt(a, pe, e.memoizedState.cache), Gt();
          break;
        case 27:
        case 5:
          li(a);
          break;
        case 4:
          ts(a, a.stateNode.containerInfo);
          break;
        case 10:
          tt(
            a,
            a.type,
            a.memoizedProps.value
          );
          break;
        case 31:
          if (a.memoizedState !== null)
            return a.flags |= 128, Si(a), null;
          break;
        case 13:
          var l = a.memoizedState;
          if (l !== null)
            return l.dehydrated !== null ? (lt(a), a.flags |= 128, null) : (t & a.child.childLanes) !== 0 ? Yp(e, a, t) : (lt(a), e = Ka(
              e,
              a,
              t
            ), e !== null ? e.sibling : null);
          lt(a);
          break;
        case 19:
          var o = (e.flags & 128) !== 0;
          if (l = (t & a.childLanes) !== 0, l || (Xl(
            e,
            a,
            t,
            !1
          ), l = (t & a.childLanes) !== 0), o) {
            if (l)
              return jp(
                e,
                a,
                t
              );
            a.flags |= 128;
          }
          if (o = a.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), J(ie, ie.current), l) break;
          return null;
        case 22:
          return a.lanes = 0, Kp(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          tt(a, pe, e.memoizedState.cache);
      }
      return Ka(e, a, t);
    }
    function Zp(e, a, t) {
      if (e !== null)
        if (e.memoizedProps !== a.pendingProps)
          me = !0;
        else {
          if (!Mr(e, t) && (a.flags & 128) === 0)
            return me = !1, ug(
              e,
              a,
              t
            );
          me = (e.flags & 131072) !== 0;
        }
      else
        me = !1, F && (a.flags & 1048576) !== 0 && $c(a, zo, a.index);
      switch (a.lanes = 0, a.tag) {
        case 16:
          e: {
            var l = a.pendingProps;
            if (e = Ht(a.elementType), a.type = e, typeof e == "function")
              sr(e) ? (l = Wt(e, l), a.tag = 1, a = Dn(
                null,
                a,
                e,
                l,
                t
              )) : (a.tag = 0, a = Mi(
                null,
                a,
                e,
                l,
                t
              ));
            else {
              if (e != null) {
                var o = e.$$typeof;
                if (o === Wi) {
                  a.tag = 11, a = kn(
                    null,
                    a,
                    e,
                    l,
                    t
                  );
                  break e;
                } else if (o === Ki) {
                  a.tag = 14, a = An(
                    null,
                    a,
                    e,
                    l,
                    t
                  );
                  break e;
                }
              }
              throw a = ai(e) || e, Error(S(306, a, ""));
            }
          }
          return a;
        case 0:
          return Mi(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 1:
          return l = a.type, o = Wt(
            l,
            a.pendingProps
          ), Dn(
            e,
            a,
            l,
            o,
            t
          );
        case 3:
          e: {
            if (ts(
              a,
              a.stateNode.containerInfo
            ), e === null) throw Error(S(387));
            l = a.pendingProps;
            var u = a.memoizedState;
            o = u.element, xi(e, a), Ao(a, l, null, t);
            var s = a.memoizedState;
            if (l = s.cache, tt(a, pe, l), l !== u.cache && Li(
              a,
              [pe],
              t,
              !0
            ), ko(), l = s.element, u.isDehydrated)
              if (u = {
                element: l,
                isDehydrated: !1,
                cache: s.cache
              }, a.updateQueue.baseState = u, a.memoizedState = u, a.flags & 256) {
                a = Rn(
                  e,
                  a,
                  l,
                  t
                );
                break e;
              } else if (l !== o) {
                o = fa(
                  Error(S(424)),
                  a
                ), No(o), a = Rn(
                  e,
                  a,
                  l,
                  t
                );
                break e;
              } else
                for (e = a.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, ae = da(e.firstChild), Me = a, F = !0, ct = null, ia = !0, t = up(
                  a,
                  null,
                  l,
                  t
                ), a.child = t; t; )
                  t.flags = t.flags & -3 | 4096, t = t.sibling;
            else {
              if (Gt(), l === o) {
                a = Ka(
                  e,
                  a,
                  t
                );
                break e;
              }
              ke(e, a, l, t);
            }
            a = a.child;
          }
          return a;
        case 26:
          return ju(e, a), e === null ? (t = ac(
            a.type,
            null,
            a.pendingProps,
            null
          )) ? a.memoizedState = t : F || (t = a.type, e = a.pendingProps, l = vs(
            nt.current
          ).createElement(t), l[Ae] = a, l[_e] = e, Be(l, t, e), Ce(l), a.stateNode = l) : a.memoizedState = ac(
            a.type,
            e.memoizedProps,
            a.pendingProps,
            e.memoizedState
          ), null;
        case 27:
          return li(a), e === null && F && (l = a.stateNode = Pm(
            a.type,
            a.pendingProps,
            nt.current
          ), Me = a, ia = !0, o = ae, It(a.type) ? (_i = o, ae = da(l.firstChild)) : ae = o), ke(
            e,
            a,
            a.pendingProps.children,
            t
          ), ju(e, a), e === null && (a.flags |= 4194304), a.child;
        case 5:
          return e === null && F && ((o = l = ae) && (l = Og(
            l,
            a.type,
            a.pendingProps,
            ia
          ), l !== null ? (a.stateNode = l, Me = a, ae = da(l.firstChild), ia = !1, o = !0) : o = !1), o || bt(a)), li(a), o = a.type, u = a.pendingProps, s = e !== null ? e.memoizedProps : null, l = u.children, Ni(o, u) ? l = null : s !== null && Ni(o, s) && (a.flags |= 32), a.memoizedState !== null && (o = hr(
            e,
            a,
            Z0,
            null,
            null,
            t
          ), Vo._currentValue = o), ju(e, a), ke(e, a, l, t), a.child;
        case 6:
          return e === null && F && ((e = t = ae) && (t = Eg(
            t,
            a.pendingProps,
            ia
          ), t !== null ? (a.stateNode = t, Me = a, ae = null, e = !0) : e = !1), e || bt(a)), null;
        case 13:
          return Yp(e, a, t);
        case 4:
          return ts(
            a,
            a.stateNode.containerInfo
          ), l = a.pendingProps, e === null ? a.child = Xt(
            a,
            null,
            l,
            t
          ) : ke(e, a, l, t), a.child;
        case 11:
          return kn(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 7:
          return ke(
            e,
            a,
            a.pendingProps,
            t
          ), a.child;
        case 8:
          return ke(
            e,
            a,
            a.pendingProps.children,
            t
          ), a.child;
        case 12:
          return ke(
            e,
            a,
            a.pendingProps.children,
            t
          ), a.child;
        case 10:
          return l = a.pendingProps, tt(a, a.type, l.value), ke(e, a, l.children, t), a.child;
        case 9:
          return o = a.type._context, l = a.pendingProps.children, _t(a), o = Te(o), l = l(o), a.flags |= 1, ke(e, a, l, t), a.child;
        case 14:
          return An(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 15:
          return Wp(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 19:
          return jp(e, a, t);
        case 31:
          return og(e, a, t);
        case 22:
          return Kp(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          return _t(a), l = Te(pe), e === null ? (o = dr(), o === null && (o = Q, u = rr(), o.pooledCache = u, u.refCount++, u !== null && (o.pooledCacheLanes |= t), o = u), a.memoizedState = { parent: l, cache: o }, cr(a), tt(a, pe, o)) : ((e.lanes & t) !== 0 && (xi(e, a), Ao(a, null, null, t), ko()), o = e.memoizedState, u = a.memoizedState, o.parent !== l ? (o = { parent: l, cache: l }, a.memoizedState = o, a.lanes === 0 && (a.memoizedState = a.updateQueue.baseState = o), tt(a, pe, l)) : (l = u.cache, tt(a, pe, l), l !== o.cache && Li(
            a,
            [pe],
            t,
            !0
          ))), ke(
            e,
            a,
            a.pendingProps.children,
            t
          ), a.child;
        case 29:
          throw a.pendingProps;
      }
      throw Error(S(156, a.tag));
    }
    function Ra(e) {
      e.flags |= 4;
    }
    function Pf(e, a, t, l, o) {
      if ((a = (e.mode & 32) !== 0) && (a = !1), a) {
        if (e.flags |= 16777216, (o & 335544128) === o)
          if (e.stateNode.complete) e.flags |= 8192;
          else if (wm()) e.flags |= 8192;
          else
            throw Pt = ds, nr;
      } else e.flags &= -16777217;
    }
    function En(e, a) {
      if (a.type !== "stylesheet" || (a.state.loading & 4) !== 0)
        e.flags &= -16777217;
      else if (e.flags |= 16777216, !_m(a))
        if (wm()) e.flags |= 8192;
        else
          throw Pt = ds, nr;
    }
    function Ou(e, a) {
      a !== null && (e.flags |= 4), e.flags & 16384 && (a = e.tag !== 22 ? bc() : 536870912, e.lanes |= a, ql |= a);
    }
    function co(e, a) {
      if (!F)
        switch (e.tailMode) {
          case "hidden":
            a = e.tail;
            for (var t = null; a !== null; )
              a.alternate !== null && (t = a), a = a.sibling;
            t === null ? e.tail = null : t.sibling = null;
            break;
          case "collapsed":
            t = e.tail;
            for (var l = null; t !== null; )
              t.alternate !== null && (l = t), t = t.sibling;
            l === null ? a || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null;
        }
    }
    function ee(e) {
      var a = e.alternate !== null && e.alternate.child === e.child, t = 0, l = 0;
      if (a)
        for (var o = e.child; o !== null; )
          t |= o.lanes | o.childLanes, l |= o.subtreeFlags & 65011712, l |= o.flags & 65011712, o.return = e, o = o.sibling;
      else
        for (o = e.child; o !== null; )
          t |= o.lanes | o.childLanes, l |= o.subtreeFlags, l |= o.flags, o.return = e, o = o.sibling;
      return e.subtreeFlags |= l, e.childLanes = t, a;
    }
    function sg(e, a, t) {
      var l = a.pendingProps;
      switch (ir(a), a.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return ee(a), null;
        case 1:
          return ee(a), null;
        case 3:
          return t = a.stateNode, l = null, e !== null && (l = e.memoizedState.cache), a.memoizedState.cache !== l && (a.flags |= 2048), Ga(pe), Dl(), t.pendingContext && (t.context = t.pendingContext, t.pendingContext = null), (e === null || e.child === null) && (il(a) ? Ra(a) : e === null || e.memoizedState.isDehydrated && (a.flags & 256) === 0 || (a.flags |= 1024, Df())), ee(a), null;
        case 26:
          var o = a.type, u = a.memoizedState;
          return e === null ? (Ra(a), u !== null ? (ee(a), En(a, u)) : (ee(a), Pf(
            a,
            o,
            null,
            l,
            t
          ))) : u ? u !== e.memoizedState ? (Ra(a), ee(a), En(a, u)) : (ee(a), a.flags &= -16777217) : (e = e.memoizedProps, e !== l && Ra(a), ee(a), Pf(
            a,
            o,
            e,
            l,
            t
          )), null;
        case 27:
          if (ls(a), t = nt.current, o = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && Ra(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(S(166));
              return ee(a), null;
            }
            e = Ca.current, il(a) ? rn(a, e) : (e = Pm(o, l, t), a.stateNode = e, Ra(a));
          }
          return ee(a), null;
        case 5:
          if (ls(a), o = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && Ra(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(S(166));
              return ee(a), null;
            }
            if (u = Ca.current, il(a))
              rn(a, u);
            else {
              var s = vs(
                nt.current
              );
              switch (u) {
                case 1:
                  u = s.createElementNS(
                    "http://www.w3.org/2000/svg",
                    o
                  );
                  break;
                case 2:
                  u = s.createElementNS(
                    "http://www.w3.org/1998/Math/MathML",
                    o
                  );
                  break;
                default:
                  switch (o) {
                    case "svg":
                      u = s.createElementNS(
                        "http://www.w3.org/2000/svg",
                        o
                      );
                      break;
                    case "math":
                      u = s.createElementNS(
                        "http://www.w3.org/1998/Math/MathML",
                        o
                      );
                      break;
                    case "script":
                      u = s.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                        u.firstChild
                      );
                      break;
                    case "select":
                      u = typeof l.is == "string" ? s.createElement("select", {
                        is: l.is
                      }) : s.createElement("select"), l.multiple ? u.multiple = !0 : l.size && (u.size = l.size);
                      break;
                    default:
                      u = typeof l.is == "string" ? s.createElement(o, { is: l.is }) : s.createElement(o);
                  }
              }
              u[Ae] = a, u[_e] = l;
              e: for (s = a.child; s !== null; ) {
                if (s.tag === 5 || s.tag === 6)
                  u.appendChild(s.stateNode);
                else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                  s.child.return = s, s = s.child;
                  continue;
                }
                if (s === a) break e;
                for (; s.sibling === null; ) {
                  if (s.return === null || s.return === a)
                    break e;
                  s = s.return;
                }
                s.sibling.return = s.return, s = s.sibling;
              }
              a.stateNode = u;
              e: switch (Be(u, o, l), o) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  l = !!l.autoFocus;
                  break e;
                case "img":
                  l = !0;
                  break e;
                default:
                  l = !1;
              }
              l && Ra(a);
            }
          }
          return ee(a), Pf(
            a,
            a.type,
            e === null ? null : e.memoizedProps,
            a.pendingProps,
            t
          ), null;
        case 6:
          if (e && a.stateNode != null)
            e.memoizedProps !== l && Ra(a);
          else {
            if (typeof l != "string" && a.stateNode === null)
              throw Error(S(166));
            if (e = nt.current, il(a)) {
              if (e = a.stateNode, t = a.memoizedProps, l = null, o = Me, o !== null)
                switch (o.tag) {
                  case 27:
                  case 5:
                    l = o.memoizedProps;
                }
              e[Ae] = a, e = !!(e.nodeValue === t || l !== null && l.suppressHydrationWarning === !0 || Um(e.nodeValue, t)), e || bt(a, !0);
            } else
              e = vs(e).createTextNode(
                l
              ), e[Ae] = a, a.stateNode = e;
          }
          return ee(a), null;
        case 31:
          if (t = a.memoizedState, e === null || e.memoizedState !== null) {
            if (l = il(a), t !== null) {
              if (e === null) {
                if (!l) throw Error(S(318));
                if (e = a.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(S(557));
                e[Ae] = a;
              } else
                Gt(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              ee(a), e = !1;
            } else
              t = Df(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = t), e = !0;
            if (!e)
              return a.flags & 256 ? (We(a), a) : (We(a), null);
            if ((a.flags & 128) !== 0)
              throw Error(S(558));
          }
          return ee(a), null;
        case 13:
          if (l = a.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (o = il(a), l !== null && l.dehydrated !== null) {
              if (e === null) {
                if (!o) throw Error(S(318));
                if (o = a.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(S(317));
                o[Ae] = a;
              } else
                Gt(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              ee(a), o = !1;
            } else
              o = Df(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), o = !0;
            if (!o)
              return a.flags & 256 ? (We(a), a) : (We(a), null);
          }
          return We(a), (a.flags & 128) !== 0 ? (a.lanes = t, a) : (t = l !== null, e = e !== null && e.memoizedState !== null, t && (l = a.child, o = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (o = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== o && (l.flags |= 2048)), t !== e && t && (a.child.flags |= 8192), Ou(a, a.updateQueue), ee(a), null);
        case 4:
          return Dl(), e === null && Hr(a.stateNode.containerInfo), ee(a), null;
        case 10:
          return Ga(a.type), ee(a), null;
        case 19:
          if (ve(ie), l = a.memoizedState, l === null) return ee(a), null;
          if (o = (a.flags & 128) !== 0, u = l.rendering, u === null)
            if (o) co(l, !1);
            else {
              if (fe !== 0 || e !== null && (e.flags & 128) !== 0)
                for (e = a.child; e !== null; ) {
                  if (u = cs(e), u !== null) {
                    for (a.flags |= 128, co(l, !1), e = u.updateQueue, a.updateQueue = e, Ou(a, e), a.subtreeFlags = 0, e = t, t = a.child; t !== null; )
                      Qc(t, e), t = t.sibling;
                    return J(
                      ie,
                      ie.current & 1 | 2
                    ), F && Ua(a, l.treeForkCount), a.child;
                  }
                  e = e.sibling;
                }
              l.tail !== null && je() > ys && (a.flags |= 128, o = !0, co(l, !1), a.lanes = 4194304);
            }
          else {
            if (!o)
              if (e = cs(u), e !== null) {
                if (a.flags |= 128, o = !0, e = e.updateQueue, a.updateQueue = e, Ou(a, e), co(l, !0), l.tail === null && l.tailMode === "hidden" && !u.alternate && !F)
                  return ee(a), null;
              } else
                2 * je() - l.renderingStartTime > ys && t !== 536870912 && (a.flags |= 128, o = !0, co(l, !1), a.lanes = 4194304);
            l.isBackwards ? (u.sibling = a.child, a.child = u) : (e = l.last, e !== null ? e.sibling = u : a.child = u, l.last = u);
          }
          return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = je(), e.sibling = null, t = ie.current, J(
            ie,
            o ? t & 1 | 2 : t & 1
          ), F && Ua(a, l.treeForkCount), e) : (ee(a), null);
        case 22:
        case 23:
          return We(a), pr(), l = a.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (a.flags |= 8192) : l && (a.flags |= 8192), l ? (t & 536870912) !== 0 && (a.flags & 128) === 0 && (ee(a), a.subtreeFlags & 6 && (a.flags |= 8192)) : ee(a), t = a.updateQueue, t !== null && Ou(a, t.retryQueue), t = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), l = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (l = a.memoizedState.cachePool.pool), l !== t && (a.flags |= 2048), e !== null && ve(Nt), null;
        case 24:
          return t = null, e !== null && (t = e.memoizedState.cache), a.memoizedState.cache !== t && (a.flags |= 2048), Ga(pe), ee(a), null;
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(S(156, a.tag));
    }
    function fg(e, a) {
      switch (ir(a), a.tag) {
        case 1:
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 3:
          return Ga(pe), Dl(), e = a.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (a.flags = e & -65537 | 128, a) : null;
        case 26:
        case 27:
        case 5:
          return ls(a), null;
        case 31:
          if (a.memoizedState !== null) {
            if (We(a), a.alternate === null)
              throw Error(S(340));
            Gt();
          }
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 13:
          if (We(a), e = a.memoizedState, e !== null && e.dehydrated !== null) {
            if (a.alternate === null)
              throw Error(S(340));
            Gt();
          }
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 19:
          return ve(ie), null;
        case 4:
          return Dl(), null;
        case 10:
          return Ga(a.type), null;
        case 22:
        case 23:
          return We(a), pr(), e !== null && ve(Nt), e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 24:
          return Ga(pe), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Qp(e, a) {
      switch (ir(a), a.tag) {
        case 3:
          Ga(pe), Dl();
          break;
        case 26:
        case 27:
        case 5:
          ls(a);
          break;
        case 4:
          Dl();
          break;
        case 31:
          a.memoizedState !== null && We(a);
          break;
        case 13:
          We(a);
          break;
        case 19:
          ve(ie);
          break;
        case 10:
          Ga(a.type);
          break;
        case 22:
        case 23:
          We(a), pr(), e !== null && ve(Nt);
          break;
        case 24:
          Ga(pe);
      }
    }
    function tu(e, a) {
      try {
        var t = a.updateQueue, l = t !== null ? t.lastEffect : null;
        if (l !== null) {
          var o = l.next;
          t = o;
          do {
            if ((t.tag & e) === e) {
              l = void 0;
              var u = t.create, s = t.inst;
              l = u(), s.destroy = l;
            }
            t = t.next;
          } while (t !== o);
        }
      } catch (f) {
        Y(a, a.return, f);
      }
    }
    function St(e, a, t) {
      try {
        var l = a.updateQueue, o = l !== null ? l.lastEffect : null;
        if (o !== null) {
          var u = o.next;
          l = u;
          do {
            if ((l.tag & e) === e) {
              var s = l.inst, f = s.destroy;
              if (f !== void 0) {
                s.destroy = void 0, o = a;
                var i = t, r = f;
                try {
                  r();
                } catch (g) {
                  Y(
                    o,
                    i,
                    g
                  );
                }
              }
            }
            l = l.next;
          } while (l !== u);
        }
      } catch (g) {
        Y(a, a.return, g);
      }
    }
    function Jp(e) {
      var a = e.updateQueue;
      if (a !== null) {
        var t = e.stateNode;
        try {
          fp(a, t);
        } catch (l) {
          Y(e, e.return, l);
        }
      }
    }
    function $p(e, a, t) {
      t.props = Wt(
        e.type,
        e.memoizedProps
      ), t.state = e.memoizedState;
      try {
        t.componentWillUnmount();
      } catch (l) {
        Y(e, a, l);
      }
    }
    function To(e, a) {
      try {
        var t = e.ref;
        if (t !== null) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              var l = e.stateNode;
              break;
            case 30:
              l = e.stateNode;
              break;
            default:
              l = e.stateNode;
          }
          typeof t == "function" ? e.refCleanup = t(l) : t.current = l;
        }
      } catch (o) {
        Y(e, a, o);
      }
    }
    function Sa(e, a) {
      var t = e.ref, l = e.refCleanup;
      if (t !== null)
        if (typeof l == "function")
          try {
            l();
          } catch (o) {
            Y(e, a, o);
          } finally {
            e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
          }
        else if (typeof t == "function")
          try {
            t(null);
          } catch (o) {
            Y(e, a, o);
          }
        else t.current = null;
    }
    function em(e) {
      var a = e.type, t = e.memoizedProps, l = e.stateNode;
      try {
        e: switch (a) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            t.autoFocus && l.focus();
            break e;
          case "img":
            t.src ? l.src = t.src : t.srcSet && (l.srcset = t.srcSet);
        }
      } catch (o) {
        Y(e, e.return, o);
      }
    }
    function Ff(e, a, t) {
      try {
        var l = e.stateNode;
        Ag(l, e.type, t, a), l[_e] = a;
      } catch (o) {
        Y(e, e.return, o);
      }
    }
    function am(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && It(e.type) || e.tag === 4;
    }
    function Gf(e) {
      e: for (; ; ) {
        for (; e.sibling === null; ) {
          if (e.return === null || am(e.return)) return null;
          e = e.return;
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
          if (e.tag === 27 && It(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
          e.child.return = e, e = e.child;
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function Bi(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? (t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t).insertBefore(e, a) : (a = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.appendChild(e), t = t._reactRootContainer, t != null || a.onclick !== null || (a.onclick = Na));
      else if (l !== 4 && (l === 27 && It(e.type) && (t = e.stateNode, a = null), e = e.child, e !== null))
        for (Bi(e, a, t), e = e.sibling; e !== null; )
          Bi(e, a, t), e = e.sibling;
    }
    function Ls(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? t.insertBefore(e, a) : t.appendChild(e);
      else if (l !== 4 && (l === 27 && It(e.type) && (t = e.stateNode), e = e.child, e !== null))
        for (Ls(e, a, t), e = e.sibling; e !== null; )
          Ls(e, a, t), e = e.sibling;
    }
    function tm(e) {
      var a = e.stateNode, t = e.memoizedProps;
      try {
        for (var l = e.type, o = a.attributes; o.length; )
          a.removeAttributeNode(o[0]);
        Be(a, l, t), a[Ae] = e, a[_e] = t;
      } catch (u) {
        Y(e, e.return, u);
      }
    }
    var qa = !1, ce = !1, _f = !1, Hn = typeof WeakSet == "function" ? WeakSet : Set, Se = null;
    function ig(e, a) {
      if (e = e.containerInfo, qi = Ms, e = _c(e), lr(e)) {
        if ("selectionStart" in e)
          var t = {
            start: e.selectionStart,
            end: e.selectionEnd
          };
        else
          e: {
            t = (t = e.ownerDocument) && t.defaultView || window;
            var l = t.getSelection && t.getSelection();
            if (l && l.rangeCount !== 0) {
              t = l.anchorNode;
              var o = l.anchorOffset, u = l.focusNode;
              l = l.focusOffset;
              try {
                t.nodeType, u.nodeType;
              } catch {
                t = null;
                break e;
              }
              var s = 0, f = -1, i = -1, r = 0, g = 0, y = e, n = null;
              a: for (; ; ) {
                for (var m; y !== t || o !== 0 && y.nodeType !== 3 || (f = s + o), y !== u || l !== 0 && y.nodeType !== 3 || (i = s + l), y.nodeType === 3 && (s += y.nodeValue.length), (m = y.firstChild) !== null; )
                  n = y, y = m;
                for (; ; ) {
                  if (y === e) break a;
                  if (n === t && ++r === o && (f = s), n === u && ++g === l && (i = s), (m = y.nextSibling) !== null) break;
                  y = n, n = y.parentNode;
                }
                y = m;
              }
              t = f === -1 || i === -1 ? null : { start: f, end: i };
            } else t = null;
          }
        t = t || { start: 0, end: 0 };
      } else t = null;
      for (zi = { focusedElem: e, selectionRange: t }, Ms = !1, Se = a; Se !== null; )
        if (a = Se, e = a.child, (a.subtreeFlags & 1028) !== 0 && e !== null)
          e.return = a, Se = e;
        else
          for (; Se !== null; ) {
            switch (a = Se, u = a.alternate, e = a.flags, a.tag) {
              case 0:
                if ((e & 4) !== 0 && (e = a.updateQueue, e = e !== null ? e.events : null, e !== null))
                  for (t = 0; t < e.length; t++)
                    o = e[t], o.ref.impl = o.nextImpl;
                break;
              case 11:
              case 15:
                break;
              case 1:
                if ((e & 1024) !== 0 && u !== null) {
                  e = void 0, t = a, o = u.memoizedProps, u = u.memoizedState, l = t.stateNode;
                  try {
                    var b = Wt(
                      t.type,
                      o
                    );
                    e = l.getSnapshotBeforeUpdate(
                      b,
                      u
                    ), l.__reactInternalSnapshotBeforeUpdate = e;
                  } catch (C) {
                    Y(
                      t,
                      t.return,
                      C
                    );
                  }
                }
                break;
              case 3:
                if ((e & 1024) !== 0) {
                  if (e = a.stateNode.containerInfo, t = e.nodeType, t === 9)
                    Pi(e);
                  else if (t === 1)
                    switch (e.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        Pi(e);
                        break;
                      default:
                        e.textContent = "";
                    }
                }
                break;
              case 5:
              case 26:
              case 27:
              case 6:
              case 4:
              case 17:
                break;
              default:
                if ((e & 1024) !== 0) throw Error(S(163));
            }
            if (e = a.sibling, e !== null) {
              e.return = a.return, Se = e;
              break;
            }
            Se = a.return;
          }
    }
    function lm(e, a, t) {
      var l = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          Ea(e, t), l & 4 && tu(5, t);
          break;
        case 1:
          if (Ea(e, t), l & 4)
            if (e = t.stateNode, a === null)
              try {
                e.componentDidMount();
              } catch (s) {
                Y(t, t.return, s);
              }
            else {
              var o = Wt(
                t.type,
                a.memoizedProps
              );
              a = a.memoizedState;
              try {
                e.componentDidUpdate(
                  o,
                  a,
                  e.__reactInternalSnapshotBeforeUpdate
                );
              } catch (s) {
                Y(
                  t,
                  t.return,
                  s
                );
              }
            }
          l & 64 && Jp(t), l & 512 && To(t, t.return);
          break;
        case 3:
          if (Ea(e, t), l & 64 && (e = t.updateQueue, e !== null)) {
            if (a = null, t.child !== null)
              switch (t.child.tag) {
                case 27:
                case 5:
                  a = t.child.stateNode;
                  break;
                case 1:
                  a = t.child.stateNode;
              }
            try {
              fp(e, a);
            } catch (s) {
              Y(t, t.return, s);
            }
          }
          break;
        case 27:
          a === null && l & 4 && tm(t);
        case 26:
        case 5:
          Ea(e, t), a === null && l & 4 && em(t), l & 512 && To(t, t.return);
          break;
        case 12:
          Ea(e, t);
          break;
        case 31:
          Ea(e, t), l & 4 && sm(e, t);
          break;
        case 13:
          Ea(e, t), l & 4 && fm(e, t), l & 64 && (e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null && (t = Lg.bind(
            null,
            t
          ), Hg(e, t))));
          break;
        case 22:
          if (l = t.memoizedState !== null || qa, !l) {
            a = a !== null && a.memoizedState !== null || ce, o = qa;
            var u = ce;
            qa = l, (ce = a) && !u ? Ha(
              e,
              t,
              (t.subtreeFlags & 8772) !== 0
            ) : Ea(e, t), qa = o, ce = u;
          }
          break;
        case 30:
          break;
        default:
          Ea(e, t);
      }
    }
    function om(e) {
      var a = e.alternate;
      a !== null && (e.alternate = null, om(a)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (a = e.stateNode, a !== null && Qi(a)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
    }
    var oe = null, Pe = !1;
    function Oa(e, a, t) {
      for (t = t.child; t !== null; )
        um(e, a, t), t = t.sibling;
    }
    function um(e, a, t) {
      if (Ze && typeof Ze.onCommitFiberUnmount == "function")
        try {
          Ze.onCommitFiberUnmount(jo, t);
        } catch {
        }
      switch (t.tag) {
        case 26:
          ce || Sa(t, a), Oa(
            e,
            a,
            t
          ), t.memoizedState ? t.memoizedState.count-- : t.stateNode && (t = t.stateNode, t.parentNode.removeChild(t));
          break;
        case 27:
          ce || Sa(t, a);
          var l = oe, o = Pe;
          It(t.type) && (oe = t.stateNode, Pe = !1), Oa(
            e,
            a,
            t
          ), Oo(t.stateNode), oe = l, Pe = o;
          break;
        case 5:
          ce || Sa(t, a);
        case 6:
          if (l = oe, o = Pe, oe = null, Oa(
            e,
            a,
            t
          ), oe = l, Pe = o, oe !== null)
            if (Pe)
              try {
                (oe.nodeType === 9 ? oe.body : oe.nodeName === "HTML" ? oe.ownerDocument.body : oe).removeChild(t.stateNode);
              } catch (u) {
                Y(
                  t,
                  a,
                  u
                );
              }
            else
              try {
                oe.removeChild(t.stateNode);
              } catch (u) {
                Y(
                  t,
                  a,
                  u
                );
              }
          break;
        case 18:
          oe !== null && (Pe ? (e = oe, Zn(
            e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
            t.stateNode
          ), Fl(e)) : Zn(oe, t.stateNode));
          break;
        case 4:
          l = oe, o = Pe, oe = t.stateNode.containerInfo, Pe = !0, Oa(
            e,
            a,
            t
          ), oe = l, Pe = o;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          St(2, t, a), ce || St(4, t, a), Oa(
            e,
            a,
            t
          );
          break;
        case 1:
          ce || (Sa(t, a), l = t.stateNode, typeof l.componentWillUnmount == "function" && $p(
            t,
            a,
            l
          )), Oa(
            e,
            a,
            t
          );
          break;
        case 21:
          Oa(
            e,
            a,
            t
          );
          break;
        case 22:
          ce = (l = ce) || t.memoizedState !== null, Oa(
            e,
            a,
            t
          ), ce = l;
          break;
        default:
          Oa(
            e,
            a,
            t
          );
      }
    }
    function sm(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null))) {
        e = e.dehydrated;
        try {
          Fl(e);
        } catch (t) {
          Y(a, a.return, t);
        }
      }
    }
    function fm(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
        try {
          Fl(e);
        } catch (t) {
          Y(a, a.return, t);
        }
    }
    function rg(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var a = e.stateNode;
          return a === null && (a = e.stateNode = new Hn()), a;
        case 22:
          return e = e.stateNode, a = e._retryCache, a === null && (a = e._retryCache = new Hn()), a;
        default:
          throw Error(S(435, e.tag));
      }
    }
    function Eu(e, a) {
      var t = rg(e);
      a.forEach(function(l) {
        if (!t.has(l)) {
          t.add(l);
          var o = yg.bind(null, e, l);
          l.then(o, o);
        }
      });
    }
    function ze(e, a) {
      var t = a.deletions;
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var o = t[l], u = e, s = a, f = s;
          e: for (; f !== null; ) {
            switch (f.tag) {
              case 27:
                if (It(f.type)) {
                  oe = f.stateNode, Pe = !1;
                  break e;
                }
                break;
              case 5:
                oe = f.stateNode, Pe = !1;
                break e;
              case 3:
              case 4:
                oe = f.stateNode.containerInfo, Pe = !0;
                break e;
            }
            f = f.return;
          }
          if (oe === null) throw Error(S(160));
          um(u, s, o), oe = null, Pe = !1, u = o.alternate, u !== null && (u.return = null), o.return = null;
        }
      if (a.subtreeFlags & 13886)
        for (a = a.child; a !== null; )
          im(a, e), a = a.sibling;
    }
    var pa = null;
    function im(e, a) {
      var t = e.alternate, l = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ze(a, e), Ne(e), l & 4 && (St(3, e, e.return), tu(3, e), St(5, e, e.return));
          break;
        case 1:
          ze(a, e), Ne(e), l & 512 && (ce || t === null || Sa(t, t.return)), l & 64 && qa && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (t = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = t === null ? l : t.concat(l))));
          break;
        case 26:
          var o = pa;
          if (ze(a, e), Ne(e), l & 512 && (ce || t === null || Sa(t, t.return)), l & 4) {
            var u = t !== null ? t.memoizedState : null;
            if (l = e.memoizedState, t === null)
              if (l === null)
                if (e.stateNode === null) {
                  e: {
                    l = e.type, t = e.memoizedProps, o = o.ownerDocument || o;
                    a: switch (l) {
                      case "title":
                        u = o.getElementsByTagName("title")[0], (!u || u[Jo] || u[Ae] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = o.createElement(l), o.head.insertBefore(
                          u,
                          o.querySelector("head > title")
                        )), Be(u, l, t), u[Ae] = e, Ce(u), l = u;
                        break e;
                      case "link":
                        var s = lc(
                          "link",
                          "href",
                          o
                        ).get(l + (t.href || ""));
                        if (s) {
                          for (var f = 0; f < s.length; f++)
                            if (u = s[f], u.getAttribute("href") === (t.href == null || t.href === "" ? null : t.href) && u.getAttribute("rel") === (t.rel == null ? null : t.rel) && u.getAttribute("title") === (t.title == null ? null : t.title) && u.getAttribute("crossorigin") === (t.crossOrigin == null ? null : t.crossOrigin)) {
                              s.splice(f, 1);
                              break a;
                            }
                        }
                        u = o.createElement(l), Be(u, l, t), o.head.appendChild(u);
                        break;
                      case "meta":
                        if (s = lc(
                          "meta",
                          "content",
                          o
                        ).get(l + (t.content || ""))) {
                          for (f = 0; f < s.length; f++)
                            if (u = s[f], u.getAttribute("content") === (t.content == null ? null : "" + t.content) && u.getAttribute("name") === (t.name == null ? null : t.name) && u.getAttribute("property") === (t.property == null ? null : t.property) && u.getAttribute("http-equiv") === (t.httpEquiv == null ? null : t.httpEquiv) && u.getAttribute("charset") === (t.charSet == null ? null : t.charSet)) {
                              s.splice(f, 1);
                              break a;
                            }
                        }
                        u = o.createElement(l), Be(u, l, t), o.head.appendChild(u);
                        break;
                      default:
                        throw Error(S(468, l));
                    }
                    u[Ae] = e, Ce(u), l = u;
                  }
                  e.stateNode = l;
                } else
                  oc(
                    o,
                    e.type,
                    e.stateNode
                  );
              else
                e.stateNode = tc(
                  o,
                  l,
                  e.memoizedProps
                );
            else
              u !== l ? (u === null ? t.stateNode !== null && (t = t.stateNode, t.parentNode.removeChild(t)) : u.count--, l === null ? oc(
                o,
                e.type,
                e.stateNode
              ) : tc(
                o,
                l,
                e.memoizedProps
              )) : l === null && e.stateNode !== null && Ff(
                e,
                e.memoizedProps,
                t.memoizedProps
              );
          }
          break;
        case 27:
          ze(a, e), Ne(e), l & 512 && (ce || t === null || Sa(t, t.return)), t !== null && l & 4 && Ff(
            e,
            e.memoizedProps,
            t.memoizedProps
          );
          break;
        case 5:
          if (ze(a, e), Ne(e), l & 512 && (ce || t === null || Sa(t, t.return)), e.flags & 32) {
            o = e.stateNode;
            try {
              Ol(o, "");
            } catch (b) {
              Y(e, e.return, b);
            }
          }
          l & 4 && e.stateNode != null && (o = e.memoizedProps, Ff(
            e,
            o,
            t !== null ? t.memoizedProps : o
          )), l & 1024 && (_f = !0);
          break;
        case 6:
          if (ze(a, e), Ne(e), l & 4) {
            if (e.stateNode === null)
              throw Error(S(162));
            l = e.memoizedProps, t = e.stateNode;
            try {
              t.nodeValue = l;
            } catch (b) {
              Y(e, e.return, b);
            }
          }
          break;
        case 3:
          if (Ju = null, o = pa, pa = Is(a.containerInfo), ze(a, e), pa = o, Ne(e), l & 4 && t !== null && t.memoizedState.isDehydrated)
            try {
              Fl(a.containerInfo);
            } catch (b) {
              Y(e, e.return, b);
            }
          _f && (_f = !1, rm(e));
          break;
        case 4:
          l = pa, pa = Is(
            e.stateNode.containerInfo
          ), ze(a, e), Ne(e), pa = l;
          break;
        case 12:
          ze(a, e), Ne(e);
          break;
        case 31:
          ze(a, e), Ne(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Eu(e, l)));
          break;
        case 13:
          ze(a, e), Ne(e), e.child.flags & 8192 && e.memoizedState !== null != (t !== null && t.memoizedState !== null) && (Fs = je()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Eu(e, l)));
          break;
        case 22:
          o = e.memoizedState !== null;
          var i = t !== null && t.memoizedState !== null, r = qa, g = ce;
          if (qa = r || o, ce = g || i, ze(a, e), ce = g, qa = r, Ne(e), l & 8192)
            e: for (a = e.stateNode, a._visibility = o ? a._visibility & -2 : a._visibility | 1, o && (t === null || i || qa || ce || Ut(e)), t = null, a = e; ; ) {
              if (a.tag === 5 || a.tag === 26) {
                if (t === null) {
                  i = t = a;
                  try {
                    if (u = i.stateNode, o)
                      s = u.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
                    else {
                      f = i.stateNode;
                      var y = i.memoizedProps.style, n = y != null && y.hasOwnProperty("display") ? y.display : null;
                      f.style.display = n == null || typeof n == "boolean" ? "" : ("" + n).trim();
                    }
                  } catch (b) {
                    Y(i, i.return, b);
                  }
                }
              } else if (a.tag === 6) {
                if (t === null) {
                  i = a;
                  try {
                    i.stateNode.nodeValue = o ? "" : i.memoizedProps;
                  } catch (b) {
                    Y(i, i.return, b);
                  }
                }
              } else if (a.tag === 18) {
                if (t === null) {
                  i = a;
                  try {
                    var m = i.stateNode;
                    o ? Qn(m, !0) : Qn(i.stateNode, !1);
                  } catch (b) {
                    Y(i, i.return, b);
                  }
                }
              } else if ((a.tag !== 22 && a.tag !== 23 || a.memoizedState === null || a === e) && a.child !== null) {
                a.child.return = a, a = a.child;
                continue;
              }
              if (a === e) break e;
              for (; a.sibling === null; ) {
                if (a.return === null || a.return === e) break e;
                t === a && (t = null), a = a.return;
              }
              t === a && (t = null), a.sibling.return = a.return, a = a.sibling;
            }
          l & 4 && (l = e.updateQueue, l !== null && (t = l.retryQueue, t !== null && (l.retryQueue = null, Eu(e, t))));
          break;
        case 19:
          ze(a, e), Ne(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Eu(e, l)));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          ze(a, e), Ne(e);
      }
    }
    function Ne(e) {
      var a = e.flags;
      if (a & 2) {
        try {
          for (var t, l = e.return; l !== null; ) {
            if (am(l)) {
              t = l;
              break;
            }
            l = l.return;
          }
          if (t == null) throw Error(S(160));
          switch (t.tag) {
            case 27:
              var o = t.stateNode, u = Gf(e);
              Ls(e, u, o);
              break;
            case 5:
              var s = t.stateNode;
              t.flags & 32 && (Ol(s, ""), t.flags &= -33);
              var f = Gf(e);
              Ls(e, f, s);
              break;
            case 3:
            case 4:
              var i = t.stateNode.containerInfo, r = Gf(e);
              Bi(
                e,
                r,
                i
              );
              break;
            default:
              throw Error(S(161));
          }
        } catch (g) {
          Y(e, e.return, g);
        }
        e.flags &= -3;
      }
      a & 4096 && (e.flags &= -4097);
    }
    function rm(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var a = e;
          rm(a), a.tag === 5 && a.flags & 1024 && a.stateNode.reset(), e = e.sibling;
        }
    }
    function Ea(e, a) {
      if (a.subtreeFlags & 8772)
        for (a = a.child; a !== null; )
          lm(e, a.alternate, a), a = a.sibling;
    }
    function Ut(e) {
      for (e = e.child; e !== null; ) {
        var a = e;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            St(4, a, a.return), Ut(a);
            break;
          case 1:
            Sa(a, a.return);
            var t = a.stateNode;
            typeof t.componentWillUnmount == "function" && $p(
              a,
              a.return,
              t
            ), Ut(a);
            break;
          case 27:
            Oo(a.stateNode);
          case 26:
          case 5:
            Sa(a, a.return), Ut(a);
            break;
          case 22:
            a.memoizedState === null && Ut(a);
            break;
          case 30:
            Ut(a);
            break;
          default:
            Ut(a);
        }
        e = e.sibling;
      }
    }
    function Ha(e, a, t) {
      for (t = t && (a.subtreeFlags & 8772) !== 0, a = a.child; a !== null; ) {
        var l = a.alternate, o = e, u = a, s = u.flags;
        switch (u.tag) {
          case 0:
          case 11:
          case 15:
            Ha(
              o,
              u,
              t
            ), tu(4, u);
            break;
          case 1:
            if (Ha(
              o,
              u,
              t
            ), l = u, o = l.stateNode, typeof o.componentDidMount == "function")
              try {
                o.componentDidMount();
              } catch (r) {
                Y(l, l.return, r);
              }
            if (l = u, o = l.updateQueue, o !== null) {
              var f = l.stateNode;
              try {
                var i = o.shared.hiddenCallbacks;
                if (i !== null)
                  for (o.shared.hiddenCallbacks = null, o = 0; o < i.length; o++)
                    sp(i[o], f);
              } catch (r) {
                Y(l, l.return, r);
              }
            }
            t && s & 64 && Jp(u), To(u, u.return);
            break;
          case 27:
            tm(u);
          case 26:
          case 5:
            Ha(
              o,
              u,
              t
            ), t && l === null && s & 4 && em(u), To(u, u.return);
            break;
          case 12:
            Ha(
              o,
              u,
              t
            );
            break;
          case 31:
            Ha(
              o,
              u,
              t
            ), t && s & 4 && sm(o, u);
            break;
          case 13:
            Ha(
              o,
              u,
              t
            ), t && s & 4 && fm(o, u);
            break;
          case 22:
            u.memoizedState === null && Ha(
              o,
              u,
              t
            ), To(u, u.return);
            break;
          case 30:
            break;
          default:
            Ha(
              o,
              u,
              t
            );
        }
        a = a.sibling;
      }
    }
    function Tr(e, a) {
      var t = null;
      e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), e = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (e = a.memoizedState.cachePool.pool), e !== t && (e != null && e.refCount++, t != null && eu(t));
    }
    function Br(e, a) {
      e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && eu(e));
    }
    function ca(e, a, t, l) {
      if (a.subtreeFlags & 10256)
        for (a = a.child; a !== null; )
          dm(
            e,
            a,
            t,
            l
          ), a = a.sibling;
    }
    function dm(e, a, t, l) {
      var o = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          ca(
            e,
            a,
            t,
            l
          ), o & 2048 && tu(9, a);
          break;
        case 1:
          ca(
            e,
            a,
            t,
            l
          );
          break;
        case 3:
          ca(
            e,
            a,
            t,
            l
          ), o & 2048 && (e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && eu(e)));
          break;
        case 12:
          if (o & 2048) {
            ca(
              e,
              a,
              t,
              l
            ), e = a.stateNode;
            try {
              var u = a.memoizedProps, s = u.id, f = u.onPostCommit;
              typeof f == "function" && f(
                s,
                a.alternate === null ? "mount" : "update",
                e.passiveEffectDuration,
                -0
              );
            } catch (i) {
              Y(a, a.return, i);
            }
          } else
            ca(
              e,
              a,
              t,
              l
            );
          break;
        case 31:
          ca(
            e,
            a,
            t,
            l
          );
          break;
        case 13:
          ca(
            e,
            a,
            t,
            l
          );
          break;
        case 23:
          break;
        case 22:
          u = a.stateNode, s = a.alternate, a.memoizedState !== null ? u._visibility & 2 ? ca(
            e,
            a,
            t,
            l
          ) : Bo(e, a) : u._visibility & 2 ? ca(
            e,
            a,
            t,
            l
          ) : (u._visibility |= 2, dl(
            e,
            a,
            t,
            l,
            (a.subtreeFlags & 10256) !== 0 || !1
          )), o & 2048 && Tr(s, a);
          break;
        case 24:
          ca(
            e,
            a,
            t,
            l
          ), o & 2048 && Br(a.alternate, a);
          break;
        default:
          ca(
            e,
            a,
            t,
            l
          );
      }
    }
    function dl(e, a, t, l, o) {
      for (o = o && ((a.subtreeFlags & 10256) !== 0 || !1), a = a.child; a !== null; ) {
        var u = e, s = a, f = t, i = l, r = s.flags;
        switch (s.tag) {
          case 0:
          case 11:
          case 15:
            dl(
              u,
              s,
              f,
              i,
              o
            ), tu(8, s);
            break;
          case 23:
            break;
          case 22:
            var g = s.stateNode;
            s.memoizedState !== null ? g._visibility & 2 ? dl(
              u,
              s,
              f,
              i,
              o
            ) : Bo(
              u,
              s
            ) : (g._visibility |= 2, dl(
              u,
              s,
              f,
              i,
              o
            )), o && r & 2048 && Tr(
              s.alternate,
              s
            );
            break;
          case 24:
            dl(
              u,
              s,
              f,
              i,
              o
            ), o && r & 2048 && Br(s.alternate, s);
            break;
          default:
            dl(
              u,
              s,
              f,
              i,
              o
            );
        }
        a = a.sibling;
      }
    }
    function Bo(e, a) {
      if (a.subtreeFlags & 10256)
        for (a = a.child; a !== null; ) {
          var t = e, l = a, o = l.flags;
          switch (l.tag) {
            case 22:
              Bo(t, l), o & 2048 && Tr(
                l.alternate,
                l
              );
              break;
            case 24:
              Bo(t, l), o & 2048 && Br(l.alternate, l);
              break;
            default:
              Bo(t, l);
          }
          a = a.sibling;
        }
    }
    var wo = 8192;
    function rl(e, a, t) {
      if (e.subtreeFlags & wo)
        for (e = e.child; e !== null; )
          nm(
            e,
            a,
            t
          ), e = e.sibling;
    }
    function nm(e, a, t) {
      switch (e.tag) {
        case 26:
          rl(
            e,
            a,
            t
          ), e.flags & wo && e.memoizedState !== null && Kg(
            t,
            pa,
            e.memoizedState,
            e.memoizedProps
          );
          break;
        case 5:
          rl(
            e,
            a,
            t
          );
          break;
        case 3:
        case 4:
          var l = pa;
          pa = Is(e.stateNode.containerInfo), rl(
            e,
            a,
            t
          ), pa = l;
          break;
        case 22:
          e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = wo, wo = 16777216, rl(
            e,
            a,
            t
          ), wo = l) : rl(
            e,
            a,
            t
          ));
          break;
        default:
          rl(
            e,
            a,
            t
          );
      }
    }
    function cm(e) {
      var a = e.alternate;
      if (a !== null && (e = a.child, e !== null)) {
        a.child = null;
        do
          a = e.sibling, e.sibling = null, e = a;
        while (e !== null);
      }
    }
    function po(e) {
      var a = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (a !== null)
          for (var t = 0; t < a.length; t++) {
            var l = a[t];
            Se = l, mm(
              l,
              e
            );
          }
        cm(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; )
          pm(e), e = e.sibling;
    }
    function pm(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          po(e), e.flags & 2048 && St(9, e, e.return);
          break;
        case 3:
          po(e);
          break;
        case 12:
          po(e);
          break;
        case 22:
          var a = e.stateNode;
          e.memoizedState !== null && a._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (a._visibility &= -3, Zu(e)) : po(e);
          break;
        default:
          po(e);
      }
    }
    function Zu(e) {
      var a = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (a !== null)
          for (var t = 0; t < a.length; t++) {
            var l = a[t];
            Se = l, mm(
              l,
              e
            );
          }
        cm(e);
      }
      for (e = e.child; e !== null; ) {
        switch (a = e, a.tag) {
          case 0:
          case 11:
          case 15:
            St(8, a, a.return), Zu(a);
            break;
          case 22:
            t = a.stateNode, t._visibility & 2 && (t._visibility &= -3, Zu(a));
            break;
          default:
            Zu(a);
        }
        e = e.sibling;
      }
    }
    function mm(e, a) {
      for (; Se !== null; ) {
        var t = Se;
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            St(8, t, a);
            break;
          case 23:
          case 22:
            if (t.memoizedState !== null && t.memoizedState.cachePool !== null) {
              var l = t.memoizedState.cachePool.pool;
              l != null && l.refCount++;
            }
            break;
          case 24:
            eu(t.memoizedState.cache);
        }
        if (l = t.child, l !== null) l.return = t, Se = l;
        else
          e: for (t = e; Se !== null; ) {
            l = Se;
            var o = l.sibling, u = l.return;
            if (om(l), l === t) {
              Se = null;
              break e;
            }
            if (o !== null) {
              o.return = u, Se = o;
              break e;
            }
            Se = u;
          }
      }
    }
    var dg = {
      getCacheForType: function(e) {
        var a = Te(pe), t = a.data.get(e);
        return t === void 0 && (t = e(), a.data.set(e, t)), t;
      },
      cacheSignal: function() {
        return Te(pe).controller.signal;
      }
    }, ng = typeof WeakMap == "function" ? WeakMap : Map, _ = 0, Q = null, N = null, P = 0, K = 0, Ve = null, it = !1, Wl = !1, Dr = !1, Ya = 0, fe = 0, Ct = 0, Ft = 0, Rr = 0, Ye = 0, ql = 0, Do = null, Fe = null, Di = !1, Fs = 0, hm = 0, ys = 1 / 0, xs = null, ht = null, ge = 0, gt = null, zl = null, _a = 0, Ri = 0, Oi = null, gm = null, Ro = 0, Ei = null;
    function Je() {
      return (_ & 2) !== 0 && P !== 0 ? P & -P : R.T !== null ? Er() : Ic();
    }
    function Lm() {
      if (Ye === 0)
        if ((P & 536870912) === 0 || F) {
          var e = vu;
          vu <<= 1, (vu & 3932160) === 0 && (vu = 262144), Ye = e;
        } else Ye = 536870912;
      return e = ea.current, e !== null && (e.flags |= 32), Ye;
    }
    function Ge(e, a, t) {
      (e === Q && (K === 2 || K === 9) || e.cancelPendingCommit !== null) && (Nl(e, 0), rt(
        e,
        P,
        Ye,
        !1
      )), Qo(e, t), ((_ & 2) === 0 || e !== Q) && (e === Q && ((_ & 2) === 0 && (Ft |= t), fe === 4 && rt(
        e,
        P,
        Ye,
        !1
      )), Ia(e));
    }
    function ym(e, a, t) {
      if ((_ & 6) !== 0) throw Error(S(327));
      var l = !t && (a & 127) === 0 && (a & e.expiredLanes) === 0 || Zo(e, a), o = l ? mg(e, a) : Xf(e, a, !0), u = l;
      do {
        if (o === 0) {
          Wl && !l && rt(e, a, 0, !1);
          break;
        } else {
          if (t = e.current.alternate, u && !cg(t)) {
            o = Xf(e, a, !1), u = !1;
            continue;
          }
          if (o === 2) {
            if (u = a, e.errorRecoveryDisabledLanes & u)
              var s = 0;
            else
              s = e.pendingLanes & -536870913, s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
            if (s !== 0) {
              a = s;
              e: {
                var f = e;
                o = Do;
                var i = f.current.memoizedState.isDehydrated;
                if (i && (Nl(f, s).flags |= 256), s = Xf(
                  f,
                  s,
                  !1
                ), s !== 2) {
                  if (Dr && !i) {
                    f.errorRecoveryDisabledLanes |= u, Ft |= u, o = 4;
                    break e;
                  }
                  u = Fe, Fe = o, u !== null && (Fe === null ? Fe = u : Fe.push.apply(
                    Fe,
                    u
                  ));
                }
                o = s;
              }
              if (u = !1, o !== 2) continue;
            }
          }
          if (o === 1) {
            Nl(e, 0), rt(e, a, 0, !0);
            break;
          }
          e: {
            switch (l = e, u = o, u) {
              case 0:
              case 1:
                throw Error(S(345));
              case 4:
                if ((a & 4194048) !== a) break;
              case 6:
                rt(
                  l,
                  a,
                  Ye,
                  !it
                );
                break e;
              case 2:
                Fe = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(S(329));
            }
            if ((a & 62914560) === a && (o = Fs + 300 - je(), 10 < o)) {
              if (rt(
                l,
                a,
                Ye,
                !it
              ), Bs(l, 0, !0) !== 0) break e;
              _a = a, l.timeoutHandle = zm(
                Un.bind(
                  null,
                  l,
                  t,
                  Fe,
                  xs,
                  Di,
                  a,
                  Ye,
                  Ft,
                  ql,
                  it,
                  u,
                  "Throttled",
                  -0,
                  0
                ),
                o
              );
              break e;
            }
            Un(
              l,
              t,
              Fe,
              xs,
              Di,
              a,
              Ye,
              Ft,
              ql,
              it,
              u,
              null,
              -0,
              0
            );
          }
        }
        break;
      } while (!0);
      Ia(e);
    }
    function Un(e, a, t, l, o, u, s, f, i, r, g, y, n, m) {
      if (e.timeoutHandle = -1, y = a.subtreeFlags, y & 8192 || (y & 16785408) === 16785408) {
        y = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: Na
        }, nm(
          a,
          u,
          y
        );
        var b = (u & 62914560) === u ? Fs - je() : (u & 4194048) === u ? hm - je() : 0;
        if (b = Yg(
          y,
          b
        ), b !== null) {
          _a = u, e.cancelPendingCommit = b(
            zn.bind(
              null,
              e,
              a,
              u,
              t,
              l,
              o,
              s,
              f,
              i,
              g,
              y,
              null,
              n,
              m
            )
          ), rt(e, u, s, !r);
          return;
        }
      }
      zn(
        e,
        a,
        u,
        t,
        l,
        o,
        s,
        f,
        i
      );
    }
    function cg(e) {
      for (var a = e; ; ) {
        var t = a.tag;
        if ((t === 0 || t === 11 || t === 15) && a.flags & 16384 && (t = a.updateQueue, t !== null && (t = t.stores, t !== null)))
          for (var l = 0; l < t.length; l++) {
            var o = t[l], u = o.getSnapshot;
            o = o.value;
            try {
              if (!$e(u(), o)) return !1;
            } catch {
              return !1;
            }
          }
        if (t = a.child, a.subtreeFlags & 16384 && t !== null)
          t.return = a, a = t;
        else {
          if (a === e) break;
          for (; a.sibling === null; ) {
            if (a.return === null || a.return === e) return !0;
            a = a.return;
          }
          a.sibling.return = a.return, a = a.sibling;
        }
      }
      return !0;
    }
    function rt(e, a, t, l) {
      a &= ~Rr, a &= ~Ft, e.suspendedLanes |= a, e.pingedLanes &= ~a, l && (e.warmLanes |= a), l = e.expirationTimes;
      for (var o = a; 0 < o; ) {
        var u = 31 - Qe(o), s = 1 << u;
        l[u] = -1, o &= ~s;
      }
      t !== 0 && Sc(e, t, a);
    }
    function Gs() {
      return (_ & 6) === 0 ? (lu(0, !1), !1) : !0;
    }
    function Or() {
      if (N !== null) {
        if (K === 0)
          var e = N.return;
        else
          e = N, Pa = Qt = null, yr(e), Ml = null, Po = 0, e = N;
        for (; e !== null; )
          Qp(e.alternate, e), e = e.return;
        N = null;
      }
    }
    function Nl(e, a) {
      var t = e.timeoutHandle;
      t !== -1 && (e.timeoutHandle = -1, Bg(t)), t = e.cancelPendingCommit, t !== null && (e.cancelPendingCommit = null, t()), _a = 0, Or(), Q = e, N = t = Fa(e.current, null), P = a, K = 0, Ve = null, it = !1, Wl = Zo(e, a), Dr = !1, ql = Ye = Rr = Ft = Ct = fe = 0, Fe = Do = null, Di = !1, (a & 8) !== 0 && (a |= a & 32);
      var l = e.entangledLanes;
      if (l !== 0)
        for (e = e.entanglements, l &= a; 0 < l; ) {
          var o = 31 - Qe(l), u = 1 << o;
          a |= e[o], l &= ~u;
        }
      return Ya = a, Es(), t;
    }
    function xm(e, a) {
      E = null, R.H = Go, a === Vl || a === Us ? (a = mn(), K = 3) : a === nr ? (a = mn(), K = 4) : K = a === Ar ? 8 : a !== null && typeof a == "object" && typeof a.then == "function" ? 6 : 1, Ve = a, N === null && (fe = 1, hs(
        e,
        fa(a, e.current)
      ));
    }
    function wm() {
      var e = ea.current;
      return e === null ? !0 : (P & 4194048) === P ? ra === null : (P & 62914560) === P || (P & 536870912) !== 0 ? e === ra : !1;
    }
    function bm() {
      var e = R.H;
      return R.H = Go, e === null ? Go : e;
    }
    function Sm() {
      var e = R.A;
      return R.A = dg, e;
    }
    function ws() {
      fe = 4, it || (P & 4194048) !== P && ea.current !== null || (Wl = !0), (Ct & 134217727) === 0 && (Ft & 134217727) === 0 || Q === null || rt(
        Q,
        P,
        Ye,
        !1
      );
    }
    function Xf(e, a, t) {
      var l = _;
      _ |= 2;
      var o = bm(), u = Sm();
      (Q !== e || P !== a) && (xs = null, Nl(e, a)), a = !1;
      var s = fe;
      e: do
        try {
          if (K !== 0 && N !== null) {
            var f = N, i = Ve;
            switch (K) {
              case 8:
                Or(), s = 6;
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                ea.current === null && (a = !0);
                var r = K;
                if (K = 0, Ve = null, Cl(e, f, i, r), t && Wl) {
                  s = 0;
                  break e;
                }
                break;
              default:
                r = K, K = 0, Ve = null, Cl(e, f, i, r);
            }
          }
          pg(), s = fe;
          break;
        } catch (g) {
          xm(e, g);
        }
      while (!0);
      return a && e.shellSuspendCounter++, Pa = Qt = null, _ = l, R.H = o, R.A = u, N === null && (Q = null, P = 0, Es()), s;
    }
    function pg() {
      for (; N !== null; ) Cm(N);
    }
    function mg(e, a) {
      var t = _;
      _ |= 2;
      var l = bm(), o = Sm();
      Q !== e || P !== a ? (xs = null, ys = je() + 500, Nl(e, a)) : Wl = Zo(
        e,
        a
      );
      e: do
        try {
          if (K !== 0 && N !== null) {
            a = N;
            var u = Ve;
            a: switch (K) {
              case 1:
                K = 0, Ve = null, Cl(e, a, u, 1);
                break;
              case 2:
              case 9:
                if (pn(u)) {
                  K = 0, Ve = null, qn(a);
                  break;
                }
                a = function() {
                  K !== 2 && K !== 9 || Q !== e || (K = 7), Ia(e);
                }, u.then(a, a);
                break e;
              case 3:
                K = 7;
                break e;
              case 4:
                K = 5;
                break e;
              case 7:
                pn(u) ? (K = 0, Ve = null, qn(a)) : (K = 0, Ve = null, Cl(e, a, u, 7));
                break;
              case 5:
                var s = null;
                switch (N.tag) {
                  case 26:
                    s = N.memoizedState;
                  case 5:
                  case 27:
                    var f = N;
                    if (s ? _m(s) : f.stateNode.complete) {
                      K = 0, Ve = null;
                      var i = f.sibling;
                      if (i !== null) N = i;
                      else {
                        var r = f.return;
                        r !== null ? (N = r, _s(r)) : N = null;
                      }
                      break a;
                    }
                }
                K = 0, Ve = null, Cl(e, a, u, 5);
                break;
              case 6:
                K = 0, Ve = null, Cl(e, a, u, 6);
                break;
              case 8:
                Or(), fe = 6;
                break e;
              default:
                throw Error(S(462));
            }
          }
          hg();
          break;
        } catch (g) {
          xm(e, g);
        }
      while (!0);
      return Pa = Qt = null, R.H = l, R.A = o, _ = t, N !== null ? 0 : (Q = null, P = 0, Es(), fe);
    }
    function hg() {
      for (; N !== null && !z1(); )
        Cm(N);
    }
    function Cm(e) {
      var a = Zp(e.alternate, e, Ya);
      e.memoizedProps = e.pendingProps, a === null ? _s(e) : N = a;
    }
    function qn(e) {
      var a = e, t = a.alternate;
      switch (a.tag) {
        case 15:
        case 0:
          a = Bn(
            t,
            a,
            a.pendingProps,
            a.type,
            void 0,
            P
          );
          break;
        case 11:
          a = Bn(
            t,
            a,
            a.pendingProps,
            a.type.render,
            a.ref,
            P
          );
          break;
        case 5:
          yr(a);
        default:
          Qp(t, a), a = N = Qc(a, Ya), a = Zp(t, a, Ya);
      }
      e.memoizedProps = e.pendingProps, a === null ? _s(e) : N = a;
    }
    function Cl(e, a, t, l) {
      Pa = Qt = null, yr(a), Ml = null, Po = 0;
      var o = a.return;
      try {
        if (lg(
          e,
          o,
          a,
          t,
          P
        )) {
          fe = 1, hs(
            e,
            fa(t, e.current)
          ), N = null;
          return;
        }
      } catch (u) {
        if (o !== null) throw N = o, u;
        fe = 1, hs(
          e,
          fa(t, e.current)
        ), N = null;
        return;
      }
      a.flags & 32768 ? (F || l === 1 ? e = !0 : Wl || (P & 536870912) !== 0 ? e = !1 : (it = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = ea.current, l !== null && l.tag === 13 && (l.flags |= 16384))), vm(a, e)) : _s(a);
    }
    function _s(e) {
      var a = e;
      do {
        if ((a.flags & 32768) !== 0) {
          vm(
            a,
            it
          );
          return;
        }
        e = a.return;
        var t = sg(
          a.alternate,
          a,
          Ya
        );
        if (t !== null) {
          N = t;
          return;
        }
        if (a = a.sibling, a !== null) {
          N = a;
          return;
        }
        N = a = e;
      } while (a !== null);
      fe === 0 && (fe = 5);
    }
    function vm(e, a) {
      do {
        var t = fg(e.alternate, e);
        if (t !== null) {
          t.flags &= 32767, N = t;
          return;
        }
        if (t = e.return, t !== null && (t.flags |= 32768, t.subtreeFlags = 0, t.deletions = null), !a && (e = e.sibling, e !== null)) {
          N = e;
          return;
        }
        N = e = t;
      } while (e !== null);
      fe = 6, N = null;
    }
    function zn(e, a, t, l, o, u, s, f, i) {
      e.cancelPendingCommit = null;
      do
        Xs();
      while (ge !== 0);
      if ((_ & 6) !== 0) throw Error(S(327));
      if (a !== null) {
        if (a === e.current) throw Error(S(177));
        if (u = a.lanes | a.childLanes, u |= or, Y1(
          e,
          t,
          u,
          s,
          f,
          i
        ), e === Q && (N = Q = null, P = 0), zl = a, gt = e, _a = t, Ri = u, Oi = o, gm = l, (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, xg(os, function() {
          return Tm(), null;
        })) : (e.callbackNode = null, e.callbackPriority = 0), l = (a.flags & 13878) !== 0, (a.subtreeFlags & 13878) !== 0 || l) {
          l = R.T, R.T = null, o = X.p, X.p = 2, s = _, _ |= 4;
          try {
            ig(e, a, t);
          } finally {
            _ = s, X.p = o, R.T = l;
          }
        }
        ge = 1, Im(), km(), Am();
      }
    }
    function Im() {
      if (ge === 1) {
        ge = 0;
        var e = gt, a = zl, t = (a.flags & 13878) !== 0;
        if ((a.subtreeFlags & 13878) !== 0 || t) {
          t = R.T, R.T = null;
          var l = X.p;
          X.p = 2;
          var o = _;
          _ |= 4;
          try {
            im(a, e);
            var u = zi, s = _c(e.containerInfo), f = u.focusedElem, i = u.selectionRange;
            if (s !== f && f && f.ownerDocument && Gc(
              f.ownerDocument.documentElement,
              f
            )) {
              if (i !== null && lr(f)) {
                var r = i.start, g = i.end;
                if (g === void 0 && (g = r), "selectionStart" in f)
                  f.selectionStart = r, f.selectionEnd = Math.min(
                    g,
                    f.value.length
                  );
                else {
                  var y = f.ownerDocument || document, n = y && y.defaultView || window;
                  if (n.getSelection) {
                    var m = n.getSelection(), b = f.textContent.length, C = Math.min(i.start, b), I = i.end === void 0 ? C : Math.min(i.end, b);
                    !m.extend && C > I && (s = I, I = C, C = s);
                    var p = un(
                      f,
                      C
                    ), d = un(
                      f,
                      I
                    );
                    if (p && d && (m.rangeCount !== 1 || m.anchorNode !== p.node || m.anchorOffset !== p.offset || m.focusNode !== d.node || m.focusOffset !== d.offset)) {
                      var h = y.createRange();
                      h.setStart(p.node, p.offset), m.removeAllRanges(), C > I ? (m.addRange(h), m.extend(d.node, d.offset)) : (h.setEnd(d.node, d.offset), m.addRange(h));
                    }
                  }
                }
              }
              for (y = [], m = f; m = m.parentNode; )
                m.nodeType === 1 && y.push({
                  element: m,
                  left: m.scrollLeft,
                  top: m.scrollTop
                });
              for (typeof f.focus == "function" && f.focus(), f = 0; f < y.length; f++) {
                var x = y[f];
                x.element.scrollLeft = x.left, x.element.scrollTop = x.top;
              }
            }
            Ms = !!qi, zi = qi = null;
          } finally {
            _ = o, X.p = l, R.T = t;
          }
        }
        e.current = a, ge = 2;
      }
    }
    function km() {
      if (ge === 2) {
        ge = 0;
        var e = gt, a = zl, t = (a.flags & 8772) !== 0;
        if ((a.subtreeFlags & 8772) !== 0 || t) {
          t = R.T, R.T = null;
          var l = X.p;
          X.p = 2;
          var o = _;
          _ |= 4;
          try {
            lm(e, a.alternate, a);
          } finally {
            _ = o, X.p = l, R.T = t;
          }
        }
        ge = 3;
      }
    }
    function Am() {
      if (ge === 4 || ge === 3) {
        ge = 0, N1();
        var e = gt, a = zl, t = _a, l = gm;
        (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? ge = 5 : (ge = 0, zl = gt = null, Mm(e, e.pendingLanes));
        var o = e.pendingLanes;
        if (o === 0 && (ht = null), Zi(t), a = a.stateNode, Ze && typeof Ze.onCommitFiberRoot == "function")
          try {
            Ze.onCommitFiberRoot(
              jo,
              a,
              void 0,
              (a.current.flags & 128) === 128
            );
          } catch {
          }
        if (l !== null) {
          a = R.T, o = X.p, X.p = 2, R.T = null;
          try {
            for (var u = e.onRecoverableError, s = 0; s < l.length; s++) {
              var f = l[s];
              u(f.value, {
                componentStack: f.stack
              });
            }
          } finally {
            R.T = a, X.p = o;
          }
        }
        (_a & 3) !== 0 && Xs(), Ia(e), o = e.pendingLanes, (t & 261930) !== 0 && (o & 42) !== 0 ? e === Ei ? Ro++ : (Ro = 0, Ei = e) : Ro = 0, lu(0, !1);
      }
    }
    function Mm(e, a) {
      (e.pooledCacheLanes &= a) === 0 && (a = e.pooledCache, a != null && (e.pooledCache = null, eu(a)));
    }
    function Xs() {
      return Im(), km(), Am(), Tm();
    }
    function Tm() {
      if (ge !== 5) return !1;
      var e = gt, a = Ri;
      Ri = 0;
      var t = Zi(_a), l = R.T, o = X.p;
      try {
        X.p = 32 > t ? 32 : t, R.T = null, t = Oi, Oi = null;
        var u = gt, s = _a;
        if (ge = 0, zl = gt = null, _a = 0, (_ & 6) !== 0) throw Error(S(331));
        var f = _;
        if (_ |= 4, pm(u.current), dm(
          u,
          u.current,
          s,
          t
        ), _ = f, lu(0, !1), Ze && typeof Ze.onPostCommitFiberRoot == "function")
          try {
            Ze.onPostCommitFiberRoot(jo, u);
          } catch {
          }
        return !0;
      } finally {
        X.p = o, R.T = l, Mm(e, a);
      }
    }
    function Nn(e, a, t) {
      a = fa(t, a), a = Ai(e.stateNode, a, 2), e = mt(e, a, 2), e !== null && (Qo(e, 2), Ia(e));
    }
    function Y(e, a, t) {
      if (e.tag === 3)
        Nn(e, e, t);
      else
        for (; a !== null; ) {
          if (a.tag === 3) {
            Nn(
              a,
              e,
              t
            );
            break;
          } else if (a.tag === 1) {
            var l = a.stateNode;
            if (typeof a.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (ht === null || !ht.has(l))) {
              e = fa(t, e), t = Xp(2), l = mt(a, t, 2), l !== null && (Vp(
                t,
                l,
                a,
                e
              ), Qo(l, 2), Ia(l));
              break;
            }
          }
          a = a.return;
        }
    }
    function Vf(e, a, t) {
      var l = e.pingCache;
      if (l === null) {
        l = e.pingCache = new ng();
        var o = /* @__PURE__ */ new Set();
        l.set(a, o);
      } else
        o = l.get(a), o === void 0 && (o = /* @__PURE__ */ new Set(), l.set(a, o));
      o.has(t) || (Dr = !0, o.add(t), e = gg.bind(null, e, a, t), a.then(e, e));
    }
    function gg(e, a, t) {
      var l = e.pingCache;
      l !== null && l.delete(a), e.pingedLanes |= e.suspendedLanes & t, e.warmLanes &= ~t, Q === e && (P & t) === t && (fe === 4 || fe === 3 && (P & 62914560) === P && 300 > je() - Fs ? (_ & 2) === 0 && Nl(e, 0) : Rr |= t, ql === P && (ql = 0)), Ia(e);
    }
    function Bm(e, a) {
      a === 0 && (a = bc()), e = Zt(e, a), e !== null && (Qo(e, a), Ia(e));
    }
    function Lg(e) {
      var a = e.memoizedState, t = 0;
      a !== null && (t = a.retryLane), Bm(e, t);
    }
    function yg(e, a) {
      var t = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var l = e.stateNode, o = e.memoizedState;
          o !== null && (t = o.retryLane);
          break;
        case 19:
          l = e.stateNode;
          break;
        case 22:
          l = e.stateNode._retryCache;
          break;
        default:
          throw Error(S(314));
      }
      l !== null && l.delete(a), Bm(e, t);
    }
    function xg(e, a) {
      return Yi(e, a);
    }
    var bs = null, nl = null, Hi = !1, Ss = !1, Wf = !1, dt = 0;
    function Ia(e) {
      e !== nl && e.next === null && (nl === null ? bs = nl = e : nl = nl.next = e), Ss = !0, Hi || (Hi = !0, bg());
    }
    function lu(e, a) {
      if (!Wf && Ss) {
        Wf = !0;
        do
          for (var t = !1, l = bs; l !== null; ) {
            if (!a)
              if (e !== 0) {
                var o = l.pendingLanes;
                if (o === 0) var u = 0;
                else {
                  var s = l.suspendedLanes, f = l.pingedLanes;
                  u = (1 << 31 - Qe(42 | e) + 1) - 1, u &= o & ~(s & ~f), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
                }
                u !== 0 && (t = !0, Pn(l, u));
              } else
                u = P, u = Bs(
                  l,
                  l === Q ? u : 0,
                  l.cancelPendingCommit !== null || l.timeoutHandle !== -1
                ), (u & 3) === 0 || Zo(l, u) || (t = !0, Pn(l, u));
            l = l.next;
          }
        while (t);
        Wf = !1;
      }
    }
    function wg() {
      Dm();
    }
    function Dm() {
      Ss = Hi = !1;
      var e = 0;
      dt !== 0 && Tg() && (e = dt);
      for (var a = je(), t = null, l = bs; l !== null; ) {
        var o = l.next, u = Rm(l, a);
        u === 0 ? (l.next = null, t === null ? bs = o : t.next = o, o === null && (nl = t)) : (t = l, (e !== 0 || (u & 3) !== 0) && (Ss = !0)), l = o;
      }
      ge !== 0 && ge !== 5 || lu(e, !1), dt !== 0 && (dt = 0);
    }
    function Rm(e, a) {
      for (var t = e.suspendedLanes, l = e.pingedLanes, o = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
        var s = 31 - Qe(u), f = 1 << s, i = o[s];
        i === -1 ? ((f & t) === 0 || (f & l) !== 0) && (o[s] = K1(f, a)) : i <= a && (e.expiredLanes |= f), u &= ~f;
      }
      if (a = Q, t = P, t = Bs(
        e,
        e === a ? t : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l = e.callbackNode, t === 0 || e === a && (K === 2 || K === 9) || e.cancelPendingCommit !== null)
        return l !== null && l !== null && bf(l), e.callbackNode = null, e.callbackPriority = 0;
      if ((t & 3) === 0 || Zo(e, t)) {
        if (a = t & -t, a === e.callbackPriority) return a;
        switch (l !== null && bf(l), Zi(t)) {
          case 2:
          case 8:
            t = xc;
            break;
          case 32:
            t = os;
            break;
          case 268435456:
            t = wc;
            break;
          default:
            t = os;
        }
        return l = Om.bind(null, e), t = Yi(t, l), e.callbackPriority = a, e.callbackNode = t, a;
      }
      return l !== null && l !== null && bf(l), e.callbackPriority = 2, e.callbackNode = null, 2;
    }
    function Om(e, a) {
      if (ge !== 0 && ge !== 5)
        return e.callbackNode = null, e.callbackPriority = 0, null;
      var t = e.callbackNode;
      if (Xs() && e.callbackNode !== t)
        return null;
      var l = P;
      return l = Bs(
        e,
        e === Q ? l : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l === 0 ? null : (ym(e, l, a), Rm(e, je()), e.callbackNode != null && e.callbackNode === t ? Om.bind(null, e) : null);
    }
    function Pn(e, a) {
      if (Xs()) return null;
      ym(e, a, !0);
    }
    function bg() {
      Dg(function() {
        (_ & 6) !== 0 ? Yi(
          yc,
          wg
        ) : Dm();
      });
    }
    function Er() {
      if (dt === 0) {
        var e = El;
        e === 0 && (e = Cu, Cu <<= 1, (Cu & 261888) === 0 && (Cu = 256)), dt = e;
      }
      return dt;
    }
    function Fn(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Fu("" + e);
    }
    function Gn(e, a) {
      var t = a.ownerDocument.createElement("input");
      return t.name = a.name, t.value = a.value, e.id && t.setAttribute("form", e.id), a.parentNode.insertBefore(t, a), e = new FormData(e), t.parentNode.removeChild(t), e;
    }
    function Sg(e, a, t, l, o) {
      if (a === "submit" && t && t.stateNode === o) {
        var u = Fn(
          (o[_e] || null).action
        ), s = l.submitter;
        s && (a = (a = s[_e] || null) ? Fn(a.formAction) : s.getAttribute("formAction"), a !== null && (u = a, s = null));
        var f = new Ds(
          "action",
          "action",
          null,
          l,
          o
        );
        e.push({
          event: f,
          listeners: [
            {
              instance: null,
              listener: function() {
                if (l.defaultPrevented) {
                  if (dt !== 0) {
                    var i = s ? Gn(o, s) : new FormData(o);
                    Ii(
                      t,
                      {
                        pending: !0,
                        data: i,
                        method: o.method,
                        action: u
                      },
                      null,
                      i
                    );
                  }
                } else
                  typeof u == "function" && (f.preventDefault(), i = s ? Gn(o, s) : new FormData(o), Ii(
                    t,
                    {
                      pending: !0,
                      data: i,
                      method: o.method,
                      action: u
                    },
                    u,
                    i
                  ));
              },
              currentTarget: o
            }
          ]
        });
      }
    }
    for (Hu = 0; Hu < pi.length; Hu++)
      Uu = pi[Hu], _n = Uu.toLowerCase(), Xn = Uu[0].toUpperCase() + Uu.slice(1), ma(
        _n,
        "on" + Xn
      );
    var Uu, _n, Xn, Hu;
    ma(Vc, "onAnimationEnd");
    ma(Wc, "onAnimationIteration");
    ma(Kc, "onAnimationStart");
    ma("dblclick", "onDoubleClick");
    ma("focusin", "onFocus");
    ma("focusout", "onBlur");
    ma(P0, "onTransitionRun");
    ma(F0, "onTransitionStart");
    ma(G0, "onTransitionCancel");
    ma(Yc, "onTransitionEnd");
    Rl("onMouseEnter", ["mouseout", "mouseover"]);
    Rl("onMouseLeave", ["mouseout", "mouseover"]);
    Rl("onPointerEnter", ["pointerout", "pointerover"]);
    Rl("onPointerLeave", ["pointerout", "pointerover"]);
    Kt(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(" ")
    );
    Kt(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    );
    Kt("onBeforeInput", [
      "compositionend",
      "keypress",
      "textInput",
      "paste"
    ]);
    Kt(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    );
    Kt(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    );
    Kt(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
    var _o = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ), Cg = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_o)
    );
    function Em(e, a) {
      a = (a & 4) !== 0;
      for (var t = 0; t < e.length; t++) {
        var l = e[t], o = l.event;
        l = l.listeners;
        e: {
          var u = void 0;
          if (a)
            for (var s = l.length - 1; 0 <= s; s--) {
              var f = l[s], i = f.instance, r = f.currentTarget;
              if (f = f.listener, i !== u && o.isPropagationStopped())
                break e;
              u = f, o.currentTarget = r;
              try {
                u(o);
              } catch (g) {
                ss(g);
              }
              o.currentTarget = null, u = i;
            }
          else
            for (s = 0; s < l.length; s++) {
              if (f = l[s], i = f.instance, r = f.currentTarget, f = f.listener, i !== u && o.isPropagationStopped())
                break e;
              u = f, o.currentTarget = r;
              try {
                u(o);
              } catch (g) {
                ss(g);
              }
              o.currentTarget = null, u = i;
            }
        }
      }
    }
    function z(e, a) {
      var t = a[ui];
      t === void 0 && (t = a[ui] = /* @__PURE__ */ new Set());
      var l = e + "__bubble";
      t.has(l) || (Hm(a, e, 2, !1), t.add(l));
    }
    function Kf(e, a, t) {
      var l = 0;
      a && (l |= 4), Hm(
        t,
        e,
        l,
        a
      );
    }
    var qu = "_reactListening" + Math.random().toString(36).slice(2);
    function Hr(e) {
      if (!e[qu]) {
        e[qu] = !0, kc.forEach(function(t) {
          t !== "selectionchange" && (Cg.has(t) || Kf(t, !1, e), Kf(t, !0, e));
        });
        var a = e.nodeType === 9 ? e : e.ownerDocument;
        a === null || a[qu] || (a[qu] = !0, Kf("selectionchange", !1, a));
      }
    }
    function Hm(e, a, t, l) {
      switch (Ym(a)) {
        case 2:
          var o = Qg;
          break;
        case 8:
          o = Jg;
          break;
        default:
          o = Nr;
      }
      t = o.bind(
        null,
        a,
        t,
        e
      ), o = void 0, !di || a !== "touchstart" && a !== "touchmove" && a !== "wheel" || (o = !0), l ? o !== void 0 ? e.addEventListener(a, t, {
        capture: !0,
        passive: o
      }) : e.addEventListener(a, t, !0) : o !== void 0 ? e.addEventListener(a, t, {
        passive: o
      }) : e.addEventListener(a, t, !1);
    }
    function Yf(e, a, t, l, o) {
      var u = l;
      if ((a & 1) === 0 && (a & 2) === 0 && l !== null)
        e: for (; ; ) {
          if (l === null) return;
          var s = l.tag;
          if (s === 3 || s === 4) {
            var f = l.stateNode.containerInfo;
            if (f === o) break;
            if (s === 4)
              for (s = l.return; s !== null; ) {
                var i = s.tag;
                if ((i === 3 || i === 4) && s.stateNode.containerInfo === o)
                  return;
                s = s.return;
              }
            for (; f !== null; ) {
              if (s = ml(f), s === null) return;
              if (i = s.tag, i === 5 || i === 6 || i === 26 || i === 27) {
                l = u = s;
                continue e;
              }
              f = f.parentNode;
            }
          }
          l = l.return;
        }
      Ec(function() {
        var r = u, g = $i(t), y = [];
        e: {
          var n = jc.get(e);
          if (n !== void 0) {
            var m = Ds, b = e;
            switch (e) {
              case "keypress":
                if (_u(t) === 0) break e;
              case "keydown":
              case "keyup":
                m = y0;
                break;
              case "focusin":
                b = "focus", m = kf;
                break;
              case "focusout":
                b = "blur", m = kf;
                break;
              case "beforeblur":
              case "afterblur":
                m = kf;
                break;
              case "click":
                if (t.button === 2) break e;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                m = Zd;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                m = s0;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                m = b0;
                break;
              case Vc:
              case Wc:
              case Kc:
                m = r0;
                break;
              case Yc:
                m = C0;
                break;
              case "scroll":
              case "scrollend":
                m = o0;
                break;
              case "wheel":
                m = I0;
                break;
              case "copy":
              case "cut":
              case "paste":
                m = n0;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                m = Jd;
                break;
              case "toggle":
              case "beforetoggle":
                m = A0;
            }
            var C = (a & 4) !== 0, I = !C && (e === "scroll" || e === "scrollend"), p = C ? n !== null ? n + "Capture" : null : n;
            C = [];
            for (var d = r, h; d !== null; ) {
              var x = d;
              if (h = x.stateNode, x = x.tag, x !== 5 && x !== 26 && x !== 27 || h === null || p === null || (x = Ho(d, p), x != null && C.push(
                Xo(d, x, h)
              )), I) break;
              d = d.return;
            }
            0 < C.length && (n = new m(
              n,
              b,
              null,
              t,
              g
            ), y.push({ event: n, listeners: C }));
          }
        }
        if ((a & 7) === 0) {
          e: {
            if (n = e === "mouseover" || e === "pointerover", m = e === "mouseout" || e === "pointerout", n && t !== ri && (b = t.relatedTarget || t.fromElement) && (ml(b) || b[Gl]))
              break e;
            if ((m || n) && (n = g.window === g ? g : (n = g.ownerDocument) ? n.defaultView || n.parentWindow : window, m ? (b = t.relatedTarget || t.toElement, m = r, b = b ? ml(b) : null, b !== null && (I = Yo(b), C = b.tag, b !== I || C !== 5 && C !== 27 && C !== 6) && (b = null)) : (m = null, b = r), m !== b)) {
              if (C = Zd, x = "onMouseLeave", p = "onMouseEnter", d = "mouse", (e === "pointerout" || e === "pointerover") && (C = Jd, x = "onPointerLeave", p = "onPointerEnter", d = "pointer"), I = m == null ? n : yo(m), h = b == null ? n : yo(b), n = new C(
                x,
                d + "leave",
                m,
                t,
                g
              ), n.target = I, n.relatedTarget = h, x = null, ml(g) === r && (C = new C(
                p,
                d + "enter",
                b,
                t,
                g
              ), C.target = h, C.relatedTarget = I, x = C), I = x, m && b)
                a: {
                  for (C = vg, p = m, d = b, h = 0, x = p; x; x = C(x))
                    h++;
                  x = 0;
                  for (var k = d; k; k = C(k))
                    x++;
                  for (; 0 < h - x; )
                    p = C(p), h--;
                  for (; 0 < x - h; )
                    d = C(d), x--;
                  for (; h--; ) {
                    if (p === d || d !== null && p === d.alternate) {
                      C = p;
                      break a;
                    }
                    p = C(p), d = C(d);
                  }
                  C = null;
                }
              else C = null;
              m !== null && Vn(
                y,
                n,
                m,
                C,
                !1
              ), b !== null && I !== null && Vn(
                y,
                I,
                b,
                C,
                !0
              );
            }
          }
          e: {
            if (n = r ? yo(r) : window, m = n.nodeName && n.nodeName.toLowerCase(), m === "select" || m === "input" && n.type === "file")
              var T = tn;
            else if (an(n))
              if (Pc)
                T = q0;
              else {
                T = H0;
                var v = E0;
              }
            else
              m = n.nodeName, !m || m.toLowerCase() !== "input" || n.type !== "checkbox" && n.type !== "radio" ? r && Ji(r.elementType) && (T = tn) : T = U0;
            if (T && (T = T(e, r))) {
              Nc(
                y,
                T,
                t,
                g
              );
              break e;
            }
            v && v(e, n, r), e === "focusout" && r && n.type === "number" && r.memoizedProps.value != null && ii(n, "number", n.value);
          }
          switch (v = r ? yo(r) : window, e) {
            case "focusin":
              (an(v) || v.contentEditable === "true") && (Ll = v, ni = r, Co = null);
              break;
            case "focusout":
              Co = ni = Ll = null;
              break;
            case "mousedown":
              ci = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ci = !1, sn(y, t, g);
              break;
            case "selectionchange":
              if (N0) break;
            case "keydown":
            case "keyup":
              sn(y, t, g);
          }
          var M;
          if (tr)
            e: {
              switch (e) {
                case "compositionstart":
                  var B = "onCompositionStart";
                  break e;
                case "compositionend":
                  B = "onCompositionEnd";
                  break e;
                case "compositionupdate":
                  B = "onCompositionUpdate";
                  break e;
              }
              B = void 0;
            }
          else
            gl ? qc(e, t) && (B = "onCompositionEnd") : e === "keydown" && t.keyCode === 229 && (B = "onCompositionStart");
          B && (Uc && t.locale !== "ko" && (gl || B !== "onCompositionStart" ? B === "onCompositionEnd" && gl && (M = Hc()) : (ft = g, er = "value" in ft ? ft.value : ft.textContent, gl = !0)), v = Cs(r, B), 0 < v.length && (B = new Qd(
            B,
            e,
            null,
            t,
            g
          ), y.push({ event: B, listeners: v }), M ? B.data = M : (M = zc(t), M !== null && (B.data = M)))), (M = T0 ? B0(e, t) : D0(e, t)) && (B = Cs(r, "onBeforeInput"), 0 < B.length && (v = new Qd(
            "onBeforeInput",
            "beforeinput",
            null,
            t,
            g
          ), y.push({
            event: v,
            listeners: B
          }), v.data = M)), Sg(
            y,
            e,
            r,
            t,
            g
          );
        }
        Em(y, a);
      });
    }
    function Xo(e, a, t) {
      return {
        instance: e,
        listener: a,
        currentTarget: t
      };
    }
    function Cs(e, a) {
      for (var t = a + "Capture", l = []; e !== null; ) {
        var o = e, u = o.stateNode;
        if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || u === null || (o = Ho(e, t), o != null && l.unshift(
          Xo(e, o, u)
        ), o = Ho(e, a), o != null && l.push(
          Xo(e, o, u)
        )), e.tag === 3) return l;
        e = e.return;
      }
      return [];
    }
    function vg(e) {
      if (e === null) return null;
      do
        e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function Vn(e, a, t, l, o) {
      for (var u = a._reactName, s = []; t !== null && t !== l; ) {
        var f = t, i = f.alternate, r = f.stateNode;
        if (f = f.tag, i !== null && i === l) break;
        f !== 5 && f !== 26 && f !== 27 || r === null || (i = r, o ? (r = Ho(t, u), r != null && s.unshift(
          Xo(t, r, i)
        )) : o || (r = Ho(t, u), r != null && s.push(
          Xo(t, r, i)
        ))), t = t.return;
      }
      s.length !== 0 && e.push({ event: a, listeners: s });
    }
    var Ig = /\r\n?/g, kg = /\u0000|\uFFFD/g;
    function Wn(e) {
      return (typeof e == "string" ? e : "" + e).replace(Ig, `
`).replace(kg, "");
    }
    function Um(e, a) {
      return a = Wn(a), Wn(e) === a;
    }
    function j(e, a, t, l, o, u) {
      switch (t) {
        case "children":
          typeof l == "string" ? a === "body" || a === "textarea" && l === "" || Ol(e, l) : (typeof l == "number" || typeof l == "bigint") && a !== "body" && Ol(e, "" + l);
          break;
        case "className":
          ku(e, "class", l);
          break;
        case "tabIndex":
          ku(e, "tabindex", l);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          ku(e, t, l);
          break;
        case "style":
          Oc(e, l, u);
          break;
        case "data":
          if (a !== "object") {
            ku(e, "data", l);
            break;
          }
        case "src":
        case "href":
          if (l === "" && (a !== "a" || t !== "href")) {
            e.removeAttribute(t);
            break;
          }
          if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
            e.removeAttribute(t);
            break;
          }
          l = Fu("" + l), e.setAttribute(t, l);
          break;
        case "action":
        case "formAction":
          if (typeof l == "function") {
            e.setAttribute(
              t,
              "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
            );
            break;
          } else
            typeof u == "function" && (t === "formAction" ? (a !== "input" && j(e, a, "name", o.name, o, null), j(
              e,
              a,
              "formEncType",
              o.formEncType,
              o,
              null
            ), j(
              e,
              a,
              "formMethod",
              o.formMethod,
              o,
              null
            ), j(
              e,
              a,
              "formTarget",
              o.formTarget,
              o,
              null
            )) : (j(e, a, "encType", o.encType, o, null), j(e, a, "method", o.method, o, null), j(e, a, "target", o.target, o, null)));
          if (l == null || typeof l == "symbol" || typeof l == "boolean") {
            e.removeAttribute(t);
            break;
          }
          l = Fu("" + l), e.setAttribute(t, l);
          break;
        case "onClick":
          l != null && (e.onclick = Na);
          break;
        case "onScroll":
          l != null && z("scroll", e);
          break;
        case "onScrollEnd":
          l != null && z("scrollend", e);
          break;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l))
              throw Error(S(61));
            if (t = l.__html, t != null) {
              if (o.children != null) throw Error(S(60));
              e.innerHTML = t;
            }
          }
          break;
        case "multiple":
          e.multiple = l && typeof l != "function" && typeof l != "symbol";
          break;
        case "muted":
          e.muted = l && typeof l != "function" && typeof l != "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
            e.removeAttribute("xlink:href");
            break;
          }
          t = Fu("" + l), e.setAttributeNS(
            "http://www.w3.org/1999/xlink",
            "xlink:href",
            t
          );
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(t, "" + l) : e.removeAttribute(t);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
          l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(t, "") : e.removeAttribute(t);
          break;
        case "capture":
        case "download":
          l === !0 ? e.setAttribute(t, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(t, l) : e.removeAttribute(t);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(t, l) : e.removeAttribute(t);
          break;
        case "rowSpan":
        case "start":
          l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(t) : e.setAttribute(t, l);
          break;
        case "popover":
          z("beforetoggle", e), z("toggle", e), Pu(e, "popover", l);
          break;
        case "xlinkActuate":
          Da(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:actuate",
            l
          );
          break;
        case "xlinkArcrole":
          Da(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:arcrole",
            l
          );
          break;
        case "xlinkRole":
          Da(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:role",
            l
          );
          break;
        case "xlinkShow":
          Da(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:show",
            l
          );
          break;
        case "xlinkTitle":
          Da(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:title",
            l
          );
          break;
        case "xlinkType":
          Da(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:type",
            l
          );
          break;
        case "xmlBase":
          Da(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:base",
            l
          );
          break;
        case "xmlLang":
          Da(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:lang",
            l
          );
          break;
        case "xmlSpace":
          Da(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:space",
            l
          );
          break;
        case "is":
          Pu(e, "is", l);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (t = t0.get(t) || t, Pu(e, t, l));
      }
    }
    function Ui(e, a, t, l, o, u) {
      switch (t) {
        case "style":
          Oc(e, l, u);
          break;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l))
              throw Error(S(61));
            if (t = l.__html, t != null) {
              if (o.children != null) throw Error(S(60));
              e.innerHTML = t;
            }
          }
          break;
        case "children":
          typeof l == "string" ? Ol(e, l) : (typeof l == "number" || typeof l == "bigint") && Ol(e, "" + l);
          break;
        case "onScroll":
          l != null && z("scroll", e);
          break;
        case "onScrollEnd":
          l != null && z("scrollend", e);
          break;
        case "onClick":
          l != null && (e.onclick = Na);
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          if (!Ac.hasOwnProperty(t))
            e: {
              if (t[0] === "o" && t[1] === "n" && (o = t.endsWith("Capture"), a = t.slice(2, o ? t.length - 7 : void 0), u = e[_e] || null, u = u != null ? u[t] : null, typeof u == "function" && e.removeEventListener(a, u, o), typeof l == "function")) {
                typeof u != "function" && u !== null && (t in e ? e[t] = null : e.hasAttribute(t) && e.removeAttribute(t)), e.addEventListener(a, l, o);
                break e;
              }
              t in e ? e[t] = l : l === !0 ? e.setAttribute(t, "") : Pu(e, t, l);
            }
      }
    }
    function Be(e, a, t) {
      switch (a) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          z("error", e), z("load", e);
          var l = !1, o = !1, u;
          for (u in t)
            if (t.hasOwnProperty(u)) {
              var s = t[u];
              if (s != null)
                switch (u) {
                  case "src":
                    l = !0;
                    break;
                  case "srcSet":
                    o = !0;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(S(137, a));
                  default:
                    j(e, a, u, s, t, null);
                }
            }
          o && j(e, a, "srcSet", t.srcSet, t, null), l && j(e, a, "src", t.src, t, null);
          return;
        case "input":
          z("invalid", e);
          var f = u = s = o = null, i = null, r = null;
          for (l in t)
            if (t.hasOwnProperty(l)) {
              var g = t[l];
              if (g != null)
                switch (l) {
                  case "name":
                    o = g;
                    break;
                  case "type":
                    s = g;
                    break;
                  case "checked":
                    i = g;
                    break;
                  case "defaultChecked":
                    r = g;
                    break;
                  case "value":
                    u = g;
                    break;
                  case "defaultValue":
                    f = g;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (g != null)
                      throw Error(S(137, a));
                    break;
                  default:
                    j(e, a, l, g, t, null);
                }
            }
          Bc(
            e,
            u,
            f,
            i,
            r,
            s,
            o,
            !1
          );
          return;
        case "select":
          z("invalid", e), l = s = u = null;
          for (o in t)
            if (t.hasOwnProperty(o) && (f = t[o], f != null))
              switch (o) {
                case "value":
                  u = f;
                  break;
                case "defaultValue":
                  s = f;
                  break;
                case "multiple":
                  l = f;
                default:
                  j(e, a, o, f, t, null);
              }
          a = u, t = s, e.multiple = !!l, a != null ? Il(e, !!l, a, !1) : t != null && Il(e, !!l, t, !0);
          return;
        case "textarea":
          z("invalid", e), u = o = l = null;
          for (s in t)
            if (t.hasOwnProperty(s) && (f = t[s], f != null))
              switch (s) {
                case "value":
                  l = f;
                  break;
                case "defaultValue":
                  o = f;
                  break;
                case "children":
                  u = f;
                  break;
                case "dangerouslySetInnerHTML":
                  if (f != null) throw Error(S(91));
                  break;
                default:
                  j(e, a, s, f, t, null);
              }
          Rc(e, l, o, u);
          return;
        case "option":
          for (i in t)
            t.hasOwnProperty(i) && (l = t[i], l != null) && (i === "selected" ? e.selected = l && typeof l != "function" && typeof l != "symbol" : j(e, a, i, l, t, null));
          return;
        case "dialog":
          z("beforetoggle", e), z("toggle", e), z("cancel", e), z("close", e);
          break;
        case "iframe":
        case "object":
          z("load", e);
          break;
        case "video":
        case "audio":
          for (l = 0; l < _o.length; l++)
            z(_o[l], e);
          break;
        case "image":
          z("error", e), z("load", e);
          break;
        case "details":
          z("toggle", e);
          break;
        case "embed":
        case "source":
        case "link":
          z("error", e), z("load", e);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
          for (r in t)
            if (t.hasOwnProperty(r) && (l = t[r], l != null))
              switch (r) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(S(137, a));
                default:
                  j(e, a, r, l, t, null);
              }
          return;
        default:
          if (Ji(a)) {
            for (g in t)
              t.hasOwnProperty(g) && (l = t[g], l !== void 0 && Ui(
                e,
                a,
                g,
                l,
                t,
                void 0
              ));
            return;
          }
      }
      for (f in t)
        t.hasOwnProperty(f) && (l = t[f], l != null && j(e, a, f, l, t, null));
    }
    function Ag(e, a, t, l) {
      switch (a) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var o = null, u = null, s = null, f = null, i = null, r = null, g = null;
          for (m in t) {
            var y = t[m];
            if (t.hasOwnProperty(m) && y != null)
              switch (m) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  i = y;
                default:
                  l.hasOwnProperty(m) || j(e, a, m, null, l, y);
              }
          }
          for (var n in l) {
            var m = l[n];
            if (y = t[n], l.hasOwnProperty(n) && (m != null || y != null))
              switch (n) {
                case "type":
                  u = m;
                  break;
                case "name":
                  o = m;
                  break;
                case "checked":
                  r = m;
                  break;
                case "defaultChecked":
                  g = m;
                  break;
                case "value":
                  s = m;
                  break;
                case "defaultValue":
                  f = m;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (m != null)
                    throw Error(S(137, a));
                  break;
                default:
                  m !== y && j(
                    e,
                    a,
                    n,
                    m,
                    l,
                    y
                  );
              }
          }
          fi(
            e,
            s,
            f,
            i,
            r,
            g,
            u,
            o
          );
          return;
        case "select":
          m = s = f = n = null;
          for (u in t)
            if (i = t[u], t.hasOwnProperty(u) && i != null)
              switch (u) {
                case "value":
                  break;
                case "multiple":
                  m = i;
                default:
                  l.hasOwnProperty(u) || j(
                    e,
                    a,
                    u,
                    null,
                    l,
                    i
                  );
              }
          for (o in l)
            if (u = l[o], i = t[o], l.hasOwnProperty(o) && (u != null || i != null))
              switch (o) {
                case "value":
                  n = u;
                  break;
                case "defaultValue":
                  f = u;
                  break;
                case "multiple":
                  s = u;
                default:
                  u !== i && j(
                    e,
                    a,
                    o,
                    u,
                    l,
                    i
                  );
              }
          a = f, t = s, l = m, n != null ? Il(e, !!t, n, !1) : !!l != !!t && (a != null ? Il(e, !!t, a, !0) : Il(e, !!t, t ? [] : "", !1));
          return;
        case "textarea":
          m = n = null;
          for (f in t)
            if (o = t[f], t.hasOwnProperty(f) && o != null && !l.hasOwnProperty(f))
              switch (f) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  j(e, a, f, null, l, o);
              }
          for (s in l)
            if (o = l[s], u = t[s], l.hasOwnProperty(s) && (o != null || u != null))
              switch (s) {
                case "value":
                  n = o;
                  break;
                case "defaultValue":
                  m = o;
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (o != null) throw Error(S(91));
                  break;
                default:
                  o !== u && j(e, a, s, o, l, u);
              }
          Dc(e, n, m);
          return;
        case "option":
          for (var b in t)
            n = t[b], t.hasOwnProperty(b) && n != null && !l.hasOwnProperty(b) && (b === "selected" ? e.selected = !1 : j(
              e,
              a,
              b,
              null,
              l,
              n
            ));
          for (i in l)
            n = l[i], m = t[i], l.hasOwnProperty(i) && n !== m && (n != null || m != null) && (i === "selected" ? e.selected = n && typeof n != "function" && typeof n != "symbol" : j(
              e,
              a,
              i,
              n,
              l,
              m
            ));
          return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
          for (var C in t)
            n = t[C], t.hasOwnProperty(C) && n != null && !l.hasOwnProperty(C) && j(e, a, C, null, l, n);
          for (r in l)
            if (n = l[r], m = t[r], l.hasOwnProperty(r) && n !== m && (n != null || m != null))
              switch (r) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (n != null)
                    throw Error(S(137, a));
                  break;
                default:
                  j(
                    e,
                    a,
                    r,
                    n,
                    l,
                    m
                  );
              }
          return;
        default:
          if (Ji(a)) {
            for (var I in t)
              n = t[I], t.hasOwnProperty(I) && n !== void 0 && !l.hasOwnProperty(I) && Ui(
                e,
                a,
                I,
                void 0,
                l,
                n
              );
            for (g in l)
              n = l[g], m = t[g], !l.hasOwnProperty(g) || n === m || n === void 0 && m === void 0 || Ui(
                e,
                a,
                g,
                n,
                l,
                m
              );
            return;
          }
      }
      for (var p in t)
        n = t[p], t.hasOwnProperty(p) && n != null && !l.hasOwnProperty(p) && j(e, a, p, null, l, n);
      for (y in l)
        n = l[y], m = t[y], !l.hasOwnProperty(y) || n === m || n == null && m == null || j(e, a, y, n, l, m);
    }
    function Kn(e) {
      switch (e) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return !0;
        default:
          return !1;
      }
    }
    function Mg() {
      if (typeof performance.getEntriesByType == "function") {
        for (var e = 0, a = 0, t = performance.getEntriesByType("resource"), l = 0; l < t.length; l++) {
          var o = t[l], u = o.transferSize, s = o.initiatorType, f = o.duration;
          if (u && f && Kn(s)) {
            for (s = 0, f = o.responseEnd, l += 1; l < t.length; l++) {
              var i = t[l], r = i.startTime;
              if (r > f) break;
              var g = i.transferSize, y = i.initiatorType;
              g && Kn(y) && (i = i.responseEnd, s += g * (i < f ? 1 : (f - r) / (i - r)));
            }
            if (--l, a += 8 * (u + s) / (o.duration / 1e3), e++, 10 < e) break;
          }
        }
        if (0 < e) return a / e / 1e6;
      }
      return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
    }
    var qi = null, zi = null;
    function vs(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function Yn(e) {
      switch (e) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function qm(e, a) {
      if (e === 0)
        switch (a) {
          case "svg":
            return 1;
          case "math":
            return 2;
          default:
            return 0;
        }
      return e === 1 && a === "foreignObject" ? 0 : e;
    }
    function Ni(e, a) {
      return e === "textarea" || e === "noscript" || typeof a.children == "string" || typeof a.children == "number" || typeof a.children == "bigint" || typeof a.dangerouslySetInnerHTML == "object" && a.dangerouslySetInnerHTML !== null && a.dangerouslySetInnerHTML.__html != null;
    }
    var jf = null;
    function Tg() {
      var e = window.event;
      return e && e.type === "popstate" ? e === jf ? !1 : (jf = e, !0) : (jf = null, !1);
    }
    var zm = typeof setTimeout == "function" ? setTimeout : void 0, Bg = typeof clearTimeout == "function" ? clearTimeout : void 0, jn = typeof Promise == "function" ? Promise : void 0, Dg = typeof queueMicrotask == "function" ? queueMicrotask : typeof jn < "u" ? function(e) {
      return jn.resolve(null).then(e).catch(Rg);
    } : zm;
    function Rg(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function It(e) {
      return e === "head";
    }
    function Zn(e, a) {
      var t = a, l = 0;
      do {
        var o = t.nextSibling;
        if (e.removeChild(t), o && o.nodeType === 8)
          if (t = o.data, t === "/$" || t === "/&") {
            if (l === 0) {
              e.removeChild(o), Fl(a);
              return;
            }
            l--;
          } else if (t === "$" || t === "$?" || t === "$~" || t === "$!" || t === "&")
            l++;
          else if (t === "html")
            Oo(e.ownerDocument.documentElement);
          else if (t === "head") {
            t = e.ownerDocument.head, Oo(t);
            for (var u = t.firstChild; u; ) {
              var s = u.nextSibling, f = u.nodeName;
              u[Jo] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && u.rel.toLowerCase() === "stylesheet" || t.removeChild(u), u = s;
            }
          } else
            t === "body" && Oo(e.ownerDocument.body);
        t = o;
      } while (t);
      Fl(a);
    }
    function Qn(e, a) {
      var t = e;
      e = 0;
      do {
        var l = t.nextSibling;
        if (t.nodeType === 1 ? a ? (t._stashedDisplay = t.style.display, t.style.display = "none") : (t.style.display = t._stashedDisplay || "", t.getAttribute("style") === "" && t.removeAttribute("style")) : t.nodeType === 3 && (a ? (t._stashedText = t.nodeValue, t.nodeValue = "") : t.nodeValue = t._stashedText || ""), l && l.nodeType === 8)
          if (t = l.data, t === "/$") {
            if (e === 0) break;
            e--;
          } else
            t !== "$" && t !== "$?" && t !== "$~" && t !== "$!" || e++;
        t = l;
      } while (t);
    }
    function Pi(e) {
      var a = e.firstChild;
      for (a && a.nodeType === 10 && (a = a.nextSibling); a; ) {
        var t = a;
        switch (a = a.nextSibling, t.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            Pi(t), Qi(t);
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (t.rel.toLowerCase() === "stylesheet") continue;
        }
        e.removeChild(t);
      }
    }
    function Og(e, a, t, l) {
      for (; e.nodeType === 1; ) {
        var o = t;
        if (e.nodeName.toLowerCase() !== a.toLowerCase()) {
          if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
            break;
        } else if (l) {
          if (!e[Jo])
            switch (a) {
              case "meta":
                if (!e.hasAttribute("itemprop")) break;
                return e;
              case "link":
                if (u = e.getAttribute("rel"), u === "stylesheet" && e.hasAttribute("data-precedence"))
                  break;
                if (u !== o.rel || e.getAttribute("href") !== (o.href == null || o.href === "" ? null : o.href) || e.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin) || e.getAttribute("title") !== (o.title == null ? null : o.title))
                  break;
                return e;
              case "style":
                if (e.hasAttribute("data-precedence")) break;
                return e;
              case "script":
                if (u = e.getAttribute("src"), (u !== (o.src == null ? null : o.src) || e.getAttribute("type") !== (o.type == null ? null : o.type) || e.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                  break;
                return e;
              default:
                return e;
            }
        } else if (a === "input" && e.type === "hidden") {
          var u = o.name == null ? null : "" + o.name;
          if (o.type === "hidden" && e.getAttribute("name") === u)
            return e;
        } else return e;
        if (e = da(e.nextSibling), e === null) break;
      }
      return null;
    }
    function Eg(e, a, t) {
      if (a === "") return null;
      for (; e.nodeType !== 3; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = da(e.nextSibling), e === null)) return null;
      return e;
    }
    function Nm(e, a) {
      for (; e.nodeType !== 8; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = da(e.nextSibling), e === null)) return null;
      return e;
    }
    function Fi(e) {
      return e.data === "$?" || e.data === "$~";
    }
    function Gi(e) {
      return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
    }
    function Hg(e, a) {
      var t = e.ownerDocument;
      if (e.data === "$~") e._reactRetry = a;
      else if (e.data !== "$?" || t.readyState !== "loading")
        a();
      else {
        var l = function() {
          a(), t.removeEventListener("DOMContentLoaded", l);
        };
        t.addEventListener("DOMContentLoaded", l), e._reactRetry = l;
      }
    }
    function da(e) {
      for (; e != null; e = e.nextSibling) {
        var a = e.nodeType;
        if (a === 1 || a === 3) break;
        if (a === 8) {
          if (a = e.data, a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&" || a === "F!" || a === "F")
            break;
          if (a === "/$" || a === "/&") return null;
        }
      }
      return e;
    }
    var _i = null;
    function Jn(e) {
      e = e.nextSibling;
      for (var a = 0; e; ) {
        if (e.nodeType === 8) {
          var t = e.data;
          if (t === "/$" || t === "/&") {
            if (a === 0)
              return da(e.nextSibling);
            a--;
          } else
            t !== "$" && t !== "$!" && t !== "$?" && t !== "$~" && t !== "&" || a++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function $n(e) {
      e = e.previousSibling;
      for (var a = 0; e; ) {
        if (e.nodeType === 8) {
          var t = e.data;
          if (t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&") {
            if (a === 0) return e;
            a--;
          } else t !== "/$" && t !== "/&" || a++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function Pm(e, a, t) {
      switch (a = vs(t), e) {
        case "html":
          if (e = a.documentElement, !e) throw Error(S(452));
          return e;
        case "head":
          if (e = a.head, !e) throw Error(S(453));
          return e;
        case "body":
          if (e = a.body, !e) throw Error(S(454));
          return e;
        default:
          throw Error(S(451));
      }
    }
    function Oo(e) {
      for (var a = e.attributes; a.length; )
        e.removeAttributeNode(a[0]);
      Qi(e);
    }
    var na = /* @__PURE__ */ new Map(), ec = /* @__PURE__ */ new Set();
    function Is(e) {
      return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
    }
    var ja = X.d;
    X.d = {
      f: Ug,
      r: qg,
      D: zg,
      C: Ng,
      L: Pg,
      m: Fg,
      X: _g,
      S: Gg,
      M: Xg
    };
    function Ug() {
      var e = ja.f(), a = Gs();
      return e || a;
    }
    function qg(e) {
      var a = _l(e);
      a !== null && a.tag === 5 && a.type === "form" ? Op(a) : ja.r(e);
    }
    var Kl = typeof document > "u" ? null : document;
    function Fm(e, a, t) {
      var l = Kl;
      if (l && typeof a == "string" && a) {
        var o = sa(a);
        o = 'link[rel="' + e + '"][href="' + o + '"]', typeof t == "string" && (o += '[crossorigin="' + t + '"]'), ec.has(o) || (ec.add(o), e = { rel: e, crossOrigin: t, href: a }, l.querySelector(o) === null && (a = l.createElement("link"), Be(a, "link", e), Ce(a), l.head.appendChild(a)));
      }
    }
    function zg(e) {
      ja.D(e), Fm("dns-prefetch", e, null);
    }
    function Ng(e, a) {
      ja.C(e, a), Fm("preconnect", e, a);
    }
    function Pg(e, a, t) {
      ja.L(e, a, t);
      var l = Kl;
      if (l && e && a) {
        var o = 'link[rel="preload"][as="' + sa(a) + '"]';
        a === "image" && t && t.imageSrcSet ? (o += '[imagesrcset="' + sa(
          t.imageSrcSet
        ) + '"]', typeof t.imageSizes == "string" && (o += '[imagesizes="' + sa(
          t.imageSizes
        ) + '"]')) : o += '[href="' + sa(e) + '"]';
        var u = o;
        switch (a) {
          case "style":
            u = Pl(e);
            break;
          case "script":
            u = Yl(e);
        }
        na.has(u) || (e = te(
          {
            rel: "preload",
            href: a === "image" && t && t.imageSrcSet ? void 0 : e,
            as: a
          },
          t
        ), na.set(u, e), l.querySelector(o) !== null || a === "style" && l.querySelector(ou(u)) || a === "script" && l.querySelector(uu(u)) || (a = l.createElement("link"), Be(a, "link", e), Ce(a), l.head.appendChild(a)));
      }
    }
    function Fg(e, a) {
      ja.m(e, a);
      var t = Kl;
      if (t && e) {
        var l = a && typeof a.as == "string" ? a.as : "script", o = 'link[rel="modulepreload"][as="' + sa(l) + '"][href="' + sa(e) + '"]', u = o;
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            u = Yl(e);
        }
        if (!na.has(u) && (e = te({ rel: "modulepreload", href: e }, a), na.set(u, e), t.querySelector(o) === null)) {
          switch (l) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (t.querySelector(uu(u)))
                return;
          }
          l = t.createElement("link"), Be(l, "link", e), Ce(l), t.head.appendChild(l);
        }
      }
    }
    function Gg(e, a, t) {
      ja.S(e, a, t);
      var l = Kl;
      if (l && e) {
        var o = vl(l).hoistableStyles, u = Pl(e);
        a = a || "default";
        var s = o.get(u);
        if (!s) {
          var f = { loading: 0, preload: null };
          if (s = l.querySelector(
            ou(u)
          ))
            f.loading = 5;
          else {
            e = te(
              { rel: "stylesheet", href: e, "data-precedence": a },
              t
            ), (t = na.get(u)) && Ur(e, t);
            var i = s = l.createElement("link");
            Ce(i), Be(i, "link", e), i._p = new Promise(function(r, g) {
              i.onload = r, i.onerror = g;
            }), i.addEventListener("load", function() {
              f.loading |= 1;
            }), i.addEventListener("error", function() {
              f.loading |= 2;
            }), f.loading |= 4, Qu(s, a, l);
          }
          s = {
            type: "stylesheet",
            instance: s,
            count: 1,
            state: f
          }, o.set(u, s);
        }
      }
    }
    function _g(e, a) {
      ja.X(e, a);
      var t = Kl;
      if (t && e) {
        var l = vl(t).hoistableScripts, o = Yl(e), u = l.get(o);
        u || (u = t.querySelector(uu(o)), u || (e = te({ src: e, async: !0 }, a), (a = na.get(o)) && qr(e, a), u = t.createElement("script"), Ce(u), Be(u, "link", e), t.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, l.set(o, u));
      }
    }
    function Xg(e, a) {
      ja.M(e, a);
      var t = Kl;
      if (t && e) {
        var l = vl(t).hoistableScripts, o = Yl(e), u = l.get(o);
        u || (u = t.querySelector(uu(o)), u || (e = te({ src: e, async: !0, type: "module" }, a), (a = na.get(o)) && qr(e, a), u = t.createElement("script"), Ce(u), Be(u, "link", e), t.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, l.set(o, u));
      }
    }
    function ac(e, a, t, l) {
      var o = (o = nt.current) ? Is(o) : null;
      if (!o) throw Error(S(446));
      switch (e) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof t.precedence == "string" && typeof t.href == "string" ? (a = Pl(t.href), t = vl(
            o
          ).hoistableStyles, l = t.get(a), l || (l = {
            type: "style",
            instance: null,
            count: 0,
            state: null
          }, t.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (t.rel === "stylesheet" && typeof t.href == "string" && typeof t.precedence == "string") {
            e = Pl(t.href);
            var u = vl(
              o
            ).hoistableStyles, s = u.get(e);
            if (s || (o = o.ownerDocument || o, s = {
              type: "stylesheet",
              instance: null,
              count: 0,
              state: { loading: 0, preload: null }
            }, u.set(e, s), (u = o.querySelector(
              ou(e)
            )) && !u._p && (s.instance = u, s.state.loading = 5), na.has(e) || (t = {
              rel: "preload",
              as: "style",
              href: t.href,
              crossOrigin: t.crossOrigin,
              integrity: t.integrity,
              media: t.media,
              hrefLang: t.hrefLang,
              referrerPolicy: t.referrerPolicy
            }, na.set(e, t), u || Vg(
              o,
              e,
              t,
              s.state
            ))), a && l === null)
              throw Error(S(528, ""));
            return s;
          }
          if (a && l !== null)
            throw Error(S(529, ""));
          return null;
        case "script":
          return a = t.async, t = t.src, typeof t == "string" && a && typeof a != "function" && typeof a != "symbol" ? (a = Yl(t), t = vl(
            o
          ).hoistableScripts, l = t.get(a), l || (l = {
            type: "script",
            instance: null,
            count: 0,
            state: null
          }, t.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
        default:
          throw Error(S(444, e));
      }
    }
    function Pl(e) {
      return 'href="' + sa(e) + '"';
    }
    function ou(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function Gm(e) {
      return te({}, e, {
        "data-precedence": e.precedence,
        precedence: null
      });
    }
    function Vg(e, a, t, l) {
      e.querySelector('link[rel="preload"][as="style"][' + a + "]") ? l.loading = 1 : (a = e.createElement("link"), l.preload = a, a.addEventListener("load", function() {
        return l.loading |= 1;
      }), a.addEventListener("error", function() {
        return l.loading |= 2;
      }), Be(a, "link", t), Ce(a), e.head.appendChild(a));
    }
    function Yl(e) {
      return '[src="' + sa(e) + '"]';
    }
    function uu(e) {
      return "script[async]" + e;
    }
    function tc(e, a, t) {
      if (a.count++, a.instance === null)
        switch (a.type) {
          case "style":
            var l = e.querySelector(
              'style[data-href~="' + sa(t.href) + '"]'
            );
            if (l)
              return a.instance = l, Ce(l), l;
            var o = te({}, t, {
              "data-href": t.href,
              "data-precedence": t.precedence,
              href: null,
              precedence: null
            });
            return l = (e.ownerDocument || e).createElement(
              "style"
            ), Ce(l), Be(l, "style", o), Qu(l, t.precedence, e), a.instance = l;
          case "stylesheet":
            o = Pl(t.href);
            var u = e.querySelector(
              ou(o)
            );
            if (u)
              return a.state.loading |= 4, a.instance = u, Ce(u), u;
            l = Gm(t), (o = na.get(o)) && Ur(l, o), u = (e.ownerDocument || e).createElement("link"), Ce(u);
            var s = u;
            return s._p = new Promise(function(f, i) {
              s.onload = f, s.onerror = i;
            }), Be(u, "link", l), a.state.loading |= 4, Qu(u, t.precedence, e), a.instance = u;
          case "script":
            return u = Yl(t.src), (o = e.querySelector(
              uu(u)
            )) ? (a.instance = o, Ce(o), o) : (l = t, (o = na.get(u)) && (l = te({}, t), qr(l, o)), e = e.ownerDocument || e, o = e.createElement("script"), Ce(o), Be(o, "link", l), e.head.appendChild(o), a.instance = o);
          case "void":
            return null;
          default:
            throw Error(S(443, a.type));
        }
      else
        a.type === "stylesheet" && (a.state.loading & 4) === 0 && (l = a.instance, a.state.loading |= 4, Qu(l, t.precedence, e));
      return a.instance;
    }
    function Qu(e, a, t) {
      for (var l = t.querySelectorAll(
        'link[rel="stylesheet"][data-precedence],style[data-precedence]'
      ), o = l.length ? l[l.length - 1] : null, u = o, s = 0; s < l.length; s++) {
        var f = l[s];
        if (f.dataset.precedence === a) u = f;
        else if (u !== o) break;
      }
      u ? u.parentNode.insertBefore(e, u.nextSibling) : (a = t.nodeType === 9 ? t.head : t, a.insertBefore(e, a.firstChild));
    }
    function Ur(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.title == null && (e.title = a.title);
    }
    function qr(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.integrity == null && (e.integrity = a.integrity);
    }
    var Ju = null;
    function lc(e, a, t) {
      if (Ju === null) {
        var l = /* @__PURE__ */ new Map(), o = Ju = /* @__PURE__ */ new Map();
        o.set(t, l);
      } else
        o = Ju, l = o.get(t), l || (l = /* @__PURE__ */ new Map(), o.set(t, l));
      if (l.has(e)) return l;
      for (l.set(e, null), t = t.getElementsByTagName(e), o = 0; o < t.length; o++) {
        var u = t[o];
        if (!(u[Jo] || u[Ae] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
          var s = u.getAttribute(a) || "";
          s = e + s;
          var f = l.get(s);
          f ? f.push(u) : l.set(s, [u]);
        }
      }
      return l;
    }
    function oc(e, a, t) {
      e = e.ownerDocument || e, e.head.insertBefore(
        t,
        a === "title" ? e.querySelector("head > title") : null
      );
    }
    function Wg(e, a, t) {
      if (t === 1 || a.itemProp != null) return !1;
      switch (e) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (typeof a.precedence != "string" || typeof a.href != "string" || a.href === "")
            break;
          return !0;
        case "link":
          if (typeof a.rel != "string" || typeof a.href != "string" || a.href === "" || a.onLoad || a.onError)
            break;
          return a.rel === "stylesheet" ? (e = a.disabled, typeof a.precedence == "string" && e == null) : !0;
        case "script":
          if (a.async && typeof a.async != "function" && typeof a.async != "symbol" && !a.onLoad && !a.onError && a.src && typeof a.src == "string")
            return !0;
      }
      return !1;
    }
    function _m(e) {
      return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
    }
    function Kg(e, a, t, l) {
      if (t.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (t.state.loading & 4) === 0) {
        if (t.instance === null) {
          var o = Pl(l.href), u = a.querySelector(
            ou(o)
          );
          if (u) {
            a = u._p, a !== null && typeof a == "object" && typeof a.then == "function" && (e.count++, e = ks.bind(e), a.then(e, e)), t.state.loading |= 4, t.instance = u, Ce(u);
            return;
          }
          u = a.ownerDocument || a, l = Gm(l), (o = na.get(o)) && Ur(l, o), u = u.createElement("link"), Ce(u);
          var s = u;
          s._p = new Promise(function(f, i) {
            s.onload = f, s.onerror = i;
          }), Be(u, "link", l), t.instance = u;
        }
        e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(t, a), (a = t.state.preload) && (t.state.loading & 3) === 0 && (e.count++, t = ks.bind(e), a.addEventListener("load", t), a.addEventListener("error", t));
      }
    }
    var Zf = 0;
    function Yg(e, a) {
      return e.stylesheets && e.count === 0 && $u(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(t) {
        var l = setTimeout(function() {
          if (e.stylesheets && $u(e, e.stylesheets), e.unsuspend) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        }, 6e4 + a);
        0 < e.imgBytes && Zf === 0 && (Zf = 62500 * Mg());
        var o = setTimeout(
          function() {
            if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && $u(e, e.stylesheets), e.unsuspend)) {
              var u = e.unsuspend;
              e.unsuspend = null, u();
            }
          },
          (e.imgBytes > Zf ? 50 : 800) + a
        );
        return e.unsuspend = t, function() {
          e.unsuspend = null, clearTimeout(l), clearTimeout(o);
        };
      } : null;
    }
    function ks() {
      if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
        if (this.stylesheets) $u(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          this.unsuspend = null, e();
        }
      }
    }
    var As = null;
    function $u(e, a) {
      e.stylesheets = null, e.unsuspend !== null && (e.count++, As = /* @__PURE__ */ new Map(), a.forEach(jg, e), As = null, ks.call(e));
    }
    function jg(e, a) {
      if (!(a.state.loading & 4)) {
        var t = As.get(e);
        if (t) var l = t.get(null);
        else {
          t = /* @__PURE__ */ new Map(), As.set(e, t);
          for (var o = e.querySelectorAll(
            "link[data-precedence],style[data-precedence]"
          ), u = 0; u < o.length; u++) {
            var s = o[u];
            (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (t.set(s.dataset.precedence, s), l = s);
          }
          l && t.set(null, l);
        }
        o = a.instance, s = o.getAttribute("data-precedence"), u = t.get(s) || l, u === l && t.set(null, o), t.set(s, o), this.count++, l = ks.bind(this), o.addEventListener("load", l), o.addEventListener("error", l), u ? u.parentNode.insertBefore(o, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(o, e.firstChild)), a.state.loading |= 4;
      }
    }
    var Vo = {
      $$typeof: za,
      Provider: null,
      Consumer: null,
      _currentValue: qt,
      _currentValue2: qt,
      _threadCount: 0
    };
    function Zg(e, a, t, l, o, u, s, f, i) {
      this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Sf(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Sf(0), this.hiddenUpdates = Sf(null), this.identifierPrefix = l, this.onUncaughtError = o, this.onCaughtError = u, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = i, this.incompleteTransitions = /* @__PURE__ */ new Map();
    }
    function Xm(e, a, t, l, o, u, s, f, i, r, g, y) {
      return e = new Zg(
        e,
        a,
        t,
        s,
        i,
        r,
        g,
        y,
        f
      ), a = 1, u === !0 && (a |= 24), u = Ke(3, null, null, a), e.current = u, u.stateNode = e, a = rr(), a.refCount++, e.pooledCache = a, a.refCount++, u.memoizedState = {
        element: l,
        isDehydrated: t,
        cache: a
      }, cr(u), e;
    }
    function Vm(e) {
      return e ? (e = wl, e) : wl;
    }
    function Wm(e, a, t, l, o, u) {
      o = Vm(o), l.context === null ? l.context = o : l.pendingContext = o, l = pt(a), l.payload = { element: t }, u = u === void 0 ? null : u, u !== null && (l.callback = u), t = mt(e, l, a), t !== null && (Ge(t, e, a), Io(t, e, a));
    }
    function uc(e, a) {
      if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var t = e.retryLane;
        e.retryLane = t !== 0 && t < a ? t : a;
      }
    }
    function zr(e, a) {
      uc(e, a), (e = e.alternate) && uc(e, a);
    }
    function Km(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = Zt(e, 67108864);
        a !== null && Ge(a, e, 67108864), zr(e, 67108864);
      }
    }
    function sc(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = Je();
        a = ji(a);
        var t = Zt(e, a);
        t !== null && Ge(t, e, a), zr(e, a);
      }
    }
    var Ms = !0;
    function Qg(e, a, t, l) {
      var o = R.T;
      R.T = null;
      var u = X.p;
      try {
        X.p = 2, Nr(e, a, t, l);
      } finally {
        X.p = u, R.T = o;
      }
    }
    function Jg(e, a, t, l) {
      var o = R.T;
      R.T = null;
      var u = X.p;
      try {
        X.p = 8, Nr(e, a, t, l);
      } finally {
        X.p = u, R.T = o;
      }
    }
    function Nr(e, a, t, l) {
      if (Ms) {
        var o = Xi(l);
        if (o === null)
          Yf(
            e,
            a,
            l,
            Ts,
            t
          ), fc(e, l);
        else if (eL(
          o,
          e,
          a,
          t,
          l
        ))
          l.stopPropagation();
        else if (fc(e, l), a & 4 && -1 < $g.indexOf(e)) {
          for (; o !== null; ) {
            var u = _l(o);
            if (u !== null)
              switch (u.tag) {
                case 3:
                  if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                    var s = Et(u.pendingLanes);
                    if (s !== 0) {
                      var f = u;
                      for (f.pendingLanes |= 2, f.entangledLanes |= 2; s; ) {
                        var i = 1 << 31 - Qe(s);
                        f.entanglements[1] |= i, s &= ~i;
                      }
                      Ia(u), (_ & 6) === 0 && (ys = je() + 500, lu(0, !1));
                    }
                  }
                  break;
                case 31:
                case 13:
                  f = Zt(u, 2), f !== null && Ge(f, u, 2), Gs(), zr(u, 2);
              }
            if (u = Xi(l), u === null && Yf(
              e,
              a,
              l,
              Ts,
              t
            ), u === o) break;
            o = u;
          }
          o !== null && l.stopPropagation();
        } else
          Yf(
            e,
            a,
            l,
            null,
            t
          );
      }
    }
    function Xi(e) {
      return e = $i(e), Pr(e);
    }
    var Ts = null;
    function Pr(e) {
      if (Ts = null, e = ml(e), e !== null) {
        var a = Yo(e);
        if (a === null) e = null;
        else {
          var t = a.tag;
          if (t === 13) {
            if (e = pc(a), e !== null) return e;
            e = null;
          } else if (t === 31) {
            if (e = mc(a), e !== null) return e;
            e = null;
          } else if (t === 3) {
            if (a.stateNode.current.memoizedState.isDehydrated)
              return a.tag === 3 ? a.stateNode.containerInfo : null;
            e = null;
          } else a !== e && (e = null);
        }
      }
      return Ts = e, null;
    }
    function Ym(e) {
      switch (e) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch (P1()) {
            case yc:
              return 2;
            case xc:
              return 8;
            case os:
            case F1:
              return 32;
            case wc:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Vi = !1, Lt = null, yt = null, xt = null, Wo = /* @__PURE__ */ new Map(), Ko = /* @__PURE__ */ new Map(), ut = [], $g = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
      " "
    );
    function fc(e, a) {
      switch (e) {
        case "focusin":
        case "focusout":
          Lt = null;
          break;
        case "dragenter":
        case "dragleave":
          yt = null;
          break;
        case "mouseover":
        case "mouseout":
          xt = null;
          break;
        case "pointerover":
        case "pointerout":
          Wo.delete(a.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Ko.delete(a.pointerId);
      }
    }
    function mo(e, a, t, l, o, u) {
      return e === null || e.nativeEvent !== u ? (e = {
        blockedOn: a,
        domEventName: t,
        eventSystemFlags: l,
        nativeEvent: u,
        targetContainers: [o]
      }, a !== null && (a = _l(a), a !== null && Km(a)), e) : (e.eventSystemFlags |= l, a = e.targetContainers, o !== null && a.indexOf(o) === -1 && a.push(o), e);
    }
    function eL(e, a, t, l, o) {
      switch (a) {
        case "focusin":
          return Lt = mo(
            Lt,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "dragenter":
          return yt = mo(
            yt,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "mouseover":
          return xt = mo(
            xt,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "pointerover":
          var u = o.pointerId;
          return Wo.set(
            u,
            mo(
              Wo.get(u) || null,
              e,
              a,
              t,
              l,
              o
            )
          ), !0;
        case "gotpointercapture":
          return u = o.pointerId, Ko.set(
            u,
            mo(
              Ko.get(u) || null,
              e,
              a,
              t,
              l,
              o
            )
          ), !0;
      }
      return !1;
    }
    function jm(e) {
      var a = ml(e.target);
      if (a !== null) {
        var t = Yo(a);
        if (t !== null) {
          if (a = t.tag, a === 13) {
            if (a = pc(t), a !== null) {
              e.blockedOn = a, _d(e.priority, function() {
                sc(t);
              });
              return;
            }
          } else if (a === 31) {
            if (a = mc(t), a !== null) {
              e.blockedOn = a, _d(e.priority, function() {
                sc(t);
              });
              return;
            }
          } else if (a === 3 && t.stateNode.current.memoizedState.isDehydrated) {
            e.blockedOn = t.tag === 3 ? t.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function es(e) {
      if (e.blockedOn !== null) return !1;
      for (var a = e.targetContainers; 0 < a.length; ) {
        var t = Xi(e.nativeEvent);
        if (t === null) {
          t = e.nativeEvent;
          var l = new t.constructor(
            t.type,
            t
          );
          ri = l, t.target.dispatchEvent(l), ri = null;
        } else
          return a = _l(t), a !== null && Km(a), e.blockedOn = t, !1;
        a.shift();
      }
      return !0;
    }
    function ic(e, a, t) {
      es(e) && t.delete(a);
    }
    function aL() {
      Vi = !1, Lt !== null && es(Lt) && (Lt = null), yt !== null && es(yt) && (yt = null), xt !== null && es(xt) && (xt = null), Wo.forEach(ic), Ko.forEach(ic);
    }
    function zu(e, a) {
      e.blockedOn === a && (e.blockedOn = null, Vi || (Vi = !0, Le.unstable_scheduleCallback(
        Le.unstable_NormalPriority,
        aL
      )));
    }
    var Nu = null;
    function rc(e) {
      Nu !== e && (Nu = e, Le.unstable_scheduleCallback(
        Le.unstable_NormalPriority,
        function() {
          Nu === e && (Nu = null);
          for (var a = 0; a < e.length; a += 3) {
            var t = e[a], l = e[a + 1], o = e[a + 2];
            if (typeof l != "function") {
              if (Pr(l || t) === null)
                continue;
              break;
            }
            var u = _l(t);
            u !== null && (e.splice(a, 3), a -= 3, Ii(
              u,
              {
                pending: !0,
                data: o,
                method: t.method,
                action: l
              },
              l,
              o
            ));
          }
        }
      ));
    }
    function Fl(e) {
      function a(i) {
        return zu(i, e);
      }
      Lt !== null && zu(Lt, e), yt !== null && zu(yt, e), xt !== null && zu(xt, e), Wo.forEach(a), Ko.forEach(a);
      for (var t = 0; t < ut.length; t++) {
        var l = ut[t];
        l.blockedOn === e && (l.blockedOn = null);
      }
      for (; 0 < ut.length && (t = ut[0], t.blockedOn === null); )
        jm(t), t.blockedOn === null && ut.shift();
      if (t = (e.ownerDocument || e).$$reactFormReplay, t != null)
        for (l = 0; l < t.length; l += 3) {
          var o = t[l], u = t[l + 1], s = o[_e] || null;
          if (typeof u == "function")
            s || rc(t);
          else if (s) {
            var f = null;
            if (u && u.hasAttribute("formAction")) {
              if (o = u, s = u[_e] || null)
                f = s.formAction;
              else if (Pr(o) !== null) continue;
            } else f = s.action;
            typeof f == "function" ? t[l + 1] = f : (t.splice(l, 3), l -= 3), rc(t);
          }
        }
    }
    function Zm() {
      function e(u) {
        u.canIntercept && u.info === "react-transition" && u.intercept({
          handler: function() {
            return new Promise(function(s) {
              return o = s;
            });
          },
          focusReset: "manual",
          scroll: "manual"
        });
      }
      function a() {
        o !== null && (o(), o = null), l || setTimeout(t, 20);
      }
      function t() {
        if (!l && !navigation.transition) {
          var u = navigation.currentEntry;
          u && u.url != null && navigation.navigate(u.url, {
            state: u.getState(),
            info: "react-transition",
            history: "replace"
          });
        }
      }
      if (typeof navigation == "object") {
        var l = !1, o = null;
        return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", a), navigation.addEventListener("navigateerror", a), setTimeout(t, 100), function() {
          l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", a), navigation.removeEventListener("navigateerror", a), o !== null && (o(), o = null);
        };
      }
    }
    function Fr(e) {
      this._internalRoot = e;
    }
    Vs.prototype.render = Fr.prototype.render = function(e) {
      var a = this._internalRoot;
      if (a === null) throw Error(S(409));
      var t = a.current, l = Je();
      Wm(t, l, e, a, null, null);
    };
    Vs.prototype.unmount = Fr.prototype.unmount = function() {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var a = e.containerInfo;
        Wm(e.current, 2, null, e, null, null), Gs(), a[Gl] = null;
      }
    };
    function Vs(e) {
      this._internalRoot = e;
    }
    Vs.prototype.unstable_scheduleHydration = function(e) {
      if (e) {
        var a = Ic();
        e = { blockedOn: null, target: e, priority: a };
        for (var t = 0; t < ut.length && a !== 0 && a < ut[t].priority; t++) ;
        ut.splice(t, 0, e), t === 0 && jm(e);
      }
    };
    var dc = nc.version;
    if (dc !== "19.2.8")
      throw Error(
        S(
          527,
          dc,
          "19.2.8"
        )
      );
    X.findDOMNode = function(e) {
      var a = e._reactInternals;
      if (a === void 0)
        throw typeof e.render == "function" ? Error(S(188)) : (e = Object.keys(e).join(","), Error(S(268, e)));
      return e = O1(a), e = e !== null ? hc(e) : null, e = e === null ? null : e.stateNode, e;
    };
    var tL = {
      bundleType: 0,
      version: "19.2.8",
      rendererPackageName: "react-dom",
      currentDispatcherRef: R,
      reconcilerVersion: "19.2.8"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (ho = __REACT_DEVTOOLS_GLOBAL_HOOK__, !ho.isDisabled && ho.supportsFiber))
      try {
        jo = ho.inject(
          tL
        ), Ze = ho;
      } catch {
      }
    var ho;
    Ws.createRoot = function(e, a) {
      if (!cc(e)) throw Error(S(299));
      var t = !1, l = "", o = Fp, u = Gp, s = _p;
      return a != null && (a.unstable_strictMode === !0 && (t = !0), a.identifierPrefix !== void 0 && (l = a.identifierPrefix), a.onUncaughtError !== void 0 && (o = a.onUncaughtError), a.onCaughtError !== void 0 && (u = a.onCaughtError), a.onRecoverableError !== void 0 && (s = a.onRecoverableError)), a = Xm(
        e,
        1,
        !1,
        null,
        null,
        t,
        l,
        null,
        o,
        u,
        s,
        Zm
      ), e[Gl] = a.current, Hr(e), new Fr(a);
    };
    Ws.hydrateRoot = function(e, a, t) {
      if (!cc(e)) throw Error(S(299));
      var l = !1, o = "", u = Fp, s = Gp, f = _p, i = null;
      return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (o = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError), t.formState !== void 0 && (i = t.formState)), a = Xm(
        e,
        1,
        !0,
        a,
        t ?? null,
        l,
        o,
        i,
        u,
        s,
        f,
        Zm
      ), a.context = Vm(null), t = a.current, l = Je(), l = ji(l), o = pt(l), o.callback = null, mt(t, o, l), t = l, a.current.lanes = t, Qo(a, t), Ia(a), e[Gl] = a.current, Hr(e), new Vs(a);
    };
    Ws.version = "19.2.8";
  });

  // node_modules/react-dom/client.js
  var eh = ya((RL, $m) => {
    "use strict";
    function Jm() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Jm);
        } catch (e) {
          console.error(e);
        }
    }
    Jm(), $m.exports = Qm();
  });

  // node_modules/react/cjs/react-jsx-runtime.production.js
  var sh = ya((Ys) => {
    "use strict";
    var iL = /* @__PURE__ */ Symbol.for("react.transitional.element"), rL = /* @__PURE__ */ Symbol.for("react.fragment");
    function uh(e, a, t) {
      var l = null;
      if (t !== void 0 && (l = "" + t), a.key !== void 0 && (l = "" + a.key), "key" in a) {
        t = {};
        for (var o in a)
          o !== "key" && (t[o] = a[o]);
      } else t = a;
      return a = t.ref, {
        $$typeof: iL,
        type: e,
        key: l,
        ref: a !== void 0 ? a : null,
        props: t
      };
    }
    Ys.Fragment = rL;
    Ys.jsx = uh;
    Ys.jsxs = uh;
  });

  // node_modules/react/jsx-runtime.js
  var ih = ya((VL, fh) => {
    "use strict";
    fh.exports = sh();
  });

  // shopify/runtime/client.tsx
  var Tt = he(de()), u1 = he(eh());

  // src/components/storefront/Storefront.tsx
  var we = he(de());

  // shopify/runtime/router.tsx
  var fu = he(de());

  // src/components/storefront/launch-styles.ts
  var ah = [
    {
      id: "m01",
      slug: "men-s-athletic-t-shirt",
      name: "Men\u2019s Athletic T-Shirt",
      group: "Men",
      type: "Tops",
      priceMinor: 3800,
      colours: [
        {
          name: "Black",
          hex: "#0a0c0c",
          sku: "M01-BLACK",
          shopifyId: "68313349456194",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m01-black-front.png?v=1795586183",
          backImage: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m01-black-back.png?v=1795586177"
        },
        {
          name: "White",
          hex: "#eff1f1",
          sku: "M01-WHITE",
          shopifyId: "68313349488962",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m01-white-front.png?v=1795586158",
          backImage: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m01-white-back.png?v=1795586152"
        },
        {
          name: "Navy Blue",
          hex: "#274056",
          sku: "M01-NAVY-BLUE",
          shopifyId: "68313349521730",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m01-navy-blue-front.png?v=1795586170",
          backImage: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m01-navy-blue-back.png?v=1795586164"
        },
        {
          name: "Light Gray",
          hex: "#cfcfcf",
          sku: "M01-LIGHT-GRAY",
          shopifyId: "68313349554498",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m01-light-gray-front.png?v=1795586146",
          backImage: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m01-light-gray-back.png?v=1795586139"
        }
      ]
    },
    {
      id: "m02",
      slug: "men-s-athletic-shorts-won-of-one",
      name: "Men\u2019s Athletic Shorts \u2014 WON OF ONE",
      group: "Men",
      type: "Shorts",
      priceMinor: 3900,
      colours: [
        {
          name: "Black",
          hex: "#151515",
          sku: "M02-BLACK",
          shopifyId: "68313350177090",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m02-black-front.png?v=1795586194",
          backImage: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m02-black-back.png?v=1795586188"
        },
        {
          name: "Army Green",
          hex: "#3d3f2f",
          sku: "M02-ARMY-GREEN",
          shopifyId: "68313350209858",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m02-army-green-front.png?v=1795586208",
          backImage: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m02-army-green-back.png?v=1795586202"
        },
        {
          name: "Khaki",
          hex: "#a49e84",
          sku: "M02-KHAKI",
          shopifyId: "68313350242626",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m02-khaki-front.png?v=1795586219",
          backImage: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m02-khaki-back.png?v=1795586214"
        }
      ]
    },
    {
      id: "m03",
      slug: "men-s-athletic-shorts-wo1",
      name: "Men\u2019s Athletic Shorts \u2014 WO1",
      group: "Men",
      type: "Shorts",
      priceMinor: 3500,
      colours: [
        {
          name: "Black",
          hex: "#212121",
          sku: "M03-BLACK",
          shopifyId: "68313350472002",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m03-black-placeholder.jpg?v=1795466030"
        },
        {
          name: "Light Gray",
          hex: "#c0c3c8",
          sku: "M03-LIGHT-GRAY",
          shopifyId: "68313350504770",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m03-light-gray-placeholder.jpg?v=1795466029"
        },
        {
          name: "Blue",
          hex: "#225b78",
          sku: "M03-BLUE",
          shopifyId: "68313350537538",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m03-blue-placeholder.jpg?v=1795466030"
        }
      ]
    },
    {
      id: "m04",
      slug: "men-s-compression-shorts",
      name: "Men\u2019s Compression Shorts",
      group: "Men",
      type: "Shorts",
      priceMinor: 2900,
      colours: [
        {
          name: "Black",
          hex: "#202020",
          sku: "M04-BLACK",
          shopifyId: "68313350701378",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m04-black-placeholder.jpg?v=1795466035"
        },
        {
          name: "White",
          hex: "#e4e5e8",
          sku: "M04-WHITE",
          shopifyId: "68313350734146",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m04-white-placeholder.jpg?v=1795466035"
        }
      ]
    },
    {
      id: "m05",
      slug: "men-s-quarter-zip-drop-shoulder-sweatshirt",
      name: "Men\u2019s Quarter-Zip Drop Shoulder Sweatshirt",
      group: "Men",
      type: "Outerwear",
      priceMinor: 6500,
      colours: [
        {
          name: "Black",
          hex: "#161618",
          sku: "M05-BLACK",
          shopifyId: "68313351029058",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m05-black-placeholder.jpg?v=1795466042"
        },
        {
          name: "White",
          hex: "#F4F3EF",
          sku: "M05-WHITE",
          shopifyId: "68313710297410",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m05-white-colour-preview.png?v=1795474765"
        },
        {
          name: "Beige",
          hex: "#D9CCB5",
          sku: "M05-BEIGE",
          shopifyId: "68313710330178",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m05-beige-colour-preview.png?v=1795474776"
        }
      ]
    },
    {
      id: "w01",
      slug: "women-s-athletic-t-shirt",
      name: "Women\u2019s Athletic T-Shirt",
      group: "Women",
      type: "Tops",
      priceMinor: 3800,
      colours: [
        {
          name: "Royal Blue",
          hex: "#162337",
          sku: "W01-ROYAL-BLUE",
          shopifyId: "68313352339778",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w01-royal-blue-placeholder.jpg?v=1795466048"
        },
        {
          name: "Coffee Brown",
          hex: "#2f241e",
          sku: "W01-COFFEE-BROWN",
          shopifyId: "68313352372546",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w01-coffee-brown-placeholder.jpg?v=1795466047"
        },
        {
          name: "Wine Red",
          hex: "#6b122a",
          sku: "W01-WINE-RED",
          shopifyId: "68313352405314",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w01-wine-red-placeholder.jpg?v=1795466048"
        }
      ]
    },
    {
      id: "w02",
      slug: "women-s-cropped-athletic-t-shirt",
      name: "Women\u2019s Cropped Athletic T-Shirt",
      group: "Women",
      type: "Tops",
      priceMinor: 3400,
      colours: [
        {
          name: "Navy Blue",
          hex: "#1c2238",
          sku: "W02-NAVY-BLUE",
          shopifyId: "68313352634690",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w02-navy-blue-placeholder.jpg?v=1795466053"
        },
        {
          name: "Coffee Brown",
          hex: "#4a3b34",
          sku: "W02-COFFEE-BROWN",
          shopifyId: "68313352667458",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w02-coffee-brown-placeholder.jpg?v=1795466053"
        },
        {
          name: "Black",
          hex: "#212121",
          sku: "W02-BLACK",
          shopifyId: "68313352700226",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w02-black-placeholder.jpg?v=1795466052"
        },
        {
          name: "White",
          hex: "#f3f4ef",
          sku: "W02-WHITE",
          shopifyId: "68313352732994",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w02-white-placeholder.jpg?v=1795466052"
        }
      ]
    },
    {
      id: "w03",
      slug: "women-s-cross-back-tank-won-of-one",
      name: "Women\u2019s Cross-Back Tank \u2014 WON OF ONE",
      group: "Women",
      type: "Tops",
      priceMinor: 4400,
      colours: [
        {
          name: "Black",
          hex: "#0c0c0c",
          sku: "W03-BLACK",
          shopifyId: "68313353126210",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w03-black-placeholder.jpg?v=1795466056"
        },
        {
          name: "White",
          hex: "#F4F3EF",
          sku: "W03-WHITE",
          shopifyId: "68313710362946",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w03-white-colour-preview.png?v=1795474781"
        },
        {
          name: "Pink",
          hex: "#f5dfe2",
          sku: "W03-PINK",
          shopifyId: "68313353158978",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w03-pink-placeholder.jpg?v=1795466056"
        },
        {
          name: "Navy Blue",
          hex: "#1d2f3d",
          sku: "W03-NAVY-BLUE",
          shopifyId: "68313353191746",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w03-navy-blue-placeholder.jpg?v=1795466056"
        },
        {
          name: "Dark Purple",
          hex: "#7f7689",
          sku: "W03-DARK-PURPLE",
          shopifyId: "68313353224514",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w03-dark-purple-placeholder.jpg?v=1795466056"
        },
        {
          name: "Dark Brown",
          hex: "#3f3a34",
          sku: "W03-DARK-BROWN",
          shopifyId: "68313353257282",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w03-dark-brown-placeholder.jpg?v=1795466056"
        }
      ]
    },
    {
      id: "w04",
      slug: "women-s-cross-back-tank-wo1",
      name: "Women\u2019s Cross-Back Tank \u2014 WO1",
      group: "Women",
      type: "Tops",
      priceMinor: 4400,
      colours: [
        {
          name: "Black",
          hex: "#0c0c0c",
          sku: "W04-BLACK",
          shopifyId: "68313353421122",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w04-black-placeholder.jpg?v=1795466060"
        },
        {
          name: "White",
          hex: "#F4F3EF",
          sku: "W04-WHITE",
          shopifyId: "68313710395714",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w04-white-colour-preview.png?v=1795474787"
        },
        {
          name: "Pink",
          hex: "#f5dfe2",
          sku: "W04-PINK",
          shopifyId: "68313353453890",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w04-pink-placeholder.jpg?v=1795466060"
        },
        {
          name: "Navy Blue",
          hex: "#1d2f3d",
          sku: "W04-NAVY-BLUE",
          shopifyId: "68313353486658",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w04-navy-blue-placeholder.jpg?v=1795466060"
        },
        {
          name: "Dark Purple",
          hex: "#7f7689",
          sku: "W04-DARK-PURPLE",
          shopifyId: "68313353519426",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w04-dark-purple-placeholder.jpg?v=1795466060"
        },
        {
          name: "Dark Brown",
          hex: "#3f3a34",
          sku: "W04-DARK-BROWN",
          shopifyId: "68313353552194",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w04-dark-brown-placeholder.jpg?v=1795466060"
        }
      ]
    },
    {
      id: "w05",
      slug: "women-s-wide-leg-sweatpants",
      name: "Women\u2019s Wide-Leg Sweatpants",
      group: "Women",
      type: "Bottoms",
      priceMinor: 6900,
      colours: [
        {
          name: "Black",
          hex: "#111417",
          sku: "W05-BLACK",
          shopifyId: "68313353781570",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w05-black-placeholder.jpg?v=1795466065"
        },
        {
          name: "Heather Gray",
          hex: "#dfddd6",
          sku: "W05-HEATHER-GRAY",
          shopifyId: "68313353814338",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w05-heather-gray-placeholder.jpg?v=1795466065"
        },
        {
          name: "Pink",
          hex: "#f8d5ce",
          sku: "W05-PINK",
          shopifyId: "68313353847106",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w05-pink-placeholder.jpg?v=1795466065"
        },
        {
          name: "Brown",
          hex: "#3c3024",
          sku: "W05-BROWN",
          shopifyId: "68313353879874",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w05-brown-placeholder.jpg?v=1795466065"
        }
      ]
    },
    {
      id: "w06",
      slug: "women-s-full-zip-sports-jacket",
      name: "Women\u2019s Full-Zip Sports Jacket",
      group: "Women",
      type: "Outerwear",
      priceMinor: 7900,
      colours: [
        {
          name: "Black",
          hex: "#111417",
          sku: "W06-BLACK",
          shopifyId: "68313354109250",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w06-black-placeholder.jpg?v=1795466070"
        },
        {
          name: "Heather Gray",
          hex: "#dfddd6",
          sku: "W06-HEATHER-GRAY",
          shopifyId: "68313354142018",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w06-heather-gray-placeholder.jpg?v=1795466070"
        },
        {
          name: "Pink",
          hex: "#f8d5ce",
          sku: "W06-PINK",
          shopifyId: "68313354174786",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w06-pink-placeholder.jpg?v=1795466070"
        },
        {
          name: "Brown",
          hex: "#3c3024",
          sku: "W06-BROWN",
          shopifyId: "68313354207554",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w06-brown-placeholder.jpg?v=1795466070"
        }
      ]
    },
    {
      id: "w07",
      slug: "women-s-lycra-yoga-flared-leggings",
      name: "Women\u2019s Lycra Yoga Flared Leggings",
      group: "Women",
      type: "Bottoms",
      priceMinor: 6900,
      colours: [
        {
          name: "Black",
          hex: "#1d1e20",
          sku: "W07-BLACK",
          shopifyId: "68313354338626",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w07-black-placeholder.jpg?v=1795466074"
        },
        {
          name: "Pink",
          hex: "#fbdbdc",
          sku: "W07-PINK",
          shopifyId: "68313354371394",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w07-pink-placeholder.jpg?v=1795466074"
        },
        {
          name: "Khaki",
          hex: "#aea294",
          sku: "W07-KHAKI",
          shopifyId: "68313354404162",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w07-khaki-placeholder.jpg?v=1795466074"
        },
        {
          name: "Light Purple",
          hex: "#d4c7e5",
          sku: "W07-LIGHT-PURPLE",
          shopifyId: "68313354436930",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w07-light-purple-placeholder.jpg?v=1795466074"
        },
        {
          name: "Caramel",
          hex: "#9a5f3d",
          sku: "W07-CARAMEL",
          shopifyId: "68313354469698",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w07-caramel-placeholder.jpg?v=1795466074"
        }
      ]
    },
    {
      id: "w08",
      slug: "women-s-lycra-high-waisted-leggings",
      name: "Women\u2019s Lycra High-Waisted Leggings",
      group: "Women",
      type: "Bottoms",
      priceMinor: 5900,
      colours: [
        {
          name: "Black",
          hex: "#18181a",
          sku: "W08-BLACK",
          shopifyId: "68313354666306",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w08-black-placeholder.jpg?v=1795466078"
        },
        {
          name: "Pink",
          hex: "#f5d7d9",
          sku: "W08-PINK",
          shopifyId: "68313354699074",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w08-pink-placeholder.jpg?v=1795466078"
        },
        {
          name: "Khaki",
          hex: "#e4ceb6",
          sku: "W08-KHAKI",
          shopifyId: "68313354731842",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w08-khaki-placeholder.jpg?v=1795466078"
        },
        {
          name: "Light Purple",
          hex: "#CEBEDB",
          sku: "W08-LIGHT-PURPLE",
          shopifyId: "68313710428482",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w08-light-purple-colour-preview.png?v=1795474792"
        },
        {
          name: "Caramel",
          hex: "#ba744c",
          sku: "W08-CARAMEL",
          shopifyId: "68313354764610",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w08-caramel-placeholder.jpg?v=1795466078"
        }
      ]
    },
    {
      id: "u01",
      slug: "essential-sorona-boxy-t-shirt",
      name: "Essential Sorona Boxy T-Shirt",
      group: "Unisex",
      type: "Tops",
      priceMinor: 3800,
      colours: [
        {
          name: "Black",
          hex: "#222222",
          sku: "U01-BLACK",
          shopifyId: "68313355223362",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/u01-black-placeholder.jpg?v=1795466083"
        },
        {
          name: "White",
          hex: "#f6f6f8",
          sku: "U01-WHITE",
          shopifyId: "68313355256130",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/u01-white-placeholder.jpg?v=1795466083"
        },
        {
          name: "Dark Blue",
          hex: "#1a202e",
          sku: "U01-DARK-BLUE",
          shopifyId: "68313355288898",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/u01-dark-blue-placeholder.jpg?v=1795466083"
        },
        {
          name: "Charcoal",
          hex: "#4f5052",
          sku: "U01-CHARCOAL",
          shopifyId: "68313355321666",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/u01-charcoal-placeholder.jpg?v=1795466083"
        }
      ]
    },
    {
      id: "u02",
      slug: "unisex-sorona-boxy-t-shirt",
      name: "Unisex Sorona Boxy T-Shirt",
      group: "Unisex",
      type: "Tops",
      priceMinor: 3700,
      colours: [
        {
          name: "Black",
          hex: "#1b1c1e",
          sku: "U02-BLACK",
          shopifyId: "68313355485506",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/u02-black-placeholder.jpg?v=1795466086"
        },
        {
          name: "White",
          hex: "#f3f3f3",
          sku: "U02-WHITE",
          shopifyId: "68313355518274",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/u02-white-placeholder.jpg?v=1795466086"
        },
        {
          name: "Dark Blue",
          hex: "#273447",
          sku: "U02-DARK-BLUE",
          shopifyId: "68313710461250",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/u02-dark-blue-colour-preview.png?v=1795474798"
        },
        {
          name: "Charcoal",
          hex: "#515256",
          sku: "U02-CHARCOAL",
          shopifyId: "68313710494018",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/u02-charcoal-colour-preview.png?v=1795474804"
        }
      ]
    }
  ];

  // src/components/storefront/product-presentation.ts
  var th = {
    m01: { name: "Won Of One Performance T-Shirt", categoryLabel: "Men\u2019s Athletic T-Shirt" },
    m02: { name: "Won Of One Performance Shorts - Wordmark", categoryLabel: "Men\u2019s Athletic Shorts" },
    m03: { name: "Won Of One Performance Shorts - Logo", categoryLabel: "Men\u2019s Athletic Shorts" },
    m04: { name: "Won Of One Compression Shorts", categoryLabel: "Men\u2019s Compression Shorts" },
    m05: { name: "Won Of One Quarter-Zip Sweatshirt", categoryLabel: "Men\u2019s Quarter-Zip Sweatshirt" },
    w01: { name: "Won Of One Performance T-Shirt", categoryLabel: "Women\u2019s Athletic T-Shirt" },
    w02: { name: "Won Of One Cropped Performance Tee", categoryLabel: "Women\u2019s Cropped Athletic T-Shirt" },
    w03: { name: "Won Of One Cross-Back Tank - Wordmark", categoryLabel: "Women\u2019s Cross-Back Tank" },
    w04: { name: "Won Of One Cross-Back Tank - Logo", categoryLabel: "Women\u2019s Cross-Back Tank" },
    w05: { name: "Won Of One Wide-Leg Sweatpants", categoryLabel: "Women\u2019s Sweatpants" },
    w06: { name: "Won Of One Full-Zip Jacket", categoryLabel: "Women\u2019s Sports Jacket" },
    w07: { name: "Won Of One Flared Leggings", categoryLabel: "Women\u2019s Flared Leggings" },
    w08: { name: "Won Of One High-Waisted Leggings", categoryLabel: "Women\u2019s High-Waisted Leggings" },
    u01: { name: "Won Of One Casual Tee - Logo", categoryLabel: "Unisex Boxy T-Shirt" },
    u02: { name: "Won Of One Casual Tee - Wordmark", categoryLabel: "Unisex Boxy T-Shirt" }
  };

  // src/components/storefront/product-media.json
  var lh = {
    "M03-LIGHT-GRAY": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-light-gray.webp?v=1796001112",
    "M03-BLUE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-blue.webp?v=1796001112",
    "M04-BLACK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-black.webp?v=1796001112",
    "M04-WHITE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-white.webp?v=1796001112",
    "M05-BLACK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-black.webp?v=1796001112",
    "M05-WHITE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-white.webp?v=1796001112",
    "M05-BEIGE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-beige.webp?v=1796001112",
    "W01-ROYAL-BLUE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-royal-blue.webp?v=1796001112",
    "W01-COFFEE-BROWN": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-coffee-brown.webp?v=1796001112",
    "W01-WINE-RED": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-wine-red.webp?v=1796001112",
    "W02-NAVY-BLUE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-navy-blue.webp?v=1796001112",
    "W02-COFFEE-BROWN": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-coffee-brown.webp?v=1796001112",
    "W02-BLACK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-black.webp?v=1796001112",
    "W02-WHITE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-white.webp?v=1796001112",
    "W03-BLACK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-black.webp?v=1796001112",
    "W03-WHITE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-white.webp?v=1796001112",
    "W03-PINK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-pink.webp?v=1796001112",
    "W03-NAVY-BLUE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-navy-blue.webp?v=1796001112",
    "W03-DARK-PURPLE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-purple.webp?v=1796001112",
    "W03-DARK-BROWN": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-brown.webp?v=1796001112",
    "W04-BLACK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-black.webp?v=1796001112",
    "W04-WHITE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-white.webp?v=1796001113",
    "W04-PINK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-pink.webp?v=1796001112",
    "W04-NAVY-BLUE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-navy-blue.webp?v=1796001112",
    "W04-DARK-PURPLE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-purple.webp?v=1796001112",
    "W04-DARK-BROWN": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-brown.webp?v=1796001112",
    "W05-BLACK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-black.webp?v=1796001112",
    "W05-HEATHER-GRAY": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-heather-gray.webp?v=1796001112",
    "W05-PINK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-pink.webp?v=1796001112",
    "W05-BROWN": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-brown.webp?v=1796001112",
    "W06-BLACK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-black.webp?v=1796001112",
    "W06-HEATHER-GRAY": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-heather-gray.webp?v=1796001112",
    "W06-PINK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-pink.webp?v=1796001112",
    "W06-BROWN": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-brown.webp?v=1796001112",
    "W07-BLACK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-black.webp?v=1796001112",
    "W07-PINK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-pink.webp?v=1796001112",
    "W07-KHAKI": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-khaki.webp?v=1796001112",
    "W07-LIGHT-PURPLE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-light-purple.webp?v=1796001112",
    "W07-CARAMEL": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-caramel.webp?v=1796001112",
    "W08-BLACK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-black.webp?v=1796001112",
    "W08-PINK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-pink.webp?v=1796001112",
    "W08-KHAKI": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-khaki.webp?v=1796001112",
    "W08-LIGHT-PURPLE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-light-purple.webp?v=1796001112",
    "W08-CARAMEL": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-caramel.webp?v=1796001112",
    "U01-WHITE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-white.webp?v=1796001112",
    "U01-DARK-BLUE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-dark-blue.webp?v=1796001112",
    "U01-CHARCOAL": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-charcoal.webp?v=1796001112",
    "U02-WHITE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-white.webp?v=1796001112",
    "U02-DARK-BLUE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-dark-blue.webp?v=1796001112",
    "U02-CHARCOAL": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-charcoal.webp?v=1796001112"
  };

  // src/components/storefront/womens-media.json
  var oh = [
    {
      sku: "W01-ROYAL-BLUE",
      front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-front.webp?v=1796001112",
      back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-back.webp?v=1796001112"
    },
    {
      sku: "W04-BLACK",
      front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-front.webp?v=1796001112",
      back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-back.webp?v=1796001112"
    },
    {
      sku: "W06-BLACK",
      front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-front.webp?v=1796001112",
      back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-back.webp?v=1796001112"
    }
  ];

  // src/components/storefront/shoot-media.ts
  var De = (e) => `/storefront/shoot/${e}.webp`, Gr = {
    "M02-BLACK": [
      { src: De("m02-black-front-retouched"), label: "On model \xB7 front", status: "retouched", view: "front" },
      { src: De("m02-black-outfit-retouched"), label: "On model \xB7 outfit", status: "retouched", view: "outfit" }
    ],
    "U01-BLACK": [
      { src: De("boxy-black-wo1-front"), label: "On model \xB7 front", status: "photo", view: "front" },
      { src: De("boxy-black-wo1-back"), label: "On model \xB7 back", status: "photo", view: "back" },
      { src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-front.webp?v=1796001112", label: "On her \xB7 front", status: "generated", view: "outfit" },
      { src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-back.webp?v=1796001112", label: "On her \xB7 back", status: "generated", view: "outfit" }
    ],
    "U02-BLACK": [
      { src: De("boxy-black-wordmark-front"), label: "On model \xB7 front", status: "photo", view: "front" },
      { src: De("boxy-black-wordmark-back"), label: "On model \xB7 back", status: "photo", view: "back" }
    ],
    "M01-BLACK": [
      { src: De("m01-black-front"), label: "On model \xB7 front", status: "photo" },
      { src: De("m01-black-back"), label: "On model \xB7 back", status: "photo", view: "back" },
      { src: De("m01-black-detail"), label: "Logo detail", status: "photo" },
      { src: De("m01-black-action"), label: "In motion", status: "photo", view: "outfit" }
    ],
    "M01-NAVY-BLUE": [
      { src: De("m01-navy-blue-front"), label: "On model \xB7 front", status: "photo" },
      { src: De("m01-navy-blue-back"), label: "On model \xB7 back", status: "photo", view: "back" },
      { src: De("m01-navy-blue-full-body"), label: "Full outfit", status: "photo", view: "outfit" }
    ],
    "M01-WHITE": [
      { src: De("m01-white-front-colour-preview"), label: "On model \xB7 front", status: "preview" }
    ],
    "M01-LIGHT-GRAY": [
      { src: De("m01-light-gray-front-colour-preview"), label: "On model \xB7 front", status: "preview" }
    ],
    "M03-BLACK": [
      { src: De("m03-black-front"), label: "On model \xB7 front", status: "photo", view: "front" },
      { src: De("m03-black-back-outfit"), label: "On model \xB7 back", status: "photo", view: "back" }
    ]
  };
  for (let { sku: e, front: a, back: t } of oh)
    Gr[e] = [
      { src: a, label: "On model \xB7 front", status: "generated", view: "front" },
      { src: t, label: "On model \xB7 back", status: "generated", view: "back" }
    ];

  // src/components/storefront/catalog.ts
  var su = ["men", "women", "unisex"], uL = {
    m01: "T-shirts",
    m02: "Shorts",
    m03: "Shorts",
    m04: "Shorts",
    m05: "Quarter-zips",
    w01: "T-shirts",
    w02: "T-shirts",
    w03: "Tanks",
    w04: "Tanks",
    w05: "Sweatpants",
    w06: "Jackets",
    w07: "Leggings",
    w08: "Leggings",
    u01: "Boxy tees",
    u02: "Boxy tees"
  }, sL = {
    m02: { mark: "WON OF ONE wordmark", detail: "Full WON OF ONE wordmark on the front hem" },
    m03: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    w03: { mark: "WON OF ONE wordmark", detail: "WON OF ONE wordmark treatment" },
    w04: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    u01: { mark: "WO1 chest logo", detail: "WO1 chest logo" },
    u02: { mark: "WON OF ONE wordmark", detail: "WON OF ONE chest wordmark" }
  }, Re = ah.map((e) => ({
    styleId: e.id,
    id: e.slug,
    ...th[e.id],
    category: uL[e.id],
    audience: e.group,
    price: e.priceMinor,
    treatment: sL[e.id],
    variants: e.colours.map((a) => {
      let t = "backImage" in a ? a.backImage : void 0, l = t ? "photo" : a.image.includes("colour-preview") ? "preview" : "placeholder", o = Gr[a.sku], u = lh[a.sku], s = e.id === "m01" ? `/storefront/shoot/m01-${a.name.toLowerCase().replaceAll(" ", "-")}-product-` : void 0, f = [
        ...o ?? [],
        ...u ? [{ src: u, label: "Product \xB7 front", status: "mockup", view: "front" }] : !o || l !== "placeholder" ? [{ src: s ? `${s}front.webp` : a.image, label: o ? "Product \xB7 front" : t ? "Front" : "Product", status: l }] : [],
        ...t ? [{ src: s ? `${s}back.webp` : t, label: o ? "Product \xB7 back" : "Back", status: l }] : []
      ];
      return { ...a, image: f[0].src, backImage: o?.find((i) => i.view === "back")?.src ?? t, photos: f, mediaStatus: f[0].status };
    })
  }));
  function Xr(e) {
    return "backImage" in e && typeof e.backImage == "string" ? e.backImage : void 0;
  }
  function Vr(e) {
    return su.some((a) => a === e);
  }
  function fL(e, a) {
    return Vr(a) && (e.audience === "Unisex" || e.audience.toLowerCase() === a);
  }
  function Wr(e) {
    return Re.filter((a) => fL(a, e));
  }
  function Ks(e) {
    return [...new Set(Wr(e).map((a) => a.category))];
  }
  var Kr = (e) => new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    currencyDisplay: "code"
  }).format(e / 100), _r = { "/storefront/court.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-court.jpg?v=1796001113", "/storefront/hanger-rotations/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-side.webp?v=1796001112", "/storefront/hero/studio-intro-end.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112", "/storefront/hero/studio-intro-start.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", "/storefront/instagram/DcCNBKaylHX.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DcCNBKaylHX.jpg?v=1796001112", "/storefront/instagram/Dd1zvRQKQM9.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd1zvRQKQM9.jpg?v=1796001112", "/storefront/instagram/Dd624wVix7l.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd624wVix7l.jpg?v=1796001112", "/storefront/instagram/DdmOLtmI7Hz.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DdmOLtmI7Hz.jpg?v=1796001112", "/storefront/instagram/Ddr0TtNyjuC.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddr0TtNyjuC.jpg?v=1796001112", "/storefront/instagram/Ddz5Hofifcu.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddz5Hofifcu.jpg?v=1796001112", "/storefront/logo.png": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-logo.png?v=1796001112", "/storefront/products/m03-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-blue.webp?v=1796001112", "/storefront/products/m03-light-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-light-gray.webp?v=1796001112", "/storefront/products/m04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-black.webp?v=1796001112", "/storefront/products/m04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-white.webp?v=1796001112", "/storefront/products/m05-beige.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-beige.webp?v=1796001112", "/storefront/products/m05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-black.webp?v=1796001112", "/storefront/products/m05-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-white.webp?v=1796001112", "/storefront/products/u01-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-charcoal.webp?v=1796001112", "/storefront/products/u01-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-dark-blue.webp?v=1796001112", "/storefront/products/u01-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-white.webp?v=1796001112", "/storefront/products/u02-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-charcoal.webp?v=1796001112", "/storefront/products/u02-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-dark-blue.webp?v=1796001112", "/storefront/products/u02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-white.webp?v=1796001112", "/storefront/products/w01-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-coffee-brown.webp?v=1796001112", "/storefront/products/w01-royal-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-royal-blue.webp?v=1796001112", "/storefront/products/w01-wine-red.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-wine-red.webp?v=1796001112", "/storefront/products/w02-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-black.webp?v=1796001112", "/storefront/products/w02-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-coffee-brown.webp?v=1796001112", "/storefront/products/w02-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-navy-blue.webp?v=1796001112", "/storefront/products/w02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-white.webp?v=1796001112", "/storefront/products/w03-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-black.webp?v=1796001112", "/storefront/products/w03-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-brown.webp?v=1796001112", "/storefront/products/w03-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-purple.webp?v=1796001112", "/storefront/products/w03-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-navy-blue.webp?v=1796001112", "/storefront/products/w03-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-pink.webp?v=1796001112", "/storefront/products/w03-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-white.webp?v=1796001112", "/storefront/products/w04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-black.webp?v=1796001112", "/storefront/products/w04-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-brown.webp?v=1796001112", "/storefront/products/w04-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-purple.webp?v=1796001112", "/storefront/products/w04-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-navy-blue.webp?v=1796001112", "/storefront/products/w04-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-pink.webp?v=1796001112", "/storefront/products/w04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-white.webp?v=1796001113", "/storefront/products/w05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-black.webp?v=1796001112", "/storefront/products/w05-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-brown.webp?v=1796001112", "/storefront/products/w05-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-heather-gray.webp?v=1796001112", "/storefront/products/w05-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-pink.webp?v=1796001112", "/storefront/products/w06-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-black.webp?v=1796001112", "/storefront/products/w06-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-brown.webp?v=1796001112", "/storefront/products/w06-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-heather-gray.webp?v=1796001112", "/storefront/products/w06-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-pink.webp?v=1796001112", "/storefront/products/w07-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-black.webp?v=1796001112", "/storefront/products/w07-caramel.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-caramel.webp?v=1796001112", "/storefront/products/w07-khaki.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-khaki.webp?v=1796001112", "/storefront/products/w07-light-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-light-purple.webp?v=1796001112", "/storefront/products/w07-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-pink.webp?v=1796001112", "/storefront/products/w08-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-black.webp?v=1796001112", "/storefront/products/w08-caramel.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-caramel.webp?v=1796001112", "/storefront/products/w08-khaki.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-khaki.webp?v=1796001112", "/storefront/products/w08-light-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-light-purple.webp?v=1796001112", "/storefront/products/w08-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-pink.webp?v=1796001112", "/storefront/shoot/boxy-black-wo1-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-boxy-black-wo1-back-studio-v2.webp?v=1796020925", "/storefront/shoot/boxy-black-wo1-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wo1-front.webp?v=1796001112", "/storefront/shoot/boxy-black-wordmark-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-boxy-black-wordmark-back-studio-v2.webp?v=1796020931", "/storefront/shoot/boxy-black-wordmark-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wordmark-front.webp?v=1796001112", "/storefront/shoot/m01-black-action.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-m01-black-action-studio-v2.webp?v=1796020914", "/storefront/shoot/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-back.webp?v=1796001112", "/storefront/shoot/m01-black-detail.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-detail.webp?v=1796001112", "/storefront/shoot/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-front.webp?v=1796001112", "/storefront/shoot/m01-black-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-back.webp?v=1796001112", "/storefront/shoot/m01-black-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-front.webp?v=1796001112", "/storefront/shoot/m01-light-gray-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-back.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-full-body.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-navy-full-body-studio-v2.webp?v=1796020899", "/storefront/shoot/m01-navy-blue-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-front.webp?v=1796001112", "/storefront/shoot/m01-white-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-white-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-back.webp?v=1796001112", "/storefront/shoot/m01-white-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-front.webp?v=1796001112", "/storefront/shoot/m02-black-front-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-front-retouched.webp?v=1796001112", "/storefront/shoot/m02-black-outfit-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-outfit-retouched.webp?v=1796001112", "/storefront/shoot/m03-black-back-outfit.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-m03-black-back-outfit-studio-v2.webp?v=1796020920", "/storefront/shoot/m03-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m03-black-front.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-back.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-front.webp?v=1796001112", "/storefront/womens/w01-royal-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-back.webp?v=1796001112", "/storefront/womens/w01-royal-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-front.webp?v=1796001112", "/storefront/womens/w04-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-back.webp?v=1796001112", "/storefront/womens/w04-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-front.webp?v=1796001112", "/storefront/womens/w06-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-back.webp?v=1796001112", "/storefront/womens/w06-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-black.mp4": "https://cdn.shopify.com/videos/c/vp/722b63f4d406424399a7c09ab56c403c/722b63f4d406424399a7c09ab56c403c.SD-480p-0.9Mbps-103236560.mp4", "/storefront/hanger-rotations/m01-light-gray.mp4": "https://cdn.shopify.com/videos/c/vp/5f87699f9bd74b178baeaf0482e11839/5f87699f9bd74b178baeaf0482e11839.SD-480p-0.9Mbps-103236561.mp4", "/storefront/hanger-rotations/m01-navy-blue.mp4": "https://cdn.shopify.com/videos/c/vp/47509e8995f34232a34ea08cf6e53a47/47509e8995f34232a34ea08cf6e53a47.SD-480p-0.9Mbps-103236562.mp4", "/storefront/hanger-rotations/m01-white.mp4": "https://cdn.shopify.com/videos/c/vp/da528d23332c41478e8dee2953b8b36a/da528d23332c41478e8dee2953b8b36a.SD-480p-0.9Mbps-103236565.mp4", "/storefront/hero/studio-intro.mp4": "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4", "/storefront/hanger-rotations/rail/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-back.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue.mp4?v=1796066226", "/storefront/hanger-rotations/rail/m01-white-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-back.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white.mp4?v=1796066226", "/storefront/hanger-rotations/rail/m05-beige-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m05-beige-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/m05-beige.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige.mp4?v=1796066226", "/storefront/hanger-rotations/rail/u01-charcoal-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/u01-charcoal-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/u01-charcoal.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal.mp4?v=1796066226", "/storefront/hanger-rotations/rail/w03-pink-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w03-pink-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w03-pink.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink.mp4?v=1796066226", "/storefront/hanger-rotations/rail/w05-heather-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w05-heather-gray-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w05-heather-gray.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray.mp4?v=1796066226", "/storefront/hanger-rotations/rail/w06-brown-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w06-brown-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w06-brown.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown.mp4?v=1796066227", "/storefront/hanger-rotations/rail/w07-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w07-black-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w07-black.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black.mp4?v=1796066210" };
  for (let e of Re) for (let a of e.variants) {
    a.image = _r[a.image] || a.image, a.backImage && (a.backImage = _r[a.backImage] || a.backImage);
    for (let t of a.photos) t.src = _r[t.src] || t.src;
  }

  // shopify/runtime/jsx-runtime.ts
  var ue = he(ih());

  // shopify/media-dimensions.json
  var rh = {
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m02-black-back.png?v=1795586188": {
      width: 1400,
      height: 1400
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m02-black-front.png?v=1795586194": {
      width: 1400,
      height: 1400
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m02-army-green-back.png?v=1795586202": {
      width: 1400,
      height: 1400
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m02-army-green-front.png?v=1795586208": {
      width: 1400,
      height: 1400
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m02-khaki-back.png?v=1795586214": {
      width: 1400,
      height: 1400
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/m02-khaki-front.png?v=1795586219": {
      width: 1400,
      height: 1400
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-court.jpg?v=1796001113": {
      width: 1630,
      height: 850
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-back.webp?v=1796001112": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-front.webp?v=1796001112": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-side.webp?v=1796001112": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-back.webp?v=1796001112": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-front.webp?v=1796001112": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-side.webp?v=1796001112": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-back.webp?v=1796001112": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-front.webp?v=1796001112": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-side.webp?v=1796001112": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-back.webp?v=1796001112": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-front.webp?v=1796001112": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-side.webp?v=1796001112": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112": {
      width: 1600,
      height: 900
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112": {
      width: 1600,
      height: 900
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DcCNBKaylHX.jpg?v=1796001112": {
      width: 515,
      height: 640
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd1zvRQKQM9.jpg?v=1796001112": {
      width: 512,
      height: 640
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd624wVix7l.jpg?v=1796001112": {
      width: 512,
      height: 640
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DdmOLtmI7Hz.jpg?v=1796001112": {
      width: 640,
      height: 640
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddr0TtNyjuC.jpg?v=1796001112": {
      width: 480,
      height: 640
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddz5Hofifcu.jpg?v=1796001112": {
      width: 361,
      height: 640
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-logo.png?v=1796001112": {
      width: 980,
      height: 430
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-blue.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-light-gray.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-black.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-white.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-beige.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-black.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-white.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-charcoal.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-dark-blue.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-white.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-charcoal.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-dark-blue.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-white.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-coffee-brown.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-royal-blue.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-wine-red.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-black.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-coffee-brown.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-navy-blue.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-white.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-black.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-brown.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-purple.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-navy-blue.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-pink.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-white.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-black.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-brown.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-purple.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-navy-blue.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-pink.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-white.webp?v=1796001113": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-black.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-brown.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-heather-gray.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-pink.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-black.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-brown.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-heather-gray.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-pink.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-black.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-caramel.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-khaki.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-light-purple.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-pink.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-black.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-caramel.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-khaki.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-light-purple.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-pink.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-boxy-black-wo1-back-studio-v2.webp?v=1796020925": {
      width: 1086,
      height: 1448
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wo1-front.webp?v=1796001112": {
      width: 1200,
      height: 1600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-boxy-black-wordmark-back-studio-v2.webp?v=1796020931": {
      width: 1086,
      height: 1448
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wordmark-front.webp?v=1796001112": {
      width: 1200,
      height: 1600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-m01-black-action-studio-v2.webp?v=1796020914": {
      width: 1086,
      height: 1448
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-back.webp?v=1796001112": {
      width: 1350,
      height: 1800
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-detail.webp?v=1796001112": {
      width: 1350,
      height: 1800
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-front.webp?v=1796001112": {
      width: 1350,
      height: 1800
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-back.webp?v=1796001112": {
      width: 1e3,
      height: 1e3
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-front.webp?v=1796001112": {
      width: 1e3,
      height: 1e3
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-front-colour-preview.webp?v=1796001112": {
      width: 1350,
      height: 1800
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-back.webp?v=1796001112": {
      width: 1e3,
      height: 1e3
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-front.webp?v=1796001112": {
      width: 1e3,
      height: 1e3
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-back.webp?v=1796001112": {
      width: 1350,
      height: 1800
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-front.webp?v=1796001112": {
      width: 1350,
      height: 1800
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-navy-full-body-studio-v2.webp?v=1796020899": {
      width: 1086,
      height: 1448
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-back.webp?v=1796001112": {
      width: 1e3,
      height: 1e3
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-front.webp?v=1796001112": {
      width: 1e3,
      height: 1e3
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-front-colour-preview.webp?v=1796001112": {
      width: 1350,
      height: 1800
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-back.webp?v=1796001112": {
      width: 1e3,
      height: 1e3
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-front.webp?v=1796001112": {
      width: 1e3,
      height: 1e3
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-front-retouched.webp?v=1796001112": {
      width: 1024,
      height: 1536
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-outfit-retouched.webp?v=1796001112": {
      width: 1086,
      height: 1448
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-m03-black-back-outfit-studio-v2.webp?v=1796020920": {
      width: 1086,
      height: 1448
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m03-black-front.webp?v=1796001112": {
      width: 1350,
      height: 1800
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-back.webp?v=1796001112": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-front.webp?v=1796001112": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-back.webp?v=1796001112": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-front.webp?v=1796001112": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-back.webp?v=1796001112": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-front.webp?v=1796001112": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-back.webp?v=1796001112": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-front.webp?v=1796001112": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-back.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-front.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-side.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-back.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-front.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-side.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-front.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-side.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-front.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-side.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-front.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-side.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-front.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-side.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-front.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-side.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-front.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-side.webp?v=1796066200": {
      width: 450,
      height: 600
    }
  };

  // shopify/runtime/jsx-runtime.ts
  var dh = rh;
  function nh(e, a) {
    let t = a;
    return e === "img" && t && typeof t.src == "string" && dh[t.src] ? { ...dh[t.src], ...t } : t;
  }
  var c = (e, a, t) => (0, ue.jsx)(e, nh(e, a), t), w = (e, a, t) => (0, ue.jsxs)(e, nh(e, a), t);

  // shopify/runtime/router.tsx
  function Yr(e) {
    if (!e.startsWith("/") || e.startsWith("//")) return e;
    let a = new URL(e, "https://wonof1.com"), t = a.pathname.split("/").filter(Boolean);
    return t[0] === "product" && t[2] ? (a.pathname = "/products/" + t[2], a.searchParams.set("department", t[1])) : ["men", "women", "unisex"].includes(t[0]) && (a.pathname = "/pages/" + t[0], t[1] && a.searchParams.set("category", decodeURIComponent(t[1]))), a.pathname + a.search + a.hash;
  }
  function jr(e) {
    let a = /^\/pages\/(men|women|unisex)$/.exec(e.pathname);
    if (a) return "/" + a[1] + (e.searchParams.get("category") ? "/" + encodeURIComponent(e.searchParams.get("category")) : "");
    let t = /^\/(?:pages\/shop-|products\/)([^/]+)$/.exec(e.pathname);
    if (t) {
      let l = Re.find((s) => s.id === t[1]), o = e.searchParams.get("department"), u = l?.audience === "Unisex" && ["men", "women", "unisex"].includes(o ?? "") ? o : l?.audience.toLowerCase();
      return l ? `/product/${u}/${l.id}` : "/";
    }
    return "/";
  }
  var Zr = (0, fu.createContext)({ path: "/", router: { push() {
  } } });
  function ch({ path: e, router: a, children: t }) {
    return /* @__PURE__ */ c(Zr.Provider, { value: { path: e, router: a }, children: t });
  }
  var ph = () => (0, fu.useContext)(Zr).path, Qr = () => (0, fu.useContext)(Zr).router;
  function V({ href: e, children: a, onClick: t, prefetch: l, scroll: o, replace: u, ...s }) {
    let f = Qr();
    return /* @__PURE__ */ c("a", { ...s, href: Yr(e), "data-store-route": e, onClick: (i) => {
      t?.(i), !(i.defaultPrevented || i.button !== 0 || i.metaKey || i.ctrlKey || i.shiftKey || i.altKey || s.target === "_blank" || !e.startsWith("/") || e.startsWith("//")) && /^\/(?:$|#|men(?:\/|$)|women(?:\/|$)|unisex(?:\/|$)|product\/)/.test(e) && (i.preventDefault(), f.push(e, { scroll: o }));
    }, children: a });
  }

  // src/components/storefront/useProductTransitions.ts
  var ed = he(de());

  // src/components/storefront/motion.ts
  var jl = "cubic-bezier(.22,.8,.2,1)";
  function Za() {
    return typeof window > "u" ? !1 : matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("reduced") || new URLSearchParams(location.search).get("motion") === "reduce";
  }
  var kt = () => Za() ? "instant" : "smooth";

  // src/components/storefront/useProductTransitions.ts
  var ye, js = /* @__PURE__ */ new Map();
  var Zs = Za, At = 0.6, Lh = `inset(${At}% ${At}% ${At}% ${At}%)`;
  function mh(e, a) {
    let t = e.split("/").filter(Boolean), l = a.split("/").filter(Boolean);
    return e !== a && ["men", "women"].includes(t[0]) && t[0] === l[0] && t.length <= 2 && l.length <= 2;
  }
  function Zl(e) {
    let a = e.getBoundingClientRect(), t = Math.min(a.width / e.naturalWidth, a.height / e.naturalHeight), l = e.naturalWidth * t, o = e.naturalHeight * t;
    return { x: a.x + (a.width - l) / 2, y: a.y + (a.height - o) / 2, width: l, height: o };
  }
  function Jr() {
    let e = Array.from(document.querySelectorAll(".gallery img")), a = e[0] || null, t = 0;
    for (let l of e) {
      if (!l.naturalWidth) continue;
      let o = Zl(l), u = Math.max(0, Math.min(innerHeight, o.y + o.height) - Math.max(0, o.y)) * Math.max(0, Math.min(innerWidth, o.x + o.width) - Math.max(0, o.x));
      u > t && (t = u, a = l);
    }
    return a;
  }
  function ad(e) {
    if (e.hasAttribute("data-rail-product")) return e.closest(".clothing-rail")?.querySelector('[data-rail-visible="true"] img') || null;
    if (e.hasAttribute("data-quarterzip-product"))
      return e.closest(".qz-showcase")?.querySelector(".qz-worn") || null;
    let a = e.closest(".product-card")?.querySelector(".picture") || e, t = a.matches(":hover") ? a.querySelector("img.card-back") : null;
    return t?.complete && t.naturalWidth ? t : a.querySelector("img");
  }
  function $r(e, a) {
    let t = e.closest(".picture, .gallery, .rail-face")?.getBoundingClientRect();
    if (!t) return Lh;
    let l = Math.max(At, Math.max(0, t.top - a.y) / a.height * 100), o = Math.max(At, Math.max(0, a.x + a.width - t.right) / a.width * 100), u = Math.max(At, Math.max(0, a.y + a.height - t.bottom) / a.height * 100), s = Math.max(At, Math.max(0, t.left - a.x) / a.width * 100);
    return e.closest(".rail-face") && (e.style.clipPath === "inset(0px 50% 0px 0px)" && (o = Math.max(o, 50)), e.style.clipPath === "inset(0px 0px 0px 50%)" && (s = Math.max(s, 50))), `inset(${l}% ${o}% ${u}% ${s}%)`;
  }
  var hh = null, Jt;
  function nL(e, a) {
    ye?.cancel();
    let t = Zl(e), l = document.createElement("img");
    l.src = e.currentSrc, l.alt = "", l.dataset.productTransition = "quarterzip", l.setAttribute("aria-hidden", "true"), Object.assign(l.style, { position: "fixed", left: `${t.x}px`, top: `${t.y}px`, width: `${t.width}px`, height: `${t.height}px`, zIndex: "90", pointerEvents: "none", transformOrigin: "top left", objectFit: "contain" });
    let o = document.createElement("div");
    o.dataset.productTransition = "veil", o.setAttribute("aria-hidden", "true"), o.inert = !0, Object.assign(o.style, { position: "fixed", inset: "0", background: "white", zIndex: "80", pointerEvents: "none" });
    let u = document.getElementById("main");
    if (u) {
      let b = u.cloneNode(!0);
      b.removeAttribute("id"), b.querySelectorAll("[id]").forEach((C) => C.removeAttribute("id")), b.querySelectorAll(".qz-model").forEach((C) => {
        C.style.visibility = "hidden";
      }), Object.assign(b.style, { position: "absolute", width: `${u.offsetWidth}px`, top: `${u.getBoundingClientRect().top}px`, left: `${u.getBoundingClientRect().left}px`, margin: "0" }), o.append(b);
    }
    document.body.append(o, l), l.style.maskImage = "linear-gradient(to right,transparent,#000 12%,#000 88%,transparent)";
    let s = [], f = null, i = null, r = "", g = !1, y = !1, n = () => {
      if (!g) {
        g = !0, s.forEach((b) => b.cancel()), l.remove(), o.remove(), i?.remove(), f && (f.style.visibility = r), clearTimeout(m), ye?.cancel === n && (ye = void 0);
        for (let b of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(b, n);
      }
    }, m = window.setTimeout(n, 2500);
    for (let b of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(b, n, { passive: !0, once: !0 });
    ye = { href: a, cancel: n, arrive: async () => {
      if (y || g) return;
      if (y = !0, window.scrollTo({ top: 0, behavior: "instant" }), f = document.querySelector(".gallery img"), !f) {
        n();
        return;
      }
      if (r = f.style.visibility, f.style.visibility = "hidden", await f.decode().catch(() => {
      }), g || !f.naturalWidth) {
        n();
        return;
      }
      let b = Zl(f), C = Math.min(b.width / (t.width * 0.5), b.height / (t.height * 0.4)), I = b.x + b.width / 2 - t.width * 0.5 * C - t.x, p = b.y + b.height / 2 - t.height * 0.36 * C - t.y, d = `translate(${I}px,${p}px) scale(${C})`;
      s.push(l.animate([
        { transform: "none", clipPath: "inset(0% 0% 0% 0%)" },
        { transform: d, clipPath: "inset(16% 25% 44% 25%)" }
      ], { duration: 850, easing: "cubic-bezier(.4,0,.16,1)", fill: "forwards" })), s.push(l.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 590, duration: 140, fill: "forwards" })), i = document.createElement("img"), i.src = f.currentSrc, i.alt = "", i.dataset.productTransition = "incoming", Object.assign(i.style, { position: "fixed", left: `${b.x}px`, top: `${b.y}px`, width: `${b.width}px`, height: `${b.height}px`, objectFit: "contain", zIndex: "91", pointerEvents: "none" }), document.body.append(i), s.push(o.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 80, duration: 460, easing: "ease-in-out", fill: "forwards" }));
      let h = i.animate([{ clipPath: "inset(0 0 100% 0)", transform: "scale(.98)" }, { clipPath: "inset(0 0 0% 0)", transform: "scale(1)" }], { delay: 460, duration: 440, easing: jl, fill: "both" });
      s.push(h), h.finished.then(n, n);
    } };
  }
  function cL() {
    ye?.cancel(), Jt = void 0;
  }
  function yh(e) {
    xh("/", e);
  }
  function xh(e, a) {
    if (cL(), Zs()) {
      a();
      return;
    }
    let t = document.getElementById("main");
    if (!t) {
      a();
      return;
    }
    let l = e.split("/")[1], o = location.pathname.split("/")[1], u = e === "/" ? "home" : l === "limited" ? "curtain" : l === "accessories" ? "rise" : "slide", s = ["men", "women", "accessories", "limited"].indexOf(l) >= ["men", "women", "accessories", "limited"].indexOf(o) ? 1 : -1, f = document.createElement("div");
    f.dataset.productTransition = "page", f.dataset.transitionStyle = u, f.setAttribute("aria-hidden", "true"), f.inert = !0, Object.assign(f.style, { position: "fixed", inset: "0", zIndex: "45", background: "white", overflow: "hidden", pointerEvents: "none" });
    let i = t.cloneNode(!0);
    i.removeAttribute("id"), i.querySelectorAll("[id]").forEach((m) => m.removeAttribute("id")), Object.assign(i.style, { position: "absolute", width: "100%", top: t.getBoundingClientRect().top + "px", left: "0", margin: "0" }), f.append(i), document.body.append(f);
    let r = !1, g = [], y = () => {
      r || (r = !0, f.remove(), g.forEach((m) => m.cancel()), clearTimeout(n), ye?.cancel === y && (ye = void 0), window.removeEventListener("wheel", y), window.removeEventListener("touchstart", y));
    }, n = window.setTimeout(y, 1800);
    window.addEventListener("wheel", y, { passive: !0, once: !0 }), window.addEventListener("touchstart", y, { passive: !0, once: !0 }), ye = { href: e, cancel: y, arrive: () => {
      window.scrollTo({ top: 0, behavior: "instant" }), requestAnimationFrame(() => {
        if (r) return;
        let m = document.querySelector("#main .hero") || document.getElementById("main"), b = u === "curtain" ? 760 : u === "home" ? 700 : 540, C = jl, I = u === "home" ? [{ transform: "scale(1.09)", opacity: 0.55 }, { transform: "none", opacity: 1 }] : u === "curtain" ? [{ transform: "translateY(65px) scale(.97)" }, { transform: "none" }] : u === "rise" ? [{ transform: "translateY(80px)", opacity: 0.4 }, { transform: "none", opacity: 1 }] : [{ transform: `translateX(${s * 70}px)`, opacity: 0.5 }, { transform: "none", opacity: 1 }], p = u === "curtain" ? [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }] : u === "home" ? [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.94) translateY(30px)" }] : u === "rise" ? [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-65px)" }] : [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-s * 100}px)` }];
        m && g.push(m.animate(I, { duration: b, easing: C }));
        let d = f.animate(p, { duration: b, easing: C, fill: "forwards" });
        g.push(d), d.finished.then(y, y);
      });
    } }, a();
  }
  function gh(e, a, t, l, o) {
    if (ye?.cancel(), !e.naturalWidth || Zs()) return;
    let u = o || Zl(e), s = o ? Lh : $r(e, u), f = document.createElement("img");
    f.src = e.currentSrc, f.alt = "", f.dataset.productTransition = l ? "return" : "image", f.setAttribute("aria-hidden", "true"), Object.assign(f.style, { position: "fixed", left: u.x + "px", top: u.y + "px", width: u.width + "px", height: u.height + "px", objectFit: "contain", clipPath: s, mixBlendMode: "multiply", zIndex: "90", pointerEvents: "none", transformOrigin: "top left", willChange: "transform,opacity,clip-path" });
    let i = document.createElement("div");
    i.dataset.productTransition = "veil", i.setAttribute("aria-hidden", "true"), Object.assign(i.style, { position: "fixed", inset: "0", background: "white", zIndex: "80", pointerEvents: "none" }), document.body.append(i, f), i.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 140, fill: "forwards" });
    let r = null, g = null, y = "", n = null, m = [], b = !1, C = !1, I = () => {
      if (!b) {
        b = !0, m.forEach((d) => d.cancel()), i.getAnimations().forEach((d) => d.cancel()), i.remove(), f.remove(), n?.remove(), g && (g.style.visibility = y), ye?.cancel === I && (ye = void 0), clearTimeout(p);
        for (let d of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(d, I);
      }
    }, p = window.setTimeout(I, 1800);
    for (let d of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(d, I, { passive: !0, once: !0 });
    ye = {
      href: a,
      cancel: I,
      arrive: async () => {
        if (C || b) return;
        C = !0;
        let d = js.get(t);
        l ? d?.pathname === a && window.scrollTo({ top: d.scroll, behavior: "instant" }) : window.scrollTo({ top: 0, behavior: "instant" });
        let h = l ? Array.from(document.querySelectorAll("main a[href]")).find((x) => x.getAttribute("data-store-route") === t && (x.querySelector("img") || x.hasAttribute("data-rail-product"))) : null;
        r = l ? h ? ad(h) : null : document.querySelector(".gallery img"), r && (g = r, y = g.style.visibility, g.style.visibility = "hidden", await r.decode().catch(() => {
        })), requestAnimationFrame(() => requestAnimationFrame(() => {
          if (b) return;
          let x = r?.naturalWidth ? Zl(r) : null, k = x && x.y < innerHeight && x.y + x.height > 0;
          if (i.getAnimations().forEach((v) => v.cancel()), m.push(i.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: "ease-out", fill: "forwards" })), k && r && r.currentSrc !== f.src) {
            n = document.createElement("img"), n.src = r.currentSrc, n.alt = "", n.dataset.productTransition = "incoming", n.setAttribute("aria-hidden", "true"), Object.assign(n.style, { position: "fixed", left: x.x + "px", top: x.y + "px", width: x.width + "px", height: x.height + "px", objectFit: "contain", clipPath: $r(r, x), mixBlendMode: "multiply", zIndex: "91", pointerEvents: "none", willChange: "transform,opacity" }), document.body.append(n), m.push(f.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-8px) scale(.985)" }], { duration: 260, easing: "ease-out", fill: "forwards" }));
            let v = n.animate([{ opacity: 0, transform: "translateY(12px) scale(.985)" }, { opacity: 1, transform: "none" }], { delay: 90, duration: 450, easing: jl, fill: "both" });
            m.push(v), v.finished.then(I, I);
            return;
          }
          let T = f.animate([
            { transform: "translate(0,0) scale(1)", opacity: 1, clipPath: s },
            k && r ? { transform: "translate(" + (x.x - u.x) + "px," + (x.y - u.y) + "px) scale(" + x.width / u.width + ")", opacity: 1, clipPath: $r(r, x) } : { transform: "translateY(24px) scale(.94)", opacity: 0 }
          ], { duration: l ? 620 : 580, easing: jl, fill: "forwards" });
          m.push(T), T.finished.then(I, I);
        }));
      }
    };
  }
  function wh(e, a) {
    return (0, ed.useLayoutEffect)(() => {
      let t = hh ?? e, l = mh(t, e);
      if (hh = e, l && !Zs() && document.querySelectorAll(".products .product-card").forEach((o, u) => {
        o.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], {
          duration: 380,
          delay: Math.min(u, 5) * 35,
          easing: jl,
          fill: "backwards"
        });
      }), ye && e !== ye.href && ye.cancel(), !ye && Jt && !e.startsWith("/product/") && gh(Jt.image, e, Jt.path, !0, Jt.rect), ye) ye.arrive();
      else if (t.startsWith("/product/") && !e.startsWith("/product/")) {
        let o = js.get(t);
        o?.pathname === e && window.scrollTo({ top: o.scroll, behavior: "instant" });
      } else t !== e && e.startsWith("/product/") && window.scrollTo({ top: 0, behavior: "instant" });
      if (!e.startsWith("/product/")) {
        Jt = void 0;
        return;
      }
    }, [e]), (0, ed.useLayoutEffect)(() => {
      if (!e.startsWith("/product/")) return;
      let t = () => {
        let s = Jr();
        s?.naturalWidth && (Jt = { path: e, image: s, rect: Zl(s) });
      };
      t();
      let l = Jr(), o = !0;
      l?.decode().then(() => {
        o && t();
      }).catch(() => {
      });
      let u = (s) => {
        s.target instanceof HTMLImageElement && s.target.closest(".gallery") && t();
      };
      return document.addEventListener("load", u, !0), window.addEventListener("scroll", t, { passive: !0 }), window.addEventListener("resize", t), () => {
        o = !1, document.removeEventListener("load", u, !0), window.removeEventListener("scroll", t), window.removeEventListener("resize", t);
      };
    }), (t) => {
      if (t.defaultPrevented || t.button !== 0 || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey) return;
      let l = t.target.closest('a[href^="/"]');
      if (l?.hasAttribute("data-quarterzip-product") && (l.dataset.busy === "true" || l.closest(".qz-stage")?.dataset.swiped === "true")) {
        t.preventDefault();
        return;
      }
      if (ye?.cancel(), !l || !l.hasAttribute("data-store-route")) return;
      let o = l.getAttribute("data-store-route") || l.getAttribute("href"), u = new URL(o, location.origin).pathname;
      if (u === e || l.target === "_blank" || l.hasAttribute("download")) return;
      u.startsWith("/product/") && !e.startsWith("/product/") && js.set(u, { pathname: e, scroll: window.scrollY });
      let s = e.startsWith("/product/") && !u.startsWith("/product/");
      if (Zs()) {
        (s && js.get(e)?.pathname === u || u.startsWith("/product/")) && (t.preventDefault(), a.push(o, { scroll: !1 }));
        return;
      }
      if (l.hasAttribute("data-quarterzip-product")) {
        let i = ad(l);
        if (i?.naturalWidth) {
          t.preventDefault(), nL(i, u), a.push(o, { scroll: !1 });
          return;
        }
      }
      if (mh(e, u)) {
        t.preventDefault(), a.push(o, { scroll: !1 });
        return;
      }
      let f = s ? Jr() : ad(l);
      if (t.preventDefault(), l.classList.contains("brand") || !f?.naturalWidth || !s && !u.startsWith("/product/")) {
        xh(u, () => a.push(o, { scroll: !1 }));
        return;
      }
      gh(f, u, s ? e : u, s), a.push(o, { scroll: !1 });
    };
  }

  // src/components/storefront/MobileMenu.tsx
  var Qs = he(de());
  function bh({ open: e, close: a, groups: t }) {
    let l = (0, Qs.useRef)(null);
    return (0, Qs.useEffect)(() => {
      let o = l.current;
      if (!o) return;
      if (!e) {
        o.close();
        return;
      }
      o.showModal();
      let u = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      let s = () => {
        innerWidth > 650 && a();
      };
      return window.addEventListener("resize", s), () => {
        document.body.style.overflow = u, window.removeEventListener("resize", s), o.close();
      };
    }, [e, a]), /* @__PURE__ */ w("dialog", { ref: l, className: "mobile-drawer", "aria-label": "Shop menu", onCancel: a, onClick: (o) => {
      if (o.target === o.currentTarget) {
        let u = o.currentTarget.getBoundingClientRect();
        (o.clientX < u.left || o.clientX > u.right) && a();
      }
    }, children: [
      /* @__PURE__ */ w("div", { className: "drawer-top", children: [
        /* @__PURE__ */ c("span", { children: "WON OF ONE" }),
        /* @__PURE__ */ w("button", { onClick: a, "aria-label": "Close menu", autoFocus: !0, children: [
          "Close ",
          /* @__PURE__ */ c("span", { "aria-hidden": "true", children: "\xD7" })
        ] })
      ] }),
      /* @__PURE__ */ c("nav", { "aria-label": "Mobile shop departments", className: "drawer-departments", children: t.map((o) => /* @__PURE__ */ w("details", { name: "shop-department", children: [
        /* @__PURE__ */ w("summary", { children: [
          o.label,
          /* @__PURE__ */ c("span", { "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ w("div", { className: "drawer-links", children: [
          /* @__PURE__ */ w(V, { href: o.href, onClick: a, children: [
            "Shop all ",
            o.label.toLowerCase(),
            " "
          ] }),
          o.links.map((u) => /* @__PURE__ */ c(V, { href: u.href, onClick: a, children: u.label }, u.href))
        ] })
      ] }, o.label)) }),
      /* @__PURE__ */ w("div", { className: "drawer-bottom", children: [
        /* @__PURE__ */ c(V, { href: "/#top", onClick: a, children: "Home" }),
        /* @__PURE__ */ c("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "Instagram" })
      ] })
    ] });
  }

  // src/components/storefront/InstagramFeed.tsx
  var Aa = he(de());

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  var Js = he(de(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
  var Sh = (e) => e?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

  // node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
  function Ch(e, a, t = []) {
    if (a == null)
      throw new Error("[lucide]: iconNode is required when icon name is used");
    return {
      name: Sh(e),
      size: 24,
      node: a,
      ...t.length > 0 ? { aliases: t } : {}
    };
  }

  // node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
  var vh = (e) => {
    let a = "", t = !1;
    for (let l of e) {
      if (l === "-" || l === "_" || l <= " ") {
        t = a.length > 0;
        continue;
      }
      a.length === 0 ? a += l.toLowerCase() : a += t ? l.toUpperCase() : l, t = !1;
    }
    return a;
  };

  // node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs
  var Ih = (e) => {
    let a = vh(e);
    return a.charAt(0).toUpperCase() + a.slice(1);
  };

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var ru = he(de(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
  var iu = (...e) => e.filter((a, t, l) => !!a && a.trim() !== "" && l.indexOf(a) === t).join(" ").trim();

  // node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
  var Mt = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": 2,
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  };

  // node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
  function td(e) {
    return e != null;
  }
  function kh(e, a = {}) {
    let t = a.attributeNames ?? {}, l = (n) => t[n] ?? n, o = e.size ?? e.width ?? Mt.width, u = e.size ?? e.height ?? Mt.height, s = e.aliases?.filter((n) => typeof n == "string" && n.trim() !== "").map((n) => `lucide-${n}`) ?? [], f = [...e.name ? [`lucide-${e.name}`] : [], ...s], i = a.className?.split(" ").filter(Boolean) ?? [], r = a.includeDefaultClasses === !1 ? iu(...i) : iu("lucide", ...f, ...i), g = a.absoluteStrokeWidth ? Number(a.strokeWidth ?? Mt["stroke-width"]) * Number(e.size ?? e.width ?? Mt.width) / Number(a.size ?? a.width ?? Mt.width) : a.strokeWidth ?? Mt["stroke-width"];
    return [
      "svg",
      {
        ...Object.entries(Mt).reduce((n, [m, b]) => (n[l(m)] = b, n), {}),
        ..."color" in a && a.color && {
          [l("stroke")]: a.color
        },
        ..."size" in a && td(a.size) && {
          [l("width")]: a.size,
          [l("height")]: a.size
        },
        ..."width" in a && td(a.width) && {
          [l("width")]: a.width
        },
        ..."height" in a && td(a.height) && {
          [l("height")]: a.height
        },
        [l("stroke-width")]: g,
        ...r && {
          [l("class")]: r
        },
        [l("viewBox")]: `0 0 ${o} ${u}`,
        ...a.hasA11yProp === !1 ? {
          [l("aria-hidden")]: "true"
        } : {},
        ..."attributes" in a && a.attributes
      },
      e.node.map((n) => {
        let [m, b, C] = n, I = a.nonScalingStroke ? { [l("vector-effect")]: "non-scaling-stroke", ...b } : b;
        return C ? [m, I, C] : [m, I];
      })
    ];
  }

  // node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
  function Ah(e, a = {}) {
    return kh(e, {
      ...a,
      attributeNames: {
        ...a.attributeNames,
        class: "className",
        "stroke-width": "strokeWidth",
        "stroke-linecap": "strokeLinecap",
        "stroke-linejoin": "strokeLinejoin",
        "vector-effect": "vectorEffect"
      }
    });
  }

  // node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
  var Mh = (e) => {
    for (let a in e)
      if (a.startsWith("aria-") || a === "role" || a === "title")
        return !0;
    return !1;
  };

  // node_modules/lucide-react/dist/esm/context.mjs
  var Ql = he(de(), 1);
  var pL = (0, Ql.createContext)({});
  var Th = () => (0, Ql.useContext)(pL);

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var Bh = (0, ru.forwardRef)(
    ({
      color: e,
      size: a,
      width: t,
      height: l,
      strokeWidth: o,
      absoluteStrokeWidth: u,
      nonScalingStroke: s,
      className: f = "",
      children: i,
      iconNode: r = [],
      icon: g = {
        node: r,
        aliases: [],
        size: 24
      },
      ...y
    }, n) => {
      let {
        size: m = 24,
        strokeWidth: b = 2,
        absoluteStrokeWidth: C = !1,
        nonScalingStroke: I = !1,
        color: p = "currentColor",
        className: d = ""
      } = Th() ?? {}, h = !!i || Mh(y), [x, k, T = []] = Ah(g, {
        color: e ?? p,
        width: t ?? a ?? m,
        height: l ?? a ?? m,
        strokeWidth: o ?? b,
        absoluteStrokeWidth: u ?? C,
        nonScalingStroke: s ?? I,
        className: iu(d, f),
        hasA11yProp: h,
        attributes: y
      });
      return (0, ru.createElement)(
        x,
        {
          ref: n,
          ...k
        },
        [
          ...T.map(([v, M]) => (0, ru.createElement)(v, M)),
          ...Array.isArray(i) ? i : [i]
        ]
      );
    }
  );

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  function ka(e, a = [], t = []) {
    let l = typeof e == "string" ? Ch(e, a, t) : e, o = (0, Js.forwardRef)(
      ({ className: u, ...s }, f) => (0, Js.createElement)(Bh, {
        ref: f,
        icon: l,
        className: u,
        ...s
      })
    );
    return l.name && (o.displayName = Ih(l.name)), o;
  }

  // node_modules/lucide-react/dist/esm/icons/check.mjs
  var Dh = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  Dh.node;
  var Jl = ka(Dh);

  // node_modules/lucide-react/dist/esm/icons/pause.mjs
  var Rh = {
    name: "pause",
    size: 24,
    node: [
      ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
      ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
    ]
  };
  Rh.node;
  var du = ka(Rh);

  // node_modules/lucide-react/dist/esm/icons/play.mjs
  var Oh = {
    name: "play",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
          key: "10ikf1"
        }
      ]
    ]
  };
  Oh.node;
  var nu = ka(Oh);

  // node_modules/lucide-react/dist/esm/icons/ruler.mjs
  var Eh = {
    name: "ruler",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",
          key: "icamh8"
        }
      ],
      ["path", { d: "m14.5 12.5 2-2", key: "inckbg" }],
      ["path", { d: "m11.5 9.5 2-2", key: "fmmyf7" }],
      ["path", { d: "m8.5 6.5 2-2", key: "vc6u1g" }],
      ["path", { d: "m17.5 15.5 2-2", key: "wo5hmg" }]
    ]
  };
  Eh.node;
  var $l = ka(Eh);

  // node_modules/lucide-react/dist/esm/icons/x.mjs
  var Hh = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  Hh.node;
  var cu = ka(Hh);

  // src/components/storefront/instagram.json
  var eo = [
    {
      image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd624wVix7l.jpg?v=1796001112",
      href: "https://www.instagram.com/wo1_padel/p/Dd624wVix7l/",
      alt: "WO1 player preparing a padel shot"
    },
    {
      image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd1zvRQKQM9.jpg?v=1796001112",
      href: "https://www.instagram.com/wo1_padel/p/Dd1zvRQKQM9/",
      alt: "WON OF ONE campaign featuring a player on court"
    },
    {
      image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddr0TtNyjuC.jpg?v=1796001112",
      href: "https://www.instagram.com/wo1_padel/p/Ddr0TtNyjuC/",
      alt: "Collection 001 navy WO1 shirt"
    },
    {
      image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddz5Hofifcu.jpg?v=1796001112",
      href: "https://www.instagram.com/wo1_padel/reel/Ddz5Hofifcu/",
      alt: "Padel player surrounded by balls on a blue court"
    },
    {
      image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DcCNBKaylHX.jpg?v=1796001112",
      href: "https://www.instagram.com/wo1_padel/p/DcCNBKaylHX/",
      alt: "WO1 shirts in navy, white and grey"
    },
    {
      image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DdmOLtmI7Hz.jpg?v=1796001112",
      href: "https://www.instagram.com/wo1_padel/p/DdmOLtmI7Hz/",
      alt: "WO1 apparel campaign"
    }
  ];

  // src/components/storefront/InstagramFeed.tsx
  function Uh() {
    let e = (0, Aa.useRef)(null), a = (0, Aa.useRef)(null), t = (0, Aa.useRef)(!1), l = (0, Aa.useRef)(!1), o = (0, Aa.useRef)(!1), [u, s] = (0, Aa.useState)(!1), f = (i) => {
      let r = e.current;
      if (!r) return;
      let g = (r.firstElementChild?.getBoundingClientRect().width || 280) + 6, y = r.scrollWidth - r.clientWidth, n = i > 0 && r.scrollLeft >= y - 3 ? 0 : i < 0 && r.scrollLeft <= 3 ? y : Math.min(y, Math.max(0, r.scrollLeft + i * g));
      r.scrollTo({ left: n, behavior: kt() });
    };
    return (0, Aa.useEffect)(() => {
      let i = new IntersectionObserver(([p]) => {
        o.current = p.isIntersecting;
      }, { threshold: 0.25 });
      a.current && i.observe(a.current);
      let r = e.current;
      if (!r) {
        i.disconnect();
        return;
      }
      let g = 0, y = r.scrollLeft, n = 0, m = 0, b = () => {
        let p = r.children[0];
        g = r.children[eo.length].offsetLeft - p.offsetLeft, y = r.scrollLeft;
      }, C = new ResizeObserver(b);
      C.observe(r), b();
      let I = (p) => {
        let d = n ? Math.min(p - n, 64) : 0;
        n = p, !u && o.current && !t.current && !l.current && !document.hidden && !Za() && g > 0 ? (y = (y + d * 0.025) % g, r.scrollLeft = y) : y = r.scrollLeft, m = requestAnimationFrame(I);
      };
      return m = requestAnimationFrame(I), () => {
        i.disconnect(), C.disconnect(), cancelAnimationFrame(m);
      };
    }, [u]), /* @__PURE__ */ w("section", { ref: a, className: "instagram-section", "aria-labelledby": "instagram-title", "aria-roledescription": "carousel", onPointerEnter: () => {
      t.current = !0;
    }, onPointerLeave: () => {
      t.current = !1;
    }, onFocusCapture: () => {
      l.current = !0;
    }, onBlurCapture: (i) => {
      i.currentTarget.contains(i.relatedTarget) || (l.current = !1);
    }, children: [
      /* @__PURE__ */ w("div", { className: "instagram-heading", children: [
        /* @__PURE__ */ c("h2", { id: "instagram-title", children: /* @__PURE__ */ c("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "@wo1_padel " }) }),
        /* @__PURE__ */ w("div", { className: "instagram-actions", children: [
          /* @__PURE__ */ c("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "Follow on Instagram" }),
          /* @__PURE__ */ w("div", { className: "instagram-arrows", children: [
            /* @__PURE__ */ c("button", { className: "round-control instagram-pause", "aria-label": u ? "Play Instagram carousel" : "Pause Instagram carousel", onClick: () => s((i) => !i), children: u ? /* @__PURE__ */ c(nu, { "aria-hidden": "true", size: 14, strokeWidth: 1.75 }) : /* @__PURE__ */ c(du, { "aria-hidden": "true", size: 14, strokeWidth: 1.75 }) }),
            /* @__PURE__ */ c("button", { className: "text-control", "aria-label": "Previous Instagram posts", onClick: () => {
              s(!0), f(-1);
            }, children: "Previous" }),
            /* @__PURE__ */ c("button", { className: "text-control", "aria-label": "Next Instagram posts", onClick: () => {
              s(!0), f(1);
            }, children: "Next" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ c("div", { className: "instagram-track instagram-continuous", ref: e, onTouchStart: () => s(!0), onWheel: (i) => {
        Math.abs(i.deltaX) > Math.abs(i.deltaY) && s(!0);
      }, children: [...eo, ...eo].map((i, r) => /* @__PURE__ */ w("a", { "aria-hidden": r >= eo.length ? !0 : void 0, tabIndex: r >= eo.length ? -1 : void 0, href: i.href, target: "_blank", rel: "noopener noreferrer", className: "instagram-post", "aria-label": `${i.alt}, view on Instagram`, children: [
        /* @__PURE__ */ c("img", { src: i.image, alt: i.alt, width: 640, height: 800, loading: "lazy", decoding: "async" }),
        /* @__PURE__ */ c("span", { className: "instagram-open", "aria-hidden": "true", children: "View on Instagram" })
      ] }, i.href + r)) })
    ] });
  }

  // src/components/storefront/PurchaseOptions.tsx
  var ao = he(de());

  // src/components/storefront/SizeGuide.tsx
  var xe = he(de());

  // src/components/storefront/size-guides.ts
  var $s = {
    m01: { sizes: ["S", "M", "L", "XL", "2XL", "3XL", "4XL"], shape: "top", compare: ["Chest", "Length"], measurements: {
      Length: [66, 68, 70, 72, 74, 76, 78],
      Chest: [49.5, 51.5, 53.5, 55.5, 57.5, 59.5, 61.5],
      "Sleeve length": [32.5, 34, 35.5, 37, 38.5, 40, 41.5]
    } },
    m02: { sizes: ["S", "M", "L", "XL", "2XL"], shape: "bottom", compare: ["Waist", "Hip", "Length"], measurements: {
      Length: [42.5, 43.5, 44.5, 45.5, 46.5],
      Waist: [33, 36, 39, 42, 45],
      Hip: [54, 57, 60, 64, 68]
    } },
    m03: { sizes: ["M", "L", "XL", "2XL"], shape: "bottom", compare: ["Waist", "Hip", "Length"], measurements: {
      Length: [48, 49, 50, 51],
      Waist: [32, 34, 36, 38],
      Hip: [53.5, 55.5, 57.5, 59.5]
    } },
    m04: { sizes: ["M", "L", "XL", "2XL", "3XL"], shape: "bottom", compare: ["Waist", "Hip", "Length"], measurements: {
      Length: [43, 44, 45, 46, 47],
      Waist: [34, 36, 38, 40, 42],
      Hip: [37.5, 39.5, 41.5, 43.5, 45.5]
    } },
    m05: { sizes: ["S", "M", "L", "XL", "2XL", "3XL"], shape: "top", compare: ["Chest", "Length"], measurements: {
      Length: [67, 69, 71, 73, 75, 77],
      Shoulder: [58, 59.5, 61, 62.5, 64, 65.5],
      Chest: [60, 62, 64, 66, 68, 70],
      "Sleeve length": [55, 56, 57, 58, 59, 60]
    } },
    w01: { sizes: ["2XS", "XS", "S", "M", "L", "XL"], shape: "top", compare: ["Chest", "Length"], measurements: {
      Length: [52, 54, 56, 58, 59, 60],
      Shoulder: [32.5, 33.5, 34.5, 35.5, 36.5, 37.5],
      Chest: [36.5, 38.5, 40.5, 42.5, 44.5, 46.5],
      "Sleeve length": [15, 15.5, 15.5, 17, 17, 17]
    } },
    w02: { sizes: ["2XS", "XS", "S", "M", "L", "XL"], shape: "top", compare: ["Chest", "Length"], measurements: {
      Length: [43.5, 45, 46.5, 48, 49, 50],
      Shoulder: [31.8, 33, 34.2, 35.4, 36.6, 37.8],
      Chest: [33.5, 35.5, 37.5, 39.5, 41.5, 43.5],
      "Sleeve length": [14.7, 15.3, 15.9, 16.5, 17.1, 17.7]
    } },
    w03: { sizes: ["4", "6", "8", "10", "12"], shape: "tank", compare: ["Bust", "Underbust", "Length"], measurements: {
      Length: [37.5, 38.5, 39.5, 40.5, 41.5],
      Bust: [34, 36, 38, 40, 42],
      Underbust: [30, 32, 34, 36, 38]
    } },
    w05: { sizes: ["S", "M", "L", "XL"], shape: "bottom", compare: ["Waist", "Hip", "Length"], measurements: {
      Length: [100, 102, 104, 106],
      Waist: [33, 35, 37, 39],
      Hip: [58.5, 60.5, 62.5, 64.5]
    } },
    w06: { sizes: ["S", "M", "L", "XL"], shape: "top", compare: ["Chest", "Length"], measurements: {
      Length: [51, 53, 55, 57],
      Shoulder: [34.5, 35.5, 36.5, 37.5],
      Chest: [41, 43, 45, 47],
      "Sleeve length": [63.5, 64.5, 65.5, 66.5]
    } },
    w07: { sizes: ["S", "M", "L", "XL"], shape: "bottom", compare: ["Waist", "Hip", "Length"], measurements: {
      Length: [100, 102, 104, 106],
      Waist: [24, 26, 28, 30],
      Hip: [34.5, 36.5, 38.5, 40.5]
    } },
    w08: { sizes: ["S", "M", "L", "XL"], shape: "bottom", compare: ["Waist", "Hip", "Length"], measurements: {
      Length: [82, 84, 86, 88],
      Waist: [25, 27, 29, 31],
      Hip: [33, 35, 37, 39]
    } },
    u01: { sizes: ["S", "M", "L", "XL", "2XL"], shape: "top", compare: ["Chest", "Length"], measurements: {
      Length: [65, 67, 69, 71, 73],
      Shoulder: [57, 59, 61, 63, 65],
      Chest: [61, 63, 65, 67, 69],
      "Sleeve length": [22.5, 23, 23.5, 24, 24.5]
    } },
    u02: { sizes: ["S", "M", "L", "XL", "2XL"], shape: "top", compare: ["Chest", "Length"], measurements: {
      Length: [65, 67, 69, 71, 73],
      Shoulder: [56.5, 58.5, 60.5, 62.5, 64.5],
      Chest: [61, 63, 65, 67, 69],
      "Sleeve length": [22.5, 23, 23.5, 24, 24.5]
    } }
  };
  $s.w04 = $s.w03;
  var qh = (e, a) => a === "in" ? e * 2.54 : e, ld = (e, a) => a === "in" ? e / 2.54 : e;
  function zh(e, a, t) {
    if (e.compare.some((s) => !Number.isFinite(a[s]) || a[s] <= 0) || e.compare.some((s) => {
      let f = e.measurements[s];
      return a[s] < Math.min(...f) - 3 || a[s] > Math.max(...f) + 3;
    })) return null;
    let l = e.sizes.map((s, f) => ({
      size: s,
      index: f,
      score: e.compare.reduce((i, r) => {
        let g = e.measurements[r], y = (g[g.length - 1] - g[0]) / (g.length - 1) || 1;
        return i + ((a[r] - g[f]) / y) ** 2;
      }, 0)
    })).sort((s, f) => s.score - f.score), o = l[0];
    if (e.compare.some((s) => Math.abs(a[s] - e.measurements[s][o.index]) > 3)) return null;
    let u = o.index + (t === "closer" ? -1 : t === "roomier" ? 1 : 0);
    return u < 0 || u >= e.sizes.length ? null : { size: e.sizes[u], index: u, baseline: o.size, between: Math.abs(l[1].score - o.score) < 0.01 };
  }

  // src/components/storefront/SizeGuide.tsx
  var hL = {
    Chest: "Measure straight across, just below the armholes.",
    Bust: "Measure straight across the fullest part of the top.",
    Underbust: "Measure straight across the band below the bust.",
    Waist: "Measure across the waistband, without stretching it.",
    Hip: "Measure straight across the widest part of the hips.",
    Length: "Measure from the highest shoulder point to the hem.",
    Shoulder: "Measure across the back, from one shoulder seam to the other.",
    "Sleeve length": "Measure from the sleeve\u2019s shoulder seam to the cuff."
  }, Nh = { closer: "A little closer", same: "Just like this", roomier: "A little roomier" };
  function Ph({ shape: e }) {
    return /* @__PURE__ */ w("svg", { className: "fit-diagram", viewBox: "0 0 240 200", fill: "none", "aria-hidden": "true", children: [
      /* @__PURE__ */ c("g", { stroke: "currentColor", strokeWidth: "1.5", strokeLinejoin: "round", children: e === "bottom" ? /* @__PURE__ */ w(ue.Fragment, { children: [
        /* @__PURE__ */ c("path", { d: "M67 30H173L183 175H132L120 79L108 175H57Z" }),
        /* @__PURE__ */ c("path", { d: "M67 42H173M120 42V79" })
      ] }) : e === "tank" ? /* @__PURE__ */ w(ue.Fragment, { children: [
        /* @__PURE__ */ c("path", { d: "M77 25H95Q120 75 145 25H163L158 73L173 170H67L82 73Z" }),
        /* @__PURE__ */ c("path", { d: "M68 154H172" })
      ] }) : /* @__PURE__ */ w(ue.Fragment, { children: [
        /* @__PURE__ */ c("path", { d: "M87 27Q120 48 153 27L201 58L178 96L158 82V175H82V82L62 96L39 58Z" }),
        /* @__PURE__ */ c("path", { d: "M87 27Q120 66 153 27M84 165H156" })
      ] }) }),
      /* @__PURE__ */ w("g", { stroke: "#8c9a88", strokeWidth: "1", strokeDasharray: "3 3", children: [
        /* @__PURE__ */ c("path", { d: e === "bottom" ? "M67 35H173" : "M82 86H158" }),
        /* @__PURE__ */ c("path", { d: "M215 30V175" }),
        e === "bottom" && /* @__PURE__ */ c("path", { d: "M64 70H176" }),
        e === "tank" && /* @__PURE__ */ c("path", { d: "M76 115H164" })
      ] }),
      /* @__PURE__ */ w("g", { fill: "currentColor", fontSize: "10", fontFamily: "inherit", textAnchor: "middle", children: [
        /* @__PURE__ */ c("text", { x: "120", y: e === "bottom" ? 25 : 78, children: "A" }),
        /* @__PURE__ */ c("text", { x: "226", y: "108", children: e === "top" ? "B" : "C" }),
        e !== "top" && /* @__PURE__ */ c("text", { x: "120", y: e === "bottom" ? 64 : 108, children: "B" })
      ] })
    ] });
  }
  function Fh({ styleId: e, productName: a, availableSizes: t, onSelect: l }) {
    let o = $s[e], u = (0, xe.useId)(), s = (0, xe.useRef)(null), f = (0, xe.useRef)(null), [i, r] = (0, xe.useState)(!1), [g, y] = (0, xe.useState)("finder"), [n, m] = (0, xe.useState)(0), [b, C] = (0, xe.useState)("cm"), [I, p] = (0, xe.useState)({}), [d, h] = (0, xe.useState)({}), [x, k] = (0, xe.useState)("same"), [T, v] = (0, xe.useState)(!1), [M, B] = (0, xe.useState)(""), D = `wo1-fit-v1-${e}`;
    if ((0, xe.useEffect)(() => {
      try {
        let L = JSON.parse(localStorage.getItem(D) || "null");
        L && typeof L.measurements == "object" && L.measurements !== null && Object.values(L.measurements).every((A) => typeof A == "number" && Number.isFinite(A) && A > 0 && A < 300) && ["closer", "same", "roomier"].includes(L.fit) && (p(L.measurements), h(Object.fromEntries(Object.entries(L.measurements).map(([A, q]) => [A, String(q)]))), k(L.fit), v(!0));
      } catch {
      }
    }, [D]), (0, xe.useEffect)(() => {
      let L = s.current;
      if (!L || !i) return;
      L.showModal();
      let A = document.body.style.overflow;
      return document.body.style.overflow = "hidden", () => {
        document.body.style.overflow = A, L.close();
      };
    }, [i]), (0, xe.useEffect)(() => {
      i && (f.current?.focus({ preventScroll: !0 }), s.current?.scrollTo(0, 0));
    }, [i, n, g]), !o) return null;
    let U = zh(o, I, x), La = n === 2 ? U?.size : void 0, Bt = !!La && t.some((L) => L.toUpperCase() === La.toUpperCase()), Ta = (L) => Number(ld(L, b).toFixed(1)), af = (L) => {
      L !== b && (h(Object.fromEntries(Object.entries(I).map(([A, q]) => [A, q === void 0 ? "" : String(Number(ld(q, L).toFixed(2)))]))), C(L));
    }, hu = (L) => L === "Length" && o.shape === "bottom" ? "Measure from the top of the waistband to the hem. This is the full length, not the inseam." : hL[L], gu = (L) => {
      y(L), r(!0);
    }, al = () => {
      try {
        T ? localStorage.setItem(D, JSON.stringify({ measurements: I, fit: x })) : localStorage.removeItem(D);
      } catch {
      }
    };
    return /* @__PURE__ */ w(ue.Fragment, { children: [
      /* @__PURE__ */ w("div", { className: "fit-entry", children: [
        /* @__PURE__ */ w("button", { type: "button", className: "fit-launch", onClick: () => gu("finder"), "aria-haspopup": "dialog", children: [
          /* @__PURE__ */ c($l, { size: 19, strokeWidth: 1.4 }),
          /* @__PURE__ */ w("span", { children: [
            "Find your fit",
            /* @__PURE__ */ c("small", { children: "A few measurements. A closer match." })
          ] })
        ] }),
        /* @__PURE__ */ c("button", { type: "button", className: "fit-chart-link", onClick: () => gu("chart"), "aria-haspopup": "dialog", children: "Size chart" })
      ] }),
      /* @__PURE__ */ w("dialog", { ref: s, className: "fit-drawer", "aria-labelledby": `${u}-title`, onCancel: () => r(!1), onClick: (L) => {
        if (L.target !== L.currentTarget) return;
        let A = L.currentTarget.getBoundingClientRect();
        (L.clientX < A.left || L.clientX > A.right || L.clientY < A.top || L.clientY > A.bottom) && r(!1);
      }, children: [
        /* @__PURE__ */ w("header", { className: "fit-header", children: [
          /* @__PURE__ */ w("span", { children: [
            "WON OF ONE ",
            /* @__PURE__ */ c("i", { children: "/" }),
            " THE FIT GUIDE"
          ] }),
          /* @__PURE__ */ c("button", { type: "button", "aria-label": "Close size guide", onClick: () => r(!1), children: /* @__PURE__ */ c(cu, { size: 21, strokeWidth: 1.4 }) })
        ] }),
        /* @__PURE__ */ w("div", { className: "fit-product", children: [
          /* @__PURE__ */ c("span", { children: "Made for your kind of movement." }),
          /* @__PURE__ */ c("p", { children: a })
        ] }),
        /* @__PURE__ */ w("div", { className: "fit-nav", role: "group", "aria-label": "Size guide view", children: [
          /* @__PURE__ */ c("button", { type: "button", "aria-pressed": g === "finder", onClick: () => y("finder"), children: "Find your fit" }),
          /* @__PURE__ */ c("button", { type: "button", "aria-pressed": g === "chart", onClick: () => y("chart"), children: "Size chart" })
        ] }),
        /* @__PURE__ */ w("div", { className: "fit-body", children: [
          /* @__PURE__ */ w("div", { className: "fit-toolbar", children: [
            /* @__PURE__ */ c("span", { children: g === "chart" ? "GARMENT MEASUREMENTS" : `0${n + 1} / 03` }),
            /* @__PURE__ */ c("div", { className: "fit-units", role: "group", "aria-label": "Measurement units", children: ["cm", "in"].map((L) => /* @__PURE__ */ c("button", { type: "button", "aria-pressed": b === L, onClick: () => af(L), children: L }, L)) })
          ] }),
          g === "chart" ? /* @__PURE__ */ w(ue.Fragment, { children: [
            /* @__PURE__ */ c("h2", { id: `${u}-title`, ref: f, tabIndex: -1, children: "The details of a good fit." }),
            /* @__PURE__ */ w("p", { className: "fit-intro", children: [
              "Measured flat, in ",
              b === "cm" ? "centimetres" : "inches",
              ". These are garment dimensions, not body measurements."
            ] }),
            /* @__PURE__ */ c("div", { className: "fit-table-wrap", tabIndex: 0, role: "region", "aria-label": "Garment size chart, scroll horizontally for all measurements", children: /* @__PURE__ */ w("table", { className: "fit-table", children: [
              /* @__PURE__ */ w("caption", { className: "fit-sr-only", children: [
                a,
                " \u2014 garment measurements in ",
                b === "cm" ? "centimetres" : "inches"
              ] }),
              /* @__PURE__ */ c("thead", { children: /* @__PURE__ */ w("tr", { children: [
                /* @__PURE__ */ c("th", { scope: "col", children: "Size" }),
                Object.keys(o.measurements).map((L) => /* @__PURE__ */ w("th", { scope: "col", children: [
                  L,
                  /* @__PURE__ */ c("small", { children: b })
                ] }, L))
              ] }) }),
              /* @__PURE__ */ c("tbody", { children: o.sizes.map((L, A) => /* @__PURE__ */ w("tr", { className: L === La ? "is-match" : void 0, children: [
                /* @__PURE__ */ w("th", { scope: "row", children: [
                  L,
                  L === La && /* @__PURE__ */ c("span", { className: "fit-sr-only", children: " \u2014 your closest match" })
                ] }),
                Object.entries(o.measurements).map(([q, H]) => /* @__PURE__ */ c("td", { children: Ta(H[A]) }, q))
              ] }, L)) })
            ] }) }),
            /* @__PURE__ */ c("p", { className: "fit-note", children: "Measurements may vary by 1\u20133 cm (0.4\u20131.2 in). Size labels are specific to this style; the chart does not indicate stock availability." }),
            /* @__PURE__ */ w("details", { className: "fit-measuring", open: !0, children: [
              /* @__PURE__ */ c("summary", { children: "How to measure" }),
              /* @__PURE__ */ c(Ph, { shape: o.shape }),
              /* @__PURE__ */ c("p", { className: "fit-note", children: "Lay a similar garment flat, smooth it gently and measure without stretching. Widths are edge to edge, not around the body." }),
              /* @__PURE__ */ c("ol", { children: o.compare.map((L, A) => /* @__PURE__ */ w("li", { children: [
                /* @__PURE__ */ c("span", { children: String.fromCharCode(65 + A) }),
                /* @__PURE__ */ w("div", { children: [
                  /* @__PURE__ */ c("strong", { children: L }),
                  /* @__PURE__ */ c("p", { children: hu(L) })
                ] })
              ] }, L)) })
            ] }),
            /* @__PURE__ */ c("button", { type: "button", className: "fit-primary", onClick: () => {
              m(0), y("finder");
            }, children: "Find my closest size " })
          ] }) : n === 0 ? /* @__PURE__ */ w("form", { onSubmit: (L) => {
            if (L.preventDefault(), o.compare.some((A) => !Number.isFinite(I[A]) || I[A] <= 0 || I[A] > 300)) {
              B("Enter each measurement to continue.");
              return;
            }
            B(""), m(1);
          }, children: [
            /* @__PURE__ */ c("h2", { id: `${u}-title`, ref: f, tabIndex: -1, children: "Start with a favourite." }),
            /* @__PURE__ */ w("p", { className: "fit-intro", children: [
              "Take a ",
              o.shape === "bottom" ? "pair with a similar cut and stretch" : "top with a similar cut and stretch",
              " that fits you well. Lay it flat and measure without stretching."
            ] }),
            /* @__PURE__ */ w("div", { className: "fit-measure-visual", children: [
              /* @__PURE__ */ c(Ph, { shape: o.shape }),
              /* @__PURE__ */ w("span", { children: [
                "Measure the garment.",
                /* @__PURE__ */ c("br", {}),
                "Keep the tape flat."
              ] })
            ] }),
            /* @__PURE__ */ c("div", { className: "fit-fields", children: o.compare.map((L, A) => /* @__PURE__ */ w("label", { htmlFor: `${u}-${L}`, children: [
              /* @__PURE__ */ w("span", { children: [
                /* @__PURE__ */ c("b", { children: String.fromCharCode(65 + A) }),
                L
              ] }),
              /* @__PURE__ */ w("div", { className: "fit-input", children: [
                /* @__PURE__ */ c("input", { id: `${u}-${L}`, type: "number", inputMode: "decimal", min: "0.1", max: b === "cm" ? 300 : 118.1, step: "any", required: !0, "aria-describedby": `${u}-${L}-help`, value: d[L] ?? "", onChange: (q) => {
                  let H = q.target.value;
                  h((W) => ({ ...W, [L]: H })), p((W) => ({ ...W, [L]: H === "" ? void 0 : qh(Number(H), b) }));
                } }),
                /* @__PURE__ */ c("span", { children: b })
              ] }),
              /* @__PURE__ */ c("small", { id: `${u}-${L}-help`, children: hu(L) })
            ] }, L)) }),
            M && /* @__PURE__ */ c("p", { className: "fit-error", role: "alert", children: M }),
            /* @__PURE__ */ c("button", { className: "fit-primary", type: "submit", children: "Next: your fit " }),
            /* @__PURE__ */ c("p", { className: "fit-note fit-private", children: "Your measurements stay in this browser." })
          ] }) : n === 1 ? /* @__PURE__ */ w(ue.Fragment, { children: [
            /* @__PURE__ */ c("h2", { id: `${u}-title`, ref: f, tabIndex: -1, children: "How do you like it?" }),
            /* @__PURE__ */ c("p", { className: "fit-intro", children: "Compared with the garment you just measured." }),
            /* @__PURE__ */ c("div", { className: "fit-choices", role: "group", "aria-label": "Preferred fit", children: ["closer", "same", "roomier"].map((L) => /* @__PURE__ */ w("button", { type: "button", "aria-pressed": x === L, onClick: () => k(L), children: [
              /* @__PURE__ */ c("span", { className: `fit-outline fit-outline-${L}`, "aria-hidden": "true" }),
              /* @__PURE__ */ w("span", { children: [
                /* @__PURE__ */ c("strong", { children: Nh[L] }),
                /* @__PURE__ */ c("small", { children: L === "same" ? "The nearest measurements to your favourite." : L === "closer" ? "One size below the closest match." : "One size above the closest match." })
              ] }),
              /* @__PURE__ */ c("span", { className: "fit-radio", children: x === L && /* @__PURE__ */ c(Jl, { size: 12 }) })
            ] }, L)) }),
            /* @__PURE__ */ w("label", { className: "fit-remember", children: [
              /* @__PURE__ */ c("input", { type: "checkbox", checked: T, onChange: (L) => {
                if (v(L.target.checked), !L.target.checked)
                  try {
                    localStorage.removeItem(D);
                  } catch {
                  }
              } }),
              /* @__PURE__ */ w("span", { children: [
                "Remember my measurements for this style",
                /* @__PURE__ */ c("small", { children: "Saved only on this device. Uncheck to forget." })
              ] })
            ] }),
            /* @__PURE__ */ c("button", { type: "button", className: "fit-primary", onClick: () => {
              al(), m(2);
            }, children: "Show my match " }),
            /* @__PURE__ */ c("button", { type: "button", className: "fit-back", onClick: () => m(0), children: " Edit measurements" })
          ] }) : /* @__PURE__ */ w(ue.Fragment, { children: [
            /* @__PURE__ */ c("h2", { id: `${u}-title`, ref: f, tabIndex: -1, children: U ? "Your closest match." : "Let\u2019s check the chart." }),
            U ? /* @__PURE__ */ w(ue.Fragment, { children: [
              /* @__PURE__ */ w("div", { className: "fit-result", children: [
                /* @__PURE__ */ c("span", { children: "SIZE" }),
                /* @__PURE__ */ c("strong", { children: U.size }),
                /* @__PURE__ */ c("p", { children: Nh[x] })
              ] }),
              /* @__PURE__ */ c("p", { className: "fit-intro", children: U.between ? "Your measurements sit between two sizes. Compare the neighbouring row before choosing." : x === "same" ? "This is the closest match to the garment you measured." : `Your closest measurement match is ${U.baseline}. We\u2019ve moved one size ${x === "closer" ? "down" : "up"} for your preferred fit.` }),
              /* @__PURE__ */ w("dl", { className: "fit-comparison", children: [
                /* @__PURE__ */ w("div", { children: [
                  /* @__PURE__ */ c("dt", { children: "Measurement" }),
                  /* @__PURE__ */ w("dd", { children: [
                    "Your garment / Size ",
                    U.size
                  ] })
                ] }),
                o.compare.map((L) => /* @__PURE__ */ w("div", { children: [
                  /* @__PURE__ */ c("dt", { children: L }),
                  /* @__PURE__ */ w("dd", { children: [
                    Ta(I[L]),
                    " / ",
                    Ta(o.measurements[L][U.index]),
                    " ",
                    b
                  ] })
                ] }, L))
              ] }),
              /* @__PURE__ */ c("p", { className: "fit-note", children: "A garment comparison, not a guarantee of fit. Fabric, stretch and cut can change how it feels. Allow for the 1\u20133 cm manufacturing variation." }),
              Bt ? /* @__PURE__ */ w("button", { type: "button", className: "fit-primary", onClick: () => {
                l(U.size), r(!1);
              }, children: [
                "Select size ",
                U.size,
                " ",
                /* @__PURE__ */ c(Jl, { size: 17 })
              ] }) : /* @__PURE__ */ w("p", { className: "fit-stock", children: [
                "Size ",
                U.size,
                " isn\u2019t currently available to buy in this colour."
              ] })
            ] }) : /* @__PURE__ */ w("div", { className: "fit-no-match", children: [
              /* @__PURE__ */ c($l, { size: 32, strokeWidth: 1 }),
              /* @__PURE__ */ c("p", { children: "Your measurements or preferred fit fall outside a close match for this style. Check the chart and compare a garment with a similar cut and stretch." })
            ] }),
            /* @__PURE__ */ c("button", { type: "button", className: "fit-secondary", onClick: () => y("chart"), children: "Compare the full size chart " }),
            /* @__PURE__ */ c("button", { type: "button", className: "fit-back", onClick: () => m(0), children: " Start again" })
          ] })
        ] })
      ] })
    ] });
  }

  // src/components/storefront/PurchaseOptions.tsx
  function Gh({ options: e, styleId: a, productName: t }) {
    let [l, o] = (0, ao.useState)(""), [u, s] = (0, ao.useState)("idle"), [f, i] = (0, ao.useState)(""), r = (0, ao.useRef)(!1), g = e.find((m) => m.href === l);
    async function y(m) {
      if (m.preventDefault(), !(!g?.variantId || r.current)) {
        r.current = !0, s("adding"), i("");
        try {
          let b = await fetch("/cart/add.js", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ items: [{ id: g.variantId, quantity: 1 }] })
          }), C = await b.json();
          if (!b.ok) throw new Error(C.description || "This size couldn't be added. Please try again.");
          s("added"), window.dispatchEvent(new Event("wo1:cart-updated"));
        } catch (b) {
          i(b instanceof Error ? b.message : "Couldn't add this item. Please try again."), s("error");
        } finally {
          r.current = !1;
        }
      }
    }
    let n = /* @__PURE__ */ c(Fh, { styleId: a, productName: t, availableSizes: e.map((m) => m.size), onSelect: (m) => {
      let b = e.find((C) => C.size.toUpperCase() === m.toUpperCase());
      b && (o(b.href), s("idle"));
    } });
    return /* @__PURE__ */ w(ue.Fragment, { children: [
      e.length ? /* @__PURE__ */ w("div", { className: "launch-purchase", children: [
        /* @__PURE__ */ w("fieldset", { className: "size-picker", disabled: u === "adding", children: [
          /* @__PURE__ */ w("legend", { children: [
            "Size",
            g && /* @__PURE__ */ w("span", { children: [
              " ",
              g.size
            ] })
          ] }),
          /* @__PURE__ */ c("div", { className: "size-options", children: e.map((m) => /* @__PURE__ */ c("button", { type: "button", "aria-pressed": m.href === l, onClick: () => {
            o(m.href), s("idle");
          }, children: m.size }, m.href)) })
        ] }),
        g?.variantId ? /* @__PURE__ */ w("form", { action: "/cart/add", method: "post", onSubmit: y, children: [
          /* @__PURE__ */ c("input", { type: "hidden", name: "id", value: g.variantId }),
          /* @__PURE__ */ c("input", { type: "hidden", name: "quantity", value: "1" }),
          /* @__PURE__ */ c("button", { className: "buy-link", type: "submit", disabled: u === "adding", children: u === "adding" ? "Adding\u2026" : "Add to cart" })
        ] }) : g ? /* @__PURE__ */ c("a", { className: "buy-link", href: g.href, children: "Buy now" }) : /* @__PURE__ */ c("button", { className: "buy-link", type: "button", disabled: !0, children: "Select a size" }),
        /* @__PURE__ */ w("div", { "aria-live": "polite", children: [
          u === "added" && /* @__PURE__ */ w("p", { children: [
            "Added to cart. ",
            /* @__PURE__ */ c("a", { className: "cart-view", href: "/cart", children: "View cart" })
          ] }),
          u === "error" && /* @__PURE__ */ c("p", { role: "alert", children: f })
        ] })
      ] }) : /* @__PURE__ */ c("p", { className: "launch-status", children: "Coming soon" }),
      n
    ] });
  }

  // src/components/storefront/CartLink.tsx
  var pu = he(de());
  function _h() {
    let [e, a] = (0, pu.useState)(0), [t, l] = (0, pu.useState)(!1);
    return (0, pu.useEffect)(() => {
      if (!window.Shopify) return;
      l(!0);
      let o = new AbortController(), u = () => fetch("/cart.js", { signal: o.signal, headers: { Accept: "application/json" } }).then((s) => s.ok ? s.json() : null).then((s) => {
        s && a(s.item_count);
      }).catch(() => {
      });
      return u(), window.addEventListener("wo1:cart-updated", u), window.addEventListener("pageshow", u), () => {
        o.abort(), window.removeEventListener("wo1:cart-updated", u), window.removeEventListener("pageshow", u);
      };
    }, []), t ? /* @__PURE__ */ w("a", { href: "/cart", "aria-label": `Cart, ${e} ${e === 1 ? "item" : "items"}`, children: [
      "Cart",
      e > 0 ? ` (${e})` : ""
    ] }) : null;
  }

  // src/components/storefront/ClothingRail.tsx
  var Qa = he(de());
  var od = 0;
  function Xh({ children: e, title: a, summary: t, count: l }) {
    let o = (0, Qa.useRef)(null), u = (0, Qa.useRef)(null), [s, f] = (0, Qa.useState)({ first: 1, last: 1, start: !0, end: !1 });
    (0, Qa.useLayoutEffect)(() => {
      let r = o.current;
      r && od && (r.scrollLeft = od);
    }, []), (0, Qa.useEffect)(() => {
      let r = o.current;
      if (!r) return;
      let g = 0, y = () => {
        cancelAnimationFrame(g), g = requestAnimationFrame(() => {
          let m = r.getBoundingClientRect(), C = Array.from(r.children).map((d, h) => ({ rect: d.getBoundingClientRect(), index: h })).filter(({ rect: d }) => d.left >= m.left - 2 && d.right <= m.right + 2), I = r.scrollWidth - r.clientWidth, p = {
            first: (C[0]?.index ?? 0) + 1,
            last: (C.at(-1)?.index ?? 0) + 1,
            start: r.scrollLeft <= 2,
            end: r.scrollLeft >= I - 2
          };
          u.current?.style.setProperty("--rail-progress", String(I > 0 ? r.scrollLeft / I : 1)), u.current?.style.setProperty("--rail-window", String(Math.min(1, r.clientWidth / r.scrollWidth))), od = r.scrollLeft, f((d) => d.first === p.first && d.last === p.last && d.start === p.start && d.end === p.end ? d : p);
        });
      };
      y(), r.addEventListener("scroll", y, { passive: !0 });
      let n = new ResizeObserver(y);
      return n.observe(r), () => {
        cancelAnimationFrame(g), r.removeEventListener("scroll", y), n.disconnect();
      };
    }, []);
    function i(r) {
      let g = o.current;
      if (!g) return;
      let y = Array.from(g.children), n = parseFloat(getComputedStyle(g).paddingLeft) || 0, m = Math.max(1, s.last - s.first + 1), b = r > 0 ? Math.min(y.length - 1, s.last) : Math.max(0, s.first - 1 - m), C = y[b];
      C && g.scrollTo({ left: C.offsetLeft - n, behavior: kt() });
    }
    return /* @__PURE__ */ w("section", { ref: u, className: "launch-rail", "aria-labelledby": "launch-rail-title", "data-start": s.start, "data-end": s.end, children: [
      /* @__PURE__ */ w("div", { className: "rail-heading", children: [
        /* @__PURE__ */ w("div", { children: [
          /* @__PURE__ */ c("h2", { id: "launch-rail-title", children: a }),
          /* @__PURE__ */ c("p", { className: "rail-summary", children: t })
        ] }),
        /* @__PURE__ */ w("div", { className: "launch-rail-controls", children: [
          /* @__PURE__ */ w("span", { className: "rail-count", "aria-hidden": "true", children: [
            s.first === s.last ? s.first : `${s.first}\u2013${s.last}`,
            " / ",
            l
          ] }),
          /* @__PURE__ */ c("button", { className: "text-control", "aria-label": "Previous products", "aria-disabled": s.start, onClick: () => {
            s.start || i(-1);
          }, children: "Previous" }),
          /* @__PURE__ */ c("button", { className: "text-control", "aria-label": "Next products", "aria-disabled": s.end, onClick: () => {
            s.end || i(1);
          }, children: "Next" })
        ] })
      ] }),
      /* @__PURE__ */ c("div", { className: "launch-rail-track", ref: o, children: e }),
      /* @__PURE__ */ c("div", { className: "rail-progress", "aria-hidden": "true", children: /* @__PURE__ */ c("span", {}) })
    ] });
  }

  // src/components/storefront/HangerRail.tsx
  var Ma = he(de());

  // src/components/storefront/rail-selection.ts
  var gL = [
    "M01-WHITE",
    "W05-HEATHER-GRAY",
    "W03-PINK",
    "M05-BEIGE",
    "M01-NAVY-BLUE",
    "W06-BROWN",
    "W07-BLACK",
    "U01-CHARCOAL"
  ], $t = gL.map((e) => {
    let a = Re.find((f) => f.variants.some((i) => i.sku === e));
    if (!a) throw new Error(`Rail product missing: ${e}`);
    let t = a.variants.findIndex((f) => f.sku === e), l = a.variants[t], o = l.photos.filter((f) => f.label.startsWith("Product") || f.label === "Front" || f.label === "Back"), u = o.find((f) => f.view !== "back" && !f.label.endsWith("back") && f.label !== "Back");
    if (!u) throw new Error(`Rail front image missing: ${e}`);
    let s = o.find((f) => f.view === "back" || f.label.endsWith("back") || f.label === "Back");
    return { product: a, variant: l, variantIndex: t, front: u, back: s, department: a.audience.toLowerCase() };
  });

  // src/components/storefront/StorePreferences.tsx
  var to = he(de());
  var Vh = (0, to.createContext)(null);
  function Wh({ children: e }) {
    let a = (0, to.useState)({});
    return /* @__PURE__ */ c(Vh.Provider, { value: a, children: e });
  }
  function ef() {
    let e = (0, to.useContext)(Vh);
    if (!e) throw new Error("StorePreferences provider is missing");
    return e;
  }

  // src/components/storefront/GarmentRotation.tsx
  var ha = he(de());
  function Kh({ clip: e, view: a, moving: t }) {
    let l = (0, ha.useRef)(null), o = (0, ha.useRef)(null), [u, s] = (0, ha.useState)(!1), [f, i] = (0, ha.useState)(!1), [r, g] = (0, ha.useState)(!1), [y, n] = (0, ha.useState)(!0);
    (0, ha.useEffect)(() => {
      let C = matchMedia("(prefers-reduced-motion: reduce)"), I = () => n(Za());
      I(), C.addEventListener("change", I);
      let p = new IntersectionObserver(([d]) => {
        s(d.isIntersecting);
      }, { rootMargin: "250px" });
      return l.current && p.observe(l.current), () => {
        C.removeEventListener("change", I), p.disconnect();
      };
    }, []), (0, ha.useEffect)(() => {
      let C = o.current;
      if (!C || !f || r || !u || y || !t) return;
      let I = C.currentTime, p = Math.min(e.times[a], Math.max(0, C.duration - 0.04)), d = 0, h = null, x = Math.max(350, Math.min(1100, Math.abs(p - I) * 400)), k = (T) => {
        if (document.hidden) {
          C.currentTime = p;
          return;
        }
        h ?? (h = T);
        let v = Math.min(1, (T - h) / x), M = 1 - Math.pow(1 - v, 3);
        (!C.seeking || v === 1) && (C.currentTime = I + (p - I) * M), v < 1 && (d = requestAnimationFrame(k));
      };
      return d = requestAnimationFrame(k), () => cancelAnimationFrame(d);
    }, [e, a, t, u, f, r, y]);
    let m = !y && t && !r, b = { "--garment-scale": e.scale ?? 1 };
    return /* @__PURE__ */ w("span", { className: "garment-rotation", ref: l, style: b, "data-ready": f && m, children: [
      /* @__PURE__ */ c("img", { className: "garment-rotation-poster", src: e.posters[a], alt: "", loading: "lazy", decoding: "async", draggable: !1 }),
      !r && /* @__PURE__ */ c(
        "video",
        {
          ref: o,
          src: u && m || f ? e.src : void 0,
          muted: !0,
          playsInline: !0,
          preload: "auto",
          "aria-hidden": "true",
          tabIndex: -1,
          onLoadedData: (C) => {
            let I = C.currentTarget;
            Math.abs(I.currentTime - e.times[a]) < 0.01 ? i(!0) : I.currentTime = e.times[a];
          },
          onSeeked: () => i(!0),
          onError: () => {
            g(!0), i(!1);
          }
        }
      )
    ] });
  }

  // src/components/storefront/hanger-clips.ts
  var ud = {
    "W05-HEATHER-GRAY": {
      src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray.mp4?v=1796066226",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-front.webp?v=1796066200",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-front.webp?v=1796066200",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-side.webp?v=1796066200"
      },
      times: {
        front: 0,
        back: 0,
        side: 1
      },
      backAvailable: !1,
      scale: 1
    },
    "W03-PINK": {
      src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink.mp4?v=1796066226",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-front.webp?v=1796066200",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-front.webp?v=1796066200",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-side.webp?v=1796066200"
      },
      times: {
        front: 0,
        back: 0,
        side: 1.2
      },
      backAvailable: !1,
      scale: 0.82
    },
    "M05-BEIGE": {
      src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige.mp4?v=1796066226",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-front.webp?v=1796066200",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-front.webp?v=1796066200",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-side.webp?v=1796066200"
      },
      times: {
        front: 0,
        back: 0,
        side: 1.5
      },
      backAvailable: !1,
      scale: 1
    },
    "W06-BROWN": {
      src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown.mp4?v=1796066227",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-front.webp?v=1796066200",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-front.webp?v=1796066200",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-side.webp?v=1796066200"
      },
      times: {
        front: 0,
        back: 0,
        side: 1.6
      },
      backAvailable: !1,
      scale: 1
    },
    "W07-BLACK": {
      src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black.mp4?v=1796066210",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-front.webp?v=1796066200",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-front.webp?v=1796066200",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-side.webp?v=1796066200"
      },
      times: {
        front: 0,
        back: 0,
        side: 1.8
      },
      backAvailable: !1,
      scale: 1
    },
    "U01-CHARCOAL": {
      src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal.mp4?v=1796066226",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-front.webp?v=1796066200",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-front.webp?v=1796066200",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-side.webp?v=1796066200"
      },
      times: {
        front: 0,
        back: 0,
        side: 1.5
      },
      backAvailable: !1,
      scale: 1
    },
    "M01-WHITE": {
      src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white.mp4?v=1796066226",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-front.webp?v=1796066200",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-back.webp?v=1796066200",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-side.webp?v=1796066200"
      },
      times: {
        front: 0,
        back: 4,
        side: 0.9
      }
    },
    "M01-LIGHT-GRAY": {
      src: "https://cdn.shopify.com/videos/c/vp/5f87699f9bd74b178baeaf0482e11839/5f87699f9bd74b178baeaf0482e11839.SD-480p-0.9Mbps-103236561.mp4",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-front.webp?v=1796001112",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-back.webp?v=1796001112",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-side.webp?v=1796001112"
      },
      times: {
        front: 0,
        back: 4,
        side: 2
      }
    },
    "M01-BLACK": {
      src: "https://cdn.shopify.com/videos/c/vp/722b63f4d406424399a7c09ab56c403c/722b63f4d406424399a7c09ab56c403c.SD-480p-0.9Mbps-103236560.mp4",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-front.webp?v=1796001112",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-back.webp?v=1796001112",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-side.webp?v=1796001112"
      },
      times: {
        front: 0,
        back: 4,
        side: 2
      }
    },
    "M01-NAVY-BLUE": {
      src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue.mp4?v=1796066226",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-front.webp?v=1796066200",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-back.webp?v=1796066200",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-side.webp?v=1796066200"
      },
      times: {
        front: 0,
        back: 4,
        side: 0.9
      }
    }
  };

  // src/components/storefront/HangerRail.tsx
  function LL({ bottoms: e = !1 }) {
    return /* @__PURE__ */ w("svg", { className: "shoot-hanger", viewBox: "0 0 280 74", fill: "none", "aria-hidden": "true", children: [
      /* @__PURE__ */ c("path", { d: "M140 28V17c0-5 10-5 10-11 0-7-13-7-13 0", stroke: "currentColor", strokeWidth: "1.8" }),
      e ? /* @__PURE__ */ w(ue.Fragment, { children: [
        /* @__PURE__ */ c("path", { d: "M140 26v17", stroke: "currentColor", strokeWidth: "1.8" }),
        /* @__PURE__ */ c("rect", { x: "64", y: "40", width: "152", height: "8", rx: "3", fill: "#ab8c66", stroke: "#806748" }),
        /* @__PURE__ */ c("path", { d: "M76 44v18M204 44v18", stroke: "#62655e", strokeWidth: "9", strokeLinecap: "round" })
      ] }) : /* @__PURE__ */ w(ue.Fragment, { children: [
        /* @__PURE__ */ c("path", { d: "m140 25-68 30c-5 3-3 7 2 7h132c5 0 7-4 2-7L140 25Z", fill: "#ab8c66", stroke: "#806748", strokeWidth: "1.4" }),
        /* @__PURE__ */ c("path", { d: "m86 54 54-24 54 24", stroke: "#d4bb99", strokeWidth: "2" })
      ] })
    ] });
  }
  var yL = [0, 22, 13, 7, 3];
  function xL(e) {
    return Math.sign(e) * (yL[Math.abs(e)] ?? 0);
  }
  function Yh() {
    let [e, a] = ef(), t = Math.min(Math.max(e.homeHangerRail ?? 0, 0), $t.length - 1), [l, o] = (0, Ma.useState)(!1), [u, s] = (0, Ma.useState)(!0), f = (0, Ma.useRef)(null), i = (0, Ma.useRef)([]), { product: r, variant: g, variantIndex: y, department: n, back: m } = $t[t], b = ud[g.sku], C = b ? b.backAvailable !== !1 : !!m, I = (0, Ma.useRef)(t), p = (0, Ma.useRef)(null);
    (0, Ma.useLayoutEffect)(() => {
      let h = i.current[I.current], x = f.current;
      if (!h || !x) return;
      let k = h.getBoundingClientRect(), T = x.getBoundingClientRect();
      x.scrollLeft += k.left - T.left - (T.width - k.width) / 2;
    }, []);
    function d(h, x = !1, k = !0) {
      let T = (h + $t.length) % $t.length;
      a((B) => ({ ...B, homeHangerRail: T })), o(!1);
      let v = i.current[T], M = f.current;
      if (v && M) {
        let B = v.getBoundingClientRect(), D = M.getBoundingClientRect();
        k && M.scrollTo({ left: M.scrollLeft + B.left - D.left - (D.width - B.width) / 2, behavior: kt() }), x && v.focus({ preventScroll: !0 });
      }
    }
    return /* @__PURE__ */ w("section", { id: "on-the-rail", className: "clothing-rail shoot-rail", "aria-labelledby": "hanger-rail-title", "data-moving": u, children: [
      /* @__PURE__ */ w("div", { className: "rail-heading", children: [
        /* @__PURE__ */ w("div", { children: [
          /* @__PURE__ */ c("h2", { id: "hanger-rail-title", children: "On the rail" }),
          /* @__PURE__ */ c("p", { className: "rail-summary", children: "Court essentials. Everyday layers." })
        ] }),
        /* @__PURE__ */ w("nav", { "aria-label": "Shop collections", children: [
          /* @__PURE__ */ c(V, { href: "/men", children: "Men" }),
          /* @__PURE__ */ c(V, { href: "/women", children: "Women" })
        ] })
      ] }),
      /* @__PURE__ */ c("div", { className: "rail-viewport", ref: f, onPointerMove: (h) => {
        p.current = { x: h.clientX, y: h.clientY };
      }, onPointerLeave: () => {
        p.current = null;
      }, children: /* @__PURE__ */ w("div", { className: "shoot-rail-track", children: [
        /* @__PURE__ */ c("div", { className: "clothes-bar", "aria-hidden": "true" }),
        $t.map(({ product: h, variant: x, front: k, back: T }, v) => {
          let M = t === v, B = ud[x.sku], D = [k, ...T ? [T] : []];
          return /* @__PURE__ */ c(
            "button",
            {
              ref: (U) => {
                i.current[v] = U;
              },
              className: "shoot-rail-item",
              "data-video": !!B,
              "aria-label": `${h.name}, ${x.name}`,
              "aria-pressed": M,
              tabIndex: M ? 0 : -1,
              onClick: () => d(v),
              onPointerMove: (U) => {
                let Ie = p.current;
                U.pointerType !== "mouse" || M || Ie && Ie.x === U.clientX && Ie.y === U.clientY || d(v, !1, !1);
              },
              onKeyDown: (U) => {
                ["ArrowLeft", "ArrowRight", "Home", "End"].includes(U.key) && (U.preventDefault(), d(U.key === "Home" ? 0 : U.key === "End" ? $t.length - 1 : v + (U.key === "ArrowRight" ? 1 : -1), !0));
              },
              style: { "--hanger-angle": `${M ? l ? 180 : 0 : 38}deg`, "--sway-delay": `${v * -0.9}s`, "--rail-part": `${xL(v - t)}%` },
              children: B ? /* @__PURE__ */ c(Kh, { clip: B, view: M ? l ? "back" : "front" : "side", moving: u }) : /* @__PURE__ */ c("span", { className: "shoot-rail-sway", children: /* @__PURE__ */ w("span", { className: "shoot-rail-turn", children: [
                /* @__PURE__ */ c(LL, { bottoms: h.category === "Sweatpants" || h.category === "Leggings" }),
                D.map((U, Ie) => /* @__PURE__ */ c("span", { className: `shoot-rail-face${Ie ? " shoot-rail-back" : ""}`, children: /* @__PURE__ */ c("img", { src: U.src, alt: "", loading: "lazy", decoding: "async", draggable: !1 }) }, U.src))
              ] }) })
            },
            x.sku
          );
        })
      ] }) }),
      /* @__PURE__ */ w("div", { className: "rail-caption", children: [
        /* @__PURE__ */ c("button", { className: "rail-text-control", "aria-label": "Previous hanger", onClick: () => d(t - 1), children: "Previous" }),
        /* @__PURE__ */ w("div", { className: "rail-description", children: [
          /* @__PURE__ */ w("p", { "aria-live": "polite", children: [
            r.name,
            /* @__PURE__ */ w("span", { children: [
              g.name,
              " \xB7 ",
              r.category,
              C ? ` \xB7 ${l ? "Back" : "Front"}` : ""
            ] })
          ] }),
          /* @__PURE__ */ w("div", { className: "rail-actions", children: [
            C && /* @__PURE__ */ c("button", { onClick: () => o((h) => !h), "aria-pressed": l, children: l ? "Show front" : "Show back" }),
            /* @__PURE__ */ c(V, { href: `/product/${n}/${r.id}`, onClick: () => a((h) => ({ ...h, [r.id]: y })), children: "View product" })
          ] })
        ] }),
        /* @__PURE__ */ c("button", { className: "rail-text-control", "aria-label": "Next hanger", onClick: () => d(t + 1), children: "Next" })
      ] }),
      /* @__PURE__ */ c("button", { className: "rail-motion", "aria-label": u ? "Pause hanger movement" : "Resume hanger movement", "aria-pressed": !u, onClick: () => s((h) => !h), children: u ? "\u2161" : "\u25B7" })
    ] });
  }

  // src/components/storefront/HeroIntro.tsx
  var Oe = he(de());
  var jh = "wo1-studio-hero-v1", wL = "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4", Zh = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", Qh = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112";
  function Jh() {
    let e = (0, Oe.useRef)(null), a = (0, Oe.useRef)(null), [t, l] = (0, Oe.useState)(!1), [o, u] = (0, Oe.useState)(!1), [s, f] = (0, Oe.useState)(!1), [i, r] = (0, Oe.useState)(!1), [g, y] = (0, Oe.useState)(!1), [n, m] = (0, Oe.useState)(!0), [b, C] = (0, Oe.useState)(!1), [I, p] = (0, Oe.useState)(!1), [d, h] = (0, Oe.useState)(!0), [x, k] = (0, Oe.useState)(!1);
    (0, Oe.useEffect)(() => {
      let v = matchMedia("(prefers-reduced-motion: reduce)"), M = !1;
      try {
        M = sessionStorage.getItem(jh) === "seen";
      } catch {
      }
      new URLSearchParams(location.search).get("intro") === "replay" && (M = !1), f(M), u(!M);
      let B = () => l(!Za()), D = () => h(!document.hidden), U = () => k(!document.documentElement.hasAttribute("data-arrival"));
      B(), D(), U();
      let Ie = new Image();
      Ie.src = Qh, v.addEventListener("change", B), document.addEventListener("visibilitychange", D);
      let La = new MutationObserver(U);
      La.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-arrival"] });
      let Bt = new IntersectionObserver(([Ta]) => p(Ta.isIntersecting), { threshold: 0.15 });
      return e.current && Bt.observe(e.current), () => {
        v.removeEventListener("change", B), document.removeEventListener("visibilitychange", D), La.disconnect(), Bt.disconnect();
      };
    }, []), (0, Oe.useEffect)(() => {
      let v = a.current;
      if (!(!v || !g)) {
        if (t && n && I && d && x) {
          let M = !1;
          return v.play().catch(() => {
            M || m(!1);
          }), () => {
            M = !0, v.pause();
          };
        }
        v.pause();
      }
    }, [t, n, I, d, x, g]);
    function T() {
      f(!1), r(!1), y(!1), u(!0), m(!0);
    }
    return /* @__PURE__ */ w("div", { className: "hero-intro", ref: e, children: [
      /* @__PURE__ */ c("img", { className: "hero-intro-still", src: s ? Qh : Zh, alt: "", "aria-hidden": "true", fetchPriority: "high" }),
      o && t && !i && /* @__PURE__ */ c(
        "video",
        {
          ref: a,
          className: "hero-intro-video",
          src: wL,
          muted: !0,
          playsInline: !0,
          preload: "auto",
          poster: Zh,
          "aria-hidden": "true",
          tabIndex: -1,
          onCanPlay: () => y(!0),
          onPlaying: () => {
            C(!0);
            try {
              sessionStorage.setItem(jh, "seen");
            } catch {
            }
          },
          onPause: () => C(!1),
          onEnded: () => {
            C(!1), m(!1), f(!0), u(!1), y(!1);
          },
          onError: () => {
            r(!0), u(!1), C(!1);
          }
        }
      ),
      t && !i && x && /* @__PURE__ */ c(
        "button",
        {
          className: "hero-intro-control",
          disabled: !g && !s,
          onClick: () => s ? T() : m((v) => !v),
          "aria-label": s ? "Replay studio introduction" : b ? "Pause studio introduction" : "Play studio introduction",
          children: s ? "Replay intro" : b ? "Pause intro" : g ? "Play intro" : "Intro loading"
        }
      )
    ] });
  }

  // src/components/storefront/assets.json
  var $h = {
    court: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-court.jpg?v=1796001113",
    logo: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-logo.png?v=1796001112"
  };

  // src/components/storefront/Storefront.tsx
  var ga = (e) => ({ men: "Men", women: "Women", unisex: "Unisex" })[e] || e, e1 = (e, a) => `/product/${a}/${e.id}`, el = (e, a) => `/${e}${a ? "/" + encodeURIComponent(a) : ""}`;
  function mu({ src: e, alt: a, eager: t = !1, className: l }) {
    return /* @__PURE__ */ c("img", { src: e, alt: a, className: l, loading: t ? "eager" : "lazy", decoding: "async" });
  }
  function a1({ children: e }) {
    return /* @__PURE__ */ w("nav", { className: "breadcrumb", "aria-label": "Breadcrumb", children: [
      /* @__PURE__ */ c(V, { href: "/", children: "Home" }),
      /* @__PURE__ */ c("span", { "aria-hidden": "true", children: "/" }),
      e
    ] });
  }
  function t1(e, a, t) {
    return `${e.name}, ${a.name}${t ? `, ${t}` : ""}`;
  }
  var l1 = null, o1 = Re.length, SL = Re.reduce((e, a) => e + a.variants.length, 0);
  function sd({ buyOptions: e = [] }) {
    let a = ph(), t = Qr(), l = wh(a, t), o = a.split("/").filter(Boolean).map((L) => {
      try {
        return decodeURIComponent(L);
      } catch {
        return L;
      }
    }), u = o[0] || "home", [s, f] = ef(), i = s.tankLogo === 1 ? "w04" : "w03", [r, g] = (0, we.useState)(null), [y, n] = (0, we.useState)(null), m = (0, we.useCallback)(() => n(null), []), [b, C] = (0, we.useState)(!1), [I, p] = (0, we.useState)(null), [d, h] = (0, we.useState)(!1);
    (0, we.useEffect)(() => {
      let L = () => h(window.scrollY > 24);
      return L(), window.addEventListener("scroll", L, { passive: !0 }), () => window.removeEventListener("scroll", L);
    }, [a]);
    let x = (0, we.useRef)(null), k = (0, we.useRef)(null), T = (0, we.useRef)(null), v = (0, we.useRef)(null), M = (0, we.useRef)(!1), B = (L) => u === "product" && L.id === o[2] && r?.path === a ? r.index : s[L.id] ?? 0, D = (L) => L.variants[B(L)], U = (L, A) => {
      u === "product" ? g({ path: a, index: A }) : f((q) => ({ ...q, [L.id]: A })), p(null), C(!1);
    };
    (0, we.useEffect)(() => {
      n(null), C(!1), g(null), p(null);
      let L = l1;
      if (l1 = a, L && L !== a) {
        let A = L.startsWith("/product/") ? Array.from(x.current?.querySelectorAll("a[href]") ?? []).filter((H) => H.getAttribute("data-store-route") === L) : [];
        (A.find((H) => H.closest("h2")) ?? A[0] ?? x.current)?.focus({ preventScroll: !0 });
      }
    }, [a]);
    let Ie = u === "product" ? Re.find((L) => L.id === o[2]) : void 0, La = Ie ? D(Ie).sku : void 0;
    (0, we.useEffect)(() => {
      if (!Ie) return;
      let L = Ie.variants.find((H) => H.sku === La), A = [L && Xr(L), ...Ie.variants.filter((H) => H !== L).map((H) => H.image)].flatMap((H) => typeof H == "string" ? [H] : []), q = window.setTimeout(() => A.forEach((H) => {
        let W = new Image();
        W.decoding = "async", W.src = H;
      }), 250);
      return () => clearTimeout(q);
    }, [Ie, La]), (0, we.useEffect)(() => {
      let L = (q) => {
        k.current?.contains(q.target) || n(null);
      }, A = (q) => {
        q.key === "Escape" && (n(null), C(!1), k.current?.contains(document.activeElement) && (M.current = !0, v.current?.focus(), M.current = !1));
      };
      return document.addEventListener("pointerdown", L), document.addEventListener("focusin", L), document.addEventListener("keydown", A), new URLSearchParams(location.search).get("motion") === "reduce" && document.documentElement.classList.add("reduced"), () => {
        document.removeEventListener("pointerdown", L), document.removeEventListener("focusin", L), document.removeEventListener("keydown", A), document.documentElement.classList.remove("reduced");
      };
    }, []);
    function Bt(L) {
      return /* @__PURE__ */ c("div", { className: "swatches", role: "group", "aria-label": `${L.name} colours`, children: L.variants.map((A, q) => /* @__PURE__ */ c("button", { className: "swatch", "aria-label": A.name, title: A.name, "aria-pressed": B(L) === q, style: { "--colour": A.hex }, onClick: () => U(L, q), children: /* @__PURE__ */ c("i", {}) }, A.name)) });
    }
    function Ta(L, A) {
      let q = L.styleId === "w03", H = q ? Re.find((G) => G.styleId === i) : L, W = D(H), be = Xr(W);
      return /* @__PURE__ */ w("article", { className: "product-card", children: [
        /* @__PURE__ */ w(V, { className: `picture${be ? " has-back" : ""}`, href: e1(H, A), children: [
          /* @__PURE__ */ c(mu, { src: W.image, alt: t1(H, W, be ? "front" : void 0) }),
          be && /* @__PURE__ */ c(mu, { className: "card-back", src: be, alt: "" })
        ] }),
        /* @__PURE__ */ c("h2", { children: /* @__PURE__ */ c(V, { href: e1(H, A), children: H.name }) }),
        /* @__PURE__ */ c("p", { className: "card-category", children: H.categoryLabel }),
        /* @__PURE__ */ c("p", { className: "card-price", children: Kr(H.price) }),
        /* @__PURE__ */ w("p", { className: "card-colour", children: [
          W.name,
          /* @__PURE__ */ c("span", { "aria-hidden": "true", children: " \xB7 " }),
          H.variants.length,
          " colours"
        ] }),
        q ? /* @__PURE__ */ c("div", { className: "treatment-options", role: "group", "aria-label": "Tank logo", children: ["w03", "w04"].map((G) => /* @__PURE__ */ c("button", { "aria-pressed": i === G, onClick: () => {
          let lo = Re.find((tl) => tl.styleId === G);
          f((tl) => ({ ...tl, tankLogo: G === "w04" ? 1 : 0, [lo.id]: Math.max(0, lo.variants.findIndex((Dt) => Dt.name === W.name)) }));
        }, children: G === "w03" ? "Wordmark" : "Logo" }, G)) }) : null,
        Bt(H)
      ] }, L.id);
    }
    function af() {
      return /* @__PURE__ */ w(ue.Fragment, { children: [
        /* @__PURE__ */ w("section", { id: "top", className: "hero", children: [
          /* @__PURE__ */ c(Jh, {}),
          /* @__PURE__ */ w("div", { className: "hero-caption", children: [
            /* @__PURE__ */ w("div", { className: "hero-title", children: [
              /* @__PURE__ */ c("p", { className: "hero-eyebrow", children: "Collection 001 \xB7 Padel apparel" }),
              /* @__PURE__ */ c("h1", { children: "WON OF ONE" })
            ] }),
            /* @__PURE__ */ w("nav", { className: "hero-links", "aria-label": "Shop apparel", children: [
              /* @__PURE__ */ c(V, { href: "/men", children: "Shop men" }),
              /* @__PURE__ */ c(V, { href: "/women", children: "Shop women" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ c(Yh, {}),
        /* @__PURE__ */ c(Xh, { title: "Shop Collection 001", count: o1 - 1, summary: /* @__PURE__ */ w(ue.Fragment, { children: [
          o1,
          " styles \xB7 ",
          SL,
          " colourways"
        ] }), children: Re.filter((L) => L.styleId !== "w04").map((L) => Ta(L, L.audience.toLowerCase())) }),
        /* @__PURE__ */ c("section", { className: "category-stories", "aria-label": "Shop by category", children: [["men-s-athletic-shorts-won-of-one", "Khaki"], ["women-s-cross-back-tank-won-of-one", "Black"]].map(([L, A]) => {
          let q = Re.find((be) => be.id === L);
          if (!q) return null;
          let H = el(q.audience.toLowerCase(), q.category), W = q.variants.find((be) => be.name === A) ?? q.variants[0];
          return /* @__PURE__ */ w("article", { className: "category-story", children: [
            /* @__PURE__ */ c(V, { className: "story-image", href: H, tabIndex: -1, "aria-hidden": "true", children: /* @__PURE__ */ c(mu, { src: W.image, alt: "" }) }),
            /* @__PURE__ */ w("div", { className: "story-caption", children: [
              /* @__PURE__ */ c("h2", { children: q.category }),
              /* @__PURE__ */ w(V, { href: H, children: [
                "Shop ",
                q.audience.toLowerCase(),
                "\u2019s ",
                q.category.toLowerCase()
              ] })
            ] })
          ] }, q.id);
        }) })
      ] });
    }
    function hu({ dept: L, category: A }) {
      let q = Ks(L), H = Wr(L).filter((G) => !A || G.category === A), W = H.filter((G) => G.audience !== "Unisex"), be = H.filter((G) => G.audience === "Unisex");
      return /* @__PURE__ */ w("section", { className: "collection", children: [
        /* @__PURE__ */ c(a1, { children: A ? /* @__PURE__ */ w(ue.Fragment, { children: [
          /* @__PURE__ */ c(V, { href: `/${L}`, children: ga(L) }),
          /* @__PURE__ */ c("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ c("span", { "aria-current": "page", children: A })
        ] }) : /* @__PURE__ */ c("span", { "aria-current": "page", children: ga(L) }) }),
        /* @__PURE__ */ w("div", { className: "collection-heading", children: [
          /* @__PURE__ */ c("h1", { children: A || ga(L) }),
          /* @__PURE__ */ c("p", { children: A === "Tanks" ? "1 style \xB7 2 logo options" : W.length && be.length ? `${W.length} styles \xB7 ${be.length} unisex` : `${H.length} ${H.length === 1 ? "style" : "styles"}` })
        ] }),
        /* @__PURE__ */ w("nav", { className: "categories", "aria-label": `${ga(L)} categories`, children: [
          /* @__PURE__ */ w(V, { href: `/${L}`, "aria-current": A ? void 0 : "page", children: [
            "All ",
            L
          ] }),
          q.map((G) => /* @__PURE__ */ c(V, { href: el(L, G), "aria-current": G === A ? "page" : void 0, children: G }, G))
        ] }),
        /* @__PURE__ */ c("label", { className: "mobile-filter", children: /* @__PURE__ */ w("select", { "aria-label": `${ga(L)} category`, value: el(L, A), onChange: (G) => {
          t.push(G.target.value, { scroll: !1 });
        }, children: [
          /* @__PURE__ */ w("option", { value: `/${L}`, children: [
            "All ",
            L
          ] }),
          q.map((G) => /* @__PURE__ */ c("option", { value: el(L, G), children: G }, G))
        ] }) }),
        W.length > 0 && /* @__PURE__ */ c("div", { className: "products", children: W.filter((G) => G.styleId !== "w04").map((G) => Ta(G, L)) }),
        be.length > 0 && /* @__PURE__ */ w("section", { className: `boxy-collection${W.length ? " has-preceding-styles" : ""}`, "aria-labelledby": "boxy-collection-title", children: [
          /* @__PURE__ */ w("div", { className: "boxy-collection-heading", children: [
            /* @__PURE__ */ w("div", { children: [
              /* @__PURE__ */ c("p", { className: "hero-eyebrow", children: "Unisex" }),
              /* @__PURE__ */ c("h2", { id: "boxy-collection-title", children: "Boxy tees" })
            ] }),
            /* @__PURE__ */ c("p", { children: "Two styles. Made for everyone." })
          ] }),
          /* @__PURE__ */ c("div", { className: "products boxy-products", children: be.map((G) => Ta(G, L)) })
        ] })
      ] });
    }
    function gu({ p: L, dept: A }) {
      let q = `/${A}`, H = el(A, L.category), W = D(L), be = W.photos, G = I?.sku === W.sku ? I.index : 0, lo = be[G] ?? be[0], tl = lo.src;
      return /* @__PURE__ */ w("section", { className: "product-page", children: [
        /* @__PURE__ */ w(a1, { children: [
          /* @__PURE__ */ c(V, { href: q, children: ga(A) }),
          /* @__PURE__ */ c("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ c(V, { href: H, children: L.category })
        ] }),
        /* @__PURE__ */ w("div", { className: `product-layout product-layout--split${b ? " is-enlarged" : ""}`, children: [
          /* @__PURE__ */ w("div", { className: "gallery-stage", children: [
            /* @__PURE__ */ c("button", { className: `gallery${b ? " enlarged" : ""}`, onClick: () => C(!b), "aria-label": `${b ? "Reduce" : "Enlarge"} ${L.name}`, "aria-pressed": b, children: /* @__PURE__ */ c(mu, { src: tl, alt: t1(L, W, lo.label), eager: !0 }, tl) }),
            be.length > 1 && /* @__PURE__ */ c("div", { className: "gallery-thumbs", role: "group", "aria-label": `${W.name} views`, children: be.map((Dt, id) => /* @__PURE__ */ w("button", { "aria-pressed": id === G, onClick: () => {
              p({ sku: W.sku, index: id }), C(!1);
            }, children: [
              /* @__PURE__ */ c("span", { className: "thumb-frame", children: /* @__PURE__ */ c("img", { src: Dt.src, alt: "", decoding: "async" }) }),
              /* @__PURE__ */ c("span", { children: Dt.label })
            ] }, Dt.src)) })
          ] }),
          /* @__PURE__ */ w("div", { className: "product-info", children: [
            /* @__PURE__ */ w("p", { className: "product-eyebrow", children: [
              /* @__PURE__ */ c(V, { href: q, children: ga(A) }),
              /* @__PURE__ */ c("span", { "aria-hidden": "true", children: " \xB7 " }),
              /* @__PURE__ */ c(V, { href: H, children: L.category })
            ] }),
            /* @__PURE__ */ c("h1", { className: "product-name", children: L.name.replace(/^won of one\s+/i, "") }),
            /* @__PURE__ */ c("p", { className: "detail-price", children: Kr(L.price) }),
            /* @__PURE__ */ w("p", { className: "chosen", children: [
              /* @__PURE__ */ c("span", { children: "Colour" }),
              " ",
              W.name
            ] }),
            Bt(L),
            /* @__PURE__ */ c(Gh, { styleId: L.styleId, productName: L.name, options: e.filter((Dt) => Dt.colour.toLowerCase() === W.name.toLowerCase()) }, W.sku)
          ] })
        ] })
      ] });
    }
    let al;
    if (Vr(u)) al = hu({ dept: u, category: o[1] });
    else if (u === "product") {
      let L = Re.find((A) => A.id === o[2]);
      L && (al = gu({ p: L, dept: o[1] }));
    } else u === "home" && (al = af());
    return /* @__PURE__ */ w(ue.Fragment, { children: [
      /* @__PURE__ */ c("a", { className: "skip", href: "#main", children: "Skip to content" }),
      u !== "home" && /* @__PURE__ */ c("div", { className: "strip" }),
      /* @__PURE__ */ w("div", { ref: k, onClickCapture: l, className: `site-navigation${u === "home" ? " home-navigation" : ""}${d ? " is-scrolled" : ""}`, onPointerLeave: () => {
        window.innerWidth > 650 && n(null);
      }, children: [
        /* @__PURE__ */ w("header", { className: "header", children: [
          /* @__PURE__ */ c("svg", { width: "0", height: "0", "aria-hidden": "true", style: { position: "absolute" }, children: /* @__PURE__ */ c("defs", { children: /* @__PURE__ */ w("filter", { id: "header-white-mark", colorInterpolationFilters: "sRGB", children: [
            /* @__PURE__ */ c("feColorMatrix", { type: "matrix", values: "0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.2126 -0.7152 -0.0722 0 1" }),
            /* @__PURE__ */ c("feComposite", { in2: "SourceGraphic", operator: "in" })
          ] }) }) }),
          /* @__PURE__ */ c("button", { className: "menu-button", "aria-expanded": y === "all", "aria-haspopup": "dialog", onClick: (L) => {
            v.current = L.currentTarget, n(y ? null : "all");
          }, children: "Menu" }),
          /* @__PURE__ */ c("nav", { className: "main-nav", "aria-label": "Shop", children: su.filter((L) => L !== "unisex").map((L) => /* @__PURE__ */ c(V, { href: `/${L}`, "aria-expanded": y === L, "aria-controls": "menu", onPointerEnter: (A) => {
            A.pointerType === "mouse" && (v.current = A.currentTarget, n(L));
          }, onFocus: (A) => {
            !M.current && window.innerWidth > 650 && (v.current = A.currentTarget, n(L));
          }, onKeyDown: (A) => {
            A.key === "ArrowDown" && (A.preventDefault(), v.current = A.currentTarget, n(L), requestAnimationFrame(() => T.current?.querySelector("a")?.focus()));
          }, onClick: () => n(null), children: ga(L) }, L)) }),
          /* @__PURE__ */ c(V, { className: "brand", href: "/#top", "aria-label": "WON OF ONE home", onPointerEnter: () => n(null), onClick: (L) => {
            L.defaultPrevented || L.metaKey || L.ctrlKey || L.shiftKey || L.altKey || (n(null), u === "home" ? (L.preventDefault(), window.scrollTo({ top: 0, behavior: kt() })) : (L.preventDefault(), yh(() => t.push("/#top", { scroll: !1 }))));
          }, children: /* @__PURE__ */ c(mu, { src: $h.logo, alt: "WON OF ONE", eager: !0 }) }),
          /* @__PURE__ */ w("nav", { className: "edition-nav", onPointerEnter: () => n(null), children: [
            /* @__PURE__ */ c(V, { href: "/unisex", children: "Unisex" }),
            /* @__PURE__ */ c(_h, {})
          ] })
        ] }),
        /* @__PURE__ */ c("div", { ref: T, id: "menu", className: "menu", hidden: !y || y === "all", onClick: () => n(null), children: (y === "all" ? su : y ? [y] : []).map((L) => /* @__PURE__ */ w("nav", { "aria-label": `${ga(L)} categories`, children: [
          y === "all" && /* @__PURE__ */ c("strong", { children: /* @__PURE__ */ c(V, { href: `/${L}`, children: ga(L) }) }),
          /* @__PURE__ */ w(V, { href: `/${L}`, children: [
            "Shop all ",
            L
          ] }),
          Ks(L).map((A) => /* @__PURE__ */ c(V, { href: el(L, A), children: A }, A))
        ] }, L)) }),
        /* @__PURE__ */ c(bh, { open: y === "all", close: m, groups: su.map((L) => ({ label: ga(L), href: `/${L}`, links: Ks(L).map((A) => ({ label: A, href: el(L, A) })) })) })
      ] }),
      /* @__PURE__ */ c("main", { id: "main", ref: x, tabIndex: -1, onClickCapture: l, children: al }),
      u === "home" && /* @__PURE__ */ c(Uh, {}),
      /* @__PURE__ */ w("footer", { className: "live-footer", children: [
        /* @__PURE__ */ c("span", { children: "WO1 \xB7 WON OF ONE" }),
        /* @__PURE__ */ w("nav", { "aria-label": "Legal", children: [
          /* @__PURE__ */ c("a", { href: "/pages/privacy", children: "Privacy" }),
          /* @__PURE__ */ c("a", { href: "/pages/terms", children: "Terms" })
        ] }),
        /* @__PURE__ */ w("span", { children: [
          "\xA9 ",
          (/* @__PURE__ */ new Date()).getFullYear()
        ] })
      ] })
    ] });
  }

  // shopify/runtime/client.tsx
  var fd = document.getElementById("wo1-storefront");
  function CL() {
    let [e, a] = (0, Tt.useState)(fd?.dataset.path || "/"), [t, l] = (0, Tt.useState)({ path: "", options: [] }), o = (0, Tt.useMemo)(() => ({ push(u, s) {
      let f = new URL(Yr(u), location.origin);
      history.pushState(null, "", f);
      let i = jr(f);
      a(i), s?.scroll !== !1 && window.scrollTo({ top: 0, behavior: "instant" }), f.hash && requestAnimationFrame(() => document.getElementById(f.hash.slice(1))?.scrollIntoView());
    } }), []);
    return (0, Tt.useEffect)(() => {
      let u = () => a(jr(new URL(location.href)));
      return u(), window.addEventListener("popstate", u), () => window.removeEventListener("popstate", u);
    }, []), (0, Tt.useEffect)(() => {
      let u = Re.find((f) => f.id === e.split("/")[3]);
      if (document.title = u ? `${u.name} | WON OF ONE` : `${e === "/" ? "WON OF ONE" : e.split("/")[1].replace(/^./, (f) => f.toUpperCase()) + " | WON OF ONE"}`, !u) return;
      let s = new AbortController();
      return fetch(`/products/${encodeURIComponent(u.id)}.js`, { signal: s.signal, headers: { Accept: "application/json" } }).then(async (f) => {
        if (!f.ok) return [];
        let i = await f.json(), r = i.options.map((n) => typeof n == "string" ? n : n.name), g = r.findIndex((n) => /^(color|colour)$/i.test(n)), y = r.findIndex((n) => /^size$/i.test(n));
        return g < 0 || y < 0 || window.Shopify?.currency?.active !== "CAD" ? [] : i.variants.filter((n) => n.available && n.price === u.price).map((n) => ({ colour: n.options[g], size: n.options[y], href: `/cart/${n.id}:1`, variantId: n.id }));
      }).then((f) => l({ path: e, options: f })).catch((f) => {
        f.name !== "AbortError" && l({ path: e, options: [] });
      }), () => s.abort();
    }, [e]), /* @__PURE__ */ c(ch, { path: e, router: o, children: /* @__PURE__ */ c(Wh, { children: /* @__PURE__ */ c(sd, { buyOptions: t.path === e ? t.options : [] }) }) });
  }
  fd && (0, u1.hydrateRoot)(fd, /* @__PURE__ */ c(CL, {}));
})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs:
lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs:
lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs:
lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs:
lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs:
lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs:
lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs:
lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs:
lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs:
lucide-react/dist/esm/context.mjs:
lucide-react/dist/esm/Icon.mjs:
lucide-react/dist/esm/createLucideIcon.mjs:
lucide-react/dist/esm/icons/check.mjs:
lucide-react/dist/esm/icons/pause.mjs:
lucide-react/dist/esm/icons/play.mjs:
lucide-react/dist/esm/icons/ruler.mjs:
lucide-react/dist/esm/icons/x.mjs:
lucide-react/dist/esm/lucide-react.mjs:
  (**
   * @license lucide-react v1.53.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
