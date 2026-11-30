"use strict";
(() => {
  var t1 = Object.create;
  var fd = Object.defineProperty;
  var l1 = Object.getOwnPropertyDescriptor;
  var o1 = Object.getOwnPropertyNames;
  var u1 = Object.getPrototypeOf, s1 = Object.prototype.hasOwnProperty;
  var Ca = (e, a) => () => {
    try {
      return a || e((a = { exports: {} }).exports, a), a.exports;
    } catch (t) {
      throw a = 0, t;
    }
  };
  var f1 = (e, a, t, l) => {
    if (a && typeof a == "object" || typeof a == "function")
      for (let o of o1(a))
        !s1.call(e, o) && o !== t && fd(e, o, { get: () => a[o], enumerable: !(l = l1(a, o)) || l.enumerable });
    return e;
  };
  var ye = (e, a, t) => (t = e != null ? t1(u1(e)) : {}, f1(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    a || !e || !e.__esModule ? fd(t, "default", { value: e, enumerable: !0 }) : t,
    e
  ));

  // node_modules/react/cjs/react.production.js
  var yd = Ca((E) => {
    "use strict";
    var uf = /* @__PURE__ */ Symbol.for("react.transitional.element"), i1 = /* @__PURE__ */ Symbol.for("react.portal"), r1 = /* @__PURE__ */ Symbol.for("react.fragment"), d1 = /* @__PURE__ */ Symbol.for("react.strict_mode"), n1 = /* @__PURE__ */ Symbol.for("react.profiler"), c1 = /* @__PURE__ */ Symbol.for("react.consumer"), p1 = /* @__PURE__ */ Symbol.for("react.context"), m1 = /* @__PURE__ */ Symbol.for("react.forward_ref"), h1 = /* @__PURE__ */ Symbol.for("react.suspense"), g1 = /* @__PURE__ */ Symbol.for("react.memo"), cd = /* @__PURE__ */ Symbol.for("react.lazy"), L1 = /* @__PURE__ */ Symbol.for("react.activity"), id = Symbol.iterator;
    function y1(e) {
      return e === null || typeof e != "object" ? null : (e = id && e[id] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var pd = {
      isMounted: function() {
        return !1;
      },
      enqueueForceUpdate: function() {
      },
      enqueueReplaceState: function() {
      },
      enqueueSetState: function() {
      }
    }, md = Object.assign, hd = {};
    function sl(e, a, t) {
      this.props = e, this.context = a, this.refs = hd, this.updater = t || pd;
    }
    sl.prototype.isReactComponent = {};
    sl.prototype.setState = function(e, a) {
      if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, e, a, "setState");
    };
    sl.prototype.forceUpdate = function(e) {
      this.updater.enqueueForceUpdate(this, e, "forceUpdate");
    };
    function gd() {
    }
    gd.prototype = sl.prototype;
    function sf(e, a, t) {
      this.props = e, this.context = a, this.refs = hd, this.updater = t || pd;
    }
    var ff = sf.prototype = new gd();
    ff.constructor = sf;
    md(ff, sl.prototype);
    ff.isPureReactComponent = !0;
    var rd = Array.isArray;
    function of() {
    }
    var ee = { H: null, A: null, T: null, S: null }, Ld = Object.prototype.hasOwnProperty;
    function rf(e, a, t) {
      var l = t.ref;
      return {
        $$typeof: uf,
        type: e,
        key: a,
        ref: l !== void 0 ? l : null,
        props: t
      };
    }
    function x1(e, a) {
      return rf(e.type, a, e.props);
    }
    function df(e) {
      return typeof e == "object" && e !== null && e.$$typeof === uf;
    }
    function w1(e) {
      var a = { "=": "=0", ":": "=2" };
      return "$" + e.replace(/[=:]/g, function(t) {
        return a[t];
      });
    }
    var dd = /\/+/g;
    function lf(e, a) {
      return typeof e == "object" && e !== null && e.key != null ? w1("" + e.key) : a.toString(36);
    }
    function b1(e) {
      switch (e.status) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw e.reason;
        default:
          switch (typeof e.status == "string" ? e.then(of, of) : (e.status = "pending", e.then(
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
    function ul(e, a, t, l, o) {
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
              case uf:
              case i1:
                s = !0;
                break;
              case cd:
                return s = e._init, ul(
                  s(e._payload),
                  a,
                  t,
                  l,
                  o
                );
            }
        }
      if (s)
        return o = o(e), s = l === "" ? "." + lf(e, 0) : l, rd(o) ? (t = "", s != null && (t = s.replace(dd, "$&/") + "/"), ul(o, a, t, "", function(r) {
          return r;
        })) : o != null && (df(o) && (o = x1(
          o,
          t + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(
            dd,
            "$&/"
          ) + "/") + s
        )), a.push(o)), 1;
      s = 0;
      var f = l === "" ? "." : l + ":";
      if (rd(e))
        for (var i = 0; i < e.length; i++)
          l = e[i], u = f + lf(l, i), s += ul(
            l,
            a,
            t,
            u,
            o
          );
      else if (i = y1(e), typeof i == "function")
        for (e = i.call(e), i = 0; !(l = e.next()).done; )
          l = l.value, u = f + lf(l, i++), s += ul(
            l,
            a,
            t,
            u,
            o
          );
      else if (u === "object") {
        if (typeof e.then == "function")
          return ul(
            b1(e),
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
    function gu(e, a, t) {
      if (e == null) return e;
      var l = [], o = 0;
      return ul(e, l, "", "", function(u) {
        return a.call(t, u, o++);
      }), l;
    }
    function S1(e) {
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
    var nd = typeof reportError == "function" ? reportError : function(e) {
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
    }, C1 = {
      map: gu,
      forEach: function(e, a, t) {
        gu(
          e,
          function() {
            a.apply(this, arguments);
          },
          t
        );
      },
      count: function(e) {
        var a = 0;
        return gu(e, function() {
          a++;
        }), a;
      },
      toArray: function(e) {
        return gu(e, function(a) {
          return a;
        }) || [];
      },
      only: function(e) {
        if (!df(e))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return e;
      }
    };
    E.Activity = L1;
    E.Children = C1;
    E.Component = sl;
    E.Fragment = r1;
    E.Profiler = n1;
    E.PureComponent = sf;
    E.StrictMode = d1;
    E.Suspense = h1;
    E.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ee;
    E.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function(e) {
        return ee.H.useMemoCache(e);
      }
    };
    E.cache = function(e) {
      return function() {
        return e.apply(null, arguments);
      };
    };
    E.cacheSignal = function() {
      return null;
    };
    E.cloneElement = function(e, a, t) {
      if (e == null)
        throw Error(
          "The argument must be a React element, but you passed " + e + "."
        );
      var l = md({}, e.props), o = e.key;
      if (a != null)
        for (u in a.key !== void 0 && (o = "" + a.key), a)
          !Ld.call(a, u) || u === "key" || u === "__self" || u === "__source" || u === "ref" && a.ref === void 0 || (l[u] = a[u]);
      var u = arguments.length - 2;
      if (u === 1) l.children = t;
      else if (1 < u) {
        for (var s = Array(u), f = 0; f < u; f++)
          s[f] = arguments[f + 2];
        l.children = s;
      }
      return rf(e.type, o, l);
    };
    E.createContext = function(e) {
      return e = {
        $$typeof: p1,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null
      }, e.Provider = e, e.Consumer = {
        $$typeof: c1,
        _context: e
      }, e;
    };
    E.createElement = function(e, a, t) {
      var l, o = {}, u = null;
      if (a != null)
        for (l in a.key !== void 0 && (u = "" + a.key), a)
          Ld.call(a, l) && l !== "key" && l !== "__self" && l !== "__source" && (o[l] = a[l]);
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
      return rf(e, u, o);
    };
    E.createRef = function() {
      return { current: null };
    };
    E.forwardRef = function(e) {
      return { $$typeof: m1, render: e };
    };
    E.isValidElement = df;
    E.lazy = function(e) {
      return {
        $$typeof: cd,
        _payload: { _status: -1, _result: e },
        _init: S1
      };
    };
    E.memo = function(e, a) {
      return {
        $$typeof: g1,
        type: e,
        compare: a === void 0 ? null : a
      };
    };
    E.startTransition = function(e) {
      var a = ee.T, t = {};
      ee.T = t;
      try {
        var l = e(), o = ee.S;
        o !== null && o(t, l), typeof l == "object" && l !== null && typeof l.then == "function" && l.then(of, nd);
      } catch (u) {
        nd(u);
      } finally {
        a !== null && t.types !== null && (a.types = t.types), ee.T = a;
      }
    };
    E.unstable_useCacheRefresh = function() {
      return ee.H.useCacheRefresh();
    };
    E.use = function(e) {
      return ee.H.use(e);
    };
    E.useActionState = function(e, a, t) {
      return ee.H.useActionState(e, a, t);
    };
    E.useCallback = function(e, a) {
      return ee.H.useCallback(e, a);
    };
    E.useContext = function(e) {
      return ee.H.useContext(e);
    };
    E.useDebugValue = function() {
    };
    E.useDeferredValue = function(e, a) {
      return ee.H.useDeferredValue(e, a);
    };
    E.useEffect = function(e, a) {
      return ee.H.useEffect(e, a);
    };
    E.useEffectEvent = function(e) {
      return ee.H.useEffectEvent(e);
    };
    E.useId = function() {
      return ee.H.useId();
    };
    E.useImperativeHandle = function(e, a, t) {
      return ee.H.useImperativeHandle(e, a, t);
    };
    E.useInsertionEffect = function(e, a) {
      return ee.H.useInsertionEffect(e, a);
    };
    E.useLayoutEffect = function(e, a) {
      return ee.H.useLayoutEffect(e, a);
    };
    E.useMemo = function(e, a) {
      return ee.H.useMemo(e, a);
    };
    E.useOptimistic = function(e, a) {
      return ee.H.useOptimistic(e, a);
    };
    E.useReducer = function(e, a, t) {
      return ee.H.useReducer(e, a, t);
    };
    E.useRef = function(e) {
      return ee.H.useRef(e);
    };
    E.useState = function(e) {
      return ee.H.useState(e);
    };
    E.useSyncExternalStore = function(e, a, t) {
      return ee.H.useSyncExternalStore(
        e,
        a,
        t
      );
    };
    E.useTransition = function() {
      return ee.H.useTransition();
    };
    E.version = "19.2.8";
  });

  // node_modules/react/index.js
  var ce = Ca((vL, xd) => {
    "use strict";
    xd.exports = yd();
  });

  // node_modules/scheduler/cjs/scheduler.production.js
  var Td = Ca((se) => {
    "use strict";
    function mf(e, a) {
      var t = e.length;
      e.push(a);
      e: for (; 0 < t; ) {
        var l = t - 1 >>> 1, o = e[l];
        if (0 < Lu(o, a))
          e[l] = a, e[t] = o, t = l;
        else break e;
      }
    }
    function va(e) {
      return e.length === 0 ? null : e[0];
    }
    function xu(e) {
      if (e.length === 0) return null;
      var a = e[0], t = e.pop();
      if (t !== a) {
        e[0] = t;
        e: for (var l = 0, o = e.length, u = o >>> 1; l < u; ) {
          var s = 2 * (l + 1) - 1, f = e[s], i = s + 1, r = e[i];
          if (0 > Lu(f, t))
            i < o && 0 > Lu(r, f) ? (e[l] = r, e[i] = t, l = i) : (e[l] = f, e[s] = t, l = s);
          else if (i < o && 0 > Lu(r, t))
            e[l] = r, e[i] = t, l = i;
          else break e;
        }
      }
      return a;
    }
    function Lu(e, a) {
      var t = e.sortIndex - a.sortIndex;
      return t !== 0 ? t : e.id - a.id;
    }
    se.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function" ? (wd = performance, se.unstable_now = function() {
      return wd.now();
    }) : (nf = Date, bd = nf.now(), se.unstable_now = function() {
      return nf.now() - bd;
    });
    var wd, nf, bd, Oa = [], tt = [], v1 = 1, ua = null, ze = 3, hf = !1, oo = !1, uo = !1, gf = !1, vd = typeof setTimeout == "function" ? setTimeout : null, Id = typeof clearTimeout == "function" ? clearTimeout : null, Sd = typeof setImmediate < "u" ? setImmediate : null;
    function yu(e) {
      for (var a = va(tt); a !== null; ) {
        if (a.callback === null) xu(tt);
        else if (a.startTime <= e)
          xu(tt), a.sortIndex = a.expirationTime, mf(Oa, a);
        else break;
        a = va(tt);
      }
    }
    function Lf(e) {
      if (uo = !1, yu(e), !oo)
        if (va(Oa) !== null)
          oo = !0, il || (il = !0, fl());
        else {
          var a = va(tt);
          a !== null && yf(Lf, a.startTime - e);
        }
    }
    var il = !1, so = -1, kd = 5, Ad = -1;
    function Md() {
      return gf ? !0 : !(se.unstable_now() - Ad < kd);
    }
    function cf() {
      if (gf = !1, il) {
        var e = se.unstable_now();
        Ad = e;
        var a = !0;
        try {
          e: {
            oo = !1, uo && (uo = !1, Id(so), so = -1), hf = !0;
            var t = ze;
            try {
              a: {
                for (yu(e), ua = va(Oa); ua !== null && !(ua.expirationTime > e && Md()); ) {
                  var l = ua.callback;
                  if (typeof l == "function") {
                    ua.callback = null, ze = ua.priorityLevel;
                    var o = l(
                      ua.expirationTime <= e
                    );
                    if (e = se.unstable_now(), typeof o == "function") {
                      ua.callback = o, yu(e), a = !0;
                      break a;
                    }
                    ua === va(Oa) && xu(Oa), yu(e);
                  } else xu(Oa);
                  ua = va(Oa);
                }
                if (ua !== null) a = !0;
                else {
                  var u = va(tt);
                  u !== null && yf(
                    Lf,
                    u.startTime - e
                  ), a = !1;
                }
              }
              break e;
            } finally {
              ua = null, ze = t, hf = !1;
            }
            a = void 0;
          }
        } finally {
          a ? fl() : il = !1;
        }
      }
    }
    var fl;
    typeof Sd == "function" ? fl = function() {
      Sd(cf);
    } : typeof MessageChannel < "u" ? (pf = new MessageChannel(), Cd = pf.port2, pf.port1.onmessage = cf, fl = function() {
      Cd.postMessage(null);
    }) : fl = function() {
      vd(cf, 0);
    };
    var pf, Cd;
    function yf(e, a) {
      so = vd(function() {
        e(se.unstable_now());
      }, a);
    }
    se.unstable_IdlePriority = 5;
    se.unstable_ImmediatePriority = 1;
    se.unstable_LowPriority = 4;
    se.unstable_NormalPriority = 3;
    se.unstable_Profiling = null;
    se.unstable_UserBlockingPriority = 2;
    se.unstable_cancelCallback = function(e) {
      e.callback = null;
    };
    se.unstable_forceFrameRate = function(e) {
      0 > e || 125 < e ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : kd = 0 < e ? Math.floor(1e3 / e) : 5;
    };
    se.unstable_getCurrentPriorityLevel = function() {
      return ze;
    };
    se.unstable_next = function(e) {
      switch (ze) {
        case 1:
        case 2:
        case 3:
          var a = 3;
          break;
        default:
          a = ze;
      }
      var t = ze;
      ze = a;
      try {
        return e();
      } finally {
        ze = t;
      }
    };
    se.unstable_requestPaint = function() {
      gf = !0;
    };
    se.unstable_runWithPriority = function(e, a) {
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
      var t = ze;
      ze = e;
      try {
        return a();
      } finally {
        ze = t;
      }
    };
    se.unstable_scheduleCallback = function(e, a, t) {
      var l = se.unstable_now();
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
        id: v1++,
        callback: a,
        priorityLevel: e,
        startTime: t,
        expirationTime: o,
        sortIndex: -1
      }, t > l ? (e.sortIndex = t, mf(tt, e), va(Oa) === null && e === va(tt) && (uo ? (Id(so), so = -1) : uo = !0, yf(Lf, t - l))) : (e.sortIndex = o, mf(Oa, e), oo || hf || (oo = !0, il || (il = !0, fl()))), e;
    };
    se.unstable_shouldYield = Md;
    se.unstable_wrapCallback = function(e) {
      var a = ze;
      return function() {
        var t = ze;
        ze = a;
        try {
          return e.apply(this, arguments);
        } finally {
          ze = t;
        }
      };
    };
  });

  // node_modules/scheduler/index.js
  var Dd = Ca((kL, Bd) => {
    "use strict";
    Bd.exports = Td();
  });

  // node_modules/react-dom/cjs/react-dom.production.js
  var Od = Ca((Pe) => {
    "use strict";
    var I1 = ce();
    function Rd(e) {
      var a = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++)
          a += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function lt() {
    }
    var Ne = {
      d: {
        f: lt,
        r: function() {
          throw Error(Rd(522));
        },
        D: lt,
        C: lt,
        L: lt,
        m: lt,
        X: lt,
        S: lt,
        M: lt
      },
      p: 0,
      findDOMNode: null
    }, k1 = /* @__PURE__ */ Symbol.for("react.portal");
    function A1(e, a, t) {
      var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: k1,
        key: l == null ? null : "" + l,
        children: e,
        containerInfo: a,
        implementation: t
      };
    }
    var fo = I1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function wu(e, a) {
      if (e === "font") return "";
      if (typeof a == "string")
        return a === "use-credentials" ? a : "";
    }
    Pe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Ne;
    Pe.createPortal = function(e, a) {
      var t = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!a || a.nodeType !== 1 && a.nodeType !== 9 && a.nodeType !== 11)
        throw Error(Rd(299));
      return A1(e, a, null, t);
    };
    Pe.flushSync = function(e) {
      var a = fo.T, t = Ne.p;
      try {
        if (fo.T = null, Ne.p = 2, e) return e();
      } finally {
        fo.T = a, Ne.p = t, Ne.d.f();
      }
    };
    Pe.preconnect = function(e, a) {
      typeof e == "string" && (a ? (a = a.crossOrigin, a = typeof a == "string" ? a === "use-credentials" ? a : "" : void 0) : a = null, Ne.d.C(e, a));
    };
    Pe.prefetchDNS = function(e) {
      typeof e == "string" && Ne.d.D(e);
    };
    Pe.preinit = function(e, a) {
      if (typeof e == "string" && a && typeof a.as == "string") {
        var t = a.as, l = wu(t, a.crossOrigin), o = typeof a.integrity == "string" ? a.integrity : void 0, u = typeof a.fetchPriority == "string" ? a.fetchPriority : void 0;
        t === "style" ? Ne.d.S(
          e,
          typeof a.precedence == "string" ? a.precedence : void 0,
          {
            crossOrigin: l,
            integrity: o,
            fetchPriority: u
          }
        ) : t === "script" && Ne.d.X(e, {
          crossOrigin: l,
          integrity: o,
          fetchPriority: u,
          nonce: typeof a.nonce == "string" ? a.nonce : void 0
        });
      }
    };
    Pe.preinitModule = function(e, a) {
      if (typeof e == "string")
        if (typeof a == "object" && a !== null) {
          if (a.as == null || a.as === "script") {
            var t = wu(
              a.as,
              a.crossOrigin
            );
            Ne.d.M(e, {
              crossOrigin: t,
              integrity: typeof a.integrity == "string" ? a.integrity : void 0,
              nonce: typeof a.nonce == "string" ? a.nonce : void 0
            });
          }
        } else a == null && Ne.d.M(e);
    };
    Pe.preload = function(e, a) {
      if (typeof e == "string" && typeof a == "object" && a !== null && typeof a.as == "string") {
        var t = a.as, l = wu(t, a.crossOrigin);
        Ne.d.L(e, t, {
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
    Pe.preloadModule = function(e, a) {
      if (typeof e == "string")
        if (a) {
          var t = wu(a.as, a.crossOrigin);
          Ne.d.m(e, {
            as: typeof a.as == "string" && a.as !== "script" ? a.as : void 0,
            crossOrigin: t,
            integrity: typeof a.integrity == "string" ? a.integrity : void 0
          });
        } else Ne.d.m(e);
    };
    Pe.requestFormReset = function(e) {
      Ne.d.r(e);
    };
    Pe.unstable_batchedUpdates = function(e, a) {
      return e(a);
    };
    Pe.useFormState = function(e, a, t) {
      return fo.H.useFormState(e, a, t);
    };
    Pe.useFormStatus = function() {
      return fo.H.useHostTransitionStatus();
    };
    Pe.version = "19.2.8";
  });

  // node_modules/react-dom/index.js
  var Ud = Ca((ML, Hd) => {
    "use strict";
    function Ed() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ed);
        } catch (e) {
          console.error(e);
        }
    }
    Ed(), Hd.exports = Od();
  });

  // node_modules/react-dom/cjs/react-dom-client.production.js
  var jm = Ca((Vs) => {
    "use strict";
    var we = Dd(), rc = ce(), M1 = Ud();
    function S(e) {
      var a = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++)
          a += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function dc(e) {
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
    function nc(e) {
      if (e.tag === 13) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function cc(e) {
      if (e.tag === 31) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function zd(e) {
      if (Yo(e) !== e)
        throw Error(S(188));
    }
    function T1(e) {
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
            if (u === t) return zd(o), e;
            if (u === l) return zd(o), a;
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
    function pc(e) {
      var a = e.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return e;
      for (e = e.child; e !== null; ) {
        if (a = pc(e), a !== null) return a;
        e = e.sibling;
      }
      return null;
    }
    var le = Object.assign, B1 = /* @__PURE__ */ Symbol.for("react.element"), bu = /* @__PURE__ */ Symbol.for("react.transitional.element"), go = /* @__PURE__ */ Symbol.for("react.portal"), ml = /* @__PURE__ */ Symbol.for("react.fragment"), mc = /* @__PURE__ */ Symbol.for("react.strict_mode"), Jf = /* @__PURE__ */ Symbol.for("react.profiler"), hc = /* @__PURE__ */ Symbol.for("react.consumer"), Fa = /* @__PURE__ */ Symbol.for("react.context"), Ki = /* @__PURE__ */ Symbol.for("react.forward_ref"), $f = /* @__PURE__ */ Symbol.for("react.suspense"), ei = /* @__PURE__ */ Symbol.for("react.suspense_list"), Yi = /* @__PURE__ */ Symbol.for("react.memo"), ot = /* @__PURE__ */ Symbol.for("react.lazy"), ai = /* @__PURE__ */ Symbol.for("react.activity"), D1 = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), qd = Symbol.iterator;
    function io(e) {
      return e === null || typeof e != "object" ? null : (e = qd && e[qd] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var R1 = /* @__PURE__ */ Symbol.for("react.client.reference");
    function ti(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === R1 ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case ml:
          return "Fragment";
        case Jf:
          return "Profiler";
        case mc:
          return "StrictMode";
        case $f:
          return "Suspense";
        case ei:
          return "SuspenseList";
        case ai:
          return "Activity";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case go:
            return "Portal";
          case Fa:
            return e.displayName || "Context";
          case hc:
            return (e._context.displayName || "Context") + ".Consumer";
          case Ki:
            var a = e.render;
            return e = e.displayName, e || (e = a.displayName || a.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case Yi:
            return a = e.displayName || null, a !== null ? a : ti(e.type) || "Memo";
          case ot:
            a = e._payload, e = e._init;
            try {
              return ti(e(a));
            } catch {
            }
        }
      return null;
    }
    var Lo = Array.isArray, O = rc.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, V = M1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Pt = {
      pending: !1,
      data: null,
      method: null,
      action: null
    }, li = [], hl = -1;
    function Ta(e) {
      return { current: e };
    }
    function Ie(e) {
      0 > hl || (e.current = li[hl], li[hl] = null, hl--);
    }
    function $(e, a) {
      hl++, li[hl] = e.current, e.current = a;
    }
    var Ma = Ta(null), Eo = Ta(null), ht = Ta(null), es = Ta(null);
    function as(e, a) {
      switch ($(ht, a), $(Eo, e), $(Ma, null), a.nodeType) {
        case 9:
        case 11:
          e = (e = a.documentElement) && (e = e.namespaceURI) ? Wn(e) : 0;
          break;
        default:
          if (e = a.tagName, a = a.namespaceURI)
            a = Wn(a), e = Hm(a, e);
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
      Ie(Ma), $(Ma, e);
    }
    function Ol() {
      Ie(Ma), Ie(Eo), Ie(ht);
    }
    function oi(e) {
      e.memoizedState !== null && $(es, e);
      var a = Ma.current, t = Hm(a, e.type);
      a !== t && ($(Eo, e), $(Ma, t));
    }
    function ts(e) {
      Eo.current === e && (Ie(Ma), Ie(Eo)), es.current === e && (Ie(es), Vo._currentValue = Pt);
    }
    var xf, Nd;
    function Ut(e) {
      if (xf === void 0)
        try {
          throw Error();
        } catch (t) {
          var a = t.stack.trim().match(/\n( *(at )?)/);
          xf = a && a[1] || "", Nd = -1 < t.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < t.stack.indexOf("@") ? "@unknown:0:0" : "";
        }
      return `
` + xf + e + Nd;
    }
    var wf = !1;
    function bf(e, a) {
      if (!e || wf) return "";
      wf = !0;
      var t = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var l = {
          DetermineComponentFrameRoot: function() {
            try {
              if (a) {
                var L = function() {
                  throw Error();
                };
                if (Object.defineProperty(L.prototype, "props", {
                  set: function() {
                    throw Error();
                  }
                }), typeof Reflect == "object" && Reflect.construct) {
                  try {
                    Reflect.construct(L, []);
                  } catch (h) {
                    var n = h;
                  }
                  Reflect.construct(e, [], L);
                } else {
                  try {
                    L.call();
                  } catch (h) {
                    n = h;
                  }
                  e.call(L.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (h) {
                  n = h;
                }
                (L = e()) && typeof L.catch == "function" && L.catch(function() {
                });
              }
            } catch (h) {
              if (h && n && typeof h.stack == "string")
                return [h.stack, n.stack];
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
        wf = !1, Error.prepareStackTrace = t;
      }
      return (t = e ? e.displayName || e.name : "") ? Ut(t) : "";
    }
    function O1(e, a) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return Ut(e.type);
        case 16:
          return Ut("Lazy");
        case 13:
          return e.child !== a && a !== null ? Ut("Suspense Fallback") : Ut("Suspense");
        case 19:
          return Ut("SuspenseList");
        case 0:
        case 15:
          return bf(e.type, !1);
        case 11:
          return bf(e.type.render, !1);
        case 1:
          return bf(e.type, !0);
        case 31:
          return Ut("Activity");
        default:
          return "";
      }
    }
    function Pd(e) {
      try {
        var a = "", t = null;
        do
          a += O1(e, t), t = e, e = e.return;
        while (e);
        return a;
      } catch (l) {
        return `
Error generating stack: ` + l.message + `
` + l.stack;
      }
    }
    var ui = Object.prototype.hasOwnProperty, ji = we.unstable_scheduleCallback, Sf = we.unstable_cancelCallback, E1 = we.unstable_shouldYield, H1 = we.unstable_requestPaint, $e = we.unstable_now, U1 = we.unstable_getCurrentPriorityLevel, gc = we.unstable_ImmediatePriority, Lc = we.unstable_UserBlockingPriority, ls = we.unstable_NormalPriority, z1 = we.unstable_LowPriority, yc = we.unstable_IdlePriority, q1 = we.log, N1 = we.unstable_setDisableYieldValue, jo = null, ea = null;
    function dt(e) {
      if (typeof q1 == "function" && N1(e), ea && typeof ea.setStrictMode == "function")
        try {
          ea.setStrictMode(jo, e);
        } catch {
        }
    }
    var aa = Math.clz32 ? Math.clz32 : G1, P1 = Math.log, F1 = Math.LN2;
    function G1(e) {
      return e >>>= 0, e === 0 ? 32 : 31 - (P1(e) / F1 | 0) | 0;
    }
    var Su = 256, Cu = 262144, vu = 4194304;
    function zt(e) {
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
    function Ts(e, a, t) {
      var l = e.pendingLanes;
      if (l === 0) return 0;
      var o = 0, u = e.suspendedLanes, s = e.pingedLanes;
      e = e.warmLanes;
      var f = l & 134217727;
      return f !== 0 ? (l = f & ~u, l !== 0 ? o = zt(l) : (s &= f, s !== 0 ? o = zt(s) : t || (t = f & ~e, t !== 0 && (o = zt(t))))) : (f = l & ~u, f !== 0 ? o = zt(f) : s !== 0 ? o = zt(s) : t || (t = l & ~e, t !== 0 && (o = zt(t)))), o === 0 ? 0 : a !== 0 && a !== o && (a & u) === 0 && (u = o & -o, t = a & -a, u >= t || u === 32 && (t & 4194048) !== 0) ? a : o;
    }
    function Zo(e, a) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & a) === 0;
    }
    function _1(e, a) {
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
    function xc() {
      var e = vu;
      return vu <<= 1, (vu & 62914560) === 0 && (vu = 4194304), e;
    }
    function Cf(e) {
      for (var a = [], t = 0; 31 > t; t++) a.push(e);
      return a;
    }
    function Qo(e, a) {
      e.pendingLanes |= a, a !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
    }
    function X1(e, a, t, l, o, u) {
      var s = e.pendingLanes;
      e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= t, e.entangledLanes &= t, e.errorRecoveryDisabledLanes &= t, e.shellSuspendCounter = 0;
      var f = e.entanglements, i = e.expirationTimes, r = e.hiddenUpdates;
      for (t = s & ~t; 0 < t; ) {
        var g = 31 - aa(t), L = 1 << g;
        f[g] = 0, i[g] = -1;
        var n = r[g];
        if (n !== null)
          for (r[g] = null, g = 0; g < n.length; g++) {
            var h = n[g];
            h !== null && (h.lane &= -536870913);
          }
        t &= ~L;
      }
      l !== 0 && wc(e, l, 0), u !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(s & ~a));
    }
    function wc(e, a, t) {
      e.pendingLanes |= a, e.suspendedLanes &= ~a;
      var l = 31 - aa(a);
      e.entangledLanes |= a, e.entanglements[l] = e.entanglements[l] | 1073741824 | t & 261930;
    }
    function bc(e, a) {
      var t = e.entangledLanes |= a;
      for (e = e.entanglements; t; ) {
        var l = 31 - aa(t), o = 1 << l;
        o & a | e[l] & a && (e[l] |= a), t &= ~o;
      }
    }
    function Sc(e, a) {
      var t = a & -a;
      return t = (t & 42) !== 0 ? 1 : Zi(t), (t & (e.suspendedLanes | a)) !== 0 ? 0 : t;
    }
    function Zi(e) {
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
    function Qi(e) {
      return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
    }
    function Cc() {
      var e = V.p;
      return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Wm(e.type));
    }
    function Fd(e, a) {
      var t = V.p;
      try {
        return V.p = e, a();
      } finally {
        V.p = t;
      }
    }
    var Mt = Math.random().toString(36).slice(2), Be = "__reactFiber$" + Mt, Ke = "__reactProps$" + Mt, Xl = "__reactContainer$" + Mt, si = "__reactEvents$" + Mt, V1 = "__reactListeners$" + Mt, W1 = "__reactHandles$" + Mt, Gd = "__reactResources$" + Mt, Jo = "__reactMarker$" + Mt;
    function Ji(e) {
      delete e[Be], delete e[Ke], delete e[si], delete e[V1], delete e[W1];
    }
    function gl(e) {
      var a = e[Be];
      if (a) return a;
      for (var t = e.parentNode; t; ) {
        if (a = t[Xl] || t[Be]) {
          if (t = a.alternate, a.child !== null || t !== null && t.child !== null)
            for (e = Qn(e); e !== null; ) {
              if (t = e[Be]) return t;
              e = Qn(e);
            }
          return a;
        }
        e = t, t = e.parentNode;
      }
      return null;
    }
    function Vl(e) {
      if (e = e[Be] || e[Xl]) {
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
    function kl(e) {
      var a = e[Gd];
      return a || (a = e[Gd] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), a;
    }
    function ve(e) {
      e[Jo] = !0;
    }
    var vc = /* @__PURE__ */ new Set(), Ic = {};
    function Zt(e, a) {
      El(e, a), El(e + "Capture", a);
    }
    function El(e, a) {
      for (Ic[e] = a, e = 0; e < a.length; e++)
        vc.add(a[e]);
    }
    var K1 = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), _d = {}, Xd = {};
    function Y1(e) {
      return ui.call(Xd, e) ? !0 : ui.call(_d, e) ? !1 : K1.test(e) ? Xd[e] = !0 : (_d[e] = !0, !1);
    }
    function Nu(e, a, t) {
      if (Y1(a))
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
    function Iu(e, a, t) {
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
    function Ea(e, a, t, l) {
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
    function fa(e) {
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
    function kc(e) {
      var a = e.type;
      return (e = e.nodeName) && e.toLowerCase() === "input" && (a === "checkbox" || a === "radio");
    }
    function j1(e, a, t) {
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
    function fi(e) {
      if (!e._valueTracker) {
        var a = kc(e) ? "checked" : "value";
        e._valueTracker = j1(
          e,
          a,
          "" + e[a]
        );
      }
    }
    function Ac(e) {
      if (!e) return !1;
      var a = e._valueTracker;
      if (!a) return !0;
      var t = a.getValue(), l = "";
      return e && (l = kc(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== t ? (a.setValue(e), !0) : !1;
    }
    function os(e) {
      if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var Z1 = /[\n"\\]/g;
    function da(e) {
      return e.replace(
        Z1,
        function(a) {
          return "\\" + a.charCodeAt(0).toString(16) + " ";
        }
      );
    }
    function ii(e, a, t, l, o, u, s, f) {
      e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), a != null ? s === "number" ? (a === 0 && e.value === "" || e.value != a) && (e.value = "" + fa(a)) : e.value !== "" + fa(a) && (e.value = "" + fa(a)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), a != null ? ri(e, s, fa(a)) : t != null ? ri(e, s, fa(t)) : l != null && e.removeAttribute("value"), o == null && u != null && (e.defaultChecked = !!u), o != null && (e.checked = o && typeof o != "function" && typeof o != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.name = "" + fa(f) : e.removeAttribute("name");
    }
    function Mc(e, a, t, l, o, u, s, f) {
      if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), a != null || t != null) {
        if (!(u !== "submit" && u !== "reset" || a != null)) {
          fi(e);
          return;
        }
        t = t != null ? "" + fa(t) : "", a = a != null ? "" + fa(a) : t, f || a === e.value || (e.value = a), e.defaultValue = a;
      }
      l = l ?? o, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = f ? e.checked : !!l, e.defaultChecked = !!l, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), fi(e);
    }
    function ri(e, a, t) {
      a === "number" && os(e.ownerDocument) === e || e.defaultValue === "" + t || (e.defaultValue = "" + t);
    }
    function Al(e, a, t, l) {
      if (e = e.options, a) {
        a = {};
        for (var o = 0; o < t.length; o++)
          a["$" + t[o]] = !0;
        for (t = 0; t < e.length; t++)
          o = a.hasOwnProperty("$" + e[t].value), e[t].selected !== o && (e[t].selected = o), o && l && (e[t].defaultSelected = !0);
      } else {
        for (t = "" + fa(t), a = null, o = 0; o < e.length; o++) {
          if (e[o].value === t) {
            e[o].selected = !0, l && (e[o].defaultSelected = !0);
            return;
          }
          a !== null || e[o].disabled || (a = e[o]);
        }
        a !== null && (a.selected = !0);
      }
    }
    function Tc(e, a, t) {
      if (a != null && (a = "" + fa(a), a !== e.value && (e.value = a), t == null)) {
        e.defaultValue !== a && (e.defaultValue = a);
        return;
      }
      e.defaultValue = t != null ? "" + fa(t) : "";
    }
    function Bc(e, a, t, l) {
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
      t = fa(a), e.defaultValue = t, l = e.textContent, l === t && l !== "" && l !== null && (e.value = l), fi(e);
    }
    function Hl(e, a) {
      if (a) {
        var t = e.firstChild;
        if (t && t === e.lastChild && t.nodeType === 3) {
          t.nodeValue = a;
          return;
        }
      }
      e.textContent = a;
    }
    var Q1 = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " "
      )
    );
    function Vd(e, a, t) {
      var l = a.indexOf("--") === 0;
      t == null || typeof t == "boolean" || t === "" ? l ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "" : l ? e.setProperty(a, t) : typeof t != "number" || t === 0 || Q1.has(a) ? a === "float" ? e.cssFloat = t : e[a] = ("" + t).trim() : e[a] = t + "px";
    }
    function Dc(e, a, t) {
      if (a != null && typeof a != "object")
        throw Error(S(62));
      if (e = e.style, t != null) {
        for (var l in t)
          !t.hasOwnProperty(l) || a != null && a.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
        for (var o in a)
          l = a[o], a.hasOwnProperty(o) && t[o] !== l && Vd(e, o, l);
      } else
        for (var u in a)
          a.hasOwnProperty(u) && Vd(e, u, a[u]);
    }
    function $i(e) {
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
    var J1 = /* @__PURE__ */ new Map([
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
    ]), $1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Pu(e) {
      return $1.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
    }
    function Ga() {
    }
    var di = null;
    function er(e) {
      return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
    }
    var Ll = null, Ml = null;
    function Wd(e) {
      var a = Vl(e);
      if (a && (e = a.stateNode)) {
        var t = e[Ke] || null;
        e: switch (e = a.stateNode, a.type) {
          case "input":
            if (ii(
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
                'input[name="' + da(
                  "" + a
                ) + '"][type="radio"]'
              ), a = 0; a < t.length; a++) {
                var l = t[a];
                if (l !== e && l.form === e.form) {
                  var o = l[Ke] || null;
                  if (!o) throw Error(S(90));
                  ii(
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
                l = t[a], l.form === e.form && Ac(l);
            }
            break e;
          case "textarea":
            Tc(e, t.value, t.defaultValue);
            break e;
          case "select":
            a = t.value, a != null && Al(e, !!t.multiple, a, !1);
        }
      }
    }
    var vf = !1;
    function Rc(e, a, t) {
      if (vf) return e(a, t);
      vf = !0;
      try {
        var l = e(a);
        return l;
      } finally {
        if (vf = !1, (Ll !== null || Ml !== null) && (Fs(), Ll && (a = Ll, e = Ml, Ml = Ll = null, Wd(a), e)))
          for (a = 0; a < e.length; a++) Wd(e[a]);
      }
    }
    function Ho(e, a) {
      var t = e.stateNode;
      if (t === null) return null;
      var l = t[Ke] || null;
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
    var Ka = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ni = !1;
    if (Ka)
      try {
        rl = {}, Object.defineProperty(rl, "passive", {
          get: function() {
            ni = !0;
          }
        }), window.addEventListener("test", rl, rl), window.removeEventListener("test", rl, rl);
      } catch {
        ni = !1;
      }
    var rl, nt = null, ar = null, Fu = null;
    function Oc() {
      if (Fu) return Fu;
      var e, a = ar, t = a.length, l, o = "value" in nt ? nt.value : nt.textContent, u = o.length;
      for (e = 0; e < t && a[e] === o[e]; e++) ;
      var s = t - e;
      for (l = 1; l <= s && a[t - l] === o[u - l]; l++) ;
      return Fu = o.slice(e, 1 < l ? 1 - l : void 0);
    }
    function Gu(e) {
      var a = e.keyCode;
      return "charCode" in e ? (e = e.charCode, e === 0 && a === 13 && (e = 13)) : e = a, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
    }
    function ku() {
      return !0;
    }
    function Kd() {
      return !1;
    }
    function Ye(e) {
      function a(t, l, o, u, s) {
        this._reactName = t, this._targetInst = o, this.type = l, this.nativeEvent = u, this.target = s, this.currentTarget = null;
        for (var f in e)
          e.hasOwnProperty(f) && (t = e[f], this[f] = t ? t(u) : u[f]);
        return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? ku : Kd, this.isPropagationStopped = Kd, this;
      }
      return le(a.prototype, {
        preventDefault: function() {
          this.defaultPrevented = !0;
          var t = this.nativeEvent;
          t && (t.preventDefault ? t.preventDefault() : typeof t.returnValue != "unknown" && (t.returnValue = !1), this.isDefaultPrevented = ku);
        },
        stopPropagation: function() {
          var t = this.nativeEvent;
          t && (t.stopPropagation ? t.stopPropagation() : typeof t.cancelBubble != "unknown" && (t.cancelBubble = !0), this.isPropagationStopped = ku);
        },
        persist: function() {
        },
        isPersistent: ku
      }), a;
    }
    var Qt = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function(e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0
    }, Bs = Ye(Qt), $o = le({}, Qt, { view: 0, detail: 0 }), e0 = Ye($o), If, kf, ro, Ds = le({}, $o, {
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
      getModifierState: tr,
      button: 0,
      buttons: 0,
      relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
      },
      movementX: function(e) {
        return "movementX" in e ? e.movementX : (e !== ro && (ro && e.type === "mousemove" ? (If = e.screenX - ro.screenX, kf = e.screenY - ro.screenY) : kf = If = 0, ro = e), If);
      },
      movementY: function(e) {
        return "movementY" in e ? e.movementY : kf;
      }
    }), Yd = Ye(Ds), a0 = le({}, Ds, { dataTransfer: 0 }), t0 = Ye(a0), l0 = le({}, $o, { relatedTarget: 0 }), Af = Ye(l0), o0 = le({}, Qt, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), u0 = Ye(o0), s0 = le({}, Qt, {
      clipboardData: function(e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      }
    }), f0 = Ye(s0), i0 = le({}, Qt, { data: 0 }), jd = Ye(i0), r0 = {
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
    }, d0 = {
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
    }, n0 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    };
    function c0(e) {
      var a = this.nativeEvent;
      return a.getModifierState ? a.getModifierState(e) : (e = n0[e]) ? !!a[e] : !1;
    }
    function tr() {
      return c0;
    }
    var p0 = le({}, $o, {
      key: function(e) {
        if (e.key) {
          var a = r0[e.key] || e.key;
          if (a !== "Unidentified") return a;
        }
        return e.type === "keypress" ? (e = Gu(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? d0[e.keyCode] || "Unidentified" : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: tr,
      charCode: function(e) {
        return e.type === "keypress" ? Gu(e) : 0;
      },
      keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function(e) {
        return e.type === "keypress" ? Gu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      }
    }), m0 = Ye(p0), h0 = le({}, Ds, {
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
    }), Zd = Ye(h0), g0 = le({}, $o, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: tr
    }), L0 = Ye(g0), y0 = le({}, Qt, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), x0 = Ye(y0), w0 = le({}, Ds, {
      deltaX: function(e) {
        return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
      },
      deltaY: function(e) {
        return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
      },
      deltaZ: 0,
      deltaMode: 0
    }), b0 = Ye(w0), S0 = le({}, Qt, {
      newState: 0,
      oldState: 0
    }), C0 = Ye(S0), v0 = [9, 13, 27, 32], lr = Ka && "CompositionEvent" in window, bo = null;
    Ka && "documentMode" in document && (bo = document.documentMode);
    var I0 = Ka && "TextEvent" in window && !bo, Ec = Ka && (!lr || bo && 8 < bo && 11 >= bo), Qd = " ", Jd = !1;
    function Hc(e, a) {
      switch (e) {
        case "keyup":
          return v0.indexOf(a.keyCode) !== -1;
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
    function Uc(e) {
      return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
    }
    var yl = !1;
    function k0(e, a) {
      switch (e) {
        case "compositionend":
          return Uc(a);
        case "keypress":
          return a.which !== 32 ? null : (Jd = !0, Qd);
        case "textInput":
          return e = a.data, e === Qd && Jd ? null : e;
        default:
          return null;
      }
    }
    function A0(e, a) {
      if (yl)
        return e === "compositionend" || !lr && Hc(e, a) ? (e = Oc(), Fu = ar = nt = null, yl = !1, e) : null;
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
          return Ec && a.locale !== "ko" ? null : a.data;
        default:
          return null;
      }
    }
    var M0 = {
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
    function $d(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a === "input" ? !!M0[e.type] : a === "textarea";
    }
    function zc(e, a, t, l) {
      Ll ? Ml ? Ml.push(l) : Ml = [l] : Ll = l, a = Ss(a, "onChange"), 0 < a.length && (t = new Bs(
        "onChange",
        "change",
        null,
        t,
        l
      ), e.push({ event: t, listeners: a }));
    }
    var So = null, Uo = null;
    function T0(e) {
      Rm(e, 0);
    }
    function Rs(e) {
      var a = yo(e);
      if (Ac(a)) return e;
    }
    function en(e, a) {
      if (e === "change") return a;
    }
    var qc = !1;
    Ka && (Ka ? (Mu = "oninput" in document, Mu || (Mf = document.createElement("div"), Mf.setAttribute("oninput", "return;"), Mu = typeof Mf.oninput == "function"), Au = Mu) : Au = !1, qc = Au && (!document.documentMode || 9 < document.documentMode));
    var Au, Mu, Mf;
    function an() {
      So && (So.detachEvent("onpropertychange", Nc), Uo = So = null);
    }
    function Nc(e) {
      if (e.propertyName === "value" && Rs(Uo)) {
        var a = [];
        zc(
          a,
          Uo,
          e,
          er(e)
        ), Rc(T0, a);
      }
    }
    function B0(e, a, t) {
      e === "focusin" ? (an(), So = a, Uo = t, So.attachEvent("onpropertychange", Nc)) : e === "focusout" && an();
    }
    function D0(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Rs(Uo);
    }
    function R0(e, a) {
      if (e === "click") return Rs(a);
    }
    function O0(e, a) {
      if (e === "input" || e === "change")
        return Rs(a);
    }
    function E0(e, a) {
      return e === a && (e !== 0 || 1 / e === 1 / a) || e !== e && a !== a;
    }
    var la = typeof Object.is == "function" ? Object.is : E0;
    function zo(e, a) {
      if (la(e, a)) return !0;
      if (typeof e != "object" || e === null || typeof a != "object" || a === null)
        return !1;
      var t = Object.keys(e), l = Object.keys(a);
      if (t.length !== l.length) return !1;
      for (l = 0; l < t.length; l++) {
        var o = t[l];
        if (!ui.call(a, o) || !la(e[o], a[o]))
          return !1;
      }
      return !0;
    }
    function tn(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function ln(e, a) {
      var t = tn(e);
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
        t = tn(t);
      }
    }
    function Pc(e, a) {
      return e && a ? e === a ? !0 : e && e.nodeType === 3 ? !1 : a && a.nodeType === 3 ? Pc(e, a.parentNode) : "contains" in e ? e.contains(a) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(a) & 16) : !1 : !1;
    }
    function Fc(e) {
      e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
      for (var a = os(e.document); a instanceof e.HTMLIFrameElement; ) {
        try {
          var t = typeof a.contentWindow.location.href == "string";
        } catch {
          t = !1;
        }
        if (t) e = a.contentWindow;
        else break;
        a = os(e.document);
      }
      return a;
    }
    function or(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a && (a === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || a === "textarea" || e.contentEditable === "true");
    }
    var H0 = Ka && "documentMode" in document && 11 >= document.documentMode, xl = null, ci = null, Co = null, pi = !1;
    function on(e, a, t) {
      var l = t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
      pi || xl == null || xl !== os(l) || (l = xl, "selectionStart" in l && or(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
        anchorNode: l.anchorNode,
        anchorOffset: l.anchorOffset,
        focusNode: l.focusNode,
        focusOffset: l.focusOffset
      }), Co && zo(Co, l) || (Co = l, l = Ss(ci, "onSelect"), 0 < l.length && (a = new Bs(
        "onSelect",
        "select",
        null,
        a,
        t
      ), e.push({ event: a, listeners: l }), a.target = xl)));
    }
    function Ht(e, a) {
      var t = {};
      return t[e.toLowerCase()] = a.toLowerCase(), t["Webkit" + e] = "webkit" + a, t["Moz" + e] = "moz" + a, t;
    }
    var wl = {
      animationend: Ht("Animation", "AnimationEnd"),
      animationiteration: Ht("Animation", "AnimationIteration"),
      animationstart: Ht("Animation", "AnimationStart"),
      transitionrun: Ht("Transition", "TransitionRun"),
      transitionstart: Ht("Transition", "TransitionStart"),
      transitioncancel: Ht("Transition", "TransitionCancel"),
      transitionend: Ht("Transition", "TransitionEnd")
    }, Tf = {}, Gc = {};
    Ka && (Gc = document.createElement("div").style, "AnimationEvent" in window || (delete wl.animationend.animation, delete wl.animationiteration.animation, delete wl.animationstart.animation), "TransitionEvent" in window || delete wl.transitionend.transition);
    function Jt(e) {
      if (Tf[e]) return Tf[e];
      if (!wl[e]) return e;
      var a = wl[e], t;
      for (t in a)
        if (a.hasOwnProperty(t) && t in Gc)
          return Tf[e] = a[t];
      return e;
    }
    var _c = Jt("animationend"), Xc = Jt("animationiteration"), Vc = Jt("animationstart"), U0 = Jt("transitionrun"), z0 = Jt("transitionstart"), q0 = Jt("transitioncancel"), Wc = Jt("transitionend"), Kc = /* @__PURE__ */ new Map(), mi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
    mi.push("scrollEnd");
    function xa(e, a) {
      Kc.set(e, a), Zt(a, [e]);
    }
    var us = typeof reportError == "function" ? reportError : function(e) {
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
    }, sa = [], bl = 0, ur = 0;
    function Os() {
      for (var e = bl, a = ur = bl = 0; a < e; ) {
        var t = sa[a];
        sa[a++] = null;
        var l = sa[a];
        sa[a++] = null;
        var o = sa[a];
        sa[a++] = null;
        var u = sa[a];
        if (sa[a++] = null, l !== null && o !== null) {
          var s = l.pending;
          s === null ? o.next = o : (o.next = s.next, s.next = o), l.pending = o;
        }
        u !== 0 && Yc(t, o, u);
      }
    }
    function Es(e, a, t, l) {
      sa[bl++] = e, sa[bl++] = a, sa[bl++] = t, sa[bl++] = l, ur |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
    }
    function sr(e, a, t, l) {
      return Es(e, a, t, l), ss(e);
    }
    function $t(e, a) {
      return Es(e, null, null, a), ss(e);
    }
    function Yc(e, a, t) {
      e.lanes |= t;
      var l = e.alternate;
      l !== null && (l.lanes |= t);
      for (var o = !1, u = e.return; u !== null; )
        u.childLanes |= t, l = u.alternate, l !== null && (l.childLanes |= t), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (o = !0)), e = u, u = u.return;
      return e.tag === 3 ? (u = e.stateNode, o && a !== null && (o = 31 - aa(t), e = u.hiddenUpdates, l = e[o], l === null ? e[o] = [a] : l.push(a), a.lane = t | 536870912), u) : null;
    }
    function ss(e) {
      if (50 < Ro)
        throw Ro = 0, Hi = null, Error(S(185));
      for (var a = e.return; a !== null; )
        e = a, a = e.return;
      return e.tag === 3 ? e.stateNode : null;
    }
    var Sl = {};
    function N0(e, a, t, l) {
      this.tag = e, this.key = t, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = a, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function Qe(e, a, t, l) {
      return new N0(e, a, t, l);
    }
    function fr(e) {
      return e = e.prototype, !(!e || !e.isReactComponent);
    }
    function Xa(e, a) {
      var t = e.alternate;
      return t === null ? (t = Qe(
        e.tag,
        a,
        e.key,
        e.mode
      ), t.elementType = e.elementType, t.type = e.type, t.stateNode = e.stateNode, t.alternate = e, e.alternate = t) : (t.pendingProps = a, t.type = e.type, t.flags = 0, t.subtreeFlags = 0, t.deletions = null), t.flags = e.flags & 65011712, t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, a = e.dependencies, t.dependencies = a === null ? null : { lanes: a.lanes, firstContext: a.firstContext }, t.sibling = e.sibling, t.index = e.index, t.ref = e.ref, t.refCleanup = e.refCleanup, t;
    }
    function jc(e, a) {
      e.flags &= 65011714;
      var t = e.alternate;
      return t === null ? (e.childLanes = 0, e.lanes = a, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, e.type = t.type, a = t.dependencies, e.dependencies = a === null ? null : {
        lanes: a.lanes,
        firstContext: a.firstContext
      }), e;
    }
    function _u(e, a, t, l, o, u) {
      var s = 0;
      if (l = e, typeof e == "function") fr(e) && (s = 1);
      else if (typeof e == "string")
        s = Gg(
          e,
          t,
          Ma.current
        ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
      else
        e: switch (e) {
          case ai:
            return e = Qe(31, t, a, o), e.elementType = ai, e.lanes = u, e;
          case ml:
            return Ft(t.children, o, u, a);
          case mc:
            s = 8, o |= 24;
            break;
          case Jf:
            return e = Qe(12, t, a, o | 2), e.elementType = Jf, e.lanes = u, e;
          case $f:
            return e = Qe(13, t, a, o), e.elementType = $f, e.lanes = u, e;
          case ei:
            return e = Qe(19, t, a, o), e.elementType = ei, e.lanes = u, e;
          default:
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case Fa:
                  s = 10;
                  break e;
                case hc:
                  s = 9;
                  break e;
                case Ki:
                  s = 11;
                  break e;
                case Yi:
                  s = 14;
                  break e;
                case ot:
                  s = 16, l = null;
                  break e;
              }
            s = 29, t = Error(
              S(130, e === null ? "null" : typeof e, "")
            ), l = null;
        }
      return a = Qe(s, t, a, o), a.elementType = e, a.type = l, a.lanes = u, a;
    }
    function Ft(e, a, t, l) {
      return e = Qe(7, e, l, a), e.lanes = t, e;
    }
    function Bf(e, a, t) {
      return e = Qe(6, e, null, a), e.lanes = t, e;
    }
    function Zc(e) {
      var a = Qe(18, null, null, 0);
      return a.stateNode = e, a;
    }
    function Df(e, a, t) {
      return a = Qe(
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
    var un = /* @__PURE__ */ new WeakMap();
    function na(e, a) {
      if (typeof e == "object" && e !== null) {
        var t = un.get(e);
        return t !== void 0 ? t : (a = {
          value: e,
          source: a,
          stack: Pd(a)
        }, un.set(e, a), a);
      }
      return {
        value: e,
        source: a,
        stack: Pd(a)
      };
    }
    var Cl = [], vl = 0, fs = null, qo = 0, ia = [], ra = 0, vt = null, Ia = 1, ka = "";
    function Na(e, a) {
      Cl[vl++] = qo, Cl[vl++] = fs, fs = e, qo = a;
    }
    function Qc(e, a, t) {
      ia[ra++] = Ia, ia[ra++] = ka, ia[ra++] = vt, vt = e;
      var l = Ia;
      e = ka;
      var o = 32 - aa(l) - 1;
      l &= ~(1 << o), t += 1;
      var u = 32 - aa(a) + o;
      if (30 < u) {
        var s = o - o % 5;
        u = (l & (1 << s) - 1).toString(32), l >>= s, o -= s, Ia = 1 << 32 - aa(a) + o | t << o | l, ka = u + e;
      } else
        Ia = 1 << u | t << o | l, ka = e;
    }
    function ir(e) {
      e.return !== null && (Na(e, 1), Qc(e, 1, 0));
    }
    function rr(e) {
      for (; e === fs; )
        fs = Cl[--vl], Cl[vl] = null, qo = Cl[--vl], Cl[vl] = null;
      for (; e === vt; )
        vt = ia[--ra], ia[ra] = null, ka = ia[--ra], ia[ra] = null, Ia = ia[--ra], ia[ra] = null;
    }
    function Jc(e, a) {
      ia[ra++] = Ia, ia[ra++] = ka, ia[ra++] = vt, Ia = a.id, ka = a.overflow, vt = e;
    }
    var De = null, te = null, G = !1, gt = null, ca = !1, hi = Error(S(519));
    function It(e) {
      var a = Error(
        S(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
          ""
        )
      );
      throw No(na(a, e)), hi;
    }
    function sn(e) {
      var a = e.stateNode, t = e.type, l = e.memoizedProps;
      switch (a[Be] = e, a[Ke] = l, t) {
        case "dialog":
          q("cancel", a), q("close", a);
          break;
        case "iframe":
        case "object":
        case "embed":
          q("load", a);
          break;
        case "video":
        case "audio":
          for (t = 0; t < _o.length; t++)
            q(_o[t], a);
          break;
        case "source":
          q("error", a);
          break;
        case "img":
        case "image":
        case "link":
          q("error", a), q("load", a);
          break;
        case "details":
          q("toggle", a);
          break;
        case "input":
          q("invalid", a), Mc(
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
          q("invalid", a);
          break;
        case "textarea":
          q("invalid", a), Bc(a, l.value, l.defaultValue, l.children);
      }
      t = l.children, typeof t != "string" && typeof t != "number" && typeof t != "bigint" || a.textContent === "" + t || l.suppressHydrationWarning === !0 || Em(a.textContent, t) ? (l.popover != null && (q("beforetoggle", a), q("toggle", a)), l.onScroll != null && q("scroll", a), l.onScrollEnd != null && q("scrollend", a), l.onClick != null && (a.onclick = Ga), a = !0) : a = !1, a || It(e, !0);
    }
    function fn(e) {
      for (De = e.return; De; )
        switch (De.tag) {
          case 5:
          case 31:
          case 13:
            ca = !1;
            return;
          case 27:
          case 3:
            ca = !0;
            return;
          default:
            De = De.return;
        }
    }
    function dl(e) {
      if (e !== De) return !1;
      if (!G) return fn(e), G = !0, !1;
      var a = e.tag, t;
      if ((t = a !== 3 && a !== 27) && ((t = a === 5) && (t = e.type, t = !(t !== "form" && t !== "button") || Pi(e.type, e.memoizedProps)), t = !t), t && te && It(e), fn(e), a === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(S(317));
        te = Zn(e);
      } else if (a === 31) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(S(317));
        te = Zn(e);
      } else
        a === 27 ? (a = te, Tt(e.type) ? (e = Xi, Xi = null, te = e) : te = a) : te = De ? ma(e.stateNode.nextSibling) : null;
      return !0;
    }
    function Vt() {
      te = De = null, G = !1;
    }
    function Rf() {
      var e = gt;
      return e !== null && (Ve === null ? Ve = e : Ve.push.apply(
        Ve,
        e
      ), gt = null), e;
    }
    function No(e) {
      gt === null ? gt = [e] : gt.push(e);
    }
    var gi = Ta(null), el = null, _a = null;
    function st(e, a, t) {
      $(gi, a._currentValue), a._currentValue = t;
    }
    function Va(e) {
      e._currentValue = gi.current, Ie(gi);
    }
    function Li(e, a, t) {
      for (; e !== null; ) {
        var l = e.alternate;
        if ((e.childLanes & a) !== a ? (e.childLanes |= a, l !== null && (l.childLanes |= a)) : l !== null && (l.childLanes & a) !== a && (l.childLanes |= a), e === t) break;
        e = e.return;
      }
    }
    function yi(e, a, t, l) {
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
                u.lanes |= t, f = u.alternate, f !== null && (f.lanes |= t), Li(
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
          s.lanes |= t, u = s.alternate, u !== null && (u.lanes |= t), Li(s, t, e), s = null;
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
    function Wl(e, a, t, l) {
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
            la(o.pendingProps.value, s.value) || (e !== null ? e.push(f) : e = [f]);
          }
        } else if (o === es.current) {
          if (s = o.alternate, s === null) throw Error(S(387));
          s.memoizedState.memoizedState !== o.memoizedState.memoizedState && (e !== null ? e.push(Vo) : e = [Vo]);
        }
        o = o.return;
      }
      e !== null && yi(
        a,
        e,
        t,
        l
      ), a.flags |= 262144;
    }
    function is(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!la(
          e.context._currentValue,
          e.memoizedValue
        ))
          return !0;
        e = e.next;
      }
      return !1;
    }
    function Wt(e) {
      el = e, _a = null, e = e.dependencies, e !== null && (e.firstContext = null);
    }
    function Re(e) {
      return $c(el, e);
    }
    function Tu(e, a) {
      return el === null && Wt(e), $c(e, a);
    }
    function $c(e, a) {
      var t = a._currentValue;
      if (a = { context: a, memoizedValue: t, next: null }, _a === null) {
        if (e === null) throw Error(S(308));
        _a = a, e.dependencies = { lanes: 0, firstContext: a }, e.flags |= 524288;
      } else _a = _a.next = a;
      return t;
    }
    var P0 = typeof AbortController < "u" ? AbortController : function() {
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
    }, F0 = we.unstable_scheduleCallback, G0 = we.unstable_NormalPriority, he = {
      $$typeof: Fa,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0
    };
    function dr() {
      return {
        controller: new P0(),
        data: /* @__PURE__ */ new Map(),
        refCount: 0
      };
    }
    function eu(e) {
      e.refCount--, e.refCount === 0 && F0(G0, function() {
        e.controller.abort();
      });
    }
    var vo = null, xi = 0, Ul = 0, Tl = null;
    function _0(e, a) {
      if (vo === null) {
        var t = vo = [];
        xi = 0, Ul = Hr(), Tl = {
          status: "pending",
          value: void 0,
          then: function(l) {
            t.push(l);
          }
        };
      }
      return xi++, a.then(rn, rn), a;
    }
    function rn() {
      if (--xi === 0 && vo !== null) {
        Tl !== null && (Tl.status = "fulfilled");
        var e = vo;
        vo = null, Ul = 0, Tl = null;
        for (var a = 0; a < e.length; a++) (0, e[a])();
      }
    }
    function X0(e, a) {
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
    var dn = O.S;
    O.S = function(e, a) {
      pm = $e(), typeof a == "object" && a !== null && typeof a.then == "function" && _0(e, a), dn !== null && dn(e, a);
    };
    var Gt = Ta(null);
    function nr() {
      var e = Gt.current;
      return e !== null ? e : J.pooledCache;
    }
    function Xu(e, a) {
      a === null ? $(Gt, Gt.current) : $(Gt, a.pool);
    }
    function ep() {
      var e = nr();
      return e === null ? null : { parent: he._currentValue, pool: e };
    }
    var Kl = Error(S(460)), cr = Error(S(474)), Hs = Error(S(542)), rs = { then: function() {
    } };
    function nn(e) {
      return e = e.status, e === "fulfilled" || e === "rejected";
    }
    function ap(e, a, t) {
      switch (t = e[t], t === void 0 ? e.push(a) : t !== a && (a.then(Ga, Ga), a = t), a.status) {
        case "fulfilled":
          return a.value;
        case "rejected":
          throw e = a.reason, pn(e), e;
        default:
          if (typeof a.status == "string") a.then(Ga, Ga);
          else {
            if (e = J, e !== null && 100 < e.shellSuspendCounter)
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
              throw e = a.reason, pn(e), e;
          }
          throw _t = a, Kl;
      }
    }
    function qt(e) {
      try {
        var a = e._init;
        return a(e._payload);
      } catch (t) {
        throw t !== null && typeof t == "object" && typeof t.then == "function" ? (_t = t, Kl) : t;
      }
    }
    var _t = null;
    function cn() {
      if (_t === null) throw Error(S(459));
      var e = _t;
      return _t = null, e;
    }
    function pn(e) {
      if (e === Kl || e === Hs)
        throw Error(S(483));
    }
    var Bl = null, Po = 0;
    function Bu(e) {
      var a = Po;
      return Po += 1, Bl === null && (Bl = []), ap(Bl, e, a);
    }
    function no(e, a) {
      a = a.props.ref, e.ref = a !== void 0 ? a : null;
    }
    function Du(e, a) {
      throw a.$$typeof === B1 ? Error(S(525)) : (e = Object.prototype.toString.call(a), Error(
        S(
          31,
          e === "[object Object]" ? "object with keys {" + Object.keys(a).join(", ") + "}" : e
        )
      ));
    }
    function tp(e) {
      function a(c, d) {
        if (e) {
          var m = c.deletions;
          m === null ? (c.deletions = [d], c.flags |= 16) : m.push(d);
        }
      }
      function t(c, d) {
        if (!e) return null;
        for (; d !== null; )
          a(c, d), d = d.sibling;
        return null;
      }
      function l(c) {
        for (var d = /* @__PURE__ */ new Map(); c !== null; )
          c.key !== null ? d.set(c.key, c) : d.set(c.index, c), c = c.sibling;
        return d;
      }
      function o(c, d) {
        return c = Xa(c, d), c.index = 0, c.sibling = null, c;
      }
      function u(c, d, m) {
        return c.index = m, e ? (m = c.alternate, m !== null ? (m = m.index, m < d ? (c.flags |= 67108866, d) : m) : (c.flags |= 67108866, d)) : (c.flags |= 1048576, d);
      }
      function s(c) {
        return e && c.alternate === null && (c.flags |= 67108866), c;
      }
      function f(c, d, m, y) {
        return d === null || d.tag !== 6 ? (d = Bf(m, c.mode, y), d.return = c, d) : (d = o(d, m), d.return = c, d);
      }
      function i(c, d, m, y) {
        var A = m.type;
        return A === ml ? g(
          c,
          d,
          m.props.children,
          y,
          m.key
        ) : d !== null && (d.elementType === A || typeof A == "object" && A !== null && A.$$typeof === ot && qt(A) === d.type) ? (d = o(d, m.props), no(d, m), d.return = c, d) : (d = _u(
          m.type,
          m.key,
          m.props,
          null,
          c.mode,
          y
        ), no(d, m), d.return = c, d);
      }
      function r(c, d, m, y) {
        return d === null || d.tag !== 4 || d.stateNode.containerInfo !== m.containerInfo || d.stateNode.implementation !== m.implementation ? (d = Df(m, c.mode, y), d.return = c, d) : (d = o(d, m.children || []), d.return = c, d);
      }
      function g(c, d, m, y, A) {
        return d === null || d.tag !== 7 ? (d = Ft(
          m,
          c.mode,
          y,
          A
        ), d.return = c, d) : (d = o(d, m), d.return = c, d);
      }
      function L(c, d, m) {
        if (typeof d == "string" && d !== "" || typeof d == "number" || typeof d == "bigint")
          return d = Bf(
            "" + d,
            c.mode,
            m
          ), d.return = c, d;
        if (typeof d == "object" && d !== null) {
          switch (d.$$typeof) {
            case bu:
              return m = _u(
                d.type,
                d.key,
                d.props,
                null,
                c.mode,
                m
              ), no(m, d), m.return = c, m;
            case go:
              return d = Df(
                d,
                c.mode,
                m
              ), d.return = c, d;
            case ot:
              return d = qt(d), L(c, d, m);
          }
          if (Lo(d) || io(d))
            return d = Ft(
              d,
              c.mode,
              m,
              null
            ), d.return = c, d;
          if (typeof d.then == "function")
            return L(c, Bu(d), m);
          if (d.$$typeof === Fa)
            return L(
              c,
              Tu(c, d),
              m
            );
          Du(c, d);
        }
        return null;
      }
      function n(c, d, m, y) {
        var A = d !== null ? d.key : null;
        if (typeof m == "string" && m !== "" || typeof m == "number" || typeof m == "bigint")
          return A !== null ? null : f(c, d, "" + m, y);
        if (typeof m == "object" && m !== null) {
          switch (m.$$typeof) {
            case bu:
              return m.key === A ? i(c, d, m, y) : null;
            case go:
              return m.key === A ? r(c, d, m, y) : null;
            case ot:
              return m = qt(m), n(c, d, m, y);
          }
          if (Lo(m) || io(m))
            return A !== null ? null : g(c, d, m, y, null);
          if (typeof m.then == "function")
            return n(
              c,
              d,
              Bu(m),
              y
            );
          if (m.$$typeof === Fa)
            return n(
              c,
              d,
              Tu(c, m),
              y
            );
          Du(c, m);
        }
        return null;
      }
      function h(c, d, m, y, A) {
        if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
          return c = c.get(m) || null, f(d, c, "" + y, A);
        if (typeof y == "object" && y !== null) {
          switch (y.$$typeof) {
            case bu:
              return c = c.get(
                y.key === null ? m : y.key
              ) || null, i(d, c, y, A);
            case go:
              return c = c.get(
                y.key === null ? m : y.key
              ) || null, r(d, c, y, A);
            case ot:
              return y = qt(y), h(
                c,
                d,
                m,
                y,
                A
              );
          }
          if (Lo(y) || io(y))
            return c = c.get(m) || null, g(d, c, y, A, null);
          if (typeof y.then == "function")
            return h(
              c,
              d,
              m,
              Bu(y),
              A
            );
          if (y.$$typeof === Fa)
            return h(
              c,
              d,
              m,
              Tu(d, y),
              A
            );
          Du(d, y);
        }
        return null;
      }
      function w(c, d, m, y) {
        for (var A = null, B = null, I = d, M = d = 0, D = null; I !== null && M < m.length; M++) {
          I.index > M ? (D = I, I = null) : D = I.sibling;
          var R = n(
            c,
            I,
            m[M],
            y
          );
          if (R === null) {
            I === null && (I = D);
            break;
          }
          e && I && R.alternate === null && a(c, I), d = u(R, d, M), B === null ? A = R : B.sibling = R, B = R, I = D;
        }
        if (M === m.length)
          return t(c, I), G && Na(c, M), A;
        if (I === null) {
          for (; M < m.length; M++)
            I = L(c, m[M], y), I !== null && (d = u(
              I,
              d,
              M
            ), B === null ? A = I : B.sibling = I, B = I);
          return G && Na(c, M), A;
        }
        for (I = l(I); M < m.length; M++)
          D = h(
            I,
            c,
            M,
            m[M],
            y
          ), D !== null && (e && D.alternate !== null && I.delete(
            D.key === null ? M : D.key
          ), d = u(
            D,
            d,
            M
          ), B === null ? A = D : B.sibling = D, B = D);
        return e && I.forEach(function(z) {
          return a(c, z);
        }), G && Na(c, M), A;
      }
      function C(c, d, m, y) {
        if (m == null) throw Error(S(151));
        for (var A = null, B = null, I = d, M = d = 0, D = null, R = m.next(); I !== null && !R.done; M++, R = m.next()) {
          I.index > M ? (D = I, I = null) : D = I.sibling;
          var z = n(c, I, R.value, y);
          if (z === null) {
            I === null && (I = D);
            break;
          }
          e && I && z.alternate === null && a(c, I), d = u(z, d, M), B === null ? A = z : B.sibling = z, B = z, I = D;
        }
        if (R.done)
          return t(c, I), G && Na(c, M), A;
        if (I === null) {
          for (; !R.done; M++, R = m.next())
            R = L(c, R.value, y), R !== null && (d = u(R, d, M), B === null ? A = R : B.sibling = R, B = R);
          return G && Na(c, M), A;
        }
        for (I = l(I); !R.done; M++, R = m.next())
          R = h(I, c, M, R.value, y), R !== null && (e && R.alternate !== null && I.delete(R.key === null ? M : R.key), d = u(R, d, M), B === null ? A = R : B.sibling = R, B = R);
        return e && I.forEach(function(oe) {
          return a(c, oe);
        }), G && Na(c, M), A;
      }
      function k(c, d, m, y) {
        if (typeof m == "object" && m !== null && m.type === ml && m.key === null && (m = m.props.children), typeof m == "object" && m !== null) {
          switch (m.$$typeof) {
            case bu:
              e: {
                for (var A = m.key; d !== null; ) {
                  if (d.key === A) {
                    if (A = m.type, A === ml) {
                      if (d.tag === 7) {
                        t(
                          c,
                          d.sibling
                        ), y = o(
                          d,
                          m.props.children
                        ), y.return = c, c = y;
                        break e;
                      }
                    } else if (d.elementType === A || typeof A == "object" && A !== null && A.$$typeof === ot && qt(A) === d.type) {
                      t(
                        c,
                        d.sibling
                      ), y = o(d, m.props), no(y, m), y.return = c, c = y;
                      break e;
                    }
                    t(c, d);
                    break;
                  } else a(c, d);
                  d = d.sibling;
                }
                m.type === ml ? (y = Ft(
                  m.props.children,
                  c.mode,
                  y,
                  m.key
                ), y.return = c, c = y) : (y = _u(
                  m.type,
                  m.key,
                  m.props,
                  null,
                  c.mode,
                  y
                ), no(y, m), y.return = c, c = y);
              }
              return s(c);
            case go:
              e: {
                for (A = m.key; d !== null; ) {
                  if (d.key === A)
                    if (d.tag === 4 && d.stateNode.containerInfo === m.containerInfo && d.stateNode.implementation === m.implementation) {
                      t(
                        c,
                        d.sibling
                      ), y = o(d, m.children || []), y.return = c, c = y;
                      break e;
                    } else {
                      t(c, d);
                      break;
                    }
                  else a(c, d);
                  d = d.sibling;
                }
                y = Df(m, c.mode, y), y.return = c, c = y;
              }
              return s(c);
            case ot:
              return m = qt(m), k(
                c,
                d,
                m,
                y
              );
          }
          if (Lo(m))
            return w(
              c,
              d,
              m,
              y
            );
          if (io(m)) {
            if (A = io(m), typeof A != "function") throw Error(S(150));
            return m = A.call(m), C(
              c,
              d,
              m,
              y
            );
          }
          if (typeof m.then == "function")
            return k(
              c,
              d,
              Bu(m),
              y
            );
          if (m.$$typeof === Fa)
            return k(
              c,
              d,
              Tu(c, m),
              y
            );
          Du(c, m);
        }
        return typeof m == "string" && m !== "" || typeof m == "number" || typeof m == "bigint" ? (m = "" + m, d !== null && d.tag === 6 ? (t(c, d.sibling), y = o(d, m), y.return = c, c = y) : (t(c, d), y = Bf(m, c.mode, y), y.return = c, c = y), s(c)) : t(c, d);
      }
      return function(c, d, m, y) {
        try {
          Po = 0;
          var A = k(
            c,
            d,
            m,
            y
          );
          return Bl = null, A;
        } catch (I) {
          if (I === Kl || I === Hs) throw I;
          var B = Qe(29, I, null, c.mode);
          return B.lanes = y, B.return = c, B;
        }
      };
    }
    var Kt = tp(!0), lp = tp(!1), ut = !1;
    function pr(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null
      };
    }
    function wi(e, a) {
      e = e.updateQueue, a.updateQueue === e && (a.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        callbacks: null
      });
    }
    function Lt(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function yt(e, a, t) {
      var l = e.updateQueue;
      if (l === null) return null;
      if (l = l.shared, (X & 2) !== 0) {
        var o = l.pending;
        return o === null ? a.next = a : (a.next = o.next, o.next = a), l.pending = a, a = ss(e), Yc(e, null, t), a;
      }
      return Es(e, l, a, t), ss(e);
    }
    function Io(e, a, t) {
      if (a = a.updateQueue, a !== null && (a = a.shared, (t & 4194048) !== 0)) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, bc(e, t);
      }
    }
    function Of(e, a) {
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
    var bi = !1;
    function ko() {
      if (bi) {
        var e = Tl;
        if (e !== null) throw e;
      }
    }
    function Ao(e, a, t, l) {
      bi = !1;
      var o = e.updateQueue;
      ut = !1;
      var u = o.firstBaseUpdate, s = o.lastBaseUpdate, f = o.shared.pending;
      if (f !== null) {
        o.shared.pending = null;
        var i = f, r = i.next;
        i.next = null, s === null ? u = r : s.next = r, s = i;
        var g = e.alternate;
        g !== null && (g = g.updateQueue, f = g.lastBaseUpdate, f !== s && (f === null ? g.firstBaseUpdate = r : f.next = r, g.lastBaseUpdate = i));
      }
      if (u !== null) {
        var L = o.baseState;
        s = 0, g = r = i = null, f = u;
        do {
          var n = f.lane & -536870913, h = n !== f.lane;
          if (h ? (P & n) === n : (l & n) === n) {
            n !== 0 && n === Ul && (bi = !0), g !== null && (g = g.next = {
              lane: 0,
              tag: f.tag,
              payload: f.payload,
              callback: null,
              next: null
            });
            e: {
              var w = e, C = f;
              n = a;
              var k = t;
              switch (C.tag) {
                case 1:
                  if (w = C.payload, typeof w == "function") {
                    L = w.call(k, L, n);
                    break e;
                  }
                  L = w;
                  break e;
                case 3:
                  w.flags = w.flags & -65537 | 128;
                case 0:
                  if (w = C.payload, n = typeof w == "function" ? w.call(k, L, n) : w, n == null) break e;
                  L = le({}, L, n);
                  break e;
                case 2:
                  ut = !0;
              }
            }
            n = f.callback, n !== null && (e.flags |= 64, h && (e.flags |= 8192), h = o.callbacks, h === null ? o.callbacks = [n] : h.push(n));
          } else
            h = {
              lane: n,
              tag: f.tag,
              payload: f.payload,
              callback: f.callback,
              next: null
            }, g === null ? (r = g = h, i = L) : g = g.next = h, s |= n;
          if (f = f.next, f === null) {
            if (f = o.shared.pending, f === null)
              break;
            h = f, f = h.next, h.next = null, o.lastBaseUpdate = h, o.shared.pending = null;
          }
        } while (!0);
        g === null && (i = L), o.baseState = i, o.firstBaseUpdate = r, o.lastBaseUpdate = g, u === null && (o.shared.lanes = 0), At |= s, e.lanes = s, e.memoizedState = L;
      }
    }
    function op(e, a) {
      if (typeof e != "function")
        throw Error(S(191, e));
      e.call(a);
    }
    function up(e, a) {
      var t = e.callbacks;
      if (t !== null)
        for (e.callbacks = null, e = 0; e < t.length; e++)
          op(t[e], a);
    }
    var zl = Ta(null), ds = Ta(0);
    function mn(e, a) {
      e = Qa, $(ds, e), $(zl, a), Qa = e | a.baseLanes;
    }
    function Si() {
      $(ds, Qa), $(zl, zl.current);
    }
    function mr() {
      Qa = ds.current, Ie(zl), Ie(ds);
    }
    var oa = Ta(null), pa = null;
    function ft(e) {
      var a = e.alternate;
      $(de, de.current & 1), $(oa, e), pa === null && (a === null || zl.current !== null || a.memoizedState !== null) && (pa = e);
    }
    function Ci(e) {
      $(de, de.current), $(oa, e), pa === null && (pa = e);
    }
    function sp(e) {
      e.tag === 22 ? ($(de, de.current), $(oa, e), pa === null && (pa = e)) : it(e);
    }
    function it() {
      $(de, de.current), $(oa, oa.current);
    }
    function Ze(e) {
      Ie(oa), pa === e && (pa = null), Ie(de);
    }
    var de = Ta(0);
    function ns(e) {
      for (var a = e; a !== null; ) {
        if (a.tag === 13) {
          var t = a.memoizedState;
          if (t !== null && (t = t.dehydrated, t === null || Gi(t) || _i(t)))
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
    var Ya = 0, H = null, Q = null, pe = null, cs = !1, Dl = !1, Yt = !1, ps = 0, Fo = 0, Rl = null, V0 = 0;
    function ie() {
      throw Error(S(321));
    }
    function hr(e, a) {
      if (a === null) return !1;
      for (var t = 0; t < a.length && t < e.length; t++)
        if (!la(e[t], a[t])) return !1;
      return !0;
    }
    function gr(e, a, t, l, o, u) {
      return Ya = u, H = a, a.memoizedState = null, a.updateQueue = null, a.lanes = 0, O.H = e === null || e.memoizedState === null ? zp : Ar, Yt = !1, u = t(l, o), Yt = !1, Dl && (u = ip(
        a,
        t,
        l,
        o
      )), fp(e), u;
    }
    function fp(e) {
      O.H = Go;
      var a = Q !== null && Q.next !== null;
      if (Ya = 0, pe = Q = H = null, cs = !1, Fo = 0, Rl = null, a) throw Error(S(300));
      e === null || ge || (e = e.dependencies, e !== null && is(e) && (ge = !0));
    }
    function ip(e, a, t, l) {
      H = e;
      var o = 0;
      do {
        if (Dl && (Rl = null), Fo = 0, Dl = !1, 25 <= o) throw Error(S(301));
        if (o += 1, pe = Q = null, e.updateQueue != null) {
          var u = e.updateQueue;
          u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
        }
        O.H = qp, u = a(t, l);
      } while (Dl);
      return u;
    }
    function W0() {
      var e = O.H, a = e.useState()[0];
      return a = typeof a.then == "function" ? au(a) : a, e = e.useState()[0], (Q !== null ? Q.memoizedState : null) !== e && (H.flags |= 1024), a;
    }
    function Lr() {
      var e = ps !== 0;
      return ps = 0, e;
    }
    function yr(e, a, t) {
      a.updateQueue = e.updateQueue, a.flags &= -2053, e.lanes &= ~t;
    }
    function xr(e) {
      if (cs) {
        for (e = e.memoizedState; e !== null; ) {
          var a = e.queue;
          a !== null && (a.pending = null), e = e.next;
        }
        cs = !1;
      }
      Ya = 0, pe = Q = H = null, Dl = !1, Fo = ps = 0, Rl = null;
    }
    function Fe() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return pe === null ? H.memoizedState = pe = e : pe = pe.next = e, pe;
    }
    function ne() {
      if (Q === null) {
        var e = H.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = Q.next;
      var a = pe === null ? H.memoizedState : pe.next;
      if (a !== null)
        pe = a, Q = e;
      else {
        if (e === null)
          throw H.alternate === null ? Error(S(467)) : Error(S(310));
        Q = e, e = {
          memoizedState: Q.memoizedState,
          baseState: Q.baseState,
          baseQueue: Q.baseQueue,
          queue: Q.queue,
          next: null
        }, pe === null ? H.memoizedState = pe = e : pe = pe.next = e;
      }
      return pe;
    }
    function Us() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function au(e) {
      var a = Fo;
      return Fo += 1, Rl === null && (Rl = []), e = ap(Rl, e, a), a = H, (pe === null ? a.memoizedState : pe.next) === null && (a = a.alternate, O.H = a === null || a.memoizedState === null ? zp : Ar), e;
    }
    function zs(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return au(e);
        if (e.$$typeof === Fa) return Re(e);
      }
      throw Error(S(438, String(e)));
    }
    function wr(e) {
      var a = null, t = H.updateQueue;
      if (t !== null && (a = t.memoCache), a == null) {
        var l = H.alternate;
        l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (a = {
          data: l.data.map(function(o) {
            return o.slice();
          }),
          index: 0
        })));
      }
      if (a == null && (a = { data: [], index: 0 }), t === null && (t = Us(), H.updateQueue = t), t.memoCache = a, t = a.data[a.index], t === void 0)
        for (t = a.data[a.index] = Array(e), l = 0; l < e; l++)
          t[l] = D1;
      return a.index++, t;
    }
    function ja(e, a) {
      return typeof a == "function" ? a(e) : a;
    }
    function Vu(e) {
      var a = ne();
      return br(a, Q, e);
    }
    function br(e, a, t) {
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
          var L = r.lane & -536870913;
          if (L !== r.lane ? (P & L) === L : (Ya & L) === L) {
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
              }), L === Ul && (g = !0);
            else if ((Ya & n) === n) {
              r = r.next, n === Ul && (g = !0);
              continue;
            } else
              L = {
                lane: 0,
                revertLane: r.revertLane,
                gesture: null,
                action: r.action,
                hasEagerState: r.hasEagerState,
                eagerState: r.eagerState,
                next: null
              }, i === null ? (f = i = L, s = u) : i = i.next = L, H.lanes |= n, At |= n;
            L = r.action, Yt && t(u, L), u = r.hasEagerState ? r.eagerState : t(u, L);
          } else
            n = {
              lane: L,
              revertLane: r.revertLane,
              gesture: r.gesture,
              action: r.action,
              hasEagerState: r.hasEagerState,
              eagerState: r.eagerState,
              next: null
            }, i === null ? (f = i = n, s = u) : i = i.next = n, H.lanes |= L, At |= L;
          r = r.next;
        } while (r !== null && r !== a);
        if (i === null ? s = u : i.next = f, !la(u, e.memoizedState) && (ge = !0, g && (t = Tl, t !== null)))
          throw t;
        e.memoizedState = u, e.baseState = s, e.baseQueue = i, l.lastRenderedState = u;
      }
      return o === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
    }
    function Ef(e) {
      var a = ne(), t = a.queue;
      if (t === null) throw Error(S(311));
      t.lastRenderedReducer = e;
      var l = t.dispatch, o = t.pending, u = a.memoizedState;
      if (o !== null) {
        t.pending = null;
        var s = o = o.next;
        do
          u = e(u, s.action), s = s.next;
        while (s !== o);
        la(u, a.memoizedState) || (ge = !0), a.memoizedState = u, a.baseQueue === null && (a.baseState = u), t.lastRenderedState = u;
      }
      return [u, l];
    }
    function rp(e, a, t) {
      var l = H, o = ne(), u = G;
      if (u) {
        if (t === void 0) throw Error(S(407));
        t = t();
      } else t = a();
      var s = !la(
        (Q || o).memoizedState,
        t
      );
      if (s && (o.memoizedState = t, ge = !0), o = o.queue, Sr(cp.bind(null, l, o, e), [
        e
      ]), o.getSnapshot !== a || s || pe !== null && pe.memoizedState.tag & 1) {
        if (l.flags |= 2048, ql(
          9,
          { destroy: void 0 },
          np.bind(
            null,
            l,
            o,
            t,
            a
          ),
          null
        ), J === null) throw Error(S(349));
        u || (Ya & 127) !== 0 || dp(l, a, t);
      }
      return t;
    }
    function dp(e, a, t) {
      e.flags |= 16384, e = { getSnapshot: a, value: t }, a = H.updateQueue, a === null ? (a = Us(), H.updateQueue = a, a.stores = [e]) : (t = a.stores, t === null ? a.stores = [e] : t.push(e));
    }
    function np(e, a, t, l) {
      a.value = t, a.getSnapshot = l, pp(a) && mp(e);
    }
    function cp(e, a, t) {
      return t(function() {
        pp(a) && mp(e);
      });
    }
    function pp(e) {
      var a = e.getSnapshot;
      e = e.value;
      try {
        var t = a();
        return !la(e, t);
      } catch {
        return !0;
      }
    }
    function mp(e) {
      var a = $t(e, 2);
      a !== null && We(a, e, 2);
    }
    function vi(e) {
      var a = Fe();
      if (typeof e == "function") {
        var t = e;
        if (e = t(), Yt) {
          dt(!0);
          try {
            t();
          } finally {
            dt(!1);
          }
        }
      }
      return a.memoizedState = a.baseState = e, a.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ja,
        lastRenderedState: e
      }, a;
    }
    function hp(e, a, t, l) {
      return e.baseState = t, br(
        e,
        Q,
        typeof l == "function" ? l : ja
      );
    }
    function K0(e, a, t, l, o) {
      if (Ns(e)) throw Error(S(485));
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
        O.T !== null ? t(!0) : u.isTransition = !1, l(u), t = a.pending, t === null ? (u.next = a.pending = u, gp(a, u)) : (u.next = t.next, a.pending = t.next = u);
      }
    }
    function gp(e, a) {
      var t = a.action, l = a.payload, o = e.state;
      if (a.isTransition) {
        var u = O.T, s = {};
        O.T = s;
        try {
          var f = t(o, l), i = O.S;
          i !== null && i(s, f), hn(e, a, f);
        } catch (r) {
          Ii(e, a, r);
        } finally {
          u !== null && s.types !== null && (u.types = s.types), O.T = u;
        }
      } else
        try {
          u = t(o, l), hn(e, a, u);
        } catch (r) {
          Ii(e, a, r);
        }
    }
    function hn(e, a, t) {
      t !== null && typeof t == "object" && typeof t.then == "function" ? t.then(
        function(l) {
          gn(e, a, l);
        },
        function(l) {
          return Ii(e, a, l);
        }
      ) : gn(e, a, t);
    }
    function gn(e, a, t) {
      a.status = "fulfilled", a.value = t, Lp(a), e.state = t, a = e.pending, a !== null && (t = a.next, t === a ? e.pending = null : (t = t.next, a.next = t, gp(e, t)));
    }
    function Ii(e, a, t) {
      var l = e.pending;
      if (e.pending = null, l !== null) {
        l = l.next;
        do
          a.status = "rejected", a.reason = t, Lp(a), a = a.next;
        while (a !== l);
      }
      e.action = null;
    }
    function Lp(e) {
      e = e.listeners;
      for (var a = 0; a < e.length; a++) (0, e[a])();
    }
    function yp(e, a) {
      return a;
    }
    function Ln(e, a) {
      if (G) {
        var t = J.formState;
        if (t !== null) {
          e: {
            var l = H;
            if (G) {
              if (te) {
                a: {
                  for (var o = te, u = ca; o.nodeType !== 8; ) {
                    if (!u) {
                      o = null;
                      break a;
                    }
                    if (o = ma(
                      o.nextSibling
                    ), o === null) {
                      o = null;
                      break a;
                    }
                  }
                  u = o.data, o = u === "F!" || u === "F" ? o : null;
                }
                if (o) {
                  te = ma(
                    o.nextSibling
                  ), l = o.data === "F!";
                  break e;
                }
              }
              It(l);
            }
            l = !1;
          }
          l && (a = t[0]);
        }
      }
      return t = Fe(), t.memoizedState = t.baseState = a, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: yp,
        lastRenderedState: a
      }, t.queue = l, t = Ep.bind(
        null,
        H,
        l
      ), l.dispatch = t, l = vi(!1), u = kr.bind(
        null,
        H,
        !1,
        l.queue
      ), l = Fe(), o = {
        state: a,
        dispatch: null,
        action: e,
        pending: null
      }, l.queue = o, t = K0.bind(
        null,
        H,
        o,
        u,
        t
      ), o.dispatch = t, l.memoizedState = e, [a, t, !1];
    }
    function yn(e) {
      var a = ne();
      return xp(a, Q, e);
    }
    function xp(e, a, t) {
      if (a = br(
        e,
        a,
        yp
      )[0], e = Vu(ja)[0], typeof a == "object" && a !== null && typeof a.then == "function")
        try {
          var l = au(a);
        } catch (s) {
          throw s === Kl ? Hs : s;
        }
      else l = a;
      a = ne();
      var o = a.queue, u = o.dispatch;
      return t !== a.memoizedState && (H.flags |= 2048, ql(
        9,
        { destroy: void 0 },
        Y0.bind(null, o, t),
        null
      )), [l, u, e];
    }
    function Y0(e, a) {
      e.action = a;
    }
    function xn(e) {
      var a = ne(), t = Q;
      if (t !== null)
        return xp(a, t, e);
      ne(), a = a.memoizedState, t = ne();
      var l = t.queue.dispatch;
      return t.memoizedState = e, [a, l, !1];
    }
    function ql(e, a, t, l) {
      return e = { tag: e, create: t, deps: l, inst: a, next: null }, a = H.updateQueue, a === null && (a = Us(), H.updateQueue = a), t = a.lastEffect, t === null ? a.lastEffect = e.next = e : (l = t.next, t.next = e, e.next = l, a.lastEffect = e), e;
    }
    function wp() {
      return ne().memoizedState;
    }
    function Wu(e, a, t, l) {
      var o = Fe();
      H.flags |= e, o.memoizedState = ql(
        1 | a,
        { destroy: void 0 },
        t,
        l === void 0 ? null : l
      );
    }
    function qs(e, a, t, l) {
      var o = ne();
      l = l === void 0 ? null : l;
      var u = o.memoizedState.inst;
      Q !== null && l !== null && hr(l, Q.memoizedState.deps) ? o.memoizedState = ql(a, u, t, l) : (H.flags |= e, o.memoizedState = ql(
        1 | a,
        u,
        t,
        l
      ));
    }
    function wn(e, a) {
      Wu(8390656, 8, e, a);
    }
    function Sr(e, a) {
      qs(2048, 8, e, a);
    }
    function j0(e) {
      H.flags |= 4;
      var a = H.updateQueue;
      if (a === null)
        a = Us(), H.updateQueue = a, a.events = [e];
      else {
        var t = a.events;
        t === null ? a.events = [e] : t.push(e);
      }
    }
    function bp(e) {
      var a = ne().memoizedState;
      return j0({ ref: a, nextImpl: e }), function() {
        if ((X & 2) !== 0) throw Error(S(440));
        return a.impl.apply(void 0, arguments);
      };
    }
    function Sp(e, a) {
      return qs(4, 2, e, a);
    }
    function Cp(e, a) {
      return qs(4, 4, e, a);
    }
    function vp(e, a) {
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
    function Ip(e, a, t) {
      t = t != null ? t.concat([e]) : null, qs(4, 4, vp.bind(null, a, e), t);
    }
    function Cr() {
    }
    function kp(e, a) {
      var t = ne();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      return a !== null && hr(a, l[1]) ? l[0] : (t.memoizedState = [e, a], e);
    }
    function Ap(e, a) {
      var t = ne();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      if (a !== null && hr(a, l[1]))
        return l[0];
      if (l = e(), Yt) {
        dt(!0);
        try {
          e();
        } finally {
          dt(!1);
        }
      }
      return t.memoizedState = [l, a], l;
    }
    function vr(e, a, t) {
      return t === void 0 || (Ya & 1073741824) !== 0 && (P & 261930) === 0 ? e.memoizedState = a : (e.memoizedState = t, e = hm(), H.lanes |= e, At |= e, t);
    }
    function Mp(e, a, t, l) {
      return la(t, a) ? t : zl.current !== null ? (e = vr(e, t, l), la(e, a) || (ge = !0), e) : (Ya & 42) === 0 || (Ya & 1073741824) !== 0 && (P & 261930) === 0 ? (ge = !0, e.memoizedState = t) : (e = hm(), H.lanes |= e, At |= e, a);
    }
    function Tp(e, a, t, l, o) {
      var u = V.p;
      V.p = u !== 0 && 8 > u ? u : 8;
      var s = O.T, f = {};
      O.T = f, kr(e, !1, a, t);
      try {
        var i = o(), r = O.S;
        if (r !== null && r(f, i), i !== null && typeof i == "object" && typeof i.then == "function") {
          var g = X0(
            i,
            l
          );
          Mo(
            e,
            a,
            g,
            ta(e)
          );
        } else
          Mo(
            e,
            a,
            l,
            ta(e)
          );
      } catch (L) {
        Mo(
          e,
          a,
          { then: function() {
          }, status: "rejected", reason: L },
          ta()
        );
      } finally {
        V.p = u, s !== null && f.types !== null && (s.types = f.types), O.T = s;
      }
    }
    function Z0() {
    }
    function ki(e, a, t, l) {
      if (e.tag !== 5) throw Error(S(476));
      var o = Bp(e).queue;
      Tp(
        e,
        o,
        a,
        Pt,
        t === null ? Z0 : function() {
          return Dp(e), t(l);
        }
      );
    }
    function Bp(e) {
      var a = e.memoizedState;
      if (a !== null) return a;
      a = {
        memoizedState: Pt,
        baseState: Pt,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ja,
          lastRenderedState: Pt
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
          lastRenderedReducer: ja,
          lastRenderedState: t
        },
        next: null
      }, e.memoizedState = a, e = e.alternate, e !== null && (e.memoizedState = a), a;
    }
    function Dp(e) {
      var a = Bp(e);
      a.next === null && (a = e.alternate.memoizedState), Mo(
        e,
        a.next.queue,
        {},
        ta()
      );
    }
    function Ir() {
      return Re(Vo);
    }
    function Rp() {
      return ne().memoizedState;
    }
    function Op() {
      return ne().memoizedState;
    }
    function Q0(e) {
      for (var a = e.return; a !== null; ) {
        switch (a.tag) {
          case 24:
          case 3:
            var t = ta();
            e = Lt(t);
            var l = yt(a, e, t);
            l !== null && (We(l, a, t), Io(l, a, t)), a = { cache: dr() }, e.payload = a;
            return;
        }
        a = a.return;
      }
    }
    function J0(e, a, t) {
      var l = ta();
      t = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Ns(e) ? Hp(a, t) : (t = sr(e, a, t, l), t !== null && (We(t, e, l), Up(t, a, l)));
    }
    function Ep(e, a, t) {
      var l = ta();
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
      if (Ns(e)) Hp(a, o);
      else {
        var u = e.alternate;
        if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = a.lastRenderedReducer, u !== null))
          try {
            var s = a.lastRenderedState, f = u(s, t);
            if (o.hasEagerState = !0, o.eagerState = f, la(f, s))
              return Es(e, a, o, 0), J === null && Os(), !1;
          } catch {
          }
        if (t = sr(e, a, o, l), t !== null)
          return We(t, e, l), Up(t, a, l), !0;
      }
      return !1;
    }
    function kr(e, a, t, l) {
      if (l = {
        lane: 2,
        revertLane: Hr(),
        gesture: null,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Ns(e)) {
        if (a) throw Error(S(479));
      } else
        a = sr(
          e,
          t,
          l,
          2
        ), a !== null && We(a, e, 2);
    }
    function Ns(e) {
      var a = e.alternate;
      return e === H || a !== null && a === H;
    }
    function Hp(e, a) {
      Dl = cs = !0;
      var t = e.pending;
      t === null ? a.next = a : (a.next = t.next, t.next = a), e.pending = a;
    }
    function Up(e, a, t) {
      if ((t & 4194048) !== 0) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, bc(e, t);
      }
    }
    var Go = {
      readContext: Re,
      use: zs,
      useCallback: ie,
      useContext: ie,
      useEffect: ie,
      useImperativeHandle: ie,
      useLayoutEffect: ie,
      useInsertionEffect: ie,
      useMemo: ie,
      useReducer: ie,
      useRef: ie,
      useState: ie,
      useDebugValue: ie,
      useDeferredValue: ie,
      useTransition: ie,
      useSyncExternalStore: ie,
      useId: ie,
      useHostTransitionStatus: ie,
      useFormState: ie,
      useActionState: ie,
      useOptimistic: ie,
      useMemoCache: ie,
      useCacheRefresh: ie
    };
    Go.useEffectEvent = ie;
    var zp = {
      readContext: Re,
      use: zs,
      useCallback: function(e, a) {
        return Fe().memoizedState = [
          e,
          a === void 0 ? null : a
        ], e;
      },
      useContext: Re,
      useEffect: wn,
      useImperativeHandle: function(e, a, t) {
        t = t != null ? t.concat([e]) : null, Wu(
          4194308,
          4,
          vp.bind(null, a, e),
          t
        );
      },
      useLayoutEffect: function(e, a) {
        return Wu(4194308, 4, e, a);
      },
      useInsertionEffect: function(e, a) {
        Wu(4, 2, e, a);
      },
      useMemo: function(e, a) {
        var t = Fe();
        a = a === void 0 ? null : a;
        var l = e();
        if (Yt) {
          dt(!0);
          try {
            e();
          } finally {
            dt(!1);
          }
        }
        return t.memoizedState = [l, a], l;
      },
      useReducer: function(e, a, t) {
        var l = Fe();
        if (t !== void 0) {
          var o = t(a);
          if (Yt) {
            dt(!0);
            try {
              t(a);
            } finally {
              dt(!1);
            }
          }
        } else o = a;
        return l.memoizedState = l.baseState = o, e = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: o
        }, l.queue = e, e = e.dispatch = J0.bind(
          null,
          H,
          e
        ), [l.memoizedState, e];
      },
      useRef: function(e) {
        var a = Fe();
        return e = { current: e }, a.memoizedState = e;
      },
      useState: function(e) {
        e = vi(e);
        var a = e.queue, t = Ep.bind(null, H, a);
        return a.dispatch = t, [e.memoizedState, t];
      },
      useDebugValue: Cr,
      useDeferredValue: function(e, a) {
        var t = Fe();
        return vr(t, e, a);
      },
      useTransition: function() {
        var e = vi(!1);
        return e = Tp.bind(
          null,
          H,
          e.queue,
          !0,
          !1
        ), Fe().memoizedState = e, [!1, e];
      },
      useSyncExternalStore: function(e, a, t) {
        var l = H, o = Fe();
        if (G) {
          if (t === void 0)
            throw Error(S(407));
          t = t();
        } else {
          if (t = a(), J === null)
            throw Error(S(349));
          (P & 127) !== 0 || dp(l, a, t);
        }
        o.memoizedState = t;
        var u = { value: t, getSnapshot: a };
        return o.queue = u, wn(cp.bind(null, l, u, e), [
          e
        ]), l.flags |= 2048, ql(
          9,
          { destroy: void 0 },
          np.bind(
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
        var e = Fe(), a = J.identifierPrefix;
        if (G) {
          var t = ka, l = Ia;
          t = (l & ~(1 << 32 - aa(l) - 1)).toString(32) + t, a = "_" + a + "R_" + t, t = ps++, 0 < t && (a += "H" + t.toString(32)), a += "_";
        } else
          t = V0++, a = "_" + a + "r_" + t.toString(32) + "_";
        return e.memoizedState = a;
      },
      useHostTransitionStatus: Ir,
      useFormState: Ln,
      useActionState: Ln,
      useOptimistic: function(e) {
        var a = Fe();
        a.memoizedState = a.baseState = e;
        var t = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null
        };
        return a.queue = t, a = kr.bind(
          null,
          H,
          !0,
          t
        ), t.dispatch = a, [e, a];
      },
      useMemoCache: wr,
      useCacheRefresh: function() {
        return Fe().memoizedState = Q0.bind(
          null,
          H
        );
      },
      useEffectEvent: function(e) {
        var a = Fe(), t = { impl: e };
        return a.memoizedState = t, function() {
          if ((X & 2) !== 0)
            throw Error(S(440));
          return t.impl.apply(void 0, arguments);
        };
      }
    }, Ar = {
      readContext: Re,
      use: zs,
      useCallback: kp,
      useContext: Re,
      useEffect: Sr,
      useImperativeHandle: Ip,
      useInsertionEffect: Sp,
      useLayoutEffect: Cp,
      useMemo: Ap,
      useReducer: Vu,
      useRef: wp,
      useState: function() {
        return Vu(ja);
      },
      useDebugValue: Cr,
      useDeferredValue: function(e, a) {
        var t = ne();
        return Mp(
          t,
          Q.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = Vu(ja)[0], a = ne().memoizedState;
        return [
          typeof e == "boolean" ? e : au(e),
          a
        ];
      },
      useSyncExternalStore: rp,
      useId: Rp,
      useHostTransitionStatus: Ir,
      useFormState: yn,
      useActionState: yn,
      useOptimistic: function(e, a) {
        var t = ne();
        return hp(t, Q, e, a);
      },
      useMemoCache: wr,
      useCacheRefresh: Op
    };
    Ar.useEffectEvent = bp;
    var qp = {
      readContext: Re,
      use: zs,
      useCallback: kp,
      useContext: Re,
      useEffect: Sr,
      useImperativeHandle: Ip,
      useInsertionEffect: Sp,
      useLayoutEffect: Cp,
      useMemo: Ap,
      useReducer: Ef,
      useRef: wp,
      useState: function() {
        return Ef(ja);
      },
      useDebugValue: Cr,
      useDeferredValue: function(e, a) {
        var t = ne();
        return Q === null ? vr(t, e, a) : Mp(
          t,
          Q.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = Ef(ja)[0], a = ne().memoizedState;
        return [
          typeof e == "boolean" ? e : au(e),
          a
        ];
      },
      useSyncExternalStore: rp,
      useId: Rp,
      useHostTransitionStatus: Ir,
      useFormState: xn,
      useActionState: xn,
      useOptimistic: function(e, a) {
        var t = ne();
        return Q !== null ? hp(t, Q, e, a) : (t.baseState = e, [e, t.queue.dispatch]);
      },
      useMemoCache: wr,
      useCacheRefresh: Op
    };
    qp.useEffectEvent = bp;
    function Hf(e, a, t, l) {
      a = e.memoizedState, t = t(l, a), t = t == null ? a : le({}, a, t), e.memoizedState = t, e.lanes === 0 && (e.updateQueue.baseState = t);
    }
    var Ai = {
      enqueueSetState: function(e, a, t) {
        e = e._reactInternals;
        var l = ta(), o = Lt(l);
        o.payload = a, t != null && (o.callback = t), a = yt(e, o, l), a !== null && (We(a, e, l), Io(a, e, l));
      },
      enqueueReplaceState: function(e, a, t) {
        e = e._reactInternals;
        var l = ta(), o = Lt(l);
        o.tag = 1, o.payload = a, t != null && (o.callback = t), a = yt(e, o, l), a !== null && (We(a, e, l), Io(a, e, l));
      },
      enqueueForceUpdate: function(e, a) {
        e = e._reactInternals;
        var t = ta(), l = Lt(t);
        l.tag = 2, a != null && (l.callback = a), a = yt(e, l, t), a !== null && (We(a, e, t), Io(a, e, t));
      }
    };
    function bn(e, a, t, l, o, u, s) {
      return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, s) : a.prototype && a.prototype.isPureReactComponent ? !zo(t, l) || !zo(o, u) : !0;
    }
    function Sn(e, a, t, l) {
      e = a.state, typeof a.componentWillReceiveProps == "function" && a.componentWillReceiveProps(t, l), typeof a.UNSAFE_componentWillReceiveProps == "function" && a.UNSAFE_componentWillReceiveProps(t, l), a.state !== e && Ai.enqueueReplaceState(a, a.state, null);
    }
    function jt(e, a) {
      var t = a;
      if ("ref" in a) {
        t = {};
        for (var l in a)
          l !== "ref" && (t[l] = a[l]);
      }
      if (e = e.defaultProps) {
        t === a && (t = le({}, t));
        for (var o in e)
          t[o] === void 0 && (t[o] = e[o]);
      }
      return t;
    }
    function Np(e) {
      us(e);
    }
    function Pp(e) {
      console.error(e);
    }
    function Fp(e) {
      us(e);
    }
    function ms(e, a) {
      try {
        var t = e.onUncaughtError;
        t(a.value, { componentStack: a.stack });
      } catch (l) {
        setTimeout(function() {
          throw l;
        });
      }
    }
    function Cn(e, a, t) {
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
    function Mi(e, a, t) {
      return t = Lt(t), t.tag = 3, t.payload = { element: null }, t.callback = function() {
        ms(e, a);
      }, t;
    }
    function Gp(e) {
      return e = Lt(e), e.tag = 3, e;
    }
    function _p(e, a, t, l) {
      var o = t.type.getDerivedStateFromError;
      if (typeof o == "function") {
        var u = l.value;
        e.payload = function() {
          return o(u);
        }, e.callback = function() {
          Cn(a, t, l);
        };
      }
      var s = t.stateNode;
      s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
        Cn(a, t, l), typeof o != "function" && (xt === null ? xt = /* @__PURE__ */ new Set([this]) : xt.add(this));
        var f = l.stack;
        this.componentDidCatch(l.value, {
          componentStack: f !== null ? f : ""
        });
      });
    }
    function $0(e, a, t, l, o) {
      if (t.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
        if (a = t.alternate, a !== null && Wl(
          a,
          t,
          o,
          !0
        ), t = oa.current, t !== null) {
          switch (t.tag) {
            case 31:
            case 13:
              return pa === null ? xs() : t.alternate === null && re === 0 && (re = 3), t.flags &= -257, t.flags |= 65536, t.lanes = o, l === rs ? t.flags |= 16384 : (a = t.updateQueue, a === null ? t.updateQueue = /* @__PURE__ */ new Set([l]) : a.add(l), Wf(e, l, o)), !1;
            case 22:
              return t.flags |= 65536, l === rs ? t.flags |= 16384 : (a = t.updateQueue, a === null ? (a = {
                transitions: null,
                markerInstances: null,
                retryQueue: /* @__PURE__ */ new Set([l])
              }, t.updateQueue = a) : (t = a.retryQueue, t === null ? a.retryQueue = /* @__PURE__ */ new Set([l]) : t.add(l)), Wf(e, l, o)), !1;
          }
          throw Error(S(435, t.tag));
        }
        return Wf(e, l, o), xs(), !1;
      }
      if (G)
        return a = oa.current, a !== null ? ((a.flags & 65536) === 0 && (a.flags |= 256), a.flags |= 65536, a.lanes = o, l !== hi && (e = Error(S(422), { cause: l }), No(na(e, t)))) : (l !== hi && (a = Error(S(423), {
          cause: l
        }), No(
          na(a, t)
        )), e = e.current.alternate, e.flags |= 65536, o &= -o, e.lanes |= o, l = na(l, t), o = Mi(
          e.stateNode,
          l,
          o
        ), Of(e, o), re !== 4 && (re = 2)), !1;
      var u = Error(S(520), { cause: l });
      if (u = na(u, t), Do === null ? Do = [u] : Do.push(u), re !== 4 && (re = 2), a === null) return !0;
      l = na(l, t), t = a;
      do {
        switch (t.tag) {
          case 3:
            return t.flags |= 65536, e = o & -o, t.lanes |= e, e = Mi(t.stateNode, l, e), Of(t, e), !1;
          case 1:
            if (a = t.type, u = t.stateNode, (t.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (xt === null || !xt.has(u))))
              return t.flags |= 65536, o &= -o, t.lanes |= o, o = Gp(o), _p(
                o,
                e,
                t,
                l
              ), Of(t, o), !1;
        }
        t = t.return;
      } while (t !== null);
      return !1;
    }
    var Mr = Error(S(461)), ge = !1;
    function Te(e, a, t, l) {
      a.child = e === null ? lp(a, null, t, l) : Kt(
        a,
        e.child,
        t,
        l
      );
    }
    function vn(e, a, t, l, o) {
      t = t.render;
      var u = a.ref;
      if ("ref" in l) {
        var s = {};
        for (var f in l)
          f !== "ref" && (s[f] = l[f]);
      } else s = l;
      return Wt(a), l = gr(
        e,
        a,
        t,
        s,
        u,
        o
      ), f = Lr(), e !== null && !ge ? (yr(e, a, o), Za(e, a, o)) : (G && f && ir(a), a.flags |= 1, Te(e, a, l, o), a.child);
    }
    function In(e, a, t, l, o) {
      if (e === null) {
        var u = t.type;
        return typeof u == "function" && !fr(u) && u.defaultProps === void 0 && t.compare === null ? (a.tag = 15, a.type = u, Xp(
          e,
          a,
          u,
          l,
          o
        )) : (e = _u(
          t.type,
          null,
          l,
          a,
          a.mode,
          o
        ), e.ref = a.ref, e.return = a, a.child = e);
      }
      if (u = e.child, !Tr(e, o)) {
        var s = u.memoizedProps;
        if (t = t.compare, t = t !== null ? t : zo, t(s, l) && e.ref === a.ref)
          return Za(e, a, o);
      }
      return a.flags |= 1, e = Xa(u, l), e.ref = a.ref, e.return = a, a.child = e;
    }
    function Xp(e, a, t, l, o) {
      if (e !== null) {
        var u = e.memoizedProps;
        if (zo(u, l) && e.ref === a.ref)
          if (ge = !1, a.pendingProps = l = u, Tr(e, o))
            (e.flags & 131072) !== 0 && (ge = !0);
          else
            return a.lanes = e.lanes, Za(e, a, o);
      }
      return Ti(
        e,
        a,
        t,
        l,
        o
      );
    }
    function Vp(e, a, t, l) {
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
          return kn(
            e,
            a,
            u,
            t,
            l
          );
        }
        if ((t & 536870912) !== 0)
          a.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Xu(
            a,
            u !== null ? u.cachePool : null
          ), u !== null ? mn(a, u) : Si(), sp(a);
        else
          return l = a.lanes = 536870912, kn(
            e,
            a,
            u !== null ? u.baseLanes | t : t,
            t,
            l
          );
      } else
        u !== null ? (Xu(a, u.cachePool), mn(a, u), it(a), a.memoizedState = null) : (e !== null && Xu(a, null), Si(), it(a));
      return Te(e, a, o, t), a.child;
    }
    function xo(e, a) {
      return e !== null && e.tag === 22 || a.stateNode !== null || (a.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), a.sibling;
    }
    function kn(e, a, t, l, o) {
      var u = nr();
      return u = u === null ? null : { parent: he._currentValue, pool: u }, a.memoizedState = {
        baseLanes: t,
        cachePool: u
      }, e !== null && Xu(a, null), Si(), sp(a), e !== null && Wl(e, a, l, !0), a.childLanes = o, null;
    }
    function Ku(e, a) {
      return a = hs(
        { mode: a.mode, children: a.children },
        e.mode
      ), a.ref = e.ref, e.child = a, a.return = e, a;
    }
    function An(e, a, t) {
      return Kt(a, e.child, null, t), e = Ku(a, a.pendingProps), e.flags |= 2, Ze(a), a.memoizedState = null, e;
    }
    function eg(e, a, t) {
      var l = a.pendingProps, o = (a.flags & 128) !== 0;
      if (a.flags &= -129, e === null) {
        if (G) {
          if (l.mode === "hidden")
            return e = Ku(a, l), a.lanes = 536870912, xo(null, e);
          if (Ci(a), (e = te) ? (e = zm(
            e,
            ca
          ), e = e !== null && e.data === "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: vt !== null ? { id: Ia, overflow: ka } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = Zc(e), t.return = a, a.child = t, De = a, te = null)) : e = null, e === null) throw It(a);
          return a.lanes = 536870912, null;
        }
        return Ku(a, l);
      }
      var u = e.memoizedState;
      if (u !== null) {
        var s = u.dehydrated;
        if (Ci(a), o)
          if (a.flags & 256)
            a.flags &= -257, a = An(
              e,
              a,
              t
            );
          else if (a.memoizedState !== null)
            a.child = e.child, a.flags |= 128, a = null;
          else throw Error(S(558));
        else if (ge || Wl(e, a, t, !1), o = (t & e.childLanes) !== 0, ge || o) {
          if (l = J, l !== null && (s = Sc(l, t), s !== 0 && s !== u.retryLane))
            throw u.retryLane = s, $t(e, s), We(l, e, s), Mr;
          xs(), a = An(
            e,
            a,
            t
          );
        } else
          e = u.treeContext, te = ma(s.nextSibling), De = a, G = !0, gt = null, ca = !1, e !== null && Jc(a, e), a = Ku(a, l), a.flags |= 4096;
        return a;
      }
      return e = Xa(e.child, {
        mode: l.mode,
        children: l.children
      }), e.ref = a.ref, a.child = e, e.return = a, e;
    }
    function Yu(e, a) {
      var t = a.ref;
      if (t === null)
        e !== null && e.ref !== null && (a.flags |= 4194816);
      else {
        if (typeof t != "function" && typeof t != "object")
          throw Error(S(284));
        (e === null || e.ref !== t) && (a.flags |= 4194816);
      }
    }
    function Ti(e, a, t, l, o) {
      return Wt(a), t = gr(
        e,
        a,
        t,
        l,
        void 0,
        o
      ), l = Lr(), e !== null && !ge ? (yr(e, a, o), Za(e, a, o)) : (G && l && ir(a), a.flags |= 1, Te(e, a, t, o), a.child);
    }
    function Mn(e, a, t, l, o, u) {
      return Wt(a), a.updateQueue = null, t = ip(
        a,
        l,
        t,
        o
      ), fp(e), l = Lr(), e !== null && !ge ? (yr(e, a, u), Za(e, a, u)) : (G && l && ir(a), a.flags |= 1, Te(e, a, t, u), a.child);
    }
    function Tn(e, a, t, l, o) {
      if (Wt(a), a.stateNode === null) {
        var u = Sl, s = t.contextType;
        typeof s == "object" && s !== null && (u = Re(s)), u = new t(l, u), a.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Ai, a.stateNode = u, u._reactInternals = a, u = a.stateNode, u.props = l, u.state = a.memoizedState, u.refs = {}, pr(a), s = t.contextType, u.context = typeof s == "object" && s !== null ? Re(s) : Sl, u.state = a.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (Hf(
          a,
          t,
          s,
          l
        ), u.state = a.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (s = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), s !== u.state && Ai.enqueueReplaceState(u, u.state, null), Ao(a, l, u, o), ko(), u.state = a.memoizedState), typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !0;
      } else if (e === null) {
        u = a.stateNode;
        var f = a.memoizedProps, i = jt(t, f);
        u.props = i;
        var r = u.context, g = t.contextType;
        s = Sl, typeof g == "object" && g !== null && (s = Re(g));
        var L = t.getDerivedStateFromProps;
        g = typeof L == "function" || typeof u.getSnapshotBeforeUpdate == "function", f = a.pendingProps !== f, g || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f || r !== s) && Sn(
          a,
          u,
          l,
          s
        ), ut = !1;
        var n = a.memoizedState;
        u.state = n, Ao(a, l, u, o), ko(), r = a.memoizedState, f || n !== r || ut ? (typeof L == "function" && (Hf(
          a,
          t,
          L,
          l
        ), r = a.memoizedState), (i = ut || bn(
          a,
          t,
          i,
          l,
          n,
          r,
          s
        )) ? (g || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (a.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), a.memoizedProps = l, a.memoizedState = r), u.props = l, u.state = r, u.context = s, l = i) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !1);
      } else {
        u = a.stateNode, wi(e, a), s = a.memoizedProps, g = jt(t, s), u.props = g, L = a.pendingProps, n = u.context, r = t.contextType, i = Sl, typeof r == "object" && r !== null && (i = Re(r)), f = t.getDerivedStateFromProps, (r = typeof f == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s !== L || n !== i) && Sn(
          a,
          u,
          l,
          i
        ), ut = !1, n = a.memoizedState, u.state = n, Ao(a, l, u, o), ko();
        var h = a.memoizedState;
        s !== L || n !== h || ut || e !== null && e.dependencies !== null && is(e.dependencies) ? (typeof f == "function" && (Hf(
          a,
          t,
          f,
          l
        ), h = a.memoizedState), (g = ut || bn(
          a,
          t,
          g,
          l,
          n,
          h,
          i
        ) || e !== null && e.dependencies !== null && is(e.dependencies)) ? (r || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, h, i), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
          l,
          h,
          i
        )), typeof u.componentDidUpdate == "function" && (a.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (a.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && n === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && n === e.memoizedState || (a.flags |= 1024), a.memoizedProps = l, a.memoizedState = h), u.props = l, u.state = h, u.context = i, l = g) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && n === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && n === e.memoizedState || (a.flags |= 1024), l = !1);
      }
      return u = l, Yu(e, a), l = (a.flags & 128) !== 0, u || l ? (u = a.stateNode, t = l && typeof t.getDerivedStateFromError != "function" ? null : u.render(), a.flags |= 1, e !== null && l ? (a.child = Kt(
        a,
        e.child,
        null,
        o
      ), a.child = Kt(
        a,
        null,
        t,
        o
      )) : Te(e, a, t, o), a.memoizedState = u.state, e = a.child) : e = Za(
        e,
        a,
        o
      ), e;
    }
    function Bn(e, a, t, l) {
      return Vt(), a.flags |= 256, Te(e, a, t, l), a.child;
    }
    var Uf = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    };
    function zf(e) {
      return { baseLanes: e, cachePool: ep() };
    }
    function qf(e, a, t) {
      return e = e !== null ? e.childLanes & ~t : 0, a && (e |= Je), e;
    }
    function Wp(e, a, t) {
      var l = a.pendingProps, o = !1, u = (a.flags & 128) !== 0, s;
      if ((s = u) || (s = e !== null && e.memoizedState === null ? !1 : (de.current & 2) !== 0), s && (o = !0, a.flags &= -129), s = (a.flags & 32) !== 0, a.flags &= -33, e === null) {
        if (G) {
          if (o ? ft(a) : it(a), (e = te) ? (e = zm(
            e,
            ca
          ), e = e !== null && e.data !== "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: vt !== null ? { id: Ia, overflow: ka } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = Zc(e), t.return = a, a.child = t, De = a, te = null)) : e = null, e === null) throw It(a);
          return _i(e) ? a.lanes = 32 : a.lanes = 536870912, null;
        }
        var f = l.children;
        return l = l.fallback, o ? (it(a), o = a.mode, f = hs(
          { mode: "hidden", children: f },
          o
        ), l = Ft(
          l,
          o,
          t,
          null
        ), f.return = a, l.return = a, f.sibling = l, a.child = f, l = a.child, l.memoizedState = zf(t), l.childLanes = qf(
          e,
          s,
          t
        ), a.memoizedState = Uf, xo(null, l)) : (ft(a), Bi(a, f));
      }
      var i = e.memoizedState;
      if (i !== null && (f = i.dehydrated, f !== null)) {
        if (u)
          a.flags & 256 ? (ft(a), a.flags &= -257, a = Nf(
            e,
            a,
            t
          )) : a.memoizedState !== null ? (it(a), a.child = e.child, a.flags |= 128, a = null) : (it(a), f = l.fallback, o = a.mode, l = hs(
            { mode: "visible", children: l.children },
            o
          ), f = Ft(
            f,
            o,
            t,
            null
          ), f.flags |= 2, l.return = a, f.return = a, l.sibling = f, a.child = l, Kt(
            a,
            e.child,
            null,
            t
          ), l = a.child, l.memoizedState = zf(t), l.childLanes = qf(
            e,
            s,
            t
          ), a.memoizedState = Uf, a = xo(null, l));
        else if (ft(a), _i(f)) {
          if (s = f.nextSibling && f.nextSibling.dataset, s) var r = s.dgst;
          s = r, l = Error(S(419)), l.stack = "", l.digest = s, No({ value: l, source: null, stack: null }), a = Nf(
            e,
            a,
            t
          );
        } else if (ge || Wl(e, a, t, !1), s = (t & e.childLanes) !== 0, ge || s) {
          if (s = J, s !== null && (l = Sc(s, t), l !== 0 && l !== i.retryLane))
            throw i.retryLane = l, $t(e, l), We(s, e, l), Mr;
          Gi(f) || xs(), a = Nf(
            e,
            a,
            t
          );
        } else
          Gi(f) ? (a.flags |= 192, a.child = e.child, a = null) : (e = i.treeContext, te = ma(
            f.nextSibling
          ), De = a, G = !0, gt = null, ca = !1, e !== null && Jc(a, e), a = Bi(
            a,
            l.children
          ), a.flags |= 4096);
        return a;
      }
      return o ? (it(a), f = l.fallback, o = a.mode, i = e.child, r = i.sibling, l = Xa(i, {
        mode: "hidden",
        children: l.children
      }), l.subtreeFlags = i.subtreeFlags & 65011712, r !== null ? f = Xa(
        r,
        f
      ) : (f = Ft(
        f,
        o,
        t,
        null
      ), f.flags |= 2), f.return = a, l.return = a, l.sibling = f, a.child = l, xo(null, l), l = a.child, f = e.child.memoizedState, f === null ? f = zf(t) : (o = f.cachePool, o !== null ? (i = he._currentValue, o = o.parent !== i ? { parent: i, pool: i } : o) : o = ep(), f = {
        baseLanes: f.baseLanes | t,
        cachePool: o
      }), l.memoizedState = f, l.childLanes = qf(
        e,
        s,
        t
      ), a.memoizedState = Uf, xo(e.child, l)) : (ft(a), t = e.child, e = t.sibling, t = Xa(t, {
        mode: "visible",
        children: l.children
      }), t.return = a, t.sibling = null, e !== null && (s = a.deletions, s === null ? (a.deletions = [e], a.flags |= 16) : s.push(e)), a.child = t, a.memoizedState = null, t);
    }
    function Bi(e, a) {
      return a = hs(
        { mode: "visible", children: a },
        e.mode
      ), a.return = e, e.child = a;
    }
    function hs(e, a) {
      return e = Qe(22, e, null, a), e.lanes = 0, e;
    }
    function Nf(e, a, t) {
      return Kt(a, e.child, null, t), e = Bi(
        a,
        a.pendingProps.children
      ), e.flags |= 2, a.memoizedState = null, e;
    }
    function Dn(e, a, t) {
      e.lanes |= a;
      var l = e.alternate;
      l !== null && (l.lanes |= a), Li(e.return, a, t);
    }
    function Pf(e, a, t, l, o, u) {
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
    function Kp(e, a, t) {
      var l = a.pendingProps, o = l.revealOrder, u = l.tail;
      l = l.children;
      var s = de.current, f = (s & 2) !== 0;
      if (f ? (s = s & 1 | 2, a.flags |= 128) : s &= 1, $(de, s), Te(e, a, l, t), l = G ? qo : 0, !f && e !== null && (e.flags & 128) !== 0)
        e: for (e = a.child; e !== null; ) {
          if (e.tag === 13)
            e.memoizedState !== null && Dn(e, t, a);
          else if (e.tag === 19)
            Dn(e, t, a);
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
            e = t.alternate, e !== null && ns(e) === null && (o = t), t = t.sibling;
          t = o, t === null ? (o = a.child, a.child = null) : (o = t.sibling, t.sibling = null), Pf(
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
            if (e = o.alternate, e !== null && ns(e) === null) {
              a.child = o;
              break;
            }
            e = o.sibling, o.sibling = t, t = o, o = e;
          }
          Pf(
            a,
            !0,
            t,
            null,
            u,
            l
          );
          break;
        case "together":
          Pf(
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
    function Za(e, a, t) {
      if (e !== null && (a.dependencies = e.dependencies), At |= a.lanes, (t & a.childLanes) === 0)
        if (e !== null) {
          if (Wl(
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
        for (e = a.child, t = Xa(e, e.pendingProps), a.child = t, t.return = a; e.sibling !== null; )
          e = e.sibling, t = t.sibling = Xa(e, e.pendingProps), t.return = a;
        t.sibling = null;
      }
      return a.child;
    }
    function Tr(e, a) {
      return (e.lanes & a) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && is(e)));
    }
    function ag(e, a, t) {
      switch (a.tag) {
        case 3:
          as(a, a.stateNode.containerInfo), st(a, he, e.memoizedState.cache), Vt();
          break;
        case 27:
        case 5:
          oi(a);
          break;
        case 4:
          as(a, a.stateNode.containerInfo);
          break;
        case 10:
          st(
            a,
            a.type,
            a.memoizedProps.value
          );
          break;
        case 31:
          if (a.memoizedState !== null)
            return a.flags |= 128, Ci(a), null;
          break;
        case 13:
          var l = a.memoizedState;
          if (l !== null)
            return l.dehydrated !== null ? (ft(a), a.flags |= 128, null) : (t & a.child.childLanes) !== 0 ? Wp(e, a, t) : (ft(a), e = Za(
              e,
              a,
              t
            ), e !== null ? e.sibling : null);
          ft(a);
          break;
        case 19:
          var o = (e.flags & 128) !== 0;
          if (l = (t & a.childLanes) !== 0, l || (Wl(
            e,
            a,
            t,
            !1
          ), l = (t & a.childLanes) !== 0), o) {
            if (l)
              return Kp(
                e,
                a,
                t
              );
            a.flags |= 128;
          }
          if (o = a.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), $(de, de.current), l) break;
          return null;
        case 22:
          return a.lanes = 0, Vp(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          st(a, he, e.memoizedState.cache);
      }
      return Za(e, a, t);
    }
    function Yp(e, a, t) {
      if (e !== null)
        if (e.memoizedProps !== a.pendingProps)
          ge = !0;
        else {
          if (!Tr(e, t) && (a.flags & 128) === 0)
            return ge = !1, ag(
              e,
              a,
              t
            );
          ge = (e.flags & 131072) !== 0;
        }
      else
        ge = !1, G && (a.flags & 1048576) !== 0 && Qc(a, qo, a.index);
      switch (a.lanes = 0, a.tag) {
        case 16:
          e: {
            var l = a.pendingProps;
            if (e = qt(a.elementType), a.type = e, typeof e == "function")
              fr(e) ? (l = jt(e, l), a.tag = 1, a = Tn(
                null,
                a,
                e,
                l,
                t
              )) : (a.tag = 0, a = Ti(
                null,
                a,
                e,
                l,
                t
              ));
            else {
              if (e != null) {
                var o = e.$$typeof;
                if (o === Ki) {
                  a.tag = 11, a = vn(
                    null,
                    a,
                    e,
                    l,
                    t
                  );
                  break e;
                } else if (o === Yi) {
                  a.tag = 14, a = In(
                    null,
                    a,
                    e,
                    l,
                    t
                  );
                  break e;
                }
              }
              throw a = ti(e) || e, Error(S(306, a, ""));
            }
          }
          return a;
        case 0:
          return Ti(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 1:
          return l = a.type, o = jt(
            l,
            a.pendingProps
          ), Tn(
            e,
            a,
            l,
            o,
            t
          );
        case 3:
          e: {
            if (as(
              a,
              a.stateNode.containerInfo
            ), e === null) throw Error(S(387));
            l = a.pendingProps;
            var u = a.memoizedState;
            o = u.element, wi(e, a), Ao(a, l, null, t);
            var s = a.memoizedState;
            if (l = s.cache, st(a, he, l), l !== u.cache && yi(
              a,
              [he],
              t,
              !0
            ), ko(), l = s.element, u.isDehydrated)
              if (u = {
                element: l,
                isDehydrated: !1,
                cache: s.cache
              }, a.updateQueue.baseState = u, a.memoizedState = u, a.flags & 256) {
                a = Bn(
                  e,
                  a,
                  l,
                  t
                );
                break e;
              } else if (l !== o) {
                o = na(
                  Error(S(424)),
                  a
                ), No(o), a = Bn(
                  e,
                  a,
                  l,
                  t
                );
                break e;
              } else
                for (e = a.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, te = ma(e.firstChild), De = a, G = !0, gt = null, ca = !0, t = lp(
                  a,
                  null,
                  l,
                  t
                ), a.child = t; t; )
                  t.flags = t.flags & -3 | 4096, t = t.sibling;
            else {
              if (Vt(), l === o) {
                a = Za(
                  e,
                  a,
                  t
                );
                break e;
              }
              Te(e, a, l, t);
            }
            a = a.child;
          }
          return a;
        case 26:
          return Yu(e, a), e === null ? (t = $n(
            a.type,
            null,
            a.pendingProps,
            null
          )) ? a.memoizedState = t : G || (t = a.type, e = a.pendingProps, l = Cs(
            ht.current
          ).createElement(t), l[Be] = a, l[Ke] = e, Oe(l, t, e), ve(l), a.stateNode = l) : a.memoizedState = $n(
            a.type,
            e.memoizedProps,
            a.pendingProps,
            e.memoizedState
          ), null;
        case 27:
          return oi(a), e === null && G && (l = a.stateNode = qm(
            a.type,
            a.pendingProps,
            ht.current
          ), De = a, ca = !0, o = te, Tt(a.type) ? (Xi = o, te = ma(l.firstChild)) : te = o), Te(
            e,
            a,
            a.pendingProps.children,
            t
          ), Yu(e, a), e === null && (a.flags |= 4194304), a.child;
        case 5:
          return e === null && G && ((o = l = te) && (l = Tg(
            l,
            a.type,
            a.pendingProps,
            ca
          ), l !== null ? (a.stateNode = l, De = a, te = ma(l.firstChild), ca = !1, o = !0) : o = !1), o || It(a)), oi(a), o = a.type, u = a.pendingProps, s = e !== null ? e.memoizedProps : null, l = u.children, Pi(o, u) ? l = null : s !== null && Pi(o, s) && (a.flags |= 32), a.memoizedState !== null && (o = gr(
            e,
            a,
            W0,
            null,
            null,
            t
          ), Vo._currentValue = o), Yu(e, a), Te(e, a, l, t), a.child;
        case 6:
          return e === null && G && ((e = t = te) && (t = Bg(
            t,
            a.pendingProps,
            ca
          ), t !== null ? (a.stateNode = t, De = a, te = null, e = !0) : e = !1), e || It(a)), null;
        case 13:
          return Wp(e, a, t);
        case 4:
          return as(
            a,
            a.stateNode.containerInfo
          ), l = a.pendingProps, e === null ? a.child = Kt(
            a,
            null,
            l,
            t
          ) : Te(e, a, l, t), a.child;
        case 11:
          return vn(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 7:
          return Te(
            e,
            a,
            a.pendingProps,
            t
          ), a.child;
        case 8:
          return Te(
            e,
            a,
            a.pendingProps.children,
            t
          ), a.child;
        case 12:
          return Te(
            e,
            a,
            a.pendingProps.children,
            t
          ), a.child;
        case 10:
          return l = a.pendingProps, st(a, a.type, l.value), Te(e, a, l.children, t), a.child;
        case 9:
          return o = a.type._context, l = a.pendingProps.children, Wt(a), o = Re(o), l = l(o), a.flags |= 1, Te(e, a, l, t), a.child;
        case 14:
          return In(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 15:
          return Xp(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 19:
          return Kp(e, a, t);
        case 31:
          return eg(e, a, t);
        case 22:
          return Vp(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          return Wt(a), l = Re(he), e === null ? (o = nr(), o === null && (o = J, u = dr(), o.pooledCache = u, u.refCount++, u !== null && (o.pooledCacheLanes |= t), o = u), a.memoizedState = { parent: l, cache: o }, pr(a), st(a, he, o)) : ((e.lanes & t) !== 0 && (wi(e, a), Ao(a, null, null, t), ko()), o = e.memoizedState, u = a.memoizedState, o.parent !== l ? (o = { parent: l, cache: l }, a.memoizedState = o, a.lanes === 0 && (a.memoizedState = a.updateQueue.baseState = o), st(a, he, l)) : (l = u.cache, st(a, he, l), l !== o.cache && yi(
            a,
            [he],
            t,
            !0
          ))), Te(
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
    function Ha(e) {
      e.flags |= 4;
    }
    function Ff(e, a, t, l, o) {
      if ((a = (e.mode & 32) !== 0) && (a = !1), a) {
        if (e.flags |= 16777216, (o & 335544128) === o)
          if (e.stateNode.complete) e.flags |= 8192;
          else if (ym()) e.flags |= 8192;
          else
            throw _t = rs, cr;
      } else e.flags &= -16777217;
    }
    function Rn(e, a) {
      if (a.type !== "stylesheet" || (a.state.loading & 4) !== 0)
        e.flags &= -16777217;
      else if (e.flags |= 16777216, !Fm(a))
        if (ym()) e.flags |= 8192;
        else
          throw _t = rs, cr;
    }
    function Ru(e, a) {
      a !== null && (e.flags |= 4), e.flags & 16384 && (a = e.tag !== 22 ? xc() : 536870912, e.lanes |= a, Nl |= a);
    }
    function co(e, a) {
      if (!G)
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
    function ae(e) {
      var a = e.alternate !== null && e.alternate.child === e.child, t = 0, l = 0;
      if (a)
        for (var o = e.child; o !== null; )
          t |= o.lanes | o.childLanes, l |= o.subtreeFlags & 65011712, l |= o.flags & 65011712, o.return = e, o = o.sibling;
      else
        for (o = e.child; o !== null; )
          t |= o.lanes | o.childLanes, l |= o.subtreeFlags, l |= o.flags, o.return = e, o = o.sibling;
      return e.subtreeFlags |= l, e.childLanes = t, a;
    }
    function tg(e, a, t) {
      var l = a.pendingProps;
      switch (rr(a), a.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return ae(a), null;
        case 1:
          return ae(a), null;
        case 3:
          return t = a.stateNode, l = null, e !== null && (l = e.memoizedState.cache), a.memoizedState.cache !== l && (a.flags |= 2048), Va(he), Ol(), t.pendingContext && (t.context = t.pendingContext, t.pendingContext = null), (e === null || e.child === null) && (dl(a) ? Ha(a) : e === null || e.memoizedState.isDehydrated && (a.flags & 256) === 0 || (a.flags |= 1024, Rf())), ae(a), null;
        case 26:
          var o = a.type, u = a.memoizedState;
          return e === null ? (Ha(a), u !== null ? (ae(a), Rn(a, u)) : (ae(a), Ff(
            a,
            o,
            null,
            l,
            t
          ))) : u ? u !== e.memoizedState ? (Ha(a), ae(a), Rn(a, u)) : (ae(a), a.flags &= -16777217) : (e = e.memoizedProps, e !== l && Ha(a), ae(a), Ff(
            a,
            o,
            e,
            l,
            t
          )), null;
        case 27:
          if (ts(a), t = ht.current, o = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && Ha(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(S(166));
              return ae(a), null;
            }
            e = Ma.current, dl(a) ? sn(a, e) : (e = qm(o, l, t), a.stateNode = e, Ha(a));
          }
          return ae(a), null;
        case 5:
          if (ts(a), o = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && Ha(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(S(166));
              return ae(a), null;
            }
            if (u = Ma.current, dl(a))
              sn(a, u);
            else {
              var s = Cs(
                ht.current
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
              u[Be] = a, u[Ke] = l;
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
              e: switch (Oe(u, o, l), o) {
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
              l && Ha(a);
            }
          }
          return ae(a), Ff(
            a,
            a.type,
            e === null ? null : e.memoizedProps,
            a.pendingProps,
            t
          ), null;
        case 6:
          if (e && a.stateNode != null)
            e.memoizedProps !== l && Ha(a);
          else {
            if (typeof l != "string" && a.stateNode === null)
              throw Error(S(166));
            if (e = ht.current, dl(a)) {
              if (e = a.stateNode, t = a.memoizedProps, l = null, o = De, o !== null)
                switch (o.tag) {
                  case 27:
                  case 5:
                    l = o.memoizedProps;
                }
              e[Be] = a, e = !!(e.nodeValue === t || l !== null && l.suppressHydrationWarning === !0 || Em(e.nodeValue, t)), e || It(a, !0);
            } else
              e = Cs(e).createTextNode(
                l
              ), e[Be] = a, a.stateNode = e;
          }
          return ae(a), null;
        case 31:
          if (t = a.memoizedState, e === null || e.memoizedState !== null) {
            if (l = dl(a), t !== null) {
              if (e === null) {
                if (!l) throw Error(S(318));
                if (e = a.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(S(557));
                e[Be] = a;
              } else
                Vt(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              ae(a), e = !1;
            } else
              t = Rf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = t), e = !0;
            if (!e)
              return a.flags & 256 ? (Ze(a), a) : (Ze(a), null);
            if ((a.flags & 128) !== 0)
              throw Error(S(558));
          }
          return ae(a), null;
        case 13:
          if (l = a.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (o = dl(a), l !== null && l.dehydrated !== null) {
              if (e === null) {
                if (!o) throw Error(S(318));
                if (o = a.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(S(317));
                o[Be] = a;
              } else
                Vt(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              ae(a), o = !1;
            } else
              o = Rf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), o = !0;
            if (!o)
              return a.flags & 256 ? (Ze(a), a) : (Ze(a), null);
          }
          return Ze(a), (a.flags & 128) !== 0 ? (a.lanes = t, a) : (t = l !== null, e = e !== null && e.memoizedState !== null, t && (l = a.child, o = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (o = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== o && (l.flags |= 2048)), t !== e && t && (a.child.flags |= 8192), Ru(a, a.updateQueue), ae(a), null);
        case 4:
          return Ol(), e === null && Ur(a.stateNode.containerInfo), ae(a), null;
        case 10:
          return Va(a.type), ae(a), null;
        case 19:
          if (Ie(de), l = a.memoizedState, l === null) return ae(a), null;
          if (o = (a.flags & 128) !== 0, u = l.rendering, u === null)
            if (o) co(l, !1);
            else {
              if (re !== 0 || e !== null && (e.flags & 128) !== 0)
                for (e = a.child; e !== null; ) {
                  if (u = ns(e), u !== null) {
                    for (a.flags |= 128, co(l, !1), e = u.updateQueue, a.updateQueue = e, Ru(a, e), a.subtreeFlags = 0, e = t, t = a.child; t !== null; )
                      jc(t, e), t = t.sibling;
                    return $(
                      de,
                      de.current & 1 | 2
                    ), G && Na(a, l.treeForkCount), a.child;
                  }
                  e = e.sibling;
                }
              l.tail !== null && $e() > Ls && (a.flags |= 128, o = !0, co(l, !1), a.lanes = 4194304);
            }
          else {
            if (!o)
              if (e = ns(u), e !== null) {
                if (a.flags |= 128, o = !0, e = e.updateQueue, a.updateQueue = e, Ru(a, e), co(l, !0), l.tail === null && l.tailMode === "hidden" && !u.alternate && !G)
                  return ae(a), null;
              } else
                2 * $e() - l.renderingStartTime > Ls && t !== 536870912 && (a.flags |= 128, o = !0, co(l, !1), a.lanes = 4194304);
            l.isBackwards ? (u.sibling = a.child, a.child = u) : (e = l.last, e !== null ? e.sibling = u : a.child = u, l.last = u);
          }
          return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = $e(), e.sibling = null, t = de.current, $(
            de,
            o ? t & 1 | 2 : t & 1
          ), G && Na(a, l.treeForkCount), e) : (ae(a), null);
        case 22:
        case 23:
          return Ze(a), mr(), l = a.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (a.flags |= 8192) : l && (a.flags |= 8192), l ? (t & 536870912) !== 0 && (a.flags & 128) === 0 && (ae(a), a.subtreeFlags & 6 && (a.flags |= 8192)) : ae(a), t = a.updateQueue, t !== null && Ru(a, t.retryQueue), t = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), l = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (l = a.memoizedState.cachePool.pool), l !== t && (a.flags |= 2048), e !== null && Ie(Gt), null;
        case 24:
          return t = null, e !== null && (t = e.memoizedState.cache), a.memoizedState.cache !== t && (a.flags |= 2048), Va(he), ae(a), null;
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(S(156, a.tag));
    }
    function lg(e, a) {
      switch (rr(a), a.tag) {
        case 1:
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 3:
          return Va(he), Ol(), e = a.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (a.flags = e & -65537 | 128, a) : null;
        case 26:
        case 27:
        case 5:
          return ts(a), null;
        case 31:
          if (a.memoizedState !== null) {
            if (Ze(a), a.alternate === null)
              throw Error(S(340));
            Vt();
          }
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 13:
          if (Ze(a), e = a.memoizedState, e !== null && e.dehydrated !== null) {
            if (a.alternate === null)
              throw Error(S(340));
            Vt();
          }
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 19:
          return Ie(de), null;
        case 4:
          return Ol(), null;
        case 10:
          return Va(a.type), null;
        case 22:
        case 23:
          return Ze(a), mr(), e !== null && Ie(Gt), e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 24:
          return Va(he), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function jp(e, a) {
      switch (rr(a), a.tag) {
        case 3:
          Va(he), Ol();
          break;
        case 26:
        case 27:
        case 5:
          ts(a);
          break;
        case 4:
          Ol();
          break;
        case 31:
          a.memoizedState !== null && Ze(a);
          break;
        case 13:
          Ze(a);
          break;
        case 19:
          Ie(de);
          break;
        case 10:
          Va(a.type);
          break;
        case 22:
        case 23:
          Ze(a), mr(), e !== null && Ie(Gt);
          break;
        case 24:
          Va(he);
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
    function kt(e, a, t) {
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
    function Zp(e) {
      var a = e.updateQueue;
      if (a !== null) {
        var t = e.stateNode;
        try {
          up(a, t);
        } catch (l) {
          Y(e, e.return, l);
        }
      }
    }
    function Qp(e, a, t) {
      t.props = jt(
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
    function Aa(e, a) {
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
    function Jp(e) {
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
    function Gf(e, a, t) {
      try {
        var l = e.stateNode;
        Cg(l, e.type, t, a), l[Ke] = a;
      } catch (o) {
        Y(e, e.return, o);
      }
    }
    function $p(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Tt(e.type) || e.tag === 4;
    }
    function _f(e) {
      e: for (; ; ) {
        for (; e.sibling === null; ) {
          if (e.return === null || $p(e.return)) return null;
          e = e.return;
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
          if (e.tag === 27 && Tt(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
          e.child.return = e, e = e.child;
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function Di(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? (t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t).insertBefore(e, a) : (a = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.appendChild(e), t = t._reactRootContainer, t != null || a.onclick !== null || (a.onclick = Ga));
      else if (l !== 4 && (l === 27 && Tt(e.type) && (t = e.stateNode, a = null), e = e.child, e !== null))
        for (Di(e, a, t), e = e.sibling; e !== null; )
          Di(e, a, t), e = e.sibling;
    }
    function gs(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? t.insertBefore(e, a) : t.appendChild(e);
      else if (l !== 4 && (l === 27 && Tt(e.type) && (t = e.stateNode), e = e.child, e !== null))
        for (gs(e, a, t), e = e.sibling; e !== null; )
          gs(e, a, t), e = e.sibling;
    }
    function em(e) {
      var a = e.stateNode, t = e.memoizedProps;
      try {
        for (var l = e.type, o = a.attributes; o.length; )
          a.removeAttributeNode(o[0]);
        Oe(a, l, t), a[Be] = e, a[Ke] = t;
      } catch (u) {
        Y(e, e.return, u);
      }
    }
    var Pa = !1, me = !1, Xf = !1, On = typeof WeakSet == "function" ? WeakSet : Set, Ce = null;
    function og(e, a) {
      if (e = e.containerInfo, qi = As, e = Fc(e), or(e)) {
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
              var s = 0, f = -1, i = -1, r = 0, g = 0, L = e, n = null;
              a: for (; ; ) {
                for (var h; L !== t || o !== 0 && L.nodeType !== 3 || (f = s + o), L !== u || l !== 0 && L.nodeType !== 3 || (i = s + l), L.nodeType === 3 && (s += L.nodeValue.length), (h = L.firstChild) !== null; )
                  n = L, L = h;
                for (; ; ) {
                  if (L === e) break a;
                  if (n === t && ++r === o && (f = s), n === u && ++g === l && (i = s), (h = L.nextSibling) !== null) break;
                  L = n, n = L.parentNode;
                }
                L = h;
              }
              t = f === -1 || i === -1 ? null : { start: f, end: i };
            } else t = null;
          }
        t = t || { start: 0, end: 0 };
      } else t = null;
      for (Ni = { focusedElem: e, selectionRange: t }, As = !1, Ce = a; Ce !== null; )
        if (a = Ce, e = a.child, (a.subtreeFlags & 1028) !== 0 && e !== null)
          e.return = a, Ce = e;
        else
          for (; Ce !== null; ) {
            switch (a = Ce, u = a.alternate, e = a.flags, a.tag) {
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
                    var w = jt(
                      t.type,
                      o
                    );
                    e = l.getSnapshotBeforeUpdate(
                      w,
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
                    Fi(e);
                  else if (t === 1)
                    switch (e.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        Fi(e);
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
              e.return = a.return, Ce = e;
              break;
            }
            Ce = a.return;
          }
    }
    function am(e, a, t) {
      var l = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          za(e, t), l & 4 && tu(5, t);
          break;
        case 1:
          if (za(e, t), l & 4)
            if (e = t.stateNode, a === null)
              try {
                e.componentDidMount();
              } catch (s) {
                Y(t, t.return, s);
              }
            else {
              var o = jt(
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
          l & 64 && Zp(t), l & 512 && To(t, t.return);
          break;
        case 3:
          if (za(e, t), l & 64 && (e = t.updateQueue, e !== null)) {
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
              up(e, a);
            } catch (s) {
              Y(t, t.return, s);
            }
          }
          break;
        case 27:
          a === null && l & 4 && em(t);
        case 26:
        case 5:
          za(e, t), a === null && l & 4 && Jp(t), l & 512 && To(t, t.return);
          break;
        case 12:
          za(e, t);
          break;
        case 31:
          za(e, t), l & 4 && om(e, t);
          break;
        case 13:
          za(e, t), l & 4 && um(e, t), l & 64 && (e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null && (t = pg.bind(
            null,
            t
          ), Dg(e, t))));
          break;
        case 22:
          if (l = t.memoizedState !== null || Pa, !l) {
            a = a !== null && a.memoizedState !== null || me, o = Pa;
            var u = me;
            Pa = l, (me = a) && !u ? qa(
              e,
              t,
              (t.subtreeFlags & 8772) !== 0
            ) : za(e, t), Pa = o, me = u;
          }
          break;
        case 30:
          break;
        default:
          za(e, t);
      }
    }
    function tm(e) {
      var a = e.alternate;
      a !== null && (e.alternate = null, tm(a)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (a = e.stateNode, a !== null && Ji(a)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
    }
    var fe = null, Xe = !1;
    function Ua(e, a, t) {
      for (t = t.child; t !== null; )
        lm(e, a, t), t = t.sibling;
    }
    function lm(e, a, t) {
      if (ea && typeof ea.onCommitFiberUnmount == "function")
        try {
          ea.onCommitFiberUnmount(jo, t);
        } catch {
        }
      switch (t.tag) {
        case 26:
          me || Aa(t, a), Ua(
            e,
            a,
            t
          ), t.memoizedState ? t.memoizedState.count-- : t.stateNode && (t = t.stateNode, t.parentNode.removeChild(t));
          break;
        case 27:
          me || Aa(t, a);
          var l = fe, o = Xe;
          Tt(t.type) && (fe = t.stateNode, Xe = !1), Ua(
            e,
            a,
            t
          ), Oo(t.stateNode), fe = l, Xe = o;
          break;
        case 5:
          me || Aa(t, a);
        case 6:
          if (l = fe, o = Xe, fe = null, Ua(
            e,
            a,
            t
          ), fe = l, Xe = o, fe !== null)
            if (Xe)
              try {
                (fe.nodeType === 9 ? fe.body : fe.nodeName === "HTML" ? fe.ownerDocument.body : fe).removeChild(t.stateNode);
              } catch (u) {
                Y(
                  t,
                  a,
                  u
                );
              }
            else
              try {
                fe.removeChild(t.stateNode);
              } catch (u) {
                Y(
                  t,
                  a,
                  u
                );
              }
          break;
        case 18:
          fe !== null && (Xe ? (e = fe, Yn(
            e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
            t.stateNode
          ), _l(e)) : Yn(fe, t.stateNode));
          break;
        case 4:
          l = fe, o = Xe, fe = t.stateNode.containerInfo, Xe = !0, Ua(
            e,
            a,
            t
          ), fe = l, Xe = o;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          kt(2, t, a), me || kt(4, t, a), Ua(
            e,
            a,
            t
          );
          break;
        case 1:
          me || (Aa(t, a), l = t.stateNode, typeof l.componentWillUnmount == "function" && Qp(
            t,
            a,
            l
          )), Ua(
            e,
            a,
            t
          );
          break;
        case 21:
          Ua(
            e,
            a,
            t
          );
          break;
        case 22:
          me = (l = me) || t.memoizedState !== null, Ua(
            e,
            a,
            t
          ), me = l;
          break;
        default:
          Ua(
            e,
            a,
            t
          );
      }
    }
    function om(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null))) {
        e = e.dehydrated;
        try {
          _l(e);
        } catch (t) {
          Y(a, a.return, t);
        }
      }
    }
    function um(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
        try {
          _l(e);
        } catch (t) {
          Y(a, a.return, t);
        }
    }
    function ug(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var a = e.stateNode;
          return a === null && (a = e.stateNode = new On()), a;
        case 22:
          return e = e.stateNode, a = e._retryCache, a === null && (a = e._retryCache = new On()), a;
        default:
          throw Error(S(435, e.tag));
      }
    }
    function Ou(e, a) {
      var t = ug(e);
      a.forEach(function(l) {
        if (!t.has(l)) {
          t.add(l);
          var o = mg.bind(null, e, l);
          l.then(o, o);
        }
      });
    }
    function Ge(e, a) {
      var t = a.deletions;
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var o = t[l], u = e, s = a, f = s;
          e: for (; f !== null; ) {
            switch (f.tag) {
              case 27:
                if (Tt(f.type)) {
                  fe = f.stateNode, Xe = !1;
                  break e;
                }
                break;
              case 5:
                fe = f.stateNode, Xe = !1;
                break e;
              case 3:
              case 4:
                fe = f.stateNode.containerInfo, Xe = !0;
                break e;
            }
            f = f.return;
          }
          if (fe === null) throw Error(S(160));
          lm(u, s, o), fe = null, Xe = !1, u = o.alternate, u !== null && (u.return = null), o.return = null;
        }
      if (a.subtreeFlags & 13886)
        for (a = a.child; a !== null; )
          sm(a, e), a = a.sibling;
    }
    var ya = null;
    function sm(e, a) {
      var t = e.alternate, l = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ge(a, e), _e(e), l & 4 && (kt(3, e, e.return), tu(3, e), kt(5, e, e.return));
          break;
        case 1:
          Ge(a, e), _e(e), l & 512 && (me || t === null || Aa(t, t.return)), l & 64 && Pa && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (t = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = t === null ? l : t.concat(l))));
          break;
        case 26:
          var o = ya;
          if (Ge(a, e), _e(e), l & 512 && (me || t === null || Aa(t, t.return)), l & 4) {
            var u = t !== null ? t.memoizedState : null;
            if (l = e.memoizedState, t === null)
              if (l === null)
                if (e.stateNode === null) {
                  e: {
                    l = e.type, t = e.memoizedProps, o = o.ownerDocument || o;
                    a: switch (l) {
                      case "title":
                        u = o.getElementsByTagName("title")[0], (!u || u[Jo] || u[Be] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = o.createElement(l), o.head.insertBefore(
                          u,
                          o.querySelector("head > title")
                        )), Oe(u, l, t), u[Be] = e, ve(u), l = u;
                        break e;
                      case "link":
                        var s = ac(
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
                        u = o.createElement(l), Oe(u, l, t), o.head.appendChild(u);
                        break;
                      case "meta":
                        if (s = ac(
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
                        u = o.createElement(l), Oe(u, l, t), o.head.appendChild(u);
                        break;
                      default:
                        throw Error(S(468, l));
                    }
                    u[Be] = e, ve(u), l = u;
                  }
                  e.stateNode = l;
                } else
                  tc(
                    o,
                    e.type,
                    e.stateNode
                  );
              else
                e.stateNode = ec(
                  o,
                  l,
                  e.memoizedProps
                );
            else
              u !== l ? (u === null ? t.stateNode !== null && (t = t.stateNode, t.parentNode.removeChild(t)) : u.count--, l === null ? tc(
                o,
                e.type,
                e.stateNode
              ) : ec(
                o,
                l,
                e.memoizedProps
              )) : l === null && e.stateNode !== null && Gf(
                e,
                e.memoizedProps,
                t.memoizedProps
              );
          }
          break;
        case 27:
          Ge(a, e), _e(e), l & 512 && (me || t === null || Aa(t, t.return)), t !== null && l & 4 && Gf(
            e,
            e.memoizedProps,
            t.memoizedProps
          );
          break;
        case 5:
          if (Ge(a, e), _e(e), l & 512 && (me || t === null || Aa(t, t.return)), e.flags & 32) {
            o = e.stateNode;
            try {
              Hl(o, "");
            } catch (w) {
              Y(e, e.return, w);
            }
          }
          l & 4 && e.stateNode != null && (o = e.memoizedProps, Gf(
            e,
            o,
            t !== null ? t.memoizedProps : o
          )), l & 1024 && (Xf = !0);
          break;
        case 6:
          if (Ge(a, e), _e(e), l & 4) {
            if (e.stateNode === null)
              throw Error(S(162));
            l = e.memoizedProps, t = e.stateNode;
            try {
              t.nodeValue = l;
            } catch (w) {
              Y(e, e.return, w);
            }
          }
          break;
        case 3:
          if (Qu = null, o = ya, ya = vs(a.containerInfo), Ge(a, e), ya = o, _e(e), l & 4 && t !== null && t.memoizedState.isDehydrated)
            try {
              _l(a.containerInfo);
            } catch (w) {
              Y(e, e.return, w);
            }
          Xf && (Xf = !1, fm(e));
          break;
        case 4:
          l = ya, ya = vs(
            e.stateNode.containerInfo
          ), Ge(a, e), _e(e), ya = l;
          break;
        case 12:
          Ge(a, e), _e(e);
          break;
        case 31:
          Ge(a, e), _e(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Ou(e, l)));
          break;
        case 13:
          Ge(a, e), _e(e), e.child.flags & 8192 && e.memoizedState !== null != (t !== null && t.memoizedState !== null) && (Ps = $e()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Ou(e, l)));
          break;
        case 22:
          o = e.memoizedState !== null;
          var i = t !== null && t.memoizedState !== null, r = Pa, g = me;
          if (Pa = r || o, me = g || i, Ge(a, e), me = g, Pa = r, _e(e), l & 8192)
            e: for (a = e.stateNode, a._visibility = o ? a._visibility & -2 : a._visibility | 1, o && (t === null || i || Pa || me || Nt(e)), t = null, a = e; ; ) {
              if (a.tag === 5 || a.tag === 26) {
                if (t === null) {
                  i = t = a;
                  try {
                    if (u = i.stateNode, o)
                      s = u.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
                    else {
                      f = i.stateNode;
                      var L = i.memoizedProps.style, n = L != null && L.hasOwnProperty("display") ? L.display : null;
                      f.style.display = n == null || typeof n == "boolean" ? "" : ("" + n).trim();
                    }
                  } catch (w) {
                    Y(i, i.return, w);
                  }
                }
              } else if (a.tag === 6) {
                if (t === null) {
                  i = a;
                  try {
                    i.stateNode.nodeValue = o ? "" : i.memoizedProps;
                  } catch (w) {
                    Y(i, i.return, w);
                  }
                }
              } else if (a.tag === 18) {
                if (t === null) {
                  i = a;
                  try {
                    var h = i.stateNode;
                    o ? jn(h, !0) : jn(i.stateNode, !1);
                  } catch (w) {
                    Y(i, i.return, w);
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
          l & 4 && (l = e.updateQueue, l !== null && (t = l.retryQueue, t !== null && (l.retryQueue = null, Ou(e, t))));
          break;
        case 19:
          Ge(a, e), _e(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Ou(e, l)));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          Ge(a, e), _e(e);
      }
    }
    function _e(e) {
      var a = e.flags;
      if (a & 2) {
        try {
          for (var t, l = e.return; l !== null; ) {
            if ($p(l)) {
              t = l;
              break;
            }
            l = l.return;
          }
          if (t == null) throw Error(S(160));
          switch (t.tag) {
            case 27:
              var o = t.stateNode, u = _f(e);
              gs(e, u, o);
              break;
            case 5:
              var s = t.stateNode;
              t.flags & 32 && (Hl(s, ""), t.flags &= -33);
              var f = _f(e);
              gs(e, f, s);
              break;
            case 3:
            case 4:
              var i = t.stateNode.containerInfo, r = _f(e);
              Di(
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
    function fm(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var a = e;
          fm(a), a.tag === 5 && a.flags & 1024 && a.stateNode.reset(), e = e.sibling;
        }
    }
    function za(e, a) {
      if (a.subtreeFlags & 8772)
        for (a = a.child; a !== null; )
          am(e, a.alternate, a), a = a.sibling;
    }
    function Nt(e) {
      for (e = e.child; e !== null; ) {
        var a = e;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            kt(4, a, a.return), Nt(a);
            break;
          case 1:
            Aa(a, a.return);
            var t = a.stateNode;
            typeof t.componentWillUnmount == "function" && Qp(
              a,
              a.return,
              t
            ), Nt(a);
            break;
          case 27:
            Oo(a.stateNode);
          case 26:
          case 5:
            Aa(a, a.return), Nt(a);
            break;
          case 22:
            a.memoizedState === null && Nt(a);
            break;
          case 30:
            Nt(a);
            break;
          default:
            Nt(a);
        }
        e = e.sibling;
      }
    }
    function qa(e, a, t) {
      for (t = t && (a.subtreeFlags & 8772) !== 0, a = a.child; a !== null; ) {
        var l = a.alternate, o = e, u = a, s = u.flags;
        switch (u.tag) {
          case 0:
          case 11:
          case 15:
            qa(
              o,
              u,
              t
            ), tu(4, u);
            break;
          case 1:
            if (qa(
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
                    op(i[o], f);
              } catch (r) {
                Y(l, l.return, r);
              }
            }
            t && s & 64 && Zp(u), To(u, u.return);
            break;
          case 27:
            em(u);
          case 26:
          case 5:
            qa(
              o,
              u,
              t
            ), t && l === null && s & 4 && Jp(u), To(u, u.return);
            break;
          case 12:
            qa(
              o,
              u,
              t
            );
            break;
          case 31:
            qa(
              o,
              u,
              t
            ), t && s & 4 && om(o, u);
            break;
          case 13:
            qa(
              o,
              u,
              t
            ), t && s & 4 && um(o, u);
            break;
          case 22:
            u.memoizedState === null && qa(
              o,
              u,
              t
            ), To(u, u.return);
            break;
          case 30:
            break;
          default:
            qa(
              o,
              u,
              t
            );
        }
        a = a.sibling;
      }
    }
    function Br(e, a) {
      var t = null;
      e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), e = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (e = a.memoizedState.cachePool.pool), e !== t && (e != null && e.refCount++, t != null && eu(t));
    }
    function Dr(e, a) {
      e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && eu(e));
    }
    function La(e, a, t, l) {
      if (a.subtreeFlags & 10256)
        for (a = a.child; a !== null; )
          im(
            e,
            a,
            t,
            l
          ), a = a.sibling;
    }
    function im(e, a, t, l) {
      var o = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          La(
            e,
            a,
            t,
            l
          ), o & 2048 && tu(9, a);
          break;
        case 1:
          La(
            e,
            a,
            t,
            l
          );
          break;
        case 3:
          La(
            e,
            a,
            t,
            l
          ), o & 2048 && (e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && eu(e)));
          break;
        case 12:
          if (o & 2048) {
            La(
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
            La(
              e,
              a,
              t,
              l
            );
          break;
        case 31:
          La(
            e,
            a,
            t,
            l
          );
          break;
        case 13:
          La(
            e,
            a,
            t,
            l
          );
          break;
        case 23:
          break;
        case 22:
          u = a.stateNode, s = a.alternate, a.memoizedState !== null ? u._visibility & 2 ? La(
            e,
            a,
            t,
            l
          ) : Bo(e, a) : u._visibility & 2 ? La(
            e,
            a,
            t,
            l
          ) : (u._visibility |= 2, cl(
            e,
            a,
            t,
            l,
            (a.subtreeFlags & 10256) !== 0 || !1
          )), o & 2048 && Br(s, a);
          break;
        case 24:
          La(
            e,
            a,
            t,
            l
          ), o & 2048 && Dr(a.alternate, a);
          break;
        default:
          La(
            e,
            a,
            t,
            l
          );
      }
    }
    function cl(e, a, t, l, o) {
      for (o = o && ((a.subtreeFlags & 10256) !== 0 || !1), a = a.child; a !== null; ) {
        var u = e, s = a, f = t, i = l, r = s.flags;
        switch (s.tag) {
          case 0:
          case 11:
          case 15:
            cl(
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
            s.memoizedState !== null ? g._visibility & 2 ? cl(
              u,
              s,
              f,
              i,
              o
            ) : Bo(
              u,
              s
            ) : (g._visibility |= 2, cl(
              u,
              s,
              f,
              i,
              o
            )), o && r & 2048 && Br(
              s.alternate,
              s
            );
            break;
          case 24:
            cl(
              u,
              s,
              f,
              i,
              o
            ), o && r & 2048 && Dr(s.alternate, s);
            break;
          default:
            cl(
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
              Bo(t, l), o & 2048 && Br(
                l.alternate,
                l
              );
              break;
            case 24:
              Bo(t, l), o & 2048 && Dr(l.alternate, l);
              break;
            default:
              Bo(t, l);
          }
          a = a.sibling;
        }
    }
    var wo = 8192;
    function nl(e, a, t) {
      if (e.subtreeFlags & wo)
        for (e = e.child; e !== null; )
          rm(
            e,
            a,
            t
          ), e = e.sibling;
    }
    function rm(e, a, t) {
      switch (e.tag) {
        case 26:
          nl(
            e,
            a,
            t
          ), e.flags & wo && e.memoizedState !== null && _g(
            t,
            ya,
            e.memoizedState,
            e.memoizedProps
          );
          break;
        case 5:
          nl(
            e,
            a,
            t
          );
          break;
        case 3:
        case 4:
          var l = ya;
          ya = vs(e.stateNode.containerInfo), nl(
            e,
            a,
            t
          ), ya = l;
          break;
        case 22:
          e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = wo, wo = 16777216, nl(
            e,
            a,
            t
          ), wo = l) : nl(
            e,
            a,
            t
          ));
          break;
        default:
          nl(
            e,
            a,
            t
          );
      }
    }
    function dm(e) {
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
            Ce = l, cm(
              l,
              e
            );
          }
        dm(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; )
          nm(e), e = e.sibling;
    }
    function nm(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          po(e), e.flags & 2048 && kt(9, e, e.return);
          break;
        case 3:
          po(e);
          break;
        case 12:
          po(e);
          break;
        case 22:
          var a = e.stateNode;
          e.memoizedState !== null && a._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (a._visibility &= -3, ju(e)) : po(e);
          break;
        default:
          po(e);
      }
    }
    function ju(e) {
      var a = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (a !== null)
          for (var t = 0; t < a.length; t++) {
            var l = a[t];
            Ce = l, cm(
              l,
              e
            );
          }
        dm(e);
      }
      for (e = e.child; e !== null; ) {
        switch (a = e, a.tag) {
          case 0:
          case 11:
          case 15:
            kt(8, a, a.return), ju(a);
            break;
          case 22:
            t = a.stateNode, t._visibility & 2 && (t._visibility &= -3, ju(a));
            break;
          default:
            ju(a);
        }
        e = e.sibling;
      }
    }
    function cm(e, a) {
      for (; Ce !== null; ) {
        var t = Ce;
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            kt(8, t, a);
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
        if (l = t.child, l !== null) l.return = t, Ce = l;
        else
          e: for (t = e; Ce !== null; ) {
            l = Ce;
            var o = l.sibling, u = l.return;
            if (tm(l), l === t) {
              Ce = null;
              break e;
            }
            if (o !== null) {
              o.return = u, Ce = o;
              break e;
            }
            Ce = u;
          }
      }
    }
    var sg = {
      getCacheForType: function(e) {
        var a = Re(he), t = a.data.get(e);
        return t === void 0 && (t = e(), a.data.set(e, t)), t;
      },
      cacheSignal: function() {
        return Re(he).controller.signal;
      }
    }, fg = typeof WeakMap == "function" ? WeakMap : Map, X = 0, J = null, N = null, P = 0, K = 0, je = null, ct = !1, Yl = !1, Rr = !1, Qa = 0, re = 0, At = 0, Xt = 0, Or = 0, Je = 0, Nl = 0, Do = null, Ve = null, Ri = !1, Ps = 0, pm = 0, Ls = 1 / 0, ys = null, xt = null, xe = 0, wt = null, Pl = null, Wa = 0, Oi = 0, Ei = null, mm = null, Ro = 0, Hi = null;
    function ta() {
      return (X & 2) !== 0 && P !== 0 ? P & -P : O.T !== null ? Hr() : Cc();
    }
    function hm() {
      if (Je === 0)
        if ((P & 536870912) === 0 || G) {
          var e = Cu;
          Cu <<= 1, (Cu & 3932160) === 0 && (Cu = 262144), Je = e;
        } else Je = 536870912;
      return e = oa.current, e !== null && (e.flags |= 32), Je;
    }
    function We(e, a, t) {
      (e === J && (K === 2 || K === 9) || e.cancelPendingCommit !== null) && (Fl(e, 0), pt(
        e,
        P,
        Je,
        !1
      )), Qo(e, t), ((X & 2) === 0 || e !== J) && (e === J && ((X & 2) === 0 && (Xt |= t), re === 4 && pt(
        e,
        P,
        Je,
        !1
      )), Ba(e));
    }
    function gm(e, a, t) {
      if ((X & 6) !== 0) throw Error(S(327));
      var l = !t && (a & 127) === 0 && (a & e.expiredLanes) === 0 || Zo(e, a), o = l ? dg(e, a) : Vf(e, a, !0), u = l;
      do {
        if (o === 0) {
          Yl && !l && pt(e, a, 0, !1);
          break;
        } else {
          if (t = e.current.alternate, u && !ig(t)) {
            o = Vf(e, a, !1), u = !1;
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
                if (i && (Fl(f, s).flags |= 256), s = Vf(
                  f,
                  s,
                  !1
                ), s !== 2) {
                  if (Rr && !i) {
                    f.errorRecoveryDisabledLanes |= u, Xt |= u, o = 4;
                    break e;
                  }
                  u = Ve, Ve = o, u !== null && (Ve === null ? Ve = u : Ve.push.apply(
                    Ve,
                    u
                  ));
                }
                o = s;
              }
              if (u = !1, o !== 2) continue;
            }
          }
          if (o === 1) {
            Fl(e, 0), pt(e, a, 0, !0);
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
                pt(
                  l,
                  a,
                  Je,
                  !ct
                );
                break e;
              case 2:
                Ve = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(S(329));
            }
            if ((a & 62914560) === a && (o = Ps + 300 - $e(), 10 < o)) {
              if (pt(
                l,
                a,
                Je,
                !ct
              ), Ts(l, 0, !0) !== 0) break e;
              Wa = a, l.timeoutHandle = Um(
                En.bind(
                  null,
                  l,
                  t,
                  Ve,
                  ys,
                  Ri,
                  a,
                  Je,
                  Xt,
                  Nl,
                  ct,
                  u,
                  "Throttled",
                  -0,
                  0
                ),
                o
              );
              break e;
            }
            En(
              l,
              t,
              Ve,
              ys,
              Ri,
              a,
              Je,
              Xt,
              Nl,
              ct,
              u,
              null,
              -0,
              0
            );
          }
        }
        break;
      } while (!0);
      Ba(e);
    }
    function En(e, a, t, l, o, u, s, f, i, r, g, L, n, h) {
      if (e.timeoutHandle = -1, L = a.subtreeFlags, L & 8192 || (L & 16785408) === 16785408) {
        L = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: Ga
        }, rm(
          a,
          u,
          L
        );
        var w = (u & 62914560) === u ? Ps - $e() : (u & 4194048) === u ? pm - $e() : 0;
        if (w = Xg(
          L,
          w
        ), w !== null) {
          Wa = u, e.cancelPendingCommit = w(
            Un.bind(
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
              L,
              null,
              n,
              h
            )
          ), pt(e, u, s, !r);
          return;
        }
      }
      Un(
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
    function ig(e) {
      for (var a = e; ; ) {
        var t = a.tag;
        if ((t === 0 || t === 11 || t === 15) && a.flags & 16384 && (t = a.updateQueue, t !== null && (t = t.stores, t !== null)))
          for (var l = 0; l < t.length; l++) {
            var o = t[l], u = o.getSnapshot;
            o = o.value;
            try {
              if (!la(u(), o)) return !1;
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
    function pt(e, a, t, l) {
      a &= ~Or, a &= ~Xt, e.suspendedLanes |= a, e.pingedLanes &= ~a, l && (e.warmLanes |= a), l = e.expirationTimes;
      for (var o = a; 0 < o; ) {
        var u = 31 - aa(o), s = 1 << u;
        l[u] = -1, o &= ~s;
      }
      t !== 0 && wc(e, t, a);
    }
    function Fs() {
      return (X & 6) === 0 ? (lu(0, !1), !1) : !0;
    }
    function Er() {
      if (N !== null) {
        if (K === 0)
          var e = N.return;
        else
          e = N, _a = el = null, xr(e), Bl = null, Po = 0, e = N;
        for (; e !== null; )
          jp(e.alternate, e), e = e.return;
        N = null;
      }
    }
    function Fl(e, a) {
      var t = e.timeoutHandle;
      t !== -1 && (e.timeoutHandle = -1, kg(t)), t = e.cancelPendingCommit, t !== null && (e.cancelPendingCommit = null, t()), Wa = 0, Er(), J = e, N = t = Xa(e.current, null), P = a, K = 0, je = null, ct = !1, Yl = Zo(e, a), Rr = !1, Nl = Je = Or = Xt = At = re = 0, Ve = Do = null, Ri = !1, (a & 8) !== 0 && (a |= a & 32);
      var l = e.entangledLanes;
      if (l !== 0)
        for (e = e.entanglements, l &= a; 0 < l; ) {
          var o = 31 - aa(l), u = 1 << o;
          a |= e[o], l &= ~u;
        }
      return Qa = a, Os(), t;
    }
    function Lm(e, a) {
      H = null, O.H = Go, a === Kl || a === Hs ? (a = cn(), K = 3) : a === cr ? (a = cn(), K = 4) : K = a === Mr ? 8 : a !== null && typeof a == "object" && typeof a.then == "function" ? 6 : 1, je = a, N === null && (re = 1, ms(
        e,
        na(a, e.current)
      ));
    }
    function ym() {
      var e = oa.current;
      return e === null ? !0 : (P & 4194048) === P ? pa === null : (P & 62914560) === P || (P & 536870912) !== 0 ? e === pa : !1;
    }
    function xm() {
      var e = O.H;
      return O.H = Go, e === null ? Go : e;
    }
    function wm() {
      var e = O.A;
      return O.A = sg, e;
    }
    function xs() {
      re = 4, ct || (P & 4194048) !== P && oa.current !== null || (Yl = !0), (At & 134217727) === 0 && (Xt & 134217727) === 0 || J === null || pt(
        J,
        P,
        Je,
        !1
      );
    }
    function Vf(e, a, t) {
      var l = X;
      X |= 2;
      var o = xm(), u = wm();
      (J !== e || P !== a) && (ys = null, Fl(e, a)), a = !1;
      var s = re;
      e: do
        try {
          if (K !== 0 && N !== null) {
            var f = N, i = je;
            switch (K) {
              case 8:
                Er(), s = 6;
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                oa.current === null && (a = !0);
                var r = K;
                if (K = 0, je = null, Il(e, f, i, r), t && Yl) {
                  s = 0;
                  break e;
                }
                break;
              default:
                r = K, K = 0, je = null, Il(e, f, i, r);
            }
          }
          rg(), s = re;
          break;
        } catch (g) {
          Lm(e, g);
        }
      while (!0);
      return a && e.shellSuspendCounter++, _a = el = null, X = l, O.H = o, O.A = u, N === null && (J = null, P = 0, Os()), s;
    }
    function rg() {
      for (; N !== null; ) bm(N);
    }
    function dg(e, a) {
      var t = X;
      X |= 2;
      var l = xm(), o = wm();
      J !== e || P !== a ? (ys = null, Ls = $e() + 500, Fl(e, a)) : Yl = Zo(
        e,
        a
      );
      e: do
        try {
          if (K !== 0 && N !== null) {
            a = N;
            var u = je;
            a: switch (K) {
              case 1:
                K = 0, je = null, Il(e, a, u, 1);
                break;
              case 2:
              case 9:
                if (nn(u)) {
                  K = 0, je = null, Hn(a);
                  break;
                }
                a = function() {
                  K !== 2 && K !== 9 || J !== e || (K = 7), Ba(e);
                }, u.then(a, a);
                break e;
              case 3:
                K = 7;
                break e;
              case 4:
                K = 5;
                break e;
              case 7:
                nn(u) ? (K = 0, je = null, Hn(a)) : (K = 0, je = null, Il(e, a, u, 7));
                break;
              case 5:
                var s = null;
                switch (N.tag) {
                  case 26:
                    s = N.memoizedState;
                  case 5:
                  case 27:
                    var f = N;
                    if (s ? Fm(s) : f.stateNode.complete) {
                      K = 0, je = null;
                      var i = f.sibling;
                      if (i !== null) N = i;
                      else {
                        var r = f.return;
                        r !== null ? (N = r, Gs(r)) : N = null;
                      }
                      break a;
                    }
                }
                K = 0, je = null, Il(e, a, u, 5);
                break;
              case 6:
                K = 0, je = null, Il(e, a, u, 6);
                break;
              case 8:
                Er(), re = 6;
                break e;
              default:
                throw Error(S(462));
            }
          }
          ng();
          break;
        } catch (g) {
          Lm(e, g);
        }
      while (!0);
      return _a = el = null, O.H = l, O.A = o, X = t, N !== null ? 0 : (J = null, P = 0, Os(), re);
    }
    function ng() {
      for (; N !== null && !E1(); )
        bm(N);
    }
    function bm(e) {
      var a = Yp(e.alternate, e, Qa);
      e.memoizedProps = e.pendingProps, a === null ? Gs(e) : N = a;
    }
    function Hn(e) {
      var a = e, t = a.alternate;
      switch (a.tag) {
        case 15:
        case 0:
          a = Mn(
            t,
            a,
            a.pendingProps,
            a.type,
            void 0,
            P
          );
          break;
        case 11:
          a = Mn(
            t,
            a,
            a.pendingProps,
            a.type.render,
            a.ref,
            P
          );
          break;
        case 5:
          xr(a);
        default:
          jp(t, a), a = N = jc(a, Qa), a = Yp(t, a, Qa);
      }
      e.memoizedProps = e.pendingProps, a === null ? Gs(e) : N = a;
    }
    function Il(e, a, t, l) {
      _a = el = null, xr(a), Bl = null, Po = 0;
      var o = a.return;
      try {
        if ($0(
          e,
          o,
          a,
          t,
          P
        )) {
          re = 1, ms(
            e,
            na(t, e.current)
          ), N = null;
          return;
        }
      } catch (u) {
        if (o !== null) throw N = o, u;
        re = 1, ms(
          e,
          na(t, e.current)
        ), N = null;
        return;
      }
      a.flags & 32768 ? (G || l === 1 ? e = !0 : Yl || (P & 536870912) !== 0 ? e = !1 : (ct = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = oa.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Sm(a, e)) : Gs(a);
    }
    function Gs(e) {
      var a = e;
      do {
        if ((a.flags & 32768) !== 0) {
          Sm(
            a,
            ct
          );
          return;
        }
        e = a.return;
        var t = tg(
          a.alternate,
          a,
          Qa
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
      re === 0 && (re = 5);
    }
    function Sm(e, a) {
      do {
        var t = lg(e.alternate, e);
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
      re = 6, N = null;
    }
    function Un(e, a, t, l, o, u, s, f, i) {
      e.cancelPendingCommit = null;
      do
        _s();
      while (xe !== 0);
      if ((X & 6) !== 0) throw Error(S(327));
      if (a !== null) {
        if (a === e.current) throw Error(S(177));
        if (u = a.lanes | a.childLanes, u |= ur, X1(
          e,
          t,
          u,
          s,
          f,
          i
        ), e === J && (N = J = null, P = 0), Pl = a, wt = e, Wa = t, Oi = u, Ei = o, mm = l, (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, hg(ls, function() {
          return Am(), null;
        })) : (e.callbackNode = null, e.callbackPriority = 0), l = (a.flags & 13878) !== 0, (a.subtreeFlags & 13878) !== 0 || l) {
          l = O.T, O.T = null, o = V.p, V.p = 2, s = X, X |= 4;
          try {
            og(e, a, t);
          } finally {
            X = s, V.p = o, O.T = l;
          }
        }
        xe = 1, Cm(), vm(), Im();
      }
    }
    function Cm() {
      if (xe === 1) {
        xe = 0;
        var e = wt, a = Pl, t = (a.flags & 13878) !== 0;
        if ((a.subtreeFlags & 13878) !== 0 || t) {
          t = O.T, O.T = null;
          var l = V.p;
          V.p = 2;
          var o = X;
          X |= 4;
          try {
            sm(a, e);
            var u = Ni, s = Fc(e.containerInfo), f = u.focusedElem, i = u.selectionRange;
            if (s !== f && f && f.ownerDocument && Pc(
              f.ownerDocument.documentElement,
              f
            )) {
              if (i !== null && or(f)) {
                var r = i.start, g = i.end;
                if (g === void 0 && (g = r), "selectionStart" in f)
                  f.selectionStart = r, f.selectionEnd = Math.min(
                    g,
                    f.value.length
                  );
                else {
                  var L = f.ownerDocument || document, n = L && L.defaultView || window;
                  if (n.getSelection) {
                    var h = n.getSelection(), w = f.textContent.length, C = Math.min(i.start, w), k = i.end === void 0 ? C : Math.min(i.end, w);
                    !h.extend && C > k && (s = k, k = C, C = s);
                    var c = ln(
                      f,
                      C
                    ), d = ln(
                      f,
                      k
                    );
                    if (c && d && (h.rangeCount !== 1 || h.anchorNode !== c.node || h.anchorOffset !== c.offset || h.focusNode !== d.node || h.focusOffset !== d.offset)) {
                      var m = L.createRange();
                      m.setStart(c.node, c.offset), h.removeAllRanges(), C > k ? (h.addRange(m), h.extend(d.node, d.offset)) : (m.setEnd(d.node, d.offset), h.addRange(m));
                    }
                  }
                }
              }
              for (L = [], h = f; h = h.parentNode; )
                h.nodeType === 1 && L.push({
                  element: h,
                  left: h.scrollLeft,
                  top: h.scrollTop
                });
              for (typeof f.focus == "function" && f.focus(), f = 0; f < L.length; f++) {
                var y = L[f];
                y.element.scrollLeft = y.left, y.element.scrollTop = y.top;
              }
            }
            As = !!qi, Ni = qi = null;
          } finally {
            X = o, V.p = l, O.T = t;
          }
        }
        e.current = a, xe = 2;
      }
    }
    function vm() {
      if (xe === 2) {
        xe = 0;
        var e = wt, a = Pl, t = (a.flags & 8772) !== 0;
        if ((a.subtreeFlags & 8772) !== 0 || t) {
          t = O.T, O.T = null;
          var l = V.p;
          V.p = 2;
          var o = X;
          X |= 4;
          try {
            am(e, a.alternate, a);
          } finally {
            X = o, V.p = l, O.T = t;
          }
        }
        xe = 3;
      }
    }
    function Im() {
      if (xe === 4 || xe === 3) {
        xe = 0, H1();
        var e = wt, a = Pl, t = Wa, l = mm;
        (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? xe = 5 : (xe = 0, Pl = wt = null, km(e, e.pendingLanes));
        var o = e.pendingLanes;
        if (o === 0 && (xt = null), Qi(t), a = a.stateNode, ea && typeof ea.onCommitFiberRoot == "function")
          try {
            ea.onCommitFiberRoot(
              jo,
              a,
              void 0,
              (a.current.flags & 128) === 128
            );
          } catch {
          }
        if (l !== null) {
          a = O.T, o = V.p, V.p = 2, O.T = null;
          try {
            for (var u = e.onRecoverableError, s = 0; s < l.length; s++) {
              var f = l[s];
              u(f.value, {
                componentStack: f.stack
              });
            }
          } finally {
            O.T = a, V.p = o;
          }
        }
        (Wa & 3) !== 0 && _s(), Ba(e), o = e.pendingLanes, (t & 261930) !== 0 && (o & 42) !== 0 ? e === Hi ? Ro++ : (Ro = 0, Hi = e) : Ro = 0, lu(0, !1);
      }
    }
    function km(e, a) {
      (e.pooledCacheLanes &= a) === 0 && (a = e.pooledCache, a != null && (e.pooledCache = null, eu(a)));
    }
    function _s() {
      return Cm(), vm(), Im(), Am();
    }
    function Am() {
      if (xe !== 5) return !1;
      var e = wt, a = Oi;
      Oi = 0;
      var t = Qi(Wa), l = O.T, o = V.p;
      try {
        V.p = 32 > t ? 32 : t, O.T = null, t = Ei, Ei = null;
        var u = wt, s = Wa;
        if (xe = 0, Pl = wt = null, Wa = 0, (X & 6) !== 0) throw Error(S(331));
        var f = X;
        if (X |= 4, nm(u.current), im(
          u,
          u.current,
          s,
          t
        ), X = f, lu(0, !1), ea && typeof ea.onPostCommitFiberRoot == "function")
          try {
            ea.onPostCommitFiberRoot(jo, u);
          } catch {
          }
        return !0;
      } finally {
        V.p = o, O.T = l, km(e, a);
      }
    }
    function zn(e, a, t) {
      a = na(t, a), a = Mi(e.stateNode, a, 2), e = yt(e, a, 2), e !== null && (Qo(e, 2), Ba(e));
    }
    function Y(e, a, t) {
      if (e.tag === 3)
        zn(e, e, t);
      else
        for (; a !== null; ) {
          if (a.tag === 3) {
            zn(
              a,
              e,
              t
            );
            break;
          } else if (a.tag === 1) {
            var l = a.stateNode;
            if (typeof a.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (xt === null || !xt.has(l))) {
              e = na(t, e), t = Gp(2), l = yt(a, t, 2), l !== null && (_p(
                t,
                l,
                a,
                e
              ), Qo(l, 2), Ba(l));
              break;
            }
          }
          a = a.return;
        }
    }
    function Wf(e, a, t) {
      var l = e.pingCache;
      if (l === null) {
        l = e.pingCache = new fg();
        var o = /* @__PURE__ */ new Set();
        l.set(a, o);
      } else
        o = l.get(a), o === void 0 && (o = /* @__PURE__ */ new Set(), l.set(a, o));
      o.has(t) || (Rr = !0, o.add(t), e = cg.bind(null, e, a, t), a.then(e, e));
    }
    function cg(e, a, t) {
      var l = e.pingCache;
      l !== null && l.delete(a), e.pingedLanes |= e.suspendedLanes & t, e.warmLanes &= ~t, J === e && (P & t) === t && (re === 4 || re === 3 && (P & 62914560) === P && 300 > $e() - Ps ? (X & 2) === 0 && Fl(e, 0) : Or |= t, Nl === P && (Nl = 0)), Ba(e);
    }
    function Mm(e, a) {
      a === 0 && (a = xc()), e = $t(e, a), e !== null && (Qo(e, a), Ba(e));
    }
    function pg(e) {
      var a = e.memoizedState, t = 0;
      a !== null && (t = a.retryLane), Mm(e, t);
    }
    function mg(e, a) {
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
      l !== null && l.delete(a), Mm(e, t);
    }
    function hg(e, a) {
      return ji(e, a);
    }
    var ws = null, pl = null, Ui = !1, bs = !1, Kf = !1, mt = 0;
    function Ba(e) {
      e !== pl && e.next === null && (pl === null ? ws = pl = e : pl = pl.next = e), bs = !0, Ui || (Ui = !0, Lg());
    }
    function lu(e, a) {
      if (!Kf && bs) {
        Kf = !0;
        do
          for (var t = !1, l = ws; l !== null; ) {
            if (!a)
              if (e !== 0) {
                var o = l.pendingLanes;
                if (o === 0) var u = 0;
                else {
                  var s = l.suspendedLanes, f = l.pingedLanes;
                  u = (1 << 31 - aa(42 | e) + 1) - 1, u &= o & ~(s & ~f), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
                }
                u !== 0 && (t = !0, qn(l, u));
              } else
                u = P, u = Ts(
                  l,
                  l === J ? u : 0,
                  l.cancelPendingCommit !== null || l.timeoutHandle !== -1
                ), (u & 3) === 0 || Zo(l, u) || (t = !0, qn(l, u));
            l = l.next;
          }
        while (t);
        Kf = !1;
      }
    }
    function gg() {
      Tm();
    }
    function Tm() {
      bs = Ui = !1;
      var e = 0;
      mt !== 0 && Ig() && (e = mt);
      for (var a = $e(), t = null, l = ws; l !== null; ) {
        var o = l.next, u = Bm(l, a);
        u === 0 ? (l.next = null, t === null ? ws = o : t.next = o, o === null && (pl = t)) : (t = l, (e !== 0 || (u & 3) !== 0) && (bs = !0)), l = o;
      }
      xe !== 0 && xe !== 5 || lu(e, !1), mt !== 0 && (mt = 0);
    }
    function Bm(e, a) {
      for (var t = e.suspendedLanes, l = e.pingedLanes, o = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
        var s = 31 - aa(u), f = 1 << s, i = o[s];
        i === -1 ? ((f & t) === 0 || (f & l) !== 0) && (o[s] = _1(f, a)) : i <= a && (e.expiredLanes |= f), u &= ~f;
      }
      if (a = J, t = P, t = Ts(
        e,
        e === a ? t : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l = e.callbackNode, t === 0 || e === a && (K === 2 || K === 9) || e.cancelPendingCommit !== null)
        return l !== null && l !== null && Sf(l), e.callbackNode = null, e.callbackPriority = 0;
      if ((t & 3) === 0 || Zo(e, t)) {
        if (a = t & -t, a === e.callbackPriority) return a;
        switch (l !== null && Sf(l), Qi(t)) {
          case 2:
          case 8:
            t = Lc;
            break;
          case 32:
            t = ls;
            break;
          case 268435456:
            t = yc;
            break;
          default:
            t = ls;
        }
        return l = Dm.bind(null, e), t = ji(t, l), e.callbackPriority = a, e.callbackNode = t, a;
      }
      return l !== null && l !== null && Sf(l), e.callbackPriority = 2, e.callbackNode = null, 2;
    }
    function Dm(e, a) {
      if (xe !== 0 && xe !== 5)
        return e.callbackNode = null, e.callbackPriority = 0, null;
      var t = e.callbackNode;
      if (_s() && e.callbackNode !== t)
        return null;
      var l = P;
      return l = Ts(
        e,
        e === J ? l : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l === 0 ? null : (gm(e, l, a), Bm(e, $e()), e.callbackNode != null && e.callbackNode === t ? Dm.bind(null, e) : null);
    }
    function qn(e, a) {
      if (_s()) return null;
      gm(e, a, !0);
    }
    function Lg() {
      Ag(function() {
        (X & 6) !== 0 ? ji(
          gc,
          gg
        ) : Tm();
      });
    }
    function Hr() {
      if (mt === 0) {
        var e = Ul;
        e === 0 && (e = Su, Su <<= 1, (Su & 261888) === 0 && (Su = 256)), mt = e;
      }
      return mt;
    }
    function Nn(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Pu("" + e);
    }
    function Pn(e, a) {
      var t = a.ownerDocument.createElement("input");
      return t.name = a.name, t.value = a.value, e.id && t.setAttribute("form", e.id), a.parentNode.insertBefore(t, a), e = new FormData(e), t.parentNode.removeChild(t), e;
    }
    function yg(e, a, t, l, o) {
      if (a === "submit" && t && t.stateNode === o) {
        var u = Nn(
          (o[Ke] || null).action
        ), s = l.submitter;
        s && (a = (a = s[Ke] || null) ? Nn(a.formAction) : s.getAttribute("formAction"), a !== null && (u = a, s = null));
        var f = new Bs(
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
                  if (mt !== 0) {
                    var i = s ? Pn(o, s) : new FormData(o);
                    ki(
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
                  typeof u == "function" && (f.preventDefault(), i = s ? Pn(o, s) : new FormData(o), ki(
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
    for (Eu = 0; Eu < mi.length; Eu++)
      Hu = mi[Eu], Fn = Hu.toLowerCase(), Gn = Hu[0].toUpperCase() + Hu.slice(1), xa(
        Fn,
        "on" + Gn
      );
    var Hu, Fn, Gn, Eu;
    xa(_c, "onAnimationEnd");
    xa(Xc, "onAnimationIteration");
    xa(Vc, "onAnimationStart");
    xa("dblclick", "onDoubleClick");
    xa("focusin", "onFocus");
    xa("focusout", "onBlur");
    xa(U0, "onTransitionRun");
    xa(z0, "onTransitionStart");
    xa(q0, "onTransitionCancel");
    xa(Wc, "onTransitionEnd");
    El("onMouseEnter", ["mouseout", "mouseover"]);
    El("onMouseLeave", ["mouseout", "mouseover"]);
    El("onPointerEnter", ["pointerout", "pointerover"]);
    El("onPointerLeave", ["pointerout", "pointerover"]);
    Zt(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(" ")
    );
    Zt(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    );
    Zt("onBeforeInput", [
      "compositionend",
      "keypress",
      "textInput",
      "paste"
    ]);
    Zt(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    );
    Zt(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    );
    Zt(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
    var _o = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ), xg = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_o)
    );
    function Rm(e, a) {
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
                us(g);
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
                us(g);
              }
              o.currentTarget = null, u = i;
            }
        }
      }
    }
    function q(e, a) {
      var t = a[si];
      t === void 0 && (t = a[si] = /* @__PURE__ */ new Set());
      var l = e + "__bubble";
      t.has(l) || (Om(a, e, 2, !1), t.add(l));
    }
    function Yf(e, a, t) {
      var l = 0;
      a && (l |= 4), Om(
        t,
        e,
        l,
        a
      );
    }
    var Uu = "_reactListening" + Math.random().toString(36).slice(2);
    function Ur(e) {
      if (!e[Uu]) {
        e[Uu] = !0, vc.forEach(function(t) {
          t !== "selectionchange" && (xg.has(t) || Yf(t, !1, e), Yf(t, !0, e));
        });
        var a = e.nodeType === 9 ? e : e.ownerDocument;
        a === null || a[Uu] || (a[Uu] = !0, Yf("selectionchange", !1, a));
      }
    }
    function Om(e, a, t, l) {
      switch (Wm(a)) {
        case 2:
          var o = Kg;
          break;
        case 8:
          o = Yg;
          break;
        default:
          o = Pr;
      }
      t = o.bind(
        null,
        a,
        t,
        e
      ), o = void 0, !ni || a !== "touchstart" && a !== "touchmove" && a !== "wheel" || (o = !0), l ? o !== void 0 ? e.addEventListener(a, t, {
        capture: !0,
        passive: o
      }) : e.addEventListener(a, t, !0) : o !== void 0 ? e.addEventListener(a, t, {
        passive: o
      }) : e.addEventListener(a, t, !1);
    }
    function jf(e, a, t, l, o) {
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
              if (s = gl(f), s === null) return;
              if (i = s.tag, i === 5 || i === 6 || i === 26 || i === 27) {
                l = u = s;
                continue e;
              }
              f = f.parentNode;
            }
          }
          l = l.return;
        }
      Rc(function() {
        var r = u, g = er(t), L = [];
        e: {
          var n = Kc.get(e);
          if (n !== void 0) {
            var h = Bs, w = e;
            switch (e) {
              case "keypress":
                if (Gu(t) === 0) break e;
              case "keydown":
              case "keyup":
                h = m0;
                break;
              case "focusin":
                w = "focus", h = Af;
                break;
              case "focusout":
                w = "blur", h = Af;
                break;
              case "beforeblur":
              case "afterblur":
                h = Af;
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
                h = Yd;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                h = t0;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                h = L0;
                break;
              case _c:
              case Xc:
              case Vc:
                h = u0;
                break;
              case Wc:
                h = x0;
                break;
              case "scroll":
              case "scrollend":
                h = e0;
                break;
              case "wheel":
                h = b0;
                break;
              case "copy":
              case "cut":
              case "paste":
                h = f0;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                h = Zd;
                break;
              case "toggle":
              case "beforetoggle":
                h = C0;
            }
            var C = (a & 4) !== 0, k = !C && (e === "scroll" || e === "scrollend"), c = C ? n !== null ? n + "Capture" : null : n;
            C = [];
            for (var d = r, m; d !== null; ) {
              var y = d;
              if (m = y.stateNode, y = y.tag, y !== 5 && y !== 26 && y !== 27 || m === null || c === null || (y = Ho(d, c), y != null && C.push(
                Xo(d, y, m)
              )), k) break;
              d = d.return;
            }
            0 < C.length && (n = new h(
              n,
              w,
              null,
              t,
              g
            ), L.push({ event: n, listeners: C }));
          }
        }
        if ((a & 7) === 0) {
          e: {
            if (n = e === "mouseover" || e === "pointerover", h = e === "mouseout" || e === "pointerout", n && t !== di && (w = t.relatedTarget || t.fromElement) && (gl(w) || w[Xl]))
              break e;
            if ((h || n) && (n = g.window === g ? g : (n = g.ownerDocument) ? n.defaultView || n.parentWindow : window, h ? (w = t.relatedTarget || t.toElement, h = r, w = w ? gl(w) : null, w !== null && (k = Yo(w), C = w.tag, w !== k || C !== 5 && C !== 27 && C !== 6) && (w = null)) : (h = null, w = r), h !== w)) {
              if (C = Yd, y = "onMouseLeave", c = "onMouseEnter", d = "mouse", (e === "pointerout" || e === "pointerover") && (C = Zd, y = "onPointerLeave", c = "onPointerEnter", d = "pointer"), k = h == null ? n : yo(h), m = w == null ? n : yo(w), n = new C(
                y,
                d + "leave",
                h,
                t,
                g
              ), n.target = k, n.relatedTarget = m, y = null, gl(g) === r && (C = new C(
                c,
                d + "enter",
                w,
                t,
                g
              ), C.target = m, C.relatedTarget = k, y = C), k = y, h && w)
                a: {
                  for (C = wg, c = h, d = w, m = 0, y = c; y; y = C(y))
                    m++;
                  y = 0;
                  for (var A = d; A; A = C(A))
                    y++;
                  for (; 0 < m - y; )
                    c = C(c), m--;
                  for (; 0 < y - m; )
                    d = C(d), y--;
                  for (; m--; ) {
                    if (c === d || d !== null && c === d.alternate) {
                      C = c;
                      break a;
                    }
                    c = C(c), d = C(d);
                  }
                  C = null;
                }
              else C = null;
              h !== null && _n(
                L,
                n,
                h,
                C,
                !1
              ), w !== null && k !== null && _n(
                L,
                k,
                w,
                C,
                !0
              );
            }
          }
          e: {
            if (n = r ? yo(r) : window, h = n.nodeName && n.nodeName.toLowerCase(), h === "select" || h === "input" && n.type === "file")
              var B = en;
            else if ($d(n))
              if (qc)
                B = O0;
              else {
                B = D0;
                var I = B0;
              }
            else
              h = n.nodeName, !h || h.toLowerCase() !== "input" || n.type !== "checkbox" && n.type !== "radio" ? r && $i(r.elementType) && (B = en) : B = R0;
            if (B && (B = B(e, r))) {
              zc(
                L,
                B,
                t,
                g
              );
              break e;
            }
            I && I(e, n, r), e === "focusout" && r && n.type === "number" && r.memoizedProps.value != null && ri(n, "number", n.value);
          }
          switch (I = r ? yo(r) : window, e) {
            case "focusin":
              ($d(I) || I.contentEditable === "true") && (xl = I, ci = r, Co = null);
              break;
            case "focusout":
              Co = ci = xl = null;
              break;
            case "mousedown":
              pi = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              pi = !1, on(L, t, g);
              break;
            case "selectionchange":
              if (H0) break;
            case "keydown":
            case "keyup":
              on(L, t, g);
          }
          var M;
          if (lr)
            e: {
              switch (e) {
                case "compositionstart":
                  var D = "onCompositionStart";
                  break e;
                case "compositionend":
                  D = "onCompositionEnd";
                  break e;
                case "compositionupdate":
                  D = "onCompositionUpdate";
                  break e;
              }
              D = void 0;
            }
          else
            yl ? Hc(e, t) && (D = "onCompositionEnd") : e === "keydown" && t.keyCode === 229 && (D = "onCompositionStart");
          D && (Ec && t.locale !== "ko" && (yl || D !== "onCompositionStart" ? D === "onCompositionEnd" && yl && (M = Oc()) : (nt = g, ar = "value" in nt ? nt.value : nt.textContent, yl = !0)), I = Ss(r, D), 0 < I.length && (D = new jd(
            D,
            e,
            null,
            t,
            g
          ), L.push({ event: D, listeners: I }), M ? D.data = M : (M = Uc(t), M !== null && (D.data = M)))), (M = I0 ? k0(e, t) : A0(e, t)) && (D = Ss(r, "onBeforeInput"), 0 < D.length && (I = new jd(
            "onBeforeInput",
            "beforeinput",
            null,
            t,
            g
          ), L.push({
            event: I,
            listeners: D
          }), I.data = M)), yg(
            L,
            e,
            r,
            t,
            g
          );
        }
        Rm(L, a);
      });
    }
    function Xo(e, a, t) {
      return {
        instance: e,
        listener: a,
        currentTarget: t
      };
    }
    function Ss(e, a) {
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
    function wg(e) {
      if (e === null) return null;
      do
        e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function _n(e, a, t, l, o) {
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
    var bg = /\r\n?/g, Sg = /\u0000|\uFFFD/g;
    function Xn(e) {
      return (typeof e == "string" ? e : "" + e).replace(bg, `
`).replace(Sg, "");
    }
    function Em(e, a) {
      return a = Xn(a), Xn(e) === a;
    }
    function Z(e, a, t, l, o, u) {
      switch (t) {
        case "children":
          typeof l == "string" ? a === "body" || a === "textarea" && l === "" || Hl(e, l) : (typeof l == "number" || typeof l == "bigint") && a !== "body" && Hl(e, "" + l);
          break;
        case "className":
          Iu(e, "class", l);
          break;
        case "tabIndex":
          Iu(e, "tabindex", l);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          Iu(e, t, l);
          break;
        case "style":
          Dc(e, l, u);
          break;
        case "data":
          if (a !== "object") {
            Iu(e, "data", l);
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
          l = Pu("" + l), e.setAttribute(t, l);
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
            typeof u == "function" && (t === "formAction" ? (a !== "input" && Z(e, a, "name", o.name, o, null), Z(
              e,
              a,
              "formEncType",
              o.formEncType,
              o,
              null
            ), Z(
              e,
              a,
              "formMethod",
              o.formMethod,
              o,
              null
            ), Z(
              e,
              a,
              "formTarget",
              o.formTarget,
              o,
              null
            )) : (Z(e, a, "encType", o.encType, o, null), Z(e, a, "method", o.method, o, null), Z(e, a, "target", o.target, o, null)));
          if (l == null || typeof l == "symbol" || typeof l == "boolean") {
            e.removeAttribute(t);
            break;
          }
          l = Pu("" + l), e.setAttribute(t, l);
          break;
        case "onClick":
          l != null && (e.onclick = Ga);
          break;
        case "onScroll":
          l != null && q("scroll", e);
          break;
        case "onScrollEnd":
          l != null && q("scrollend", e);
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
          t = Pu("" + l), e.setAttributeNS(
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
          q("beforetoggle", e), q("toggle", e), Nu(e, "popover", l);
          break;
        case "xlinkActuate":
          Ea(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:actuate",
            l
          );
          break;
        case "xlinkArcrole":
          Ea(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:arcrole",
            l
          );
          break;
        case "xlinkRole":
          Ea(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:role",
            l
          );
          break;
        case "xlinkShow":
          Ea(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:show",
            l
          );
          break;
        case "xlinkTitle":
          Ea(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:title",
            l
          );
          break;
        case "xlinkType":
          Ea(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:type",
            l
          );
          break;
        case "xmlBase":
          Ea(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:base",
            l
          );
          break;
        case "xmlLang":
          Ea(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:lang",
            l
          );
          break;
        case "xmlSpace":
          Ea(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:space",
            l
          );
          break;
        case "is":
          Nu(e, "is", l);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (t = J1.get(t) || t, Nu(e, t, l));
      }
    }
    function zi(e, a, t, l, o, u) {
      switch (t) {
        case "style":
          Dc(e, l, u);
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
          typeof l == "string" ? Hl(e, l) : (typeof l == "number" || typeof l == "bigint") && Hl(e, "" + l);
          break;
        case "onScroll":
          l != null && q("scroll", e);
          break;
        case "onScrollEnd":
          l != null && q("scrollend", e);
          break;
        case "onClick":
          l != null && (e.onclick = Ga);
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
          if (!Ic.hasOwnProperty(t))
            e: {
              if (t[0] === "o" && t[1] === "n" && (o = t.endsWith("Capture"), a = t.slice(2, o ? t.length - 7 : void 0), u = e[Ke] || null, u = u != null ? u[t] : null, typeof u == "function" && e.removeEventListener(a, u, o), typeof l == "function")) {
                typeof u != "function" && u !== null && (t in e ? e[t] = null : e.hasAttribute(t) && e.removeAttribute(t)), e.addEventListener(a, l, o);
                break e;
              }
              t in e ? e[t] = l : l === !0 ? e.setAttribute(t, "") : Nu(e, t, l);
            }
      }
    }
    function Oe(e, a, t) {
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
          q("error", e), q("load", e);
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
                    Z(e, a, u, s, t, null);
                }
            }
          o && Z(e, a, "srcSet", t.srcSet, t, null), l && Z(e, a, "src", t.src, t, null);
          return;
        case "input":
          q("invalid", e);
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
                    Z(e, a, l, g, t, null);
                }
            }
          Mc(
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
          q("invalid", e), l = s = u = null;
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
                  Z(e, a, o, f, t, null);
              }
          a = u, t = s, e.multiple = !!l, a != null ? Al(e, !!l, a, !1) : t != null && Al(e, !!l, t, !0);
          return;
        case "textarea":
          q("invalid", e), u = o = l = null;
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
                  Z(e, a, s, f, t, null);
              }
          Bc(e, l, o, u);
          return;
        case "option":
          for (i in t)
            t.hasOwnProperty(i) && (l = t[i], l != null) && (i === "selected" ? e.selected = l && typeof l != "function" && typeof l != "symbol" : Z(e, a, i, l, t, null));
          return;
        case "dialog":
          q("beforetoggle", e), q("toggle", e), q("cancel", e), q("close", e);
          break;
        case "iframe":
        case "object":
          q("load", e);
          break;
        case "video":
        case "audio":
          for (l = 0; l < _o.length; l++)
            q(_o[l], e);
          break;
        case "image":
          q("error", e), q("load", e);
          break;
        case "details":
          q("toggle", e);
          break;
        case "embed":
        case "source":
        case "link":
          q("error", e), q("load", e);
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
                  Z(e, a, r, l, t, null);
              }
          return;
        default:
          if ($i(a)) {
            for (g in t)
              t.hasOwnProperty(g) && (l = t[g], l !== void 0 && zi(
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
        t.hasOwnProperty(f) && (l = t[f], l != null && Z(e, a, f, l, t, null));
    }
    function Cg(e, a, t, l) {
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
          for (h in t) {
            var L = t[h];
            if (t.hasOwnProperty(h) && L != null)
              switch (h) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  i = L;
                default:
                  l.hasOwnProperty(h) || Z(e, a, h, null, l, L);
              }
          }
          for (var n in l) {
            var h = l[n];
            if (L = t[n], l.hasOwnProperty(n) && (h != null || L != null))
              switch (n) {
                case "type":
                  u = h;
                  break;
                case "name":
                  o = h;
                  break;
                case "checked":
                  r = h;
                  break;
                case "defaultChecked":
                  g = h;
                  break;
                case "value":
                  s = h;
                  break;
                case "defaultValue":
                  f = h;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (h != null)
                    throw Error(S(137, a));
                  break;
                default:
                  h !== L && Z(
                    e,
                    a,
                    n,
                    h,
                    l,
                    L
                  );
              }
          }
          ii(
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
          h = s = f = n = null;
          for (u in t)
            if (i = t[u], t.hasOwnProperty(u) && i != null)
              switch (u) {
                case "value":
                  break;
                case "multiple":
                  h = i;
                default:
                  l.hasOwnProperty(u) || Z(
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
                  u !== i && Z(
                    e,
                    a,
                    o,
                    u,
                    l,
                    i
                  );
              }
          a = f, t = s, l = h, n != null ? Al(e, !!t, n, !1) : !!l != !!t && (a != null ? Al(e, !!t, a, !0) : Al(e, !!t, t ? [] : "", !1));
          return;
        case "textarea":
          h = n = null;
          for (f in t)
            if (o = t[f], t.hasOwnProperty(f) && o != null && !l.hasOwnProperty(f))
              switch (f) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  Z(e, a, f, null, l, o);
              }
          for (s in l)
            if (o = l[s], u = t[s], l.hasOwnProperty(s) && (o != null || u != null))
              switch (s) {
                case "value":
                  n = o;
                  break;
                case "defaultValue":
                  h = o;
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (o != null) throw Error(S(91));
                  break;
                default:
                  o !== u && Z(e, a, s, o, l, u);
              }
          Tc(e, n, h);
          return;
        case "option":
          for (var w in t)
            n = t[w], t.hasOwnProperty(w) && n != null && !l.hasOwnProperty(w) && (w === "selected" ? e.selected = !1 : Z(
              e,
              a,
              w,
              null,
              l,
              n
            ));
          for (i in l)
            n = l[i], h = t[i], l.hasOwnProperty(i) && n !== h && (n != null || h != null) && (i === "selected" ? e.selected = n && typeof n != "function" && typeof n != "symbol" : Z(
              e,
              a,
              i,
              n,
              l,
              h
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
            n = t[C], t.hasOwnProperty(C) && n != null && !l.hasOwnProperty(C) && Z(e, a, C, null, l, n);
          for (r in l)
            if (n = l[r], h = t[r], l.hasOwnProperty(r) && n !== h && (n != null || h != null))
              switch (r) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (n != null)
                    throw Error(S(137, a));
                  break;
                default:
                  Z(
                    e,
                    a,
                    r,
                    n,
                    l,
                    h
                  );
              }
          return;
        default:
          if ($i(a)) {
            for (var k in t)
              n = t[k], t.hasOwnProperty(k) && n !== void 0 && !l.hasOwnProperty(k) && zi(
                e,
                a,
                k,
                void 0,
                l,
                n
              );
            for (g in l)
              n = l[g], h = t[g], !l.hasOwnProperty(g) || n === h || n === void 0 && h === void 0 || zi(
                e,
                a,
                g,
                n,
                l,
                h
              );
            return;
          }
      }
      for (var c in t)
        n = t[c], t.hasOwnProperty(c) && n != null && !l.hasOwnProperty(c) && Z(e, a, c, null, l, n);
      for (L in l)
        n = l[L], h = t[L], !l.hasOwnProperty(L) || n === h || n == null && h == null || Z(e, a, L, n, l, h);
    }
    function Vn(e) {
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
    function vg() {
      if (typeof performance.getEntriesByType == "function") {
        for (var e = 0, a = 0, t = performance.getEntriesByType("resource"), l = 0; l < t.length; l++) {
          var o = t[l], u = o.transferSize, s = o.initiatorType, f = o.duration;
          if (u && f && Vn(s)) {
            for (s = 0, f = o.responseEnd, l += 1; l < t.length; l++) {
              var i = t[l], r = i.startTime;
              if (r > f) break;
              var g = i.transferSize, L = i.initiatorType;
              g && Vn(L) && (i = i.responseEnd, s += g * (i < f ? 1 : (f - r) / (i - r)));
            }
            if (--l, a += 8 * (u + s) / (o.duration / 1e3), e++, 10 < e) break;
          }
        }
        if (0 < e) return a / e / 1e6;
      }
      return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
    }
    var qi = null, Ni = null;
    function Cs(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function Wn(e) {
      switch (e) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function Hm(e, a) {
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
    function Pi(e, a) {
      return e === "textarea" || e === "noscript" || typeof a.children == "string" || typeof a.children == "number" || typeof a.children == "bigint" || typeof a.dangerouslySetInnerHTML == "object" && a.dangerouslySetInnerHTML !== null && a.dangerouslySetInnerHTML.__html != null;
    }
    var Zf = null;
    function Ig() {
      var e = window.event;
      return e && e.type === "popstate" ? e === Zf ? !1 : (Zf = e, !0) : (Zf = null, !1);
    }
    var Um = typeof setTimeout == "function" ? setTimeout : void 0, kg = typeof clearTimeout == "function" ? clearTimeout : void 0, Kn = typeof Promise == "function" ? Promise : void 0, Ag = typeof queueMicrotask == "function" ? queueMicrotask : typeof Kn < "u" ? function(e) {
      return Kn.resolve(null).then(e).catch(Mg);
    } : Um;
    function Mg(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function Tt(e) {
      return e === "head";
    }
    function Yn(e, a) {
      var t = a, l = 0;
      do {
        var o = t.nextSibling;
        if (e.removeChild(t), o && o.nodeType === 8)
          if (t = o.data, t === "/$" || t === "/&") {
            if (l === 0) {
              e.removeChild(o), _l(a);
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
      _l(a);
    }
    function jn(e, a) {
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
    function Fi(e) {
      var a = e.firstChild;
      for (a && a.nodeType === 10 && (a = a.nextSibling); a; ) {
        var t = a;
        switch (a = a.nextSibling, t.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            Fi(t), Ji(t);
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
    function Tg(e, a, t, l) {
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
        if (e = ma(e.nextSibling), e === null) break;
      }
      return null;
    }
    function Bg(e, a, t) {
      if (a === "") return null;
      for (; e.nodeType !== 3; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = ma(e.nextSibling), e === null)) return null;
      return e;
    }
    function zm(e, a) {
      for (; e.nodeType !== 8; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = ma(e.nextSibling), e === null)) return null;
      return e;
    }
    function Gi(e) {
      return e.data === "$?" || e.data === "$~";
    }
    function _i(e) {
      return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
    }
    function Dg(e, a) {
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
    function ma(e) {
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
    var Xi = null;
    function Zn(e) {
      e = e.nextSibling;
      for (var a = 0; e; ) {
        if (e.nodeType === 8) {
          var t = e.data;
          if (t === "/$" || t === "/&") {
            if (a === 0)
              return ma(e.nextSibling);
            a--;
          } else
            t !== "$" && t !== "$!" && t !== "$?" && t !== "$~" && t !== "&" || a++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function Qn(e) {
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
    function qm(e, a, t) {
      switch (a = Cs(t), e) {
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
      Ji(e);
    }
    var ha = /* @__PURE__ */ new Map(), Jn = /* @__PURE__ */ new Set();
    function vs(e) {
      return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
    }
    var Ja = V.d;
    V.d = {
      f: Rg,
      r: Og,
      D: Eg,
      C: Hg,
      L: Ug,
      m: zg,
      X: Ng,
      S: qg,
      M: Pg
    };
    function Rg() {
      var e = Ja.f(), a = Fs();
      return e || a;
    }
    function Og(e) {
      var a = Vl(e);
      a !== null && a.tag === 5 && a.type === "form" ? Dp(a) : Ja.r(e);
    }
    var jl = typeof document > "u" ? null : document;
    function Nm(e, a, t) {
      var l = jl;
      if (l && typeof a == "string" && a) {
        var o = da(a);
        o = 'link[rel="' + e + '"][href="' + o + '"]', typeof t == "string" && (o += '[crossorigin="' + t + '"]'), Jn.has(o) || (Jn.add(o), e = { rel: e, crossOrigin: t, href: a }, l.querySelector(o) === null && (a = l.createElement("link"), Oe(a, "link", e), ve(a), l.head.appendChild(a)));
      }
    }
    function Eg(e) {
      Ja.D(e), Nm("dns-prefetch", e, null);
    }
    function Hg(e, a) {
      Ja.C(e, a), Nm("preconnect", e, a);
    }
    function Ug(e, a, t) {
      Ja.L(e, a, t);
      var l = jl;
      if (l && e && a) {
        var o = 'link[rel="preload"][as="' + da(a) + '"]';
        a === "image" && t && t.imageSrcSet ? (o += '[imagesrcset="' + da(
          t.imageSrcSet
        ) + '"]', typeof t.imageSizes == "string" && (o += '[imagesizes="' + da(
          t.imageSizes
        ) + '"]')) : o += '[href="' + da(e) + '"]';
        var u = o;
        switch (a) {
          case "style":
            u = Gl(e);
            break;
          case "script":
            u = Zl(e);
        }
        ha.has(u) || (e = le(
          {
            rel: "preload",
            href: a === "image" && t && t.imageSrcSet ? void 0 : e,
            as: a
          },
          t
        ), ha.set(u, e), l.querySelector(o) !== null || a === "style" && l.querySelector(ou(u)) || a === "script" && l.querySelector(uu(u)) || (a = l.createElement("link"), Oe(a, "link", e), ve(a), l.head.appendChild(a)));
      }
    }
    function zg(e, a) {
      Ja.m(e, a);
      var t = jl;
      if (t && e) {
        var l = a && typeof a.as == "string" ? a.as : "script", o = 'link[rel="modulepreload"][as="' + da(l) + '"][href="' + da(e) + '"]', u = o;
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            u = Zl(e);
        }
        if (!ha.has(u) && (e = le({ rel: "modulepreload", href: e }, a), ha.set(u, e), t.querySelector(o) === null)) {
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
          l = t.createElement("link"), Oe(l, "link", e), ve(l), t.head.appendChild(l);
        }
      }
    }
    function qg(e, a, t) {
      Ja.S(e, a, t);
      var l = jl;
      if (l && e) {
        var o = kl(l).hoistableStyles, u = Gl(e);
        a = a || "default";
        var s = o.get(u);
        if (!s) {
          var f = { loading: 0, preload: null };
          if (s = l.querySelector(
            ou(u)
          ))
            f.loading = 5;
          else {
            e = le(
              { rel: "stylesheet", href: e, "data-precedence": a },
              t
            ), (t = ha.get(u)) && zr(e, t);
            var i = s = l.createElement("link");
            ve(i), Oe(i, "link", e), i._p = new Promise(function(r, g) {
              i.onload = r, i.onerror = g;
            }), i.addEventListener("load", function() {
              f.loading |= 1;
            }), i.addEventListener("error", function() {
              f.loading |= 2;
            }), f.loading |= 4, Zu(s, a, l);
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
    function Ng(e, a) {
      Ja.X(e, a);
      var t = jl;
      if (t && e) {
        var l = kl(t).hoistableScripts, o = Zl(e), u = l.get(o);
        u || (u = t.querySelector(uu(o)), u || (e = le({ src: e, async: !0 }, a), (a = ha.get(o)) && qr(e, a), u = t.createElement("script"), ve(u), Oe(u, "link", e), t.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, l.set(o, u));
      }
    }
    function Pg(e, a) {
      Ja.M(e, a);
      var t = jl;
      if (t && e) {
        var l = kl(t).hoistableScripts, o = Zl(e), u = l.get(o);
        u || (u = t.querySelector(uu(o)), u || (e = le({ src: e, async: !0, type: "module" }, a), (a = ha.get(o)) && qr(e, a), u = t.createElement("script"), ve(u), Oe(u, "link", e), t.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, l.set(o, u));
      }
    }
    function $n(e, a, t, l) {
      var o = (o = ht.current) ? vs(o) : null;
      if (!o) throw Error(S(446));
      switch (e) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof t.precedence == "string" && typeof t.href == "string" ? (a = Gl(t.href), t = kl(
            o
          ).hoistableStyles, l = t.get(a), l || (l = {
            type: "style",
            instance: null,
            count: 0,
            state: null
          }, t.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (t.rel === "stylesheet" && typeof t.href == "string" && typeof t.precedence == "string") {
            e = Gl(t.href);
            var u = kl(
              o
            ).hoistableStyles, s = u.get(e);
            if (s || (o = o.ownerDocument || o, s = {
              type: "stylesheet",
              instance: null,
              count: 0,
              state: { loading: 0, preload: null }
            }, u.set(e, s), (u = o.querySelector(
              ou(e)
            )) && !u._p && (s.instance = u, s.state.loading = 5), ha.has(e) || (t = {
              rel: "preload",
              as: "style",
              href: t.href,
              crossOrigin: t.crossOrigin,
              integrity: t.integrity,
              media: t.media,
              hrefLang: t.hrefLang,
              referrerPolicy: t.referrerPolicy
            }, ha.set(e, t), u || Fg(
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
          return a = t.async, t = t.src, typeof t == "string" && a && typeof a != "function" && typeof a != "symbol" ? (a = Zl(t), t = kl(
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
    function Gl(e) {
      return 'href="' + da(e) + '"';
    }
    function ou(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function Pm(e) {
      return le({}, e, {
        "data-precedence": e.precedence,
        precedence: null
      });
    }
    function Fg(e, a, t, l) {
      e.querySelector('link[rel="preload"][as="style"][' + a + "]") ? l.loading = 1 : (a = e.createElement("link"), l.preload = a, a.addEventListener("load", function() {
        return l.loading |= 1;
      }), a.addEventListener("error", function() {
        return l.loading |= 2;
      }), Oe(a, "link", t), ve(a), e.head.appendChild(a));
    }
    function Zl(e) {
      return '[src="' + da(e) + '"]';
    }
    function uu(e) {
      return "script[async]" + e;
    }
    function ec(e, a, t) {
      if (a.count++, a.instance === null)
        switch (a.type) {
          case "style":
            var l = e.querySelector(
              'style[data-href~="' + da(t.href) + '"]'
            );
            if (l)
              return a.instance = l, ve(l), l;
            var o = le({}, t, {
              "data-href": t.href,
              "data-precedence": t.precedence,
              href: null,
              precedence: null
            });
            return l = (e.ownerDocument || e).createElement(
              "style"
            ), ve(l), Oe(l, "style", o), Zu(l, t.precedence, e), a.instance = l;
          case "stylesheet":
            o = Gl(t.href);
            var u = e.querySelector(
              ou(o)
            );
            if (u)
              return a.state.loading |= 4, a.instance = u, ve(u), u;
            l = Pm(t), (o = ha.get(o)) && zr(l, o), u = (e.ownerDocument || e).createElement("link"), ve(u);
            var s = u;
            return s._p = new Promise(function(f, i) {
              s.onload = f, s.onerror = i;
            }), Oe(u, "link", l), a.state.loading |= 4, Zu(u, t.precedence, e), a.instance = u;
          case "script":
            return u = Zl(t.src), (o = e.querySelector(
              uu(u)
            )) ? (a.instance = o, ve(o), o) : (l = t, (o = ha.get(u)) && (l = le({}, t), qr(l, o)), e = e.ownerDocument || e, o = e.createElement("script"), ve(o), Oe(o, "link", l), e.head.appendChild(o), a.instance = o);
          case "void":
            return null;
          default:
            throw Error(S(443, a.type));
        }
      else
        a.type === "stylesheet" && (a.state.loading & 4) === 0 && (l = a.instance, a.state.loading |= 4, Zu(l, t.precedence, e));
      return a.instance;
    }
    function Zu(e, a, t) {
      for (var l = t.querySelectorAll(
        'link[rel="stylesheet"][data-precedence],style[data-precedence]'
      ), o = l.length ? l[l.length - 1] : null, u = o, s = 0; s < l.length; s++) {
        var f = l[s];
        if (f.dataset.precedence === a) u = f;
        else if (u !== o) break;
      }
      u ? u.parentNode.insertBefore(e, u.nextSibling) : (a = t.nodeType === 9 ? t.head : t, a.insertBefore(e, a.firstChild));
    }
    function zr(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.title == null && (e.title = a.title);
    }
    function qr(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.integrity == null && (e.integrity = a.integrity);
    }
    var Qu = null;
    function ac(e, a, t) {
      if (Qu === null) {
        var l = /* @__PURE__ */ new Map(), o = Qu = /* @__PURE__ */ new Map();
        o.set(t, l);
      } else
        o = Qu, l = o.get(t), l || (l = /* @__PURE__ */ new Map(), o.set(t, l));
      if (l.has(e)) return l;
      for (l.set(e, null), t = t.getElementsByTagName(e), o = 0; o < t.length; o++) {
        var u = t[o];
        if (!(u[Jo] || u[Be] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
          var s = u.getAttribute(a) || "";
          s = e + s;
          var f = l.get(s);
          f ? f.push(u) : l.set(s, [u]);
        }
      }
      return l;
    }
    function tc(e, a, t) {
      e = e.ownerDocument || e, e.head.insertBefore(
        t,
        a === "title" ? e.querySelector("head > title") : null
      );
    }
    function Gg(e, a, t) {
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
    function Fm(e) {
      return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
    }
    function _g(e, a, t, l) {
      if (t.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (t.state.loading & 4) === 0) {
        if (t.instance === null) {
          var o = Gl(l.href), u = a.querySelector(
            ou(o)
          );
          if (u) {
            a = u._p, a !== null && typeof a == "object" && typeof a.then == "function" && (e.count++, e = Is.bind(e), a.then(e, e)), t.state.loading |= 4, t.instance = u, ve(u);
            return;
          }
          u = a.ownerDocument || a, l = Pm(l), (o = ha.get(o)) && zr(l, o), u = u.createElement("link"), ve(u);
          var s = u;
          s._p = new Promise(function(f, i) {
            s.onload = f, s.onerror = i;
          }), Oe(u, "link", l), t.instance = u;
        }
        e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(t, a), (a = t.state.preload) && (t.state.loading & 3) === 0 && (e.count++, t = Is.bind(e), a.addEventListener("load", t), a.addEventListener("error", t));
      }
    }
    var Qf = 0;
    function Xg(e, a) {
      return e.stylesheets && e.count === 0 && Ju(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(t) {
        var l = setTimeout(function() {
          if (e.stylesheets && Ju(e, e.stylesheets), e.unsuspend) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        }, 6e4 + a);
        0 < e.imgBytes && Qf === 0 && (Qf = 62500 * vg());
        var o = setTimeout(
          function() {
            if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Ju(e, e.stylesheets), e.unsuspend)) {
              var u = e.unsuspend;
              e.unsuspend = null, u();
            }
          },
          (e.imgBytes > Qf ? 50 : 800) + a
        );
        return e.unsuspend = t, function() {
          e.unsuspend = null, clearTimeout(l), clearTimeout(o);
        };
      } : null;
    }
    function Is() {
      if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
        if (this.stylesheets) Ju(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          this.unsuspend = null, e();
        }
      }
    }
    var ks = null;
    function Ju(e, a) {
      e.stylesheets = null, e.unsuspend !== null && (e.count++, ks = /* @__PURE__ */ new Map(), a.forEach(Vg, e), ks = null, Is.call(e));
    }
    function Vg(e, a) {
      if (!(a.state.loading & 4)) {
        var t = ks.get(e);
        if (t) var l = t.get(null);
        else {
          t = /* @__PURE__ */ new Map(), ks.set(e, t);
          for (var o = e.querySelectorAll(
            "link[data-precedence],style[data-precedence]"
          ), u = 0; u < o.length; u++) {
            var s = o[u];
            (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (t.set(s.dataset.precedence, s), l = s);
          }
          l && t.set(null, l);
        }
        o = a.instance, s = o.getAttribute("data-precedence"), u = t.get(s) || l, u === l && t.set(null, o), t.set(s, o), this.count++, l = Is.bind(this), o.addEventListener("load", l), o.addEventListener("error", l), u ? u.parentNode.insertBefore(o, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(o, e.firstChild)), a.state.loading |= 4;
      }
    }
    var Vo = {
      $$typeof: Fa,
      Provider: null,
      Consumer: null,
      _currentValue: Pt,
      _currentValue2: Pt,
      _threadCount: 0
    };
    function Wg(e, a, t, l, o, u, s, f, i) {
      this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Cf(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Cf(0), this.hiddenUpdates = Cf(null), this.identifierPrefix = l, this.onUncaughtError = o, this.onCaughtError = u, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = i, this.incompleteTransitions = /* @__PURE__ */ new Map();
    }
    function Gm(e, a, t, l, o, u, s, f, i, r, g, L) {
      return e = new Wg(
        e,
        a,
        t,
        s,
        i,
        r,
        g,
        L,
        f
      ), a = 1, u === !0 && (a |= 24), u = Qe(3, null, null, a), e.current = u, u.stateNode = e, a = dr(), a.refCount++, e.pooledCache = a, a.refCount++, u.memoizedState = {
        element: l,
        isDehydrated: t,
        cache: a
      }, pr(u), e;
    }
    function _m(e) {
      return e ? (e = Sl, e) : Sl;
    }
    function Xm(e, a, t, l, o, u) {
      o = _m(o), l.context === null ? l.context = o : l.pendingContext = o, l = Lt(a), l.payload = { element: t }, u = u === void 0 ? null : u, u !== null && (l.callback = u), t = yt(e, l, a), t !== null && (We(t, e, a), Io(t, e, a));
    }
    function lc(e, a) {
      if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var t = e.retryLane;
        e.retryLane = t !== 0 && t < a ? t : a;
      }
    }
    function Nr(e, a) {
      lc(e, a), (e = e.alternate) && lc(e, a);
    }
    function Vm(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = $t(e, 67108864);
        a !== null && We(a, e, 67108864), Nr(e, 67108864);
      }
    }
    function oc(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = ta();
        a = Zi(a);
        var t = $t(e, a);
        t !== null && We(t, e, a), Nr(e, a);
      }
    }
    var As = !0;
    function Kg(e, a, t, l) {
      var o = O.T;
      O.T = null;
      var u = V.p;
      try {
        V.p = 2, Pr(e, a, t, l);
      } finally {
        V.p = u, O.T = o;
      }
    }
    function Yg(e, a, t, l) {
      var o = O.T;
      O.T = null;
      var u = V.p;
      try {
        V.p = 8, Pr(e, a, t, l);
      } finally {
        V.p = u, O.T = o;
      }
    }
    function Pr(e, a, t, l) {
      if (As) {
        var o = Vi(l);
        if (o === null)
          jf(
            e,
            a,
            l,
            Ms,
            t
          ), uc(e, l);
        else if (Zg(
          o,
          e,
          a,
          t,
          l
        ))
          l.stopPropagation();
        else if (uc(e, l), a & 4 && -1 < jg.indexOf(e)) {
          for (; o !== null; ) {
            var u = Vl(o);
            if (u !== null)
              switch (u.tag) {
                case 3:
                  if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                    var s = zt(u.pendingLanes);
                    if (s !== 0) {
                      var f = u;
                      for (f.pendingLanes |= 2, f.entangledLanes |= 2; s; ) {
                        var i = 1 << 31 - aa(s);
                        f.entanglements[1] |= i, s &= ~i;
                      }
                      Ba(u), (X & 6) === 0 && (Ls = $e() + 500, lu(0, !1));
                    }
                  }
                  break;
                case 31:
                case 13:
                  f = $t(u, 2), f !== null && We(f, u, 2), Fs(), Nr(u, 2);
              }
            if (u = Vi(l), u === null && jf(
              e,
              a,
              l,
              Ms,
              t
            ), u === o) break;
            o = u;
          }
          o !== null && l.stopPropagation();
        } else
          jf(
            e,
            a,
            l,
            null,
            t
          );
      }
    }
    function Vi(e) {
      return e = er(e), Fr(e);
    }
    var Ms = null;
    function Fr(e) {
      if (Ms = null, e = gl(e), e !== null) {
        var a = Yo(e);
        if (a === null) e = null;
        else {
          var t = a.tag;
          if (t === 13) {
            if (e = nc(a), e !== null) return e;
            e = null;
          } else if (t === 31) {
            if (e = cc(a), e !== null) return e;
            e = null;
          } else if (t === 3) {
            if (a.stateNode.current.memoizedState.isDehydrated)
              return a.tag === 3 ? a.stateNode.containerInfo : null;
            e = null;
          } else a !== e && (e = null);
        }
      }
      return Ms = e, null;
    }
    function Wm(e) {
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
          switch (U1()) {
            case gc:
              return 2;
            case Lc:
              return 8;
            case ls:
            case z1:
              return 32;
            case yc:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Wi = !1, bt = null, St = null, Ct = null, Wo = /* @__PURE__ */ new Map(), Ko = /* @__PURE__ */ new Map(), rt = [], jg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
      " "
    );
    function uc(e, a) {
      switch (e) {
        case "focusin":
        case "focusout":
          bt = null;
          break;
        case "dragenter":
        case "dragleave":
          St = null;
          break;
        case "mouseover":
        case "mouseout":
          Ct = null;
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
      }, a !== null && (a = Vl(a), a !== null && Vm(a)), e) : (e.eventSystemFlags |= l, a = e.targetContainers, o !== null && a.indexOf(o) === -1 && a.push(o), e);
    }
    function Zg(e, a, t, l, o) {
      switch (a) {
        case "focusin":
          return bt = mo(
            bt,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "dragenter":
          return St = mo(
            St,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "mouseover":
          return Ct = mo(
            Ct,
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
    function Km(e) {
      var a = gl(e.target);
      if (a !== null) {
        var t = Yo(a);
        if (t !== null) {
          if (a = t.tag, a === 13) {
            if (a = nc(t), a !== null) {
              e.blockedOn = a, Fd(e.priority, function() {
                oc(t);
              });
              return;
            }
          } else if (a === 31) {
            if (a = cc(t), a !== null) {
              e.blockedOn = a, Fd(e.priority, function() {
                oc(t);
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
    function $u(e) {
      if (e.blockedOn !== null) return !1;
      for (var a = e.targetContainers; 0 < a.length; ) {
        var t = Vi(e.nativeEvent);
        if (t === null) {
          t = e.nativeEvent;
          var l = new t.constructor(
            t.type,
            t
          );
          di = l, t.target.dispatchEvent(l), di = null;
        } else
          return a = Vl(t), a !== null && Vm(a), e.blockedOn = t, !1;
        a.shift();
      }
      return !0;
    }
    function sc(e, a, t) {
      $u(e) && t.delete(a);
    }
    function Qg() {
      Wi = !1, bt !== null && $u(bt) && (bt = null), St !== null && $u(St) && (St = null), Ct !== null && $u(Ct) && (Ct = null), Wo.forEach(sc), Ko.forEach(sc);
    }
    function zu(e, a) {
      e.blockedOn === a && (e.blockedOn = null, Wi || (Wi = !0, we.unstable_scheduleCallback(
        we.unstable_NormalPriority,
        Qg
      )));
    }
    var qu = null;
    function fc(e) {
      qu !== e && (qu = e, we.unstable_scheduleCallback(
        we.unstable_NormalPriority,
        function() {
          qu === e && (qu = null);
          for (var a = 0; a < e.length; a += 3) {
            var t = e[a], l = e[a + 1], o = e[a + 2];
            if (typeof l != "function") {
              if (Fr(l || t) === null)
                continue;
              break;
            }
            var u = Vl(t);
            u !== null && (e.splice(a, 3), a -= 3, ki(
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
    function _l(e) {
      function a(i) {
        return zu(i, e);
      }
      bt !== null && zu(bt, e), St !== null && zu(St, e), Ct !== null && zu(Ct, e), Wo.forEach(a), Ko.forEach(a);
      for (var t = 0; t < rt.length; t++) {
        var l = rt[t];
        l.blockedOn === e && (l.blockedOn = null);
      }
      for (; 0 < rt.length && (t = rt[0], t.blockedOn === null); )
        Km(t), t.blockedOn === null && rt.shift();
      if (t = (e.ownerDocument || e).$$reactFormReplay, t != null)
        for (l = 0; l < t.length; l += 3) {
          var o = t[l], u = t[l + 1], s = o[Ke] || null;
          if (typeof u == "function")
            s || fc(t);
          else if (s) {
            var f = null;
            if (u && u.hasAttribute("formAction")) {
              if (o = u, s = u[Ke] || null)
                f = s.formAction;
              else if (Fr(o) !== null) continue;
            } else f = s.action;
            typeof f == "function" ? t[l + 1] = f : (t.splice(l, 3), l -= 3), fc(t);
          }
        }
    }
    function Ym() {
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
    function Gr(e) {
      this._internalRoot = e;
    }
    Xs.prototype.render = Gr.prototype.render = function(e) {
      var a = this._internalRoot;
      if (a === null) throw Error(S(409));
      var t = a.current, l = ta();
      Xm(t, l, e, a, null, null);
    };
    Xs.prototype.unmount = Gr.prototype.unmount = function() {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var a = e.containerInfo;
        Xm(e.current, 2, null, e, null, null), Fs(), a[Xl] = null;
      }
    };
    function Xs(e) {
      this._internalRoot = e;
    }
    Xs.prototype.unstable_scheduleHydration = function(e) {
      if (e) {
        var a = Cc();
        e = { blockedOn: null, target: e, priority: a };
        for (var t = 0; t < rt.length && a !== 0 && a < rt[t].priority; t++) ;
        rt.splice(t, 0, e), t === 0 && Km(e);
      }
    };
    var ic = rc.version;
    if (ic !== "19.2.8")
      throw Error(
        S(
          527,
          ic,
          "19.2.8"
        )
      );
    V.findDOMNode = function(e) {
      var a = e._reactInternals;
      if (a === void 0)
        throw typeof e.render == "function" ? Error(S(188)) : (e = Object.keys(e).join(","), Error(S(268, e)));
      return e = T1(a), e = e !== null ? pc(e) : null, e = e === null ? null : e.stateNode, e;
    };
    var Jg = {
      bundleType: 0,
      version: "19.2.8",
      rendererPackageName: "react-dom",
      currentDispatcherRef: O,
      reconcilerVersion: "19.2.8"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (ho = __REACT_DEVTOOLS_GLOBAL_HOOK__, !ho.isDisabled && ho.supportsFiber))
      try {
        jo = ho.inject(
          Jg
        ), ea = ho;
      } catch {
      }
    var ho;
    Vs.createRoot = function(e, a) {
      if (!dc(e)) throw Error(S(299));
      var t = !1, l = "", o = Np, u = Pp, s = Fp;
      return a != null && (a.unstable_strictMode === !0 && (t = !0), a.identifierPrefix !== void 0 && (l = a.identifierPrefix), a.onUncaughtError !== void 0 && (o = a.onUncaughtError), a.onCaughtError !== void 0 && (u = a.onCaughtError), a.onRecoverableError !== void 0 && (s = a.onRecoverableError)), a = Gm(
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
        Ym
      ), e[Xl] = a.current, Ur(e), new Gr(a);
    };
    Vs.hydrateRoot = function(e, a, t) {
      if (!dc(e)) throw Error(S(299));
      var l = !1, o = "", u = Np, s = Pp, f = Fp, i = null;
      return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (o = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError), t.formState !== void 0 && (i = t.formState)), a = Gm(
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
        Ym
      ), a.context = _m(null), t = a.current, l = ta(), l = Zi(l), o = Lt(l), o.callback = null, yt(t, o, l), t = l, a.current.lanes = t, Qo(a, t), Ba(a), e[Xl] = a.current, Ur(e), new Xs(a);
    };
    Vs.version = "19.2.8";
  });

  // node_modules/react-dom/client.js
  var Jm = Ca((BL, Qm) => {
    "use strict";
    function Zm() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Zm);
        } catch (e) {
          console.error(e);
        }
    }
    Zm(), Qm.exports = jm();
  });

  // node_modules/react/cjs/react-jsx-runtime.production.js
  var oh = Ca((js) => {
    "use strict";
    var oL = /* @__PURE__ */ Symbol.for("react.transitional.element"), uL = /* @__PURE__ */ Symbol.for("react.fragment");
    function lh(e, a, t) {
      var l = null;
      if (t !== void 0 && (l = "" + t), a.key !== void 0 && (l = "" + a.key), "key" in a) {
        t = {};
        for (var o in a)
          o !== "key" && (t[o] = a[o]);
      } else t = a;
      return a = t.ref, {
        $$typeof: oL,
        type: e,
        key: l,
        ref: a !== void 0 ? a : null,
        props: t
      };
    }
    js.Fragment = uL;
    js.jsx = lh;
    js.jsxs = lh;
  });

  // node_modules/react/jsx-runtime.js
  var sh = Ca((_L, uh) => {
    "use strict";
    uh.exports = oh();
  });

  // shopify/runtime/client.tsx
  var Ot = ye(ce()), a1 = ye(Jm());

  // src/components/storefront/Storefront.tsx
  var Ue = ye(ce());

  // shopify/runtime/router.tsx
  var fu = ye(ce());

  // src/components/storefront/launch-styles.ts
  var $m = [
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
  var eh = {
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
  var ah = {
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
  var th = [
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
  var Ee = (e) => `/storefront/shoot/${e}.webp`, _r = {
    "M02-BLACK": [
      { src: Ee("m02-black-front-retouched"), label: "On model \xB7 front", status: "retouched", view: "front" },
      { src: Ee("m02-black-outfit-retouched"), label: "On model \xB7 outfit", status: "retouched", view: "outfit" }
    ],
    "U01-BLACK": [
      { src: Ee("boxy-black-wo1-front"), label: "On model \xB7 front", status: "photo", view: "front" },
      { src: Ee("boxy-black-wo1-back"), label: "On model \xB7 back", status: "photo", view: "back" },
      { src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-front.webp?v=1796001112", label: "On her \xB7 front", status: "generated", view: "outfit" },
      { src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-back.webp?v=1796001112", label: "On her \xB7 back", status: "generated", view: "outfit" }
    ],
    "U02-BLACK": [
      { src: Ee("boxy-black-wordmark-front"), label: "On model \xB7 front", status: "photo", view: "front" },
      { src: Ee("boxy-black-wordmark-back"), label: "On model \xB7 back", status: "photo", view: "back" }
    ],
    "M01-BLACK": [
      { src: Ee("m01-black-front"), label: "On model \xB7 front", status: "photo" },
      { src: Ee("m01-black-back"), label: "On model \xB7 back", status: "photo", view: "back" },
      { src: Ee("m01-black-detail"), label: "Logo detail", status: "photo" },
      { src: Ee("m01-black-action"), label: "In motion", status: "photo", view: "outfit" }
    ],
    "M01-NAVY-BLUE": [
      { src: Ee("m01-navy-blue-front"), label: "On model \xB7 front", status: "photo" },
      { src: Ee("m01-navy-blue-back"), label: "On model \xB7 back", status: "photo", view: "back" },
      { src: Ee("m01-navy-blue-full-body"), label: "Full outfit", status: "photo", view: "outfit" }
    ],
    "M01-WHITE": [
      { src: Ee("m01-white-front-colour-preview"), label: "On model \xB7 front", status: "preview" }
    ],
    "M01-LIGHT-GRAY": [
      { src: Ee("m01-light-gray-front-colour-preview"), label: "On model \xB7 front", status: "preview" }
    ],
    "M03-BLACK": [
      { src: Ee("m03-black-front"), label: "On model \xB7 front", status: "photo", view: "front" },
      { src: Ee("m03-black-back-outfit"), label: "On model \xB7 back", status: "photo", view: "back" }
    ]
  };
  for (let { sku: e, front: a, back: t } of th)
    _r[e] = [
      { src: a, label: "On model \xB7 front", status: "generated", view: "front" },
      { src: t, label: "On model \xB7 back", status: "generated", view: "back" }
    ];

  // src/components/storefront/catalog.ts
  var su = ["men", "women", "unisex"], aL = {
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
  }, tL = {
    m02: { mark: "WON OF ONE wordmark", detail: "Full WON OF ONE wordmark on the front hem" },
    m03: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    w03: { mark: "WON OF ONE wordmark", detail: "WON OF ONE wordmark treatment" },
    w04: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    u01: { mark: "WO1 chest logo", detail: "WO1 chest logo" },
    u02: { mark: "WON OF ONE wordmark", detail: "WON OF ONE chest wordmark" }
  }, ke = $m.map((e) => ({
    styleId: e.id,
    id: e.slug,
    ...eh[e.id],
    category: aL[e.id],
    audience: e.group,
    price: e.priceMinor,
    treatment: tL[e.id],
    variants: e.colours.map((a) => {
      let t = "backImage" in a ? a.backImage : void 0, l = t ? "photo" : a.image.includes("colour-preview") ? "preview" : "placeholder", o = _r[a.sku], u = ah[a.sku], s = e.id === "m01" ? `/storefront/shoot/m01-${a.name.toLowerCase().replaceAll(" ", "-")}-product-` : void 0, f = [
        ...o ?? [],
        ...u ? [{ src: u, label: "Product \xB7 front", status: "mockup", view: "front" }] : !o || l !== "placeholder" ? [{ src: s ? `${s}front.webp` : a.image, label: o ? "Product \xB7 front" : t ? "Front" : "Product", status: l }] : [],
        ...t ? [{ src: s ? `${s}back.webp` : t, label: o ? "Product \xB7 back" : "Back", status: l }] : []
      ];
      return { ...a, image: f[0].src, backImage: o?.find((i) => i.view === "back")?.src ?? t, photos: f, mediaStatus: f[0].status };
    })
  }));
  function Vr(e) {
    return "backImage" in e && typeof e.backImage == "string" ? e.backImage : void 0;
  }
  function Ws(e) {
    return su.some((a) => a === e);
  }
  function lL(e, a) {
    return Ws(a) && (e.audience === "Unisex" || e.audience.toLowerCase() === a);
  }
  function Ks(e) {
    return ke.filter((a) => lL(a, e));
  }
  function Ys(e) {
    return [...new Set(Ks(e).map((a) => a.category))];
  }
  var Wr = (e) => new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    currencyDisplay: "code"
  }).format(e / 100), Xr = { "/storefront/court.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-court.jpg?v=1796001113", "/storefront/hanger-rotations/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-side.webp?v=1796001112", "/storefront/hero/studio-intro-end.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112", "/storefront/hero/studio-intro-start.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", "/storefront/instagram/DcCNBKaylHX.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DcCNBKaylHX.jpg?v=1796001112", "/storefront/instagram/Dd1zvRQKQM9.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd1zvRQKQM9.jpg?v=1796001112", "/storefront/instagram/Dd624wVix7l.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd624wVix7l.jpg?v=1796001112", "/storefront/instagram/DdmOLtmI7Hz.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DdmOLtmI7Hz.jpg?v=1796001112", "/storefront/instagram/Ddr0TtNyjuC.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddr0TtNyjuC.jpg?v=1796001112", "/storefront/instagram/Ddz5Hofifcu.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddz5Hofifcu.jpg?v=1796001112", "/storefront/logo.png": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-logo.png?v=1796001112", "/storefront/products/m03-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-blue.webp?v=1796001112", "/storefront/products/m03-light-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-light-gray.webp?v=1796001112", "/storefront/products/m04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-black.webp?v=1796001112", "/storefront/products/m04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-white.webp?v=1796001112", "/storefront/products/m05-beige.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-beige.webp?v=1796001112", "/storefront/products/m05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-black.webp?v=1796001112", "/storefront/products/m05-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-white.webp?v=1796001112", "/storefront/products/u01-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-charcoal.webp?v=1796001112", "/storefront/products/u01-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-dark-blue.webp?v=1796001112", "/storefront/products/u01-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-white.webp?v=1796001112", "/storefront/products/u02-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-charcoal.webp?v=1796001112", "/storefront/products/u02-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-dark-blue.webp?v=1796001112", "/storefront/products/u02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-white.webp?v=1796001112", "/storefront/products/w01-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-coffee-brown.webp?v=1796001112", "/storefront/products/w01-royal-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-royal-blue.webp?v=1796001112", "/storefront/products/w01-wine-red.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-wine-red.webp?v=1796001112", "/storefront/products/w02-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-black.webp?v=1796001112", "/storefront/products/w02-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-coffee-brown.webp?v=1796001112", "/storefront/products/w02-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-navy-blue.webp?v=1796001112", "/storefront/products/w02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-white.webp?v=1796001112", "/storefront/products/w03-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-black.webp?v=1796001112", "/storefront/products/w03-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-brown.webp?v=1796001112", "/storefront/products/w03-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-purple.webp?v=1796001112", "/storefront/products/w03-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-navy-blue.webp?v=1796001112", "/storefront/products/w03-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-pink.webp?v=1796001112", "/storefront/products/w03-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-white.webp?v=1796001112", "/storefront/products/w04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-black.webp?v=1796001112", "/storefront/products/w04-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-brown.webp?v=1796001112", "/storefront/products/w04-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-purple.webp?v=1796001112", "/storefront/products/w04-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-navy-blue.webp?v=1796001112", "/storefront/products/w04-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-pink.webp?v=1796001112", "/storefront/products/w04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-white.webp?v=1796001113", "/storefront/products/w05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-black.webp?v=1796001112", "/storefront/products/w05-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-brown.webp?v=1796001112", "/storefront/products/w05-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-heather-gray.webp?v=1796001112", "/storefront/products/w05-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-pink.webp?v=1796001112", "/storefront/products/w06-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-black.webp?v=1796001112", "/storefront/products/w06-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-brown.webp?v=1796001112", "/storefront/products/w06-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-heather-gray.webp?v=1796001112", "/storefront/products/w06-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-pink.webp?v=1796001112", "/storefront/products/w07-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-black.webp?v=1796001112", "/storefront/products/w07-caramel.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-caramel.webp?v=1796001112", "/storefront/products/w07-khaki.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-khaki.webp?v=1796001112", "/storefront/products/w07-light-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-light-purple.webp?v=1796001112", "/storefront/products/w07-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-pink.webp?v=1796001112", "/storefront/products/w08-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-black.webp?v=1796001112", "/storefront/products/w08-caramel.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-caramel.webp?v=1796001112", "/storefront/products/w08-khaki.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-khaki.webp?v=1796001112", "/storefront/products/w08-light-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-light-purple.webp?v=1796001112", "/storefront/products/w08-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-pink.webp?v=1796001112", "/storefront/shoot/boxy-black-wo1-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-boxy-black-wo1-back-studio-v2.webp?v=1796020925", "/storefront/shoot/boxy-black-wo1-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wo1-front.webp?v=1796001112", "/storefront/shoot/boxy-black-wordmark-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-boxy-black-wordmark-back-studio-v2.webp?v=1796020931", "/storefront/shoot/boxy-black-wordmark-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wordmark-front.webp?v=1796001112", "/storefront/shoot/m01-black-action.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-m01-black-action-studio-v2.webp?v=1796020914", "/storefront/shoot/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-back.webp?v=1796001112", "/storefront/shoot/m01-black-detail.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-detail.webp?v=1796001112", "/storefront/shoot/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-front.webp?v=1796001112", "/storefront/shoot/m01-black-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-back.webp?v=1796001112", "/storefront/shoot/m01-black-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-front.webp?v=1796001112", "/storefront/shoot/m01-light-gray-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-back.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-full-body.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-navy-full-body-studio-v2.webp?v=1796020899", "/storefront/shoot/m01-navy-blue-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-front.webp?v=1796001112", "/storefront/shoot/m01-white-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-white-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-back.webp?v=1796001112", "/storefront/shoot/m01-white-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-front.webp?v=1796001112", "/storefront/shoot/m02-black-front-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-front-retouched.webp?v=1796001112", "/storefront/shoot/m02-black-outfit-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-outfit-retouched.webp?v=1796001112", "/storefront/shoot/m03-black-back-outfit.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-m03-black-back-outfit-studio-v2.webp?v=1796020920", "/storefront/shoot/m03-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m03-black-front.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-back.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-front.webp?v=1796001112", "/storefront/womens/w01-royal-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-back.webp?v=1796001112", "/storefront/womens/w01-royal-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-front.webp?v=1796001112", "/storefront/womens/w04-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-back.webp?v=1796001112", "/storefront/womens/w04-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-front.webp?v=1796001112", "/storefront/womens/w06-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-back.webp?v=1796001112", "/storefront/womens/w06-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-black.mp4": "https://cdn.shopify.com/videos/c/vp/722b63f4d406424399a7c09ab56c403c/722b63f4d406424399a7c09ab56c403c.SD-480p-0.9Mbps-103236560.mp4", "/storefront/hanger-rotations/m01-light-gray.mp4": "https://cdn.shopify.com/videos/c/vp/5f87699f9bd74b178baeaf0482e11839/5f87699f9bd74b178baeaf0482e11839.SD-480p-0.9Mbps-103236561.mp4", "/storefront/hanger-rotations/m01-navy-blue.mp4": "https://cdn.shopify.com/videos/c/vp/47509e8995f34232a34ea08cf6e53a47/47509e8995f34232a34ea08cf6e53a47.SD-480p-0.9Mbps-103236562.mp4", "/storefront/hanger-rotations/m01-white.mp4": "https://cdn.shopify.com/videos/c/vp/da528d23332c41478e8dee2953b8b36a/da528d23332c41478e8dee2953b8b36a.SD-480p-0.9Mbps-103236565.mp4", "/storefront/hero/studio-intro.mp4": "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4", "/storefront/hanger-rotations/rail/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-back.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue.mp4?v=1796066226", "/storefront/hanger-rotations/rail/m01-white-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-back.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white.mp4?v=1796066226", "/storefront/hanger-rotations/rail/m05-beige-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m05-beige-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/m05-beige.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige.mp4?v=1796066226", "/storefront/hanger-rotations/rail/u01-charcoal-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/u01-charcoal-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/u01-charcoal.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal.mp4?v=1796066226", "/storefront/hanger-rotations/rail/w03-pink-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w03-pink-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w03-pink.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink.mp4?v=1796066226", "/storefront/hanger-rotations/rail/w05-heather-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w05-heather-gray-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w05-heather-gray.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray.mp4?v=1796066226", "/storefront/hanger-rotations/rail/w06-brown-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w06-brown-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w06-brown.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown.mp4?v=1796066227", "/storefront/hanger-rotations/rail/w07-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w07-black-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w07-black.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black.mp4?v=1796066210" };
  for (let e of ke) for (let a of e.variants) {
    a.image = Xr[a.image] || a.image, a.backImage && (a.backImage = Xr[a.backImage] || a.backImage);
    for (let t of a.photos) t.src = Xr[t.src] || t.src;
  }

  // shopify/runtime/jsx-runtime.ts
  var be = ye(sh());

  // shopify/media-dimensions.json
  var fh = {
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
  var ih = fh;
  function rh(e, a) {
    let t = a;
    return e === "img" && t && typeof t.src == "string" && ih[t.src] ? { ...ih[t.src], ...t } : t;
  }
  var p = (e, a, t) => (0, be.jsx)(e, rh(e, a), t), x = (e, a, t) => (0, be.jsxs)(e, rh(e, a), t);

  // shopify/runtime/router.tsx
  function Kr(e) {
    if (!e.startsWith("/") || e.startsWith("//")) return e;
    let a = new URL(e, "https://wonof1.com"), t = a.pathname.split("/").filter(Boolean);
    return t[0] === "product" && t[2] ? (a.pathname = "/products/" + t[2], a.searchParams.set("department", t[1])) : ["men", "women", "unisex"].includes(t[0]) && (a.pathname = "/pages/" + t[0], t[1] && a.searchParams.set("category", decodeURIComponent(t[1]))), a.pathname + a.search + a.hash;
  }
  function Yr(e) {
    let a = /^\/pages\/(men|women|unisex)$/.exec(e.pathname);
    if (a) return "/" + a[1] + (e.searchParams.get("category") ? "/" + encodeURIComponent(e.searchParams.get("category")) : "");
    let t = /^\/(?:pages\/shop-|products\/)([^/]+)$/.exec(e.pathname);
    if (t) {
      let l = ke.find((s) => s.id === t[1]), o = e.searchParams.get("department"), u = l?.audience === "Unisex" && ["men", "women", "unisex"].includes(o ?? "") ? o : l?.audience.toLowerCase();
      return l ? `/product/${u}/${l.id}` : "/";
    }
    return "/";
  }
  var jr = (0, fu.createContext)({ path: "/", router: { push() {
  } } });
  function dh({ path: e, router: a, children: t }) {
    return /* @__PURE__ */ p(jr.Provider, { value: { path: e, router: a }, children: t });
  }
  var nh = () => (0, fu.useContext)(jr).path, Zr = () => (0, fu.useContext)(jr).router;
  function W({ href: e, children: a, onClick: t, prefetch: l, scroll: o, replace: u, ...s }) {
    let f = Zr();
    return /* @__PURE__ */ p("a", { ...s, href: Kr(e), "data-store-route": e, onClick: (i) => {
      t?.(i), !(i.defaultPrevented || i.button !== 0 || i.metaKey || i.ctrlKey || i.shiftKey || i.altKey || s.target === "_blank" || !e.startsWith("/") || e.startsWith("//")) && /^\/(?:$|#|men(?:\/|$)|women(?:\/|$)|unisex(?:\/|$)|product\/)/.test(e) && (i.preventDefault(), f.push(e, { scroll: o }));
    }, children: a });
  }

  // src/components/storefront/useProductTransitions.ts
  var $r = ye(ce());

  // src/components/storefront/motion.ts
  var Ql = "cubic-bezier(.22,.8,.2,1)";
  function $a() {
    return typeof window > "u" ? !1 : matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("reduced") || new URLSearchParams(location.search).get("motion") === "reduce";
  }
  var Bt = () => $a() ? "instant" : "smooth";

  // src/components/storefront/useProductTransitions.ts
  var Se, Zs = /* @__PURE__ */ new Map();
  var Qs = $a, Dt = 0.6, hh = `inset(${Dt}% ${Dt}% ${Dt}% ${Dt}%)`;
  function ch(e, a) {
    let t = e.split("/").filter(Boolean), l = a.split("/").filter(Boolean);
    return e !== a && ["men", "women"].includes(t[0]) && t[0] === l[0] && t.length <= 2 && l.length <= 2;
  }
  function Jl(e) {
    let a = e.getBoundingClientRect(), t = Math.min(a.width / e.naturalWidth, a.height / e.naturalHeight), l = e.naturalWidth * t, o = e.naturalHeight * t;
    return { x: a.x + (a.width - l) / 2, y: a.y + (a.height - o) / 2, width: l, height: o };
  }
  function Qr() {
    let e = Array.from(document.querySelectorAll(".gallery img")), a = e[0] || null, t = 0;
    for (let l of e) {
      if (!l.naturalWidth) continue;
      let o = Jl(l), u = Math.max(0, Math.min(innerHeight, o.y + o.height) - Math.max(0, o.y)) * Math.max(0, Math.min(innerWidth, o.x + o.width) - Math.max(0, o.x));
      u > t && (t = u, a = l);
    }
    return a;
  }
  function ed(e) {
    if (e.hasAttribute("data-rail-product")) return e.closest(".clothing-rail")?.querySelector('[data-rail-visible="true"] img') || null;
    if (e.hasAttribute("data-quarterzip-product"))
      return e.closest(".qz-showcase")?.querySelector(".qz-worn") || null;
    let a = e.closest(".product-card")?.querySelector(".picture") || e, t = a.matches(":hover") ? a.querySelector("img.card-back") : null;
    return t?.complete && t.naturalWidth ? t : a.querySelector("img");
  }
  function Jr(e, a) {
    let t = e.closest(".picture, .gallery, .rail-face")?.getBoundingClientRect();
    if (!t) return hh;
    let l = Math.max(Dt, Math.max(0, t.top - a.y) / a.height * 100), o = Math.max(Dt, Math.max(0, a.x + a.width - t.right) / a.width * 100), u = Math.max(Dt, Math.max(0, a.y + a.height - t.bottom) / a.height * 100), s = Math.max(Dt, Math.max(0, t.left - a.x) / a.width * 100);
    return e.closest(".rail-face") && (e.style.clipPath === "inset(0px 50% 0px 0px)" && (o = Math.max(o, 50)), e.style.clipPath === "inset(0px 0px 0px 50%)" && (s = Math.max(s, 50))), `inset(${l}% ${o}% ${u}% ${s}%)`;
  }
  var ph = null, al;
  function fL(e, a) {
    Se?.cancel();
    let t = Jl(e), l = document.createElement("img");
    l.src = e.currentSrc, l.alt = "", l.dataset.productTransition = "quarterzip", l.setAttribute("aria-hidden", "true"), Object.assign(l.style, { position: "fixed", left: `${t.x}px`, top: `${t.y}px`, width: `${t.width}px`, height: `${t.height}px`, zIndex: "90", pointerEvents: "none", transformOrigin: "top left", objectFit: "contain" });
    let o = document.createElement("div");
    o.dataset.productTransition = "veil", o.setAttribute("aria-hidden", "true"), o.inert = !0, Object.assign(o.style, { position: "fixed", inset: "0", background: "white", zIndex: "80", pointerEvents: "none" });
    let u = document.getElementById("main");
    if (u) {
      let w = u.cloneNode(!0);
      w.removeAttribute("id"), w.querySelectorAll("[id]").forEach((C) => C.removeAttribute("id")), w.querySelectorAll(".qz-model").forEach((C) => {
        C.style.visibility = "hidden";
      }), Object.assign(w.style, { position: "absolute", width: `${u.offsetWidth}px`, top: `${u.getBoundingClientRect().top}px`, left: `${u.getBoundingClientRect().left}px`, margin: "0" }), o.append(w);
    }
    document.body.append(o, l), l.style.maskImage = "linear-gradient(to right,transparent,#000 12%,#000 88%,transparent)";
    let s = [], f = null, i = null, r = "", g = !1, L = !1, n = () => {
      if (!g) {
        g = !0, s.forEach((w) => w.cancel()), l.remove(), o.remove(), i?.remove(), f && (f.style.visibility = r), clearTimeout(h), Se?.cancel === n && (Se = void 0);
        for (let w of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(w, n);
      }
    }, h = window.setTimeout(n, 2500);
    for (let w of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(w, n, { passive: !0, once: !0 });
    Se = { href: a, cancel: n, arrive: async () => {
      if (L || g) return;
      if (L = !0, window.scrollTo({ top: 0, behavior: "instant" }), f = document.querySelector(".gallery img"), !f) {
        n();
        return;
      }
      if (r = f.style.visibility, f.style.visibility = "hidden", await f.decode().catch(() => {
      }), g || !f.naturalWidth) {
        n();
        return;
      }
      let w = Jl(f), C = Math.min(w.width / (t.width * 0.5), w.height / (t.height * 0.4)), k = w.x + w.width / 2 - t.width * 0.5 * C - t.x, c = w.y + w.height / 2 - t.height * 0.36 * C - t.y, d = `translate(${k}px,${c}px) scale(${C})`;
      s.push(l.animate([
        { transform: "none", clipPath: "inset(0% 0% 0% 0%)" },
        { transform: d, clipPath: "inset(16% 25% 44% 25%)" }
      ], { duration: 850, easing: "cubic-bezier(.4,0,.16,1)", fill: "forwards" })), s.push(l.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 590, duration: 140, fill: "forwards" })), i = document.createElement("img"), i.src = f.currentSrc, i.alt = "", i.dataset.productTransition = "incoming", Object.assign(i.style, { position: "fixed", left: `${w.x}px`, top: `${w.y}px`, width: `${w.width}px`, height: `${w.height}px`, objectFit: "contain", zIndex: "91", pointerEvents: "none" }), document.body.append(i), s.push(o.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 80, duration: 460, easing: "ease-in-out", fill: "forwards" }));
      let m = i.animate([{ clipPath: "inset(0 0 100% 0)", transform: "scale(.98)" }, { clipPath: "inset(0 0 0% 0)", transform: "scale(1)" }], { delay: 460, duration: 440, easing: Ql, fill: "both" });
      s.push(m), m.finished.then(n, n);
    } };
  }
  function iL() {
    Se?.cancel(), al = void 0;
  }
  function gh(e) {
    Lh("/", e);
  }
  function Lh(e, a) {
    if (iL(), Qs()) {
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
    i.removeAttribute("id"), i.querySelectorAll("[id]").forEach((h) => h.removeAttribute("id")), Object.assign(i.style, { position: "absolute", width: "100%", top: t.getBoundingClientRect().top + "px", left: "0", margin: "0" }), f.append(i), document.body.append(f);
    let r = !1, g = [], L = () => {
      r || (r = !0, f.remove(), g.forEach((h) => h.cancel()), clearTimeout(n), Se?.cancel === L && (Se = void 0), window.removeEventListener("wheel", L), window.removeEventListener("touchstart", L));
    }, n = window.setTimeout(L, 1800);
    window.addEventListener("wheel", L, { passive: !0, once: !0 }), window.addEventListener("touchstart", L, { passive: !0, once: !0 }), Se = { href: e, cancel: L, arrive: () => {
      window.scrollTo({ top: 0, behavior: "instant" }), requestAnimationFrame(() => {
        if (r) return;
        let h = document.querySelector("#main .hero") || document.getElementById("main"), w = u === "curtain" ? 760 : u === "home" ? 700 : 540, C = Ql, k = u === "home" ? [{ transform: "scale(1.09)", opacity: 0.55 }, { transform: "none", opacity: 1 }] : u === "curtain" ? [{ transform: "translateY(65px) scale(.97)" }, { transform: "none" }] : u === "rise" ? [{ transform: "translateY(80px)", opacity: 0.4 }, { transform: "none", opacity: 1 }] : [{ transform: `translateX(${s * 70}px)`, opacity: 0.5 }, { transform: "none", opacity: 1 }], c = u === "curtain" ? [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }] : u === "home" ? [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.94) translateY(30px)" }] : u === "rise" ? [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-65px)" }] : [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-s * 100}px)` }];
        h && g.push(h.animate(k, { duration: w, easing: C }));
        let d = f.animate(c, { duration: w, easing: C, fill: "forwards" });
        g.push(d), d.finished.then(L, L);
      });
    } }, a();
  }
  function mh(e, a, t, l, o) {
    if (Se?.cancel(), !e.naturalWidth || Qs()) return;
    let u = o || Jl(e), s = o ? hh : Jr(e, u), f = document.createElement("img");
    f.src = e.currentSrc, f.alt = "", f.dataset.productTransition = l ? "return" : "image", f.setAttribute("aria-hidden", "true"), Object.assign(f.style, { position: "fixed", left: u.x + "px", top: u.y + "px", width: u.width + "px", height: u.height + "px", objectFit: "contain", clipPath: s, mixBlendMode: "multiply", zIndex: "90", pointerEvents: "none", transformOrigin: "top left", willChange: "transform,opacity,clip-path" });
    let i = document.createElement("div");
    i.dataset.productTransition = "veil", i.setAttribute("aria-hidden", "true"), Object.assign(i.style, { position: "fixed", inset: "0", background: "white", zIndex: "80", pointerEvents: "none" }), document.body.append(i, f), i.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 140, fill: "forwards" });
    let r = null, g = null, L = "", n = null, h = [], w = !1, C = !1, k = () => {
      if (!w) {
        w = !0, h.forEach((d) => d.cancel()), i.getAnimations().forEach((d) => d.cancel()), i.remove(), f.remove(), n?.remove(), g && (g.style.visibility = L), Se?.cancel === k && (Se = void 0), clearTimeout(c);
        for (let d of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(d, k);
      }
    }, c = window.setTimeout(k, 1800);
    for (let d of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(d, k, { passive: !0, once: !0 });
    Se = {
      href: a,
      cancel: k,
      arrive: async () => {
        if (C || w) return;
        C = !0;
        let d = Zs.get(t);
        l ? d?.pathname === a && window.scrollTo({ top: d.scroll, behavior: "instant" }) : window.scrollTo({ top: 0, behavior: "instant" });
        let m = l ? Array.from(document.querySelectorAll("main a[href]")).find((y) => y.getAttribute("data-store-route") === t && (y.querySelector("img") || y.hasAttribute("data-rail-product"))) : null;
        r = l ? m ? ed(m) : null : document.querySelector(".gallery img"), r && (g = r, L = g.style.visibility, g.style.visibility = "hidden", await r.decode().catch(() => {
        })), requestAnimationFrame(() => requestAnimationFrame(() => {
          if (w) return;
          let y = r?.naturalWidth ? Jl(r) : null, A = y && y.y < innerHeight && y.y + y.height > 0;
          if (i.getAnimations().forEach((I) => I.cancel()), h.push(i.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: "ease-out", fill: "forwards" })), A && r && r.currentSrc !== f.src) {
            n = document.createElement("img"), n.src = r.currentSrc, n.alt = "", n.dataset.productTransition = "incoming", n.setAttribute("aria-hidden", "true"), Object.assign(n.style, { position: "fixed", left: y.x + "px", top: y.y + "px", width: y.width + "px", height: y.height + "px", objectFit: "contain", clipPath: Jr(r, y), mixBlendMode: "multiply", zIndex: "91", pointerEvents: "none", willChange: "transform,opacity" }), document.body.append(n), h.push(f.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-8px) scale(.985)" }], { duration: 260, easing: "ease-out", fill: "forwards" }));
            let I = n.animate([{ opacity: 0, transform: "translateY(12px) scale(.985)" }, { opacity: 1, transform: "none" }], { delay: 90, duration: 450, easing: Ql, fill: "both" });
            h.push(I), I.finished.then(k, k);
            return;
          }
          let B = f.animate([
            { transform: "translate(0,0) scale(1)", opacity: 1, clipPath: s },
            A && r ? { transform: "translate(" + (y.x - u.x) + "px," + (y.y - u.y) + "px) scale(" + y.width / u.width + ")", opacity: 1, clipPath: Jr(r, y) } : { transform: "translateY(24px) scale(.94)", opacity: 0 }
          ], { duration: l ? 620 : 580, easing: Ql, fill: "forwards" });
          h.push(B), B.finished.then(k, k);
        }));
      }
    };
  }
  function yh(e, a) {
    return (0, $r.useLayoutEffect)(() => {
      let t = ph ?? e, l = ch(t, e);
      if (ph = e, l && !Qs() && document.querySelectorAll(".products .product-card").forEach((o, u) => {
        o.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], {
          duration: 380,
          delay: Math.min(u, 5) * 35,
          easing: Ql,
          fill: "backwards"
        });
      }), Se && e !== Se.href && Se.cancel(), !Se && al && !e.startsWith("/product/") && mh(al.image, e, al.path, !0, al.rect), Se) Se.arrive();
      else if (t.startsWith("/product/") && !e.startsWith("/product/")) {
        let o = Zs.get(t);
        o?.pathname === e && window.scrollTo({ top: o.scroll, behavior: "instant" });
      } else t !== e && e.startsWith("/product/") && window.scrollTo({ top: 0, behavior: "instant" });
      if (!e.startsWith("/product/")) {
        al = void 0;
        return;
      }
    }, [e]), (0, $r.useLayoutEffect)(() => {
      if (!e.startsWith("/product/")) return;
      let t = () => {
        let s = Qr();
        s?.naturalWidth && (al = { path: e, image: s, rect: Jl(s) });
      };
      t();
      let l = Qr(), o = !0;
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
      if (Se?.cancel(), !l || !l.hasAttribute("data-store-route")) return;
      let o = l.getAttribute("data-store-route") || l.getAttribute("href"), u = new URL(o, location.origin).pathname;
      if (u === e || l.target === "_blank" || l.hasAttribute("download")) return;
      u.startsWith("/product/") && !e.startsWith("/product/") && Zs.set(u, { pathname: e, scroll: window.scrollY });
      let s = e.startsWith("/product/") && !u.startsWith("/product/");
      if (Qs()) {
        (s && Zs.get(e)?.pathname === u || u.startsWith("/product/")) && (t.preventDefault(), a.push(o, { scroll: !1 }));
        return;
      }
      if (l.hasAttribute("data-quarterzip-product")) {
        let i = ed(l);
        if (i?.naturalWidth) {
          t.preventDefault(), fL(i, u), a.push(o, { scroll: !1 });
          return;
        }
      }
      if (ch(e, u)) {
        t.preventDefault(), a.push(o, { scroll: !1 });
        return;
      }
      let f = s ? Qr() : ed(l);
      if (t.preventDefault(), l.classList.contains("brand") || !f?.naturalWidth || !s && !u.startsWith("/product/")) {
        Lh(u, () => a.push(o, { scroll: !1 }));
        return;
      }
      mh(f, u, s ? e : u, s), a.push(o, { scroll: !1 });
    };
  }

  // src/components/storefront/MobileMenu.tsx
  var Js = ye(ce());
  function xh({ open: e, close: a, groups: t }) {
    let l = (0, Js.useRef)(null);
    return (0, Js.useEffect)(() => {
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
    }, [e, a]), /* @__PURE__ */ x("dialog", { ref: l, className: "mobile-drawer", "aria-label": "Shop menu", onCancel: a, onClick: (o) => {
      if (o.target === o.currentTarget) {
        let u = o.currentTarget.getBoundingClientRect();
        (o.clientX < u.left || o.clientX > u.right) && a();
      }
    }, children: [
      /* @__PURE__ */ x("div", { className: "drawer-top", children: [
        /* @__PURE__ */ p("span", { children: "WON OF ONE" }),
        /* @__PURE__ */ x("button", { onClick: a, "aria-label": "Close menu", autoFocus: !0, children: [
          "Close ",
          /* @__PURE__ */ p("span", { "aria-hidden": "true", children: "\xD7" })
        ] })
      ] }),
      /* @__PURE__ */ p("nav", { "aria-label": "Mobile shop departments", className: "drawer-departments", children: t.map((o) => /* @__PURE__ */ x("details", { name: "shop-department", children: [
        /* @__PURE__ */ x("summary", { children: [
          o.label,
          /* @__PURE__ */ p("span", { "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ x("div", { className: "drawer-links", children: [
          /* @__PURE__ */ x(W, { href: o.href, onClick: a, children: [
            "Shop all ",
            o.label.toLowerCase(),
            " "
          ] }),
          o.links.map((u) => /* @__PURE__ */ p(W, { href: u.href, onClick: a, children: u.label }, u.href))
        ] })
      ] }, o.label)) }),
      /* @__PURE__ */ x("div", { className: "drawer-bottom", children: [
        /* @__PURE__ */ p(W, { href: "/#top", onClick: a, children: "Home" }),
        /* @__PURE__ */ p("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "Instagram" })
      ] })
    ] });
  }

  // src/components/storefront/InstagramFeed.tsx
  var Da = ye(ce());

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  var $s = ye(ce(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
  var wh = (e) => e?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

  // node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
  function bh(e, a, t = []) {
    if (a == null)
      throw new Error("[lucide]: iconNode is required when icon name is used");
    return {
      name: wh(e),
      size: 24,
      node: a,
      ...t.length > 0 ? { aliases: t } : {}
    };
  }

  // node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
  var Sh = (e) => {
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
  var Ch = (e) => {
    let a = Sh(e);
    return a.charAt(0).toUpperCase() + a.slice(1);
  };

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var ru = ye(ce(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
  var iu = (...e) => e.filter((a, t, l) => !!a && a.trim() !== "" && l.indexOf(a) === t).join(" ").trim();

  // node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
  var Rt = {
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
  function ad(e) {
    return e != null;
  }
  function vh(e, a = {}) {
    let t = a.attributeNames ?? {}, l = (n) => t[n] ?? n, o = e.size ?? e.width ?? Rt.width, u = e.size ?? e.height ?? Rt.height, s = e.aliases?.filter((n) => typeof n == "string" && n.trim() !== "").map((n) => `lucide-${n}`) ?? [], f = [...e.name ? [`lucide-${e.name}`] : [], ...s], i = a.className?.split(" ").filter(Boolean) ?? [], r = a.includeDefaultClasses === !1 ? iu(...i) : iu("lucide", ...f, ...i), g = a.absoluteStrokeWidth ? Number(a.strokeWidth ?? Rt["stroke-width"]) * Number(e.size ?? e.width ?? Rt.width) / Number(a.size ?? a.width ?? Rt.width) : a.strokeWidth ?? Rt["stroke-width"];
    return [
      "svg",
      {
        ...Object.entries(Rt).reduce((n, [h, w]) => (n[l(h)] = w, n), {}),
        ..."color" in a && a.color && {
          [l("stroke")]: a.color
        },
        ..."size" in a && ad(a.size) && {
          [l("width")]: a.size,
          [l("height")]: a.size
        },
        ..."width" in a && ad(a.width) && {
          [l("width")]: a.width
        },
        ..."height" in a && ad(a.height) && {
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
        let [h, w, C] = n, k = a.nonScalingStroke ? { [l("vector-effect")]: "non-scaling-stroke", ...w } : w;
        return C ? [h, k, C] : [h, k];
      })
    ];
  }

  // node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
  function Ih(e, a = {}) {
    return vh(e, {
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
  var kh = (e) => {
    for (let a in e)
      if (a.startsWith("aria-") || a === "role" || a === "title")
        return !0;
    return !1;
  };

  // node_modules/lucide-react/dist/esm/context.mjs
  var $l = ye(ce(), 1);
  var rL = (0, $l.createContext)({});
  var Ah = () => (0, $l.useContext)(rL);

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var Mh = (0, ru.forwardRef)(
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
      ...L
    }, n) => {
      let {
        size: h = 24,
        strokeWidth: w = 2,
        absoluteStrokeWidth: C = !1,
        nonScalingStroke: k = !1,
        color: c = "currentColor",
        className: d = ""
      } = Ah() ?? {}, m = !!i || kh(L), [y, A, B = []] = Ih(g, {
        color: e ?? c,
        width: t ?? a ?? h,
        height: l ?? a ?? h,
        strokeWidth: o ?? w,
        absoluteStrokeWidth: u ?? C,
        nonScalingStroke: s ?? k,
        className: iu(d, f),
        hasA11yProp: m,
        attributes: L
      });
      return (0, ru.createElement)(
        y,
        {
          ref: n,
          ...A
        },
        [
          ...B.map(([I, M]) => (0, ru.createElement)(I, M)),
          ...Array.isArray(i) ? i : [i]
        ]
      );
    }
  );

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  function eo(e, a = [], t = []) {
    let l = typeof e == "string" ? bh(e, a, t) : e, o = (0, $s.forwardRef)(
      ({ className: u, ...s }, f) => (0, $s.createElement)(Mh, {
        ref: f,
        icon: l,
        className: u,
        ...s
      })
    );
    return l.name && (o.displayName = Ch(l.name)), o;
  }

  // node_modules/lucide-react/dist/esm/icons/pause.mjs
  var Th = {
    name: "pause",
    size: 24,
    node: [
      ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
      ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
    ]
  };
  Th.node;
  var du = eo(Th);

  // node_modules/lucide-react/dist/esm/icons/play.mjs
  var Bh = {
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
  Bh.node;
  var nu = eo(Bh);

  // node_modules/lucide-react/dist/esm/icons/x.mjs
  var Dh = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  Dh.node;
  var cu = eo(Dh);

  // src/components/storefront/instagram.json
  var ao = [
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
  function Rh() {
    let e = (0, Da.useRef)(null), a = (0, Da.useRef)(null), t = (0, Da.useRef)(!1), l = (0, Da.useRef)(!1), o = (0, Da.useRef)(!1), [u, s] = (0, Da.useState)(!1), f = (i) => {
      let r = e.current;
      if (!r) return;
      let g = (r.firstElementChild?.getBoundingClientRect().width || 280) + 6, L = r.scrollWidth - r.clientWidth, n = i > 0 && r.scrollLeft >= L - 3 ? 0 : i < 0 && r.scrollLeft <= 3 ? L : Math.min(L, Math.max(0, r.scrollLeft + i * g));
      r.scrollTo({ left: n, behavior: Bt() });
    };
    return (0, Da.useEffect)(() => {
      let i = new IntersectionObserver(([c]) => {
        o.current = c.isIntersecting;
      }, { threshold: 0.25 });
      a.current && i.observe(a.current);
      let r = e.current;
      if (!r) {
        i.disconnect();
        return;
      }
      let g = 0, L = r.scrollLeft, n = 0, h = 0, w = () => {
        let c = r.children[0];
        g = r.children[ao.length].offsetLeft - c.offsetLeft, L = r.scrollLeft;
      }, C = new ResizeObserver(w);
      C.observe(r), w();
      let k = (c) => {
        let d = n ? Math.min(c - n, 64) : 0;
        n = c, !u && o.current && !t.current && !l.current && !document.hidden && !$a() && g > 0 ? (L = (L + d * 0.025) % g, r.scrollLeft = L) : L = r.scrollLeft, h = requestAnimationFrame(k);
      };
      return h = requestAnimationFrame(k), () => {
        i.disconnect(), C.disconnect(), cancelAnimationFrame(h);
      };
    }, [u]), /* @__PURE__ */ x("section", { ref: a, className: "instagram-section", "aria-labelledby": "instagram-title", "aria-roledescription": "carousel", onPointerEnter: () => {
      t.current = !0;
    }, onPointerLeave: () => {
      t.current = !1;
    }, onFocusCapture: () => {
      l.current = !0;
    }, onBlurCapture: (i) => {
      i.currentTarget.contains(i.relatedTarget) || (l.current = !1);
    }, children: [
      /* @__PURE__ */ x("div", { className: "instagram-heading", children: [
        /* @__PURE__ */ p("h2", { id: "instagram-title", children: /* @__PURE__ */ p("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "@wo1_padel " }) }),
        /* @__PURE__ */ x("div", { className: "instagram-actions", children: [
          /* @__PURE__ */ p("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "Follow on Instagram" }),
          /* @__PURE__ */ x("div", { className: "instagram-arrows", children: [
            /* @__PURE__ */ p("button", { className: "round-control instagram-pause", "aria-label": u ? "Play Instagram carousel" : "Pause Instagram carousel", onClick: () => s((i) => !i), children: u ? /* @__PURE__ */ p(nu, { "aria-hidden": "true", size: 14, strokeWidth: 1.75 }) : /* @__PURE__ */ p(du, { "aria-hidden": "true", size: 14, strokeWidth: 1.75 }) }),
            /* @__PURE__ */ p("button", { className: "text-control", "aria-label": "Previous Instagram posts", onClick: () => {
              s(!0), f(-1);
            }, children: "Previous" }),
            /* @__PURE__ */ p("button", { className: "text-control", "aria-label": "Next Instagram posts", onClick: () => {
              s(!0), f(1);
            }, children: "Next" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ p("div", { className: "instagram-track instagram-continuous", ref: e, onTouchStart: () => s(!0), onWheel: (i) => {
        Math.abs(i.deltaX) > Math.abs(i.deltaY) && s(!0);
      }, children: [...ao, ...ao].map((i, r) => /* @__PURE__ */ x("a", { "aria-hidden": r >= ao.length ? !0 : void 0, tabIndex: r >= ao.length ? -1 : void 0, href: i.href, target: "_blank", rel: "noopener noreferrer", className: "instagram-post", "aria-label": `${i.alt}, view on Instagram`, children: [
        /* @__PURE__ */ p("img", { src: i.image, alt: i.alt, width: 640, height: 800, loading: "lazy", decoding: "async" }),
        /* @__PURE__ */ p("span", { className: "instagram-open", "aria-hidden": "true", children: "View on Instagram" })
      ] }, i.href + r)) })
    ] });
  }

  // src/components/storefront/PurchaseOptions.tsx
  var tl = ye(ce());

  // src/components/storefront/SizeGuide.tsx
  var Ae = ye(ce());

  // src/components/storefront/size-guides.ts
  var pu = {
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
  pu.w04 = pu.w03;
  var Oh = (e, a) => a === "in" ? e * 2.54 : e, ef = (e, a) => a === "in" ? e / 2.54 : e;
  function Eh(e, a, t) {
    if (e.compare.some((s) => !Number.isFinite(a[s]) || a[s] <= 0) || e.compare.some((s) => {
      let f = e.measurements[s];
      return a[s] < Math.min(...f) - 3 || a[s] > Math.max(...f) + 3;
    })) return null;
    let l = e.sizes.map((s, f) => ({
      size: s,
      index: f,
      score: e.compare.reduce((i, r) => {
        let g = e.measurements[r], L = (g[g.length - 1] - g[0]) / (g.length - 1) || 1;
        return i + ((a[r] - g[f]) / L) ** 2;
      }, 0)
    })).sort((s, f) => s.score - f.score), o = l[0];
    if (e.compare.some((s) => Math.abs(a[s] - e.measurements[s][o.index]) > 3)) return null;
    let u = o.index + (t === "closer" ? -1 : t === "roomier" ? 1 : 0);
    return u < 0 || u >= e.sizes.length ? null : { size: e.sizes[u], index: u, baseline: o.size, between: Math.abs(l[1].score - o.score) < 0.01 };
  }

  // src/components/storefront/SizeGuide.tsx
  var Uh = (e) => !!pu[e], nL = {
    Chest: "Straight across, just below the armholes.",
    Bust: "Straight across the fullest part of the top.",
    Underbust: "Straight across the band below the bust.",
    Waist: "Across the waistband, without stretching it.",
    Hip: "Straight across the widest part of the hips.",
    Length: "From the highest shoulder point to the hem.",
    Shoulder: "Across the back, seam to seam.",
    "Sleeve length": "From the shoulder seam to the cuff."
  }, cL = [
    { value: "closer", label: "Closer" },
    { value: "same", label: "As is" },
    { value: "roomier", label: "Roomier" }
  ], pL = {
    top: {
      garment: "M87 27Q120 48 153 27L201 58L178 96L158 82V175H82V82L62 96L39 58Z",
      seams: "M87 27Q120 66 153 27M84 165H156",
      lines: {
        Shoulder: { from: [87, 13], to: [153, 13], label: [120, 8] },
        Chest: { from: [82, 100], to: [158, 100], label: [120, 95] },
        Length: { from: [218, 27], to: [218, 175], label: [228, 101], rotate: 90 },
        "Sleeve length": { from: [158, 20], to: [206, 51], label: [188, 28], rotate: 33 }
      }
    },
    bottom: {
      garment: "M67 30H173L183 175H132L120 79L108 175H57Z",
      seams: "M67 42H173M120 42V79",
      lines: {
        Waist: { from: [67, 18], to: [173, 18], label: [120, 13] },
        Hip: { from: [64, 66], to: [176, 66], label: [120, 61] },
        Length: { from: [200, 30], to: [200, 175], label: [210, 102], rotate: 90 }
      }
    },
    tank: {
      garment: "M77 25H95Q120 75 145 25H163L158 73L173 170H67L82 73Z",
      seams: "M68 154H172",
      lines: {
        Bust: { from: [80, 88], to: [160, 88], label: [120, 83] },
        Underbust: { from: [75, 124], to: [165, 124], label: [120, 119] },
        Length: { from: [188, 25], to: [188, 170], label: [198, 97], rotate: 90 }
      }
    }
  };
  function Hh({ shape: e, values: a, keys: t, active: l }) {
    let o = pL[e];
    return /* @__PURE__ */ p("svg", { className: "fit-diagram", viewBox: "44 18 226 190", "aria-hidden": "true", children: /* @__PURE__ */ x("g", { transform: "translate(30 24)", children: [
      /* @__PURE__ */ p("path", { className: "garment", d: o.garment }),
      /* @__PURE__ */ p("path", { className: "seam", d: o.seams }),
      t.map((u) => {
        let s = o.lines[u];
        if (!s) return null;
        let [f, i] = s.label;
        return /* @__PURE__ */ x("g", { className: `fit-line${l === u ? " is-active" : ""}`, children: [
          /* @__PURE__ */ p("line", { x1: s.from[0], y1: s.from[1], x2: s.to[0], y2: s.to[1] }),
          /* @__PURE__ */ p("circle", { cx: s.from[0], cy: s.from[1], r: "2" }),
          /* @__PURE__ */ p("circle", { cx: s.to[0], cy: s.to[1], r: "2" }),
          /* @__PURE__ */ x("text", { x: f, y: i, textAnchor: "middle", transform: s.rotate ? `rotate(${s.rotate} ${f} ${i})` : void 0, children: [
            u === "Sleeve length" ? "Sleeve" : u,
            " ",
            /* @__PURE__ */ p("tspan", { className: "val", children: a[u] || "\u2013" })
          ] })
        ] }, u);
      })
    ] }) });
  }
  function zh({ styleId: e, productName: a, availableSizes: t, selectedSize: l, view: o, onView: u, onClose: s, onSelect: f }) {
    let i = pu[e], r = (0, Ae.useId)(), g = (0, Ae.useRef)(null), L = (0, Ae.useRef)(null), n = o !== null, [h, w] = (0, Ae.useState)("cm"), [C, k] = (0, Ae.useState)({}), [c, d] = (0, Ae.useState)({}), [m, y] = (0, Ae.useState)("same"), [A, B] = (0, Ae.useState)(!1), [I, M] = (0, Ae.useState)(), [D, R] = (0, Ae.useState)(), z = `wo1-fit-v1-${e}`;
    (0, Ae.useEffect)(() => {
      try {
        let v = JSON.parse(localStorage.getItem(z) || "null");
        v && typeof v.measurements == "object" && v.measurements !== null && Object.values(v.measurements).every((ue) => typeof ue == "number" && Number.isFinite(ue) && ue > 0 && ue < 300) && ["closer", "same", "roomier"].includes(v.fit) && (k(v.measurements), d(Object.fromEntries(Object.entries(v.measurements).map(([ue, qe]) => [ue, String(qe)]))), y(v.fit), B(!0));
      } catch {
      }
    }, [z]), (0, Ae.useEffect)(() => {
      let v = g.current;
      if (!v || !n) return;
      v.showModal(), L.current?.focus({ preventScroll: !0 });
      let ue = document.body.style.overflow;
      return document.body.style.overflow = "hidden", () => {
        document.body.style.overflow = ue, v.close();
      };
    }, [n]);
    let oe = i ? Eh(i, C, m) : null, Et = i ? i.compare.every((v) => Number.isFinite(C[v])) : !1;
    if ((0, Ae.useEffect)(() => {
      !n || !i || R((v) => v && i.sizes.includes(v) ? v : l && i.sizes.includes(l) ? l : oe?.size ?? (i.sizes.includes("M") ? "M" : i.sizes[Math.floor((i.sizes.length - 1) / 2)]));
    }, [n]), (0, Ae.useEffect)(() => {
      if (A)
        try {
          localStorage.setItem(z, JSON.stringify({ measurements: C, fit: m }));
        } catch {
        }
    }, [A, C, m, z]), !i) return null;
    let Sa = D && i.sizes.includes(D) ? D : i.sizes[0], at = i.sizes.indexOf(Sa), b = Object.keys(i.measurements), T = (v) => String(Number(ef(v, h).toFixed(1))), _ = (v) => t.some((ue) => ue.toUpperCase() === v.toUpperCase()), U = h === "cm" ? "centimetres" : "inches", j = i.shape === "bottom" ? "pair of shorts or trousers" : "top", Le = (v) => v === "Length" && i.shape === "bottom" ? "From the top of the waistband to the hem, not the inseam." : nL[v], F = (v) => {
      v !== h && (d(Object.fromEntries(Object.entries(C).map(([ue, qe]) => [ue, qe === void 0 ? "" : String(Number(ef(qe, v).toFixed(1)))]))), w(v));
    }, Me = () => {
      try {
        localStorage.removeItem(z);
      } catch {
      }
    }, ga = o === "chart" ? Sa : oe?.size, lo = t.length ? ga ? _(ga) ? { label: `Select size ${ga}`, action: () => {
      f(ga), s();
    } } : { label: `${ga} isn\u2019t available in this colour` } : { label: Et ? "No close match" : "Enter your measurements" } : { label: "Done", action: s };
    return /* @__PURE__ */ x("dialog", { ref: g, className: "fit-drawer", "aria-labelledby": `${r}-title`, onCancel: (v) => {
      v.preventDefault(), s();
    }, onClick: (v) => {
      if (v.target !== v.currentTarget) return;
      let ue = v.currentTarget.getBoundingClientRect();
      (v.clientX < ue.left || v.clientX > ue.right || v.clientY < ue.top || v.clientY > ue.bottom) && s();
    }, children: [
      /* @__PURE__ */ x("header", { className: "fit-head", children: [
        /* @__PURE__ */ x("div", { children: [
          /* @__PURE__ */ p("p", { className: "fit-kicker", children: "The fit guide" }),
          /* @__PURE__ */ p("h2", { id: `${r}-title`, ref: L, tabIndex: -1, children: a.replace(/^won of one\s+/i, "") })
        ] }),
        /* @__PURE__ */ p("button", { type: "button", className: "fit-close", "aria-label": "Close fit guide", onClick: s, children: /* @__PURE__ */ p(cu, { size: 18, strokeWidth: 1.6 }) })
      ] }),
      /* @__PURE__ */ x("div", { className: "fit-bar", children: [
        /* @__PURE__ */ p("div", { className: "fit-tabs", role: "tablist", "aria-label": "Fit guide", children: ["chart", "finder"].map((v) => /* @__PURE__ */ p("button", { type: "button", role: "tab", id: `${r}-${v}`, "aria-selected": o === v, "aria-controls": `${r}-panel`, onClick: () => u(v), children: v === "chart" ? "Size chart" : "Find my size" }, v)) }),
        /* @__PURE__ */ p("div", { className: "fit-units", role: "group", "aria-label": "Units", children: ["cm", "in"].map((v) => /* @__PURE__ */ p("button", { type: "button", "aria-pressed": h === v, onClick: () => F(v), children: v }, v)) })
      ] }),
      /* @__PURE__ */ p("div", { className: "fit-scroll", id: `${r}-panel`, role: "tabpanel", "aria-labelledby": `${r}-${o ?? "chart"}`, children: o === "finder" ? /* @__PURE__ */ x(be.Fragment, { children: [
        /* @__PURE__ */ x("p", { className: "fit-intro", children: [
          "Measure a ",
          j,
          " you already love wearing. Lay it flat and keep the tape straight, without stretching."
        ] }),
        /* @__PURE__ */ x("figure", { className: "fit-figure", children: [
          /* @__PURE__ */ p(Hh, { shape: i.shape, keys: i.compare, active: I, values: Object.fromEntries(i.compare.map((v) => [v, c[v] ?? ""])) }),
          /* @__PURE__ */ x("figcaption", { children: [
            /* @__PURE__ */ p("span", { children: "Your garment, laid flat" }),
            /* @__PURE__ */ p("span", { children: h })
          ] })
        ] }),
        /* @__PURE__ */ p("div", { className: "fit-fields", children: i.compare.map((v) => /* @__PURE__ */ x("label", { className: "fit-field", htmlFor: `${r}-${v}`, children: [
          /* @__PURE__ */ p("span", { children: v }),
          /* @__PURE__ */ x("span", { className: "fit-input", children: [
            /* @__PURE__ */ p(
              "input",
              {
                id: `${r}-${v}`,
                type: "number",
                inputMode: "decimal",
                min: "0.1",
                max: h === "cm" ? 300 : 118,
                step: "any",
                placeholder: "0",
                "aria-describedby": `${r}-${v}-help`,
                value: c[v] ?? "",
                onFocus: () => M(v),
                onBlur: () => M(void 0),
                onChange: (ue) => {
                  let qe = ue.target.value, sd = Number(qe);
                  d((tf) => ({ ...tf, [v]: qe })), k((tf) => ({ ...tf, [v]: qe === "" || !(sd > 0) ? void 0 : Oh(sd, h) }));
                }
              }
            ),
            /* @__PURE__ */ p("span", { children: h })
          ] }),
          /* @__PURE__ */ p("small", { id: `${r}-${v}-help`, children: Le(v) })
        ] }, v)) }),
        /* @__PURE__ */ x("fieldset", { className: "fit-pref", children: [
          /* @__PURE__ */ p("legend", { children: "How do you want it to fit, compared with yours?" }),
          /* @__PURE__ */ p("div", { className: "fit-segment", children: cL.map((v) => /* @__PURE__ */ p("button", { type: "button", "aria-pressed": m === v.value, onClick: () => y(v.value), children: v.label }, v.value)) })
        ] }),
        /* @__PURE__ */ p("div", { className: "fit-result", "aria-live": "polite", children: Et ? oe ? /* @__PURE__ */ x(be.Fragment, { children: [
          /* @__PURE__ */ x("div", { className: "fit-result-head", children: [
            /* @__PURE__ */ p("span", { className: "fit-result-size", children: oe.size }),
            /* @__PURE__ */ x("p", { children: [
              oe.between ? "You\u2019re between sizes." : "Your best match.",
              /* @__PURE__ */ p("small", { children: oe.between ? `Compare ${oe.size} with the size next to it in the chart.` : m === "same" ? "Closest to the garment you measured." : `${oe.baseline} is closest; we went one size ${m === "closer" ? "down" : "up"}.` })
            ] })
          ] }),
          /* @__PURE__ */ p("dl", { className: "fit-compare", children: i.compare.map((v) => {
            let ue = i.measurements[v][oe.index], qe = Number(ef(ue - C[v], h).toFixed(1));
            return /* @__PURE__ */ x("div", { children: [
              /* @__PURE__ */ p("dt", { children: v }),
              /* @__PURE__ */ x("dd", { children: [
                T(C[v]),
                " \u2192 ",
                T(ue),
                " ",
                h
              ] }),
              /* @__PURE__ */ p("dd", { className: "fit-delta", children: qe === 0 ? "same" : `${qe > 0 ? "+" : "\u2212"}${Math.abs(qe)}` })
            ] }, v);
          }) })
        ] }) : /* @__PURE__ */ x("p", { className: "fit-empty", children: [
          "Those measurements don\u2019t sit close to any size in this style. Check them against the ",
          /* @__PURE__ */ p("button", { type: "button", className: "fit-inline", onClick: () => u("chart"), children: "size chart" }),
          "."
        ] }) : /* @__PURE__ */ x("p", { className: "fit-empty", children: [
          "Add ",
          i.compare.length === 2 ? "both" : `all ${i.compare.length}`,
          " measurements and your size appears here."
        ] }) }),
        /* @__PURE__ */ x("label", { className: "fit-remember", children: [
          /* @__PURE__ */ p("input", { type: "checkbox", checked: A, onChange: (v) => {
            B(v.target.checked), v.target.checked || Me();
          } }),
          /* @__PURE__ */ p("span", { children: "Remember these measurements on this device" })
        ] })
      ] }) : /* @__PURE__ */ x(be.Fragment, { children: [
        /* @__PURE__ */ p("div", { className: "fit-sizes", role: "group", "aria-label": "Show measurements for size", children: i.sizes.map((v) => /* @__PURE__ */ x("button", { type: "button", "aria-pressed": v === Sa, "data-match": v === oe?.size, onClick: () => R(v), children: [
          v,
          v === oe?.size && /* @__PURE__ */ p("span", { className: "fit-sr-only", children: " (your match)" })
        ] }, v)) }),
        /* @__PURE__ */ x("figure", { className: "fit-figure", children: [
          /* @__PURE__ */ p(Hh, { shape: i.shape, keys: b, values: Object.fromEntries(b.map((v) => [v, T(i.measurements[v][at])])) }),
          /* @__PURE__ */ x("figcaption", { children: [
            /* @__PURE__ */ x("span", { children: [
              "Size ",
              Sa,
              ", measured flat"
            ] }),
            /* @__PURE__ */ p("span", { children: h })
          ] })
        ] }),
        /* @__PURE__ */ p("div", { className: "fit-table-wrap", tabIndex: 0, role: "region", "aria-label": "All sizes. Scroll sideways for every measurement.", children: /* @__PURE__ */ x("table", { className: "fit-table", children: [
          /* @__PURE__ */ x("caption", { className: "fit-sr-only", children: [
            a,
            " garment measurements in ",
            U
          ] }),
          /* @__PURE__ */ p("thead", { children: /* @__PURE__ */ x("tr", { children: [
            /* @__PURE__ */ p("th", { scope: "col", children: "Size" }),
            b.map((v) => /* @__PURE__ */ p("th", { scope: "col", children: v }, v))
          ] }) }),
          /* @__PURE__ */ p("tbody", { children: i.sizes.map((v, ue) => /* @__PURE__ */ x("tr", { className: v === Sa ? "is-chosen" : void 0, onClick: () => R(v), children: [
            /* @__PURE__ */ x("th", { scope: "row", children: [
              v,
              v === oe?.size && /* @__PURE__ */ p("i", { className: "fit-match-dot", title: "Your match" })
            ] }),
            b.map((qe) => /* @__PURE__ */ p("td", { children: T(i.measurements[qe][ue]) }, qe))
          ] }, v)) })
        ] }) }),
        /* @__PURE__ */ x("p", { className: "fit-note", children: [
          "Garment measurements, taken flat in ",
          U,
          ". Each piece can vary by 1\u20133 cm. Size labels are specific to this style."
        ] }),
        /* @__PURE__ */ x("details", { className: "fit-howto", children: [
          /* @__PURE__ */ p("summary", { children: "How we measure" }),
          /* @__PURE__ */ p("dl", { children: b.map((v) => /* @__PURE__ */ x("div", { children: [
            /* @__PURE__ */ p("dt", { children: v }),
            /* @__PURE__ */ p("dd", { children: Le(v) })
          ] }, v)) })
        ] }),
        /* @__PURE__ */ x("button", { type: "button", className: "fit-finder-cta", onClick: () => u("finder"), children: [
          /* @__PURE__ */ p("span", { children: "Not sure which size?" }),
          /* @__PURE__ */ x("span", { children: [
            "Compare with a ",
            j,
            " you own \u2192"
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ p("footer", { className: "fit-foot", children: /* @__PURE__ */ p("button", { type: "button", className: "fit-cta", disabled: !lo.action, onClick: lo.action, children: lo.label }) })
    ] });
  }

  // src/components/storefront/PurchaseOptions.tsx
  function qh({ options: e, styleId: a, productName: t }) {
    let [l, o] = (0, tl.useState)(""), [u, s] = (0, tl.useState)("idle"), [f, i] = (0, tl.useState)(""), [r, g] = (0, tl.useState)(null), L = (0, tl.useRef)(!1), n = e.find((k) => k.href === l), h = Uh(a);
    async function w(k) {
      if (k.preventDefault(), !(!n?.variantId || L.current)) {
        L.current = !0, s("adding"), i("");
        try {
          let c = await fetch("/cart/add.js", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ items: [{ id: n.variantId, quantity: 1 }] })
          }), d = await c.json();
          if (!c.ok) throw new Error(d.description || "This size couldn't be added. Please try again.");
          s("added"), window.dispatchEvent(new Event("wo1:cart-updated"));
        } catch (c) {
          i(c instanceof Error ? c.message : "Couldn't add this item. Please try again."), s("error");
        } finally {
          L.current = !1;
        }
      }
    }
    let C = h && /* @__PURE__ */ p("button", { type: "button", className: "size-guide-link", "aria-haspopup": "dialog", onClick: () => g("chart"), children: "Size guide" });
    return /* @__PURE__ */ x(be.Fragment, { children: [
      e.length ? /* @__PURE__ */ x("div", { className: "launch-purchase", children: [
        /* @__PURE__ */ x("div", { className: "size-block", children: [
          /* @__PURE__ */ x("fieldset", { className: "size-picker", disabled: u === "adding", children: [
            /* @__PURE__ */ x("legend", { children: [
              "Size",
              n && /* @__PURE__ */ x("span", { children: [
                " ",
                n.size
              ] })
            ] }),
            /* @__PURE__ */ p("div", { className: "size-options", children: e.map((k) => /* @__PURE__ */ p("button", { type: "button", "aria-pressed": k.href === l, onClick: () => {
              o(k.href), s("idle");
            }, children: k.size }, k.href)) })
          ] }),
          C
        ] }),
        h && /* @__PURE__ */ x("button", { type: "button", className: "fit-finder-link", "aria-haspopup": "dialog", onClick: () => g("finder"), children: [
          "Not sure? ",
          /* @__PURE__ */ p("span", { children: "Find your size" })
        ] }),
        n?.variantId ? /* @__PURE__ */ x("form", { action: "/cart/add", method: "post", onSubmit: w, children: [
          /* @__PURE__ */ p("input", { type: "hidden", name: "id", value: n.variantId }),
          /* @__PURE__ */ p("input", { type: "hidden", name: "quantity", value: "1" }),
          /* @__PURE__ */ p("button", { className: "buy-link", type: "submit", disabled: u === "adding", children: u === "adding" ? "Adding\u2026" : "Add to cart" })
        ] }) : n ? /* @__PURE__ */ p("a", { className: "buy-link", href: n.href, children: "Buy now" }) : /* @__PURE__ */ p("button", { className: "buy-link", type: "button", disabled: !0, children: "Select a size" }),
        /* @__PURE__ */ x("div", { "aria-live": "polite", children: [
          u === "added" && /* @__PURE__ */ x("p", { children: [
            "Added to cart. ",
            /* @__PURE__ */ p("a", { className: "cart-view", href: "/cart", children: "View cart" })
          ] }),
          u === "error" && /* @__PURE__ */ p("p", { role: "alert", children: f })
        ] })
      ] }) : /* @__PURE__ */ x("div", { className: "launch-purchase", children: [
        /* @__PURE__ */ p("p", { className: "launch-status", children: "Coming soon" }),
        C
      ] }),
      h && /* @__PURE__ */ p(
        zh,
        {
          styleId: a,
          productName: t,
          availableSizes: e.map((k) => k.size),
          selectedSize: n?.size,
          view: r,
          onView: g,
          onClose: () => g(null),
          onSelect: (k) => {
            let c = e.find((d) => d.size.toUpperCase() === k.toUpperCase());
            c && (o(c.href), s("idle"));
          }
        }
      )
    ] });
  }

  // src/components/storefront/CartLink.tsx
  var mu = ye(ce());
  function Nh() {
    let [e, a] = (0, mu.useState)(0), [t, l] = (0, mu.useState)(!1);
    return (0, mu.useEffect)(() => {
      if (!window.Shopify) return;
      l(!0);
      let o = new AbortController(), u = () => fetch("/cart.js", { signal: o.signal, headers: { Accept: "application/json" } }).then((s) => s.ok ? s.json() : null).then((s) => {
        s && a(s.item_count);
      }).catch(() => {
      });
      return u(), window.addEventListener("wo1:cart-updated", u), window.addEventListener("pageshow", u), () => {
        o.abort(), window.removeEventListener("wo1:cart-updated", u), window.removeEventListener("pageshow", u);
      };
    }, []), t ? /* @__PURE__ */ x("a", { href: "/cart", "aria-label": `Cart, ${e} ${e === 1 ? "item" : "items"}`, children: [
      "Cart",
      e > 0 ? ` (${e})` : ""
    ] }) : null;
  }

  // src/components/storefront/ClothingRail.tsx
  var et = ye(ce());
  var td = 0;
  function Ph({ children: e, title: a, summary: t, count: l }) {
    let o = (0, et.useRef)(null), u = (0, et.useRef)(null), [s, f] = (0, et.useState)({ first: 1, last: 1, start: !0, end: !1 });
    (0, et.useLayoutEffect)(() => {
      let r = o.current;
      r && td && (r.scrollLeft = td);
    }, []), (0, et.useEffect)(() => {
      let r = o.current;
      if (!r) return;
      let g = 0, L = () => {
        cancelAnimationFrame(g), g = requestAnimationFrame(() => {
          let h = r.getBoundingClientRect(), C = Array.from(r.children).map((d, m) => ({ rect: d.getBoundingClientRect(), index: m })).filter(({ rect: d }) => d.left >= h.left - 2 && d.right <= h.right + 2), k = r.scrollWidth - r.clientWidth, c = {
            first: (C[0]?.index ?? 0) + 1,
            last: (C.at(-1)?.index ?? 0) + 1,
            start: r.scrollLeft <= 2,
            end: r.scrollLeft >= k - 2
          };
          u.current?.style.setProperty("--rail-progress", String(k > 0 ? r.scrollLeft / k : 1)), u.current?.style.setProperty("--rail-window", String(Math.min(1, r.clientWidth / r.scrollWidth))), td = r.scrollLeft, f((d) => d.first === c.first && d.last === c.last && d.start === c.start && d.end === c.end ? d : c);
        });
      };
      L(), r.addEventListener("scroll", L, { passive: !0 });
      let n = new ResizeObserver(L);
      return n.observe(r), () => {
        cancelAnimationFrame(g), r.removeEventListener("scroll", L), n.disconnect();
      };
    }, []);
    function i(r) {
      let g = o.current;
      if (!g) return;
      let L = Array.from(g.children), n = parseFloat(getComputedStyle(g).paddingLeft) || 0, h = Math.max(1, s.last - s.first + 1), w = r > 0 ? Math.min(L.length - 1, s.last) : Math.max(0, s.first - 1 - h), C = L[w];
      C && g.scrollTo({ left: C.offsetLeft - n, behavior: Bt() });
    }
    return /* @__PURE__ */ x("section", { ref: u, className: "launch-rail", "aria-labelledby": "launch-rail-title", "data-start": s.start, "data-end": s.end, children: [
      /* @__PURE__ */ x("div", { className: "rail-heading", children: [
        /* @__PURE__ */ x("div", { children: [
          /* @__PURE__ */ p("h2", { id: "launch-rail-title", children: a }),
          /* @__PURE__ */ p("p", { className: "rail-summary", children: t })
        ] }),
        /* @__PURE__ */ x("div", { className: "launch-rail-controls", children: [
          /* @__PURE__ */ x("span", { className: "rail-count", "aria-hidden": "true", children: [
            s.first === s.last ? s.first : `${s.first}\u2013${s.last}`,
            " / ",
            l
          ] }),
          /* @__PURE__ */ p("button", { className: "text-control", "aria-label": "Previous products", "aria-disabled": s.start, onClick: () => {
            s.start || i(-1);
          }, children: "Previous" }),
          /* @__PURE__ */ p("button", { className: "text-control", "aria-label": "Next products", "aria-disabled": s.end, onClick: () => {
            s.end || i(1);
          }, children: "Next" })
        ] })
      ] }),
      /* @__PURE__ */ p("div", { className: "launch-rail-track", ref: o, children: e }),
      /* @__PURE__ */ p("div", { className: "rail-progress", "aria-hidden": "true", children: /* @__PURE__ */ p("span", {}) })
    ] });
  }

  // src/components/storefront/HangerRail.tsx
  var Ra = ye(ce());

  // src/components/storefront/rail-selection.ts
  var mL = [
    "M01-WHITE",
    "W05-HEATHER-GRAY",
    "W03-PINK",
    "M05-BEIGE",
    "M01-NAVY-BLUE",
    "W06-BROWN",
    "W07-BLACK",
    "U01-CHARCOAL"
  ], ll = mL.map((e) => {
    let a = ke.find((f) => f.variants.some((i) => i.sku === e));
    if (!a) throw new Error(`Rail product missing: ${e}`);
    let t = a.variants.findIndex((f) => f.sku === e), l = a.variants[t], o = l.photos.filter((f) => f.label.startsWith("Product") || f.label === "Front" || f.label === "Back"), u = o.find((f) => f.view !== "back" && !f.label.endsWith("back") && f.label !== "Back");
    if (!u) throw new Error(`Rail front image missing: ${e}`);
    let s = o.find((f) => f.view === "back" || f.label.endsWith("back") || f.label === "Back");
    return { product: a, variant: l, variantIndex: t, front: u, back: s, department: a.audience.toLowerCase() };
  });

  // src/components/storefront/StorePreferences.tsx
  var to = ye(ce());
  var Fh = (0, to.createContext)(null);
  function Gh({ children: e }) {
    let a = (0, to.useState)({});
    return /* @__PURE__ */ p(Fh.Provider, { value: a, children: e });
  }
  function af() {
    let e = (0, to.useContext)(Fh);
    if (!e) throw new Error("StorePreferences provider is missing");
    return e;
  }

  // src/components/storefront/GarmentRotation.tsx
  var wa = ye(ce());
  function _h({ clip: e, view: a, moving: t }) {
    let l = (0, wa.useRef)(null), o = (0, wa.useRef)(null), [u, s] = (0, wa.useState)(!1), [f, i] = (0, wa.useState)(!1), [r, g] = (0, wa.useState)(!1), [L, n] = (0, wa.useState)(!0);
    (0, wa.useEffect)(() => {
      let C = matchMedia("(prefers-reduced-motion: reduce)"), k = () => n($a());
      k(), C.addEventListener("change", k);
      let c = new IntersectionObserver(([d]) => {
        s(d.isIntersecting);
      }, { rootMargin: "250px" });
      return l.current && c.observe(l.current), () => {
        C.removeEventListener("change", k), c.disconnect();
      };
    }, []), (0, wa.useEffect)(() => {
      let C = o.current;
      if (!C || !f || r || !u || L || !t) return;
      let k = C.currentTime, c = Math.min(e.times[a], Math.max(0, C.duration - 0.04)), d = 0, m = null, y = Math.max(350, Math.min(1100, Math.abs(c - k) * 400)), A = (B) => {
        if (document.hidden) {
          C.currentTime = c;
          return;
        }
        m ?? (m = B);
        let I = Math.min(1, (B - m) / y), M = 1 - Math.pow(1 - I, 3);
        (!C.seeking || I === 1) && (C.currentTime = k + (c - k) * M), I < 1 && (d = requestAnimationFrame(A));
      };
      return d = requestAnimationFrame(A), () => cancelAnimationFrame(d);
    }, [e, a, t, u, f, r, L]);
    let h = !L && t && !r, w = { "--garment-scale": e.scale ?? 1 };
    return /* @__PURE__ */ x("span", { className: "garment-rotation", ref: l, style: w, "data-ready": f && h, children: [
      /* @__PURE__ */ p("img", { className: "garment-rotation-poster", src: e.posters[a], alt: "", loading: "lazy", decoding: "async", draggable: !1 }),
      !r && /* @__PURE__ */ p(
        "video",
        {
          ref: o,
          src: u && h || f ? e.src : void 0,
          muted: !0,
          playsInline: !0,
          preload: "auto",
          "aria-hidden": "true",
          tabIndex: -1,
          onLoadedData: (C) => {
            let k = C.currentTarget;
            Math.abs(k.currentTime - e.times[a]) < 0.01 ? i(!0) : k.currentTime = e.times[a];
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
  var ld = {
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
  function hL({ bottoms: e = !1 }) {
    return /* @__PURE__ */ x("svg", { className: "shoot-hanger", viewBox: "0 0 280 74", fill: "none", "aria-hidden": "true", children: [
      /* @__PURE__ */ p("path", { d: "M140 28V17c0-5 10-5 10-11 0-7-13-7-13 0", stroke: "currentColor", strokeWidth: "1.8" }),
      e ? /* @__PURE__ */ x(be.Fragment, { children: [
        /* @__PURE__ */ p("path", { d: "M140 26v17", stroke: "currentColor", strokeWidth: "1.8" }),
        /* @__PURE__ */ p("rect", { x: "64", y: "40", width: "152", height: "8", rx: "3", fill: "#ab8c66", stroke: "#806748" }),
        /* @__PURE__ */ p("path", { d: "M76 44v18M204 44v18", stroke: "#62655e", strokeWidth: "9", strokeLinecap: "round" })
      ] }) : /* @__PURE__ */ x(be.Fragment, { children: [
        /* @__PURE__ */ p("path", { d: "m140 25-68 30c-5 3-3 7 2 7h132c5 0 7-4 2-7L140 25Z", fill: "#ab8c66", stroke: "#806748", strokeWidth: "1.4" }),
        /* @__PURE__ */ p("path", { d: "m86 54 54-24 54 24", stroke: "#d4bb99", strokeWidth: "2" })
      ] })
    ] });
  }
  var gL = [0, 22, 13, 7, 3];
  function LL(e) {
    return Math.sign(e) * (gL[Math.abs(e)] ?? 0);
  }
  function Xh() {
    let [e, a] = af(), t = Math.min(Math.max(e.homeHangerRail ?? 0, 0), ll.length - 1), [l, o] = (0, Ra.useState)(!1), [u, s] = (0, Ra.useState)(!0), f = (0, Ra.useRef)(null), i = (0, Ra.useRef)([]), { product: r, variant: g, variantIndex: L, department: n, back: h } = ll[t], w = ld[g.sku], C = w ? w.backAvailable !== !1 : !!h, k = (0, Ra.useRef)(t), c = (0, Ra.useRef)(null);
    (0, Ra.useLayoutEffect)(() => {
      let m = i.current[k.current], y = f.current;
      if (!m || !y) return;
      let A = m.getBoundingClientRect(), B = y.getBoundingClientRect();
      y.scrollLeft += A.left - B.left - (B.width - A.width) / 2;
    }, []);
    function d(m, y = !1, A = !0) {
      let B = (m + ll.length) % ll.length;
      a((D) => ({ ...D, homeHangerRail: B })), o(!1);
      let I = i.current[B], M = f.current;
      if (I && M) {
        let D = I.getBoundingClientRect(), R = M.getBoundingClientRect();
        A && M.scrollTo({ left: M.scrollLeft + D.left - R.left - (R.width - D.width) / 2, behavior: Bt() }), y && I.focus({ preventScroll: !0 });
      }
    }
    return /* @__PURE__ */ x("section", { id: "on-the-rail", className: "clothing-rail shoot-rail", "aria-labelledby": "hanger-rail-title", "data-moving": u, children: [
      /* @__PURE__ */ x("div", { className: "rail-heading", children: [
        /* @__PURE__ */ x("div", { children: [
          /* @__PURE__ */ p("h2", { id: "hanger-rail-title", children: "On the rail" }),
          /* @__PURE__ */ p("p", { className: "rail-summary", children: "Court essentials. Everyday layers." })
        ] }),
        /* @__PURE__ */ x("nav", { "aria-label": "Shop collections", children: [
          /* @__PURE__ */ p(W, { href: "/men", children: "Men" }),
          /* @__PURE__ */ p(W, { href: "/women", children: "Women" })
        ] })
      ] }),
      /* @__PURE__ */ p("div", { className: "rail-viewport", ref: f, onPointerMove: (m) => {
        c.current = { x: m.clientX, y: m.clientY };
      }, onPointerLeave: () => {
        c.current = null;
      }, children: /* @__PURE__ */ x("div", { className: "shoot-rail-track", children: [
        /* @__PURE__ */ p("div", { className: "clothes-bar", "aria-hidden": "true" }),
        ll.map(({ product: m, variant: y, front: A, back: B }, I) => {
          let M = t === I, D = ld[y.sku], R = [A, ...B ? [B] : []];
          return /* @__PURE__ */ p(
            "button",
            {
              ref: (z) => {
                i.current[I] = z;
              },
              className: "shoot-rail-item",
              "data-video": !!D,
              "aria-label": `${m.name}, ${y.name}`,
              "aria-pressed": M,
              tabIndex: M ? 0 : -1,
              onClick: () => d(I),
              onPointerMove: (z) => {
                let oe = c.current;
                z.pointerType !== "mouse" || M || oe && oe.x === z.clientX && oe.y === z.clientY || d(I, !1, !1);
              },
              onKeyDown: (z) => {
                ["ArrowLeft", "ArrowRight", "Home", "End"].includes(z.key) && (z.preventDefault(), d(z.key === "Home" ? 0 : z.key === "End" ? ll.length - 1 : I + (z.key === "ArrowRight" ? 1 : -1), !0));
              },
              style: { "--hanger-angle": `${M ? l ? 180 : 0 : 38}deg`, "--sway-delay": `${I * -0.9}s`, "--rail-part": `${LL(I - t)}%` },
              children: D ? /* @__PURE__ */ p(_h, { clip: D, view: M ? l ? "back" : "front" : "side", moving: u }) : /* @__PURE__ */ p("span", { className: "shoot-rail-sway", children: /* @__PURE__ */ x("span", { className: "shoot-rail-turn", children: [
                /* @__PURE__ */ p(hL, { bottoms: m.category === "Sweatpants" || m.category === "Leggings" }),
                R.map((z, oe) => /* @__PURE__ */ p("span", { className: `shoot-rail-face${oe ? " shoot-rail-back" : ""}`, children: /* @__PURE__ */ p("img", { src: z.src, alt: "", loading: "lazy", decoding: "async", draggable: !1 }) }, z.src))
              ] }) })
            },
            y.sku
          );
        })
      ] }) }),
      /* @__PURE__ */ x("div", { className: "rail-caption", children: [
        /* @__PURE__ */ p("button", { className: "rail-text-control", "aria-label": "Previous hanger", onClick: () => d(t - 1), children: "Previous" }),
        /* @__PURE__ */ x("div", { className: "rail-description", children: [
          /* @__PURE__ */ x("p", { "aria-live": "polite", children: [
            r.name,
            /* @__PURE__ */ x("span", { children: [
              g.name,
              " \xB7 ",
              r.category,
              C ? ` \xB7 ${l ? "Back" : "Front"}` : ""
            ] })
          ] }),
          /* @__PURE__ */ x("div", { className: "rail-actions", children: [
            C && /* @__PURE__ */ p("button", { onClick: () => o((m) => !m), "aria-pressed": l, children: l ? "Show front" : "Show back" }),
            /* @__PURE__ */ p(W, { href: `/product/${n}/${r.id}`, onClick: () => a((m) => ({ ...m, [r.id]: L })), children: "View product" })
          ] })
        ] }),
        /* @__PURE__ */ p("button", { className: "rail-text-control", "aria-label": "Next hanger", onClick: () => d(t + 1), children: "Next" })
      ] }),
      /* @__PURE__ */ p("button", { className: "rail-motion", "aria-label": u ? "Pause hanger movement" : "Resume hanger movement", "aria-pressed": !u, onClick: () => s((m) => !m), children: u ? "\u2161" : "\u25B7" })
    ] });
  }

  // src/components/storefront/HeroIntro.tsx
  var He = ye(ce());
  var Vh = "wo1-studio-hero-v1", yL = "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4", Wh = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", Kh = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112";
  function Yh() {
    let e = (0, He.useRef)(null), a = (0, He.useRef)(null), [t, l] = (0, He.useState)(!1), [o, u] = (0, He.useState)(!1), [s, f] = (0, He.useState)(!1), [i, r] = (0, He.useState)(!1), [g, L] = (0, He.useState)(!1), [n, h] = (0, He.useState)(!0), [w, C] = (0, He.useState)(!1), [k, c] = (0, He.useState)(!1), [d, m] = (0, He.useState)(!0), [y, A] = (0, He.useState)(!1);
    (0, He.useEffect)(() => {
      let I = matchMedia("(prefers-reduced-motion: reduce)"), M = !1;
      try {
        M = sessionStorage.getItem(Vh) === "seen";
      } catch {
      }
      new URLSearchParams(location.search).get("intro") === "replay" && (M = !1), f(M), u(!M);
      let D = () => l(!$a()), R = () => m(!document.hidden), z = () => A(!document.documentElement.hasAttribute("data-arrival"));
      D(), R(), z();
      let oe = new Image();
      oe.src = Kh, I.addEventListener("change", D), document.addEventListener("visibilitychange", R);
      let Et = new MutationObserver(z);
      Et.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-arrival"] });
      let Sa = new IntersectionObserver(([at]) => c(at.isIntersecting), { threshold: 0.15 });
      return e.current && Sa.observe(e.current), () => {
        I.removeEventListener("change", D), document.removeEventListener("visibilitychange", R), Et.disconnect(), Sa.disconnect();
      };
    }, []), (0, He.useEffect)(() => {
      let I = a.current;
      if (!(!I || !g)) {
        if (t && n && k && d && y) {
          let M = !1;
          return I.play().catch(() => {
            M || h(!1);
          }), () => {
            M = !0, I.pause();
          };
        }
        I.pause();
      }
    }, [t, n, k, d, y, g]);
    function B() {
      f(!1), r(!1), L(!1), u(!0), h(!0);
    }
    return /* @__PURE__ */ x("div", { className: "hero-intro", ref: e, children: [
      /* @__PURE__ */ p("img", { className: "hero-intro-still", src: s ? Kh : Wh, alt: "", "aria-hidden": "true", fetchPriority: "high" }),
      o && t && !i && /* @__PURE__ */ p(
        "video",
        {
          ref: a,
          className: "hero-intro-video",
          src: yL,
          muted: !0,
          playsInline: !0,
          preload: "auto",
          poster: Wh,
          "aria-hidden": "true",
          tabIndex: -1,
          onCanPlay: () => L(!0),
          onPlaying: () => {
            C(!0);
            try {
              sessionStorage.setItem(Vh, "seen");
            } catch {
            }
          },
          onPause: () => C(!1),
          onEnded: () => {
            C(!1), h(!1), f(!0), u(!1), L(!1);
          },
          onError: () => {
            r(!0), u(!1), C(!1);
          }
        }
      ),
      t && !i && y && /* @__PURE__ */ p(
        "button",
        {
          className: "hero-intro-control",
          disabled: !g && !s,
          onClick: () => s ? B() : h((I) => !I),
          "aria-label": s ? "Replay studio introduction" : w ? "Pause studio introduction" : "Play studio introduction",
          children: s ? "Replay intro" : w ? "Pause intro" : g ? "Play intro" : "Intro loading"
        }
      )
    ] });
  }

  // src/components/storefront/assets.json
  var jh = {
    court: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-court.jpg?v=1796001113",
    logo: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-logo.png?v=1796001112"
  };

  // src/components/storefront/Storefront.tsx
  var ba = (e) => ({ men: "Men", women: "Women", unisex: "Unisex" })[e] || e, Zh = (e, a) => `/product/${a}/${e.id}`, ol = (e, a) => `/${e}${a ? "/" + encodeURIComponent(a) : ""}`;
  function hu({ src: e, alt: a, eager: t = !1, className: l }) {
    return /* @__PURE__ */ p("img", { src: e, alt: a, className: l, loading: t ? "eager" : "lazy", decoding: "async" });
  }
  function Qh({ children: e }) {
    return /* @__PURE__ */ x("nav", { className: "breadcrumb", "aria-label": "Breadcrumb", children: [
      /* @__PURE__ */ p(W, { href: "/", children: "Home" }),
      /* @__PURE__ */ p("span", { "aria-hidden": "true", children: "/" }),
      e
    ] });
  }
  function Jh(e, a, t) {
    return `${e.name}, ${a.name}${t ? `, ${t}` : ""}`;
  }
  var $h = null, e1 = ke.length, wL = ke.reduce((e, a) => e + a.variants.length, 0);
  function od({ buyOptions: e = [] }) {
    let a = nh(), t = Zr(), l = yh(a, t), o = a.split("/").filter(Boolean).map((b) => {
      try {
        return decodeURIComponent(b);
      } catch {
        return b;
      }
    }), u = o[0] || "home", [s, f] = af(), i = s.tankLogo === 1 ? "w04" : "w03", [r, g] = (0, Ue.useState)(null), [L, n] = (0, Ue.useState)(null), h = (0, Ue.useCallback)(() => n(null), []), [w, C] = (0, Ue.useState)(!1);
    (0, Ue.useEffect)(() => {
      let b = () => C(window.scrollY > 24);
      return b(), window.addEventListener("scroll", b, { passive: !0 }), () => window.removeEventListener("scroll", b);
    }, [a]);
    let k = (0, Ue.useRef)(null), c = (0, Ue.useRef)(null), d = (0, Ue.useRef)(null), m = (0, Ue.useRef)(null), y = (0, Ue.useRef)(!1), A = (b) => u === "product" && b.id === o[2] && r?.path === a ? r.index : s[b.id] ?? 0, B = (b) => b.variants[A(b)], I = (b, T) => {
      u === "product" ? g({ path: a, index: T }) : f((_) => ({ ..._, [b.id]: T }));
    };
    (0, Ue.useEffect)(() => {
      n(null), g(null);
      let b = $h;
      if ($h = a, b && b !== a) {
        let T = b.startsWith("/product/") ? Array.from(k.current?.querySelectorAll("a[href]") ?? []).filter((U) => U.getAttribute("data-store-route") === b) : [];
        (T.find((U) => U.closest("h2")) ?? T[0] ?? k.current)?.focus({ preventScroll: !0 });
      }
    }, [a]);
    let M = u === "product" ? ke.find((b) => b.id === o[2]) : void 0, D = M ? B(M).sku : void 0;
    (0, Ue.useEffect)(() => {
      if (!M) return;
      let b = M.variants.find((U) => U.sku === D), T = [b && Vr(b), ...M.variants.filter((U) => U !== b).map((U) => U.image)].flatMap((U) => typeof U == "string" ? [U] : []), _ = window.setTimeout(() => T.forEach((U) => {
        let j = new Image();
        j.decoding = "async", j.src = U;
      }), 250);
      return () => clearTimeout(_);
    }, [M, D]), (0, Ue.useEffect)(() => {
      let b = (_) => {
        c.current?.contains(_.target) || n(null);
      }, T = (_) => {
        _.key === "Escape" && (n(null), c.current?.contains(document.activeElement) && (y.current = !0, m.current?.focus(), y.current = !1));
      };
      return document.addEventListener("pointerdown", b), document.addEventListener("focusin", b), document.addEventListener("keydown", T), new URLSearchParams(location.search).get("motion") === "reduce" && document.documentElement.classList.add("reduced"), () => {
        document.removeEventListener("pointerdown", b), document.removeEventListener("focusin", b), document.removeEventListener("keydown", T), document.documentElement.classList.remove("reduced");
      };
    }, []);
    function R(b) {
      return /* @__PURE__ */ p("div", { className: "swatches", role: "group", "aria-label": `${b.name} colours`, children: b.variants.map((T, _) => /* @__PURE__ */ p("button", { className: "swatch", "aria-label": T.name, title: T.name, "aria-pressed": A(b) === _, style: { "--colour": T.hex }, onClick: () => I(b, _), children: /* @__PURE__ */ p("i", {}) }, T.name)) });
    }
    function z(b, T) {
      let _ = b.styleId === "w03", U = _ ? ke.find((F) => F.styleId === i) : b, j = B(U), Le = Vr(j);
      return /* @__PURE__ */ x("article", { className: "product-card", children: [
        /* @__PURE__ */ x(W, { className: `picture${Le ? " has-back" : ""}`, href: Zh(U, T), children: [
          /* @__PURE__ */ p(hu, { src: j.image, alt: Jh(U, j, Le ? "front" : void 0) }),
          Le && /* @__PURE__ */ p(hu, { className: "card-back", src: Le, alt: "" })
        ] }),
        /* @__PURE__ */ p("h2", { children: /* @__PURE__ */ p(W, { href: Zh(U, T), children: U.name }) }),
        /* @__PURE__ */ p("p", { className: "card-category", children: U.categoryLabel }),
        /* @__PURE__ */ p("p", { className: "card-price", children: Wr(U.price) }),
        /* @__PURE__ */ x("p", { className: "card-colour", children: [
          j.name,
          /* @__PURE__ */ p("span", { "aria-hidden": "true", children: " \xB7 " }),
          U.variants.length,
          " colours"
        ] }),
        _ ? /* @__PURE__ */ p("div", { className: "treatment-options", role: "group", "aria-label": "Tank logo", children: ["w03", "w04"].map((F) => /* @__PURE__ */ p("button", { "aria-pressed": i === F, onClick: () => {
          let Me = ke.find((ga) => ga.styleId === F);
          f((ga) => ({ ...ga, tankLogo: F === "w04" ? 1 : 0, [Me.id]: Math.max(0, Me.variants.findIndex((lo) => lo.name === j.name)) }));
        }, children: F === "w03" ? "Wordmark" : "Logo" }, F)) }) : null,
        R(U)
      ] }, b.id);
    }
    function oe() {
      return /* @__PURE__ */ x(be.Fragment, { children: [
        /* @__PURE__ */ x("section", { id: "top", className: "hero", children: [
          /* @__PURE__ */ p(Yh, {}),
          /* @__PURE__ */ x("div", { className: "hero-caption", children: [
            /* @__PURE__ */ x("div", { className: "hero-title", children: [
              /* @__PURE__ */ p("p", { className: "hero-eyebrow", children: "Collection 001 \xB7 Padel apparel" }),
              /* @__PURE__ */ p("h1", { children: "WON OF ONE" })
            ] }),
            /* @__PURE__ */ x("nav", { className: "hero-links", "aria-label": "Shop apparel", children: [
              /* @__PURE__ */ p(W, { href: "/men", children: "Shop men" }),
              /* @__PURE__ */ p(W, { href: "/women", children: "Shop women" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ p(Xh, {}),
        /* @__PURE__ */ p(Ph, { title: "Shop Collection 001", count: e1 - 1, summary: /* @__PURE__ */ x(be.Fragment, { children: [
          e1,
          " styles \xB7 ",
          wL,
          " colourways"
        ] }), children: ke.filter((b) => b.styleId !== "w04").map((b) => z(b, b.audience.toLowerCase())) }),
        /* @__PURE__ */ p("section", { className: "category-stories", "aria-label": "Shop by category", children: [["men-s-athletic-shorts-won-of-one", "Khaki"], ["women-s-cross-back-tank-won-of-one", "Black"]].map(([b, T]) => {
          let _ = ke.find((Le) => Le.id === b);
          if (!_) return null;
          let U = ol(_.audience.toLowerCase(), _.category), j = _.variants.find((Le) => Le.name === T) ?? _.variants[0];
          return /* @__PURE__ */ x("article", { className: "category-story", children: [
            /* @__PURE__ */ p(W, { className: "story-image", href: U, tabIndex: -1, "aria-hidden": "true", children: /* @__PURE__ */ p(hu, { src: j.image, alt: "" }) }),
            /* @__PURE__ */ x("div", { className: "story-caption", children: [
              /* @__PURE__ */ p("h2", { children: _.category }),
              /* @__PURE__ */ x(W, { href: U, children: [
                "Shop ",
                _.audience.toLowerCase(),
                "\u2019s ",
                _.category.toLowerCase()
              ] })
            ] })
          ] }, _.id);
        }) })
      ] });
    }
    function Et({ dept: b, category: T }) {
      let _ = Ys(b), U = Ks(b).filter((F) => !T || F.category === T), j = U.filter((F) => F.audience !== "Unisex"), Le = U.filter((F) => F.audience === "Unisex");
      return /* @__PURE__ */ x("section", { className: "collection", children: [
        /* @__PURE__ */ p(Qh, { children: T ? /* @__PURE__ */ x(be.Fragment, { children: [
          /* @__PURE__ */ p(W, { href: `/${b}`, children: ba(b) }),
          /* @__PURE__ */ p("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ p("span", { "aria-current": "page", children: T })
        ] }) : /* @__PURE__ */ p("span", { "aria-current": "page", children: ba(b) }) }),
        /* @__PURE__ */ x("div", { className: "collection-heading", children: [
          /* @__PURE__ */ p("h1", { children: T || ba(b) }),
          /* @__PURE__ */ p("p", { children: T === "Tanks" ? "1 style \xB7 2 logo options" : j.length && Le.length ? `${j.length} styles \xB7 ${Le.length} unisex` : `${U.length} ${U.length === 1 ? "style" : "styles"}` })
        ] }),
        /* @__PURE__ */ x("nav", { className: "categories", "aria-label": `${ba(b)} categories`, children: [
          /* @__PURE__ */ x(W, { href: `/${b}`, "aria-current": T ? void 0 : "page", children: [
            "All ",
            b
          ] }),
          _.map((F) => /* @__PURE__ */ p(W, { href: ol(b, F), "aria-current": F === T ? "page" : void 0, children: F }, F))
        ] }),
        /* @__PURE__ */ p("label", { className: "mobile-filter", children: /* @__PURE__ */ x("select", { "aria-label": `${ba(b)} category`, value: ol(b, T), onChange: (F) => {
          t.push(F.target.value, { scroll: !1 });
        }, children: [
          /* @__PURE__ */ x("option", { value: `/${b}`, children: [
            "All ",
            b
          ] }),
          _.map((F) => /* @__PURE__ */ p("option", { value: ol(b, F), children: F }, F))
        ] }) }),
        j.length > 0 && /* @__PURE__ */ p("div", { className: "products", children: j.filter((F) => F.styleId !== "w04").map((F) => z(F, b)) }),
        Le.length > 0 && /* @__PURE__ */ x("section", { className: `boxy-collection${j.length ? " has-preceding-styles" : ""}`, "aria-labelledby": "boxy-collection-title", children: [
          /* @__PURE__ */ x("div", { className: "boxy-collection-heading", children: [
            /* @__PURE__ */ x("div", { children: [
              /* @__PURE__ */ p("p", { className: "hero-eyebrow", children: "Unisex" }),
              /* @__PURE__ */ p("h2", { id: "boxy-collection-title", children: "Boxy tees" })
            ] }),
            /* @__PURE__ */ p("p", { children: "Two styles. Made for everyone." })
          ] }),
          /* @__PURE__ */ p("div", { className: "products boxy-products", children: Le.map((F) => z(F, b)) })
        ] })
      ] });
    }
    function Sa({ p: b, dept: T }) {
      let _ = `/${T}`, U = ol(T, b.category), j = B(b), Le = j.photos, F = (Ws(T) ? Ks(T) : ke).filter((Me) => Me.styleId !== b.styleId && Me.styleId !== "w04" && !(b.styleId === "w04" && Me.styleId === "w03")).slice(0, 4);
      return /* @__PURE__ */ x("section", { className: "product-page", children: [
        /* @__PURE__ */ x(Qh, { children: [
          /* @__PURE__ */ p(W, { href: _, children: ba(T) }),
          /* @__PURE__ */ p("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ p(W, { href: U, children: b.category })
        ] }),
        /* @__PURE__ */ x("div", { className: "product-layout product-layout--split", children: [
          /* @__PURE__ */ p("div", { className: `product-gallery${Le.length > 1 ? " has-many" : ""}`, role: "group", "aria-label": `${b.name}, ${j.name} photos`, children: Le.map((Me, ga) => /* @__PURE__ */ p("figure", { className: `product-photo${/^product/i.test(Me.label) ? " is-product" : ""}`, children: /* @__PURE__ */ p(hu, { src: Me.src, alt: Jh(b, j, Me.label), eager: ga < 2 }) }, Me.src)) }),
          /* @__PURE__ */ x("div", { className: "product-info", children: [
            /* @__PURE__ */ x("p", { className: "product-eyebrow", children: [
              /* @__PURE__ */ p(W, { href: _, children: ba(T) }),
              /* @__PURE__ */ p("span", { "aria-hidden": "true", children: " \xB7 " }),
              /* @__PURE__ */ p(W, { href: U, children: b.category })
            ] }),
            /* @__PURE__ */ p("h1", { className: "product-name", children: b.name.replace(/^won of one\s+/i, "") }),
            /* @__PURE__ */ p("p", { className: "detail-price", children: Wr(b.price) }),
            /* @__PURE__ */ x("p", { className: "chosen", children: [
              /* @__PURE__ */ p("span", { children: "Colour" }),
              " ",
              j.name
            ] }),
            R(b),
            /* @__PURE__ */ p(qh, { styleId: b.styleId, productName: b.name, options: e.filter((Me) => Me.colour.toLowerCase() === j.name.toLowerCase()) }, j.sku),
            /* @__PURE__ */ x("div", { className: "product-sections", children: [
              /* @__PURE__ */ x("details", { children: [
                /* @__PURE__ */ p("summary", { children: "Details" }),
                /* @__PURE__ */ x("ul", { children: [
                  /* @__PURE__ */ p("li", { children: b.categoryLabel }),
                  /* @__PURE__ */ x("li", { children: [
                    "Colour: ",
                    j.name
                  ] }),
                  /* @__PURE__ */ x("li", { children: [
                    "Style: ",
                    j.sku
                  ] }),
                  /* @__PURE__ */ p("li", { children: "Produced and shipped by our manufacturing partner." })
                ] })
              ] }),
              /* @__PURE__ */ x("details", { children: [
                /* @__PURE__ */ p("summary", { children: "Shipping & returns" }),
                /* @__PURE__ */ p("p", { children: "Shipping is calculated at checkout. Orders may ship from outside Canada, and delivery times shown at checkout are estimates." }),
                /* @__PURE__ */ x("p", { children: [
                  "If an item arrives faulty, damaged or wrong, email ",
                  /* @__PURE__ */ p("a", { href: "mailto:support@wonof1.com", children: "support@wonof1.com" }),
                  " within 14 days of delivery and we\u2019ll send a replacement or a refund. We don\u2019t accept change-of-mind returns, including the wrong size, so please check the size guide first."
                ] }),
                /* @__PURE__ */ p("p", { children: /* @__PURE__ */ p(W, { href: "/pages/terms", children: "Full terms" }) })
              ] })
            ] })
          ] })
        ] }),
        F.length > 0 && /* @__PURE__ */ x("section", { className: "related-products", "aria-labelledby": "related-title", children: [
          /* @__PURE__ */ p("h2", { id: "related-title", children: "You may also like" }),
          /* @__PURE__ */ p("div", { className: "products", children: F.map((Me) => z(Me, T)) })
        ] })
      ] });
    }
    let at;
    if (Ws(u)) at = Et({ dept: u, category: o[1] });
    else if (u === "product") {
      let b = ke.find((T) => T.id === o[2]);
      b && (at = Sa({ p: b, dept: o[1] }));
    } else u === "home" && (at = oe());
    return /* @__PURE__ */ x(be.Fragment, { children: [
      /* @__PURE__ */ p("a", { className: "skip", href: "#main", children: "Skip to content" }),
      u !== "home" && /* @__PURE__ */ p("div", { className: "strip" }),
      /* @__PURE__ */ x("div", { ref: c, onClickCapture: l, className: `site-navigation${u === "home" ? " home-navigation" : ""}${w ? " is-scrolled" : ""}`, onPointerLeave: () => {
        window.innerWidth > 650 && n(null);
      }, children: [
        /* @__PURE__ */ x("header", { className: "header", children: [
          /* @__PURE__ */ p("svg", { width: "0", height: "0", "aria-hidden": "true", style: { position: "absolute" }, children: /* @__PURE__ */ p("defs", { children: /* @__PURE__ */ x("filter", { id: "header-white-mark", colorInterpolationFilters: "sRGB", children: [
            /* @__PURE__ */ p("feColorMatrix", { type: "matrix", values: "0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.2126 -0.7152 -0.0722 0 1" }),
            /* @__PURE__ */ p("feComposite", { in2: "SourceGraphic", operator: "in" })
          ] }) }) }),
          /* @__PURE__ */ p("button", { className: "menu-button", "aria-expanded": L === "all", "aria-haspopup": "dialog", onClick: (b) => {
            m.current = b.currentTarget, n(L ? null : "all");
          }, children: "Menu" }),
          /* @__PURE__ */ p("nav", { className: "main-nav", "aria-label": "Shop", children: su.filter((b) => b !== "unisex").map((b) => /* @__PURE__ */ p(W, { href: `/${b}`, "aria-expanded": L === b, "aria-controls": "menu", onPointerEnter: (T) => {
            T.pointerType === "mouse" && (m.current = T.currentTarget, n(b));
          }, onFocus: (T) => {
            !y.current && window.innerWidth > 650 && (m.current = T.currentTarget, n(b));
          }, onKeyDown: (T) => {
            T.key === "ArrowDown" && (T.preventDefault(), m.current = T.currentTarget, n(b), requestAnimationFrame(() => d.current?.querySelector("a")?.focus()));
          }, onClick: () => n(null), children: ba(b) }, b)) }),
          /* @__PURE__ */ p(W, { className: "brand", href: "/#top", "aria-label": "WON OF ONE home", onPointerEnter: () => n(null), onClick: (b) => {
            b.defaultPrevented || b.metaKey || b.ctrlKey || b.shiftKey || b.altKey || (n(null), u === "home" ? (b.preventDefault(), window.scrollTo({ top: 0, behavior: Bt() })) : (b.preventDefault(), gh(() => t.push("/#top", { scroll: !1 }))));
          }, children: /* @__PURE__ */ p(hu, { src: jh.logo, alt: "WON OF ONE", eager: !0 }) }),
          /* @__PURE__ */ x("nav", { className: "edition-nav", onPointerEnter: () => n(null), children: [
            /* @__PURE__ */ p(W, { href: "/unisex", children: "Unisex" }),
            /* @__PURE__ */ p(Nh, {})
          ] })
        ] }),
        /* @__PURE__ */ p("div", { ref: d, id: "menu", className: "menu", hidden: !L || L === "all", onClick: () => n(null), children: (L === "all" ? su : L ? [L] : []).map((b) => /* @__PURE__ */ x("nav", { "aria-label": `${ba(b)} categories`, children: [
          L === "all" && /* @__PURE__ */ p("strong", { children: /* @__PURE__ */ p(W, { href: `/${b}`, children: ba(b) }) }),
          /* @__PURE__ */ x(W, { href: `/${b}`, children: [
            "Shop all ",
            b
          ] }),
          Ys(b).map((T) => /* @__PURE__ */ p(W, { href: ol(b, T), children: T }, T))
        ] }, b)) }),
        /* @__PURE__ */ p(xh, { open: L === "all", close: h, groups: su.map((b) => ({ label: ba(b), href: `/${b}`, links: Ys(b).map((T) => ({ label: T, href: ol(b, T) })) })) })
      ] }),
      /* @__PURE__ */ p("main", { id: "main", ref: k, tabIndex: -1, onClickCapture: l, children: at }),
      u === "home" && /* @__PURE__ */ p(Rh, {}),
      /* @__PURE__ */ x("footer", { className: "live-footer", children: [
        /* @__PURE__ */ p("span", { children: "WO1 \xB7 WON OF ONE" }),
        /* @__PURE__ */ x("nav", { "aria-label": "Legal", children: [
          /* @__PURE__ */ p("a", { href: "/pages/privacy", children: "Privacy" }),
          /* @__PURE__ */ p("a", { href: "/pages/terms", children: "Terms" })
        ] }),
        /* @__PURE__ */ x("span", { children: [
          "\xA9 ",
          (/* @__PURE__ */ new Date()).getFullYear()
        ] })
      ] })
    ] });
  }

  // shopify/runtime/client.tsx
  var ud = document.getElementById("wo1-storefront");
  function bL() {
    let [e, a] = (0, Ot.useState)(ud?.dataset.path || "/"), [t, l] = (0, Ot.useState)({ path: "", options: [] }), o = (0, Ot.useMemo)(() => ({ push(u, s) {
      let f = new URL(Kr(u), location.origin);
      history.pushState(null, "", f);
      let i = Yr(f);
      a(i), s?.scroll !== !1 && window.scrollTo({ top: 0, behavior: "instant" }), f.hash && requestAnimationFrame(() => document.getElementById(f.hash.slice(1))?.scrollIntoView());
    } }), []);
    return (0, Ot.useEffect)(() => {
      let u = () => a(Yr(new URL(location.href)));
      return u(), window.addEventListener("popstate", u), () => window.removeEventListener("popstate", u);
    }, []), (0, Ot.useEffect)(() => {
      let u = ke.find((f) => f.id === e.split("/")[3]);
      if (document.title = u ? `${u.name} | WON OF ONE` : `${e === "/" ? "WON OF ONE" : e.split("/")[1].replace(/^./, (f) => f.toUpperCase()) + " | WON OF ONE"}`, !u) return;
      let s = new AbortController();
      return fetch(`/products/${encodeURIComponent(u.id)}.js`, { signal: s.signal, headers: { Accept: "application/json" } }).then(async (f) => {
        if (!f.ok) return [];
        let i = await f.json(), r = i.options.map((n) => typeof n == "string" ? n : n.name), g = r.findIndex((n) => /^(color|colour)$/i.test(n)), L = r.findIndex((n) => /^size$/i.test(n));
        return g < 0 || L < 0 || window.Shopify?.currency?.active !== "CAD" ? [] : i.variants.filter((n) => n.available && n.price === u.price).map((n) => ({ colour: n.options[g], size: n.options[L], href: `/cart/${n.id}:1`, variantId: n.id }));
      }).then((f) => l({ path: e, options: f })).catch((f) => {
        f.name !== "AbortError" && l({ path: e, options: [] });
      }), () => s.abort();
    }, [e]), /* @__PURE__ */ p(dh, { path: e, router: o, children: /* @__PURE__ */ p(Gh, { children: /* @__PURE__ */ p(od, { buyOptions: t.path === e ? t.options : [] }) }) });
  }
  ud && (0, a1.hydrateRoot)(ud, /* @__PURE__ */ p(bL, {}));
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
lucide-react/dist/esm/icons/pause.mjs:
lucide-react/dist/esm/icons/play.mjs:
lucide-react/dist/esm/icons/x.mjs:
lucide-react/dist/esm/lucide-react.mjs:
  (**
   * @license lucide-react v1.53.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
