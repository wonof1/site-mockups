"use strict";
(() => {
  var i1 = Object.create;
  var dd = Object.defineProperty;
  var d1 = Object.getOwnPropertyDescriptor;
  var n1 = Object.getOwnPropertyNames;
  var c1 = Object.getPrototypeOf, p1 = Object.prototype.hasOwnProperty;
  var ya = (e, a) => () => {
    try {
      return a || e((a = { exports: {} }).exports, a), a.exports;
    } catch (t) {
      throw a = 0, t;
    }
  };
  var m1 = (e, a, t, l) => {
    if (a && typeof a == "object" || typeof a == "function")
      for (let o of n1(a))
        !p1.call(e, o) && o !== t && dd(e, o, { get: () => a[o], enumerable: !(l = d1(a, o)) || l.enumerable });
    return e;
  };
  var he = (e, a, t) => (t = e != null ? i1(c1(e)) : {}, m1(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    a || !e || !e.__esModule ? dd(t, "default", { value: e, enumerable: !0 }) : t,
    e
  ));

  // node_modules/react/cjs/react.production.js
  var Cd = ya((O) => {
    "use strict";
    var uf = /* @__PURE__ */ Symbol.for("react.transitional.element"), h1 = /* @__PURE__ */ Symbol.for("react.portal"), g1 = /* @__PURE__ */ Symbol.for("react.fragment"), L1 = /* @__PURE__ */ Symbol.for("react.strict_mode"), y1 = /* @__PURE__ */ Symbol.for("react.profiler"), x1 = /* @__PURE__ */ Symbol.for("react.consumer"), S1 = /* @__PURE__ */ Symbol.for("react.context"), C1 = /* @__PURE__ */ Symbol.for("react.forward_ref"), b1 = /* @__PURE__ */ Symbol.for("react.suspense"), w1 = /* @__PURE__ */ Symbol.for("react.memo"), hd = /* @__PURE__ */ Symbol.for("react.lazy"), v1 = /* @__PURE__ */ Symbol.for("react.activity"), nd = Symbol.iterator;
    function I1(e) {
      return e === null || typeof e != "object" ? null : (e = nd && e[nd] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var gd = {
      isMounted: function() {
        return !1;
      },
      enqueueForceUpdate: function() {
      },
      enqueueReplaceState: function() {
      },
      enqueueSetState: function() {
      }
    }, Ld = Object.assign, yd = {};
    function ol(e, a, t) {
      this.props = e, this.context = a, this.refs = yd, this.updater = t || gd;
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
    function xd() {
    }
    xd.prototype = ol.prototype;
    function sf(e, a, t) {
      this.props = e, this.context = a, this.refs = yd, this.updater = t || gd;
    }
    var ff = sf.prototype = new xd();
    ff.constructor = sf;
    Ld(ff, ol.prototype);
    ff.isPureReactComponent = !0;
    var cd = Array.isArray;
    function of() {
    }
    var J = { H: null, A: null, T: null, S: null }, Sd = Object.prototype.hasOwnProperty;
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
    function k1(e, a) {
      return rf(e.type, a, e.props);
    }
    function df(e) {
      return typeof e == "object" && e !== null && e.$$typeof === uf;
    }
    function A1(e) {
      var a = { "=": "=0", ":": "=2" };
      return "$" + e.replace(/[=:]/g, function(t) {
        return a[t];
      });
    }
    var pd = /\/+/g;
    function lf(e, a) {
      return typeof e == "object" && e !== null && e.key != null ? A1("" + e.key) : a.toString(36);
    }
    function M1(e) {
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
              case uf:
              case h1:
                s = !0;
                break;
              case hd:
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
        return o = o(e), s = l === "" ? "." + lf(e, 0) : l, cd(o) ? (t = "", s != null && (t = s.replace(pd, "$&/") + "/"), ll(o, a, t, "", function(d) {
          return d;
        })) : o != null && (df(o) && (o = k1(
          o,
          t + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(
            pd,
            "$&/"
          ) + "/") + s
        )), a.push(o)), 1;
      s = 0;
      var f = l === "" ? "." : l + ":";
      if (cd(e))
        for (var r = 0; r < e.length; r++)
          l = e[r], u = f + lf(l, r), s += ll(
            l,
            a,
            t,
            u,
            o
          );
      else if (r = I1(e), typeof r == "function")
        for (e = r.call(e), r = 0; !(l = e.next()).done; )
          l = l.value, u = f + lf(l, r++), s += ll(
            l,
            a,
            t,
            u,
            o
          );
      else if (u === "object") {
        if (typeof e.then == "function")
          return ll(
            M1(e),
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
    function xu(e, a, t) {
      if (e == null) return e;
      var l = [], o = 0;
      return ll(e, l, "", "", function(u) {
        return a.call(t, u, o++);
      }), l;
    }
    function T1(e) {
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
    var md = typeof reportError == "function" ? reportError : function(e) {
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
    }, B1 = {
      map: xu,
      forEach: function(e, a, t) {
        xu(
          e,
          function() {
            a.apply(this, arguments);
          },
          t
        );
      },
      count: function(e) {
        var a = 0;
        return xu(e, function() {
          a++;
        }), a;
      },
      toArray: function(e) {
        return xu(e, function(a) {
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
    O.Activity = v1;
    O.Children = B1;
    O.Component = ol;
    O.Fragment = g1;
    O.Profiler = y1;
    O.PureComponent = sf;
    O.StrictMode = L1;
    O.Suspense = b1;
    O.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = J;
    O.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function(e) {
        return J.H.useMemoCache(e);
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
      var l = Ld({}, e.props), o = e.key;
      if (a != null)
        for (u in a.key !== void 0 && (o = "" + a.key), a)
          !Sd.call(a, u) || u === "key" || u === "__self" || u === "__source" || u === "ref" && a.ref === void 0 || (l[u] = a[u]);
      var u = arguments.length - 2;
      if (u === 1) l.children = t;
      else if (1 < u) {
        for (var s = Array(u), f = 0; f < u; f++)
          s[f] = arguments[f + 2];
        l.children = s;
      }
      return rf(e.type, o, l);
    };
    O.createContext = function(e) {
      return e = {
        $$typeof: S1,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null
      }, e.Provider = e, e.Consumer = {
        $$typeof: x1,
        _context: e
      }, e;
    };
    O.createElement = function(e, a, t) {
      var l, o = {}, u = null;
      if (a != null)
        for (l in a.key !== void 0 && (u = "" + a.key), a)
          Sd.call(a, l) && l !== "key" && l !== "__self" && l !== "__source" && (o[l] = a[l]);
      var s = arguments.length - 2;
      if (s === 1) o.children = t;
      else if (1 < s) {
        for (var f = Array(s), r = 0; r < s; r++)
          f[r] = arguments[r + 2];
        o.children = f;
      }
      if (e && e.defaultProps)
        for (l in s = e.defaultProps, s)
          o[l] === void 0 && (o[l] = s[l]);
      return rf(e, u, o);
    };
    O.createRef = function() {
      return { current: null };
    };
    O.forwardRef = function(e) {
      return { $$typeof: C1, render: e };
    };
    O.isValidElement = df;
    O.lazy = function(e) {
      return {
        $$typeof: hd,
        _payload: { _status: -1, _result: e },
        _init: T1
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
      var a = J.T, t = {};
      J.T = t;
      try {
        var l = e(), o = J.S;
        o !== null && o(t, l), typeof l == "object" && l !== null && typeof l.then == "function" && l.then(of, md);
      } catch (u) {
        md(u);
      } finally {
        a !== null && t.types !== null && (a.types = t.types), J.T = a;
      }
    };
    O.unstable_useCacheRefresh = function() {
      return J.H.useCacheRefresh();
    };
    O.use = function(e) {
      return J.H.use(e);
    };
    O.useActionState = function(e, a, t) {
      return J.H.useActionState(e, a, t);
    };
    O.useCallback = function(e, a) {
      return J.H.useCallback(e, a);
    };
    O.useContext = function(e) {
      return J.H.useContext(e);
    };
    O.useDebugValue = function() {
    };
    O.useDeferredValue = function(e, a) {
      return J.H.useDeferredValue(e, a);
    };
    O.useEffect = function(e, a) {
      return J.H.useEffect(e, a);
    };
    O.useEffectEvent = function(e) {
      return J.H.useEffectEvent(e);
    };
    O.useId = function() {
      return J.H.useId();
    };
    O.useImperativeHandle = function(e, a, t) {
      return J.H.useImperativeHandle(e, a, t);
    };
    O.useInsertionEffect = function(e, a) {
      return J.H.useInsertionEffect(e, a);
    };
    O.useLayoutEffect = function(e, a) {
      return J.H.useLayoutEffect(e, a);
    };
    O.useMemo = function(e, a) {
      return J.H.useMemo(e, a);
    };
    O.useOptimistic = function(e, a) {
      return J.H.useOptimistic(e, a);
    };
    O.useReducer = function(e, a, t) {
      return J.H.useReducer(e, a, t);
    };
    O.useRef = function(e) {
      return J.H.useRef(e);
    };
    O.useState = function(e) {
      return J.H.useState(e);
    };
    O.useSyncExternalStore = function(e, a, t) {
      return J.H.useSyncExternalStore(
        e,
        a,
        t
      );
    };
    O.useTransition = function() {
      return J.H.useTransition();
    };
    O.version = "19.2.8";
  });

  // node_modules/react/index.js
  var de = ya((kL, bd) => {
    "use strict";
    bd.exports = Cd();
  });

  // node_modules/scheduler/cjs/scheduler.production.js
  var Rd = ya((le) => {
    "use strict";
    function mf(e, a) {
      var t = e.length;
      e.push(a);
      e: for (; 0 < t; ) {
        var l = t - 1 >>> 1, o = e[l];
        if (0 < Su(o, a))
          e[l] = a, e[t] = o, t = l;
        else break e;
      }
    }
    function xa(e) {
      return e.length === 0 ? null : e[0];
    }
    function bu(e) {
      if (e.length === 0) return null;
      var a = e[0], t = e.pop();
      if (t !== a) {
        e[0] = t;
        e: for (var l = 0, o = e.length, u = o >>> 1; l < u; ) {
          var s = 2 * (l + 1) - 1, f = e[s], r = s + 1, d = e[r];
          if (0 > Su(f, t))
            r < o && 0 > Su(d, f) ? (e[l] = d, e[r] = t, l = r) : (e[l] = f, e[s] = t, l = s);
          else if (r < o && 0 > Su(d, t))
            e[l] = d, e[r] = t, l = r;
          else break e;
        }
      }
      return a;
    }
    function Su(e, a) {
      var t = e.sortIndex - a.sortIndex;
      return t !== 0 ? t : e.id - a.id;
    }
    le.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function" ? (wd = performance, le.unstable_now = function() {
      return wd.now();
    }) : (nf = Date, vd = nf.now(), le.unstable_now = function() {
      return nf.now() - vd;
    });
    var wd, nf, vd, Ta = [], $a = [], D1 = 1, ea = null, Re = 3, hf = !1, oo = !1, uo = !1, gf = !1, Ad = typeof setTimeout == "function" ? setTimeout : null, Md = typeof clearTimeout == "function" ? clearTimeout : null, Id = typeof setImmediate < "u" ? setImmediate : null;
    function Cu(e) {
      for (var a = xa($a); a !== null; ) {
        if (a.callback === null) bu($a);
        else if (a.startTime <= e)
          bu($a), a.sortIndex = a.expirationTime, mf(Ta, a);
        else break;
        a = xa($a);
      }
    }
    function Lf(e) {
      if (uo = !1, Cu(e), !oo)
        if (xa(Ta) !== null)
          oo = !0, sl || (sl = !0, ul());
        else {
          var a = xa($a);
          a !== null && yf(Lf, a.startTime - e);
        }
    }
    var sl = !1, so = -1, Td = 5, Bd = -1;
    function Dd() {
      return gf ? !0 : !(le.unstable_now() - Bd < Td);
    }
    function cf() {
      if (gf = !1, sl) {
        var e = le.unstable_now();
        Bd = e;
        var a = !0;
        try {
          e: {
            oo = !1, uo && (uo = !1, Md(so), so = -1), hf = !0;
            var t = Re;
            try {
              a: {
                for (Cu(e), ea = xa(Ta); ea !== null && !(ea.expirationTime > e && Dd()); ) {
                  var l = ea.callback;
                  if (typeof l == "function") {
                    ea.callback = null, Re = ea.priorityLevel;
                    var o = l(
                      ea.expirationTime <= e
                    );
                    if (e = le.unstable_now(), typeof o == "function") {
                      ea.callback = o, Cu(e), a = !0;
                      break a;
                    }
                    ea === xa(Ta) && bu(Ta), Cu(e);
                  } else bu(Ta);
                  ea = xa(Ta);
                }
                if (ea !== null) a = !0;
                else {
                  var u = xa($a);
                  u !== null && yf(
                    Lf,
                    u.startTime - e
                  ), a = !1;
                }
              }
              break e;
            } finally {
              ea = null, Re = t, hf = !1;
            }
            a = void 0;
          }
        } finally {
          a ? ul() : sl = !1;
        }
      }
    }
    var ul;
    typeof Id == "function" ? ul = function() {
      Id(cf);
    } : typeof MessageChannel < "u" ? (pf = new MessageChannel(), kd = pf.port2, pf.port1.onmessage = cf, ul = function() {
      kd.postMessage(null);
    }) : ul = function() {
      Ad(cf, 0);
    };
    var pf, kd;
    function yf(e, a) {
      so = Ad(function() {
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
      ) : Td = 0 < e ? Math.floor(1e3 / e) : 5;
    };
    le.unstable_getCurrentPriorityLevel = function() {
      return Re;
    };
    le.unstable_next = function(e) {
      switch (Re) {
        case 1:
        case 2:
        case 3:
          var a = 3;
          break;
        default:
          a = Re;
      }
      var t = Re;
      Re = a;
      try {
        return e();
      } finally {
        Re = t;
      }
    };
    le.unstable_requestPaint = function() {
      gf = !0;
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
      var t = Re;
      Re = e;
      try {
        return a();
      } finally {
        Re = t;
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
        id: D1++,
        callback: a,
        priorityLevel: e,
        startTime: t,
        expirationTime: o,
        sortIndex: -1
      }, t > l ? (e.sortIndex = t, mf($a, e), xa(Ta) === null && e === xa($a) && (uo ? (Md(so), so = -1) : uo = !0, yf(Lf, t - l))) : (e.sortIndex = o, mf(Ta, e), oo || hf || (oo = !0, sl || (sl = !0, ul()))), e;
    };
    le.unstable_shouldYield = Dd;
    le.unstable_wrapCallback = function(e) {
      var a = Re;
      return function() {
        var t = Re;
        Re = a;
        try {
          return e.apply(this, arguments);
        } finally {
          Re = t;
        }
      };
    };
  });

  // node_modules/scheduler/index.js
  var Ed = ya((ML, Od) => {
    "use strict";
    Od.exports = Rd();
  });

  // node_modules/react-dom/cjs/react-dom.production.js
  var Ud = ya((He) => {
    "use strict";
    var R1 = de();
    function Hd(e) {
      var a = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++)
          a += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function et() {
    }
    var Ee = {
      d: {
        f: et,
        r: function() {
          throw Error(Hd(522));
        },
        D: et,
        C: et,
        L: et,
        m: et,
        X: et,
        S: et,
        M: et
      },
      p: 0,
      findDOMNode: null
    }, O1 = /* @__PURE__ */ Symbol.for("react.portal");
    function E1(e, a, t) {
      var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: O1,
        key: l == null ? null : "" + l,
        children: e,
        containerInfo: a,
        implementation: t
      };
    }
    var fo = R1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function wu(e, a) {
      if (e === "font") return "";
      if (typeof a == "string")
        return a === "use-credentials" ? a : "";
    }
    He.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Ee;
    He.createPortal = function(e, a) {
      var t = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!a || a.nodeType !== 1 && a.nodeType !== 9 && a.nodeType !== 11)
        throw Error(Hd(299));
      return E1(e, a, null, t);
    };
    He.flushSync = function(e) {
      var a = fo.T, t = Ee.p;
      try {
        if (fo.T = null, Ee.p = 2, e) return e();
      } finally {
        fo.T = a, Ee.p = t, Ee.d.f();
      }
    };
    He.preconnect = function(e, a) {
      typeof e == "string" && (a ? (a = a.crossOrigin, a = typeof a == "string" ? a === "use-credentials" ? a : "" : void 0) : a = null, Ee.d.C(e, a));
    };
    He.prefetchDNS = function(e) {
      typeof e == "string" && Ee.d.D(e);
    };
    He.preinit = function(e, a) {
      if (typeof e == "string" && a && typeof a.as == "string") {
        var t = a.as, l = wu(t, a.crossOrigin), o = typeof a.integrity == "string" ? a.integrity : void 0, u = typeof a.fetchPriority == "string" ? a.fetchPriority : void 0;
        t === "style" ? Ee.d.S(
          e,
          typeof a.precedence == "string" ? a.precedence : void 0,
          {
            crossOrigin: l,
            integrity: o,
            fetchPriority: u
          }
        ) : t === "script" && Ee.d.X(e, {
          crossOrigin: l,
          integrity: o,
          fetchPriority: u,
          nonce: typeof a.nonce == "string" ? a.nonce : void 0
        });
      }
    };
    He.preinitModule = function(e, a) {
      if (typeof e == "string")
        if (typeof a == "object" && a !== null) {
          if (a.as == null || a.as === "script") {
            var t = wu(
              a.as,
              a.crossOrigin
            );
            Ee.d.M(e, {
              crossOrigin: t,
              integrity: typeof a.integrity == "string" ? a.integrity : void 0,
              nonce: typeof a.nonce == "string" ? a.nonce : void 0
            });
          }
        } else a == null && Ee.d.M(e);
    };
    He.preload = function(e, a) {
      if (typeof e == "string" && typeof a == "object" && a !== null && typeof a.as == "string") {
        var t = a.as, l = wu(t, a.crossOrigin);
        Ee.d.L(e, t, {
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
    He.preloadModule = function(e, a) {
      if (typeof e == "string")
        if (a) {
          var t = wu(a.as, a.crossOrigin);
          Ee.d.m(e, {
            as: typeof a.as == "string" && a.as !== "script" ? a.as : void 0,
            crossOrigin: t,
            integrity: typeof a.integrity == "string" ? a.integrity : void 0
          });
        } else Ee.d.m(e);
    };
    He.requestFormReset = function(e) {
      Ee.d.r(e);
    };
    He.unstable_batchedUpdates = function(e, a) {
      return e(a);
    };
    He.useFormState = function(e, a, t) {
      return fo.H.useFormState(e, a, t);
    };
    He.useFormStatus = function() {
      return fo.H.useHostTransitionStatus();
    };
    He.version = "19.2.8";
  });

  // node_modules/react-dom/index.js
  var Nd = ya((BL, zd) => {
    "use strict";
    function qd() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(qd);
        } catch (e) {
          console.error(e);
        }
    }
    qd(), zd.exports = Ud();
  });

  // node_modules/react-dom/cjs/react-dom-client.production.js
  var Jm = ya((js) => {
    "use strict";
    var Le = Ed(), cc = de(), H1 = Nd();
    function b(e) {
      var a = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++)
          a += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function pc(e) {
      return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
    }
    function jo(e) {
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
    function mc(e) {
      if (e.tag === 13) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function hc(e) {
      if (e.tag === 31) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function Pd(e) {
      if (jo(e) !== e)
        throw Error(b(188));
    }
    function U1(e) {
      var a = e.alternate;
      if (!a) {
        if (a = jo(e), a === null) throw Error(b(188));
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
            if (u === t) return Pd(o), e;
            if (u === l) return Pd(o), a;
            u = u.sibling;
          }
          throw Error(b(188));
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
            if (!s) throw Error(b(189));
          }
        }
        if (t.alternate !== l) throw Error(b(190));
      }
      if (t.tag !== 3) throw Error(b(188));
      return t.stateNode.current === t ? e : a;
    }
    function gc(e) {
      var a = e.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return e;
      for (e = e.child; e !== null; ) {
        if (a = gc(e), a !== null) return a;
        e = e.sibling;
      }
      return null;
    }
    var ae = Object.assign, q1 = /* @__PURE__ */ Symbol.for("react.element"), vu = /* @__PURE__ */ Symbol.for("react.transitional.element"), go = /* @__PURE__ */ Symbol.for("react.portal"), cl = /* @__PURE__ */ Symbol.for("react.fragment"), Lc = /* @__PURE__ */ Symbol.for("react.strict_mode"), Jf = /* @__PURE__ */ Symbol.for("react.profiler"), yc = /* @__PURE__ */ Symbol.for("react.consumer"), qa = /* @__PURE__ */ Symbol.for("react.context"), Kr = /* @__PURE__ */ Symbol.for("react.forward_ref"), $f = /* @__PURE__ */ Symbol.for("react.suspense"), er = /* @__PURE__ */ Symbol.for("react.suspense_list"), jr = /* @__PURE__ */ Symbol.for("react.memo"), at = /* @__PURE__ */ Symbol.for("react.lazy"), ar = /* @__PURE__ */ Symbol.for("react.activity"), z1 = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), Fd = Symbol.iterator;
    function ro(e) {
      return e === null || typeof e != "object" ? null : (e = Fd && e[Fd] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var N1 = /* @__PURE__ */ Symbol.for("react.client.reference");
    function tr(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === N1 ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case cl:
          return "Fragment";
        case Jf:
          return "Profiler";
        case Lc:
          return "StrictMode";
        case $f:
          return "Suspense";
        case er:
          return "SuspenseList";
        case ar:
          return "Activity";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case go:
            return "Portal";
          case qa:
            return e.displayName || "Context";
          case yc:
            return (e._context.displayName || "Context") + ".Consumer";
          case Kr:
            var a = e.render;
            return e = e.displayName, e || (e = a.displayName || a.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case jr:
            return a = e.displayName || null, a !== null ? a : tr(e.type) || "Memo";
          case at:
            a = e._payload, e = e._init;
            try {
              return tr(e(a));
            } catch {
            }
        }
      return null;
    }
    var Lo = Array.isArray, B = cc.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, _ = H1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, zt = {
      pending: !1,
      data: null,
      method: null,
      action: null
    }, lr = [], pl = -1;
    function va(e) {
      return { current: e };
    }
    function we(e) {
      0 > pl || (e.current = lr[pl], lr[pl] = null, pl--);
    }
    function Z(e, a) {
      pl++, lr[pl] = e.current, e.current = a;
    }
    var wa = va(null), Eo = va(null), ct = va(null), ls = va(null);
    function os(e, a) {
      switch (Z(ct, a), Z(Eo, e), Z(wa, null), a.nodeType) {
        case 9:
        case 11:
          e = (e = a.documentElement) && (e = e.namespaceURI) ? Yn(e) : 0;
          break;
        default:
          if (e = a.tagName, a = a.namespaceURI)
            a = Yn(a), e = zm(a, e);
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
      we(wa), Z(wa, e);
    }
    function Dl() {
      we(wa), we(Eo), we(ct);
    }
    function or(e) {
      e.memoizedState !== null && Z(ls, e);
      var a = wa.current, t = zm(a, e.type);
      a !== t && (Z(Eo, e), Z(wa, t));
    }
    function us(e) {
      Eo.current === e && (we(wa), we(Eo)), ls.current === e && (we(ls), Vo._currentValue = zt);
    }
    var xf, Gd;
    function Et(e) {
      if (xf === void 0)
        try {
          throw Error();
        } catch (t) {
          var a = t.stack.trim().match(/\n( *(at )?)/);
          xf = a && a[1] || "", Gd = -1 < t.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < t.stack.indexOf("@") ? "@unknown:0:0" : "";
        }
      return `
` + xf + e + Gd;
    }
    var Sf = !1;
    function Cf(e, a) {
      if (!e || Sf) return "";
      Sf = !0;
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
                  } catch (m) {
                    var i = m;
                  }
                  Reflect.construct(e, [], L);
                } else {
                  try {
                    L.call();
                  } catch (m) {
                    i = m;
                  }
                  e.call(L.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (m) {
                  i = m;
                }
                (L = e()) && typeof L.catch == "function" && L.catch(function() {
                });
              }
            } catch (m) {
              if (m && i && typeof m.stack == "string")
                return [m.stack, i.stack];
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
          var r = s.split(`
`), d = f.split(`
`);
          for (o = l = 0; l < r.length && !r[l].includes("DetermineComponentFrameRoot"); )
            l++;
          for (; o < d.length && !d[o].includes(
            "DetermineComponentFrameRoot"
          ); )
            o++;
          if (l === r.length || o === d.length)
            for (l = r.length - 1, o = d.length - 1; 1 <= l && 0 <= o && r[l] !== d[o]; )
              o--;
          for (; 1 <= l && 0 <= o; l--, o--)
            if (r[l] !== d[o]) {
              if (l !== 1 || o !== 1)
                do
                  if (l--, o--, 0 > o || r[l] !== d[o]) {
                    var h = `
` + r[l].replace(" at new ", " at ");
                    return e.displayName && h.includes("<anonymous>") && (h = h.replace("<anonymous>", e.displayName)), h;
                  }
                while (1 <= l && 0 <= o);
              break;
            }
        }
      } finally {
        Sf = !1, Error.prepareStackTrace = t;
      }
      return (t = e ? e.displayName || e.name : "") ? Et(t) : "";
    }
    function P1(e, a) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return Et(e.type);
        case 16:
          return Et("Lazy");
        case 13:
          return e.child !== a && a !== null ? Et("Suspense Fallback") : Et("Suspense");
        case 19:
          return Et("SuspenseList");
        case 0:
        case 15:
          return Cf(e.type, !1);
        case 11:
          return Cf(e.type.render, !1);
        case 1:
          return Cf(e.type, !0);
        case 31:
          return Et("Activity");
        default:
          return "";
      }
    }
    function _d(e) {
      try {
        var a = "", t = null;
        do
          a += P1(e, t), t = e, e = e.return;
        while (e);
        return a;
      } catch (l) {
        return `
Error generating stack: ` + l.message + `
` + l.stack;
      }
    }
    var ur = Object.prototype.hasOwnProperty, Yr = Le.unstable_scheduleCallback, bf = Le.unstable_cancelCallback, F1 = Le.unstable_shouldYield, G1 = Le.unstable_requestPaint, je = Le.unstable_now, _1 = Le.unstable_getCurrentPriorityLevel, xc = Le.unstable_ImmediatePriority, Sc = Le.unstable_UserBlockingPriority, ss = Le.unstable_NormalPriority, X1 = Le.unstable_LowPriority, Cc = Le.unstable_IdlePriority, V1 = Le.log, W1 = Le.unstable_setDisableYieldValue, Yo = null, Ye = null;
    function ft(e) {
      if (typeof V1 == "function" && W1(e), Ye && typeof Ye.setStrictMode == "function")
        try {
          Ye.setStrictMode(Yo, e);
        } catch {
        }
    }
    var Ze = Math.clz32 ? Math.clz32 : Y1, K1 = Math.log, j1 = Math.LN2;
    function Y1(e) {
      return e >>>= 0, e === 0 ? 32 : 31 - (K1(e) / j1 | 0) | 0;
    }
    var Iu = 256, ku = 262144, Au = 4194304;
    function Ht(e) {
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
    function Rs(e, a, t) {
      var l = e.pendingLanes;
      if (l === 0) return 0;
      var o = 0, u = e.suspendedLanes, s = e.pingedLanes;
      e = e.warmLanes;
      var f = l & 134217727;
      return f !== 0 ? (l = f & ~u, l !== 0 ? o = Ht(l) : (s &= f, s !== 0 ? o = Ht(s) : t || (t = f & ~e, t !== 0 && (o = Ht(t))))) : (f = l & ~u, f !== 0 ? o = Ht(f) : s !== 0 ? o = Ht(s) : t || (t = l & ~e, t !== 0 && (o = Ht(t)))), o === 0 ? 0 : a !== 0 && a !== o && (a & u) === 0 && (u = o & -o, t = a & -a, u >= t || u === 32 && (t & 4194048) !== 0) ? a : o;
    }
    function Zo(e, a) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & a) === 0;
    }
    function Z1(e, a) {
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
      var e = Au;
      return Au <<= 1, (Au & 62914560) === 0 && (Au = 4194304), e;
    }
    function wf(e) {
      for (var a = [], t = 0; 31 > t; t++) a.push(e);
      return a;
    }
    function Qo(e, a) {
      e.pendingLanes |= a, a !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
    }
    function Q1(e, a, t, l, o, u) {
      var s = e.pendingLanes;
      e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= t, e.entangledLanes &= t, e.errorRecoveryDisabledLanes &= t, e.shellSuspendCounter = 0;
      var f = e.entanglements, r = e.expirationTimes, d = e.hiddenUpdates;
      for (t = s & ~t; 0 < t; ) {
        var h = 31 - Ze(t), L = 1 << h;
        f[h] = 0, r[h] = -1;
        var i = d[h];
        if (i !== null)
          for (d[h] = null, h = 0; h < i.length; h++) {
            var m = i[h];
            m !== null && (m.lane &= -536870913);
          }
        t &= ~L;
      }
      l !== 0 && wc(e, l, 0), u !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(s & ~a));
    }
    function wc(e, a, t) {
      e.pendingLanes |= a, e.suspendedLanes &= ~a;
      var l = 31 - Ze(a);
      e.entangledLanes |= a, e.entanglements[l] = e.entanglements[l] | 1073741824 | t & 261930;
    }
    function vc(e, a) {
      var t = e.entangledLanes |= a;
      for (e = e.entanglements; t; ) {
        var l = 31 - Ze(t), o = 1 << l;
        o & a | e[l] & a && (e[l] |= a), t &= ~o;
      }
    }
    function Ic(e, a) {
      var t = a & -a;
      return t = (t & 42) !== 0 ? 1 : Zr(t), (t & (e.suspendedLanes | a)) !== 0 ? 0 : t;
    }
    function Zr(e) {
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
    function Qr(e) {
      return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
    }
    function kc() {
      var e = _.p;
      return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Ym(e.type));
    }
    function Xd(e, a) {
      var t = _.p;
      try {
        return _.p = e, a();
      } finally {
        _.p = t;
      }
    }
    var It = Math.random().toString(36).slice(2), Ie = "__reactFiber$" + It, Ge = "__reactProps$" + It, Gl = "__reactContainer$" + It, sr = "__reactEvents$" + It, J1 = "__reactListeners$" + It, $1 = "__reactHandles$" + It, Vd = "__reactResources$" + It, Jo = "__reactMarker$" + It;
    function Jr(e) {
      delete e[Ie], delete e[Ge], delete e[sr], delete e[J1], delete e[$1];
    }
    function ml(e) {
      var a = e[Ie];
      if (a) return a;
      for (var t = e.parentNode; t; ) {
        if (a = t[Gl] || t[Ie]) {
          if (t = a.alternate, a.child !== null || t !== null && t.child !== null)
            for (e = ec(e); e !== null; ) {
              if (t = e[Ie]) return t;
              e = ec(e);
            }
          return a;
        }
        e = t, t = e.parentNode;
      }
      return null;
    }
    function _l(e) {
      if (e = e[Ie] || e[Gl]) {
        var a = e.tag;
        if (a === 5 || a === 6 || a === 13 || a === 31 || a === 26 || a === 27 || a === 3)
          return e;
      }
      return null;
    }
    function yo(e) {
      var a = e.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return e.stateNode;
      throw Error(b(33));
    }
    function vl(e) {
      var a = e[Vd];
      return a || (a = e[Vd] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), a;
    }
    function be(e) {
      e[Jo] = !0;
    }
    var Ac = /* @__PURE__ */ new Set(), Mc = {};
    function jt(e, a) {
      Rl(e, a), Rl(e + "Capture", a);
    }
    function Rl(e, a) {
      for (Mc[e] = a, e = 0; e < a.length; e++)
        Ac.add(a[e]);
    }
    var e0 = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), Wd = {}, Kd = {};
    function a0(e) {
      return ur.call(Kd, e) ? !0 : ur.call(Wd, e) ? !1 : e0.test(e) ? Kd[e] = !0 : (Wd[e] = !0, !1);
    }
    function Gu(e, a, t) {
      if (a0(a))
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
    function Mu(e, a, t) {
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
    function Ba(e, a, t, l) {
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
    function ta(e) {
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
    function Tc(e) {
      var a = e.type;
      return (e = e.nodeName) && e.toLowerCase() === "input" && (a === "checkbox" || a === "radio");
    }
    function t0(e, a, t) {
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
    function fr(e) {
      if (!e._valueTracker) {
        var a = Tc(e) ? "checked" : "value";
        e._valueTracker = t0(
          e,
          a,
          "" + e[a]
        );
      }
    }
    function Bc(e) {
      if (!e) return !1;
      var a = e._valueTracker;
      if (!a) return !0;
      var t = a.getValue(), l = "";
      return e && (l = Tc(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== t ? (a.setValue(e), !0) : !1;
    }
    function fs(e) {
      if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var l0 = /[\n"\\]/g;
    function ua(e) {
      return e.replace(
        l0,
        function(a) {
          return "\\" + a.charCodeAt(0).toString(16) + " ";
        }
      );
    }
    function rr(e, a, t, l, o, u, s, f) {
      e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), a != null ? s === "number" ? (a === 0 && e.value === "" || e.value != a) && (e.value = "" + ta(a)) : e.value !== "" + ta(a) && (e.value = "" + ta(a)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), a != null ? ir(e, s, ta(a)) : t != null ? ir(e, s, ta(t)) : l != null && e.removeAttribute("value"), o == null && u != null && (e.defaultChecked = !!u), o != null && (e.checked = o && typeof o != "function" && typeof o != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.name = "" + ta(f) : e.removeAttribute("name");
    }
    function Dc(e, a, t, l, o, u, s, f) {
      if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), a != null || t != null) {
        if (!(u !== "submit" && u !== "reset" || a != null)) {
          fr(e);
          return;
        }
        t = t != null ? "" + ta(t) : "", a = a != null ? "" + ta(a) : t, f || a === e.value || (e.value = a), e.defaultValue = a;
      }
      l = l ?? o, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = f ? e.checked : !!l, e.defaultChecked = !!l, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), fr(e);
    }
    function ir(e, a, t) {
      a === "number" && fs(e.ownerDocument) === e || e.defaultValue === "" + t || (e.defaultValue = "" + t);
    }
    function Il(e, a, t, l) {
      if (e = e.options, a) {
        a = {};
        for (var o = 0; o < t.length; o++)
          a["$" + t[o]] = !0;
        for (t = 0; t < e.length; t++)
          o = a.hasOwnProperty("$" + e[t].value), e[t].selected !== o && (e[t].selected = o), o && l && (e[t].defaultSelected = !0);
      } else {
        for (t = "" + ta(t), a = null, o = 0; o < e.length; o++) {
          if (e[o].value === t) {
            e[o].selected = !0, l && (e[o].defaultSelected = !0);
            return;
          }
          a !== null || e[o].disabled || (a = e[o]);
        }
        a !== null && (a.selected = !0);
      }
    }
    function Rc(e, a, t) {
      if (a != null && (a = "" + ta(a), a !== e.value && (e.value = a), t == null)) {
        e.defaultValue !== a && (e.defaultValue = a);
        return;
      }
      e.defaultValue = t != null ? "" + ta(t) : "";
    }
    function Oc(e, a, t, l) {
      if (a == null) {
        if (l != null) {
          if (t != null) throw Error(b(92));
          if (Lo(l)) {
            if (1 < l.length) throw Error(b(93));
            l = l[0];
          }
          t = l;
        }
        t == null && (t = ""), a = t;
      }
      t = ta(a), e.defaultValue = t, l = e.textContent, l === t && l !== "" && l !== null && (e.value = l), fr(e);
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
    var o0 = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " "
      )
    );
    function jd(e, a, t) {
      var l = a.indexOf("--") === 0;
      t == null || typeof t == "boolean" || t === "" ? l ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "" : l ? e.setProperty(a, t) : typeof t != "number" || t === 0 || o0.has(a) ? a === "float" ? e.cssFloat = t : e[a] = ("" + t).trim() : e[a] = t + "px";
    }
    function Ec(e, a, t) {
      if (a != null && typeof a != "object")
        throw Error(b(62));
      if (e = e.style, t != null) {
        for (var l in t)
          !t.hasOwnProperty(l) || a != null && a.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
        for (var o in a)
          l = a[o], a.hasOwnProperty(o) && t[o] !== l && jd(e, o, l);
      } else
        for (var u in a)
          a.hasOwnProperty(u) && jd(e, u, a[u]);
    }
    function $r(e) {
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
    var u0 = /* @__PURE__ */ new Map([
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
    ]), s0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function _u(e) {
      return s0.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
    }
    function za() {
    }
    var dr = null;
    function ei(e) {
      return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
    }
    var hl = null, kl = null;
    function Yd(e) {
      var a = _l(e);
      if (a && (e = a.stateNode)) {
        var t = e[Ge] || null;
        e: switch (e = a.stateNode, a.type) {
          case "input":
            if (rr(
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
                'input[name="' + ua(
                  "" + a
                ) + '"][type="radio"]'
              ), a = 0; a < t.length; a++) {
                var l = t[a];
                if (l !== e && l.form === e.form) {
                  var o = l[Ge] || null;
                  if (!o) throw Error(b(90));
                  rr(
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
                l = t[a], l.form === e.form && Bc(l);
            }
            break e;
          case "textarea":
            Rc(e, t.value, t.defaultValue);
            break e;
          case "select":
            a = t.value, a != null && Il(e, !!t.multiple, a, !1);
        }
      }
    }
    var vf = !1;
    function Hc(e, a, t) {
      if (vf) return e(a, t);
      vf = !0;
      try {
        var l = e(a);
        return l;
      } finally {
        if (vf = !1, (hl !== null || kl !== null) && (Xs(), hl && (a = hl, e = kl, kl = hl = null, Yd(a), e)))
          for (a = 0; a < e.length; a++) Yd(e[a]);
      }
    }
    function Ho(e, a) {
      var t = e.stateNode;
      if (t === null) return null;
      var l = t[Ge] || null;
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
          b(231, a, typeof t)
        );
      return t;
    }
    var _a = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), nr = !1;
    if (_a)
      try {
        fl = {}, Object.defineProperty(fl, "passive", {
          get: function() {
            nr = !0;
          }
        }), window.addEventListener("test", fl, fl), window.removeEventListener("test", fl, fl);
      } catch {
        nr = !1;
      }
    var fl, rt = null, ai = null, Xu = null;
    function Uc() {
      if (Xu) return Xu;
      var e, a = ai, t = a.length, l, o = "value" in rt ? rt.value : rt.textContent, u = o.length;
      for (e = 0; e < t && a[e] === o[e]; e++) ;
      var s = t - e;
      for (l = 1; l <= s && a[t - l] === o[u - l]; l++) ;
      return Xu = o.slice(e, 1 < l ? 1 - l : void 0);
    }
    function Vu(e) {
      var a = e.keyCode;
      return "charCode" in e ? (e = e.charCode, e === 0 && a === 13 && (e = 13)) : e = a, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
    }
    function Tu() {
      return !0;
    }
    function Zd() {
      return !1;
    }
    function _e(e) {
      function a(t, l, o, u, s) {
        this._reactName = t, this._targetInst = o, this.type = l, this.nativeEvent = u, this.target = s, this.currentTarget = null;
        for (var f in e)
          e.hasOwnProperty(f) && (t = e[f], this[f] = t ? t(u) : u[f]);
        return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Tu : Zd, this.isPropagationStopped = Zd, this;
      }
      return ae(a.prototype, {
        preventDefault: function() {
          this.defaultPrevented = !0;
          var t = this.nativeEvent;
          t && (t.preventDefault ? t.preventDefault() : typeof t.returnValue != "unknown" && (t.returnValue = !1), this.isDefaultPrevented = Tu);
        },
        stopPropagation: function() {
          var t = this.nativeEvent;
          t && (t.stopPropagation ? t.stopPropagation() : typeof t.cancelBubble != "unknown" && (t.cancelBubble = !0), this.isPropagationStopped = Tu);
        },
        persist: function() {
        },
        isPersistent: Tu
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
    }, Os = _e(Yt), $o = ae({}, Yt, { view: 0, detail: 0 }), f0 = _e($o), If, kf, io, Es = ae({}, $o, {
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
      getModifierState: ti,
      button: 0,
      buttons: 0,
      relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
      },
      movementX: function(e) {
        return "movementX" in e ? e.movementX : (e !== io && (io && e.type === "mousemove" ? (If = e.screenX - io.screenX, kf = e.screenY - io.screenY) : kf = If = 0, io = e), If);
      },
      movementY: function(e) {
        return "movementY" in e ? e.movementY : kf;
      }
    }), Qd = _e(Es), r0 = ae({}, Es, { dataTransfer: 0 }), i0 = _e(r0), d0 = ae({}, $o, { relatedTarget: 0 }), Af = _e(d0), n0 = ae({}, Yt, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), c0 = _e(n0), p0 = ae({}, Yt, {
      clipboardData: function(e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      }
    }), m0 = _e(p0), h0 = ae({}, Yt, { data: 0 }), Jd = _e(h0), g0 = {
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
    }, L0 = {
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
    }, y0 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    };
    function x0(e) {
      var a = this.nativeEvent;
      return a.getModifierState ? a.getModifierState(e) : (e = y0[e]) ? !!a[e] : !1;
    }
    function ti() {
      return x0;
    }
    var S0 = ae({}, $o, {
      key: function(e) {
        if (e.key) {
          var a = g0[e.key] || e.key;
          if (a !== "Unidentified") return a;
        }
        return e.type === "keypress" ? (e = Vu(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? L0[e.keyCode] || "Unidentified" : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: ti,
      charCode: function(e) {
        return e.type === "keypress" ? Vu(e) : 0;
      },
      keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function(e) {
        return e.type === "keypress" ? Vu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      }
    }), C0 = _e(S0), b0 = ae({}, Es, {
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
    }), $d = _e(b0), w0 = ae({}, $o, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: ti
    }), v0 = _e(w0), I0 = ae({}, Yt, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), k0 = _e(I0), A0 = ae({}, Es, {
      deltaX: function(e) {
        return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
      },
      deltaY: function(e) {
        return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
      },
      deltaZ: 0,
      deltaMode: 0
    }), M0 = _e(A0), T0 = ae({}, Yt, {
      newState: 0,
      oldState: 0
    }), B0 = _e(T0), D0 = [9, 13, 27, 32], li = _a && "CompositionEvent" in window, Co = null;
    _a && "documentMode" in document && (Co = document.documentMode);
    var R0 = _a && "TextEvent" in window && !Co, qc = _a && (!li || Co && 8 < Co && 11 >= Co), en = " ", an = !1;
    function zc(e, a) {
      switch (e) {
        case "keyup":
          return D0.indexOf(a.keyCode) !== -1;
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
    function Nc(e) {
      return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
    }
    var gl = !1;
    function O0(e, a) {
      switch (e) {
        case "compositionend":
          return Nc(a);
        case "keypress":
          return a.which !== 32 ? null : (an = !0, en);
        case "textInput":
          return e = a.data, e === en && an ? null : e;
        default:
          return null;
      }
    }
    function E0(e, a) {
      if (gl)
        return e === "compositionend" || !li && zc(e, a) ? (e = Uc(), Xu = ai = rt = null, gl = !1, e) : null;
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
          return qc && a.locale !== "ko" ? null : a.data;
        default:
          return null;
      }
    }
    var H0 = {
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
    function tn(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a === "input" ? !!H0[e.type] : a === "textarea";
    }
    function Pc(e, a, t, l) {
      hl ? kl ? kl.push(l) : kl = [l] : hl = l, a = Is(a, "onChange"), 0 < a.length && (t = new Os(
        "onChange",
        "change",
        null,
        t,
        l
      ), e.push({ event: t, listeners: a }));
    }
    var bo = null, Uo = null;
    function U0(e) {
      Hm(e, 0);
    }
    function Hs(e) {
      var a = yo(e);
      if (Bc(a)) return e;
    }
    function ln(e, a) {
      if (e === "change") return a;
    }
    var Fc = !1;
    _a && (_a ? (Du = "oninput" in document, Du || (Mf = document.createElement("div"), Mf.setAttribute("oninput", "return;"), Du = typeof Mf.oninput == "function"), Bu = Du) : Bu = !1, Fc = Bu && (!document.documentMode || 9 < document.documentMode));
    var Bu, Du, Mf;
    function on() {
      bo && (bo.detachEvent("onpropertychange", Gc), Uo = bo = null);
    }
    function Gc(e) {
      if (e.propertyName === "value" && Hs(Uo)) {
        var a = [];
        Pc(
          a,
          Uo,
          e,
          ei(e)
        ), Hc(U0, a);
      }
    }
    function q0(e, a, t) {
      e === "focusin" ? (on(), bo = a, Uo = t, bo.attachEvent("onpropertychange", Gc)) : e === "focusout" && on();
    }
    function z0(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Hs(Uo);
    }
    function N0(e, a) {
      if (e === "click") return Hs(a);
    }
    function P0(e, a) {
      if (e === "input" || e === "change")
        return Hs(a);
    }
    function F0(e, a) {
      return e === a && (e !== 0 || 1 / e === 1 / a) || e !== e && a !== a;
    }
    var Je = typeof Object.is == "function" ? Object.is : F0;
    function qo(e, a) {
      if (Je(e, a)) return !0;
      if (typeof e != "object" || e === null || typeof a != "object" || a === null)
        return !1;
      var t = Object.keys(e), l = Object.keys(a);
      if (t.length !== l.length) return !1;
      for (l = 0; l < t.length; l++) {
        var o = t[l];
        if (!ur.call(a, o) || !Je(e[o], a[o]))
          return !1;
      }
      return !0;
    }
    function un(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function sn(e, a) {
      var t = un(e);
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
        t = un(t);
      }
    }
    function _c(e, a) {
      return e && a ? e === a ? !0 : e && e.nodeType === 3 ? !1 : a && a.nodeType === 3 ? _c(e, a.parentNode) : "contains" in e ? e.contains(a) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(a) & 16) : !1 : !1;
    }
    function Xc(e) {
      e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
      for (var a = fs(e.document); a instanceof e.HTMLIFrameElement; ) {
        try {
          var t = typeof a.contentWindow.location.href == "string";
        } catch {
          t = !1;
        }
        if (t) e = a.contentWindow;
        else break;
        a = fs(e.document);
      }
      return a;
    }
    function oi(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a && (a === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || a === "textarea" || e.contentEditable === "true");
    }
    var G0 = _a && "documentMode" in document && 11 >= document.documentMode, Ll = null, cr = null, wo = null, pr = !1;
    function fn(e, a, t) {
      var l = t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
      pr || Ll == null || Ll !== fs(l) || (l = Ll, "selectionStart" in l && oi(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
        anchorNode: l.anchorNode,
        anchorOffset: l.anchorOffset,
        focusNode: l.focusNode,
        focusOffset: l.focusOffset
      }), wo && qo(wo, l) || (wo = l, l = Is(cr, "onSelect"), 0 < l.length && (a = new Os(
        "onSelect",
        "select",
        null,
        a,
        t
      ), e.push({ event: a, listeners: l }), a.target = Ll)));
    }
    function Ot(e, a) {
      var t = {};
      return t[e.toLowerCase()] = a.toLowerCase(), t["Webkit" + e] = "webkit" + a, t["Moz" + e] = "moz" + a, t;
    }
    var yl = {
      animationend: Ot("Animation", "AnimationEnd"),
      animationiteration: Ot("Animation", "AnimationIteration"),
      animationstart: Ot("Animation", "AnimationStart"),
      transitionrun: Ot("Transition", "TransitionRun"),
      transitionstart: Ot("Transition", "TransitionStart"),
      transitioncancel: Ot("Transition", "TransitionCancel"),
      transitionend: Ot("Transition", "TransitionEnd")
    }, Tf = {}, Vc = {};
    _a && (Vc = document.createElement("div").style, "AnimationEvent" in window || (delete yl.animationend.animation, delete yl.animationiteration.animation, delete yl.animationstart.animation), "TransitionEvent" in window || delete yl.transitionend.transition);
    function Zt(e) {
      if (Tf[e]) return Tf[e];
      if (!yl[e]) return e;
      var a = yl[e], t;
      for (t in a)
        if (a.hasOwnProperty(t) && t in Vc)
          return Tf[e] = a[t];
      return e;
    }
    var Wc = Zt("animationend"), Kc = Zt("animationiteration"), jc = Zt("animationstart"), _0 = Zt("transitionrun"), X0 = Zt("transitionstart"), V0 = Zt("transitioncancel"), Yc = Zt("transitionend"), Zc = /* @__PURE__ */ new Map(), mr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
    mr.push("scrollEnd");
    function ma(e, a) {
      Zc.set(e, a), jt(a, [e]);
    }
    var rs = typeof reportError == "function" ? reportError : function(e) {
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
    }, aa = [], xl = 0, ui = 0;
    function Us() {
      for (var e = xl, a = ui = xl = 0; a < e; ) {
        var t = aa[a];
        aa[a++] = null;
        var l = aa[a];
        aa[a++] = null;
        var o = aa[a];
        aa[a++] = null;
        var u = aa[a];
        if (aa[a++] = null, l !== null && o !== null) {
          var s = l.pending;
          s === null ? o.next = o : (o.next = s.next, s.next = o), l.pending = o;
        }
        u !== 0 && Qc(t, o, u);
      }
    }
    function qs(e, a, t, l) {
      aa[xl++] = e, aa[xl++] = a, aa[xl++] = t, aa[xl++] = l, ui |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
    }
    function si(e, a, t, l) {
      return qs(e, a, t, l), is(e);
    }
    function Qt(e, a) {
      return qs(e, null, null, a), is(e);
    }
    function Qc(e, a, t) {
      e.lanes |= t;
      var l = e.alternate;
      l !== null && (l.lanes |= t);
      for (var o = !1, u = e.return; u !== null; )
        u.childLanes |= t, l = u.alternate, l !== null && (l.childLanes |= t), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (o = !0)), e = u, u = u.return;
      return e.tag === 3 ? (u = e.stateNode, o && a !== null && (o = 31 - Ze(t), e = u.hiddenUpdates, l = e[o], l === null ? e[o] = [a] : l.push(a), a.lane = t | 536870912), u) : null;
    }
    function is(e) {
      if (50 < Ro)
        throw Ro = 0, Hr = null, Error(b(185));
      for (var a = e.return; a !== null; )
        e = a, a = e.return;
      return e.tag === 3 ? e.stateNode : null;
    }
    var Sl = {};
    function W0(e, a, t, l) {
      this.tag = e, this.key = t, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = a, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function We(e, a, t, l) {
      return new W0(e, a, t, l);
    }
    function fi(e) {
      return e = e.prototype, !(!e || !e.isReactComponent);
    }
    function Pa(e, a) {
      var t = e.alternate;
      return t === null ? (t = We(
        e.tag,
        a,
        e.key,
        e.mode
      ), t.elementType = e.elementType, t.type = e.type, t.stateNode = e.stateNode, t.alternate = e, e.alternate = t) : (t.pendingProps = a, t.type = e.type, t.flags = 0, t.subtreeFlags = 0, t.deletions = null), t.flags = e.flags & 65011712, t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, a = e.dependencies, t.dependencies = a === null ? null : { lanes: a.lanes, firstContext: a.firstContext }, t.sibling = e.sibling, t.index = e.index, t.ref = e.ref, t.refCleanup = e.refCleanup, t;
    }
    function Jc(e, a) {
      e.flags &= 65011714;
      var t = e.alternate;
      return t === null ? (e.childLanes = 0, e.lanes = a, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, e.type = t.type, a = t.dependencies, e.dependencies = a === null ? null : {
        lanes: a.lanes,
        firstContext: a.firstContext
      }), e;
    }
    function Wu(e, a, t, l, o, u) {
      var s = 0;
      if (l = e, typeof e == "function") fi(e) && (s = 1);
      else if (typeof e == "string")
        s = Yg(
          e,
          t,
          wa.current
        ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
      else
        e: switch (e) {
          case ar:
            return e = We(31, t, a, o), e.elementType = ar, e.lanes = u, e;
          case cl:
            return Nt(t.children, o, u, a);
          case Lc:
            s = 8, o |= 24;
            break;
          case Jf:
            return e = We(12, t, a, o | 2), e.elementType = Jf, e.lanes = u, e;
          case $f:
            return e = We(13, t, a, o), e.elementType = $f, e.lanes = u, e;
          case er:
            return e = We(19, t, a, o), e.elementType = er, e.lanes = u, e;
          default:
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case qa:
                  s = 10;
                  break e;
                case yc:
                  s = 9;
                  break e;
                case Kr:
                  s = 11;
                  break e;
                case jr:
                  s = 14;
                  break e;
                case at:
                  s = 16, l = null;
                  break e;
              }
            s = 29, t = Error(
              b(130, e === null ? "null" : typeof e, "")
            ), l = null;
        }
      return a = We(s, t, a, o), a.elementType = e, a.type = l, a.lanes = u, a;
    }
    function Nt(e, a, t, l) {
      return e = We(7, e, l, a), e.lanes = t, e;
    }
    function Bf(e, a, t) {
      return e = We(6, e, null, a), e.lanes = t, e;
    }
    function $c(e) {
      var a = We(18, null, null, 0);
      return a.stateNode = e, a;
    }
    function Df(e, a, t) {
      return a = We(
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
    var rn = /* @__PURE__ */ new WeakMap();
    function sa(e, a) {
      if (typeof e == "object" && e !== null) {
        var t = rn.get(e);
        return t !== void 0 ? t : (a = {
          value: e,
          source: a,
          stack: _d(a)
        }, rn.set(e, a), a);
      }
      return {
        value: e,
        source: a,
        stack: _d(a)
      };
    }
    var Cl = [], bl = 0, ds = null, zo = 0, la = [], oa = 0, Ct = null, Sa = 1, Ca = "";
    function Ha(e, a) {
      Cl[bl++] = zo, Cl[bl++] = ds, ds = e, zo = a;
    }
    function ep(e, a, t) {
      la[oa++] = Sa, la[oa++] = Ca, la[oa++] = Ct, Ct = e;
      var l = Sa;
      e = Ca;
      var o = 32 - Ze(l) - 1;
      l &= ~(1 << o), t += 1;
      var u = 32 - Ze(a) + o;
      if (30 < u) {
        var s = o - o % 5;
        u = (l & (1 << s) - 1).toString(32), l >>= s, o -= s, Sa = 1 << 32 - Ze(a) + o | t << o | l, Ca = u + e;
      } else
        Sa = 1 << u | t << o | l, Ca = e;
    }
    function ri(e) {
      e.return !== null && (Ha(e, 1), ep(e, 1, 0));
    }
    function ii(e) {
      for (; e === ds; )
        ds = Cl[--bl], Cl[bl] = null, zo = Cl[--bl], Cl[bl] = null;
      for (; e === Ct; )
        Ct = la[--oa], la[oa] = null, Ca = la[--oa], la[oa] = null, Sa = la[--oa], la[oa] = null;
    }
    function ap(e, a) {
      la[oa++] = Sa, la[oa++] = Ca, la[oa++] = Ct, Sa = a.id, Ca = a.overflow, Ct = e;
    }
    var ke = null, ee = null, F = !1, pt = null, fa = !1, hr = Error(b(519));
    function bt(e) {
      var a = Error(
        b(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
          ""
        )
      );
      throw No(sa(a, e)), hr;
    }
    function dn(e) {
      var a = e.stateNode, t = e.type, l = e.memoizedProps;
      switch (a[Ie] = e, a[Ge] = l, t) {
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
          z("invalid", a), Dc(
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
          z("invalid", a), Oc(a, l.value, l.defaultValue, l.children);
      }
      t = l.children, typeof t != "string" && typeof t != "number" && typeof t != "bigint" || a.textContent === "" + t || l.suppressHydrationWarning === !0 || qm(a.textContent, t) ? (l.popover != null && (z("beforetoggle", a), z("toggle", a)), l.onScroll != null && z("scroll", a), l.onScrollEnd != null && z("scrollend", a), l.onClick != null && (a.onclick = za), a = !0) : a = !1, a || bt(e, !0);
    }
    function nn(e) {
      for (ke = e.return; ke; )
        switch (ke.tag) {
          case 5:
          case 31:
          case 13:
            fa = !1;
            return;
          case 27:
          case 3:
            fa = !0;
            return;
          default:
            ke = ke.return;
        }
    }
    function rl(e) {
      if (e !== ke) return !1;
      if (!F) return nn(e), F = !0, !1;
      var a = e.tag, t;
      if ((t = a !== 3 && a !== 27) && ((t = a === 5) && (t = e.type, t = !(t !== "form" && t !== "button") || Pr(e.type, e.memoizedProps)), t = !t), t && ee && bt(e), nn(e), a === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(b(317));
        ee = $n(e);
      } else if (a === 31) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(b(317));
        ee = $n(e);
      } else
        a === 27 ? (a = ee, kt(e.type) ? (e = Xr, Xr = null, ee = e) : ee = a) : ee = ke ? ia(e.stateNode.nextSibling) : null;
      return !0;
    }
    function _t() {
      ee = ke = null, F = !1;
    }
    function Rf() {
      var e = pt;
      return e !== null && (Pe === null ? Pe = e : Pe.push.apply(
        Pe,
        e
      ), pt = null), e;
    }
    function No(e) {
      pt === null ? pt = [e] : pt.push(e);
    }
    var gr = va(null), Jt = null, Na = null;
    function lt(e, a, t) {
      Z(gr, a._currentValue), a._currentValue = t;
    }
    function Fa(e) {
      e._currentValue = gr.current, we(gr);
    }
    function Lr(e, a, t) {
      for (; e !== null; ) {
        var l = e.alternate;
        if ((e.childLanes & a) !== a ? (e.childLanes |= a, l !== null && (l.childLanes |= a)) : l !== null && (l.childLanes & a) !== a && (l.childLanes |= a), e === t) break;
        e = e.return;
      }
    }
    function yr(e, a, t, l) {
      var o = e.child;
      for (o !== null && (o.return = e); o !== null; ) {
        var u = o.dependencies;
        if (u !== null) {
          var s = o.child;
          u = u.firstContext;
          e: for (; u !== null; ) {
            var f = u;
            u = o;
            for (var r = 0; r < a.length; r++)
              if (f.context === a[r]) {
                u.lanes |= t, f = u.alternate, f !== null && (f.lanes |= t), Lr(
                  u.return,
                  t,
                  e
                ), l || (s = null);
                break e;
              }
            u = f.next;
          }
        } else if (o.tag === 18) {
          if (s = o.return, s === null) throw Error(b(341));
          s.lanes |= t, u = s.alternate, u !== null && (u.lanes |= t), Lr(s, t, e), s = null;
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
          if (s === null) throw Error(b(387));
          if (s = s.memoizedProps, s !== null) {
            var f = o.type;
            Je(o.pendingProps.value, s.value) || (e !== null ? e.push(f) : e = [f]);
          }
        } else if (o === ls.current) {
          if (s = o.alternate, s === null) throw Error(b(387));
          s.memoizedState.memoizedState !== o.memoizedState.memoizedState && (e !== null ? e.push(Vo) : e = [Vo]);
        }
        o = o.return;
      }
      e !== null && yr(
        a,
        e,
        t,
        l
      ), a.flags |= 262144;
    }
    function ns(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!Je(
          e.context._currentValue,
          e.memoizedValue
        ))
          return !0;
        e = e.next;
      }
      return !1;
    }
    function Xt(e) {
      Jt = e, Na = null, e = e.dependencies, e !== null && (e.firstContext = null);
    }
    function Ae(e) {
      return tp(Jt, e);
    }
    function Ru(e, a) {
      return Jt === null && Xt(e), tp(e, a);
    }
    function tp(e, a) {
      var t = a._currentValue;
      if (a = { context: a, memoizedValue: t, next: null }, Na === null) {
        if (e === null) throw Error(b(308));
        Na = a, e.dependencies = { lanes: 0, firstContext: a }, e.flags |= 524288;
      } else Na = Na.next = a;
      return t;
    }
    var K0 = typeof AbortController < "u" ? AbortController : function() {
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
    }, j0 = Le.unstable_scheduleCallback, Y0 = Le.unstable_NormalPriority, pe = {
      $$typeof: qa,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0
    };
    function di() {
      return {
        controller: new K0(),
        data: /* @__PURE__ */ new Map(),
        refCount: 0
      };
    }
    function eu(e) {
      e.refCount--, e.refCount === 0 && j0(Y0, function() {
        e.controller.abort();
      });
    }
    var vo = null, xr = 0, El = 0, Al = null;
    function Z0(e, a) {
      if (vo === null) {
        var t = vo = [];
        xr = 0, El = Hi(), Al = {
          status: "pending",
          value: void 0,
          then: function(l) {
            t.push(l);
          }
        };
      }
      return xr++, a.then(cn, cn), a;
    }
    function cn() {
      if (--xr === 0 && vo !== null) {
        Al !== null && (Al.status = "fulfilled");
        var e = vo;
        vo = null, El = 0, Al = null;
        for (var a = 0; a < e.length; a++) (0, e[a])();
      }
    }
    function Q0(e, a) {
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
    var pn = B.S;
    B.S = function(e, a) {
      gm = je(), typeof a == "object" && a !== null && typeof a.then == "function" && Z0(e, a), pn !== null && pn(e, a);
    };
    var Pt = va(null);
    function ni() {
      var e = Pt.current;
      return e !== null ? e : Y.pooledCache;
    }
    function Ku(e, a) {
      a === null ? Z(Pt, Pt.current) : Z(Pt, a.pool);
    }
    function lp() {
      var e = ni();
      return e === null ? null : { parent: pe._currentValue, pool: e };
    }
    var Vl = Error(b(460)), ci = Error(b(474)), zs = Error(b(542)), cs = { then: function() {
    } };
    function mn(e) {
      return e = e.status, e === "fulfilled" || e === "rejected";
    }
    function op(e, a, t) {
      switch (t = e[t], t === void 0 ? e.push(a) : t !== a && (a.then(za, za), a = t), a.status) {
        case "fulfilled":
          return a.value;
        case "rejected":
          throw e = a.reason, gn(e), e;
        default:
          if (typeof a.status == "string") a.then(za, za);
          else {
            if (e = Y, e !== null && 100 < e.shellSuspendCounter)
              throw Error(b(482));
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
              throw e = a.reason, gn(e), e;
          }
          throw Ft = a, Vl;
      }
    }
    function Ut(e) {
      try {
        var a = e._init;
        return a(e._payload);
      } catch (t) {
        throw t !== null && typeof t == "object" && typeof t.then == "function" ? (Ft = t, Vl) : t;
      }
    }
    var Ft = null;
    function hn() {
      if (Ft === null) throw Error(b(459));
      var e = Ft;
      return Ft = null, e;
    }
    function gn(e) {
      if (e === Vl || e === zs)
        throw Error(b(483));
    }
    var Ml = null, Po = 0;
    function Ou(e) {
      var a = Po;
      return Po += 1, Ml === null && (Ml = []), op(Ml, e, a);
    }
    function no(e, a) {
      a = a.props.ref, e.ref = a !== void 0 ? a : null;
    }
    function Eu(e, a) {
      throw a.$$typeof === q1 ? Error(b(525)) : (e = Object.prototype.toString.call(a), Error(
        b(
          31,
          e === "[object Object]" ? "object with keys {" + Object.keys(a).join(", ") + "}" : e
        )
      ));
    }
    function up(e) {
      function a(p, n) {
        if (e) {
          var y = p.deletions;
          y === null ? (p.deletions = [n], p.flags |= 16) : y.push(n);
        }
      }
      function t(p, n) {
        if (!e) return null;
        for (; n !== null; )
          a(p, n), n = n.sibling;
        return null;
      }
      function l(p) {
        for (var n = /* @__PURE__ */ new Map(); p !== null; )
          p.key !== null ? n.set(p.key, p) : n.set(p.index, p), p = p.sibling;
        return n;
      }
      function o(p, n) {
        return p = Pa(p, n), p.index = 0, p.sibling = null, p;
      }
      function u(p, n, y) {
        return p.index = y, e ? (y = p.alternate, y !== null ? (y = y.index, y < n ? (p.flags |= 67108866, n) : y) : (p.flags |= 67108866, n)) : (p.flags |= 1048576, n);
      }
      function s(p) {
        return e && p.alternate === null && (p.flags |= 67108866), p;
      }
      function f(p, n, y, S) {
        return n === null || n.tag !== 6 ? (n = Bf(y, p.mode, S), n.return = p, n) : (n = o(n, y), n.return = p, n);
      }
      function r(p, n, y, S) {
        var A = y.type;
        return A === cl ? h(
          p,
          n,
          y.props.children,
          S,
          y.key
        ) : n !== null && (n.elementType === A || typeof A == "object" && A !== null && A.$$typeof === at && Ut(A) === n.type) ? (n = o(n, y.props), no(n, y), n.return = p, n) : (n = Wu(
          y.type,
          y.key,
          y.props,
          null,
          p.mode,
          S
        ), no(n, y), n.return = p, n);
      }
      function d(p, n, y, S) {
        return n === null || n.tag !== 4 || n.stateNode.containerInfo !== y.containerInfo || n.stateNode.implementation !== y.implementation ? (n = Df(y, p.mode, S), n.return = p, n) : (n = o(n, y.children || []), n.return = p, n);
      }
      function h(p, n, y, S, A) {
        return n === null || n.tag !== 7 ? (n = Nt(
          y,
          p.mode,
          S,
          A
        ), n.return = p, n) : (n = o(n, y), n.return = p, n);
      }
      function L(p, n, y) {
        if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint")
          return n = Bf(
            "" + n,
            p.mode,
            y
          ), n.return = p, n;
        if (typeof n == "object" && n !== null) {
          switch (n.$$typeof) {
            case vu:
              return y = Wu(
                n.type,
                n.key,
                n.props,
                null,
                p.mode,
                y
              ), no(y, n), y.return = p, y;
            case go:
              return n = Df(
                n,
                p.mode,
                y
              ), n.return = p, n;
            case at:
              return n = Ut(n), L(p, n, y);
          }
          if (Lo(n) || ro(n))
            return n = Nt(
              n,
              p.mode,
              y,
              null
            ), n.return = p, n;
          if (typeof n.then == "function")
            return L(p, Ou(n), y);
          if (n.$$typeof === qa)
            return L(
              p,
              Ru(p, n),
              y
            );
          Eu(p, n);
        }
        return null;
      }
      function i(p, n, y, S) {
        var A = n !== null ? n.key : null;
        if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
          return A !== null ? null : f(p, n, "" + y, S);
        if (typeof y == "object" && y !== null) {
          switch (y.$$typeof) {
            case vu:
              return y.key === A ? r(p, n, y, S) : null;
            case go:
              return y.key === A ? d(p, n, y, S) : null;
            case at:
              return y = Ut(y), i(p, n, y, S);
          }
          if (Lo(y) || ro(y))
            return A !== null ? null : h(p, n, y, S, null);
          if (typeof y.then == "function")
            return i(
              p,
              n,
              Ou(y),
              S
            );
          if (y.$$typeof === qa)
            return i(
              p,
              n,
              Ru(p, y),
              S
            );
          Eu(p, y);
        }
        return null;
      }
      function m(p, n, y, S, A) {
        if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
          return p = p.get(y) || null, f(n, p, "" + S, A);
        if (typeof S == "object" && S !== null) {
          switch (S.$$typeof) {
            case vu:
              return p = p.get(
                S.key === null ? y : S.key
              ) || null, r(n, p, S, A);
            case go:
              return p = p.get(
                S.key === null ? y : S.key
              ) || null, d(n, p, S, A);
            case at:
              return S = Ut(S), m(
                p,
                n,
                y,
                S,
                A
              );
          }
          if (Lo(S) || ro(S))
            return p = p.get(y) || null, h(n, p, S, A, null);
          if (typeof S.then == "function")
            return m(
              p,
              n,
              y,
              Ou(S),
              A
            );
          if (S.$$typeof === qa)
            return m(
              p,
              n,
              y,
              Ru(n, S),
              A
            );
          Eu(n, S);
        }
        return null;
      }
      function x(p, n, y, S) {
        for (var A = null, T = null, v = n, M = n = 0, D = null; v !== null && M < y.length; M++) {
          v.index > M ? (D = v, v = null) : D = v.sibling;
          var R = i(
            p,
            v,
            y[M],
            S
          );
          if (R === null) {
            v === null && (v = D);
            break;
          }
          e && v && R.alternate === null && a(p, v), n = u(R, n, M), T === null ? A = R : T.sibling = R, T = R, v = D;
        }
        if (M === y.length)
          return t(p, v), F && Ha(p, M), A;
        if (v === null) {
          for (; M < y.length; M++)
            v = L(p, y[M], S), v !== null && (n = u(
              v,
              n,
              M
            ), T === null ? A = v : T.sibling = v, T = v);
          return F && Ha(p, M), A;
        }
        for (v = l(v); M < y.length; M++)
          D = m(
            v,
            p,
            M,
            y[M],
            S
          ), D !== null && (e && D.alternate !== null && v.delete(
            D.key === null ? M : D.key
          ), n = u(
            D,
            n,
            M
          ), T === null ? A = D : T.sibling = D, T = D);
        return e && v.forEach(function(Q) {
          return a(p, Q);
        }), F && Ha(p, M), A;
      }
      function w(p, n, y, S) {
        if (y == null) throw Error(b(151));
        for (var A = null, T = null, v = n, M = n = 0, D = null, R = y.next(); v !== null && !R.done; M++, R = y.next()) {
          v.index > M ? (D = v, v = null) : D = v.sibling;
          var Q = i(p, v, R.value, S);
          if (Q === null) {
            v === null && (v = D);
            break;
          }
          e && v && Q.alternate === null && a(p, v), n = u(Q, n, M), T === null ? A = Q : T.sibling = Q, T = Q, v = D;
        }
        if (R.done)
          return t(p, v), F && Ha(p, M), A;
        if (v === null) {
          for (; !R.done; M++, R = y.next())
            R = L(p, R.value, S), R !== null && (n = u(R, n, M), T === null ? A = R : T.sibling = R, T = R);
          return F && Ha(p, M), A;
        }
        for (v = l(v); !R.done; M++, R = y.next())
          R = m(v, p, M, R.value, S), R !== null && (e && R.alternate !== null && v.delete(R.key === null ? M : R.key), n = u(R, n, M), T === null ? A = R : T.sibling = R, T = R);
        return e && v.forEach(function(na) {
          return a(p, na);
        }), F && Ha(p, M), A;
      }
      function I(p, n, y, S) {
        if (typeof y == "object" && y !== null && y.type === cl && y.key === null && (y = y.props.children), typeof y == "object" && y !== null) {
          switch (y.$$typeof) {
            case vu:
              e: {
                for (var A = y.key; n !== null; ) {
                  if (n.key === A) {
                    if (A = y.type, A === cl) {
                      if (n.tag === 7) {
                        t(
                          p,
                          n.sibling
                        ), S = o(
                          n,
                          y.props.children
                        ), S.return = p, p = S;
                        break e;
                      }
                    } else if (n.elementType === A || typeof A == "object" && A !== null && A.$$typeof === at && Ut(A) === n.type) {
                      t(
                        p,
                        n.sibling
                      ), S = o(n, y.props), no(S, y), S.return = p, p = S;
                      break e;
                    }
                    t(p, n);
                    break;
                  } else a(p, n);
                  n = n.sibling;
                }
                y.type === cl ? (S = Nt(
                  y.props.children,
                  p.mode,
                  S,
                  y.key
                ), S.return = p, p = S) : (S = Wu(
                  y.type,
                  y.key,
                  y.props,
                  null,
                  p.mode,
                  S
                ), no(S, y), S.return = p, p = S);
              }
              return s(p);
            case go:
              e: {
                for (A = y.key; n !== null; ) {
                  if (n.key === A)
                    if (n.tag === 4 && n.stateNode.containerInfo === y.containerInfo && n.stateNode.implementation === y.implementation) {
                      t(
                        p,
                        n.sibling
                      ), S = o(n, y.children || []), S.return = p, p = S;
                      break e;
                    } else {
                      t(p, n);
                      break;
                    }
                  else a(p, n);
                  n = n.sibling;
                }
                S = Df(y, p.mode, S), S.return = p, p = S;
              }
              return s(p);
            case at:
              return y = Ut(y), I(
                p,
                n,
                y,
                S
              );
          }
          if (Lo(y))
            return x(
              p,
              n,
              y,
              S
            );
          if (ro(y)) {
            if (A = ro(y), typeof A != "function") throw Error(b(150));
            return y = A.call(y), w(
              p,
              n,
              y,
              S
            );
          }
          if (typeof y.then == "function")
            return I(
              p,
              n,
              Ou(y),
              S
            );
          if (y.$$typeof === qa)
            return I(
              p,
              n,
              Ru(p, y),
              S
            );
          Eu(p, y);
        }
        return typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint" ? (y = "" + y, n !== null && n.tag === 6 ? (t(p, n.sibling), S = o(n, y), S.return = p, p = S) : (t(p, n), S = Bf(y, p.mode, S), S.return = p, p = S), s(p)) : t(p, n);
      }
      return function(p, n, y, S) {
        try {
          Po = 0;
          var A = I(
            p,
            n,
            y,
            S
          );
          return Ml = null, A;
        } catch (v) {
          if (v === Vl || v === zs) throw v;
          var T = We(29, v, null, p.mode);
          return T.lanes = S, T.return = p, T;
        }
      };
    }
    var Vt = up(!0), sp = up(!1), tt = !1;
    function pi(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null
      };
    }
    function Sr(e, a) {
      e = e.updateQueue, a.updateQueue === e && (a.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        callbacks: null
      });
    }
    function mt(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function ht(e, a, t) {
      var l = e.updateQueue;
      if (l === null) return null;
      if (l = l.shared, (G & 2) !== 0) {
        var o = l.pending;
        return o === null ? a.next = a : (a.next = o.next, o.next = a), l.pending = a, a = is(e), Qc(e, null, t), a;
      }
      return qs(e, l, a, t), is(e);
    }
    function Io(e, a, t) {
      if (a = a.updateQueue, a !== null && (a = a.shared, (t & 4194048) !== 0)) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, vc(e, t);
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
    var Cr = !1;
    function ko() {
      if (Cr) {
        var e = Al;
        if (e !== null) throw e;
      }
    }
    function Ao(e, a, t, l) {
      Cr = !1;
      var o = e.updateQueue;
      tt = !1;
      var u = o.firstBaseUpdate, s = o.lastBaseUpdate, f = o.shared.pending;
      if (f !== null) {
        o.shared.pending = null;
        var r = f, d = r.next;
        r.next = null, s === null ? u = d : s.next = d, s = r;
        var h = e.alternate;
        h !== null && (h = h.updateQueue, f = h.lastBaseUpdate, f !== s && (f === null ? h.firstBaseUpdate = d : f.next = d, h.lastBaseUpdate = r));
      }
      if (u !== null) {
        var L = o.baseState;
        s = 0, h = d = r = null, f = u;
        do {
          var i = f.lane & -536870913, m = i !== f.lane;
          if (m ? (P & i) === i : (l & i) === i) {
            i !== 0 && i === El && (Cr = !0), h !== null && (h = h.next = {
              lane: 0,
              tag: f.tag,
              payload: f.payload,
              callback: null,
              next: null
            });
            e: {
              var x = e, w = f;
              i = a;
              var I = t;
              switch (w.tag) {
                case 1:
                  if (x = w.payload, typeof x == "function") {
                    L = x.call(I, L, i);
                    break e;
                  }
                  L = x;
                  break e;
                case 3:
                  x.flags = x.flags & -65537 | 128;
                case 0:
                  if (x = w.payload, i = typeof x == "function" ? x.call(I, L, i) : x, i == null) break e;
                  L = ae({}, L, i);
                  break e;
                case 2:
                  tt = !0;
              }
            }
            i = f.callback, i !== null && (e.flags |= 64, m && (e.flags |= 8192), m = o.callbacks, m === null ? o.callbacks = [i] : m.push(i));
          } else
            m = {
              lane: i,
              tag: f.tag,
              payload: f.payload,
              callback: f.callback,
              next: null
            }, h === null ? (d = h = m, r = L) : h = h.next = m, s |= i;
          if (f = f.next, f === null) {
            if (f = o.shared.pending, f === null)
              break;
            m = f, f = m.next, m.next = null, o.lastBaseUpdate = m, o.shared.pending = null;
          }
        } while (!0);
        h === null && (r = L), o.baseState = r, o.firstBaseUpdate = d, o.lastBaseUpdate = h, u === null && (o.shared.lanes = 0), vt |= s, e.lanes = s, e.memoizedState = L;
      }
    }
    function fp(e, a) {
      if (typeof e != "function")
        throw Error(b(191, e));
      e.call(a);
    }
    function rp(e, a) {
      var t = e.callbacks;
      if (t !== null)
        for (e.callbacks = null, e = 0; e < t.length; e++)
          fp(t[e], a);
    }
    var Hl = va(null), ps = va(0);
    function Ln(e, a) {
      e = Ka, Z(ps, e), Z(Hl, a), Ka = e | a.baseLanes;
    }
    function br() {
      Z(ps, Ka), Z(Hl, Hl.current);
    }
    function mi() {
      Ka = ps.current, we(Hl), we(ps);
    }
    var $e = va(null), ra = null;
    function ot(e) {
      var a = e.alternate;
      Z(fe, fe.current & 1), Z($e, e), ra === null && (a === null || Hl.current !== null || a.memoizedState !== null) && (ra = e);
    }
    function wr(e) {
      Z(fe, fe.current), Z($e, e), ra === null && (ra = e);
    }
    function ip(e) {
      e.tag === 22 ? (Z(fe, fe.current), Z($e, e), ra === null && (ra = e)) : ut(e);
    }
    function ut() {
      Z(fe, fe.current), Z($e, $e.current);
    }
    function Ve(e) {
      we($e), ra === e && (ra = null), we(fe);
    }
    var fe = va(0);
    function ms(e) {
      for (var a = e; a !== null; ) {
        if (a.tag === 13) {
          var t = a.memoizedState;
          if (t !== null && (t = t.dehydrated, t === null || Gr(t) || _r(t)))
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
    var Xa = 0, E = null, j = null, ne = null, hs = !1, Tl = !1, Wt = !1, gs = 0, Fo = 0, Bl = null, J0 = 0;
    function ue() {
      throw Error(b(321));
    }
    function hi(e, a) {
      if (a === null) return !1;
      for (var t = 0; t < a.length && t < e.length; t++)
        if (!Je(e[t], a[t])) return !1;
      return !0;
    }
    function gi(e, a, t, l, o, u) {
      return Xa = u, E = a, a.memoizedState = null, a.updateQueue = null, a.lanes = 0, B.H = e === null || e.memoizedState === null ? Pp : Ai, Wt = !1, u = t(l, o), Wt = !1, Tl && (u = np(
        a,
        t,
        l,
        o
      )), dp(e), u;
    }
    function dp(e) {
      B.H = Go;
      var a = j !== null && j.next !== null;
      if (Xa = 0, ne = j = E = null, hs = !1, Fo = 0, Bl = null, a) throw Error(b(300));
      e === null || me || (e = e.dependencies, e !== null && ns(e) && (me = !0));
    }
    function np(e, a, t, l) {
      E = e;
      var o = 0;
      do {
        if (Tl && (Bl = null), Fo = 0, Tl = !1, 25 <= o) throw Error(b(301));
        if (o += 1, ne = j = null, e.updateQueue != null) {
          var u = e.updateQueue;
          u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
        }
        B.H = Fp, u = a(t, l);
      } while (Tl);
      return u;
    }
    function $0() {
      var e = B.H, a = e.useState()[0];
      return a = typeof a.then == "function" ? au(a) : a, e = e.useState()[0], (j !== null ? j.memoizedState : null) !== e && (E.flags |= 1024), a;
    }
    function Li() {
      var e = gs !== 0;
      return gs = 0, e;
    }
    function yi(e, a, t) {
      a.updateQueue = e.updateQueue, a.flags &= -2053, e.lanes &= ~t;
    }
    function xi(e) {
      if (hs) {
        for (e = e.memoizedState; e !== null; ) {
          var a = e.queue;
          a !== null && (a.pending = null), e = e.next;
        }
        hs = !1;
      }
      Xa = 0, ne = j = E = null, Tl = !1, Fo = gs = 0, Bl = null;
    }
    function Ue() {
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
      if (j === null) {
        var e = E.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = j.next;
      var a = ne === null ? E.memoizedState : ne.next;
      if (a !== null)
        ne = a, j = e;
      else {
        if (e === null)
          throw E.alternate === null ? Error(b(467)) : Error(b(310));
        j = e, e = {
          memoizedState: j.memoizedState,
          baseState: j.baseState,
          baseQueue: j.baseQueue,
          queue: j.queue,
          next: null
        }, ne === null ? E.memoizedState = ne = e : ne = ne.next = e;
      }
      return ne;
    }
    function Ns() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function au(e) {
      var a = Fo;
      return Fo += 1, Bl === null && (Bl = []), e = op(Bl, e, a), a = E, (ne === null ? a.memoizedState : ne.next) === null && (a = a.alternate, B.H = a === null || a.memoizedState === null ? Pp : Ai), e;
    }
    function Ps(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return au(e);
        if (e.$$typeof === qa) return Ae(e);
      }
      throw Error(b(438, String(e)));
    }
    function Si(e) {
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
      if (a == null && (a = { data: [], index: 0 }), t === null && (t = Ns(), E.updateQueue = t), t.memoCache = a, t = a.data[a.index], t === void 0)
        for (t = a.data[a.index] = Array(e), l = 0; l < e; l++)
          t[l] = z1;
      return a.index++, t;
    }
    function Va(e, a) {
      return typeof a == "function" ? a(e) : a;
    }
    function ju(e) {
      var a = re();
      return Ci(a, j, e);
    }
    function Ci(e, a, t) {
      var l = e.queue;
      if (l === null) throw Error(b(311));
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
        var f = s = null, r = null, d = a, h = !1;
        do {
          var L = d.lane & -536870913;
          if (L !== d.lane ? (P & L) === L : (Xa & L) === L) {
            var i = d.revertLane;
            if (i === 0)
              r !== null && (r = r.next = {
                lane: 0,
                revertLane: 0,
                gesture: null,
                action: d.action,
                hasEagerState: d.hasEagerState,
                eagerState: d.eagerState,
                next: null
              }), L === El && (h = !0);
            else if ((Xa & i) === i) {
              d = d.next, i === El && (h = !0);
              continue;
            } else
              L = {
                lane: 0,
                revertLane: d.revertLane,
                gesture: null,
                action: d.action,
                hasEagerState: d.hasEagerState,
                eagerState: d.eagerState,
                next: null
              }, r === null ? (f = r = L, s = u) : r = r.next = L, E.lanes |= i, vt |= i;
            L = d.action, Wt && t(u, L), u = d.hasEagerState ? d.eagerState : t(u, L);
          } else
            i = {
              lane: L,
              revertLane: d.revertLane,
              gesture: d.gesture,
              action: d.action,
              hasEagerState: d.hasEagerState,
              eagerState: d.eagerState,
              next: null
            }, r === null ? (f = r = i, s = u) : r = r.next = i, E.lanes |= L, vt |= L;
          d = d.next;
        } while (d !== null && d !== a);
        if (r === null ? s = u : r.next = f, !Je(u, e.memoizedState) && (me = !0, h && (t = Al, t !== null)))
          throw t;
        e.memoizedState = u, e.baseState = s, e.baseQueue = r, l.lastRenderedState = u;
      }
      return o === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
    }
    function Ef(e) {
      var a = re(), t = a.queue;
      if (t === null) throw Error(b(311));
      t.lastRenderedReducer = e;
      var l = t.dispatch, o = t.pending, u = a.memoizedState;
      if (o !== null) {
        t.pending = null;
        var s = o = o.next;
        do
          u = e(u, s.action), s = s.next;
        while (s !== o);
        Je(u, a.memoizedState) || (me = !0), a.memoizedState = u, a.baseQueue === null && (a.baseState = u), t.lastRenderedState = u;
      }
      return [u, l];
    }
    function cp(e, a, t) {
      var l = E, o = re(), u = F;
      if (u) {
        if (t === void 0) throw Error(b(407));
        t = t();
      } else t = a();
      var s = !Je(
        (j || o).memoizedState,
        t
      );
      if (s && (o.memoizedState = t, me = !0), o = o.queue, bi(hp.bind(null, l, o, e), [
        e
      ]), o.getSnapshot !== a || s || ne !== null && ne.memoizedState.tag & 1) {
        if (l.flags |= 2048, Ul(
          9,
          { destroy: void 0 },
          mp.bind(
            null,
            l,
            o,
            t,
            a
          ),
          null
        ), Y === null) throw Error(b(349));
        u || (Xa & 127) !== 0 || pp(l, a, t);
      }
      return t;
    }
    function pp(e, a, t) {
      e.flags |= 16384, e = { getSnapshot: a, value: t }, a = E.updateQueue, a === null ? (a = Ns(), E.updateQueue = a, a.stores = [e]) : (t = a.stores, t === null ? a.stores = [e] : t.push(e));
    }
    function mp(e, a, t, l) {
      a.value = t, a.getSnapshot = l, gp(a) && Lp(e);
    }
    function hp(e, a, t) {
      return t(function() {
        gp(a) && Lp(e);
      });
    }
    function gp(e) {
      var a = e.getSnapshot;
      e = e.value;
      try {
        var t = a();
        return !Je(e, t);
      } catch {
        return !0;
      }
    }
    function Lp(e) {
      var a = Qt(e, 2);
      a !== null && Fe(a, e, 2);
    }
    function vr(e) {
      var a = Ue();
      if (typeof e == "function") {
        var t = e;
        if (e = t(), Wt) {
          ft(!0);
          try {
            t();
          } finally {
            ft(!1);
          }
        }
      }
      return a.memoizedState = a.baseState = e, a.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Va,
        lastRenderedState: e
      }, a;
    }
    function yp(e, a, t, l) {
      return e.baseState = t, Ci(
        e,
        j,
        typeof l == "function" ? l : Va
      );
    }
    function eg(e, a, t, l, o) {
      if (Gs(e)) throw Error(b(485));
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
        B.T !== null ? t(!0) : u.isTransition = !1, l(u), t = a.pending, t === null ? (u.next = a.pending = u, xp(a, u)) : (u.next = t.next, a.pending = t.next = u);
      }
    }
    function xp(e, a) {
      var t = a.action, l = a.payload, o = e.state;
      if (a.isTransition) {
        var u = B.T, s = {};
        B.T = s;
        try {
          var f = t(o, l), r = B.S;
          r !== null && r(s, f), yn(e, a, f);
        } catch (d) {
          Ir(e, a, d);
        } finally {
          u !== null && s.types !== null && (u.types = s.types), B.T = u;
        }
      } else
        try {
          u = t(o, l), yn(e, a, u);
        } catch (d) {
          Ir(e, a, d);
        }
    }
    function yn(e, a, t) {
      t !== null && typeof t == "object" && typeof t.then == "function" ? t.then(
        function(l) {
          xn(e, a, l);
        },
        function(l) {
          return Ir(e, a, l);
        }
      ) : xn(e, a, t);
    }
    function xn(e, a, t) {
      a.status = "fulfilled", a.value = t, Sp(a), e.state = t, a = e.pending, a !== null && (t = a.next, t === a ? e.pending = null : (t = t.next, a.next = t, xp(e, t)));
    }
    function Ir(e, a, t) {
      var l = e.pending;
      if (e.pending = null, l !== null) {
        l = l.next;
        do
          a.status = "rejected", a.reason = t, Sp(a), a = a.next;
        while (a !== l);
      }
      e.action = null;
    }
    function Sp(e) {
      e = e.listeners;
      for (var a = 0; a < e.length; a++) (0, e[a])();
    }
    function Cp(e, a) {
      return a;
    }
    function Sn(e, a) {
      if (F) {
        var t = Y.formState;
        if (t !== null) {
          e: {
            var l = E;
            if (F) {
              if (ee) {
                a: {
                  for (var o = ee, u = fa; o.nodeType !== 8; ) {
                    if (!u) {
                      o = null;
                      break a;
                    }
                    if (o = ia(
                      o.nextSibling
                    ), o === null) {
                      o = null;
                      break a;
                    }
                  }
                  u = o.data, o = u === "F!" || u === "F" ? o : null;
                }
                if (o) {
                  ee = ia(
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
      return t = Ue(), t.memoizedState = t.baseState = a, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Cp,
        lastRenderedState: a
      }, t.queue = l, t = qp.bind(
        null,
        E,
        l
      ), l.dispatch = t, l = vr(!1), u = ki.bind(
        null,
        E,
        !1,
        l.queue
      ), l = Ue(), o = {
        state: a,
        dispatch: null,
        action: e,
        pending: null
      }, l.queue = o, t = eg.bind(
        null,
        E,
        o,
        u,
        t
      ), o.dispatch = t, l.memoizedState = e, [a, t, !1];
    }
    function Cn(e) {
      var a = re();
      return bp(a, j, e);
    }
    function bp(e, a, t) {
      if (a = Ci(
        e,
        a,
        Cp
      )[0], e = ju(Va)[0], typeof a == "object" && a !== null && typeof a.then == "function")
        try {
          var l = au(a);
        } catch (s) {
          throw s === Vl ? zs : s;
        }
      else l = a;
      a = re();
      var o = a.queue, u = o.dispatch;
      return t !== a.memoizedState && (E.flags |= 2048, Ul(
        9,
        { destroy: void 0 },
        ag.bind(null, o, t),
        null
      )), [l, u, e];
    }
    function ag(e, a) {
      e.action = a;
    }
    function bn(e) {
      var a = re(), t = j;
      if (t !== null)
        return bp(a, t, e);
      re(), a = a.memoizedState, t = re();
      var l = t.queue.dispatch;
      return t.memoizedState = e, [a, l, !1];
    }
    function Ul(e, a, t, l) {
      return e = { tag: e, create: t, deps: l, inst: a, next: null }, a = E.updateQueue, a === null && (a = Ns(), E.updateQueue = a), t = a.lastEffect, t === null ? a.lastEffect = e.next = e : (l = t.next, t.next = e, e.next = l, a.lastEffect = e), e;
    }
    function wp() {
      return re().memoizedState;
    }
    function Yu(e, a, t, l) {
      var o = Ue();
      E.flags |= e, o.memoizedState = Ul(
        1 | a,
        { destroy: void 0 },
        t,
        l === void 0 ? null : l
      );
    }
    function Fs(e, a, t, l) {
      var o = re();
      l = l === void 0 ? null : l;
      var u = o.memoizedState.inst;
      j !== null && l !== null && hi(l, j.memoizedState.deps) ? o.memoizedState = Ul(a, u, t, l) : (E.flags |= e, o.memoizedState = Ul(
        1 | a,
        u,
        t,
        l
      ));
    }
    function wn(e, a) {
      Yu(8390656, 8, e, a);
    }
    function bi(e, a) {
      Fs(2048, 8, e, a);
    }
    function tg(e) {
      E.flags |= 4;
      var a = E.updateQueue;
      if (a === null)
        a = Ns(), E.updateQueue = a, a.events = [e];
      else {
        var t = a.events;
        t === null ? a.events = [e] : t.push(e);
      }
    }
    function vp(e) {
      var a = re().memoizedState;
      return tg({ ref: a, nextImpl: e }), function() {
        if ((G & 2) !== 0) throw Error(b(440));
        return a.impl.apply(void 0, arguments);
      };
    }
    function Ip(e, a) {
      return Fs(4, 2, e, a);
    }
    function kp(e, a) {
      return Fs(4, 4, e, a);
    }
    function Ap(e, a) {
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
    function Mp(e, a, t) {
      t = t != null ? t.concat([e]) : null, Fs(4, 4, Ap.bind(null, a, e), t);
    }
    function wi() {
    }
    function Tp(e, a) {
      var t = re();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      return a !== null && hi(a, l[1]) ? l[0] : (t.memoizedState = [e, a], e);
    }
    function Bp(e, a) {
      var t = re();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      if (a !== null && hi(a, l[1]))
        return l[0];
      if (l = e(), Wt) {
        ft(!0);
        try {
          e();
        } finally {
          ft(!1);
        }
      }
      return t.memoizedState = [l, a], l;
    }
    function vi(e, a, t) {
      return t === void 0 || (Xa & 1073741824) !== 0 && (P & 261930) === 0 ? e.memoizedState = a : (e.memoizedState = t, e = ym(), E.lanes |= e, vt |= e, t);
    }
    function Dp(e, a, t, l) {
      return Je(t, a) ? t : Hl.current !== null ? (e = vi(e, t, l), Je(e, a) || (me = !0), e) : (Xa & 42) === 0 || (Xa & 1073741824) !== 0 && (P & 261930) === 0 ? (me = !0, e.memoizedState = t) : (e = ym(), E.lanes |= e, vt |= e, a);
    }
    function Rp(e, a, t, l, o) {
      var u = _.p;
      _.p = u !== 0 && 8 > u ? u : 8;
      var s = B.T, f = {};
      B.T = f, ki(e, !1, a, t);
      try {
        var r = o(), d = B.S;
        if (d !== null && d(f, r), r !== null && typeof r == "object" && typeof r.then == "function") {
          var h = Q0(
            r,
            l
          );
          Mo(
            e,
            a,
            h,
            Qe(e)
          );
        } else
          Mo(
            e,
            a,
            l,
            Qe(e)
          );
      } catch (L) {
        Mo(
          e,
          a,
          { then: function() {
          }, status: "rejected", reason: L },
          Qe()
        );
      } finally {
        _.p = u, s !== null && f.types !== null && (s.types = f.types), B.T = s;
      }
    }
    function lg() {
    }
    function kr(e, a, t, l) {
      if (e.tag !== 5) throw Error(b(476));
      var o = Op(e).queue;
      Rp(
        e,
        o,
        a,
        zt,
        t === null ? lg : function() {
          return Ep(e), t(l);
        }
      );
    }
    function Op(e) {
      var a = e.memoizedState;
      if (a !== null) return a;
      a = {
        memoizedState: zt,
        baseState: zt,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Va,
          lastRenderedState: zt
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
          lastRenderedReducer: Va,
          lastRenderedState: t
        },
        next: null
      }, e.memoizedState = a, e = e.alternate, e !== null && (e.memoizedState = a), a;
    }
    function Ep(e) {
      var a = Op(e);
      a.next === null && (a = e.alternate.memoizedState), Mo(
        e,
        a.next.queue,
        {},
        Qe()
      );
    }
    function Ii() {
      return Ae(Vo);
    }
    function Hp() {
      return re().memoizedState;
    }
    function Up() {
      return re().memoizedState;
    }
    function og(e) {
      for (var a = e.return; a !== null; ) {
        switch (a.tag) {
          case 24:
          case 3:
            var t = Qe();
            e = mt(t);
            var l = ht(a, e, t);
            l !== null && (Fe(l, a, t), Io(l, a, t)), a = { cache: di() }, e.payload = a;
            return;
        }
        a = a.return;
      }
    }
    function ug(e, a, t) {
      var l = Qe();
      t = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Gs(e) ? zp(a, t) : (t = si(e, a, t, l), t !== null && (Fe(t, e, l), Np(t, a, l)));
    }
    function qp(e, a, t) {
      var l = Qe();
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
      if (Gs(e)) zp(a, o);
      else {
        var u = e.alternate;
        if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = a.lastRenderedReducer, u !== null))
          try {
            var s = a.lastRenderedState, f = u(s, t);
            if (o.hasEagerState = !0, o.eagerState = f, Je(f, s))
              return qs(e, a, o, 0), Y === null && Us(), !1;
          } catch {
          }
        if (t = si(e, a, o, l), t !== null)
          return Fe(t, e, l), Np(t, a, l), !0;
      }
      return !1;
    }
    function ki(e, a, t, l) {
      if (l = {
        lane: 2,
        revertLane: Hi(),
        gesture: null,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Gs(e)) {
        if (a) throw Error(b(479));
      } else
        a = si(
          e,
          t,
          l,
          2
        ), a !== null && Fe(a, e, 2);
    }
    function Gs(e) {
      var a = e.alternate;
      return e === E || a !== null && a === E;
    }
    function zp(e, a) {
      Tl = hs = !0;
      var t = e.pending;
      t === null ? a.next = a : (a.next = t.next, t.next = a), e.pending = a;
    }
    function Np(e, a, t) {
      if ((t & 4194048) !== 0) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, vc(e, t);
      }
    }
    var Go = {
      readContext: Ae,
      use: Ps,
      useCallback: ue,
      useContext: ue,
      useEffect: ue,
      useImperativeHandle: ue,
      useLayoutEffect: ue,
      useInsertionEffect: ue,
      useMemo: ue,
      useReducer: ue,
      useRef: ue,
      useState: ue,
      useDebugValue: ue,
      useDeferredValue: ue,
      useTransition: ue,
      useSyncExternalStore: ue,
      useId: ue,
      useHostTransitionStatus: ue,
      useFormState: ue,
      useActionState: ue,
      useOptimistic: ue,
      useMemoCache: ue,
      useCacheRefresh: ue
    };
    Go.useEffectEvent = ue;
    var Pp = {
      readContext: Ae,
      use: Ps,
      useCallback: function(e, a) {
        return Ue().memoizedState = [
          e,
          a === void 0 ? null : a
        ], e;
      },
      useContext: Ae,
      useEffect: wn,
      useImperativeHandle: function(e, a, t) {
        t = t != null ? t.concat([e]) : null, Yu(
          4194308,
          4,
          Ap.bind(null, a, e),
          t
        );
      },
      useLayoutEffect: function(e, a) {
        return Yu(4194308, 4, e, a);
      },
      useInsertionEffect: function(e, a) {
        Yu(4, 2, e, a);
      },
      useMemo: function(e, a) {
        var t = Ue();
        a = a === void 0 ? null : a;
        var l = e();
        if (Wt) {
          ft(!0);
          try {
            e();
          } finally {
            ft(!1);
          }
        }
        return t.memoizedState = [l, a], l;
      },
      useReducer: function(e, a, t) {
        var l = Ue();
        if (t !== void 0) {
          var o = t(a);
          if (Wt) {
            ft(!0);
            try {
              t(a);
            } finally {
              ft(!1);
            }
          }
        } else o = a;
        return l.memoizedState = l.baseState = o, e = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: o
        }, l.queue = e, e = e.dispatch = ug.bind(
          null,
          E,
          e
        ), [l.memoizedState, e];
      },
      useRef: function(e) {
        var a = Ue();
        return e = { current: e }, a.memoizedState = e;
      },
      useState: function(e) {
        e = vr(e);
        var a = e.queue, t = qp.bind(null, E, a);
        return a.dispatch = t, [e.memoizedState, t];
      },
      useDebugValue: wi,
      useDeferredValue: function(e, a) {
        var t = Ue();
        return vi(t, e, a);
      },
      useTransition: function() {
        var e = vr(!1);
        return e = Rp.bind(
          null,
          E,
          e.queue,
          !0,
          !1
        ), Ue().memoizedState = e, [!1, e];
      },
      useSyncExternalStore: function(e, a, t) {
        var l = E, o = Ue();
        if (F) {
          if (t === void 0)
            throw Error(b(407));
          t = t();
        } else {
          if (t = a(), Y === null)
            throw Error(b(349));
          (P & 127) !== 0 || pp(l, a, t);
        }
        o.memoizedState = t;
        var u = { value: t, getSnapshot: a };
        return o.queue = u, wn(hp.bind(null, l, u, e), [
          e
        ]), l.flags |= 2048, Ul(
          9,
          { destroy: void 0 },
          mp.bind(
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
        var e = Ue(), a = Y.identifierPrefix;
        if (F) {
          var t = Ca, l = Sa;
          t = (l & ~(1 << 32 - Ze(l) - 1)).toString(32) + t, a = "_" + a + "R_" + t, t = gs++, 0 < t && (a += "H" + t.toString(32)), a += "_";
        } else
          t = J0++, a = "_" + a + "r_" + t.toString(32) + "_";
        return e.memoizedState = a;
      },
      useHostTransitionStatus: Ii,
      useFormState: Sn,
      useActionState: Sn,
      useOptimistic: function(e) {
        var a = Ue();
        a.memoizedState = a.baseState = e;
        var t = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null
        };
        return a.queue = t, a = ki.bind(
          null,
          E,
          !0,
          t
        ), t.dispatch = a, [e, a];
      },
      useMemoCache: Si,
      useCacheRefresh: function() {
        return Ue().memoizedState = og.bind(
          null,
          E
        );
      },
      useEffectEvent: function(e) {
        var a = Ue(), t = { impl: e };
        return a.memoizedState = t, function() {
          if ((G & 2) !== 0)
            throw Error(b(440));
          return t.impl.apply(void 0, arguments);
        };
      }
    }, Ai = {
      readContext: Ae,
      use: Ps,
      useCallback: Tp,
      useContext: Ae,
      useEffect: bi,
      useImperativeHandle: Mp,
      useInsertionEffect: Ip,
      useLayoutEffect: kp,
      useMemo: Bp,
      useReducer: ju,
      useRef: wp,
      useState: function() {
        return ju(Va);
      },
      useDebugValue: wi,
      useDeferredValue: function(e, a) {
        var t = re();
        return Dp(
          t,
          j.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = ju(Va)[0], a = re().memoizedState;
        return [
          typeof e == "boolean" ? e : au(e),
          a
        ];
      },
      useSyncExternalStore: cp,
      useId: Hp,
      useHostTransitionStatus: Ii,
      useFormState: Cn,
      useActionState: Cn,
      useOptimistic: function(e, a) {
        var t = re();
        return yp(t, j, e, a);
      },
      useMemoCache: Si,
      useCacheRefresh: Up
    };
    Ai.useEffectEvent = vp;
    var Fp = {
      readContext: Ae,
      use: Ps,
      useCallback: Tp,
      useContext: Ae,
      useEffect: bi,
      useImperativeHandle: Mp,
      useInsertionEffect: Ip,
      useLayoutEffect: kp,
      useMemo: Bp,
      useReducer: Ef,
      useRef: wp,
      useState: function() {
        return Ef(Va);
      },
      useDebugValue: wi,
      useDeferredValue: function(e, a) {
        var t = re();
        return j === null ? vi(t, e, a) : Dp(
          t,
          j.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = Ef(Va)[0], a = re().memoizedState;
        return [
          typeof e == "boolean" ? e : au(e),
          a
        ];
      },
      useSyncExternalStore: cp,
      useId: Hp,
      useHostTransitionStatus: Ii,
      useFormState: bn,
      useActionState: bn,
      useOptimistic: function(e, a) {
        var t = re();
        return j !== null ? yp(t, j, e, a) : (t.baseState = e, [e, t.queue.dispatch]);
      },
      useMemoCache: Si,
      useCacheRefresh: Up
    };
    Fp.useEffectEvent = vp;
    function Hf(e, a, t, l) {
      a = e.memoizedState, t = t(l, a), t = t == null ? a : ae({}, a, t), e.memoizedState = t, e.lanes === 0 && (e.updateQueue.baseState = t);
    }
    var Ar = {
      enqueueSetState: function(e, a, t) {
        e = e._reactInternals;
        var l = Qe(), o = mt(l);
        o.payload = a, t != null && (o.callback = t), a = ht(e, o, l), a !== null && (Fe(a, e, l), Io(a, e, l));
      },
      enqueueReplaceState: function(e, a, t) {
        e = e._reactInternals;
        var l = Qe(), o = mt(l);
        o.tag = 1, o.payload = a, t != null && (o.callback = t), a = ht(e, o, l), a !== null && (Fe(a, e, l), Io(a, e, l));
      },
      enqueueForceUpdate: function(e, a) {
        e = e._reactInternals;
        var t = Qe(), l = mt(t);
        l.tag = 2, a != null && (l.callback = a), a = ht(e, l, t), a !== null && (Fe(a, e, t), Io(a, e, t));
      }
    };
    function vn(e, a, t, l, o, u, s) {
      return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, s) : a.prototype && a.prototype.isPureReactComponent ? !qo(t, l) || !qo(o, u) : !0;
    }
    function In(e, a, t, l) {
      e = a.state, typeof a.componentWillReceiveProps == "function" && a.componentWillReceiveProps(t, l), typeof a.UNSAFE_componentWillReceiveProps == "function" && a.UNSAFE_componentWillReceiveProps(t, l), a.state !== e && Ar.enqueueReplaceState(a, a.state, null);
    }
    function Kt(e, a) {
      var t = a;
      if ("ref" in a) {
        t = {};
        for (var l in a)
          l !== "ref" && (t[l] = a[l]);
      }
      if (e = e.defaultProps) {
        t === a && (t = ae({}, t));
        for (var o in e)
          t[o] === void 0 && (t[o] = e[o]);
      }
      return t;
    }
    function Gp(e) {
      rs(e);
    }
    function _p(e) {
      console.error(e);
    }
    function Xp(e) {
      rs(e);
    }
    function Ls(e, a) {
      try {
        var t = e.onUncaughtError;
        t(a.value, { componentStack: a.stack });
      } catch (l) {
        setTimeout(function() {
          throw l;
        });
      }
    }
    function kn(e, a, t) {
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
    function Mr(e, a, t) {
      return t = mt(t), t.tag = 3, t.payload = { element: null }, t.callback = function() {
        Ls(e, a);
      }, t;
    }
    function Vp(e) {
      return e = mt(e), e.tag = 3, e;
    }
    function Wp(e, a, t, l) {
      var o = t.type.getDerivedStateFromError;
      if (typeof o == "function") {
        var u = l.value;
        e.payload = function() {
          return o(u);
        }, e.callback = function() {
          kn(a, t, l);
        };
      }
      var s = t.stateNode;
      s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
        kn(a, t, l), typeof o != "function" && (gt === null ? gt = /* @__PURE__ */ new Set([this]) : gt.add(this));
        var f = l.stack;
        this.componentDidCatch(l.value, {
          componentStack: f !== null ? f : ""
        });
      });
    }
    function sg(e, a, t, l, o) {
      if (t.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
        if (a = t.alternate, a !== null && Xl(
          a,
          t,
          o,
          !0
        ), t = $e.current, t !== null) {
          switch (t.tag) {
            case 31:
            case 13:
              return ra === null ? bs() : t.alternate === null && se === 0 && (se = 3), t.flags &= -257, t.flags |= 65536, t.lanes = o, l === cs ? t.flags |= 16384 : (a = t.updateQueue, a === null ? t.updateQueue = /* @__PURE__ */ new Set([l]) : a.add(l), Wf(e, l, o)), !1;
            case 22:
              return t.flags |= 65536, l === cs ? t.flags |= 16384 : (a = t.updateQueue, a === null ? (a = {
                transitions: null,
                markerInstances: null,
                retryQueue: /* @__PURE__ */ new Set([l])
              }, t.updateQueue = a) : (t = a.retryQueue, t === null ? a.retryQueue = /* @__PURE__ */ new Set([l]) : t.add(l)), Wf(e, l, o)), !1;
          }
          throw Error(b(435, t.tag));
        }
        return Wf(e, l, o), bs(), !1;
      }
      if (F)
        return a = $e.current, a !== null ? ((a.flags & 65536) === 0 && (a.flags |= 256), a.flags |= 65536, a.lanes = o, l !== hr && (e = Error(b(422), { cause: l }), No(sa(e, t)))) : (l !== hr && (a = Error(b(423), {
          cause: l
        }), No(
          sa(a, t)
        )), e = e.current.alternate, e.flags |= 65536, o &= -o, e.lanes |= o, l = sa(l, t), o = Mr(
          e.stateNode,
          l,
          o
        ), Of(e, o), se !== 4 && (se = 2)), !1;
      var u = Error(b(520), { cause: l });
      if (u = sa(u, t), Do === null ? Do = [u] : Do.push(u), se !== 4 && (se = 2), a === null) return !0;
      l = sa(l, t), t = a;
      do {
        switch (t.tag) {
          case 3:
            return t.flags |= 65536, e = o & -o, t.lanes |= e, e = Mr(t.stateNode, l, e), Of(t, e), !1;
          case 1:
            if (a = t.type, u = t.stateNode, (t.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (gt === null || !gt.has(u))))
              return t.flags |= 65536, o &= -o, t.lanes |= o, o = Vp(o), Wp(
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
    var Mi = Error(b(461)), me = !1;
    function ve(e, a, t, l) {
      a.child = e === null ? sp(a, null, t, l) : Vt(
        a,
        e.child,
        t,
        l
      );
    }
    function An(e, a, t, l, o) {
      t = t.render;
      var u = a.ref;
      if ("ref" in l) {
        var s = {};
        for (var f in l)
          f !== "ref" && (s[f] = l[f]);
      } else s = l;
      return Xt(a), l = gi(
        e,
        a,
        t,
        s,
        u,
        o
      ), f = Li(), e !== null && !me ? (yi(e, a, o), Wa(e, a, o)) : (F && f && ri(a), a.flags |= 1, ve(e, a, l, o), a.child);
    }
    function Mn(e, a, t, l, o) {
      if (e === null) {
        var u = t.type;
        return typeof u == "function" && !fi(u) && u.defaultProps === void 0 && t.compare === null ? (a.tag = 15, a.type = u, Kp(
          e,
          a,
          u,
          l,
          o
        )) : (e = Wu(
          t.type,
          null,
          l,
          a,
          a.mode,
          o
        ), e.ref = a.ref, e.return = a, a.child = e);
      }
      if (u = e.child, !Ti(e, o)) {
        var s = u.memoizedProps;
        if (t = t.compare, t = t !== null ? t : qo, t(s, l) && e.ref === a.ref)
          return Wa(e, a, o);
      }
      return a.flags |= 1, e = Pa(u, l), e.ref = a.ref, e.return = a, a.child = e;
    }
    function Kp(e, a, t, l, o) {
      if (e !== null) {
        var u = e.memoizedProps;
        if (qo(u, l) && e.ref === a.ref)
          if (me = !1, a.pendingProps = l = u, Ti(e, o))
            (e.flags & 131072) !== 0 && (me = !0);
          else
            return a.lanes = e.lanes, Wa(e, a, o);
      }
      return Tr(
        e,
        a,
        t,
        l,
        o
      );
    }
    function jp(e, a, t, l) {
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
          return Tn(
            e,
            a,
            u,
            t,
            l
          );
        }
        if ((t & 536870912) !== 0)
          a.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Ku(
            a,
            u !== null ? u.cachePool : null
          ), u !== null ? Ln(a, u) : br(), ip(a);
        else
          return l = a.lanes = 536870912, Tn(
            e,
            a,
            u !== null ? u.baseLanes | t : t,
            t,
            l
          );
      } else
        u !== null ? (Ku(a, u.cachePool), Ln(a, u), ut(a), a.memoizedState = null) : (e !== null && Ku(a, null), br(), ut(a));
      return ve(e, a, o, t), a.child;
    }
    function xo(e, a) {
      return e !== null && e.tag === 22 || a.stateNode !== null || (a.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), a.sibling;
    }
    function Tn(e, a, t, l, o) {
      var u = ni();
      return u = u === null ? null : { parent: pe._currentValue, pool: u }, a.memoizedState = {
        baseLanes: t,
        cachePool: u
      }, e !== null && Ku(a, null), br(), ip(a), e !== null && Xl(e, a, l, !0), a.childLanes = o, null;
    }
    function Zu(e, a) {
      return a = ys(
        { mode: a.mode, children: a.children },
        e.mode
      ), a.ref = e.ref, e.child = a, a.return = e, a;
    }
    function Bn(e, a, t) {
      return Vt(a, e.child, null, t), e = Zu(a, a.pendingProps), e.flags |= 2, Ve(a), a.memoizedState = null, e;
    }
    function fg(e, a, t) {
      var l = a.pendingProps, o = (a.flags & 128) !== 0;
      if (a.flags &= -129, e === null) {
        if (F) {
          if (l.mode === "hidden")
            return e = Zu(a, l), a.lanes = 536870912, xo(null, e);
          if (wr(a), (e = ee) ? (e = Pm(
            e,
            fa
          ), e = e !== null && e.data === "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: Ct !== null ? { id: Sa, overflow: Ca } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = $c(e), t.return = a, a.child = t, ke = a, ee = null)) : e = null, e === null) throw bt(a);
          return a.lanes = 536870912, null;
        }
        return Zu(a, l);
      }
      var u = e.memoizedState;
      if (u !== null) {
        var s = u.dehydrated;
        if (wr(a), o)
          if (a.flags & 256)
            a.flags &= -257, a = Bn(
              e,
              a,
              t
            );
          else if (a.memoizedState !== null)
            a.child = e.child, a.flags |= 128, a = null;
          else throw Error(b(558));
        else if (me || Xl(e, a, t, !1), o = (t & e.childLanes) !== 0, me || o) {
          if (l = Y, l !== null && (s = Ic(l, t), s !== 0 && s !== u.retryLane))
            throw u.retryLane = s, Qt(e, s), Fe(l, e, s), Mi;
          bs(), a = Bn(
            e,
            a,
            t
          );
        } else
          e = u.treeContext, ee = ia(s.nextSibling), ke = a, F = !0, pt = null, fa = !1, e !== null && ap(a, e), a = Zu(a, l), a.flags |= 4096;
        return a;
      }
      return e = Pa(e.child, {
        mode: l.mode,
        children: l.children
      }), e.ref = a.ref, a.child = e, e.return = a, e;
    }
    function Qu(e, a) {
      var t = a.ref;
      if (t === null)
        e !== null && e.ref !== null && (a.flags |= 4194816);
      else {
        if (typeof t != "function" && typeof t != "object")
          throw Error(b(284));
        (e === null || e.ref !== t) && (a.flags |= 4194816);
      }
    }
    function Tr(e, a, t, l, o) {
      return Xt(a), t = gi(
        e,
        a,
        t,
        l,
        void 0,
        o
      ), l = Li(), e !== null && !me ? (yi(e, a, o), Wa(e, a, o)) : (F && l && ri(a), a.flags |= 1, ve(e, a, t, o), a.child);
    }
    function Dn(e, a, t, l, o, u) {
      return Xt(a), a.updateQueue = null, t = np(
        a,
        l,
        t,
        o
      ), dp(e), l = Li(), e !== null && !me ? (yi(e, a, u), Wa(e, a, u)) : (F && l && ri(a), a.flags |= 1, ve(e, a, t, u), a.child);
    }
    function Rn(e, a, t, l, o) {
      if (Xt(a), a.stateNode === null) {
        var u = Sl, s = t.contextType;
        typeof s == "object" && s !== null && (u = Ae(s)), u = new t(l, u), a.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Ar, a.stateNode = u, u._reactInternals = a, u = a.stateNode, u.props = l, u.state = a.memoizedState, u.refs = {}, pi(a), s = t.contextType, u.context = typeof s == "object" && s !== null ? Ae(s) : Sl, u.state = a.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (Hf(
          a,
          t,
          s,
          l
        ), u.state = a.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (s = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), s !== u.state && Ar.enqueueReplaceState(u, u.state, null), Ao(a, l, u, o), ko(), u.state = a.memoizedState), typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !0;
      } else if (e === null) {
        u = a.stateNode;
        var f = a.memoizedProps, r = Kt(t, f);
        u.props = r;
        var d = u.context, h = t.contextType;
        s = Sl, typeof h == "object" && h !== null && (s = Ae(h));
        var L = t.getDerivedStateFromProps;
        h = typeof L == "function" || typeof u.getSnapshotBeforeUpdate == "function", f = a.pendingProps !== f, h || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f || d !== s) && In(
          a,
          u,
          l,
          s
        ), tt = !1;
        var i = a.memoizedState;
        u.state = i, Ao(a, l, u, o), ko(), d = a.memoizedState, f || i !== d || tt ? (typeof L == "function" && (Hf(
          a,
          t,
          L,
          l
        ), d = a.memoizedState), (r = tt || vn(
          a,
          t,
          r,
          l,
          i,
          d,
          s
        )) ? (h || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (a.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), a.memoizedProps = l, a.memoizedState = d), u.props = l, u.state = d, u.context = s, l = r) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !1);
      } else {
        u = a.stateNode, Sr(e, a), s = a.memoizedProps, h = Kt(t, s), u.props = h, L = a.pendingProps, i = u.context, d = t.contextType, r = Sl, typeof d == "object" && d !== null && (r = Ae(d)), f = t.getDerivedStateFromProps, (d = typeof f == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s !== L || i !== r) && In(
          a,
          u,
          l,
          r
        ), tt = !1, i = a.memoizedState, u.state = i, Ao(a, l, u, o), ko();
        var m = a.memoizedState;
        s !== L || i !== m || tt || e !== null && e.dependencies !== null && ns(e.dependencies) ? (typeof f == "function" && (Hf(
          a,
          t,
          f,
          l
        ), m = a.memoizedState), (h = tt || vn(
          a,
          t,
          h,
          l,
          i,
          m,
          r
        ) || e !== null && e.dependencies !== null && ns(e.dependencies)) ? (d || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, m, r), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
          l,
          m,
          r
        )), typeof u.componentDidUpdate == "function" && (a.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (a.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && i === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && i === e.memoizedState || (a.flags |= 1024), a.memoizedProps = l, a.memoizedState = m), u.props = l, u.state = m, u.context = r, l = h) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && i === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && i === e.memoizedState || (a.flags |= 1024), l = !1);
      }
      return u = l, Qu(e, a), l = (a.flags & 128) !== 0, u || l ? (u = a.stateNode, t = l && typeof t.getDerivedStateFromError != "function" ? null : u.render(), a.flags |= 1, e !== null && l ? (a.child = Vt(
        a,
        e.child,
        null,
        o
      ), a.child = Vt(
        a,
        null,
        t,
        o
      )) : ve(e, a, t, o), a.memoizedState = u.state, e = a.child) : e = Wa(
        e,
        a,
        o
      ), e;
    }
    function On(e, a, t, l) {
      return _t(), a.flags |= 256, ve(e, a, t, l), a.child;
    }
    var Uf = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    };
    function qf(e) {
      return { baseLanes: e, cachePool: lp() };
    }
    function zf(e, a, t) {
      return e = e !== null ? e.childLanes & ~t : 0, a && (e |= Ke), e;
    }
    function Yp(e, a, t) {
      var l = a.pendingProps, o = !1, u = (a.flags & 128) !== 0, s;
      if ((s = u) || (s = e !== null && e.memoizedState === null ? !1 : (fe.current & 2) !== 0), s && (o = !0, a.flags &= -129), s = (a.flags & 32) !== 0, a.flags &= -33, e === null) {
        if (F) {
          if (o ? ot(a) : ut(a), (e = ee) ? (e = Pm(
            e,
            fa
          ), e = e !== null && e.data !== "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: Ct !== null ? { id: Sa, overflow: Ca } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = $c(e), t.return = a, a.child = t, ke = a, ee = null)) : e = null, e === null) throw bt(a);
          return _r(e) ? a.lanes = 32 : a.lanes = 536870912, null;
        }
        var f = l.children;
        return l = l.fallback, o ? (ut(a), o = a.mode, f = ys(
          { mode: "hidden", children: f },
          o
        ), l = Nt(
          l,
          o,
          t,
          null
        ), f.return = a, l.return = a, f.sibling = l, a.child = f, l = a.child, l.memoizedState = qf(t), l.childLanes = zf(
          e,
          s,
          t
        ), a.memoizedState = Uf, xo(null, l)) : (ot(a), Br(a, f));
      }
      var r = e.memoizedState;
      if (r !== null && (f = r.dehydrated, f !== null)) {
        if (u)
          a.flags & 256 ? (ot(a), a.flags &= -257, a = Nf(
            e,
            a,
            t
          )) : a.memoizedState !== null ? (ut(a), a.child = e.child, a.flags |= 128, a = null) : (ut(a), f = l.fallback, o = a.mode, l = ys(
            { mode: "visible", children: l.children },
            o
          ), f = Nt(
            f,
            o,
            t,
            null
          ), f.flags |= 2, l.return = a, f.return = a, l.sibling = f, a.child = l, Vt(
            a,
            e.child,
            null,
            t
          ), l = a.child, l.memoizedState = qf(t), l.childLanes = zf(
            e,
            s,
            t
          ), a.memoizedState = Uf, a = xo(null, l));
        else if (ot(a), _r(f)) {
          if (s = f.nextSibling && f.nextSibling.dataset, s) var d = s.dgst;
          s = d, l = Error(b(419)), l.stack = "", l.digest = s, No({ value: l, source: null, stack: null }), a = Nf(
            e,
            a,
            t
          );
        } else if (me || Xl(e, a, t, !1), s = (t & e.childLanes) !== 0, me || s) {
          if (s = Y, s !== null && (l = Ic(s, t), l !== 0 && l !== r.retryLane))
            throw r.retryLane = l, Qt(e, l), Fe(s, e, l), Mi;
          Gr(f) || bs(), a = Nf(
            e,
            a,
            t
          );
        } else
          Gr(f) ? (a.flags |= 192, a.child = e.child, a = null) : (e = r.treeContext, ee = ia(
            f.nextSibling
          ), ke = a, F = !0, pt = null, fa = !1, e !== null && ap(a, e), a = Br(
            a,
            l.children
          ), a.flags |= 4096);
        return a;
      }
      return o ? (ut(a), f = l.fallback, o = a.mode, r = e.child, d = r.sibling, l = Pa(r, {
        mode: "hidden",
        children: l.children
      }), l.subtreeFlags = r.subtreeFlags & 65011712, d !== null ? f = Pa(
        d,
        f
      ) : (f = Nt(
        f,
        o,
        t,
        null
      ), f.flags |= 2), f.return = a, l.return = a, l.sibling = f, a.child = l, xo(null, l), l = a.child, f = e.child.memoizedState, f === null ? f = qf(t) : (o = f.cachePool, o !== null ? (r = pe._currentValue, o = o.parent !== r ? { parent: r, pool: r } : o) : o = lp(), f = {
        baseLanes: f.baseLanes | t,
        cachePool: o
      }), l.memoizedState = f, l.childLanes = zf(
        e,
        s,
        t
      ), a.memoizedState = Uf, xo(e.child, l)) : (ot(a), t = e.child, e = t.sibling, t = Pa(t, {
        mode: "visible",
        children: l.children
      }), t.return = a, t.sibling = null, e !== null && (s = a.deletions, s === null ? (a.deletions = [e], a.flags |= 16) : s.push(e)), a.child = t, a.memoizedState = null, t);
    }
    function Br(e, a) {
      return a = ys(
        { mode: "visible", children: a },
        e.mode
      ), a.return = e, e.child = a;
    }
    function ys(e, a) {
      return e = We(22, e, null, a), e.lanes = 0, e;
    }
    function Nf(e, a, t) {
      return Vt(a, e.child, null, t), e = Br(
        a,
        a.pendingProps.children
      ), e.flags |= 2, a.memoizedState = null, e;
    }
    function En(e, a, t) {
      e.lanes |= a;
      var l = e.alternate;
      l !== null && (l.lanes |= a), Lr(e.return, a, t);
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
    function Zp(e, a, t) {
      var l = a.pendingProps, o = l.revealOrder, u = l.tail;
      l = l.children;
      var s = fe.current, f = (s & 2) !== 0;
      if (f ? (s = s & 1 | 2, a.flags |= 128) : s &= 1, Z(fe, s), ve(e, a, l, t), l = F ? zo : 0, !f && e !== null && (e.flags & 128) !== 0)
        e: for (e = a.child; e !== null; ) {
          if (e.tag === 13)
            e.memoizedState !== null && En(e, t, a);
          else if (e.tag === 19)
            En(e, t, a);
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
            e = t.alternate, e !== null && ms(e) === null && (o = t), t = t.sibling;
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
            if (e = o.alternate, e !== null && ms(e) === null) {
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
    function Wa(e, a, t) {
      if (e !== null && (a.dependencies = e.dependencies), vt |= a.lanes, (t & a.childLanes) === 0)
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
        throw Error(b(153));
      if (a.child !== null) {
        for (e = a.child, t = Pa(e, e.pendingProps), a.child = t, t.return = a; e.sibling !== null; )
          e = e.sibling, t = t.sibling = Pa(e, e.pendingProps), t.return = a;
        t.sibling = null;
      }
      return a.child;
    }
    function Ti(e, a) {
      return (e.lanes & a) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && ns(e)));
    }
    function rg(e, a, t) {
      switch (a.tag) {
        case 3:
          os(a, a.stateNode.containerInfo), lt(a, pe, e.memoizedState.cache), _t();
          break;
        case 27:
        case 5:
          or(a);
          break;
        case 4:
          os(a, a.stateNode.containerInfo);
          break;
        case 10:
          lt(
            a,
            a.type,
            a.memoizedProps.value
          );
          break;
        case 31:
          if (a.memoizedState !== null)
            return a.flags |= 128, wr(a), null;
          break;
        case 13:
          var l = a.memoizedState;
          if (l !== null)
            return l.dehydrated !== null ? (ot(a), a.flags |= 128, null) : (t & a.child.childLanes) !== 0 ? Yp(e, a, t) : (ot(a), e = Wa(
              e,
              a,
              t
            ), e !== null ? e.sibling : null);
          ot(a);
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
              return Zp(
                e,
                a,
                t
              );
            a.flags |= 128;
          }
          if (o = a.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), Z(fe, fe.current), l) break;
          return null;
        case 22:
          return a.lanes = 0, jp(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          lt(a, pe, e.memoizedState.cache);
      }
      return Wa(e, a, t);
    }
    function Qp(e, a, t) {
      if (e !== null)
        if (e.memoizedProps !== a.pendingProps)
          me = !0;
        else {
          if (!Ti(e, t) && (a.flags & 128) === 0)
            return me = !1, rg(
              e,
              a,
              t
            );
          me = (e.flags & 131072) !== 0;
        }
      else
        me = !1, F && (a.flags & 1048576) !== 0 && ep(a, zo, a.index);
      switch (a.lanes = 0, a.tag) {
        case 16:
          e: {
            var l = a.pendingProps;
            if (e = Ut(a.elementType), a.type = e, typeof e == "function")
              fi(e) ? (l = Kt(e, l), a.tag = 1, a = Rn(
                null,
                a,
                e,
                l,
                t
              )) : (a.tag = 0, a = Tr(
                null,
                a,
                e,
                l,
                t
              ));
            else {
              if (e != null) {
                var o = e.$$typeof;
                if (o === Kr) {
                  a.tag = 11, a = An(
                    null,
                    a,
                    e,
                    l,
                    t
                  );
                  break e;
                } else if (o === jr) {
                  a.tag = 14, a = Mn(
                    null,
                    a,
                    e,
                    l,
                    t
                  );
                  break e;
                }
              }
              throw a = tr(e) || e, Error(b(306, a, ""));
            }
          }
          return a;
        case 0:
          return Tr(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 1:
          return l = a.type, o = Kt(
            l,
            a.pendingProps
          ), Rn(
            e,
            a,
            l,
            o,
            t
          );
        case 3:
          e: {
            if (os(
              a,
              a.stateNode.containerInfo
            ), e === null) throw Error(b(387));
            l = a.pendingProps;
            var u = a.memoizedState;
            o = u.element, Sr(e, a), Ao(a, l, null, t);
            var s = a.memoizedState;
            if (l = s.cache, lt(a, pe, l), l !== u.cache && yr(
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
                a = On(
                  e,
                  a,
                  l,
                  t
                );
                break e;
              } else if (l !== o) {
                o = sa(
                  Error(b(424)),
                  a
                ), No(o), a = On(
                  e,
                  a,
                  l,
                  t
                );
                break e;
              } else
                for (e = a.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, ee = ia(e.firstChild), ke = a, F = !0, pt = null, fa = !0, t = sp(
                  a,
                  null,
                  l,
                  t
                ), a.child = t; t; )
                  t.flags = t.flags & -3 | 4096, t = t.sibling;
            else {
              if (_t(), l === o) {
                a = Wa(
                  e,
                  a,
                  t
                );
                break e;
              }
              ve(e, a, l, t);
            }
            a = a.child;
          }
          return a;
        case 26:
          return Qu(e, a), e === null ? (t = tc(
            a.type,
            null,
            a.pendingProps,
            null
          )) ? a.memoizedState = t : F || (t = a.type, e = a.pendingProps, l = ks(
            ct.current
          ).createElement(t), l[Ie] = a, l[Ge] = e, Me(l, t, e), be(l), a.stateNode = l) : a.memoizedState = tc(
            a.type,
            e.memoizedProps,
            a.pendingProps,
            e.memoizedState
          ), null;
        case 27:
          return or(a), e === null && F && (l = a.stateNode = Fm(
            a.type,
            a.pendingProps,
            ct.current
          ), ke = a, fa = !0, o = ee, kt(a.type) ? (Xr = o, ee = ia(l.firstChild)) : ee = o), ve(
            e,
            a,
            a.pendingProps.children,
            t
          ), Qu(e, a), e === null && (a.flags |= 4194304), a.child;
        case 5:
          return e === null && F && ((o = l = ee) && (l = Ug(
            l,
            a.type,
            a.pendingProps,
            fa
          ), l !== null ? (a.stateNode = l, ke = a, ee = ia(l.firstChild), fa = !1, o = !0) : o = !1), o || bt(a)), or(a), o = a.type, u = a.pendingProps, s = e !== null ? e.memoizedProps : null, l = u.children, Pr(o, u) ? l = null : s !== null && Pr(o, s) && (a.flags |= 32), a.memoizedState !== null && (o = gi(
            e,
            a,
            $0,
            null,
            null,
            t
          ), Vo._currentValue = o), Qu(e, a), ve(e, a, l, t), a.child;
        case 6:
          return e === null && F && ((e = t = ee) && (t = qg(
            t,
            a.pendingProps,
            fa
          ), t !== null ? (a.stateNode = t, ke = a, ee = null, e = !0) : e = !1), e || bt(a)), null;
        case 13:
          return Yp(e, a, t);
        case 4:
          return os(
            a,
            a.stateNode.containerInfo
          ), l = a.pendingProps, e === null ? a.child = Vt(
            a,
            null,
            l,
            t
          ) : ve(e, a, l, t), a.child;
        case 11:
          return An(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 7:
          return ve(
            e,
            a,
            a.pendingProps,
            t
          ), a.child;
        case 8:
          return ve(
            e,
            a,
            a.pendingProps.children,
            t
          ), a.child;
        case 12:
          return ve(
            e,
            a,
            a.pendingProps.children,
            t
          ), a.child;
        case 10:
          return l = a.pendingProps, lt(a, a.type, l.value), ve(e, a, l.children, t), a.child;
        case 9:
          return o = a.type._context, l = a.pendingProps.children, Xt(a), o = Ae(o), l = l(o), a.flags |= 1, ve(e, a, l, t), a.child;
        case 14:
          return Mn(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 15:
          return Kp(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 19:
          return Zp(e, a, t);
        case 31:
          return fg(e, a, t);
        case 22:
          return jp(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          return Xt(a), l = Ae(pe), e === null ? (o = ni(), o === null && (o = Y, u = di(), o.pooledCache = u, u.refCount++, u !== null && (o.pooledCacheLanes |= t), o = u), a.memoizedState = { parent: l, cache: o }, pi(a), lt(a, pe, o)) : ((e.lanes & t) !== 0 && (Sr(e, a), Ao(a, null, null, t), ko()), o = e.memoizedState, u = a.memoizedState, o.parent !== l ? (o = { parent: l, cache: l }, a.memoizedState = o, a.lanes === 0 && (a.memoizedState = a.updateQueue.baseState = o), lt(a, pe, l)) : (l = u.cache, lt(a, pe, l), l !== o.cache && yr(
            a,
            [pe],
            t,
            !0
          ))), ve(
            e,
            a,
            a.pendingProps.children,
            t
          ), a.child;
        case 29:
          throw a.pendingProps;
      }
      throw Error(b(156, a.tag));
    }
    function Da(e) {
      e.flags |= 4;
    }
    function Ff(e, a, t, l, o) {
      if ((a = (e.mode & 32) !== 0) && (a = !1), a) {
        if (e.flags |= 16777216, (o & 335544128) === o)
          if (e.stateNode.complete) e.flags |= 8192;
          else if (Cm()) e.flags |= 8192;
          else
            throw Ft = cs, ci;
      } else e.flags &= -16777217;
    }
    function Hn(e, a) {
      if (a.type !== "stylesheet" || (a.state.loading & 4) !== 0)
        e.flags &= -16777217;
      else if (e.flags |= 16777216, !Xm(a))
        if (Cm()) e.flags |= 8192;
        else
          throw Ft = cs, ci;
    }
    function Hu(e, a) {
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
    function $(e) {
      var a = e.alternate !== null && e.alternate.child === e.child, t = 0, l = 0;
      if (a)
        for (var o = e.child; o !== null; )
          t |= o.lanes | o.childLanes, l |= o.subtreeFlags & 65011712, l |= o.flags & 65011712, o.return = e, o = o.sibling;
      else
        for (o = e.child; o !== null; )
          t |= o.lanes | o.childLanes, l |= o.subtreeFlags, l |= o.flags, o.return = e, o = o.sibling;
      return e.subtreeFlags |= l, e.childLanes = t, a;
    }
    function ig(e, a, t) {
      var l = a.pendingProps;
      switch (ii(a), a.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return $(a), null;
        case 1:
          return $(a), null;
        case 3:
          return t = a.stateNode, l = null, e !== null && (l = e.memoizedState.cache), a.memoizedState.cache !== l && (a.flags |= 2048), Fa(pe), Dl(), t.pendingContext && (t.context = t.pendingContext, t.pendingContext = null), (e === null || e.child === null) && (rl(a) ? Da(a) : e === null || e.memoizedState.isDehydrated && (a.flags & 256) === 0 || (a.flags |= 1024, Rf())), $(a), null;
        case 26:
          var o = a.type, u = a.memoizedState;
          return e === null ? (Da(a), u !== null ? ($(a), Hn(a, u)) : ($(a), Ff(
            a,
            o,
            null,
            l,
            t
          ))) : u ? u !== e.memoizedState ? (Da(a), $(a), Hn(a, u)) : ($(a), a.flags &= -16777217) : (e = e.memoizedProps, e !== l && Da(a), $(a), Ff(
            a,
            o,
            e,
            l,
            t
          )), null;
        case 27:
          if (us(a), t = ct.current, o = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && Da(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(b(166));
              return $(a), null;
            }
            e = wa.current, rl(a) ? dn(a, e) : (e = Fm(o, l, t), a.stateNode = e, Da(a));
          }
          return $(a), null;
        case 5:
          if (us(a), o = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && Da(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(b(166));
              return $(a), null;
            }
            if (u = wa.current, rl(a))
              dn(a, u);
            else {
              var s = ks(
                ct.current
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
              u[Ie] = a, u[Ge] = l;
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
              e: switch (Me(u, o, l), o) {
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
              l && Da(a);
            }
          }
          return $(a), Ff(
            a,
            a.type,
            e === null ? null : e.memoizedProps,
            a.pendingProps,
            t
          ), null;
        case 6:
          if (e && a.stateNode != null)
            e.memoizedProps !== l && Da(a);
          else {
            if (typeof l != "string" && a.stateNode === null)
              throw Error(b(166));
            if (e = ct.current, rl(a)) {
              if (e = a.stateNode, t = a.memoizedProps, l = null, o = ke, o !== null)
                switch (o.tag) {
                  case 27:
                  case 5:
                    l = o.memoizedProps;
                }
              e[Ie] = a, e = !!(e.nodeValue === t || l !== null && l.suppressHydrationWarning === !0 || qm(e.nodeValue, t)), e || bt(a, !0);
            } else
              e = ks(e).createTextNode(
                l
              ), e[Ie] = a, a.stateNode = e;
          }
          return $(a), null;
        case 31:
          if (t = a.memoizedState, e === null || e.memoizedState !== null) {
            if (l = rl(a), t !== null) {
              if (e === null) {
                if (!l) throw Error(b(318));
                if (e = a.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(b(557));
                e[Ie] = a;
              } else
                _t(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              $(a), e = !1;
            } else
              t = Rf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = t), e = !0;
            if (!e)
              return a.flags & 256 ? (Ve(a), a) : (Ve(a), null);
            if ((a.flags & 128) !== 0)
              throw Error(b(558));
          }
          return $(a), null;
        case 13:
          if (l = a.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (o = rl(a), l !== null && l.dehydrated !== null) {
              if (e === null) {
                if (!o) throw Error(b(318));
                if (o = a.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(b(317));
                o[Ie] = a;
              } else
                _t(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              $(a), o = !1;
            } else
              o = Rf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), o = !0;
            if (!o)
              return a.flags & 256 ? (Ve(a), a) : (Ve(a), null);
          }
          return Ve(a), (a.flags & 128) !== 0 ? (a.lanes = t, a) : (t = l !== null, e = e !== null && e.memoizedState !== null, t && (l = a.child, o = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (o = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== o && (l.flags |= 2048)), t !== e && t && (a.child.flags |= 8192), Hu(a, a.updateQueue), $(a), null);
        case 4:
          return Dl(), e === null && Ui(a.stateNode.containerInfo), $(a), null;
        case 10:
          return Fa(a.type), $(a), null;
        case 19:
          if (we(fe), l = a.memoizedState, l === null) return $(a), null;
          if (o = (a.flags & 128) !== 0, u = l.rendering, u === null)
            if (o) co(l, !1);
            else {
              if (se !== 0 || e !== null && (e.flags & 128) !== 0)
                for (e = a.child; e !== null; ) {
                  if (u = ms(e), u !== null) {
                    for (a.flags |= 128, co(l, !1), e = u.updateQueue, a.updateQueue = e, Hu(a, e), a.subtreeFlags = 0, e = t, t = a.child; t !== null; )
                      Jc(t, e), t = t.sibling;
                    return Z(
                      fe,
                      fe.current & 1 | 2
                    ), F && Ha(a, l.treeForkCount), a.child;
                  }
                  e = e.sibling;
                }
              l.tail !== null && je() > Ss && (a.flags |= 128, o = !0, co(l, !1), a.lanes = 4194304);
            }
          else {
            if (!o)
              if (e = ms(u), e !== null) {
                if (a.flags |= 128, o = !0, e = e.updateQueue, a.updateQueue = e, Hu(a, e), co(l, !0), l.tail === null && l.tailMode === "hidden" && !u.alternate && !F)
                  return $(a), null;
              } else
                2 * je() - l.renderingStartTime > Ss && t !== 536870912 && (a.flags |= 128, o = !0, co(l, !1), a.lanes = 4194304);
            l.isBackwards ? (u.sibling = a.child, a.child = u) : (e = l.last, e !== null ? e.sibling = u : a.child = u, l.last = u);
          }
          return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = je(), e.sibling = null, t = fe.current, Z(
            fe,
            o ? t & 1 | 2 : t & 1
          ), F && Ha(a, l.treeForkCount), e) : ($(a), null);
        case 22:
        case 23:
          return Ve(a), mi(), l = a.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (a.flags |= 8192) : l && (a.flags |= 8192), l ? (t & 536870912) !== 0 && (a.flags & 128) === 0 && ($(a), a.subtreeFlags & 6 && (a.flags |= 8192)) : $(a), t = a.updateQueue, t !== null && Hu(a, t.retryQueue), t = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), l = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (l = a.memoizedState.cachePool.pool), l !== t && (a.flags |= 2048), e !== null && we(Pt), null;
        case 24:
          return t = null, e !== null && (t = e.memoizedState.cache), a.memoizedState.cache !== t && (a.flags |= 2048), Fa(pe), $(a), null;
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(b(156, a.tag));
    }
    function dg(e, a) {
      switch (ii(a), a.tag) {
        case 1:
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 3:
          return Fa(pe), Dl(), e = a.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (a.flags = e & -65537 | 128, a) : null;
        case 26:
        case 27:
        case 5:
          return us(a), null;
        case 31:
          if (a.memoizedState !== null) {
            if (Ve(a), a.alternate === null)
              throw Error(b(340));
            _t();
          }
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 13:
          if (Ve(a), e = a.memoizedState, e !== null && e.dehydrated !== null) {
            if (a.alternate === null)
              throw Error(b(340));
            _t();
          }
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 19:
          return we(fe), null;
        case 4:
          return Dl(), null;
        case 10:
          return Fa(a.type), null;
        case 22:
        case 23:
          return Ve(a), mi(), e !== null && we(Pt), e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 24:
          return Fa(pe), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Jp(e, a) {
      switch (ii(a), a.tag) {
        case 3:
          Fa(pe), Dl();
          break;
        case 26:
        case 27:
        case 5:
          us(a);
          break;
        case 4:
          Dl();
          break;
        case 31:
          a.memoizedState !== null && Ve(a);
          break;
        case 13:
          Ve(a);
          break;
        case 19:
          we(fe);
          break;
        case 10:
          Fa(a.type);
          break;
        case 22:
        case 23:
          Ve(a), mi(), e !== null && we(Pt);
          break;
        case 24:
          Fa(pe);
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
        W(a, a.return, f);
      }
    }
    function wt(e, a, t) {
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
                var r = t, d = f;
                try {
                  d();
                } catch (h) {
                  W(
                    o,
                    r,
                    h
                  );
                }
              }
            }
            l = l.next;
          } while (l !== u);
        }
      } catch (h) {
        W(a, a.return, h);
      }
    }
    function $p(e) {
      var a = e.updateQueue;
      if (a !== null) {
        var t = e.stateNode;
        try {
          rp(a, t);
        } catch (l) {
          W(e, e.return, l);
        }
      }
    }
    function em(e, a, t) {
      t.props = Kt(
        e.type,
        e.memoizedProps
      ), t.state = e.memoizedState;
      try {
        t.componentWillUnmount();
      } catch (l) {
        W(e, a, l);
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
        W(e, a, o);
      }
    }
    function ba(e, a) {
      var t = e.ref, l = e.refCleanup;
      if (t !== null)
        if (typeof l == "function")
          try {
            l();
          } catch (o) {
            W(e, a, o);
          } finally {
            e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
          }
        else if (typeof t == "function")
          try {
            t(null);
          } catch (o) {
            W(e, a, o);
          }
        else t.current = null;
    }
    function am(e) {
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
        W(e, e.return, o);
      }
    }
    function Gf(e, a, t) {
      try {
        var l = e.stateNode;
        Bg(l, e.type, t, a), l[Ge] = a;
      } catch (o) {
        W(e, e.return, o);
      }
    }
    function tm(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && kt(e.type) || e.tag === 4;
    }
    function _f(e) {
      e: for (; ; ) {
        for (; e.sibling === null; ) {
          if (e.return === null || tm(e.return)) return null;
          e = e.return;
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
          if (e.tag === 27 && kt(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
          e.child.return = e, e = e.child;
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function Dr(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? (t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t).insertBefore(e, a) : (a = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.appendChild(e), t = t._reactRootContainer, t != null || a.onclick !== null || (a.onclick = za));
      else if (l !== 4 && (l === 27 && kt(e.type) && (t = e.stateNode, a = null), e = e.child, e !== null))
        for (Dr(e, a, t), e = e.sibling; e !== null; )
          Dr(e, a, t), e = e.sibling;
    }
    function xs(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? t.insertBefore(e, a) : t.appendChild(e);
      else if (l !== 4 && (l === 27 && kt(e.type) && (t = e.stateNode), e = e.child, e !== null))
        for (xs(e, a, t), e = e.sibling; e !== null; )
          xs(e, a, t), e = e.sibling;
    }
    function lm(e) {
      var a = e.stateNode, t = e.memoizedProps;
      try {
        for (var l = e.type, o = a.attributes; o.length; )
          a.removeAttributeNode(o[0]);
        Me(a, l, t), a[Ie] = e, a[Ge] = t;
      } catch (u) {
        W(e, e.return, u);
      }
    }
    var Ua = !1, ce = !1, Xf = !1, Un = typeof WeakSet == "function" ? WeakSet : Set, Ce = null;
    function ng(e, a) {
      if (e = e.containerInfo, zr = Bs, e = Xc(e), oi(e)) {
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
              var s = 0, f = -1, r = -1, d = 0, h = 0, L = e, i = null;
              a: for (; ; ) {
                for (var m; L !== t || o !== 0 && L.nodeType !== 3 || (f = s + o), L !== u || l !== 0 && L.nodeType !== 3 || (r = s + l), L.nodeType === 3 && (s += L.nodeValue.length), (m = L.firstChild) !== null; )
                  i = L, L = m;
                for (; ; ) {
                  if (L === e) break a;
                  if (i === t && ++d === o && (f = s), i === u && ++h === l && (r = s), (m = L.nextSibling) !== null) break;
                  L = i, i = L.parentNode;
                }
                L = m;
              }
              t = f === -1 || r === -1 ? null : { start: f, end: r };
            } else t = null;
          }
        t = t || { start: 0, end: 0 };
      } else t = null;
      for (Nr = { focusedElem: e, selectionRange: t }, Bs = !1, Ce = a; Ce !== null; )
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
                    var x = Kt(
                      t.type,
                      o
                    );
                    e = l.getSnapshotBeforeUpdate(
                      x,
                      u
                    ), l.__reactInternalSnapshotBeforeUpdate = e;
                  } catch (w) {
                    W(
                      t,
                      t.return,
                      w
                    );
                  }
                }
                break;
              case 3:
                if ((e & 1024) !== 0) {
                  if (e = a.stateNode.containerInfo, t = e.nodeType, t === 9)
                    Fr(e);
                  else if (t === 1)
                    switch (e.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        Fr(e);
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
                if ((e & 1024) !== 0) throw Error(b(163));
            }
            if (e = a.sibling, e !== null) {
              e.return = a.return, Ce = e;
              break;
            }
            Ce = a.return;
          }
    }
    function om(e, a, t) {
      var l = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          Oa(e, t), l & 4 && tu(5, t);
          break;
        case 1:
          if (Oa(e, t), l & 4)
            if (e = t.stateNode, a === null)
              try {
                e.componentDidMount();
              } catch (s) {
                W(t, t.return, s);
              }
            else {
              var o = Kt(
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
                W(
                  t,
                  t.return,
                  s
                );
              }
            }
          l & 64 && $p(t), l & 512 && To(t, t.return);
          break;
        case 3:
          if (Oa(e, t), l & 64 && (e = t.updateQueue, e !== null)) {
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
              rp(e, a);
            } catch (s) {
              W(t, t.return, s);
            }
          }
          break;
        case 27:
          a === null && l & 4 && lm(t);
        case 26:
        case 5:
          Oa(e, t), a === null && l & 4 && am(t), l & 512 && To(t, t.return);
          break;
        case 12:
          Oa(e, t);
          break;
        case 31:
          Oa(e, t), l & 4 && fm(e, t);
          break;
        case 13:
          Oa(e, t), l & 4 && rm(e, t), l & 64 && (e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null && (t = Sg.bind(
            null,
            t
          ), zg(e, t))));
          break;
        case 22:
          if (l = t.memoizedState !== null || Ua, !l) {
            a = a !== null && a.memoizedState !== null || ce, o = Ua;
            var u = ce;
            Ua = l, (ce = a) && !u ? Ea(
              e,
              t,
              (t.subtreeFlags & 8772) !== 0
            ) : Oa(e, t), Ua = o, ce = u;
          }
          break;
        case 30:
          break;
        default:
          Oa(e, t);
      }
    }
    function um(e) {
      var a = e.alternate;
      a !== null && (e.alternate = null, um(a)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (a = e.stateNode, a !== null && Jr(a)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
    }
    var oe = null, Ne = !1;
    function Ra(e, a, t) {
      for (t = t.child; t !== null; )
        sm(e, a, t), t = t.sibling;
    }
    function sm(e, a, t) {
      if (Ye && typeof Ye.onCommitFiberUnmount == "function")
        try {
          Ye.onCommitFiberUnmount(Yo, t);
        } catch {
        }
      switch (t.tag) {
        case 26:
          ce || ba(t, a), Ra(
            e,
            a,
            t
          ), t.memoizedState ? t.memoizedState.count-- : t.stateNode && (t = t.stateNode, t.parentNode.removeChild(t));
          break;
        case 27:
          ce || ba(t, a);
          var l = oe, o = Ne;
          kt(t.type) && (oe = t.stateNode, Ne = !1), Ra(
            e,
            a,
            t
          ), Oo(t.stateNode), oe = l, Ne = o;
          break;
        case 5:
          ce || ba(t, a);
        case 6:
          if (l = oe, o = Ne, oe = null, Ra(
            e,
            a,
            t
          ), oe = l, Ne = o, oe !== null)
            if (Ne)
              try {
                (oe.nodeType === 9 ? oe.body : oe.nodeName === "HTML" ? oe.ownerDocument.body : oe).removeChild(t.stateNode);
              } catch (u) {
                W(
                  t,
                  a,
                  u
                );
              }
            else
              try {
                oe.removeChild(t.stateNode);
              } catch (u) {
                W(
                  t,
                  a,
                  u
                );
              }
          break;
        case 18:
          oe !== null && (Ne ? (e = oe, Qn(
            e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
            t.stateNode
          ), Fl(e)) : Qn(oe, t.stateNode));
          break;
        case 4:
          l = oe, o = Ne, oe = t.stateNode.containerInfo, Ne = !0, Ra(
            e,
            a,
            t
          ), oe = l, Ne = o;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          wt(2, t, a), ce || wt(4, t, a), Ra(
            e,
            a,
            t
          );
          break;
        case 1:
          ce || (ba(t, a), l = t.stateNode, typeof l.componentWillUnmount == "function" && em(
            t,
            a,
            l
          )), Ra(
            e,
            a,
            t
          );
          break;
        case 21:
          Ra(
            e,
            a,
            t
          );
          break;
        case 22:
          ce = (l = ce) || t.memoizedState !== null, Ra(
            e,
            a,
            t
          ), ce = l;
          break;
        default:
          Ra(
            e,
            a,
            t
          );
      }
    }
    function fm(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null))) {
        e = e.dehydrated;
        try {
          Fl(e);
        } catch (t) {
          W(a, a.return, t);
        }
      }
    }
    function rm(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
        try {
          Fl(e);
        } catch (t) {
          W(a, a.return, t);
        }
    }
    function cg(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var a = e.stateNode;
          return a === null && (a = e.stateNode = new Un()), a;
        case 22:
          return e = e.stateNode, a = e._retryCache, a === null && (a = e._retryCache = new Un()), a;
        default:
          throw Error(b(435, e.tag));
      }
    }
    function Uu(e, a) {
      var t = cg(e);
      a.forEach(function(l) {
        if (!t.has(l)) {
          t.add(l);
          var o = Cg.bind(null, e, l);
          l.then(o, o);
        }
      });
    }
    function qe(e, a) {
      var t = a.deletions;
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var o = t[l], u = e, s = a, f = s;
          e: for (; f !== null; ) {
            switch (f.tag) {
              case 27:
                if (kt(f.type)) {
                  oe = f.stateNode, Ne = !1;
                  break e;
                }
                break;
              case 5:
                oe = f.stateNode, Ne = !1;
                break e;
              case 3:
              case 4:
                oe = f.stateNode.containerInfo, Ne = !0;
                break e;
            }
            f = f.return;
          }
          if (oe === null) throw Error(b(160));
          sm(u, s, o), oe = null, Ne = !1, u = o.alternate, u !== null && (u.return = null), o.return = null;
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
          qe(a, e), ze(e), l & 4 && (wt(3, e, e.return), tu(3, e), wt(5, e, e.return));
          break;
        case 1:
          qe(a, e), ze(e), l & 512 && (ce || t === null || ba(t, t.return)), l & 64 && Ua && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (t = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = t === null ? l : t.concat(l))));
          break;
        case 26:
          var o = pa;
          if (qe(a, e), ze(e), l & 512 && (ce || t === null || ba(t, t.return)), l & 4) {
            var u = t !== null ? t.memoizedState : null;
            if (l = e.memoizedState, t === null)
              if (l === null)
                if (e.stateNode === null) {
                  e: {
                    l = e.type, t = e.memoizedProps, o = o.ownerDocument || o;
                    a: switch (l) {
                      case "title":
                        u = o.getElementsByTagName("title")[0], (!u || u[Jo] || u[Ie] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = o.createElement(l), o.head.insertBefore(
                          u,
                          o.querySelector("head > title")
                        )), Me(u, l, t), u[Ie] = e, be(u), l = u;
                        break e;
                      case "link":
                        var s = oc(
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
                        u = o.createElement(l), Me(u, l, t), o.head.appendChild(u);
                        break;
                      case "meta":
                        if (s = oc(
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
                        u = o.createElement(l), Me(u, l, t), o.head.appendChild(u);
                        break;
                      default:
                        throw Error(b(468, l));
                    }
                    u[Ie] = e, be(u), l = u;
                  }
                  e.stateNode = l;
                } else
                  uc(
                    o,
                    e.type,
                    e.stateNode
                  );
              else
                e.stateNode = lc(
                  o,
                  l,
                  e.memoizedProps
                );
            else
              u !== l ? (u === null ? t.stateNode !== null && (t = t.stateNode, t.parentNode.removeChild(t)) : u.count--, l === null ? uc(
                o,
                e.type,
                e.stateNode
              ) : lc(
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
          qe(a, e), ze(e), l & 512 && (ce || t === null || ba(t, t.return)), t !== null && l & 4 && Gf(
            e,
            e.memoizedProps,
            t.memoizedProps
          );
          break;
        case 5:
          if (qe(a, e), ze(e), l & 512 && (ce || t === null || ba(t, t.return)), e.flags & 32) {
            o = e.stateNode;
            try {
              Ol(o, "");
            } catch (x) {
              W(e, e.return, x);
            }
          }
          l & 4 && e.stateNode != null && (o = e.memoizedProps, Gf(
            e,
            o,
            t !== null ? t.memoizedProps : o
          )), l & 1024 && (Xf = !0);
          break;
        case 6:
          if (qe(a, e), ze(e), l & 4) {
            if (e.stateNode === null)
              throw Error(b(162));
            l = e.memoizedProps, t = e.stateNode;
            try {
              t.nodeValue = l;
            } catch (x) {
              W(e, e.return, x);
            }
          }
          break;
        case 3:
          if (es = null, o = pa, pa = As(a.containerInfo), qe(a, e), pa = o, ze(e), l & 4 && t !== null && t.memoizedState.isDehydrated)
            try {
              Fl(a.containerInfo);
            } catch (x) {
              W(e, e.return, x);
            }
          Xf && (Xf = !1, dm(e));
          break;
        case 4:
          l = pa, pa = As(
            e.stateNode.containerInfo
          ), qe(a, e), ze(e), pa = l;
          break;
        case 12:
          qe(a, e), ze(e);
          break;
        case 31:
          qe(a, e), ze(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Uu(e, l)));
          break;
        case 13:
          qe(a, e), ze(e), e.child.flags & 8192 && e.memoizedState !== null != (t !== null && t.memoizedState !== null) && (_s = je()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Uu(e, l)));
          break;
        case 22:
          o = e.memoizedState !== null;
          var r = t !== null && t.memoizedState !== null, d = Ua, h = ce;
          if (Ua = d || o, ce = h || r, qe(a, e), ce = h, Ua = d, ze(e), l & 8192)
            e: for (a = e.stateNode, a._visibility = o ? a._visibility & -2 : a._visibility | 1, o && (t === null || r || Ua || ce || qt(e)), t = null, a = e; ; ) {
              if (a.tag === 5 || a.tag === 26) {
                if (t === null) {
                  r = t = a;
                  try {
                    if (u = r.stateNode, o)
                      s = u.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
                    else {
                      f = r.stateNode;
                      var L = r.memoizedProps.style, i = L != null && L.hasOwnProperty("display") ? L.display : null;
                      f.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
                    }
                  } catch (x) {
                    W(r, r.return, x);
                  }
                }
              } else if (a.tag === 6) {
                if (t === null) {
                  r = a;
                  try {
                    r.stateNode.nodeValue = o ? "" : r.memoizedProps;
                  } catch (x) {
                    W(r, r.return, x);
                  }
                }
              } else if (a.tag === 18) {
                if (t === null) {
                  r = a;
                  try {
                    var m = r.stateNode;
                    o ? Jn(m, !0) : Jn(r.stateNode, !1);
                  } catch (x) {
                    W(r, r.return, x);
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
          l & 4 && (l = e.updateQueue, l !== null && (t = l.retryQueue, t !== null && (l.retryQueue = null, Uu(e, t))));
          break;
        case 19:
          qe(a, e), ze(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Uu(e, l)));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          qe(a, e), ze(e);
      }
    }
    function ze(e) {
      var a = e.flags;
      if (a & 2) {
        try {
          for (var t, l = e.return; l !== null; ) {
            if (tm(l)) {
              t = l;
              break;
            }
            l = l.return;
          }
          if (t == null) throw Error(b(160));
          switch (t.tag) {
            case 27:
              var o = t.stateNode, u = _f(e);
              xs(e, u, o);
              break;
            case 5:
              var s = t.stateNode;
              t.flags & 32 && (Ol(s, ""), t.flags &= -33);
              var f = _f(e);
              xs(e, f, s);
              break;
            case 3:
            case 4:
              var r = t.stateNode.containerInfo, d = _f(e);
              Dr(
                e,
                d,
                r
              );
              break;
            default:
              throw Error(b(161));
          }
        } catch (h) {
          W(e, e.return, h);
        }
        e.flags &= -3;
      }
      a & 4096 && (e.flags &= -4097);
    }
    function dm(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var a = e;
          dm(a), a.tag === 5 && a.flags & 1024 && a.stateNode.reset(), e = e.sibling;
        }
    }
    function Oa(e, a) {
      if (a.subtreeFlags & 8772)
        for (a = a.child; a !== null; )
          om(e, a.alternate, a), a = a.sibling;
    }
    function qt(e) {
      for (e = e.child; e !== null; ) {
        var a = e;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            wt(4, a, a.return), qt(a);
            break;
          case 1:
            ba(a, a.return);
            var t = a.stateNode;
            typeof t.componentWillUnmount == "function" && em(
              a,
              a.return,
              t
            ), qt(a);
            break;
          case 27:
            Oo(a.stateNode);
          case 26:
          case 5:
            ba(a, a.return), qt(a);
            break;
          case 22:
            a.memoizedState === null && qt(a);
            break;
          case 30:
            qt(a);
            break;
          default:
            qt(a);
        }
        e = e.sibling;
      }
    }
    function Ea(e, a, t) {
      for (t = t && (a.subtreeFlags & 8772) !== 0, a = a.child; a !== null; ) {
        var l = a.alternate, o = e, u = a, s = u.flags;
        switch (u.tag) {
          case 0:
          case 11:
          case 15:
            Ea(
              o,
              u,
              t
            ), tu(4, u);
            break;
          case 1:
            if (Ea(
              o,
              u,
              t
            ), l = u, o = l.stateNode, typeof o.componentDidMount == "function")
              try {
                o.componentDidMount();
              } catch (d) {
                W(l, l.return, d);
              }
            if (l = u, o = l.updateQueue, o !== null) {
              var f = l.stateNode;
              try {
                var r = o.shared.hiddenCallbacks;
                if (r !== null)
                  for (o.shared.hiddenCallbacks = null, o = 0; o < r.length; o++)
                    fp(r[o], f);
              } catch (d) {
                W(l, l.return, d);
              }
            }
            t && s & 64 && $p(u), To(u, u.return);
            break;
          case 27:
            lm(u);
          case 26:
          case 5:
            Ea(
              o,
              u,
              t
            ), t && l === null && s & 4 && am(u), To(u, u.return);
            break;
          case 12:
            Ea(
              o,
              u,
              t
            );
            break;
          case 31:
            Ea(
              o,
              u,
              t
            ), t && s & 4 && fm(o, u);
            break;
          case 13:
            Ea(
              o,
              u,
              t
            ), t && s & 4 && rm(o, u);
            break;
          case 22:
            u.memoizedState === null && Ea(
              o,
              u,
              t
            ), To(u, u.return);
            break;
          case 30:
            break;
          default:
            Ea(
              o,
              u,
              t
            );
        }
        a = a.sibling;
      }
    }
    function Bi(e, a) {
      var t = null;
      e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), e = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (e = a.memoizedState.cachePool.pool), e !== t && (e != null && e.refCount++, t != null && eu(t));
    }
    function Di(e, a) {
      e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && eu(e));
    }
    function ca(e, a, t, l) {
      if (a.subtreeFlags & 10256)
        for (a = a.child; a !== null; )
          nm(
            e,
            a,
            t,
            l
          ), a = a.sibling;
    }
    function nm(e, a, t, l) {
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
            } catch (r) {
              W(a, a.return, r);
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
          )), o & 2048 && Bi(s, a);
          break;
        case 24:
          ca(
            e,
            a,
            t,
            l
          ), o & 2048 && Di(a.alternate, a);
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
        var u = e, s = a, f = t, r = l, d = s.flags;
        switch (s.tag) {
          case 0:
          case 11:
          case 15:
            dl(
              u,
              s,
              f,
              r,
              o
            ), tu(8, s);
            break;
          case 23:
            break;
          case 22:
            var h = s.stateNode;
            s.memoizedState !== null ? h._visibility & 2 ? dl(
              u,
              s,
              f,
              r,
              o
            ) : Bo(
              u,
              s
            ) : (h._visibility |= 2, dl(
              u,
              s,
              f,
              r,
              o
            )), o && d & 2048 && Bi(
              s.alternate,
              s
            );
            break;
          case 24:
            dl(
              u,
              s,
              f,
              r,
              o
            ), o && d & 2048 && Di(s.alternate, s);
            break;
          default:
            dl(
              u,
              s,
              f,
              r,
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
              Bo(t, l), o & 2048 && Bi(
                l.alternate,
                l
              );
              break;
            case 24:
              Bo(t, l), o & 2048 && Di(l.alternate, l);
              break;
            default:
              Bo(t, l);
          }
          a = a.sibling;
        }
    }
    var So = 8192;
    function il(e, a, t) {
      if (e.subtreeFlags & So)
        for (e = e.child; e !== null; )
          cm(
            e,
            a,
            t
          ), e = e.sibling;
    }
    function cm(e, a, t) {
      switch (e.tag) {
        case 26:
          il(
            e,
            a,
            t
          ), e.flags & So && e.memoizedState !== null && Zg(
            t,
            pa,
            e.memoizedState,
            e.memoizedProps
          );
          break;
        case 5:
          il(
            e,
            a,
            t
          );
          break;
        case 3:
        case 4:
          var l = pa;
          pa = As(e.stateNode.containerInfo), il(
            e,
            a,
            t
          ), pa = l;
          break;
        case 22:
          e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = So, So = 16777216, il(
            e,
            a,
            t
          ), So = l) : il(
            e,
            a,
            t
          ));
          break;
        default:
          il(
            e,
            a,
            t
          );
      }
    }
    function pm(e) {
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
            Ce = l, hm(
              l,
              e
            );
          }
        pm(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; )
          mm(e), e = e.sibling;
    }
    function mm(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          po(e), e.flags & 2048 && wt(9, e, e.return);
          break;
        case 3:
          po(e);
          break;
        case 12:
          po(e);
          break;
        case 22:
          var a = e.stateNode;
          e.memoizedState !== null && a._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (a._visibility &= -3, Ju(e)) : po(e);
          break;
        default:
          po(e);
      }
    }
    function Ju(e) {
      var a = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (a !== null)
          for (var t = 0; t < a.length; t++) {
            var l = a[t];
            Ce = l, hm(
              l,
              e
            );
          }
        pm(e);
      }
      for (e = e.child; e !== null; ) {
        switch (a = e, a.tag) {
          case 0:
          case 11:
          case 15:
            wt(8, a, a.return), Ju(a);
            break;
          case 22:
            t = a.stateNode, t._visibility & 2 && (t._visibility &= -3, Ju(a));
            break;
          default:
            Ju(a);
        }
        e = e.sibling;
      }
    }
    function hm(e, a) {
      for (; Ce !== null; ) {
        var t = Ce;
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            wt(8, t, a);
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
            if (um(l), l === t) {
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
    var pg = {
      getCacheForType: function(e) {
        var a = Ae(pe), t = a.data.get(e);
        return t === void 0 && (t = e(), a.data.set(e, t)), t;
      },
      cacheSignal: function() {
        return Ae(pe).controller.signal;
      }
    }, mg = typeof WeakMap == "function" ? WeakMap : Map, G = 0, Y = null, N = null, P = 0, V = 0, Xe = null, it = !1, Wl = !1, Ri = !1, Ka = 0, se = 0, vt = 0, Gt = 0, Oi = 0, Ke = 0, ql = 0, Do = null, Pe = null, Rr = !1, _s = 0, gm = 0, Ss = 1 / 0, Cs = null, gt = null, ge = 0, Lt = null, zl = null, Ga = 0, Or = 0, Er = null, Lm = null, Ro = 0, Hr = null;
    function Qe() {
      return (G & 2) !== 0 && P !== 0 ? P & -P : B.T !== null ? Hi() : kc();
    }
    function ym() {
      if (Ke === 0)
        if ((P & 536870912) === 0 || F) {
          var e = ku;
          ku <<= 1, (ku & 3932160) === 0 && (ku = 262144), Ke = e;
        } else Ke = 536870912;
      return e = $e.current, e !== null && (e.flags |= 32), Ke;
    }
    function Fe(e, a, t) {
      (e === Y && (V === 2 || V === 9) || e.cancelPendingCommit !== null) && (Nl(e, 0), dt(
        e,
        P,
        Ke,
        !1
      )), Qo(e, t), ((G & 2) === 0 || e !== Y) && (e === Y && ((G & 2) === 0 && (Gt |= t), se === 4 && dt(
        e,
        P,
        Ke,
        !1
      )), Ia(e));
    }
    function xm(e, a, t) {
      if ((G & 6) !== 0) throw Error(b(327));
      var l = !t && (a & 127) === 0 && (a & e.expiredLanes) === 0 || Zo(e, a), o = l ? Lg(e, a) : Vf(e, a, !0), u = l;
      do {
        if (o === 0) {
          Wl && !l && dt(e, a, 0, !1);
          break;
        } else {
          if (t = e.current.alternate, u && !hg(t)) {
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
                var r = f.current.memoizedState.isDehydrated;
                if (r && (Nl(f, s).flags |= 256), s = Vf(
                  f,
                  s,
                  !1
                ), s !== 2) {
                  if (Ri && !r) {
                    f.errorRecoveryDisabledLanes |= u, Gt |= u, o = 4;
                    break e;
                  }
                  u = Pe, Pe = o, u !== null && (Pe === null ? Pe = u : Pe.push.apply(
                    Pe,
                    u
                  ));
                }
                o = s;
              }
              if (u = !1, o !== 2) continue;
            }
          }
          if (o === 1) {
            Nl(e, 0), dt(e, a, 0, !0);
            break;
          }
          e: {
            switch (l = e, u = o, u) {
              case 0:
              case 1:
                throw Error(b(345));
              case 4:
                if ((a & 4194048) !== a) break;
              case 6:
                dt(
                  l,
                  a,
                  Ke,
                  !it
                );
                break e;
              case 2:
                Pe = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(b(329));
            }
            if ((a & 62914560) === a && (o = _s + 300 - je(), 10 < o)) {
              if (dt(
                l,
                a,
                Ke,
                !it
              ), Rs(l, 0, !0) !== 0) break e;
              Ga = a, l.timeoutHandle = Nm(
                qn.bind(
                  null,
                  l,
                  t,
                  Pe,
                  Cs,
                  Rr,
                  a,
                  Ke,
                  Gt,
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
            qn(
              l,
              t,
              Pe,
              Cs,
              Rr,
              a,
              Ke,
              Gt,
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
    function qn(e, a, t, l, o, u, s, f, r, d, h, L, i, m) {
      if (e.timeoutHandle = -1, L = a.subtreeFlags, L & 8192 || (L & 16785408) === 16785408) {
        L = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: za
        }, cm(
          a,
          u,
          L
        );
        var x = (u & 62914560) === u ? _s - je() : (u & 4194048) === u ? gm - je() : 0;
        if (x = Qg(
          L,
          x
        ), x !== null) {
          Ga = u, e.cancelPendingCommit = x(
            Nn.bind(
              null,
              e,
              a,
              u,
              t,
              l,
              o,
              s,
              f,
              r,
              h,
              L,
              null,
              i,
              m
            )
          ), dt(e, u, s, !d);
          return;
        }
      }
      Nn(
        e,
        a,
        u,
        t,
        l,
        o,
        s,
        f,
        r
      );
    }
    function hg(e) {
      for (var a = e; ; ) {
        var t = a.tag;
        if ((t === 0 || t === 11 || t === 15) && a.flags & 16384 && (t = a.updateQueue, t !== null && (t = t.stores, t !== null)))
          for (var l = 0; l < t.length; l++) {
            var o = t[l], u = o.getSnapshot;
            o = o.value;
            try {
              if (!Je(u(), o)) return !1;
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
    function dt(e, a, t, l) {
      a &= ~Oi, a &= ~Gt, e.suspendedLanes |= a, e.pingedLanes &= ~a, l && (e.warmLanes |= a), l = e.expirationTimes;
      for (var o = a; 0 < o; ) {
        var u = 31 - Ze(o), s = 1 << u;
        l[u] = -1, o &= ~s;
      }
      t !== 0 && wc(e, t, a);
    }
    function Xs() {
      return (G & 6) === 0 ? (lu(0, !1), !1) : !0;
    }
    function Ei() {
      if (N !== null) {
        if (V === 0)
          var e = N.return;
        else
          e = N, Na = Jt = null, xi(e), Ml = null, Po = 0, e = N;
        for (; e !== null; )
          Jp(e.alternate, e), e = e.return;
        N = null;
      }
    }
    function Nl(e, a) {
      var t = e.timeoutHandle;
      t !== -1 && (e.timeoutHandle = -1, Og(t)), t = e.cancelPendingCommit, t !== null && (e.cancelPendingCommit = null, t()), Ga = 0, Ei(), Y = e, N = t = Pa(e.current, null), P = a, V = 0, Xe = null, it = !1, Wl = Zo(e, a), Ri = !1, ql = Ke = Oi = Gt = vt = se = 0, Pe = Do = null, Rr = !1, (a & 8) !== 0 && (a |= a & 32);
      var l = e.entangledLanes;
      if (l !== 0)
        for (e = e.entanglements, l &= a; 0 < l; ) {
          var o = 31 - Ze(l), u = 1 << o;
          a |= e[o], l &= ~u;
        }
      return Ka = a, Us(), t;
    }
    function Sm(e, a) {
      E = null, B.H = Go, a === Vl || a === zs ? (a = hn(), V = 3) : a === ci ? (a = hn(), V = 4) : V = a === Mi ? 8 : a !== null && typeof a == "object" && typeof a.then == "function" ? 6 : 1, Xe = a, N === null && (se = 1, Ls(
        e,
        sa(a, e.current)
      ));
    }
    function Cm() {
      var e = $e.current;
      return e === null ? !0 : (P & 4194048) === P ? ra === null : (P & 62914560) === P || (P & 536870912) !== 0 ? e === ra : !1;
    }
    function bm() {
      var e = B.H;
      return B.H = Go, e === null ? Go : e;
    }
    function wm() {
      var e = B.A;
      return B.A = pg, e;
    }
    function bs() {
      se = 4, it || (P & 4194048) !== P && $e.current !== null || (Wl = !0), (vt & 134217727) === 0 && (Gt & 134217727) === 0 || Y === null || dt(
        Y,
        P,
        Ke,
        !1
      );
    }
    function Vf(e, a, t) {
      var l = G;
      G |= 2;
      var o = bm(), u = wm();
      (Y !== e || P !== a) && (Cs = null, Nl(e, a)), a = !1;
      var s = se;
      e: do
        try {
          if (V !== 0 && N !== null) {
            var f = N, r = Xe;
            switch (V) {
              case 8:
                Ei(), s = 6;
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                $e.current === null && (a = !0);
                var d = V;
                if (V = 0, Xe = null, wl(e, f, r, d), t && Wl) {
                  s = 0;
                  break e;
                }
                break;
              default:
                d = V, V = 0, Xe = null, wl(e, f, r, d);
            }
          }
          gg(), s = se;
          break;
        } catch (h) {
          Sm(e, h);
        }
      while (!0);
      return a && e.shellSuspendCounter++, Na = Jt = null, G = l, B.H = o, B.A = u, N === null && (Y = null, P = 0, Us()), s;
    }
    function gg() {
      for (; N !== null; ) vm(N);
    }
    function Lg(e, a) {
      var t = G;
      G |= 2;
      var l = bm(), o = wm();
      Y !== e || P !== a ? (Cs = null, Ss = je() + 500, Nl(e, a)) : Wl = Zo(
        e,
        a
      );
      e: do
        try {
          if (V !== 0 && N !== null) {
            a = N;
            var u = Xe;
            a: switch (V) {
              case 1:
                V = 0, Xe = null, wl(e, a, u, 1);
                break;
              case 2:
              case 9:
                if (mn(u)) {
                  V = 0, Xe = null, zn(a);
                  break;
                }
                a = function() {
                  V !== 2 && V !== 9 || Y !== e || (V = 7), Ia(e);
                }, u.then(a, a);
                break e;
              case 3:
                V = 7;
                break e;
              case 4:
                V = 5;
                break e;
              case 7:
                mn(u) ? (V = 0, Xe = null, zn(a)) : (V = 0, Xe = null, wl(e, a, u, 7));
                break;
              case 5:
                var s = null;
                switch (N.tag) {
                  case 26:
                    s = N.memoizedState;
                  case 5:
                  case 27:
                    var f = N;
                    if (s ? Xm(s) : f.stateNode.complete) {
                      V = 0, Xe = null;
                      var r = f.sibling;
                      if (r !== null) N = r;
                      else {
                        var d = f.return;
                        d !== null ? (N = d, Vs(d)) : N = null;
                      }
                      break a;
                    }
                }
                V = 0, Xe = null, wl(e, a, u, 5);
                break;
              case 6:
                V = 0, Xe = null, wl(e, a, u, 6);
                break;
              case 8:
                Ei(), se = 6;
                break e;
              default:
                throw Error(b(462));
            }
          }
          yg();
          break;
        } catch (h) {
          Sm(e, h);
        }
      while (!0);
      return Na = Jt = null, B.H = l, B.A = o, G = t, N !== null ? 0 : (Y = null, P = 0, Us(), se);
    }
    function yg() {
      for (; N !== null && !F1(); )
        vm(N);
    }
    function vm(e) {
      var a = Qp(e.alternate, e, Ka);
      e.memoizedProps = e.pendingProps, a === null ? Vs(e) : N = a;
    }
    function zn(e) {
      var a = e, t = a.alternate;
      switch (a.tag) {
        case 15:
        case 0:
          a = Dn(
            t,
            a,
            a.pendingProps,
            a.type,
            void 0,
            P
          );
          break;
        case 11:
          a = Dn(
            t,
            a,
            a.pendingProps,
            a.type.render,
            a.ref,
            P
          );
          break;
        case 5:
          xi(a);
        default:
          Jp(t, a), a = N = Jc(a, Ka), a = Qp(t, a, Ka);
      }
      e.memoizedProps = e.pendingProps, a === null ? Vs(e) : N = a;
    }
    function wl(e, a, t, l) {
      Na = Jt = null, xi(a), Ml = null, Po = 0;
      var o = a.return;
      try {
        if (sg(
          e,
          o,
          a,
          t,
          P
        )) {
          se = 1, Ls(
            e,
            sa(t, e.current)
          ), N = null;
          return;
        }
      } catch (u) {
        if (o !== null) throw N = o, u;
        se = 1, Ls(
          e,
          sa(t, e.current)
        ), N = null;
        return;
      }
      a.flags & 32768 ? (F || l === 1 ? e = !0 : Wl || (P & 536870912) !== 0 ? e = !1 : (it = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = $e.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Im(a, e)) : Vs(a);
    }
    function Vs(e) {
      var a = e;
      do {
        if ((a.flags & 32768) !== 0) {
          Im(
            a,
            it
          );
          return;
        }
        e = a.return;
        var t = ig(
          a.alternate,
          a,
          Ka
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
      se === 0 && (se = 5);
    }
    function Im(e, a) {
      do {
        var t = dg(e.alternate, e);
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
      se = 6, N = null;
    }
    function Nn(e, a, t, l, o, u, s, f, r) {
      e.cancelPendingCommit = null;
      do
        Ws();
      while (ge !== 0);
      if ((G & 6) !== 0) throw Error(b(327));
      if (a !== null) {
        if (a === e.current) throw Error(b(177));
        if (u = a.lanes | a.childLanes, u |= ui, Q1(
          e,
          t,
          u,
          s,
          f,
          r
        ), e === Y && (N = Y = null, P = 0), zl = a, Lt = e, Ga = t, Or = u, Er = o, Lm = l, (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, bg(ss, function() {
          return Bm(), null;
        })) : (e.callbackNode = null, e.callbackPriority = 0), l = (a.flags & 13878) !== 0, (a.subtreeFlags & 13878) !== 0 || l) {
          l = B.T, B.T = null, o = _.p, _.p = 2, s = G, G |= 4;
          try {
            ng(e, a, t);
          } finally {
            G = s, _.p = o, B.T = l;
          }
        }
        ge = 1, km(), Am(), Mm();
      }
    }
    function km() {
      if (ge === 1) {
        ge = 0;
        var e = Lt, a = zl, t = (a.flags & 13878) !== 0;
        if ((a.subtreeFlags & 13878) !== 0 || t) {
          t = B.T, B.T = null;
          var l = _.p;
          _.p = 2;
          var o = G;
          G |= 4;
          try {
            im(a, e);
            var u = Nr, s = Xc(e.containerInfo), f = u.focusedElem, r = u.selectionRange;
            if (s !== f && f && f.ownerDocument && _c(
              f.ownerDocument.documentElement,
              f
            )) {
              if (r !== null && oi(f)) {
                var d = r.start, h = r.end;
                if (h === void 0 && (h = d), "selectionStart" in f)
                  f.selectionStart = d, f.selectionEnd = Math.min(
                    h,
                    f.value.length
                  );
                else {
                  var L = f.ownerDocument || document, i = L && L.defaultView || window;
                  if (i.getSelection) {
                    var m = i.getSelection(), x = f.textContent.length, w = Math.min(r.start, x), I = r.end === void 0 ? w : Math.min(r.end, x);
                    !m.extend && w > I && (s = I, I = w, w = s);
                    var p = sn(
                      f,
                      w
                    ), n = sn(
                      f,
                      I
                    );
                    if (p && n && (m.rangeCount !== 1 || m.anchorNode !== p.node || m.anchorOffset !== p.offset || m.focusNode !== n.node || m.focusOffset !== n.offset)) {
                      var y = L.createRange();
                      y.setStart(p.node, p.offset), m.removeAllRanges(), w > I ? (m.addRange(y), m.extend(n.node, n.offset)) : (y.setEnd(n.node, n.offset), m.addRange(y));
                    }
                  }
                }
              }
              for (L = [], m = f; m = m.parentNode; )
                m.nodeType === 1 && L.push({
                  element: m,
                  left: m.scrollLeft,
                  top: m.scrollTop
                });
              for (typeof f.focus == "function" && f.focus(), f = 0; f < L.length; f++) {
                var S = L[f];
                S.element.scrollLeft = S.left, S.element.scrollTop = S.top;
              }
            }
            Bs = !!zr, Nr = zr = null;
          } finally {
            G = o, _.p = l, B.T = t;
          }
        }
        e.current = a, ge = 2;
      }
    }
    function Am() {
      if (ge === 2) {
        ge = 0;
        var e = Lt, a = zl, t = (a.flags & 8772) !== 0;
        if ((a.subtreeFlags & 8772) !== 0 || t) {
          t = B.T, B.T = null;
          var l = _.p;
          _.p = 2;
          var o = G;
          G |= 4;
          try {
            om(e, a.alternate, a);
          } finally {
            G = o, _.p = l, B.T = t;
          }
        }
        ge = 3;
      }
    }
    function Mm() {
      if (ge === 4 || ge === 3) {
        ge = 0, G1();
        var e = Lt, a = zl, t = Ga, l = Lm;
        (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? ge = 5 : (ge = 0, zl = Lt = null, Tm(e, e.pendingLanes));
        var o = e.pendingLanes;
        if (o === 0 && (gt = null), Qr(t), a = a.stateNode, Ye && typeof Ye.onCommitFiberRoot == "function")
          try {
            Ye.onCommitFiberRoot(
              Yo,
              a,
              void 0,
              (a.current.flags & 128) === 128
            );
          } catch {
          }
        if (l !== null) {
          a = B.T, o = _.p, _.p = 2, B.T = null;
          try {
            for (var u = e.onRecoverableError, s = 0; s < l.length; s++) {
              var f = l[s];
              u(f.value, {
                componentStack: f.stack
              });
            }
          } finally {
            B.T = a, _.p = o;
          }
        }
        (Ga & 3) !== 0 && Ws(), Ia(e), o = e.pendingLanes, (t & 261930) !== 0 && (o & 42) !== 0 ? e === Hr ? Ro++ : (Ro = 0, Hr = e) : Ro = 0, lu(0, !1);
      }
    }
    function Tm(e, a) {
      (e.pooledCacheLanes &= a) === 0 && (a = e.pooledCache, a != null && (e.pooledCache = null, eu(a)));
    }
    function Ws() {
      return km(), Am(), Mm(), Bm();
    }
    function Bm() {
      if (ge !== 5) return !1;
      var e = Lt, a = Or;
      Or = 0;
      var t = Qr(Ga), l = B.T, o = _.p;
      try {
        _.p = 32 > t ? 32 : t, B.T = null, t = Er, Er = null;
        var u = Lt, s = Ga;
        if (ge = 0, zl = Lt = null, Ga = 0, (G & 6) !== 0) throw Error(b(331));
        var f = G;
        if (G |= 4, mm(u.current), nm(
          u,
          u.current,
          s,
          t
        ), G = f, lu(0, !1), Ye && typeof Ye.onPostCommitFiberRoot == "function")
          try {
            Ye.onPostCommitFiberRoot(Yo, u);
          } catch {
          }
        return !0;
      } finally {
        _.p = o, B.T = l, Tm(e, a);
      }
    }
    function Pn(e, a, t) {
      a = sa(t, a), a = Mr(e.stateNode, a, 2), e = ht(e, a, 2), e !== null && (Qo(e, 2), Ia(e));
    }
    function W(e, a, t) {
      if (e.tag === 3)
        Pn(e, e, t);
      else
        for (; a !== null; ) {
          if (a.tag === 3) {
            Pn(
              a,
              e,
              t
            );
            break;
          } else if (a.tag === 1) {
            var l = a.stateNode;
            if (typeof a.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (gt === null || !gt.has(l))) {
              e = sa(t, e), t = Vp(2), l = ht(a, t, 2), l !== null && (Wp(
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
    function Wf(e, a, t) {
      var l = e.pingCache;
      if (l === null) {
        l = e.pingCache = new mg();
        var o = /* @__PURE__ */ new Set();
        l.set(a, o);
      } else
        o = l.get(a), o === void 0 && (o = /* @__PURE__ */ new Set(), l.set(a, o));
      o.has(t) || (Ri = !0, o.add(t), e = xg.bind(null, e, a, t), a.then(e, e));
    }
    function xg(e, a, t) {
      var l = e.pingCache;
      l !== null && l.delete(a), e.pingedLanes |= e.suspendedLanes & t, e.warmLanes &= ~t, Y === e && (P & t) === t && (se === 4 || se === 3 && (P & 62914560) === P && 300 > je() - _s ? (G & 2) === 0 && Nl(e, 0) : Oi |= t, ql === P && (ql = 0)), Ia(e);
    }
    function Dm(e, a) {
      a === 0 && (a = bc()), e = Qt(e, a), e !== null && (Qo(e, a), Ia(e));
    }
    function Sg(e) {
      var a = e.memoizedState, t = 0;
      a !== null && (t = a.retryLane), Dm(e, t);
    }
    function Cg(e, a) {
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
          throw Error(b(314));
      }
      l !== null && l.delete(a), Dm(e, t);
    }
    function bg(e, a) {
      return Yr(e, a);
    }
    var ws = null, nl = null, Ur = !1, vs = !1, Kf = !1, nt = 0;
    function Ia(e) {
      e !== nl && e.next === null && (nl === null ? ws = nl = e : nl = nl.next = e), vs = !0, Ur || (Ur = !0, vg());
    }
    function lu(e, a) {
      if (!Kf && vs) {
        Kf = !0;
        do
          for (var t = !1, l = ws; l !== null; ) {
            if (!a)
              if (e !== 0) {
                var o = l.pendingLanes;
                if (o === 0) var u = 0;
                else {
                  var s = l.suspendedLanes, f = l.pingedLanes;
                  u = (1 << 31 - Ze(42 | e) + 1) - 1, u &= o & ~(s & ~f), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
                }
                u !== 0 && (t = !0, Fn(l, u));
              } else
                u = P, u = Rs(
                  l,
                  l === Y ? u : 0,
                  l.cancelPendingCommit !== null || l.timeoutHandle !== -1
                ), (u & 3) === 0 || Zo(l, u) || (t = !0, Fn(l, u));
            l = l.next;
          }
        while (t);
        Kf = !1;
      }
    }
    function wg() {
      Rm();
    }
    function Rm() {
      vs = Ur = !1;
      var e = 0;
      nt !== 0 && Rg() && (e = nt);
      for (var a = je(), t = null, l = ws; l !== null; ) {
        var o = l.next, u = Om(l, a);
        u === 0 ? (l.next = null, t === null ? ws = o : t.next = o, o === null && (nl = t)) : (t = l, (e !== 0 || (u & 3) !== 0) && (vs = !0)), l = o;
      }
      ge !== 0 && ge !== 5 || lu(e, !1), nt !== 0 && (nt = 0);
    }
    function Om(e, a) {
      for (var t = e.suspendedLanes, l = e.pingedLanes, o = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
        var s = 31 - Ze(u), f = 1 << s, r = o[s];
        r === -1 ? ((f & t) === 0 || (f & l) !== 0) && (o[s] = Z1(f, a)) : r <= a && (e.expiredLanes |= f), u &= ~f;
      }
      if (a = Y, t = P, t = Rs(
        e,
        e === a ? t : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l = e.callbackNode, t === 0 || e === a && (V === 2 || V === 9) || e.cancelPendingCommit !== null)
        return l !== null && l !== null && bf(l), e.callbackNode = null, e.callbackPriority = 0;
      if ((t & 3) === 0 || Zo(e, t)) {
        if (a = t & -t, a === e.callbackPriority) return a;
        switch (l !== null && bf(l), Qr(t)) {
          case 2:
          case 8:
            t = Sc;
            break;
          case 32:
            t = ss;
            break;
          case 268435456:
            t = Cc;
            break;
          default:
            t = ss;
        }
        return l = Em.bind(null, e), t = Yr(t, l), e.callbackPriority = a, e.callbackNode = t, a;
      }
      return l !== null && l !== null && bf(l), e.callbackPriority = 2, e.callbackNode = null, 2;
    }
    function Em(e, a) {
      if (ge !== 0 && ge !== 5)
        return e.callbackNode = null, e.callbackPriority = 0, null;
      var t = e.callbackNode;
      if (Ws() && e.callbackNode !== t)
        return null;
      var l = P;
      return l = Rs(
        e,
        e === Y ? l : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l === 0 ? null : (xm(e, l, a), Om(e, je()), e.callbackNode != null && e.callbackNode === t ? Em.bind(null, e) : null);
    }
    function Fn(e, a) {
      if (Ws()) return null;
      xm(e, a, !0);
    }
    function vg() {
      Eg(function() {
        (G & 6) !== 0 ? Yr(
          xc,
          wg
        ) : Rm();
      });
    }
    function Hi() {
      if (nt === 0) {
        var e = El;
        e === 0 && (e = Iu, Iu <<= 1, (Iu & 261888) === 0 && (Iu = 256)), nt = e;
      }
      return nt;
    }
    function Gn(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : _u("" + e);
    }
    function _n(e, a) {
      var t = a.ownerDocument.createElement("input");
      return t.name = a.name, t.value = a.value, e.id && t.setAttribute("form", e.id), a.parentNode.insertBefore(t, a), e = new FormData(e), t.parentNode.removeChild(t), e;
    }
    function Ig(e, a, t, l, o) {
      if (a === "submit" && t && t.stateNode === o) {
        var u = Gn(
          (o[Ge] || null).action
        ), s = l.submitter;
        s && (a = (a = s[Ge] || null) ? Gn(a.formAction) : s.getAttribute("formAction"), a !== null && (u = a, s = null));
        var f = new Os(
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
                  if (nt !== 0) {
                    var r = s ? _n(o, s) : new FormData(o);
                    kr(
                      t,
                      {
                        pending: !0,
                        data: r,
                        method: o.method,
                        action: u
                      },
                      null,
                      r
                    );
                  }
                } else
                  typeof u == "function" && (f.preventDefault(), r = s ? _n(o, s) : new FormData(o), kr(
                    t,
                    {
                      pending: !0,
                      data: r,
                      method: o.method,
                      action: u
                    },
                    u,
                    r
                  ));
              },
              currentTarget: o
            }
          ]
        });
      }
    }
    for (qu = 0; qu < mr.length; qu++)
      zu = mr[qu], Xn = zu.toLowerCase(), Vn = zu[0].toUpperCase() + zu.slice(1), ma(
        Xn,
        "on" + Vn
      );
    var zu, Xn, Vn, qu;
    ma(Wc, "onAnimationEnd");
    ma(Kc, "onAnimationIteration");
    ma(jc, "onAnimationStart");
    ma("dblclick", "onDoubleClick");
    ma("focusin", "onFocus");
    ma("focusout", "onBlur");
    ma(_0, "onTransitionRun");
    ma(X0, "onTransitionStart");
    ma(V0, "onTransitionCancel");
    ma(Yc, "onTransitionEnd");
    Rl("onMouseEnter", ["mouseout", "mouseover"]);
    Rl("onMouseLeave", ["mouseout", "mouseover"]);
    Rl("onPointerEnter", ["pointerout", "pointerover"]);
    Rl("onPointerLeave", ["pointerout", "pointerover"]);
    jt(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(" ")
    );
    jt(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    );
    jt("onBeforeInput", [
      "compositionend",
      "keypress",
      "textInput",
      "paste"
    ]);
    jt(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    );
    jt(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    );
    jt(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
    var _o = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ), kg = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_o)
    );
    function Hm(e, a) {
      a = (a & 4) !== 0;
      for (var t = 0; t < e.length; t++) {
        var l = e[t], o = l.event;
        l = l.listeners;
        e: {
          var u = void 0;
          if (a)
            for (var s = l.length - 1; 0 <= s; s--) {
              var f = l[s], r = f.instance, d = f.currentTarget;
              if (f = f.listener, r !== u && o.isPropagationStopped())
                break e;
              u = f, o.currentTarget = d;
              try {
                u(o);
              } catch (h) {
                rs(h);
              }
              o.currentTarget = null, u = r;
            }
          else
            for (s = 0; s < l.length; s++) {
              if (f = l[s], r = f.instance, d = f.currentTarget, f = f.listener, r !== u && o.isPropagationStopped())
                break e;
              u = f, o.currentTarget = d;
              try {
                u(o);
              } catch (h) {
                rs(h);
              }
              o.currentTarget = null, u = r;
            }
        }
      }
    }
    function z(e, a) {
      var t = a[sr];
      t === void 0 && (t = a[sr] = /* @__PURE__ */ new Set());
      var l = e + "__bubble";
      t.has(l) || (Um(a, e, 2, !1), t.add(l));
    }
    function jf(e, a, t) {
      var l = 0;
      a && (l |= 4), Um(
        t,
        e,
        l,
        a
      );
    }
    var Nu = "_reactListening" + Math.random().toString(36).slice(2);
    function Ui(e) {
      if (!e[Nu]) {
        e[Nu] = !0, Ac.forEach(function(t) {
          t !== "selectionchange" && (kg.has(t) || jf(t, !1, e), jf(t, !0, e));
        });
        var a = e.nodeType === 9 ? e : e.ownerDocument;
        a === null || a[Nu] || (a[Nu] = !0, jf("selectionchange", !1, a));
      }
    }
    function Um(e, a, t, l) {
      switch (Ym(a)) {
        case 2:
          var o = eL;
          break;
        case 8:
          o = aL;
          break;
        default:
          o = Pi;
      }
      t = o.bind(
        null,
        a,
        t,
        e
      ), o = void 0, !nr || a !== "touchstart" && a !== "touchmove" && a !== "wheel" || (o = !0), l ? o !== void 0 ? e.addEventListener(a, t, {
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
                var r = s.tag;
                if ((r === 3 || r === 4) && s.stateNode.containerInfo === o)
                  return;
                s = s.return;
              }
            for (; f !== null; ) {
              if (s = ml(f), s === null) return;
              if (r = s.tag, r === 5 || r === 6 || r === 26 || r === 27) {
                l = u = s;
                continue e;
              }
              f = f.parentNode;
            }
          }
          l = l.return;
        }
      Hc(function() {
        var d = u, h = ei(t), L = [];
        e: {
          var i = Zc.get(e);
          if (i !== void 0) {
            var m = Os, x = e;
            switch (e) {
              case "keypress":
                if (Vu(t) === 0) break e;
              case "keydown":
              case "keyup":
                m = C0;
                break;
              case "focusin":
                x = "focus", m = Af;
                break;
              case "focusout":
                x = "blur", m = Af;
                break;
              case "beforeblur":
              case "afterblur":
                m = Af;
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
                m = Qd;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                m = i0;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                m = v0;
                break;
              case Wc:
              case Kc:
              case jc:
                m = c0;
                break;
              case Yc:
                m = k0;
                break;
              case "scroll":
              case "scrollend":
                m = f0;
                break;
              case "wheel":
                m = M0;
                break;
              case "copy":
              case "cut":
              case "paste":
                m = m0;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                m = $d;
                break;
              case "toggle":
              case "beforetoggle":
                m = B0;
            }
            var w = (a & 4) !== 0, I = !w && (e === "scroll" || e === "scrollend"), p = w ? i !== null ? i + "Capture" : null : i;
            w = [];
            for (var n = d, y; n !== null; ) {
              var S = n;
              if (y = S.stateNode, S = S.tag, S !== 5 && S !== 26 && S !== 27 || y === null || p === null || (S = Ho(n, p), S != null && w.push(
                Xo(n, S, y)
              )), I) break;
              n = n.return;
            }
            0 < w.length && (i = new m(
              i,
              x,
              null,
              t,
              h
            ), L.push({ event: i, listeners: w }));
          }
        }
        if ((a & 7) === 0) {
          e: {
            if (i = e === "mouseover" || e === "pointerover", m = e === "mouseout" || e === "pointerout", i && t !== dr && (x = t.relatedTarget || t.fromElement) && (ml(x) || x[Gl]))
              break e;
            if ((m || i) && (i = h.window === h ? h : (i = h.ownerDocument) ? i.defaultView || i.parentWindow : window, m ? (x = t.relatedTarget || t.toElement, m = d, x = x ? ml(x) : null, x !== null && (I = jo(x), w = x.tag, x !== I || w !== 5 && w !== 27 && w !== 6) && (x = null)) : (m = null, x = d), m !== x)) {
              if (w = Qd, S = "onMouseLeave", p = "onMouseEnter", n = "mouse", (e === "pointerout" || e === "pointerover") && (w = $d, S = "onPointerLeave", p = "onPointerEnter", n = "pointer"), I = m == null ? i : yo(m), y = x == null ? i : yo(x), i = new w(
                S,
                n + "leave",
                m,
                t,
                h
              ), i.target = I, i.relatedTarget = y, S = null, ml(h) === d && (w = new w(
                p,
                n + "enter",
                x,
                t,
                h
              ), w.target = y, w.relatedTarget = I, S = w), I = S, m && x)
                a: {
                  for (w = Ag, p = m, n = x, y = 0, S = p; S; S = w(S))
                    y++;
                  S = 0;
                  for (var A = n; A; A = w(A))
                    S++;
                  for (; 0 < y - S; )
                    p = w(p), y--;
                  for (; 0 < S - y; )
                    n = w(n), S--;
                  for (; y--; ) {
                    if (p === n || n !== null && p === n.alternate) {
                      w = p;
                      break a;
                    }
                    p = w(p), n = w(n);
                  }
                  w = null;
                }
              else w = null;
              m !== null && Wn(
                L,
                i,
                m,
                w,
                !1
              ), x !== null && I !== null && Wn(
                L,
                I,
                x,
                w,
                !0
              );
            }
          }
          e: {
            if (i = d ? yo(d) : window, m = i.nodeName && i.nodeName.toLowerCase(), m === "select" || m === "input" && i.type === "file")
              var T = ln;
            else if (tn(i))
              if (Fc)
                T = P0;
              else {
                T = z0;
                var v = q0;
              }
            else
              m = i.nodeName, !m || m.toLowerCase() !== "input" || i.type !== "checkbox" && i.type !== "radio" ? d && $r(d.elementType) && (T = ln) : T = N0;
            if (T && (T = T(e, d))) {
              Pc(
                L,
                T,
                t,
                h
              );
              break e;
            }
            v && v(e, i, d), e === "focusout" && d && i.type === "number" && d.memoizedProps.value != null && ir(i, "number", i.value);
          }
          switch (v = d ? yo(d) : window, e) {
            case "focusin":
              (tn(v) || v.contentEditable === "true") && (Ll = v, cr = d, wo = null);
              break;
            case "focusout":
              wo = cr = Ll = null;
              break;
            case "mousedown":
              pr = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              pr = !1, fn(L, t, h);
              break;
            case "selectionchange":
              if (G0) break;
            case "keydown":
            case "keyup":
              fn(L, t, h);
          }
          var M;
          if (li)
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
            gl ? zc(e, t) && (D = "onCompositionEnd") : e === "keydown" && t.keyCode === 229 && (D = "onCompositionStart");
          D && (qc && t.locale !== "ko" && (gl || D !== "onCompositionStart" ? D === "onCompositionEnd" && gl && (M = Uc()) : (rt = h, ai = "value" in rt ? rt.value : rt.textContent, gl = !0)), v = Is(d, D), 0 < v.length && (D = new Jd(
            D,
            e,
            null,
            t,
            h
          ), L.push({ event: D, listeners: v }), M ? D.data = M : (M = Nc(t), M !== null && (D.data = M)))), (M = R0 ? O0(e, t) : E0(e, t)) && (D = Is(d, "onBeforeInput"), 0 < D.length && (v = new Jd(
            "onBeforeInput",
            "beforeinput",
            null,
            t,
            h
          ), L.push({
            event: v,
            listeners: D
          }), v.data = M)), Ig(
            L,
            e,
            d,
            t,
            h
          );
        }
        Hm(L, a);
      });
    }
    function Xo(e, a, t) {
      return {
        instance: e,
        listener: a,
        currentTarget: t
      };
    }
    function Is(e, a) {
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
    function Ag(e) {
      if (e === null) return null;
      do
        e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function Wn(e, a, t, l, o) {
      for (var u = a._reactName, s = []; t !== null && t !== l; ) {
        var f = t, r = f.alternate, d = f.stateNode;
        if (f = f.tag, r !== null && r === l) break;
        f !== 5 && f !== 26 && f !== 27 || d === null || (r = d, o ? (d = Ho(t, u), d != null && s.unshift(
          Xo(t, d, r)
        )) : o || (d = Ho(t, u), d != null && s.push(
          Xo(t, d, r)
        ))), t = t.return;
      }
      s.length !== 0 && e.push({ event: a, listeners: s });
    }
    var Mg = /\r\n?/g, Tg = /\u0000|\uFFFD/g;
    function Kn(e) {
      return (typeof e == "string" ? e : "" + e).replace(Mg, `
`).replace(Tg, "");
    }
    function qm(e, a) {
      return a = Kn(a), Kn(e) === a;
    }
    function K(e, a, t, l, o, u) {
      switch (t) {
        case "children":
          typeof l == "string" ? a === "body" || a === "textarea" && l === "" || Ol(e, l) : (typeof l == "number" || typeof l == "bigint") && a !== "body" && Ol(e, "" + l);
          break;
        case "className":
          Mu(e, "class", l);
          break;
        case "tabIndex":
          Mu(e, "tabindex", l);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          Mu(e, t, l);
          break;
        case "style":
          Ec(e, l, u);
          break;
        case "data":
          if (a !== "object") {
            Mu(e, "data", l);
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
          l = _u("" + l), e.setAttribute(t, l);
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
            typeof u == "function" && (t === "formAction" ? (a !== "input" && K(e, a, "name", o.name, o, null), K(
              e,
              a,
              "formEncType",
              o.formEncType,
              o,
              null
            ), K(
              e,
              a,
              "formMethod",
              o.formMethod,
              o,
              null
            ), K(
              e,
              a,
              "formTarget",
              o.formTarget,
              o,
              null
            )) : (K(e, a, "encType", o.encType, o, null), K(e, a, "method", o.method, o, null), K(e, a, "target", o.target, o, null)));
          if (l == null || typeof l == "symbol" || typeof l == "boolean") {
            e.removeAttribute(t);
            break;
          }
          l = _u("" + l), e.setAttribute(t, l);
          break;
        case "onClick":
          l != null && (e.onclick = za);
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
              throw Error(b(61));
            if (t = l.__html, t != null) {
              if (o.children != null) throw Error(b(60));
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
          t = _u("" + l), e.setAttributeNS(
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
          z("beforetoggle", e), z("toggle", e), Gu(e, "popover", l);
          break;
        case "xlinkActuate":
          Ba(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:actuate",
            l
          );
          break;
        case "xlinkArcrole":
          Ba(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:arcrole",
            l
          );
          break;
        case "xlinkRole":
          Ba(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:role",
            l
          );
          break;
        case "xlinkShow":
          Ba(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:show",
            l
          );
          break;
        case "xlinkTitle":
          Ba(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:title",
            l
          );
          break;
        case "xlinkType":
          Ba(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:type",
            l
          );
          break;
        case "xmlBase":
          Ba(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:base",
            l
          );
          break;
        case "xmlLang":
          Ba(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:lang",
            l
          );
          break;
        case "xmlSpace":
          Ba(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:space",
            l
          );
          break;
        case "is":
          Gu(e, "is", l);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (t = u0.get(t) || t, Gu(e, t, l));
      }
    }
    function qr(e, a, t, l, o, u) {
      switch (t) {
        case "style":
          Ec(e, l, u);
          break;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l))
              throw Error(b(61));
            if (t = l.__html, t != null) {
              if (o.children != null) throw Error(b(60));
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
          l != null && (e.onclick = za);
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
          if (!Mc.hasOwnProperty(t))
            e: {
              if (t[0] === "o" && t[1] === "n" && (o = t.endsWith("Capture"), a = t.slice(2, o ? t.length - 7 : void 0), u = e[Ge] || null, u = u != null ? u[t] : null, typeof u == "function" && e.removeEventListener(a, u, o), typeof l == "function")) {
                typeof u != "function" && u !== null && (t in e ? e[t] = null : e.hasAttribute(t) && e.removeAttribute(t)), e.addEventListener(a, l, o);
                break e;
              }
              t in e ? e[t] = l : l === !0 ? e.setAttribute(t, "") : Gu(e, t, l);
            }
      }
    }
    function Me(e, a, t) {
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
                    throw Error(b(137, a));
                  default:
                    K(e, a, u, s, t, null);
                }
            }
          o && K(e, a, "srcSet", t.srcSet, t, null), l && K(e, a, "src", t.src, t, null);
          return;
        case "input":
          z("invalid", e);
          var f = u = s = o = null, r = null, d = null;
          for (l in t)
            if (t.hasOwnProperty(l)) {
              var h = t[l];
              if (h != null)
                switch (l) {
                  case "name":
                    o = h;
                    break;
                  case "type":
                    s = h;
                    break;
                  case "checked":
                    r = h;
                    break;
                  case "defaultChecked":
                    d = h;
                    break;
                  case "value":
                    u = h;
                    break;
                  case "defaultValue":
                    f = h;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (h != null)
                      throw Error(b(137, a));
                    break;
                  default:
                    K(e, a, l, h, t, null);
                }
            }
          Dc(
            e,
            u,
            f,
            r,
            d,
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
                  K(e, a, o, f, t, null);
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
                  if (f != null) throw Error(b(91));
                  break;
                default:
                  K(e, a, s, f, t, null);
              }
          Oc(e, l, o, u);
          return;
        case "option":
          for (r in t)
            t.hasOwnProperty(r) && (l = t[r], l != null) && (r === "selected" ? e.selected = l && typeof l != "function" && typeof l != "symbol" : K(e, a, r, l, t, null));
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
          for (d in t)
            if (t.hasOwnProperty(d) && (l = t[d], l != null))
              switch (d) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(b(137, a));
                default:
                  K(e, a, d, l, t, null);
              }
          return;
        default:
          if ($r(a)) {
            for (h in t)
              t.hasOwnProperty(h) && (l = t[h], l !== void 0 && qr(
                e,
                a,
                h,
                l,
                t,
                void 0
              ));
            return;
          }
      }
      for (f in t)
        t.hasOwnProperty(f) && (l = t[f], l != null && K(e, a, f, l, t, null));
    }
    function Bg(e, a, t, l) {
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
          var o = null, u = null, s = null, f = null, r = null, d = null, h = null;
          for (m in t) {
            var L = t[m];
            if (t.hasOwnProperty(m) && L != null)
              switch (m) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  r = L;
                default:
                  l.hasOwnProperty(m) || K(e, a, m, null, l, L);
              }
          }
          for (var i in l) {
            var m = l[i];
            if (L = t[i], l.hasOwnProperty(i) && (m != null || L != null))
              switch (i) {
                case "type":
                  u = m;
                  break;
                case "name":
                  o = m;
                  break;
                case "checked":
                  d = m;
                  break;
                case "defaultChecked":
                  h = m;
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
                    throw Error(b(137, a));
                  break;
                default:
                  m !== L && K(
                    e,
                    a,
                    i,
                    m,
                    l,
                    L
                  );
              }
          }
          rr(
            e,
            s,
            f,
            r,
            d,
            h,
            u,
            o
          );
          return;
        case "select":
          m = s = f = i = null;
          for (u in t)
            if (r = t[u], t.hasOwnProperty(u) && r != null)
              switch (u) {
                case "value":
                  break;
                case "multiple":
                  m = r;
                default:
                  l.hasOwnProperty(u) || K(
                    e,
                    a,
                    u,
                    null,
                    l,
                    r
                  );
              }
          for (o in l)
            if (u = l[o], r = t[o], l.hasOwnProperty(o) && (u != null || r != null))
              switch (o) {
                case "value":
                  i = u;
                  break;
                case "defaultValue":
                  f = u;
                  break;
                case "multiple":
                  s = u;
                default:
                  u !== r && K(
                    e,
                    a,
                    o,
                    u,
                    l,
                    r
                  );
              }
          a = f, t = s, l = m, i != null ? Il(e, !!t, i, !1) : !!l != !!t && (a != null ? Il(e, !!t, a, !0) : Il(e, !!t, t ? [] : "", !1));
          return;
        case "textarea":
          m = i = null;
          for (f in t)
            if (o = t[f], t.hasOwnProperty(f) && o != null && !l.hasOwnProperty(f))
              switch (f) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  K(e, a, f, null, l, o);
              }
          for (s in l)
            if (o = l[s], u = t[s], l.hasOwnProperty(s) && (o != null || u != null))
              switch (s) {
                case "value":
                  i = o;
                  break;
                case "defaultValue":
                  m = o;
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (o != null) throw Error(b(91));
                  break;
                default:
                  o !== u && K(e, a, s, o, l, u);
              }
          Rc(e, i, m);
          return;
        case "option":
          for (var x in t)
            i = t[x], t.hasOwnProperty(x) && i != null && !l.hasOwnProperty(x) && (x === "selected" ? e.selected = !1 : K(
              e,
              a,
              x,
              null,
              l,
              i
            ));
          for (r in l)
            i = l[r], m = t[r], l.hasOwnProperty(r) && i !== m && (i != null || m != null) && (r === "selected" ? e.selected = i && typeof i != "function" && typeof i != "symbol" : K(
              e,
              a,
              r,
              i,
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
          for (var w in t)
            i = t[w], t.hasOwnProperty(w) && i != null && !l.hasOwnProperty(w) && K(e, a, w, null, l, i);
          for (d in l)
            if (i = l[d], m = t[d], l.hasOwnProperty(d) && i !== m && (i != null || m != null))
              switch (d) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (i != null)
                    throw Error(b(137, a));
                  break;
                default:
                  K(
                    e,
                    a,
                    d,
                    i,
                    l,
                    m
                  );
              }
          return;
        default:
          if ($r(a)) {
            for (var I in t)
              i = t[I], t.hasOwnProperty(I) && i !== void 0 && !l.hasOwnProperty(I) && qr(
                e,
                a,
                I,
                void 0,
                l,
                i
              );
            for (h in l)
              i = l[h], m = t[h], !l.hasOwnProperty(h) || i === m || i === void 0 && m === void 0 || qr(
                e,
                a,
                h,
                i,
                l,
                m
              );
            return;
          }
      }
      for (var p in t)
        i = t[p], t.hasOwnProperty(p) && i != null && !l.hasOwnProperty(p) && K(e, a, p, null, l, i);
      for (L in l)
        i = l[L], m = t[L], !l.hasOwnProperty(L) || i === m || i == null && m == null || K(e, a, L, i, l, m);
    }
    function jn(e) {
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
    function Dg() {
      if (typeof performance.getEntriesByType == "function") {
        for (var e = 0, a = 0, t = performance.getEntriesByType("resource"), l = 0; l < t.length; l++) {
          var o = t[l], u = o.transferSize, s = o.initiatorType, f = o.duration;
          if (u && f && jn(s)) {
            for (s = 0, f = o.responseEnd, l += 1; l < t.length; l++) {
              var r = t[l], d = r.startTime;
              if (d > f) break;
              var h = r.transferSize, L = r.initiatorType;
              h && jn(L) && (r = r.responseEnd, s += h * (r < f ? 1 : (f - d) / (r - d)));
            }
            if (--l, a += 8 * (u + s) / (o.duration / 1e3), e++, 10 < e) break;
          }
        }
        if (0 < e) return a / e / 1e6;
      }
      return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
    }
    var zr = null, Nr = null;
    function ks(e) {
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
    function zm(e, a) {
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
    function Pr(e, a) {
      return e === "textarea" || e === "noscript" || typeof a.children == "string" || typeof a.children == "number" || typeof a.children == "bigint" || typeof a.dangerouslySetInnerHTML == "object" && a.dangerouslySetInnerHTML !== null && a.dangerouslySetInnerHTML.__html != null;
    }
    var Zf = null;
    function Rg() {
      var e = window.event;
      return e && e.type === "popstate" ? e === Zf ? !1 : (Zf = e, !0) : (Zf = null, !1);
    }
    var Nm = typeof setTimeout == "function" ? setTimeout : void 0, Og = typeof clearTimeout == "function" ? clearTimeout : void 0, Zn = typeof Promise == "function" ? Promise : void 0, Eg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Zn < "u" ? function(e) {
      return Zn.resolve(null).then(e).catch(Hg);
    } : Nm;
    function Hg(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function kt(e) {
      return e === "head";
    }
    function Qn(e, a) {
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
    function Jn(e, a) {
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
    function Fr(e) {
      var a = e.firstChild;
      for (a && a.nodeType === 10 && (a = a.nextSibling); a; ) {
        var t = a;
        switch (a = a.nextSibling, t.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            Fr(t), Jr(t);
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
    function Ug(e, a, t, l) {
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
        if (e = ia(e.nextSibling), e === null) break;
      }
      return null;
    }
    function qg(e, a, t) {
      if (a === "") return null;
      for (; e.nodeType !== 3; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = ia(e.nextSibling), e === null)) return null;
      return e;
    }
    function Pm(e, a) {
      for (; e.nodeType !== 8; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = ia(e.nextSibling), e === null)) return null;
      return e;
    }
    function Gr(e) {
      return e.data === "$?" || e.data === "$~";
    }
    function _r(e) {
      return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
    }
    function zg(e, a) {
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
    function ia(e) {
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
    var Xr = null;
    function $n(e) {
      e = e.nextSibling;
      for (var a = 0; e; ) {
        if (e.nodeType === 8) {
          var t = e.data;
          if (t === "/$" || t === "/&") {
            if (a === 0)
              return ia(e.nextSibling);
            a--;
          } else
            t !== "$" && t !== "$!" && t !== "$?" && t !== "$~" && t !== "&" || a++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function ec(e) {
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
    function Fm(e, a, t) {
      switch (a = ks(t), e) {
        case "html":
          if (e = a.documentElement, !e) throw Error(b(452));
          return e;
        case "head":
          if (e = a.head, !e) throw Error(b(453));
          return e;
        case "body":
          if (e = a.body, !e) throw Error(b(454));
          return e;
        default:
          throw Error(b(451));
      }
    }
    function Oo(e) {
      for (var a = e.attributes; a.length; )
        e.removeAttributeNode(a[0]);
      Jr(e);
    }
    var da = /* @__PURE__ */ new Map(), ac = /* @__PURE__ */ new Set();
    function As(e) {
      return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
    }
    var ja = _.d;
    _.d = {
      f: Ng,
      r: Pg,
      D: Fg,
      C: Gg,
      L: _g,
      m: Xg,
      X: Wg,
      S: Vg,
      M: Kg
    };
    function Ng() {
      var e = ja.f(), a = Xs();
      return e || a;
    }
    function Pg(e) {
      var a = _l(e);
      a !== null && a.tag === 5 && a.type === "form" ? Ep(a) : ja.r(e);
    }
    var Kl = typeof document > "u" ? null : document;
    function Gm(e, a, t) {
      var l = Kl;
      if (l && typeof a == "string" && a) {
        var o = ua(a);
        o = 'link[rel="' + e + '"][href="' + o + '"]', typeof t == "string" && (o += '[crossorigin="' + t + '"]'), ac.has(o) || (ac.add(o), e = { rel: e, crossOrigin: t, href: a }, l.querySelector(o) === null && (a = l.createElement("link"), Me(a, "link", e), be(a), l.head.appendChild(a)));
      }
    }
    function Fg(e) {
      ja.D(e), Gm("dns-prefetch", e, null);
    }
    function Gg(e, a) {
      ja.C(e, a), Gm("preconnect", e, a);
    }
    function _g(e, a, t) {
      ja.L(e, a, t);
      var l = Kl;
      if (l && e && a) {
        var o = 'link[rel="preload"][as="' + ua(a) + '"]';
        a === "image" && t && t.imageSrcSet ? (o += '[imagesrcset="' + ua(
          t.imageSrcSet
        ) + '"]', typeof t.imageSizes == "string" && (o += '[imagesizes="' + ua(
          t.imageSizes
        ) + '"]')) : o += '[href="' + ua(e) + '"]';
        var u = o;
        switch (a) {
          case "style":
            u = Pl(e);
            break;
          case "script":
            u = jl(e);
        }
        da.has(u) || (e = ae(
          {
            rel: "preload",
            href: a === "image" && t && t.imageSrcSet ? void 0 : e,
            as: a
          },
          t
        ), da.set(u, e), l.querySelector(o) !== null || a === "style" && l.querySelector(ou(u)) || a === "script" && l.querySelector(uu(u)) || (a = l.createElement("link"), Me(a, "link", e), be(a), l.head.appendChild(a)));
      }
    }
    function Xg(e, a) {
      ja.m(e, a);
      var t = Kl;
      if (t && e) {
        var l = a && typeof a.as == "string" ? a.as : "script", o = 'link[rel="modulepreload"][as="' + ua(l) + '"][href="' + ua(e) + '"]', u = o;
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            u = jl(e);
        }
        if (!da.has(u) && (e = ae({ rel: "modulepreload", href: e }, a), da.set(u, e), t.querySelector(o) === null)) {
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
          l = t.createElement("link"), Me(l, "link", e), be(l), t.head.appendChild(l);
        }
      }
    }
    function Vg(e, a, t) {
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
            e = ae(
              { rel: "stylesheet", href: e, "data-precedence": a },
              t
            ), (t = da.get(u)) && qi(e, t);
            var r = s = l.createElement("link");
            be(r), Me(r, "link", e), r._p = new Promise(function(d, h) {
              r.onload = d, r.onerror = h;
            }), r.addEventListener("load", function() {
              f.loading |= 1;
            }), r.addEventListener("error", function() {
              f.loading |= 2;
            }), f.loading |= 4, $u(s, a, l);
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
    function Wg(e, a) {
      ja.X(e, a);
      var t = Kl;
      if (t && e) {
        var l = vl(t).hoistableScripts, o = jl(e), u = l.get(o);
        u || (u = t.querySelector(uu(o)), u || (e = ae({ src: e, async: !0 }, a), (a = da.get(o)) && zi(e, a), u = t.createElement("script"), be(u), Me(u, "link", e), t.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, l.set(o, u));
      }
    }
    function Kg(e, a) {
      ja.M(e, a);
      var t = Kl;
      if (t && e) {
        var l = vl(t).hoistableScripts, o = jl(e), u = l.get(o);
        u || (u = t.querySelector(uu(o)), u || (e = ae({ src: e, async: !0, type: "module" }, a), (a = da.get(o)) && zi(e, a), u = t.createElement("script"), be(u), Me(u, "link", e), t.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, l.set(o, u));
      }
    }
    function tc(e, a, t, l) {
      var o = (o = ct.current) ? As(o) : null;
      if (!o) throw Error(b(446));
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
            )) && !u._p && (s.instance = u, s.state.loading = 5), da.has(e) || (t = {
              rel: "preload",
              as: "style",
              href: t.href,
              crossOrigin: t.crossOrigin,
              integrity: t.integrity,
              media: t.media,
              hrefLang: t.hrefLang,
              referrerPolicy: t.referrerPolicy
            }, da.set(e, t), u || jg(
              o,
              e,
              t,
              s.state
            ))), a && l === null)
              throw Error(b(528, ""));
            return s;
          }
          if (a && l !== null)
            throw Error(b(529, ""));
          return null;
        case "script":
          return a = t.async, t = t.src, typeof t == "string" && a && typeof a != "function" && typeof a != "symbol" ? (a = jl(t), t = vl(
            o
          ).hoistableScripts, l = t.get(a), l || (l = {
            type: "script",
            instance: null,
            count: 0,
            state: null
          }, t.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
        default:
          throw Error(b(444, e));
      }
    }
    function Pl(e) {
      return 'href="' + ua(e) + '"';
    }
    function ou(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function _m(e) {
      return ae({}, e, {
        "data-precedence": e.precedence,
        precedence: null
      });
    }
    function jg(e, a, t, l) {
      e.querySelector('link[rel="preload"][as="style"][' + a + "]") ? l.loading = 1 : (a = e.createElement("link"), l.preload = a, a.addEventListener("load", function() {
        return l.loading |= 1;
      }), a.addEventListener("error", function() {
        return l.loading |= 2;
      }), Me(a, "link", t), be(a), e.head.appendChild(a));
    }
    function jl(e) {
      return '[src="' + ua(e) + '"]';
    }
    function uu(e) {
      return "script[async]" + e;
    }
    function lc(e, a, t) {
      if (a.count++, a.instance === null)
        switch (a.type) {
          case "style":
            var l = e.querySelector(
              'style[data-href~="' + ua(t.href) + '"]'
            );
            if (l)
              return a.instance = l, be(l), l;
            var o = ae({}, t, {
              "data-href": t.href,
              "data-precedence": t.precedence,
              href: null,
              precedence: null
            });
            return l = (e.ownerDocument || e).createElement(
              "style"
            ), be(l), Me(l, "style", o), $u(l, t.precedence, e), a.instance = l;
          case "stylesheet":
            o = Pl(t.href);
            var u = e.querySelector(
              ou(o)
            );
            if (u)
              return a.state.loading |= 4, a.instance = u, be(u), u;
            l = _m(t), (o = da.get(o)) && qi(l, o), u = (e.ownerDocument || e).createElement("link"), be(u);
            var s = u;
            return s._p = new Promise(function(f, r) {
              s.onload = f, s.onerror = r;
            }), Me(u, "link", l), a.state.loading |= 4, $u(u, t.precedence, e), a.instance = u;
          case "script":
            return u = jl(t.src), (o = e.querySelector(
              uu(u)
            )) ? (a.instance = o, be(o), o) : (l = t, (o = da.get(u)) && (l = ae({}, t), zi(l, o)), e = e.ownerDocument || e, o = e.createElement("script"), be(o), Me(o, "link", l), e.head.appendChild(o), a.instance = o);
          case "void":
            return null;
          default:
            throw Error(b(443, a.type));
        }
      else
        a.type === "stylesheet" && (a.state.loading & 4) === 0 && (l = a.instance, a.state.loading |= 4, $u(l, t.precedence, e));
      return a.instance;
    }
    function $u(e, a, t) {
      for (var l = t.querySelectorAll(
        'link[rel="stylesheet"][data-precedence],style[data-precedence]'
      ), o = l.length ? l[l.length - 1] : null, u = o, s = 0; s < l.length; s++) {
        var f = l[s];
        if (f.dataset.precedence === a) u = f;
        else if (u !== o) break;
      }
      u ? u.parentNode.insertBefore(e, u.nextSibling) : (a = t.nodeType === 9 ? t.head : t, a.insertBefore(e, a.firstChild));
    }
    function qi(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.title == null && (e.title = a.title);
    }
    function zi(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.integrity == null && (e.integrity = a.integrity);
    }
    var es = null;
    function oc(e, a, t) {
      if (es === null) {
        var l = /* @__PURE__ */ new Map(), o = es = /* @__PURE__ */ new Map();
        o.set(t, l);
      } else
        o = es, l = o.get(t), l || (l = /* @__PURE__ */ new Map(), o.set(t, l));
      if (l.has(e)) return l;
      for (l.set(e, null), t = t.getElementsByTagName(e), o = 0; o < t.length; o++) {
        var u = t[o];
        if (!(u[Jo] || u[Ie] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
          var s = u.getAttribute(a) || "";
          s = e + s;
          var f = l.get(s);
          f ? f.push(u) : l.set(s, [u]);
        }
      }
      return l;
    }
    function uc(e, a, t) {
      e = e.ownerDocument || e, e.head.insertBefore(
        t,
        a === "title" ? e.querySelector("head > title") : null
      );
    }
    function Yg(e, a, t) {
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
    function Xm(e) {
      return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
    }
    function Zg(e, a, t, l) {
      if (t.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (t.state.loading & 4) === 0) {
        if (t.instance === null) {
          var o = Pl(l.href), u = a.querySelector(
            ou(o)
          );
          if (u) {
            a = u._p, a !== null && typeof a == "object" && typeof a.then == "function" && (e.count++, e = Ms.bind(e), a.then(e, e)), t.state.loading |= 4, t.instance = u, be(u);
            return;
          }
          u = a.ownerDocument || a, l = _m(l), (o = da.get(o)) && qi(l, o), u = u.createElement("link"), be(u);
          var s = u;
          s._p = new Promise(function(f, r) {
            s.onload = f, s.onerror = r;
          }), Me(u, "link", l), t.instance = u;
        }
        e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(t, a), (a = t.state.preload) && (t.state.loading & 3) === 0 && (e.count++, t = Ms.bind(e), a.addEventListener("load", t), a.addEventListener("error", t));
      }
    }
    var Qf = 0;
    function Qg(e, a) {
      return e.stylesheets && e.count === 0 && as(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(t) {
        var l = setTimeout(function() {
          if (e.stylesheets && as(e, e.stylesheets), e.unsuspend) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        }, 6e4 + a);
        0 < e.imgBytes && Qf === 0 && (Qf = 62500 * Dg());
        var o = setTimeout(
          function() {
            if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && as(e, e.stylesheets), e.unsuspend)) {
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
    function Ms() {
      if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
        if (this.stylesheets) as(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          this.unsuspend = null, e();
        }
      }
    }
    var Ts = null;
    function as(e, a) {
      e.stylesheets = null, e.unsuspend !== null && (e.count++, Ts = /* @__PURE__ */ new Map(), a.forEach(Jg, e), Ts = null, Ms.call(e));
    }
    function Jg(e, a) {
      if (!(a.state.loading & 4)) {
        var t = Ts.get(e);
        if (t) var l = t.get(null);
        else {
          t = /* @__PURE__ */ new Map(), Ts.set(e, t);
          for (var o = e.querySelectorAll(
            "link[data-precedence],style[data-precedence]"
          ), u = 0; u < o.length; u++) {
            var s = o[u];
            (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (t.set(s.dataset.precedence, s), l = s);
          }
          l && t.set(null, l);
        }
        o = a.instance, s = o.getAttribute("data-precedence"), u = t.get(s) || l, u === l && t.set(null, o), t.set(s, o), this.count++, l = Ms.bind(this), o.addEventListener("load", l), o.addEventListener("error", l), u ? u.parentNode.insertBefore(o, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(o, e.firstChild)), a.state.loading |= 4;
      }
    }
    var Vo = {
      $$typeof: qa,
      Provider: null,
      Consumer: null,
      _currentValue: zt,
      _currentValue2: zt,
      _threadCount: 0
    };
    function $g(e, a, t, l, o, u, s, f, r) {
      this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = wf(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = wf(0), this.hiddenUpdates = wf(null), this.identifierPrefix = l, this.onUncaughtError = o, this.onCaughtError = u, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = r, this.incompleteTransitions = /* @__PURE__ */ new Map();
    }
    function Vm(e, a, t, l, o, u, s, f, r, d, h, L) {
      return e = new $g(
        e,
        a,
        t,
        s,
        r,
        d,
        h,
        L,
        f
      ), a = 1, u === !0 && (a |= 24), u = We(3, null, null, a), e.current = u, u.stateNode = e, a = di(), a.refCount++, e.pooledCache = a, a.refCount++, u.memoizedState = {
        element: l,
        isDehydrated: t,
        cache: a
      }, pi(u), e;
    }
    function Wm(e) {
      return e ? (e = Sl, e) : Sl;
    }
    function Km(e, a, t, l, o, u) {
      o = Wm(o), l.context === null ? l.context = o : l.pendingContext = o, l = mt(a), l.payload = { element: t }, u = u === void 0 ? null : u, u !== null && (l.callback = u), t = ht(e, l, a), t !== null && (Fe(t, e, a), Io(t, e, a));
    }
    function sc(e, a) {
      if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var t = e.retryLane;
        e.retryLane = t !== 0 && t < a ? t : a;
      }
    }
    function Ni(e, a) {
      sc(e, a), (e = e.alternate) && sc(e, a);
    }
    function jm(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = Qt(e, 67108864);
        a !== null && Fe(a, e, 67108864), Ni(e, 67108864);
      }
    }
    function fc(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = Qe();
        a = Zr(a);
        var t = Qt(e, a);
        t !== null && Fe(t, e, a), Ni(e, a);
      }
    }
    var Bs = !0;
    function eL(e, a, t, l) {
      var o = B.T;
      B.T = null;
      var u = _.p;
      try {
        _.p = 2, Pi(e, a, t, l);
      } finally {
        _.p = u, B.T = o;
      }
    }
    function aL(e, a, t, l) {
      var o = B.T;
      B.T = null;
      var u = _.p;
      try {
        _.p = 8, Pi(e, a, t, l);
      } finally {
        _.p = u, B.T = o;
      }
    }
    function Pi(e, a, t, l) {
      if (Bs) {
        var o = Vr(l);
        if (o === null)
          Yf(
            e,
            a,
            l,
            Ds,
            t
          ), rc(e, l);
        else if (lL(
          o,
          e,
          a,
          t,
          l
        ))
          l.stopPropagation();
        else if (rc(e, l), a & 4 && -1 < tL.indexOf(e)) {
          for (; o !== null; ) {
            var u = _l(o);
            if (u !== null)
              switch (u.tag) {
                case 3:
                  if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                    var s = Ht(u.pendingLanes);
                    if (s !== 0) {
                      var f = u;
                      for (f.pendingLanes |= 2, f.entangledLanes |= 2; s; ) {
                        var r = 1 << 31 - Ze(s);
                        f.entanglements[1] |= r, s &= ~r;
                      }
                      Ia(u), (G & 6) === 0 && (Ss = je() + 500, lu(0, !1));
                    }
                  }
                  break;
                case 31:
                case 13:
                  f = Qt(u, 2), f !== null && Fe(f, u, 2), Xs(), Ni(u, 2);
              }
            if (u = Vr(l), u === null && Yf(
              e,
              a,
              l,
              Ds,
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
    function Vr(e) {
      return e = ei(e), Fi(e);
    }
    var Ds = null;
    function Fi(e) {
      if (Ds = null, e = ml(e), e !== null) {
        var a = jo(e);
        if (a === null) e = null;
        else {
          var t = a.tag;
          if (t === 13) {
            if (e = mc(a), e !== null) return e;
            e = null;
          } else if (t === 31) {
            if (e = hc(a), e !== null) return e;
            e = null;
          } else if (t === 3) {
            if (a.stateNode.current.memoizedState.isDehydrated)
              return a.tag === 3 ? a.stateNode.containerInfo : null;
            e = null;
          } else a !== e && (e = null);
        }
      }
      return Ds = e, null;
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
          switch (_1()) {
            case xc:
              return 2;
            case Sc:
              return 8;
            case ss:
            case X1:
              return 32;
            case Cc:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Wr = !1, yt = null, xt = null, St = null, Wo = /* @__PURE__ */ new Map(), Ko = /* @__PURE__ */ new Map(), st = [], tL = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
      " "
    );
    function rc(e, a) {
      switch (e) {
        case "focusin":
        case "focusout":
          yt = null;
          break;
        case "dragenter":
        case "dragleave":
          xt = null;
          break;
        case "mouseover":
        case "mouseout":
          St = null;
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
      }, a !== null && (a = _l(a), a !== null && jm(a)), e) : (e.eventSystemFlags |= l, a = e.targetContainers, o !== null && a.indexOf(o) === -1 && a.push(o), e);
    }
    function lL(e, a, t, l, o) {
      switch (a) {
        case "focusin":
          return yt = mo(
            yt,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "dragenter":
          return xt = mo(
            xt,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "mouseover":
          return St = mo(
            St,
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
    function Zm(e) {
      var a = ml(e.target);
      if (a !== null) {
        var t = jo(a);
        if (t !== null) {
          if (a = t.tag, a === 13) {
            if (a = mc(t), a !== null) {
              e.blockedOn = a, Xd(e.priority, function() {
                fc(t);
              });
              return;
            }
          } else if (a === 31) {
            if (a = hc(t), a !== null) {
              e.blockedOn = a, Xd(e.priority, function() {
                fc(t);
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
    function ts(e) {
      if (e.blockedOn !== null) return !1;
      for (var a = e.targetContainers; 0 < a.length; ) {
        var t = Vr(e.nativeEvent);
        if (t === null) {
          t = e.nativeEvent;
          var l = new t.constructor(
            t.type,
            t
          );
          dr = l, t.target.dispatchEvent(l), dr = null;
        } else
          return a = _l(t), a !== null && jm(a), e.blockedOn = t, !1;
        a.shift();
      }
      return !0;
    }
    function ic(e, a, t) {
      ts(e) && t.delete(a);
    }
    function oL() {
      Wr = !1, yt !== null && ts(yt) && (yt = null), xt !== null && ts(xt) && (xt = null), St !== null && ts(St) && (St = null), Wo.forEach(ic), Ko.forEach(ic);
    }
    function Pu(e, a) {
      e.blockedOn === a && (e.blockedOn = null, Wr || (Wr = !0, Le.unstable_scheduleCallback(
        Le.unstable_NormalPriority,
        oL
      )));
    }
    var Fu = null;
    function dc(e) {
      Fu !== e && (Fu = e, Le.unstable_scheduleCallback(
        Le.unstable_NormalPriority,
        function() {
          Fu === e && (Fu = null);
          for (var a = 0; a < e.length; a += 3) {
            var t = e[a], l = e[a + 1], o = e[a + 2];
            if (typeof l != "function") {
              if (Fi(l || t) === null)
                continue;
              break;
            }
            var u = _l(t);
            u !== null && (e.splice(a, 3), a -= 3, kr(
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
      function a(r) {
        return Pu(r, e);
      }
      yt !== null && Pu(yt, e), xt !== null && Pu(xt, e), St !== null && Pu(St, e), Wo.forEach(a), Ko.forEach(a);
      for (var t = 0; t < st.length; t++) {
        var l = st[t];
        l.blockedOn === e && (l.blockedOn = null);
      }
      for (; 0 < st.length && (t = st[0], t.blockedOn === null); )
        Zm(t), t.blockedOn === null && st.shift();
      if (t = (e.ownerDocument || e).$$reactFormReplay, t != null)
        for (l = 0; l < t.length; l += 3) {
          var o = t[l], u = t[l + 1], s = o[Ge] || null;
          if (typeof u == "function")
            s || dc(t);
          else if (s) {
            var f = null;
            if (u && u.hasAttribute("formAction")) {
              if (o = u, s = u[Ge] || null)
                f = s.formAction;
              else if (Fi(o) !== null) continue;
            } else f = s.action;
            typeof f == "function" ? t[l + 1] = f : (t.splice(l, 3), l -= 3), dc(t);
          }
        }
    }
    function Qm() {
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
    function Gi(e) {
      this._internalRoot = e;
    }
    Ks.prototype.render = Gi.prototype.render = function(e) {
      var a = this._internalRoot;
      if (a === null) throw Error(b(409));
      var t = a.current, l = Qe();
      Km(t, l, e, a, null, null);
    };
    Ks.prototype.unmount = Gi.prototype.unmount = function() {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var a = e.containerInfo;
        Km(e.current, 2, null, e, null, null), Xs(), a[Gl] = null;
      }
    };
    function Ks(e) {
      this._internalRoot = e;
    }
    Ks.prototype.unstable_scheduleHydration = function(e) {
      if (e) {
        var a = kc();
        e = { blockedOn: null, target: e, priority: a };
        for (var t = 0; t < st.length && a !== 0 && a < st[t].priority; t++) ;
        st.splice(t, 0, e), t === 0 && Zm(e);
      }
    };
    var nc = cc.version;
    if (nc !== "19.2.8")
      throw Error(
        b(
          527,
          nc,
          "19.2.8"
        )
      );
    _.findDOMNode = function(e) {
      var a = e._reactInternals;
      if (a === void 0)
        throw typeof e.render == "function" ? Error(b(188)) : (e = Object.keys(e).join(","), Error(b(268, e)));
      return e = U1(a), e = e !== null ? gc(e) : null, e = e === null ? null : e.stateNode, e;
    };
    var uL = {
      bundleType: 0,
      version: "19.2.8",
      rendererPackageName: "react-dom",
      currentDispatcherRef: B,
      reconcilerVersion: "19.2.8"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (ho = __REACT_DEVTOOLS_GLOBAL_HOOK__, !ho.isDisabled && ho.supportsFiber))
      try {
        Yo = ho.inject(
          uL
        ), Ye = ho;
      } catch {
      }
    var ho;
    js.createRoot = function(e, a) {
      if (!pc(e)) throw Error(b(299));
      var t = !1, l = "", o = Gp, u = _p, s = Xp;
      return a != null && (a.unstable_strictMode === !0 && (t = !0), a.identifierPrefix !== void 0 && (l = a.identifierPrefix), a.onUncaughtError !== void 0 && (o = a.onUncaughtError), a.onCaughtError !== void 0 && (u = a.onCaughtError), a.onRecoverableError !== void 0 && (s = a.onRecoverableError)), a = Vm(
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
        Qm
      ), e[Gl] = a.current, Ui(e), new Gi(a);
    };
    js.hydrateRoot = function(e, a, t) {
      if (!pc(e)) throw Error(b(299));
      var l = !1, o = "", u = Gp, s = _p, f = Xp, r = null;
      return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (o = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError), t.formState !== void 0 && (r = t.formState)), a = Vm(
        e,
        1,
        !0,
        a,
        t ?? null,
        l,
        o,
        r,
        u,
        s,
        f,
        Qm
      ), a.context = Wm(null), t = a.current, l = Qe(), l = Zr(l), o = mt(l), o.callback = null, ht(t, o, l), t = l, a.current.lanes = t, Qo(a, t), Ia(a), e[Gl] = a.current, Ui(e), new Ks(a);
    };
    js.version = "19.2.8";
  });

  // node_modules/react-dom/client.js
  var ah = ya((RL, eh) => {
    "use strict";
    function $m() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($m);
        } catch (e) {
          console.error(e);
        }
    }
    $m(), eh.exports = Jm();
  });

  // node_modules/react/cjs/react-jsx-runtime.production.js
  var fh = ya((Zs) => {
    "use strict";
    var nL = /* @__PURE__ */ Symbol.for("react.transitional.element"), cL = /* @__PURE__ */ Symbol.for("react.fragment");
    function sh(e, a, t) {
      var l = null;
      if (t !== void 0 && (l = "" + t), a.key !== void 0 && (l = "" + a.key), "key" in a) {
        t = {};
        for (var o in a)
          o !== "key" && (t[o] = a[o]);
      } else t = a;
      return a = t.ref, {
        $$typeof: nL,
        type: e,
        key: l,
        ref: a !== void 0 ? a : null,
        props: t
      };
    }
    Zs.Fragment = cL;
    Zs.jsx = sh;
    Zs.jsxs = sh;
  });

  // node_modules/react/jsx-runtime.js
  var ih = ya((VL, rh) => {
    "use strict";
    rh.exports = fh();
  });

  // shopify/runtime/client.tsx
  var Bt = he(de()), r1 = he(ah());

  // src/components/storefront/Storefront.tsx
  var Se = he(de());

  // shopify/runtime/router.tsx
  var fu = he(de());

  // src/components/storefront/launch-styles.ts
  var th = [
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
  var lh = {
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
  var oh = {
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
  var uh = [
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
  var Te = (e) => `/storefront/shoot/${e}.webp`, _i = {
    "M02-BLACK": [
      { src: Te("m02-black-front-retouched"), label: "On model \xB7 front", status: "retouched", view: "front" },
      { src: Te("m02-black-outfit-retouched"), label: "On model \xB7 outfit", status: "retouched", view: "outfit" }
    ],
    "U01-BLACK": [
      { src: Te("boxy-black-wo1-front"), label: "On model \xB7 front", status: "photo", view: "front" },
      { src: Te("boxy-black-wo1-back"), label: "On model \xB7 back", status: "photo", view: "back" },
      { src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-front.webp?v=1796001112", label: "On her \xB7 front", status: "generated", view: "outfit" },
      { src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-back.webp?v=1796001112", label: "On her \xB7 back", status: "generated", view: "outfit" }
    ],
    "U02-BLACK": [
      { src: Te("boxy-black-wordmark-front"), label: "On model \xB7 front", status: "photo", view: "front" },
      { src: Te("boxy-black-wordmark-back"), label: "On model \xB7 back", status: "photo", view: "back" }
    ],
    "M01-BLACK": [
      { src: Te("m01-black-front"), label: "On model \xB7 front", status: "photo" },
      { src: Te("m01-black-back"), label: "On model \xB7 back", status: "photo", view: "back" },
      { src: Te("m01-black-detail"), label: "Logo detail", status: "photo" },
      { src: Te("m01-black-action"), label: "In motion", status: "photo", view: "outfit" }
    ],
    "M01-NAVY-BLUE": [
      { src: Te("m01-navy-blue-front"), label: "On model \xB7 front", status: "photo" },
      { src: Te("m01-navy-blue-back"), label: "On model \xB7 back", status: "photo", view: "back" },
      { src: Te("m01-navy-blue-full-body"), label: "Full outfit", status: "photo", view: "outfit" }
    ],
    "M01-WHITE": [
      { src: Te("m01-white-front-colour-preview"), label: "On model \xB7 front", status: "preview" }
    ],
    "M01-LIGHT-GRAY": [
      { src: Te("m01-light-gray-front-colour-preview"), label: "On model \xB7 front", status: "preview" }
    ],
    "M03-BLACK": [
      { src: Te("m03-black-front"), label: "On model \xB7 front", status: "photo", view: "front" },
      { src: Te("m03-black-back-outfit"), label: "On model \xB7 back", status: "photo", view: "back" }
    ]
  };
  for (let { sku: e, front: a, back: t } of uh)
    _i[e] = [
      { src: a, label: "On model \xB7 front", status: "generated", view: "front" },
      { src: t, label: "On model \xB7 back", status: "generated", view: "back" }
    ];

  // src/components/storefront/catalog.ts
  var su = ["men", "women", "unisex"], rL = {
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
  }, iL = {
    m02: { mark: "WON OF ONE wordmark", detail: "Full WON OF ONE wordmark on the front hem" },
    m03: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    w03: { mark: "WON OF ONE wordmark", detail: "WON OF ONE wordmark treatment" },
    w04: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    u01: { mark: "WO1 chest logo", detail: "WO1 chest logo" },
    u02: { mark: "WON OF ONE wordmark", detail: "WON OF ONE chest wordmark" }
  }, Be = th.map((e) => ({
    styleId: e.id,
    id: e.slug,
    ...lh[e.id],
    category: rL[e.id],
    audience: e.group,
    price: e.priceMinor,
    treatment: iL[e.id],
    variants: e.colours.map((a) => {
      let t = "backImage" in a ? a.backImage : void 0, l = t ? "photo" : a.image.includes("colour-preview") ? "preview" : "placeholder", o = _i[a.sku], u = oh[a.sku], s = e.id === "m01" ? `/storefront/shoot/m01-${a.name.toLowerCase().replaceAll(" ", "-")}-product-` : void 0, f = [
        ...o ?? [],
        ...u ? [{ src: u, label: "Product \xB7 front", status: "mockup", view: "front" }] : !o || l !== "placeholder" ? [{ src: s ? `${s}front.webp` : a.image, label: o ? "Product \xB7 front" : t ? "Front" : "Product", status: l }] : [],
        ...t ? [{ src: s ? `${s}back.webp` : t, label: o ? "Product \xB7 back" : "Back", status: l }] : []
      ];
      return { ...a, image: f[0].src, backImage: o?.find((r) => r.view === "back")?.src ?? t, photos: f, mediaStatus: f[0].status };
    })
  }));
  function Vi(e) {
    return "backImage" in e && typeof e.backImage == "string" ? e.backImage : void 0;
  }
  function Wi(e) {
    return su.some((a) => a === e);
  }
  function dL(e, a) {
    return Wi(a) && (e.audience === "Unisex" || e.audience.toLowerCase() === a);
  }
  function Ki(e) {
    return Be.filter((a) => dL(a, e));
  }
  function Ys(e) {
    return [...new Set(Ki(e).map((a) => a.category))];
  }
  var ji = (e) => new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    currencyDisplay: "code"
  }).format(e / 100), Xi = { "/storefront/court.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-court.jpg?v=1796001113", "/storefront/hanger-rotations/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-side.webp?v=1796001112", "/storefront/hero/studio-intro-end.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112", "/storefront/hero/studio-intro-start.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", "/storefront/instagram/DcCNBKaylHX.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DcCNBKaylHX.jpg?v=1796001112", "/storefront/instagram/Dd1zvRQKQM9.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd1zvRQKQM9.jpg?v=1796001112", "/storefront/instagram/Dd624wVix7l.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd624wVix7l.jpg?v=1796001112", "/storefront/instagram/DdmOLtmI7Hz.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DdmOLtmI7Hz.jpg?v=1796001112", "/storefront/instagram/Ddr0TtNyjuC.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddr0TtNyjuC.jpg?v=1796001112", "/storefront/instagram/Ddz5Hofifcu.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddz5Hofifcu.jpg?v=1796001112", "/storefront/logo.png": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-logo.png?v=1796001112", "/storefront/products/m03-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-blue.webp?v=1796001112", "/storefront/products/m03-light-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-light-gray.webp?v=1796001112", "/storefront/products/m04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-black.webp?v=1796001112", "/storefront/products/m04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-white.webp?v=1796001112", "/storefront/products/m05-beige.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-beige.webp?v=1796001112", "/storefront/products/m05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-black.webp?v=1796001112", "/storefront/products/m05-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-white.webp?v=1796001112", "/storefront/products/u01-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-charcoal.webp?v=1796001112", "/storefront/products/u01-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-dark-blue.webp?v=1796001112", "/storefront/products/u01-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-white.webp?v=1796001112", "/storefront/products/u02-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-charcoal.webp?v=1796001112", "/storefront/products/u02-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-dark-blue.webp?v=1796001112", "/storefront/products/u02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-white.webp?v=1796001112", "/storefront/products/w01-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-coffee-brown.webp?v=1796001112", "/storefront/products/w01-royal-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-royal-blue.webp?v=1796001112", "/storefront/products/w01-wine-red.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-wine-red.webp?v=1796001112", "/storefront/products/w02-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-black.webp?v=1796001112", "/storefront/products/w02-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-coffee-brown.webp?v=1796001112", "/storefront/products/w02-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-navy-blue.webp?v=1796001112", "/storefront/products/w02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-white.webp?v=1796001112", "/storefront/products/w03-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-black.webp?v=1796001112", "/storefront/products/w03-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-brown.webp?v=1796001112", "/storefront/products/w03-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-purple.webp?v=1796001112", "/storefront/products/w03-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-navy-blue.webp?v=1796001112", "/storefront/products/w03-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-pink.webp?v=1796001112", "/storefront/products/w03-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-white.webp?v=1796001112", "/storefront/products/w04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-black.webp?v=1796001112", "/storefront/products/w04-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-brown.webp?v=1796001112", "/storefront/products/w04-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-purple.webp?v=1796001112", "/storefront/products/w04-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-navy-blue.webp?v=1796001112", "/storefront/products/w04-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-pink.webp?v=1796001112", "/storefront/products/w04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-white.webp?v=1796001113", "/storefront/products/w05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-black.webp?v=1796001112", "/storefront/products/w05-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-brown.webp?v=1796001112", "/storefront/products/w05-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-heather-gray.webp?v=1796001112", "/storefront/products/w05-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-pink.webp?v=1796001112", "/storefront/products/w06-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-black.webp?v=1796001112", "/storefront/products/w06-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-brown.webp?v=1796001112", "/storefront/products/w06-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-heather-gray.webp?v=1796001112", "/storefront/products/w06-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-pink.webp?v=1796001112", "/storefront/products/w07-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-black.webp?v=1796001112", "/storefront/products/w07-caramel.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-caramel.webp?v=1796001112", "/storefront/products/w07-khaki.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-khaki.webp?v=1796001112", "/storefront/products/w07-light-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-light-purple.webp?v=1796001112", "/storefront/products/w07-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-pink.webp?v=1796001112", "/storefront/products/w08-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-black.webp?v=1796001112", "/storefront/products/w08-caramel.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-caramel.webp?v=1796001112", "/storefront/products/w08-khaki.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-khaki.webp?v=1796001112", "/storefront/products/w08-light-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-light-purple.webp?v=1796001112", "/storefront/products/w08-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-pink.webp?v=1796001112", "/storefront/shoot/boxy-black-wo1-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wo1-back.webp?v=1796001112", "/storefront/shoot/boxy-black-wo1-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wo1-front.webp?v=1796001112", "/storefront/shoot/boxy-black-wordmark-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wordmark-back.webp?v=1796001112", "/storefront/shoot/boxy-black-wordmark-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wordmark-front.webp?v=1796001112", "/storefront/shoot/m01-black-action.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-action.webp?v=1796001112", "/storefront/shoot/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-back.webp?v=1796001112", "/storefront/shoot/m01-black-detail.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-detail.webp?v=1796001112", "/storefront/shoot/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-front.webp?v=1796001112", "/storefront/shoot/m01-black-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-back.webp?v=1796001112", "/storefront/shoot/m01-black-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-front.webp?v=1796001112", "/storefront/shoot/m01-light-gray-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-back.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-full-body.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-full-body.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-front.webp?v=1796001112", "/storefront/shoot/m01-white-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-white-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-back.webp?v=1796001112", "/storefront/shoot/m01-white-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-front.webp?v=1796001112", "/storefront/shoot/m02-black-front-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-front-retouched.webp?v=1796001112", "/storefront/shoot/m02-black-outfit-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-outfit-retouched.webp?v=1796001112", "/storefront/shoot/m03-black-back-outfit.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m03-black-back-outfit.webp?v=1796001112", "/storefront/shoot/m03-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m03-black-front.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-back.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-front.webp?v=1796001112", "/storefront/womens/w01-royal-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-back.webp?v=1796001112", "/storefront/womens/w01-royal-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-front.webp?v=1796001112", "/storefront/womens/w04-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-back.webp?v=1796001112", "/storefront/womens/w04-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-front.webp?v=1796001112", "/storefront/womens/w06-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-back.webp?v=1796001112", "/storefront/womens/w06-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-black.mp4": "https://cdn.shopify.com/videos/c/vp/722b63f4d406424399a7c09ab56c403c/722b63f4d406424399a7c09ab56c403c.SD-480p-0.9Mbps-103236560.mp4", "/storefront/hanger-rotations/m01-light-gray.mp4": "https://cdn.shopify.com/videos/c/vp/5f87699f9bd74b178baeaf0482e11839/5f87699f9bd74b178baeaf0482e11839.SD-480p-0.9Mbps-103236561.mp4", "/storefront/hanger-rotations/m01-navy-blue.mp4": "https://cdn.shopify.com/videos/c/vp/47509e8995f34232a34ea08cf6e53a47/47509e8995f34232a34ea08cf6e53a47.SD-480p-0.9Mbps-103236562.mp4", "/storefront/hanger-rotations/m01-white.mp4": "https://cdn.shopify.com/videos/c/vp/da528d23332c41478e8dee2953b8b36a/da528d23332c41478e8dee2953b8b36a.SD-480p-0.9Mbps-103236565.mp4", "/storefront/hero/studio-intro.mp4": "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4" };
  for (let e of Be) for (let a of e.variants) {
    a.image = Xi[a.image] || a.image, a.backImage && (a.backImage = Xi[a.backImage] || a.backImage);
    for (let t of a.photos) t.src = Xi[t.src] || t.src;
  }

  // shopify/runtime/jsx-runtime.ts
  var ie = he(ih());

  // shopify/media-dimensions.json
  var dh = {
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
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wo1-back.webp?v=1796001112": {
      width: 1200,
      height: 1600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wo1-front.webp?v=1796001112": {
      width: 1200,
      height: 1600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wordmark-back.webp?v=1796001112": {
      width: 1200,
      height: 1600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wordmark-front.webp?v=1796001112": {
      width: 1200,
      height: 1600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-action.webp?v=1796001112": {
      width: 1350,
      height: 1800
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
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-full-body.webp?v=1796001112": {
      width: 1350,
      height: 1800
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
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m03-black-back-outfit.webp?v=1796001112": {
      width: 1350,
      height: 1800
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
    }
  };

  // shopify/runtime/jsx-runtime.ts
  var nh = dh;
  function ch(e, a) {
    let t = a;
    return e === "img" && t && typeof t.src == "string" && nh[t.src] ? { ...nh[t.src], ...t } : t;
  }
  var c = (e, a, t) => (0, ie.jsx)(e, ch(e, a), t), C = (e, a, t) => (0, ie.jsxs)(e, ch(e, a), t);

  // shopify/runtime/router.tsx
  function Yi(e) {
    if (!e.startsWith("/") || e.startsWith("//")) return e;
    let a = new URL(e, "https://wonof1.com"), t = a.pathname.split("/").filter(Boolean);
    return t[0] === "product" && t[2] ? (a.pathname = "/products/" + t[2], a.searchParams.set("department", t[1])) : ["men", "women", "unisex"].includes(t[0]) && (a.pathname = "/pages/" + t[0], t[1] && a.searchParams.set("category", decodeURIComponent(t[1]))), a.pathname + a.search + a.hash;
  }
  function Zi(e) {
    let a = /^\/pages\/(men|women|unisex)$/.exec(e.pathname);
    if (a) return "/" + a[1] + (e.searchParams.get("category") ? "/" + encodeURIComponent(e.searchParams.get("category")) : "");
    let t = /^\/(?:pages\/shop-|products\/)([^/]+)$/.exec(e.pathname);
    if (t) {
      let l = Be.find((s) => s.id === t[1]), o = e.searchParams.get("department"), u = l?.audience === "Unisex" && ["men", "women", "unisex"].includes(o ?? "") ? o : l?.audience.toLowerCase();
      return l ? `/product/${u}/${l.id}` : "/";
    }
    return "/";
  }
  var Qi = (0, fu.createContext)({ path: "/", router: { push() {
  } } });
  function ph({ path: e, router: a, children: t }) {
    return /* @__PURE__ */ c(Qi.Provider, { value: { path: e, router: a }, children: t });
  }
  var mh = () => (0, fu.useContext)(Qi).path, Ji = () => (0, fu.useContext)(Qi).router;
  function X({ href: e, children: a, onClick: t, prefetch: l, scroll: o, replace: u, ...s }) {
    let f = Ji();
    return /* @__PURE__ */ c("a", { ...s, href: Yi(e), "data-store-route": e, onClick: (r) => {
      t?.(r), !(r.defaultPrevented || r.button !== 0 || r.metaKey || r.ctrlKey || r.shiftKey || r.altKey || s.target === "_blank" || !e.startsWith("/") || e.startsWith("//")) && /^\/(?:$|#|men(?:\/|$)|women(?:\/|$)|unisex(?:\/|$)|product\/)/.test(e) && (r.preventDefault(), f.push(e, { scroll: o }));
    }, children: a });
  }

  // src/components/storefront/useProductTransitions.ts
  var ad = he(de());

  // src/components/storefront/motion.ts
  var Yl = "cubic-bezier(.22,.8,.2,1)";
  function Ya() {
    return typeof window > "u" ? !1 : matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("reduced") || new URLSearchParams(location.search).get("motion") === "reduce";
  }
  var At = () => Ya() ? "instant" : "smooth";

  // src/components/storefront/useProductTransitions.ts
  var ye, ru = /* @__PURE__ */ new Map();
  function yh(e, a) {
    return ru.get(e)?.pathname || a;
  }
  var Qs = Ya, Mt = 0.6, xh = `inset(${Mt}% ${Mt}% ${Mt}% ${Mt}%)`;
  function hh(e, a) {
    let t = e.split("/").filter(Boolean), l = a.split("/").filter(Boolean);
    return e !== a && ["men", "women"].includes(t[0]) && t[0] === l[0] && t.length <= 2 && l.length <= 2;
  }
  function Zl(e) {
    let a = e.getBoundingClientRect(), t = Math.min(a.width / e.naturalWidth, a.height / e.naturalHeight), l = e.naturalWidth * t, o = e.naturalHeight * t;
    return { x: a.x + (a.width - l) / 2, y: a.y + (a.height - o) / 2, width: l, height: o };
  }
  function $i() {
    let e = Array.from(document.querySelectorAll(".gallery img")), a = e[0] || null, t = 0;
    for (let l of e) {
      if (!l.naturalWidth) continue;
      let o = Zl(l), u = Math.max(0, Math.min(innerHeight, o.y + o.height) - Math.max(0, o.y)) * Math.max(0, Math.min(innerWidth, o.x + o.width) - Math.max(0, o.x));
      u > t && (t = u, a = l);
    }
    return a;
  }
  function td(e) {
    if (e.hasAttribute("data-rail-product")) return e.closest(".clothing-rail")?.querySelector('[data-rail-visible="true"] img') || null;
    if (e.hasAttribute("data-quarterzip-product"))
      return e.closest(".qz-showcase")?.querySelector(".qz-worn") || null;
    let a = e.closest(".product-card")?.querySelector(".picture") || e, t = a.matches(":hover") ? a.querySelector("img.card-back") : null;
    return t?.complete && t.naturalWidth ? t : a.querySelector("img");
  }
  function ed(e, a) {
    let t = e.closest(".picture, .gallery, .rail-face")?.getBoundingClientRect();
    if (!t) return xh;
    let l = Math.max(Mt, Math.max(0, t.top - a.y) / a.height * 100), o = Math.max(Mt, Math.max(0, a.x + a.width - t.right) / a.width * 100), u = Math.max(Mt, Math.max(0, a.y + a.height - t.bottom) / a.height * 100), s = Math.max(Mt, Math.max(0, t.left - a.x) / a.width * 100);
    return e.closest(".rail-face") && (e.style.clipPath === "inset(0px 50% 0px 0px)" && (o = Math.max(o, 50)), e.style.clipPath === "inset(0px 0px 0px 50%)" && (s = Math.max(s, 50))), `inset(${l}% ${o}% ${u}% ${s}%)`;
  }
  var gh = null, $t;
  function mL(e, a) {
    ye?.cancel();
    let t = Zl(e), l = document.createElement("img");
    l.src = e.currentSrc, l.alt = "", l.dataset.productTransition = "quarterzip", l.setAttribute("aria-hidden", "true"), Object.assign(l.style, { position: "fixed", left: `${t.x}px`, top: `${t.y}px`, width: `${t.width}px`, height: `${t.height}px`, zIndex: "90", pointerEvents: "none", transformOrigin: "top left", objectFit: "contain" });
    let o = document.createElement("div");
    o.dataset.productTransition = "veil", o.setAttribute("aria-hidden", "true"), o.inert = !0, Object.assign(o.style, { position: "fixed", inset: "0", background: "white", zIndex: "80", pointerEvents: "none" });
    let u = document.getElementById("main");
    if (u) {
      let x = u.cloneNode(!0);
      x.removeAttribute("id"), x.querySelectorAll("[id]").forEach((w) => w.removeAttribute("id")), x.querySelectorAll(".qz-model").forEach((w) => {
        w.style.visibility = "hidden";
      }), Object.assign(x.style, { position: "absolute", width: `${u.offsetWidth}px`, top: `${u.getBoundingClientRect().top}px`, left: `${u.getBoundingClientRect().left}px`, margin: "0" }), o.append(x);
    }
    document.body.append(o, l), l.style.maskImage = "linear-gradient(to right,transparent,#000 12%,#000 88%,transparent)";
    let s = [], f = null, r = null, d = "", h = !1, L = !1, i = () => {
      if (!h) {
        h = !0, s.forEach((x) => x.cancel()), l.remove(), o.remove(), r?.remove(), f && (f.style.visibility = d), clearTimeout(m), ye?.cancel === i && (ye = void 0);
        for (let x of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(x, i);
      }
    }, m = window.setTimeout(i, 2500);
    for (let x of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(x, i, { passive: !0, once: !0 });
    ye = { href: a, cancel: i, arrive: async () => {
      if (L || h) return;
      if (L = !0, window.scrollTo({ top: 0, behavior: "instant" }), f = document.querySelector(".gallery img"), !f) {
        i();
        return;
      }
      if (d = f.style.visibility, f.style.visibility = "hidden", await f.decode().catch(() => {
      }), h || !f.naturalWidth) {
        i();
        return;
      }
      let x = Zl(f), w = Math.min(x.width / (t.width * 0.5), x.height / (t.height * 0.4)), I = x.x + x.width / 2 - t.width * 0.5 * w - t.x, p = x.y + x.height / 2 - t.height * 0.36 * w - t.y, n = `translate(${I}px,${p}px) scale(${w})`;
      s.push(l.animate([
        { transform: "none", clipPath: "inset(0% 0% 0% 0%)" },
        { transform: n, clipPath: "inset(16% 25% 44% 25%)" }
      ], { duration: 850, easing: "cubic-bezier(.4,0,.16,1)", fill: "forwards" })), s.push(l.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 590, duration: 140, fill: "forwards" })), r = document.createElement("img"), r.src = f.currentSrc, r.alt = "", r.dataset.productTransition = "incoming", Object.assign(r.style, { position: "fixed", left: `${x.x}px`, top: `${x.y}px`, width: `${x.width}px`, height: `${x.height}px`, objectFit: "contain", zIndex: "91", pointerEvents: "none" }), document.body.append(r), s.push(o.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 80, duration: 460, easing: "ease-in-out", fill: "forwards" }));
      let y = r.animate([{ clipPath: "inset(0 0 100% 0)", transform: "scale(.98)" }, { clipPath: "inset(0 0 0% 0)", transform: "scale(1)" }], { delay: 460, duration: 440, easing: Yl, fill: "both" });
      s.push(y), y.finished.then(i, i);
    } };
  }
  function hL() {
    ye?.cancel(), $t = void 0;
  }
  function Sh(e) {
    Ch("/", e);
  }
  function Ch(e, a) {
    if (hL(), Qs()) {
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
    let r = t.cloneNode(!0);
    r.removeAttribute("id"), r.querySelectorAll("[id]").forEach((m) => m.removeAttribute("id")), Object.assign(r.style, { position: "absolute", width: "100%", top: t.getBoundingClientRect().top + "px", left: "0", margin: "0" }), f.append(r), document.body.append(f);
    let d = !1, h = [], L = () => {
      d || (d = !0, f.remove(), h.forEach((m) => m.cancel()), clearTimeout(i), ye?.cancel === L && (ye = void 0), window.removeEventListener("wheel", L), window.removeEventListener("touchstart", L));
    }, i = window.setTimeout(L, 1800);
    window.addEventListener("wheel", L, { passive: !0, once: !0 }), window.addEventListener("touchstart", L, { passive: !0, once: !0 }), ye = { href: e, cancel: L, arrive: () => {
      window.scrollTo({ top: 0, behavior: "instant" }), requestAnimationFrame(() => {
        if (d) return;
        let m = document.querySelector("#main .hero") || document.getElementById("main"), x = u === "curtain" ? 760 : u === "home" ? 700 : 540, w = Yl, I = u === "home" ? [{ transform: "scale(1.09)", opacity: 0.55 }, { transform: "none", opacity: 1 }] : u === "curtain" ? [{ transform: "translateY(65px) scale(.97)" }, { transform: "none" }] : u === "rise" ? [{ transform: "translateY(80px)", opacity: 0.4 }, { transform: "none", opacity: 1 }] : [{ transform: `translateX(${s * 70}px)`, opacity: 0.5 }, { transform: "none", opacity: 1 }], p = u === "curtain" ? [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }] : u === "home" ? [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.94) translateY(30px)" }] : u === "rise" ? [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-65px)" }] : [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-s * 100}px)` }];
        m && h.push(m.animate(I, { duration: x, easing: w }));
        let n = f.animate(p, { duration: x, easing: w, fill: "forwards" });
        h.push(n), n.finished.then(L, L);
      });
    } }, a();
  }
  function Lh(e, a, t, l, o) {
    if (ye?.cancel(), !e.naturalWidth || Qs()) return;
    let u = o || Zl(e), s = o ? xh : ed(e, u), f = document.createElement("img");
    f.src = e.currentSrc, f.alt = "", f.dataset.productTransition = l ? "return" : "image", f.setAttribute("aria-hidden", "true"), Object.assign(f.style, { position: "fixed", left: u.x + "px", top: u.y + "px", width: u.width + "px", height: u.height + "px", objectFit: "contain", clipPath: s, mixBlendMode: "multiply", zIndex: "90", pointerEvents: "none", transformOrigin: "top left", willChange: "transform,opacity,clip-path" });
    let r = document.createElement("div");
    r.dataset.productTransition = "veil", r.setAttribute("aria-hidden", "true"), Object.assign(r.style, { position: "fixed", inset: "0", background: "white", zIndex: "80", pointerEvents: "none" }), document.body.append(r, f), r.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 140, fill: "forwards" });
    let d = null, h = null, L = "", i = null, m = [], x = !1, w = !1, I = () => {
      if (!x) {
        x = !0, m.forEach((n) => n.cancel()), r.getAnimations().forEach((n) => n.cancel()), r.remove(), f.remove(), i?.remove(), h && (h.style.visibility = L), ye?.cancel === I && (ye = void 0), clearTimeout(p);
        for (let n of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(n, I);
      }
    }, p = window.setTimeout(I, 1800);
    for (let n of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(n, I, { passive: !0, once: !0 });
    ye = {
      href: a,
      cancel: I,
      arrive: async () => {
        if (w || x) return;
        w = !0;
        let n = ru.get(t);
        l ? n?.pathname === a && window.scrollTo({ top: n.scroll, behavior: "instant" }) : window.scrollTo({ top: 0, behavior: "instant" });
        let y = l ? Array.from(document.querySelectorAll("main a[href]")).find((S) => S.getAttribute("data-store-route") === t && (S.querySelector("img") || S.hasAttribute("data-rail-product"))) : null;
        d = l ? y ? td(y) : null : document.querySelector(".gallery img"), d && (h = d, L = h.style.visibility, h.style.visibility = "hidden", await d.decode().catch(() => {
        })), requestAnimationFrame(() => requestAnimationFrame(() => {
          if (x) return;
          let S = d?.naturalWidth ? Zl(d) : null, A = S && S.y < innerHeight && S.y + S.height > 0;
          if (r.getAnimations().forEach((v) => v.cancel()), m.push(r.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: "ease-out", fill: "forwards" })), A && d && d.currentSrc !== f.src) {
            i = document.createElement("img"), i.src = d.currentSrc, i.alt = "", i.dataset.productTransition = "incoming", i.setAttribute("aria-hidden", "true"), Object.assign(i.style, { position: "fixed", left: S.x + "px", top: S.y + "px", width: S.width + "px", height: S.height + "px", objectFit: "contain", clipPath: ed(d, S), mixBlendMode: "multiply", zIndex: "91", pointerEvents: "none", willChange: "transform,opacity" }), document.body.append(i), m.push(f.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-8px) scale(.985)" }], { duration: 260, easing: "ease-out", fill: "forwards" }));
            let v = i.animate([{ opacity: 0, transform: "translateY(12px) scale(.985)" }, { opacity: 1, transform: "none" }], { delay: 90, duration: 450, easing: Yl, fill: "both" });
            m.push(v), v.finished.then(I, I);
            return;
          }
          let T = f.animate([
            { transform: "translate(0,0) scale(1)", opacity: 1, clipPath: s },
            A && d ? { transform: "translate(" + (S.x - u.x) + "px," + (S.y - u.y) + "px) scale(" + S.width / u.width + ")", opacity: 1, clipPath: ed(d, S) } : { transform: "translateY(24px) scale(.94)", opacity: 0 }
          ], { duration: l ? 620 : 580, easing: Yl, fill: "forwards" });
          m.push(T), T.finished.then(I, I);
        }));
      }
    };
  }
  function bh(e, a) {
    return (0, ad.useLayoutEffect)(() => {
      let t = gh ?? e, l = hh(t, e);
      if (gh = e, l && !Qs() && document.querySelectorAll(".products .product-card").forEach((o, u) => {
        o.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], {
          duration: 380,
          delay: Math.min(u, 5) * 35,
          easing: Yl,
          fill: "backwards"
        });
      }), ye && e !== ye.href && ye.cancel(), !ye && $t && !e.startsWith("/product/") && Lh($t.image, e, $t.path, !0, $t.rect), ye) ye.arrive();
      else if (t.startsWith("/product/") && !e.startsWith("/product/")) {
        let o = ru.get(t);
        o?.pathname === e && window.scrollTo({ top: o.scroll, behavior: "instant" });
      } else t !== e && e.startsWith("/product/") && window.scrollTo({ top: 0, behavior: "instant" });
      if (!e.startsWith("/product/")) {
        $t = void 0;
        return;
      }
    }, [e]), (0, ad.useLayoutEffect)(() => {
      if (!e.startsWith("/product/")) return;
      let t = () => {
        let s = $i();
        s?.naturalWidth && ($t = { path: e, image: s, rect: Zl(s) });
      };
      t();
      let l = $i(), o = !0;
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
      u.startsWith("/product/") && !e.startsWith("/product/") && ru.set(u, { pathname: e, scroll: window.scrollY });
      let s = e.startsWith("/product/") && !u.startsWith("/product/");
      if (Qs()) {
        (s && ru.get(e)?.pathname === u || u.startsWith("/product/")) && (t.preventDefault(), a.push(o, { scroll: !1 }));
        return;
      }
      if (l.hasAttribute("data-quarterzip-product")) {
        let r = td(l);
        if (r?.naturalWidth) {
          t.preventDefault(), mL(r, u), a.push(o, { scroll: !1 });
          return;
        }
      }
      if (hh(e, u)) {
        t.preventDefault(), a.push(o, { scroll: !1 });
        return;
      }
      let f = s ? $i() : td(l);
      if (t.preventDefault(), l.classList.contains("brand") || !f?.naturalWidth || !s && !u.startsWith("/product/")) {
        Ch(u, () => a.push(o, { scroll: !1 }));
        return;
      }
      Lh(f, u, s ? e : u, s), a.push(o, { scroll: !1 });
    };
  }

  // src/components/storefront/MobileMenu.tsx
  var Js = he(de());
  function wh({ open: e, close: a, groups: t }) {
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
    }, [e, a]), /* @__PURE__ */ C("dialog", { ref: l, className: "mobile-drawer", "aria-label": "Shop menu", onCancel: a, onClick: (o) => {
      if (o.target === o.currentTarget) {
        let u = o.currentTarget.getBoundingClientRect();
        (o.clientX < u.left || o.clientX > u.right) && a();
      }
    }, children: [
      /* @__PURE__ */ C("div", { className: "drawer-top", children: [
        /* @__PURE__ */ c("span", { children: "WON OF ONE" }),
        /* @__PURE__ */ C("button", { onClick: a, "aria-label": "Close menu", autoFocus: !0, children: [
          "Close ",
          /* @__PURE__ */ c("span", { "aria-hidden": "true", children: "\xD7" })
        ] })
      ] }),
      /* @__PURE__ */ c("nav", { "aria-label": "Mobile shop departments", className: "drawer-departments", children: t.map((o) => /* @__PURE__ */ C("details", { name: "shop-department", children: [
        /* @__PURE__ */ C("summary", { children: [
          o.label,
          /* @__PURE__ */ c("span", { "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ C("div", { className: "drawer-links", children: [
          /* @__PURE__ */ C(X, { href: o.href, onClick: a, children: [
            "Shop all ",
            o.label.toLowerCase(),
            " "
          ] }),
          o.links.map((u) => /* @__PURE__ */ c(X, { href: u.href, onClick: a, children: u.label }, u.href))
        ] })
      ] }, o.label)) }),
      /* @__PURE__ */ C("div", { className: "drawer-bottom", children: [
        /* @__PURE__ */ c(X, { href: "/#top", onClick: a, children: "Home" }),
        /* @__PURE__ */ c("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "Instagram" })
      ] })
    ] });
  }

  // src/components/storefront/InstagramFeed.tsx
  var Aa = he(de());

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  var $s = he(de(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
  var vh = (e) => e?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

  // node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
  function Ih(e, a, t = []) {
    if (a == null)
      throw new Error("[lucide]: iconNode is required when icon name is used");
    return {
      name: vh(e),
      size: 24,
      node: a,
      ...t.length > 0 ? { aliases: t } : {}
    };
  }

  // node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
  var kh = (e) => {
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
  var Ah = (e) => {
    let a = kh(e);
    return a.charAt(0).toUpperCase() + a.slice(1);
  };

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var du = he(de(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
  var iu = (...e) => e.filter((a, t, l) => !!a && a.trim() !== "" && l.indexOf(a) === t).join(" ").trim();

  // node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
  var Tt = {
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
  function ld(e) {
    return e != null;
  }
  function Mh(e, a = {}) {
    let t = a.attributeNames ?? {}, l = (i) => t[i] ?? i, o = e.size ?? e.width ?? Tt.width, u = e.size ?? e.height ?? Tt.height, s = e.aliases?.filter((i) => typeof i == "string" && i.trim() !== "").map((i) => `lucide-${i}`) ?? [], f = [...e.name ? [`lucide-${e.name}`] : [], ...s], r = a.className?.split(" ").filter(Boolean) ?? [], d = a.includeDefaultClasses === !1 ? iu(...r) : iu("lucide", ...f, ...r), h = a.absoluteStrokeWidth ? Number(a.strokeWidth ?? Tt["stroke-width"]) * Number(e.size ?? e.width ?? Tt.width) / Number(a.size ?? a.width ?? Tt.width) : a.strokeWidth ?? Tt["stroke-width"];
    return [
      "svg",
      {
        ...Object.entries(Tt).reduce((i, [m, x]) => (i[l(m)] = x, i), {}),
        ..."color" in a && a.color && {
          [l("stroke")]: a.color
        },
        ..."size" in a && ld(a.size) && {
          [l("width")]: a.size,
          [l("height")]: a.size
        },
        ..."width" in a && ld(a.width) && {
          [l("width")]: a.width
        },
        ..."height" in a && ld(a.height) && {
          [l("height")]: a.height
        },
        [l("stroke-width")]: h,
        ...d && {
          [l("class")]: d
        },
        [l("viewBox")]: `0 0 ${o} ${u}`,
        ...a.hasA11yProp === !1 ? {
          [l("aria-hidden")]: "true"
        } : {},
        ..."attributes" in a && a.attributes
      },
      e.node.map((i) => {
        let [m, x, w] = i, I = a.nonScalingStroke ? { [l("vector-effect")]: "non-scaling-stroke", ...x } : x;
        return w ? [m, I, w] : [m, I];
      })
    ];
  }

  // node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
  function Th(e, a = {}) {
    return Mh(e, {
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
  var Bh = (e) => {
    for (let a in e)
      if (a.startsWith("aria-") || a === "role" || a === "title")
        return !0;
    return !1;
  };

  // node_modules/lucide-react/dist/esm/context.mjs
  var Ql = he(de(), 1);
  var gL = (0, Ql.createContext)({});
  var Dh = () => (0, Ql.useContext)(gL);

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var Rh = (0, du.forwardRef)(
    ({
      color: e,
      size: a,
      width: t,
      height: l,
      strokeWidth: o,
      absoluteStrokeWidth: u,
      nonScalingStroke: s,
      className: f = "",
      children: r,
      iconNode: d = [],
      icon: h = {
        node: d,
        aliases: [],
        size: 24
      },
      ...L
    }, i) => {
      let {
        size: m = 24,
        strokeWidth: x = 2,
        absoluteStrokeWidth: w = !1,
        nonScalingStroke: I = !1,
        color: p = "currentColor",
        className: n = ""
      } = Dh() ?? {}, y = !!r || Bh(L), [S, A, T = []] = Th(h, {
        color: e ?? p,
        width: t ?? a ?? m,
        height: l ?? a ?? m,
        strokeWidth: o ?? x,
        absoluteStrokeWidth: u ?? w,
        nonScalingStroke: s ?? I,
        className: iu(n, f),
        hasA11yProp: y,
        attributes: L
      });
      return (0, du.createElement)(
        S,
        {
          ref: i,
          ...A
        },
        [
          ...T.map(([v, M]) => (0, du.createElement)(v, M)),
          ...Array.isArray(r) ? r : [r]
        ]
      );
    }
  );

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  function ka(e, a = [], t = []) {
    let l = typeof e == "string" ? Ih(e, a, t) : e, o = (0, $s.forwardRef)(
      ({ className: u, ...s }, f) => (0, $s.createElement)(Rh, {
        ref: f,
        icon: l,
        className: u,
        ...s
      })
    );
    return l.name && (o.displayName = Ah(l.name)), o;
  }

  // node_modules/lucide-react/dist/esm/icons/check.mjs
  var Oh = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  Oh.node;
  var Jl = ka(Oh);

  // node_modules/lucide-react/dist/esm/icons/pause.mjs
  var Eh = {
    name: "pause",
    size: 24,
    node: [
      ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
      ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
    ]
  };
  Eh.node;
  var nu = ka(Eh);

  // node_modules/lucide-react/dist/esm/icons/play.mjs
  var Hh = {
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
  Hh.node;
  var cu = ka(Hh);

  // node_modules/lucide-react/dist/esm/icons/ruler.mjs
  var Uh = {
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
  Uh.node;
  var $l = ka(Uh);

  // node_modules/lucide-react/dist/esm/icons/x.mjs
  var qh = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  qh.node;
  var pu = ka(qh);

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
  function zh() {
    let e = (0, Aa.useRef)(null), a = (0, Aa.useRef)(null), t = (0, Aa.useRef)(!1), l = (0, Aa.useRef)(!1), o = (0, Aa.useRef)(!1), [u, s] = (0, Aa.useState)(!1), f = (r) => {
      let d = e.current;
      if (!d) return;
      let h = (d.firstElementChild?.getBoundingClientRect().width || 280) + 6, L = d.scrollWidth - d.clientWidth, i = r > 0 && d.scrollLeft >= L - 3 ? 0 : r < 0 && d.scrollLeft <= 3 ? L : Math.min(L, Math.max(0, d.scrollLeft + r * h));
      d.scrollTo({ left: i, behavior: At() });
    };
    return (0, Aa.useEffect)(() => {
      let r = new IntersectionObserver(([p]) => {
        o.current = p.isIntersecting;
      }, { threshold: 0.25 });
      a.current && r.observe(a.current);
      let d = e.current;
      if (!d) {
        r.disconnect();
        return;
      }
      let h = 0, L = d.scrollLeft, i = 0, m = 0, x = () => {
        let p = d.children[0];
        h = d.children[eo.length].offsetLeft - p.offsetLeft, L = d.scrollLeft;
      }, w = new ResizeObserver(x);
      w.observe(d), x();
      let I = (p) => {
        let n = i ? Math.min(p - i, 64) : 0;
        i = p, !u && o.current && !t.current && !l.current && !document.hidden && !Ya() && h > 0 ? (L = (L + n * 0.025) % h, d.scrollLeft = L) : L = d.scrollLeft, m = requestAnimationFrame(I);
      };
      return m = requestAnimationFrame(I), () => {
        r.disconnect(), w.disconnect(), cancelAnimationFrame(m);
      };
    }, [u]), /* @__PURE__ */ C("section", { ref: a, className: "instagram-section", "aria-labelledby": "instagram-title", "aria-roledescription": "carousel", onPointerEnter: () => {
      t.current = !0;
    }, onPointerLeave: () => {
      t.current = !1;
    }, onFocusCapture: () => {
      l.current = !0;
    }, onBlurCapture: (r) => {
      r.currentTarget.contains(r.relatedTarget) || (l.current = !1);
    }, children: [
      /* @__PURE__ */ C("div", { className: "instagram-heading", children: [
        /* @__PURE__ */ c("h2", { id: "instagram-title", children: /* @__PURE__ */ c("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "@wo1_padel " }) }),
        /* @__PURE__ */ C("div", { className: "instagram-actions", children: [
          /* @__PURE__ */ c("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "Follow on Instagram" }),
          /* @__PURE__ */ C("div", { className: "instagram-arrows", children: [
            /* @__PURE__ */ c("button", { className: "round-control instagram-pause", "aria-label": u ? "Play Instagram carousel" : "Pause Instagram carousel", onClick: () => s((r) => !r), children: u ? /* @__PURE__ */ c(cu, { "aria-hidden": "true", size: 14, strokeWidth: 1.75 }) : /* @__PURE__ */ c(nu, { "aria-hidden": "true", size: 14, strokeWidth: 1.75 }) }),
            /* @__PURE__ */ c("button", { className: "text-control", "aria-label": "Previous Instagram posts", onClick: () => {
              s(!0), f(-1);
            }, children: "Previous" }),
            /* @__PURE__ */ c("button", { className: "text-control", "aria-label": "Next Instagram posts", onClick: () => {
              s(!0), f(1);
            }, children: "Next" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ c("div", { className: "instagram-track instagram-continuous", ref: e, onTouchStart: () => s(!0), onWheel: (r) => {
        Math.abs(r.deltaX) > Math.abs(r.deltaY) && s(!0);
      }, children: [...eo, ...eo].map((r, d) => /* @__PURE__ */ C("a", { "aria-hidden": d >= eo.length ? !0 : void 0, tabIndex: d >= eo.length ? -1 : void 0, href: r.href, target: "_blank", rel: "noopener noreferrer", className: "instagram-post", "aria-label": `${r.alt}, view on Instagram`, children: [
        /* @__PURE__ */ c("img", { src: r.image, alt: r.alt, width: 640, height: 800, loading: "lazy", decoding: "async" }),
        /* @__PURE__ */ c("span", { className: "instagram-open", "aria-hidden": "true", children: "View on Instagram" })
      ] }, r.href + d)) })
    ] });
  }

  // src/components/storefront/PurchaseOptions.tsx
  var ao = he(de());

  // src/components/storefront/SizeGuide.tsx
  var xe = he(de());

  // src/components/storefront/size-guides.ts
  var ef = {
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
  ef.w04 = ef.w03;
  var Nh = (e, a) => a === "in" ? e * 2.54 : e, od = (e, a) => a === "in" ? e / 2.54 : e;
  function Ph(e, a, t) {
    if (e.compare.some((s) => !Number.isFinite(a[s]) || a[s] <= 0) || e.compare.some((s) => {
      let f = e.measurements[s];
      return a[s] < Math.min(...f) - 3 || a[s] > Math.max(...f) + 3;
    })) return null;
    let l = e.sizes.map((s, f) => ({
      size: s,
      index: f,
      score: e.compare.reduce((r, d) => {
        let h = e.measurements[d], L = (h[h.length - 1] - h[0]) / (h.length - 1) || 1;
        return r + ((a[d] - h[f]) / L) ** 2;
      }, 0)
    })).sort((s, f) => s.score - f.score), o = l[0];
    if (e.compare.some((s) => Math.abs(a[s] - e.measurements[s][o.index]) > 3)) return null;
    let u = o.index + (t === "closer" ? -1 : t === "roomier" ? 1 : 0);
    return u < 0 || u >= e.sizes.length ? null : { size: e.sizes[u], index: u, baseline: o.size, between: Math.abs(l[1].score - o.score) < 0.01 };
  }

  // src/components/storefront/SizeGuide.tsx
  var yL = {
    Chest: "Measure straight across, just below the armholes.",
    Bust: "Measure straight across the fullest part of the top.",
    Underbust: "Measure straight across the band below the bust.",
    Waist: "Measure across the waistband, without stretching it.",
    Hip: "Measure straight across the widest part of the hips.",
    Length: "Measure from the highest shoulder point to the hem.",
    Shoulder: "Measure across the back, from one shoulder seam to the other.",
    "Sleeve length": "Measure from the sleeve\u2019s shoulder seam to the cuff."
  }, Fh = { closer: "A little closer", same: "Just like this", roomier: "A little roomier" };
  function Gh({ shape: e }) {
    return /* @__PURE__ */ C("svg", { className: "fit-diagram", viewBox: "0 0 240 200", fill: "none", "aria-hidden": "true", children: [
      /* @__PURE__ */ c("g", { stroke: "currentColor", strokeWidth: "1.5", strokeLinejoin: "round", children: e === "bottom" ? /* @__PURE__ */ C(ie.Fragment, { children: [
        /* @__PURE__ */ c("path", { d: "M67 30H173L183 175H132L120 79L108 175H57Z" }),
        /* @__PURE__ */ c("path", { d: "M67 42H173M120 42V79" })
      ] }) : e === "tank" ? /* @__PURE__ */ C(ie.Fragment, { children: [
        /* @__PURE__ */ c("path", { d: "M77 25H95Q120 75 145 25H163L158 73L173 170H67L82 73Z" }),
        /* @__PURE__ */ c("path", { d: "M68 154H172" })
      ] }) : /* @__PURE__ */ C(ie.Fragment, { children: [
        /* @__PURE__ */ c("path", { d: "M87 27Q120 48 153 27L201 58L178 96L158 82V175H82V82L62 96L39 58Z" }),
        /* @__PURE__ */ c("path", { d: "M87 27Q120 66 153 27M84 165H156" })
      ] }) }),
      /* @__PURE__ */ C("g", { stroke: "#8c9a88", strokeWidth: "1", strokeDasharray: "3 3", children: [
        /* @__PURE__ */ c("path", { d: e === "bottom" ? "M67 35H173" : "M82 86H158" }),
        /* @__PURE__ */ c("path", { d: "M215 30V175" }),
        e === "bottom" && /* @__PURE__ */ c("path", { d: "M64 70H176" }),
        e === "tank" && /* @__PURE__ */ c("path", { d: "M76 115H164" })
      ] }),
      /* @__PURE__ */ C("g", { fill: "currentColor", fontSize: "10", fontFamily: "inherit", textAnchor: "middle", children: [
        /* @__PURE__ */ c("text", { x: "120", y: e === "bottom" ? 25 : 78, children: "A" }),
        /* @__PURE__ */ c("text", { x: "226", y: "108", children: e === "top" ? "B" : "C" }),
        e !== "top" && /* @__PURE__ */ c("text", { x: "120", y: e === "bottom" ? 64 : 108, children: "B" })
      ] })
    ] });
  }
  function _h({ styleId: e, productName: a, availableSizes: t, onSelect: l }) {
    let o = ef[e], u = (0, xe.useId)(), s = (0, xe.useRef)(null), f = (0, xe.useRef)(null), [r, d] = (0, xe.useState)(!1), [h, L] = (0, xe.useState)("finder"), [i, m] = (0, xe.useState)(0), [x, w] = (0, xe.useState)("cm"), [I, p] = (0, xe.useState)({}), [n, y] = (0, xe.useState)({}), [S, A] = (0, xe.useState)("same"), [T, v] = (0, xe.useState)(!1), [M, D] = (0, xe.useState)(""), R = `wo1-fit-v1-${e}`;
    if ((0, xe.useEffect)(() => {
      try {
        let g = JSON.parse(localStorage.getItem(R) || "null");
        g && typeof g.measurements == "object" && g.measurements !== null && Object.values(g.measurements).every((k) => typeof k == "number" && Number.isFinite(k) && k > 0 && k < 300) && ["closer", "same", "roomier"].includes(g.fit) && (p(g.measurements), y(Object.fromEntries(Object.entries(g.measurements).map(([k, U]) => [k, String(U)]))), A(g.fit), v(!0));
      } catch {
      }
    }, [R]), (0, xe.useEffect)(() => {
      let g = s.current;
      if (!g || !r) return;
      g.showModal();
      let k = document.body.style.overflow;
      return document.body.style.overflow = "hidden", () => {
        document.body.style.overflow = k, g.close();
      };
    }, [r]), (0, xe.useEffect)(() => {
      r && (f.current?.focus({ preventScroll: !0 }), s.current?.scrollTo(0, 0));
    }, [r, i, h]), !o) return null;
    let Q = Ph(o, I, S), La = i === 2 ? Q?.size : void 0, Dt = !!La && t.some((g) => g.toUpperCase() === La.toUpperCase()), Ma = (g) => Number(od(g, x).toFixed(1)), tf = (g) => {
      g !== x && (y(Object.fromEntries(Object.entries(I).map(([k, U]) => [k, U === void 0 ? "" : String(Number(od(U, g).toFixed(2)))]))), w(g));
    }, gu = (g) => g === "Length" && o.shape === "bottom" ? "Measure from the top of the waistband to the hem. This is the full length, not the inseam." : yL[g], Lu = (g) => {
      L(g), d(!0);
    }, al = () => {
      try {
        T ? localStorage.setItem(R, JSON.stringify({ measurements: I, fit: S })) : localStorage.removeItem(R);
      } catch {
      }
    };
    return /* @__PURE__ */ C(ie.Fragment, { children: [
      /* @__PURE__ */ C("div", { className: "fit-entry", children: [
        /* @__PURE__ */ C("button", { type: "button", className: "fit-launch", onClick: () => Lu("finder"), "aria-haspopup": "dialog", children: [
          /* @__PURE__ */ c($l, { size: 19, strokeWidth: 1.4 }),
          /* @__PURE__ */ C("span", { children: [
            "Find your fit",
            /* @__PURE__ */ c("small", { children: "A few measurements. A closer match." })
          ] })
        ] }),
        /* @__PURE__ */ c("button", { type: "button", className: "fit-chart-link", onClick: () => Lu("chart"), "aria-haspopup": "dialog", children: "Size chart" })
      ] }),
      /* @__PURE__ */ C("dialog", { ref: s, className: "fit-drawer", "aria-labelledby": `${u}-title`, onCancel: () => d(!1), onClick: (g) => {
        if (g.target !== g.currentTarget) return;
        let k = g.currentTarget.getBoundingClientRect();
        (g.clientX < k.left || g.clientX > k.right || g.clientY < k.top || g.clientY > k.bottom) && d(!1);
      }, children: [
        /* @__PURE__ */ C("header", { className: "fit-header", children: [
          /* @__PURE__ */ C("span", { children: [
            "WON OF ONE ",
            /* @__PURE__ */ c("i", { children: "/" }),
            " THE FIT GUIDE"
          ] }),
          /* @__PURE__ */ c("button", { type: "button", "aria-label": "Close size guide", onClick: () => d(!1), children: /* @__PURE__ */ c(pu, { size: 21, strokeWidth: 1.4 }) })
        ] }),
        /* @__PURE__ */ C("div", { className: "fit-product", children: [
          /* @__PURE__ */ c("span", { children: "Made for your kind of movement." }),
          /* @__PURE__ */ c("p", { children: a })
        ] }),
        /* @__PURE__ */ C("div", { className: "fit-nav", role: "group", "aria-label": "Size guide view", children: [
          /* @__PURE__ */ c("button", { type: "button", "aria-pressed": h === "finder", onClick: () => L("finder"), children: "Find your fit" }),
          /* @__PURE__ */ c("button", { type: "button", "aria-pressed": h === "chart", onClick: () => L("chart"), children: "Size chart" })
        ] }),
        /* @__PURE__ */ C("div", { className: "fit-body", children: [
          /* @__PURE__ */ C("div", { className: "fit-toolbar", children: [
            /* @__PURE__ */ c("span", { children: h === "chart" ? "GARMENT MEASUREMENTS" : `0${i + 1} / 03` }),
            /* @__PURE__ */ c("div", { className: "fit-units", role: "group", "aria-label": "Measurement units", children: ["cm", "in"].map((g) => /* @__PURE__ */ c("button", { type: "button", "aria-pressed": x === g, onClick: () => tf(g), children: g }, g)) })
          ] }),
          h === "chart" ? /* @__PURE__ */ C(ie.Fragment, { children: [
            /* @__PURE__ */ c("h2", { id: `${u}-title`, ref: f, tabIndex: -1, children: "The details of a good fit." }),
            /* @__PURE__ */ C("p", { className: "fit-intro", children: [
              "Measured flat, in ",
              x === "cm" ? "centimetres" : "inches",
              ". These are garment dimensions, not body measurements."
            ] }),
            /* @__PURE__ */ c("div", { className: "fit-table-wrap", tabIndex: 0, role: "region", "aria-label": "Garment size chart, scroll horizontally for all measurements", children: /* @__PURE__ */ C("table", { className: "fit-table", children: [
              /* @__PURE__ */ C("caption", { className: "fit-sr-only", children: [
                a,
                " \u2014 garment measurements in ",
                x === "cm" ? "centimetres" : "inches"
              ] }),
              /* @__PURE__ */ c("thead", { children: /* @__PURE__ */ C("tr", { children: [
                /* @__PURE__ */ c("th", { scope: "col", children: "Size" }),
                Object.keys(o.measurements).map((g) => /* @__PURE__ */ C("th", { scope: "col", children: [
                  g,
                  /* @__PURE__ */ c("small", { children: x })
                ] }, g))
              ] }) }),
              /* @__PURE__ */ c("tbody", { children: o.sizes.map((g, k) => /* @__PURE__ */ C("tr", { className: g === La ? "is-match" : void 0, children: [
                /* @__PURE__ */ C("th", { scope: "row", children: [
                  g,
                  g === La && /* @__PURE__ */ c("span", { className: "fit-sr-only", children: " \u2014 your closest match" })
                ] }),
                Object.entries(o.measurements).map(([U, H]) => /* @__PURE__ */ c("td", { children: Ma(H[k]) }, U))
              ] }, g)) })
            ] }) }),
            /* @__PURE__ */ c("p", { className: "fit-note", children: "Measurements may vary by 1\u20133 cm (0.4\u20131.2 in). Size labels are specific to this style; the chart does not indicate stock availability." }),
            /* @__PURE__ */ C("details", { className: "fit-measuring", open: !0, children: [
              /* @__PURE__ */ c("summary", { children: "How to measure" }),
              /* @__PURE__ */ c(Gh, { shape: o.shape }),
              /* @__PURE__ */ c("p", { className: "fit-note", children: "Lay a similar garment flat, smooth it gently and measure without stretching. Widths are edge to edge, not around the body." }),
              /* @__PURE__ */ c("ol", { children: o.compare.map((g, k) => /* @__PURE__ */ C("li", { children: [
                /* @__PURE__ */ c("span", { children: String.fromCharCode(65 + k) }),
                /* @__PURE__ */ C("div", { children: [
                  /* @__PURE__ */ c("strong", { children: g }),
                  /* @__PURE__ */ c("p", { children: gu(g) })
                ] })
              ] }, g)) })
            ] }),
            /* @__PURE__ */ c("button", { type: "button", className: "fit-primary", onClick: () => {
              m(0), L("finder");
            }, children: "Find my closest size " })
          ] }) : i === 0 ? /* @__PURE__ */ C("form", { onSubmit: (g) => {
            if (g.preventDefault(), o.compare.some((k) => !Number.isFinite(I[k]) || I[k] <= 0 || I[k] > 300)) {
              D("Enter each measurement to continue.");
              return;
            }
            D(""), m(1);
          }, children: [
            /* @__PURE__ */ c("h2", { id: `${u}-title`, ref: f, tabIndex: -1, children: "Start with a favourite." }),
            /* @__PURE__ */ C("p", { className: "fit-intro", children: [
              "Take a ",
              o.shape === "bottom" ? "pair with a similar cut and stretch" : "top with a similar cut and stretch",
              " that fits you well. Lay it flat and measure without stretching."
            ] }),
            /* @__PURE__ */ C("div", { className: "fit-measure-visual", children: [
              /* @__PURE__ */ c(Gh, { shape: o.shape }),
              /* @__PURE__ */ C("span", { children: [
                "Measure the garment.",
                /* @__PURE__ */ c("br", {}),
                "Keep the tape flat."
              ] })
            ] }),
            /* @__PURE__ */ c("div", { className: "fit-fields", children: o.compare.map((g, k) => /* @__PURE__ */ C("label", { htmlFor: `${u}-${g}`, children: [
              /* @__PURE__ */ C("span", { children: [
                /* @__PURE__ */ c("b", { children: String.fromCharCode(65 + k) }),
                g
              ] }),
              /* @__PURE__ */ C("div", { className: "fit-input", children: [
                /* @__PURE__ */ c("input", { id: `${u}-${g}`, type: "number", inputMode: "decimal", min: "0.1", max: x === "cm" ? 300 : 118.1, step: "any", required: !0, "aria-describedby": `${u}-${g}-help`, value: n[g] ?? "", onChange: (U) => {
                  let H = U.target.value;
                  y((te) => ({ ...te, [g]: H })), p((te) => ({ ...te, [g]: H === "" ? void 0 : Nh(Number(H), x) }));
                } }),
                /* @__PURE__ */ c("span", { children: x })
              ] }),
              /* @__PURE__ */ c("small", { id: `${u}-${g}-help`, children: gu(g) })
            ] }, g)) }),
            M && /* @__PURE__ */ c("p", { className: "fit-error", role: "alert", children: M }),
            /* @__PURE__ */ c("button", { className: "fit-primary", type: "submit", children: "Next: your fit " }),
            /* @__PURE__ */ c("p", { className: "fit-note fit-private", children: "Your measurements stay in this browser." })
          ] }) : i === 1 ? /* @__PURE__ */ C(ie.Fragment, { children: [
            /* @__PURE__ */ c("h2", { id: `${u}-title`, ref: f, tabIndex: -1, children: "How do you like it?" }),
            /* @__PURE__ */ c("p", { className: "fit-intro", children: "Compared with the garment you just measured." }),
            /* @__PURE__ */ c("div", { className: "fit-choices", role: "group", "aria-label": "Preferred fit", children: ["closer", "same", "roomier"].map((g) => /* @__PURE__ */ C("button", { type: "button", "aria-pressed": S === g, onClick: () => A(g), children: [
              /* @__PURE__ */ c("span", { className: `fit-outline fit-outline-${g}`, "aria-hidden": "true" }),
              /* @__PURE__ */ C("span", { children: [
                /* @__PURE__ */ c("strong", { children: Fh[g] }),
                /* @__PURE__ */ c("small", { children: g === "same" ? "The nearest measurements to your favourite." : g === "closer" ? "One size below the closest match." : "One size above the closest match." })
              ] }),
              /* @__PURE__ */ c("span", { className: "fit-radio", children: S === g && /* @__PURE__ */ c(Jl, { size: 12 }) })
            ] }, g)) }),
            /* @__PURE__ */ C("label", { className: "fit-remember", children: [
              /* @__PURE__ */ c("input", { type: "checkbox", checked: T, onChange: (g) => {
                if (v(g.target.checked), !g.target.checked)
                  try {
                    localStorage.removeItem(R);
                  } catch {
                  }
              } }),
              /* @__PURE__ */ C("span", { children: [
                "Remember my measurements for this style",
                /* @__PURE__ */ c("small", { children: "Saved only on this device. Uncheck to forget." })
              ] })
            ] }),
            /* @__PURE__ */ c("button", { type: "button", className: "fit-primary", onClick: () => {
              al(), m(2);
            }, children: "Show my match " }),
            /* @__PURE__ */ c("button", { type: "button", className: "fit-back", onClick: () => m(0), children: " Edit measurements" })
          ] }) : /* @__PURE__ */ C(ie.Fragment, { children: [
            /* @__PURE__ */ c("h2", { id: `${u}-title`, ref: f, tabIndex: -1, children: Q ? "Your closest match." : "Let\u2019s check the chart." }),
            Q ? /* @__PURE__ */ C(ie.Fragment, { children: [
              /* @__PURE__ */ C("div", { className: "fit-result", children: [
                /* @__PURE__ */ c("span", { children: "SIZE" }),
                /* @__PURE__ */ c("strong", { children: Q.size }),
                /* @__PURE__ */ c("p", { children: Fh[S] })
              ] }),
              /* @__PURE__ */ c("p", { className: "fit-intro", children: Q.between ? "Your measurements sit between two sizes. Compare the neighbouring row before choosing." : S === "same" ? "This is the closest match to the garment you measured." : `Your closest measurement match is ${Q.baseline}. We\u2019ve moved one size ${S === "closer" ? "down" : "up"} for your preferred fit.` }),
              /* @__PURE__ */ C("dl", { className: "fit-comparison", children: [
                /* @__PURE__ */ C("div", { children: [
                  /* @__PURE__ */ c("dt", { children: "Measurement" }),
                  /* @__PURE__ */ C("dd", { children: [
                    "Your garment / Size ",
                    Q.size
                  ] })
                ] }),
                o.compare.map((g) => /* @__PURE__ */ C("div", { children: [
                  /* @__PURE__ */ c("dt", { children: g }),
                  /* @__PURE__ */ C("dd", { children: [
                    Ma(I[g]),
                    " / ",
                    Ma(o.measurements[g][Q.index]),
                    " ",
                    x
                  ] })
                ] }, g))
              ] }),
              /* @__PURE__ */ c("p", { className: "fit-note", children: "A garment comparison, not a guarantee of fit. Fabric, stretch and cut can change how it feels. Allow for the 1\u20133 cm manufacturing variation." }),
              Dt ? /* @__PURE__ */ C("button", { type: "button", className: "fit-primary", onClick: () => {
                l(Q.size), d(!1);
              }, children: [
                "Select size ",
                Q.size,
                " ",
                /* @__PURE__ */ c(Jl, { size: 17 })
              ] }) : /* @__PURE__ */ C("p", { className: "fit-stock", children: [
                "Size ",
                Q.size,
                " isn\u2019t currently available to buy in this colour."
              ] })
            ] }) : /* @__PURE__ */ C("div", { className: "fit-no-match", children: [
              /* @__PURE__ */ c($l, { size: 32, strokeWidth: 1 }),
              /* @__PURE__ */ c("p", { children: "Your measurements or preferred fit fall outside a close match for this style. Check the chart and compare a garment with a similar cut and stretch." })
            ] }),
            /* @__PURE__ */ c("button", { type: "button", className: "fit-secondary", onClick: () => L("chart"), children: "Compare the full size chart " }),
            /* @__PURE__ */ c("button", { type: "button", className: "fit-back", onClick: () => m(0), children: " Start again" })
          ] })
        ] })
      ] })
    ] });
  }

  // src/components/storefront/PurchaseOptions.tsx
  function Xh({ options: e, styleId: a, productName: t }) {
    let [l, o] = (0, ao.useState)(""), [u, s] = (0, ao.useState)("idle"), [f, r] = (0, ao.useState)(""), d = (0, ao.useRef)(!1), h = e.find((i) => i.href === l);
    async function L(i) {
      if (i.preventDefault(), !(!h?.variantId || d.current)) {
        d.current = !0, s("adding"), r("");
        try {
          let m = await fetch("/cart/add.js", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ items: [{ id: h.variantId, quantity: 1 }] })
          }), x = await m.json();
          if (!m.ok) throw new Error(x.description || "This size couldn't be added. Please try again.");
          s("added"), window.dispatchEvent(new Event("wo1:cart-updated"));
        } catch (m) {
          r(m instanceof Error ? m.message : "Couldn't add this item. Please try again."), s("error");
        } finally {
          d.current = !1;
        }
      }
    }
    return /* @__PURE__ */ C(ie.Fragment, { children: [
      /* @__PURE__ */ c(_h, { styleId: a, productName: t, availableSizes: e.map((i) => i.size), onSelect: (i) => {
        let m = e.find((x) => x.size.toUpperCase() === i.toUpperCase());
        m && (o(m.href), s("idle"));
      } }),
      e.length ? /* @__PURE__ */ C("div", { className: "launch-purchase", children: [
        /* @__PURE__ */ C("label", { children: [
          "Size",
          /* @__PURE__ */ C("select", { disabled: u === "adding", value: h?.href ?? "", onChange: (i) => {
            o(i.target.value), s("idle");
          }, children: [
            /* @__PURE__ */ c("option", { value: "", children: "Select a size" }),
            e.map((i) => /* @__PURE__ */ c("option", { value: i.href, children: i.size }, i.href))
          ] })
        ] }),
        h?.variantId ? /* @__PURE__ */ C("form", { action: "/cart/add", method: "post", onSubmit: L, children: [
          /* @__PURE__ */ c("input", { type: "hidden", name: "id", value: h.variantId }),
          /* @__PURE__ */ c("input", { type: "hidden", name: "quantity", value: "1" }),
          /* @__PURE__ */ c("button", { className: "buy-link", type: "submit", disabled: u === "adding", children: u === "adding" ? "Adding\u2026" : "Add to cart" })
        ] }) : h ? /* @__PURE__ */ c("a", { className: "buy-link", href: h.href, children: "Buy now" }) : /* @__PURE__ */ c("button", { disabled: !0, children: "Add to cart" }),
        /* @__PURE__ */ C("div", { "aria-live": "polite", children: [
          u === "added" && /* @__PURE__ */ C("p", { children: [
            "Added to cart. ",
            /* @__PURE__ */ c("a", { className: "cart-view", href: "/cart", children: "View cart" })
          ] }),
          u === "error" && /* @__PURE__ */ c("p", { role: "alert", children: f })
        ] })
      ] }) : /* @__PURE__ */ c("p", { className: "launch-status", children: "Coming soon" })
    ] });
  }

  // src/components/storefront/CartLink.tsx
  var mu = he(de());
  function Vh() {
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
    }, []), t ? /* @__PURE__ */ C("a", { href: "/cart", "aria-label": `Cart, ${e} ${e === 1 ? "item" : "items"}`, children: [
      "Cart",
      e > 0 ? ` (${e})` : ""
    ] }) : null;
  }

  // src/components/storefront/ClothingRail.tsx
  var Za = he(de());
  var ud = 0;
  function Wh({ children: e, title: a, summary: t, count: l }) {
    let o = (0, Za.useRef)(null), u = (0, Za.useRef)(null), [s, f] = (0, Za.useState)({ first: 1, last: 1, start: !0, end: !1 });
    (0, Za.useLayoutEffect)(() => {
      let d = o.current;
      d && ud && (d.scrollLeft = ud);
    }, []), (0, Za.useEffect)(() => {
      let d = o.current;
      if (!d) return;
      let h = 0, L = () => {
        cancelAnimationFrame(h), h = requestAnimationFrame(() => {
          let m = d.getBoundingClientRect(), w = Array.from(d.children).map((n, y) => ({ rect: n.getBoundingClientRect(), index: y })).filter(({ rect: n }) => n.left >= m.left - 2 && n.right <= m.right + 2), I = d.scrollWidth - d.clientWidth, p = {
            first: (w[0]?.index ?? 0) + 1,
            last: (w.at(-1)?.index ?? 0) + 1,
            start: d.scrollLeft <= 2,
            end: d.scrollLeft >= I - 2
          };
          u.current?.style.setProperty("--rail-progress", String(I > 0 ? d.scrollLeft / I : 1)), u.current?.style.setProperty("--rail-window", String(Math.min(1, d.clientWidth / d.scrollWidth))), ud = d.scrollLeft, f((n) => n.first === p.first && n.last === p.last && n.start === p.start && n.end === p.end ? n : p);
        });
      };
      L(), d.addEventListener("scroll", L, { passive: !0 });
      let i = new ResizeObserver(L);
      return i.observe(d), () => {
        cancelAnimationFrame(h), d.removeEventListener("scroll", L), i.disconnect();
      };
    }, []);
    function r(d) {
      let h = o.current;
      if (!h) return;
      let L = Array.from(h.children), i = parseFloat(getComputedStyle(h).paddingLeft) || 0, m = Math.max(1, s.last - s.first + 1), x = d > 0 ? Math.min(L.length - 1, s.last) : Math.max(0, s.first - 1 - m), w = L[x];
      w && h.scrollTo({ left: w.offsetLeft - i, behavior: At() });
    }
    return /* @__PURE__ */ C("section", { ref: u, className: "launch-rail", "aria-labelledby": "launch-rail-title", "data-start": s.start, "data-end": s.end, children: [
      /* @__PURE__ */ C("div", { className: "rail-heading", children: [
        /* @__PURE__ */ C("div", { children: [
          /* @__PURE__ */ c("h2", { id: "launch-rail-title", children: a }),
          /* @__PURE__ */ c("p", { className: "rail-summary", children: t })
        ] }),
        /* @__PURE__ */ C("div", { className: "launch-rail-controls", children: [
          /* @__PURE__ */ C("span", { className: "rail-count", "aria-hidden": "true", children: [
            s.first === s.last ? s.first : `${s.first}\u2013${s.last}`,
            " / ",
            l
          ] }),
          /* @__PURE__ */ c("button", { className: "text-control", "aria-label": "Previous products", "aria-disabled": s.start, onClick: () => {
            s.start || r(-1);
          }, children: "Previous" }),
          /* @__PURE__ */ c("button", { className: "text-control", "aria-label": "Next products", "aria-disabled": s.end, onClick: () => {
            s.end || r(1);
          }, children: "Next" })
        ] })
      ] }),
      /* @__PURE__ */ c("div", { className: "launch-rail-track", ref: o, children: e }),
      /* @__PURE__ */ c("div", { className: "rail-progress", "aria-hidden": "true", children: /* @__PURE__ */ c("span", {}) })
    ] });
  }

  // src/components/storefront/HangerRail.tsx
  var Ja = he(de());

  // src/components/storefront/StorePreferences.tsx
  var to = he(de());
  var Kh = (0, to.createContext)(null);
  function jh({ children: e }) {
    let a = (0, to.useState)({});
    return /* @__PURE__ */ c(Kh.Provider, { value: a, children: e });
  }
  function af() {
    let e = (0, to.useContext)(Kh);
    if (!e) throw new Error("StorePreferences provider is missing");
    return e;
  }

  // src/components/storefront/GarmentRotation.tsx
  var ha = he(de());
  function Yh({ clip: e, view: a, moving: t }) {
    let l = (0, ha.useRef)(null), o = (0, ha.useRef)(null), [u, s] = (0, ha.useState)(!1), [f, r] = (0, ha.useState)(!1), [d, h] = (0, ha.useState)(!1), [L, i] = (0, ha.useState)(!0);
    (0, ha.useEffect)(() => {
      let x = matchMedia("(prefers-reduced-motion: reduce)"), w = () => i(Ya());
      w(), x.addEventListener("change", w);
      let I = new IntersectionObserver(([p]) => {
        s(p.isIntersecting);
      }, { rootMargin: "250px" });
      return l.current && I.observe(l.current), () => {
        x.removeEventListener("change", w), I.disconnect();
      };
    }, []), (0, ha.useEffect)(() => {
      let x = o.current;
      if (!x || !f || d || !u || L || !t) return;
      let w = x.currentTime, I = Math.min(e.times[a], Math.max(0, x.duration - 0.04)), p = 0, n = null, y = Math.max(350, Math.min(1100, Math.abs(I - w) * 400)), S = (A) => {
        if (document.hidden) {
          x.currentTime = I;
          return;
        }
        n ?? (n = A);
        let T = Math.min(1, (A - n) / y), v = 1 - Math.pow(1 - T, 3);
        (!x.seeking || T === 1) && (x.currentTime = w + (I - w) * v), T < 1 && (p = requestAnimationFrame(S));
      };
      return p = requestAnimationFrame(S), () => cancelAnimationFrame(p);
    }, [e, a, t, u, f, d, L]);
    let m = !L && t && !d;
    return /* @__PURE__ */ C("span", { className: "garment-rotation", ref: l, "data-ready": f && m, children: [
      /* @__PURE__ */ c("img", { className: "garment-rotation-poster", src: e.posters[a], alt: "", loading: "lazy", decoding: "async", draggable: !1 }),
      !d && /* @__PURE__ */ c(
        "video",
        {
          ref: o,
          src: u && m || f ? e.src : void 0,
          muted: !0,
          playsInline: !0,
          preload: "auto",
          "aria-hidden": "true",
          tabIndex: -1,
          onLoadedData: (x) => {
            let w = x.currentTarget;
            Math.abs(w.currentTime - e.times[a]) < 0.01 ? r(!0) : w.currentTime = e.times[a];
          },
          onSeeked: () => r(!0),
          onError: () => {
            h(!0), r(!1);
          }
        }
      )
    ] });
  }

  // src/components/storefront/hanger-clips.ts
  var Zh = {
    "M01-WHITE": {
      src: "https://cdn.shopify.com/videos/c/vp/da528d23332c41478e8dee2953b8b36a/da528d23332c41478e8dee2953b8b36a.SD-480p-0.9Mbps-103236565.mp4",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-front.webp?v=1796001112",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-back.webp?v=1796001112",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-side.webp?v=1796001112"
      },
      times: { front: 0, back: 4, side: 2 }
    },
    "M01-LIGHT-GRAY": {
      src: "https://cdn.shopify.com/videos/c/vp/5f87699f9bd74b178baeaf0482e11839/5f87699f9bd74b178baeaf0482e11839.SD-480p-0.9Mbps-103236561.mp4",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-front.webp?v=1796001112",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-back.webp?v=1796001112",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-side.webp?v=1796001112"
      },
      times: { front: 0, back: 4, side: 2 }
    },
    "M01-BLACK": {
      src: "https://cdn.shopify.com/videos/c/vp/722b63f4d406424399a7c09ab56c403c/722b63f4d406424399a7c09ab56c403c.SD-480p-0.9Mbps-103236560.mp4",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-front.webp?v=1796001112",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-back.webp?v=1796001112",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-side.webp?v=1796001112"
      },
      times: { front: 0, back: 4, side: 2 }
    },
    "M01-NAVY-BLUE": {
      src: "https://cdn.shopify.com/videos/c/vp/47509e8995f34232a34ea08cf6e53a47/47509e8995f34232a34ea08cf6e53a47.SD-480p-0.9Mbps-103236562.mp4",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-front.webp?v=1796001112",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-back.webp?v=1796001112",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-side.webp?v=1796001112"
      },
      times: { front: 0, back: 4, side: 2 }
    }
  };

  // src/components/storefront/HangerRail.tsx
  var Qa = Be.find((e) => e.styleId === "m01");
  function xL() {
    return /* @__PURE__ */ C("svg", { className: "shoot-hanger", viewBox: "0 0 280 74", fill: "none", "aria-hidden": "true", children: [
      /* @__PURE__ */ c("path", { d: "M140 28V17c0-5 10-5 10-11 0-7-13-7-13 0", stroke: "currentColor", strokeWidth: "1.8" }),
      /* @__PURE__ */ c("path", { d: "m140 25-68 30c-5 3-3 7 2 7h132c5 0 7-4 2-7L140 25Z", fill: "#ab8c66", stroke: "#806748", strokeWidth: "1.4" }),
      /* @__PURE__ */ c("path", { d: "m86 54 54-24 54 24", stroke: "#d4bb99", strokeWidth: "2" })
    ] });
  }
  function Qh() {
    let [e, a] = af(), t = e.homeHangerRail ?? 0, [l, o] = (0, Ja.useState)(!1), [u, s] = (0, Ja.useState)(!0), f = (0, Ja.useRef)(null), r = (0, Ja.useRef)([]), d = Qa.variants[t], h = (0, Ja.useRef)(t);
    (0, Ja.useLayoutEffect)(() => {
      let i = r.current[h.current], m = f.current;
      if (!i || !m) return;
      let x = i.getBoundingClientRect(), w = m.getBoundingClientRect();
      m.scrollLeft += x.left - w.left - (w.width - x.width) / 2;
    }, []);
    function L(i, m = !1, x = !0) {
      let w = (i + Qa.variants.length) % Qa.variants.length;
      a((n) => ({ ...n, homeHangerRail: w })), o(!1);
      let I = r.current[w], p = f.current;
      if (I && p) {
        let n = I.getBoundingClientRect(), y = p.getBoundingClientRect();
        x && p.scrollTo({ left: p.scrollLeft + n.left - y.left - (y.width - n.width) / 2, behavior: At() }), m && I.focus({ preventScroll: !0 });
      }
    }
    return /* @__PURE__ */ C("section", { className: "clothing-rail shoot-rail", "aria-labelledby": "hanger-rail-title", "data-moving": u, children: [
      /* @__PURE__ */ C("div", { className: "rail-heading", children: [
        /* @__PURE__ */ C("div", { children: [
          /* @__PURE__ */ c("h2", { id: "hanger-rail-title", children: "On the rail" }),
          /* @__PURE__ */ c("p", { className: "rail-summary", children: "The athletic tee. Four colours, front to back." })
        ] }),
        /* @__PURE__ */ C("nav", { "aria-label": "Shop collections", children: [
          /* @__PURE__ */ c(X, { href: "/men", children: "Men" }),
          /* @__PURE__ */ c(X, { href: "/women", children: "Women" })
        ] })
      ] }),
      /* @__PURE__ */ c("div", { className: "rail-viewport", ref: f, children: /* @__PURE__ */ C("div", { className: "shoot-rail-track", children: [
        /* @__PURE__ */ c("div", { className: "clothes-bar", "aria-hidden": "true" }),
        Qa.variants.map((i, m) => {
          let x = t === m, w = Zh[i.sku], I = i.photos.filter((p) => p.label.startsWith("Product \xB7"));
          return /* @__PURE__ */ c(
            "button",
            {
              ref: (p) => {
                r.current[m] = p;
              },
              className: "shoot-rail-item",
              "data-video": !!w,
              "aria-label": `${Qa.name}, ${i.name}`,
              "aria-pressed": x,
              tabIndex: x ? 0 : -1,
              onClick: () => L(m),
              onPointerEnter: (p) => {
                p.pointerType === "mouse" && !x && L(m, !1, !1);
              },
              onKeyDown: (p) => {
                ["ArrowLeft", "ArrowRight", "Home", "End"].includes(p.key) && (p.preventDefault(), L(p.key === "Home" ? 0 : p.key === "End" ? Qa.variants.length - 1 : m + (p.key === "ArrowRight" ? 1 : -1), !0));
              },
              style: { "--hanger-angle": `${x ? l ? 180 : 0 : 38}deg`, "--sway-delay": `${m * -0.9}s` },
              children: w ? /* @__PURE__ */ c(Yh, { clip: w, view: x ? l ? "back" : "front" : "side", moving: u }) : /* @__PURE__ */ c("span", { className: "shoot-rail-sway", children: /* @__PURE__ */ C("span", { className: "shoot-rail-turn", children: [
                /* @__PURE__ */ c(xL, {}),
                I.map((p, n) => /* @__PURE__ */ c("span", { className: `shoot-rail-face${n ? " shoot-rail-back" : ""}`, children: /* @__PURE__ */ c("img", { src: p.src, alt: "", loading: "lazy", decoding: "async", draggable: !1 }) }, p.src))
              ] }) })
            },
            i.sku
          );
        })
      ] }) }),
      /* @__PURE__ */ C("div", { className: "rail-caption", children: [
        /* @__PURE__ */ c("button", { className: "rail-text-control", "aria-label": "Previous hanger", onClick: () => L(t - 1), children: "Previous" }),
        /* @__PURE__ */ C("div", { className: "rail-description", children: [
          /* @__PURE__ */ C("p", { "aria-live": "polite", children: [
            Qa.name,
            /* @__PURE__ */ C("span", { children: [
              d.name,
              " \xB7 ",
              l ? "Back" : "Front"
            ] })
          ] }),
          /* @__PURE__ */ C("div", { className: "rail-actions", children: [
            /* @__PURE__ */ c("button", { onClick: () => o((i) => !i), "aria-pressed": l, children: l ? "Show front" : "Show back" }),
            /* @__PURE__ */ c(X, { href: `/product/men/${Qa.id}`, onClick: () => a((i) => ({ ...i, [Qa.id]: t })), children: "View product" })
          ] })
        ] }),
        /* @__PURE__ */ c("button", { className: "rail-text-control", "aria-label": "Next hanger", onClick: () => L(t + 1), children: "Next" })
      ] }),
      /* @__PURE__ */ c("button", { className: "rail-motion", "aria-label": u ? "Pause hanger movement" : "Resume hanger movement", "aria-pressed": !u, onClick: () => s((i) => !i), children: u ? "\u2161" : "\u25B7" })
    ] });
  }

  // src/components/storefront/HeroIntro.tsx
  var De = he(de());
  var Jh = "wo1-studio-hero-v1", SL = "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4", $h = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", e1 = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112";
  function a1() {
    let e = (0, De.useRef)(null), a = (0, De.useRef)(null), [t, l] = (0, De.useState)(!1), [o, u] = (0, De.useState)(!1), [s, f] = (0, De.useState)(!1), [r, d] = (0, De.useState)(!1), [h, L] = (0, De.useState)(!1), [i, m] = (0, De.useState)(!0), [x, w] = (0, De.useState)(!1), [I, p] = (0, De.useState)(!1), [n, y] = (0, De.useState)(!0), [S, A] = (0, De.useState)(!1);
    (0, De.useEffect)(() => {
      let v = matchMedia("(prefers-reduced-motion: reduce)"), M = !1;
      try {
        M = sessionStorage.getItem(Jh) === "seen";
      } catch {
      }
      new URLSearchParams(location.search).get("intro") === "replay" && (M = !1), f(M), u(!M);
      let D = () => l(!Ya()), R = () => y(!document.hidden), Q = () => A(!document.documentElement.hasAttribute("data-arrival"));
      D(), R(), Q();
      let na = new Image();
      na.src = e1, v.addEventListener("change", D), document.addEventListener("visibilitychange", R);
      let La = new MutationObserver(Q);
      La.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-arrival"] });
      let Dt = new IntersectionObserver(([Ma]) => p(Ma.isIntersecting), { threshold: 0.15 });
      return e.current && Dt.observe(e.current), () => {
        v.removeEventListener("change", D), document.removeEventListener("visibilitychange", R), La.disconnect(), Dt.disconnect();
      };
    }, []), (0, De.useEffect)(() => {
      let v = a.current;
      if (!(!v || !h)) {
        if (t && i && I && n && S) {
          let M = !1;
          return v.play().catch(() => {
            M || m(!1);
          }), () => {
            M = !0, v.pause();
          };
        }
        v.pause();
      }
    }, [t, i, I, n, S, h]);
    function T() {
      f(!1), d(!1), L(!1), u(!0), m(!0);
    }
    return /* @__PURE__ */ C("div", { className: "hero-intro", ref: e, children: [
      /* @__PURE__ */ c("img", { className: "hero-intro-still", src: s ? e1 : $h, alt: "", "aria-hidden": "true", fetchPriority: "high" }),
      o && t && !r && /* @__PURE__ */ c(
        "video",
        {
          ref: a,
          className: "hero-intro-video",
          src: SL,
          muted: !0,
          playsInline: !0,
          preload: "auto",
          poster: $h,
          "aria-hidden": "true",
          tabIndex: -1,
          onCanPlay: () => L(!0),
          onPlaying: () => {
            w(!0);
            try {
              sessionStorage.setItem(Jh, "seen");
            } catch {
            }
          },
          onPause: () => w(!1),
          onEnded: () => {
            w(!1), m(!1), f(!0), u(!1), L(!1);
          },
          onError: () => {
            d(!0), u(!1), w(!1);
          }
        }
      ),
      t && !r && S && /* @__PURE__ */ c(
        "button",
        {
          className: "hero-intro-control",
          disabled: !h && !s,
          onClick: () => s ? T() : m((v) => !v),
          "aria-label": s ? "Replay studio introduction" : x ? "Pause studio introduction" : "Play studio introduction",
          children: s ? "Replay intro" : x ? "Pause intro" : h ? "Play intro" : "Intro loading"
        }
      )
    ] });
  }

  // src/components/storefront/assets.json
  var t1 = {
    court: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-court.jpg?v=1796001113",
    logo: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-logo.png?v=1796001112"
  };

  // src/components/storefront/Storefront.tsx
  var ga = (e) => ({ men: "Men", women: "Women", unisex: "Unisex" })[e] || e, l1 = (e, a) => `/product/${a}/${e.id}`, el = (e, a) => `/${e}${a ? "/" + encodeURIComponent(a) : ""}`;
  function hu({ src: e, alt: a, eager: t = !1, className: l }) {
    return /* @__PURE__ */ c("img", { src: e, alt: a, className: l, loading: t ? "eager" : "lazy", decoding: "async" });
  }
  function o1({ children: e }) {
    return /* @__PURE__ */ C("nav", { className: "breadcrumb", "aria-label": "Breadcrumb", children: [
      /* @__PURE__ */ c(X, { href: "/", children: "Home" }),
      /* @__PURE__ */ c("span", { "aria-hidden": "true", children: "/" }),
      e
    ] });
  }
  function u1(e, a, t) {
    return `${e.name}, ${a.name}${t ? `, ${t}` : ""}`;
  }
  var s1 = null, f1 = Be.length, bL = Be.reduce((e, a) => e + a.variants.length, 0);
  function sd({ buyOptions: e = [] }) {
    let a = mh(), t = Ji(), l = bh(a, t), o = a.split("/").filter(Boolean).map((g) => {
      try {
        return decodeURIComponent(g);
      } catch {
        return g;
      }
    }), u = o[0] || "home", [s, f] = af(), r = s.tankLogo === 1 ? "w04" : "w03", [d, h] = (0, Se.useState)(null), [L, i] = (0, Se.useState)(null), m = (0, Se.useCallback)(() => i(null), []), [x, w] = (0, Se.useState)(!1), [I, p] = (0, Se.useState)(null), [n, y] = (0, Se.useState)(!1);
    (0, Se.useEffect)(() => {
      let g = () => y(window.scrollY > 24);
      return g(), window.addEventListener("scroll", g, { passive: !0 }), () => window.removeEventListener("scroll", g);
    }, [a]);
    let S = (0, Se.useRef)(null), A = (0, Se.useRef)(null), T = (0, Se.useRef)(null), v = (0, Se.useRef)(null), M = (0, Se.useRef)(!1), D = (g) => u === "product" && g.id === o[2] && d?.path === a ? d.index : s[g.id] ?? 0, R = (g) => g.variants[D(g)], Q = (g, k) => {
      u === "product" ? h({ path: a, index: k }) : f((U) => ({ ...U, [g.id]: k })), p(null), w(!1);
    };
    (0, Se.useEffect)(() => {
      i(null), w(!1), h(null), p(null);
      let g = s1;
      if (s1 = a, g && g !== a) {
        let k = g.startsWith("/product/") ? Array.from(S.current?.querySelectorAll("a[href]") ?? []).filter((H) => H.getAttribute("data-store-route") === g) : [];
        (k.find((H) => H.closest("h2")) ?? k[0] ?? S.current)?.focus({ preventScroll: !0 });
      }
    }, [a]);
    let na = u === "product" ? Be.find((g) => g.id === o[2]) : void 0, La = na ? R(na).sku : void 0;
    (0, Se.useEffect)(() => {
      if (!na) return;
      let g = na.variants.find((H) => H.sku === La), k = [g && Vi(g), ...na.variants.filter((H) => H !== g).map((H) => H.image)].flatMap((H) => typeof H == "string" ? [H] : []), U = window.setTimeout(() => k.forEach((H) => {
        let te = new Image();
        te.decoding = "async", te.src = H;
      }), 250);
      return () => clearTimeout(U);
    }, [na, La]), (0, Se.useEffect)(() => {
      let g = (U) => {
        A.current?.contains(U.target) || i(null);
      }, k = (U) => {
        U.key === "Escape" && (i(null), w(!1), A.current?.contains(document.activeElement) && (M.current = !0, v.current?.focus(), M.current = !1));
      };
      return document.addEventListener("pointerdown", g), document.addEventListener("focusin", g), document.addEventListener("keydown", k), new URLSearchParams(location.search).get("motion") === "reduce" && document.documentElement.classList.add("reduced"), () => {
        document.removeEventListener("pointerdown", g), document.removeEventListener("focusin", g), document.removeEventListener("keydown", k), document.documentElement.classList.remove("reduced");
      };
    }, []);
    function Dt(g) {
      return /* @__PURE__ */ c("div", { className: "swatches", role: "group", "aria-label": `${g.name} colours`, children: g.variants.map((k, U) => /* @__PURE__ */ c("button", { className: "swatch", "aria-label": k.name, title: k.name, "aria-pressed": D(g) === U, style: { "--colour": k.hex }, onClick: () => Q(g, U), children: /* @__PURE__ */ c("i", {}) }, k.name)) });
    }
    function Ma(g, k) {
      let U = g.styleId === "w03", H = U ? Be.find((q) => q.styleId === r) : g, te = R(H), Oe = Vi(te);
      return /* @__PURE__ */ C("article", { className: "product-card", children: [
        /* @__PURE__ */ C(X, { className: `picture${Oe ? " has-back" : ""}`, href: l1(H, k), children: [
          /* @__PURE__ */ c(hu, { src: te.image, alt: u1(H, te, Oe ? "front" : void 0) }),
          Oe && /* @__PURE__ */ c(hu, { className: "card-back", src: Oe, alt: "" })
        ] }),
        /* @__PURE__ */ c("h2", { children: /* @__PURE__ */ c(X, { href: l1(H, k), children: H.name }) }),
        /* @__PURE__ */ c("p", { className: "card-category", children: H.categoryLabel }),
        /* @__PURE__ */ c("p", { className: "card-price", children: ji(H.price) }),
        /* @__PURE__ */ C("p", { className: "card-colour", children: [
          te.name,
          /* @__PURE__ */ c("span", { "aria-hidden": "true", children: " \xB7 " }),
          H.variants.length,
          " colours"
        ] }),
        U ? /* @__PURE__ */ c("div", { className: "treatment-options", role: "group", "aria-label": "Tank logo", children: ["w03", "w04"].map((q) => /* @__PURE__ */ c("button", { "aria-pressed": r === q, onClick: () => {
          let Rt = Be.find((tl) => tl.styleId === q);
          f((tl) => ({ ...tl, tankLogo: q === "w04" ? 1 : 0, [Rt.id]: Math.max(0, Rt.variants.findIndex((yu) => yu.name === te.name)) }));
        }, children: q === "w03" ? "Wordmark" : "Logo" }, q)) }) : null,
        Dt(H)
      ] }, g.id);
    }
    function tf() {
      return /* @__PURE__ */ C(ie.Fragment, { children: [
        /* @__PURE__ */ C("section", { id: "top", className: "hero", children: [
          /* @__PURE__ */ c(a1, {}),
          /* @__PURE__ */ C("div", { className: "hero-caption", children: [
            /* @__PURE__ */ C("div", { className: "hero-title", children: [
              /* @__PURE__ */ c("p", { className: "hero-eyebrow", children: "Collection 001 \xB7 Padel apparel" }),
              /* @__PURE__ */ c("h1", { children: "WON OF ONE" })
            ] }),
            /* @__PURE__ */ C("nav", { className: "hero-links", "aria-label": "Shop apparel", children: [
              /* @__PURE__ */ c(X, { href: "/men", children: "Shop men" }),
              /* @__PURE__ */ c(X, { href: "/women", children: "Shop women" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ c(Qh, {}),
        /* @__PURE__ */ c(Wh, { title: "Shop Collection 001", count: f1 - 1, summary: /* @__PURE__ */ C(ie.Fragment, { children: [
          f1,
          " styles \xB7 ",
          bL,
          " colourways"
        ] }), children: Be.filter((g) => g.styleId !== "w04").map((g) => Ma(g, g.audience.toLowerCase())) }),
        /* @__PURE__ */ c("section", { className: "category-stories", "aria-label": "Shop by category", children: [["men-s-athletic-shorts-won-of-one", "Khaki"], ["women-s-cross-back-tank-won-of-one", "Black"]].map(([g, k]) => {
          let U = Be.find((Oe) => Oe.id === g);
          if (!U) return null;
          let H = el(U.audience.toLowerCase(), U.category), te = U.variants.find((Oe) => Oe.name === k) ?? U.variants[0];
          return /* @__PURE__ */ C("article", { className: "category-story", children: [
            /* @__PURE__ */ c(X, { className: "story-image", href: H, tabIndex: -1, "aria-hidden": "true", children: /* @__PURE__ */ c(hu, { src: te.image, alt: "" }) }),
            /* @__PURE__ */ C("div", { className: "story-caption", children: [
              /* @__PURE__ */ c("h2", { children: U.category }),
              /* @__PURE__ */ C(X, { href: H, children: [
                "Shop ",
                U.audience.toLowerCase(),
                "\u2019s ",
                U.category.toLowerCase()
              ] })
            ] })
          ] }, U.id);
        }) })
      ] });
    }
    function gu({ dept: g, category: k }) {
      let U = Ys(g), H = Ki(g).filter((q) => !k || q.category === k), te = H.filter((q) => q.audience !== "Unisex"), Oe = H.filter((q) => q.audience === "Unisex");
      return /* @__PURE__ */ C("section", { className: "collection", children: [
        /* @__PURE__ */ c(o1, { children: k ? /* @__PURE__ */ C(ie.Fragment, { children: [
          /* @__PURE__ */ c(X, { href: `/${g}`, children: ga(g) }),
          /* @__PURE__ */ c("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ c("span", { "aria-current": "page", children: k })
        ] }) : /* @__PURE__ */ c("span", { "aria-current": "page", children: ga(g) }) }),
        /* @__PURE__ */ C("div", { className: "collection-heading", children: [
          /* @__PURE__ */ c("h1", { children: k || ga(g) }),
          /* @__PURE__ */ c("p", { children: k === "Tanks" ? "1 style \xB7 2 logo options" : te.length && Oe.length ? `${te.length} styles \xB7 ${Oe.length} unisex` : `${H.length} ${H.length === 1 ? "style" : "styles"}` })
        ] }),
        /* @__PURE__ */ C("nav", { className: "categories", "aria-label": `${ga(g)} categories`, children: [
          /* @__PURE__ */ C(X, { href: `/${g}`, "aria-current": k ? void 0 : "page", children: [
            "All ",
            g
          ] }),
          U.map((q) => /* @__PURE__ */ c(X, { href: el(g, q), "aria-current": q === k ? "page" : void 0, children: q }, q))
        ] }),
        /* @__PURE__ */ c("label", { className: "mobile-filter", children: /* @__PURE__ */ C("select", { "aria-label": `${ga(g)} category`, value: el(g, k), onChange: (q) => {
          t.push(q.target.value, { scroll: !1 });
        }, children: [
          /* @__PURE__ */ C("option", { value: `/${g}`, children: [
            "All ",
            g
          ] }),
          U.map((q) => /* @__PURE__ */ c("option", { value: el(g, q), children: q }, q))
        ] }) }),
        te.length > 0 && /* @__PURE__ */ c("div", { className: "products", children: te.filter((q) => q.styleId !== "w04").map((q) => Ma(q, g)) }),
        Oe.length > 0 && /* @__PURE__ */ C("section", { className: `boxy-collection${te.length ? " has-preceding-styles" : ""}`, "aria-labelledby": "boxy-collection-title", children: [
          /* @__PURE__ */ C("div", { className: "boxy-collection-heading", children: [
            /* @__PURE__ */ C("div", { children: [
              /* @__PURE__ */ c("p", { className: "hero-eyebrow", children: "Unisex" }),
              /* @__PURE__ */ c("h2", { id: "boxy-collection-title", children: "Boxy tees" })
            ] }),
            /* @__PURE__ */ c("p", { children: "Two styles. Made for everyone." })
          ] }),
          /* @__PURE__ */ c("div", { className: "products boxy-products", children: Oe.map((q) => Ma(q, g)) })
        ] })
      ] });
    }
    function Lu({ p: g, dept: k }) {
      let U = `/${k}`, H = el(k, g.category), te = yh(a, U), Oe = te === "/" ? "Home" : decodeURIComponent(te.split("/").filter(Boolean).map(ga).join(" / ")), q = R(g), Rt = q.photos, tl = I?.sku === q.sku ? I.index : 0, yu = Rt[tl] ?? Rt[0], rd = yu.src;
      return /* @__PURE__ */ C("section", { className: "product-page", children: [
        /* @__PURE__ */ C(o1, { children: [
          /* @__PURE__ */ c(X, { href: U, children: ga(k) }),
          /* @__PURE__ */ c("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ c(X, { href: H, children: g.category })
        ] }),
        /* @__PURE__ */ C("div", { className: `product-layout${x ? " is-enlarged" : ""}`, children: [
          /* @__PURE__ */ C("div", { className: "product-title", children: [
            /* @__PURE__ */ c(X, { className: "product-back", href: te, children: Oe }),
            /* @__PURE__ */ c("h1", { children: g.name }),
            /* @__PURE__ */ c("p", { className: "product-category", children: g.categoryLabel })
          ] }),
          /* @__PURE__ */ C("div", { className: "gallery-stage", children: [
            /* @__PURE__ */ c("button", { className: `gallery${x ? " enlarged" : ""}`, onClick: () => w(!x), "aria-label": `${x ? "Reduce" : "Enlarge"} ${g.name}`, "aria-pressed": x, children: /* @__PURE__ */ c(hu, { src: rd, alt: u1(g, q, yu.label), eager: !0 }, rd) }),
            Rt.length > 1 && /* @__PURE__ */ c("div", { className: "gallery-thumbs", role: "group", "aria-label": `${q.name} views`, children: Rt.map((lo, id) => /* @__PURE__ */ C("button", { "aria-pressed": id === tl, onClick: () => {
              p({ sku: q.sku, index: id }), w(!1);
            }, children: [
              /* @__PURE__ */ c("span", { className: "thumb-frame", children: /* @__PURE__ */ c("img", { src: lo.src, alt: "", decoding: "async" }) }),
              /* @__PURE__ */ c("span", { children: lo.label })
            ] }, lo.src)) })
          ] }),
          /* @__PURE__ */ C("div", { className: "product-info", children: [
            /* @__PURE__ */ c("p", { className: "detail-price", children: ji(g.price) }),
            /* @__PURE__ */ C("p", { className: "chosen", children: [
              /* @__PURE__ */ c("span", { children: "Colour" }),
              " ",
              q.name
            ] }),
            Dt(g),
            /* @__PURE__ */ c(Xh, { styleId: g.styleId, productName: g.name, options: e.filter((lo) => lo.colour.toLowerCase() === q.name.toLowerCase()) }, q.sku),
            /* @__PURE__ */ c("div", { className: "product-controls", children: /* @__PURE__ */ c("button", { onClick: () => w(!x), children: x ? "Reduce image" : "Enlarge image" }) }),
            /* @__PURE__ */ C(X, { className: "category-link", href: H, children: [
              "All ",
              g.category.toLowerCase()
            ] })
          ] })
        ] })
      ] });
    }
    let al;
    if (Wi(u)) al = gu({ dept: u, category: o[1] });
    else if (u === "product") {
      let g = Be.find((k) => k.id === o[2]);
      g && (al = Lu({ p: g, dept: o[1] }));
    } else u === "home" && (al = tf());
    return /* @__PURE__ */ C(ie.Fragment, { children: [
      /* @__PURE__ */ c("a", { className: "skip", href: "#main", children: "Skip to content" }),
      u !== "home" && /* @__PURE__ */ c("div", { className: "strip" }),
      /* @__PURE__ */ C("div", { ref: A, onClickCapture: l, className: `site-navigation${u === "home" ? " home-navigation" : ""}${n ? " is-scrolled" : ""}`, onPointerLeave: () => {
        window.innerWidth > 650 && i(null);
      }, children: [
        /* @__PURE__ */ C("header", { className: "header", children: [
          /* @__PURE__ */ c("svg", { width: "0", height: "0", "aria-hidden": "true", style: { position: "absolute" }, children: /* @__PURE__ */ c("defs", { children: /* @__PURE__ */ C("filter", { id: "header-white-mark", colorInterpolationFilters: "sRGB", children: [
            /* @__PURE__ */ c("feColorMatrix", { type: "matrix", values: "0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.2126 -0.7152 -0.0722 0 1" }),
            /* @__PURE__ */ c("feComposite", { in2: "SourceGraphic", operator: "in" })
          ] }) }) }),
          /* @__PURE__ */ c("button", { className: "menu-button", "aria-expanded": L === "all", "aria-haspopup": "dialog", onClick: (g) => {
            v.current = g.currentTarget, i(L ? null : "all");
          }, children: "Menu" }),
          /* @__PURE__ */ c("nav", { className: "main-nav", "aria-label": "Shop", children: su.filter((g) => g !== "unisex").map((g) => /* @__PURE__ */ c(X, { href: `/${g}`, "aria-expanded": L === g, "aria-controls": "menu", onPointerEnter: (k) => {
            k.pointerType === "mouse" && (v.current = k.currentTarget, i(g));
          }, onFocus: (k) => {
            !M.current && window.innerWidth > 650 && (v.current = k.currentTarget, i(g));
          }, onKeyDown: (k) => {
            k.key === "ArrowDown" && (k.preventDefault(), v.current = k.currentTarget, i(g), requestAnimationFrame(() => T.current?.querySelector("a")?.focus()));
          }, onClick: () => i(null), children: ga(g) }, g)) }),
          /* @__PURE__ */ c(X, { className: "brand", href: "/#top", "aria-label": "WON OF ONE home", onPointerEnter: () => i(null), onClick: (g) => {
            g.defaultPrevented || g.metaKey || g.ctrlKey || g.shiftKey || g.altKey || (i(null), u === "home" ? (g.preventDefault(), window.scrollTo({ top: 0, behavior: At() })) : (g.preventDefault(), Sh(() => t.push("/#top", { scroll: !1 }))));
          }, children: /* @__PURE__ */ c(hu, { src: t1.logo, alt: "WON OF ONE", eager: !0 }) }),
          /* @__PURE__ */ C("nav", { className: "edition-nav", onPointerEnter: () => i(null), children: [
            /* @__PURE__ */ c(X, { href: "/unisex", children: "Unisex" }),
            /* @__PURE__ */ c(Vh, {})
          ] })
        ] }),
        /* @__PURE__ */ c("div", { ref: T, id: "menu", className: "menu", hidden: !L || L === "all", onClick: () => i(null), children: (L === "all" ? su : L ? [L] : []).map((g) => /* @__PURE__ */ C("nav", { "aria-label": `${ga(g)} categories`, children: [
          L === "all" && /* @__PURE__ */ c("strong", { children: /* @__PURE__ */ c(X, { href: `/${g}`, children: ga(g) }) }),
          /* @__PURE__ */ C(X, { href: `/${g}`, children: [
            "Shop all ",
            g
          ] }),
          Ys(g).map((k) => /* @__PURE__ */ c(X, { href: el(g, k), children: k }, k))
        ] }, g)) }),
        /* @__PURE__ */ c(wh, { open: L === "all", close: m, groups: su.map((g) => ({ label: ga(g), href: `/${g}`, links: Ys(g).map((k) => ({ label: k, href: el(g, k) })) })) })
      ] }),
      /* @__PURE__ */ c("main", { id: "main", ref: S, tabIndex: -1, onClickCapture: l, children: al }),
      u === "home" && /* @__PURE__ */ c(zh, {}),
      /* @__PURE__ */ C("footer", { className: "live-footer", children: [
        /* @__PURE__ */ c("span", { children: "WO1 \xB7 WON OF ONE" }),
        /* @__PURE__ */ C("nav", { "aria-label": "Legal", children: [
          /* @__PURE__ */ c("a", { href: "/pages/privacy", children: "Privacy" }),
          /* @__PURE__ */ c("a", { href: "/pages/terms", children: "Terms" })
        ] }),
        /* @__PURE__ */ C("span", { children: [
          "\xA9 ",
          (/* @__PURE__ */ new Date()).getFullYear()
        ] })
      ] })
    ] });
  }

  // shopify/runtime/client.tsx
  var fd = document.getElementById("wo1-storefront");
  function wL() {
    let [e, a] = (0, Bt.useState)(fd?.dataset.path || "/"), [t, l] = (0, Bt.useState)({ path: "", options: [] }), o = (0, Bt.useMemo)(() => ({ push(u, s) {
      let f = new URL(Yi(u), location.origin);
      history.pushState(null, "", f);
      let r = Zi(f);
      a(r), s?.scroll !== !1 && window.scrollTo({ top: 0, behavior: "instant" }), f.hash && requestAnimationFrame(() => document.getElementById(f.hash.slice(1))?.scrollIntoView());
    } }), []);
    return (0, Bt.useEffect)(() => {
      let u = () => a(Zi(new URL(location.href)));
      return u(), window.addEventListener("popstate", u), () => window.removeEventListener("popstate", u);
    }, []), (0, Bt.useEffect)(() => {
      let u = Be.find((f) => f.id === e.split("/")[3]);
      if (document.title = u ? `${u.name} | WON OF ONE` : `${e === "/" ? "WON OF ONE" : e.split("/")[1].replace(/^./, (f) => f.toUpperCase()) + " | WON OF ONE"}`, !u) return;
      let s = new AbortController();
      return fetch(`/products/${encodeURIComponent(u.id)}.js`, { signal: s.signal, headers: { Accept: "application/json" } }).then(async (f) => {
        if (!f.ok) return [];
        let r = await f.json(), d = r.options.map((i) => typeof i == "string" ? i : i.name), h = d.findIndex((i) => /^(color|colour)$/i.test(i)), L = d.findIndex((i) => /^size$/i.test(i));
        return h < 0 || L < 0 || window.Shopify?.currency?.active !== "CAD" ? [] : r.variants.filter((i) => i.available && i.price === u.price).map((i) => ({ colour: i.options[h], size: i.options[L], href: `/cart/${i.id}:1`, variantId: i.id }));
      }).then((f) => l({ path: e, options: f })).catch((f) => {
        f.name !== "AbortError" && l({ path: e, options: [] });
      }), () => s.abort();
    }, [e]), /* @__PURE__ */ c(ph, { path: e, router: o, children: /* @__PURE__ */ c(jh, { children: /* @__PURE__ */ c(sd, { buyOptions: t.path === e ? t.options : [] }) }) });
  }
  fd && (0, r1.hydrateRoot)(fd, /* @__PURE__ */ c(wL, {}));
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
