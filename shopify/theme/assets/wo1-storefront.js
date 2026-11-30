"use strict";
(() => {
  var a1 = Object.create;
  var ld = Object.defineProperty;
  var t1 = Object.getOwnPropertyDescriptor;
  var l1 = Object.getOwnPropertyNames;
  var o1 = Object.getPrototypeOf, u1 = Object.prototype.hasOwnProperty;
  var xa = (e, a) => () => {
    try {
      return a || e((a = { exports: {} }).exports, a), a.exports;
    } catch (t) {
      throw a = 0, t;
    }
  };
  var s1 = (e, a, t, l) => {
    if (a && typeof a == "object" || typeof a == "function")
      for (let o of l1(a))
        !u1.call(e, o) && o !== t && ld(e, o, { get: () => a[o], enumerable: !(l = t1(a, o)) || l.enumerable });
    return e;
  };
  var Le = (e, a, t) => (t = e != null ? a1(o1(e)) : {}, s1(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    a || !e || !e.__esModule ? ld(t, "default", { value: e, enumerable: !0 }) : t,
    e
  ));

  // node_modules/react/cjs/react.production.js
  var md = xa((H) => {
    "use strict";
    var af = /* @__PURE__ */ Symbol.for("react.transitional.element"), f1 = /* @__PURE__ */ Symbol.for("react.portal"), i1 = /* @__PURE__ */ Symbol.for("react.fragment"), r1 = /* @__PURE__ */ Symbol.for("react.strict_mode"), d1 = /* @__PURE__ */ Symbol.for("react.profiler"), n1 = /* @__PURE__ */ Symbol.for("react.consumer"), c1 = /* @__PURE__ */ Symbol.for("react.context"), p1 = /* @__PURE__ */ Symbol.for("react.forward_ref"), m1 = /* @__PURE__ */ Symbol.for("react.suspense"), h1 = /* @__PURE__ */ Symbol.for("react.memo"), id = /* @__PURE__ */ Symbol.for("react.lazy"), g1 = /* @__PURE__ */ Symbol.for("react.activity"), od = Symbol.iterator;
    function L1(e) {
      return e === null || typeof e != "object" ? null : (e = od && e[od] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var rd = {
      isMounted: function() {
        return !1;
      },
      enqueueForceUpdate: function() {
      },
      enqueueReplaceState: function() {
      },
      enqueueSetState: function() {
      }
    }, dd = Object.assign, nd = {};
    function ll(e, a, t) {
      this.props = e, this.context = a, this.refs = nd, this.updater = t || rd;
    }
    ll.prototype.isReactComponent = {};
    ll.prototype.setState = function(e, a) {
      if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, e, a, "setState");
    };
    ll.prototype.forceUpdate = function(e) {
      this.updater.enqueueForceUpdate(this, e, "forceUpdate");
    };
    function cd() {
    }
    cd.prototype = ll.prototype;
    function tf(e, a, t) {
      this.props = e, this.context = a, this.refs = nd, this.updater = t || rd;
    }
    var lf = tf.prototype = new cd();
    lf.constructor = tf;
    dd(lf, ll.prototype);
    lf.isPureReactComponent = !0;
    var ud = Array.isArray;
    function ef() {
    }
    var ee = { H: null, A: null, T: null, S: null }, pd = Object.prototype.hasOwnProperty;
    function of(e, a, t) {
      var l = t.ref;
      return {
        $$typeof: af,
        type: e,
        key: a,
        ref: l !== void 0 ? l : null,
        props: t
      };
    }
    function y1(e, a) {
      return of(e.type, a, e.props);
    }
    function uf(e) {
      return typeof e == "object" && e !== null && e.$$typeof === af;
    }
    function x1(e) {
      var a = { "=": "=0", ":": "=2" };
      return "$" + e.replace(/[=:]/g, function(t) {
        return a[t];
      });
    }
    var sd = /\/+/g;
    function $s(e, a) {
      return typeof e == "object" && e !== null && e.key != null ? x1("" + e.key) : a.toString(36);
    }
    function w1(e) {
      switch (e.status) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw e.reason;
        default:
          switch (typeof e.status == "string" ? e.then(ef, ef) : (e.status = "pending", e.then(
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
    function tl(e, a, t, l, o) {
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
              case af:
              case f1:
                s = !0;
                break;
              case id:
                return s = e._init, tl(
                  s(e._payload),
                  a,
                  t,
                  l,
                  o
                );
            }
        }
      if (s)
        return o = o(e), s = l === "" ? "." + $s(e, 0) : l, ud(o) ? (t = "", s != null && (t = s.replace(sd, "$&/") + "/"), tl(o, a, t, "", function(r) {
          return r;
        })) : o != null && (uf(o) && (o = y1(
          o,
          t + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(
            sd,
            "$&/"
          ) + "/") + s
        )), a.push(o)), 1;
      s = 0;
      var f = l === "" ? "." : l + ":";
      if (ud(e))
        for (var i = 0; i < e.length; i++)
          l = e[i], u = f + $s(l, i), s += tl(
            l,
            a,
            t,
            u,
            o
          );
      else if (i = L1(e), typeof i == "function")
        for (e = i.call(e), i = 0; !(l = e.next()).done; )
          l = l.value, u = f + $s(l, i++), s += tl(
            l,
            a,
            t,
            u,
            o
          );
      else if (u === "object") {
        if (typeof e.then == "function")
          return tl(
            w1(e),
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
    function pu(e, a, t) {
      if (e == null) return e;
      var l = [], o = 0;
      return tl(e, l, "", "", function(u) {
        return a.call(t, u, o++);
      }), l;
    }
    function b1(e) {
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
    var fd = typeof reportError == "function" ? reportError : function(e) {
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
    }, S1 = {
      map: pu,
      forEach: function(e, a, t) {
        pu(
          e,
          function() {
            a.apply(this, arguments);
          },
          t
        );
      },
      count: function(e) {
        var a = 0;
        return pu(e, function() {
          a++;
        }), a;
      },
      toArray: function(e) {
        return pu(e, function(a) {
          return a;
        }) || [];
      },
      only: function(e) {
        if (!uf(e))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return e;
      }
    };
    H.Activity = g1;
    H.Children = S1;
    H.Component = ll;
    H.Fragment = i1;
    H.Profiler = d1;
    H.PureComponent = tf;
    H.StrictMode = r1;
    H.Suspense = m1;
    H.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ee;
    H.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function(e) {
        return ee.H.useMemoCache(e);
      }
    };
    H.cache = function(e) {
      return function() {
        return e.apply(null, arguments);
      };
    };
    H.cacheSignal = function() {
      return null;
    };
    H.cloneElement = function(e, a, t) {
      if (e == null)
        throw Error(
          "The argument must be a React element, but you passed " + e + "."
        );
      var l = dd({}, e.props), o = e.key;
      if (a != null)
        for (u in a.key !== void 0 && (o = "" + a.key), a)
          !pd.call(a, u) || u === "key" || u === "__self" || u === "__source" || u === "ref" && a.ref === void 0 || (l[u] = a[u]);
      var u = arguments.length - 2;
      if (u === 1) l.children = t;
      else if (1 < u) {
        for (var s = Array(u), f = 0; f < u; f++)
          s[f] = arguments[f + 2];
        l.children = s;
      }
      return of(e.type, o, l);
    };
    H.createContext = function(e) {
      return e = {
        $$typeof: c1,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null
      }, e.Provider = e, e.Consumer = {
        $$typeof: n1,
        _context: e
      }, e;
    };
    H.createElement = function(e, a, t) {
      var l, o = {}, u = null;
      if (a != null)
        for (l in a.key !== void 0 && (u = "" + a.key), a)
          pd.call(a, l) && l !== "key" && l !== "__self" && l !== "__source" && (o[l] = a[l]);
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
      return of(e, u, o);
    };
    H.createRef = function() {
      return { current: null };
    };
    H.forwardRef = function(e) {
      return { $$typeof: p1, render: e };
    };
    H.isValidElement = uf;
    H.lazy = function(e) {
      return {
        $$typeof: id,
        _payload: { _status: -1, _result: e },
        _init: b1
      };
    };
    H.memo = function(e, a) {
      return {
        $$typeof: h1,
        type: e,
        compare: a === void 0 ? null : a
      };
    };
    H.startTransition = function(e) {
      var a = ee.T, t = {};
      ee.T = t;
      try {
        var l = e(), o = ee.S;
        o !== null && o(t, l), typeof l == "object" && l !== null && typeof l.then == "function" && l.then(ef, fd);
      } catch (u) {
        fd(u);
      } finally {
        a !== null && t.types !== null && (a.types = t.types), ee.T = a;
      }
    };
    H.unstable_useCacheRefresh = function() {
      return ee.H.useCacheRefresh();
    };
    H.use = function(e) {
      return ee.H.use(e);
    };
    H.useActionState = function(e, a, t) {
      return ee.H.useActionState(e, a, t);
    };
    H.useCallback = function(e, a) {
      return ee.H.useCallback(e, a);
    };
    H.useContext = function(e) {
      return ee.H.useContext(e);
    };
    H.useDebugValue = function() {
    };
    H.useDeferredValue = function(e, a) {
      return ee.H.useDeferredValue(e, a);
    };
    H.useEffect = function(e, a) {
      return ee.H.useEffect(e, a);
    };
    H.useEffectEvent = function(e) {
      return ee.H.useEffectEvent(e);
    };
    H.useId = function() {
      return ee.H.useId();
    };
    H.useImperativeHandle = function(e, a, t) {
      return ee.H.useImperativeHandle(e, a, t);
    };
    H.useInsertionEffect = function(e, a) {
      return ee.H.useInsertionEffect(e, a);
    };
    H.useLayoutEffect = function(e, a) {
      return ee.H.useLayoutEffect(e, a);
    };
    H.useMemo = function(e, a) {
      return ee.H.useMemo(e, a);
    };
    H.useOptimistic = function(e, a) {
      return ee.H.useOptimistic(e, a);
    };
    H.useReducer = function(e, a, t) {
      return ee.H.useReducer(e, a, t);
    };
    H.useRef = function(e) {
      return ee.H.useRef(e);
    };
    H.useState = function(e) {
      return ee.H.useState(e);
    };
    H.useSyncExternalStore = function(e, a, t) {
      return ee.H.useSyncExternalStore(
        e,
        a,
        t
      );
    };
    H.useTransition = function() {
      return ee.H.useTransition();
    };
    H.version = "19.2.8";
  });

  // node_modules/react/index.js
  var ce = xa((bL, hd) => {
    "use strict";
    hd.exports = md();
  });

  // node_modules/scheduler/cjs/scheduler.production.js
  var Id = xa((oe) => {
    "use strict";
    function df(e, a) {
      var t = e.length;
      e.push(a);
      e: for (; 0 < t; ) {
        var l = t - 1 >>> 1, o = e[l];
        if (0 < mu(o, a))
          e[l] = a, e[t] = o, t = l;
        else break e;
      }
    }
    function wa(e) {
      return e.length === 0 ? null : e[0];
    }
    function gu(e) {
      if (e.length === 0) return null;
      var a = e[0], t = e.pop();
      if (t !== a) {
        e[0] = t;
        e: for (var l = 0, o = e.length, u = o >>> 1; l < u; ) {
          var s = 2 * (l + 1) - 1, f = e[s], i = s + 1, r = e[i];
          if (0 > mu(f, t))
            i < o && 0 > mu(r, f) ? (e[l] = r, e[i] = t, l = i) : (e[l] = f, e[s] = t, l = s);
          else if (i < o && 0 > mu(r, t))
            e[l] = r, e[i] = t, l = i;
          else break e;
        }
      }
      return a;
    }
    function mu(e, a) {
      var t = e.sortIndex - a.sortIndex;
      return t !== 0 ? t : e.id - a.id;
    }
    oe.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function" ? (gd = performance, oe.unstable_now = function() {
      return gd.now();
    }) : (sf = Date, Ld = sf.now(), oe.unstable_now = function() {
      return sf.now() - Ld;
    });
    var gd, sf, Ld, Ra = [], et = [], C1 = 1, ta = null, Ee = 3, nf = !1, to = !1, lo = !1, cf = !1, wd = typeof setTimeout == "function" ? setTimeout : null, bd = typeof clearTimeout == "function" ? clearTimeout : null, yd = typeof setImmediate < "u" ? setImmediate : null;
    function hu(e) {
      for (var a = wa(et); a !== null; ) {
        if (a.callback === null) gu(et);
        else if (a.startTime <= e)
          gu(et), a.sortIndex = a.expirationTime, df(Ra, a);
        else break;
        a = wa(et);
      }
    }
    function pf(e) {
      if (lo = !1, hu(e), !to)
        if (wa(Ra) !== null)
          to = !0, ul || (ul = !0, ol());
        else {
          var a = wa(et);
          a !== null && mf(pf, a.startTime - e);
        }
    }
    var ul = !1, oo = -1, Sd = 5, Cd = -1;
    function vd() {
      return cf ? !0 : !(oe.unstable_now() - Cd < Sd);
    }
    function ff() {
      if (cf = !1, ul) {
        var e = oe.unstable_now();
        Cd = e;
        var a = !0;
        try {
          e: {
            to = !1, lo && (lo = !1, bd(oo), oo = -1), nf = !0;
            var t = Ee;
            try {
              a: {
                for (hu(e), ta = wa(Ra); ta !== null && !(ta.expirationTime > e && vd()); ) {
                  var l = ta.callback;
                  if (typeof l == "function") {
                    ta.callback = null, Ee = ta.priorityLevel;
                    var o = l(
                      ta.expirationTime <= e
                    );
                    if (e = oe.unstable_now(), typeof o == "function") {
                      ta.callback = o, hu(e), a = !0;
                      break a;
                    }
                    ta === wa(Ra) && gu(Ra), hu(e);
                  } else gu(Ra);
                  ta = wa(Ra);
                }
                if (ta !== null) a = !0;
                else {
                  var u = wa(et);
                  u !== null && mf(
                    pf,
                    u.startTime - e
                  ), a = !1;
                }
              }
              break e;
            } finally {
              ta = null, Ee = t, nf = !1;
            }
            a = void 0;
          }
        } finally {
          a ? ol() : ul = !1;
        }
      }
    }
    var ol;
    typeof yd == "function" ? ol = function() {
      yd(ff);
    } : typeof MessageChannel < "u" ? (rf = new MessageChannel(), xd = rf.port2, rf.port1.onmessage = ff, ol = function() {
      xd.postMessage(null);
    }) : ol = function() {
      wd(ff, 0);
    };
    var rf, xd;
    function mf(e, a) {
      oo = wd(function() {
        e(oe.unstable_now());
      }, a);
    }
    oe.unstable_IdlePriority = 5;
    oe.unstable_ImmediatePriority = 1;
    oe.unstable_LowPriority = 4;
    oe.unstable_NormalPriority = 3;
    oe.unstable_Profiling = null;
    oe.unstable_UserBlockingPriority = 2;
    oe.unstable_cancelCallback = function(e) {
      e.callback = null;
    };
    oe.unstable_forceFrameRate = function(e) {
      0 > e || 125 < e ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Sd = 0 < e ? Math.floor(1e3 / e) : 5;
    };
    oe.unstable_getCurrentPriorityLevel = function() {
      return Ee;
    };
    oe.unstable_next = function(e) {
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
    oe.unstable_requestPaint = function() {
      cf = !0;
    };
    oe.unstable_runWithPriority = function(e, a) {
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
    oe.unstable_scheduleCallback = function(e, a, t) {
      var l = oe.unstable_now();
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
        id: C1++,
        callback: a,
        priorityLevel: e,
        startTime: t,
        expirationTime: o,
        sortIndex: -1
      }, t > l ? (e.sortIndex = t, df(et, e), wa(Ra) === null && e === wa(et) && (lo ? (bd(oo), oo = -1) : lo = !0, mf(pf, t - l))) : (e.sortIndex = o, df(Ra, e), to || nf || (to = !0, ul || (ul = !0, ol()))), e;
    };
    oe.unstable_shouldYield = vd;
    oe.unstable_wrapCallback = function(e) {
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
  var Ad = xa((CL, kd) => {
    "use strict";
    kd.exports = Id();
  });

  // node_modules/react-dom/cjs/react-dom.production.js
  var Td = xa((Ue) => {
    "use strict";
    var v1 = ce();
    function Md(e) {
      var a = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++)
          a += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function at() {
    }
    var He = {
      d: {
        f: at,
        r: function() {
          throw Error(Md(522));
        },
        D: at,
        C: at,
        L: at,
        m: at,
        X: at,
        S: at,
        M: at
      },
      p: 0,
      findDOMNode: null
    }, I1 = /* @__PURE__ */ Symbol.for("react.portal");
    function k1(e, a, t) {
      var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: I1,
        key: l == null ? null : "" + l,
        children: e,
        containerInfo: a,
        implementation: t
      };
    }
    var uo = v1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function Lu(e, a) {
      if (e === "font") return "";
      if (typeof a == "string")
        return a === "use-credentials" ? a : "";
    }
    Ue.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = He;
    Ue.createPortal = function(e, a) {
      var t = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!a || a.nodeType !== 1 && a.nodeType !== 9 && a.nodeType !== 11)
        throw Error(Md(299));
      return k1(e, a, null, t);
    };
    Ue.flushSync = function(e) {
      var a = uo.T, t = He.p;
      try {
        if (uo.T = null, He.p = 2, e) return e();
      } finally {
        uo.T = a, He.p = t, He.d.f();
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
        var t = a.as, l = Lu(t, a.crossOrigin), o = typeof a.integrity == "string" ? a.integrity : void 0, u = typeof a.fetchPriority == "string" ? a.fetchPriority : void 0;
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
            var t = Lu(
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
        var t = a.as, l = Lu(t, a.crossOrigin);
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
          var t = Lu(a.as, a.crossOrigin);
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
      return uo.H.useFormState(e, a, t);
    };
    Ue.useFormStatus = function() {
      return uo.H.useHostTransitionStatus();
    };
    Ue.version = "19.2.8";
  });

  // node_modules/react-dom/index.js
  var Rd = xa((IL, Dd) => {
    "use strict";
    function Bd() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Bd);
        } catch (e) {
          console.error(e);
        }
    }
    Bd(), Dd.exports = Td();
  });

  // node_modules/react-dom/cjs/react-dom-client.production.js
  var Vm = xa((Gs) => {
    "use strict";
    var xe = Ad(), uc = ce(), A1 = Rd();
    function S(e) {
      var a = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++)
          a += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function sc(e) {
      return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
    }
    function Wo(e) {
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
    function fc(e) {
      if (e.tag === 13) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function ic(e) {
      if (e.tag === 31) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function Od(e) {
      if (Wo(e) !== e)
        throw Error(S(188));
    }
    function M1(e) {
      var a = e.alternate;
      if (!a) {
        if (a = Wo(e), a === null) throw Error(S(188));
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
            if (u === t) return Od(o), e;
            if (u === l) return Od(o), a;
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
    function rc(e) {
      var a = e.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return e;
      for (e = e.child; e !== null; ) {
        if (a = rc(e), a !== null) return a;
        e = e.sibling;
      }
      return null;
    }
    var le = Object.assign, T1 = /* @__PURE__ */ Symbol.for("react.element"), yu = /* @__PURE__ */ Symbol.for("react.transitional.element"), mo = /* @__PURE__ */ Symbol.for("react.portal"), nl = /* @__PURE__ */ Symbol.for("react.fragment"), dc = /* @__PURE__ */ Symbol.for("react.strict_mode"), Yf = /* @__PURE__ */ Symbol.for("react.profiler"), nc = /* @__PURE__ */ Symbol.for("react.consumer"), Pa = /* @__PURE__ */ Symbol.for("react.context"), _i = /* @__PURE__ */ Symbol.for("react.forward_ref"), jf = /* @__PURE__ */ Symbol.for("react.suspense"), Zf = /* @__PURE__ */ Symbol.for("react.suspense_list"), Xi = /* @__PURE__ */ Symbol.for("react.memo"), tt = /* @__PURE__ */ Symbol.for("react.lazy"), Qf = /* @__PURE__ */ Symbol.for("react.activity"), B1 = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), Ed = Symbol.iterator;
    function so(e) {
      return e === null || typeof e != "object" ? null : (e = Ed && e[Ed] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var D1 = /* @__PURE__ */ Symbol.for("react.client.reference");
    function Jf(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === D1 ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case nl:
          return "Fragment";
        case Yf:
          return "Profiler";
        case dc:
          return "StrictMode";
        case jf:
          return "Suspense";
        case Zf:
          return "SuspenseList";
        case Qf:
          return "Activity";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case mo:
            return "Portal";
          case Pa:
            return e.displayName || "Context";
          case nc:
            return (e._context.displayName || "Context") + ".Consumer";
          case _i:
            var a = e.render;
            return e = e.displayName, e || (e = a.displayName || a.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case Xi:
            return a = e.displayName || null, a !== null ? a : Jf(e.type) || "Memo";
          case tt:
            a = e._payload, e = e._init;
            try {
              return Jf(e(a));
            } catch {
            }
        }
      return null;
    }
    var ho = Array.isArray, O = uc.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, W = A1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, zt = {
      pending: !1,
      data: null,
      method: null,
      action: null
    }, $f = [], cl = -1;
    function Ia(e) {
      return { current: e };
    }
    function ve(e) {
      0 > cl || (e.current = $f[cl], $f[cl] = null, cl--);
    }
    function $(e, a) {
      cl++, $f[cl] = e.current, e.current = a;
    }
    var va = Ia(null), Ro = Ia(null), pt = Ia(null), Qu = Ia(null);
    function Ju(e, a) {
      switch ($(pt, a), $(Ro, e), $(va, null), a.nodeType) {
        case 9:
        case 11:
          e = (e = a.documentElement) && (e = e.namespaceURI) ? Gn(e) : 0;
          break;
        default:
          if (e = a.tagName, a = a.namespaceURI)
            a = Gn(a), e = Dm(a, e);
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
      ve(va), $(va, e);
    }
    function Bl() {
      ve(va), ve(Ro), ve(pt);
    }
    function ei(e) {
      e.memoizedState !== null && $(Qu, e);
      var a = va.current, t = Dm(a, e.type);
      a !== t && ($(Ro, e), $(va, t));
    }
    function $u(e) {
      Ro.current === e && (ve(va), ve(Ro)), Qu.current === e && (ve(Qu), _o._currentValue = zt);
    }
    var hf, Hd;
    function Ot(e) {
      if (hf === void 0)
        try {
          throw Error();
        } catch (t) {
          var a = t.stack.trim().match(/\n( *(at )?)/);
          hf = a && a[1] || "", Hd = -1 < t.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < t.stack.indexOf("@") ? "@unknown:0:0" : "";
        }
      return `
` + hf + e + Hd;
    }
    var gf = !1;
    function Lf(e, a) {
      if (!e || gf) return "";
      gf = !0;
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
                    var c = m;
                  }
                  Reflect.construct(e, [], L);
                } else {
                  try {
                    L.call();
                  } catch (m) {
                    c = m;
                  }
                  e.call(L.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (m) {
                  c = m;
                }
                (L = e()) && typeof L.catch == "function" && L.catch(function() {
                });
              }
            } catch (m) {
              if (m && c && typeof m.stack == "string")
                return [m.stack, c.stack];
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
        gf = !1, Error.prepareStackTrace = t;
      }
      return (t = e ? e.displayName || e.name : "") ? Ot(t) : "";
    }
    function R1(e, a) {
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
          return Lf(e.type, !1);
        case 11:
          return Lf(e.type.render, !1);
        case 1:
          return Lf(e.type, !0);
        case 31:
          return Ot("Activity");
        default:
          return "";
      }
    }
    function Ud(e) {
      try {
        var a = "", t = null;
        do
          a += R1(e, t), t = e, e = e.return;
        while (e);
        return a;
      } catch (l) {
        return `
Error generating stack: ` + l.message + `
` + l.stack;
      }
    }
    var ai = Object.prototype.hasOwnProperty, Vi = xe.unstable_scheduleCallback, yf = xe.unstable_cancelCallback, O1 = xe.unstable_shouldYield, E1 = xe.unstable_requestPaint, je = xe.unstable_now, H1 = xe.unstable_getCurrentPriorityLevel, cc = xe.unstable_ImmediatePriority, pc = xe.unstable_UserBlockingPriority, es = xe.unstable_NormalPriority, U1 = xe.unstable_LowPriority, mc = xe.unstable_IdlePriority, z1 = xe.log, q1 = xe.unstable_setDisableYieldValue, Ko = null, Ze = null;
    function it(e) {
      if (typeof z1 == "function" && q1(e), Ze && typeof Ze.setStrictMode == "function")
        try {
          Ze.setStrictMode(Ko, e);
        } catch {
        }
    }
    var Qe = Math.clz32 ? Math.clz32 : F1, N1 = Math.log, P1 = Math.LN2;
    function F1(e) {
      return e >>>= 0, e === 0 ? 32 : 31 - (N1(e) / P1 | 0) | 0;
    }
    var xu = 256, wu = 262144, bu = 4194304;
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
    function ks(e, a, t) {
      var l = e.pendingLanes;
      if (l === 0) return 0;
      var o = 0, u = e.suspendedLanes, s = e.pingedLanes;
      e = e.warmLanes;
      var f = l & 134217727;
      return f !== 0 ? (l = f & ~u, l !== 0 ? o = Et(l) : (s &= f, s !== 0 ? o = Et(s) : t || (t = f & ~e, t !== 0 && (o = Et(t))))) : (f = l & ~u, f !== 0 ? o = Et(f) : s !== 0 ? o = Et(s) : t || (t = l & ~e, t !== 0 && (o = Et(t)))), o === 0 ? 0 : a !== 0 && a !== o && (a & u) === 0 && (u = o & -o, t = a & -a, u >= t || u === 32 && (t & 4194048) !== 0) ? a : o;
    }
    function Yo(e, a) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & a) === 0;
    }
    function G1(e, a) {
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
    function hc() {
      var e = bu;
      return bu <<= 1, (bu & 62914560) === 0 && (bu = 4194304), e;
    }
    function xf(e) {
      for (var a = [], t = 0; 31 > t; t++) a.push(e);
      return a;
    }
    function jo(e, a) {
      e.pendingLanes |= a, a !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
    }
    function _1(e, a, t, l, o, u) {
      var s = e.pendingLanes;
      e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= t, e.entangledLanes &= t, e.errorRecoveryDisabledLanes &= t, e.shellSuspendCounter = 0;
      var f = e.entanglements, i = e.expirationTimes, r = e.hiddenUpdates;
      for (t = s & ~t; 0 < t; ) {
        var g = 31 - Qe(t), L = 1 << g;
        f[g] = 0, i[g] = -1;
        var c = r[g];
        if (c !== null)
          for (r[g] = null, g = 0; g < c.length; g++) {
            var m = c[g];
            m !== null && (m.lane &= -536870913);
          }
        t &= ~L;
      }
      l !== 0 && gc(e, l, 0), u !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(s & ~a));
    }
    function gc(e, a, t) {
      e.pendingLanes |= a, e.suspendedLanes &= ~a;
      var l = 31 - Qe(a);
      e.entangledLanes |= a, e.entanglements[l] = e.entanglements[l] | 1073741824 | t & 261930;
    }
    function Lc(e, a) {
      var t = e.entangledLanes |= a;
      for (e = e.entanglements; t; ) {
        var l = 31 - Qe(t), o = 1 << l;
        o & a | e[l] & a && (e[l] |= a), t &= ~o;
      }
    }
    function yc(e, a) {
      var t = a & -a;
      return t = (t & 42) !== 0 ? 1 : Wi(t), (t & (e.suspendedLanes | a)) !== 0 ? 0 : t;
    }
    function Wi(e) {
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
    function Ki(e) {
      return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
    }
    function xc() {
      var e = W.p;
      return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Gm(e.type));
    }
    function zd(e, a) {
      var t = W.p;
      try {
        return W.p = e, a();
      } finally {
        W.p = t;
      }
    }
    var kt = Math.random().toString(36).slice(2), Ae = "__reactFiber$" + kt, _e = "__reactProps$" + kt, Fl = "__reactContainer$" + kt, ti = "__reactEvents$" + kt, X1 = "__reactListeners$" + kt, V1 = "__reactHandles$" + kt, qd = "__reactResources$" + kt, Zo = "__reactMarker$" + kt;
    function Yi(e) {
      delete e[Ae], delete e[_e], delete e[ti], delete e[X1], delete e[V1];
    }
    function pl(e) {
      var a = e[Ae];
      if (a) return a;
      for (var t = e.parentNode; t; ) {
        if (a = t[Fl] || t[Ae]) {
          if (t = a.alternate, a.child !== null || t !== null && t.child !== null)
            for (e = Kn(e); e !== null; ) {
              if (t = e[Ae]) return t;
              e = Kn(e);
            }
          return a;
        }
        e = t, t = e.parentNode;
      }
      return null;
    }
    function Gl(e) {
      if (e = e[Ae] || e[Fl]) {
        var a = e.tag;
        if (a === 5 || a === 6 || a === 13 || a === 31 || a === 26 || a === 27 || a === 3)
          return e;
      }
      return null;
    }
    function go(e) {
      var a = e.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return e.stateNode;
      throw Error(S(33));
    }
    function Cl(e) {
      var a = e[qd];
      return a || (a = e[qd] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), a;
    }
    function Ce(e) {
      e[Zo] = !0;
    }
    var wc = /* @__PURE__ */ new Set(), bc = {};
    function Kt(e, a) {
      Dl(e, a), Dl(e + "Capture", a);
    }
    function Dl(e, a) {
      for (bc[e] = a, e = 0; e < a.length; e++)
        wc.add(a[e]);
    }
    var W1 = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), Nd = {}, Pd = {};
    function K1(e) {
      return ai.call(Pd, e) ? !0 : ai.call(Nd, e) ? !1 : W1.test(e) ? Pd[e] = !0 : (Nd[e] = !0, !1);
    }
    function Uu(e, a, t) {
      if (K1(a))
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
    function Su(e, a, t) {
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
    function Oa(e, a, t, l) {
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
    function oa(e) {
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
    function Sc(e) {
      var a = e.type;
      return (e = e.nodeName) && e.toLowerCase() === "input" && (a === "checkbox" || a === "radio");
    }
    function Y1(e, a, t) {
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
    function li(e) {
      if (!e._valueTracker) {
        var a = Sc(e) ? "checked" : "value";
        e._valueTracker = Y1(
          e,
          a,
          "" + e[a]
        );
      }
    }
    function Cc(e) {
      if (!e) return !1;
      var a = e._valueTracker;
      if (!a) return !0;
      var t = a.getValue(), l = "";
      return e && (l = Sc(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== t ? (a.setValue(e), !0) : !1;
    }
    function as(e) {
      if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var j1 = /[\n"\\]/g;
    function fa(e) {
      return e.replace(
        j1,
        function(a) {
          return "\\" + a.charCodeAt(0).toString(16) + " ";
        }
      );
    }
    function oi(e, a, t, l, o, u, s, f) {
      e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), a != null ? s === "number" ? (a === 0 && e.value === "" || e.value != a) && (e.value = "" + oa(a)) : e.value !== "" + oa(a) && (e.value = "" + oa(a)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), a != null ? ui(e, s, oa(a)) : t != null ? ui(e, s, oa(t)) : l != null && e.removeAttribute("value"), o == null && u != null && (e.defaultChecked = !!u), o != null && (e.checked = o && typeof o != "function" && typeof o != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.name = "" + oa(f) : e.removeAttribute("name");
    }
    function vc(e, a, t, l, o, u, s, f) {
      if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), a != null || t != null) {
        if (!(u !== "submit" && u !== "reset" || a != null)) {
          li(e);
          return;
        }
        t = t != null ? "" + oa(t) : "", a = a != null ? "" + oa(a) : t, f || a === e.value || (e.value = a), e.defaultValue = a;
      }
      l = l ?? o, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = f ? e.checked : !!l, e.defaultChecked = !!l, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), li(e);
    }
    function ui(e, a, t) {
      a === "number" && as(e.ownerDocument) === e || e.defaultValue === "" + t || (e.defaultValue = "" + t);
    }
    function vl(e, a, t, l) {
      if (e = e.options, a) {
        a = {};
        for (var o = 0; o < t.length; o++)
          a["$" + t[o]] = !0;
        for (t = 0; t < e.length; t++)
          o = a.hasOwnProperty("$" + e[t].value), e[t].selected !== o && (e[t].selected = o), o && l && (e[t].defaultSelected = !0);
      } else {
        for (t = "" + oa(t), a = null, o = 0; o < e.length; o++) {
          if (e[o].value === t) {
            e[o].selected = !0, l && (e[o].defaultSelected = !0);
            return;
          }
          a !== null || e[o].disabled || (a = e[o]);
        }
        a !== null && (a.selected = !0);
      }
    }
    function Ic(e, a, t) {
      if (a != null && (a = "" + oa(a), a !== e.value && (e.value = a), t == null)) {
        e.defaultValue !== a && (e.defaultValue = a);
        return;
      }
      e.defaultValue = t != null ? "" + oa(t) : "";
    }
    function kc(e, a, t, l) {
      if (a == null) {
        if (l != null) {
          if (t != null) throw Error(S(92));
          if (ho(l)) {
            if (1 < l.length) throw Error(S(93));
            l = l[0];
          }
          t = l;
        }
        t == null && (t = ""), a = t;
      }
      t = oa(a), e.defaultValue = t, l = e.textContent, l === t && l !== "" && l !== null && (e.value = l), li(e);
    }
    function Rl(e, a) {
      if (a) {
        var t = e.firstChild;
        if (t && t === e.lastChild && t.nodeType === 3) {
          t.nodeValue = a;
          return;
        }
      }
      e.textContent = a;
    }
    var Z1 = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " "
      )
    );
    function Fd(e, a, t) {
      var l = a.indexOf("--") === 0;
      t == null || typeof t == "boolean" || t === "" ? l ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "" : l ? e.setProperty(a, t) : typeof t != "number" || t === 0 || Z1.has(a) ? a === "float" ? e.cssFloat = t : e[a] = ("" + t).trim() : e[a] = t + "px";
    }
    function Ac(e, a, t) {
      if (a != null && typeof a != "object")
        throw Error(S(62));
      if (e = e.style, t != null) {
        for (var l in t)
          !t.hasOwnProperty(l) || a != null && a.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
        for (var o in a)
          l = a[o], a.hasOwnProperty(o) && t[o] !== l && Fd(e, o, l);
      } else
        for (var u in a)
          a.hasOwnProperty(u) && Fd(e, u, a[u]);
    }
    function ji(e) {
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
    var Q1 = /* @__PURE__ */ new Map([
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
    ]), J1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function zu(e) {
      return J1.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
    }
    function Fa() {
    }
    var si = null;
    function Zi(e) {
      return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
    }
    var ml = null, Il = null;
    function Gd(e) {
      var a = Gl(e);
      if (a && (e = a.stateNode)) {
        var t = e[_e] || null;
        e: switch (e = a.stateNode, a.type) {
          case "input":
            if (oi(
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
                'input[name="' + fa(
                  "" + a
                ) + '"][type="radio"]'
              ), a = 0; a < t.length; a++) {
                var l = t[a];
                if (l !== e && l.form === e.form) {
                  var o = l[_e] || null;
                  if (!o) throw Error(S(90));
                  oi(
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
                l = t[a], l.form === e.form && Cc(l);
            }
            break e;
          case "textarea":
            Ic(e, t.value, t.defaultValue);
            break e;
          case "select":
            a = t.value, a != null && vl(e, !!t.multiple, a, !1);
        }
      }
    }
    var wf = !1;
    function Mc(e, a, t) {
      if (wf) return e(a, t);
      wf = !0;
      try {
        var l = e(a);
        return l;
      } finally {
        if (wf = !1, (ml !== null || Il !== null) && (qs(), ml && (a = ml, e = Il, Il = ml = null, Gd(a), e)))
          for (a = 0; a < e.length; a++) Gd(e[a]);
      }
    }
    function Oo(e, a) {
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
    var Wa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), fi = !1;
    if (Wa)
      try {
        sl = {}, Object.defineProperty(sl, "passive", {
          get: function() {
            fi = !0;
          }
        }), window.addEventListener("test", sl, sl), window.removeEventListener("test", sl, sl);
      } catch {
        fi = !1;
      }
    var sl, rt = null, Qi = null, qu = null;
    function Tc() {
      if (qu) return qu;
      var e, a = Qi, t = a.length, l, o = "value" in rt ? rt.value : rt.textContent, u = o.length;
      for (e = 0; e < t && a[e] === o[e]; e++) ;
      var s = t - e;
      for (l = 1; l <= s && a[t - l] === o[u - l]; l++) ;
      return qu = o.slice(e, 1 < l ? 1 - l : void 0);
    }
    function Nu(e) {
      var a = e.keyCode;
      return "charCode" in e ? (e = e.charCode, e === 0 && a === 13 && (e = 13)) : e = a, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
    }
    function Cu() {
      return !0;
    }
    function _d() {
      return !1;
    }
    function Xe(e) {
      function a(t, l, o, u, s) {
        this._reactName = t, this._targetInst = o, this.type = l, this.nativeEvent = u, this.target = s, this.currentTarget = null;
        for (var f in e)
          e.hasOwnProperty(f) && (t = e[f], this[f] = t ? t(u) : u[f]);
        return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Cu : _d, this.isPropagationStopped = _d, this;
      }
      return le(a.prototype, {
        preventDefault: function() {
          this.defaultPrevented = !0;
          var t = this.nativeEvent;
          t && (t.preventDefault ? t.preventDefault() : typeof t.returnValue != "unknown" && (t.returnValue = !1), this.isDefaultPrevented = Cu);
        },
        stopPropagation: function() {
          var t = this.nativeEvent;
          t && (t.stopPropagation ? t.stopPropagation() : typeof t.cancelBubble != "unknown" && (t.cancelBubble = !0), this.isPropagationStopped = Cu);
        },
        persist: function() {
        },
        isPersistent: Cu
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
    }, As = Xe(Yt), Qo = le({}, Yt, { view: 0, detail: 0 }), $1 = Xe(Qo), bf, Sf, fo, Ms = le({}, Qo, {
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
      getModifierState: Ji,
      button: 0,
      buttons: 0,
      relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
      },
      movementX: function(e) {
        return "movementX" in e ? e.movementX : (e !== fo && (fo && e.type === "mousemove" ? (bf = e.screenX - fo.screenX, Sf = e.screenY - fo.screenY) : Sf = bf = 0, fo = e), bf);
      },
      movementY: function(e) {
        return "movementY" in e ? e.movementY : Sf;
      }
    }), Xd = Xe(Ms), e0 = le({}, Ms, { dataTransfer: 0 }), a0 = Xe(e0), t0 = le({}, Qo, { relatedTarget: 0 }), Cf = Xe(t0), l0 = le({}, Yt, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), o0 = Xe(l0), u0 = le({}, Yt, {
      clipboardData: function(e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      }
    }), s0 = Xe(u0), f0 = le({}, Yt, { data: 0 }), Vd = Xe(f0), i0 = {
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
    }, r0 = {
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
    }, d0 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    };
    function n0(e) {
      var a = this.nativeEvent;
      return a.getModifierState ? a.getModifierState(e) : (e = d0[e]) ? !!a[e] : !1;
    }
    function Ji() {
      return n0;
    }
    var c0 = le({}, Qo, {
      key: function(e) {
        if (e.key) {
          var a = i0[e.key] || e.key;
          if (a !== "Unidentified") return a;
        }
        return e.type === "keypress" ? (e = Nu(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? r0[e.keyCode] || "Unidentified" : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Ji,
      charCode: function(e) {
        return e.type === "keypress" ? Nu(e) : 0;
      },
      keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function(e) {
        return e.type === "keypress" ? Nu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      }
    }), p0 = Xe(c0), m0 = le({}, Ms, {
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
    }), Wd = Xe(m0), h0 = le({}, Qo, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Ji
    }), g0 = Xe(h0), L0 = le({}, Yt, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), y0 = Xe(L0), x0 = le({}, Ms, {
      deltaX: function(e) {
        return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
      },
      deltaY: function(e) {
        return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
      },
      deltaZ: 0,
      deltaMode: 0
    }), w0 = Xe(x0), b0 = le({}, Yt, {
      newState: 0,
      oldState: 0
    }), S0 = Xe(b0), C0 = [9, 13, 27, 32], $i = Wa && "CompositionEvent" in window, xo = null;
    Wa && "documentMode" in document && (xo = document.documentMode);
    var v0 = Wa && "TextEvent" in window && !xo, Bc = Wa && (!$i || xo && 8 < xo && 11 >= xo), Kd = " ", Yd = !1;
    function Dc(e, a) {
      switch (e) {
        case "keyup":
          return C0.indexOf(a.keyCode) !== -1;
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
    function Rc(e) {
      return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
    }
    var hl = !1;
    function I0(e, a) {
      switch (e) {
        case "compositionend":
          return Rc(a);
        case "keypress":
          return a.which !== 32 ? null : (Yd = !0, Kd);
        case "textInput":
          return e = a.data, e === Kd && Yd ? null : e;
        default:
          return null;
      }
    }
    function k0(e, a) {
      if (hl)
        return e === "compositionend" || !$i && Dc(e, a) ? (e = Tc(), qu = Qi = rt = null, hl = !1, e) : null;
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
          return Bc && a.locale !== "ko" ? null : a.data;
        default:
          return null;
      }
    }
    var A0 = {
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
    function jd(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a === "input" ? !!A0[e.type] : a === "textarea";
    }
    function Oc(e, a, t, l) {
      ml ? Il ? Il.push(l) : Il = [l] : ml = l, a = xs(a, "onChange"), 0 < a.length && (t = new As(
        "onChange",
        "change",
        null,
        t,
        l
      ), e.push({ event: t, listeners: a }));
    }
    var wo = null, Eo = null;
    function M0(e) {
      Mm(e, 0);
    }
    function Ts(e) {
      var a = go(e);
      if (Cc(a)) return e;
    }
    function Zd(e, a) {
      if (e === "change") return a;
    }
    var Ec = !1;
    Wa && (Wa ? (Iu = "oninput" in document, Iu || (vf = document.createElement("div"), vf.setAttribute("oninput", "return;"), Iu = typeof vf.oninput == "function"), vu = Iu) : vu = !1, Ec = vu && (!document.documentMode || 9 < document.documentMode));
    var vu, Iu, vf;
    function Qd() {
      wo && (wo.detachEvent("onpropertychange", Hc), Eo = wo = null);
    }
    function Hc(e) {
      if (e.propertyName === "value" && Ts(Eo)) {
        var a = [];
        Oc(
          a,
          Eo,
          e,
          Zi(e)
        ), Mc(M0, a);
      }
    }
    function T0(e, a, t) {
      e === "focusin" ? (Qd(), wo = a, Eo = t, wo.attachEvent("onpropertychange", Hc)) : e === "focusout" && Qd();
    }
    function B0(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Ts(Eo);
    }
    function D0(e, a) {
      if (e === "click") return Ts(a);
    }
    function R0(e, a) {
      if (e === "input" || e === "change")
        return Ts(a);
    }
    function O0(e, a) {
      return e === a && (e !== 0 || 1 / e === 1 / a) || e !== e && a !== a;
    }
    var $e = typeof Object.is == "function" ? Object.is : O0;
    function Ho(e, a) {
      if ($e(e, a)) return !0;
      if (typeof e != "object" || e === null || typeof a != "object" || a === null)
        return !1;
      var t = Object.keys(e), l = Object.keys(a);
      if (t.length !== l.length) return !1;
      for (l = 0; l < t.length; l++) {
        var o = t[l];
        if (!ai.call(a, o) || !$e(e[o], a[o]))
          return !1;
      }
      return !0;
    }
    function Jd(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function $d(e, a) {
      var t = Jd(e);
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
        t = Jd(t);
      }
    }
    function Uc(e, a) {
      return e && a ? e === a ? !0 : e && e.nodeType === 3 ? !1 : a && a.nodeType === 3 ? Uc(e, a.parentNode) : "contains" in e ? e.contains(a) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(a) & 16) : !1 : !1;
    }
    function zc(e) {
      e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
      for (var a = as(e.document); a instanceof e.HTMLIFrameElement; ) {
        try {
          var t = typeof a.contentWindow.location.href == "string";
        } catch {
          t = !1;
        }
        if (t) e = a.contentWindow;
        else break;
        a = as(e.document);
      }
      return a;
    }
    function er(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a && (a === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || a === "textarea" || e.contentEditable === "true");
    }
    var E0 = Wa && "documentMode" in document && 11 >= document.documentMode, gl = null, ii = null, bo = null, ri = !1;
    function en(e, a, t) {
      var l = t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
      ri || gl == null || gl !== as(l) || (l = gl, "selectionStart" in l && er(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
        anchorNode: l.anchorNode,
        anchorOffset: l.anchorOffset,
        focusNode: l.focusNode,
        focusOffset: l.focusOffset
      }), bo && Ho(bo, l) || (bo = l, l = xs(ii, "onSelect"), 0 < l.length && (a = new As(
        "onSelect",
        "select",
        null,
        a,
        t
      ), e.push({ event: a, listeners: l }), a.target = gl)));
    }
    function Rt(e, a) {
      var t = {};
      return t[e.toLowerCase()] = a.toLowerCase(), t["Webkit" + e] = "webkit" + a, t["Moz" + e] = "moz" + a, t;
    }
    var Ll = {
      animationend: Rt("Animation", "AnimationEnd"),
      animationiteration: Rt("Animation", "AnimationIteration"),
      animationstart: Rt("Animation", "AnimationStart"),
      transitionrun: Rt("Transition", "TransitionRun"),
      transitionstart: Rt("Transition", "TransitionStart"),
      transitioncancel: Rt("Transition", "TransitionCancel"),
      transitionend: Rt("Transition", "TransitionEnd")
    }, If = {}, qc = {};
    Wa && (qc = document.createElement("div").style, "AnimationEvent" in window || (delete Ll.animationend.animation, delete Ll.animationiteration.animation, delete Ll.animationstart.animation), "TransitionEvent" in window || delete Ll.transitionend.transition);
    function jt(e) {
      if (If[e]) return If[e];
      if (!Ll[e]) return e;
      var a = Ll[e], t;
      for (t in a)
        if (a.hasOwnProperty(t) && t in qc)
          return If[e] = a[t];
      return e;
    }
    var Nc = jt("animationend"), Pc = jt("animationiteration"), Fc = jt("animationstart"), H0 = jt("transitionrun"), U0 = jt("transitionstart"), z0 = jt("transitioncancel"), Gc = jt("transitionend"), _c = /* @__PURE__ */ new Map(), di = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
    di.push("scrollEnd");
    function ha(e, a) {
      _c.set(e, a), Kt(a, [e]);
    }
    var ts = typeof reportError == "function" ? reportError : function(e) {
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
    }, la = [], yl = 0, ar = 0;
    function Bs() {
      for (var e = yl, a = ar = yl = 0; a < e; ) {
        var t = la[a];
        la[a++] = null;
        var l = la[a];
        la[a++] = null;
        var o = la[a];
        la[a++] = null;
        var u = la[a];
        if (la[a++] = null, l !== null && o !== null) {
          var s = l.pending;
          s === null ? o.next = o : (o.next = s.next, s.next = o), l.pending = o;
        }
        u !== 0 && Xc(t, o, u);
      }
    }
    function Ds(e, a, t, l) {
      la[yl++] = e, la[yl++] = a, la[yl++] = t, la[yl++] = l, ar |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
    }
    function tr(e, a, t, l) {
      return Ds(e, a, t, l), ls(e);
    }
    function Zt(e, a) {
      return Ds(e, null, null, a), ls(e);
    }
    function Xc(e, a, t) {
      e.lanes |= t;
      var l = e.alternate;
      l !== null && (l.lanes |= t);
      for (var o = !1, u = e.return; u !== null; )
        u.childLanes |= t, l = u.alternate, l !== null && (l.childLanes |= t), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (o = !0)), e = u, u = u.return;
      return e.tag === 3 ? (u = e.stateNode, o && a !== null && (o = 31 - Qe(t), e = u.hiddenUpdates, l = e[o], l === null ? e[o] = [a] : l.push(a), a.lane = t | 536870912), u) : null;
    }
    function ls(e) {
      if (50 < Bo)
        throw Bo = 0, Di = null, Error(S(185));
      for (var a = e.return; a !== null; )
        e = a, a = e.return;
      return e.tag === 3 ? e.stateNode : null;
    }
    var xl = {};
    function q0(e, a, t, l) {
      this.tag = e, this.key = t, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = a, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function Ke(e, a, t, l) {
      return new q0(e, a, t, l);
    }
    function lr(e) {
      return e = e.prototype, !(!e || !e.isReactComponent);
    }
    function _a(e, a) {
      var t = e.alternate;
      return t === null ? (t = Ke(
        e.tag,
        a,
        e.key,
        e.mode
      ), t.elementType = e.elementType, t.type = e.type, t.stateNode = e.stateNode, t.alternate = e, e.alternate = t) : (t.pendingProps = a, t.type = e.type, t.flags = 0, t.subtreeFlags = 0, t.deletions = null), t.flags = e.flags & 65011712, t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, a = e.dependencies, t.dependencies = a === null ? null : { lanes: a.lanes, firstContext: a.firstContext }, t.sibling = e.sibling, t.index = e.index, t.ref = e.ref, t.refCleanup = e.refCleanup, t;
    }
    function Vc(e, a) {
      e.flags &= 65011714;
      var t = e.alternate;
      return t === null ? (e.childLanes = 0, e.lanes = a, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, e.type = t.type, a = t.dependencies, e.dependencies = a === null ? null : {
        lanes: a.lanes,
        firstContext: a.firstContext
      }), e;
    }
    function Pu(e, a, t, l, o, u) {
      var s = 0;
      if (l = e, typeof e == "function") lr(e) && (s = 1);
      else if (typeof e == "string")
        s = Fg(
          e,
          t,
          va.current
        ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
      else
        e: switch (e) {
          case Qf:
            return e = Ke(31, t, a, o), e.elementType = Qf, e.lanes = u, e;
          case nl:
            return qt(t.children, o, u, a);
          case dc:
            s = 8, o |= 24;
            break;
          case Yf:
            return e = Ke(12, t, a, o | 2), e.elementType = Yf, e.lanes = u, e;
          case jf:
            return e = Ke(13, t, a, o), e.elementType = jf, e.lanes = u, e;
          case Zf:
            return e = Ke(19, t, a, o), e.elementType = Zf, e.lanes = u, e;
          default:
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case Pa:
                  s = 10;
                  break e;
                case nc:
                  s = 9;
                  break e;
                case _i:
                  s = 11;
                  break e;
                case Xi:
                  s = 14;
                  break e;
                case tt:
                  s = 16, l = null;
                  break e;
              }
            s = 29, t = Error(
              S(130, e === null ? "null" : typeof e, "")
            ), l = null;
        }
      return a = Ke(s, t, a, o), a.elementType = e, a.type = l, a.lanes = u, a;
    }
    function qt(e, a, t, l) {
      return e = Ke(7, e, l, a), e.lanes = t, e;
    }
    function kf(e, a, t) {
      return e = Ke(6, e, null, a), e.lanes = t, e;
    }
    function Wc(e) {
      var a = Ke(18, null, null, 0);
      return a.stateNode = e, a;
    }
    function Af(e, a, t) {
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
    var an = /* @__PURE__ */ new WeakMap();
    function ia(e, a) {
      if (typeof e == "object" && e !== null) {
        var t = an.get(e);
        return t !== void 0 ? t : (a = {
          value: e,
          source: a,
          stack: Ud(a)
        }, an.set(e, a), a);
      }
      return {
        value: e,
        source: a,
        stack: Ud(a)
      };
    }
    var wl = [], bl = 0, os = null, Uo = 0, ua = [], sa = 0, St = null, ba = 1, Sa = "";
    function qa(e, a) {
      wl[bl++] = Uo, wl[bl++] = os, os = e, Uo = a;
    }
    function Kc(e, a, t) {
      ua[sa++] = ba, ua[sa++] = Sa, ua[sa++] = St, St = e;
      var l = ba;
      e = Sa;
      var o = 32 - Qe(l) - 1;
      l &= ~(1 << o), t += 1;
      var u = 32 - Qe(a) + o;
      if (30 < u) {
        var s = o - o % 5;
        u = (l & (1 << s) - 1).toString(32), l >>= s, o -= s, ba = 1 << 32 - Qe(a) + o | t << o | l, Sa = u + e;
      } else
        ba = 1 << u | t << o | l, Sa = e;
    }
    function or(e) {
      e.return !== null && (qa(e, 1), Kc(e, 1, 0));
    }
    function ur(e) {
      for (; e === os; )
        os = wl[--bl], wl[bl] = null, Uo = wl[--bl], wl[bl] = null;
      for (; e === St; )
        St = ua[--sa], ua[sa] = null, Sa = ua[--sa], ua[sa] = null, ba = ua[--sa], ua[sa] = null;
    }
    function Yc(e, a) {
      ua[sa++] = ba, ua[sa++] = Sa, ua[sa++] = St, ba = a.id, Sa = a.overflow, St = e;
    }
    var Me = null, te = null, _ = !1, mt = null, ra = !1, ni = Error(S(519));
    function Ct(e) {
      var a = Error(
        S(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
          ""
        )
      );
      throw zo(ia(a, e)), ni;
    }
    function tn(e) {
      var a = e.stateNode, t = e.type, l = e.memoizedProps;
      switch (a[Ae] = e, a[_e] = l, t) {
        case "dialog":
          P("cancel", a), P("close", a);
          break;
        case "iframe":
        case "object":
        case "embed":
          P("load", a);
          break;
        case "video":
        case "audio":
          for (t = 0; t < Fo.length; t++)
            P(Fo[t], a);
          break;
        case "source":
          P("error", a);
          break;
        case "img":
        case "image":
        case "link":
          P("error", a), P("load", a);
          break;
        case "details":
          P("toggle", a);
          break;
        case "input":
          P("invalid", a), vc(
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
          P("invalid", a);
          break;
        case "textarea":
          P("invalid", a), kc(a, l.value, l.defaultValue, l.children);
      }
      t = l.children, typeof t != "string" && typeof t != "number" && typeof t != "bigint" || a.textContent === "" + t || l.suppressHydrationWarning === !0 || Bm(a.textContent, t) ? (l.popover != null && (P("beforetoggle", a), P("toggle", a)), l.onScroll != null && P("scroll", a), l.onScrollEnd != null && P("scrollend", a), l.onClick != null && (a.onclick = Fa), a = !0) : a = !1, a || Ct(e, !0);
    }
    function ln(e) {
      for (Me = e.return; Me; )
        switch (Me.tag) {
          case 5:
          case 31:
          case 13:
            ra = !1;
            return;
          case 27:
          case 3:
            ra = !0;
            return;
          default:
            Me = Me.return;
        }
    }
    function fl(e) {
      if (e !== Me) return !1;
      if (!_) return ln(e), _ = !0, !1;
      var a = e.tag, t;
      if ((t = a !== 3 && a !== 27) && ((t = a === 5) && (t = e.type, t = !(t !== "form" && t !== "button") || Ui(e.type, e.memoizedProps)), t = !t), t && te && Ct(e), ln(e), a === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(S(317));
        te = Wn(e);
      } else if (a === 31) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(S(317));
        te = Wn(e);
      } else
        a === 27 ? (a = te, At(e.type) ? (e = Pi, Pi = null, te = e) : te = a) : te = Me ? na(e.stateNode.nextSibling) : null;
      return !0;
    }
    function Gt() {
      te = Me = null, _ = !1;
    }
    function Mf() {
      var e = mt;
      return e !== null && (Fe === null ? Fe = e : Fe.push.apply(
        Fe,
        e
      ), mt = null), e;
    }
    function zo(e) {
      mt === null ? mt = [e] : mt.push(e);
    }
    var ci = Ia(null), Qt = null, Ga = null;
    function ot(e, a, t) {
      $(ci, a._currentValue), a._currentValue = t;
    }
    function Xa(e) {
      e._currentValue = ci.current, ve(ci);
    }
    function pi(e, a, t) {
      for (; e !== null; ) {
        var l = e.alternate;
        if ((e.childLanes & a) !== a ? (e.childLanes |= a, l !== null && (l.childLanes |= a)) : l !== null && (l.childLanes & a) !== a && (l.childLanes |= a), e === t) break;
        e = e.return;
      }
    }
    function mi(e, a, t, l) {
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
                u.lanes |= t, f = u.alternate, f !== null && (f.lanes |= t), pi(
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
          s.lanes |= t, u = s.alternate, u !== null && (u.lanes |= t), pi(s, t, e), s = null;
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
    function _l(e, a, t, l) {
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
        } else if (o === Qu.current) {
          if (s = o.alternate, s === null) throw Error(S(387));
          s.memoizedState.memoizedState !== o.memoizedState.memoizedState && (e !== null ? e.push(_o) : e = [_o]);
        }
        o = o.return;
      }
      e !== null && mi(
        a,
        e,
        t,
        l
      ), a.flags |= 262144;
    }
    function us(e) {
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
      Qt = e, Ga = null, e = e.dependencies, e !== null && (e.firstContext = null);
    }
    function Te(e) {
      return jc(Qt, e);
    }
    function ku(e, a) {
      return Qt === null && _t(e), jc(e, a);
    }
    function jc(e, a) {
      var t = a._currentValue;
      if (a = { context: a, memoizedValue: t, next: null }, Ga === null) {
        if (e === null) throw Error(S(308));
        Ga = a, e.dependencies = { lanes: 0, firstContext: a }, e.flags |= 524288;
      } else Ga = Ga.next = a;
      return t;
    }
    var N0 = typeof AbortController < "u" ? AbortController : function() {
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
    }, P0 = xe.unstable_scheduleCallback, F0 = xe.unstable_NormalPriority, he = {
      $$typeof: Pa,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0
    };
    function sr() {
      return {
        controller: new N0(),
        data: /* @__PURE__ */ new Map(),
        refCount: 0
      };
    }
    function Jo(e) {
      e.refCount--, e.refCount === 0 && P0(F0, function() {
        e.controller.abort();
      });
    }
    var So = null, hi = 0, Ol = 0, kl = null;
    function G0(e, a) {
      if (So === null) {
        var t = So = [];
        hi = 0, Ol = Dr(), kl = {
          status: "pending",
          value: void 0,
          then: function(l) {
            t.push(l);
          }
        };
      }
      return hi++, a.then(on, on), a;
    }
    function on() {
      if (--hi === 0 && So !== null) {
        kl !== null && (kl.status = "fulfilled");
        var e = So;
        So = null, Ol = 0, kl = null;
        for (var a = 0; a < e.length; a++) (0, e[a])();
      }
    }
    function _0(e, a) {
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
    var un = O.S;
    O.S = function(e, a) {
      rm = je(), typeof a == "object" && a !== null && typeof a.then == "function" && G0(e, a), un !== null && un(e, a);
    };
    var Nt = Ia(null);
    function fr() {
      var e = Nt.current;
      return e !== null ? e : J.pooledCache;
    }
    function Fu(e, a) {
      a === null ? $(Nt, Nt.current) : $(Nt, a.pool);
    }
    function Zc() {
      var e = fr();
      return e === null ? null : { parent: he._currentValue, pool: e };
    }
    var Xl = Error(S(460)), ir = Error(S(474)), Rs = Error(S(542)), ss = { then: function() {
    } };
    function sn(e) {
      return e = e.status, e === "fulfilled" || e === "rejected";
    }
    function Qc(e, a, t) {
      switch (t = e[t], t === void 0 ? e.push(a) : t !== a && (a.then(Fa, Fa), a = t), a.status) {
        case "fulfilled":
          return a.value;
        case "rejected":
          throw e = a.reason, rn(e), e;
        default:
          if (typeof a.status == "string") a.then(Fa, Fa);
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
              throw e = a.reason, rn(e), e;
          }
          throw Pt = a, Xl;
      }
    }
    function Ht(e) {
      try {
        var a = e._init;
        return a(e._payload);
      } catch (t) {
        throw t !== null && typeof t == "object" && typeof t.then == "function" ? (Pt = t, Xl) : t;
      }
    }
    var Pt = null;
    function fn() {
      if (Pt === null) throw Error(S(459));
      var e = Pt;
      return Pt = null, e;
    }
    function rn(e) {
      if (e === Xl || e === Rs)
        throw Error(S(483));
    }
    var Al = null, qo = 0;
    function Au(e) {
      var a = qo;
      return qo += 1, Al === null && (Al = []), Qc(Al, e, a);
    }
    function io(e, a) {
      a = a.props.ref, e.ref = a !== void 0 ? a : null;
    }
    function Mu(e, a) {
      throw a.$$typeof === T1 ? Error(S(525)) : (e = Object.prototype.toString.call(a), Error(
        S(
          31,
          e === "[object Object]" ? "object with keys {" + Object.keys(a).join(", ") + "}" : e
        )
      ));
    }
    function Jc(e) {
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
        return p = _a(p, d), p.index = 0, p.sibling = null, p;
      }
      function u(p, d, h) {
        return p.index = h, e ? (h = p.alternate, h !== null ? (h = h.index, h < d ? (p.flags |= 67108866, d) : h) : (p.flags |= 67108866, d)) : (p.flags |= 1048576, d);
      }
      function s(p) {
        return e && p.alternate === null && (p.flags |= 67108866), p;
      }
      function f(p, d, h, y) {
        return d === null || d.tag !== 6 ? (d = kf(h, p.mode, y), d.return = p, d) : (d = o(d, h), d.return = p, d);
      }
      function i(p, d, h, y) {
        var A = h.type;
        return A === nl ? g(
          p,
          d,
          h.props.children,
          y,
          h.key
        ) : d !== null && (d.elementType === A || typeof A == "object" && A !== null && A.$$typeof === tt && Ht(A) === d.type) ? (d = o(d, h.props), io(d, h), d.return = p, d) : (d = Pu(
          h.type,
          h.key,
          h.props,
          null,
          p.mode,
          y
        ), io(d, h), d.return = p, d);
      }
      function r(p, d, h, y) {
        return d === null || d.tag !== 4 || d.stateNode.containerInfo !== h.containerInfo || d.stateNode.implementation !== h.implementation ? (d = Af(h, p.mode, y), d.return = p, d) : (d = o(d, h.children || []), d.return = p, d);
      }
      function g(p, d, h, y, A) {
        return d === null || d.tag !== 7 ? (d = qt(
          h,
          p.mode,
          y,
          A
        ), d.return = p, d) : (d = o(d, h), d.return = p, d);
      }
      function L(p, d, h) {
        if (typeof d == "string" && d !== "" || typeof d == "number" || typeof d == "bigint")
          return d = kf(
            "" + d,
            p.mode,
            h
          ), d.return = p, d;
        if (typeof d == "object" && d !== null) {
          switch (d.$$typeof) {
            case yu:
              return h = Pu(
                d.type,
                d.key,
                d.props,
                null,
                p.mode,
                h
              ), io(h, d), h.return = p, h;
            case mo:
              return d = Af(
                d,
                p.mode,
                h
              ), d.return = p, d;
            case tt:
              return d = Ht(d), L(p, d, h);
          }
          if (ho(d) || so(d))
            return d = qt(
              d,
              p.mode,
              h,
              null
            ), d.return = p, d;
          if (typeof d.then == "function")
            return L(p, Au(d), h);
          if (d.$$typeof === Pa)
            return L(
              p,
              ku(p, d),
              h
            );
          Mu(p, d);
        }
        return null;
      }
      function c(p, d, h, y) {
        var A = d !== null ? d.key : null;
        if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
          return A !== null ? null : f(p, d, "" + h, y);
        if (typeof h == "object" && h !== null) {
          switch (h.$$typeof) {
            case yu:
              return h.key === A ? i(p, d, h, y) : null;
            case mo:
              return h.key === A ? r(p, d, h, y) : null;
            case tt:
              return h = Ht(h), c(p, d, h, y);
          }
          if (ho(h) || so(h))
            return A !== null ? null : g(p, d, h, y, null);
          if (typeof h.then == "function")
            return c(
              p,
              d,
              Au(h),
              y
            );
          if (h.$$typeof === Pa)
            return c(
              p,
              d,
              ku(p, h),
              y
            );
          Mu(p, h);
        }
        return null;
      }
      function m(p, d, h, y, A) {
        if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
          return p = p.get(h) || null, f(d, p, "" + y, A);
        if (typeof y == "object" && y !== null) {
          switch (y.$$typeof) {
            case yu:
              return p = p.get(
                y.key === null ? h : y.key
              ) || null, i(d, p, y, A);
            case mo:
              return p = p.get(
                y.key === null ? h : y.key
              ) || null, r(d, p, y, A);
            case tt:
              return y = Ht(y), m(
                p,
                d,
                h,
                y,
                A
              );
          }
          if (ho(y) || so(y))
            return p = p.get(h) || null, g(d, p, y, A, null);
          if (typeof y.then == "function")
            return m(
              p,
              d,
              h,
              Au(y),
              A
            );
          if (y.$$typeof === Pa)
            return m(
              p,
              d,
              h,
              ku(d, y),
              A
            );
          Mu(d, y);
        }
        return null;
      }
      function w(p, d, h, y) {
        for (var A = null, B = null, I = d, M = d = 0, D = null; I !== null && M < h.length; M++) {
          I.index > M ? (D = I, I = null) : D = I.sibling;
          var R = c(
            p,
            I,
            h[M],
            y
          );
          if (R === null) {
            I === null && (I = D);
            break;
          }
          e && I && R.alternate === null && a(p, I), d = u(R, d, M), B === null ? A = R : B.sibling = R, B = R, I = D;
        }
        if (M === h.length)
          return t(p, I), _ && qa(p, M), A;
        if (I === null) {
          for (; M < h.length; M++)
            I = L(p, h[M], y), I !== null && (d = u(
              I,
              d,
              M
            ), B === null ? A = I : B.sibling = I, B = I);
          return _ && qa(p, M), A;
        }
        for (I = l(I); M < h.length; M++)
          D = m(
            I,
            p,
            M,
            h[M],
            y
          ), D !== null && (e && D.alternate !== null && I.delete(
            D.key === null ? M : D.key
          ), d = u(
            D,
            d,
            M
          ), B === null ? A = D : B.sibling = D, B = D);
        return e && I.forEach(function(E) {
          return a(p, E);
        }), _ && qa(p, M), A;
      }
      function C(p, d, h, y) {
        if (h == null) throw Error(S(151));
        for (var A = null, B = null, I = d, M = d = 0, D = null, R = h.next(); I !== null && !R.done; M++, R = h.next()) {
          I.index > M ? (D = I, I = null) : D = I.sibling;
          var E = c(p, I, R.value, y);
          if (E === null) {
            I === null && (I = D);
            break;
          }
          e && I && E.alternate === null && a(p, I), d = u(E, d, M), B === null ? A = E : B.sibling = E, B = E, I = D;
        }
        if (R.done)
          return t(p, I), _ && qa(p, M), A;
        if (I === null) {
          for (; !R.done; M++, R = h.next())
            R = L(p, R.value, y), R !== null && (d = u(R, d, M), B === null ? A = R : B.sibling = R, B = R);
          return _ && qa(p, M), A;
        }
        for (I = l(I); !R.done; M++, R = h.next())
          R = m(I, p, M, R.value, y), R !== null && (e && R.alternate !== null && I.delete(R.key === null ? M : R.key), d = u(R, d, M), B === null ? A = R : B.sibling = R, B = R);
        return e && I.forEach(function(aa) {
          return a(p, aa);
        }), _ && qa(p, M), A;
      }
      function k(p, d, h, y) {
        if (typeof h == "object" && h !== null && h.type === nl && h.key === null && (h = h.props.children), typeof h == "object" && h !== null) {
          switch (h.$$typeof) {
            case yu:
              e: {
                for (var A = h.key; d !== null; ) {
                  if (d.key === A) {
                    if (A = h.type, A === nl) {
                      if (d.tag === 7) {
                        t(
                          p,
                          d.sibling
                        ), y = o(
                          d,
                          h.props.children
                        ), y.return = p, p = y;
                        break e;
                      }
                    } else if (d.elementType === A || typeof A == "object" && A !== null && A.$$typeof === tt && Ht(A) === d.type) {
                      t(
                        p,
                        d.sibling
                      ), y = o(d, h.props), io(y, h), y.return = p, p = y;
                      break e;
                    }
                    t(p, d);
                    break;
                  } else a(p, d);
                  d = d.sibling;
                }
                h.type === nl ? (y = qt(
                  h.props.children,
                  p.mode,
                  y,
                  h.key
                ), y.return = p, p = y) : (y = Pu(
                  h.type,
                  h.key,
                  h.props,
                  null,
                  p.mode,
                  y
                ), io(y, h), y.return = p, p = y);
              }
              return s(p);
            case mo:
              e: {
                for (A = h.key; d !== null; ) {
                  if (d.key === A)
                    if (d.tag === 4 && d.stateNode.containerInfo === h.containerInfo && d.stateNode.implementation === h.implementation) {
                      t(
                        p,
                        d.sibling
                      ), y = o(d, h.children || []), y.return = p, p = y;
                      break e;
                    } else {
                      t(p, d);
                      break;
                    }
                  else a(p, d);
                  d = d.sibling;
                }
                y = Af(h, p.mode, y), y.return = p, p = y;
              }
              return s(p);
            case tt:
              return h = Ht(h), k(
                p,
                d,
                h,
                y
              );
          }
          if (ho(h))
            return w(
              p,
              d,
              h,
              y
            );
          if (so(h)) {
            if (A = so(h), typeof A != "function") throw Error(S(150));
            return h = A.call(h), C(
              p,
              d,
              h,
              y
            );
          }
          if (typeof h.then == "function")
            return k(
              p,
              d,
              Au(h),
              y
            );
          if (h.$$typeof === Pa)
            return k(
              p,
              d,
              ku(p, h),
              y
            );
          Mu(p, h);
        }
        return typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint" ? (h = "" + h, d !== null && d.tag === 6 ? (t(p, d.sibling), y = o(d, h), y.return = p, p = y) : (t(p, d), y = kf(h, p.mode, y), y.return = p, p = y), s(p)) : t(p, d);
      }
      return function(p, d, h, y) {
        try {
          qo = 0;
          var A = k(
            p,
            d,
            h,
            y
          );
          return Al = null, A;
        } catch (I) {
          if (I === Xl || I === Rs) throw I;
          var B = Ke(29, I, null, p.mode);
          return B.lanes = y, B.return = p, B;
        }
      };
    }
    var Xt = Jc(!0), $c = Jc(!1), lt = !1;
    function rr(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null
      };
    }
    function gi(e, a) {
      e = e.updateQueue, a.updateQueue === e && (a.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        callbacks: null
      });
    }
    function ht(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function gt(e, a, t) {
      var l = e.updateQueue;
      if (l === null) return null;
      if (l = l.shared, (V & 2) !== 0) {
        var o = l.pending;
        return o === null ? a.next = a : (a.next = o.next, o.next = a), l.pending = a, a = ls(e), Xc(e, null, t), a;
      }
      return Ds(e, l, a, t), ls(e);
    }
    function Co(e, a, t) {
      if (a = a.updateQueue, a !== null && (a = a.shared, (t & 4194048) !== 0)) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, Lc(e, t);
      }
    }
    function Tf(e, a) {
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
    var Li = !1;
    function vo() {
      if (Li) {
        var e = kl;
        if (e !== null) throw e;
      }
    }
    function Io(e, a, t, l) {
      Li = !1;
      var o = e.updateQueue;
      lt = !1;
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
          var c = f.lane & -536870913, m = c !== f.lane;
          if (m ? (G & c) === c : (l & c) === c) {
            c !== 0 && c === Ol && (Li = !0), g !== null && (g = g.next = {
              lane: 0,
              tag: f.tag,
              payload: f.payload,
              callback: null,
              next: null
            });
            e: {
              var w = e, C = f;
              c = a;
              var k = t;
              switch (C.tag) {
                case 1:
                  if (w = C.payload, typeof w == "function") {
                    L = w.call(k, L, c);
                    break e;
                  }
                  L = w;
                  break e;
                case 3:
                  w.flags = w.flags & -65537 | 128;
                case 0:
                  if (w = C.payload, c = typeof w == "function" ? w.call(k, L, c) : w, c == null) break e;
                  L = le({}, L, c);
                  break e;
                case 2:
                  lt = !0;
              }
            }
            c = f.callback, c !== null && (e.flags |= 64, m && (e.flags |= 8192), m = o.callbacks, m === null ? o.callbacks = [c] : m.push(c));
          } else
            m = {
              lane: c,
              tag: f.tag,
              payload: f.payload,
              callback: f.callback,
              next: null
            }, g === null ? (r = g = m, i = L) : g = g.next = m, s |= c;
          if (f = f.next, f === null) {
            if (f = o.shared.pending, f === null)
              break;
            m = f, f = m.next, m.next = null, o.lastBaseUpdate = m, o.shared.pending = null;
          }
        } while (!0);
        g === null && (i = L), o.baseState = i, o.firstBaseUpdate = r, o.lastBaseUpdate = g, u === null && (o.shared.lanes = 0), It |= s, e.lanes = s, e.memoizedState = L;
      }
    }
    function ep(e, a) {
      if (typeof e != "function")
        throw Error(S(191, e));
      e.call(a);
    }
    function ap(e, a) {
      var t = e.callbacks;
      if (t !== null)
        for (e.callbacks = null, e = 0; e < t.length; e++)
          ep(t[e], a);
    }
    var El = Ia(null), fs = Ia(0);
    function dn(e, a) {
      e = Za, $(fs, e), $(El, a), Za = e | a.baseLanes;
    }
    function yi() {
      $(fs, Za), $(El, El.current);
    }
    function dr() {
      Za = fs.current, ve(El), ve(fs);
    }
    var ea = Ia(null), da = null;
    function ut(e) {
      var a = e.alternate;
      $(de, de.current & 1), $(ea, e), da === null && (a === null || El.current !== null || a.memoizedState !== null) && (da = e);
    }
    function xi(e) {
      $(de, de.current), $(ea, e), da === null && (da = e);
    }
    function tp(e) {
      e.tag === 22 ? ($(de, de.current), $(ea, e), da === null && (da = e)) : st(e);
    }
    function st() {
      $(de, de.current), $(ea, ea.current);
    }
    function We(e) {
      ve(ea), da === e && (da = null), ve(de);
    }
    var de = Ia(0);
    function is(e) {
      for (var a = e; a !== null; ) {
        if (a.tag === 13) {
          var t = a.memoizedState;
          if (t !== null && (t = t.dehydrated, t === null || qi(t) || Ni(t)))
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
    var Ka = 0, q = null, Q = null, pe = null, rs = !1, Ml = !1, Vt = !1, ds = 0, No = 0, Tl = null, X0 = 0;
    function fe() {
      throw Error(S(321));
    }
    function nr(e, a) {
      if (a === null) return !1;
      for (var t = 0; t < a.length && t < e.length; t++)
        if (!$e(e[t], a[t])) return !1;
      return !0;
    }
    function cr(e, a, t, l, o, u) {
      return Ka = u, q = a, a.memoizedState = null, a.updateQueue = null, a.lanes = 0, O.H = e === null || e.memoizedState === null ? Op : Cr, Vt = !1, u = t(l, o), Vt = !1, Ml && (u = op(
        a,
        t,
        l,
        o
      )), lp(e), u;
    }
    function lp(e) {
      O.H = Po;
      var a = Q !== null && Q.next !== null;
      if (Ka = 0, pe = Q = q = null, rs = !1, No = 0, Tl = null, a) throw Error(S(300));
      e === null || ge || (e = e.dependencies, e !== null && us(e) && (ge = !0));
    }
    function op(e, a, t, l) {
      q = e;
      var o = 0;
      do {
        if (Ml && (Tl = null), No = 0, Ml = !1, 25 <= o) throw Error(S(301));
        if (o += 1, pe = Q = null, e.updateQueue != null) {
          var u = e.updateQueue;
          u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
        }
        O.H = Ep, u = a(t, l);
      } while (Ml);
      return u;
    }
    function V0() {
      var e = O.H, a = e.useState()[0];
      return a = typeof a.then == "function" ? $o(a) : a, e = e.useState()[0], (Q !== null ? Q.memoizedState : null) !== e && (q.flags |= 1024), a;
    }
    function pr() {
      var e = ds !== 0;
      return ds = 0, e;
    }
    function mr(e, a, t) {
      a.updateQueue = e.updateQueue, a.flags &= -2053, e.lanes &= ~t;
    }
    function hr(e) {
      if (rs) {
        for (e = e.memoizedState; e !== null; ) {
          var a = e.queue;
          a !== null && (a.pending = null), e = e.next;
        }
        rs = !1;
      }
      Ka = 0, pe = Q = q = null, Ml = !1, No = ds = 0, Tl = null;
    }
    function ze() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return pe === null ? q.memoizedState = pe = e : pe = pe.next = e, pe;
    }
    function ne() {
      if (Q === null) {
        var e = q.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = Q.next;
      var a = pe === null ? q.memoizedState : pe.next;
      if (a !== null)
        pe = a, Q = e;
      else {
        if (e === null)
          throw q.alternate === null ? Error(S(467)) : Error(S(310));
        Q = e, e = {
          memoizedState: Q.memoizedState,
          baseState: Q.baseState,
          baseQueue: Q.baseQueue,
          queue: Q.queue,
          next: null
        }, pe === null ? q.memoizedState = pe = e : pe = pe.next = e;
      }
      return pe;
    }
    function Os() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function $o(e) {
      var a = No;
      return No += 1, Tl === null && (Tl = []), e = Qc(Tl, e, a), a = q, (pe === null ? a.memoizedState : pe.next) === null && (a = a.alternate, O.H = a === null || a.memoizedState === null ? Op : Cr), e;
    }
    function Es(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return $o(e);
        if (e.$$typeof === Pa) return Te(e);
      }
      throw Error(S(438, String(e)));
    }
    function gr(e) {
      var a = null, t = q.updateQueue;
      if (t !== null && (a = t.memoCache), a == null) {
        var l = q.alternate;
        l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (a = {
          data: l.data.map(function(o) {
            return o.slice();
          }),
          index: 0
        })));
      }
      if (a == null && (a = { data: [], index: 0 }), t === null && (t = Os(), q.updateQueue = t), t.memoCache = a, t = a.data[a.index], t === void 0)
        for (t = a.data[a.index] = Array(e), l = 0; l < e; l++)
          t[l] = B1;
      return a.index++, t;
    }
    function Ya(e, a) {
      return typeof a == "function" ? a(e) : a;
    }
    function Gu(e) {
      var a = ne();
      return Lr(a, Q, e);
    }
    function Lr(e, a, t) {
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
          if (L !== r.lane ? (G & L) === L : (Ka & L) === L) {
            var c = r.revertLane;
            if (c === 0)
              i !== null && (i = i.next = {
                lane: 0,
                revertLane: 0,
                gesture: null,
                action: r.action,
                hasEagerState: r.hasEagerState,
                eagerState: r.eagerState,
                next: null
              }), L === Ol && (g = !0);
            else if ((Ka & c) === c) {
              r = r.next, c === Ol && (g = !0);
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
              }, i === null ? (f = i = L, s = u) : i = i.next = L, q.lanes |= c, It |= c;
            L = r.action, Vt && t(u, L), u = r.hasEagerState ? r.eagerState : t(u, L);
          } else
            c = {
              lane: L,
              revertLane: r.revertLane,
              gesture: r.gesture,
              action: r.action,
              hasEagerState: r.hasEagerState,
              eagerState: r.eagerState,
              next: null
            }, i === null ? (f = i = c, s = u) : i = i.next = c, q.lanes |= L, It |= L;
          r = r.next;
        } while (r !== null && r !== a);
        if (i === null ? s = u : i.next = f, !$e(u, e.memoizedState) && (ge = !0, g && (t = kl, t !== null)))
          throw t;
        e.memoizedState = u, e.baseState = s, e.baseQueue = i, l.lastRenderedState = u;
      }
      return o === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
    }
    function Bf(e) {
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
        $e(u, a.memoizedState) || (ge = !0), a.memoizedState = u, a.baseQueue === null && (a.baseState = u), t.lastRenderedState = u;
      }
      return [u, l];
    }
    function up(e, a, t) {
      var l = q, o = ne(), u = _;
      if (u) {
        if (t === void 0) throw Error(S(407));
        t = t();
      } else t = a();
      var s = !$e(
        (Q || o).memoizedState,
        t
      );
      if (s && (o.memoizedState = t, ge = !0), o = o.queue, yr(ip.bind(null, l, o, e), [
        e
      ]), o.getSnapshot !== a || s || pe !== null && pe.memoizedState.tag & 1) {
        if (l.flags |= 2048, Hl(
          9,
          { destroy: void 0 },
          fp.bind(
            null,
            l,
            o,
            t,
            a
          ),
          null
        ), J === null) throw Error(S(349));
        u || (Ka & 127) !== 0 || sp(l, a, t);
      }
      return t;
    }
    function sp(e, a, t) {
      e.flags |= 16384, e = { getSnapshot: a, value: t }, a = q.updateQueue, a === null ? (a = Os(), q.updateQueue = a, a.stores = [e]) : (t = a.stores, t === null ? a.stores = [e] : t.push(e));
    }
    function fp(e, a, t, l) {
      a.value = t, a.getSnapshot = l, rp(a) && dp(e);
    }
    function ip(e, a, t) {
      return t(function() {
        rp(a) && dp(e);
      });
    }
    function rp(e) {
      var a = e.getSnapshot;
      e = e.value;
      try {
        var t = a();
        return !$e(e, t);
      } catch {
        return !0;
      }
    }
    function dp(e) {
      var a = Zt(e, 2);
      a !== null && Ge(a, e, 2);
    }
    function wi(e) {
      var a = ze();
      if (typeof e == "function") {
        var t = e;
        if (e = t(), Vt) {
          it(!0);
          try {
            t();
          } finally {
            it(!1);
          }
        }
      }
      return a.memoizedState = a.baseState = e, a.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ya,
        lastRenderedState: e
      }, a;
    }
    function np(e, a, t, l) {
      return e.baseState = t, Lr(
        e,
        Q,
        typeof l == "function" ? l : Ya
      );
    }
    function W0(e, a, t, l, o) {
      if (Us(e)) throw Error(S(485));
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
        O.T !== null ? t(!0) : u.isTransition = !1, l(u), t = a.pending, t === null ? (u.next = a.pending = u, cp(a, u)) : (u.next = t.next, a.pending = t.next = u);
      }
    }
    function cp(e, a) {
      var t = a.action, l = a.payload, o = e.state;
      if (a.isTransition) {
        var u = O.T, s = {};
        O.T = s;
        try {
          var f = t(o, l), i = O.S;
          i !== null && i(s, f), nn(e, a, f);
        } catch (r) {
          bi(e, a, r);
        } finally {
          u !== null && s.types !== null && (u.types = s.types), O.T = u;
        }
      } else
        try {
          u = t(o, l), nn(e, a, u);
        } catch (r) {
          bi(e, a, r);
        }
    }
    function nn(e, a, t) {
      t !== null && typeof t == "object" && typeof t.then == "function" ? t.then(
        function(l) {
          cn(e, a, l);
        },
        function(l) {
          return bi(e, a, l);
        }
      ) : cn(e, a, t);
    }
    function cn(e, a, t) {
      a.status = "fulfilled", a.value = t, pp(a), e.state = t, a = e.pending, a !== null && (t = a.next, t === a ? e.pending = null : (t = t.next, a.next = t, cp(e, t)));
    }
    function bi(e, a, t) {
      var l = e.pending;
      if (e.pending = null, l !== null) {
        l = l.next;
        do
          a.status = "rejected", a.reason = t, pp(a), a = a.next;
        while (a !== l);
      }
      e.action = null;
    }
    function pp(e) {
      e = e.listeners;
      for (var a = 0; a < e.length; a++) (0, e[a])();
    }
    function mp(e, a) {
      return a;
    }
    function pn(e, a) {
      if (_) {
        var t = J.formState;
        if (t !== null) {
          e: {
            var l = q;
            if (_) {
              if (te) {
                a: {
                  for (var o = te, u = ra; o.nodeType !== 8; ) {
                    if (!u) {
                      o = null;
                      break a;
                    }
                    if (o = na(
                      o.nextSibling
                    ), o === null) {
                      o = null;
                      break a;
                    }
                  }
                  u = o.data, o = u === "F!" || u === "F" ? o : null;
                }
                if (o) {
                  te = na(
                    o.nextSibling
                  ), l = o.data === "F!";
                  break e;
                }
              }
              Ct(l);
            }
            l = !1;
          }
          l && (a = t[0]);
        }
      }
      return t = ze(), t.memoizedState = t.baseState = a, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: mp,
        lastRenderedState: a
      }, t.queue = l, t = Bp.bind(
        null,
        q,
        l
      ), l.dispatch = t, l = wi(!1), u = Sr.bind(
        null,
        q,
        !1,
        l.queue
      ), l = ze(), o = {
        state: a,
        dispatch: null,
        action: e,
        pending: null
      }, l.queue = o, t = W0.bind(
        null,
        q,
        o,
        u,
        t
      ), o.dispatch = t, l.memoizedState = e, [a, t, !1];
    }
    function mn(e) {
      var a = ne();
      return hp(a, Q, e);
    }
    function hp(e, a, t) {
      if (a = Lr(
        e,
        a,
        mp
      )[0], e = Gu(Ya)[0], typeof a == "object" && a !== null && typeof a.then == "function")
        try {
          var l = $o(a);
        } catch (s) {
          throw s === Xl ? Rs : s;
        }
      else l = a;
      a = ne();
      var o = a.queue, u = o.dispatch;
      return t !== a.memoizedState && (q.flags |= 2048, Hl(
        9,
        { destroy: void 0 },
        K0.bind(null, o, t),
        null
      )), [l, u, e];
    }
    function K0(e, a) {
      e.action = a;
    }
    function hn(e) {
      var a = ne(), t = Q;
      if (t !== null)
        return hp(a, t, e);
      ne(), a = a.memoizedState, t = ne();
      var l = t.queue.dispatch;
      return t.memoizedState = e, [a, l, !1];
    }
    function Hl(e, a, t, l) {
      return e = { tag: e, create: t, deps: l, inst: a, next: null }, a = q.updateQueue, a === null && (a = Os(), q.updateQueue = a), t = a.lastEffect, t === null ? a.lastEffect = e.next = e : (l = t.next, t.next = e, e.next = l, a.lastEffect = e), e;
    }
    function gp() {
      return ne().memoizedState;
    }
    function _u(e, a, t, l) {
      var o = ze();
      q.flags |= e, o.memoizedState = Hl(
        1 | a,
        { destroy: void 0 },
        t,
        l === void 0 ? null : l
      );
    }
    function Hs(e, a, t, l) {
      var o = ne();
      l = l === void 0 ? null : l;
      var u = o.memoizedState.inst;
      Q !== null && l !== null && nr(l, Q.memoizedState.deps) ? o.memoizedState = Hl(a, u, t, l) : (q.flags |= e, o.memoizedState = Hl(
        1 | a,
        u,
        t,
        l
      ));
    }
    function gn(e, a) {
      _u(8390656, 8, e, a);
    }
    function yr(e, a) {
      Hs(2048, 8, e, a);
    }
    function Y0(e) {
      q.flags |= 4;
      var a = q.updateQueue;
      if (a === null)
        a = Os(), q.updateQueue = a, a.events = [e];
      else {
        var t = a.events;
        t === null ? a.events = [e] : t.push(e);
      }
    }
    function Lp(e) {
      var a = ne().memoizedState;
      return Y0({ ref: a, nextImpl: e }), function() {
        if ((V & 2) !== 0) throw Error(S(440));
        return a.impl.apply(void 0, arguments);
      };
    }
    function yp(e, a) {
      return Hs(4, 2, e, a);
    }
    function xp(e, a) {
      return Hs(4, 4, e, a);
    }
    function wp(e, a) {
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
    function bp(e, a, t) {
      t = t != null ? t.concat([e]) : null, Hs(4, 4, wp.bind(null, a, e), t);
    }
    function xr() {
    }
    function Sp(e, a) {
      var t = ne();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      return a !== null && nr(a, l[1]) ? l[0] : (t.memoizedState = [e, a], e);
    }
    function Cp(e, a) {
      var t = ne();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      if (a !== null && nr(a, l[1]))
        return l[0];
      if (l = e(), Vt) {
        it(!0);
        try {
          e();
        } finally {
          it(!1);
        }
      }
      return t.memoizedState = [l, a], l;
    }
    function wr(e, a, t) {
      return t === void 0 || (Ka & 1073741824) !== 0 && (G & 261930) === 0 ? e.memoizedState = a : (e.memoizedState = t, e = nm(), q.lanes |= e, It |= e, t);
    }
    function vp(e, a, t, l) {
      return $e(t, a) ? t : El.current !== null ? (e = wr(e, t, l), $e(e, a) || (ge = !0), e) : (Ka & 42) === 0 || (Ka & 1073741824) !== 0 && (G & 261930) === 0 ? (ge = !0, e.memoizedState = t) : (e = nm(), q.lanes |= e, It |= e, a);
    }
    function Ip(e, a, t, l, o) {
      var u = W.p;
      W.p = u !== 0 && 8 > u ? u : 8;
      var s = O.T, f = {};
      O.T = f, Sr(e, !1, a, t);
      try {
        var i = o(), r = O.S;
        if (r !== null && r(f, i), i !== null && typeof i == "object" && typeof i.then == "function") {
          var g = _0(
            i,
            l
          );
          ko(
            e,
            a,
            g,
            Je(e)
          );
        } else
          ko(
            e,
            a,
            l,
            Je(e)
          );
      } catch (L) {
        ko(
          e,
          a,
          { then: function() {
          }, status: "rejected", reason: L },
          Je()
        );
      } finally {
        W.p = u, s !== null && f.types !== null && (s.types = f.types), O.T = s;
      }
    }
    function j0() {
    }
    function Si(e, a, t, l) {
      if (e.tag !== 5) throw Error(S(476));
      var o = kp(e).queue;
      Ip(
        e,
        o,
        a,
        zt,
        t === null ? j0 : function() {
          return Ap(e), t(l);
        }
      );
    }
    function kp(e) {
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
          lastRenderedReducer: Ya,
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
          lastRenderedReducer: Ya,
          lastRenderedState: t
        },
        next: null
      }, e.memoizedState = a, e = e.alternate, e !== null && (e.memoizedState = a), a;
    }
    function Ap(e) {
      var a = kp(e);
      a.next === null && (a = e.alternate.memoizedState), ko(
        e,
        a.next.queue,
        {},
        Je()
      );
    }
    function br() {
      return Te(_o);
    }
    function Mp() {
      return ne().memoizedState;
    }
    function Tp() {
      return ne().memoizedState;
    }
    function Z0(e) {
      for (var a = e.return; a !== null; ) {
        switch (a.tag) {
          case 24:
          case 3:
            var t = Je();
            e = ht(t);
            var l = gt(a, e, t);
            l !== null && (Ge(l, a, t), Co(l, a, t)), a = { cache: sr() }, e.payload = a;
            return;
        }
        a = a.return;
      }
    }
    function Q0(e, a, t) {
      var l = Je();
      t = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Us(e) ? Dp(a, t) : (t = tr(e, a, t, l), t !== null && (Ge(t, e, l), Rp(t, a, l)));
    }
    function Bp(e, a, t) {
      var l = Je();
      ko(e, a, t, l);
    }
    function ko(e, a, t, l) {
      var o = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (Us(e)) Dp(a, o);
      else {
        var u = e.alternate;
        if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = a.lastRenderedReducer, u !== null))
          try {
            var s = a.lastRenderedState, f = u(s, t);
            if (o.hasEagerState = !0, o.eagerState = f, $e(f, s))
              return Ds(e, a, o, 0), J === null && Bs(), !1;
          } catch {
          }
        if (t = tr(e, a, o, l), t !== null)
          return Ge(t, e, l), Rp(t, a, l), !0;
      }
      return !1;
    }
    function Sr(e, a, t, l) {
      if (l = {
        lane: 2,
        revertLane: Dr(),
        gesture: null,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Us(e)) {
        if (a) throw Error(S(479));
      } else
        a = tr(
          e,
          t,
          l,
          2
        ), a !== null && Ge(a, e, 2);
    }
    function Us(e) {
      var a = e.alternate;
      return e === q || a !== null && a === q;
    }
    function Dp(e, a) {
      Ml = rs = !0;
      var t = e.pending;
      t === null ? a.next = a : (a.next = t.next, t.next = a), e.pending = a;
    }
    function Rp(e, a, t) {
      if ((t & 4194048) !== 0) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, Lc(e, t);
      }
    }
    var Po = {
      readContext: Te,
      use: Es,
      useCallback: fe,
      useContext: fe,
      useEffect: fe,
      useImperativeHandle: fe,
      useLayoutEffect: fe,
      useInsertionEffect: fe,
      useMemo: fe,
      useReducer: fe,
      useRef: fe,
      useState: fe,
      useDebugValue: fe,
      useDeferredValue: fe,
      useTransition: fe,
      useSyncExternalStore: fe,
      useId: fe,
      useHostTransitionStatus: fe,
      useFormState: fe,
      useActionState: fe,
      useOptimistic: fe,
      useMemoCache: fe,
      useCacheRefresh: fe
    };
    Po.useEffectEvent = fe;
    var Op = {
      readContext: Te,
      use: Es,
      useCallback: function(e, a) {
        return ze().memoizedState = [
          e,
          a === void 0 ? null : a
        ], e;
      },
      useContext: Te,
      useEffect: gn,
      useImperativeHandle: function(e, a, t) {
        t = t != null ? t.concat([e]) : null, _u(
          4194308,
          4,
          wp.bind(null, a, e),
          t
        );
      },
      useLayoutEffect: function(e, a) {
        return _u(4194308, 4, e, a);
      },
      useInsertionEffect: function(e, a) {
        _u(4, 2, e, a);
      },
      useMemo: function(e, a) {
        var t = ze();
        a = a === void 0 ? null : a;
        var l = e();
        if (Vt) {
          it(!0);
          try {
            e();
          } finally {
            it(!1);
          }
        }
        return t.memoizedState = [l, a], l;
      },
      useReducer: function(e, a, t) {
        var l = ze();
        if (t !== void 0) {
          var o = t(a);
          if (Vt) {
            it(!0);
            try {
              t(a);
            } finally {
              it(!1);
            }
          }
        } else o = a;
        return l.memoizedState = l.baseState = o, e = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: o
        }, l.queue = e, e = e.dispatch = Q0.bind(
          null,
          q,
          e
        ), [l.memoizedState, e];
      },
      useRef: function(e) {
        var a = ze();
        return e = { current: e }, a.memoizedState = e;
      },
      useState: function(e) {
        e = wi(e);
        var a = e.queue, t = Bp.bind(null, q, a);
        return a.dispatch = t, [e.memoizedState, t];
      },
      useDebugValue: xr,
      useDeferredValue: function(e, a) {
        var t = ze();
        return wr(t, e, a);
      },
      useTransition: function() {
        var e = wi(!1);
        return e = Ip.bind(
          null,
          q,
          e.queue,
          !0,
          !1
        ), ze().memoizedState = e, [!1, e];
      },
      useSyncExternalStore: function(e, a, t) {
        var l = q, o = ze();
        if (_) {
          if (t === void 0)
            throw Error(S(407));
          t = t();
        } else {
          if (t = a(), J === null)
            throw Error(S(349));
          (G & 127) !== 0 || sp(l, a, t);
        }
        o.memoizedState = t;
        var u = { value: t, getSnapshot: a };
        return o.queue = u, gn(ip.bind(null, l, u, e), [
          e
        ]), l.flags |= 2048, Hl(
          9,
          { destroy: void 0 },
          fp.bind(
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
        var e = ze(), a = J.identifierPrefix;
        if (_) {
          var t = Sa, l = ba;
          t = (l & ~(1 << 32 - Qe(l) - 1)).toString(32) + t, a = "_" + a + "R_" + t, t = ds++, 0 < t && (a += "H" + t.toString(32)), a += "_";
        } else
          t = X0++, a = "_" + a + "r_" + t.toString(32) + "_";
        return e.memoizedState = a;
      },
      useHostTransitionStatus: br,
      useFormState: pn,
      useActionState: pn,
      useOptimistic: function(e) {
        var a = ze();
        a.memoizedState = a.baseState = e;
        var t = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null
        };
        return a.queue = t, a = Sr.bind(
          null,
          q,
          !0,
          t
        ), t.dispatch = a, [e, a];
      },
      useMemoCache: gr,
      useCacheRefresh: function() {
        return ze().memoizedState = Z0.bind(
          null,
          q
        );
      },
      useEffectEvent: function(e) {
        var a = ze(), t = { impl: e };
        return a.memoizedState = t, function() {
          if ((V & 2) !== 0)
            throw Error(S(440));
          return t.impl.apply(void 0, arguments);
        };
      }
    }, Cr = {
      readContext: Te,
      use: Es,
      useCallback: Sp,
      useContext: Te,
      useEffect: yr,
      useImperativeHandle: bp,
      useInsertionEffect: yp,
      useLayoutEffect: xp,
      useMemo: Cp,
      useReducer: Gu,
      useRef: gp,
      useState: function() {
        return Gu(Ya);
      },
      useDebugValue: xr,
      useDeferredValue: function(e, a) {
        var t = ne();
        return vp(
          t,
          Q.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = Gu(Ya)[0], a = ne().memoizedState;
        return [
          typeof e == "boolean" ? e : $o(e),
          a
        ];
      },
      useSyncExternalStore: up,
      useId: Mp,
      useHostTransitionStatus: br,
      useFormState: mn,
      useActionState: mn,
      useOptimistic: function(e, a) {
        var t = ne();
        return np(t, Q, e, a);
      },
      useMemoCache: gr,
      useCacheRefresh: Tp
    };
    Cr.useEffectEvent = Lp;
    var Ep = {
      readContext: Te,
      use: Es,
      useCallback: Sp,
      useContext: Te,
      useEffect: yr,
      useImperativeHandle: bp,
      useInsertionEffect: yp,
      useLayoutEffect: xp,
      useMemo: Cp,
      useReducer: Bf,
      useRef: gp,
      useState: function() {
        return Bf(Ya);
      },
      useDebugValue: xr,
      useDeferredValue: function(e, a) {
        var t = ne();
        return Q === null ? wr(t, e, a) : vp(
          t,
          Q.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = Bf(Ya)[0], a = ne().memoizedState;
        return [
          typeof e == "boolean" ? e : $o(e),
          a
        ];
      },
      useSyncExternalStore: up,
      useId: Mp,
      useHostTransitionStatus: br,
      useFormState: hn,
      useActionState: hn,
      useOptimistic: function(e, a) {
        var t = ne();
        return Q !== null ? np(t, Q, e, a) : (t.baseState = e, [e, t.queue.dispatch]);
      },
      useMemoCache: gr,
      useCacheRefresh: Tp
    };
    Ep.useEffectEvent = Lp;
    function Df(e, a, t, l) {
      a = e.memoizedState, t = t(l, a), t = t == null ? a : le({}, a, t), e.memoizedState = t, e.lanes === 0 && (e.updateQueue.baseState = t);
    }
    var Ci = {
      enqueueSetState: function(e, a, t) {
        e = e._reactInternals;
        var l = Je(), o = ht(l);
        o.payload = a, t != null && (o.callback = t), a = gt(e, o, l), a !== null && (Ge(a, e, l), Co(a, e, l));
      },
      enqueueReplaceState: function(e, a, t) {
        e = e._reactInternals;
        var l = Je(), o = ht(l);
        o.tag = 1, o.payload = a, t != null && (o.callback = t), a = gt(e, o, l), a !== null && (Ge(a, e, l), Co(a, e, l));
      },
      enqueueForceUpdate: function(e, a) {
        e = e._reactInternals;
        var t = Je(), l = ht(t);
        l.tag = 2, a != null && (l.callback = a), a = gt(e, l, t), a !== null && (Ge(a, e, t), Co(a, e, t));
      }
    };
    function Ln(e, a, t, l, o, u, s) {
      return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, s) : a.prototype && a.prototype.isPureReactComponent ? !Ho(t, l) || !Ho(o, u) : !0;
    }
    function yn(e, a, t, l) {
      e = a.state, typeof a.componentWillReceiveProps == "function" && a.componentWillReceiveProps(t, l), typeof a.UNSAFE_componentWillReceiveProps == "function" && a.UNSAFE_componentWillReceiveProps(t, l), a.state !== e && Ci.enqueueReplaceState(a, a.state, null);
    }
    function Wt(e, a) {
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
    function Hp(e) {
      ts(e);
    }
    function Up(e) {
      console.error(e);
    }
    function zp(e) {
      ts(e);
    }
    function ns(e, a) {
      try {
        var t = e.onUncaughtError;
        t(a.value, { componentStack: a.stack });
      } catch (l) {
        setTimeout(function() {
          throw l;
        });
      }
    }
    function xn(e, a, t) {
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
    function vi(e, a, t) {
      return t = ht(t), t.tag = 3, t.payload = { element: null }, t.callback = function() {
        ns(e, a);
      }, t;
    }
    function qp(e) {
      return e = ht(e), e.tag = 3, e;
    }
    function Np(e, a, t, l) {
      var o = t.type.getDerivedStateFromError;
      if (typeof o == "function") {
        var u = l.value;
        e.payload = function() {
          return o(u);
        }, e.callback = function() {
          xn(a, t, l);
        };
      }
      var s = t.stateNode;
      s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
        xn(a, t, l), typeof o != "function" && (Lt === null ? Lt = /* @__PURE__ */ new Set([this]) : Lt.add(this));
        var f = l.stack;
        this.componentDidCatch(l.value, {
          componentStack: f !== null ? f : ""
        });
      });
    }
    function J0(e, a, t, l, o) {
      if (t.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
        if (a = t.alternate, a !== null && _l(
          a,
          t,
          o,
          !0
        ), t = ea.current, t !== null) {
          switch (t.tag) {
            case 31:
            case 13:
              return da === null ? gs() : t.alternate === null && ie === 0 && (ie = 3), t.flags &= -257, t.flags |= 65536, t.lanes = o, l === ss ? t.flags |= 16384 : (a = t.updateQueue, a === null ? t.updateQueue = /* @__PURE__ */ new Set([l]) : a.add(l), Gf(e, l, o)), !1;
            case 22:
              return t.flags |= 65536, l === ss ? t.flags |= 16384 : (a = t.updateQueue, a === null ? (a = {
                transitions: null,
                markerInstances: null,
                retryQueue: /* @__PURE__ */ new Set([l])
              }, t.updateQueue = a) : (t = a.retryQueue, t === null ? a.retryQueue = /* @__PURE__ */ new Set([l]) : t.add(l)), Gf(e, l, o)), !1;
          }
          throw Error(S(435, t.tag));
        }
        return Gf(e, l, o), gs(), !1;
      }
      if (_)
        return a = ea.current, a !== null ? ((a.flags & 65536) === 0 && (a.flags |= 256), a.flags |= 65536, a.lanes = o, l !== ni && (e = Error(S(422), { cause: l }), zo(ia(e, t)))) : (l !== ni && (a = Error(S(423), {
          cause: l
        }), zo(
          ia(a, t)
        )), e = e.current.alternate, e.flags |= 65536, o &= -o, e.lanes |= o, l = ia(l, t), o = vi(
          e.stateNode,
          l,
          o
        ), Tf(e, o), ie !== 4 && (ie = 2)), !1;
      var u = Error(S(520), { cause: l });
      if (u = ia(u, t), To === null ? To = [u] : To.push(u), ie !== 4 && (ie = 2), a === null) return !0;
      l = ia(l, t), t = a;
      do {
        switch (t.tag) {
          case 3:
            return t.flags |= 65536, e = o & -o, t.lanes |= e, e = vi(t.stateNode, l, e), Tf(t, e), !1;
          case 1:
            if (a = t.type, u = t.stateNode, (t.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Lt === null || !Lt.has(u))))
              return t.flags |= 65536, o &= -o, t.lanes |= o, o = qp(o), Np(
                o,
                e,
                t,
                l
              ), Tf(t, o), !1;
        }
        t = t.return;
      } while (t !== null);
      return !1;
    }
    var vr = Error(S(461)), ge = !1;
    function ke(e, a, t, l) {
      a.child = e === null ? $c(a, null, t, l) : Xt(
        a,
        e.child,
        t,
        l
      );
    }
    function wn(e, a, t, l, o) {
      t = t.render;
      var u = a.ref;
      if ("ref" in l) {
        var s = {};
        for (var f in l)
          f !== "ref" && (s[f] = l[f]);
      } else s = l;
      return _t(a), l = cr(
        e,
        a,
        t,
        s,
        u,
        o
      ), f = pr(), e !== null && !ge ? (mr(e, a, o), ja(e, a, o)) : (_ && f && or(a), a.flags |= 1, ke(e, a, l, o), a.child);
    }
    function bn(e, a, t, l, o) {
      if (e === null) {
        var u = t.type;
        return typeof u == "function" && !lr(u) && u.defaultProps === void 0 && t.compare === null ? (a.tag = 15, a.type = u, Pp(
          e,
          a,
          u,
          l,
          o
        )) : (e = Pu(
          t.type,
          null,
          l,
          a,
          a.mode,
          o
        ), e.ref = a.ref, e.return = a, a.child = e);
      }
      if (u = e.child, !Ir(e, o)) {
        var s = u.memoizedProps;
        if (t = t.compare, t = t !== null ? t : Ho, t(s, l) && e.ref === a.ref)
          return ja(e, a, o);
      }
      return a.flags |= 1, e = _a(u, l), e.ref = a.ref, e.return = a, a.child = e;
    }
    function Pp(e, a, t, l, o) {
      if (e !== null) {
        var u = e.memoizedProps;
        if (Ho(u, l) && e.ref === a.ref)
          if (ge = !1, a.pendingProps = l = u, Ir(e, o))
            (e.flags & 131072) !== 0 && (ge = !0);
          else
            return a.lanes = e.lanes, ja(e, a, o);
      }
      return Ii(
        e,
        a,
        t,
        l,
        o
      );
    }
    function Fp(e, a, t, l) {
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
          return Sn(
            e,
            a,
            u,
            t,
            l
          );
        }
        if ((t & 536870912) !== 0)
          a.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Fu(
            a,
            u !== null ? u.cachePool : null
          ), u !== null ? dn(a, u) : yi(), tp(a);
        else
          return l = a.lanes = 536870912, Sn(
            e,
            a,
            u !== null ? u.baseLanes | t : t,
            t,
            l
          );
      } else
        u !== null ? (Fu(a, u.cachePool), dn(a, u), st(a), a.memoizedState = null) : (e !== null && Fu(a, null), yi(), st(a));
      return ke(e, a, o, t), a.child;
    }
    function Lo(e, a) {
      return e !== null && e.tag === 22 || a.stateNode !== null || (a.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), a.sibling;
    }
    function Sn(e, a, t, l, o) {
      var u = fr();
      return u = u === null ? null : { parent: he._currentValue, pool: u }, a.memoizedState = {
        baseLanes: t,
        cachePool: u
      }, e !== null && Fu(a, null), yi(), tp(a), e !== null && _l(e, a, l, !0), a.childLanes = o, null;
    }
    function Xu(e, a) {
      return a = cs(
        { mode: a.mode, children: a.children },
        e.mode
      ), a.ref = e.ref, e.child = a, a.return = e, a;
    }
    function Cn(e, a, t) {
      return Xt(a, e.child, null, t), e = Xu(a, a.pendingProps), e.flags |= 2, We(a), a.memoizedState = null, e;
    }
    function $0(e, a, t) {
      var l = a.pendingProps, o = (a.flags & 128) !== 0;
      if (a.flags &= -129, e === null) {
        if (_) {
          if (l.mode === "hidden")
            return e = Xu(a, l), a.lanes = 536870912, Lo(null, e);
          if (xi(a), (e = te) ? (e = Om(
            e,
            ra
          ), e = e !== null && e.data === "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: St !== null ? { id: ba, overflow: Sa } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = Wc(e), t.return = a, a.child = t, Me = a, te = null)) : e = null, e === null) throw Ct(a);
          return a.lanes = 536870912, null;
        }
        return Xu(a, l);
      }
      var u = e.memoizedState;
      if (u !== null) {
        var s = u.dehydrated;
        if (xi(a), o)
          if (a.flags & 256)
            a.flags &= -257, a = Cn(
              e,
              a,
              t
            );
          else if (a.memoizedState !== null)
            a.child = e.child, a.flags |= 128, a = null;
          else throw Error(S(558));
        else if (ge || _l(e, a, t, !1), o = (t & e.childLanes) !== 0, ge || o) {
          if (l = J, l !== null && (s = yc(l, t), s !== 0 && s !== u.retryLane))
            throw u.retryLane = s, Zt(e, s), Ge(l, e, s), vr;
          gs(), a = Cn(
            e,
            a,
            t
          );
        } else
          e = u.treeContext, te = na(s.nextSibling), Me = a, _ = !0, mt = null, ra = !1, e !== null && Yc(a, e), a = Xu(a, l), a.flags |= 4096;
        return a;
      }
      return e = _a(e.child, {
        mode: l.mode,
        children: l.children
      }), e.ref = a.ref, a.child = e, e.return = a, e;
    }
    function Vu(e, a) {
      var t = a.ref;
      if (t === null)
        e !== null && e.ref !== null && (a.flags |= 4194816);
      else {
        if (typeof t != "function" && typeof t != "object")
          throw Error(S(284));
        (e === null || e.ref !== t) && (a.flags |= 4194816);
      }
    }
    function Ii(e, a, t, l, o) {
      return _t(a), t = cr(
        e,
        a,
        t,
        l,
        void 0,
        o
      ), l = pr(), e !== null && !ge ? (mr(e, a, o), ja(e, a, o)) : (_ && l && or(a), a.flags |= 1, ke(e, a, t, o), a.child);
    }
    function vn(e, a, t, l, o, u) {
      return _t(a), a.updateQueue = null, t = op(
        a,
        l,
        t,
        o
      ), lp(e), l = pr(), e !== null && !ge ? (mr(e, a, u), ja(e, a, u)) : (_ && l && or(a), a.flags |= 1, ke(e, a, t, u), a.child);
    }
    function In(e, a, t, l, o) {
      if (_t(a), a.stateNode === null) {
        var u = xl, s = t.contextType;
        typeof s == "object" && s !== null && (u = Te(s)), u = new t(l, u), a.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Ci, a.stateNode = u, u._reactInternals = a, u = a.stateNode, u.props = l, u.state = a.memoizedState, u.refs = {}, rr(a), s = t.contextType, u.context = typeof s == "object" && s !== null ? Te(s) : xl, u.state = a.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (Df(
          a,
          t,
          s,
          l
        ), u.state = a.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (s = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), s !== u.state && Ci.enqueueReplaceState(u, u.state, null), Io(a, l, u, o), vo(), u.state = a.memoizedState), typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !0;
      } else if (e === null) {
        u = a.stateNode;
        var f = a.memoizedProps, i = Wt(t, f);
        u.props = i;
        var r = u.context, g = t.contextType;
        s = xl, typeof g == "object" && g !== null && (s = Te(g));
        var L = t.getDerivedStateFromProps;
        g = typeof L == "function" || typeof u.getSnapshotBeforeUpdate == "function", f = a.pendingProps !== f, g || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f || r !== s) && yn(
          a,
          u,
          l,
          s
        ), lt = !1;
        var c = a.memoizedState;
        u.state = c, Io(a, l, u, o), vo(), r = a.memoizedState, f || c !== r || lt ? (typeof L == "function" && (Df(
          a,
          t,
          L,
          l
        ), r = a.memoizedState), (i = lt || Ln(
          a,
          t,
          i,
          l,
          c,
          r,
          s
        )) ? (g || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (a.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), a.memoizedProps = l, a.memoizedState = r), u.props = l, u.state = r, u.context = s, l = i) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !1);
      } else {
        u = a.stateNode, gi(e, a), s = a.memoizedProps, g = Wt(t, s), u.props = g, L = a.pendingProps, c = u.context, r = t.contextType, i = xl, typeof r == "object" && r !== null && (i = Te(r)), f = t.getDerivedStateFromProps, (r = typeof f == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s !== L || c !== i) && yn(
          a,
          u,
          l,
          i
        ), lt = !1, c = a.memoizedState, u.state = c, Io(a, l, u, o), vo();
        var m = a.memoizedState;
        s !== L || c !== m || lt || e !== null && e.dependencies !== null && us(e.dependencies) ? (typeof f == "function" && (Df(
          a,
          t,
          f,
          l
        ), m = a.memoizedState), (g = lt || Ln(
          a,
          t,
          g,
          l,
          c,
          m,
          i
        ) || e !== null && e.dependencies !== null && us(e.dependencies)) ? (r || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, m, i), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
          l,
          m,
          i
        )), typeof u.componentDidUpdate == "function" && (a.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (a.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && c === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && c === e.memoizedState || (a.flags |= 1024), a.memoizedProps = l, a.memoizedState = m), u.props = l, u.state = m, u.context = i, l = g) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && c === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && c === e.memoizedState || (a.flags |= 1024), l = !1);
      }
      return u = l, Vu(e, a), l = (a.flags & 128) !== 0, u || l ? (u = a.stateNode, t = l && typeof t.getDerivedStateFromError != "function" ? null : u.render(), a.flags |= 1, e !== null && l ? (a.child = Xt(
        a,
        e.child,
        null,
        o
      ), a.child = Xt(
        a,
        null,
        t,
        o
      )) : ke(e, a, t, o), a.memoizedState = u.state, e = a.child) : e = ja(
        e,
        a,
        o
      ), e;
    }
    function kn(e, a, t, l) {
      return Gt(), a.flags |= 256, ke(e, a, t, l), a.child;
    }
    var Rf = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    };
    function Of(e) {
      return { baseLanes: e, cachePool: Zc() };
    }
    function Ef(e, a, t) {
      return e = e !== null ? e.childLanes & ~t : 0, a && (e |= Ye), e;
    }
    function Gp(e, a, t) {
      var l = a.pendingProps, o = !1, u = (a.flags & 128) !== 0, s;
      if ((s = u) || (s = e !== null && e.memoizedState === null ? !1 : (de.current & 2) !== 0), s && (o = !0, a.flags &= -129), s = (a.flags & 32) !== 0, a.flags &= -33, e === null) {
        if (_) {
          if (o ? ut(a) : st(a), (e = te) ? (e = Om(
            e,
            ra
          ), e = e !== null && e.data !== "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: St !== null ? { id: ba, overflow: Sa } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = Wc(e), t.return = a, a.child = t, Me = a, te = null)) : e = null, e === null) throw Ct(a);
          return Ni(e) ? a.lanes = 32 : a.lanes = 536870912, null;
        }
        var f = l.children;
        return l = l.fallback, o ? (st(a), o = a.mode, f = cs(
          { mode: "hidden", children: f },
          o
        ), l = qt(
          l,
          o,
          t,
          null
        ), f.return = a, l.return = a, f.sibling = l, a.child = f, l = a.child, l.memoizedState = Of(t), l.childLanes = Ef(
          e,
          s,
          t
        ), a.memoizedState = Rf, Lo(null, l)) : (ut(a), ki(a, f));
      }
      var i = e.memoizedState;
      if (i !== null && (f = i.dehydrated, f !== null)) {
        if (u)
          a.flags & 256 ? (ut(a), a.flags &= -257, a = Hf(
            e,
            a,
            t
          )) : a.memoizedState !== null ? (st(a), a.child = e.child, a.flags |= 128, a = null) : (st(a), f = l.fallback, o = a.mode, l = cs(
            { mode: "visible", children: l.children },
            o
          ), f = qt(
            f,
            o,
            t,
            null
          ), f.flags |= 2, l.return = a, f.return = a, l.sibling = f, a.child = l, Xt(
            a,
            e.child,
            null,
            t
          ), l = a.child, l.memoizedState = Of(t), l.childLanes = Ef(
            e,
            s,
            t
          ), a.memoizedState = Rf, a = Lo(null, l));
        else if (ut(a), Ni(f)) {
          if (s = f.nextSibling && f.nextSibling.dataset, s) var r = s.dgst;
          s = r, l = Error(S(419)), l.stack = "", l.digest = s, zo({ value: l, source: null, stack: null }), a = Hf(
            e,
            a,
            t
          );
        } else if (ge || _l(e, a, t, !1), s = (t & e.childLanes) !== 0, ge || s) {
          if (s = J, s !== null && (l = yc(s, t), l !== 0 && l !== i.retryLane))
            throw i.retryLane = l, Zt(e, l), Ge(s, e, l), vr;
          qi(f) || gs(), a = Hf(
            e,
            a,
            t
          );
        } else
          qi(f) ? (a.flags |= 192, a.child = e.child, a = null) : (e = i.treeContext, te = na(
            f.nextSibling
          ), Me = a, _ = !0, mt = null, ra = !1, e !== null && Yc(a, e), a = ki(
            a,
            l.children
          ), a.flags |= 4096);
        return a;
      }
      return o ? (st(a), f = l.fallback, o = a.mode, i = e.child, r = i.sibling, l = _a(i, {
        mode: "hidden",
        children: l.children
      }), l.subtreeFlags = i.subtreeFlags & 65011712, r !== null ? f = _a(
        r,
        f
      ) : (f = qt(
        f,
        o,
        t,
        null
      ), f.flags |= 2), f.return = a, l.return = a, l.sibling = f, a.child = l, Lo(null, l), l = a.child, f = e.child.memoizedState, f === null ? f = Of(t) : (o = f.cachePool, o !== null ? (i = he._currentValue, o = o.parent !== i ? { parent: i, pool: i } : o) : o = Zc(), f = {
        baseLanes: f.baseLanes | t,
        cachePool: o
      }), l.memoizedState = f, l.childLanes = Ef(
        e,
        s,
        t
      ), a.memoizedState = Rf, Lo(e.child, l)) : (ut(a), t = e.child, e = t.sibling, t = _a(t, {
        mode: "visible",
        children: l.children
      }), t.return = a, t.sibling = null, e !== null && (s = a.deletions, s === null ? (a.deletions = [e], a.flags |= 16) : s.push(e)), a.child = t, a.memoizedState = null, t);
    }
    function ki(e, a) {
      return a = cs(
        { mode: "visible", children: a },
        e.mode
      ), a.return = e, e.child = a;
    }
    function cs(e, a) {
      return e = Ke(22, e, null, a), e.lanes = 0, e;
    }
    function Hf(e, a, t) {
      return Xt(a, e.child, null, t), e = ki(
        a,
        a.pendingProps.children
      ), e.flags |= 2, a.memoizedState = null, e;
    }
    function An(e, a, t) {
      e.lanes |= a;
      var l = e.alternate;
      l !== null && (l.lanes |= a), pi(e.return, a, t);
    }
    function Uf(e, a, t, l, o, u) {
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
    function _p(e, a, t) {
      var l = a.pendingProps, o = l.revealOrder, u = l.tail;
      l = l.children;
      var s = de.current, f = (s & 2) !== 0;
      if (f ? (s = s & 1 | 2, a.flags |= 128) : s &= 1, $(de, s), ke(e, a, l, t), l = _ ? Uo : 0, !f && e !== null && (e.flags & 128) !== 0)
        e: for (e = a.child; e !== null; ) {
          if (e.tag === 13)
            e.memoizedState !== null && An(e, t, a);
          else if (e.tag === 19)
            An(e, t, a);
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
            e = t.alternate, e !== null && is(e) === null && (o = t), t = t.sibling;
          t = o, t === null ? (o = a.child, a.child = null) : (o = t.sibling, t.sibling = null), Uf(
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
            if (e = o.alternate, e !== null && is(e) === null) {
              a.child = o;
              break;
            }
            e = o.sibling, o.sibling = t, t = o, o = e;
          }
          Uf(
            a,
            !0,
            t,
            null,
            u,
            l
          );
          break;
        case "together":
          Uf(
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
    function ja(e, a, t) {
      if (e !== null && (a.dependencies = e.dependencies), It |= a.lanes, (t & a.childLanes) === 0)
        if (e !== null) {
          if (_l(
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
        for (e = a.child, t = _a(e, e.pendingProps), a.child = t, t.return = a; e.sibling !== null; )
          e = e.sibling, t = t.sibling = _a(e, e.pendingProps), t.return = a;
        t.sibling = null;
      }
      return a.child;
    }
    function Ir(e, a) {
      return (e.lanes & a) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && us(e)));
    }
    function eg(e, a, t) {
      switch (a.tag) {
        case 3:
          Ju(a, a.stateNode.containerInfo), ot(a, he, e.memoizedState.cache), Gt();
          break;
        case 27:
        case 5:
          ei(a);
          break;
        case 4:
          Ju(a, a.stateNode.containerInfo);
          break;
        case 10:
          ot(
            a,
            a.type,
            a.memoizedProps.value
          );
          break;
        case 31:
          if (a.memoizedState !== null)
            return a.flags |= 128, xi(a), null;
          break;
        case 13:
          var l = a.memoizedState;
          if (l !== null)
            return l.dehydrated !== null ? (ut(a), a.flags |= 128, null) : (t & a.child.childLanes) !== 0 ? Gp(e, a, t) : (ut(a), e = ja(
              e,
              a,
              t
            ), e !== null ? e.sibling : null);
          ut(a);
          break;
        case 19:
          var o = (e.flags & 128) !== 0;
          if (l = (t & a.childLanes) !== 0, l || (_l(
            e,
            a,
            t,
            !1
          ), l = (t & a.childLanes) !== 0), o) {
            if (l)
              return _p(
                e,
                a,
                t
              );
            a.flags |= 128;
          }
          if (o = a.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), $(de, de.current), l) break;
          return null;
        case 22:
          return a.lanes = 0, Fp(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          ot(a, he, e.memoizedState.cache);
      }
      return ja(e, a, t);
    }
    function Xp(e, a, t) {
      if (e !== null)
        if (e.memoizedProps !== a.pendingProps)
          ge = !0;
        else {
          if (!Ir(e, t) && (a.flags & 128) === 0)
            return ge = !1, eg(
              e,
              a,
              t
            );
          ge = (e.flags & 131072) !== 0;
        }
      else
        ge = !1, _ && (a.flags & 1048576) !== 0 && Kc(a, Uo, a.index);
      switch (a.lanes = 0, a.tag) {
        case 16:
          e: {
            var l = a.pendingProps;
            if (e = Ht(a.elementType), a.type = e, typeof e == "function")
              lr(e) ? (l = Wt(e, l), a.tag = 1, a = In(
                null,
                a,
                e,
                l,
                t
              )) : (a.tag = 0, a = Ii(
                null,
                a,
                e,
                l,
                t
              ));
            else {
              if (e != null) {
                var o = e.$$typeof;
                if (o === _i) {
                  a.tag = 11, a = wn(
                    null,
                    a,
                    e,
                    l,
                    t
                  );
                  break e;
                } else if (o === Xi) {
                  a.tag = 14, a = bn(
                    null,
                    a,
                    e,
                    l,
                    t
                  );
                  break e;
                }
              }
              throw a = Jf(e) || e, Error(S(306, a, ""));
            }
          }
          return a;
        case 0:
          return Ii(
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
          ), In(
            e,
            a,
            l,
            o,
            t
          );
        case 3:
          e: {
            if (Ju(
              a,
              a.stateNode.containerInfo
            ), e === null) throw Error(S(387));
            l = a.pendingProps;
            var u = a.memoizedState;
            o = u.element, gi(e, a), Io(a, l, null, t);
            var s = a.memoizedState;
            if (l = s.cache, ot(a, he, l), l !== u.cache && mi(
              a,
              [he],
              t,
              !0
            ), vo(), l = s.element, u.isDehydrated)
              if (u = {
                element: l,
                isDehydrated: !1,
                cache: s.cache
              }, a.updateQueue.baseState = u, a.memoizedState = u, a.flags & 256) {
                a = kn(
                  e,
                  a,
                  l,
                  t
                );
                break e;
              } else if (l !== o) {
                o = ia(
                  Error(S(424)),
                  a
                ), zo(o), a = kn(
                  e,
                  a,
                  l,
                  t
                );
                break e;
              } else
                for (e = a.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, te = na(e.firstChild), Me = a, _ = !0, mt = null, ra = !0, t = $c(
                  a,
                  null,
                  l,
                  t
                ), a.child = t; t; )
                  t.flags = t.flags & -3 | 4096, t = t.sibling;
            else {
              if (Gt(), l === o) {
                a = ja(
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
          return Vu(e, a), e === null ? (t = jn(
            a.type,
            null,
            a.pendingProps,
            null
          )) ? a.memoizedState = t : _ || (t = a.type, e = a.pendingProps, l = ws(
            pt.current
          ).createElement(t), l[Ae] = a, l[_e] = e, Be(l, t, e), Ce(l), a.stateNode = l) : a.memoizedState = jn(
            a.type,
            e.memoizedProps,
            a.pendingProps,
            e.memoizedState
          ), null;
        case 27:
          return ei(a), e === null && _ && (l = a.stateNode = Em(
            a.type,
            a.pendingProps,
            pt.current
          ), Me = a, ra = !0, o = te, At(a.type) ? (Pi = o, te = na(l.firstChild)) : te = o), ke(
            e,
            a,
            a.pendingProps.children,
            t
          ), Vu(e, a), e === null && (a.flags |= 4194304), a.child;
        case 5:
          return e === null && _ && ((o = l = te) && (l = Mg(
            l,
            a.type,
            a.pendingProps,
            ra
          ), l !== null ? (a.stateNode = l, Me = a, te = na(l.firstChild), ra = !1, o = !0) : o = !1), o || Ct(a)), ei(a), o = a.type, u = a.pendingProps, s = e !== null ? e.memoizedProps : null, l = u.children, Ui(o, u) ? l = null : s !== null && Ui(o, s) && (a.flags |= 32), a.memoizedState !== null && (o = cr(
            e,
            a,
            V0,
            null,
            null,
            t
          ), _o._currentValue = o), Vu(e, a), ke(e, a, l, t), a.child;
        case 6:
          return e === null && _ && ((e = t = te) && (t = Tg(
            t,
            a.pendingProps,
            ra
          ), t !== null ? (a.stateNode = t, Me = a, te = null, e = !0) : e = !1), e || Ct(a)), null;
        case 13:
          return Gp(e, a, t);
        case 4:
          return Ju(
            a,
            a.stateNode.containerInfo
          ), l = a.pendingProps, e === null ? a.child = Xt(
            a,
            null,
            l,
            t
          ) : ke(e, a, l, t), a.child;
        case 11:
          return wn(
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
          return l = a.pendingProps, ot(a, a.type, l.value), ke(e, a, l.children, t), a.child;
        case 9:
          return o = a.type._context, l = a.pendingProps.children, _t(a), o = Te(o), l = l(o), a.flags |= 1, ke(e, a, l, t), a.child;
        case 14:
          return bn(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 15:
          return Pp(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 19:
          return _p(e, a, t);
        case 31:
          return $0(e, a, t);
        case 22:
          return Fp(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          return _t(a), l = Te(he), e === null ? (o = fr(), o === null && (o = J, u = sr(), o.pooledCache = u, u.refCount++, u !== null && (o.pooledCacheLanes |= t), o = u), a.memoizedState = { parent: l, cache: o }, rr(a), ot(a, he, o)) : ((e.lanes & t) !== 0 && (gi(e, a), Io(a, null, null, t), vo()), o = e.memoizedState, u = a.memoizedState, o.parent !== l ? (o = { parent: l, cache: l }, a.memoizedState = o, a.lanes === 0 && (a.memoizedState = a.updateQueue.baseState = o), ot(a, he, l)) : (l = u.cache, ot(a, he, l), l !== o.cache && mi(
            a,
            [he],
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
    function Ea(e) {
      e.flags |= 4;
    }
    function zf(e, a, t, l, o) {
      if ((a = (e.mode & 32) !== 0) && (a = !1), a) {
        if (e.flags |= 16777216, (o & 335544128) === o)
          if (e.stateNode.complete) e.flags |= 8192;
          else if (mm()) e.flags |= 8192;
          else
            throw Pt = ss, ir;
      } else e.flags &= -16777217;
    }
    function Mn(e, a) {
      if (a.type !== "stylesheet" || (a.state.loading & 4) !== 0)
        e.flags &= -16777217;
      else if (e.flags |= 16777216, !zm(a))
        if (mm()) e.flags |= 8192;
        else
          throw Pt = ss, ir;
    }
    function Tu(e, a) {
      a !== null && (e.flags |= 4), e.flags & 16384 && (a = e.tag !== 22 ? hc() : 536870912, e.lanes |= a, Ul |= a);
    }
    function ro(e, a) {
      if (!_)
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
    function ag(e, a, t) {
      var l = a.pendingProps;
      switch (ur(a), a.tag) {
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
          return t = a.stateNode, l = null, e !== null && (l = e.memoizedState.cache), a.memoizedState.cache !== l && (a.flags |= 2048), Xa(he), Bl(), t.pendingContext && (t.context = t.pendingContext, t.pendingContext = null), (e === null || e.child === null) && (fl(a) ? Ea(a) : e === null || e.memoizedState.isDehydrated && (a.flags & 256) === 0 || (a.flags |= 1024, Mf())), ae(a), null;
        case 26:
          var o = a.type, u = a.memoizedState;
          return e === null ? (Ea(a), u !== null ? (ae(a), Mn(a, u)) : (ae(a), zf(
            a,
            o,
            null,
            l,
            t
          ))) : u ? u !== e.memoizedState ? (Ea(a), ae(a), Mn(a, u)) : (ae(a), a.flags &= -16777217) : (e = e.memoizedProps, e !== l && Ea(a), ae(a), zf(
            a,
            o,
            e,
            l,
            t
          )), null;
        case 27:
          if ($u(a), t = pt.current, o = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && Ea(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(S(166));
              return ae(a), null;
            }
            e = va.current, fl(a) ? tn(a, e) : (e = Em(o, l, t), a.stateNode = e, Ea(a));
          }
          return ae(a), null;
        case 5:
          if ($u(a), o = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && Ea(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(S(166));
              return ae(a), null;
            }
            if (u = va.current, fl(a))
              tn(a, u);
            else {
              var s = ws(
                pt.current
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
              l && Ea(a);
            }
          }
          return ae(a), zf(
            a,
            a.type,
            e === null ? null : e.memoizedProps,
            a.pendingProps,
            t
          ), null;
        case 6:
          if (e && a.stateNode != null)
            e.memoizedProps !== l && Ea(a);
          else {
            if (typeof l != "string" && a.stateNode === null)
              throw Error(S(166));
            if (e = pt.current, fl(a)) {
              if (e = a.stateNode, t = a.memoizedProps, l = null, o = Me, o !== null)
                switch (o.tag) {
                  case 27:
                  case 5:
                    l = o.memoizedProps;
                }
              e[Ae] = a, e = !!(e.nodeValue === t || l !== null && l.suppressHydrationWarning === !0 || Bm(e.nodeValue, t)), e || Ct(a, !0);
            } else
              e = ws(e).createTextNode(
                l
              ), e[Ae] = a, a.stateNode = e;
          }
          return ae(a), null;
        case 31:
          if (t = a.memoizedState, e === null || e.memoizedState !== null) {
            if (l = fl(a), t !== null) {
              if (e === null) {
                if (!l) throw Error(S(318));
                if (e = a.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(S(557));
                e[Ae] = a;
              } else
                Gt(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              ae(a), e = !1;
            } else
              t = Mf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = t), e = !0;
            if (!e)
              return a.flags & 256 ? (We(a), a) : (We(a), null);
            if ((a.flags & 128) !== 0)
              throw Error(S(558));
          }
          return ae(a), null;
        case 13:
          if (l = a.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (o = fl(a), l !== null && l.dehydrated !== null) {
              if (e === null) {
                if (!o) throw Error(S(318));
                if (o = a.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(S(317));
                o[Ae] = a;
              } else
                Gt(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              ae(a), o = !1;
            } else
              o = Mf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), o = !0;
            if (!o)
              return a.flags & 256 ? (We(a), a) : (We(a), null);
          }
          return We(a), (a.flags & 128) !== 0 ? (a.lanes = t, a) : (t = l !== null, e = e !== null && e.memoizedState !== null, t && (l = a.child, o = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (o = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== o && (l.flags |= 2048)), t !== e && t && (a.child.flags |= 8192), Tu(a, a.updateQueue), ae(a), null);
        case 4:
          return Bl(), e === null && Rr(a.stateNode.containerInfo), ae(a), null;
        case 10:
          return Xa(a.type), ae(a), null;
        case 19:
          if (ve(de), l = a.memoizedState, l === null) return ae(a), null;
          if (o = (a.flags & 128) !== 0, u = l.rendering, u === null)
            if (o) ro(l, !1);
            else {
              if (ie !== 0 || e !== null && (e.flags & 128) !== 0)
                for (e = a.child; e !== null; ) {
                  if (u = is(e), u !== null) {
                    for (a.flags |= 128, ro(l, !1), e = u.updateQueue, a.updateQueue = e, Tu(a, e), a.subtreeFlags = 0, e = t, t = a.child; t !== null; )
                      Vc(t, e), t = t.sibling;
                    return $(
                      de,
                      de.current & 1 | 2
                    ), _ && qa(a, l.treeForkCount), a.child;
                  }
                  e = e.sibling;
                }
              l.tail !== null && je() > ms && (a.flags |= 128, o = !0, ro(l, !1), a.lanes = 4194304);
            }
          else {
            if (!o)
              if (e = is(u), e !== null) {
                if (a.flags |= 128, o = !0, e = e.updateQueue, a.updateQueue = e, Tu(a, e), ro(l, !0), l.tail === null && l.tailMode === "hidden" && !u.alternate && !_)
                  return ae(a), null;
              } else
                2 * je() - l.renderingStartTime > ms && t !== 536870912 && (a.flags |= 128, o = !0, ro(l, !1), a.lanes = 4194304);
            l.isBackwards ? (u.sibling = a.child, a.child = u) : (e = l.last, e !== null ? e.sibling = u : a.child = u, l.last = u);
          }
          return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = je(), e.sibling = null, t = de.current, $(
            de,
            o ? t & 1 | 2 : t & 1
          ), _ && qa(a, l.treeForkCount), e) : (ae(a), null);
        case 22:
        case 23:
          return We(a), dr(), l = a.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (a.flags |= 8192) : l && (a.flags |= 8192), l ? (t & 536870912) !== 0 && (a.flags & 128) === 0 && (ae(a), a.subtreeFlags & 6 && (a.flags |= 8192)) : ae(a), t = a.updateQueue, t !== null && Tu(a, t.retryQueue), t = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), l = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (l = a.memoizedState.cachePool.pool), l !== t && (a.flags |= 2048), e !== null && ve(Nt), null;
        case 24:
          return t = null, e !== null && (t = e.memoizedState.cache), a.memoizedState.cache !== t && (a.flags |= 2048), Xa(he), ae(a), null;
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(S(156, a.tag));
    }
    function tg(e, a) {
      switch (ur(a), a.tag) {
        case 1:
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 3:
          return Xa(he), Bl(), e = a.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (a.flags = e & -65537 | 128, a) : null;
        case 26:
        case 27:
        case 5:
          return $u(a), null;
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
          return ve(de), null;
        case 4:
          return Bl(), null;
        case 10:
          return Xa(a.type), null;
        case 22:
        case 23:
          return We(a), dr(), e !== null && ve(Nt), e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 24:
          return Xa(he), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Vp(e, a) {
      switch (ur(a), a.tag) {
        case 3:
          Xa(he), Bl();
          break;
        case 26:
        case 27:
        case 5:
          $u(a);
          break;
        case 4:
          Bl();
          break;
        case 31:
          a.memoizedState !== null && We(a);
          break;
        case 13:
          We(a);
          break;
        case 19:
          ve(de);
          break;
        case 10:
          Xa(a.type);
          break;
        case 22:
        case 23:
          We(a), dr(), e !== null && ve(Nt);
          break;
        case 24:
          Xa(he);
      }
    }
    function eu(e, a) {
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
        j(a, a.return, f);
      }
    }
    function vt(e, a, t) {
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
                  j(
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
        j(a, a.return, g);
      }
    }
    function Wp(e) {
      var a = e.updateQueue;
      if (a !== null) {
        var t = e.stateNode;
        try {
          ap(a, t);
        } catch (l) {
          j(e, e.return, l);
        }
      }
    }
    function Kp(e, a, t) {
      t.props = Wt(
        e.type,
        e.memoizedProps
      ), t.state = e.memoizedState;
      try {
        t.componentWillUnmount();
      } catch (l) {
        j(e, a, l);
      }
    }
    function Ao(e, a) {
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
        j(e, a, o);
      }
    }
    function Ca(e, a) {
      var t = e.ref, l = e.refCleanup;
      if (t !== null)
        if (typeof l == "function")
          try {
            l();
          } catch (o) {
            j(e, a, o);
          } finally {
            e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
          }
        else if (typeof t == "function")
          try {
            t(null);
          } catch (o) {
            j(e, a, o);
          }
        else t.current = null;
    }
    function Yp(e) {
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
        j(e, e.return, o);
      }
    }
    function qf(e, a, t) {
      try {
        var l = e.stateNode;
        Sg(l, e.type, t, a), l[_e] = a;
      } catch (o) {
        j(e, e.return, o);
      }
    }
    function jp(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && At(e.type) || e.tag === 4;
    }
    function Nf(e) {
      e: for (; ; ) {
        for (; e.sibling === null; ) {
          if (e.return === null || jp(e.return)) return null;
          e = e.return;
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
          if (e.tag === 27 && At(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
          e.child.return = e, e = e.child;
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function Ai(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? (t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t).insertBefore(e, a) : (a = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.appendChild(e), t = t._reactRootContainer, t != null || a.onclick !== null || (a.onclick = Fa));
      else if (l !== 4 && (l === 27 && At(e.type) && (t = e.stateNode, a = null), e = e.child, e !== null))
        for (Ai(e, a, t), e = e.sibling; e !== null; )
          Ai(e, a, t), e = e.sibling;
    }
    function ps(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? t.insertBefore(e, a) : t.appendChild(e);
      else if (l !== 4 && (l === 27 && At(e.type) && (t = e.stateNode), e = e.child, e !== null))
        for (ps(e, a, t), e = e.sibling; e !== null; )
          ps(e, a, t), e = e.sibling;
    }
    function Zp(e) {
      var a = e.stateNode, t = e.memoizedProps;
      try {
        for (var l = e.type, o = a.attributes; o.length; )
          a.removeAttributeNode(o[0]);
        Be(a, l, t), a[Ae] = e, a[_e] = t;
      } catch (u) {
        j(e, e.return, u);
      }
    }
    var Na = !1, me = !1, Pf = !1, Tn = typeof WeakSet == "function" ? WeakSet : Set, Se = null;
    function lg(e, a) {
      if (e = e.containerInfo, Ei = vs, e = zc(e), er(e)) {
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
              var s = 0, f = -1, i = -1, r = 0, g = 0, L = e, c = null;
              a: for (; ; ) {
                for (var m; L !== t || o !== 0 && L.nodeType !== 3 || (f = s + o), L !== u || l !== 0 && L.nodeType !== 3 || (i = s + l), L.nodeType === 3 && (s += L.nodeValue.length), (m = L.firstChild) !== null; )
                  c = L, L = m;
                for (; ; ) {
                  if (L === e) break a;
                  if (c === t && ++r === o && (f = s), c === u && ++g === l && (i = s), (m = L.nextSibling) !== null) break;
                  L = c, c = L.parentNode;
                }
                L = m;
              }
              t = f === -1 || i === -1 ? null : { start: f, end: i };
            } else t = null;
          }
        t = t || { start: 0, end: 0 };
      } else t = null;
      for (Hi = { focusedElem: e, selectionRange: t }, vs = !1, Se = a; Se !== null; )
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
                    var w = Wt(
                      t.type,
                      o
                    );
                    e = l.getSnapshotBeforeUpdate(
                      w,
                      u
                    ), l.__reactInternalSnapshotBeforeUpdate = e;
                  } catch (C) {
                    j(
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
                    zi(e);
                  else if (t === 1)
                    switch (e.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        zi(e);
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
    function Qp(e, a, t) {
      var l = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          Ua(e, t), l & 4 && eu(5, t);
          break;
        case 1:
          if (Ua(e, t), l & 4)
            if (e = t.stateNode, a === null)
              try {
                e.componentDidMount();
              } catch (s) {
                j(t, t.return, s);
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
                j(
                  t,
                  t.return,
                  s
                );
              }
            }
          l & 64 && Wp(t), l & 512 && Ao(t, t.return);
          break;
        case 3:
          if (Ua(e, t), l & 64 && (e = t.updateQueue, e !== null)) {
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
              ap(e, a);
            } catch (s) {
              j(t, t.return, s);
            }
          }
          break;
        case 27:
          a === null && l & 4 && Zp(t);
        case 26:
        case 5:
          Ua(e, t), a === null && l & 4 && Yp(t), l & 512 && Ao(t, t.return);
          break;
        case 12:
          Ua(e, t);
          break;
        case 31:
          Ua(e, t), l & 4 && em(e, t);
          break;
        case 13:
          Ua(e, t), l & 4 && am(e, t), l & 64 && (e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null && (t = cg.bind(
            null,
            t
          ), Bg(e, t))));
          break;
        case 22:
          if (l = t.memoizedState !== null || Na, !l) {
            a = a !== null && a.memoizedState !== null || me, o = Na;
            var u = me;
            Na = l, (me = a) && !u ? za(
              e,
              t,
              (t.subtreeFlags & 8772) !== 0
            ) : Ua(e, t), Na = o, me = u;
          }
          break;
        case 30:
          break;
        default:
          Ua(e, t);
      }
    }
    function Jp(e) {
      var a = e.alternate;
      a !== null && (e.alternate = null, Jp(a)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (a = e.stateNode, a !== null && Yi(a)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
    }
    var ue = null, Pe = !1;
    function Ha(e, a, t) {
      for (t = t.child; t !== null; )
        $p(e, a, t), t = t.sibling;
    }
    function $p(e, a, t) {
      if (Ze && typeof Ze.onCommitFiberUnmount == "function")
        try {
          Ze.onCommitFiberUnmount(Ko, t);
        } catch {
        }
      switch (t.tag) {
        case 26:
          me || Ca(t, a), Ha(
            e,
            a,
            t
          ), t.memoizedState ? t.memoizedState.count-- : t.stateNode && (t = t.stateNode, t.parentNode.removeChild(t));
          break;
        case 27:
          me || Ca(t, a);
          var l = ue, o = Pe;
          At(t.type) && (ue = t.stateNode, Pe = !1), Ha(
            e,
            a,
            t
          ), Do(t.stateNode), ue = l, Pe = o;
          break;
        case 5:
          me || Ca(t, a);
        case 6:
          if (l = ue, o = Pe, ue = null, Ha(
            e,
            a,
            t
          ), ue = l, Pe = o, ue !== null)
            if (Pe)
              try {
                (ue.nodeType === 9 ? ue.body : ue.nodeName === "HTML" ? ue.ownerDocument.body : ue).removeChild(t.stateNode);
              } catch (u) {
                j(
                  t,
                  a,
                  u
                );
              }
            else
              try {
                ue.removeChild(t.stateNode);
              } catch (u) {
                j(
                  t,
                  a,
                  u
                );
              }
          break;
        case 18:
          ue !== null && (Pe ? (e = ue, Xn(
            e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
            t.stateNode
          ), Pl(e)) : Xn(ue, t.stateNode));
          break;
        case 4:
          l = ue, o = Pe, ue = t.stateNode.containerInfo, Pe = !0, Ha(
            e,
            a,
            t
          ), ue = l, Pe = o;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          vt(2, t, a), me || vt(4, t, a), Ha(
            e,
            a,
            t
          );
          break;
        case 1:
          me || (Ca(t, a), l = t.stateNode, typeof l.componentWillUnmount == "function" && Kp(
            t,
            a,
            l
          )), Ha(
            e,
            a,
            t
          );
          break;
        case 21:
          Ha(
            e,
            a,
            t
          );
          break;
        case 22:
          me = (l = me) || t.memoizedState !== null, Ha(
            e,
            a,
            t
          ), me = l;
          break;
        default:
          Ha(
            e,
            a,
            t
          );
      }
    }
    function em(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null))) {
        e = e.dehydrated;
        try {
          Pl(e);
        } catch (t) {
          j(a, a.return, t);
        }
      }
    }
    function am(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
        try {
          Pl(e);
        } catch (t) {
          j(a, a.return, t);
        }
    }
    function og(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var a = e.stateNode;
          return a === null && (a = e.stateNode = new Tn()), a;
        case 22:
          return e = e.stateNode, a = e._retryCache, a === null && (a = e._retryCache = new Tn()), a;
        default:
          throw Error(S(435, e.tag));
      }
    }
    function Bu(e, a) {
      var t = og(e);
      a.forEach(function(l) {
        if (!t.has(l)) {
          t.add(l);
          var o = pg.bind(null, e, l);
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
                if (At(f.type)) {
                  ue = f.stateNode, Pe = !1;
                  break e;
                }
                break;
              case 5:
                ue = f.stateNode, Pe = !1;
                break e;
              case 3:
              case 4:
                ue = f.stateNode.containerInfo, Pe = !0;
                break e;
            }
            f = f.return;
          }
          if (ue === null) throw Error(S(160));
          $p(u, s, o), ue = null, Pe = !1, u = o.alternate, u !== null && (u.return = null), o.return = null;
        }
      if (a.subtreeFlags & 13886)
        for (a = a.child; a !== null; )
          tm(a, e), a = a.sibling;
    }
    var ma = null;
    function tm(e, a) {
      var t = e.alternate, l = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          qe(a, e), Ne(e), l & 4 && (vt(3, e, e.return), eu(3, e), vt(5, e, e.return));
          break;
        case 1:
          qe(a, e), Ne(e), l & 512 && (me || t === null || Ca(t, t.return)), l & 64 && Na && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (t = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = t === null ? l : t.concat(l))));
          break;
        case 26:
          var o = ma;
          if (qe(a, e), Ne(e), l & 512 && (me || t === null || Ca(t, t.return)), l & 4) {
            var u = t !== null ? t.memoizedState : null;
            if (l = e.memoizedState, t === null)
              if (l === null)
                if (e.stateNode === null) {
                  e: {
                    l = e.type, t = e.memoizedProps, o = o.ownerDocument || o;
                    a: switch (l) {
                      case "title":
                        u = o.getElementsByTagName("title")[0], (!u || u[Zo] || u[Ae] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = o.createElement(l), o.head.insertBefore(
                          u,
                          o.querySelector("head > title")
                        )), Be(u, l, t), u[Ae] = e, Ce(u), l = u;
                        break e;
                      case "link":
                        var s = Qn(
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
                        if (s = Qn(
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
                  Jn(
                    o,
                    e.type,
                    e.stateNode
                  );
              else
                e.stateNode = Zn(
                  o,
                  l,
                  e.memoizedProps
                );
            else
              u !== l ? (u === null ? t.stateNode !== null && (t = t.stateNode, t.parentNode.removeChild(t)) : u.count--, l === null ? Jn(
                o,
                e.type,
                e.stateNode
              ) : Zn(
                o,
                l,
                e.memoizedProps
              )) : l === null && e.stateNode !== null && qf(
                e,
                e.memoizedProps,
                t.memoizedProps
              );
          }
          break;
        case 27:
          qe(a, e), Ne(e), l & 512 && (me || t === null || Ca(t, t.return)), t !== null && l & 4 && qf(
            e,
            e.memoizedProps,
            t.memoizedProps
          );
          break;
        case 5:
          if (qe(a, e), Ne(e), l & 512 && (me || t === null || Ca(t, t.return)), e.flags & 32) {
            o = e.stateNode;
            try {
              Rl(o, "");
            } catch (w) {
              j(e, e.return, w);
            }
          }
          l & 4 && e.stateNode != null && (o = e.memoizedProps, qf(
            e,
            o,
            t !== null ? t.memoizedProps : o
          )), l & 1024 && (Pf = !0);
          break;
        case 6:
          if (qe(a, e), Ne(e), l & 4) {
            if (e.stateNode === null)
              throw Error(S(162));
            l = e.memoizedProps, t = e.stateNode;
            try {
              t.nodeValue = l;
            } catch (w) {
              j(e, e.return, w);
            }
          }
          break;
        case 3:
          if (Yu = null, o = ma, ma = bs(a.containerInfo), qe(a, e), ma = o, Ne(e), l & 4 && t !== null && t.memoizedState.isDehydrated)
            try {
              Pl(a.containerInfo);
            } catch (w) {
              j(e, e.return, w);
            }
          Pf && (Pf = !1, lm(e));
          break;
        case 4:
          l = ma, ma = bs(
            e.stateNode.containerInfo
          ), qe(a, e), Ne(e), ma = l;
          break;
        case 12:
          qe(a, e), Ne(e);
          break;
        case 31:
          qe(a, e), Ne(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Bu(e, l)));
          break;
        case 13:
          qe(a, e), Ne(e), e.child.flags & 8192 && e.memoizedState !== null != (t !== null && t.memoizedState !== null) && (zs = je()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Bu(e, l)));
          break;
        case 22:
          o = e.memoizedState !== null;
          var i = t !== null && t.memoizedState !== null, r = Na, g = me;
          if (Na = r || o, me = g || i, qe(a, e), me = g, Na = r, Ne(e), l & 8192)
            e: for (a = e.stateNode, a._visibility = o ? a._visibility & -2 : a._visibility | 1, o && (t === null || i || Na || me || Ut(e)), t = null, a = e; ; ) {
              if (a.tag === 5 || a.tag === 26) {
                if (t === null) {
                  i = t = a;
                  try {
                    if (u = i.stateNode, o)
                      s = u.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
                    else {
                      f = i.stateNode;
                      var L = i.memoizedProps.style, c = L != null && L.hasOwnProperty("display") ? L.display : null;
                      f.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
                    }
                  } catch (w) {
                    j(i, i.return, w);
                  }
                }
              } else if (a.tag === 6) {
                if (t === null) {
                  i = a;
                  try {
                    i.stateNode.nodeValue = o ? "" : i.memoizedProps;
                  } catch (w) {
                    j(i, i.return, w);
                  }
                }
              } else if (a.tag === 18) {
                if (t === null) {
                  i = a;
                  try {
                    var m = i.stateNode;
                    o ? Vn(m, !0) : Vn(i.stateNode, !1);
                  } catch (w) {
                    j(i, i.return, w);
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
          l & 4 && (l = e.updateQueue, l !== null && (t = l.retryQueue, t !== null && (l.retryQueue = null, Bu(e, t))));
          break;
        case 19:
          qe(a, e), Ne(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Bu(e, l)));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          qe(a, e), Ne(e);
      }
    }
    function Ne(e) {
      var a = e.flags;
      if (a & 2) {
        try {
          for (var t, l = e.return; l !== null; ) {
            if (jp(l)) {
              t = l;
              break;
            }
            l = l.return;
          }
          if (t == null) throw Error(S(160));
          switch (t.tag) {
            case 27:
              var o = t.stateNode, u = Nf(e);
              ps(e, u, o);
              break;
            case 5:
              var s = t.stateNode;
              t.flags & 32 && (Rl(s, ""), t.flags &= -33);
              var f = Nf(e);
              ps(e, f, s);
              break;
            case 3:
            case 4:
              var i = t.stateNode.containerInfo, r = Nf(e);
              Ai(
                e,
                r,
                i
              );
              break;
            default:
              throw Error(S(161));
          }
        } catch (g) {
          j(e, e.return, g);
        }
        e.flags &= -3;
      }
      a & 4096 && (e.flags &= -4097);
    }
    function lm(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var a = e;
          lm(a), a.tag === 5 && a.flags & 1024 && a.stateNode.reset(), e = e.sibling;
        }
    }
    function Ua(e, a) {
      if (a.subtreeFlags & 8772)
        for (a = a.child; a !== null; )
          Qp(e, a.alternate, a), a = a.sibling;
    }
    function Ut(e) {
      for (e = e.child; e !== null; ) {
        var a = e;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            vt(4, a, a.return), Ut(a);
            break;
          case 1:
            Ca(a, a.return);
            var t = a.stateNode;
            typeof t.componentWillUnmount == "function" && Kp(
              a,
              a.return,
              t
            ), Ut(a);
            break;
          case 27:
            Do(a.stateNode);
          case 26:
          case 5:
            Ca(a, a.return), Ut(a);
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
    function za(e, a, t) {
      for (t = t && (a.subtreeFlags & 8772) !== 0, a = a.child; a !== null; ) {
        var l = a.alternate, o = e, u = a, s = u.flags;
        switch (u.tag) {
          case 0:
          case 11:
          case 15:
            za(
              o,
              u,
              t
            ), eu(4, u);
            break;
          case 1:
            if (za(
              o,
              u,
              t
            ), l = u, o = l.stateNode, typeof o.componentDidMount == "function")
              try {
                o.componentDidMount();
              } catch (r) {
                j(l, l.return, r);
              }
            if (l = u, o = l.updateQueue, o !== null) {
              var f = l.stateNode;
              try {
                var i = o.shared.hiddenCallbacks;
                if (i !== null)
                  for (o.shared.hiddenCallbacks = null, o = 0; o < i.length; o++)
                    ep(i[o], f);
              } catch (r) {
                j(l, l.return, r);
              }
            }
            t && s & 64 && Wp(u), Ao(u, u.return);
            break;
          case 27:
            Zp(u);
          case 26:
          case 5:
            za(
              o,
              u,
              t
            ), t && l === null && s & 4 && Yp(u), Ao(u, u.return);
            break;
          case 12:
            za(
              o,
              u,
              t
            );
            break;
          case 31:
            za(
              o,
              u,
              t
            ), t && s & 4 && em(o, u);
            break;
          case 13:
            za(
              o,
              u,
              t
            ), t && s & 4 && am(o, u);
            break;
          case 22:
            u.memoizedState === null && za(
              o,
              u,
              t
            ), Ao(u, u.return);
            break;
          case 30:
            break;
          default:
            za(
              o,
              u,
              t
            );
        }
        a = a.sibling;
      }
    }
    function kr(e, a) {
      var t = null;
      e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), e = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (e = a.memoizedState.cachePool.pool), e !== t && (e != null && e.refCount++, t != null && Jo(t));
    }
    function Ar(e, a) {
      e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && Jo(e));
    }
    function pa(e, a, t, l) {
      if (a.subtreeFlags & 10256)
        for (a = a.child; a !== null; )
          om(
            e,
            a,
            t,
            l
          ), a = a.sibling;
    }
    function om(e, a, t, l) {
      var o = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          pa(
            e,
            a,
            t,
            l
          ), o & 2048 && eu(9, a);
          break;
        case 1:
          pa(
            e,
            a,
            t,
            l
          );
          break;
        case 3:
          pa(
            e,
            a,
            t,
            l
          ), o & 2048 && (e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && Jo(e)));
          break;
        case 12:
          if (o & 2048) {
            pa(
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
              j(a, a.return, i);
            }
          } else
            pa(
              e,
              a,
              t,
              l
            );
          break;
        case 31:
          pa(
            e,
            a,
            t,
            l
          );
          break;
        case 13:
          pa(
            e,
            a,
            t,
            l
          );
          break;
        case 23:
          break;
        case 22:
          u = a.stateNode, s = a.alternate, a.memoizedState !== null ? u._visibility & 2 ? pa(
            e,
            a,
            t,
            l
          ) : Mo(e, a) : u._visibility & 2 ? pa(
            e,
            a,
            t,
            l
          ) : (u._visibility |= 2, rl(
            e,
            a,
            t,
            l,
            (a.subtreeFlags & 10256) !== 0 || !1
          )), o & 2048 && kr(s, a);
          break;
        case 24:
          pa(
            e,
            a,
            t,
            l
          ), o & 2048 && Ar(a.alternate, a);
          break;
        default:
          pa(
            e,
            a,
            t,
            l
          );
      }
    }
    function rl(e, a, t, l, o) {
      for (o = o && ((a.subtreeFlags & 10256) !== 0 || !1), a = a.child; a !== null; ) {
        var u = e, s = a, f = t, i = l, r = s.flags;
        switch (s.tag) {
          case 0:
          case 11:
          case 15:
            rl(
              u,
              s,
              f,
              i,
              o
            ), eu(8, s);
            break;
          case 23:
            break;
          case 22:
            var g = s.stateNode;
            s.memoizedState !== null ? g._visibility & 2 ? rl(
              u,
              s,
              f,
              i,
              o
            ) : Mo(
              u,
              s
            ) : (g._visibility |= 2, rl(
              u,
              s,
              f,
              i,
              o
            )), o && r & 2048 && kr(
              s.alternate,
              s
            );
            break;
          case 24:
            rl(
              u,
              s,
              f,
              i,
              o
            ), o && r & 2048 && Ar(s.alternate, s);
            break;
          default:
            rl(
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
    function Mo(e, a) {
      if (a.subtreeFlags & 10256)
        for (a = a.child; a !== null; ) {
          var t = e, l = a, o = l.flags;
          switch (l.tag) {
            case 22:
              Mo(t, l), o & 2048 && kr(
                l.alternate,
                l
              );
              break;
            case 24:
              Mo(t, l), o & 2048 && Ar(l.alternate, l);
              break;
            default:
              Mo(t, l);
          }
          a = a.sibling;
        }
    }
    var yo = 8192;
    function il(e, a, t) {
      if (e.subtreeFlags & yo)
        for (e = e.child; e !== null; )
          um(
            e,
            a,
            t
          ), e = e.sibling;
    }
    function um(e, a, t) {
      switch (e.tag) {
        case 26:
          il(
            e,
            a,
            t
          ), e.flags & yo && e.memoizedState !== null && Gg(
            t,
            ma,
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
          var l = ma;
          ma = bs(e.stateNode.containerInfo), il(
            e,
            a,
            t
          ), ma = l;
          break;
        case 22:
          e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = yo, yo = 16777216, il(
            e,
            a,
            t
          ), yo = l) : il(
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
    function sm(e) {
      var a = e.alternate;
      if (a !== null && (e = a.child, e !== null)) {
        a.child = null;
        do
          a = e.sibling, e.sibling = null, e = a;
        while (e !== null);
      }
    }
    function no(e) {
      var a = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (a !== null)
          for (var t = 0; t < a.length; t++) {
            var l = a[t];
            Se = l, im(
              l,
              e
            );
          }
        sm(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; )
          fm(e), e = e.sibling;
    }
    function fm(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          no(e), e.flags & 2048 && vt(9, e, e.return);
          break;
        case 3:
          no(e);
          break;
        case 12:
          no(e);
          break;
        case 22:
          var a = e.stateNode;
          e.memoizedState !== null && a._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (a._visibility &= -3, Wu(e)) : no(e);
          break;
        default:
          no(e);
      }
    }
    function Wu(e) {
      var a = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (a !== null)
          for (var t = 0; t < a.length; t++) {
            var l = a[t];
            Se = l, im(
              l,
              e
            );
          }
        sm(e);
      }
      for (e = e.child; e !== null; ) {
        switch (a = e, a.tag) {
          case 0:
          case 11:
          case 15:
            vt(8, a, a.return), Wu(a);
            break;
          case 22:
            t = a.stateNode, t._visibility & 2 && (t._visibility &= -3, Wu(a));
            break;
          default:
            Wu(a);
        }
        e = e.sibling;
      }
    }
    function im(e, a) {
      for (; Se !== null; ) {
        var t = Se;
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            vt(8, t, a);
            break;
          case 23:
          case 22:
            if (t.memoizedState !== null && t.memoizedState.cachePool !== null) {
              var l = t.memoizedState.cachePool.pool;
              l != null && l.refCount++;
            }
            break;
          case 24:
            Jo(t.memoizedState.cache);
        }
        if (l = t.child, l !== null) l.return = t, Se = l;
        else
          e: for (t = e; Se !== null; ) {
            l = Se;
            var o = l.sibling, u = l.return;
            if (Jp(l), l === t) {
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
    var ug = {
      getCacheForType: function(e) {
        var a = Te(he), t = a.data.get(e);
        return t === void 0 && (t = e(), a.data.set(e, t)), t;
      },
      cacheSignal: function() {
        return Te(he).controller.signal;
      }
    }, sg = typeof WeakMap == "function" ? WeakMap : Map, V = 0, J = null, F = null, G = 0, Y = 0, Ve = null, dt = !1, Vl = !1, Mr = !1, Za = 0, ie = 0, It = 0, Ft = 0, Tr = 0, Ye = 0, Ul = 0, To = null, Fe = null, Mi = !1, zs = 0, rm = 0, ms = 1 / 0, hs = null, Lt = null, ye = 0, yt = null, zl = null, Va = 0, Ti = 0, Bi = null, dm = null, Bo = 0, Di = null;
    function Je() {
      return (V & 2) !== 0 && G !== 0 ? G & -G : O.T !== null ? Dr() : xc();
    }
    function nm() {
      if (Ye === 0)
        if ((G & 536870912) === 0 || _) {
          var e = wu;
          wu <<= 1, (wu & 3932160) === 0 && (wu = 262144), Ye = e;
        } else Ye = 536870912;
      return e = ea.current, e !== null && (e.flags |= 32), Ye;
    }
    function Ge(e, a, t) {
      (e === J && (Y === 2 || Y === 9) || e.cancelPendingCommit !== null) && (ql(e, 0), nt(
        e,
        G,
        Ye,
        !1
      )), jo(e, t), ((V & 2) === 0 || e !== J) && (e === J && ((V & 2) === 0 && (Ft |= t), ie === 4 && nt(
        e,
        G,
        Ye,
        !1
      )), ka(e));
    }
    function cm(e, a, t) {
      if ((V & 6) !== 0) throw Error(S(327));
      var l = !t && (a & 127) === 0 && (a & e.expiredLanes) === 0 || Yo(e, a), o = l ? rg(e, a) : Ff(e, a, !0), u = l;
      do {
        if (o === 0) {
          Vl && !l && nt(e, a, 0, !1);
          break;
        } else {
          if (t = e.current.alternate, u && !fg(t)) {
            o = Ff(e, a, !1), u = !1;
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
                o = To;
                var i = f.current.memoizedState.isDehydrated;
                if (i && (ql(f, s).flags |= 256), s = Ff(
                  f,
                  s,
                  !1
                ), s !== 2) {
                  if (Mr && !i) {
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
            ql(e, 0), nt(e, a, 0, !0);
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
                nt(
                  l,
                  a,
                  Ye,
                  !dt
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
            if ((a & 62914560) === a && (o = zs + 300 - je(), 10 < o)) {
              if (nt(
                l,
                a,
                Ye,
                !dt
              ), ks(l, 0, !0) !== 0) break e;
              Va = a, l.timeoutHandle = Rm(
                Bn.bind(
                  null,
                  l,
                  t,
                  Fe,
                  hs,
                  Mi,
                  a,
                  Ye,
                  Ft,
                  Ul,
                  dt,
                  u,
                  "Throttled",
                  -0,
                  0
                ),
                o
              );
              break e;
            }
            Bn(
              l,
              t,
              Fe,
              hs,
              Mi,
              a,
              Ye,
              Ft,
              Ul,
              dt,
              u,
              null,
              -0,
              0
            );
          }
        }
        break;
      } while (!0);
      ka(e);
    }
    function Bn(e, a, t, l, o, u, s, f, i, r, g, L, c, m) {
      if (e.timeoutHandle = -1, L = a.subtreeFlags, L & 8192 || (L & 16785408) === 16785408) {
        L = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: Fa
        }, um(
          a,
          u,
          L
        );
        var w = (u & 62914560) === u ? zs - je() : (u & 4194048) === u ? rm - je() : 0;
        if (w = _g(
          L,
          w
        ), w !== null) {
          Va = u, e.cancelPendingCommit = w(
            Rn.bind(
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
              c,
              m
            )
          ), nt(e, u, s, !r);
          return;
        }
      }
      Rn(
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
    function fg(e) {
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
    function nt(e, a, t, l) {
      a &= ~Tr, a &= ~Ft, e.suspendedLanes |= a, e.pingedLanes &= ~a, l && (e.warmLanes |= a), l = e.expirationTimes;
      for (var o = a; 0 < o; ) {
        var u = 31 - Qe(o), s = 1 << u;
        l[u] = -1, o &= ~s;
      }
      t !== 0 && gc(e, t, a);
    }
    function qs() {
      return (V & 6) === 0 ? (au(0, !1), !1) : !0;
    }
    function Br() {
      if (F !== null) {
        if (Y === 0)
          var e = F.return;
        else
          e = F, Ga = Qt = null, hr(e), Al = null, qo = 0, e = F;
        for (; e !== null; )
          Vp(e.alternate, e), e = e.return;
        F = null;
      }
    }
    function ql(e, a) {
      var t = e.timeoutHandle;
      t !== -1 && (e.timeoutHandle = -1, Ig(t)), t = e.cancelPendingCommit, t !== null && (e.cancelPendingCommit = null, t()), Va = 0, Br(), J = e, F = t = _a(e.current, null), G = a, Y = 0, Ve = null, dt = !1, Vl = Yo(e, a), Mr = !1, Ul = Ye = Tr = Ft = It = ie = 0, Fe = To = null, Mi = !1, (a & 8) !== 0 && (a |= a & 32);
      var l = e.entangledLanes;
      if (l !== 0)
        for (e = e.entanglements, l &= a; 0 < l; ) {
          var o = 31 - Qe(l), u = 1 << o;
          a |= e[o], l &= ~u;
        }
      return Za = a, Bs(), t;
    }
    function pm(e, a) {
      q = null, O.H = Po, a === Xl || a === Rs ? (a = fn(), Y = 3) : a === ir ? (a = fn(), Y = 4) : Y = a === vr ? 8 : a !== null && typeof a == "object" && typeof a.then == "function" ? 6 : 1, Ve = a, F === null && (ie = 1, ns(
        e,
        ia(a, e.current)
      ));
    }
    function mm() {
      var e = ea.current;
      return e === null ? !0 : (G & 4194048) === G ? da === null : (G & 62914560) === G || (G & 536870912) !== 0 ? e === da : !1;
    }
    function hm() {
      var e = O.H;
      return O.H = Po, e === null ? Po : e;
    }
    function gm() {
      var e = O.A;
      return O.A = ug, e;
    }
    function gs() {
      ie = 4, dt || (G & 4194048) !== G && ea.current !== null || (Vl = !0), (It & 134217727) === 0 && (Ft & 134217727) === 0 || J === null || nt(
        J,
        G,
        Ye,
        !1
      );
    }
    function Ff(e, a, t) {
      var l = V;
      V |= 2;
      var o = hm(), u = gm();
      (J !== e || G !== a) && (hs = null, ql(e, a)), a = !1;
      var s = ie;
      e: do
        try {
          if (Y !== 0 && F !== null) {
            var f = F, i = Ve;
            switch (Y) {
              case 8:
                Br(), s = 6;
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                ea.current === null && (a = !0);
                var r = Y;
                if (Y = 0, Ve = null, Sl(e, f, i, r), t && Vl) {
                  s = 0;
                  break e;
                }
                break;
              default:
                r = Y, Y = 0, Ve = null, Sl(e, f, i, r);
            }
          }
          ig(), s = ie;
          break;
        } catch (g) {
          pm(e, g);
        }
      while (!0);
      return a && e.shellSuspendCounter++, Ga = Qt = null, V = l, O.H = o, O.A = u, F === null && (J = null, G = 0, Bs()), s;
    }
    function ig() {
      for (; F !== null; ) Lm(F);
    }
    function rg(e, a) {
      var t = V;
      V |= 2;
      var l = hm(), o = gm();
      J !== e || G !== a ? (hs = null, ms = je() + 500, ql(e, a)) : Vl = Yo(
        e,
        a
      );
      e: do
        try {
          if (Y !== 0 && F !== null) {
            a = F;
            var u = Ve;
            a: switch (Y) {
              case 1:
                Y = 0, Ve = null, Sl(e, a, u, 1);
                break;
              case 2:
              case 9:
                if (sn(u)) {
                  Y = 0, Ve = null, Dn(a);
                  break;
                }
                a = function() {
                  Y !== 2 && Y !== 9 || J !== e || (Y = 7), ka(e);
                }, u.then(a, a);
                break e;
              case 3:
                Y = 7;
                break e;
              case 4:
                Y = 5;
                break e;
              case 7:
                sn(u) ? (Y = 0, Ve = null, Dn(a)) : (Y = 0, Ve = null, Sl(e, a, u, 7));
                break;
              case 5:
                var s = null;
                switch (F.tag) {
                  case 26:
                    s = F.memoizedState;
                  case 5:
                  case 27:
                    var f = F;
                    if (s ? zm(s) : f.stateNode.complete) {
                      Y = 0, Ve = null;
                      var i = f.sibling;
                      if (i !== null) F = i;
                      else {
                        var r = f.return;
                        r !== null ? (F = r, Ns(r)) : F = null;
                      }
                      break a;
                    }
                }
                Y = 0, Ve = null, Sl(e, a, u, 5);
                break;
              case 6:
                Y = 0, Ve = null, Sl(e, a, u, 6);
                break;
              case 8:
                Br(), ie = 6;
                break e;
              default:
                throw Error(S(462));
            }
          }
          dg();
          break;
        } catch (g) {
          pm(e, g);
        }
      while (!0);
      return Ga = Qt = null, O.H = l, O.A = o, V = t, F !== null ? 0 : (J = null, G = 0, Bs(), ie);
    }
    function dg() {
      for (; F !== null && !O1(); )
        Lm(F);
    }
    function Lm(e) {
      var a = Xp(e.alternate, e, Za);
      e.memoizedProps = e.pendingProps, a === null ? Ns(e) : F = a;
    }
    function Dn(e) {
      var a = e, t = a.alternate;
      switch (a.tag) {
        case 15:
        case 0:
          a = vn(
            t,
            a,
            a.pendingProps,
            a.type,
            void 0,
            G
          );
          break;
        case 11:
          a = vn(
            t,
            a,
            a.pendingProps,
            a.type.render,
            a.ref,
            G
          );
          break;
        case 5:
          hr(a);
        default:
          Vp(t, a), a = F = Vc(a, Za), a = Xp(t, a, Za);
      }
      e.memoizedProps = e.pendingProps, a === null ? Ns(e) : F = a;
    }
    function Sl(e, a, t, l) {
      Ga = Qt = null, hr(a), Al = null, qo = 0;
      var o = a.return;
      try {
        if (J0(
          e,
          o,
          a,
          t,
          G
        )) {
          ie = 1, ns(
            e,
            ia(t, e.current)
          ), F = null;
          return;
        }
      } catch (u) {
        if (o !== null) throw F = o, u;
        ie = 1, ns(
          e,
          ia(t, e.current)
        ), F = null;
        return;
      }
      a.flags & 32768 ? (_ || l === 1 ? e = !0 : Vl || (G & 536870912) !== 0 ? e = !1 : (dt = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = ea.current, l !== null && l.tag === 13 && (l.flags |= 16384))), ym(a, e)) : Ns(a);
    }
    function Ns(e) {
      var a = e;
      do {
        if ((a.flags & 32768) !== 0) {
          ym(
            a,
            dt
          );
          return;
        }
        e = a.return;
        var t = ag(
          a.alternate,
          a,
          Za
        );
        if (t !== null) {
          F = t;
          return;
        }
        if (a = a.sibling, a !== null) {
          F = a;
          return;
        }
        F = a = e;
      } while (a !== null);
      ie === 0 && (ie = 5);
    }
    function ym(e, a) {
      do {
        var t = tg(e.alternate, e);
        if (t !== null) {
          t.flags &= 32767, F = t;
          return;
        }
        if (t = e.return, t !== null && (t.flags |= 32768, t.subtreeFlags = 0, t.deletions = null), !a && (e = e.sibling, e !== null)) {
          F = e;
          return;
        }
        F = e = t;
      } while (e !== null);
      ie = 6, F = null;
    }
    function Rn(e, a, t, l, o, u, s, f, i) {
      e.cancelPendingCommit = null;
      do
        Ps();
      while (ye !== 0);
      if ((V & 6) !== 0) throw Error(S(327));
      if (a !== null) {
        if (a === e.current) throw Error(S(177));
        if (u = a.lanes | a.childLanes, u |= ar, _1(
          e,
          t,
          u,
          s,
          f,
          i
        ), e === J && (F = J = null, G = 0), zl = a, yt = e, Va = t, Ti = u, Bi = o, dm = l, (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, mg(es, function() {
          return Cm(), null;
        })) : (e.callbackNode = null, e.callbackPriority = 0), l = (a.flags & 13878) !== 0, (a.subtreeFlags & 13878) !== 0 || l) {
          l = O.T, O.T = null, o = W.p, W.p = 2, s = V, V |= 4;
          try {
            lg(e, a, t);
          } finally {
            V = s, W.p = o, O.T = l;
          }
        }
        ye = 1, xm(), wm(), bm();
      }
    }
    function xm() {
      if (ye === 1) {
        ye = 0;
        var e = yt, a = zl, t = (a.flags & 13878) !== 0;
        if ((a.subtreeFlags & 13878) !== 0 || t) {
          t = O.T, O.T = null;
          var l = W.p;
          W.p = 2;
          var o = V;
          V |= 4;
          try {
            tm(a, e);
            var u = Hi, s = zc(e.containerInfo), f = u.focusedElem, i = u.selectionRange;
            if (s !== f && f && f.ownerDocument && Uc(
              f.ownerDocument.documentElement,
              f
            )) {
              if (i !== null && er(f)) {
                var r = i.start, g = i.end;
                if (g === void 0 && (g = r), "selectionStart" in f)
                  f.selectionStart = r, f.selectionEnd = Math.min(
                    g,
                    f.value.length
                  );
                else {
                  var L = f.ownerDocument || document, c = L && L.defaultView || window;
                  if (c.getSelection) {
                    var m = c.getSelection(), w = f.textContent.length, C = Math.min(i.start, w), k = i.end === void 0 ? C : Math.min(i.end, w);
                    !m.extend && C > k && (s = k, k = C, C = s);
                    var p = $d(
                      f,
                      C
                    ), d = $d(
                      f,
                      k
                    );
                    if (p && d && (m.rangeCount !== 1 || m.anchorNode !== p.node || m.anchorOffset !== p.offset || m.focusNode !== d.node || m.focusOffset !== d.offset)) {
                      var h = L.createRange();
                      h.setStart(p.node, p.offset), m.removeAllRanges(), C > k ? (m.addRange(h), m.extend(d.node, d.offset)) : (h.setEnd(d.node, d.offset), m.addRange(h));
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
                var y = L[f];
                y.element.scrollLeft = y.left, y.element.scrollTop = y.top;
              }
            }
            vs = !!Ei, Hi = Ei = null;
          } finally {
            V = o, W.p = l, O.T = t;
          }
        }
        e.current = a, ye = 2;
      }
    }
    function wm() {
      if (ye === 2) {
        ye = 0;
        var e = yt, a = zl, t = (a.flags & 8772) !== 0;
        if ((a.subtreeFlags & 8772) !== 0 || t) {
          t = O.T, O.T = null;
          var l = W.p;
          W.p = 2;
          var o = V;
          V |= 4;
          try {
            Qp(e, a.alternate, a);
          } finally {
            V = o, W.p = l, O.T = t;
          }
        }
        ye = 3;
      }
    }
    function bm() {
      if (ye === 4 || ye === 3) {
        ye = 0, E1();
        var e = yt, a = zl, t = Va, l = dm;
        (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? ye = 5 : (ye = 0, zl = yt = null, Sm(e, e.pendingLanes));
        var o = e.pendingLanes;
        if (o === 0 && (Lt = null), Ki(t), a = a.stateNode, Ze && typeof Ze.onCommitFiberRoot == "function")
          try {
            Ze.onCommitFiberRoot(
              Ko,
              a,
              void 0,
              (a.current.flags & 128) === 128
            );
          } catch {
          }
        if (l !== null) {
          a = O.T, o = W.p, W.p = 2, O.T = null;
          try {
            for (var u = e.onRecoverableError, s = 0; s < l.length; s++) {
              var f = l[s];
              u(f.value, {
                componentStack: f.stack
              });
            }
          } finally {
            O.T = a, W.p = o;
          }
        }
        (Va & 3) !== 0 && Ps(), ka(e), o = e.pendingLanes, (t & 261930) !== 0 && (o & 42) !== 0 ? e === Di ? Bo++ : (Bo = 0, Di = e) : Bo = 0, au(0, !1);
      }
    }
    function Sm(e, a) {
      (e.pooledCacheLanes &= a) === 0 && (a = e.pooledCache, a != null && (e.pooledCache = null, Jo(a)));
    }
    function Ps() {
      return xm(), wm(), bm(), Cm();
    }
    function Cm() {
      if (ye !== 5) return !1;
      var e = yt, a = Ti;
      Ti = 0;
      var t = Ki(Va), l = O.T, o = W.p;
      try {
        W.p = 32 > t ? 32 : t, O.T = null, t = Bi, Bi = null;
        var u = yt, s = Va;
        if (ye = 0, zl = yt = null, Va = 0, (V & 6) !== 0) throw Error(S(331));
        var f = V;
        if (V |= 4, fm(u.current), om(
          u,
          u.current,
          s,
          t
        ), V = f, au(0, !1), Ze && typeof Ze.onPostCommitFiberRoot == "function")
          try {
            Ze.onPostCommitFiberRoot(Ko, u);
          } catch {
          }
        return !0;
      } finally {
        W.p = o, O.T = l, Sm(e, a);
      }
    }
    function On(e, a, t) {
      a = ia(t, a), a = vi(e.stateNode, a, 2), e = gt(e, a, 2), e !== null && (jo(e, 2), ka(e));
    }
    function j(e, a, t) {
      if (e.tag === 3)
        On(e, e, t);
      else
        for (; a !== null; ) {
          if (a.tag === 3) {
            On(
              a,
              e,
              t
            );
            break;
          } else if (a.tag === 1) {
            var l = a.stateNode;
            if (typeof a.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Lt === null || !Lt.has(l))) {
              e = ia(t, e), t = qp(2), l = gt(a, t, 2), l !== null && (Np(
                t,
                l,
                a,
                e
              ), jo(l, 2), ka(l));
              break;
            }
          }
          a = a.return;
        }
    }
    function Gf(e, a, t) {
      var l = e.pingCache;
      if (l === null) {
        l = e.pingCache = new sg();
        var o = /* @__PURE__ */ new Set();
        l.set(a, o);
      } else
        o = l.get(a), o === void 0 && (o = /* @__PURE__ */ new Set(), l.set(a, o));
      o.has(t) || (Mr = !0, o.add(t), e = ng.bind(null, e, a, t), a.then(e, e));
    }
    function ng(e, a, t) {
      var l = e.pingCache;
      l !== null && l.delete(a), e.pingedLanes |= e.suspendedLanes & t, e.warmLanes &= ~t, J === e && (G & t) === t && (ie === 4 || ie === 3 && (G & 62914560) === G && 300 > je() - zs ? (V & 2) === 0 && ql(e, 0) : Tr |= t, Ul === G && (Ul = 0)), ka(e);
    }
    function vm(e, a) {
      a === 0 && (a = hc()), e = Zt(e, a), e !== null && (jo(e, a), ka(e));
    }
    function cg(e) {
      var a = e.memoizedState, t = 0;
      a !== null && (t = a.retryLane), vm(e, t);
    }
    function pg(e, a) {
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
      l !== null && l.delete(a), vm(e, t);
    }
    function mg(e, a) {
      return Vi(e, a);
    }
    var Ls = null, dl = null, Ri = !1, ys = !1, _f = !1, ct = 0;
    function ka(e) {
      e !== dl && e.next === null && (dl === null ? Ls = dl = e : dl = dl.next = e), ys = !0, Ri || (Ri = !0, gg());
    }
    function au(e, a) {
      if (!_f && ys) {
        _f = !0;
        do
          for (var t = !1, l = Ls; l !== null; ) {
            if (!a)
              if (e !== 0) {
                var o = l.pendingLanes;
                if (o === 0) var u = 0;
                else {
                  var s = l.suspendedLanes, f = l.pingedLanes;
                  u = (1 << 31 - Qe(42 | e) + 1) - 1, u &= o & ~(s & ~f), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
                }
                u !== 0 && (t = !0, En(l, u));
              } else
                u = G, u = ks(
                  l,
                  l === J ? u : 0,
                  l.cancelPendingCommit !== null || l.timeoutHandle !== -1
                ), (u & 3) === 0 || Yo(l, u) || (t = !0, En(l, u));
            l = l.next;
          }
        while (t);
        _f = !1;
      }
    }
    function hg() {
      Im();
    }
    function Im() {
      ys = Ri = !1;
      var e = 0;
      ct !== 0 && vg() && (e = ct);
      for (var a = je(), t = null, l = Ls; l !== null; ) {
        var o = l.next, u = km(l, a);
        u === 0 ? (l.next = null, t === null ? Ls = o : t.next = o, o === null && (dl = t)) : (t = l, (e !== 0 || (u & 3) !== 0) && (ys = !0)), l = o;
      }
      ye !== 0 && ye !== 5 || au(e, !1), ct !== 0 && (ct = 0);
    }
    function km(e, a) {
      for (var t = e.suspendedLanes, l = e.pingedLanes, o = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
        var s = 31 - Qe(u), f = 1 << s, i = o[s];
        i === -1 ? ((f & t) === 0 || (f & l) !== 0) && (o[s] = G1(f, a)) : i <= a && (e.expiredLanes |= f), u &= ~f;
      }
      if (a = J, t = G, t = ks(
        e,
        e === a ? t : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l = e.callbackNode, t === 0 || e === a && (Y === 2 || Y === 9) || e.cancelPendingCommit !== null)
        return l !== null && l !== null && yf(l), e.callbackNode = null, e.callbackPriority = 0;
      if ((t & 3) === 0 || Yo(e, t)) {
        if (a = t & -t, a === e.callbackPriority) return a;
        switch (l !== null && yf(l), Ki(t)) {
          case 2:
          case 8:
            t = pc;
            break;
          case 32:
            t = es;
            break;
          case 268435456:
            t = mc;
            break;
          default:
            t = es;
        }
        return l = Am.bind(null, e), t = Vi(t, l), e.callbackPriority = a, e.callbackNode = t, a;
      }
      return l !== null && l !== null && yf(l), e.callbackPriority = 2, e.callbackNode = null, 2;
    }
    function Am(e, a) {
      if (ye !== 0 && ye !== 5)
        return e.callbackNode = null, e.callbackPriority = 0, null;
      var t = e.callbackNode;
      if (Ps() && e.callbackNode !== t)
        return null;
      var l = G;
      return l = ks(
        e,
        e === J ? l : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l === 0 ? null : (cm(e, l, a), km(e, je()), e.callbackNode != null && e.callbackNode === t ? Am.bind(null, e) : null);
    }
    function En(e, a) {
      if (Ps()) return null;
      cm(e, a, !0);
    }
    function gg() {
      kg(function() {
        (V & 6) !== 0 ? Vi(
          cc,
          hg
        ) : Im();
      });
    }
    function Dr() {
      if (ct === 0) {
        var e = Ol;
        e === 0 && (e = xu, xu <<= 1, (xu & 261888) === 0 && (xu = 256)), ct = e;
      }
      return ct;
    }
    function Hn(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : zu("" + e);
    }
    function Un(e, a) {
      var t = a.ownerDocument.createElement("input");
      return t.name = a.name, t.value = a.value, e.id && t.setAttribute("form", e.id), a.parentNode.insertBefore(t, a), e = new FormData(e), t.parentNode.removeChild(t), e;
    }
    function Lg(e, a, t, l, o) {
      if (a === "submit" && t && t.stateNode === o) {
        var u = Hn(
          (o[_e] || null).action
        ), s = l.submitter;
        s && (a = (a = s[_e] || null) ? Hn(a.formAction) : s.getAttribute("formAction"), a !== null && (u = a, s = null));
        var f = new As(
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
                  if (ct !== 0) {
                    var i = s ? Un(o, s) : new FormData(o);
                    Si(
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
                  typeof u == "function" && (f.preventDefault(), i = s ? Un(o, s) : new FormData(o), Si(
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
    for (Du = 0; Du < di.length; Du++)
      Ru = di[Du], zn = Ru.toLowerCase(), qn = Ru[0].toUpperCase() + Ru.slice(1), ha(
        zn,
        "on" + qn
      );
    var Ru, zn, qn, Du;
    ha(Nc, "onAnimationEnd");
    ha(Pc, "onAnimationIteration");
    ha(Fc, "onAnimationStart");
    ha("dblclick", "onDoubleClick");
    ha("focusin", "onFocus");
    ha("focusout", "onBlur");
    ha(H0, "onTransitionRun");
    ha(U0, "onTransitionStart");
    ha(z0, "onTransitionCancel");
    ha(Gc, "onTransitionEnd");
    Dl("onMouseEnter", ["mouseout", "mouseover"]);
    Dl("onMouseLeave", ["mouseout", "mouseover"]);
    Dl("onPointerEnter", ["pointerout", "pointerover"]);
    Dl("onPointerLeave", ["pointerout", "pointerover"]);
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
    var Fo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ), yg = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Fo)
    );
    function Mm(e, a) {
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
                ts(g);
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
                ts(g);
              }
              o.currentTarget = null, u = i;
            }
        }
      }
    }
    function P(e, a) {
      var t = a[ti];
      t === void 0 && (t = a[ti] = /* @__PURE__ */ new Set());
      var l = e + "__bubble";
      t.has(l) || (Tm(a, e, 2, !1), t.add(l));
    }
    function Xf(e, a, t) {
      var l = 0;
      a && (l |= 4), Tm(
        t,
        e,
        l,
        a
      );
    }
    var Ou = "_reactListening" + Math.random().toString(36).slice(2);
    function Rr(e) {
      if (!e[Ou]) {
        e[Ou] = !0, wc.forEach(function(t) {
          t !== "selectionchange" && (yg.has(t) || Xf(t, !1, e), Xf(t, !0, e));
        });
        var a = e.nodeType === 9 ? e : e.ownerDocument;
        a === null || a[Ou] || (a[Ou] = !0, Xf("selectionchange", !1, a));
      }
    }
    function Tm(e, a, t, l) {
      switch (Gm(a)) {
        case 2:
          var o = Wg;
          break;
        case 8:
          o = Kg;
          break;
        default:
          o = Ur;
      }
      t = o.bind(
        null,
        a,
        t,
        e
      ), o = void 0, !fi || a !== "touchstart" && a !== "touchmove" && a !== "wheel" || (o = !0), l ? o !== void 0 ? e.addEventListener(a, t, {
        capture: !0,
        passive: o
      }) : e.addEventListener(a, t, !0) : o !== void 0 ? e.addEventListener(a, t, {
        passive: o
      }) : e.addEventListener(a, t, !1);
    }
    function Vf(e, a, t, l, o) {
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
              if (s = pl(f), s === null) return;
              if (i = s.tag, i === 5 || i === 6 || i === 26 || i === 27) {
                l = u = s;
                continue e;
              }
              f = f.parentNode;
            }
          }
          l = l.return;
        }
      Mc(function() {
        var r = u, g = Zi(t), L = [];
        e: {
          var c = _c.get(e);
          if (c !== void 0) {
            var m = As, w = e;
            switch (e) {
              case "keypress":
                if (Nu(t) === 0) break e;
              case "keydown":
              case "keyup":
                m = p0;
                break;
              case "focusin":
                w = "focus", m = Cf;
                break;
              case "focusout":
                w = "blur", m = Cf;
                break;
              case "beforeblur":
              case "afterblur":
                m = Cf;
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
                m = Xd;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                m = a0;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                m = g0;
                break;
              case Nc:
              case Pc:
              case Fc:
                m = o0;
                break;
              case Gc:
                m = y0;
                break;
              case "scroll":
              case "scrollend":
                m = $1;
                break;
              case "wheel":
                m = w0;
                break;
              case "copy":
              case "cut":
              case "paste":
                m = s0;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                m = Wd;
                break;
              case "toggle":
              case "beforetoggle":
                m = S0;
            }
            var C = (a & 4) !== 0, k = !C && (e === "scroll" || e === "scrollend"), p = C ? c !== null ? c + "Capture" : null : c;
            C = [];
            for (var d = r, h; d !== null; ) {
              var y = d;
              if (h = y.stateNode, y = y.tag, y !== 5 && y !== 26 && y !== 27 || h === null || p === null || (y = Oo(d, p), y != null && C.push(
                Go(d, y, h)
              )), k) break;
              d = d.return;
            }
            0 < C.length && (c = new m(
              c,
              w,
              null,
              t,
              g
            ), L.push({ event: c, listeners: C }));
          }
        }
        if ((a & 7) === 0) {
          e: {
            if (c = e === "mouseover" || e === "pointerover", m = e === "mouseout" || e === "pointerout", c && t !== si && (w = t.relatedTarget || t.fromElement) && (pl(w) || w[Fl]))
              break e;
            if ((m || c) && (c = g.window === g ? g : (c = g.ownerDocument) ? c.defaultView || c.parentWindow : window, m ? (w = t.relatedTarget || t.toElement, m = r, w = w ? pl(w) : null, w !== null && (k = Wo(w), C = w.tag, w !== k || C !== 5 && C !== 27 && C !== 6) && (w = null)) : (m = null, w = r), m !== w)) {
              if (C = Xd, y = "onMouseLeave", p = "onMouseEnter", d = "mouse", (e === "pointerout" || e === "pointerover") && (C = Wd, y = "onPointerLeave", p = "onPointerEnter", d = "pointer"), k = m == null ? c : go(m), h = w == null ? c : go(w), c = new C(
                y,
                d + "leave",
                m,
                t,
                g
              ), c.target = k, c.relatedTarget = h, y = null, pl(g) === r && (C = new C(
                p,
                d + "enter",
                w,
                t,
                g
              ), C.target = h, C.relatedTarget = k, y = C), k = y, m && w)
                a: {
                  for (C = xg, p = m, d = w, h = 0, y = p; y; y = C(y))
                    h++;
                  y = 0;
                  for (var A = d; A; A = C(A))
                    y++;
                  for (; 0 < h - y; )
                    p = C(p), h--;
                  for (; 0 < y - h; )
                    d = C(d), y--;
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
              m !== null && Nn(
                L,
                c,
                m,
                C,
                !1
              ), w !== null && k !== null && Nn(
                L,
                k,
                w,
                C,
                !0
              );
            }
          }
          e: {
            if (c = r ? go(r) : window, m = c.nodeName && c.nodeName.toLowerCase(), m === "select" || m === "input" && c.type === "file")
              var B = Zd;
            else if (jd(c))
              if (Ec)
                B = R0;
              else {
                B = B0;
                var I = T0;
              }
            else
              m = c.nodeName, !m || m.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && ji(r.elementType) && (B = Zd) : B = D0;
            if (B && (B = B(e, r))) {
              Oc(
                L,
                B,
                t,
                g
              );
              break e;
            }
            I && I(e, c, r), e === "focusout" && r && c.type === "number" && r.memoizedProps.value != null && ui(c, "number", c.value);
          }
          switch (I = r ? go(r) : window, e) {
            case "focusin":
              (jd(I) || I.contentEditable === "true") && (gl = I, ii = r, bo = null);
              break;
            case "focusout":
              bo = ii = gl = null;
              break;
            case "mousedown":
              ri = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ri = !1, en(L, t, g);
              break;
            case "selectionchange":
              if (E0) break;
            case "keydown":
            case "keyup":
              en(L, t, g);
          }
          var M;
          if ($i)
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
            hl ? Dc(e, t) && (D = "onCompositionEnd") : e === "keydown" && t.keyCode === 229 && (D = "onCompositionStart");
          D && (Bc && t.locale !== "ko" && (hl || D !== "onCompositionStart" ? D === "onCompositionEnd" && hl && (M = Tc()) : (rt = g, Qi = "value" in rt ? rt.value : rt.textContent, hl = !0)), I = xs(r, D), 0 < I.length && (D = new Vd(
            D,
            e,
            null,
            t,
            g
          ), L.push({ event: D, listeners: I }), M ? D.data = M : (M = Rc(t), M !== null && (D.data = M)))), (M = v0 ? I0(e, t) : k0(e, t)) && (D = xs(r, "onBeforeInput"), 0 < D.length && (I = new Vd(
            "onBeforeInput",
            "beforeinput",
            null,
            t,
            g
          ), L.push({
            event: I,
            listeners: D
          }), I.data = M)), Lg(
            L,
            e,
            r,
            t,
            g
          );
        }
        Mm(L, a);
      });
    }
    function Go(e, a, t) {
      return {
        instance: e,
        listener: a,
        currentTarget: t
      };
    }
    function xs(e, a) {
      for (var t = a + "Capture", l = []; e !== null; ) {
        var o = e, u = o.stateNode;
        if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || u === null || (o = Oo(e, t), o != null && l.unshift(
          Go(e, o, u)
        ), o = Oo(e, a), o != null && l.push(
          Go(e, o, u)
        )), e.tag === 3) return l;
        e = e.return;
      }
      return [];
    }
    function xg(e) {
      if (e === null) return null;
      do
        e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function Nn(e, a, t, l, o) {
      for (var u = a._reactName, s = []; t !== null && t !== l; ) {
        var f = t, i = f.alternate, r = f.stateNode;
        if (f = f.tag, i !== null && i === l) break;
        f !== 5 && f !== 26 && f !== 27 || r === null || (i = r, o ? (r = Oo(t, u), r != null && s.unshift(
          Go(t, r, i)
        )) : o || (r = Oo(t, u), r != null && s.push(
          Go(t, r, i)
        ))), t = t.return;
      }
      s.length !== 0 && e.push({ event: a, listeners: s });
    }
    var wg = /\r\n?/g, bg = /\u0000|\uFFFD/g;
    function Pn(e) {
      return (typeof e == "string" ? e : "" + e).replace(wg, `
`).replace(bg, "");
    }
    function Bm(e, a) {
      return a = Pn(a), Pn(e) === a;
    }
    function Z(e, a, t, l, o, u) {
      switch (t) {
        case "children":
          typeof l == "string" ? a === "body" || a === "textarea" && l === "" || Rl(e, l) : (typeof l == "number" || typeof l == "bigint") && a !== "body" && Rl(e, "" + l);
          break;
        case "className":
          Su(e, "class", l);
          break;
        case "tabIndex":
          Su(e, "tabindex", l);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          Su(e, t, l);
          break;
        case "style":
          Ac(e, l, u);
          break;
        case "data":
          if (a !== "object") {
            Su(e, "data", l);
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
          l = zu("" + l), e.setAttribute(t, l);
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
          l = zu("" + l), e.setAttribute(t, l);
          break;
        case "onClick":
          l != null && (e.onclick = Fa);
          break;
        case "onScroll":
          l != null && P("scroll", e);
          break;
        case "onScrollEnd":
          l != null && P("scrollend", e);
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
          t = zu("" + l), e.setAttributeNS(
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
          P("beforetoggle", e), P("toggle", e), Uu(e, "popover", l);
          break;
        case "xlinkActuate":
          Oa(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:actuate",
            l
          );
          break;
        case "xlinkArcrole":
          Oa(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:arcrole",
            l
          );
          break;
        case "xlinkRole":
          Oa(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:role",
            l
          );
          break;
        case "xlinkShow":
          Oa(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:show",
            l
          );
          break;
        case "xlinkTitle":
          Oa(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:title",
            l
          );
          break;
        case "xlinkType":
          Oa(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:type",
            l
          );
          break;
        case "xmlBase":
          Oa(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:base",
            l
          );
          break;
        case "xmlLang":
          Oa(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:lang",
            l
          );
          break;
        case "xmlSpace":
          Oa(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:space",
            l
          );
          break;
        case "is":
          Uu(e, "is", l);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (t = Q1.get(t) || t, Uu(e, t, l));
      }
    }
    function Oi(e, a, t, l, o, u) {
      switch (t) {
        case "style":
          Ac(e, l, u);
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
          typeof l == "string" ? Rl(e, l) : (typeof l == "number" || typeof l == "bigint") && Rl(e, "" + l);
          break;
        case "onScroll":
          l != null && P("scroll", e);
          break;
        case "onScrollEnd":
          l != null && P("scrollend", e);
          break;
        case "onClick":
          l != null && (e.onclick = Fa);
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
          if (!bc.hasOwnProperty(t))
            e: {
              if (t[0] === "o" && t[1] === "n" && (o = t.endsWith("Capture"), a = t.slice(2, o ? t.length - 7 : void 0), u = e[_e] || null, u = u != null ? u[t] : null, typeof u == "function" && e.removeEventListener(a, u, o), typeof l == "function")) {
                typeof u != "function" && u !== null && (t in e ? e[t] = null : e.hasAttribute(t) && e.removeAttribute(t)), e.addEventListener(a, l, o);
                break e;
              }
              t in e ? e[t] = l : l === !0 ? e.setAttribute(t, "") : Uu(e, t, l);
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
          P("error", e), P("load", e);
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
          P("invalid", e);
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
          vc(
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
          P("invalid", e), l = s = u = null;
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
          a = u, t = s, e.multiple = !!l, a != null ? vl(e, !!l, a, !1) : t != null && vl(e, !!l, t, !0);
          return;
        case "textarea":
          P("invalid", e), u = o = l = null;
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
          kc(e, l, o, u);
          return;
        case "option":
          for (i in t)
            t.hasOwnProperty(i) && (l = t[i], l != null) && (i === "selected" ? e.selected = l && typeof l != "function" && typeof l != "symbol" : Z(e, a, i, l, t, null));
          return;
        case "dialog":
          P("beforetoggle", e), P("toggle", e), P("cancel", e), P("close", e);
          break;
        case "iframe":
        case "object":
          P("load", e);
          break;
        case "video":
        case "audio":
          for (l = 0; l < Fo.length; l++)
            P(Fo[l], e);
          break;
        case "image":
          P("error", e), P("load", e);
          break;
        case "details":
          P("toggle", e);
          break;
        case "embed":
        case "source":
        case "link":
          P("error", e), P("load", e);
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
          if (ji(a)) {
            for (g in t)
              t.hasOwnProperty(g) && (l = t[g], l !== void 0 && Oi(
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
    function Sg(e, a, t, l) {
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
            var L = t[m];
            if (t.hasOwnProperty(m) && L != null)
              switch (m) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  i = L;
                default:
                  l.hasOwnProperty(m) || Z(e, a, m, null, l, L);
              }
          }
          for (var c in l) {
            var m = l[c];
            if (L = t[c], l.hasOwnProperty(c) && (m != null || L != null))
              switch (c) {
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
                  m !== L && Z(
                    e,
                    a,
                    c,
                    m,
                    l,
                    L
                  );
              }
          }
          oi(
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
          m = s = f = c = null;
          for (u in t)
            if (i = t[u], t.hasOwnProperty(u) && i != null)
              switch (u) {
                case "value":
                  break;
                case "multiple":
                  m = i;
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
                  c = u;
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
          a = f, t = s, l = m, c != null ? vl(e, !!t, c, !1) : !!l != !!t && (a != null ? vl(e, !!t, a, !0) : vl(e, !!t, t ? [] : "", !1));
          return;
        case "textarea":
          m = c = null;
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
                  c = o;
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
                  o !== u && Z(e, a, s, o, l, u);
              }
          Ic(e, c, m);
          return;
        case "option":
          for (var w in t)
            c = t[w], t.hasOwnProperty(w) && c != null && !l.hasOwnProperty(w) && (w === "selected" ? e.selected = !1 : Z(
              e,
              a,
              w,
              null,
              l,
              c
            ));
          for (i in l)
            c = l[i], m = t[i], l.hasOwnProperty(i) && c !== m && (c != null || m != null) && (i === "selected" ? e.selected = c && typeof c != "function" && typeof c != "symbol" : Z(
              e,
              a,
              i,
              c,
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
            c = t[C], t.hasOwnProperty(C) && c != null && !l.hasOwnProperty(C) && Z(e, a, C, null, l, c);
          for (r in l)
            if (c = l[r], m = t[r], l.hasOwnProperty(r) && c !== m && (c != null || m != null))
              switch (r) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (c != null)
                    throw Error(S(137, a));
                  break;
                default:
                  Z(
                    e,
                    a,
                    r,
                    c,
                    l,
                    m
                  );
              }
          return;
        default:
          if (ji(a)) {
            for (var k in t)
              c = t[k], t.hasOwnProperty(k) && c !== void 0 && !l.hasOwnProperty(k) && Oi(
                e,
                a,
                k,
                void 0,
                l,
                c
              );
            for (g in l)
              c = l[g], m = t[g], !l.hasOwnProperty(g) || c === m || c === void 0 && m === void 0 || Oi(
                e,
                a,
                g,
                c,
                l,
                m
              );
            return;
          }
      }
      for (var p in t)
        c = t[p], t.hasOwnProperty(p) && c != null && !l.hasOwnProperty(p) && Z(e, a, p, null, l, c);
      for (L in l)
        c = l[L], m = t[L], !l.hasOwnProperty(L) || c === m || c == null && m == null || Z(e, a, L, c, l, m);
    }
    function Fn(e) {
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
    function Cg() {
      if (typeof performance.getEntriesByType == "function") {
        for (var e = 0, a = 0, t = performance.getEntriesByType("resource"), l = 0; l < t.length; l++) {
          var o = t[l], u = o.transferSize, s = o.initiatorType, f = o.duration;
          if (u && f && Fn(s)) {
            for (s = 0, f = o.responseEnd, l += 1; l < t.length; l++) {
              var i = t[l], r = i.startTime;
              if (r > f) break;
              var g = i.transferSize, L = i.initiatorType;
              g && Fn(L) && (i = i.responseEnd, s += g * (i < f ? 1 : (f - r) / (i - r)));
            }
            if (--l, a += 8 * (u + s) / (o.duration / 1e3), e++, 10 < e) break;
          }
        }
        if (0 < e) return a / e / 1e6;
      }
      return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
    }
    var Ei = null, Hi = null;
    function ws(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function Gn(e) {
      switch (e) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function Dm(e, a) {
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
    function Ui(e, a) {
      return e === "textarea" || e === "noscript" || typeof a.children == "string" || typeof a.children == "number" || typeof a.children == "bigint" || typeof a.dangerouslySetInnerHTML == "object" && a.dangerouslySetInnerHTML !== null && a.dangerouslySetInnerHTML.__html != null;
    }
    var Wf = null;
    function vg() {
      var e = window.event;
      return e && e.type === "popstate" ? e === Wf ? !1 : (Wf = e, !0) : (Wf = null, !1);
    }
    var Rm = typeof setTimeout == "function" ? setTimeout : void 0, Ig = typeof clearTimeout == "function" ? clearTimeout : void 0, _n = typeof Promise == "function" ? Promise : void 0, kg = typeof queueMicrotask == "function" ? queueMicrotask : typeof _n < "u" ? function(e) {
      return _n.resolve(null).then(e).catch(Ag);
    } : Rm;
    function Ag(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function At(e) {
      return e === "head";
    }
    function Xn(e, a) {
      var t = a, l = 0;
      do {
        var o = t.nextSibling;
        if (e.removeChild(t), o && o.nodeType === 8)
          if (t = o.data, t === "/$" || t === "/&") {
            if (l === 0) {
              e.removeChild(o), Pl(a);
              return;
            }
            l--;
          } else if (t === "$" || t === "$?" || t === "$~" || t === "$!" || t === "&")
            l++;
          else if (t === "html")
            Do(e.ownerDocument.documentElement);
          else if (t === "head") {
            t = e.ownerDocument.head, Do(t);
            for (var u = t.firstChild; u; ) {
              var s = u.nextSibling, f = u.nodeName;
              u[Zo] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && u.rel.toLowerCase() === "stylesheet" || t.removeChild(u), u = s;
            }
          } else
            t === "body" && Do(e.ownerDocument.body);
        t = o;
      } while (t);
      Pl(a);
    }
    function Vn(e, a) {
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
    function zi(e) {
      var a = e.firstChild;
      for (a && a.nodeType === 10 && (a = a.nextSibling); a; ) {
        var t = a;
        switch (a = a.nextSibling, t.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            zi(t), Yi(t);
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
    function Mg(e, a, t, l) {
      for (; e.nodeType === 1; ) {
        var o = t;
        if (e.nodeName.toLowerCase() !== a.toLowerCase()) {
          if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
            break;
        } else if (l) {
          if (!e[Zo])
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
        if (e = na(e.nextSibling), e === null) break;
      }
      return null;
    }
    function Tg(e, a, t) {
      if (a === "") return null;
      for (; e.nodeType !== 3; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = na(e.nextSibling), e === null)) return null;
      return e;
    }
    function Om(e, a) {
      for (; e.nodeType !== 8; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = na(e.nextSibling), e === null)) return null;
      return e;
    }
    function qi(e) {
      return e.data === "$?" || e.data === "$~";
    }
    function Ni(e) {
      return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
    }
    function Bg(e, a) {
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
    function na(e) {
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
    var Pi = null;
    function Wn(e) {
      e = e.nextSibling;
      for (var a = 0; e; ) {
        if (e.nodeType === 8) {
          var t = e.data;
          if (t === "/$" || t === "/&") {
            if (a === 0)
              return na(e.nextSibling);
            a--;
          } else
            t !== "$" && t !== "$!" && t !== "$?" && t !== "$~" && t !== "&" || a++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function Kn(e) {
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
    function Em(e, a, t) {
      switch (a = ws(t), e) {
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
    function Do(e) {
      for (var a = e.attributes; a.length; )
        e.removeAttributeNode(a[0]);
      Yi(e);
    }
    var ca = /* @__PURE__ */ new Map(), Yn = /* @__PURE__ */ new Set();
    function bs(e) {
      return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
    }
    var Qa = W.d;
    W.d = {
      f: Dg,
      r: Rg,
      D: Og,
      C: Eg,
      L: Hg,
      m: Ug,
      X: qg,
      S: zg,
      M: Ng
    };
    function Dg() {
      var e = Qa.f(), a = qs();
      return e || a;
    }
    function Rg(e) {
      var a = Gl(e);
      a !== null && a.tag === 5 && a.type === "form" ? Ap(a) : Qa.r(e);
    }
    var Wl = typeof document > "u" ? null : document;
    function Hm(e, a, t) {
      var l = Wl;
      if (l && typeof a == "string" && a) {
        var o = fa(a);
        o = 'link[rel="' + e + '"][href="' + o + '"]', typeof t == "string" && (o += '[crossorigin="' + t + '"]'), Yn.has(o) || (Yn.add(o), e = { rel: e, crossOrigin: t, href: a }, l.querySelector(o) === null && (a = l.createElement("link"), Be(a, "link", e), Ce(a), l.head.appendChild(a)));
      }
    }
    function Og(e) {
      Qa.D(e), Hm("dns-prefetch", e, null);
    }
    function Eg(e, a) {
      Qa.C(e, a), Hm("preconnect", e, a);
    }
    function Hg(e, a, t) {
      Qa.L(e, a, t);
      var l = Wl;
      if (l && e && a) {
        var o = 'link[rel="preload"][as="' + fa(a) + '"]';
        a === "image" && t && t.imageSrcSet ? (o += '[imagesrcset="' + fa(
          t.imageSrcSet
        ) + '"]', typeof t.imageSizes == "string" && (o += '[imagesizes="' + fa(
          t.imageSizes
        ) + '"]')) : o += '[href="' + fa(e) + '"]';
        var u = o;
        switch (a) {
          case "style":
            u = Nl(e);
            break;
          case "script":
            u = Kl(e);
        }
        ca.has(u) || (e = le(
          {
            rel: "preload",
            href: a === "image" && t && t.imageSrcSet ? void 0 : e,
            as: a
          },
          t
        ), ca.set(u, e), l.querySelector(o) !== null || a === "style" && l.querySelector(tu(u)) || a === "script" && l.querySelector(lu(u)) || (a = l.createElement("link"), Be(a, "link", e), Ce(a), l.head.appendChild(a)));
      }
    }
    function Ug(e, a) {
      Qa.m(e, a);
      var t = Wl;
      if (t && e) {
        var l = a && typeof a.as == "string" ? a.as : "script", o = 'link[rel="modulepreload"][as="' + fa(l) + '"][href="' + fa(e) + '"]', u = o;
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            u = Kl(e);
        }
        if (!ca.has(u) && (e = le({ rel: "modulepreload", href: e }, a), ca.set(u, e), t.querySelector(o) === null)) {
          switch (l) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (t.querySelector(lu(u)))
                return;
          }
          l = t.createElement("link"), Be(l, "link", e), Ce(l), t.head.appendChild(l);
        }
      }
    }
    function zg(e, a, t) {
      Qa.S(e, a, t);
      var l = Wl;
      if (l && e) {
        var o = Cl(l).hoistableStyles, u = Nl(e);
        a = a || "default";
        var s = o.get(u);
        if (!s) {
          var f = { loading: 0, preload: null };
          if (s = l.querySelector(
            tu(u)
          ))
            f.loading = 5;
          else {
            e = le(
              { rel: "stylesheet", href: e, "data-precedence": a },
              t
            ), (t = ca.get(u)) && Or(e, t);
            var i = s = l.createElement("link");
            Ce(i), Be(i, "link", e), i._p = new Promise(function(r, g) {
              i.onload = r, i.onerror = g;
            }), i.addEventListener("load", function() {
              f.loading |= 1;
            }), i.addEventListener("error", function() {
              f.loading |= 2;
            }), f.loading |= 4, Ku(s, a, l);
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
    function qg(e, a) {
      Qa.X(e, a);
      var t = Wl;
      if (t && e) {
        var l = Cl(t).hoistableScripts, o = Kl(e), u = l.get(o);
        u || (u = t.querySelector(lu(o)), u || (e = le({ src: e, async: !0 }, a), (a = ca.get(o)) && Er(e, a), u = t.createElement("script"), Ce(u), Be(u, "link", e), t.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, l.set(o, u));
      }
    }
    function Ng(e, a) {
      Qa.M(e, a);
      var t = Wl;
      if (t && e) {
        var l = Cl(t).hoistableScripts, o = Kl(e), u = l.get(o);
        u || (u = t.querySelector(lu(o)), u || (e = le({ src: e, async: !0, type: "module" }, a), (a = ca.get(o)) && Er(e, a), u = t.createElement("script"), Ce(u), Be(u, "link", e), t.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, l.set(o, u));
      }
    }
    function jn(e, a, t, l) {
      var o = (o = pt.current) ? bs(o) : null;
      if (!o) throw Error(S(446));
      switch (e) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof t.precedence == "string" && typeof t.href == "string" ? (a = Nl(t.href), t = Cl(
            o
          ).hoistableStyles, l = t.get(a), l || (l = {
            type: "style",
            instance: null,
            count: 0,
            state: null
          }, t.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (t.rel === "stylesheet" && typeof t.href == "string" && typeof t.precedence == "string") {
            e = Nl(t.href);
            var u = Cl(
              o
            ).hoistableStyles, s = u.get(e);
            if (s || (o = o.ownerDocument || o, s = {
              type: "stylesheet",
              instance: null,
              count: 0,
              state: { loading: 0, preload: null }
            }, u.set(e, s), (u = o.querySelector(
              tu(e)
            )) && !u._p && (s.instance = u, s.state.loading = 5), ca.has(e) || (t = {
              rel: "preload",
              as: "style",
              href: t.href,
              crossOrigin: t.crossOrigin,
              integrity: t.integrity,
              media: t.media,
              hrefLang: t.hrefLang,
              referrerPolicy: t.referrerPolicy
            }, ca.set(e, t), u || Pg(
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
          return a = t.async, t = t.src, typeof t == "string" && a && typeof a != "function" && typeof a != "symbol" ? (a = Kl(t), t = Cl(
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
    function Nl(e) {
      return 'href="' + fa(e) + '"';
    }
    function tu(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function Um(e) {
      return le({}, e, {
        "data-precedence": e.precedence,
        precedence: null
      });
    }
    function Pg(e, a, t, l) {
      e.querySelector('link[rel="preload"][as="style"][' + a + "]") ? l.loading = 1 : (a = e.createElement("link"), l.preload = a, a.addEventListener("load", function() {
        return l.loading |= 1;
      }), a.addEventListener("error", function() {
        return l.loading |= 2;
      }), Be(a, "link", t), Ce(a), e.head.appendChild(a));
    }
    function Kl(e) {
      return '[src="' + fa(e) + '"]';
    }
    function lu(e) {
      return "script[async]" + e;
    }
    function Zn(e, a, t) {
      if (a.count++, a.instance === null)
        switch (a.type) {
          case "style":
            var l = e.querySelector(
              'style[data-href~="' + fa(t.href) + '"]'
            );
            if (l)
              return a.instance = l, Ce(l), l;
            var o = le({}, t, {
              "data-href": t.href,
              "data-precedence": t.precedence,
              href: null,
              precedence: null
            });
            return l = (e.ownerDocument || e).createElement(
              "style"
            ), Ce(l), Be(l, "style", o), Ku(l, t.precedence, e), a.instance = l;
          case "stylesheet":
            o = Nl(t.href);
            var u = e.querySelector(
              tu(o)
            );
            if (u)
              return a.state.loading |= 4, a.instance = u, Ce(u), u;
            l = Um(t), (o = ca.get(o)) && Or(l, o), u = (e.ownerDocument || e).createElement("link"), Ce(u);
            var s = u;
            return s._p = new Promise(function(f, i) {
              s.onload = f, s.onerror = i;
            }), Be(u, "link", l), a.state.loading |= 4, Ku(u, t.precedence, e), a.instance = u;
          case "script":
            return u = Kl(t.src), (o = e.querySelector(
              lu(u)
            )) ? (a.instance = o, Ce(o), o) : (l = t, (o = ca.get(u)) && (l = le({}, t), Er(l, o)), e = e.ownerDocument || e, o = e.createElement("script"), Ce(o), Be(o, "link", l), e.head.appendChild(o), a.instance = o);
          case "void":
            return null;
          default:
            throw Error(S(443, a.type));
        }
      else
        a.type === "stylesheet" && (a.state.loading & 4) === 0 && (l = a.instance, a.state.loading |= 4, Ku(l, t.precedence, e));
      return a.instance;
    }
    function Ku(e, a, t) {
      for (var l = t.querySelectorAll(
        'link[rel="stylesheet"][data-precedence],style[data-precedence]'
      ), o = l.length ? l[l.length - 1] : null, u = o, s = 0; s < l.length; s++) {
        var f = l[s];
        if (f.dataset.precedence === a) u = f;
        else if (u !== o) break;
      }
      u ? u.parentNode.insertBefore(e, u.nextSibling) : (a = t.nodeType === 9 ? t.head : t, a.insertBefore(e, a.firstChild));
    }
    function Or(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.title == null && (e.title = a.title);
    }
    function Er(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.integrity == null && (e.integrity = a.integrity);
    }
    var Yu = null;
    function Qn(e, a, t) {
      if (Yu === null) {
        var l = /* @__PURE__ */ new Map(), o = Yu = /* @__PURE__ */ new Map();
        o.set(t, l);
      } else
        o = Yu, l = o.get(t), l || (l = /* @__PURE__ */ new Map(), o.set(t, l));
      if (l.has(e)) return l;
      for (l.set(e, null), t = t.getElementsByTagName(e), o = 0; o < t.length; o++) {
        var u = t[o];
        if (!(u[Zo] || u[Ae] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
          var s = u.getAttribute(a) || "";
          s = e + s;
          var f = l.get(s);
          f ? f.push(u) : l.set(s, [u]);
        }
      }
      return l;
    }
    function Jn(e, a, t) {
      e = e.ownerDocument || e, e.head.insertBefore(
        t,
        a === "title" ? e.querySelector("head > title") : null
      );
    }
    function Fg(e, a, t) {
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
    function zm(e) {
      return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
    }
    function Gg(e, a, t, l) {
      if (t.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (t.state.loading & 4) === 0) {
        if (t.instance === null) {
          var o = Nl(l.href), u = a.querySelector(
            tu(o)
          );
          if (u) {
            a = u._p, a !== null && typeof a == "object" && typeof a.then == "function" && (e.count++, e = Ss.bind(e), a.then(e, e)), t.state.loading |= 4, t.instance = u, Ce(u);
            return;
          }
          u = a.ownerDocument || a, l = Um(l), (o = ca.get(o)) && Or(l, o), u = u.createElement("link"), Ce(u);
          var s = u;
          s._p = new Promise(function(f, i) {
            s.onload = f, s.onerror = i;
          }), Be(u, "link", l), t.instance = u;
        }
        e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(t, a), (a = t.state.preload) && (t.state.loading & 3) === 0 && (e.count++, t = Ss.bind(e), a.addEventListener("load", t), a.addEventListener("error", t));
      }
    }
    var Kf = 0;
    function _g(e, a) {
      return e.stylesheets && e.count === 0 && ju(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(t) {
        var l = setTimeout(function() {
          if (e.stylesheets && ju(e, e.stylesheets), e.unsuspend) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        }, 6e4 + a);
        0 < e.imgBytes && Kf === 0 && (Kf = 62500 * Cg());
        var o = setTimeout(
          function() {
            if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ju(e, e.stylesheets), e.unsuspend)) {
              var u = e.unsuspend;
              e.unsuspend = null, u();
            }
          },
          (e.imgBytes > Kf ? 50 : 800) + a
        );
        return e.unsuspend = t, function() {
          e.unsuspend = null, clearTimeout(l), clearTimeout(o);
        };
      } : null;
    }
    function Ss() {
      if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
        if (this.stylesheets) ju(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          this.unsuspend = null, e();
        }
      }
    }
    var Cs = null;
    function ju(e, a) {
      e.stylesheets = null, e.unsuspend !== null && (e.count++, Cs = /* @__PURE__ */ new Map(), a.forEach(Xg, e), Cs = null, Ss.call(e));
    }
    function Xg(e, a) {
      if (!(a.state.loading & 4)) {
        var t = Cs.get(e);
        if (t) var l = t.get(null);
        else {
          t = /* @__PURE__ */ new Map(), Cs.set(e, t);
          for (var o = e.querySelectorAll(
            "link[data-precedence],style[data-precedence]"
          ), u = 0; u < o.length; u++) {
            var s = o[u];
            (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (t.set(s.dataset.precedence, s), l = s);
          }
          l && t.set(null, l);
        }
        o = a.instance, s = o.getAttribute("data-precedence"), u = t.get(s) || l, u === l && t.set(null, o), t.set(s, o), this.count++, l = Ss.bind(this), o.addEventListener("load", l), o.addEventListener("error", l), u ? u.parentNode.insertBefore(o, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(o, e.firstChild)), a.state.loading |= 4;
      }
    }
    var _o = {
      $$typeof: Pa,
      Provider: null,
      Consumer: null,
      _currentValue: zt,
      _currentValue2: zt,
      _threadCount: 0
    };
    function Vg(e, a, t, l, o, u, s, f, i) {
      this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = xf(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = xf(0), this.hiddenUpdates = xf(null), this.identifierPrefix = l, this.onUncaughtError = o, this.onCaughtError = u, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = i, this.incompleteTransitions = /* @__PURE__ */ new Map();
    }
    function qm(e, a, t, l, o, u, s, f, i, r, g, L) {
      return e = new Vg(
        e,
        a,
        t,
        s,
        i,
        r,
        g,
        L,
        f
      ), a = 1, u === !0 && (a |= 24), u = Ke(3, null, null, a), e.current = u, u.stateNode = e, a = sr(), a.refCount++, e.pooledCache = a, a.refCount++, u.memoizedState = {
        element: l,
        isDehydrated: t,
        cache: a
      }, rr(u), e;
    }
    function Nm(e) {
      return e ? (e = xl, e) : xl;
    }
    function Pm(e, a, t, l, o, u) {
      o = Nm(o), l.context === null ? l.context = o : l.pendingContext = o, l = ht(a), l.payload = { element: t }, u = u === void 0 ? null : u, u !== null && (l.callback = u), t = gt(e, l, a), t !== null && (Ge(t, e, a), Co(t, e, a));
    }
    function $n(e, a) {
      if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var t = e.retryLane;
        e.retryLane = t !== 0 && t < a ? t : a;
      }
    }
    function Hr(e, a) {
      $n(e, a), (e = e.alternate) && $n(e, a);
    }
    function Fm(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = Zt(e, 67108864);
        a !== null && Ge(a, e, 67108864), Hr(e, 67108864);
      }
    }
    function ec(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = Je();
        a = Wi(a);
        var t = Zt(e, a);
        t !== null && Ge(t, e, a), Hr(e, a);
      }
    }
    var vs = !0;
    function Wg(e, a, t, l) {
      var o = O.T;
      O.T = null;
      var u = W.p;
      try {
        W.p = 2, Ur(e, a, t, l);
      } finally {
        W.p = u, O.T = o;
      }
    }
    function Kg(e, a, t, l) {
      var o = O.T;
      O.T = null;
      var u = W.p;
      try {
        W.p = 8, Ur(e, a, t, l);
      } finally {
        W.p = u, O.T = o;
      }
    }
    function Ur(e, a, t, l) {
      if (vs) {
        var o = Fi(l);
        if (o === null)
          Vf(
            e,
            a,
            l,
            Is,
            t
          ), ac(e, l);
        else if (jg(
          o,
          e,
          a,
          t,
          l
        ))
          l.stopPropagation();
        else if (ac(e, l), a & 4 && -1 < Yg.indexOf(e)) {
          for (; o !== null; ) {
            var u = Gl(o);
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
                      ka(u), (V & 6) === 0 && (ms = je() + 500, au(0, !1));
                    }
                  }
                  break;
                case 31:
                case 13:
                  f = Zt(u, 2), f !== null && Ge(f, u, 2), qs(), Hr(u, 2);
              }
            if (u = Fi(l), u === null && Vf(
              e,
              a,
              l,
              Is,
              t
            ), u === o) break;
            o = u;
          }
          o !== null && l.stopPropagation();
        } else
          Vf(
            e,
            a,
            l,
            null,
            t
          );
      }
    }
    function Fi(e) {
      return e = Zi(e), zr(e);
    }
    var Is = null;
    function zr(e) {
      if (Is = null, e = pl(e), e !== null) {
        var a = Wo(e);
        if (a === null) e = null;
        else {
          var t = a.tag;
          if (t === 13) {
            if (e = fc(a), e !== null) return e;
            e = null;
          } else if (t === 31) {
            if (e = ic(a), e !== null) return e;
            e = null;
          } else if (t === 3) {
            if (a.stateNode.current.memoizedState.isDehydrated)
              return a.tag === 3 ? a.stateNode.containerInfo : null;
            e = null;
          } else a !== e && (e = null);
        }
      }
      return Is = e, null;
    }
    function Gm(e) {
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
          switch (H1()) {
            case cc:
              return 2;
            case pc:
              return 8;
            case es:
            case U1:
              return 32;
            case mc:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Gi = !1, xt = null, wt = null, bt = null, Xo = /* @__PURE__ */ new Map(), Vo = /* @__PURE__ */ new Map(), ft = [], Yg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
      " "
    );
    function ac(e, a) {
      switch (e) {
        case "focusin":
        case "focusout":
          xt = null;
          break;
        case "dragenter":
        case "dragleave":
          wt = null;
          break;
        case "mouseover":
        case "mouseout":
          bt = null;
          break;
        case "pointerover":
        case "pointerout":
          Xo.delete(a.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Vo.delete(a.pointerId);
      }
    }
    function co(e, a, t, l, o, u) {
      return e === null || e.nativeEvent !== u ? (e = {
        blockedOn: a,
        domEventName: t,
        eventSystemFlags: l,
        nativeEvent: u,
        targetContainers: [o]
      }, a !== null && (a = Gl(a), a !== null && Fm(a)), e) : (e.eventSystemFlags |= l, a = e.targetContainers, o !== null && a.indexOf(o) === -1 && a.push(o), e);
    }
    function jg(e, a, t, l, o) {
      switch (a) {
        case "focusin":
          return xt = co(
            xt,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "dragenter":
          return wt = co(
            wt,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "mouseover":
          return bt = co(
            bt,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "pointerover":
          var u = o.pointerId;
          return Xo.set(
            u,
            co(
              Xo.get(u) || null,
              e,
              a,
              t,
              l,
              o
            )
          ), !0;
        case "gotpointercapture":
          return u = o.pointerId, Vo.set(
            u,
            co(
              Vo.get(u) || null,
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
    function _m(e) {
      var a = pl(e.target);
      if (a !== null) {
        var t = Wo(a);
        if (t !== null) {
          if (a = t.tag, a === 13) {
            if (a = fc(t), a !== null) {
              e.blockedOn = a, zd(e.priority, function() {
                ec(t);
              });
              return;
            }
          } else if (a === 31) {
            if (a = ic(t), a !== null) {
              e.blockedOn = a, zd(e.priority, function() {
                ec(t);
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
    function Zu(e) {
      if (e.blockedOn !== null) return !1;
      for (var a = e.targetContainers; 0 < a.length; ) {
        var t = Fi(e.nativeEvent);
        if (t === null) {
          t = e.nativeEvent;
          var l = new t.constructor(
            t.type,
            t
          );
          si = l, t.target.dispatchEvent(l), si = null;
        } else
          return a = Gl(t), a !== null && Fm(a), e.blockedOn = t, !1;
        a.shift();
      }
      return !0;
    }
    function tc(e, a, t) {
      Zu(e) && t.delete(a);
    }
    function Zg() {
      Gi = !1, xt !== null && Zu(xt) && (xt = null), wt !== null && Zu(wt) && (wt = null), bt !== null && Zu(bt) && (bt = null), Xo.forEach(tc), Vo.forEach(tc);
    }
    function Eu(e, a) {
      e.blockedOn === a && (e.blockedOn = null, Gi || (Gi = !0, xe.unstable_scheduleCallback(
        xe.unstable_NormalPriority,
        Zg
      )));
    }
    var Hu = null;
    function lc(e) {
      Hu !== e && (Hu = e, xe.unstable_scheduleCallback(
        xe.unstable_NormalPriority,
        function() {
          Hu === e && (Hu = null);
          for (var a = 0; a < e.length; a += 3) {
            var t = e[a], l = e[a + 1], o = e[a + 2];
            if (typeof l != "function") {
              if (zr(l || t) === null)
                continue;
              break;
            }
            var u = Gl(t);
            u !== null && (e.splice(a, 3), a -= 3, Si(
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
    function Pl(e) {
      function a(i) {
        return Eu(i, e);
      }
      xt !== null && Eu(xt, e), wt !== null && Eu(wt, e), bt !== null && Eu(bt, e), Xo.forEach(a), Vo.forEach(a);
      for (var t = 0; t < ft.length; t++) {
        var l = ft[t];
        l.blockedOn === e && (l.blockedOn = null);
      }
      for (; 0 < ft.length && (t = ft[0], t.blockedOn === null); )
        _m(t), t.blockedOn === null && ft.shift();
      if (t = (e.ownerDocument || e).$$reactFormReplay, t != null)
        for (l = 0; l < t.length; l += 3) {
          var o = t[l], u = t[l + 1], s = o[_e] || null;
          if (typeof u == "function")
            s || lc(t);
          else if (s) {
            var f = null;
            if (u && u.hasAttribute("formAction")) {
              if (o = u, s = u[_e] || null)
                f = s.formAction;
              else if (zr(o) !== null) continue;
            } else f = s.action;
            typeof f == "function" ? t[l + 1] = f : (t.splice(l, 3), l -= 3), lc(t);
          }
        }
    }
    function Xm() {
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
    function qr(e) {
      this._internalRoot = e;
    }
    Fs.prototype.render = qr.prototype.render = function(e) {
      var a = this._internalRoot;
      if (a === null) throw Error(S(409));
      var t = a.current, l = Je();
      Pm(t, l, e, a, null, null);
    };
    Fs.prototype.unmount = qr.prototype.unmount = function() {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var a = e.containerInfo;
        Pm(e.current, 2, null, e, null, null), qs(), a[Fl] = null;
      }
    };
    function Fs(e) {
      this._internalRoot = e;
    }
    Fs.prototype.unstable_scheduleHydration = function(e) {
      if (e) {
        var a = xc();
        e = { blockedOn: null, target: e, priority: a };
        for (var t = 0; t < ft.length && a !== 0 && a < ft[t].priority; t++) ;
        ft.splice(t, 0, e), t === 0 && _m(e);
      }
    };
    var oc = uc.version;
    if (oc !== "19.2.8")
      throw Error(
        S(
          527,
          oc,
          "19.2.8"
        )
      );
    W.findDOMNode = function(e) {
      var a = e._reactInternals;
      if (a === void 0)
        throw typeof e.render == "function" ? Error(S(188)) : (e = Object.keys(e).join(","), Error(S(268, e)));
      return e = M1(a), e = e !== null ? rc(e) : null, e = e === null ? null : e.stateNode, e;
    };
    var Qg = {
      bundleType: 0,
      version: "19.2.8",
      rendererPackageName: "react-dom",
      currentDispatcherRef: O,
      reconcilerVersion: "19.2.8"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (po = __REACT_DEVTOOLS_GLOBAL_HOOK__, !po.isDisabled && po.supportsFiber))
      try {
        Ko = po.inject(
          Qg
        ), Ze = po;
      } catch {
      }
    var po;
    Gs.createRoot = function(e, a) {
      if (!sc(e)) throw Error(S(299));
      var t = !1, l = "", o = Hp, u = Up, s = zp;
      return a != null && (a.unstable_strictMode === !0 && (t = !0), a.identifierPrefix !== void 0 && (l = a.identifierPrefix), a.onUncaughtError !== void 0 && (o = a.onUncaughtError), a.onCaughtError !== void 0 && (u = a.onCaughtError), a.onRecoverableError !== void 0 && (s = a.onRecoverableError)), a = qm(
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
        Xm
      ), e[Fl] = a.current, Rr(e), new qr(a);
    };
    Gs.hydrateRoot = function(e, a, t) {
      if (!sc(e)) throw Error(S(299));
      var l = !1, o = "", u = Hp, s = Up, f = zp, i = null;
      return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (o = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError), t.formState !== void 0 && (i = t.formState)), a = qm(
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
        Xm
      ), a.context = Nm(null), t = a.current, l = Je(), l = Wi(l), o = ht(l), o.callback = null, gt(t, o, l), t = l, a.current.lanes = t, jo(a, t), ka(a), e[Fl] = a.current, Rr(e), new Fs(a);
    };
    Gs.version = "19.2.8";
  });

  // node_modules/react-dom/client.js
  var Ym = xa((AL, Km) => {
    "use strict";
    function Wm() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Wm);
        } catch (e) {
          console.error(e);
        }
    }
    Wm(), Km.exports = Vm();
  });

  // node_modules/react/cjs/react-jsx-runtime.production.js
  var eh = xa((Ws) => {
    "use strict";
    var lL = /* @__PURE__ */ Symbol.for("react.transitional.element"), oL = /* @__PURE__ */ Symbol.for("react.fragment");
    function $m(e, a, t) {
      var l = null;
      if (t !== void 0 && (l = "" + t), a.key !== void 0 && (l = "" + a.key), "key" in a) {
        t = {};
        for (var o in a)
          o !== "key" && (t[o] = a[o]);
      } else t = a;
      return a = t.ref, {
        $$typeof: lL,
        type: e,
        key: l,
        ref: a !== void 0 ? a : null,
        props: t
      };
    }
    Ws.Fragment = oL;
    Ws.jsx = $m;
    Ws.jsxs = $m;
  });

  // node_modules/react/jsx-runtime.js
  var th = xa((PL, ah) => {
    "use strict";
    ah.exports = eh();
  });

  // shopify/runtime/client.tsx
  var Dt = Le(ce()), $h = Le(Ym());

  // src/components/storefront/Storefront.tsx
  var Oe = Le(ce());

  // shopify/runtime/router.tsx
  var uu = Le(ce());

  // src/components/storefront/launch-styles.ts
  var jm = [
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
  var Zm = {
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
  var Qm = {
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
  var Jm = [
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
  var De = (e) => `/storefront/shoot/${e}.webp`, Nr = {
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
  for (let { sku: e, front: a, back: t } of Jm)
    Nr[e] = [
      { src: a, label: "On model \xB7 front", status: "generated", view: "front" },
      { src: t, label: "On model \xB7 back", status: "generated", view: "back" }
    ];

  // src/components/storefront/catalog.ts
  var ou = ["men", "women", "unisex"], eL = {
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
  }, aL = {
    m02: { mark: "WON OF ONE wordmark", detail: "Full WON OF ONE wordmark on the front hem" },
    m03: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    w03: { mark: "WON OF ONE wordmark", detail: "WON OF ONE wordmark treatment" },
    w04: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    u01: { mark: "WO1 chest logo", detail: "WO1 chest logo" },
    u02: { mark: "WON OF ONE wordmark", detail: "WON OF ONE chest wordmark" }
  }, Ie = jm.map((e) => ({
    styleId: e.id,
    id: e.slug,
    ...Zm[e.id],
    category: eL[e.id],
    audience: e.group,
    price: e.priceMinor,
    treatment: aL[e.id],
    variants: e.colours.map((a) => {
      let t = "backImage" in a ? a.backImage : void 0, l = t ? "photo" : a.image.includes("colour-preview") ? "preview" : "placeholder", o = Nr[a.sku], u = Qm[a.sku], s = e.id === "m01" ? `/storefront/shoot/m01-${a.name.toLowerCase().replaceAll(" ", "-")}-product-` : void 0, f = [
        ...o ?? [],
        ...u ? [{ src: u, label: "Product \xB7 front", status: "mockup", view: "front" }] : !o || l !== "placeholder" ? [{ src: s ? `${s}front.webp` : a.image, label: o ? "Product \xB7 front" : t ? "Front" : "Product", status: l }] : [],
        ...t ? [{ src: s ? `${s}back.webp` : t, label: o ? "Product \xB7 back" : "Back", status: l }] : []
      ];
      return { ...a, image: f[0].src, backImage: o?.find((i) => i.view === "back")?.src ?? t, photos: f, mediaStatus: f[0].status };
    })
  }));
  function Fr(e) {
    return "backImage" in e && typeof e.backImage == "string" ? e.backImage : void 0;
  }
  function _s(e) {
    return ou.some((a) => a === e);
  }
  function tL(e, a) {
    return _s(a) && (e.audience === "Unisex" || e.audience.toLowerCase() === a);
  }
  function Xs(e) {
    return Ie.filter((a) => tL(a, e));
  }
  function Vs(e) {
    return [...new Set(Xs(e).map((a) => a.category))];
  }
  var Gr = (e) => new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    currencyDisplay: "code"
  }).format(e / 100), Pr = { "/storefront/court.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-court.jpg?v=1796001113", "/storefront/hanger-rotations/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-side.webp?v=1796001112", "/storefront/hero/studio-intro-end.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112", "/storefront/hero/studio-intro-start.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", "/storefront/instagram/DcCNBKaylHX.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DcCNBKaylHX.jpg?v=1796001112", "/storefront/instagram/Dd1zvRQKQM9.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd1zvRQKQM9.jpg?v=1796001112", "/storefront/instagram/Dd624wVix7l.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd624wVix7l.jpg?v=1796001112", "/storefront/instagram/DdmOLtmI7Hz.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DdmOLtmI7Hz.jpg?v=1796001112", "/storefront/instagram/Ddr0TtNyjuC.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddr0TtNyjuC.jpg?v=1796001112", "/storefront/instagram/Ddz5Hofifcu.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddz5Hofifcu.jpg?v=1796001112", "/storefront/logo.png": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-logo.png?v=1796001112", "/storefront/products/m03-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-blue.webp?v=1796001112", "/storefront/products/m03-light-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-light-gray.webp?v=1796001112", "/storefront/products/m04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-black.webp?v=1796001112", "/storefront/products/m04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-white.webp?v=1796001112", "/storefront/products/m05-beige.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-beige.webp?v=1796001112", "/storefront/products/m05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-black.webp?v=1796001112", "/storefront/products/m05-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-white.webp?v=1796001112", "/storefront/products/u01-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-charcoal.webp?v=1796001112", "/storefront/products/u01-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-dark-blue.webp?v=1796001112", "/storefront/products/u01-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-white.webp?v=1796001112", "/storefront/products/u02-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-charcoal.webp?v=1796001112", "/storefront/products/u02-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-dark-blue.webp?v=1796001112", "/storefront/products/u02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-white.webp?v=1796001112", "/storefront/products/w01-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-coffee-brown.webp?v=1796001112", "/storefront/products/w01-royal-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-royal-blue.webp?v=1796001112", "/storefront/products/w01-wine-red.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-wine-red.webp?v=1796001112", "/storefront/products/w02-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-black.webp?v=1796001112", "/storefront/products/w02-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-coffee-brown.webp?v=1796001112", "/storefront/products/w02-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-navy-blue.webp?v=1796001112", "/storefront/products/w02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-white.webp?v=1796001112", "/storefront/products/w03-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-black.webp?v=1796001112", "/storefront/products/w03-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-brown.webp?v=1796001112", "/storefront/products/w03-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-purple.webp?v=1796001112", "/storefront/products/w03-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-navy-blue.webp?v=1796001112", "/storefront/products/w03-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-pink.webp?v=1796001112", "/storefront/products/w03-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-white.webp?v=1796001112", "/storefront/products/w04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-black.webp?v=1796001112", "/storefront/products/w04-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-brown.webp?v=1796001112", "/storefront/products/w04-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-purple.webp?v=1796001112", "/storefront/products/w04-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-navy-blue.webp?v=1796001112", "/storefront/products/w04-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-pink.webp?v=1796001112", "/storefront/products/w04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-white.webp?v=1796001113", "/storefront/products/w05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-black.webp?v=1796001112", "/storefront/products/w05-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-brown.webp?v=1796001112", "/storefront/products/w05-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-heather-gray.webp?v=1796001112", "/storefront/products/w05-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-pink.webp?v=1796001112", "/storefront/products/w06-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-black.webp?v=1796001112", "/storefront/products/w06-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-brown.webp?v=1796001112", "/storefront/products/w06-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-heather-gray.webp?v=1796001112", "/storefront/products/w06-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-pink.webp?v=1796001112", "/storefront/products/w07-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-black.webp?v=1796001112", "/storefront/products/w07-caramel.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-caramel.webp?v=1796001112", "/storefront/products/w07-khaki.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-khaki.webp?v=1796001112", "/storefront/products/w07-light-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-light-purple.webp?v=1796001112", "/storefront/products/w07-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-pink.webp?v=1796001112", "/storefront/products/w08-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-black.webp?v=1796001112", "/storefront/products/w08-caramel.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-caramel.webp?v=1796001112", "/storefront/products/w08-khaki.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-khaki.webp?v=1796001112", "/storefront/products/w08-light-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-light-purple.webp?v=1796001112", "/storefront/products/w08-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-pink.webp?v=1796001112", "/storefront/shoot/boxy-black-wo1-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-boxy-black-wo1-back-studio-v2.webp?v=1796020925", "/storefront/shoot/boxy-black-wo1-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wo1-front.webp?v=1796001112", "/storefront/shoot/boxy-black-wordmark-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-boxy-black-wordmark-back-studio-v2.webp?v=1796020931", "/storefront/shoot/boxy-black-wordmark-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wordmark-front.webp?v=1796001112", "/storefront/shoot/m01-black-action.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-m01-black-action-studio-v2.webp?v=1796020914", "/storefront/shoot/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-back.webp?v=1796001112", "/storefront/shoot/m01-black-detail.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-detail.webp?v=1796001112", "/storefront/shoot/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-front.webp?v=1796001112", "/storefront/shoot/m01-black-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-back.webp?v=1796001112", "/storefront/shoot/m01-black-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-front.webp?v=1796001112", "/storefront/shoot/m01-light-gray-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-back.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-full-body.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-navy-full-body-studio-v2.webp?v=1796020899", "/storefront/shoot/m01-navy-blue-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-front.webp?v=1796001112", "/storefront/shoot/m01-white-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-white-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-back.webp?v=1796001112", "/storefront/shoot/m01-white-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-front.webp?v=1796001112", "/storefront/shoot/m02-black-front-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-front-retouched.webp?v=1796001112", "/storefront/shoot/m02-black-outfit-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-outfit-retouched.webp?v=1796001112", "/storefront/shoot/m03-black-back-outfit.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-m03-black-back-outfit-studio-v2.webp?v=1796020920", "/storefront/shoot/m03-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m03-black-front.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-back.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-front.webp?v=1796001112", "/storefront/womens/w01-royal-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-back.webp?v=1796001112", "/storefront/womens/w01-royal-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-front.webp?v=1796001112", "/storefront/womens/w04-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-back.webp?v=1796001112", "/storefront/womens/w04-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-front.webp?v=1796001112", "/storefront/womens/w06-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-back.webp?v=1796001112", "/storefront/womens/w06-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-black.mp4": "https://cdn.shopify.com/videos/c/vp/722b63f4d406424399a7c09ab56c403c/722b63f4d406424399a7c09ab56c403c.SD-480p-0.9Mbps-103236560.mp4", "/storefront/hanger-rotations/m01-light-gray.mp4": "https://cdn.shopify.com/videos/c/vp/5f87699f9bd74b178baeaf0482e11839/5f87699f9bd74b178baeaf0482e11839.SD-480p-0.9Mbps-103236561.mp4", "/storefront/hanger-rotations/m01-navy-blue.mp4": "https://cdn.shopify.com/videos/c/vp/47509e8995f34232a34ea08cf6e53a47/47509e8995f34232a34ea08cf6e53a47.SD-480p-0.9Mbps-103236562.mp4", "/storefront/hanger-rotations/m01-white.mp4": "https://cdn.shopify.com/videos/c/vp/da528d23332c41478e8dee2953b8b36a/da528d23332c41478e8dee2953b8b36a.SD-480p-0.9Mbps-103236565.mp4", "/storefront/hero/studio-intro.mp4": "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4", "/storefront/hanger-rotations/rail/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-back.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue.mp4?v=1796066226", "/storefront/hanger-rotations/rail/m01-white-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-back.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white.mp4?v=1796066226", "/storefront/hanger-rotations/rail/m05-beige-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m05-beige-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/m05-beige.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige.mp4?v=1796066226", "/storefront/hanger-rotations/rail/u01-charcoal-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/u01-charcoal-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/u01-charcoal.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal.mp4?v=1796066226", "/storefront/hanger-rotations/rail/w03-pink-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w03-pink-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w03-pink.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink.mp4?v=1796066226", "/storefront/hanger-rotations/rail/w05-heather-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w05-heather-gray-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w05-heather-gray.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray.mp4?v=1796066226", "/storefront/hanger-rotations/rail/w06-brown-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w06-brown-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w06-brown.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown.mp4?v=1796066227", "/storefront/hanger-rotations/rail/w07-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w07-black-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w07-black.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black.mp4?v=1796066210" };
  for (let e of Ie) for (let a of e.variants) {
    a.image = Pr[a.image] || a.image, a.backImage && (a.backImage = Pr[a.backImage] || a.backImage);
    for (let t of a.photos) t.src = Pr[t.src] || t.src;
  }

  // shopify/runtime/jsx-runtime.ts
  var se = Le(th());

  // shopify/media-dimensions.json
  var lh = {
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
  var oh = lh;
  function uh(e, a) {
    let t = a;
    return e === "img" && t && typeof t.src == "string" && oh[t.src] ? { ...oh[t.src], ...t } : t;
  }
  var n = (e, a, t) => (0, se.jsx)(e, uh(e, a), t), x = (e, a, t) => (0, se.jsxs)(e, uh(e, a), t);

  // shopify/runtime/router.tsx
  function _r(e) {
    if (!e.startsWith("/") || e.startsWith("//")) return e;
    let a = new URL(e, "https://wonof1.com"), t = a.pathname.split("/").filter(Boolean);
    return t[0] === "product" && t[2] ? (a.pathname = "/products/" + t[2], a.searchParams.set("department", t[1])) : ["men", "women", "unisex"].includes(t[0]) && (a.pathname = "/pages/" + t[0], t[1] && a.searchParams.set("category", decodeURIComponent(t[1]))), a.pathname + a.search + a.hash;
  }
  function Xr(e) {
    let a = /^\/pages\/(men|women|unisex)$/.exec(e.pathname);
    if (a) return "/" + a[1] + (e.searchParams.get("category") ? "/" + encodeURIComponent(e.searchParams.get("category")) : "");
    let t = /^\/(?:pages\/shop-|products\/)([^/]+)$/.exec(e.pathname);
    if (t) {
      let l = Ie.find((s) => s.id === t[1]), o = e.searchParams.get("department"), u = l?.audience === "Unisex" && ["men", "women", "unisex"].includes(o ?? "") ? o : l?.audience.toLowerCase();
      return l ? `/product/${u}/${l.id}` : "/";
    }
    return "/";
  }
  var Vr = (0, uu.createContext)({ path: "/", router: { push() {
  } } });
  function sh({ path: e, router: a, children: t }) {
    return /* @__PURE__ */ n(Vr.Provider, { value: { path: e, router: a }, children: t });
  }
  var fh = () => (0, uu.useContext)(Vr).path, Wr = () => (0, uu.useContext)(Vr).router;
  function K({ href: e, children: a, onClick: t, prefetch: l, scroll: o, replace: u, ...s }) {
    let f = Wr();
    return /* @__PURE__ */ n("a", { ...s, href: _r(e), "data-store-route": e, onClick: (i) => {
      t?.(i), !(i.defaultPrevented || i.button !== 0 || i.metaKey || i.ctrlKey || i.shiftKey || i.altKey || s.target === "_blank" || !e.startsWith("/") || e.startsWith("//")) && /^\/(?:$|#|men(?:\/|$)|women(?:\/|$)|unisex(?:\/|$)|product\/)/.test(e) && (i.preventDefault(), f.push(e, { scroll: o }));
    }, children: a });
  }

  // src/components/storefront/useProductTransitions.ts
  var jr = Le(ce());

  // src/components/storefront/motion.ts
  var Yl = "cubic-bezier(.22,.8,.2,1)";
  function Ja() {
    return typeof window > "u" ? !1 : matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("reduced") || new URLSearchParams(location.search).get("motion") === "reduce";
  }
  var Mt = () => Ja() ? "instant" : "smooth";

  // src/components/storefront/useProductTransitions.ts
  var we, Ks = /* @__PURE__ */ new Map();
  var Ys = Ja, Tt = 0.6, nh = `inset(${Tt}% ${Tt}% ${Tt}% ${Tt}%)`;
  function ih(e, a) {
    let t = e.split("/").filter(Boolean), l = a.split("/").filter(Boolean);
    return e !== a && ["men", "women"].includes(t[0]) && t[0] === l[0] && t.length <= 2 && l.length <= 2;
  }
  function jl(e) {
    let a = e.getBoundingClientRect(), t = Math.min(a.width / e.naturalWidth, a.height / e.naturalHeight), l = e.naturalWidth * t, o = e.naturalHeight * t;
    return { x: a.x + (a.width - l) / 2, y: a.y + (a.height - o) / 2, width: l, height: o };
  }
  function Kr() {
    let e = Array.from(document.querySelectorAll(".gallery img")), a = e[0] || null, t = 0;
    for (let l of e) {
      if (!l.naturalWidth) continue;
      let o = jl(l), u = Math.max(0, Math.min(innerHeight, o.y + o.height) - Math.max(0, o.y)) * Math.max(0, Math.min(innerWidth, o.x + o.width) - Math.max(0, o.x));
      u > t && (t = u, a = l);
    }
    return a;
  }
  function Zr(e) {
    if (e.hasAttribute("data-rail-product")) return e.closest(".clothing-rail")?.querySelector('[data-rail-visible="true"] img') || null;
    if (e.hasAttribute("data-quarterzip-product"))
      return e.closest(".qz-showcase")?.querySelector(".qz-worn") || null;
    let a = e.closest(".product-card")?.querySelector(".picture") || e, t = a.matches(":hover") ? a.querySelector("img.card-back") : null;
    return t?.complete && t.naturalWidth ? t : a.querySelector("img");
  }
  function Yr(e, a) {
    let t = e.closest(".picture, .gallery, .rail-face")?.getBoundingClientRect();
    if (!t) return nh;
    let l = Math.max(Tt, Math.max(0, t.top - a.y) / a.height * 100), o = Math.max(Tt, Math.max(0, a.x + a.width - t.right) / a.width * 100), u = Math.max(Tt, Math.max(0, a.y + a.height - t.bottom) / a.height * 100), s = Math.max(Tt, Math.max(0, t.left - a.x) / a.width * 100);
    return e.closest(".rail-face") && (e.style.clipPath === "inset(0px 50% 0px 0px)" && (o = Math.max(o, 50)), e.style.clipPath === "inset(0px 0px 0px 50%)" && (s = Math.max(s, 50))), `inset(${l}% ${o}% ${u}% ${s}%)`;
  }
  var rh = null, Jt;
  function sL(e, a) {
    we?.cancel();
    let t = jl(e), l = document.createElement("img");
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
    let s = [], f = null, i = null, r = "", g = !1, L = !1, c = () => {
      if (!g) {
        g = !0, s.forEach((w) => w.cancel()), l.remove(), o.remove(), i?.remove(), f && (f.style.visibility = r), clearTimeout(m), we?.cancel === c && (we = void 0);
        for (let w of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(w, c);
      }
    }, m = window.setTimeout(c, 2500);
    for (let w of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(w, c, { passive: !0, once: !0 });
    we = { href: a, cancel: c, arrive: async () => {
      if (L || g) return;
      if (L = !0, window.scrollTo({ top: 0, behavior: "instant" }), f = document.querySelector(".gallery img"), !f) {
        c();
        return;
      }
      if (r = f.style.visibility, f.style.visibility = "hidden", await f.decode().catch(() => {
      }), g || !f.naturalWidth) {
        c();
        return;
      }
      let w = jl(f), C = Math.min(w.width / (t.width * 0.5), w.height / (t.height * 0.4)), k = w.x + w.width / 2 - t.width * 0.5 * C - t.x, p = w.y + w.height / 2 - t.height * 0.36 * C - t.y, d = `translate(${k}px,${p}px) scale(${C})`;
      s.push(l.animate([
        { transform: "none", clipPath: "inset(0% 0% 0% 0%)" },
        { transform: d, clipPath: "inset(16% 25% 44% 25%)" }
      ], { duration: 850, easing: "cubic-bezier(.4,0,.16,1)", fill: "forwards" })), s.push(l.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 590, duration: 140, fill: "forwards" })), i = document.createElement("img"), i.src = f.currentSrc, i.alt = "", i.dataset.productTransition = "incoming", Object.assign(i.style, { position: "fixed", left: `${w.x}px`, top: `${w.y}px`, width: `${w.width}px`, height: `${w.height}px`, objectFit: "contain", zIndex: "91", pointerEvents: "none" }), document.body.append(i), s.push(o.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 80, duration: 460, easing: "ease-in-out", fill: "forwards" }));
      let h = i.animate([{ clipPath: "inset(0 0 100% 0)", transform: "scale(.98)" }, { clipPath: "inset(0 0 0% 0)", transform: "scale(1)" }], { delay: 460, duration: 440, easing: Yl, fill: "both" });
      s.push(h), h.finished.then(c, c);
    } };
  }
  function fL() {
    we?.cancel(), Jt = void 0;
  }
  function ch(e) {
    ph("/", e);
  }
  function ph(e, a) {
    if (fL(), Ys()) {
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
    let r = !1, g = [], L = () => {
      r || (r = !0, f.remove(), g.forEach((m) => m.cancel()), clearTimeout(c), we?.cancel === L && (we = void 0), window.removeEventListener("wheel", L), window.removeEventListener("touchstart", L));
    }, c = window.setTimeout(L, 1800);
    window.addEventListener("wheel", L, { passive: !0, once: !0 }), window.addEventListener("touchstart", L, { passive: !0, once: !0 }), we = { href: e, cancel: L, arrive: () => {
      window.scrollTo({ top: 0, behavior: "instant" }), requestAnimationFrame(() => {
        if (r) return;
        let m = document.querySelector("#main .hero") || document.getElementById("main"), w = u === "curtain" ? 760 : u === "home" ? 700 : 540, C = Yl, k = u === "home" ? [{ transform: "scale(1.09)", opacity: 0.55 }, { transform: "none", opacity: 1 }] : u === "curtain" ? [{ transform: "translateY(65px) scale(.97)" }, { transform: "none" }] : u === "rise" ? [{ transform: "translateY(80px)", opacity: 0.4 }, { transform: "none", opacity: 1 }] : [{ transform: `translateX(${s * 70}px)`, opacity: 0.5 }, { transform: "none", opacity: 1 }], p = u === "curtain" ? [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }] : u === "home" ? [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.94) translateY(30px)" }] : u === "rise" ? [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-65px)" }] : [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-s * 100}px)` }];
        m && g.push(m.animate(k, { duration: w, easing: C }));
        let d = f.animate(p, { duration: w, easing: C, fill: "forwards" });
        g.push(d), d.finished.then(L, L);
      });
    } }, a();
  }
  function dh(e, a, t, l, o) {
    if (we?.cancel(), !e.naturalWidth || Ys()) return;
    let u = o || jl(e), s = o ? nh : Yr(e, u), f = document.createElement("img");
    f.src = e.currentSrc, f.alt = "", f.dataset.productTransition = l ? "return" : "image", f.setAttribute("aria-hidden", "true"), Object.assign(f.style, { position: "fixed", left: u.x + "px", top: u.y + "px", width: u.width + "px", height: u.height + "px", objectFit: "contain", clipPath: s, mixBlendMode: "multiply", zIndex: "90", pointerEvents: "none", transformOrigin: "top left", willChange: "transform,opacity,clip-path" });
    let i = document.createElement("div");
    i.dataset.productTransition = "veil", i.setAttribute("aria-hidden", "true"), Object.assign(i.style, { position: "fixed", inset: "0", background: "white", zIndex: "80", pointerEvents: "none" }), document.body.append(i, f), i.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 140, fill: "forwards" });
    let r = null, g = null, L = "", c = null, m = [], w = !1, C = !1, k = () => {
      if (!w) {
        w = !0, m.forEach((d) => d.cancel()), i.getAnimations().forEach((d) => d.cancel()), i.remove(), f.remove(), c?.remove(), g && (g.style.visibility = L), we?.cancel === k && (we = void 0), clearTimeout(p);
        for (let d of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(d, k);
      }
    }, p = window.setTimeout(k, 1800);
    for (let d of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(d, k, { passive: !0, once: !0 });
    we = {
      href: a,
      cancel: k,
      arrive: async () => {
        if (C || w) return;
        C = !0;
        let d = Ks.get(t);
        l ? d?.pathname === a && window.scrollTo({ top: d.scroll, behavior: "instant" }) : window.scrollTo({ top: 0, behavior: "instant" });
        let h = l ? Array.from(document.querySelectorAll("main a[href]")).find((y) => y.getAttribute("data-store-route") === t && (y.querySelector("img") || y.hasAttribute("data-rail-product"))) : null;
        r = l ? h ? Zr(h) : null : document.querySelector(".gallery img"), r && (g = r, L = g.style.visibility, g.style.visibility = "hidden", await r.decode().catch(() => {
        })), requestAnimationFrame(() => requestAnimationFrame(() => {
          if (w) return;
          let y = r?.naturalWidth ? jl(r) : null, A = y && y.y < innerHeight && y.y + y.height > 0;
          if (i.getAnimations().forEach((I) => I.cancel()), m.push(i.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: "ease-out", fill: "forwards" })), A && r && r.currentSrc !== f.src) {
            c = document.createElement("img"), c.src = r.currentSrc, c.alt = "", c.dataset.productTransition = "incoming", c.setAttribute("aria-hidden", "true"), Object.assign(c.style, { position: "fixed", left: y.x + "px", top: y.y + "px", width: y.width + "px", height: y.height + "px", objectFit: "contain", clipPath: Yr(r, y), mixBlendMode: "multiply", zIndex: "91", pointerEvents: "none", willChange: "transform,opacity" }), document.body.append(c), m.push(f.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-8px) scale(.985)" }], { duration: 260, easing: "ease-out", fill: "forwards" }));
            let I = c.animate([{ opacity: 0, transform: "translateY(12px) scale(.985)" }, { opacity: 1, transform: "none" }], { delay: 90, duration: 450, easing: Yl, fill: "both" });
            m.push(I), I.finished.then(k, k);
            return;
          }
          let B = f.animate([
            { transform: "translate(0,0) scale(1)", opacity: 1, clipPath: s },
            A && r ? { transform: "translate(" + (y.x - u.x) + "px," + (y.y - u.y) + "px) scale(" + y.width / u.width + ")", opacity: 1, clipPath: Yr(r, y) } : { transform: "translateY(24px) scale(.94)", opacity: 0 }
          ], { duration: l ? 620 : 580, easing: Yl, fill: "forwards" });
          m.push(B), B.finished.then(k, k);
        }));
      }
    };
  }
  function mh(e, a) {
    return (0, jr.useLayoutEffect)(() => {
      let t = rh ?? e, l = ih(t, e);
      if (rh = e, l && !Ys() && document.querySelectorAll(".products .product-card").forEach((o, u) => {
        o.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], {
          duration: 380,
          delay: Math.min(u, 5) * 35,
          easing: Yl,
          fill: "backwards"
        });
      }), we && e !== we.href && we.cancel(), !we && Jt && !e.startsWith("/product/") && dh(Jt.image, e, Jt.path, !0, Jt.rect), we) we.arrive();
      else if (t.startsWith("/product/") && !e.startsWith("/product/")) {
        let o = Ks.get(t);
        o?.pathname === e && window.scrollTo({ top: o.scroll, behavior: "instant" });
      } else t !== e && e.startsWith("/product/") && window.scrollTo({ top: 0, behavior: "instant" });
      if (!e.startsWith("/product/")) {
        Jt = void 0;
        return;
      }
    }, [e]), (0, jr.useLayoutEffect)(() => {
      if (!e.startsWith("/product/")) return;
      let t = () => {
        let s = Kr();
        s?.naturalWidth && (Jt = { path: e, image: s, rect: jl(s) });
      };
      t();
      let l = Kr(), o = !0;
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
      if (we?.cancel(), !l || !l.hasAttribute("data-store-route")) return;
      let o = l.getAttribute("data-store-route") || l.getAttribute("href"), u = new URL(o, location.origin).pathname;
      if (u === e || l.target === "_blank" || l.hasAttribute("download")) return;
      u.startsWith("/product/") && !e.startsWith("/product/") && Ks.set(u, { pathname: e, scroll: window.scrollY });
      let s = e.startsWith("/product/") && !u.startsWith("/product/");
      if (Ys()) {
        (s && Ks.get(e)?.pathname === u || u.startsWith("/product/")) && (t.preventDefault(), a.push(o, { scroll: !1 }));
        return;
      }
      if (l.hasAttribute("data-quarterzip-product")) {
        let i = Zr(l);
        if (i?.naturalWidth) {
          t.preventDefault(), sL(i, u), a.push(o, { scroll: !1 });
          return;
        }
      }
      if (ih(e, u)) {
        t.preventDefault(), a.push(o, { scroll: !1 });
        return;
      }
      let f = s ? Kr() : Zr(l);
      if (t.preventDefault(), l.classList.contains("brand") || !f?.naturalWidth || !s && !u.startsWith("/product/")) {
        ph(u, () => a.push(o, { scroll: !1 }));
        return;
      }
      dh(f, u, s ? e : u, s), a.push(o, { scroll: !1 });
    };
  }

  // src/components/storefront/MobileMenu.tsx
  var js = Le(ce());
  function hh({ open: e, close: a, groups: t }) {
    let l = (0, js.useRef)(null);
    return (0, js.useEffect)(() => {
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
        /* @__PURE__ */ n("span", { children: "WON OF ONE" }),
        /* @__PURE__ */ x("button", { onClick: a, "aria-label": "Close menu", autoFocus: !0, children: [
          "Close ",
          /* @__PURE__ */ n("span", { "aria-hidden": "true", children: "\xD7" })
        ] })
      ] }),
      /* @__PURE__ */ n("nav", { "aria-label": "Mobile shop departments", className: "drawer-departments", children: t.map((o) => /* @__PURE__ */ x("details", { name: "shop-department", children: [
        /* @__PURE__ */ x("summary", { children: [
          o.label,
          /* @__PURE__ */ n("span", { "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ x("div", { className: "drawer-links", children: [
          /* @__PURE__ */ x(K, { href: o.href, onClick: a, children: [
            "Shop all ",
            o.label.toLowerCase(),
            " "
          ] }),
          o.links.map((u) => /* @__PURE__ */ n(K, { href: u.href, onClick: a, children: u.label }, u.href))
        ] })
      ] }, o.label)) }),
      /* @__PURE__ */ x("div", { className: "drawer-bottom", children: [
        /* @__PURE__ */ n(K, { href: "/#top", onClick: a, children: "Home" }),
        /* @__PURE__ */ n("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "Instagram" })
      ] })
    ] });
  }

  // src/components/storefront/InstagramFeed.tsx
  var Ma = Le(ce());

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  var Zs = Le(ce(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
  var gh = (e) => e?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

  // node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
  function Lh(e, a, t = []) {
    if (a == null)
      throw new Error("[lucide]: iconNode is required when icon name is used");
    return {
      name: gh(e),
      size: 24,
      node: a,
      ...t.length > 0 ? { aliases: t } : {}
    };
  }

  // node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
  var yh = (e) => {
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
  var xh = (e) => {
    let a = yh(e);
    return a.charAt(0).toUpperCase() + a.slice(1);
  };

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var fu = Le(ce(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
  var su = (...e) => e.filter((a, t, l) => !!a && a.trim() !== "" && l.indexOf(a) === t).join(" ").trim();

  // node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
  var Bt = {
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
  function Qr(e) {
    return e != null;
  }
  function wh(e, a = {}) {
    let t = a.attributeNames ?? {}, l = (c) => t[c] ?? c, o = e.size ?? e.width ?? Bt.width, u = e.size ?? e.height ?? Bt.height, s = e.aliases?.filter((c) => typeof c == "string" && c.trim() !== "").map((c) => `lucide-${c}`) ?? [], f = [...e.name ? [`lucide-${e.name}`] : [], ...s], i = a.className?.split(" ").filter(Boolean) ?? [], r = a.includeDefaultClasses === !1 ? su(...i) : su("lucide", ...f, ...i), g = a.absoluteStrokeWidth ? Number(a.strokeWidth ?? Bt["stroke-width"]) * Number(e.size ?? e.width ?? Bt.width) / Number(a.size ?? a.width ?? Bt.width) : a.strokeWidth ?? Bt["stroke-width"];
    return [
      "svg",
      {
        ...Object.entries(Bt).reduce((c, [m, w]) => (c[l(m)] = w, c), {}),
        ..."color" in a && a.color && {
          [l("stroke")]: a.color
        },
        ..."size" in a && Qr(a.size) && {
          [l("width")]: a.size,
          [l("height")]: a.size
        },
        ..."width" in a && Qr(a.width) && {
          [l("width")]: a.width
        },
        ..."height" in a && Qr(a.height) && {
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
      e.node.map((c) => {
        let [m, w, C] = c, k = a.nonScalingStroke ? { [l("vector-effect")]: "non-scaling-stroke", ...w } : w;
        return C ? [m, k, C] : [m, k];
      })
    ];
  }

  // node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
  function bh(e, a = {}) {
    return wh(e, {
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
  var Sh = (e) => {
    for (let a in e)
      if (a.startsWith("aria-") || a === "role" || a === "title")
        return !0;
    return !1;
  };

  // node_modules/lucide-react/dist/esm/context.mjs
  var Zl = Le(ce(), 1);
  var iL = (0, Zl.createContext)({});
  var Ch = () => (0, Zl.useContext)(iL);

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var vh = (0, fu.forwardRef)(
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
    }, c) => {
      let {
        size: m = 24,
        strokeWidth: w = 2,
        absoluteStrokeWidth: C = !1,
        nonScalingStroke: k = !1,
        color: p = "currentColor",
        className: d = ""
      } = Ch() ?? {}, h = !!i || Sh(L), [y, A, B = []] = bh(g, {
        color: e ?? p,
        width: t ?? a ?? m,
        height: l ?? a ?? m,
        strokeWidth: o ?? w,
        absoluteStrokeWidth: u ?? C,
        nonScalingStroke: s ?? k,
        className: su(d, f),
        hasA11yProp: h,
        attributes: L
      });
      return (0, fu.createElement)(
        y,
        {
          ref: c,
          ...A
        },
        [
          ...B.map(([I, M]) => (0, fu.createElement)(I, M)),
          ...Array.isArray(i) ? i : [i]
        ]
      );
    }
  );

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  function Aa(e, a = [], t = []) {
    let l = typeof e == "string" ? Lh(e, a, t) : e, o = (0, Zs.forwardRef)(
      ({ className: u, ...s }, f) => (0, Zs.createElement)(vh, {
        ref: f,
        icon: l,
        className: u,
        ...s
      })
    );
    return l.name && (o.displayName = xh(l.name)), o;
  }

  // node_modules/lucide-react/dist/esm/icons/check.mjs
  var Ih = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  Ih.node;
  var Ql = Aa(Ih);

  // node_modules/lucide-react/dist/esm/icons/pause.mjs
  var kh = {
    name: "pause",
    size: 24,
    node: [
      ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
      ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
    ]
  };
  kh.node;
  var iu = Aa(kh);

  // node_modules/lucide-react/dist/esm/icons/play.mjs
  var Ah = {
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
  Ah.node;
  var ru = Aa(Ah);

  // node_modules/lucide-react/dist/esm/icons/ruler.mjs
  var Mh = {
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
  Mh.node;
  var Jl = Aa(Mh);

  // node_modules/lucide-react/dist/esm/icons/x.mjs
  var Th = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  Th.node;
  var du = Aa(Th);

  // src/components/storefront/instagram.json
  var $l = [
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
  function Bh() {
    let e = (0, Ma.useRef)(null), a = (0, Ma.useRef)(null), t = (0, Ma.useRef)(!1), l = (0, Ma.useRef)(!1), o = (0, Ma.useRef)(!1), [u, s] = (0, Ma.useState)(!1), f = (i) => {
      let r = e.current;
      if (!r) return;
      let g = (r.firstElementChild?.getBoundingClientRect().width || 280) + 6, L = r.scrollWidth - r.clientWidth, c = i > 0 && r.scrollLeft >= L - 3 ? 0 : i < 0 && r.scrollLeft <= 3 ? L : Math.min(L, Math.max(0, r.scrollLeft + i * g));
      r.scrollTo({ left: c, behavior: Mt() });
    };
    return (0, Ma.useEffect)(() => {
      let i = new IntersectionObserver(([p]) => {
        o.current = p.isIntersecting;
      }, { threshold: 0.25 });
      a.current && i.observe(a.current);
      let r = e.current;
      if (!r) {
        i.disconnect();
        return;
      }
      let g = 0, L = r.scrollLeft, c = 0, m = 0, w = () => {
        let p = r.children[0];
        g = r.children[$l.length].offsetLeft - p.offsetLeft, L = r.scrollLeft;
      }, C = new ResizeObserver(w);
      C.observe(r), w();
      let k = (p) => {
        let d = c ? Math.min(p - c, 64) : 0;
        c = p, !u && o.current && !t.current && !l.current && !document.hidden && !Ja() && g > 0 ? (L = (L + d * 0.025) % g, r.scrollLeft = L) : L = r.scrollLeft, m = requestAnimationFrame(k);
      };
      return m = requestAnimationFrame(k), () => {
        i.disconnect(), C.disconnect(), cancelAnimationFrame(m);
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
        /* @__PURE__ */ n("h2", { id: "instagram-title", children: /* @__PURE__ */ n("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "@wo1_padel " }) }),
        /* @__PURE__ */ x("div", { className: "instagram-actions", children: [
          /* @__PURE__ */ n("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "Follow on Instagram" }),
          /* @__PURE__ */ x("div", { className: "instagram-arrows", children: [
            /* @__PURE__ */ n("button", { className: "round-control instagram-pause", "aria-label": u ? "Play Instagram carousel" : "Pause Instagram carousel", onClick: () => s((i) => !i), children: u ? /* @__PURE__ */ n(ru, { "aria-hidden": "true", size: 14, strokeWidth: 1.75 }) : /* @__PURE__ */ n(iu, { "aria-hidden": "true", size: 14, strokeWidth: 1.75 }) }),
            /* @__PURE__ */ n("button", { className: "text-control", "aria-label": "Previous Instagram posts", onClick: () => {
              s(!0), f(-1);
            }, children: "Previous" }),
            /* @__PURE__ */ n("button", { className: "text-control", "aria-label": "Next Instagram posts", onClick: () => {
              s(!0), f(1);
            }, children: "Next" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ n("div", { className: "instagram-track instagram-continuous", ref: e, onTouchStart: () => s(!0), onWheel: (i) => {
        Math.abs(i.deltaX) > Math.abs(i.deltaY) && s(!0);
      }, children: [...$l, ...$l].map((i, r) => /* @__PURE__ */ x("a", { "aria-hidden": r >= $l.length ? !0 : void 0, tabIndex: r >= $l.length ? -1 : void 0, href: i.href, target: "_blank", rel: "noopener noreferrer", className: "instagram-post", "aria-label": `${i.alt}, view on Instagram`, children: [
        /* @__PURE__ */ n("img", { src: i.image, alt: i.alt, width: 640, height: 800, loading: "lazy", decoding: "async" }),
        /* @__PURE__ */ n("span", { className: "instagram-open", "aria-hidden": "true", children: "View on Instagram" })
      ] }, i.href + r)) })
    ] });
  }

  // src/components/storefront/PurchaseOptions.tsx
  var eo = Le(ce());

  // src/components/storefront/SizeGuide.tsx
  var be = Le(ce());

  // src/components/storefront/size-guides.ts
  var Qs = {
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
  Qs.w04 = Qs.w03;
  var Dh = (e, a) => a === "in" ? e * 2.54 : e, Jr = (e, a) => a === "in" ? e / 2.54 : e;
  function Rh(e, a, t) {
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
  var dL = {
    Chest: "Measure straight across, just below the armholes.",
    Bust: "Measure straight across the fullest part of the top.",
    Underbust: "Measure straight across the band below the bust.",
    Waist: "Measure across the waistband, without stretching it.",
    Hip: "Measure straight across the widest part of the hips.",
    Length: "Measure from the highest shoulder point to the hem.",
    Shoulder: "Measure across the back, from one shoulder seam to the other.",
    "Sleeve length": "Measure from the sleeve\u2019s shoulder seam to the cuff."
  }, Oh = { closer: "A little closer", same: "Just like this", roomier: "A little roomier" };
  function Eh({ shape: e }) {
    return /* @__PURE__ */ x("svg", { className: "fit-diagram", viewBox: "0 0 240 200", fill: "none", "aria-hidden": "true", children: [
      /* @__PURE__ */ n("g", { stroke: "currentColor", strokeWidth: "1.5", strokeLinejoin: "round", children: e === "bottom" ? /* @__PURE__ */ x(se.Fragment, { children: [
        /* @__PURE__ */ n("path", { d: "M67 30H173L183 175H132L120 79L108 175H57Z" }),
        /* @__PURE__ */ n("path", { d: "M67 42H173M120 42V79" })
      ] }) : e === "tank" ? /* @__PURE__ */ x(se.Fragment, { children: [
        /* @__PURE__ */ n("path", { d: "M77 25H95Q120 75 145 25H163L158 73L173 170H67L82 73Z" }),
        /* @__PURE__ */ n("path", { d: "M68 154H172" })
      ] }) : /* @__PURE__ */ x(se.Fragment, { children: [
        /* @__PURE__ */ n("path", { d: "M87 27Q120 48 153 27L201 58L178 96L158 82V175H82V82L62 96L39 58Z" }),
        /* @__PURE__ */ n("path", { d: "M87 27Q120 66 153 27M84 165H156" })
      ] }) }),
      /* @__PURE__ */ x("g", { stroke: "#8c9a88", strokeWidth: "1", strokeDasharray: "3 3", children: [
        /* @__PURE__ */ n("path", { d: e === "bottom" ? "M67 35H173" : "M82 86H158" }),
        /* @__PURE__ */ n("path", { d: "M215 30V175" }),
        e === "bottom" && /* @__PURE__ */ n("path", { d: "M64 70H176" }),
        e === "tank" && /* @__PURE__ */ n("path", { d: "M76 115H164" })
      ] }),
      /* @__PURE__ */ x("g", { fill: "currentColor", fontSize: "10", fontFamily: "inherit", textAnchor: "middle", children: [
        /* @__PURE__ */ n("text", { x: "120", y: e === "bottom" ? 25 : 78, children: "A" }),
        /* @__PURE__ */ n("text", { x: "226", y: "108", children: e === "top" ? "B" : "C" }),
        e !== "top" && /* @__PURE__ */ n("text", { x: "120", y: e === "bottom" ? 64 : 108, children: "B" })
      ] })
    ] });
  }
  function Hh({ styleId: e, productName: a, availableSizes: t, onSelect: l }) {
    let o = Qs[e], u = (0, be.useId)(), s = (0, be.useRef)(null), f = (0, be.useRef)(null), [i, r] = (0, be.useState)(!1), [g, L] = (0, be.useState)("finder"), [c, m] = (0, be.useState)(0), [w, C] = (0, be.useState)("cm"), [k, p] = (0, be.useState)({}), [d, h] = (0, be.useState)({}), [y, A] = (0, be.useState)("same"), [B, I] = (0, be.useState)(!1), [M, D] = (0, be.useState)(""), R = `wo1-fit-v1-${e}`;
    if ((0, be.useEffect)(() => {
      try {
        let v = JSON.parse(localStorage.getItem(R) || "null");
        v && typeof v.measurements == "object" && v.measurements !== null && Object.values(v.measurements).every((U) => typeof U == "number" && Number.isFinite(U) && U > 0 && U < 300) && ["closer", "same", "roomier"].includes(v.fit) && (p(v.measurements), h(Object.fromEntries(Object.entries(v.measurements).map(([U, z]) => [U, String(z)]))), A(v.fit), I(!0));
      } catch {
      }
    }, [R]), (0, be.useEffect)(() => {
      let v = s.current;
      if (!v || !i) return;
      v.showModal();
      let U = document.body.style.overflow;
      return document.body.style.overflow = "hidden", () => {
        document.body.style.overflow = U, v.close();
      };
    }, [i]), (0, be.useEffect)(() => {
      i && (f.current?.focus({ preventScroll: !0 }), s.current?.scrollTo(0, 0));
    }, [i, c, g]), !o) return null;
    let E = Rh(o, k, y), Ba = c === 2 ? E?.size : void 0, al = !!Ba && t.some((v) => v.toUpperCase() === Ba.toUpperCase()), ya = (v) => Number(Jr(v, w).toFixed(1)), b = (v) => {
      v !== w && (h(Object.fromEntries(Object.entries(k).map(([U, z]) => [U, z === void 0 ? "" : String(Number(Jr(z, v).toFixed(2)))]))), C(v));
    }, T = (v) => v === "Length" && o.shape === "bottom" ? "Measure from the top of the waistband to the hem. This is the full length, not the inseam." : dL[v], X = (v) => {
      L(v), r(!0);
    }, N = () => {
      try {
        B ? localStorage.setItem(R, JSON.stringify({ measurements: k, fit: y })) : localStorage.removeItem(R);
      } catch {
      }
    };
    return /* @__PURE__ */ x(se.Fragment, { children: [
      /* @__PURE__ */ x("div", { className: "fit-entry", children: [
        /* @__PURE__ */ x("button", { type: "button", className: "fit-launch", onClick: () => X("finder"), "aria-haspopup": "dialog", children: [
          /* @__PURE__ */ n(Jl, { size: 19, strokeWidth: 1.4 }),
          /* @__PURE__ */ x("span", { children: [
            "Find your fit",
            /* @__PURE__ */ n("small", { children: "A few measurements. A closer match." })
          ] })
        ] }),
        /* @__PURE__ */ n("button", { type: "button", className: "fit-chart-link", onClick: () => X("chart"), "aria-haspopup": "dialog", children: "Size chart" })
      ] }),
      /* @__PURE__ */ x("dialog", { ref: s, className: "fit-drawer", "aria-labelledby": `${u}-title`, onCancel: () => r(!1), onClick: (v) => {
        if (v.target !== v.currentTarget) return;
        let U = v.currentTarget.getBoundingClientRect();
        (v.clientX < U.left || v.clientX > U.right || v.clientY < U.top || v.clientY > U.bottom) && r(!1);
      }, children: [
        /* @__PURE__ */ x("header", { className: "fit-header", children: [
          /* @__PURE__ */ x("span", { children: [
            "WON OF ONE ",
            /* @__PURE__ */ n("i", { children: "/" }),
            " THE FIT GUIDE"
          ] }),
          /* @__PURE__ */ n("button", { type: "button", "aria-label": "Close size guide", onClick: () => r(!1), children: /* @__PURE__ */ n(du, { size: 21, strokeWidth: 1.4 }) })
        ] }),
        /* @__PURE__ */ x("div", { className: "fit-product", children: [
          /* @__PURE__ */ n("span", { children: "Made for your kind of movement." }),
          /* @__PURE__ */ n("p", { children: a })
        ] }),
        /* @__PURE__ */ x("div", { className: "fit-nav", role: "group", "aria-label": "Size guide view", children: [
          /* @__PURE__ */ n("button", { type: "button", "aria-pressed": g === "finder", onClick: () => L("finder"), children: "Find your fit" }),
          /* @__PURE__ */ n("button", { type: "button", "aria-pressed": g === "chart", onClick: () => L("chart"), children: "Size chart" })
        ] }),
        /* @__PURE__ */ x("div", { className: "fit-body", children: [
          /* @__PURE__ */ x("div", { className: "fit-toolbar", children: [
            /* @__PURE__ */ n("span", { children: g === "chart" ? "GARMENT MEASUREMENTS" : `0${c + 1} / 03` }),
            /* @__PURE__ */ n("div", { className: "fit-units", role: "group", "aria-label": "Measurement units", children: ["cm", "in"].map((v) => /* @__PURE__ */ n("button", { type: "button", "aria-pressed": w === v, onClick: () => b(v), children: v }, v)) })
          ] }),
          g === "chart" ? /* @__PURE__ */ x(se.Fragment, { children: [
            /* @__PURE__ */ n("h2", { id: `${u}-title`, ref: f, tabIndex: -1, children: "The details of a good fit." }),
            /* @__PURE__ */ x("p", { className: "fit-intro", children: [
              "Measured flat, in ",
              w === "cm" ? "centimetres" : "inches",
              ". These are garment dimensions, not body measurements."
            ] }),
            /* @__PURE__ */ n("div", { className: "fit-table-wrap", tabIndex: 0, role: "region", "aria-label": "Garment size chart, scroll horizontally for all measurements", children: /* @__PURE__ */ x("table", { className: "fit-table", children: [
              /* @__PURE__ */ x("caption", { className: "fit-sr-only", children: [
                a,
                " \u2014 garment measurements in ",
                w === "cm" ? "centimetres" : "inches"
              ] }),
              /* @__PURE__ */ n("thead", { children: /* @__PURE__ */ x("tr", { children: [
                /* @__PURE__ */ n("th", { scope: "col", children: "Size" }),
                Object.keys(o.measurements).map((v) => /* @__PURE__ */ x("th", { scope: "col", children: [
                  v,
                  /* @__PURE__ */ n("small", { children: w })
                ] }, v))
              ] }) }),
              /* @__PURE__ */ n("tbody", { children: o.sizes.map((v, U) => /* @__PURE__ */ x("tr", { className: v === Ba ? "is-match" : void 0, children: [
                /* @__PURE__ */ x("th", { scope: "row", children: [
                  v,
                  v === Ba && /* @__PURE__ */ n("span", { className: "fit-sr-only", children: " \u2014 your closest match" })
                ] }),
                Object.entries(o.measurements).map(([z, re]) => /* @__PURE__ */ n("td", { children: ya(re[U]) }, z))
              ] }, v)) })
            ] }) }),
            /* @__PURE__ */ n("p", { className: "fit-note", children: "Measurements may vary by 1\u20133 cm (0.4\u20131.2 in). Size labels are specific to this style; the chart does not indicate stock availability." }),
            /* @__PURE__ */ x("details", { className: "fit-measuring", open: !0, children: [
              /* @__PURE__ */ n("summary", { children: "How to measure" }),
              /* @__PURE__ */ n(Eh, { shape: o.shape }),
              /* @__PURE__ */ n("p", { className: "fit-note", children: "Lay a similar garment flat, smooth it gently and measure without stretching. Widths are edge to edge, not around the body." }),
              /* @__PURE__ */ n("ol", { children: o.compare.map((v, U) => /* @__PURE__ */ x("li", { children: [
                /* @__PURE__ */ n("span", { children: String.fromCharCode(65 + U) }),
                /* @__PURE__ */ x("div", { children: [
                  /* @__PURE__ */ n("strong", { children: v }),
                  /* @__PURE__ */ n("p", { children: T(v) })
                ] })
              ] }, v)) })
            ] }),
            /* @__PURE__ */ n("button", { type: "button", className: "fit-primary", onClick: () => {
              m(0), L("finder");
            }, children: "Find my closest size " })
          ] }) : c === 0 ? /* @__PURE__ */ x("form", { onSubmit: (v) => {
            if (v.preventDefault(), o.compare.some((U) => !Number.isFinite(k[U]) || k[U] <= 0 || k[U] > 300)) {
              D("Enter each measurement to continue.");
              return;
            }
            D(""), m(1);
          }, children: [
            /* @__PURE__ */ n("h2", { id: `${u}-title`, ref: f, tabIndex: -1, children: "Start with a favourite." }),
            /* @__PURE__ */ x("p", { className: "fit-intro", children: [
              "Take a ",
              o.shape === "bottom" ? "pair with a similar cut and stretch" : "top with a similar cut and stretch",
              " that fits you well. Lay it flat and measure without stretching."
            ] }),
            /* @__PURE__ */ x("div", { className: "fit-measure-visual", children: [
              /* @__PURE__ */ n(Eh, { shape: o.shape }),
              /* @__PURE__ */ x("span", { children: [
                "Measure the garment.",
                /* @__PURE__ */ n("br", {}),
                "Keep the tape flat."
              ] })
            ] }),
            /* @__PURE__ */ n("div", { className: "fit-fields", children: o.compare.map((v, U) => /* @__PURE__ */ x("label", { htmlFor: `${u}-${v}`, children: [
              /* @__PURE__ */ x("span", { children: [
                /* @__PURE__ */ n("b", { children: String.fromCharCode(65 + U) }),
                v
              ] }),
              /* @__PURE__ */ x("div", { className: "fit-input", children: [
                /* @__PURE__ */ n("input", { id: `${u}-${v}`, type: "number", inputMode: "decimal", min: "0.1", max: w === "cm" ? 300 : 118.1, step: "any", required: !0, "aria-describedby": `${u}-${v}-help`, value: d[v] ?? "", onChange: (z) => {
                  let re = z.target.value;
                  h((Da) => ({ ...Da, [v]: re })), p((Da) => ({ ...Da, [v]: re === "" ? void 0 : Dh(Number(re), w) }));
                } }),
                /* @__PURE__ */ n("span", { children: w })
              ] }),
              /* @__PURE__ */ n("small", { id: `${u}-${v}-help`, children: T(v) })
            ] }, v)) }),
            M && /* @__PURE__ */ n("p", { className: "fit-error", role: "alert", children: M }),
            /* @__PURE__ */ n("button", { className: "fit-primary", type: "submit", children: "Next: your fit " }),
            /* @__PURE__ */ n("p", { className: "fit-note fit-private", children: "Your measurements stay in this browser." })
          ] }) : c === 1 ? /* @__PURE__ */ x(se.Fragment, { children: [
            /* @__PURE__ */ n("h2", { id: `${u}-title`, ref: f, tabIndex: -1, children: "How do you like it?" }),
            /* @__PURE__ */ n("p", { className: "fit-intro", children: "Compared with the garment you just measured." }),
            /* @__PURE__ */ n("div", { className: "fit-choices", role: "group", "aria-label": "Preferred fit", children: ["closer", "same", "roomier"].map((v) => /* @__PURE__ */ x("button", { type: "button", "aria-pressed": y === v, onClick: () => A(v), children: [
              /* @__PURE__ */ n("span", { className: `fit-outline fit-outline-${v}`, "aria-hidden": "true" }),
              /* @__PURE__ */ x("span", { children: [
                /* @__PURE__ */ n("strong", { children: Oh[v] }),
                /* @__PURE__ */ n("small", { children: v === "same" ? "The nearest measurements to your favourite." : v === "closer" ? "One size below the closest match." : "One size above the closest match." })
              ] }),
              /* @__PURE__ */ n("span", { className: "fit-radio", children: y === v && /* @__PURE__ */ n(Ql, { size: 12 }) })
            ] }, v)) }),
            /* @__PURE__ */ x("label", { className: "fit-remember", children: [
              /* @__PURE__ */ n("input", { type: "checkbox", checked: B, onChange: (v) => {
                if (I(v.target.checked), !v.target.checked)
                  try {
                    localStorage.removeItem(R);
                  } catch {
                  }
              } }),
              /* @__PURE__ */ x("span", { children: [
                "Remember my measurements for this style",
                /* @__PURE__ */ n("small", { children: "Saved only on this device. Uncheck to forget." })
              ] })
            ] }),
            /* @__PURE__ */ n("button", { type: "button", className: "fit-primary", onClick: () => {
              N(), m(2);
            }, children: "Show my match " }),
            /* @__PURE__ */ n("button", { type: "button", className: "fit-back", onClick: () => m(0), children: " Edit measurements" })
          ] }) : /* @__PURE__ */ x(se.Fragment, { children: [
            /* @__PURE__ */ n("h2", { id: `${u}-title`, ref: f, tabIndex: -1, children: E ? "Your closest match." : "Let\u2019s check the chart." }),
            E ? /* @__PURE__ */ x(se.Fragment, { children: [
              /* @__PURE__ */ x("div", { className: "fit-result", children: [
                /* @__PURE__ */ n("span", { children: "SIZE" }),
                /* @__PURE__ */ n("strong", { children: E.size }),
                /* @__PURE__ */ n("p", { children: Oh[y] })
              ] }),
              /* @__PURE__ */ n("p", { className: "fit-intro", children: E.between ? "Your measurements sit between two sizes. Compare the neighbouring row before choosing." : y === "same" ? "This is the closest match to the garment you measured." : `Your closest measurement match is ${E.baseline}. We\u2019ve moved one size ${y === "closer" ? "down" : "up"} for your preferred fit.` }),
              /* @__PURE__ */ x("dl", { className: "fit-comparison", children: [
                /* @__PURE__ */ x("div", { children: [
                  /* @__PURE__ */ n("dt", { children: "Measurement" }),
                  /* @__PURE__ */ x("dd", { children: [
                    "Your garment / Size ",
                    E.size
                  ] })
                ] }),
                o.compare.map((v) => /* @__PURE__ */ x("div", { children: [
                  /* @__PURE__ */ n("dt", { children: v }),
                  /* @__PURE__ */ x("dd", { children: [
                    ya(k[v]),
                    " / ",
                    ya(o.measurements[v][E.index]),
                    " ",
                    w
                  ] })
                ] }, v))
              ] }),
              /* @__PURE__ */ n("p", { className: "fit-note", children: "A garment comparison, not a guarantee of fit. Fabric, stretch and cut can change how it feels. Allow for the 1\u20133 cm manufacturing variation." }),
              al ? /* @__PURE__ */ x("button", { type: "button", className: "fit-primary", onClick: () => {
                l(E.size), r(!1);
              }, children: [
                "Select size ",
                E.size,
                " ",
                /* @__PURE__ */ n(Ql, { size: 17 })
              ] }) : /* @__PURE__ */ x("p", { className: "fit-stock", children: [
                "Size ",
                E.size,
                " isn\u2019t currently available to buy in this colour."
              ] })
            ] }) : /* @__PURE__ */ x("div", { className: "fit-no-match", children: [
              /* @__PURE__ */ n(Jl, { size: 32, strokeWidth: 1 }),
              /* @__PURE__ */ n("p", { children: "Your measurements or preferred fit fall outside a close match for this style. Check the chart and compare a garment with a similar cut and stretch." })
            ] }),
            /* @__PURE__ */ n("button", { type: "button", className: "fit-secondary", onClick: () => L("chart"), children: "Compare the full size chart " }),
            /* @__PURE__ */ n("button", { type: "button", className: "fit-back", onClick: () => m(0), children: " Start again" })
          ] })
        ] })
      ] })
    ] });
  }

  // src/components/storefront/PurchaseOptions.tsx
  function Uh({ options: e, styleId: a, productName: t }) {
    let [l, o] = (0, eo.useState)(""), [u, s] = (0, eo.useState)("idle"), [f, i] = (0, eo.useState)(""), r = (0, eo.useRef)(!1), g = e.find((m) => m.href === l);
    async function L(m) {
      if (m.preventDefault(), !(!g?.variantId || r.current)) {
        r.current = !0, s("adding"), i("");
        try {
          let w = await fetch("/cart/add.js", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ items: [{ id: g.variantId, quantity: 1 }] })
          }), C = await w.json();
          if (!w.ok) throw new Error(C.description || "This size couldn't be added. Please try again.");
          s("added"), window.dispatchEvent(new Event("wo1:cart-updated"));
        } catch (w) {
          i(w instanceof Error ? w.message : "Couldn't add this item. Please try again."), s("error");
        } finally {
          r.current = !1;
        }
      }
    }
    let c = /* @__PURE__ */ n(Hh, { styleId: a, productName: t, availableSizes: e.map((m) => m.size), onSelect: (m) => {
      let w = e.find((C) => C.size.toUpperCase() === m.toUpperCase());
      w && (o(w.href), s("idle"));
    } });
    return /* @__PURE__ */ x(se.Fragment, { children: [
      e.length ? /* @__PURE__ */ x("div", { className: "launch-purchase", children: [
        /* @__PURE__ */ x("fieldset", { className: "size-picker", disabled: u === "adding", children: [
          /* @__PURE__ */ x("legend", { children: [
            "Size",
            g && /* @__PURE__ */ x("span", { children: [
              " ",
              g.size
            ] })
          ] }),
          /* @__PURE__ */ n("div", { className: "size-options", children: e.map((m) => /* @__PURE__ */ n("button", { type: "button", "aria-pressed": m.href === l, onClick: () => {
            o(m.href), s("idle");
          }, children: m.size }, m.href)) })
        ] }),
        g?.variantId ? /* @__PURE__ */ x("form", { action: "/cart/add", method: "post", onSubmit: L, children: [
          /* @__PURE__ */ n("input", { type: "hidden", name: "id", value: g.variantId }),
          /* @__PURE__ */ n("input", { type: "hidden", name: "quantity", value: "1" }),
          /* @__PURE__ */ n("button", { className: "buy-link", type: "submit", disabled: u === "adding", children: u === "adding" ? "Adding\u2026" : "Add to cart" })
        ] }) : g ? /* @__PURE__ */ n("a", { className: "buy-link", href: g.href, children: "Buy now" }) : /* @__PURE__ */ n("button", { className: "buy-link", type: "button", disabled: !0, children: "Select a size" }),
        /* @__PURE__ */ x("div", { "aria-live": "polite", children: [
          u === "added" && /* @__PURE__ */ x("p", { children: [
            "Added to cart. ",
            /* @__PURE__ */ n("a", { className: "cart-view", href: "/cart", children: "View cart" })
          ] }),
          u === "error" && /* @__PURE__ */ n("p", { role: "alert", children: f })
        ] })
      ] }) : /* @__PURE__ */ n("p", { className: "launch-status", children: "Coming soon" }),
      c
    ] });
  }

  // src/components/storefront/CartLink.tsx
  var nu = Le(ce());
  function zh() {
    let [e, a] = (0, nu.useState)(0), [t, l] = (0, nu.useState)(!1);
    return (0, nu.useEffect)(() => {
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
  var $a = Le(ce());
  var $r = 0;
  function qh({ children: e, title: a, summary: t, count: l }) {
    let o = (0, $a.useRef)(null), u = (0, $a.useRef)(null), [s, f] = (0, $a.useState)({ first: 1, last: 1, start: !0, end: !1 });
    (0, $a.useLayoutEffect)(() => {
      let r = o.current;
      r && $r && (r.scrollLeft = $r);
    }, []), (0, $a.useEffect)(() => {
      let r = o.current;
      if (!r) return;
      let g = 0, L = () => {
        cancelAnimationFrame(g), g = requestAnimationFrame(() => {
          let m = r.getBoundingClientRect(), C = Array.from(r.children).map((d, h) => ({ rect: d.getBoundingClientRect(), index: h })).filter(({ rect: d }) => d.left >= m.left - 2 && d.right <= m.right + 2), k = r.scrollWidth - r.clientWidth, p = {
            first: (C[0]?.index ?? 0) + 1,
            last: (C.at(-1)?.index ?? 0) + 1,
            start: r.scrollLeft <= 2,
            end: r.scrollLeft >= k - 2
          };
          u.current?.style.setProperty("--rail-progress", String(k > 0 ? r.scrollLeft / k : 1)), u.current?.style.setProperty("--rail-window", String(Math.min(1, r.clientWidth / r.scrollWidth))), $r = r.scrollLeft, f((d) => d.first === p.first && d.last === p.last && d.start === p.start && d.end === p.end ? d : p);
        });
      };
      L(), r.addEventListener("scroll", L, { passive: !0 });
      let c = new ResizeObserver(L);
      return c.observe(r), () => {
        cancelAnimationFrame(g), r.removeEventListener("scroll", L), c.disconnect();
      };
    }, []);
    function i(r) {
      let g = o.current;
      if (!g) return;
      let L = Array.from(g.children), c = parseFloat(getComputedStyle(g).paddingLeft) || 0, m = Math.max(1, s.last - s.first + 1), w = r > 0 ? Math.min(L.length - 1, s.last) : Math.max(0, s.first - 1 - m), C = L[w];
      C && g.scrollTo({ left: C.offsetLeft - c, behavior: Mt() });
    }
    return /* @__PURE__ */ x("section", { ref: u, className: "launch-rail", "aria-labelledby": "launch-rail-title", "data-start": s.start, "data-end": s.end, children: [
      /* @__PURE__ */ x("div", { className: "rail-heading", children: [
        /* @__PURE__ */ x("div", { children: [
          /* @__PURE__ */ n("h2", { id: "launch-rail-title", children: a }),
          /* @__PURE__ */ n("p", { className: "rail-summary", children: t })
        ] }),
        /* @__PURE__ */ x("div", { className: "launch-rail-controls", children: [
          /* @__PURE__ */ x("span", { className: "rail-count", "aria-hidden": "true", children: [
            s.first === s.last ? s.first : `${s.first}\u2013${s.last}`,
            " / ",
            l
          ] }),
          /* @__PURE__ */ n("button", { className: "text-control", "aria-label": "Previous products", "aria-disabled": s.start, onClick: () => {
            s.start || i(-1);
          }, children: "Previous" }),
          /* @__PURE__ */ n("button", { className: "text-control", "aria-label": "Next products", "aria-disabled": s.end, onClick: () => {
            s.end || i(1);
          }, children: "Next" })
        ] })
      ] }),
      /* @__PURE__ */ n("div", { className: "launch-rail-track", ref: o, children: e }),
      /* @__PURE__ */ n("div", { className: "rail-progress", "aria-hidden": "true", children: /* @__PURE__ */ n("span", {}) })
    ] });
  }

  // src/components/storefront/HangerRail.tsx
  var Ta = Le(ce());

  // src/components/storefront/rail-selection.ts
  var nL = [
    "M01-WHITE",
    "W05-HEATHER-GRAY",
    "W03-PINK",
    "M05-BEIGE",
    "M01-NAVY-BLUE",
    "W06-BROWN",
    "W07-BLACK",
    "U01-CHARCOAL"
  ], $t = nL.map((e) => {
    let a = Ie.find((f) => f.variants.some((i) => i.sku === e));
    if (!a) throw new Error(`Rail product missing: ${e}`);
    let t = a.variants.findIndex((f) => f.sku === e), l = a.variants[t], o = l.photos.filter((f) => f.label.startsWith("Product") || f.label === "Front" || f.label === "Back"), u = o.find((f) => f.view !== "back" && !f.label.endsWith("back") && f.label !== "Back");
    if (!u) throw new Error(`Rail front image missing: ${e}`);
    let s = o.find((f) => f.view === "back" || f.label.endsWith("back") || f.label === "Back");
    return { product: a, variant: l, variantIndex: t, front: u, back: s, department: a.audience.toLowerCase() };
  });

  // src/components/storefront/StorePreferences.tsx
  var ao = Le(ce());
  var Nh = (0, ao.createContext)(null);
  function Ph({ children: e }) {
    let a = (0, ao.useState)({});
    return /* @__PURE__ */ n(Nh.Provider, { value: a, children: e });
  }
  function Js() {
    let e = (0, ao.useContext)(Nh);
    if (!e) throw new Error("StorePreferences provider is missing");
    return e;
  }

  // src/components/storefront/GarmentRotation.tsx
  var ga = Le(ce());
  function Fh({ clip: e, view: a, moving: t }) {
    let l = (0, ga.useRef)(null), o = (0, ga.useRef)(null), [u, s] = (0, ga.useState)(!1), [f, i] = (0, ga.useState)(!1), [r, g] = (0, ga.useState)(!1), [L, c] = (0, ga.useState)(!0);
    (0, ga.useEffect)(() => {
      let C = matchMedia("(prefers-reduced-motion: reduce)"), k = () => c(Ja());
      k(), C.addEventListener("change", k);
      let p = new IntersectionObserver(([d]) => {
        s(d.isIntersecting);
      }, { rootMargin: "250px" });
      return l.current && p.observe(l.current), () => {
        C.removeEventListener("change", k), p.disconnect();
      };
    }, []), (0, ga.useEffect)(() => {
      let C = o.current;
      if (!C || !f || r || !u || L || !t) return;
      let k = C.currentTime, p = Math.min(e.times[a], Math.max(0, C.duration - 0.04)), d = 0, h = null, y = Math.max(350, Math.min(1100, Math.abs(p - k) * 400)), A = (B) => {
        if (document.hidden) {
          C.currentTime = p;
          return;
        }
        h ?? (h = B);
        let I = Math.min(1, (B - h) / y), M = 1 - Math.pow(1 - I, 3);
        (!C.seeking || I === 1) && (C.currentTime = k + (p - k) * M), I < 1 && (d = requestAnimationFrame(A));
      };
      return d = requestAnimationFrame(A), () => cancelAnimationFrame(d);
    }, [e, a, t, u, f, r, L]);
    let m = !L && t && !r, w = { "--garment-scale": e.scale ?? 1 };
    return /* @__PURE__ */ x("span", { className: "garment-rotation", ref: l, style: w, "data-ready": f && m, children: [
      /* @__PURE__ */ n("img", { className: "garment-rotation-poster", src: e.posters[a], alt: "", loading: "lazy", decoding: "async", draggable: !1 }),
      !r && /* @__PURE__ */ n(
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
  var ed = {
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
  function cL({ bottoms: e = !1 }) {
    return /* @__PURE__ */ x("svg", { className: "shoot-hanger", viewBox: "0 0 280 74", fill: "none", "aria-hidden": "true", children: [
      /* @__PURE__ */ n("path", { d: "M140 28V17c0-5 10-5 10-11 0-7-13-7-13 0", stroke: "currentColor", strokeWidth: "1.8" }),
      e ? /* @__PURE__ */ x(se.Fragment, { children: [
        /* @__PURE__ */ n("path", { d: "M140 26v17", stroke: "currentColor", strokeWidth: "1.8" }),
        /* @__PURE__ */ n("rect", { x: "64", y: "40", width: "152", height: "8", rx: "3", fill: "#ab8c66", stroke: "#806748" }),
        /* @__PURE__ */ n("path", { d: "M76 44v18M204 44v18", stroke: "#62655e", strokeWidth: "9", strokeLinecap: "round" })
      ] }) : /* @__PURE__ */ x(se.Fragment, { children: [
        /* @__PURE__ */ n("path", { d: "m140 25-68 30c-5 3-3 7 2 7h132c5 0 7-4 2-7L140 25Z", fill: "#ab8c66", stroke: "#806748", strokeWidth: "1.4" }),
        /* @__PURE__ */ n("path", { d: "m86 54 54-24 54 24", stroke: "#d4bb99", strokeWidth: "2" })
      ] })
    ] });
  }
  var pL = [0, 22, 13, 7, 3];
  function mL(e) {
    return Math.sign(e) * (pL[Math.abs(e)] ?? 0);
  }
  function Gh() {
    let [e, a] = Js(), t = Math.min(Math.max(e.homeHangerRail ?? 0, 0), $t.length - 1), [l, o] = (0, Ta.useState)(!1), [u, s] = (0, Ta.useState)(!0), f = (0, Ta.useRef)(null), i = (0, Ta.useRef)([]), { product: r, variant: g, variantIndex: L, department: c, back: m } = $t[t], w = ed[g.sku], C = w ? w.backAvailable !== !1 : !!m, k = (0, Ta.useRef)(t), p = (0, Ta.useRef)(null);
    (0, Ta.useLayoutEffect)(() => {
      let h = i.current[k.current], y = f.current;
      if (!h || !y) return;
      let A = h.getBoundingClientRect(), B = y.getBoundingClientRect();
      y.scrollLeft += A.left - B.left - (B.width - A.width) / 2;
    }, []);
    function d(h, y = !1, A = !0) {
      let B = (h + $t.length) % $t.length;
      a((D) => ({ ...D, homeHangerRail: B })), o(!1);
      let I = i.current[B], M = f.current;
      if (I && M) {
        let D = I.getBoundingClientRect(), R = M.getBoundingClientRect();
        A && M.scrollTo({ left: M.scrollLeft + D.left - R.left - (R.width - D.width) / 2, behavior: Mt() }), y && I.focus({ preventScroll: !0 });
      }
    }
    return /* @__PURE__ */ x("section", { id: "on-the-rail", className: "clothing-rail shoot-rail", "aria-labelledby": "hanger-rail-title", "data-moving": u, children: [
      /* @__PURE__ */ x("div", { className: "rail-heading", children: [
        /* @__PURE__ */ x("div", { children: [
          /* @__PURE__ */ n("h2", { id: "hanger-rail-title", children: "On the rail" }),
          /* @__PURE__ */ n("p", { className: "rail-summary", children: "Court essentials. Everyday layers." })
        ] }),
        /* @__PURE__ */ x("nav", { "aria-label": "Shop collections", children: [
          /* @__PURE__ */ n(K, { href: "/men", children: "Men" }),
          /* @__PURE__ */ n(K, { href: "/women", children: "Women" })
        ] })
      ] }),
      /* @__PURE__ */ n("div", { className: "rail-viewport", ref: f, onPointerMove: (h) => {
        p.current = { x: h.clientX, y: h.clientY };
      }, onPointerLeave: () => {
        p.current = null;
      }, children: /* @__PURE__ */ x("div", { className: "shoot-rail-track", children: [
        /* @__PURE__ */ n("div", { className: "clothes-bar", "aria-hidden": "true" }),
        $t.map(({ product: h, variant: y, front: A, back: B }, I) => {
          let M = t === I, D = ed[y.sku], R = [A, ...B ? [B] : []];
          return /* @__PURE__ */ n(
            "button",
            {
              ref: (E) => {
                i.current[I] = E;
              },
              className: "shoot-rail-item",
              "data-video": !!D,
              "aria-label": `${h.name}, ${y.name}`,
              "aria-pressed": M,
              tabIndex: M ? 0 : -1,
              onClick: () => d(I),
              onPointerMove: (E) => {
                let aa = p.current;
                E.pointerType !== "mouse" || M || aa && aa.x === E.clientX && aa.y === E.clientY || d(I, !1, !1);
              },
              onKeyDown: (E) => {
                ["ArrowLeft", "ArrowRight", "Home", "End"].includes(E.key) && (E.preventDefault(), d(E.key === "Home" ? 0 : E.key === "End" ? $t.length - 1 : I + (E.key === "ArrowRight" ? 1 : -1), !0));
              },
              style: { "--hanger-angle": `${M ? l ? 180 : 0 : 38}deg`, "--sway-delay": `${I * -0.9}s`, "--rail-part": `${mL(I - t)}%` },
              children: D ? /* @__PURE__ */ n(Fh, { clip: D, view: M ? l ? "back" : "front" : "side", moving: u }) : /* @__PURE__ */ n("span", { className: "shoot-rail-sway", children: /* @__PURE__ */ x("span", { className: "shoot-rail-turn", children: [
                /* @__PURE__ */ n(cL, { bottoms: h.category === "Sweatpants" || h.category === "Leggings" }),
                R.map((E, aa) => /* @__PURE__ */ n("span", { className: `shoot-rail-face${aa ? " shoot-rail-back" : ""}`, children: /* @__PURE__ */ n("img", { src: E.src, alt: "", loading: "lazy", decoding: "async", draggable: !1 }) }, E.src))
              ] }) })
            },
            y.sku
          );
        })
      ] }) }),
      /* @__PURE__ */ x("div", { className: "rail-caption", children: [
        /* @__PURE__ */ n("button", { className: "rail-text-control", "aria-label": "Previous hanger", onClick: () => d(t - 1), children: "Previous" }),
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
            C && /* @__PURE__ */ n("button", { onClick: () => o((h) => !h), "aria-pressed": l, children: l ? "Show front" : "Show back" }),
            /* @__PURE__ */ n(K, { href: `/product/${c}/${r.id}`, onClick: () => a((h) => ({ ...h, [r.id]: L })), children: "View product" })
          ] })
        ] }),
        /* @__PURE__ */ n("button", { className: "rail-text-control", "aria-label": "Next hanger", onClick: () => d(t + 1), children: "Next" })
      ] }),
      /* @__PURE__ */ n("button", { className: "rail-motion", "aria-label": u ? "Pause hanger movement" : "Resume hanger movement", "aria-pressed": !u, onClick: () => s((h) => !h), children: u ? "\u2161" : "\u25B7" })
    ] });
  }

  // src/components/storefront/HeroIntro.tsx
  var Re = Le(ce());
  var _h = "wo1-studio-hero-v1", hL = "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4", Xh = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", Vh = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112";
  function Wh() {
    let e = (0, Re.useRef)(null), a = (0, Re.useRef)(null), [t, l] = (0, Re.useState)(!1), [o, u] = (0, Re.useState)(!1), [s, f] = (0, Re.useState)(!1), [i, r] = (0, Re.useState)(!1), [g, L] = (0, Re.useState)(!1), [c, m] = (0, Re.useState)(!0), [w, C] = (0, Re.useState)(!1), [k, p] = (0, Re.useState)(!1), [d, h] = (0, Re.useState)(!0), [y, A] = (0, Re.useState)(!1);
    (0, Re.useEffect)(() => {
      let I = matchMedia("(prefers-reduced-motion: reduce)"), M = !1;
      try {
        M = sessionStorage.getItem(_h) === "seen";
      } catch {
      }
      new URLSearchParams(location.search).get("intro") === "replay" && (M = !1), f(M), u(!M);
      let D = () => l(!Ja()), R = () => h(!document.hidden), E = () => A(!document.documentElement.hasAttribute("data-arrival"));
      D(), R(), E();
      let aa = new Image();
      aa.src = Vh, I.addEventListener("change", D), document.addEventListener("visibilitychange", R);
      let Ba = new MutationObserver(E);
      Ba.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-arrival"] });
      let al = new IntersectionObserver(([ya]) => p(ya.isIntersecting), { threshold: 0.15 });
      return e.current && al.observe(e.current), () => {
        I.removeEventListener("change", D), document.removeEventListener("visibilitychange", R), Ba.disconnect(), al.disconnect();
      };
    }, []), (0, Re.useEffect)(() => {
      let I = a.current;
      if (!(!I || !g)) {
        if (t && c && k && d && y) {
          let M = !1;
          return I.play().catch(() => {
            M || m(!1);
          }), () => {
            M = !0, I.pause();
          };
        }
        I.pause();
      }
    }, [t, c, k, d, y, g]);
    function B() {
      f(!1), r(!1), L(!1), u(!0), m(!0);
    }
    return /* @__PURE__ */ x("div", { className: "hero-intro", ref: e, children: [
      /* @__PURE__ */ n("img", { className: "hero-intro-still", src: s ? Vh : Xh, alt: "", "aria-hidden": "true", fetchPriority: "high" }),
      o && t && !i && /* @__PURE__ */ n(
        "video",
        {
          ref: a,
          className: "hero-intro-video",
          src: hL,
          muted: !0,
          playsInline: !0,
          preload: "auto",
          poster: Xh,
          "aria-hidden": "true",
          tabIndex: -1,
          onCanPlay: () => L(!0),
          onPlaying: () => {
            C(!0);
            try {
              sessionStorage.setItem(_h, "seen");
            } catch {
            }
          },
          onPause: () => C(!1),
          onEnded: () => {
            C(!1), m(!1), f(!0), u(!1), L(!1);
          },
          onError: () => {
            r(!0), u(!1), C(!1);
          }
        }
      ),
      t && !i && y && /* @__PURE__ */ n(
        "button",
        {
          className: "hero-intro-control",
          disabled: !g && !s,
          onClick: () => s ? B() : m((I) => !I),
          "aria-label": s ? "Replay studio introduction" : w ? "Pause studio introduction" : "Play studio introduction",
          children: s ? "Replay intro" : w ? "Pause intro" : g ? "Play intro" : "Intro loading"
        }
      )
    ] });
  }

  // src/components/storefront/assets.json
  var Kh = {
    court: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-court.jpg?v=1796001113",
    logo: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-logo.png?v=1796001112"
  };

  // src/components/storefront/Storefront.tsx
  var La = (e) => ({ men: "Men", women: "Women", unisex: "Unisex" })[e] || e, Yh = (e, a) => `/product/${a}/${e.id}`, el = (e, a) => `/${e}${a ? "/" + encodeURIComponent(a) : ""}`;
  function cu({ src: e, alt: a, eager: t = !1, className: l }) {
    return /* @__PURE__ */ n("img", { src: e, alt: a, className: l, loading: t ? "eager" : "lazy", decoding: "async" });
  }
  function jh({ children: e }) {
    return /* @__PURE__ */ x("nav", { className: "breadcrumb", "aria-label": "Breadcrumb", children: [
      /* @__PURE__ */ n(K, { href: "/", children: "Home" }),
      /* @__PURE__ */ n("span", { "aria-hidden": "true", children: "/" }),
      e
    ] });
  }
  function Zh(e, a, t) {
    return `${e.name}, ${a.name}${t ? `, ${t}` : ""}`;
  }
  var Qh = null, Jh = Ie.length, LL = Ie.reduce((e, a) => e + a.variants.length, 0);
  function ad({ buyOptions: e = [] }) {
    let a = fh(), t = Wr(), l = mh(a, t), o = a.split("/").filter(Boolean).map((b) => {
      try {
        return decodeURIComponent(b);
      } catch {
        return b;
      }
    }), u = o[0] || "home", [s, f] = Js(), i = s.tankLogo === 1 ? "w04" : "w03", [r, g] = (0, Oe.useState)(null), [L, c] = (0, Oe.useState)(null), m = (0, Oe.useCallback)(() => c(null), []), [w, C] = (0, Oe.useState)(!1);
    (0, Oe.useEffect)(() => {
      let b = () => C(window.scrollY > 24);
      return b(), window.addEventListener("scroll", b, { passive: !0 }), () => window.removeEventListener("scroll", b);
    }, [a]);
    let k = (0, Oe.useRef)(null), p = (0, Oe.useRef)(null), d = (0, Oe.useRef)(null), h = (0, Oe.useRef)(null), y = (0, Oe.useRef)(!1), A = (b) => u === "product" && b.id === o[2] && r?.path === a ? r.index : s[b.id] ?? 0, B = (b) => b.variants[A(b)], I = (b, T) => {
      u === "product" ? g({ path: a, index: T }) : f((X) => ({ ...X, [b.id]: T }));
    };
    (0, Oe.useEffect)(() => {
      c(null), g(null);
      let b = Qh;
      if (Qh = a, b && b !== a) {
        let T = b.startsWith("/product/") ? Array.from(k.current?.querySelectorAll("a[href]") ?? []).filter((N) => N.getAttribute("data-store-route") === b) : [];
        (T.find((N) => N.closest("h2")) ?? T[0] ?? k.current)?.focus({ preventScroll: !0 });
      }
    }, [a]);
    let M = u === "product" ? Ie.find((b) => b.id === o[2]) : void 0, D = M ? B(M).sku : void 0;
    (0, Oe.useEffect)(() => {
      if (!M) return;
      let b = M.variants.find((N) => N.sku === D), T = [b && Fr(b), ...M.variants.filter((N) => N !== b).map((N) => N.image)].flatMap((N) => typeof N == "string" ? [N] : []), X = window.setTimeout(() => T.forEach((N) => {
        let v = new Image();
        v.decoding = "async", v.src = N;
      }), 250);
      return () => clearTimeout(X);
    }, [M, D]), (0, Oe.useEffect)(() => {
      let b = (X) => {
        p.current?.contains(X.target) || c(null);
      }, T = (X) => {
        X.key === "Escape" && (c(null), p.current?.contains(document.activeElement) && (y.current = !0, h.current?.focus(), y.current = !1));
      };
      return document.addEventListener("pointerdown", b), document.addEventListener("focusin", b), document.addEventListener("keydown", T), new URLSearchParams(location.search).get("motion") === "reduce" && document.documentElement.classList.add("reduced"), () => {
        document.removeEventListener("pointerdown", b), document.removeEventListener("focusin", b), document.removeEventListener("keydown", T), document.documentElement.classList.remove("reduced");
      };
    }, []);
    function R(b) {
      return /* @__PURE__ */ n("div", { className: "swatches", role: "group", "aria-label": `${b.name} colours`, children: b.variants.map((T, X) => /* @__PURE__ */ n("button", { className: "swatch", "aria-label": T.name, title: T.name, "aria-pressed": A(b) === X, style: { "--colour": T.hex }, onClick: () => I(b, X), children: /* @__PURE__ */ n("i", {}) }, T.name)) });
    }
    function E(b, T) {
      let X = b.styleId === "w03", N = X ? Ie.find((z) => z.styleId === i) : b, v = B(N), U = Fr(v);
      return /* @__PURE__ */ x("article", { className: "product-card", children: [
        /* @__PURE__ */ x(K, { className: `picture${U ? " has-back" : ""}`, href: Yh(N, T), children: [
          /* @__PURE__ */ n(cu, { src: v.image, alt: Zh(N, v, U ? "front" : void 0) }),
          U && /* @__PURE__ */ n(cu, { className: "card-back", src: U, alt: "" })
        ] }),
        /* @__PURE__ */ n("h2", { children: /* @__PURE__ */ n(K, { href: Yh(N, T), children: N.name }) }),
        /* @__PURE__ */ n("p", { className: "card-category", children: N.categoryLabel }),
        /* @__PURE__ */ n("p", { className: "card-price", children: Gr(N.price) }),
        /* @__PURE__ */ x("p", { className: "card-colour", children: [
          v.name,
          /* @__PURE__ */ n("span", { "aria-hidden": "true", children: " \xB7 " }),
          N.variants.length,
          " colours"
        ] }),
        X ? /* @__PURE__ */ n("div", { className: "treatment-options", role: "group", "aria-label": "Tank logo", children: ["w03", "w04"].map((z) => /* @__PURE__ */ n("button", { "aria-pressed": i === z, onClick: () => {
          let re = Ie.find((Da) => Da.styleId === z);
          f((Da) => ({ ...Da, tankLogo: z === "w04" ? 1 : 0, [re.id]: Math.max(0, re.variants.findIndex((e1) => e1.name === v.name)) }));
        }, children: z === "w03" ? "Wordmark" : "Logo" }, z)) }) : null,
        R(N)
      ] }, b.id);
    }
    function aa() {
      return /* @__PURE__ */ x(se.Fragment, { children: [
        /* @__PURE__ */ x("section", { id: "top", className: "hero", children: [
          /* @__PURE__ */ n(Wh, {}),
          /* @__PURE__ */ x("div", { className: "hero-caption", children: [
            /* @__PURE__ */ x("div", { className: "hero-title", children: [
              /* @__PURE__ */ n("p", { className: "hero-eyebrow", children: "Collection 001 \xB7 Padel apparel" }),
              /* @__PURE__ */ n("h1", { children: "WON OF ONE" })
            ] }),
            /* @__PURE__ */ x("nav", { className: "hero-links", "aria-label": "Shop apparel", children: [
              /* @__PURE__ */ n(K, { href: "/men", children: "Shop men" }),
              /* @__PURE__ */ n(K, { href: "/women", children: "Shop women" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ n(Gh, {}),
        /* @__PURE__ */ n(qh, { title: "Shop Collection 001", count: Jh - 1, summary: /* @__PURE__ */ x(se.Fragment, { children: [
          Jh,
          " styles \xB7 ",
          LL,
          " colourways"
        ] }), children: Ie.filter((b) => b.styleId !== "w04").map((b) => E(b, b.audience.toLowerCase())) }),
        /* @__PURE__ */ n("section", { className: "category-stories", "aria-label": "Shop by category", children: [["men-s-athletic-shorts-won-of-one", "Khaki"], ["women-s-cross-back-tank-won-of-one", "Black"]].map(([b, T]) => {
          let X = Ie.find((U) => U.id === b);
          if (!X) return null;
          let N = el(X.audience.toLowerCase(), X.category), v = X.variants.find((U) => U.name === T) ?? X.variants[0];
          return /* @__PURE__ */ x("article", { className: "category-story", children: [
            /* @__PURE__ */ n(K, { className: "story-image", href: N, tabIndex: -1, "aria-hidden": "true", children: /* @__PURE__ */ n(cu, { src: v.image, alt: "" }) }),
            /* @__PURE__ */ x("div", { className: "story-caption", children: [
              /* @__PURE__ */ n("h2", { children: X.category }),
              /* @__PURE__ */ x(K, { href: N, children: [
                "Shop ",
                X.audience.toLowerCase(),
                "\u2019s ",
                X.category.toLowerCase()
              ] })
            ] })
          ] }, X.id);
        }) })
      ] });
    }
    function Ba({ dept: b, category: T }) {
      let X = Vs(b), N = Xs(b).filter((z) => !T || z.category === T), v = N.filter((z) => z.audience !== "Unisex"), U = N.filter((z) => z.audience === "Unisex");
      return /* @__PURE__ */ x("section", { className: "collection", children: [
        /* @__PURE__ */ n(jh, { children: T ? /* @__PURE__ */ x(se.Fragment, { children: [
          /* @__PURE__ */ n(K, { href: `/${b}`, children: La(b) }),
          /* @__PURE__ */ n("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ n("span", { "aria-current": "page", children: T })
        ] }) : /* @__PURE__ */ n("span", { "aria-current": "page", children: La(b) }) }),
        /* @__PURE__ */ x("div", { className: "collection-heading", children: [
          /* @__PURE__ */ n("h1", { children: T || La(b) }),
          /* @__PURE__ */ n("p", { children: T === "Tanks" ? "1 style \xB7 2 logo options" : v.length && U.length ? `${v.length} styles \xB7 ${U.length} unisex` : `${N.length} ${N.length === 1 ? "style" : "styles"}` })
        ] }),
        /* @__PURE__ */ x("nav", { className: "categories", "aria-label": `${La(b)} categories`, children: [
          /* @__PURE__ */ x(K, { href: `/${b}`, "aria-current": T ? void 0 : "page", children: [
            "All ",
            b
          ] }),
          X.map((z) => /* @__PURE__ */ n(K, { href: el(b, z), "aria-current": z === T ? "page" : void 0, children: z }, z))
        ] }),
        /* @__PURE__ */ n("label", { className: "mobile-filter", children: /* @__PURE__ */ x("select", { "aria-label": `${La(b)} category`, value: el(b, T), onChange: (z) => {
          t.push(z.target.value, { scroll: !1 });
        }, children: [
          /* @__PURE__ */ x("option", { value: `/${b}`, children: [
            "All ",
            b
          ] }),
          X.map((z) => /* @__PURE__ */ n("option", { value: el(b, z), children: z }, z))
        ] }) }),
        v.length > 0 && /* @__PURE__ */ n("div", { className: "products", children: v.filter((z) => z.styleId !== "w04").map((z) => E(z, b)) }),
        U.length > 0 && /* @__PURE__ */ x("section", { className: `boxy-collection${v.length ? " has-preceding-styles" : ""}`, "aria-labelledby": "boxy-collection-title", children: [
          /* @__PURE__ */ x("div", { className: "boxy-collection-heading", children: [
            /* @__PURE__ */ x("div", { children: [
              /* @__PURE__ */ n("p", { className: "hero-eyebrow", children: "Unisex" }),
              /* @__PURE__ */ n("h2", { id: "boxy-collection-title", children: "Boxy tees" })
            ] }),
            /* @__PURE__ */ n("p", { children: "Two styles. Made for everyone." })
          ] }),
          /* @__PURE__ */ n("div", { className: "products boxy-products", children: U.map((z) => E(z, b)) })
        ] })
      ] });
    }
    function al({ p: b, dept: T }) {
      let X = `/${T}`, N = el(T, b.category), v = B(b), U = v.photos, z = (_s(T) ? Xs(T) : Ie).filter((re) => re.styleId !== b.styleId && re.styleId !== "w04" && !(b.styleId === "w04" && re.styleId === "w03")).slice(0, 4);
      return /* @__PURE__ */ x("section", { className: "product-page", children: [
        /* @__PURE__ */ x(jh, { children: [
          /* @__PURE__ */ n(K, { href: X, children: La(T) }),
          /* @__PURE__ */ n("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ n(K, { href: N, children: b.category })
        ] }),
        /* @__PURE__ */ x("div", { className: "product-layout product-layout--split", children: [
          /* @__PURE__ */ n("div", { className: `product-gallery${U.length > 1 ? " has-many" : ""}`, role: "group", "aria-label": `${b.name}, ${v.name} photos`, children: U.map((re, Da) => /* @__PURE__ */ n("figure", { className: `product-photo${/^product/i.test(re.label) ? " is-product" : ""}`, children: /* @__PURE__ */ n(cu, { src: re.src, alt: Zh(b, v, re.label), eager: Da < 2 }) }, re.src)) }),
          /* @__PURE__ */ x("div", { className: "product-info", children: [
            /* @__PURE__ */ x("p", { className: "product-eyebrow", children: [
              /* @__PURE__ */ n(K, { href: X, children: La(T) }),
              /* @__PURE__ */ n("span", { "aria-hidden": "true", children: " \xB7 " }),
              /* @__PURE__ */ n(K, { href: N, children: b.category })
            ] }),
            /* @__PURE__ */ n("h1", { className: "product-name", children: b.name.replace(/^won of one\s+/i, "") }),
            /* @__PURE__ */ n("p", { className: "detail-price", children: Gr(b.price) }),
            /* @__PURE__ */ x("p", { className: "chosen", children: [
              /* @__PURE__ */ n("span", { children: "Colour" }),
              " ",
              v.name
            ] }),
            R(b),
            /* @__PURE__ */ n(Uh, { styleId: b.styleId, productName: b.name, options: e.filter((re) => re.colour.toLowerCase() === v.name.toLowerCase()) }, v.sku),
            /* @__PURE__ */ x("div", { className: "product-sections", children: [
              /* @__PURE__ */ x("details", { children: [
                /* @__PURE__ */ n("summary", { children: "Details" }),
                /* @__PURE__ */ x("ul", { children: [
                  /* @__PURE__ */ n("li", { children: b.categoryLabel }),
                  /* @__PURE__ */ x("li", { children: [
                    "Colour: ",
                    v.name
                  ] }),
                  /* @__PURE__ */ x("li", { children: [
                    "Style: ",
                    v.sku
                  ] }),
                  /* @__PURE__ */ n("li", { children: "Produced and shipped by our manufacturing partner." })
                ] })
              ] }),
              /* @__PURE__ */ x("details", { children: [
                /* @__PURE__ */ n("summary", { children: "Shipping & returns" }),
                /* @__PURE__ */ n("p", { children: "Shipping is calculated at checkout. Orders may ship from outside Canada, and delivery times shown at checkout are estimates." }),
                /* @__PURE__ */ x("p", { children: [
                  "If an item arrives faulty, damaged or wrong, email ",
                  /* @__PURE__ */ n("a", { href: "mailto:support@wonof1.com", children: "support@wonof1.com" }),
                  " within 14 days of delivery and we\u2019ll send a replacement or a refund. We don\u2019t accept change-of-mind returns, including the wrong size, so please check the size guide first."
                ] }),
                /* @__PURE__ */ n("p", { children: /* @__PURE__ */ n(K, { href: "/pages/terms", children: "Full terms" }) })
              ] })
            ] })
          ] })
        ] }),
        z.length > 0 && /* @__PURE__ */ x("section", { className: "related-products", "aria-labelledby": "related-title", children: [
          /* @__PURE__ */ n("h2", { id: "related-title", children: "You may also like" }),
          /* @__PURE__ */ n("div", { className: "products", children: z.map((re) => E(re, T)) })
        ] })
      ] });
    }
    let ya;
    if (_s(u)) ya = Ba({ dept: u, category: o[1] });
    else if (u === "product") {
      let b = Ie.find((T) => T.id === o[2]);
      b && (ya = al({ p: b, dept: o[1] }));
    } else u === "home" && (ya = aa());
    return /* @__PURE__ */ x(se.Fragment, { children: [
      /* @__PURE__ */ n("a", { className: "skip", href: "#main", children: "Skip to content" }),
      u !== "home" && /* @__PURE__ */ n("div", { className: "strip" }),
      /* @__PURE__ */ x("div", { ref: p, onClickCapture: l, className: `site-navigation${u === "home" ? " home-navigation" : ""}${w ? " is-scrolled" : ""}`, onPointerLeave: () => {
        window.innerWidth > 650 && c(null);
      }, children: [
        /* @__PURE__ */ x("header", { className: "header", children: [
          /* @__PURE__ */ n("svg", { width: "0", height: "0", "aria-hidden": "true", style: { position: "absolute" }, children: /* @__PURE__ */ n("defs", { children: /* @__PURE__ */ x("filter", { id: "header-white-mark", colorInterpolationFilters: "sRGB", children: [
            /* @__PURE__ */ n("feColorMatrix", { type: "matrix", values: "0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.2126 -0.7152 -0.0722 0 1" }),
            /* @__PURE__ */ n("feComposite", { in2: "SourceGraphic", operator: "in" })
          ] }) }) }),
          /* @__PURE__ */ n("button", { className: "menu-button", "aria-expanded": L === "all", "aria-haspopup": "dialog", onClick: (b) => {
            h.current = b.currentTarget, c(L ? null : "all");
          }, children: "Menu" }),
          /* @__PURE__ */ n("nav", { className: "main-nav", "aria-label": "Shop", children: ou.filter((b) => b !== "unisex").map((b) => /* @__PURE__ */ n(K, { href: `/${b}`, "aria-expanded": L === b, "aria-controls": "menu", onPointerEnter: (T) => {
            T.pointerType === "mouse" && (h.current = T.currentTarget, c(b));
          }, onFocus: (T) => {
            !y.current && window.innerWidth > 650 && (h.current = T.currentTarget, c(b));
          }, onKeyDown: (T) => {
            T.key === "ArrowDown" && (T.preventDefault(), h.current = T.currentTarget, c(b), requestAnimationFrame(() => d.current?.querySelector("a")?.focus()));
          }, onClick: () => c(null), children: La(b) }, b)) }),
          /* @__PURE__ */ n(K, { className: "brand", href: "/#top", "aria-label": "WON OF ONE home", onPointerEnter: () => c(null), onClick: (b) => {
            b.defaultPrevented || b.metaKey || b.ctrlKey || b.shiftKey || b.altKey || (c(null), u === "home" ? (b.preventDefault(), window.scrollTo({ top: 0, behavior: Mt() })) : (b.preventDefault(), ch(() => t.push("/#top", { scroll: !1 }))));
          }, children: /* @__PURE__ */ n(cu, { src: Kh.logo, alt: "WON OF ONE", eager: !0 }) }),
          /* @__PURE__ */ x("nav", { className: "edition-nav", onPointerEnter: () => c(null), children: [
            /* @__PURE__ */ n(K, { href: "/unisex", children: "Unisex" }),
            /* @__PURE__ */ n(zh, {})
          ] })
        ] }),
        /* @__PURE__ */ n("div", { ref: d, id: "menu", className: "menu", hidden: !L || L === "all", onClick: () => c(null), children: (L === "all" ? ou : L ? [L] : []).map((b) => /* @__PURE__ */ x("nav", { "aria-label": `${La(b)} categories`, children: [
          L === "all" && /* @__PURE__ */ n("strong", { children: /* @__PURE__ */ n(K, { href: `/${b}`, children: La(b) }) }),
          /* @__PURE__ */ x(K, { href: `/${b}`, children: [
            "Shop all ",
            b
          ] }),
          Vs(b).map((T) => /* @__PURE__ */ n(K, { href: el(b, T), children: T }, T))
        ] }, b)) }),
        /* @__PURE__ */ n(hh, { open: L === "all", close: m, groups: ou.map((b) => ({ label: La(b), href: `/${b}`, links: Vs(b).map((T) => ({ label: T, href: el(b, T) })) })) })
      ] }),
      /* @__PURE__ */ n("main", { id: "main", ref: k, tabIndex: -1, onClickCapture: l, children: ya }),
      u === "home" && /* @__PURE__ */ n(Bh, {}),
      /* @__PURE__ */ x("footer", { className: "live-footer", children: [
        /* @__PURE__ */ n("span", { children: "WO1 \xB7 WON OF ONE" }),
        /* @__PURE__ */ x("nav", { "aria-label": "Legal", children: [
          /* @__PURE__ */ n("a", { href: "/pages/privacy", children: "Privacy" }),
          /* @__PURE__ */ n("a", { href: "/pages/terms", children: "Terms" })
        ] }),
        /* @__PURE__ */ x("span", { children: [
          "\xA9 ",
          (/* @__PURE__ */ new Date()).getFullYear()
        ] })
      ] })
    ] });
  }

  // shopify/runtime/client.tsx
  var td = document.getElementById("wo1-storefront");
  function yL() {
    let [e, a] = (0, Dt.useState)(td?.dataset.path || "/"), [t, l] = (0, Dt.useState)({ path: "", options: [] }), o = (0, Dt.useMemo)(() => ({ push(u, s) {
      let f = new URL(_r(u), location.origin);
      history.pushState(null, "", f);
      let i = Xr(f);
      a(i), s?.scroll !== !1 && window.scrollTo({ top: 0, behavior: "instant" }), f.hash && requestAnimationFrame(() => document.getElementById(f.hash.slice(1))?.scrollIntoView());
    } }), []);
    return (0, Dt.useEffect)(() => {
      let u = () => a(Xr(new URL(location.href)));
      return u(), window.addEventListener("popstate", u), () => window.removeEventListener("popstate", u);
    }, []), (0, Dt.useEffect)(() => {
      let u = Ie.find((f) => f.id === e.split("/")[3]);
      if (document.title = u ? `${u.name} | WON OF ONE` : `${e === "/" ? "WON OF ONE" : e.split("/")[1].replace(/^./, (f) => f.toUpperCase()) + " | WON OF ONE"}`, !u) return;
      let s = new AbortController();
      return fetch(`/products/${encodeURIComponent(u.id)}.js`, { signal: s.signal, headers: { Accept: "application/json" } }).then(async (f) => {
        if (!f.ok) return [];
        let i = await f.json(), r = i.options.map((c) => typeof c == "string" ? c : c.name), g = r.findIndex((c) => /^(color|colour)$/i.test(c)), L = r.findIndex((c) => /^size$/i.test(c));
        return g < 0 || L < 0 || window.Shopify?.currency?.active !== "CAD" ? [] : i.variants.filter((c) => c.available && c.price === u.price).map((c) => ({ colour: c.options[g], size: c.options[L], href: `/cart/${c.id}:1`, variantId: c.id }));
      }).then((f) => l({ path: e, options: f })).catch((f) => {
        f.name !== "AbortError" && l({ path: e, options: [] });
      }), () => s.abort();
    }, [e]), /* @__PURE__ */ n(sh, { path: e, router: o, children: /* @__PURE__ */ n(Ph, { children: /* @__PURE__ */ n(ad, { buyOptions: t.path === e ? t.options : [] }) }) });
  }
  td && (0, $h.hydrateRoot)(td, /* @__PURE__ */ n(yL, {}));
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
