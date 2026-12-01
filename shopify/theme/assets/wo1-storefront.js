"use strict";
(() => {
  var f1 = Object.create;
  var rd = Object.defineProperty;
  var i1 = Object.getOwnPropertyDescriptor;
  var r1 = Object.getOwnPropertyNames;
  var d1 = Object.getPrototypeOf, n1 = Object.prototype.hasOwnProperty;
  var Ia = (e, a) => () => {
    try {
      return a || e((a = { exports: {} }).exports, a), a.exports;
    } catch (t) {
      throw a = 0, t;
    }
  };
  var c1 = (e, a, t, l) => {
    if (a && typeof a == "object" || typeof a == "function")
      for (let o of r1(a))
        !n1.call(e, o) && o !== t && rd(e, o, { get: () => a[o], enumerable: !(l = i1(a, o)) || l.enumerable });
    return e;
  };
  var pe = (e, a, t) => (t = e != null ? f1(d1(e)) : {}, c1(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    a || !e || !e.__esModule ? rd(t, "default", { value: e, enumerable: !0 }) : t,
    e
  ));

  // node_modules/react/cjs/react.production.js
  var wd = Ia((E) => {
    "use strict";
    var sf = /* @__PURE__ */ Symbol.for("react.transitional.element"), p1 = /* @__PURE__ */ Symbol.for("react.portal"), m1 = /* @__PURE__ */ Symbol.for("react.fragment"), h1 = /* @__PURE__ */ Symbol.for("react.strict_mode"), g1 = /* @__PURE__ */ Symbol.for("react.profiler"), L1 = /* @__PURE__ */ Symbol.for("react.consumer"), y1 = /* @__PURE__ */ Symbol.for("react.context"), x1 = /* @__PURE__ */ Symbol.for("react.forward_ref"), w1 = /* @__PURE__ */ Symbol.for("react.suspense"), b1 = /* @__PURE__ */ Symbol.for("react.memo"), md = /* @__PURE__ */ Symbol.for("react.lazy"), S1 = /* @__PURE__ */ Symbol.for("react.activity"), dd = Symbol.iterator;
    function C1(e) {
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
    function fl(e, a, t) {
      this.props = e, this.context = a, this.refs = Ld, this.updater = t || hd;
    }
    fl.prototype.isReactComponent = {};
    fl.prototype.setState = function(e, a) {
      if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, e, a, "setState");
    };
    fl.prototype.forceUpdate = function(e) {
      this.updater.enqueueForceUpdate(this, e, "forceUpdate");
    };
    function yd() {
    }
    yd.prototype = fl.prototype;
    function ff(e, a, t) {
      this.props = e, this.context = a, this.refs = Ld, this.updater = t || hd;
    }
    var rf = ff.prototype = new yd();
    rf.constructor = ff;
    gd(rf, fl.prototype);
    rf.isPureReactComponent = !0;
    var nd = Array.isArray;
    function uf() {
    }
    var te = { H: null, A: null, T: null, S: null }, xd = Object.prototype.hasOwnProperty;
    function df(e, a, t) {
      var l = t.ref;
      return {
        $$typeof: sf,
        type: e,
        key: a,
        ref: l !== void 0 ? l : null,
        props: t
      };
    }
    function v1(e, a) {
      return df(e.type, a, e.props);
    }
    function nf(e) {
      return typeof e == "object" && e !== null && e.$$typeof === sf;
    }
    function I1(e) {
      var a = { "=": "=0", ":": "=2" };
      return "$" + e.replace(/[=:]/g, function(t) {
        return a[t];
      });
    }
    var cd = /\/+/g;
    function of(e, a) {
      return typeof e == "object" && e !== null && e.key != null ? I1("" + e.key) : a.toString(36);
    }
    function k1(e) {
      switch (e.status) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw e.reason;
        default:
          switch (typeof e.status == "string" ? e.then(uf, uf) : (e.status = "pending", e.then(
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
    function sl(e, a, t, l, o) {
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
              case sf:
              case p1:
                s = !0;
                break;
              case md:
                return s = e._init, sl(
                  s(e._payload),
                  a,
                  t,
                  l,
                  o
                );
            }
        }
      if (s)
        return o = o(e), s = l === "" ? "." + of(e, 0) : l, nd(o) ? (t = "", s != null && (t = s.replace(cd, "$&/") + "/"), sl(o, a, t, "", function(r) {
          return r;
        })) : o != null && (nf(o) && (o = v1(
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
          l = e[i], u = f + of(l, i), s += sl(
            l,
            a,
            t,
            u,
            o
          );
      else if (i = C1(e), typeof i == "function")
        for (e = i.call(e), i = 0; !(l = e.next()).done; )
          l = l.value, u = f + of(l, i++), s += sl(
            l,
            a,
            t,
            u,
            o
          );
      else if (u === "object") {
        if (typeof e.then == "function")
          return sl(
            k1(e),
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
    function yu(e, a, t) {
      if (e == null) return e;
      var l = [], o = 0;
      return sl(e, l, "", "", function(u) {
        return a.call(t, u, o++);
      }), l;
    }
    function A1(e) {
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
    }, M1 = {
      map: yu,
      forEach: function(e, a, t) {
        yu(
          e,
          function() {
            a.apply(this, arguments);
          },
          t
        );
      },
      count: function(e) {
        var a = 0;
        return yu(e, function() {
          a++;
        }), a;
      },
      toArray: function(e) {
        return yu(e, function(a) {
          return a;
        }) || [];
      },
      only: function(e) {
        if (!nf(e))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return e;
      }
    };
    E.Activity = S1;
    E.Children = M1;
    E.Component = fl;
    E.Fragment = m1;
    E.Profiler = g1;
    E.PureComponent = ff;
    E.StrictMode = h1;
    E.Suspense = w1;
    E.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = te;
    E.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function(e) {
        return te.H.useMemoCache(e);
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
      return df(e.type, o, l);
    };
    E.createContext = function(e) {
      return e = {
        $$typeof: y1,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null
      }, e.Provider = e, e.Consumer = {
        $$typeof: L1,
        _context: e
      }, e;
    };
    E.createElement = function(e, a, t) {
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
      return df(e, u, o);
    };
    E.createRef = function() {
      return { current: null };
    };
    E.forwardRef = function(e) {
      return { $$typeof: x1, render: e };
    };
    E.isValidElement = nf;
    E.lazy = function(e) {
      return {
        $$typeof: md,
        _payload: { _status: -1, _result: e },
        _init: A1
      };
    };
    E.memo = function(e, a) {
      return {
        $$typeof: b1,
        type: e,
        compare: a === void 0 ? null : a
      };
    };
    E.startTransition = function(e) {
      var a = te.T, t = {};
      te.T = t;
      try {
        var l = e(), o = te.S;
        o !== null && o(t, l), typeof l == "object" && l !== null && typeof l.then == "function" && l.then(uf, pd);
      } catch (u) {
        pd(u);
      } finally {
        a !== null && t.types !== null && (a.types = t.types), te.T = a;
      }
    };
    E.unstable_useCacheRefresh = function() {
      return te.H.useCacheRefresh();
    };
    E.use = function(e) {
      return te.H.use(e);
    };
    E.useActionState = function(e, a, t) {
      return te.H.useActionState(e, a, t);
    };
    E.useCallback = function(e, a) {
      return te.H.useCallback(e, a);
    };
    E.useContext = function(e) {
      return te.H.useContext(e);
    };
    E.useDebugValue = function() {
    };
    E.useDeferredValue = function(e, a) {
      return te.H.useDeferredValue(e, a);
    };
    E.useEffect = function(e, a) {
      return te.H.useEffect(e, a);
    };
    E.useEffectEvent = function(e) {
      return te.H.useEffectEvent(e);
    };
    E.useId = function() {
      return te.H.useId();
    };
    E.useImperativeHandle = function(e, a, t) {
      return te.H.useImperativeHandle(e, a, t);
    };
    E.useInsertionEffect = function(e, a) {
      return te.H.useInsertionEffect(e, a);
    };
    E.useLayoutEffect = function(e, a) {
      return te.H.useLayoutEffect(e, a);
    };
    E.useMemo = function(e, a) {
      return te.H.useMemo(e, a);
    };
    E.useOptimistic = function(e, a) {
      return te.H.useOptimistic(e, a);
    };
    E.useReducer = function(e, a, t) {
      return te.H.useReducer(e, a, t);
    };
    E.useRef = function(e) {
      return te.H.useRef(e);
    };
    E.useState = function(e) {
      return te.H.useState(e);
    };
    E.useSyncExternalStore = function(e, a, t) {
      return te.H.useSyncExternalStore(
        e,
        a,
        t
      );
    };
    E.useTransition = function() {
      return te.H.useTransition();
    };
    E.version = "19.2.8";
  });

  // node_modules/react/index.js
  var de = Ia((DL, bd) => {
    "use strict";
    bd.exports = wd();
  });

  // node_modules/scheduler/cjs/scheduler.production.js
  var Dd = Ia((se) => {
    "use strict";
    function hf(e, a) {
      var t = e.length;
      e.push(a);
      e: for (; 0 < t; ) {
        var l = t - 1 >>> 1, o = e[l];
        if (0 < xu(o, a))
          e[l] = a, e[t] = o, t = l;
        else break e;
      }
    }
    function ka(e) {
      return e.length === 0 ? null : e[0];
    }
    function bu(e) {
      if (e.length === 0) return null;
      var a = e[0], t = e.pop();
      if (t !== a) {
        e[0] = t;
        e: for (var l = 0, o = e.length, u = o >>> 1; l < u; ) {
          var s = 2 * (l + 1) - 1, f = e[s], i = s + 1, r = e[i];
          if (0 > xu(f, t))
            i < o && 0 > xu(r, f) ? (e[l] = r, e[i] = t, l = i) : (e[l] = f, e[s] = t, l = s);
          else if (i < o && 0 > xu(r, t))
            e[l] = r, e[i] = t, l = i;
          else break e;
        }
      }
      return a;
    }
    function xu(e, a) {
      var t = e.sortIndex - a.sortIndex;
      return t !== 0 ? t : e.id - a.id;
    }
    se.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function" ? (Sd = performance, se.unstable_now = function() {
      return Sd.now();
    }) : (cf = Date, Cd = cf.now(), se.unstable_now = function() {
      return cf.now() - Cd;
    });
    var Sd, cf, Cd, Ea = [], lt = [], T1 = 1, sa = null, ze = 3, gf = !1, uo = !1, so = !1, Lf = !1, kd = typeof setTimeout == "function" ? setTimeout : null, Ad = typeof clearTimeout == "function" ? clearTimeout : null, vd = typeof setImmediate < "u" ? setImmediate : null;
    function wu(e) {
      for (var a = ka(lt); a !== null; ) {
        if (a.callback === null) bu(lt);
        else if (a.startTime <= e)
          bu(lt), a.sortIndex = a.expirationTime, hf(Ea, a);
        else break;
        a = ka(lt);
      }
    }
    function yf(e) {
      if (so = !1, wu(e), !uo)
        if (ka(Ea) !== null)
          uo = !0, rl || (rl = !0, il());
        else {
          var a = ka(lt);
          a !== null && xf(yf, a.startTime - e);
        }
    }
    var rl = !1, fo = -1, Md = 5, Td = -1;
    function Bd() {
      return Lf ? !0 : !(se.unstable_now() - Td < Md);
    }
    function pf() {
      if (Lf = !1, rl) {
        var e = se.unstable_now();
        Td = e;
        var a = !0;
        try {
          e: {
            uo = !1, so && (so = !1, Ad(fo), fo = -1), gf = !0;
            var t = ze;
            try {
              a: {
                for (wu(e), sa = ka(Ea); sa !== null && !(sa.expirationTime > e && Bd()); ) {
                  var l = sa.callback;
                  if (typeof l == "function") {
                    sa.callback = null, ze = sa.priorityLevel;
                    var o = l(
                      sa.expirationTime <= e
                    );
                    if (e = se.unstable_now(), typeof o == "function") {
                      sa.callback = o, wu(e), a = !0;
                      break a;
                    }
                    sa === ka(Ea) && bu(Ea), wu(e);
                  } else bu(Ea);
                  sa = ka(Ea);
                }
                if (sa !== null) a = !0;
                else {
                  var u = ka(lt);
                  u !== null && xf(
                    yf,
                    u.startTime - e
                  ), a = !1;
                }
              }
              break e;
            } finally {
              sa = null, ze = t, gf = !1;
            }
            a = void 0;
          }
        } finally {
          a ? il() : rl = !1;
        }
      }
    }
    var il;
    typeof vd == "function" ? il = function() {
      vd(pf);
    } : typeof MessageChannel < "u" ? (mf = new MessageChannel(), Id = mf.port2, mf.port1.onmessage = pf, il = function() {
      Id.postMessage(null);
    }) : il = function() {
      kd(pf, 0);
    };
    var mf, Id;
    function xf(e, a) {
      fo = kd(function() {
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
      ) : Md = 0 < e ? Math.floor(1e3 / e) : 5;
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
      Lf = !0;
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
        id: T1++,
        callback: a,
        priorityLevel: e,
        startTime: t,
        expirationTime: o,
        sortIndex: -1
      }, t > l ? (e.sortIndex = t, hf(lt, e), ka(Ea) === null && e === ka(lt) && (so ? (Ad(fo), fo = -1) : so = !0, xf(yf, t - l))) : (e.sortIndex = o, hf(Ea, e), uo || gf || (uo = !0, rl || (rl = !0, il()))), e;
    };
    se.unstable_shouldYield = Bd;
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
  var Od = Ia((OL, Rd) => {
    "use strict";
    Rd.exports = Dd();
  });

  // node_modules/react-dom/cjs/react-dom.production.js
  var Hd = Ia((Ne) => {
    "use strict";
    var B1 = de();
    function Ed(e) {
      var a = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++)
          a += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function ot() {
    }
    var qe = {
      d: {
        f: ot,
        r: function() {
          throw Error(Ed(522));
        },
        D: ot,
        C: ot,
        L: ot,
        m: ot,
        X: ot,
        S: ot,
        M: ot
      },
      p: 0,
      findDOMNode: null
    }, D1 = /* @__PURE__ */ Symbol.for("react.portal");
    function R1(e, a, t) {
      var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: D1,
        key: l == null ? null : "" + l,
        children: e,
        containerInfo: a,
        implementation: t
      };
    }
    var io = B1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function Su(e, a) {
      if (e === "font") return "";
      if (typeof a == "string")
        return a === "use-credentials" ? a : "";
    }
    Ne.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = qe;
    Ne.createPortal = function(e, a) {
      var t = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!a || a.nodeType !== 1 && a.nodeType !== 9 && a.nodeType !== 11)
        throw Error(Ed(299));
      return R1(e, a, null, t);
    };
    Ne.flushSync = function(e) {
      var a = io.T, t = qe.p;
      try {
        if (io.T = null, qe.p = 2, e) return e();
      } finally {
        io.T = a, qe.p = t, qe.d.f();
      }
    };
    Ne.preconnect = function(e, a) {
      typeof e == "string" && (a ? (a = a.crossOrigin, a = typeof a == "string" ? a === "use-credentials" ? a : "" : void 0) : a = null, qe.d.C(e, a));
    };
    Ne.prefetchDNS = function(e) {
      typeof e == "string" && qe.d.D(e);
    };
    Ne.preinit = function(e, a) {
      if (typeof e == "string" && a && typeof a.as == "string") {
        var t = a.as, l = Su(t, a.crossOrigin), o = typeof a.integrity == "string" ? a.integrity : void 0, u = typeof a.fetchPriority == "string" ? a.fetchPriority : void 0;
        t === "style" ? qe.d.S(
          e,
          typeof a.precedence == "string" ? a.precedence : void 0,
          {
            crossOrigin: l,
            integrity: o,
            fetchPriority: u
          }
        ) : t === "script" && qe.d.X(e, {
          crossOrigin: l,
          integrity: o,
          fetchPriority: u,
          nonce: typeof a.nonce == "string" ? a.nonce : void 0
        });
      }
    };
    Ne.preinitModule = function(e, a) {
      if (typeof e == "string")
        if (typeof a == "object" && a !== null) {
          if (a.as == null || a.as === "script") {
            var t = Su(
              a.as,
              a.crossOrigin
            );
            qe.d.M(e, {
              crossOrigin: t,
              integrity: typeof a.integrity == "string" ? a.integrity : void 0,
              nonce: typeof a.nonce == "string" ? a.nonce : void 0
            });
          }
        } else a == null && qe.d.M(e);
    };
    Ne.preload = function(e, a) {
      if (typeof e == "string" && typeof a == "object" && a !== null && typeof a.as == "string") {
        var t = a.as, l = Su(t, a.crossOrigin);
        qe.d.L(e, t, {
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
    Ne.preloadModule = function(e, a) {
      if (typeof e == "string")
        if (a) {
          var t = Su(a.as, a.crossOrigin);
          qe.d.m(e, {
            as: typeof a.as == "string" && a.as !== "script" ? a.as : void 0,
            crossOrigin: t,
            integrity: typeof a.integrity == "string" ? a.integrity : void 0
          });
        } else qe.d.m(e);
    };
    Ne.requestFormReset = function(e) {
      qe.d.r(e);
    };
    Ne.unstable_batchedUpdates = function(e, a) {
      return e(a);
    };
    Ne.useFormState = function(e, a, t) {
      return io.H.useFormState(e, a, t);
    };
    Ne.useFormStatus = function() {
      return io.H.useHostTransitionStatus();
    };
    Ne.version = "19.2.8";
  });

  // node_modules/react-dom/index.js
  var qd = Ia((HL, zd) => {
    "use strict";
    function Ud() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ud);
        } catch (e) {
          console.error(e);
        }
    }
    Ud(), zd.exports = Hd();
  });

  // node_modules/react-dom/cjs/react-dom-client.production.js
  var Qm = Ia((Ks) => {
    "use strict";
    var we = Od(), nc = de(), O1 = qd();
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
      if (jo(e) !== e)
        throw Error(S(188));
    }
    function E1(e) {
      var a = e.alternate;
      if (!a) {
        if (a = jo(e), a === null) throw Error(S(188));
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
    var ue = Object.assign, H1 = /* @__PURE__ */ Symbol.for("react.element"), Cu = /* @__PURE__ */ Symbol.for("react.transitional.element"), Lo = /* @__PURE__ */ Symbol.for("react.portal"), hl = /* @__PURE__ */ Symbol.for("react.fragment"), gc = /* @__PURE__ */ Symbol.for("react.strict_mode"), $f = /* @__PURE__ */ Symbol.for("react.profiler"), Lc = /* @__PURE__ */ Symbol.for("react.consumer"), Ga = /* @__PURE__ */ Symbol.for("react.context"), Yi = /* @__PURE__ */ Symbol.for("react.forward_ref"), ei = /* @__PURE__ */ Symbol.for("react.suspense"), ai = /* @__PURE__ */ Symbol.for("react.suspense_list"), ji = /* @__PURE__ */ Symbol.for("react.memo"), ut = /* @__PURE__ */ Symbol.for("react.lazy"), ti = /* @__PURE__ */ Symbol.for("react.activity"), U1 = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), Pd = Symbol.iterator;
    function ro(e) {
      return e === null || typeof e != "object" ? null : (e = Pd && e[Pd] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var z1 = /* @__PURE__ */ Symbol.for("react.client.reference");
    function li(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === z1 ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case hl:
          return "Fragment";
        case $f:
          return "Profiler";
        case gc:
          return "StrictMode";
        case ei:
          return "Suspense";
        case ai:
          return "SuspenseList";
        case ti:
          return "Activity";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case Lo:
            return "Portal";
          case Ga:
            return e.displayName || "Context";
          case Lc:
            return (e._context.displayName || "Context") + ".Consumer";
          case Yi:
            var a = e.render;
            return e = e.displayName, e || (e = a.displayName || a.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case ji:
            return a = e.displayName || null, a !== null ? a : li(e.type) || "Memo";
          case ut:
            a = e._payload, e = e._init;
            try {
              return li(e(a));
            } catch {
            }
        }
      return null;
    }
    var yo = Array.isArray, O = nc.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, V = O1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Pt = {
      pending: !1,
      data: null,
      method: null,
      action: null
    }, oi = [], gl = -1;
    function Da(e) {
      return { current: e };
    }
    function Ie(e) {
      0 > gl || (e.current = oi[gl], oi[gl] = null, gl--);
    }
    function ee(e, a) {
      gl++, oi[gl] = e.current, e.current = a;
    }
    var Ba = Da(null), Ho = Da(null), gt = Da(null), ts = Da(null);
    function ls(e, a) {
      switch (ee(gt, a), ee(Ho, e), ee(Ba, null), a.nodeType) {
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
      Ie(Ba), ee(Ba, e);
    }
    function El() {
      Ie(Ba), Ie(Ho), Ie(gt);
    }
    function ui(e) {
      e.memoizedState !== null && ee(ts, e);
      var a = Ba.current, t = zm(a, e.type);
      a !== t && (ee(Ho, e), ee(Ba, t));
    }
    function os(e) {
      Ho.current === e && (Ie(Ba), Ie(Ho)), ts.current === e && (Ie(ts), Wo._currentValue = Pt);
    }
    var wf, Fd;
    function Ut(e) {
      if (wf === void 0)
        try {
          throw Error();
        } catch (t) {
          var a = t.stack.trim().match(/\n( *(at )?)/);
          wf = a && a[1] || "", Fd = -1 < t.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < t.stack.indexOf("@") ? "@unknown:0:0" : "";
        }
      return `
` + wf + e + Fd;
    }
    var bf = !1;
    function Sf(e, a) {
      if (!e || bf) return "";
      bf = !0;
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
                    var n = m;
                  }
                  Reflect.construct(e, [], L);
                } else {
                  try {
                    L.call();
                  } catch (m) {
                    n = m;
                  }
                  e.call(L.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (m) {
                  n = m;
                }
                (L = e()) && typeof L.catch == "function" && L.catch(function() {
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
        bf = !1, Error.prepareStackTrace = t;
      }
      return (t = e ? e.displayName || e.name : "") ? Ut(t) : "";
    }
    function q1(e, a) {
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
          return Sf(e.type, !1);
        case 11:
          return Sf(e.type.render, !1);
        case 1:
          return Sf(e.type, !0);
        case 31:
          return Ut("Activity");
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
    var si = Object.prototype.hasOwnProperty, Zi = we.unstable_scheduleCallback, Cf = we.unstable_cancelCallback, N1 = we.unstable_shouldYield, P1 = we.unstable_requestPaint, ea = we.unstable_now, F1 = we.unstable_getCurrentPriorityLevel, yc = we.unstable_ImmediatePriority, xc = we.unstable_UserBlockingPriority, us = we.unstable_NormalPriority, G1 = we.unstable_LowPriority, wc = we.unstable_IdlePriority, _1 = we.log, X1 = we.unstable_setDisableYieldValue, Zo = null, aa = null;
    function nt(e) {
      if (typeof _1 == "function" && X1(e), aa && typeof aa.setStrictMode == "function")
        try {
          aa.setStrictMode(Zo, e);
        } catch {
        }
    }
    var ta = Math.clz32 ? Math.clz32 : K1, V1 = Math.log, W1 = Math.LN2;
    function K1(e) {
      return e >>>= 0, e === 0 ? 32 : 31 - (V1(e) / W1 | 0) | 0;
    }
    var vu = 256, Iu = 262144, ku = 4194304;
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
    function Ds(e, a, t) {
      var l = e.pendingLanes;
      if (l === 0) return 0;
      var o = 0, u = e.suspendedLanes, s = e.pingedLanes;
      e = e.warmLanes;
      var f = l & 134217727;
      return f !== 0 ? (l = f & ~u, l !== 0 ? o = zt(l) : (s &= f, s !== 0 ? o = zt(s) : t || (t = f & ~e, t !== 0 && (o = zt(t))))) : (f = l & ~u, f !== 0 ? o = zt(f) : s !== 0 ? o = zt(s) : t || (t = l & ~e, t !== 0 && (o = zt(t)))), o === 0 ? 0 : a !== 0 && a !== o && (a & u) === 0 && (u = o & -o, t = a & -a, u >= t || u === 32 && (t & 4194048) !== 0) ? a : o;
    }
    function Qo(e, a) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & a) === 0;
    }
    function Y1(e, a) {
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
      var e = ku;
      return ku <<= 1, (ku & 62914560) === 0 && (ku = 4194304), e;
    }
    function vf(e) {
      for (var a = [], t = 0; 31 > t; t++) a.push(e);
      return a;
    }
    function Jo(e, a) {
      e.pendingLanes |= a, a !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
    }
    function j1(e, a, t, l, o, u) {
      var s = e.pendingLanes;
      e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= t, e.entangledLanes &= t, e.errorRecoveryDisabledLanes &= t, e.shellSuspendCounter = 0;
      var f = e.entanglements, i = e.expirationTimes, r = e.hiddenUpdates;
      for (t = s & ~t; 0 < t; ) {
        var g = 31 - ta(t), L = 1 << g;
        f[g] = 0, i[g] = -1;
        var n = r[g];
        if (n !== null)
          for (r[g] = null, g = 0; g < n.length; g++) {
            var m = n[g];
            m !== null && (m.lane &= -536870913);
          }
        t &= ~L;
      }
      l !== 0 && Sc(e, l, 0), u !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(s & ~a));
    }
    function Sc(e, a, t) {
      e.pendingLanes |= a, e.suspendedLanes &= ~a;
      var l = 31 - ta(a);
      e.entangledLanes |= a, e.entanglements[l] = e.entanglements[l] | 1073741824 | t & 261930;
    }
    function Cc(e, a) {
      var t = e.entangledLanes |= a;
      for (e = e.entanglements; t; ) {
        var l = 31 - ta(t), o = 1 << l;
        o & a | e[l] & a && (e[l] |= a), t &= ~o;
      }
    }
    function vc(e, a) {
      var t = a & -a;
      return t = (t & 42) !== 0 ? 1 : Qi(t), (t & (e.suspendedLanes | a)) !== 0 ? 0 : t;
    }
    function Qi(e) {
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
    function Ji(e) {
      return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
    }
    function Ic() {
      var e = V.p;
      return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Ym(e.type));
    }
    function _d(e, a) {
      var t = V.p;
      try {
        return V.p = e, a();
      } finally {
        V.p = t;
      }
    }
    var Tt = Math.random().toString(36).slice(2), Be = "__reactFiber$" + Tt, Ke = "__reactProps$" + Tt, Vl = "__reactContainer$" + Tt, fi = "__reactEvents$" + Tt, Z1 = "__reactListeners$" + Tt, Q1 = "__reactHandles$" + Tt, Xd = "__reactResources$" + Tt, $o = "__reactMarker$" + Tt;
    function $i(e) {
      delete e[Be], delete e[Ke], delete e[fi], delete e[Z1], delete e[Q1];
    }
    function Ll(e) {
      var a = e[Be];
      if (a) return a;
      for (var t = e.parentNode; t; ) {
        if (a = t[Vl] || t[Be]) {
          if (t = a.alternate, a.child !== null || t !== null && t.child !== null)
            for (e = $n(e); e !== null; ) {
              if (t = e[Be]) return t;
              e = $n(e);
            }
          return a;
        }
        e = t, t = e.parentNode;
      }
      return null;
    }
    function Wl(e) {
      if (e = e[Be] || e[Vl]) {
        var a = e.tag;
        if (a === 5 || a === 6 || a === 13 || a === 31 || a === 26 || a === 27 || a === 3)
          return e;
      }
      return null;
    }
    function xo(e) {
      var a = e.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return e.stateNode;
      throw Error(S(33));
    }
    function Al(e) {
      var a = e[Xd];
      return a || (a = e[Xd] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), a;
    }
    function ve(e) {
      e[$o] = !0;
    }
    var kc = /* @__PURE__ */ new Set(), Ac = {};
    function Zt(e, a) {
      Hl(e, a), Hl(e + "Capture", a);
    }
    function Hl(e, a) {
      for (Ac[e] = a, e = 0; e < a.length; e++)
        kc.add(a[e]);
    }
    var J1 = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), Vd = {}, Wd = {};
    function $1(e) {
      return si.call(Wd, e) ? !0 : si.call(Vd, e) ? !1 : J1.test(e) ? Wd[e] = !0 : (Vd[e] = !0, !1);
    }
    function Fu(e, a, t) {
      if ($1(a))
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
    function Au(e, a, t) {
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
    function Ha(e, a, t, l) {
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
    function ia(e) {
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
    function e0(e, a, t) {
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
    function ii(e) {
      if (!e._valueTracker) {
        var a = Mc(e) ? "checked" : "value";
        e._valueTracker = e0(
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
    function ss(e) {
      if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var a0 = /[\n"\\]/g;
    function na(e) {
      return e.replace(
        a0,
        function(a) {
          return "\\" + a.charCodeAt(0).toString(16) + " ";
        }
      );
    }
    function ri(e, a, t, l, o, u, s, f) {
      e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), a != null ? s === "number" ? (a === 0 && e.value === "" || e.value != a) && (e.value = "" + ia(a)) : e.value !== "" + ia(a) && (e.value = "" + ia(a)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), a != null ? di(e, s, ia(a)) : t != null ? di(e, s, ia(t)) : l != null && e.removeAttribute("value"), o == null && u != null && (e.defaultChecked = !!u), o != null && (e.checked = o && typeof o != "function" && typeof o != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.name = "" + ia(f) : e.removeAttribute("name");
    }
    function Bc(e, a, t, l, o, u, s, f) {
      if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), a != null || t != null) {
        if (!(u !== "submit" && u !== "reset" || a != null)) {
          ii(e);
          return;
        }
        t = t != null ? "" + ia(t) : "", a = a != null ? "" + ia(a) : t, f || a === e.value || (e.value = a), e.defaultValue = a;
      }
      l = l ?? o, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = f ? e.checked : !!l, e.defaultChecked = !!l, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), ii(e);
    }
    function di(e, a, t) {
      a === "number" && ss(e.ownerDocument) === e || e.defaultValue === "" + t || (e.defaultValue = "" + t);
    }
    function Ml(e, a, t, l) {
      if (e = e.options, a) {
        a = {};
        for (var o = 0; o < t.length; o++)
          a["$" + t[o]] = !0;
        for (t = 0; t < e.length; t++)
          o = a.hasOwnProperty("$" + e[t].value), e[t].selected !== o && (e[t].selected = o), o && l && (e[t].defaultSelected = !0);
      } else {
        for (t = "" + ia(t), a = null, o = 0; o < e.length; o++) {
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
      if (a != null && (a = "" + ia(a), a !== e.value && (e.value = a), t == null)) {
        e.defaultValue !== a && (e.defaultValue = a);
        return;
      }
      e.defaultValue = t != null ? "" + ia(t) : "";
    }
    function Rc(e, a, t, l) {
      if (a == null) {
        if (l != null) {
          if (t != null) throw Error(S(92));
          if (yo(l)) {
            if (1 < l.length) throw Error(S(93));
            l = l[0];
          }
          t = l;
        }
        t == null && (t = ""), a = t;
      }
      t = ia(a), e.defaultValue = t, l = e.textContent, l === t && l !== "" && l !== null && (e.value = l), ii(e);
    }
    function Ul(e, a) {
      if (a) {
        var t = e.firstChild;
        if (t && t === e.lastChild && t.nodeType === 3) {
          t.nodeValue = a;
          return;
        }
      }
      e.textContent = a;
    }
    var t0 = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " "
      )
    );
    function Kd(e, a, t) {
      var l = a.indexOf("--") === 0;
      t == null || typeof t == "boolean" || t === "" ? l ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "" : l ? e.setProperty(a, t) : typeof t != "number" || t === 0 || t0.has(a) ? a === "float" ? e.cssFloat = t : e[a] = ("" + t).trim() : e[a] = t + "px";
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
    function er(e) {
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
    var l0 = /* @__PURE__ */ new Map([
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
    ]), o0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Gu(e) {
      return o0.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
    }
    function _a() {
    }
    var ni = null;
    function ar(e) {
      return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
    }
    var yl = null, Tl = null;
    function Yd(e) {
      var a = Wl(e);
      if (a && (e = a.stateNode)) {
        var t = e[Ke] || null;
        e: switch (e = a.stateNode, a.type) {
          case "input":
            if (ri(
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
                'input[name="' + na(
                  "" + a
                ) + '"][type="radio"]'
              ), a = 0; a < t.length; a++) {
                var l = t[a];
                if (l !== e && l.form === e.form) {
                  var o = l[Ke] || null;
                  if (!o) throw Error(S(90));
                  ri(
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
            a = t.value, a != null && Ml(e, !!t.multiple, a, !1);
        }
      }
    }
    var If = !1;
    function Ec(e, a, t) {
      if (If) return e(a, t);
      If = !0;
      try {
        var l = e(a);
        return l;
      } finally {
        if (If = !1, (yl !== null || Tl !== null) && (_s(), yl && (a = yl, e = Tl, Tl = yl = null, Yd(a), e)))
          for (a = 0; a < e.length; a++) Yd(e[a]);
      }
    }
    function Uo(e, a) {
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
    var Ya = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ci = !1;
    if (Ya)
      try {
        dl = {}, Object.defineProperty(dl, "passive", {
          get: function() {
            ci = !0;
          }
        }), window.addEventListener("test", dl, dl), window.removeEventListener("test", dl, dl);
      } catch {
        ci = !1;
      }
    var dl, ct = null, tr = null, _u = null;
    function Hc() {
      if (_u) return _u;
      var e, a = tr, t = a.length, l, o = "value" in ct ? ct.value : ct.textContent, u = o.length;
      for (e = 0; e < t && a[e] === o[e]; e++) ;
      var s = t - e;
      for (l = 1; l <= s && a[t - l] === o[u - l]; l++) ;
      return _u = o.slice(e, 1 < l ? 1 - l : void 0);
    }
    function Xu(e) {
      var a = e.keyCode;
      return "charCode" in e ? (e = e.charCode, e === 0 && a === 13 && (e = 13)) : e = a, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
    }
    function Mu() {
      return !0;
    }
    function jd() {
      return !1;
    }
    function Ye(e) {
      function a(t, l, o, u, s) {
        this._reactName = t, this._targetInst = o, this.type = l, this.nativeEvent = u, this.target = s, this.currentTarget = null;
        for (var f in e)
          e.hasOwnProperty(f) && (t = e[f], this[f] = t ? t(u) : u[f]);
        return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Mu : jd, this.isPropagationStopped = jd, this;
      }
      return ue(a.prototype, {
        preventDefault: function() {
          this.defaultPrevented = !0;
          var t = this.nativeEvent;
          t && (t.preventDefault ? t.preventDefault() : typeof t.returnValue != "unknown" && (t.returnValue = !1), this.isDefaultPrevented = Mu);
        },
        stopPropagation: function() {
          var t = this.nativeEvent;
          t && (t.stopPropagation ? t.stopPropagation() : typeof t.cancelBubble != "unknown" && (t.cancelBubble = !0), this.isPropagationStopped = Mu);
        },
        persist: function() {
        },
        isPersistent: Mu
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
    }, Rs = Ye(Qt), eu = ue({}, Qt, { view: 0, detail: 0 }), u0 = Ye(eu), kf, Af, no, Os = ue({}, eu, {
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
      getModifierState: lr,
      button: 0,
      buttons: 0,
      relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
      },
      movementX: function(e) {
        return "movementX" in e ? e.movementX : (e !== no && (no && e.type === "mousemove" ? (kf = e.screenX - no.screenX, Af = e.screenY - no.screenY) : Af = kf = 0, no = e), kf);
      },
      movementY: function(e) {
        return "movementY" in e ? e.movementY : Af;
      }
    }), Zd = Ye(Os), s0 = ue({}, Os, { dataTransfer: 0 }), f0 = Ye(s0), i0 = ue({}, eu, { relatedTarget: 0 }), Mf = Ye(i0), r0 = ue({}, Qt, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), d0 = Ye(r0), n0 = ue({}, Qt, {
      clipboardData: function(e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      }
    }), c0 = Ye(n0), p0 = ue({}, Qt, { data: 0 }), Qd = Ye(p0), m0 = {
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
    }, h0 = {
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
    }, g0 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    };
    function L0(e) {
      var a = this.nativeEvent;
      return a.getModifierState ? a.getModifierState(e) : (e = g0[e]) ? !!a[e] : !1;
    }
    function lr() {
      return L0;
    }
    var y0 = ue({}, eu, {
      key: function(e) {
        if (e.key) {
          var a = m0[e.key] || e.key;
          if (a !== "Unidentified") return a;
        }
        return e.type === "keypress" ? (e = Xu(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? h0[e.keyCode] || "Unidentified" : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: lr,
      charCode: function(e) {
        return e.type === "keypress" ? Xu(e) : 0;
      },
      keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function(e) {
        return e.type === "keypress" ? Xu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      }
    }), x0 = Ye(y0), w0 = ue({}, Os, {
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
    }), Jd = Ye(w0), b0 = ue({}, eu, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: lr
    }), S0 = Ye(b0), C0 = ue({}, Qt, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), v0 = Ye(C0), I0 = ue({}, Os, {
      deltaX: function(e) {
        return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
      },
      deltaY: function(e) {
        return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
      },
      deltaZ: 0,
      deltaMode: 0
    }), k0 = Ye(I0), A0 = ue({}, Qt, {
      newState: 0,
      oldState: 0
    }), M0 = Ye(A0), T0 = [9, 13, 27, 32], or = Ya && "CompositionEvent" in window, So = null;
    Ya && "documentMode" in document && (So = document.documentMode);
    var B0 = Ya && "TextEvent" in window && !So, Uc = Ya && (!or || So && 8 < So && 11 >= So), $d = " ", en = !1;
    function zc(e, a) {
      switch (e) {
        case "keyup":
          return T0.indexOf(a.keyCode) !== -1;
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
    function qc(e) {
      return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
    }
    var xl = !1;
    function D0(e, a) {
      switch (e) {
        case "compositionend":
          return qc(a);
        case "keypress":
          return a.which !== 32 ? null : (en = !0, $d);
        case "textInput":
          return e = a.data, e === $d && en ? null : e;
        default:
          return null;
      }
    }
    function R0(e, a) {
      if (xl)
        return e === "compositionend" || !or && zc(e, a) ? (e = Hc(), _u = tr = ct = null, xl = !1, e) : null;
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
    var O0 = {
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
      return a === "input" ? !!O0[e.type] : a === "textarea";
    }
    function Nc(e, a, t, l) {
      yl ? Tl ? Tl.push(l) : Tl = [l] : yl = l, a = vs(a, "onChange"), 0 < a.length && (t = new Rs(
        "onChange",
        "change",
        null,
        t,
        l
      ), e.push({ event: t, listeners: a }));
    }
    var Co = null, zo = null;
    function E0(e) {
      Em(e, 0);
    }
    function Es(e) {
      var a = xo(e);
      if (Tc(a)) return e;
    }
    function tn(e, a) {
      if (e === "change") return a;
    }
    var Pc = !1;
    Ya && (Ya ? (Bu = "oninput" in document, Bu || (Tf = document.createElement("div"), Tf.setAttribute("oninput", "return;"), Bu = typeof Tf.oninput == "function"), Tu = Bu) : Tu = !1, Pc = Tu && (!document.documentMode || 9 < document.documentMode));
    var Tu, Bu, Tf;
    function ln() {
      Co && (Co.detachEvent("onpropertychange", Fc), zo = Co = null);
    }
    function Fc(e) {
      if (e.propertyName === "value" && Es(zo)) {
        var a = [];
        Nc(
          a,
          zo,
          e,
          ar(e)
        ), Ec(E0, a);
      }
    }
    function H0(e, a, t) {
      e === "focusin" ? (ln(), Co = a, zo = t, Co.attachEvent("onpropertychange", Fc)) : e === "focusout" && ln();
    }
    function U0(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Es(zo);
    }
    function z0(e, a) {
      if (e === "click") return Es(a);
    }
    function q0(e, a) {
      if (e === "input" || e === "change")
        return Es(a);
    }
    function N0(e, a) {
      return e === a && (e !== 0 || 1 / e === 1 / a) || e !== e && a !== a;
    }
    var oa = typeof Object.is == "function" ? Object.is : N0;
    function qo(e, a) {
      if (oa(e, a)) return !0;
      if (typeof e != "object" || e === null || typeof a != "object" || a === null)
        return !1;
      var t = Object.keys(e), l = Object.keys(a);
      if (t.length !== l.length) return !1;
      for (l = 0; l < t.length; l++) {
        var o = t[l];
        if (!si.call(a, o) || !oa(e[o], a[o]))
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
      for (var a = ss(e.document); a instanceof e.HTMLIFrameElement; ) {
        try {
          var t = typeof a.contentWindow.location.href == "string";
        } catch {
          t = !1;
        }
        if (t) e = a.contentWindow;
        else break;
        a = ss(e.document);
      }
      return a;
    }
    function ur(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a && (a === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || a === "textarea" || e.contentEditable === "true");
    }
    var P0 = Ya && "documentMode" in document && 11 >= document.documentMode, wl = null, pi = null, vo = null, mi = !1;
    function sn(e, a, t) {
      var l = t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
      mi || wl == null || wl !== ss(l) || (l = wl, "selectionStart" in l && ur(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
        anchorNode: l.anchorNode,
        anchorOffset: l.anchorOffset,
        focusNode: l.focusNode,
        focusOffset: l.focusOffset
      }), vo && qo(vo, l) || (vo = l, l = vs(pi, "onSelect"), 0 < l.length && (a = new Rs(
        "onSelect",
        "select",
        null,
        a,
        t
      ), e.push({ event: a, listeners: l }), a.target = wl)));
    }
    function Ht(e, a) {
      var t = {};
      return t[e.toLowerCase()] = a.toLowerCase(), t["Webkit" + e] = "webkit" + a, t["Moz" + e] = "moz" + a, t;
    }
    var bl = {
      animationend: Ht("Animation", "AnimationEnd"),
      animationiteration: Ht("Animation", "AnimationIteration"),
      animationstart: Ht("Animation", "AnimationStart"),
      transitionrun: Ht("Transition", "TransitionRun"),
      transitionstart: Ht("Transition", "TransitionStart"),
      transitioncancel: Ht("Transition", "TransitionCancel"),
      transitionend: Ht("Transition", "TransitionEnd")
    }, Bf = {}, Xc = {};
    Ya && (Xc = document.createElement("div").style, "AnimationEvent" in window || (delete bl.animationend.animation, delete bl.animationiteration.animation, delete bl.animationstart.animation), "TransitionEvent" in window || delete bl.transitionend.transition);
    function Jt(e) {
      if (Bf[e]) return Bf[e];
      if (!bl[e]) return e;
      var a = bl[e], t;
      for (t in a)
        if (a.hasOwnProperty(t) && t in Xc)
          return Bf[e] = a[t];
      return e;
    }
    var Vc = Jt("animationend"), Wc = Jt("animationiteration"), Kc = Jt("animationstart"), F0 = Jt("transitionrun"), G0 = Jt("transitionstart"), _0 = Jt("transitioncancel"), Yc = Jt("transitionend"), jc = /* @__PURE__ */ new Map(), hi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
    hi.push("scrollEnd");
    function wa(e, a) {
      jc.set(e, a), Zt(a, [e]);
    }
    var fs = typeof reportError == "function" ? reportError : function(e) {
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
    }, fa = [], Sl = 0, sr = 0;
    function Hs() {
      for (var e = Sl, a = sr = Sl = 0; a < e; ) {
        var t = fa[a];
        fa[a++] = null;
        var l = fa[a];
        fa[a++] = null;
        var o = fa[a];
        fa[a++] = null;
        var u = fa[a];
        if (fa[a++] = null, l !== null && o !== null) {
          var s = l.pending;
          s === null ? o.next = o : (o.next = s.next, s.next = o), l.pending = o;
        }
        u !== 0 && Zc(t, o, u);
      }
    }
    function Us(e, a, t, l) {
      fa[Sl++] = e, fa[Sl++] = a, fa[Sl++] = t, fa[Sl++] = l, sr |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
    }
    function fr(e, a, t, l) {
      return Us(e, a, t, l), is(e);
    }
    function $t(e, a) {
      return Us(e, null, null, a), is(e);
    }
    function Zc(e, a, t) {
      e.lanes |= t;
      var l = e.alternate;
      l !== null && (l.lanes |= t);
      for (var o = !1, u = e.return; u !== null; )
        u.childLanes |= t, l = u.alternate, l !== null && (l.childLanes |= t), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (o = !0)), e = u, u = u.return;
      return e.tag === 3 ? (u = e.stateNode, o && a !== null && (o = 31 - ta(t), e = u.hiddenUpdates, l = e[o], l === null ? e[o] = [a] : l.push(a), a.lane = t | 536870912), u) : null;
    }
    function is(e) {
      if (50 < Oo)
        throw Oo = 0, Ui = null, Error(S(185));
      for (var a = e.return; a !== null; )
        e = a, a = e.return;
      return e.tag === 3 ? e.stateNode : null;
    }
    var Cl = {};
    function X0(e, a, t, l) {
      this.tag = e, this.key = t, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = a, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function Je(e, a, t, l) {
      return new X0(e, a, t, l);
    }
    function ir(e) {
      return e = e.prototype, !(!e || !e.isReactComponent);
    }
    function Va(e, a) {
      var t = e.alternate;
      return t === null ? (t = Je(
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
    function Vu(e, a, t, l, o, u) {
      var s = 0;
      if (l = e, typeof e == "function") ir(e) && (s = 1);
      else if (typeof e == "string")
        s = Kg(
          e,
          t,
          Ba.current
        ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
      else
        e: switch (e) {
          case ti:
            return e = Je(31, t, a, o), e.elementType = ti, e.lanes = u, e;
          case hl:
            return Ft(t.children, o, u, a);
          case gc:
            s = 8, o |= 24;
            break;
          case $f:
            return e = Je(12, t, a, o | 2), e.elementType = $f, e.lanes = u, e;
          case ei:
            return e = Je(13, t, a, o), e.elementType = ei, e.lanes = u, e;
          case ai:
            return e = Je(19, t, a, o), e.elementType = ai, e.lanes = u, e;
          default:
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case Ga:
                  s = 10;
                  break e;
                case Lc:
                  s = 9;
                  break e;
                case Yi:
                  s = 11;
                  break e;
                case ji:
                  s = 14;
                  break e;
                case ut:
                  s = 16, l = null;
                  break e;
              }
            s = 29, t = Error(
              S(130, e === null ? "null" : typeof e, "")
            ), l = null;
        }
      return a = Je(s, t, a, o), a.elementType = e, a.type = l, a.lanes = u, a;
    }
    function Ft(e, a, t, l) {
      return e = Je(7, e, l, a), e.lanes = t, e;
    }
    function Df(e, a, t) {
      return e = Je(6, e, null, a), e.lanes = t, e;
    }
    function Jc(e) {
      var a = Je(18, null, null, 0);
      return a.stateNode = e, a;
    }
    function Rf(e, a, t) {
      return a = Je(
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
    function ca(e, a) {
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
    var vl = [], Il = 0, rs = null, No = 0, ra = [], da = 0, It = null, Aa = 1, Ma = "";
    function Pa(e, a) {
      vl[Il++] = No, vl[Il++] = rs, rs = e, No = a;
    }
    function $c(e, a, t) {
      ra[da++] = Aa, ra[da++] = Ma, ra[da++] = It, It = e;
      var l = Aa;
      e = Ma;
      var o = 32 - ta(l) - 1;
      l &= ~(1 << o), t += 1;
      var u = 32 - ta(a) + o;
      if (30 < u) {
        var s = o - o % 5;
        u = (l & (1 << s) - 1).toString(32), l >>= s, o -= s, Aa = 1 << 32 - ta(a) + o | t << o | l, Ma = u + e;
      } else
        Aa = 1 << u | t << o | l, Ma = e;
    }
    function rr(e) {
      e.return !== null && (Pa(e, 1), $c(e, 1, 0));
    }
    function dr(e) {
      for (; e === rs; )
        rs = vl[--Il], vl[Il] = null, No = vl[--Il], vl[Il] = null;
      for (; e === It; )
        It = ra[--da], ra[da] = null, Ma = ra[--da], ra[da] = null, Aa = ra[--da], ra[da] = null;
    }
    function ep(e, a) {
      ra[da++] = Aa, ra[da++] = Ma, ra[da++] = It, Aa = a.id, Ma = a.overflow, It = e;
    }
    var De = null, oe = null, F = !1, Lt = null, pa = !1, gi = Error(S(519));
    function kt(e) {
      var a = Error(
        S(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
          ""
        )
      );
      throw Po(ca(a, e)), gi;
    }
    function rn(e) {
      var a = e.stateNode, t = e.type, l = e.memoizedProps;
      switch (a[Be] = e, a[Ke] = l, t) {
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
          for (t = 0; t < Xo.length; t++)
            z(Xo[t], a);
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
      t = l.children, typeof t != "string" && typeof t != "number" && typeof t != "bigint" || a.textContent === "" + t || l.suppressHydrationWarning === !0 || Um(a.textContent, t) ? (l.popover != null && (z("beforetoggle", a), z("toggle", a)), l.onScroll != null && z("scroll", a), l.onScrollEnd != null && z("scrollend", a), l.onClick != null && (a.onclick = _a), a = !0) : a = !1, a || kt(e, !0);
    }
    function dn(e) {
      for (De = e.return; De; )
        switch (De.tag) {
          case 5:
          case 31:
          case 13:
            pa = !1;
            return;
          case 27:
          case 3:
            pa = !0;
            return;
          default:
            De = De.return;
        }
    }
    function nl(e) {
      if (e !== De) return !1;
      if (!F) return dn(e), F = !0, !1;
      var a = e.tag, t;
      if ((t = a !== 3 && a !== 27) && ((t = a === 5) && (t = e.type, t = !(t !== "form" && t !== "button") || Fi(e.type, e.memoizedProps)), t = !t), t && oe && kt(e), dn(e), a === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(S(317));
        oe = Jn(e);
      } else if (a === 31) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(S(317));
        oe = Jn(e);
      } else
        a === 27 ? (a = oe, Bt(e.type) ? (e = Vi, Vi = null, oe = e) : oe = a) : oe = De ? ha(e.stateNode.nextSibling) : null;
      return !0;
    }
    function Vt() {
      oe = De = null, F = !1;
    }
    function Of() {
      var e = Lt;
      return e !== null && (Ve === null ? Ve = e : Ve.push.apply(
        Ve,
        e
      ), Lt = null), e;
    }
    function Po(e) {
      Lt === null ? Lt = [e] : Lt.push(e);
    }
    var Li = Da(null), el = null, Xa = null;
    function ft(e, a, t) {
      ee(Li, a._currentValue), a._currentValue = t;
    }
    function Wa(e) {
      e._currentValue = Li.current, Ie(Li);
    }
    function yi(e, a, t) {
      for (; e !== null; ) {
        var l = e.alternate;
        if ((e.childLanes & a) !== a ? (e.childLanes |= a, l !== null && (l.childLanes |= a)) : l !== null && (l.childLanes & a) !== a && (l.childLanes |= a), e === t) break;
        e = e.return;
      }
    }
    function xi(e, a, t, l) {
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
                u.lanes |= t, f = u.alternate, f !== null && (f.lanes |= t), yi(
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
          s.lanes |= t, u = s.alternate, u !== null && (u.lanes |= t), yi(s, t, e), s = null;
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
    function Kl(e, a, t, l) {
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
            oa(o.pendingProps.value, s.value) || (e !== null ? e.push(f) : e = [f]);
          }
        } else if (o === ts.current) {
          if (s = o.alternate, s === null) throw Error(S(387));
          s.memoizedState.memoizedState !== o.memoizedState.memoizedState && (e !== null ? e.push(Wo) : e = [Wo]);
        }
        o = o.return;
      }
      e !== null && xi(
        a,
        e,
        t,
        l
      ), a.flags |= 262144;
    }
    function ds(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!oa(
          e.context._currentValue,
          e.memoizedValue
        ))
          return !0;
        e = e.next;
      }
      return !1;
    }
    function Wt(e) {
      el = e, Xa = null, e = e.dependencies, e !== null && (e.firstContext = null);
    }
    function Re(e) {
      return ap(el, e);
    }
    function Du(e, a) {
      return el === null && Wt(e), ap(e, a);
    }
    function ap(e, a) {
      var t = a._currentValue;
      if (a = { context: a, memoizedValue: t, next: null }, Xa === null) {
        if (e === null) throw Error(S(308));
        Xa = a, e.dependencies = { lanes: 0, firstContext: a }, e.flags |= 524288;
      } else Xa = Xa.next = a;
      return t;
    }
    var V0 = typeof AbortController < "u" ? AbortController : function() {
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
    }, W0 = we.unstable_scheduleCallback, K0 = we.unstable_NormalPriority, ge = {
      $$typeof: Ga,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0
    };
    function nr() {
      return {
        controller: new V0(),
        data: /* @__PURE__ */ new Map(),
        refCount: 0
      };
    }
    function au(e) {
      e.refCount--, e.refCount === 0 && W0(K0, function() {
        e.controller.abort();
      });
    }
    var Io = null, wi = 0, zl = 0, Bl = null;
    function Y0(e, a) {
      if (Io === null) {
        var t = Io = [];
        wi = 0, zl = Ur(), Bl = {
          status: "pending",
          value: void 0,
          then: function(l) {
            t.push(l);
          }
        };
      }
      return wi++, a.then(nn, nn), a;
    }
    function nn() {
      if (--wi === 0 && Io !== null) {
        Bl !== null && (Bl.status = "fulfilled");
        var e = Io;
        Io = null, zl = 0, Bl = null;
        for (var a = 0; a < e.length; a++) (0, e[a])();
      }
    }
    function j0(e, a) {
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
    var cn = O.S;
    O.S = function(e, a) {
      hm = ea(), typeof a == "object" && a !== null && typeof a.then == "function" && Y0(e, a), cn !== null && cn(e, a);
    };
    var Gt = Da(null);
    function cr() {
      var e = Gt.current;
      return e !== null ? e : $.pooledCache;
    }
    function Wu(e, a) {
      a === null ? ee(Gt, Gt.current) : ee(Gt, a.pool);
    }
    function tp() {
      var e = cr();
      return e === null ? null : { parent: ge._currentValue, pool: e };
    }
    var Yl = Error(S(460)), pr = Error(S(474)), zs = Error(S(542)), ns = { then: function() {
    } };
    function pn(e) {
      return e = e.status, e === "fulfilled" || e === "rejected";
    }
    function lp(e, a, t) {
      switch (t = e[t], t === void 0 ? e.push(a) : t !== a && (a.then(_a, _a), a = t), a.status) {
        case "fulfilled":
          return a.value;
        case "rejected":
          throw e = a.reason, hn(e), e;
        default:
          if (typeof a.status == "string") a.then(_a, _a);
          else {
            if (e = $, e !== null && 100 < e.shellSuspendCounter)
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
          throw _t = a, Yl;
      }
    }
    function qt(e) {
      try {
        var a = e._init;
        return a(e._payload);
      } catch (t) {
        throw t !== null && typeof t == "object" && typeof t.then == "function" ? (_t = t, Yl) : t;
      }
    }
    var _t = null;
    function mn() {
      if (_t === null) throw Error(S(459));
      var e = _t;
      return _t = null, e;
    }
    function hn(e) {
      if (e === Yl || e === zs)
        throw Error(S(483));
    }
    var Dl = null, Fo = 0;
    function Ru(e) {
      var a = Fo;
      return Fo += 1, Dl === null && (Dl = []), lp(Dl, e, a);
    }
    function co(e, a) {
      a = a.props.ref, e.ref = a !== void 0 ? a : null;
    }
    function Ou(e, a) {
      throw a.$$typeof === H1 ? Error(S(525)) : (e = Object.prototype.toString.call(a), Error(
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
        return p = Va(p, d), p.index = 0, p.sibling = null, p;
      }
      function u(p, d, h) {
        return p.index = h, e ? (h = p.alternate, h !== null ? (h = h.index, h < d ? (p.flags |= 67108866, d) : h) : (p.flags |= 67108866, d)) : (p.flags |= 1048576, d);
      }
      function s(p) {
        return e && p.alternate === null && (p.flags |= 67108866), p;
      }
      function f(p, d, h, y) {
        return d === null || d.tag !== 6 ? (d = Df(h, p.mode, y), d.return = p, d) : (d = o(d, h), d.return = p, d);
      }
      function i(p, d, h, y) {
        var A = h.type;
        return A === hl ? g(
          p,
          d,
          h.props.children,
          y,
          h.key
        ) : d !== null && (d.elementType === A || typeof A == "object" && A !== null && A.$$typeof === ut && qt(A) === d.type) ? (d = o(d, h.props), co(d, h), d.return = p, d) : (d = Vu(
          h.type,
          h.key,
          h.props,
          null,
          p.mode,
          y
        ), co(d, h), d.return = p, d);
      }
      function r(p, d, h, y) {
        return d === null || d.tag !== 4 || d.stateNode.containerInfo !== h.containerInfo || d.stateNode.implementation !== h.implementation ? (d = Rf(h, p.mode, y), d.return = p, d) : (d = o(d, h.children || []), d.return = p, d);
      }
      function g(p, d, h, y, A) {
        return d === null || d.tag !== 7 ? (d = Ft(
          h,
          p.mode,
          y,
          A
        ), d.return = p, d) : (d = o(d, h), d.return = p, d);
      }
      function L(p, d, h) {
        if (typeof d == "string" && d !== "" || typeof d == "number" || typeof d == "bigint")
          return d = Df(
            "" + d,
            p.mode,
            h
          ), d.return = p, d;
        if (typeof d == "object" && d !== null) {
          switch (d.$$typeof) {
            case Cu:
              return h = Vu(
                d.type,
                d.key,
                d.props,
                null,
                p.mode,
                h
              ), co(h, d), h.return = p, h;
            case Lo:
              return d = Rf(
                d,
                p.mode,
                h
              ), d.return = p, d;
            case ut:
              return d = qt(d), L(p, d, h);
          }
          if (yo(d) || ro(d))
            return d = Ft(
              d,
              p.mode,
              h,
              null
            ), d.return = p, d;
          if (typeof d.then == "function")
            return L(p, Ru(d), h);
          if (d.$$typeof === Ga)
            return L(
              p,
              Du(p, d),
              h
            );
          Ou(p, d);
        }
        return null;
      }
      function n(p, d, h, y) {
        var A = d !== null ? d.key : null;
        if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
          return A !== null ? null : f(p, d, "" + h, y);
        if (typeof h == "object" && h !== null) {
          switch (h.$$typeof) {
            case Cu:
              return h.key === A ? i(p, d, h, y) : null;
            case Lo:
              return h.key === A ? r(p, d, h, y) : null;
            case ut:
              return h = qt(h), n(p, d, h, y);
          }
          if (yo(h) || ro(h))
            return A !== null ? null : g(p, d, h, y, null);
          if (typeof h.then == "function")
            return n(
              p,
              d,
              Ru(h),
              y
            );
          if (h.$$typeof === Ga)
            return n(
              p,
              d,
              Du(p, h),
              y
            );
          Ou(p, h);
        }
        return null;
      }
      function m(p, d, h, y, A) {
        if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
          return p = p.get(h) || null, f(d, p, "" + y, A);
        if (typeof y == "object" && y !== null) {
          switch (y.$$typeof) {
            case Cu:
              return p = p.get(
                y.key === null ? h : y.key
              ) || null, i(d, p, y, A);
            case Lo:
              return p = p.get(
                y.key === null ? h : y.key
              ) || null, r(d, p, y, A);
            case ut:
              return y = qt(y), m(
                p,
                d,
                h,
                y,
                A
              );
          }
          if (yo(y) || ro(y))
            return p = p.get(h) || null, g(d, p, y, A, null);
          if (typeof y.then == "function")
            return m(
              p,
              d,
              h,
              Ru(y),
              A
            );
          if (y.$$typeof === Ga)
            return m(
              p,
              d,
              h,
              Du(d, y),
              A
            );
          Ou(d, y);
        }
        return null;
      }
      function w(p, d, h, y) {
        for (var A = null, D = null, I = d, M = d = 0, T = null; I !== null && M < h.length; M++) {
          I.index > M ? (T = I, I = null) : T = I.sibling;
          var R = n(
            p,
            I,
            h[M],
            y
          );
          if (R === null) {
            I === null && (I = T);
            break;
          }
          e && I && R.alternate === null && a(p, I), d = u(R, d, M), D === null ? A = R : D.sibling = R, D = R, I = T;
        }
        if (M === h.length)
          return t(p, I), F && Pa(p, M), A;
        if (I === null) {
          for (; M < h.length; M++)
            I = L(p, h[M], y), I !== null && (d = u(
              I,
              d,
              M
            ), D === null ? A = I : D.sibling = I, D = I);
          return F && Pa(p, M), A;
        }
        for (I = l(I); M < h.length; M++)
          T = m(
            I,
            p,
            M,
            h[M],
            y
          ), T !== null && (e && T.alternate !== null && I.delete(
            T.key === null ? M : T.key
          ), d = u(
            T,
            d,
            M
          ), D === null ? A = T : D.sibling = T, D = T);
        return e && I.forEach(function(J) {
          return a(p, J);
        }), F && Pa(p, M), A;
      }
      function C(p, d, h, y) {
        if (h == null) throw Error(S(151));
        for (var A = null, D = null, I = d, M = d = 0, T = null, R = h.next(); I !== null && !R.done; M++, R = h.next()) {
          I.index > M ? (T = I, I = null) : T = I.sibling;
          var J = n(p, I, R.value, y);
          if (J === null) {
            I === null && (I = T);
            break;
          }
          e && I && J.alternate === null && a(p, I), d = u(J, d, M), D === null ? A = J : D.sibling = J, D = J, I = T;
        }
        if (R.done)
          return t(p, I), F && Pa(p, M), A;
        if (I === null) {
          for (; !R.done; M++, R = h.next())
            R = L(p, R.value, y), R !== null && (d = u(R, d, M), D === null ? A = R : D.sibling = R, D = R);
          return F && Pa(p, M), A;
        }
        for (I = l(I); !R.done; M++, R = h.next())
          R = m(I, p, M, R.value, y), R !== null && (e && R.alternate !== null && I.delete(R.key === null ? M : R.key), d = u(R, d, M), D === null ? A = R : D.sibling = R, D = R);
        return e && I.forEach(function(G) {
          return a(p, G);
        }), F && Pa(p, M), A;
      }
      function k(p, d, h, y) {
        if (typeof h == "object" && h !== null && h.type === hl && h.key === null && (h = h.props.children), typeof h == "object" && h !== null) {
          switch (h.$$typeof) {
            case Cu:
              e: {
                for (var A = h.key; d !== null; ) {
                  if (d.key === A) {
                    if (A = h.type, A === hl) {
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
                    } else if (d.elementType === A || typeof A == "object" && A !== null && A.$$typeof === ut && qt(A) === d.type) {
                      t(
                        p,
                        d.sibling
                      ), y = o(d, h.props), co(y, h), y.return = p, p = y;
                      break e;
                    }
                    t(p, d);
                    break;
                  } else a(p, d);
                  d = d.sibling;
                }
                h.type === hl ? (y = Ft(
                  h.props.children,
                  p.mode,
                  y,
                  h.key
                ), y.return = p, p = y) : (y = Vu(
                  h.type,
                  h.key,
                  h.props,
                  null,
                  p.mode,
                  y
                ), co(y, h), y.return = p, p = y);
              }
              return s(p);
            case Lo:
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
                y = Rf(h, p.mode, y), y.return = p, p = y;
              }
              return s(p);
            case ut:
              return h = qt(h), k(
                p,
                d,
                h,
                y
              );
          }
          if (yo(h))
            return w(
              p,
              d,
              h,
              y
            );
          if (ro(h)) {
            if (A = ro(h), typeof A != "function") throw Error(S(150));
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
              Ru(h),
              y
            );
          if (h.$$typeof === Ga)
            return k(
              p,
              d,
              Du(p, h),
              y
            );
          Ou(p, h);
        }
        return typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint" ? (h = "" + h, d !== null && d.tag === 6 ? (t(p, d.sibling), y = o(d, h), y.return = p, p = y) : (t(p, d), y = Df(h, p.mode, y), y.return = p, p = y), s(p)) : t(p, d);
      }
      return function(p, d, h, y) {
        try {
          Fo = 0;
          var A = k(
            p,
            d,
            h,
            y
          );
          return Dl = null, A;
        } catch (I) {
          if (I === Yl || I === zs) throw I;
          var D = Je(29, I, null, p.mode);
          return D.lanes = y, D.return = p, D;
        }
      };
    }
    var Kt = op(!0), up = op(!1), st = !1;
    function mr(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null
      };
    }
    function bi(e, a) {
      e = e.updateQueue, a.updateQueue === e && (a.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        callbacks: null
      });
    }
    function yt(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function xt(e, a, t) {
      var l = e.updateQueue;
      if (l === null) return null;
      if (l = l.shared, (X & 2) !== 0) {
        var o = l.pending;
        return o === null ? a.next = a : (a.next = o.next, o.next = a), l.pending = a, a = is(e), Zc(e, null, t), a;
      }
      return Us(e, l, a, t), is(e);
    }
    function ko(e, a, t) {
      if (a = a.updateQueue, a !== null && (a = a.shared, (t & 4194048) !== 0)) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, Cc(e, t);
      }
    }
    function Ef(e, a) {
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
    var Si = !1;
    function Ao() {
      if (Si) {
        var e = Bl;
        if (e !== null) throw e;
      }
    }
    function Mo(e, a, t, l) {
      Si = !1;
      var o = e.updateQueue;
      st = !1;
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
          var n = f.lane & -536870913, m = n !== f.lane;
          if (m ? (N & n) === n : (l & n) === n) {
            n !== 0 && n === zl && (Si = !0), g !== null && (g = g.next = {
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
                  L = ue({}, L, n);
                  break e;
                case 2:
                  st = !0;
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
            }, g === null ? (r = g = m, i = L) : g = g.next = m, s |= n;
          if (f = f.next, f === null) {
            if (f = o.shared.pending, f === null)
              break;
            m = f, f = m.next, m.next = null, o.lastBaseUpdate = m, o.shared.pending = null;
          }
        } while (!0);
        g === null && (i = L), o.baseState = i, o.firstBaseUpdate = r, o.lastBaseUpdate = g, u === null && (o.shared.lanes = 0), Mt |= s, e.lanes = s, e.memoizedState = L;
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
    var ql = Da(null), cs = Da(0);
    function gn(e, a) {
      e = Ja, ee(cs, e), ee(ql, a), Ja = e | a.baseLanes;
    }
    function Ci() {
      ee(cs, Ja), ee(ql, ql.current);
    }
    function hr() {
      Ja = cs.current, Ie(ql), Ie(cs);
    }
    var ua = Da(null), ma = null;
    function it(e) {
      var a = e.alternate;
      ee(ne, ne.current & 1), ee(ua, e), ma === null && (a === null || ql.current !== null || a.memoizedState !== null) && (ma = e);
    }
    function vi(e) {
      ee(ne, ne.current), ee(ua, e), ma === null && (ma = e);
    }
    function ip(e) {
      e.tag === 22 ? (ee(ne, ne.current), ee(ua, e), ma === null && (ma = e)) : rt(e);
    }
    function rt() {
      ee(ne, ne.current), ee(ua, ua.current);
    }
    function Qe(e) {
      Ie(ua), ma === e && (ma = null), Ie(ne);
    }
    var ne = Da(0);
    function ps(e) {
      for (var a = e; a !== null; ) {
        if (a.tag === 13) {
          var t = a.memoizedState;
          if (t !== null && (t = t.dehydrated, t === null || _i(t) || Xi(t)))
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
    var ja = 0, H = null, Q = null, me = null, ms = !1, Rl = !1, Yt = !1, hs = 0, Go = 0, Ol = null, Z0 = 0;
    function ie() {
      throw Error(S(321));
    }
    function gr(e, a) {
      if (a === null) return !1;
      for (var t = 0; t < a.length && t < e.length; t++)
        if (!oa(e[t], a[t])) return !1;
      return !0;
    }
    function Lr(e, a, t, l, o, u) {
      return ja = u, H = a, a.memoizedState = null, a.updateQueue = null, a.lanes = 0, O.H = e === null || e.memoizedState === null ? Np : Mr, Yt = !1, u = t(l, o), Yt = !1, Rl && (u = dp(
        a,
        t,
        l,
        o
      )), rp(e), u;
    }
    function rp(e) {
      O.H = _o;
      var a = Q !== null && Q.next !== null;
      if (ja = 0, me = Q = H = null, ms = !1, Go = 0, Ol = null, a) throw Error(S(300));
      e === null || Le || (e = e.dependencies, e !== null && ds(e) && (Le = !0));
    }
    function dp(e, a, t, l) {
      H = e;
      var o = 0;
      do {
        if (Rl && (Ol = null), Go = 0, Rl = !1, 25 <= o) throw Error(S(301));
        if (o += 1, me = Q = null, e.updateQueue != null) {
          var u = e.updateQueue;
          u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
        }
        O.H = Pp, u = a(t, l);
      } while (Rl);
      return u;
    }
    function Q0() {
      var e = O.H, a = e.useState()[0];
      return a = typeof a.then == "function" ? tu(a) : a, e = e.useState()[0], (Q !== null ? Q.memoizedState : null) !== e && (H.flags |= 1024), a;
    }
    function yr() {
      var e = hs !== 0;
      return hs = 0, e;
    }
    function xr(e, a, t) {
      a.updateQueue = e.updateQueue, a.flags &= -2053, e.lanes &= ~t;
    }
    function wr(e) {
      if (ms) {
        for (e = e.memoizedState; e !== null; ) {
          var a = e.queue;
          a !== null && (a.pending = null), e = e.next;
        }
        ms = !1;
      }
      ja = 0, me = Q = H = null, Rl = !1, Go = hs = 0, Ol = null;
    }
    function Pe() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return me === null ? H.memoizedState = me = e : me = me.next = e, me;
    }
    function ce() {
      if (Q === null) {
        var e = H.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = Q.next;
      var a = me === null ? H.memoizedState : me.next;
      if (a !== null)
        me = a, Q = e;
      else {
        if (e === null)
          throw H.alternate === null ? Error(S(467)) : Error(S(310));
        Q = e, e = {
          memoizedState: Q.memoizedState,
          baseState: Q.baseState,
          baseQueue: Q.baseQueue,
          queue: Q.queue,
          next: null
        }, me === null ? H.memoizedState = me = e : me = me.next = e;
      }
      return me;
    }
    function qs() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function tu(e) {
      var a = Go;
      return Go += 1, Ol === null && (Ol = []), e = lp(Ol, e, a), a = H, (me === null ? a.memoizedState : me.next) === null && (a = a.alternate, O.H = a === null || a.memoizedState === null ? Np : Mr), e;
    }
    function Ns(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return tu(e);
        if (e.$$typeof === Ga) return Re(e);
      }
      throw Error(S(438, String(e)));
    }
    function br(e) {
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
      if (a == null && (a = { data: [], index: 0 }), t === null && (t = qs(), H.updateQueue = t), t.memoCache = a, t = a.data[a.index], t === void 0)
        for (t = a.data[a.index] = Array(e), l = 0; l < e; l++)
          t[l] = U1;
      return a.index++, t;
    }
    function Za(e, a) {
      return typeof a == "function" ? a(e) : a;
    }
    function Ku(e) {
      var a = ce();
      return Sr(a, Q, e);
    }
    function Sr(e, a, t) {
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
          if (L !== r.lane ? (N & L) === L : (ja & L) === L) {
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
              }), L === zl && (g = !0);
            else if ((ja & n) === n) {
              r = r.next, n === zl && (g = !0);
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
              }, i === null ? (f = i = L, s = u) : i = i.next = L, H.lanes |= n, Mt |= n;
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
            }, i === null ? (f = i = n, s = u) : i = i.next = n, H.lanes |= L, Mt |= L;
          r = r.next;
        } while (r !== null && r !== a);
        if (i === null ? s = u : i.next = f, !oa(u, e.memoizedState) && (Le = !0, g && (t = Bl, t !== null)))
          throw t;
        e.memoizedState = u, e.baseState = s, e.baseQueue = i, l.lastRenderedState = u;
      }
      return o === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
    }
    function Hf(e) {
      var a = ce(), t = a.queue;
      if (t === null) throw Error(S(311));
      t.lastRenderedReducer = e;
      var l = t.dispatch, o = t.pending, u = a.memoizedState;
      if (o !== null) {
        t.pending = null;
        var s = o = o.next;
        do
          u = e(u, s.action), s = s.next;
        while (s !== o);
        oa(u, a.memoizedState) || (Le = !0), a.memoizedState = u, a.baseQueue === null && (a.baseState = u), t.lastRenderedState = u;
      }
      return [u, l];
    }
    function np(e, a, t) {
      var l = H, o = ce(), u = F;
      if (u) {
        if (t === void 0) throw Error(S(407));
        t = t();
      } else t = a();
      var s = !oa(
        (Q || o).memoizedState,
        t
      );
      if (s && (o.memoizedState = t, Le = !0), o = o.queue, Cr(mp.bind(null, l, o, e), [
        e
      ]), o.getSnapshot !== a || s || me !== null && me.memoizedState.tag & 1) {
        if (l.flags |= 2048, Nl(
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
        ), $ === null) throw Error(S(349));
        u || (ja & 127) !== 0 || cp(l, a, t);
      }
      return t;
    }
    function cp(e, a, t) {
      e.flags |= 16384, e = { getSnapshot: a, value: t }, a = H.updateQueue, a === null ? (a = qs(), H.updateQueue = a, a.stores = [e]) : (t = a.stores, t === null ? a.stores = [e] : t.push(e));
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
        return !oa(e, t);
      } catch {
        return !0;
      }
    }
    function gp(e) {
      var a = $t(e, 2);
      a !== null && We(a, e, 2);
    }
    function Ii(e) {
      var a = Pe();
      if (typeof e == "function") {
        var t = e;
        if (e = t(), Yt) {
          nt(!0);
          try {
            t();
          } finally {
            nt(!1);
          }
        }
      }
      return a.memoizedState = a.baseState = e, a.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Za,
        lastRenderedState: e
      }, a;
    }
    function Lp(e, a, t, l) {
      return e.baseState = t, Sr(
        e,
        Q,
        typeof l == "function" ? l : Za
      );
    }
    function J0(e, a, t, l, o) {
      if (Fs(e)) throw Error(S(485));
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
        O.T !== null ? t(!0) : u.isTransition = !1, l(u), t = a.pending, t === null ? (u.next = a.pending = u, yp(a, u)) : (u.next = t.next, a.pending = t.next = u);
      }
    }
    function yp(e, a) {
      var t = a.action, l = a.payload, o = e.state;
      if (a.isTransition) {
        var u = O.T, s = {};
        O.T = s;
        try {
          var f = t(o, l), i = O.S;
          i !== null && i(s, f), Ln(e, a, f);
        } catch (r) {
          ki(e, a, r);
        } finally {
          u !== null && s.types !== null && (u.types = s.types), O.T = u;
        }
      } else
        try {
          u = t(o, l), Ln(e, a, u);
        } catch (r) {
          ki(e, a, r);
        }
    }
    function Ln(e, a, t) {
      t !== null && typeof t == "object" && typeof t.then == "function" ? t.then(
        function(l) {
          yn(e, a, l);
        },
        function(l) {
          return ki(e, a, l);
        }
      ) : yn(e, a, t);
    }
    function yn(e, a, t) {
      a.status = "fulfilled", a.value = t, xp(a), e.state = t, a = e.pending, a !== null && (t = a.next, t === a ? e.pending = null : (t = t.next, a.next = t, yp(e, t)));
    }
    function ki(e, a, t) {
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
        var t = $.formState;
        if (t !== null) {
          e: {
            var l = H;
            if (F) {
              if (oe) {
                a: {
                  for (var o = oe, u = pa; o.nodeType !== 8; ) {
                    if (!u) {
                      o = null;
                      break a;
                    }
                    if (o = ha(
                      o.nextSibling
                    ), o === null) {
                      o = null;
                      break a;
                    }
                  }
                  u = o.data, o = u === "F!" || u === "F" ? o : null;
                }
                if (o) {
                  oe = ha(
                    o.nextSibling
                  ), l = o.data === "F!";
                  break e;
                }
              }
              kt(l);
            }
            l = !1;
          }
          l && (a = t[0]);
        }
      }
      return t = Pe(), t.memoizedState = t.baseState = a, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: wp,
        lastRenderedState: a
      }, t.queue = l, t = Up.bind(
        null,
        H,
        l
      ), l.dispatch = t, l = Ii(!1), u = Ar.bind(
        null,
        H,
        !1,
        l.queue
      ), l = Pe(), o = {
        state: a,
        dispatch: null,
        action: e,
        pending: null
      }, l.queue = o, t = J0.bind(
        null,
        H,
        o,
        u,
        t
      ), o.dispatch = t, l.memoizedState = e, [a, t, !1];
    }
    function wn(e) {
      var a = ce();
      return bp(a, Q, e);
    }
    function bp(e, a, t) {
      if (a = Sr(
        e,
        a,
        wp
      )[0], e = Ku(Za)[0], typeof a == "object" && a !== null && typeof a.then == "function")
        try {
          var l = tu(a);
        } catch (s) {
          throw s === Yl ? zs : s;
        }
      else l = a;
      a = ce();
      var o = a.queue, u = o.dispatch;
      return t !== a.memoizedState && (H.flags |= 2048, Nl(
        9,
        { destroy: void 0 },
        $0.bind(null, o, t),
        null
      )), [l, u, e];
    }
    function $0(e, a) {
      e.action = a;
    }
    function bn(e) {
      var a = ce(), t = Q;
      if (t !== null)
        return bp(a, t, e);
      ce(), a = a.memoizedState, t = ce();
      var l = t.queue.dispatch;
      return t.memoizedState = e, [a, l, !1];
    }
    function Nl(e, a, t, l) {
      return e = { tag: e, create: t, deps: l, inst: a, next: null }, a = H.updateQueue, a === null && (a = qs(), H.updateQueue = a), t = a.lastEffect, t === null ? a.lastEffect = e.next = e : (l = t.next, t.next = e, e.next = l, a.lastEffect = e), e;
    }
    function Sp() {
      return ce().memoizedState;
    }
    function Yu(e, a, t, l) {
      var o = Pe();
      H.flags |= e, o.memoizedState = Nl(
        1 | a,
        { destroy: void 0 },
        t,
        l === void 0 ? null : l
      );
    }
    function Ps(e, a, t, l) {
      var o = ce();
      l = l === void 0 ? null : l;
      var u = o.memoizedState.inst;
      Q !== null && l !== null && gr(l, Q.memoizedState.deps) ? o.memoizedState = Nl(a, u, t, l) : (H.flags |= e, o.memoizedState = Nl(
        1 | a,
        u,
        t,
        l
      ));
    }
    function Sn(e, a) {
      Yu(8390656, 8, e, a);
    }
    function Cr(e, a) {
      Ps(2048, 8, e, a);
    }
    function eg(e) {
      H.flags |= 4;
      var a = H.updateQueue;
      if (a === null)
        a = qs(), H.updateQueue = a, a.events = [e];
      else {
        var t = a.events;
        t === null ? a.events = [e] : t.push(e);
      }
    }
    function Cp(e) {
      var a = ce().memoizedState;
      return eg({ ref: a, nextImpl: e }), function() {
        if ((X & 2) !== 0) throw Error(S(440));
        return a.impl.apply(void 0, arguments);
      };
    }
    function vp(e, a) {
      return Ps(4, 2, e, a);
    }
    function Ip(e, a) {
      return Ps(4, 4, e, a);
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
      t = t != null ? t.concat([e]) : null, Ps(4, 4, kp.bind(null, a, e), t);
    }
    function vr() {
    }
    function Mp(e, a) {
      var t = ce();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      return a !== null && gr(a, l[1]) ? l[0] : (t.memoizedState = [e, a], e);
    }
    function Tp(e, a) {
      var t = ce();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      if (a !== null && gr(a, l[1]))
        return l[0];
      if (l = e(), Yt) {
        nt(!0);
        try {
          e();
        } finally {
          nt(!1);
        }
      }
      return t.memoizedState = [l, a], l;
    }
    function Ir(e, a, t) {
      return t === void 0 || (ja & 1073741824) !== 0 && (N & 261930) === 0 ? e.memoizedState = a : (e.memoizedState = t, e = Lm(), H.lanes |= e, Mt |= e, t);
    }
    function Bp(e, a, t, l) {
      return oa(t, a) ? t : ql.current !== null ? (e = Ir(e, t, l), oa(e, a) || (Le = !0), e) : (ja & 42) === 0 || (ja & 1073741824) !== 0 && (N & 261930) === 0 ? (Le = !0, e.memoizedState = t) : (e = Lm(), H.lanes |= e, Mt |= e, a);
    }
    function Dp(e, a, t, l, o) {
      var u = V.p;
      V.p = u !== 0 && 8 > u ? u : 8;
      var s = O.T, f = {};
      O.T = f, Ar(e, !1, a, t);
      try {
        var i = o(), r = O.S;
        if (r !== null && r(f, i), i !== null && typeof i == "object" && typeof i.then == "function") {
          var g = j0(
            i,
            l
          );
          To(
            e,
            a,
            g,
            la(e)
          );
        } else
          To(
            e,
            a,
            l,
            la(e)
          );
      } catch (L) {
        To(
          e,
          a,
          { then: function() {
          }, status: "rejected", reason: L },
          la()
        );
      } finally {
        V.p = u, s !== null && f.types !== null && (s.types = f.types), O.T = s;
      }
    }
    function ag() {
    }
    function Ai(e, a, t, l) {
      if (e.tag !== 5) throw Error(S(476));
      var o = Rp(e).queue;
      Dp(
        e,
        o,
        a,
        Pt,
        t === null ? ag : function() {
          return Op(e), t(l);
        }
      );
    }
    function Rp(e) {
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
          lastRenderedReducer: Za,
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
          lastRenderedReducer: Za,
          lastRenderedState: t
        },
        next: null
      }, e.memoizedState = a, e = e.alternate, e !== null && (e.memoizedState = a), a;
    }
    function Op(e) {
      var a = Rp(e);
      a.next === null && (a = e.alternate.memoizedState), To(
        e,
        a.next.queue,
        {},
        la()
      );
    }
    function kr() {
      return Re(Wo);
    }
    function Ep() {
      return ce().memoizedState;
    }
    function Hp() {
      return ce().memoizedState;
    }
    function tg(e) {
      for (var a = e.return; a !== null; ) {
        switch (a.tag) {
          case 24:
          case 3:
            var t = la();
            e = yt(t);
            var l = xt(a, e, t);
            l !== null && (We(l, a, t), ko(l, a, t)), a = { cache: nr() }, e.payload = a;
            return;
        }
        a = a.return;
      }
    }
    function lg(e, a, t) {
      var l = la();
      t = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Fs(e) ? zp(a, t) : (t = fr(e, a, t, l), t !== null && (We(t, e, l), qp(t, a, l)));
    }
    function Up(e, a, t) {
      var l = la();
      To(e, a, t, l);
    }
    function To(e, a, t, l) {
      var o = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (Fs(e)) zp(a, o);
      else {
        var u = e.alternate;
        if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = a.lastRenderedReducer, u !== null))
          try {
            var s = a.lastRenderedState, f = u(s, t);
            if (o.hasEagerState = !0, o.eagerState = f, oa(f, s))
              return Us(e, a, o, 0), $ === null && Hs(), !1;
          } catch {
          }
        if (t = fr(e, a, o, l), t !== null)
          return We(t, e, l), qp(t, a, l), !0;
      }
      return !1;
    }
    function Ar(e, a, t, l) {
      if (l = {
        lane: 2,
        revertLane: Ur(),
        gesture: null,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Fs(e)) {
        if (a) throw Error(S(479));
      } else
        a = fr(
          e,
          t,
          l,
          2
        ), a !== null && We(a, e, 2);
    }
    function Fs(e) {
      var a = e.alternate;
      return e === H || a !== null && a === H;
    }
    function zp(e, a) {
      Rl = ms = !0;
      var t = e.pending;
      t === null ? a.next = a : (a.next = t.next, t.next = a), e.pending = a;
    }
    function qp(e, a, t) {
      if ((t & 4194048) !== 0) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, Cc(e, t);
      }
    }
    var _o = {
      readContext: Re,
      use: Ns,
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
    _o.useEffectEvent = ie;
    var Np = {
      readContext: Re,
      use: Ns,
      useCallback: function(e, a) {
        return Pe().memoizedState = [
          e,
          a === void 0 ? null : a
        ], e;
      },
      useContext: Re,
      useEffect: Sn,
      useImperativeHandle: function(e, a, t) {
        t = t != null ? t.concat([e]) : null, Yu(
          4194308,
          4,
          kp.bind(null, a, e),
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
        var t = Pe();
        a = a === void 0 ? null : a;
        var l = e();
        if (Yt) {
          nt(!0);
          try {
            e();
          } finally {
            nt(!1);
          }
        }
        return t.memoizedState = [l, a], l;
      },
      useReducer: function(e, a, t) {
        var l = Pe();
        if (t !== void 0) {
          var o = t(a);
          if (Yt) {
            nt(!0);
            try {
              t(a);
            } finally {
              nt(!1);
            }
          }
        } else o = a;
        return l.memoizedState = l.baseState = o, e = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: o
        }, l.queue = e, e = e.dispatch = lg.bind(
          null,
          H,
          e
        ), [l.memoizedState, e];
      },
      useRef: function(e) {
        var a = Pe();
        return e = { current: e }, a.memoizedState = e;
      },
      useState: function(e) {
        e = Ii(e);
        var a = e.queue, t = Up.bind(null, H, a);
        return a.dispatch = t, [e.memoizedState, t];
      },
      useDebugValue: vr,
      useDeferredValue: function(e, a) {
        var t = Pe();
        return Ir(t, e, a);
      },
      useTransition: function() {
        var e = Ii(!1);
        return e = Dp.bind(
          null,
          H,
          e.queue,
          !0,
          !1
        ), Pe().memoizedState = e, [!1, e];
      },
      useSyncExternalStore: function(e, a, t) {
        var l = H, o = Pe();
        if (F) {
          if (t === void 0)
            throw Error(S(407));
          t = t();
        } else {
          if (t = a(), $ === null)
            throw Error(S(349));
          (N & 127) !== 0 || cp(l, a, t);
        }
        o.memoizedState = t;
        var u = { value: t, getSnapshot: a };
        return o.queue = u, Sn(mp.bind(null, l, u, e), [
          e
        ]), l.flags |= 2048, Nl(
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
        var e = Pe(), a = $.identifierPrefix;
        if (F) {
          var t = Ma, l = Aa;
          t = (l & ~(1 << 32 - ta(l) - 1)).toString(32) + t, a = "_" + a + "R_" + t, t = hs++, 0 < t && (a += "H" + t.toString(32)), a += "_";
        } else
          t = Z0++, a = "_" + a + "r_" + t.toString(32) + "_";
        return e.memoizedState = a;
      },
      useHostTransitionStatus: kr,
      useFormState: xn,
      useActionState: xn,
      useOptimistic: function(e) {
        var a = Pe();
        a.memoizedState = a.baseState = e;
        var t = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null
        };
        return a.queue = t, a = Ar.bind(
          null,
          H,
          !0,
          t
        ), t.dispatch = a, [e, a];
      },
      useMemoCache: br,
      useCacheRefresh: function() {
        return Pe().memoizedState = tg.bind(
          null,
          H
        );
      },
      useEffectEvent: function(e) {
        var a = Pe(), t = { impl: e };
        return a.memoizedState = t, function() {
          if ((X & 2) !== 0)
            throw Error(S(440));
          return t.impl.apply(void 0, arguments);
        };
      }
    }, Mr = {
      readContext: Re,
      use: Ns,
      useCallback: Mp,
      useContext: Re,
      useEffect: Cr,
      useImperativeHandle: Ap,
      useInsertionEffect: vp,
      useLayoutEffect: Ip,
      useMemo: Tp,
      useReducer: Ku,
      useRef: Sp,
      useState: function() {
        return Ku(Za);
      },
      useDebugValue: vr,
      useDeferredValue: function(e, a) {
        var t = ce();
        return Bp(
          t,
          Q.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = Ku(Za)[0], a = ce().memoizedState;
        return [
          typeof e == "boolean" ? e : tu(e),
          a
        ];
      },
      useSyncExternalStore: np,
      useId: Ep,
      useHostTransitionStatus: kr,
      useFormState: wn,
      useActionState: wn,
      useOptimistic: function(e, a) {
        var t = ce();
        return Lp(t, Q, e, a);
      },
      useMemoCache: br,
      useCacheRefresh: Hp
    };
    Mr.useEffectEvent = Cp;
    var Pp = {
      readContext: Re,
      use: Ns,
      useCallback: Mp,
      useContext: Re,
      useEffect: Cr,
      useImperativeHandle: Ap,
      useInsertionEffect: vp,
      useLayoutEffect: Ip,
      useMemo: Tp,
      useReducer: Hf,
      useRef: Sp,
      useState: function() {
        return Hf(Za);
      },
      useDebugValue: vr,
      useDeferredValue: function(e, a) {
        var t = ce();
        return Q === null ? Ir(t, e, a) : Bp(
          t,
          Q.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = Hf(Za)[0], a = ce().memoizedState;
        return [
          typeof e == "boolean" ? e : tu(e),
          a
        ];
      },
      useSyncExternalStore: np,
      useId: Ep,
      useHostTransitionStatus: kr,
      useFormState: bn,
      useActionState: bn,
      useOptimistic: function(e, a) {
        var t = ce();
        return Q !== null ? Lp(t, Q, e, a) : (t.baseState = e, [e, t.queue.dispatch]);
      },
      useMemoCache: br,
      useCacheRefresh: Hp
    };
    Pp.useEffectEvent = Cp;
    function Uf(e, a, t, l) {
      a = e.memoizedState, t = t(l, a), t = t == null ? a : ue({}, a, t), e.memoizedState = t, e.lanes === 0 && (e.updateQueue.baseState = t);
    }
    var Mi = {
      enqueueSetState: function(e, a, t) {
        e = e._reactInternals;
        var l = la(), o = yt(l);
        o.payload = a, t != null && (o.callback = t), a = xt(e, o, l), a !== null && (We(a, e, l), ko(a, e, l));
      },
      enqueueReplaceState: function(e, a, t) {
        e = e._reactInternals;
        var l = la(), o = yt(l);
        o.tag = 1, o.payload = a, t != null && (o.callback = t), a = xt(e, o, l), a !== null && (We(a, e, l), ko(a, e, l));
      },
      enqueueForceUpdate: function(e, a) {
        e = e._reactInternals;
        var t = la(), l = yt(t);
        l.tag = 2, a != null && (l.callback = a), a = xt(e, l, t), a !== null && (We(a, e, t), ko(a, e, t));
      }
    };
    function Cn(e, a, t, l, o, u, s) {
      return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, s) : a.prototype && a.prototype.isPureReactComponent ? !qo(t, l) || !qo(o, u) : !0;
    }
    function vn(e, a, t, l) {
      e = a.state, typeof a.componentWillReceiveProps == "function" && a.componentWillReceiveProps(t, l), typeof a.UNSAFE_componentWillReceiveProps == "function" && a.UNSAFE_componentWillReceiveProps(t, l), a.state !== e && Mi.enqueueReplaceState(a, a.state, null);
    }
    function jt(e, a) {
      var t = a;
      if ("ref" in a) {
        t = {};
        for (var l in a)
          l !== "ref" && (t[l] = a[l]);
      }
      if (e = e.defaultProps) {
        t === a && (t = ue({}, t));
        for (var o in e)
          t[o] === void 0 && (t[o] = e[o]);
      }
      return t;
    }
    function Fp(e) {
      fs(e);
    }
    function Gp(e) {
      console.error(e);
    }
    function _p(e) {
      fs(e);
    }
    function gs(e, a) {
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
    function Ti(e, a, t) {
      return t = yt(t), t.tag = 3, t.payload = { element: null }, t.callback = function() {
        gs(e, a);
      }, t;
    }
    function Xp(e) {
      return e = yt(e), e.tag = 3, e;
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
        In(a, t, l), typeof o != "function" && (wt === null ? wt = /* @__PURE__ */ new Set([this]) : wt.add(this));
        var f = l.stack;
        this.componentDidCatch(l.value, {
          componentStack: f !== null ? f : ""
        });
      });
    }
    function og(e, a, t, l, o) {
      if (t.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
        if (a = t.alternate, a !== null && Kl(
          a,
          t,
          o,
          !0
        ), t = ua.current, t !== null) {
          switch (t.tag) {
            case 31:
            case 13:
              return ma === null ? bs() : t.alternate === null && re === 0 && (re = 3), t.flags &= -257, t.flags |= 65536, t.lanes = o, l === ns ? t.flags |= 16384 : (a = t.updateQueue, a === null ? t.updateQueue = /* @__PURE__ */ new Set([l]) : a.add(l), Kf(e, l, o)), !1;
            case 22:
              return t.flags |= 65536, l === ns ? t.flags |= 16384 : (a = t.updateQueue, a === null ? (a = {
                transitions: null,
                markerInstances: null,
                retryQueue: /* @__PURE__ */ new Set([l])
              }, t.updateQueue = a) : (t = a.retryQueue, t === null ? a.retryQueue = /* @__PURE__ */ new Set([l]) : t.add(l)), Kf(e, l, o)), !1;
          }
          throw Error(S(435, t.tag));
        }
        return Kf(e, l, o), bs(), !1;
      }
      if (F)
        return a = ua.current, a !== null ? ((a.flags & 65536) === 0 && (a.flags |= 256), a.flags |= 65536, a.lanes = o, l !== gi && (e = Error(S(422), { cause: l }), Po(ca(e, t)))) : (l !== gi && (a = Error(S(423), {
          cause: l
        }), Po(
          ca(a, t)
        )), e = e.current.alternate, e.flags |= 65536, o &= -o, e.lanes |= o, l = ca(l, t), o = Ti(
          e.stateNode,
          l,
          o
        ), Ef(e, o), re !== 4 && (re = 2)), !1;
      var u = Error(S(520), { cause: l });
      if (u = ca(u, t), Ro === null ? Ro = [u] : Ro.push(u), re !== 4 && (re = 2), a === null) return !0;
      l = ca(l, t), t = a;
      do {
        switch (t.tag) {
          case 3:
            return t.flags |= 65536, e = o & -o, t.lanes |= e, e = Ti(t.stateNode, l, e), Ef(t, e), !1;
          case 1:
            if (a = t.type, u = t.stateNode, (t.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (wt === null || !wt.has(u))))
              return t.flags |= 65536, o &= -o, t.lanes |= o, o = Xp(o), Vp(
                o,
                e,
                t,
                l
              ), Ef(t, o), !1;
        }
        t = t.return;
      } while (t !== null);
      return !1;
    }
    var Tr = Error(S(461)), Le = !1;
    function Te(e, a, t, l) {
      a.child = e === null ? up(a, null, t, l) : Kt(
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
      return Wt(a), l = Lr(
        e,
        a,
        t,
        s,
        u,
        o
      ), f = yr(), e !== null && !Le ? (xr(e, a, o), Qa(e, a, o)) : (F && f && rr(a), a.flags |= 1, Te(e, a, l, o), a.child);
    }
    function An(e, a, t, l, o) {
      if (e === null) {
        var u = t.type;
        return typeof u == "function" && !ir(u) && u.defaultProps === void 0 && t.compare === null ? (a.tag = 15, a.type = u, Wp(
          e,
          a,
          u,
          l,
          o
        )) : (e = Vu(
          t.type,
          null,
          l,
          a,
          a.mode,
          o
        ), e.ref = a.ref, e.return = a, a.child = e);
      }
      if (u = e.child, !Br(e, o)) {
        var s = u.memoizedProps;
        if (t = t.compare, t = t !== null ? t : qo, t(s, l) && e.ref === a.ref)
          return Qa(e, a, o);
      }
      return a.flags |= 1, e = Va(u, l), e.ref = a.ref, e.return = a, a.child = e;
    }
    function Wp(e, a, t, l, o) {
      if (e !== null) {
        var u = e.memoizedProps;
        if (qo(u, l) && e.ref === a.ref)
          if (Le = !1, a.pendingProps = l = u, Br(e, o))
            (e.flags & 131072) !== 0 && (Le = !0);
          else
            return a.lanes = e.lanes, Qa(e, a, o);
      }
      return Bi(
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
          a.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Wu(
            a,
            u !== null ? u.cachePool : null
          ), u !== null ? gn(a, u) : Ci(), ip(a);
        else
          return l = a.lanes = 536870912, Mn(
            e,
            a,
            u !== null ? u.baseLanes | t : t,
            t,
            l
          );
      } else
        u !== null ? (Wu(a, u.cachePool), gn(a, u), rt(a), a.memoizedState = null) : (e !== null && Wu(a, null), Ci(), rt(a));
      return Te(e, a, o, t), a.child;
    }
    function wo(e, a) {
      return e !== null && e.tag === 22 || a.stateNode !== null || (a.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), a.sibling;
    }
    function Mn(e, a, t, l, o) {
      var u = cr();
      return u = u === null ? null : { parent: ge._currentValue, pool: u }, a.memoizedState = {
        baseLanes: t,
        cachePool: u
      }, e !== null && Wu(a, null), Ci(), ip(a), e !== null && Kl(e, a, l, !0), a.childLanes = o, null;
    }
    function ju(e, a) {
      return a = Ls(
        { mode: a.mode, children: a.children },
        e.mode
      ), a.ref = e.ref, e.child = a, a.return = e, a;
    }
    function Tn(e, a, t) {
      return Kt(a, e.child, null, t), e = ju(a, a.pendingProps), e.flags |= 2, Qe(a), a.memoizedState = null, e;
    }
    function ug(e, a, t) {
      var l = a.pendingProps, o = (a.flags & 128) !== 0;
      if (a.flags &= -129, e === null) {
        if (F) {
          if (l.mode === "hidden")
            return e = ju(a, l), a.lanes = 536870912, wo(null, e);
          if (vi(a), (e = oe) ? (e = Nm(
            e,
            pa
          ), e = e !== null && e.data === "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: It !== null ? { id: Aa, overflow: Ma } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = Jc(e), t.return = a, a.child = t, De = a, oe = null)) : e = null, e === null) throw kt(a);
          return a.lanes = 536870912, null;
        }
        return ju(a, l);
      }
      var u = e.memoizedState;
      if (u !== null) {
        var s = u.dehydrated;
        if (vi(a), o)
          if (a.flags & 256)
            a.flags &= -257, a = Tn(
              e,
              a,
              t
            );
          else if (a.memoizedState !== null)
            a.child = e.child, a.flags |= 128, a = null;
          else throw Error(S(558));
        else if (Le || Kl(e, a, t, !1), o = (t & e.childLanes) !== 0, Le || o) {
          if (l = $, l !== null && (s = vc(l, t), s !== 0 && s !== u.retryLane))
            throw u.retryLane = s, $t(e, s), We(l, e, s), Tr;
          bs(), a = Tn(
            e,
            a,
            t
          );
        } else
          e = u.treeContext, oe = ha(s.nextSibling), De = a, F = !0, Lt = null, pa = !1, e !== null && ep(a, e), a = ju(a, l), a.flags |= 4096;
        return a;
      }
      return e = Va(e.child, {
        mode: l.mode,
        children: l.children
      }), e.ref = a.ref, a.child = e, e.return = a, e;
    }
    function Zu(e, a) {
      var t = a.ref;
      if (t === null)
        e !== null && e.ref !== null && (a.flags |= 4194816);
      else {
        if (typeof t != "function" && typeof t != "object")
          throw Error(S(284));
        (e === null || e.ref !== t) && (a.flags |= 4194816);
      }
    }
    function Bi(e, a, t, l, o) {
      return Wt(a), t = Lr(
        e,
        a,
        t,
        l,
        void 0,
        o
      ), l = yr(), e !== null && !Le ? (xr(e, a, o), Qa(e, a, o)) : (F && l && rr(a), a.flags |= 1, Te(e, a, t, o), a.child);
    }
    function Bn(e, a, t, l, o, u) {
      return Wt(a), a.updateQueue = null, t = dp(
        a,
        l,
        t,
        o
      ), rp(e), l = yr(), e !== null && !Le ? (xr(e, a, u), Qa(e, a, u)) : (F && l && rr(a), a.flags |= 1, Te(e, a, t, u), a.child);
    }
    function Dn(e, a, t, l, o) {
      if (Wt(a), a.stateNode === null) {
        var u = Cl, s = t.contextType;
        typeof s == "object" && s !== null && (u = Re(s)), u = new t(l, u), a.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Mi, a.stateNode = u, u._reactInternals = a, u = a.stateNode, u.props = l, u.state = a.memoizedState, u.refs = {}, mr(a), s = t.contextType, u.context = typeof s == "object" && s !== null ? Re(s) : Cl, u.state = a.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (Uf(
          a,
          t,
          s,
          l
        ), u.state = a.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (s = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), s !== u.state && Mi.enqueueReplaceState(u, u.state, null), Mo(a, l, u, o), Ao(), u.state = a.memoizedState), typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !0;
      } else if (e === null) {
        u = a.stateNode;
        var f = a.memoizedProps, i = jt(t, f);
        u.props = i;
        var r = u.context, g = t.contextType;
        s = Cl, typeof g == "object" && g !== null && (s = Re(g));
        var L = t.getDerivedStateFromProps;
        g = typeof L == "function" || typeof u.getSnapshotBeforeUpdate == "function", f = a.pendingProps !== f, g || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f || r !== s) && vn(
          a,
          u,
          l,
          s
        ), st = !1;
        var n = a.memoizedState;
        u.state = n, Mo(a, l, u, o), Ao(), r = a.memoizedState, f || n !== r || st ? (typeof L == "function" && (Uf(
          a,
          t,
          L,
          l
        ), r = a.memoizedState), (i = st || Cn(
          a,
          t,
          i,
          l,
          n,
          r,
          s
        )) ? (g || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (a.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), a.memoizedProps = l, a.memoizedState = r), u.props = l, u.state = r, u.context = s, l = i) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !1);
      } else {
        u = a.stateNode, bi(e, a), s = a.memoizedProps, g = jt(t, s), u.props = g, L = a.pendingProps, n = u.context, r = t.contextType, i = Cl, typeof r == "object" && r !== null && (i = Re(r)), f = t.getDerivedStateFromProps, (r = typeof f == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s !== L || n !== i) && vn(
          a,
          u,
          l,
          i
        ), st = !1, n = a.memoizedState, u.state = n, Mo(a, l, u, o), Ao();
        var m = a.memoizedState;
        s !== L || n !== m || st || e !== null && e.dependencies !== null && ds(e.dependencies) ? (typeof f == "function" && (Uf(
          a,
          t,
          f,
          l
        ), m = a.memoizedState), (g = st || Cn(
          a,
          t,
          g,
          l,
          n,
          m,
          i
        ) || e !== null && e.dependencies !== null && ds(e.dependencies)) ? (r || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, m, i), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
          l,
          m,
          i
        )), typeof u.componentDidUpdate == "function" && (a.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (a.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && n === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && n === e.memoizedState || (a.flags |= 1024), a.memoizedProps = l, a.memoizedState = m), u.props = l, u.state = m, u.context = i, l = g) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && n === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && n === e.memoizedState || (a.flags |= 1024), l = !1);
      }
      return u = l, Zu(e, a), l = (a.flags & 128) !== 0, u || l ? (u = a.stateNode, t = l && typeof t.getDerivedStateFromError != "function" ? null : u.render(), a.flags |= 1, e !== null && l ? (a.child = Kt(
        a,
        e.child,
        null,
        o
      ), a.child = Kt(
        a,
        null,
        t,
        o
      )) : Te(e, a, t, o), a.memoizedState = u.state, e = a.child) : e = Qa(
        e,
        a,
        o
      ), e;
    }
    function Rn(e, a, t, l) {
      return Vt(), a.flags |= 256, Te(e, a, t, l), a.child;
    }
    var zf = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    };
    function qf(e) {
      return { baseLanes: e, cachePool: tp() };
    }
    function Nf(e, a, t) {
      return e = e !== null ? e.childLanes & ~t : 0, a && (e |= $e), e;
    }
    function Yp(e, a, t) {
      var l = a.pendingProps, o = !1, u = (a.flags & 128) !== 0, s;
      if ((s = u) || (s = e !== null && e.memoizedState === null ? !1 : (ne.current & 2) !== 0), s && (o = !0, a.flags &= -129), s = (a.flags & 32) !== 0, a.flags &= -33, e === null) {
        if (F) {
          if (o ? it(a) : rt(a), (e = oe) ? (e = Nm(
            e,
            pa
          ), e = e !== null && e.data !== "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: It !== null ? { id: Aa, overflow: Ma } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = Jc(e), t.return = a, a.child = t, De = a, oe = null)) : e = null, e === null) throw kt(a);
          return Xi(e) ? a.lanes = 32 : a.lanes = 536870912, null;
        }
        var f = l.children;
        return l = l.fallback, o ? (rt(a), o = a.mode, f = Ls(
          { mode: "hidden", children: f },
          o
        ), l = Ft(
          l,
          o,
          t,
          null
        ), f.return = a, l.return = a, f.sibling = l, a.child = f, l = a.child, l.memoizedState = qf(t), l.childLanes = Nf(
          e,
          s,
          t
        ), a.memoizedState = zf, wo(null, l)) : (it(a), Di(a, f));
      }
      var i = e.memoizedState;
      if (i !== null && (f = i.dehydrated, f !== null)) {
        if (u)
          a.flags & 256 ? (it(a), a.flags &= -257, a = Pf(
            e,
            a,
            t
          )) : a.memoizedState !== null ? (rt(a), a.child = e.child, a.flags |= 128, a = null) : (rt(a), f = l.fallback, o = a.mode, l = Ls(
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
          ), l = a.child, l.memoizedState = qf(t), l.childLanes = Nf(
            e,
            s,
            t
          ), a.memoizedState = zf, a = wo(null, l));
        else if (it(a), Xi(f)) {
          if (s = f.nextSibling && f.nextSibling.dataset, s) var r = s.dgst;
          s = r, l = Error(S(419)), l.stack = "", l.digest = s, Po({ value: l, source: null, stack: null }), a = Pf(
            e,
            a,
            t
          );
        } else if (Le || Kl(e, a, t, !1), s = (t & e.childLanes) !== 0, Le || s) {
          if (s = $, s !== null && (l = vc(s, t), l !== 0 && l !== i.retryLane))
            throw i.retryLane = l, $t(e, l), We(s, e, l), Tr;
          _i(f) || bs(), a = Pf(
            e,
            a,
            t
          );
        } else
          _i(f) ? (a.flags |= 192, a.child = e.child, a = null) : (e = i.treeContext, oe = ha(
            f.nextSibling
          ), De = a, F = !0, Lt = null, pa = !1, e !== null && ep(a, e), a = Di(
            a,
            l.children
          ), a.flags |= 4096);
        return a;
      }
      return o ? (rt(a), f = l.fallback, o = a.mode, i = e.child, r = i.sibling, l = Va(i, {
        mode: "hidden",
        children: l.children
      }), l.subtreeFlags = i.subtreeFlags & 65011712, r !== null ? f = Va(
        r,
        f
      ) : (f = Ft(
        f,
        o,
        t,
        null
      ), f.flags |= 2), f.return = a, l.return = a, l.sibling = f, a.child = l, wo(null, l), l = a.child, f = e.child.memoizedState, f === null ? f = qf(t) : (o = f.cachePool, o !== null ? (i = ge._currentValue, o = o.parent !== i ? { parent: i, pool: i } : o) : o = tp(), f = {
        baseLanes: f.baseLanes | t,
        cachePool: o
      }), l.memoizedState = f, l.childLanes = Nf(
        e,
        s,
        t
      ), a.memoizedState = zf, wo(e.child, l)) : (it(a), t = e.child, e = t.sibling, t = Va(t, {
        mode: "visible",
        children: l.children
      }), t.return = a, t.sibling = null, e !== null && (s = a.deletions, s === null ? (a.deletions = [e], a.flags |= 16) : s.push(e)), a.child = t, a.memoizedState = null, t);
    }
    function Di(e, a) {
      return a = Ls(
        { mode: "visible", children: a },
        e.mode
      ), a.return = e, e.child = a;
    }
    function Ls(e, a) {
      return e = Je(22, e, null, a), e.lanes = 0, e;
    }
    function Pf(e, a, t) {
      return Kt(a, e.child, null, t), e = Di(
        a,
        a.pendingProps.children
      ), e.flags |= 2, a.memoizedState = null, e;
    }
    function On(e, a, t) {
      e.lanes |= a;
      var l = e.alternate;
      l !== null && (l.lanes |= a), yi(e.return, a, t);
    }
    function Ff(e, a, t, l, o, u) {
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
      var s = ne.current, f = (s & 2) !== 0;
      if (f ? (s = s & 1 | 2, a.flags |= 128) : s &= 1, ee(ne, s), Te(e, a, l, t), l = F ? No : 0, !f && e !== null && (e.flags & 128) !== 0)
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
            e = t.alternate, e !== null && ps(e) === null && (o = t), t = t.sibling;
          t = o, t === null ? (o = a.child, a.child = null) : (o = t.sibling, t.sibling = null), Ff(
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
            if (e = o.alternate, e !== null && ps(e) === null) {
              a.child = o;
              break;
            }
            e = o.sibling, o.sibling = t, t = o, o = e;
          }
          Ff(
            a,
            !0,
            t,
            null,
            u,
            l
          );
          break;
        case "together":
          Ff(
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
    function Qa(e, a, t) {
      if (e !== null && (a.dependencies = e.dependencies), Mt |= a.lanes, (t & a.childLanes) === 0)
        if (e !== null) {
          if (Kl(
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
        for (e = a.child, t = Va(e, e.pendingProps), a.child = t, t.return = a; e.sibling !== null; )
          e = e.sibling, t = t.sibling = Va(e, e.pendingProps), t.return = a;
        t.sibling = null;
      }
      return a.child;
    }
    function Br(e, a) {
      return (e.lanes & a) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && ds(e)));
    }
    function sg(e, a, t) {
      switch (a.tag) {
        case 3:
          ls(a, a.stateNode.containerInfo), ft(a, ge, e.memoizedState.cache), Vt();
          break;
        case 27:
        case 5:
          ui(a);
          break;
        case 4:
          ls(a, a.stateNode.containerInfo);
          break;
        case 10:
          ft(
            a,
            a.type,
            a.memoizedProps.value
          );
          break;
        case 31:
          if (a.memoizedState !== null)
            return a.flags |= 128, vi(a), null;
          break;
        case 13:
          var l = a.memoizedState;
          if (l !== null)
            return l.dehydrated !== null ? (it(a), a.flags |= 128, null) : (t & a.child.childLanes) !== 0 ? Yp(e, a, t) : (it(a), e = Qa(
              e,
              a,
              t
            ), e !== null ? e.sibling : null);
          it(a);
          break;
        case 19:
          var o = (e.flags & 128) !== 0;
          if (l = (t & a.childLanes) !== 0, l || (Kl(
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
          if (o = a.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), ee(ne, ne.current), l) break;
          return null;
        case 22:
          return a.lanes = 0, Kp(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          ft(a, ge, e.memoizedState.cache);
      }
      return Qa(e, a, t);
    }
    function Zp(e, a, t) {
      if (e !== null)
        if (e.memoizedProps !== a.pendingProps)
          Le = !0;
        else {
          if (!Br(e, t) && (a.flags & 128) === 0)
            return Le = !1, sg(
              e,
              a,
              t
            );
          Le = (e.flags & 131072) !== 0;
        }
      else
        Le = !1, F && (a.flags & 1048576) !== 0 && $c(a, No, a.index);
      switch (a.lanes = 0, a.tag) {
        case 16:
          e: {
            var l = a.pendingProps;
            if (e = qt(a.elementType), a.type = e, typeof e == "function")
              ir(e) ? (l = jt(e, l), a.tag = 1, a = Dn(
                null,
                a,
                e,
                l,
                t
              )) : (a.tag = 0, a = Bi(
                null,
                a,
                e,
                l,
                t
              ));
            else {
              if (e != null) {
                var o = e.$$typeof;
                if (o === Yi) {
                  a.tag = 11, a = kn(
                    null,
                    a,
                    e,
                    l,
                    t
                  );
                  break e;
                } else if (o === ji) {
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
              throw a = li(e) || e, Error(S(306, a, ""));
            }
          }
          return a;
        case 0:
          return Bi(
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
          ), Dn(
            e,
            a,
            l,
            o,
            t
          );
        case 3:
          e: {
            if (ls(
              a,
              a.stateNode.containerInfo
            ), e === null) throw Error(S(387));
            l = a.pendingProps;
            var u = a.memoizedState;
            o = u.element, bi(e, a), Mo(a, l, null, t);
            var s = a.memoizedState;
            if (l = s.cache, ft(a, ge, l), l !== u.cache && xi(
              a,
              [ge],
              t,
              !0
            ), Ao(), l = s.element, u.isDehydrated)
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
                o = ca(
                  Error(S(424)),
                  a
                ), Po(o), a = Rn(
                  e,
                  a,
                  l,
                  t
                );
                break e;
              } else
                for (e = a.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, oe = ha(e.firstChild), De = a, F = !0, Lt = null, pa = !0, t = up(
                  a,
                  null,
                  l,
                  t
                ), a.child = t; t; )
                  t.flags = t.flags & -3 | 4096, t = t.sibling;
            else {
              if (Vt(), l === o) {
                a = Qa(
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
          return Zu(e, a), e === null ? (t = ac(
            a.type,
            null,
            a.pendingProps,
            null
          )) ? a.memoizedState = t : F || (t = a.type, e = a.pendingProps, l = Is(
            gt.current
          ).createElement(t), l[Be] = a, l[Ke] = e, Oe(l, t, e), ve(l), a.stateNode = l) : a.memoizedState = ac(
            a.type,
            e.memoizedProps,
            a.pendingProps,
            e.memoizedState
          ), null;
        case 27:
          return ui(a), e === null && F && (l = a.stateNode = Pm(
            a.type,
            a.pendingProps,
            gt.current
          ), De = a, pa = !0, o = oe, Bt(a.type) ? (Vi = o, oe = ha(l.firstChild)) : oe = o), Te(
            e,
            a,
            a.pendingProps.children,
            t
          ), Zu(e, a), e === null && (a.flags |= 4194304), a.child;
        case 5:
          return e === null && F && ((o = l = oe) && (l = Eg(
            l,
            a.type,
            a.pendingProps,
            pa
          ), l !== null ? (a.stateNode = l, De = a, oe = ha(l.firstChild), pa = !1, o = !0) : o = !1), o || kt(a)), ui(a), o = a.type, u = a.pendingProps, s = e !== null ? e.memoizedProps : null, l = u.children, Fi(o, u) ? l = null : s !== null && Fi(o, s) && (a.flags |= 32), a.memoizedState !== null && (o = Lr(
            e,
            a,
            Q0,
            null,
            null,
            t
          ), Wo._currentValue = o), Zu(e, a), Te(e, a, l, t), a.child;
        case 6:
          return e === null && F && ((e = t = oe) && (t = Hg(
            t,
            a.pendingProps,
            pa
          ), t !== null ? (a.stateNode = t, De = a, oe = null, e = !0) : e = !1), e || kt(a)), null;
        case 13:
          return Yp(e, a, t);
        case 4:
          return ls(
            a,
            a.stateNode.containerInfo
          ), l = a.pendingProps, e === null ? a.child = Kt(
            a,
            null,
            l,
            t
          ) : Te(e, a, l, t), a.child;
        case 11:
          return kn(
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
          return l = a.pendingProps, ft(a, a.type, l.value), Te(e, a, l.children, t), a.child;
        case 9:
          return o = a.type._context, l = a.pendingProps.children, Wt(a), o = Re(o), l = l(o), a.flags |= 1, Te(e, a, l, t), a.child;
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
          return ug(e, a, t);
        case 22:
          return Kp(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          return Wt(a), l = Re(ge), e === null ? (o = cr(), o === null && (o = $, u = nr(), o.pooledCache = u, u.refCount++, u !== null && (o.pooledCacheLanes |= t), o = u), a.memoizedState = { parent: l, cache: o }, mr(a), ft(a, ge, o)) : ((e.lanes & t) !== 0 && (bi(e, a), Mo(a, null, null, t), Ao()), o = e.memoizedState, u = a.memoizedState, o.parent !== l ? (o = { parent: l, cache: l }, a.memoizedState = o, a.lanes === 0 && (a.memoizedState = a.updateQueue.baseState = o), ft(a, ge, l)) : (l = u.cache, ft(a, ge, l), l !== o.cache && xi(
            a,
            [ge],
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
    function Ua(e) {
      e.flags |= 4;
    }
    function Gf(e, a, t, l, o) {
      if ((a = (e.mode & 32) !== 0) && (a = !1), a) {
        if (e.flags |= 16777216, (o & 335544128) === o)
          if (e.stateNode.complete) e.flags |= 8192;
          else if (wm()) e.flags |= 8192;
          else
            throw _t = ns, pr;
      } else e.flags &= -16777217;
    }
    function En(e, a) {
      if (a.type !== "stylesheet" || (a.state.loading & 4) !== 0)
        e.flags &= -16777217;
      else if (e.flags |= 16777216, !_m(a))
        if (wm()) e.flags |= 8192;
        else
          throw _t = ns, pr;
    }
    function Eu(e, a) {
      a !== null && (e.flags |= 4), e.flags & 16384 && (a = e.tag !== 22 ? bc() : 536870912, e.lanes |= a, Pl |= a);
    }
    function po(e, a) {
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
    function le(e) {
      var a = e.alternate !== null && e.alternate.child === e.child, t = 0, l = 0;
      if (a)
        for (var o = e.child; o !== null; )
          t |= o.lanes | o.childLanes, l |= o.subtreeFlags & 65011712, l |= o.flags & 65011712, o.return = e, o = o.sibling;
      else
        for (o = e.child; o !== null; )
          t |= o.lanes | o.childLanes, l |= o.subtreeFlags, l |= o.flags, o.return = e, o = o.sibling;
      return e.subtreeFlags |= l, e.childLanes = t, a;
    }
    function fg(e, a, t) {
      var l = a.pendingProps;
      switch (dr(a), a.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return le(a), null;
        case 1:
          return le(a), null;
        case 3:
          return t = a.stateNode, l = null, e !== null && (l = e.memoizedState.cache), a.memoizedState.cache !== l && (a.flags |= 2048), Wa(ge), El(), t.pendingContext && (t.context = t.pendingContext, t.pendingContext = null), (e === null || e.child === null) && (nl(a) ? Ua(a) : e === null || e.memoizedState.isDehydrated && (a.flags & 256) === 0 || (a.flags |= 1024, Of())), le(a), null;
        case 26:
          var o = a.type, u = a.memoizedState;
          return e === null ? (Ua(a), u !== null ? (le(a), En(a, u)) : (le(a), Gf(
            a,
            o,
            null,
            l,
            t
          ))) : u ? u !== e.memoizedState ? (Ua(a), le(a), En(a, u)) : (le(a), a.flags &= -16777217) : (e = e.memoizedProps, e !== l && Ua(a), le(a), Gf(
            a,
            o,
            e,
            l,
            t
          )), null;
        case 27:
          if (os(a), t = gt.current, o = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && Ua(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(S(166));
              return le(a), null;
            }
            e = Ba.current, nl(a) ? rn(a, e) : (e = Pm(o, l, t), a.stateNode = e, Ua(a));
          }
          return le(a), null;
        case 5:
          if (os(a), o = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && Ua(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(S(166));
              return le(a), null;
            }
            if (u = Ba.current, nl(a))
              rn(a, u);
            else {
              var s = Is(
                gt.current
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
              l && Ua(a);
            }
          }
          return le(a), Gf(
            a,
            a.type,
            e === null ? null : e.memoizedProps,
            a.pendingProps,
            t
          ), null;
        case 6:
          if (e && a.stateNode != null)
            e.memoizedProps !== l && Ua(a);
          else {
            if (typeof l != "string" && a.stateNode === null)
              throw Error(S(166));
            if (e = gt.current, nl(a)) {
              if (e = a.stateNode, t = a.memoizedProps, l = null, o = De, o !== null)
                switch (o.tag) {
                  case 27:
                  case 5:
                    l = o.memoizedProps;
                }
              e[Be] = a, e = !!(e.nodeValue === t || l !== null && l.suppressHydrationWarning === !0 || Um(e.nodeValue, t)), e || kt(a, !0);
            } else
              e = Is(e).createTextNode(
                l
              ), e[Be] = a, a.stateNode = e;
          }
          return le(a), null;
        case 31:
          if (t = a.memoizedState, e === null || e.memoizedState !== null) {
            if (l = nl(a), t !== null) {
              if (e === null) {
                if (!l) throw Error(S(318));
                if (e = a.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(S(557));
                e[Be] = a;
              } else
                Vt(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              le(a), e = !1;
            } else
              t = Of(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = t), e = !0;
            if (!e)
              return a.flags & 256 ? (Qe(a), a) : (Qe(a), null);
            if ((a.flags & 128) !== 0)
              throw Error(S(558));
          }
          return le(a), null;
        case 13:
          if (l = a.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (o = nl(a), l !== null && l.dehydrated !== null) {
              if (e === null) {
                if (!o) throw Error(S(318));
                if (o = a.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(S(317));
                o[Be] = a;
              } else
                Vt(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              le(a), o = !1;
            } else
              o = Of(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), o = !0;
            if (!o)
              return a.flags & 256 ? (Qe(a), a) : (Qe(a), null);
          }
          return Qe(a), (a.flags & 128) !== 0 ? (a.lanes = t, a) : (t = l !== null, e = e !== null && e.memoizedState !== null, t && (l = a.child, o = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (o = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== o && (l.flags |= 2048)), t !== e && t && (a.child.flags |= 8192), Eu(a, a.updateQueue), le(a), null);
        case 4:
          return El(), e === null && zr(a.stateNode.containerInfo), le(a), null;
        case 10:
          return Wa(a.type), le(a), null;
        case 19:
          if (Ie(ne), l = a.memoizedState, l === null) return le(a), null;
          if (o = (a.flags & 128) !== 0, u = l.rendering, u === null)
            if (o) po(l, !1);
            else {
              if (re !== 0 || e !== null && (e.flags & 128) !== 0)
                for (e = a.child; e !== null; ) {
                  if (u = ps(e), u !== null) {
                    for (a.flags |= 128, po(l, !1), e = u.updateQueue, a.updateQueue = e, Eu(a, e), a.subtreeFlags = 0, e = t, t = a.child; t !== null; )
                      Qc(t, e), t = t.sibling;
                    return ee(
                      ne,
                      ne.current & 1 | 2
                    ), F && Pa(a, l.treeForkCount), a.child;
                  }
                  e = e.sibling;
                }
              l.tail !== null && ea() > xs && (a.flags |= 128, o = !0, po(l, !1), a.lanes = 4194304);
            }
          else {
            if (!o)
              if (e = ps(u), e !== null) {
                if (a.flags |= 128, o = !0, e = e.updateQueue, a.updateQueue = e, Eu(a, e), po(l, !0), l.tail === null && l.tailMode === "hidden" && !u.alternate && !F)
                  return le(a), null;
              } else
                2 * ea() - l.renderingStartTime > xs && t !== 536870912 && (a.flags |= 128, o = !0, po(l, !1), a.lanes = 4194304);
            l.isBackwards ? (u.sibling = a.child, a.child = u) : (e = l.last, e !== null ? e.sibling = u : a.child = u, l.last = u);
          }
          return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = ea(), e.sibling = null, t = ne.current, ee(
            ne,
            o ? t & 1 | 2 : t & 1
          ), F && Pa(a, l.treeForkCount), e) : (le(a), null);
        case 22:
        case 23:
          return Qe(a), hr(), l = a.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (a.flags |= 8192) : l && (a.flags |= 8192), l ? (t & 536870912) !== 0 && (a.flags & 128) === 0 && (le(a), a.subtreeFlags & 6 && (a.flags |= 8192)) : le(a), t = a.updateQueue, t !== null && Eu(a, t.retryQueue), t = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), l = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (l = a.memoizedState.cachePool.pool), l !== t && (a.flags |= 2048), e !== null && Ie(Gt), null;
        case 24:
          return t = null, e !== null && (t = e.memoizedState.cache), a.memoizedState.cache !== t && (a.flags |= 2048), Wa(ge), le(a), null;
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(S(156, a.tag));
    }
    function ig(e, a) {
      switch (dr(a), a.tag) {
        case 1:
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 3:
          return Wa(ge), El(), e = a.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (a.flags = e & -65537 | 128, a) : null;
        case 26:
        case 27:
        case 5:
          return os(a), null;
        case 31:
          if (a.memoizedState !== null) {
            if (Qe(a), a.alternate === null)
              throw Error(S(340));
            Vt();
          }
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 13:
          if (Qe(a), e = a.memoizedState, e !== null && e.dehydrated !== null) {
            if (a.alternate === null)
              throw Error(S(340));
            Vt();
          }
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 19:
          return Ie(ne), null;
        case 4:
          return El(), null;
        case 10:
          return Wa(a.type), null;
        case 22:
        case 23:
          return Qe(a), hr(), e !== null && Ie(Gt), e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 24:
          return Wa(ge), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Qp(e, a) {
      switch (dr(a), a.tag) {
        case 3:
          Wa(ge), El();
          break;
        case 26:
        case 27:
        case 5:
          os(a);
          break;
        case 4:
          El();
          break;
        case 31:
          a.memoizedState !== null && Qe(a);
          break;
        case 13:
          Qe(a);
          break;
        case 19:
          Ie(ne);
          break;
        case 10:
          Wa(a.type);
          break;
        case 22:
        case 23:
          Qe(a), hr(), e !== null && Ie(Gt);
          break;
        case 24:
          Wa(ge);
      }
    }
    function lu(e, a) {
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
    function At(e, a, t) {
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
    function Bo(e, a) {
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
    function Ta(e, a) {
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
    function _f(e, a, t) {
      try {
        var l = e.stateNode;
        Mg(l, e.type, t, a), l[Ke] = a;
      } catch (o) {
        Y(e, e.return, o);
      }
    }
    function am(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Bt(e.type) || e.tag === 4;
    }
    function Xf(e) {
      e: for (; ; ) {
        for (; e.sibling === null; ) {
          if (e.return === null || am(e.return)) return null;
          e = e.return;
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
          if (e.tag === 27 && Bt(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
          e.child.return = e, e = e.child;
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function Ri(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? (t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t).insertBefore(e, a) : (a = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.appendChild(e), t = t._reactRootContainer, t != null || a.onclick !== null || (a.onclick = _a));
      else if (l !== 4 && (l === 27 && Bt(e.type) && (t = e.stateNode, a = null), e = e.child, e !== null))
        for (Ri(e, a, t), e = e.sibling; e !== null; )
          Ri(e, a, t), e = e.sibling;
    }
    function ys(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? t.insertBefore(e, a) : t.appendChild(e);
      else if (l !== 4 && (l === 27 && Bt(e.type) && (t = e.stateNode), e = e.child, e !== null))
        for (ys(e, a, t), e = e.sibling; e !== null; )
          ys(e, a, t), e = e.sibling;
    }
    function tm(e) {
      var a = e.stateNode, t = e.memoizedProps;
      try {
        for (var l = e.type, o = a.attributes; o.length; )
          a.removeAttributeNode(o[0]);
        Oe(a, l, t), a[Be] = e, a[Ke] = t;
      } catch (u) {
        Y(e, e.return, u);
      }
    }
    var Fa = !1, he = !1, Vf = !1, Hn = typeof WeakSet == "function" ? WeakSet : Set, Ce = null;
    function rg(e, a) {
      if (e = e.containerInfo, Ni = Ts, e = _c(e), ur(e)) {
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
                for (var m; L !== t || o !== 0 && L.nodeType !== 3 || (f = s + o), L !== u || l !== 0 && L.nodeType !== 3 || (i = s + l), L.nodeType === 3 && (s += L.nodeValue.length), (m = L.firstChild) !== null; )
                  n = L, L = m;
                for (; ; ) {
                  if (L === e) break a;
                  if (n === t && ++r === o && (f = s), n === u && ++g === l && (i = s), (m = L.nextSibling) !== null) break;
                  L = n, n = L.parentNode;
                }
                L = m;
              }
              t = f === -1 || i === -1 ? null : { start: f, end: i };
            } else t = null;
          }
        t = t || { start: 0, end: 0 };
      } else t = null;
      for (Pi = { focusedElem: e, selectionRange: t }, Ts = !1, Ce = a; Ce !== null; )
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
                    Gi(e);
                  else if (t === 1)
                    switch (e.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        Gi(e);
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
    function lm(e, a, t) {
      var l = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          qa(e, t), l & 4 && lu(5, t);
          break;
        case 1:
          if (qa(e, t), l & 4)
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
          l & 64 && Jp(t), l & 512 && Bo(t, t.return);
          break;
        case 3:
          if (qa(e, t), l & 64 && (e = t.updateQueue, e !== null)) {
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
          qa(e, t), a === null && l & 4 && em(t), l & 512 && Bo(t, t.return);
          break;
        case 12:
          qa(e, t);
          break;
        case 31:
          qa(e, t), l & 4 && sm(e, t);
          break;
        case 13:
          qa(e, t), l & 4 && fm(e, t), l & 64 && (e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null && (t = yg.bind(
            null,
            t
          ), Ug(e, t))));
          break;
        case 22:
          if (l = t.memoizedState !== null || Fa, !l) {
            a = a !== null && a.memoizedState !== null || he, o = Fa;
            var u = he;
            Fa = l, (he = a) && !u ? Na(
              e,
              t,
              (t.subtreeFlags & 8772) !== 0
            ) : qa(e, t), Fa = o, he = u;
          }
          break;
        case 30:
          break;
        default:
          qa(e, t);
      }
    }
    function om(e) {
      var a = e.alternate;
      a !== null && (e.alternate = null, om(a)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (a = e.stateNode, a !== null && $i(a)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
    }
    var fe = null, Xe = !1;
    function za(e, a, t) {
      for (t = t.child; t !== null; )
        um(e, a, t), t = t.sibling;
    }
    function um(e, a, t) {
      if (aa && typeof aa.onCommitFiberUnmount == "function")
        try {
          aa.onCommitFiberUnmount(Zo, t);
        } catch {
        }
      switch (t.tag) {
        case 26:
          he || Ta(t, a), za(
            e,
            a,
            t
          ), t.memoizedState ? t.memoizedState.count-- : t.stateNode && (t = t.stateNode, t.parentNode.removeChild(t));
          break;
        case 27:
          he || Ta(t, a);
          var l = fe, o = Xe;
          Bt(t.type) && (fe = t.stateNode, Xe = !1), za(
            e,
            a,
            t
          ), Eo(t.stateNode), fe = l, Xe = o;
          break;
        case 5:
          he || Ta(t, a);
        case 6:
          if (l = fe, o = Xe, fe = null, za(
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
          fe !== null && (Xe ? (e = fe, Zn(
            e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
            t.stateNode
          ), Xl(e)) : Zn(fe, t.stateNode));
          break;
        case 4:
          l = fe, o = Xe, fe = t.stateNode.containerInfo, Xe = !0, za(
            e,
            a,
            t
          ), fe = l, Xe = o;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          At(2, t, a), he || At(4, t, a), za(
            e,
            a,
            t
          );
          break;
        case 1:
          he || (Ta(t, a), l = t.stateNode, typeof l.componentWillUnmount == "function" && $p(
            t,
            a,
            l
          )), za(
            e,
            a,
            t
          );
          break;
        case 21:
          za(
            e,
            a,
            t
          );
          break;
        case 22:
          he = (l = he) || t.memoizedState !== null, za(
            e,
            a,
            t
          ), he = l;
          break;
        default:
          za(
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
          Xl(e);
        } catch (t) {
          Y(a, a.return, t);
        }
      }
    }
    function fm(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
        try {
          Xl(e);
        } catch (t) {
          Y(a, a.return, t);
        }
    }
    function dg(e) {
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
    function Hu(e, a) {
      var t = dg(e);
      a.forEach(function(l) {
        if (!t.has(l)) {
          t.add(l);
          var o = xg.bind(null, e, l);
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
                if (Bt(f.type)) {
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
          um(u, s, o), fe = null, Xe = !1, u = o.alternate, u !== null && (u.return = null), o.return = null;
        }
      if (a.subtreeFlags & 13886)
        for (a = a.child; a !== null; )
          im(a, e), a = a.sibling;
    }
    var xa = null;
    function im(e, a) {
      var t = e.alternate, l = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ge(a, e), _e(e), l & 4 && (At(3, e, e.return), lu(3, e), At(5, e, e.return));
          break;
        case 1:
          Ge(a, e), _e(e), l & 512 && (he || t === null || Ta(t, t.return)), l & 64 && Fa && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (t = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = t === null ? l : t.concat(l))));
          break;
        case 26:
          var o = xa;
          if (Ge(a, e), _e(e), l & 512 && (he || t === null || Ta(t, t.return)), l & 4) {
            var u = t !== null ? t.memoizedState : null;
            if (l = e.memoizedState, t === null)
              if (l === null)
                if (e.stateNode === null) {
                  e: {
                    l = e.type, t = e.memoizedProps, o = o.ownerDocument || o;
                    a: switch (l) {
                      case "title":
                        u = o.getElementsByTagName("title")[0], (!u || u[$o] || u[Be] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = o.createElement(l), o.head.insertBefore(
                          u,
                          o.querySelector("head > title")
                        )), Oe(u, l, t), u[Be] = e, ve(u), l = u;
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
                        u = o.createElement(l), Oe(u, l, t), o.head.appendChild(u);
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
                        u = o.createElement(l), Oe(u, l, t), o.head.appendChild(u);
                        break;
                      default:
                        throw Error(S(468, l));
                    }
                    u[Be] = e, ve(u), l = u;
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
              )) : l === null && e.stateNode !== null && _f(
                e,
                e.memoizedProps,
                t.memoizedProps
              );
          }
          break;
        case 27:
          Ge(a, e), _e(e), l & 512 && (he || t === null || Ta(t, t.return)), t !== null && l & 4 && _f(
            e,
            e.memoizedProps,
            t.memoizedProps
          );
          break;
        case 5:
          if (Ge(a, e), _e(e), l & 512 && (he || t === null || Ta(t, t.return)), e.flags & 32) {
            o = e.stateNode;
            try {
              Ul(o, "");
            } catch (w) {
              Y(e, e.return, w);
            }
          }
          l & 4 && e.stateNode != null && (o = e.memoizedProps, _f(
            e,
            o,
            t !== null ? t.memoizedProps : o
          )), l & 1024 && (Vf = !0);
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
          if ($u = null, o = xa, xa = ks(a.containerInfo), Ge(a, e), xa = o, _e(e), l & 4 && t !== null && t.memoizedState.isDehydrated)
            try {
              Xl(a.containerInfo);
            } catch (w) {
              Y(e, e.return, w);
            }
          Vf && (Vf = !1, rm(e));
          break;
        case 4:
          l = xa, xa = ks(
            e.stateNode.containerInfo
          ), Ge(a, e), _e(e), xa = l;
          break;
        case 12:
          Ge(a, e), _e(e);
          break;
        case 31:
          Ge(a, e), _e(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Hu(e, l)));
          break;
        case 13:
          Ge(a, e), _e(e), e.child.flags & 8192 && e.memoizedState !== null != (t !== null && t.memoizedState !== null) && (Gs = ea()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Hu(e, l)));
          break;
        case 22:
          o = e.memoizedState !== null;
          var i = t !== null && t.memoizedState !== null, r = Fa, g = he;
          if (Fa = r || o, he = g || i, Ge(a, e), he = g, Fa = r, _e(e), l & 8192)
            e: for (a = e.stateNode, a._visibility = o ? a._visibility & -2 : a._visibility | 1, o && (t === null || i || Fa || he || Nt(e)), t = null, a = e; ; ) {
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
                    var m = i.stateNode;
                    o ? Qn(m, !0) : Qn(i.stateNode, !1);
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
          l & 4 && (l = e.updateQueue, l !== null && (t = l.retryQueue, t !== null && (l.retryQueue = null, Hu(e, t))));
          break;
        case 19:
          Ge(a, e), _e(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Hu(e, l)));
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
            if (am(l)) {
              t = l;
              break;
            }
            l = l.return;
          }
          if (t == null) throw Error(S(160));
          switch (t.tag) {
            case 27:
              var o = t.stateNode, u = Xf(e);
              ys(e, u, o);
              break;
            case 5:
              var s = t.stateNode;
              t.flags & 32 && (Ul(s, ""), t.flags &= -33);
              var f = Xf(e);
              ys(e, f, s);
              break;
            case 3:
            case 4:
              var i = t.stateNode.containerInfo, r = Xf(e);
              Ri(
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
    function qa(e, a) {
      if (a.subtreeFlags & 8772)
        for (a = a.child; a !== null; )
          lm(e, a.alternate, a), a = a.sibling;
    }
    function Nt(e) {
      for (e = e.child; e !== null; ) {
        var a = e;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            At(4, a, a.return), Nt(a);
            break;
          case 1:
            Ta(a, a.return);
            var t = a.stateNode;
            typeof t.componentWillUnmount == "function" && $p(
              a,
              a.return,
              t
            ), Nt(a);
            break;
          case 27:
            Eo(a.stateNode);
          case 26:
          case 5:
            Ta(a, a.return), Nt(a);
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
    function Na(e, a, t) {
      for (t = t && (a.subtreeFlags & 8772) !== 0, a = a.child; a !== null; ) {
        var l = a.alternate, o = e, u = a, s = u.flags;
        switch (u.tag) {
          case 0:
          case 11:
          case 15:
            Na(
              o,
              u,
              t
            ), lu(4, u);
            break;
          case 1:
            if (Na(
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
            t && s & 64 && Jp(u), Bo(u, u.return);
            break;
          case 27:
            tm(u);
          case 26:
          case 5:
            Na(
              o,
              u,
              t
            ), t && l === null && s & 4 && em(u), Bo(u, u.return);
            break;
          case 12:
            Na(
              o,
              u,
              t
            );
            break;
          case 31:
            Na(
              o,
              u,
              t
            ), t && s & 4 && sm(o, u);
            break;
          case 13:
            Na(
              o,
              u,
              t
            ), t && s & 4 && fm(o, u);
            break;
          case 22:
            u.memoizedState === null && Na(
              o,
              u,
              t
            ), Bo(u, u.return);
            break;
          case 30:
            break;
          default:
            Na(
              o,
              u,
              t
            );
        }
        a = a.sibling;
      }
    }
    function Dr(e, a) {
      var t = null;
      e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), e = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (e = a.memoizedState.cachePool.pool), e !== t && (e != null && e.refCount++, t != null && au(t));
    }
    function Rr(e, a) {
      e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && au(e));
    }
    function ya(e, a, t, l) {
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
          ya(
            e,
            a,
            t,
            l
          ), o & 2048 && lu(9, a);
          break;
        case 1:
          ya(
            e,
            a,
            t,
            l
          );
          break;
        case 3:
          ya(
            e,
            a,
            t,
            l
          ), o & 2048 && (e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && au(e)));
          break;
        case 12:
          if (o & 2048) {
            ya(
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
            ya(
              e,
              a,
              t,
              l
            );
          break;
        case 31:
          ya(
            e,
            a,
            t,
            l
          );
          break;
        case 13:
          ya(
            e,
            a,
            t,
            l
          );
          break;
        case 23:
          break;
        case 22:
          u = a.stateNode, s = a.alternate, a.memoizedState !== null ? u._visibility & 2 ? ya(
            e,
            a,
            t,
            l
          ) : Do(e, a) : u._visibility & 2 ? ya(
            e,
            a,
            t,
            l
          ) : (u._visibility |= 2, pl(
            e,
            a,
            t,
            l,
            (a.subtreeFlags & 10256) !== 0 || !1
          )), o & 2048 && Dr(s, a);
          break;
        case 24:
          ya(
            e,
            a,
            t,
            l
          ), o & 2048 && Rr(a.alternate, a);
          break;
        default:
          ya(
            e,
            a,
            t,
            l
          );
      }
    }
    function pl(e, a, t, l, o) {
      for (o = o && ((a.subtreeFlags & 10256) !== 0 || !1), a = a.child; a !== null; ) {
        var u = e, s = a, f = t, i = l, r = s.flags;
        switch (s.tag) {
          case 0:
          case 11:
          case 15:
            pl(
              u,
              s,
              f,
              i,
              o
            ), lu(8, s);
            break;
          case 23:
            break;
          case 22:
            var g = s.stateNode;
            s.memoizedState !== null ? g._visibility & 2 ? pl(
              u,
              s,
              f,
              i,
              o
            ) : Do(
              u,
              s
            ) : (g._visibility |= 2, pl(
              u,
              s,
              f,
              i,
              o
            )), o && r & 2048 && Dr(
              s.alternate,
              s
            );
            break;
          case 24:
            pl(
              u,
              s,
              f,
              i,
              o
            ), o && r & 2048 && Rr(s.alternate, s);
            break;
          default:
            pl(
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
    function Do(e, a) {
      if (a.subtreeFlags & 10256)
        for (a = a.child; a !== null; ) {
          var t = e, l = a, o = l.flags;
          switch (l.tag) {
            case 22:
              Do(t, l), o & 2048 && Dr(
                l.alternate,
                l
              );
              break;
            case 24:
              Do(t, l), o & 2048 && Rr(l.alternate, l);
              break;
            default:
              Do(t, l);
          }
          a = a.sibling;
        }
    }
    var bo = 8192;
    function cl(e, a, t) {
      if (e.subtreeFlags & bo)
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
          cl(
            e,
            a,
            t
          ), e.flags & bo && e.memoizedState !== null && Yg(
            t,
            xa,
            e.memoizedState,
            e.memoizedProps
          );
          break;
        case 5:
          cl(
            e,
            a,
            t
          );
          break;
        case 3:
        case 4:
          var l = xa;
          xa = ks(e.stateNode.containerInfo), cl(
            e,
            a,
            t
          ), xa = l;
          break;
        case 22:
          e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = bo, bo = 16777216, cl(
            e,
            a,
            t
          ), bo = l) : cl(
            e,
            a,
            t
          ));
          break;
        default:
          cl(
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
    function mo(e) {
      var a = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (a !== null)
          for (var t = 0; t < a.length; t++) {
            var l = a[t];
            Ce = l, mm(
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
          mo(e), e.flags & 2048 && At(9, e, e.return);
          break;
        case 3:
          mo(e);
          break;
        case 12:
          mo(e);
          break;
        case 22:
          var a = e.stateNode;
          e.memoizedState !== null && a._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (a._visibility &= -3, Qu(e)) : mo(e);
          break;
        default:
          mo(e);
      }
    }
    function Qu(e) {
      var a = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (a !== null)
          for (var t = 0; t < a.length; t++) {
            var l = a[t];
            Ce = l, mm(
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
            At(8, a, a.return), Qu(a);
            break;
          case 22:
            t = a.stateNode, t._visibility & 2 && (t._visibility &= -3, Qu(a));
            break;
          default:
            Qu(a);
        }
        e = e.sibling;
      }
    }
    function mm(e, a) {
      for (; Ce !== null; ) {
        var t = Ce;
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            At(8, t, a);
            break;
          case 23:
          case 22:
            if (t.memoizedState !== null && t.memoizedState.cachePool !== null) {
              var l = t.memoizedState.cachePool.pool;
              l != null && l.refCount++;
            }
            break;
          case 24:
            au(t.memoizedState.cache);
        }
        if (l = t.child, l !== null) l.return = t, Ce = l;
        else
          e: for (t = e; Ce !== null; ) {
            l = Ce;
            var o = l.sibling, u = l.return;
            if (om(l), l === t) {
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
    var ng = {
      getCacheForType: function(e) {
        var a = Re(ge), t = a.data.get(e);
        return t === void 0 && (t = e(), a.data.set(e, t)), t;
      },
      cacheSignal: function() {
        return Re(ge).controller.signal;
      }
    }, cg = typeof WeakMap == "function" ? WeakMap : Map, X = 0, $ = null, q = null, N = 0, K = 0, Ze = null, pt = !1, jl = !1, Or = !1, Ja = 0, re = 0, Mt = 0, Xt = 0, Er = 0, $e = 0, Pl = 0, Ro = null, Ve = null, Oi = !1, Gs = 0, hm = 0, xs = 1 / 0, ws = null, wt = null, xe = 0, bt = null, Fl = null, Ka = 0, Ei = 0, Hi = null, gm = null, Oo = 0, Ui = null;
    function la() {
      return (X & 2) !== 0 && N !== 0 ? N & -N : O.T !== null ? Ur() : Ic();
    }
    function Lm() {
      if ($e === 0)
        if ((N & 536870912) === 0 || F) {
          var e = Iu;
          Iu <<= 1, (Iu & 3932160) === 0 && (Iu = 262144), $e = e;
        } else $e = 536870912;
      return e = ua.current, e !== null && (e.flags |= 32), $e;
    }
    function We(e, a, t) {
      (e === $ && (K === 2 || K === 9) || e.cancelPendingCommit !== null) && (Gl(e, 0), mt(
        e,
        N,
        $e,
        !1
      )), Jo(e, t), ((X & 2) === 0 || e !== $) && (e === $ && ((X & 2) === 0 && (Xt |= t), re === 4 && mt(
        e,
        N,
        $e,
        !1
      )), Ra(e));
    }
    function ym(e, a, t) {
      if ((X & 6) !== 0) throw Error(S(327));
      var l = !t && (a & 127) === 0 && (a & e.expiredLanes) === 0 || Qo(e, a), o = l ? hg(e, a) : Wf(e, a, !0), u = l;
      do {
        if (o === 0) {
          jl && !l && mt(e, a, 0, !1);
          break;
        } else {
          if (t = e.current.alternate, u && !pg(t)) {
            o = Wf(e, a, !1), u = !1;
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
                o = Ro;
                var i = f.current.memoizedState.isDehydrated;
                if (i && (Gl(f, s).flags |= 256), s = Wf(
                  f,
                  s,
                  !1
                ), s !== 2) {
                  if (Or && !i) {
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
            Gl(e, 0), mt(e, a, 0, !0);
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
                mt(
                  l,
                  a,
                  $e,
                  !pt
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
            if ((a & 62914560) === a && (o = Gs + 300 - ea(), 10 < o)) {
              if (mt(
                l,
                a,
                $e,
                !pt
              ), Ds(l, 0, !0) !== 0) break e;
              Ka = a, l.timeoutHandle = qm(
                Un.bind(
                  null,
                  l,
                  t,
                  Ve,
                  ws,
                  Oi,
                  a,
                  $e,
                  Xt,
                  Pl,
                  pt,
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
              Ve,
              ws,
              Oi,
              a,
              $e,
              Xt,
              Pl,
              pt,
              u,
              null,
              -0,
              0
            );
          }
        }
        break;
      } while (!0);
      Ra(e);
    }
    function Un(e, a, t, l, o, u, s, f, i, r, g, L, n, m) {
      if (e.timeoutHandle = -1, L = a.subtreeFlags, L & 8192 || (L & 16785408) === 16785408) {
        L = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: _a
        }, nm(
          a,
          u,
          L
        );
        var w = (u & 62914560) === u ? Gs - ea() : (u & 4194048) === u ? hm - ea() : 0;
        if (w = jg(
          L,
          w
        ), w !== null) {
          Ka = u, e.cancelPendingCommit = w(
            qn.bind(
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
              m
            )
          ), mt(e, u, s, !r);
          return;
        }
      }
      qn(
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
    function pg(e) {
      for (var a = e; ; ) {
        var t = a.tag;
        if ((t === 0 || t === 11 || t === 15) && a.flags & 16384 && (t = a.updateQueue, t !== null && (t = t.stores, t !== null)))
          for (var l = 0; l < t.length; l++) {
            var o = t[l], u = o.getSnapshot;
            o = o.value;
            try {
              if (!oa(u(), o)) return !1;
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
    function mt(e, a, t, l) {
      a &= ~Er, a &= ~Xt, e.suspendedLanes |= a, e.pingedLanes &= ~a, l && (e.warmLanes |= a), l = e.expirationTimes;
      for (var o = a; 0 < o; ) {
        var u = 31 - ta(o), s = 1 << u;
        l[u] = -1, o &= ~s;
      }
      t !== 0 && Sc(e, t, a);
    }
    function _s() {
      return (X & 6) === 0 ? (ou(0, !1), !1) : !0;
    }
    function Hr() {
      if (q !== null) {
        if (K === 0)
          var e = q.return;
        else
          e = q, Xa = el = null, wr(e), Dl = null, Fo = 0, e = q;
        for (; e !== null; )
          Qp(e.alternate, e), e = e.return;
        q = null;
      }
    }
    function Gl(e, a) {
      var t = e.timeoutHandle;
      t !== -1 && (e.timeoutHandle = -1, Dg(t)), t = e.cancelPendingCommit, t !== null && (e.cancelPendingCommit = null, t()), Ka = 0, Hr(), $ = e, q = t = Va(e.current, null), N = a, K = 0, Ze = null, pt = !1, jl = Qo(e, a), Or = !1, Pl = $e = Er = Xt = Mt = re = 0, Ve = Ro = null, Oi = !1, (a & 8) !== 0 && (a |= a & 32);
      var l = e.entangledLanes;
      if (l !== 0)
        for (e = e.entanglements, l &= a; 0 < l; ) {
          var o = 31 - ta(l), u = 1 << o;
          a |= e[o], l &= ~u;
        }
      return Ja = a, Hs(), t;
    }
    function xm(e, a) {
      H = null, O.H = _o, a === Yl || a === zs ? (a = mn(), K = 3) : a === pr ? (a = mn(), K = 4) : K = a === Tr ? 8 : a !== null && typeof a == "object" && typeof a.then == "function" ? 6 : 1, Ze = a, q === null && (re = 1, gs(
        e,
        ca(a, e.current)
      ));
    }
    function wm() {
      var e = ua.current;
      return e === null ? !0 : (N & 4194048) === N ? ma === null : (N & 62914560) === N || (N & 536870912) !== 0 ? e === ma : !1;
    }
    function bm() {
      var e = O.H;
      return O.H = _o, e === null ? _o : e;
    }
    function Sm() {
      var e = O.A;
      return O.A = ng, e;
    }
    function bs() {
      re = 4, pt || (N & 4194048) !== N && ua.current !== null || (jl = !0), (Mt & 134217727) === 0 && (Xt & 134217727) === 0 || $ === null || mt(
        $,
        N,
        $e,
        !1
      );
    }
    function Wf(e, a, t) {
      var l = X;
      X |= 2;
      var o = bm(), u = Sm();
      ($ !== e || N !== a) && (ws = null, Gl(e, a)), a = !1;
      var s = re;
      e: do
        try {
          if (K !== 0 && q !== null) {
            var f = q, i = Ze;
            switch (K) {
              case 8:
                Hr(), s = 6;
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                ua.current === null && (a = !0);
                var r = K;
                if (K = 0, Ze = null, kl(e, f, i, r), t && jl) {
                  s = 0;
                  break e;
                }
                break;
              default:
                r = K, K = 0, Ze = null, kl(e, f, i, r);
            }
          }
          mg(), s = re;
          break;
        } catch (g) {
          xm(e, g);
        }
      while (!0);
      return a && e.shellSuspendCounter++, Xa = el = null, X = l, O.H = o, O.A = u, q === null && ($ = null, N = 0, Hs()), s;
    }
    function mg() {
      for (; q !== null; ) Cm(q);
    }
    function hg(e, a) {
      var t = X;
      X |= 2;
      var l = bm(), o = Sm();
      $ !== e || N !== a ? (ws = null, xs = ea() + 500, Gl(e, a)) : jl = Qo(
        e,
        a
      );
      e: do
        try {
          if (K !== 0 && q !== null) {
            a = q;
            var u = Ze;
            a: switch (K) {
              case 1:
                K = 0, Ze = null, kl(e, a, u, 1);
                break;
              case 2:
              case 9:
                if (pn(u)) {
                  K = 0, Ze = null, zn(a);
                  break;
                }
                a = function() {
                  K !== 2 && K !== 9 || $ !== e || (K = 7), Ra(e);
                }, u.then(a, a);
                break e;
              case 3:
                K = 7;
                break e;
              case 4:
                K = 5;
                break e;
              case 7:
                pn(u) ? (K = 0, Ze = null, zn(a)) : (K = 0, Ze = null, kl(e, a, u, 7));
                break;
              case 5:
                var s = null;
                switch (q.tag) {
                  case 26:
                    s = q.memoizedState;
                  case 5:
                  case 27:
                    var f = q;
                    if (s ? _m(s) : f.stateNode.complete) {
                      K = 0, Ze = null;
                      var i = f.sibling;
                      if (i !== null) q = i;
                      else {
                        var r = f.return;
                        r !== null ? (q = r, Xs(r)) : q = null;
                      }
                      break a;
                    }
                }
                K = 0, Ze = null, kl(e, a, u, 5);
                break;
              case 6:
                K = 0, Ze = null, kl(e, a, u, 6);
                break;
              case 8:
                Hr(), re = 6;
                break e;
              default:
                throw Error(S(462));
            }
          }
          gg();
          break;
        } catch (g) {
          xm(e, g);
        }
      while (!0);
      return Xa = el = null, O.H = l, O.A = o, X = t, q !== null ? 0 : ($ = null, N = 0, Hs(), re);
    }
    function gg() {
      for (; q !== null && !N1(); )
        Cm(q);
    }
    function Cm(e) {
      var a = Zp(e.alternate, e, Ja);
      e.memoizedProps = e.pendingProps, a === null ? Xs(e) : q = a;
    }
    function zn(e) {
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
            N
          );
          break;
        case 11:
          a = Bn(
            t,
            a,
            a.pendingProps,
            a.type.render,
            a.ref,
            N
          );
          break;
        case 5:
          wr(a);
        default:
          Qp(t, a), a = q = Qc(a, Ja), a = Zp(t, a, Ja);
      }
      e.memoizedProps = e.pendingProps, a === null ? Xs(e) : q = a;
    }
    function kl(e, a, t, l) {
      Xa = el = null, wr(a), Dl = null, Fo = 0;
      var o = a.return;
      try {
        if (og(
          e,
          o,
          a,
          t,
          N
        )) {
          re = 1, gs(
            e,
            ca(t, e.current)
          ), q = null;
          return;
        }
      } catch (u) {
        if (o !== null) throw q = o, u;
        re = 1, gs(
          e,
          ca(t, e.current)
        ), q = null;
        return;
      }
      a.flags & 32768 ? (F || l === 1 ? e = !0 : jl || (N & 536870912) !== 0 ? e = !1 : (pt = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = ua.current, l !== null && l.tag === 13 && (l.flags |= 16384))), vm(a, e)) : Xs(a);
    }
    function Xs(e) {
      var a = e;
      do {
        if ((a.flags & 32768) !== 0) {
          vm(
            a,
            pt
          );
          return;
        }
        e = a.return;
        var t = fg(
          a.alternate,
          a,
          Ja
        );
        if (t !== null) {
          q = t;
          return;
        }
        if (a = a.sibling, a !== null) {
          q = a;
          return;
        }
        q = a = e;
      } while (a !== null);
      re === 0 && (re = 5);
    }
    function vm(e, a) {
      do {
        var t = ig(e.alternate, e);
        if (t !== null) {
          t.flags &= 32767, q = t;
          return;
        }
        if (t = e.return, t !== null && (t.flags |= 32768, t.subtreeFlags = 0, t.deletions = null), !a && (e = e.sibling, e !== null)) {
          q = e;
          return;
        }
        q = e = t;
      } while (e !== null);
      re = 6, q = null;
    }
    function qn(e, a, t, l, o, u, s, f, i) {
      e.cancelPendingCommit = null;
      do
        Vs();
      while (xe !== 0);
      if ((X & 6) !== 0) throw Error(S(327));
      if (a !== null) {
        if (a === e.current) throw Error(S(177));
        if (u = a.lanes | a.childLanes, u |= sr, j1(
          e,
          t,
          u,
          s,
          f,
          i
        ), e === $ && (q = $ = null, N = 0), Fl = a, bt = e, Ka = t, Ei = u, Hi = o, gm = l, (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, wg(us, function() {
          return Tm(), null;
        })) : (e.callbackNode = null, e.callbackPriority = 0), l = (a.flags & 13878) !== 0, (a.subtreeFlags & 13878) !== 0 || l) {
          l = O.T, O.T = null, o = V.p, V.p = 2, s = X, X |= 4;
          try {
            rg(e, a, t);
          } finally {
            X = s, V.p = o, O.T = l;
          }
        }
        xe = 1, Im(), km(), Am();
      }
    }
    function Im() {
      if (xe === 1) {
        xe = 0;
        var e = bt, a = Fl, t = (a.flags & 13878) !== 0;
        if ((a.subtreeFlags & 13878) !== 0 || t) {
          t = O.T, O.T = null;
          var l = V.p;
          V.p = 2;
          var o = X;
          X |= 4;
          try {
            im(a, e);
            var u = Pi, s = _c(e.containerInfo), f = u.focusedElem, i = u.selectionRange;
            if (s !== f && f && f.ownerDocument && Gc(
              f.ownerDocument.documentElement,
              f
            )) {
              if (i !== null && ur(f)) {
                var r = i.start, g = i.end;
                if (g === void 0 && (g = r), "selectionStart" in f)
                  f.selectionStart = r, f.selectionEnd = Math.min(
                    g,
                    f.value.length
                  );
                else {
                  var L = f.ownerDocument || document, n = L && L.defaultView || window;
                  if (n.getSelection) {
                    var m = n.getSelection(), w = f.textContent.length, C = Math.min(i.start, w), k = i.end === void 0 ? C : Math.min(i.end, w);
                    !m.extend && C > k && (s = k, k = C, C = s);
                    var p = un(
                      f,
                      C
                    ), d = un(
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
            Ts = !!Ni, Pi = Ni = null;
          } finally {
            X = o, V.p = l, O.T = t;
          }
        }
        e.current = a, xe = 2;
      }
    }
    function km() {
      if (xe === 2) {
        xe = 0;
        var e = bt, a = Fl, t = (a.flags & 8772) !== 0;
        if ((a.subtreeFlags & 8772) !== 0 || t) {
          t = O.T, O.T = null;
          var l = V.p;
          V.p = 2;
          var o = X;
          X |= 4;
          try {
            lm(e, a.alternate, a);
          } finally {
            X = o, V.p = l, O.T = t;
          }
        }
        xe = 3;
      }
    }
    function Am() {
      if (xe === 4 || xe === 3) {
        xe = 0, P1();
        var e = bt, a = Fl, t = Ka, l = gm;
        (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? xe = 5 : (xe = 0, Fl = bt = null, Mm(e, e.pendingLanes));
        var o = e.pendingLanes;
        if (o === 0 && (wt = null), Ji(t), a = a.stateNode, aa && typeof aa.onCommitFiberRoot == "function")
          try {
            aa.onCommitFiberRoot(
              Zo,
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
        (Ka & 3) !== 0 && Vs(), Ra(e), o = e.pendingLanes, (t & 261930) !== 0 && (o & 42) !== 0 ? e === Ui ? Oo++ : (Oo = 0, Ui = e) : Oo = 0, ou(0, !1);
      }
    }
    function Mm(e, a) {
      (e.pooledCacheLanes &= a) === 0 && (a = e.pooledCache, a != null && (e.pooledCache = null, au(a)));
    }
    function Vs() {
      return Im(), km(), Am(), Tm();
    }
    function Tm() {
      if (xe !== 5) return !1;
      var e = bt, a = Ei;
      Ei = 0;
      var t = Ji(Ka), l = O.T, o = V.p;
      try {
        V.p = 32 > t ? 32 : t, O.T = null, t = Hi, Hi = null;
        var u = bt, s = Ka;
        if (xe = 0, Fl = bt = null, Ka = 0, (X & 6) !== 0) throw Error(S(331));
        var f = X;
        if (X |= 4, pm(u.current), dm(
          u,
          u.current,
          s,
          t
        ), X = f, ou(0, !1), aa && typeof aa.onPostCommitFiberRoot == "function")
          try {
            aa.onPostCommitFiberRoot(Zo, u);
          } catch {
          }
        return !0;
      } finally {
        V.p = o, O.T = l, Mm(e, a);
      }
    }
    function Nn(e, a, t) {
      a = ca(t, a), a = Ti(e.stateNode, a, 2), e = xt(e, a, 2), e !== null && (Jo(e, 2), Ra(e));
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
            if (typeof a.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (wt === null || !wt.has(l))) {
              e = ca(t, e), t = Xp(2), l = xt(a, t, 2), l !== null && (Vp(
                t,
                l,
                a,
                e
              ), Jo(l, 2), Ra(l));
              break;
            }
          }
          a = a.return;
        }
    }
    function Kf(e, a, t) {
      var l = e.pingCache;
      if (l === null) {
        l = e.pingCache = new cg();
        var o = /* @__PURE__ */ new Set();
        l.set(a, o);
      } else
        o = l.get(a), o === void 0 && (o = /* @__PURE__ */ new Set(), l.set(a, o));
      o.has(t) || (Or = !0, o.add(t), e = Lg.bind(null, e, a, t), a.then(e, e));
    }
    function Lg(e, a, t) {
      var l = e.pingCache;
      l !== null && l.delete(a), e.pingedLanes |= e.suspendedLanes & t, e.warmLanes &= ~t, $ === e && (N & t) === t && (re === 4 || re === 3 && (N & 62914560) === N && 300 > ea() - Gs ? (X & 2) === 0 && Gl(e, 0) : Er |= t, Pl === N && (Pl = 0)), Ra(e);
    }
    function Bm(e, a) {
      a === 0 && (a = bc()), e = $t(e, a), e !== null && (Jo(e, a), Ra(e));
    }
    function yg(e) {
      var a = e.memoizedState, t = 0;
      a !== null && (t = a.retryLane), Bm(e, t);
    }
    function xg(e, a) {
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
    function wg(e, a) {
      return Zi(e, a);
    }
    var Ss = null, ml = null, zi = !1, Cs = !1, Yf = !1, ht = 0;
    function Ra(e) {
      e !== ml && e.next === null && (ml === null ? Ss = ml = e : ml = ml.next = e), Cs = !0, zi || (zi = !0, Sg());
    }
    function ou(e, a) {
      if (!Yf && Cs) {
        Yf = !0;
        do
          for (var t = !1, l = Ss; l !== null; ) {
            if (!a)
              if (e !== 0) {
                var o = l.pendingLanes;
                if (o === 0) var u = 0;
                else {
                  var s = l.suspendedLanes, f = l.pingedLanes;
                  u = (1 << 31 - ta(42 | e) + 1) - 1, u &= o & ~(s & ~f), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
                }
                u !== 0 && (t = !0, Pn(l, u));
              } else
                u = N, u = Ds(
                  l,
                  l === $ ? u : 0,
                  l.cancelPendingCommit !== null || l.timeoutHandle !== -1
                ), (u & 3) === 0 || Qo(l, u) || (t = !0, Pn(l, u));
            l = l.next;
          }
        while (t);
        Yf = !1;
      }
    }
    function bg() {
      Dm();
    }
    function Dm() {
      Cs = zi = !1;
      var e = 0;
      ht !== 0 && Bg() && (e = ht);
      for (var a = ea(), t = null, l = Ss; l !== null; ) {
        var o = l.next, u = Rm(l, a);
        u === 0 ? (l.next = null, t === null ? Ss = o : t.next = o, o === null && (ml = t)) : (t = l, (e !== 0 || (u & 3) !== 0) && (Cs = !0)), l = o;
      }
      xe !== 0 && xe !== 5 || ou(e, !1), ht !== 0 && (ht = 0);
    }
    function Rm(e, a) {
      for (var t = e.suspendedLanes, l = e.pingedLanes, o = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
        var s = 31 - ta(u), f = 1 << s, i = o[s];
        i === -1 ? ((f & t) === 0 || (f & l) !== 0) && (o[s] = Y1(f, a)) : i <= a && (e.expiredLanes |= f), u &= ~f;
      }
      if (a = $, t = N, t = Ds(
        e,
        e === a ? t : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l = e.callbackNode, t === 0 || e === a && (K === 2 || K === 9) || e.cancelPendingCommit !== null)
        return l !== null && l !== null && Cf(l), e.callbackNode = null, e.callbackPriority = 0;
      if ((t & 3) === 0 || Qo(e, t)) {
        if (a = t & -t, a === e.callbackPriority) return a;
        switch (l !== null && Cf(l), Ji(t)) {
          case 2:
          case 8:
            t = xc;
            break;
          case 32:
            t = us;
            break;
          case 268435456:
            t = wc;
            break;
          default:
            t = us;
        }
        return l = Om.bind(null, e), t = Zi(t, l), e.callbackPriority = a, e.callbackNode = t, a;
      }
      return l !== null && l !== null && Cf(l), e.callbackPriority = 2, e.callbackNode = null, 2;
    }
    function Om(e, a) {
      if (xe !== 0 && xe !== 5)
        return e.callbackNode = null, e.callbackPriority = 0, null;
      var t = e.callbackNode;
      if (Vs() && e.callbackNode !== t)
        return null;
      var l = N;
      return l = Ds(
        e,
        e === $ ? l : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l === 0 ? null : (ym(e, l, a), Rm(e, ea()), e.callbackNode != null && e.callbackNode === t ? Om.bind(null, e) : null);
    }
    function Pn(e, a) {
      if (Vs()) return null;
      ym(e, a, !0);
    }
    function Sg() {
      Rg(function() {
        (X & 6) !== 0 ? Zi(
          yc,
          bg
        ) : Dm();
      });
    }
    function Ur() {
      if (ht === 0) {
        var e = zl;
        e === 0 && (e = vu, vu <<= 1, (vu & 261888) === 0 && (vu = 256)), ht = e;
      }
      return ht;
    }
    function Fn(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Gu("" + e);
    }
    function Gn(e, a) {
      var t = a.ownerDocument.createElement("input");
      return t.name = a.name, t.value = a.value, e.id && t.setAttribute("form", e.id), a.parentNode.insertBefore(t, a), e = new FormData(e), t.parentNode.removeChild(t), e;
    }
    function Cg(e, a, t, l, o) {
      if (a === "submit" && t && t.stateNode === o) {
        var u = Fn(
          (o[Ke] || null).action
        ), s = l.submitter;
        s && (a = (a = s[Ke] || null) ? Fn(a.formAction) : s.getAttribute("formAction"), a !== null && (u = a, s = null));
        var f = new Rs(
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
                  if (ht !== 0) {
                    var i = s ? Gn(o, s) : new FormData(o);
                    Ai(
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
                  typeof u == "function" && (f.preventDefault(), i = s ? Gn(o, s) : new FormData(o), Ai(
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
    for (Uu = 0; Uu < hi.length; Uu++)
      zu = hi[Uu], _n = zu.toLowerCase(), Xn = zu[0].toUpperCase() + zu.slice(1), wa(
        _n,
        "on" + Xn
      );
    var zu, _n, Xn, Uu;
    wa(Vc, "onAnimationEnd");
    wa(Wc, "onAnimationIteration");
    wa(Kc, "onAnimationStart");
    wa("dblclick", "onDoubleClick");
    wa("focusin", "onFocus");
    wa("focusout", "onBlur");
    wa(F0, "onTransitionRun");
    wa(G0, "onTransitionStart");
    wa(_0, "onTransitionCancel");
    wa(Yc, "onTransitionEnd");
    Hl("onMouseEnter", ["mouseout", "mouseover"]);
    Hl("onMouseLeave", ["mouseout", "mouseover"]);
    Hl("onPointerEnter", ["pointerout", "pointerover"]);
    Hl("onPointerLeave", ["pointerout", "pointerover"]);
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
    var Xo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ), vg = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Xo)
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
                fs(g);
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
                fs(g);
              }
              o.currentTarget = null, u = i;
            }
        }
      }
    }
    function z(e, a) {
      var t = a[fi];
      t === void 0 && (t = a[fi] = /* @__PURE__ */ new Set());
      var l = e + "__bubble";
      t.has(l) || (Hm(a, e, 2, !1), t.add(l));
    }
    function jf(e, a, t) {
      var l = 0;
      a && (l |= 4), Hm(
        t,
        e,
        l,
        a
      );
    }
    var qu = "_reactListening" + Math.random().toString(36).slice(2);
    function zr(e) {
      if (!e[qu]) {
        e[qu] = !0, kc.forEach(function(t) {
          t !== "selectionchange" && (vg.has(t) || jf(t, !1, e), jf(t, !0, e));
        });
        var a = e.nodeType === 9 ? e : e.ownerDocument;
        a === null || a[qu] || (a[qu] = !0, jf("selectionchange", !1, a));
      }
    }
    function Hm(e, a, t, l) {
      switch (Ym(a)) {
        case 2:
          var o = Jg;
          break;
        case 8:
          o = $g;
          break;
        default:
          o = Fr;
      }
      t = o.bind(
        null,
        a,
        t,
        e
      ), o = void 0, !ci || a !== "touchstart" && a !== "touchmove" && a !== "wheel" || (o = !0), l ? o !== void 0 ? e.addEventListener(a, t, {
        capture: !0,
        passive: o
      }) : e.addEventListener(a, t, !0) : o !== void 0 ? e.addEventListener(a, t, {
        passive: o
      }) : e.addEventListener(a, t, !1);
    }
    function Zf(e, a, t, l, o) {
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
              if (s = Ll(f), s === null) return;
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
        var r = u, g = ar(t), L = [];
        e: {
          var n = jc.get(e);
          if (n !== void 0) {
            var m = Rs, w = e;
            switch (e) {
              case "keypress":
                if (Xu(t) === 0) break e;
              case "keydown":
              case "keyup":
                m = x0;
                break;
              case "focusin":
                w = "focus", m = Mf;
                break;
              case "focusout":
                w = "blur", m = Mf;
                break;
              case "beforeblur":
              case "afterblur":
                m = Mf;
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
                m = f0;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                m = S0;
                break;
              case Vc:
              case Wc:
              case Kc:
                m = d0;
                break;
              case Yc:
                m = v0;
                break;
              case "scroll":
              case "scrollend":
                m = u0;
                break;
              case "wheel":
                m = k0;
                break;
              case "copy":
              case "cut":
              case "paste":
                m = c0;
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
                m = M0;
            }
            var C = (a & 4) !== 0, k = !C && (e === "scroll" || e === "scrollend"), p = C ? n !== null ? n + "Capture" : null : n;
            C = [];
            for (var d = r, h; d !== null; ) {
              var y = d;
              if (h = y.stateNode, y = y.tag, y !== 5 && y !== 26 && y !== 27 || h === null || p === null || (y = Uo(d, p), y != null && C.push(
                Vo(d, y, h)
              )), k) break;
              d = d.return;
            }
            0 < C.length && (n = new m(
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
            if (n = e === "mouseover" || e === "pointerover", m = e === "mouseout" || e === "pointerout", n && t !== ni && (w = t.relatedTarget || t.fromElement) && (Ll(w) || w[Vl]))
              break e;
            if ((m || n) && (n = g.window === g ? g : (n = g.ownerDocument) ? n.defaultView || n.parentWindow : window, m ? (w = t.relatedTarget || t.toElement, m = r, w = w ? Ll(w) : null, w !== null && (k = jo(w), C = w.tag, w !== k || C !== 5 && C !== 27 && C !== 6) && (w = null)) : (m = null, w = r), m !== w)) {
              if (C = Zd, y = "onMouseLeave", p = "onMouseEnter", d = "mouse", (e === "pointerout" || e === "pointerover") && (C = Jd, y = "onPointerLeave", p = "onPointerEnter", d = "pointer"), k = m == null ? n : xo(m), h = w == null ? n : xo(w), n = new C(
                y,
                d + "leave",
                m,
                t,
                g
              ), n.target = k, n.relatedTarget = h, y = null, Ll(g) === r && (C = new C(
                p,
                d + "enter",
                w,
                t,
                g
              ), C.target = h, C.relatedTarget = k, y = C), k = y, m && w)
                a: {
                  for (C = Ig, p = m, d = w, h = 0, y = p; y; y = C(y))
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
              m !== null && Vn(
                L,
                n,
                m,
                C,
                !1
              ), w !== null && k !== null && Vn(
                L,
                k,
                w,
                C,
                !0
              );
            }
          }
          e: {
            if (n = r ? xo(r) : window, m = n.nodeName && n.nodeName.toLowerCase(), m === "select" || m === "input" && n.type === "file")
              var D = tn;
            else if (an(n))
              if (Pc)
                D = q0;
              else {
                D = U0;
                var I = H0;
              }
            else
              m = n.nodeName, !m || m.toLowerCase() !== "input" || n.type !== "checkbox" && n.type !== "radio" ? r && er(r.elementType) && (D = tn) : D = z0;
            if (D && (D = D(e, r))) {
              Nc(
                L,
                D,
                t,
                g
              );
              break e;
            }
            I && I(e, n, r), e === "focusout" && r && n.type === "number" && r.memoizedProps.value != null && di(n, "number", n.value);
          }
          switch (I = r ? xo(r) : window, e) {
            case "focusin":
              (an(I) || I.contentEditable === "true") && (wl = I, pi = r, vo = null);
              break;
            case "focusout":
              vo = pi = wl = null;
              break;
            case "mousedown":
              mi = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              mi = !1, sn(L, t, g);
              break;
            case "selectionchange":
              if (P0) break;
            case "keydown":
            case "keyup":
              sn(L, t, g);
          }
          var M;
          if (or)
            e: {
              switch (e) {
                case "compositionstart":
                  var T = "onCompositionStart";
                  break e;
                case "compositionend":
                  T = "onCompositionEnd";
                  break e;
                case "compositionupdate":
                  T = "onCompositionUpdate";
                  break e;
              }
              T = void 0;
            }
          else
            xl ? zc(e, t) && (T = "onCompositionEnd") : e === "keydown" && t.keyCode === 229 && (T = "onCompositionStart");
          T && (Uc && t.locale !== "ko" && (xl || T !== "onCompositionStart" ? T === "onCompositionEnd" && xl && (M = Hc()) : (ct = g, tr = "value" in ct ? ct.value : ct.textContent, xl = !0)), I = vs(r, T), 0 < I.length && (T = new Qd(
            T,
            e,
            null,
            t,
            g
          ), L.push({ event: T, listeners: I }), M ? T.data = M : (M = qc(t), M !== null && (T.data = M)))), (M = B0 ? D0(e, t) : R0(e, t)) && (T = vs(r, "onBeforeInput"), 0 < T.length && (I = new Qd(
            "onBeforeInput",
            "beforeinput",
            null,
            t,
            g
          ), L.push({
            event: I,
            listeners: T
          }), I.data = M)), Cg(
            L,
            e,
            r,
            t,
            g
          );
        }
        Em(L, a);
      });
    }
    function Vo(e, a, t) {
      return {
        instance: e,
        listener: a,
        currentTarget: t
      };
    }
    function vs(e, a) {
      for (var t = a + "Capture", l = []; e !== null; ) {
        var o = e, u = o.stateNode;
        if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || u === null || (o = Uo(e, t), o != null && l.unshift(
          Vo(e, o, u)
        ), o = Uo(e, a), o != null && l.push(
          Vo(e, o, u)
        )), e.tag === 3) return l;
        e = e.return;
      }
      return [];
    }
    function Ig(e) {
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
        f !== 5 && f !== 26 && f !== 27 || r === null || (i = r, o ? (r = Uo(t, u), r != null && s.unshift(
          Vo(t, r, i)
        )) : o || (r = Uo(t, u), r != null && s.push(
          Vo(t, r, i)
        ))), t = t.return;
      }
      s.length !== 0 && e.push({ event: a, listeners: s });
    }
    var kg = /\r\n?/g, Ag = /\u0000|\uFFFD/g;
    function Wn(e) {
      return (typeof e == "string" ? e : "" + e).replace(kg, `
`).replace(Ag, "");
    }
    function Um(e, a) {
      return a = Wn(a), Wn(e) === a;
    }
    function Z(e, a, t, l, o, u) {
      switch (t) {
        case "children":
          typeof l == "string" ? a === "body" || a === "textarea" && l === "" || Ul(e, l) : (typeof l == "number" || typeof l == "bigint") && a !== "body" && Ul(e, "" + l);
          break;
        case "className":
          Au(e, "class", l);
          break;
        case "tabIndex":
          Au(e, "tabindex", l);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          Au(e, t, l);
          break;
        case "style":
          Oc(e, l, u);
          break;
        case "data":
          if (a !== "object") {
            Au(e, "data", l);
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
          l = Gu("" + l), e.setAttribute(t, l);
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
          l = Gu("" + l), e.setAttribute(t, l);
          break;
        case "onClick":
          l != null && (e.onclick = _a);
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
          t = Gu("" + l), e.setAttributeNS(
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
          z("beforetoggle", e), z("toggle", e), Fu(e, "popover", l);
          break;
        case "xlinkActuate":
          Ha(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:actuate",
            l
          );
          break;
        case "xlinkArcrole":
          Ha(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:arcrole",
            l
          );
          break;
        case "xlinkRole":
          Ha(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:role",
            l
          );
          break;
        case "xlinkShow":
          Ha(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:show",
            l
          );
          break;
        case "xlinkTitle":
          Ha(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:title",
            l
          );
          break;
        case "xlinkType":
          Ha(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:type",
            l
          );
          break;
        case "xmlBase":
          Ha(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:base",
            l
          );
          break;
        case "xmlLang":
          Ha(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:lang",
            l
          );
          break;
        case "xmlSpace":
          Ha(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:space",
            l
          );
          break;
        case "is":
          Fu(e, "is", l);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (t = l0.get(t) || t, Fu(e, t, l));
      }
    }
    function qi(e, a, t, l, o, u) {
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
          typeof l == "string" ? Ul(e, l) : (typeof l == "number" || typeof l == "bigint") && Ul(e, "" + l);
          break;
        case "onScroll":
          l != null && z("scroll", e);
          break;
        case "onScrollEnd":
          l != null && z("scrollend", e);
          break;
        case "onClick":
          l != null && (e.onclick = _a);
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
              if (t[0] === "o" && t[1] === "n" && (o = t.endsWith("Capture"), a = t.slice(2, o ? t.length - 7 : void 0), u = e[Ke] || null, u = u != null ? u[t] : null, typeof u == "function" && e.removeEventListener(a, u, o), typeof l == "function")) {
                typeof u != "function" && u !== null && (t in e ? e[t] = null : e.hasAttribute(t) && e.removeAttribute(t)), e.addEventListener(a, l, o);
                break e;
              }
              t in e ? e[t] = l : l === !0 ? e.setAttribute(t, "") : Fu(e, t, l);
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
                    Z(e, a, u, s, t, null);
                }
            }
          o && Z(e, a, "srcSet", t.srcSet, t, null), l && Z(e, a, "src", t.src, t, null);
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
                    Z(e, a, l, g, t, null);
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
                  Z(e, a, o, f, t, null);
              }
          a = u, t = s, e.multiple = !!l, a != null ? Ml(e, !!l, a, !1) : t != null && Ml(e, !!l, t, !0);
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
                  Z(e, a, s, f, t, null);
              }
          Rc(e, l, o, u);
          return;
        case "option":
          for (i in t)
            t.hasOwnProperty(i) && (l = t[i], l != null) && (i === "selected" ? e.selected = l && typeof l != "function" && typeof l != "symbol" : Z(e, a, i, l, t, null));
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
          for (l = 0; l < Xo.length; l++)
            z(Xo[l], e);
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
                  Z(e, a, r, l, t, null);
              }
          return;
        default:
          if (er(a)) {
            for (g in t)
              t.hasOwnProperty(g) && (l = t[g], l !== void 0 && qi(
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
    function Mg(e, a, t, l) {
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
          for (var n in l) {
            var m = l[n];
            if (L = t[n], l.hasOwnProperty(n) && (m != null || L != null))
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
                  m !== L && Z(
                    e,
                    a,
                    n,
                    m,
                    l,
                    L
                  );
              }
          }
          ri(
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
          a = f, t = s, l = m, n != null ? Ml(e, !!t, n, !1) : !!l != !!t && (a != null ? Ml(e, !!t, a, !0) : Ml(e, !!t, t ? [] : "", !1));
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
                  Z(e, a, f, null, l, o);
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
                  o !== u && Z(e, a, s, o, l, u);
              }
          Dc(e, n, m);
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
            n = l[i], m = t[i], l.hasOwnProperty(i) && n !== m && (n != null || m != null) && (i === "selected" ? e.selected = n && typeof n != "function" && typeof n != "symbol" : Z(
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
            n = t[C], t.hasOwnProperty(C) && n != null && !l.hasOwnProperty(C) && Z(e, a, C, null, l, n);
          for (r in l)
            if (n = l[r], m = t[r], l.hasOwnProperty(r) && n !== m && (n != null || m != null))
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
                    m
                  );
              }
          return;
        default:
          if (er(a)) {
            for (var k in t)
              n = t[k], t.hasOwnProperty(k) && n !== void 0 && !l.hasOwnProperty(k) && qi(
                e,
                a,
                k,
                void 0,
                l,
                n
              );
            for (g in l)
              n = l[g], m = t[g], !l.hasOwnProperty(g) || n === m || n === void 0 && m === void 0 || qi(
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
        n = t[p], t.hasOwnProperty(p) && n != null && !l.hasOwnProperty(p) && Z(e, a, p, null, l, n);
      for (L in l)
        n = l[L], m = t[L], !l.hasOwnProperty(L) || n === m || n == null && m == null || Z(e, a, L, n, l, m);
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
    function Tg() {
      if (typeof performance.getEntriesByType == "function") {
        for (var e = 0, a = 0, t = performance.getEntriesByType("resource"), l = 0; l < t.length; l++) {
          var o = t[l], u = o.transferSize, s = o.initiatorType, f = o.duration;
          if (u && f && Kn(s)) {
            for (s = 0, f = o.responseEnd, l += 1; l < t.length; l++) {
              var i = t[l], r = i.startTime;
              if (r > f) break;
              var g = i.transferSize, L = i.initiatorType;
              g && Kn(L) && (i = i.responseEnd, s += g * (i < f ? 1 : (f - r) / (i - r)));
            }
            if (--l, a += 8 * (u + s) / (o.duration / 1e3), e++, 10 < e) break;
          }
        }
        if (0 < e) return a / e / 1e6;
      }
      return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
    }
    var Ni = null, Pi = null;
    function Is(e) {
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
    function Fi(e, a) {
      return e === "textarea" || e === "noscript" || typeof a.children == "string" || typeof a.children == "number" || typeof a.children == "bigint" || typeof a.dangerouslySetInnerHTML == "object" && a.dangerouslySetInnerHTML !== null && a.dangerouslySetInnerHTML.__html != null;
    }
    var Qf = null;
    function Bg() {
      var e = window.event;
      return e && e.type === "popstate" ? e === Qf ? !1 : (Qf = e, !0) : (Qf = null, !1);
    }
    var qm = typeof setTimeout == "function" ? setTimeout : void 0, Dg = typeof clearTimeout == "function" ? clearTimeout : void 0, jn = typeof Promise == "function" ? Promise : void 0, Rg = typeof queueMicrotask == "function" ? queueMicrotask : typeof jn < "u" ? function(e) {
      return jn.resolve(null).then(e).catch(Og);
    } : qm;
    function Og(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function Bt(e) {
      return e === "head";
    }
    function Zn(e, a) {
      var t = a, l = 0;
      do {
        var o = t.nextSibling;
        if (e.removeChild(t), o && o.nodeType === 8)
          if (t = o.data, t === "/$" || t === "/&") {
            if (l === 0) {
              e.removeChild(o), Xl(a);
              return;
            }
            l--;
          } else if (t === "$" || t === "$?" || t === "$~" || t === "$!" || t === "&")
            l++;
          else if (t === "html")
            Eo(e.ownerDocument.documentElement);
          else if (t === "head") {
            t = e.ownerDocument.head, Eo(t);
            for (var u = t.firstChild; u; ) {
              var s = u.nextSibling, f = u.nodeName;
              u[$o] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && u.rel.toLowerCase() === "stylesheet" || t.removeChild(u), u = s;
            }
          } else
            t === "body" && Eo(e.ownerDocument.body);
        t = o;
      } while (t);
      Xl(a);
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
    function Gi(e) {
      var a = e.firstChild;
      for (a && a.nodeType === 10 && (a = a.nextSibling); a; ) {
        var t = a;
        switch (a = a.nextSibling, t.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            Gi(t), $i(t);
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
    function Eg(e, a, t, l) {
      for (; e.nodeType === 1; ) {
        var o = t;
        if (e.nodeName.toLowerCase() !== a.toLowerCase()) {
          if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
            break;
        } else if (l) {
          if (!e[$o])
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
        if (e = ha(e.nextSibling), e === null) break;
      }
      return null;
    }
    function Hg(e, a, t) {
      if (a === "") return null;
      for (; e.nodeType !== 3; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = ha(e.nextSibling), e === null)) return null;
      return e;
    }
    function Nm(e, a) {
      for (; e.nodeType !== 8; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = ha(e.nextSibling), e === null)) return null;
      return e;
    }
    function _i(e) {
      return e.data === "$?" || e.data === "$~";
    }
    function Xi(e) {
      return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
    }
    function Ug(e, a) {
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
    function ha(e) {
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
    var Vi = null;
    function Jn(e) {
      e = e.nextSibling;
      for (var a = 0; e; ) {
        if (e.nodeType === 8) {
          var t = e.data;
          if (t === "/$" || t === "/&") {
            if (a === 0)
              return ha(e.nextSibling);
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
      switch (a = Is(t), e) {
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
    function Eo(e) {
      for (var a = e.attributes; a.length; )
        e.removeAttributeNode(a[0]);
      $i(e);
    }
    var ga = /* @__PURE__ */ new Map(), ec = /* @__PURE__ */ new Set();
    function ks(e) {
      return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
    }
    var $a = V.d;
    V.d = {
      f: zg,
      r: qg,
      D: Ng,
      C: Pg,
      L: Fg,
      m: Gg,
      X: Xg,
      S: _g,
      M: Vg
    };
    function zg() {
      var e = $a.f(), a = _s();
      return e || a;
    }
    function qg(e) {
      var a = Wl(e);
      a !== null && a.tag === 5 && a.type === "form" ? Op(a) : $a.r(e);
    }
    var Zl = typeof document > "u" ? null : document;
    function Fm(e, a, t) {
      var l = Zl;
      if (l && typeof a == "string" && a) {
        var o = na(a);
        o = 'link[rel="' + e + '"][href="' + o + '"]', typeof t == "string" && (o += '[crossorigin="' + t + '"]'), ec.has(o) || (ec.add(o), e = { rel: e, crossOrigin: t, href: a }, l.querySelector(o) === null && (a = l.createElement("link"), Oe(a, "link", e), ve(a), l.head.appendChild(a)));
      }
    }
    function Ng(e) {
      $a.D(e), Fm("dns-prefetch", e, null);
    }
    function Pg(e, a) {
      $a.C(e, a), Fm("preconnect", e, a);
    }
    function Fg(e, a, t) {
      $a.L(e, a, t);
      var l = Zl;
      if (l && e && a) {
        var o = 'link[rel="preload"][as="' + na(a) + '"]';
        a === "image" && t && t.imageSrcSet ? (o += '[imagesrcset="' + na(
          t.imageSrcSet
        ) + '"]', typeof t.imageSizes == "string" && (o += '[imagesizes="' + na(
          t.imageSizes
        ) + '"]')) : o += '[href="' + na(e) + '"]';
        var u = o;
        switch (a) {
          case "style":
            u = _l(e);
            break;
          case "script":
            u = Ql(e);
        }
        ga.has(u) || (e = ue(
          {
            rel: "preload",
            href: a === "image" && t && t.imageSrcSet ? void 0 : e,
            as: a
          },
          t
        ), ga.set(u, e), l.querySelector(o) !== null || a === "style" && l.querySelector(uu(u)) || a === "script" && l.querySelector(su(u)) || (a = l.createElement("link"), Oe(a, "link", e), ve(a), l.head.appendChild(a)));
      }
    }
    function Gg(e, a) {
      $a.m(e, a);
      var t = Zl;
      if (t && e) {
        var l = a && typeof a.as == "string" ? a.as : "script", o = 'link[rel="modulepreload"][as="' + na(l) + '"][href="' + na(e) + '"]', u = o;
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            u = Ql(e);
        }
        if (!ga.has(u) && (e = ue({ rel: "modulepreload", href: e }, a), ga.set(u, e), t.querySelector(o) === null)) {
          switch (l) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (t.querySelector(su(u)))
                return;
          }
          l = t.createElement("link"), Oe(l, "link", e), ve(l), t.head.appendChild(l);
        }
      }
    }
    function _g(e, a, t) {
      $a.S(e, a, t);
      var l = Zl;
      if (l && e) {
        var o = Al(l).hoistableStyles, u = _l(e);
        a = a || "default";
        var s = o.get(u);
        if (!s) {
          var f = { loading: 0, preload: null };
          if (s = l.querySelector(
            uu(u)
          ))
            f.loading = 5;
          else {
            e = ue(
              { rel: "stylesheet", href: e, "data-precedence": a },
              t
            ), (t = ga.get(u)) && qr(e, t);
            var i = s = l.createElement("link");
            ve(i), Oe(i, "link", e), i._p = new Promise(function(r, g) {
              i.onload = r, i.onerror = g;
            }), i.addEventListener("load", function() {
              f.loading |= 1;
            }), i.addEventListener("error", function() {
              f.loading |= 2;
            }), f.loading |= 4, Ju(s, a, l);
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
    function Xg(e, a) {
      $a.X(e, a);
      var t = Zl;
      if (t && e) {
        var l = Al(t).hoistableScripts, o = Ql(e), u = l.get(o);
        u || (u = t.querySelector(su(o)), u || (e = ue({ src: e, async: !0 }, a), (a = ga.get(o)) && Nr(e, a), u = t.createElement("script"), ve(u), Oe(u, "link", e), t.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, l.set(o, u));
      }
    }
    function Vg(e, a) {
      $a.M(e, a);
      var t = Zl;
      if (t && e) {
        var l = Al(t).hoistableScripts, o = Ql(e), u = l.get(o);
        u || (u = t.querySelector(su(o)), u || (e = ue({ src: e, async: !0, type: "module" }, a), (a = ga.get(o)) && Nr(e, a), u = t.createElement("script"), ve(u), Oe(u, "link", e), t.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, l.set(o, u));
      }
    }
    function ac(e, a, t, l) {
      var o = (o = gt.current) ? ks(o) : null;
      if (!o) throw Error(S(446));
      switch (e) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof t.precedence == "string" && typeof t.href == "string" ? (a = _l(t.href), t = Al(
            o
          ).hoistableStyles, l = t.get(a), l || (l = {
            type: "style",
            instance: null,
            count: 0,
            state: null
          }, t.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (t.rel === "stylesheet" && typeof t.href == "string" && typeof t.precedence == "string") {
            e = _l(t.href);
            var u = Al(
              o
            ).hoistableStyles, s = u.get(e);
            if (s || (o = o.ownerDocument || o, s = {
              type: "stylesheet",
              instance: null,
              count: 0,
              state: { loading: 0, preload: null }
            }, u.set(e, s), (u = o.querySelector(
              uu(e)
            )) && !u._p && (s.instance = u, s.state.loading = 5), ga.has(e) || (t = {
              rel: "preload",
              as: "style",
              href: t.href,
              crossOrigin: t.crossOrigin,
              integrity: t.integrity,
              media: t.media,
              hrefLang: t.hrefLang,
              referrerPolicy: t.referrerPolicy
            }, ga.set(e, t), u || Wg(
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
          return a = t.async, t = t.src, typeof t == "string" && a && typeof a != "function" && typeof a != "symbol" ? (a = Ql(t), t = Al(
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
    function _l(e) {
      return 'href="' + na(e) + '"';
    }
    function uu(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function Gm(e) {
      return ue({}, e, {
        "data-precedence": e.precedence,
        precedence: null
      });
    }
    function Wg(e, a, t, l) {
      e.querySelector('link[rel="preload"][as="style"][' + a + "]") ? l.loading = 1 : (a = e.createElement("link"), l.preload = a, a.addEventListener("load", function() {
        return l.loading |= 1;
      }), a.addEventListener("error", function() {
        return l.loading |= 2;
      }), Oe(a, "link", t), ve(a), e.head.appendChild(a));
    }
    function Ql(e) {
      return '[src="' + na(e) + '"]';
    }
    function su(e) {
      return "script[async]" + e;
    }
    function tc(e, a, t) {
      if (a.count++, a.instance === null)
        switch (a.type) {
          case "style":
            var l = e.querySelector(
              'style[data-href~="' + na(t.href) + '"]'
            );
            if (l)
              return a.instance = l, ve(l), l;
            var o = ue({}, t, {
              "data-href": t.href,
              "data-precedence": t.precedence,
              href: null,
              precedence: null
            });
            return l = (e.ownerDocument || e).createElement(
              "style"
            ), ve(l), Oe(l, "style", o), Ju(l, t.precedence, e), a.instance = l;
          case "stylesheet":
            o = _l(t.href);
            var u = e.querySelector(
              uu(o)
            );
            if (u)
              return a.state.loading |= 4, a.instance = u, ve(u), u;
            l = Gm(t), (o = ga.get(o)) && qr(l, o), u = (e.ownerDocument || e).createElement("link"), ve(u);
            var s = u;
            return s._p = new Promise(function(f, i) {
              s.onload = f, s.onerror = i;
            }), Oe(u, "link", l), a.state.loading |= 4, Ju(u, t.precedence, e), a.instance = u;
          case "script":
            return u = Ql(t.src), (o = e.querySelector(
              su(u)
            )) ? (a.instance = o, ve(o), o) : (l = t, (o = ga.get(u)) && (l = ue({}, t), Nr(l, o)), e = e.ownerDocument || e, o = e.createElement("script"), ve(o), Oe(o, "link", l), e.head.appendChild(o), a.instance = o);
          case "void":
            return null;
          default:
            throw Error(S(443, a.type));
        }
      else
        a.type === "stylesheet" && (a.state.loading & 4) === 0 && (l = a.instance, a.state.loading |= 4, Ju(l, t.precedence, e));
      return a.instance;
    }
    function Ju(e, a, t) {
      for (var l = t.querySelectorAll(
        'link[rel="stylesheet"][data-precedence],style[data-precedence]'
      ), o = l.length ? l[l.length - 1] : null, u = o, s = 0; s < l.length; s++) {
        var f = l[s];
        if (f.dataset.precedence === a) u = f;
        else if (u !== o) break;
      }
      u ? u.parentNode.insertBefore(e, u.nextSibling) : (a = t.nodeType === 9 ? t.head : t, a.insertBefore(e, a.firstChild));
    }
    function qr(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.title == null && (e.title = a.title);
    }
    function Nr(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.integrity == null && (e.integrity = a.integrity);
    }
    var $u = null;
    function lc(e, a, t) {
      if ($u === null) {
        var l = /* @__PURE__ */ new Map(), o = $u = /* @__PURE__ */ new Map();
        o.set(t, l);
      } else
        o = $u, l = o.get(t), l || (l = /* @__PURE__ */ new Map(), o.set(t, l));
      if (l.has(e)) return l;
      for (l.set(e, null), t = t.getElementsByTagName(e), o = 0; o < t.length; o++) {
        var u = t[o];
        if (!(u[$o] || u[Be] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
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
    function Kg(e, a, t) {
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
    function Yg(e, a, t, l) {
      if (t.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (t.state.loading & 4) === 0) {
        if (t.instance === null) {
          var o = _l(l.href), u = a.querySelector(
            uu(o)
          );
          if (u) {
            a = u._p, a !== null && typeof a == "object" && typeof a.then == "function" && (e.count++, e = As.bind(e), a.then(e, e)), t.state.loading |= 4, t.instance = u, ve(u);
            return;
          }
          u = a.ownerDocument || a, l = Gm(l), (o = ga.get(o)) && qr(l, o), u = u.createElement("link"), ve(u);
          var s = u;
          s._p = new Promise(function(f, i) {
            s.onload = f, s.onerror = i;
          }), Oe(u, "link", l), t.instance = u;
        }
        e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(t, a), (a = t.state.preload) && (t.state.loading & 3) === 0 && (e.count++, t = As.bind(e), a.addEventListener("load", t), a.addEventListener("error", t));
      }
    }
    var Jf = 0;
    function jg(e, a) {
      return e.stylesheets && e.count === 0 && es(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(t) {
        var l = setTimeout(function() {
          if (e.stylesheets && es(e, e.stylesheets), e.unsuspend) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        }, 6e4 + a);
        0 < e.imgBytes && Jf === 0 && (Jf = 62500 * Tg());
        var o = setTimeout(
          function() {
            if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && es(e, e.stylesheets), e.unsuspend)) {
              var u = e.unsuspend;
              e.unsuspend = null, u();
            }
          },
          (e.imgBytes > Jf ? 50 : 800) + a
        );
        return e.unsuspend = t, function() {
          e.unsuspend = null, clearTimeout(l), clearTimeout(o);
        };
      } : null;
    }
    function As() {
      if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
        if (this.stylesheets) es(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          this.unsuspend = null, e();
        }
      }
    }
    var Ms = null;
    function es(e, a) {
      e.stylesheets = null, e.unsuspend !== null && (e.count++, Ms = /* @__PURE__ */ new Map(), a.forEach(Zg, e), Ms = null, As.call(e));
    }
    function Zg(e, a) {
      if (!(a.state.loading & 4)) {
        var t = Ms.get(e);
        if (t) var l = t.get(null);
        else {
          t = /* @__PURE__ */ new Map(), Ms.set(e, t);
          for (var o = e.querySelectorAll(
            "link[data-precedence],style[data-precedence]"
          ), u = 0; u < o.length; u++) {
            var s = o[u];
            (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (t.set(s.dataset.precedence, s), l = s);
          }
          l && t.set(null, l);
        }
        o = a.instance, s = o.getAttribute("data-precedence"), u = t.get(s) || l, u === l && t.set(null, o), t.set(s, o), this.count++, l = As.bind(this), o.addEventListener("load", l), o.addEventListener("error", l), u ? u.parentNode.insertBefore(o, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(o, e.firstChild)), a.state.loading |= 4;
      }
    }
    var Wo = {
      $$typeof: Ga,
      Provider: null,
      Consumer: null,
      _currentValue: Pt,
      _currentValue2: Pt,
      _threadCount: 0
    };
    function Qg(e, a, t, l, o, u, s, f, i) {
      this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = vf(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = vf(0), this.hiddenUpdates = vf(null), this.identifierPrefix = l, this.onUncaughtError = o, this.onCaughtError = u, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = i, this.incompleteTransitions = /* @__PURE__ */ new Map();
    }
    function Xm(e, a, t, l, o, u, s, f, i, r, g, L) {
      return e = new Qg(
        e,
        a,
        t,
        s,
        i,
        r,
        g,
        L,
        f
      ), a = 1, u === !0 && (a |= 24), u = Je(3, null, null, a), e.current = u, u.stateNode = e, a = nr(), a.refCount++, e.pooledCache = a, a.refCount++, u.memoizedState = {
        element: l,
        isDehydrated: t,
        cache: a
      }, mr(u), e;
    }
    function Vm(e) {
      return e ? (e = Cl, e) : Cl;
    }
    function Wm(e, a, t, l, o, u) {
      o = Vm(o), l.context === null ? l.context = o : l.pendingContext = o, l = yt(a), l.payload = { element: t }, u = u === void 0 ? null : u, u !== null && (l.callback = u), t = xt(e, l, a), t !== null && (We(t, e, a), ko(t, e, a));
    }
    function uc(e, a) {
      if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var t = e.retryLane;
        e.retryLane = t !== 0 && t < a ? t : a;
      }
    }
    function Pr(e, a) {
      uc(e, a), (e = e.alternate) && uc(e, a);
    }
    function Km(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = $t(e, 67108864);
        a !== null && We(a, e, 67108864), Pr(e, 67108864);
      }
    }
    function sc(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = la();
        a = Qi(a);
        var t = $t(e, a);
        t !== null && We(t, e, a), Pr(e, a);
      }
    }
    var Ts = !0;
    function Jg(e, a, t, l) {
      var o = O.T;
      O.T = null;
      var u = V.p;
      try {
        V.p = 2, Fr(e, a, t, l);
      } finally {
        V.p = u, O.T = o;
      }
    }
    function $g(e, a, t, l) {
      var o = O.T;
      O.T = null;
      var u = V.p;
      try {
        V.p = 8, Fr(e, a, t, l);
      } finally {
        V.p = u, O.T = o;
      }
    }
    function Fr(e, a, t, l) {
      if (Ts) {
        var o = Wi(l);
        if (o === null)
          Zf(
            e,
            a,
            l,
            Bs,
            t
          ), fc(e, l);
        else if (aL(
          o,
          e,
          a,
          t,
          l
        ))
          l.stopPropagation();
        else if (fc(e, l), a & 4 && -1 < eL.indexOf(e)) {
          for (; o !== null; ) {
            var u = Wl(o);
            if (u !== null)
              switch (u.tag) {
                case 3:
                  if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                    var s = zt(u.pendingLanes);
                    if (s !== 0) {
                      var f = u;
                      for (f.pendingLanes |= 2, f.entangledLanes |= 2; s; ) {
                        var i = 1 << 31 - ta(s);
                        f.entanglements[1] |= i, s &= ~i;
                      }
                      Ra(u), (X & 6) === 0 && (xs = ea() + 500, ou(0, !1));
                    }
                  }
                  break;
                case 31:
                case 13:
                  f = $t(u, 2), f !== null && We(f, u, 2), _s(), Pr(u, 2);
              }
            if (u = Wi(l), u === null && Zf(
              e,
              a,
              l,
              Bs,
              t
            ), u === o) break;
            o = u;
          }
          o !== null && l.stopPropagation();
        } else
          Zf(
            e,
            a,
            l,
            null,
            t
          );
      }
    }
    function Wi(e) {
      return e = ar(e), Gr(e);
    }
    var Bs = null;
    function Gr(e) {
      if (Bs = null, e = Ll(e), e !== null) {
        var a = jo(e);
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
      return Bs = e, null;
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
          switch (F1()) {
            case yc:
              return 2;
            case xc:
              return 8;
            case us:
            case G1:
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
    var Ki = !1, St = null, Ct = null, vt = null, Ko = /* @__PURE__ */ new Map(), Yo = /* @__PURE__ */ new Map(), dt = [], eL = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
      " "
    );
    function fc(e, a) {
      switch (e) {
        case "focusin":
        case "focusout":
          St = null;
          break;
        case "dragenter":
        case "dragleave":
          Ct = null;
          break;
        case "mouseover":
        case "mouseout":
          vt = null;
          break;
        case "pointerover":
        case "pointerout":
          Ko.delete(a.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Yo.delete(a.pointerId);
      }
    }
    function ho(e, a, t, l, o, u) {
      return e === null || e.nativeEvent !== u ? (e = {
        blockedOn: a,
        domEventName: t,
        eventSystemFlags: l,
        nativeEvent: u,
        targetContainers: [o]
      }, a !== null && (a = Wl(a), a !== null && Km(a)), e) : (e.eventSystemFlags |= l, a = e.targetContainers, o !== null && a.indexOf(o) === -1 && a.push(o), e);
    }
    function aL(e, a, t, l, o) {
      switch (a) {
        case "focusin":
          return St = ho(
            St,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "dragenter":
          return Ct = ho(
            Ct,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "mouseover":
          return vt = ho(
            vt,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "pointerover":
          var u = o.pointerId;
          return Ko.set(
            u,
            ho(
              Ko.get(u) || null,
              e,
              a,
              t,
              l,
              o
            )
          ), !0;
        case "gotpointercapture":
          return u = o.pointerId, Yo.set(
            u,
            ho(
              Yo.get(u) || null,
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
      var a = Ll(e.target);
      if (a !== null) {
        var t = jo(a);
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
    function as(e) {
      if (e.blockedOn !== null) return !1;
      for (var a = e.targetContainers; 0 < a.length; ) {
        var t = Wi(e.nativeEvent);
        if (t === null) {
          t = e.nativeEvent;
          var l = new t.constructor(
            t.type,
            t
          );
          ni = l, t.target.dispatchEvent(l), ni = null;
        } else
          return a = Wl(t), a !== null && Km(a), e.blockedOn = t, !1;
        a.shift();
      }
      return !0;
    }
    function ic(e, a, t) {
      as(e) && t.delete(a);
    }
    function tL() {
      Ki = !1, St !== null && as(St) && (St = null), Ct !== null && as(Ct) && (Ct = null), vt !== null && as(vt) && (vt = null), Ko.forEach(ic), Yo.forEach(ic);
    }
    function Nu(e, a) {
      e.blockedOn === a && (e.blockedOn = null, Ki || (Ki = !0, we.unstable_scheduleCallback(
        we.unstable_NormalPriority,
        tL
      )));
    }
    var Pu = null;
    function rc(e) {
      Pu !== e && (Pu = e, we.unstable_scheduleCallback(
        we.unstable_NormalPriority,
        function() {
          Pu === e && (Pu = null);
          for (var a = 0; a < e.length; a += 3) {
            var t = e[a], l = e[a + 1], o = e[a + 2];
            if (typeof l != "function") {
              if (Gr(l || t) === null)
                continue;
              break;
            }
            var u = Wl(t);
            u !== null && (e.splice(a, 3), a -= 3, Ai(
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
    function Xl(e) {
      function a(i) {
        return Nu(i, e);
      }
      St !== null && Nu(St, e), Ct !== null && Nu(Ct, e), vt !== null && Nu(vt, e), Ko.forEach(a), Yo.forEach(a);
      for (var t = 0; t < dt.length; t++) {
        var l = dt[t];
        l.blockedOn === e && (l.blockedOn = null);
      }
      for (; 0 < dt.length && (t = dt[0], t.blockedOn === null); )
        jm(t), t.blockedOn === null && dt.shift();
      if (t = (e.ownerDocument || e).$$reactFormReplay, t != null)
        for (l = 0; l < t.length; l += 3) {
          var o = t[l], u = t[l + 1], s = o[Ke] || null;
          if (typeof u == "function")
            s || rc(t);
          else if (s) {
            var f = null;
            if (u && u.hasAttribute("formAction")) {
              if (o = u, s = u[Ke] || null)
                f = s.formAction;
              else if (Gr(o) !== null) continue;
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
    function _r(e) {
      this._internalRoot = e;
    }
    Ws.prototype.render = _r.prototype.render = function(e) {
      var a = this._internalRoot;
      if (a === null) throw Error(S(409));
      var t = a.current, l = la();
      Wm(t, l, e, a, null, null);
    };
    Ws.prototype.unmount = _r.prototype.unmount = function() {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var a = e.containerInfo;
        Wm(e.current, 2, null, e, null, null), _s(), a[Vl] = null;
      }
    };
    function Ws(e) {
      this._internalRoot = e;
    }
    Ws.prototype.unstable_scheduleHydration = function(e) {
      if (e) {
        var a = Ic();
        e = { blockedOn: null, target: e, priority: a };
        for (var t = 0; t < dt.length && a !== 0 && a < dt[t].priority; t++) ;
        dt.splice(t, 0, e), t === 0 && jm(e);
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
    V.findDOMNode = function(e) {
      var a = e._reactInternals;
      if (a === void 0)
        throw typeof e.render == "function" ? Error(S(188)) : (e = Object.keys(e).join(","), Error(S(268, e)));
      return e = E1(a), e = e !== null ? hc(e) : null, e = e === null ? null : e.stateNode, e;
    };
    var lL = {
      bundleType: 0,
      version: "19.2.8",
      rendererPackageName: "react-dom",
      currentDispatcherRef: O,
      reconcilerVersion: "19.2.8"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (go = __REACT_DEVTOOLS_GLOBAL_HOOK__, !go.isDisabled && go.supportsFiber))
      try {
        Zo = go.inject(
          lL
        ), aa = go;
      } catch {
      }
    var go;
    Ks.createRoot = function(e, a) {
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
      ), e[Vl] = a.current, zr(e), new _r(a);
    };
    Ks.hydrateRoot = function(e, a, t) {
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
      ), a.context = Vm(null), t = a.current, l = la(), l = Qi(l), o = yt(l), o.callback = null, xt(t, o, l), t = l, a.current.lanes = t, Jo(a, t), Ra(a), e[Vl] = a.current, zr(e), new Ws(a);
    };
    Ks.version = "19.2.8";
  });

  // node_modules/react-dom/client.js
  var eh = Ia((zL, $m) => {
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
  var sh = Ia((Qs) => {
    "use strict";
    var rL = /* @__PURE__ */ Symbol.for("react.transitional.element"), dL = /* @__PURE__ */ Symbol.for("react.fragment");
    function uh(e, a, t) {
      var l = null;
      if (t !== void 0 && (l = "" + t), a.key !== void 0 && (l = "" + a.key), "key" in a) {
        t = {};
        for (var o in a)
          o !== "key" && (t[o] = a[o]);
      } else t = a;
      return a = t.ref, {
        $$typeof: rL,
        type: e,
        key: l,
        ref: a !== void 0 ? a : null,
        props: t
      };
    }
    Qs.Fragment = dL;
    Qs.jsx = uh;
    Qs.jsxs = uh;
  });

  // node_modules/react/jsx-runtime.js
  var ih = Ia((ZL, fh) => {
    "use strict";
    fh.exports = sh();
  });

  // shopify/runtime/client.tsx
  var Et = pe(de()), u1 = pe(eh());

  // src/components/storefront/Storefront.tsx
  var Ue = pe(de());

  // shopify/runtime/router.tsx
  var iu = pe(de());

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
  var Ee = (e) => `/storefront/shoot/${e}.webp`, Xr = {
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
  for (let { sku: e, front: a, back: t } of oh)
    Xr[e] = [
      { src: a, label: "On model \xB7 front", status: "generated", view: "front" },
      { src: t, label: "On model \xB7 back", status: "generated", view: "back" }
    ];

  // src/components/storefront/catalog.ts
  var fu = ["men", "women", "unisex"], sL = {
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
  }, fL = {
    m02: { mark: "WON OF ONE wordmark", detail: "Full WON OF ONE wordmark on the front hem" },
    m03: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    w03: { mark: "WON OF ONE wordmark", detail: "WON OF ONE wordmark treatment" },
    w04: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    u01: { mark: "WO1 chest logo", detail: "WO1 chest logo" },
    u02: { mark: "WON OF ONE wordmark", detail: "WON OF ONE chest wordmark" }
  }, ke = ah.map((e) => ({
    styleId: e.id,
    id: e.slug,
    ...th[e.id],
    category: sL[e.id],
    audience: e.group,
    price: e.priceMinor,
    treatment: fL[e.id],
    variants: e.colours.map((a) => {
      let t = "backImage" in a ? a.backImage : void 0, l = t ? "photo" : a.image.includes("colour-preview") ? "preview" : "placeholder", o = Xr[a.sku], u = lh[a.sku], s = e.id === "m01" ? `/storefront/shoot/m01-${a.name.toLowerCase().replaceAll(" ", "-")}-product-` : void 0, f = [
        ...o ?? [],
        ...u ? [{ src: u, label: "Product \xB7 front", status: "mockup", view: "front" }] : !o || l !== "placeholder" ? [{ src: s ? `${s}front.webp` : a.image, label: o ? "Product \xB7 front" : t ? "Front" : "Product", status: l }] : [],
        ...t ? [{ src: s ? `${s}back.webp` : t, label: o ? "Product \xB7 back" : "Back", status: l }] : []
      ];
      return { ...a, image: f[0].src, backImage: o?.find((i) => i.view === "back")?.src ?? t, photos: f, mediaStatus: f[0].status };
    })
  }));
  function Wr(e) {
    return "backImage" in e && typeof e.backImage == "string" ? e.backImage : void 0;
  }
  function Ys(e) {
    return fu.some((a) => a === e);
  }
  function iL(e, a) {
    return Ys(a) && (e.audience === "Unisex" || e.audience.toLowerCase() === a);
  }
  function js(e) {
    return ke.filter((a) => iL(a, e));
  }
  function Zs(e) {
    return [...new Set(js(e).map((a) => a.category))];
  }
  var Kr = (e) => new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    currencyDisplay: "code"
  }).format(e / 100), Vr = { "/storefront/court.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-court.jpg?v=1796001113", "/storefront/hanger-rotations/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-side.webp?v=1796001112", "/storefront/hero/studio-intro-end.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112", "/storefront/hero/studio-intro-start.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", "/storefront/instagram/DcCNBKaylHX.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DcCNBKaylHX.jpg?v=1796001112", "/storefront/instagram/Dd1zvRQKQM9.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd1zvRQKQM9.jpg?v=1796001112", "/storefront/instagram/Dd624wVix7l.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd624wVix7l.jpg?v=1796001112", "/storefront/instagram/DdmOLtmI7Hz.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DdmOLtmI7Hz.jpg?v=1796001112", "/storefront/instagram/Ddr0TtNyjuC.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddr0TtNyjuC.jpg?v=1796001112", "/storefront/instagram/Ddz5Hofifcu.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddz5Hofifcu.jpg?v=1796001112", "/storefront/logo.png": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-logo.png?v=1796001112", "/storefront/products/m03-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-blue.webp?v=1796001112", "/storefront/products/m03-light-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-light-gray.webp?v=1796001112", "/storefront/products/m04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-black.webp?v=1796001112", "/storefront/products/m04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-white.webp?v=1796001112", "/storefront/products/m05-beige.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-beige.webp?v=1796001112", "/storefront/products/m05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-black.webp?v=1796001112", "/storefront/products/m05-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-white.webp?v=1796001112", "/storefront/products/u01-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-charcoal.webp?v=1796001112", "/storefront/products/u01-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-dark-blue.webp?v=1796001112", "/storefront/products/u01-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-white.webp?v=1796001112", "/storefront/products/u02-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-charcoal.webp?v=1796001112", "/storefront/products/u02-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-dark-blue.webp?v=1796001112", "/storefront/products/u02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-white.webp?v=1796001112", "/storefront/products/w01-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-coffee-brown.webp?v=1796001112", "/storefront/products/w01-royal-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-royal-blue.webp?v=1796001112", "/storefront/products/w01-wine-red.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-wine-red.webp?v=1796001112", "/storefront/products/w02-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-black.webp?v=1796001112", "/storefront/products/w02-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-coffee-brown.webp?v=1796001112", "/storefront/products/w02-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-navy-blue.webp?v=1796001112", "/storefront/products/w02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-white.webp?v=1796001112", "/storefront/products/w03-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-black.webp?v=1796001112", "/storefront/products/w03-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-brown.webp?v=1796001112", "/storefront/products/w03-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-purple.webp?v=1796001112", "/storefront/products/w03-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-navy-blue.webp?v=1796001112", "/storefront/products/w03-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-pink.webp?v=1796001112", "/storefront/products/w03-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-white.webp?v=1796001112", "/storefront/products/w04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-black.webp?v=1796001112", "/storefront/products/w04-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-brown.webp?v=1796001112", "/storefront/products/w04-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-purple.webp?v=1796001112", "/storefront/products/w04-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-navy-blue.webp?v=1796001112", "/storefront/products/w04-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-pink.webp?v=1796001112", "/storefront/products/w04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-white.webp?v=1796001113", "/storefront/products/w05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-black.webp?v=1796001112", "/storefront/products/w05-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-brown.webp?v=1796001112", "/storefront/products/w05-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-heather-gray.webp?v=1796001112", "/storefront/products/w05-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-pink.webp?v=1796001112", "/storefront/products/w06-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-black.webp?v=1796001112", "/storefront/products/w06-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-brown.webp?v=1796001112", "/storefront/products/w06-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-heather-gray.webp?v=1796001112", "/storefront/products/w06-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-pink.webp?v=1796001112", "/storefront/products/w07-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-black.webp?v=1796001112", "/storefront/products/w07-caramel.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-caramel.webp?v=1796001112", "/storefront/products/w07-khaki.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-khaki.webp?v=1796001112", "/storefront/products/w07-light-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-light-purple.webp?v=1796001112", "/storefront/products/w07-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-pink.webp?v=1796001112", "/storefront/products/w08-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-black.webp?v=1796001112", "/storefront/products/w08-caramel.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-caramel.webp?v=1796001112", "/storefront/products/w08-khaki.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-khaki.webp?v=1796001112", "/storefront/products/w08-light-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-light-purple.webp?v=1796001112", "/storefront/products/w08-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-pink.webp?v=1796001112", "/storefront/shoot/boxy-black-wo1-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-boxy-black-wo1-back-studio-v2.webp?v=1796020925", "/storefront/shoot/boxy-black-wo1-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wo1-front.webp?v=1796001112", "/storefront/shoot/boxy-black-wordmark-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-boxy-black-wordmark-back-studio-v2.webp?v=1796020931", "/storefront/shoot/boxy-black-wordmark-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wordmark-front.webp?v=1796001112", "/storefront/shoot/m01-black-action.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-m01-black-action-studio-v2.webp?v=1796020914", "/storefront/shoot/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-back.webp?v=1796001112", "/storefront/shoot/m01-black-detail.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-detail.webp?v=1796001112", "/storefront/shoot/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-front.webp?v=1796001112", "/storefront/shoot/m01-black-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-back.webp?v=1796001112", "/storefront/shoot/m01-black-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-front.webp?v=1796001112", "/storefront/shoot/m01-light-gray-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-back.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-full-body.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-navy-full-body-studio-v2.webp?v=1796020899", "/storefront/shoot/m01-navy-blue-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-front.webp?v=1796001112", "/storefront/shoot/m01-white-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-white-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-back.webp?v=1796001112", "/storefront/shoot/m01-white-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-front.webp?v=1796001112", "/storefront/shoot/m02-black-front-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-front-retouched.webp?v=1796001112", "/storefront/shoot/m02-black-outfit-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-outfit-retouched.webp?v=1796001112", "/storefront/shoot/m03-black-back-outfit.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-m03-black-back-outfit-studio-v2.webp?v=1796020920", "/storefront/shoot/m03-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m03-black-front.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-back.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-front.webp?v=1796001112", "/storefront/womens/w01-royal-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-back.webp?v=1796001112", "/storefront/womens/w01-royal-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-front.webp?v=1796001112", "/storefront/womens/w04-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-back.webp?v=1796001112", "/storefront/womens/w04-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-front.webp?v=1796001112", "/storefront/womens/w06-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-back.webp?v=1796001112", "/storefront/womens/w06-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-black.mp4": "https://cdn.shopify.com/videos/c/vp/722b63f4d406424399a7c09ab56c403c/722b63f4d406424399a7c09ab56c403c.SD-480p-0.9Mbps-103236560.mp4", "/storefront/hanger-rotations/m01-light-gray.mp4": "https://cdn.shopify.com/videos/c/vp/5f87699f9bd74b178baeaf0482e11839/5f87699f9bd74b178baeaf0482e11839.SD-480p-0.9Mbps-103236561.mp4", "/storefront/hanger-rotations/m01-navy-blue.mp4": "https://cdn.shopify.com/videos/c/vp/47509e8995f34232a34ea08cf6e53a47/47509e8995f34232a34ea08cf6e53a47.SD-480p-0.9Mbps-103236562.mp4", "/storefront/hanger-rotations/m01-white.mp4": "https://cdn.shopify.com/videos/c/vp/da528d23332c41478e8dee2953b8b36a/da528d23332c41478e8dee2953b8b36a.SD-480p-0.9Mbps-103236565.mp4", "/storefront/hero/studio-intro.mp4": "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4", "/storefront/hanger-rotations/rail/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-back.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue.mp4?v=1796066226", "/storefront/hanger-rotations/rail/m01-white-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-back.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white.mp4?v=1796066226", "/storefront/hanger-rotations/rail/m05-beige-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m05-beige-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/m05-beige.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige.mp4?v=1796066226", "/storefront/hanger-rotations/rail/u01-charcoal-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/u01-charcoal-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/u01-charcoal.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal.mp4?v=1796066226", "/storefront/hanger-rotations/rail/w03-pink-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w03-pink-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w03-pink.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink.mp4?v=1796066226", "/storefront/hanger-rotations/rail/w05-heather-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w05-heather-gray-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w05-heather-gray.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray.mp4?v=1796066226", "/storefront/hanger-rotations/rail/w06-brown-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w06-brown-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w06-brown.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown.mp4?v=1796066227", "/storefront/hanger-rotations/rail/w07-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w07-black-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w07-black.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black.mp4?v=1796066210" };
  for (let e of ke) for (let a of e.variants) {
    a.image = Vr[a.image] || a.image, a.backImage && (a.backImage = Vr[a.backImage] || a.backImage);
    for (let t of a.photos) t.src = Vr[t.src] || t.src;
  }

  // shopify/runtime/jsx-runtime.ts
  var be = pe(ih());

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
  var c = (e, a, t) => (0, be.jsx)(e, nh(e, a), t), x = (e, a, t) => (0, be.jsxs)(e, nh(e, a), t);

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
      let l = ke.find((s) => s.id === t[1]), o = e.searchParams.get("department"), u = l?.audience === "Unisex" && ["men", "women", "unisex"].includes(o ?? "") ? o : l?.audience.toLowerCase();
      return l ? `/product/${u}/${l.id}` : "/";
    }
    return "/";
  }
  var Zr = (0, iu.createContext)({ path: "/", router: { push() {
  } } });
  function ch({ path: e, router: a, children: t }) {
    return /* @__PURE__ */ c(Zr.Provider, { value: { path: e, router: a }, children: t });
  }
  var ph = () => (0, iu.useContext)(Zr).path, Qr = () => (0, iu.useContext)(Zr).router;
  function W({ href: e, children: a, onClick: t, prefetch: l, scroll: o, replace: u, ...s }) {
    let f = Qr();
    return /* @__PURE__ */ c("a", { ...s, href: Yr(e), "data-store-route": e, onClick: (i) => {
      t?.(i), !(i.defaultPrevented || i.button !== 0 || i.metaKey || i.ctrlKey || i.shiftKey || i.altKey || s.target === "_blank" || !e.startsWith("/") || e.startsWith("//")) && /^\/(?:$|#|men(?:\/|$)|women(?:\/|$)|unisex(?:\/|$)|product\/)/.test(e) && (i.preventDefault(), f.push(e, { scroll: o }));
    }, children: a });
  }

  // src/components/storefront/useProductTransitions.ts
  var ed = pe(de());

  // src/components/storefront/motion.ts
  var Jl = "cubic-bezier(.22,.8,.2,1)";
  function et() {
    return typeof window > "u" ? !1 : matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("reduced") || new URLSearchParams(location.search).get("motion") === "reduce";
  }
  var Dt = () => et() ? "instant" : "smooth";

  // src/components/storefront/useProductTransitions.ts
  var Se, Js = /* @__PURE__ */ new Map();
  var $s = et, Rt = 0.6, Lh = `inset(${Rt}% ${Rt}% ${Rt}% ${Rt}%)`, td = ".product-gallery img, .gallery img";
  function mh(e, a) {
    let t = e.split("/").filter(Boolean), l = a.split("/").filter(Boolean);
    return e !== a && ["men", "women"].includes(t[0]) && t[0] === l[0] && t.length <= 2 && l.length <= 2;
  }
  function $l(e) {
    let a = e.getBoundingClientRect(), l = (getComputedStyle(e).objectFit === "cover" ? Math.max : Math.min)(a.width / e.naturalWidth, a.height / e.naturalHeight), o = e.naturalWidth * l, u = e.naturalHeight * l;
    return { x: a.x + (a.width - o) / 2, y: a.y + (a.height - u) / 2, width: o, height: u };
  }
  function Jr() {
    let e = Array.from(document.querySelectorAll(td)), a = e[0] || null, t = 0;
    for (let l of e) {
      if (!l.naturalWidth) continue;
      let o = $l(l), u = Math.max(0, Math.min(innerHeight, o.y + o.height) - Math.max(0, o.y)) * Math.max(0, Math.min(innerWidth, o.x + o.width) - Math.max(0, o.x));
      u > t && (t = u, a = l);
    }
    return a;
  }
  function ad(e) {
    if (e.hasAttribute("data-rail-product")) {
      let l = e.closest(".clothing-rail"), o = l?.querySelector('.shoot-rail-item[aria-pressed="true"]');
      return o?.querySelector(".garment-rotation-poster") || o?.querySelector(".shoot-rail-face:not(.shoot-rail-back) img") || l?.querySelector('[data-rail-visible="true"] img') || null;
    }
    if (e.hasAttribute("data-quarterzip-product"))
      return e.closest(".qz-showcase")?.querySelector(".qz-worn") || null;
    let a = e.closest(".product-card")?.querySelector(".picture") || e, t = a.matches(":hover") ? a.querySelector("img.card-back") : null;
    return t?.complete && t.naturalWidth ? t : a.querySelector("img");
  }
  function $r(e, a) {
    let t = e.closest(".picture, .gallery, .rail-face, .product-photo")?.getBoundingClientRect();
    if (!t) return Lh;
    let l = Math.max(Rt, Math.max(0, t.top - a.y) / a.height * 100), o = Math.max(Rt, Math.max(0, a.x + a.width - t.right) / a.width * 100), u = Math.max(Rt, Math.max(0, a.y + a.height - t.bottom) / a.height * 100), s = Math.max(Rt, Math.max(0, t.left - a.x) / a.width * 100);
    return e.closest(".rail-face") && (e.style.clipPath === "inset(0px 50% 0px 0px)" && (o = Math.max(o, 50)), e.style.clipPath === "inset(0px 0px 0px 50%)" && (s = Math.max(s, 50))), `inset(${l}% ${o}% ${u}% ${s}%)`;
  }
  var hh = null, al;
  function cL(e, a) {
    Se?.cancel();
    let t = $l(e), l = document.createElement("img");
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
        g = !0, s.forEach((w) => w.cancel()), l.remove(), o.remove(), i?.remove(), f && (f.style.visibility = r), clearTimeout(m), Se?.cancel === n && (Se = void 0);
        for (let w of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(w, n);
      }
    }, m = window.setTimeout(n, 2500);
    for (let w of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(w, n, { passive: !0, once: !0 });
    Se = { href: a, cancel: n, arrive: async () => {
      if (L || g) return;
      if (L = !0, window.scrollTo({ top: 0, behavior: "instant" }), f = document.querySelector(td), !f) {
        n();
        return;
      }
      if (r = f.style.visibility, f.style.visibility = "hidden", await f.decode().catch(() => {
      }), g || !f.naturalWidth) {
        n();
        return;
      }
      let w = $l(f), C = Math.min(w.width / (t.width * 0.5), w.height / (t.height * 0.4)), k = w.x + w.width / 2 - t.width * 0.5 * C - t.x, p = w.y + w.height / 2 - t.height * 0.36 * C - t.y, d = `translate(${k}px,${p}px) scale(${C})`;
      s.push(l.animate([
        { transform: "none", clipPath: "inset(0% 0% 0% 0%)" },
        { transform: d, clipPath: "inset(16% 25% 44% 25%)" }
      ], { duration: 850, easing: "cubic-bezier(.4,0,.16,1)", fill: "forwards" })), s.push(l.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 590, duration: 140, fill: "forwards" })), i = document.createElement("img"), i.src = f.currentSrc, i.alt = "", i.dataset.productTransition = "incoming", Object.assign(i.style, { position: "fixed", left: `${w.x}px`, top: `${w.y}px`, width: `${w.width}px`, height: `${w.height}px`, objectFit: "contain", zIndex: "91", pointerEvents: "none" }), document.body.append(i), s.push(o.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 80, duration: 460, easing: "ease-in-out", fill: "forwards" }));
      let h = i.animate([{ clipPath: "inset(0 0 100% 0)", transform: "scale(.98)" }, { clipPath: "inset(0 0 0% 0)", transform: "scale(1)" }], { delay: 460, duration: 440, easing: Jl, fill: "both" });
      s.push(h), h.finished.then(n, n);
    } };
  }
  function pL() {
    Se?.cancel(), al = void 0;
  }
  function yh(e) {
    xh("/", e);
  }
  function xh(e, a) {
    if (pL(), $s()) {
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
      r || (r = !0, f.remove(), g.forEach((m) => m.cancel()), clearTimeout(n), Se?.cancel === L && (Se = void 0), window.removeEventListener("wheel", L), window.removeEventListener("touchstart", L));
    }, n = window.setTimeout(L, 1800);
    window.addEventListener("wheel", L, { passive: !0, once: !0 }), window.addEventListener("touchstart", L, { passive: !0, once: !0 }), Se = { href: e, cancel: L, arrive: () => {
      window.scrollTo({ top: 0, behavior: "instant" }), requestAnimationFrame(() => {
        if (r) return;
        let m = document.querySelector("#main .hero") || document.getElementById("main"), w = u === "curtain" ? 760 : u === "home" ? 700 : 540, C = Jl, k = u === "home" ? [{ transform: "scale(1.09)", opacity: 0.55 }, { transform: "none", opacity: 1 }] : u === "curtain" ? [{ transform: "translateY(65px) scale(.97)" }, { transform: "none" }] : u === "rise" ? [{ transform: "translateY(80px)", opacity: 0.4 }, { transform: "none", opacity: 1 }] : [{ transform: `translateX(${s * 70}px)`, opacity: 0.5 }, { transform: "none", opacity: 1 }], p = u === "curtain" ? [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }] : u === "home" ? [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.94) translateY(30px)" }] : u === "rise" ? [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-65px)" }] : [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-s * 100}px)` }];
        m && g.push(m.animate(k, { duration: w, easing: C }));
        let d = f.animate(p, { duration: w, easing: C, fill: "forwards" });
        g.push(d), d.finished.then(L, L);
      });
    } }, a();
  }
  function gh(e, a, t, l, o) {
    if (Se?.cancel(), !e.naturalWidth || $s()) return;
    let u = o || $l(e), s = o ? Lh : $r(e, u), f = document.createElement("img");
    f.src = e.currentSrc, f.alt = "", f.dataset.productTransition = l ? "return" : "image", f.setAttribute("aria-hidden", "true"), Object.assign(f.style, { position: "fixed", left: u.x + "px", top: u.y + "px", width: u.width + "px", height: u.height + "px", objectFit: "contain", clipPath: s, mixBlendMode: "multiply", zIndex: "90", pointerEvents: "none", transformOrigin: "top left", willChange: "transform,opacity,clip-path" });
    let i = document.createElement("div");
    i.dataset.productTransition = "veil", i.setAttribute("aria-hidden", "true"), Object.assign(i.style, { position: "fixed", inset: "0", background: "white", zIndex: "80", pointerEvents: "none" }), document.body.append(i, f), i.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 140, fill: "forwards" });
    let r = null, g = null, L = "", n = null, m = [], w = !1, C = !1, k = () => {
      if (!w) {
        w = !0, m.forEach((d) => d.cancel()), i.getAnimations().forEach((d) => d.cancel()), i.remove(), f.remove(), n?.remove(), g && (g.style.visibility = L), Se?.cancel === k && (Se = void 0), clearTimeout(p);
        for (let d of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(d, k);
      }
    }, p = window.setTimeout(k, 1800);
    for (let d of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(d, k, { passive: !0, once: !0 });
    Se = {
      href: a,
      cancel: k,
      arrive: async () => {
        if (C || w) return;
        C = !0;
        let d = Js.get(t);
        l ? d?.pathname === a && window.scrollTo({ top: d.scroll, behavior: "instant" }) : window.scrollTo({ top: 0, behavior: "instant" });
        let h = l ? Array.from(document.querySelectorAll("main a[href]")).find((y) => y.getAttribute("data-store-route") === t && (y.querySelector("img") || y.hasAttribute("data-rail-product"))) : null;
        r = l ? h ? ad(h) : null : document.querySelector(td), r && (g = r, L = g.style.visibility, g.style.visibility = "hidden", await r.decode().catch(() => {
        })), requestAnimationFrame(() => requestAnimationFrame(() => {
          if (w) return;
          let y = r?.naturalWidth ? $l(r) : null, A = y && y.y < innerHeight && y.y + y.height > 0;
          if (i.getAnimations().forEach((I) => I.cancel()), m.push(i.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: "ease-out", fill: "forwards" })), A && r && r.currentSrc !== f.src) {
            n = document.createElement("img"), n.src = r.currentSrc, n.alt = "", n.dataset.productTransition = "incoming", n.setAttribute("aria-hidden", "true"), Object.assign(n.style, { position: "fixed", left: y.x + "px", top: y.y + "px", width: y.width + "px", height: y.height + "px", objectFit: "contain", clipPath: $r(r, y), mixBlendMode: "multiply", zIndex: "91", pointerEvents: "none", willChange: "transform,opacity" }), document.body.append(n), m.push(f.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-8px) scale(.985)" }], { duration: 260, easing: "ease-out", fill: "forwards" }));
            let I = n.animate([{ opacity: 0, transform: "translateY(12px) scale(.985)" }, { opacity: 1, transform: "none" }], { delay: 90, duration: 450, easing: Jl, fill: "both" });
            m.push(I), I.finished.then(k, k);
            return;
          }
          let D = f.animate([
            { transform: "translate(0,0) scale(1)", opacity: 1, clipPath: s },
            A && r ? { transform: "translate(" + (y.x - u.x) + "px," + (y.y - u.y) + "px) scale(" + y.width / u.width + ")", opacity: 1, clipPath: $r(r, y) } : { transform: "translateY(24px) scale(.94)", opacity: 0 }
          ], { duration: l ? 620 : 580, easing: Jl, fill: "forwards" });
          m.push(D), D.finished.then(k, k);
        }));
      }
    };
  }
  function wh(e, a) {
    return (0, ed.useLayoutEffect)(() => {
      let t = hh ?? e, l = mh(t, e);
      if (hh = e, l && !$s() && document.querySelectorAll(".products .product-card").forEach((o, u) => {
        o.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], {
          duration: 380,
          delay: Math.min(u, 5) * 35,
          easing: Jl,
          fill: "backwards"
        });
      }), Se && e !== Se.href && Se.cancel(), !Se && al && !e.startsWith("/product/") && gh(al.image, e, al.path, !0, al.rect), Se) Se.arrive();
      else if (t.startsWith("/product/") && !e.startsWith("/product/")) {
        let o = Js.get(t);
        o?.pathname === e && window.scrollTo({ top: o.scroll, behavior: "instant" });
      } else t !== e && e.startsWith("/product/") && window.scrollTo({ top: 0, behavior: "instant" });
      if (!e.startsWith("/product/")) {
        al = void 0;
        return;
      }
    }, [e]), (0, ed.useLayoutEffect)(() => {
      if (!e.startsWith("/product/")) return;
      let t = () => {
        let s = Jr();
        s?.naturalWidth && (al = { path: e, image: s, rect: $l(s) });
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
      if (Se?.cancel(), !l || !l.hasAttribute("data-store-route")) return;
      let o = l.getAttribute("data-store-route") || l.getAttribute("href");
      if (/^\/(?:pages|policies|cart|account|collections|search)(?:\/|$|\?|#)/.test(l.dataset.storeRoute ?? o)) return;
      let u = new URL(o, location.origin).pathname;
      if (u === e || l.target === "_blank" || l.hasAttribute("download")) return;
      u.startsWith("/product/") && !e.startsWith("/product/") && Js.set(u, { pathname: e, scroll: window.scrollY });
      let s = e.startsWith("/product/") && !u.startsWith("/product/");
      if ($s()) {
        (s && Js.get(e)?.pathname === u || u.startsWith("/product/")) && (t.preventDefault(), a.push(o, { scroll: !1 }));
        return;
      }
      if (l.hasAttribute("data-quarterzip-product")) {
        let i = ad(l);
        if (i?.naturalWidth) {
          t.preventDefault(), cL(i, u), a.push(o, { scroll: !1 });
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

  // src/components/storefront/HolidayBanner.tsx
  var ef = pe(de());
  var mL = 14, bh = "wo1-holiday-banner-dismissed";
  function hL(e) {
    let a = new Date(e, 11, 25 - mL);
    return a.setHours(23, 59, 59, 999), a;
  }
  function Sh() {
    let [e, a] = (0, ef.useState)(null);
    if ((0, ef.useEffect)(() => {
      let u = /* @__PURE__ */ new Date(), s = hL(u.getFullYear()), f = !1;
      try {
        f = localStorage.getItem(bh) === String(u.getFullYear());
      } catch {
      }
      if (f || u.getMonth() < 10 || u > s) return;
      let i = new Date(u.getFullYear(), u.getMonth(), u.getDate()), r = Math.round((new Date(s.getFullYear(), s.getMonth(), s.getDate()).getTime() - i.getTime()) / 864e5);
      a({ cutoff: s, daysLeft: r });
    }, []), !e) return null;
    let t = e.cutoff.toLocaleDateString("en-CA", { weekday: "short", month: "short", day: "numeric" }), l = e.daysLeft === 0 ? "Last day" : e.daysLeft === 1 ? "1 day left" : `${e.daysLeft} days left`;
    return /* @__PURE__ */ x("aside", { className: "holiday-banner", "aria-label": "Holiday shipping", children: [
      /* @__PURE__ */ x("p", { children: [
        "Order by ",
        /* @__PURE__ */ c("strong", { children: t }),
        " to get it before Christmas",
        /* @__PURE__ */ x("span", { className: "holiday-banner-left", children: [
          /* @__PURE__ */ c("span", { "aria-hidden": "true", children: " \xB7 " }),
          l
        ] })
      ] }),
      /* @__PURE__ */ c("button", { type: "button", "aria-label": "Dismiss holiday shipping notice", onClick: () => {
        try {
          localStorage.setItem(bh, String(e.cutoff.getFullYear()));
        } catch {
        }
        a(null);
      }, children: "\xD7" })
    ] });
  }

  // src/components/storefront/MobileMenu.tsx
  var af = pe(de());
  function Ch({ open: e, close: a, groups: t }) {
    let l = (0, af.useRef)(null);
    return (0, af.useEffect)(() => {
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
        /* @__PURE__ */ c("span", { children: "WON OF ONE" }),
        /* @__PURE__ */ x("button", { onClick: a, "aria-label": "Close menu", autoFocus: !0, children: [
          "Close ",
          /* @__PURE__ */ c("span", { "aria-hidden": "true", children: "\xD7" })
        ] })
      ] }),
      /* @__PURE__ */ c("nav", { "aria-label": "Mobile shop departments", className: "drawer-departments", children: t.map((o) => /* @__PURE__ */ x("details", { name: "shop-department", children: [
        /* @__PURE__ */ x("summary", { children: [
          o.label,
          /* @__PURE__ */ c("span", { "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ x("div", { className: "drawer-links", children: [
          /* @__PURE__ */ x(W, { href: o.href, onClick: a, children: [
            "Shop all ",
            o.label.toLowerCase(),
            " "
          ] }),
          o.links.map((u) => /* @__PURE__ */ c(W, { href: u.href, onClick: a, children: u.label }, u.href))
        ] })
      ] }, o.label)) }),
      /* @__PURE__ */ x("div", { className: "drawer-bottom", children: [
        /* @__PURE__ */ c(W, { href: "/#top", onClick: a, children: "Home" }),
        /* @__PURE__ */ c("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "Instagram" })
      ] })
    ] });
  }

  // src/components/storefront/InstagramFeed.tsx
  var Oa = pe(de());

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  var tf = pe(de(), 1);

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
  var du = pe(de(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
  var ru = (...e) => e.filter((a, t, l) => !!a && a.trim() !== "" && l.indexOf(a) === t).join(" ").trim();

  // node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
  var Ot = {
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
    let t = a.attributeNames ?? {}, l = (n) => t[n] ?? n, o = e.size ?? e.width ?? Ot.width, u = e.size ?? e.height ?? Ot.height, s = e.aliases?.filter((n) => typeof n == "string" && n.trim() !== "").map((n) => `lucide-${n}`) ?? [], f = [...e.name ? [`lucide-${e.name}`] : [], ...s], i = a.className?.split(" ").filter(Boolean) ?? [], r = a.includeDefaultClasses === !1 ? ru(...i) : ru("lucide", ...f, ...i), g = a.absoluteStrokeWidth ? Number(a.strokeWidth ?? Ot["stroke-width"]) * Number(e.size ?? e.width ?? Ot.width) / Number(a.size ?? a.width ?? Ot.width) : a.strokeWidth ?? Ot["stroke-width"];
    return [
      "svg",
      {
        ...Object.entries(Ot).reduce((n, [m, w]) => (n[l(m)] = w, n), {}),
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
        let [m, w, C] = n, k = a.nonScalingStroke ? { [l("vector-effect")]: "non-scaling-stroke", ...w } : w;
        return C ? [m, k, C] : [m, k];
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
  var eo = pe(de(), 1);
  var gL = (0, eo.createContext)({});
  var Dh = () => (0, eo.useContext)(gL);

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
        size: m = 24,
        strokeWidth: w = 2,
        absoluteStrokeWidth: C = !1,
        nonScalingStroke: k = !1,
        color: p = "currentColor",
        className: d = ""
      } = Dh() ?? {}, h = !!i || Bh(L), [y, A, D = []] = Th(g, {
        color: e ?? p,
        width: t ?? a ?? m,
        height: l ?? a ?? m,
        strokeWidth: o ?? w,
        absoluteStrokeWidth: u ?? C,
        nonScalingStroke: s ?? k,
        className: ru(d, f),
        hasA11yProp: h,
        attributes: L
      });
      return (0, du.createElement)(
        y,
        {
          ref: n,
          ...A
        },
        [
          ...D.map(([I, M]) => (0, du.createElement)(I, M)),
          ...Array.isArray(i) ? i : [i]
        ]
      );
    }
  );

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  function ao(e, a = [], t = []) {
    let l = typeof e == "string" ? Ih(e, a, t) : e, o = (0, tf.forwardRef)(
      ({ className: u, ...s }, f) => (0, tf.createElement)(Rh, {
        ref: f,
        icon: l,
        className: u,
        ...s
      })
    );
    return l.name && (o.displayName = Ah(l.name)), o;
  }

  // node_modules/lucide-react/dist/esm/icons/pause.mjs
  var Oh = {
    name: "pause",
    size: 24,
    node: [
      ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
      ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
    ]
  };
  Oh.node;
  var nu = ao(Oh);

  // node_modules/lucide-react/dist/esm/icons/play.mjs
  var Eh = {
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
  Eh.node;
  var cu = ao(Eh);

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
  var pu = ao(Hh);

  // src/components/storefront/instagram.json
  var to = [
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
    let e = (0, Oa.useRef)(null), a = (0, Oa.useRef)(null), t = (0, Oa.useRef)(!1), l = (0, Oa.useRef)(!1), o = (0, Oa.useRef)(!1), [u, s] = (0, Oa.useState)(!1), f = (i) => {
      let r = e.current;
      if (!r) return;
      let g = (r.firstElementChild?.getBoundingClientRect().width || 280) + 6, L = r.scrollWidth - r.clientWidth, n = i > 0 && r.scrollLeft >= L - 3 ? 0 : i < 0 && r.scrollLeft <= 3 ? L : Math.min(L, Math.max(0, r.scrollLeft + i * g));
      r.scrollTo({ left: n, behavior: Dt() });
    };
    return (0, Oa.useEffect)(() => {
      let i = new IntersectionObserver(([p]) => {
        o.current = p.isIntersecting;
      }, { threshold: 0.25 });
      a.current && i.observe(a.current);
      let r = e.current;
      if (!r) {
        i.disconnect();
        return;
      }
      let g = 0, L = r.scrollLeft, n = 0, m = 0, w = () => {
        let p = r.children[0];
        g = r.children[to.length].offsetLeft - p.offsetLeft, L = r.scrollLeft;
      }, C = new ResizeObserver(w);
      C.observe(r), w();
      let k = (p) => {
        let d = n ? Math.min(p - n, 64) : 0;
        n = p, !u && o.current && !t.current && !l.current && !document.hidden && !et() && g > 0 ? (L = (L + d * 0.025) % g, r.scrollLeft = L) : L = r.scrollLeft, m = requestAnimationFrame(k);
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
        /* @__PURE__ */ c("h2", { id: "instagram-title", children: /* @__PURE__ */ c("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "@wo1_padel " }) }),
        /* @__PURE__ */ x("div", { className: "instagram-actions", children: [
          /* @__PURE__ */ c("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "Follow on Instagram" }),
          /* @__PURE__ */ x("div", { className: "instagram-arrows", children: [
            /* @__PURE__ */ c("button", { className: "round-control instagram-pause", "aria-label": u ? "Play Instagram carousel" : "Pause Instagram carousel", onClick: () => s((i) => !i), children: u ? /* @__PURE__ */ c(cu, { "aria-hidden": "true", size: 14, strokeWidth: 1.75 }) : /* @__PURE__ */ c(nu, { "aria-hidden": "true", size: 14, strokeWidth: 1.75 }) }),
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
      }, children: [...to, ...to].map((i, r) => /* @__PURE__ */ x("a", { "aria-hidden": r >= to.length ? !0 : void 0, tabIndex: r >= to.length ? -1 : void 0, href: i.href, target: "_blank", rel: "noopener noreferrer", className: "instagram-post", "aria-label": `${i.alt}, view on Instagram`, children: [
        /* @__PURE__ */ c("img", { src: i.image, alt: i.alt, width: 640, height: 800, loading: "lazy", decoding: "async" }),
        /* @__PURE__ */ c("span", { className: "instagram-open", "aria-hidden": "true", children: "View on Instagram" })
      ] }, i.href + r)) })
    ] });
  }

  // src/components/storefront/PurchaseOptions.tsx
  var tl = pe(de());

  // src/components/storefront/SizeGuide.tsx
  var Ae = pe(de());

  // src/components/storefront/size-guides.ts
  var mu = {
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
  mu.w04 = mu.w03;
  var zh = (e, a) => a === "in" ? e * 2.54 : e, od = (e, a) => a === "in" ? e / 2.54 : e;
  function qh(e, a, t) {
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
  var Ph = (e) => !!mu[e], yL = {
    Chest: "Straight across, just below the armholes.",
    Bust: "Straight across the fullest part of the top.",
    Underbust: "Straight across the band below the bust.",
    Waist: "Across the waistband, without stretching it.",
    Hip: "Straight across the widest part of the hips.",
    Length: "From the highest shoulder point to the hem.",
    Shoulder: "Across the back, seam to seam.",
    "Sleeve length": "From the shoulder seam to the cuff."
  }, xL = [
    { value: "closer", label: "Closer" },
    { value: "same", label: "As is" },
    { value: "roomier", label: "Roomier" }
  ], wL = {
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
  function Nh({ shape: e, values: a, keys: t, active: l }) {
    let o = wL[e];
    return /* @__PURE__ */ c("svg", { className: "fit-diagram", viewBox: "44 18 226 190", "aria-hidden": "true", children: /* @__PURE__ */ x("g", { transform: "translate(30 24)", children: [
      /* @__PURE__ */ c("path", { className: "garment", d: o.garment }),
      /* @__PURE__ */ c("path", { className: "seam", d: o.seams }),
      t.map((u) => {
        let s = o.lines[u];
        if (!s) return null;
        let [f, i] = s.label;
        return /* @__PURE__ */ x("g", { className: `fit-line${l === u ? " is-active" : ""}`, children: [
          /* @__PURE__ */ c("line", { x1: s.from[0], y1: s.from[1], x2: s.to[0], y2: s.to[1] }),
          /* @__PURE__ */ c("circle", { cx: s.from[0], cy: s.from[1], r: "2" }),
          /* @__PURE__ */ c("circle", { cx: s.to[0], cy: s.to[1], r: "2" }),
          /* @__PURE__ */ x("text", { x: f, y: i, textAnchor: "middle", transform: s.rotate ? `rotate(${s.rotate} ${f} ${i})` : void 0, children: [
            u === "Sleeve length" ? "Sleeve" : u,
            " ",
            /* @__PURE__ */ c("tspan", { className: "val", children: a[u] || "\u2013" })
          ] })
        ] }, u);
      })
    ] }) });
  }
  function Fh({ styleId: e, productName: a, availableSizes: t, selectedSize: l, view: o, onView: u, onClose: s, onSelect: f }) {
    let i = mu[e], r = (0, Ae.useId)(), g = (0, Ae.useRef)(null), L = (0, Ae.useRef)(null), n = o !== null, [m, w] = (0, Ae.useState)("cm"), [C, k] = (0, Ae.useState)({}), [p, d] = (0, Ae.useState)({}), [h, y] = (0, Ae.useState)("same"), [A, D] = (0, Ae.useState)(!1), [I, M] = (0, Ae.useState)(), [T, R] = (0, Ae.useState)(), J = `wo1-fit-v1-${e}`;
    (0, Ae.useEffect)(() => {
      try {
        let v = JSON.parse(localStorage.getItem(J) || "null");
        v && typeof v.measurements == "object" && v.measurements !== null && Object.values(v.measurements).every((ae) => typeof ae == "number" && Number.isFinite(ae) && ae > 0 && ae < 300) && ["closer", "same", "roomier"].includes(v.fit) && (k(v.measurements), d(Object.fromEntries(Object.entries(v.measurements).map(([ae, Fe]) => [ae, String(Fe)]))), y(v.fit), D(!0));
      } catch {
      }
    }, [J]), (0, Ae.useEffect)(() => {
      let v = g.current;
      if (!v || !n) return;
      v.showModal(), L.current?.focus({ preventScroll: !0 });
      let ae = document.body.style.overflow;
      return document.body.style.overflow = "hidden", () => {
        document.body.style.overflow = ae, v.close();
      };
    }, [n]);
    let G = i ? qh(i, C, h) : null, je = i ? i.compare.every((v) => Number.isFinite(C[v])) : !1;
    if ((0, Ae.useEffect)(() => {
      !n || !i || R((v) => v && i.sizes.includes(v) ? v : l && i.sizes.includes(l) ? l : G?.size ?? (i.sizes.includes("M") ? "M" : i.sizes[Math.floor((i.sizes.length - 1) / 2)]));
    }, [n]), (0, Ae.useEffect)(() => {
      if (A)
        try {
          localStorage.setItem(J, JSON.stringify({ measurements: C, fit: h }));
        } catch {
        }
    }, [A, C, h, J]), !i) return null;
    let va = T && i.sizes.includes(T) ? T : i.sizes[0], tt = i.sizes.indexOf(va), b = Object.keys(i.measurements), B = (v) => String(Number(od(v, m).toFixed(1))), _ = (v) => t.some((ae) => ae.toUpperCase() === v.toUpperCase()), U = m === "cm" ? "centimetres" : "inches", j = i.shape === "bottom" ? "pair of shorts or trousers" : "top", ye = (v) => v === "Length" && i.shape === "bottom" ? "From the top of the waistband to the hem, not the inseam." : yL[v], P = (v) => {
      v !== m && (d(Object.fromEntries(Object.entries(C).map(([ae, Fe]) => [ae, Fe === void 0 ? "" : String(Number(od(Fe, v).toFixed(1)))]))), w(v));
    }, Me = () => {
      try {
        localStorage.removeItem(J);
      } catch {
      }
    }, La = o === "chart" ? va : G?.size, oo = t.length ? La ? _(La) ? { label: `Select size ${La}`, action: () => {
      f(La), s();
    } } : { label: `${La} isn\u2019t available in this colour` } : { label: je ? "No close match" : "Enter your measurements" } : { label: "Done", action: s };
    return /* @__PURE__ */ x("dialog", { ref: g, className: "fit-drawer", "aria-labelledby": `${r}-title`, onCancel: (v) => {
      v.preventDefault(), s();
    }, onClick: (v) => {
      if (v.target !== v.currentTarget) return;
      let ae = v.currentTarget.getBoundingClientRect();
      (v.clientX < ae.left || v.clientX > ae.right || v.clientY < ae.top || v.clientY > ae.bottom) && s();
    }, children: [
      /* @__PURE__ */ x("header", { className: "fit-head", children: [
        /* @__PURE__ */ x("div", { children: [
          /* @__PURE__ */ c("p", { className: "fit-kicker", children: "The fit guide" }),
          /* @__PURE__ */ c("h2", { id: `${r}-title`, ref: L, tabIndex: -1, children: a.replace(/^won of one\s+/i, "") })
        ] }),
        /* @__PURE__ */ c("button", { type: "button", className: "fit-close", "aria-label": "Close fit guide", onClick: s, children: /* @__PURE__ */ c(pu, { size: 18, strokeWidth: 1.6 }) })
      ] }),
      /* @__PURE__ */ x("div", { className: "fit-bar", children: [
        /* @__PURE__ */ c("div", { className: "fit-tabs", role: "tablist", "aria-label": "Fit guide", children: ["chart", "finder"].map((v) => /* @__PURE__ */ c("button", { type: "button", role: "tab", id: `${r}-${v}`, "aria-selected": o === v, "aria-controls": `${r}-panel`, onClick: () => u(v), children: v === "chart" ? "Size chart" : "Find my size" }, v)) }),
        /* @__PURE__ */ c("div", { className: "fit-units", role: "group", "aria-label": "Units", children: ["cm", "in"].map((v) => /* @__PURE__ */ c("button", { type: "button", "aria-pressed": m === v, onClick: () => P(v), children: v }, v)) })
      ] }),
      /* @__PURE__ */ c("div", { className: "fit-scroll", id: `${r}-panel`, role: "tabpanel", "aria-labelledby": `${r}-${o ?? "chart"}`, children: o === "finder" ? /* @__PURE__ */ x(be.Fragment, { children: [
        /* @__PURE__ */ x("p", { className: "fit-intro", children: [
          "Measure a ",
          j,
          " you already love wearing. Lay it flat and keep the tape straight, without stretching."
        ] }),
        /* @__PURE__ */ x("figure", { className: "fit-figure", children: [
          /* @__PURE__ */ c(Nh, { shape: i.shape, keys: i.compare, active: I, values: Object.fromEntries(i.compare.map((v) => [v, p[v] ?? ""])) }),
          /* @__PURE__ */ x("figcaption", { children: [
            /* @__PURE__ */ c("span", { children: "Your garment, laid flat" }),
            /* @__PURE__ */ c("span", { children: m })
          ] })
        ] }),
        /* @__PURE__ */ c("div", { className: "fit-fields", children: i.compare.map((v) => /* @__PURE__ */ x("label", { className: "fit-field", htmlFor: `${r}-${v}`, children: [
          /* @__PURE__ */ c("span", { children: v }),
          /* @__PURE__ */ x("span", { className: "fit-input", children: [
            /* @__PURE__ */ c(
              "input",
              {
                id: `${r}-${v}`,
                type: "number",
                inputMode: "decimal",
                min: "0.1",
                max: m === "cm" ? 300 : 118,
                step: "any",
                placeholder: "0",
                "aria-describedby": `${r}-${v}-help`,
                value: p[v] ?? "",
                onFocus: () => M(v),
                onBlur: () => M(void 0),
                onChange: (ae) => {
                  let Fe = ae.target.value, Lu = Number(Fe);
                  d((ul) => ({ ...ul, [v]: Fe })), k((ul) => ({ ...ul, [v]: Fe === "" || !(Lu > 0) ? void 0 : zh(Lu, m) }));
                }
              }
            ),
            /* @__PURE__ */ c("span", { children: m })
          ] }),
          /* @__PURE__ */ c("small", { id: `${r}-${v}-help`, children: ye(v) })
        ] }, v)) }),
        /* @__PURE__ */ x("fieldset", { className: "fit-pref", children: [
          /* @__PURE__ */ c("legend", { children: "How do you want it to fit, compared with yours?" }),
          /* @__PURE__ */ c("div", { className: "fit-segment", children: xL.map((v) => /* @__PURE__ */ c("button", { type: "button", "aria-pressed": h === v.value, onClick: () => y(v.value), children: v.label }, v.value)) })
        ] }),
        /* @__PURE__ */ c("div", { className: "fit-result", "aria-live": "polite", children: je ? G ? /* @__PURE__ */ x(be.Fragment, { children: [
          /* @__PURE__ */ x("div", { className: "fit-result-head", children: [
            /* @__PURE__ */ c("span", { className: "fit-result-size", children: G.size }),
            /* @__PURE__ */ x("p", { children: [
              G.between ? "You\u2019re between sizes." : "Your best match.",
              /* @__PURE__ */ c("small", { children: G.between ? `Compare ${G.size} with the size next to it in the chart.` : h === "same" ? "Closest to the garment you measured." : `${G.baseline} is closest; we went one size ${h === "closer" ? "down" : "up"}.` })
            ] })
          ] }),
          /* @__PURE__ */ c("dl", { className: "fit-compare", children: i.compare.map((v) => {
            let ae = i.measurements[v][G.index] - C[v], Fe = v === "Length" || v === "Sleeve length", Lu = ae > 0 ? Fe ? "longer" : "wider" : Fe ? "shorter" : "narrower", ul = B(Math.abs(ae)), s1 = m === "cm" ? "cm" : ul === "1" ? "inch" : "inches";
            return /* @__PURE__ */ x("div", { children: [
              /* @__PURE__ */ c("dt", { children: v }),
              /* @__PURE__ */ c("dd", { children: Math.abs(ae) < 0.5 ? "Same" : `${ul} ${s1} ${Lu}` })
            ] }, v);
          }) })
        ] }) : /* @__PURE__ */ x("p", { className: "fit-empty", children: [
          "Those measurements don\u2019t sit close to any size in this style. Check them against the ",
          /* @__PURE__ */ c("button", { type: "button", className: "fit-inline", onClick: () => u("chart"), children: "size chart" }),
          "."
        ] }) : /* @__PURE__ */ x("p", { className: "fit-empty", children: [
          "Add ",
          i.compare.length === 2 ? "both" : `all ${i.compare.length}`,
          " measurements and your size appears here."
        ] }) }),
        /* @__PURE__ */ x("label", { className: "fit-remember", children: [
          /* @__PURE__ */ c("input", { type: "checkbox", checked: A, onChange: (v) => {
            D(v.target.checked), v.target.checked || Me();
          } }),
          /* @__PURE__ */ c("span", { children: "Remember these measurements on this device" })
        ] })
      ] }) : /* @__PURE__ */ x(be.Fragment, { children: [
        /* @__PURE__ */ c("div", { className: "fit-sizes", role: "group", "aria-label": "Show measurements for size", children: i.sizes.map((v) => /* @__PURE__ */ x("button", { type: "button", "aria-pressed": v === va, "data-match": v === G?.size, onClick: () => R(v), children: [
          v,
          v === G?.size && /* @__PURE__ */ c("span", { className: "fit-sr-only", children: " (your match)" })
        ] }, v)) }),
        /* @__PURE__ */ x("figure", { className: "fit-figure", children: [
          /* @__PURE__ */ c(Nh, { shape: i.shape, keys: b, values: Object.fromEntries(b.map((v) => [v, B(i.measurements[v][tt])])) }),
          /* @__PURE__ */ x("figcaption", { children: [
            /* @__PURE__ */ x("span", { children: [
              "Size ",
              va,
              ", measured flat"
            ] }),
            /* @__PURE__ */ c("span", { children: m })
          ] })
        ] }),
        /* @__PURE__ */ c("div", { className: "fit-table-wrap", tabIndex: 0, role: "region", "aria-label": "All sizes. Scroll sideways for every measurement.", children: /* @__PURE__ */ x("table", { className: "fit-table", children: [
          /* @__PURE__ */ x("caption", { className: "fit-sr-only", children: [
            a,
            " garment measurements in ",
            U
          ] }),
          /* @__PURE__ */ c("thead", { children: /* @__PURE__ */ x("tr", { children: [
            /* @__PURE__ */ c("th", { scope: "col", children: "Size" }),
            b.map((v) => /* @__PURE__ */ c("th", { scope: "col", children: v }, v))
          ] }) }),
          /* @__PURE__ */ c("tbody", { children: i.sizes.map((v, ae) => /* @__PURE__ */ x("tr", { className: v === va ? "is-chosen" : void 0, onClick: () => R(v), children: [
            /* @__PURE__ */ x("th", { scope: "row", children: [
              v,
              v === G?.size && /* @__PURE__ */ c("i", { className: "fit-match-dot", title: "Your match" })
            ] }),
            b.map((Fe) => /* @__PURE__ */ c("td", { children: B(i.measurements[Fe][ae]) }, Fe))
          ] }, v)) })
        ] }) }),
        /* @__PURE__ */ x("p", { className: "fit-note", children: [
          "Garment measurements, taken flat in ",
          U,
          ". Each piece can vary by 1\u20133 cm. Size labels are specific to this style."
        ] }),
        /* @__PURE__ */ x("details", { className: "fit-howto", children: [
          /* @__PURE__ */ c("summary", { children: "How we measure" }),
          /* @__PURE__ */ c("dl", { children: b.map((v) => /* @__PURE__ */ x("div", { children: [
            /* @__PURE__ */ c("dt", { children: v }),
            /* @__PURE__ */ c("dd", { children: ye(v) })
          ] }, v)) })
        ] }),
        /* @__PURE__ */ x("button", { type: "button", className: "fit-finder-cta", onClick: () => u("finder"), children: [
          /* @__PURE__ */ c("span", { children: "Not sure which size?" }),
          /* @__PURE__ */ x("span", { children: [
            "Compare with a ",
            j,
            " you own \u2192"
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ c("footer", { className: "fit-foot", children: /* @__PURE__ */ c("button", { type: "button", className: "fit-cta", disabled: !oo.action, onClick: oo.action, children: oo.label }) })
    ] });
  }

  // src/components/storefront/PurchaseOptions.tsx
  function Gh({ options: e, styleId: a, productName: t }) {
    let [l, o] = (0, tl.useState)(""), [u, s] = (0, tl.useState)("idle"), [f, i] = (0, tl.useState)(""), [r, g] = (0, tl.useState)(null), L = (0, tl.useRef)(!1), n = e.find((k) => k.href === l), m = Ph(a);
    async function w(k) {
      if (k.preventDefault(), !(!n?.variantId || L.current)) {
        L.current = !0, s("adding"), i("");
        try {
          let p = await fetch("/cart/add.js", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ items: [{ id: n.variantId, quantity: 1 }] })
          }), d = await p.json();
          if (!p.ok) throw new Error(d.description || "This size couldn't be added. Please try again.");
          s("added"), window.dispatchEvent(new Event("wo1:cart-updated"));
        } catch (p) {
          i(p instanceof Error ? p.message : "Couldn't add this item. Please try again."), s("error");
        } finally {
          L.current = !1;
        }
      }
    }
    let C = m && /* @__PURE__ */ c("button", { type: "button", className: "size-guide-link", "aria-haspopup": "dialog", onClick: () => g("chart"), children: "Size guide" });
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
            /* @__PURE__ */ c("div", { className: "size-options", children: e.map((k) => /* @__PURE__ */ c("button", { type: "button", "aria-pressed": k.href === l, onClick: () => {
              o(k.href), s("idle");
            }, children: k.size }, k.href)) })
          ] }),
          C
        ] }),
        m && /* @__PURE__ */ x("button", { type: "button", className: "fit-finder-link", "aria-haspopup": "dialog", onClick: () => g("finder"), children: [
          "Not sure? ",
          /* @__PURE__ */ c("span", { children: "Find your size" })
        ] }),
        n?.variantId ? /* @__PURE__ */ x("form", { action: "/cart/add", method: "post", onSubmit: w, children: [
          /* @__PURE__ */ c("input", { type: "hidden", name: "id", value: n.variantId }),
          /* @__PURE__ */ c("input", { type: "hidden", name: "quantity", value: "1" }),
          /* @__PURE__ */ c("button", { className: "buy-link", type: "submit", disabled: u === "adding", children: u === "adding" ? "Adding\u2026" : "Add to cart" })
        ] }) : n ? /* @__PURE__ */ c("a", { className: "buy-link", href: n.href, children: "Buy now" }) : /* @__PURE__ */ c("button", { className: "buy-link", type: "button", disabled: !0, children: "Select a size" }),
        /* @__PURE__ */ x("div", { "aria-live": "polite", children: [
          u === "added" && /* @__PURE__ */ x("p", { children: [
            "Added to cart. ",
            /* @__PURE__ */ c("a", { className: "cart-view", href: "/cart", children: "View cart" })
          ] }),
          u === "error" && /* @__PURE__ */ c("p", { role: "alert", children: f })
        ] })
      ] }) : /* @__PURE__ */ x("div", { className: "launch-purchase", children: [
        /* @__PURE__ */ c("p", { className: "launch-status", children: "Coming soon" }),
        C
      ] }),
      m && /* @__PURE__ */ c(
        Fh,
        {
          styleId: a,
          productName: t,
          availableSizes: e.map((k) => k.size),
          selectedSize: n?.size,
          view: r,
          onView: g,
          onClose: () => g(null),
          onSelect: (k) => {
            let p = e.find((d) => d.size.toUpperCase() === k.toUpperCase());
            p && (o(p.href), s("idle"));
          }
        }
      )
    ] });
  }

  // src/components/storefront/CartLink.tsx
  var hu = pe(de());
  function _h() {
    let [e, a] = (0, hu.useState)(0), [t, l] = (0, hu.useState)(!1);
    return (0, hu.useEffect)(() => {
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
  var at = pe(de());
  var ud = 0;
  function Xh({ children: e, title: a, summary: t, count: l }) {
    let o = (0, at.useRef)(null), u = (0, at.useRef)(null), [s, f] = (0, at.useState)({ first: 1, last: 1, start: !0, end: !1 });
    (0, at.useLayoutEffect)(() => {
      let r = o.current;
      r && ud && (r.scrollLeft = ud);
    }, []), (0, at.useEffect)(() => {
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
          u.current?.style.setProperty("--rail-progress", String(k > 0 ? r.scrollLeft / k : 1)), u.current?.style.setProperty("--rail-window", String(Math.min(1, r.clientWidth / r.scrollWidth))), ud = r.scrollLeft, f((d) => d.first === p.first && d.last === p.last && d.start === p.start && d.end === p.end ? d : p);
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
      let L = Array.from(g.children), n = parseFloat(getComputedStyle(g).paddingLeft) || 0, m = Math.max(1, s.last - s.first + 1), w = r > 0 ? Math.min(L.length - 1, s.last) : Math.max(0, s.first - 1 - m), C = L[w];
      C && g.scrollTo({ left: C.offsetLeft - n, behavior: Dt() });
    }
    return /* @__PURE__ */ x("section", { ref: u, className: "launch-rail", "aria-labelledby": "launch-rail-title", "data-start": s.start, "data-end": s.end, children: [
      /* @__PURE__ */ x("div", { className: "rail-heading", children: [
        /* @__PURE__ */ x("div", { children: [
          /* @__PURE__ */ c("h2", { id: "launch-rail-title", children: a }),
          /* @__PURE__ */ c("p", { className: "rail-summary", children: t })
        ] }),
        /* @__PURE__ */ x("div", { className: "launch-rail-controls", children: [
          /* @__PURE__ */ x("span", { className: "rail-count", "aria-hidden": "true", children: [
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
  var Sa = pe(de());

  // src/components/storefront/rail-selection.ts
  var bL = [
    "M01-WHITE",
    "W05-HEATHER-GRAY",
    "W03-PINK",
    "M05-BEIGE",
    "M01-NAVY-BLUE",
    "W06-BROWN",
    "W07-BLACK",
    "U01-CHARCOAL"
  ], ll = bL.map((e) => {
    let a = ke.find((f) => f.variants.some((i) => i.sku === e));
    if (!a) throw new Error(`Rail product missing: ${e}`);
    let t = a.variants.findIndex((f) => f.sku === e), l = a.variants[t], o = l.photos.filter((f) => f.label.startsWith("Product") || f.label === "Front" || f.label === "Back"), u = o.find((f) => f.view !== "back" && !f.label.endsWith("back") && f.label !== "Back");
    if (!u) throw new Error(`Rail front image missing: ${e}`);
    let s = o.find((f) => f.view === "back" || f.label.endsWith("back") || f.label === "Back");
    return { product: a, variant: l, variantIndex: t, front: u, back: s, department: a.audience.toLowerCase() };
  });

  // src/components/storefront/StorePreferences.tsx
  var lo = pe(de());
  var Vh = (0, lo.createContext)(null);
  function Wh({ children: e }) {
    let a = (0, lo.useState)({});
    return /* @__PURE__ */ c(Vh.Provider, { value: a, children: e });
  }
  function lf() {
    let e = (0, lo.useContext)(Vh);
    if (!e) throw new Error("StorePreferences provider is missing");
    return e;
  }

  // src/components/storefront/GarmentRotation.tsx
  var ba = pe(de());
  function Kh({ clip: e, view: a, moving: t }) {
    let l = (0, ba.useRef)(null), o = (0, ba.useRef)(null), [u, s] = (0, ba.useState)(!1), [f, i] = (0, ba.useState)(!1), [r, g] = (0, ba.useState)(!1), [L, n] = (0, ba.useState)(!0);
    (0, ba.useEffect)(() => {
      let C = matchMedia("(prefers-reduced-motion: reduce)"), k = () => n(et());
      k(), C.addEventListener("change", k);
      let p = new IntersectionObserver(([d]) => {
        s(d.isIntersecting);
      }, { rootMargin: "250px" });
      return l.current && p.observe(l.current), () => {
        C.removeEventListener("change", k), p.disconnect();
      };
    }, []), (0, ba.useEffect)(() => {
      let C = o.current;
      if (!C || !f || r || !u || L || !t) return;
      let k = C.currentTime, p = Math.min(e.times[a], Math.max(0, C.duration - 0.04)), d = 0, h = null, y = Math.max(350, Math.min(1100, Math.abs(p - k) * 400)), A = (D) => {
        if (document.hidden) {
          C.currentTime = p;
          return;
        }
        h ?? (h = D);
        let I = Math.min(1, (D - h) / y), M = 1 - Math.pow(1 - I, 3);
        (!C.seeking || I === 1) && (C.currentTime = k + (p - k) * M), I < 1 && (d = requestAnimationFrame(A));
      };
      return d = requestAnimationFrame(A), () => cancelAnimationFrame(d);
    }, [e, a, t, u, f, r, L]);
    let m = !L && t && !r, w = { "--garment-scale": e.scale ?? 1 };
    return /* @__PURE__ */ x("span", { className: "garment-rotation", ref: l, style: w, "data-ready": f && m, children: [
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
  var sd = {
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
  function SL({ bottoms: e = !1 }) {
    return /* @__PURE__ */ x("svg", { className: "shoot-hanger", viewBox: "0 0 280 74", fill: "none", "aria-hidden": "true", children: [
      /* @__PURE__ */ c("path", { d: "M140 28V17c0-5 10-5 10-11 0-7-13-7-13 0", stroke: "currentColor", strokeWidth: "1.8" }),
      e ? /* @__PURE__ */ x(be.Fragment, { children: [
        /* @__PURE__ */ c("path", { d: "M140 26v17", stroke: "currentColor", strokeWidth: "1.8" }),
        /* @__PURE__ */ c("rect", { x: "64", y: "40", width: "152", height: "8", rx: "3", fill: "#ab8c66", stroke: "#806748" }),
        /* @__PURE__ */ c("path", { d: "M76 44v18M204 44v18", stroke: "#62655e", strokeWidth: "9", strokeLinecap: "round" })
      ] }) : /* @__PURE__ */ x(be.Fragment, { children: [
        /* @__PURE__ */ c("path", { d: "m140 25-68 30c-5 3-3 7 2 7h132c5 0 7-4 2-7L140 25Z", fill: "#ab8c66", stroke: "#806748", strokeWidth: "1.4" }),
        /* @__PURE__ */ c("path", { d: "m86 54 54-24 54 24", stroke: "#d4bb99", strokeWidth: "2" })
      ] })
    ] });
  }
  var CL = [0, 22, 13, 7, 3];
  function vL(e) {
    return Math.sign(e) * (CL[Math.abs(e)] ?? 0);
  }
  function Yh() {
    let [e, a] = lf(), t = Math.min(Math.max(e.homeHangerRail ?? 0, 0), ll.length - 1), [l, o] = (0, Sa.useState)(!1), [u, s] = (0, Sa.useState)(!0), f = (0, Sa.useRef)(null), i = (0, Sa.useRef)(null), r = (0, Sa.useRef)([]), { product: g, variant: L, variantIndex: n, department: m, back: w } = ll[t], C = sd[L.sku], k = C ? C.backAvailable !== !1 : !!w, p = (0, Sa.useRef)(t), d = (0, Sa.useRef)(null);
    (0, Sa.useLayoutEffect)(() => {
      let y = r.current[p.current], A = f.current;
      if (!y || !A) return;
      let D = y.getBoundingClientRect(), I = A.getBoundingClientRect();
      A.scrollLeft += D.left - I.left - (I.width - D.width) / 2;
    }, []);
    function h(y, A = !1, D = !0) {
      let I = (y + ll.length) % ll.length;
      a((R) => ({ ...R, homeHangerRail: I })), o(!1);
      let M = r.current[I], T = f.current;
      if (M && T) {
        let R = M.getBoundingClientRect(), J = T.getBoundingClientRect();
        D && T.scrollTo({ left: T.scrollLeft + R.left - J.left - (J.width - R.width) / 2, behavior: Dt() }), A && M.focus({ preventScroll: !0 });
      }
    }
    return /* @__PURE__ */ x("section", { id: "on-the-rail", className: "clothing-rail shoot-rail", "aria-labelledby": "hanger-rail-title", "data-moving": u, children: [
      /* @__PURE__ */ x("div", { className: "rail-heading", children: [
        /* @__PURE__ */ x("div", { children: [
          /* @__PURE__ */ c("h2", { id: "hanger-rail-title", children: "On the rail" }),
          /* @__PURE__ */ c("p", { className: "rail-summary", children: "Court essentials. Everyday layers." })
        ] }),
        /* @__PURE__ */ x("nav", { "aria-label": "Shop collections", children: [
          /* @__PURE__ */ c(W, { href: "/men", children: "Men" }),
          /* @__PURE__ */ c(W, { href: "/women", children: "Women" })
        ] })
      ] }),
      /* @__PURE__ */ c("div", { className: "rail-viewport", ref: f, onPointerMove: (y) => {
        d.current = { x: y.clientX, y: y.clientY };
      }, onPointerLeave: () => {
        d.current = null;
      }, children: /* @__PURE__ */ x("div", { className: "shoot-rail-track", children: [
        /* @__PURE__ */ c("div", { className: "clothes-bar", "aria-hidden": "true" }),
        ll.map(({ product: y, variant: A, front: D, back: I }, M) => {
          let T = t === M, R = sd[A.sku], J = [D, ...I ? [I] : []];
          return /* @__PURE__ */ c(
            "button",
            {
              ref: (G) => {
                r.current[M] = G;
              },
              className: "shoot-rail-item",
              "data-video": !!R,
              "aria-label": T ? `Open ${y.name}, ${A.name}` : `${y.name}, ${A.name}`,
              "aria-pressed": T,
              tabIndex: T ? 0 : -1,
              onClick: () => {
                T ? i.current?.click() : h(M);
              },
              onPointerMove: (G) => {
                let je = d.current;
                G.pointerType !== "mouse" || T || je && je.x === G.clientX && je.y === G.clientY || h(M, !1, !1);
              },
              onKeyDown: (G) => {
                ["ArrowLeft", "ArrowRight", "Home", "End"].includes(G.key) && (G.preventDefault(), h(G.key === "Home" ? 0 : G.key === "End" ? ll.length - 1 : M + (G.key === "ArrowRight" ? 1 : -1), !0));
              },
              style: { "--hanger-angle": `${T ? l ? 180 : 0 : 38}deg`, "--sway-delay": `${M * -0.9}s`, "--rail-part": `${vL(M - t)}%` },
              children: R ? /* @__PURE__ */ c(Kh, { clip: R, view: T ? l ? "back" : "front" : "side", moving: u }) : /* @__PURE__ */ c("span", { className: "shoot-rail-sway", children: /* @__PURE__ */ x("span", { className: "shoot-rail-turn", children: [
                /* @__PURE__ */ c(SL, { bottoms: y.category === "Sweatpants" || y.category === "Leggings" }),
                J.map((G, je) => /* @__PURE__ */ c("span", { className: `shoot-rail-face${je ? " shoot-rail-back" : ""}`, children: /* @__PURE__ */ c("img", { src: G.src, alt: "", loading: "lazy", decoding: "async", draggable: !1 }) }, G.src))
              ] }) })
            },
            A.sku
          );
        })
      ] }) }),
      /* @__PURE__ */ x("div", { className: "rail-caption", children: [
        /* @__PURE__ */ c("button", { className: "rail-text-control", "aria-label": "Previous hanger", onClick: () => h(t - 1), children: "Previous" }),
        /* @__PURE__ */ x("div", { className: "rail-description", children: [
          /* @__PURE__ */ x("p", { "aria-live": "polite", children: [
            g.name,
            /* @__PURE__ */ x("span", { children: [
              L.name,
              " \xB7 ",
              g.category,
              k ? ` \xB7 ${l ? "Back" : "Front"}` : ""
            ] })
          ] }),
          /* @__PURE__ */ x("div", { className: "rail-actions", children: [
            k && /* @__PURE__ */ c("button", { onClick: () => o((y) => !y), "aria-pressed": l, children: l ? "Show front" : "Show back" }),
            /* @__PURE__ */ c(W, { ref: i, "data-rail-product": !0, href: `/product/${m}/${g.id}`, onClick: () => a((y) => ({ ...y, [g.id]: n })), children: "View product" })
          ] })
        ] }),
        /* @__PURE__ */ c("button", { className: "rail-text-control", "aria-label": "Next hanger", onClick: () => h(t + 1), children: "Next" })
      ] }),
      /* @__PURE__ */ c("button", { className: "rail-motion", "aria-label": u ? "Pause hanger movement" : "Resume hanger movement", "aria-pressed": !u, onClick: () => s((y) => !y), children: u ? "\u2161" : "\u25B7" })
    ] });
  }

  // src/components/storefront/HeroIntro.tsx
  var He = pe(de());
  var jh = "wo1-studio-hero-v1", IL = "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4", Zh = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", Qh = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112";
  function Jh() {
    let e = (0, He.useRef)(null), a = (0, He.useRef)(null), [t, l] = (0, He.useState)(!1), [o, u] = (0, He.useState)(!1), [s, f] = (0, He.useState)(!1), [i, r] = (0, He.useState)(!1), [g, L] = (0, He.useState)(!1), [n, m] = (0, He.useState)(!0), [w, C] = (0, He.useState)(!1), [k, p] = (0, He.useState)(!1), [d, h] = (0, He.useState)(!0), [y, A] = (0, He.useState)(!1);
    (0, He.useEffect)(() => {
      let I = matchMedia("(prefers-reduced-motion: reduce)"), M = !1;
      try {
        M = sessionStorage.getItem(jh) === "seen";
      } catch {
      }
      new URLSearchParams(location.search).get("intro") === "replay" && (M = !1), f(M), u(!M);
      let T = () => l(!et()), R = () => h(!document.hidden), J = () => A(!document.documentElement.hasAttribute("data-arrival"));
      T(), R(), J();
      let G = new Image();
      G.src = Qh, I.addEventListener("change", T), document.addEventListener("visibilitychange", R);
      let je = new MutationObserver(J);
      je.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-arrival"] });
      let va = new IntersectionObserver(([tt]) => p(tt.isIntersecting), { threshold: 0.15 });
      return e.current && va.observe(e.current), () => {
        I.removeEventListener("change", T), document.removeEventListener("visibilitychange", R), je.disconnect(), va.disconnect();
      };
    }, []), (0, He.useEffect)(() => {
      let I = a.current;
      if (!(!I || !g)) {
        if (t && n && k && d && y) {
          let M = !1;
          return I.play().catch(() => {
            M || m(!1);
          }), () => {
            M = !0, I.pause();
          };
        }
        I.pause();
      }
    }, [t, n, k, d, y, g]);
    function D() {
      f(!1), r(!1), L(!1), u(!0), m(!0);
    }
    return /* @__PURE__ */ x("div", { className: "hero-intro", ref: e, children: [
      /* @__PURE__ */ c("img", { className: "hero-intro-still", src: s ? Qh : Zh, alt: "", "aria-hidden": "true", fetchPriority: "high" }),
      o && t && !i && /* @__PURE__ */ c(
        "video",
        {
          ref: a,
          className: "hero-intro-video",
          src: IL,
          muted: !0,
          playsInline: !0,
          preload: "auto",
          poster: Zh,
          "aria-hidden": "true",
          tabIndex: -1,
          onCanPlay: () => L(!0),
          onPlaying: () => {
            C(!0);
            try {
              sessionStorage.setItem(jh, "seen");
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
      t && !i && y && /* @__PURE__ */ c(
        "button",
        {
          className: "hero-intro-control",
          disabled: !g && !s,
          onClick: () => s ? D() : m((I) => !I),
          "aria-label": s ? "Replay studio introduction" : w ? "Pause studio introduction" : "Play studio introduction",
          children: s ? "Replay intro" : w ? "Pause intro" : g ? "Play intro" : "Intro loading"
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
  var Ca = (e) => ({ men: "Men", women: "Women", unisex: "Unisex" })[e] || e, e1 = (e, a) => `/product/${a}/${e.id}`, ol = (e, a) => `/${e}${a ? "/" + encodeURIComponent(a) : ""}`;
  function gu({ src: e, alt: a, eager: t = !1, className: l }) {
    return /* @__PURE__ */ c("img", { src: e, alt: a, className: l, loading: t ? "eager" : "lazy", decoding: "async" });
  }
  function a1({ children: e }) {
    return /* @__PURE__ */ x("nav", { className: "breadcrumb", "aria-label": "Breadcrumb", children: [
      /* @__PURE__ */ c(W, { href: "/", children: "Home" }),
      /* @__PURE__ */ c("span", { "aria-hidden": "true", children: "/" }),
      e
    ] });
  }
  function t1(e, a, t) {
    return `${e.name}, ${a.name}${t ? `, ${t}` : ""}`;
  }
  var l1 = null, o1 = ke.length, AL = ke.reduce((e, a) => e + a.variants.length, 0);
  function fd({ buyOptions: e = [] }) {
    let a = ph(), t = Qr(), l = wh(a, t), o = a.split("/").filter(Boolean).map((b) => {
      try {
        return decodeURIComponent(b);
      } catch {
        return b;
      }
    }), u = o[0] || "home", [s, f] = lf(), i = s.tankLogo === 1 ? "w04" : "w03", [r, g] = (0, Ue.useState)(null), [L, n] = (0, Ue.useState)(null), m = (0, Ue.useCallback)(() => n(null), []), [w, C] = (0, Ue.useState)(!1);
    (0, Ue.useEffect)(() => {
      let b = () => C(window.scrollY > 24);
      return b(), window.addEventListener("scroll", b, { passive: !0 }), () => window.removeEventListener("scroll", b);
    }, [a]);
    let k = (0, Ue.useRef)(null), p = (0, Ue.useRef)(null), d = (0, Ue.useRef)(null), h = (0, Ue.useRef)(null), y = (0, Ue.useRef)(!1), A = (b) => u === "product" && b.id === o[2] && r?.path === a ? r.index : s[b.id] ?? 0, D = (b) => b.variants[A(b)], I = (b, B) => {
      u === "product" ? g({ path: a, index: B }) : f((_) => ({ ..._, [b.id]: B }));
    };
    (0, Ue.useEffect)(() => {
      n(null), g(null);
      let b = l1;
      if (l1 = a, b && b !== a) {
        let B = b.startsWith("/product/") ? Array.from(k.current?.querySelectorAll("a[href]") ?? []).filter((U) => U.getAttribute("data-store-route") === b) : [];
        (B.find((U) => U.closest("h2")) ?? B[0] ?? k.current)?.focus({ preventScroll: !0 });
      }
    }, [a]);
    let M = u === "product" ? ke.find((b) => b.id === o[2]) : void 0, T = M ? D(M).sku : void 0;
    (0, Ue.useEffect)(() => {
      if (!M) return;
      let b = M.variants.find((U) => U.sku === T), B = [b && Wr(b), ...M.variants.filter((U) => U !== b).map((U) => U.image)].flatMap((U) => typeof U == "string" ? [U] : []), _ = window.setTimeout(() => B.forEach((U) => {
        let j = new Image();
        j.decoding = "async", j.src = U;
      }), 250);
      return () => clearTimeout(_);
    }, [M, T]), (0, Ue.useEffect)(() => {
      let b = (_) => {
        p.current?.contains(_.target) || n(null);
      }, B = (_) => {
        _.key === "Escape" && (n(null), p.current?.contains(document.activeElement) && (y.current = !0, h.current?.focus(), y.current = !1));
      };
      return document.addEventListener("pointerdown", b), document.addEventListener("focusin", b), document.addEventListener("keydown", B), new URLSearchParams(location.search).get("motion") === "reduce" && document.documentElement.classList.add("reduced"), () => {
        document.removeEventListener("pointerdown", b), document.removeEventListener("focusin", b), document.removeEventListener("keydown", B), document.documentElement.classList.remove("reduced");
      };
    }, []);
    function R(b) {
      return /* @__PURE__ */ c("div", { className: "swatches", role: "group", "aria-label": `${b.name} colours`, children: b.variants.map((B, _) => /* @__PURE__ */ c("button", { className: "swatch", "aria-label": B.name, title: B.name, "aria-pressed": A(b) === _, style: { "--colour": B.hex }, onClick: () => I(b, _), children: /* @__PURE__ */ c("i", {}) }, B.name)) });
    }
    function J(b, B) {
      let _ = b.styleId === "w03", U = _ ? ke.find((P) => P.styleId === i) : b, j = D(U), ye = Wr(j);
      return /* @__PURE__ */ x("article", { className: "product-card", children: [
        /* @__PURE__ */ x(W, { className: `picture${ye ? " has-back" : ""}`, href: e1(U, B), children: [
          /* @__PURE__ */ c(gu, { src: j.image, alt: t1(U, j, ye ? "front" : void 0) }),
          ye && /* @__PURE__ */ c(gu, { className: "card-back", src: ye, alt: "" })
        ] }),
        /* @__PURE__ */ c("h2", { children: /* @__PURE__ */ c(W, { href: e1(U, B), children: U.name }) }),
        /* @__PURE__ */ c("p", { className: "card-category", children: U.categoryLabel }),
        /* @__PURE__ */ c("p", { className: "card-price", children: Kr(U.price) }),
        /* @__PURE__ */ x("p", { className: "card-colour", children: [
          j.name,
          /* @__PURE__ */ c("span", { "aria-hidden": "true", children: " \xB7 " }),
          U.variants.length,
          " colours"
        ] }),
        _ ? /* @__PURE__ */ c("div", { className: "treatment-options", role: "group", "aria-label": "Tank logo", children: ["w03", "w04"].map((P) => /* @__PURE__ */ c("button", { "aria-pressed": i === P, onClick: () => {
          let Me = ke.find((La) => La.styleId === P);
          f((La) => ({ ...La, tankLogo: P === "w04" ? 1 : 0, [Me.id]: Math.max(0, Me.variants.findIndex((oo) => oo.name === j.name)) }));
        }, children: P === "w03" ? "Wordmark" : "Logo" }, P)) }) : null,
        R(U)
      ] }, b.id);
    }
    function G() {
      return /* @__PURE__ */ x(be.Fragment, { children: [
        /* @__PURE__ */ x("section", { id: "top", className: "hero", children: [
          /* @__PURE__ */ c(Jh, {}),
          /* @__PURE__ */ x("div", { className: "hero-caption", children: [
            /* @__PURE__ */ x("div", { className: "hero-title", children: [
              /* @__PURE__ */ c("p", { className: "hero-eyebrow", children: "Collection 001 \xB7 Padel apparel" }),
              /* @__PURE__ */ c("h1", { children: "WON OF ONE" })
            ] }),
            /* @__PURE__ */ x("nav", { className: "hero-links", "aria-label": "Shop apparel", children: [
              /* @__PURE__ */ c(W, { href: "/men", children: "Shop men" }),
              /* @__PURE__ */ c(W, { href: "/women", children: "Shop women" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ c(Yh, {}),
        /* @__PURE__ */ c(Xh, { title: "Shop Collection 001", count: o1 - 1, summary: /* @__PURE__ */ x(be.Fragment, { children: [
          o1,
          " styles \xB7 ",
          AL,
          " colourways"
        ] }), children: ke.filter((b) => b.styleId !== "w04").map((b) => J(b, b.audience.toLowerCase())) }),
        /* @__PURE__ */ c("section", { className: "category-stories", "aria-label": "Shop by category", children: [["men-s-athletic-shorts-won-of-one", "Khaki"], ["women-s-cross-back-tank-won-of-one", "Black"]].map(([b, B]) => {
          let _ = ke.find((ye) => ye.id === b);
          if (!_) return null;
          let U = ol(_.audience.toLowerCase(), _.category), j = _.variants.find((ye) => ye.name === B) ?? _.variants[0];
          return /* @__PURE__ */ x("article", { className: "category-story", children: [
            /* @__PURE__ */ c(W, { className: "story-image", href: U, tabIndex: -1, "aria-hidden": "true", children: /* @__PURE__ */ c(gu, { src: j.image, alt: "" }) }),
            /* @__PURE__ */ x("div", { className: "story-caption", children: [
              /* @__PURE__ */ c("h2", { children: _.category }),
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
    function je({ dept: b, category: B }) {
      let _ = Zs(b), U = js(b).filter((P) => !B || P.category === B), j = U.filter((P) => P.audience !== "Unisex"), ye = U.filter((P) => P.audience === "Unisex");
      return /* @__PURE__ */ x("section", { className: "collection", children: [
        /* @__PURE__ */ c(a1, { children: B ? /* @__PURE__ */ x(be.Fragment, { children: [
          /* @__PURE__ */ c(W, { href: `/${b}`, children: Ca(b) }),
          /* @__PURE__ */ c("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ c("span", { "aria-current": "page", children: B })
        ] }) : /* @__PURE__ */ c("span", { "aria-current": "page", children: Ca(b) }) }),
        /* @__PURE__ */ x("div", { className: "collection-heading", children: [
          /* @__PURE__ */ c("h1", { children: B || Ca(b) }),
          /* @__PURE__ */ c("p", { children: B === "Tanks" ? "1 style \xB7 2 logo options" : j.length && ye.length ? `${j.length} styles \xB7 ${ye.length} unisex` : `${U.length} ${U.length === 1 ? "style" : "styles"}` })
        ] }),
        /* @__PURE__ */ x("nav", { className: "categories", "aria-label": `${Ca(b)} categories`, children: [
          /* @__PURE__ */ x(W, { href: `/${b}`, "aria-current": B ? void 0 : "page", children: [
            "All ",
            b
          ] }),
          _.map((P) => /* @__PURE__ */ c(W, { href: ol(b, P), "aria-current": P === B ? "page" : void 0, children: P }, P))
        ] }),
        /* @__PURE__ */ c("label", { className: "mobile-filter", children: /* @__PURE__ */ x("select", { "aria-label": `${Ca(b)} category`, value: ol(b, B), onChange: (P) => {
          t.push(P.target.value, { scroll: !1 });
        }, children: [
          /* @__PURE__ */ x("option", { value: `/${b}`, children: [
            "All ",
            b
          ] }),
          _.map((P) => /* @__PURE__ */ c("option", { value: ol(b, P), children: P }, P))
        ] }) }),
        j.length > 0 && /* @__PURE__ */ c("div", { className: "products", children: j.filter((P) => P.styleId !== "w04").map((P) => J(P, b)) }),
        ye.length > 0 && /* @__PURE__ */ x("section", { className: `boxy-collection${j.length ? " has-preceding-styles" : ""}`, "aria-labelledby": "boxy-collection-title", children: [
          /* @__PURE__ */ x("div", { className: "boxy-collection-heading", children: [
            /* @__PURE__ */ x("div", { children: [
              /* @__PURE__ */ c("p", { className: "hero-eyebrow", children: "Unisex" }),
              /* @__PURE__ */ c("h2", { id: "boxy-collection-title", children: "Boxy tees" })
            ] }),
            /* @__PURE__ */ c("p", { children: "Two styles. Made for everyone." })
          ] }),
          /* @__PURE__ */ c("div", { className: "products boxy-products", children: ye.map((P) => J(P, b)) })
        ] })
      ] });
    }
    function va({ p: b, dept: B }) {
      let _ = `/${B}`, U = ol(B, b.category), j = D(b), ye = j.photos, P = (Ys(B) ? js(B) : ke).filter((Me) => Me.styleId !== b.styleId && Me.styleId !== "w04" && !(b.styleId === "w04" && Me.styleId === "w03")).slice(0, 4);
      return /* @__PURE__ */ x("section", { className: "product-page", children: [
        /* @__PURE__ */ x(a1, { children: [
          /* @__PURE__ */ c(W, { href: _, children: Ca(B) }),
          /* @__PURE__ */ c("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ c(W, { href: U, children: b.category })
        ] }),
        /* @__PURE__ */ x("div", { className: "product-layout product-layout--split", children: [
          /* @__PURE__ */ c("div", { className: `product-gallery${ye.length > 1 ? " has-many" : ""}`, role: "group", "aria-label": `${b.name}, ${j.name} photos`, children: ye.map((Me, La) => /* @__PURE__ */ c("figure", { className: `product-photo${/^product/i.test(Me.label) ? " is-product" : ""}`, children: /* @__PURE__ */ c(gu, { src: Me.src, alt: t1(b, j, Me.label), eager: La < 2 }) }, Me.src)) }),
          /* @__PURE__ */ x("div", { className: "product-info", children: [
            /* @__PURE__ */ x("p", { className: "product-eyebrow", children: [
              /* @__PURE__ */ c(W, { href: _, children: Ca(B) }),
              /* @__PURE__ */ c("span", { "aria-hidden": "true", children: " \xB7 " }),
              /* @__PURE__ */ c(W, { href: U, children: b.category })
            ] }),
            /* @__PURE__ */ c("h1", { className: "product-name", children: b.name.replace(/^won of one\s+/i, "") }),
            /* @__PURE__ */ c("p", { className: "detail-price", children: Kr(b.price) }),
            /* @__PURE__ */ x("p", { className: "chosen", children: [
              /* @__PURE__ */ c("span", { children: "Colour" }),
              " ",
              j.name
            ] }),
            R(b),
            /* @__PURE__ */ c(Gh, { styleId: b.styleId, productName: b.name, options: e.filter((Me) => Me.colour.toLowerCase() === j.name.toLowerCase()) }, j.sku),
            /* @__PURE__ */ x("div", { className: "product-sections", children: [
              /* @__PURE__ */ x("details", { children: [
                /* @__PURE__ */ c("summary", { children: "Details" }),
                /* @__PURE__ */ x("ul", { children: [
                  /* @__PURE__ */ c("li", { children: b.categoryLabel }),
                  /* @__PURE__ */ x("li", { children: [
                    "Colour: ",
                    j.name
                  ] }),
                  /* @__PURE__ */ x("li", { children: [
                    "Style: ",
                    j.sku
                  ] }),
                  /* @__PURE__ */ c("li", { children: "Produced and shipped by our manufacturing partner." })
                ] })
              ] }),
              /* @__PURE__ */ x("details", { children: [
                /* @__PURE__ */ c("summary", { children: "Shipping & returns" }),
                /* @__PURE__ */ c("p", { children: "Shipping is calculated at checkout. Orders may ship from outside Canada, and delivery times shown at checkout are estimates." }),
                /* @__PURE__ */ x("p", { children: [
                  "If an item arrives faulty, damaged or wrong, email ",
                  /* @__PURE__ */ c("a", { href: "mailto:support@wonof1.com", children: "support@wonof1.com" }),
                  " within 14 days of delivery and we\u2019ll send a replacement or a refund. We don\u2019t accept change-of-mind returns, including the wrong size, so please check the size guide first."
                ] }),
                /* @__PURE__ */ c("p", { children: /* @__PURE__ */ c(W, { href: "/pages/terms", children: "Full terms" }) })
              ] })
            ] })
          ] })
        ] }),
        P.length > 0 && /* @__PURE__ */ x("section", { className: "related-products", "aria-labelledby": "related-title", children: [
          /* @__PURE__ */ c("h2", { id: "related-title", children: "You may also like" }),
          /* @__PURE__ */ c("div", { className: "products", children: P.map((Me) => J(Me, B)) })
        ] })
      ] });
    }
    let tt;
    if (Ys(u)) tt = je({ dept: u, category: o[1] });
    else if (u === "product") {
      let b = ke.find((B) => B.id === o[2]);
      b && (tt = va({ p: b, dept: o[1] }));
    } else u === "home" && (tt = G());
    return /* @__PURE__ */ x(be.Fragment, { children: [
      /* @__PURE__ */ c("a", { className: "skip", href: "#main", children: "Skip to content" }),
      u !== "home" && /* @__PURE__ */ c("div", { className: "strip" }),
      /* @__PURE__ */ x("div", { ref: p, onClickCapture: l, className: `site-navigation${u === "home" ? " home-navigation" : ""}${w ? " is-scrolled" : ""}`, onPointerLeave: () => {
        window.innerWidth > 650 && n(null);
      }, children: [
        /* @__PURE__ */ c(Sh, {}),
        /* @__PURE__ */ x("header", { className: "header", children: [
          /* @__PURE__ */ c("svg", { width: "0", height: "0", "aria-hidden": "true", style: { position: "absolute" }, children: /* @__PURE__ */ c("defs", { children: /* @__PURE__ */ x("filter", { id: "header-white-mark", colorInterpolationFilters: "sRGB", children: [
            /* @__PURE__ */ c("feColorMatrix", { type: "matrix", values: "0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.2126 -0.7152 -0.0722 0 1" }),
            /* @__PURE__ */ c("feComposite", { in2: "SourceGraphic", operator: "in" })
          ] }) }) }),
          /* @__PURE__ */ c("button", { className: "menu-button", "aria-expanded": L === "all", "aria-haspopup": "dialog", onClick: (b) => {
            h.current = b.currentTarget, n(L ? null : "all");
          }, children: "Menu" }),
          /* @__PURE__ */ c("nav", { className: "main-nav", "aria-label": "Shop", children: fu.filter((b) => b !== "unisex").map((b) => /* @__PURE__ */ c(W, { href: `/${b}`, "aria-expanded": L === b, "aria-controls": "menu", onPointerEnter: (B) => {
            B.pointerType === "mouse" && (h.current = B.currentTarget, n(b));
          }, onFocus: (B) => {
            !y.current && window.innerWidth > 650 && (h.current = B.currentTarget, n(b));
          }, onKeyDown: (B) => {
            B.key === "ArrowDown" && (B.preventDefault(), h.current = B.currentTarget, n(b), requestAnimationFrame(() => d.current?.querySelector("a")?.focus()));
          }, onClick: () => n(null), children: Ca(b) }, b)) }),
          /* @__PURE__ */ c(W, { className: "brand", href: "/#top", "aria-label": "WON OF ONE home", onPointerEnter: () => n(null), onClick: (b) => {
            b.defaultPrevented || b.metaKey || b.ctrlKey || b.shiftKey || b.altKey || (n(null), u === "home" ? (b.preventDefault(), window.scrollTo({ top: 0, behavior: Dt() })) : (b.preventDefault(), yh(() => t.push("/#top", { scroll: !1 }))));
          }, children: /* @__PURE__ */ c(gu, { src: $h.logo, alt: "WON OF ONE", eager: !0 }) }),
          /* @__PURE__ */ x("nav", { className: "edition-nav", onPointerEnter: () => n(null), children: [
            /* @__PURE__ */ c(W, { href: "/unisex", children: "Unisex" }),
            /* @__PURE__ */ c(_h, {})
          ] })
        ] }),
        /* @__PURE__ */ c("div", { ref: d, id: "menu", className: "menu", hidden: !L || L === "all", onClick: () => n(null), children: (L === "all" ? fu : L ? [L] : []).map((b) => /* @__PURE__ */ x("nav", { "aria-label": `${Ca(b)} categories`, children: [
          L === "all" && /* @__PURE__ */ c("strong", { children: /* @__PURE__ */ c(W, { href: `/${b}`, children: Ca(b) }) }),
          /* @__PURE__ */ x(W, { href: `/${b}`, children: [
            "Shop all ",
            b
          ] }),
          Zs(b).map((B) => /* @__PURE__ */ c(W, { href: ol(b, B), children: B }, B))
        ] }, b)) }),
        /* @__PURE__ */ c(Ch, { open: L === "all", close: m, groups: fu.map((b) => ({ label: Ca(b), href: `/${b}`, links: Zs(b).map((B) => ({ label: B, href: ol(b, B) })) })) })
      ] }),
      /* @__PURE__ */ c("main", { id: "main", ref: k, tabIndex: -1, onClickCapture: l, children: tt }),
      u === "home" && /* @__PURE__ */ c(Uh, {}),
      /* @__PURE__ */ x("footer", { className: "live-footer", children: [
        /* @__PURE__ */ c("span", { children: "WO1 \xB7 WON OF ONE" }),
        /* @__PURE__ */ x("nav", { "aria-label": "Legal", children: [
          /* @__PURE__ */ c("a", { href: "/pages/privacy", children: "Privacy" }),
          /* @__PURE__ */ c("a", { href: "/pages/terms", children: "Terms" })
        ] }),
        /* @__PURE__ */ x("span", { children: [
          "\xA9 ",
          (/* @__PURE__ */ new Date()).getFullYear()
        ] })
      ] })
    ] });
  }

  // shopify/runtime/client.tsx
  var id = document.getElementById("wo1-storefront");
  function ML() {
    let [e, a] = (0, Et.useState)(id?.dataset.path || "/"), [t, l] = (0, Et.useState)({ path: "", options: [] }), o = (0, Et.useMemo)(() => ({ push(u, s) {
      let f = new URL(Yr(u), location.origin);
      history.pushState(null, "", f);
      let i = jr(f);
      a(i), s?.scroll !== !1 && window.scrollTo({ top: 0, behavior: "instant" }), f.hash && requestAnimationFrame(() => document.getElementById(f.hash.slice(1))?.scrollIntoView());
    } }), []);
    return (0, Et.useEffect)(() => {
      let u = () => a(jr(new URL(location.href)));
      return u(), window.addEventListener("popstate", u), () => window.removeEventListener("popstate", u);
    }, []), (0, Et.useEffect)(() => {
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
    }, [e]), /* @__PURE__ */ c(ch, { path: e, router: o, children: /* @__PURE__ */ c(Wh, { children: /* @__PURE__ */ c(fd, { buyOptions: t.path === e ? t.options : [] }) }) });
  }
  id && (0, u1.hydrateRoot)(id, /* @__PURE__ */ c(ML, {}));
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
