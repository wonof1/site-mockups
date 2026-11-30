"use strict";
(() => {
  var s1 = Object.create;
  var id = Object.defineProperty;
  var f1 = Object.getOwnPropertyDescriptor;
  var i1 = Object.getOwnPropertyNames;
  var r1 = Object.getPrototypeOf, d1 = Object.prototype.hasOwnProperty;
  var xa = (e, a) => () => {
    try {
      return a || e((a = { exports: {} }).exports, a), a.exports;
    } catch (t) {
      throw a = 0, t;
    }
  };
  var n1 = (e, a, t, l) => {
    if (a && typeof a == "object" || typeof a == "function")
      for (let u of i1(a))
        !d1.call(e, u) && u !== t && id(e, u, { get: () => a[u], enumerable: !(l = f1(a, u)) || l.enumerable });
    return e;
  };
  var Se = (e, a, t) => (t = e != null ? s1(r1(e)) : {}, n1(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    a || !e || !e.__esModule ? id(t, "default", { value: e, enumerable: !0 }) : t,
    e
  ));

  // node_modules/react/cjs/react.production.js
  var yd = xa((O) => {
    "use strict";
    var lf = /* @__PURE__ */ Symbol.for("react.transitional.element"), c1 = /* @__PURE__ */ Symbol.for("react.portal"), p1 = /* @__PURE__ */ Symbol.for("react.fragment"), m1 = /* @__PURE__ */ Symbol.for("react.strict_mode"), h1 = /* @__PURE__ */ Symbol.for("react.profiler"), L1 = /* @__PURE__ */ Symbol.for("react.consumer"), g1 = /* @__PURE__ */ Symbol.for("react.context"), x1 = /* @__PURE__ */ Symbol.for("react.forward_ref"), y1 = /* @__PURE__ */ Symbol.for("react.suspense"), S1 = /* @__PURE__ */ Symbol.for("react.memo"), pd = /* @__PURE__ */ Symbol.for("react.lazy"), C1 = /* @__PURE__ */ Symbol.for("react.activity"), rd = Symbol.iterator;
    function b1(e) {
      return e === null || typeof e != "object" ? null : (e = rd && e[rd] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var md = {
      isMounted: function() {
        return !1;
      },
      enqueueForceUpdate: function() {
      },
      enqueueReplaceState: function() {
      },
      enqueueSetState: function() {
      }
    }, hd = Object.assign, Ld = {};
    function ul(e, a, t) {
      this.props = e, this.context = a, this.refs = Ld, this.updater = t || md;
    }
    ul.prototype.isReactComponent = {};
    ul.prototype.setState = function(e, a) {
      if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, e, a, "setState");
    };
    ul.prototype.forceUpdate = function(e) {
      this.updater.enqueueForceUpdate(this, e, "forceUpdate");
    };
    function gd() {
    }
    gd.prototype = ul.prototype;
    function uf(e, a, t) {
      this.props = e, this.context = a, this.refs = Ld, this.updater = t || md;
    }
    var of = uf.prototype = new gd();
    of.constructor = uf;
    hd(of, ul.prototype);
    of.isPureReactComponent = !0;
    var dd = Array.isArray;
    function tf() {
    }
    var J = { H: null, A: null, T: null, S: null }, xd = Object.prototype.hasOwnProperty;
    function sf(e, a, t) {
      var l = t.ref;
      return {
        $$typeof: lf,
        type: e,
        key: a,
        ref: l !== void 0 ? l : null,
        props: t
      };
    }
    function w1(e, a) {
      return sf(e.type, a, e.props);
    }
    function ff(e) {
      return typeof e == "object" && e !== null && e.$$typeof === lf;
    }
    function v1(e) {
      var a = { "=": "=0", ":": "=2" };
      return "$" + e.replace(/[=:]/g, function(t) {
        return a[t];
      });
    }
    var nd = /\/+/g;
    function af(e, a) {
      return typeof e == "object" && e !== null && e.key != null ? v1("" + e.key) : a.toString(36);
    }
    function I1(e) {
      switch (e.status) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw e.reason;
        default:
          switch (typeof e.status == "string" ? e.then(tf, tf) : (e.status = "pending", e.then(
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
    function ll(e, a, t, l, u) {
      var o = typeof e;
      (o === "undefined" || o === "boolean") && (e = null);
      var s = !1;
      if (e === null) s = !0;
      else
        switch (o) {
          case "bigint":
          case "string":
          case "number":
            s = !0;
            break;
          case "object":
            switch (e.$$typeof) {
              case lf:
              case c1:
                s = !0;
                break;
              case pd:
                return s = e._init, ll(
                  s(e._payload),
                  a,
                  t,
                  l,
                  u
                );
            }
        }
      if (s)
        return u = u(e), s = l === "" ? "." + af(e, 0) : l, dd(u) ? (t = "", s != null && (t = s.replace(nd, "$&/") + "/"), ll(u, a, t, "", function(r) {
          return r;
        })) : u != null && (ff(u) && (u = w1(
          u,
          t + (u.key == null || e && e.key === u.key ? "" : ("" + u.key).replace(
            nd,
            "$&/"
          ) + "/") + s
        )), a.push(u)), 1;
      s = 0;
      var f = l === "" ? "." : l + ":";
      if (dd(e))
        for (var i = 0; i < e.length; i++)
          l = e[i], o = f + af(l, i), s += ll(
            l,
            a,
            t,
            o,
            u
          );
      else if (i = b1(e), typeof i == "function")
        for (e = i.call(e), i = 0; !(l = e.next()).done; )
          l = l.value, o = f + af(l, i++), s += ll(
            l,
            a,
            t,
            o,
            u
          );
      else if (o === "object") {
        if (typeof e.then == "function")
          return ll(
            I1(e),
            a,
            t,
            l,
            u
          );
        throw a = String(e), Error(
          "Objects are not valid as a React child (found: " + (a === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : a) + "). If you meant to render a collection of children, use an array instead."
        );
      }
      return s;
    }
    function go(e, a, t) {
      if (e == null) return e;
      var l = [], u = 0;
      return ll(e, l, "", "", function(o) {
        return a.call(t, o, u++);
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
    var cd = typeof reportError == "function" ? reportError : function(e) {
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
      map: go,
      forEach: function(e, a, t) {
        go(
          e,
          function() {
            a.apply(this, arguments);
          },
          t
        );
      },
      count: function(e) {
        var a = 0;
        return go(e, function() {
          a++;
        }), a;
      },
      toArray: function(e) {
        return go(e, function(a) {
          return a;
        }) || [];
      },
      only: function(e) {
        if (!ff(e))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return e;
      }
    };
    O.Activity = C1;
    O.Children = A1;
    O.Component = ul;
    O.Fragment = p1;
    O.Profiler = h1;
    O.PureComponent = uf;
    O.StrictMode = m1;
    O.Suspense = y1;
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
      var l = hd({}, e.props), u = e.key;
      if (a != null)
        for (o in a.key !== void 0 && (u = "" + a.key), a)
          !xd.call(a, o) || o === "key" || o === "__self" || o === "__source" || o === "ref" && a.ref === void 0 || (l[o] = a[o]);
      var o = arguments.length - 2;
      if (o === 1) l.children = t;
      else if (1 < o) {
        for (var s = Array(o), f = 0; f < o; f++)
          s[f] = arguments[f + 2];
        l.children = s;
      }
      return sf(e.type, u, l);
    };
    O.createContext = function(e) {
      return e = {
        $$typeof: g1,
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
    O.createElement = function(e, a, t) {
      var l, u = {}, o = null;
      if (a != null)
        for (l in a.key !== void 0 && (o = "" + a.key), a)
          xd.call(a, l) && l !== "key" && l !== "__self" && l !== "__source" && (u[l] = a[l]);
      var s = arguments.length - 2;
      if (s === 1) u.children = t;
      else if (1 < s) {
        for (var f = Array(s), i = 0; i < s; i++)
          f[i] = arguments[i + 2];
        u.children = f;
      }
      if (e && e.defaultProps)
        for (l in s = e.defaultProps, s)
          u[l] === void 0 && (u[l] = s[l]);
      return sf(e, o, u);
    };
    O.createRef = function() {
      return { current: null };
    };
    O.forwardRef = function(e) {
      return { $$typeof: x1, render: e };
    };
    O.isValidElement = ff;
    O.lazy = function(e) {
      return {
        $$typeof: pd,
        _payload: { _status: -1, _result: e },
        _init: k1
      };
    };
    O.memo = function(e, a) {
      return {
        $$typeof: S1,
        type: e,
        compare: a === void 0 ? null : a
      };
    };
    O.startTransition = function(e) {
      var a = J.T, t = {};
      J.T = t;
      try {
        var l = e(), u = J.S;
        u !== null && u(t, l), typeof l == "object" && l !== null && typeof l.then == "function" && l.then(tf, cd);
      } catch (o) {
        cd(o);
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
  var me = xa((wg, Sd) => {
    "use strict";
    Sd.exports = yd();
  });

  // node_modules/scheduler/cjs/scheduler.production.js
  var Bd = xa((le) => {
    "use strict";
    function cf(e, a) {
      var t = e.length;
      e.push(a);
      e: for (; 0 < t; ) {
        var l = t - 1 >>> 1, u = e[l];
        if (0 < xo(u, a))
          e[l] = a, e[t] = u, t = l;
        else break e;
      }
    }
    function ya(e) {
      return e.length === 0 ? null : e[0];
    }
    function So(e) {
      if (e.length === 0) return null;
      var a = e[0], t = e.pop();
      if (t !== a) {
        e[0] = t;
        e: for (var l = 0, u = e.length, o = u >>> 1; l < o; ) {
          var s = 2 * (l + 1) - 1, f = e[s], i = s + 1, r = e[i];
          if (0 > xo(f, t))
            i < u && 0 > xo(r, f) ? (e[l] = r, e[i] = t, l = i) : (e[l] = f, e[s] = t, l = s);
          else if (i < u && 0 > xo(r, t))
            e[l] = r, e[i] = t, l = i;
          else break e;
        }
      }
      return a;
    }
    function xo(e, a) {
      var t = e.sortIndex - a.sortIndex;
      return t !== 0 ? t : e.id - a.id;
    }
    le.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function" ? (Cd = performance, le.unstable_now = function() {
      return Cd.now();
    }) : (rf = Date, bd = rf.now(), le.unstable_now = function() {
      return rf.now() - bd;
    });
    var Cd, rf, bd, Ta = [], $a = [], M1 = 1, ea = null, Re = 3, pf = !1, lu = !1, uu = !1, mf = !1, Id = typeof setTimeout == "function" ? setTimeout : null, kd = typeof clearTimeout == "function" ? clearTimeout : null, wd = typeof setImmediate < "u" ? setImmediate : null;
    function yo(e) {
      for (var a = ya($a); a !== null; ) {
        if (a.callback === null) So($a);
        else if (a.startTime <= e)
          So($a), a.sortIndex = a.expirationTime, cf(Ta, a);
        else break;
        a = ya($a);
      }
    }
    function hf(e) {
      if (uu = !1, yo(e), !lu)
        if (ya(Ta) !== null)
          lu = !0, sl || (sl = !0, ol());
        else {
          var a = ya($a);
          a !== null && Lf(hf, a.startTime - e);
        }
    }
    var sl = !1, ou = -1, Ad = 5, Md = -1;
    function Td() {
      return mf ? !0 : !(le.unstable_now() - Md < Ad);
    }
    function df() {
      if (mf = !1, sl) {
        var e = le.unstable_now();
        Md = e;
        var a = !0;
        try {
          e: {
            lu = !1, uu && (uu = !1, kd(ou), ou = -1), pf = !0;
            var t = Re;
            try {
              a: {
                for (yo(e), ea = ya(Ta); ea !== null && !(ea.expirationTime > e && Td()); ) {
                  var l = ea.callback;
                  if (typeof l == "function") {
                    ea.callback = null, Re = ea.priorityLevel;
                    var u = l(
                      ea.expirationTime <= e
                    );
                    if (e = le.unstable_now(), typeof u == "function") {
                      ea.callback = u, yo(e), a = !0;
                      break a;
                    }
                    ea === ya(Ta) && So(Ta), yo(e);
                  } else So(Ta);
                  ea = ya(Ta);
                }
                if (ea !== null) a = !0;
                else {
                  var o = ya($a);
                  o !== null && Lf(
                    hf,
                    o.startTime - e
                  ), a = !1;
                }
              }
              break e;
            } finally {
              ea = null, Re = t, pf = !1;
            }
            a = void 0;
          }
        } finally {
          a ? ol() : sl = !1;
        }
      }
    }
    var ol;
    typeof wd == "function" ? ol = function() {
      wd(df);
    } : typeof MessageChannel < "u" ? (nf = new MessageChannel(), vd = nf.port2, nf.port1.onmessage = df, ol = function() {
      vd.postMessage(null);
    }) : ol = function() {
      Id(df, 0);
    };
    var nf, vd;
    function Lf(e, a) {
      ou = Id(function() {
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
      ) : Ad = 0 < e ? Math.floor(1e3 / e) : 5;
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
      mf = !0;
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
          var u = -1;
          break;
        case 2:
          u = 250;
          break;
        case 5:
          u = 1073741823;
          break;
        case 4:
          u = 1e4;
          break;
        default:
          u = 5e3;
      }
      return u = t + u, e = {
        id: M1++,
        callback: a,
        priorityLevel: e,
        startTime: t,
        expirationTime: u,
        sortIndex: -1
      }, t > l ? (e.sortIndex = t, cf($a, e), ya(Ta) === null && e === ya($a) && (uu ? (kd(ou), ou = -1) : uu = !0, Lf(hf, t - l))) : (e.sortIndex = u, cf(Ta, e), lu || pf || (lu = !0, sl || (sl = !0, ol()))), e;
    };
    le.unstable_shouldYield = Td;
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
  var Rd = xa((Ig, Dd) => {
    "use strict";
    Dd.exports = Bd();
  });

  // node_modules/react-dom/cjs/react-dom.production.js
  var Ed = xa((Ue) => {
    "use strict";
    var T1 = me();
    function Od(e) {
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
          throw Error(Od(522));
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
    var su = T1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function Co(e, a) {
      if (e === "font") return "";
      if (typeof a == "string")
        return a === "use-credentials" ? a : "";
    }
    Ue.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Ee;
    Ue.createPortal = function(e, a) {
      var t = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!a || a.nodeType !== 1 && a.nodeType !== 9 && a.nodeType !== 11)
        throw Error(Od(299));
      return D1(e, a, null, t);
    };
    Ue.flushSync = function(e) {
      var a = su.T, t = Ee.p;
      try {
        if (su.T = null, Ee.p = 2, e) return e();
      } finally {
        su.T = a, Ee.p = t, Ee.d.f();
      }
    };
    Ue.preconnect = function(e, a) {
      typeof e == "string" && (a ? (a = a.crossOrigin, a = typeof a == "string" ? a === "use-credentials" ? a : "" : void 0) : a = null, Ee.d.C(e, a));
    };
    Ue.prefetchDNS = function(e) {
      typeof e == "string" && Ee.d.D(e);
    };
    Ue.preinit = function(e, a) {
      if (typeof e == "string" && a && typeof a.as == "string") {
        var t = a.as, l = Co(t, a.crossOrigin), u = typeof a.integrity == "string" ? a.integrity : void 0, o = typeof a.fetchPriority == "string" ? a.fetchPriority : void 0;
        t === "style" ? Ee.d.S(
          e,
          typeof a.precedence == "string" ? a.precedence : void 0,
          {
            crossOrigin: l,
            integrity: u,
            fetchPriority: o
          }
        ) : t === "script" && Ee.d.X(e, {
          crossOrigin: l,
          integrity: u,
          fetchPriority: o,
          nonce: typeof a.nonce == "string" ? a.nonce : void 0
        });
      }
    };
    Ue.preinitModule = function(e, a) {
      if (typeof e == "string")
        if (typeof a == "object" && a !== null) {
          if (a.as == null || a.as === "script") {
            var t = Co(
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
    Ue.preload = function(e, a) {
      if (typeof e == "string" && typeof a == "object" && a !== null && typeof a.as == "string") {
        var t = a.as, l = Co(t, a.crossOrigin);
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
    Ue.preloadModule = function(e, a) {
      if (typeof e == "string")
        if (a) {
          var t = Co(a.as, a.crossOrigin);
          Ee.d.m(e, {
            as: typeof a.as == "string" && a.as !== "script" ? a.as : void 0,
            crossOrigin: t,
            integrity: typeof a.integrity == "string" ? a.integrity : void 0
          });
        } else Ee.d.m(e);
    };
    Ue.requestFormReset = function(e) {
      Ee.d.r(e);
    };
    Ue.unstable_batchedUpdates = function(e, a) {
      return e(a);
    };
    Ue.useFormState = function(e, a, t) {
      return su.H.useFormState(e, a, t);
    };
    Ue.useFormStatus = function() {
      return su.H.useHostTransitionStatus();
    };
    Ue.version = "19.2.8";
  });

  // node_modules/react-dom/index.js
  var qd = xa((Ag, Hd) => {
    "use strict";
    function Ud() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ud);
        } catch (e) {
          console.error(e);
        }
    }
    Ud(), Hd.exports = Ed();
  });

  // node_modules/react-dom/cjs/react-dom-client.production.js
  var Zm = xa((Ws) => {
    "use strict";
    var Le = Rd(), dc = me(), R1 = qd();
    function b(e) {
      var a = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++)
          a += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function nc(e) {
      return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
    }
    function Wu(e) {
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
    function cc(e) {
      if (e.tag === 13) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function pc(e) {
      if (e.tag === 31) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function zd(e) {
      if (Wu(e) !== e)
        throw Error(b(188));
    }
    function O1(e) {
      var a = e.alternate;
      if (!a) {
        if (a = Wu(e), a === null) throw Error(b(188));
        return a !== e ? null : e;
      }
      for (var t = e, l = a; ; ) {
        var u = t.return;
        if (u === null) break;
        var o = u.alternate;
        if (o === null) {
          if (l = u.return, l !== null) {
            t = l;
            continue;
          }
          break;
        }
        if (u.child === o.child) {
          for (o = u.child; o; ) {
            if (o === t) return zd(u), e;
            if (o === l) return zd(u), a;
            o = o.sibling;
          }
          throw Error(b(188));
        }
        if (t.return !== l.return) t = u, l = o;
        else {
          for (var s = !1, f = u.child; f; ) {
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
          if (!s) {
            for (f = o.child; f; ) {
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
            if (!s) throw Error(b(189));
          }
        }
        if (t.alternate !== l) throw Error(b(190));
      }
      if (t.tag !== 3) throw Error(b(188));
      return t.stateNode.current === t ? e : a;
    }
    function mc(e) {
      var a = e.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return e;
      for (e = e.child; e !== null; ) {
        if (a = mc(e), a !== null) return a;
        e = e.sibling;
      }
      return null;
    }
    var ae = Object.assign, E1 = /* @__PURE__ */ Symbol.for("react.element"), bo = /* @__PURE__ */ Symbol.for("react.transitional.element"), mu = /* @__PURE__ */ Symbol.for("react.portal"), cl = /* @__PURE__ */ Symbol.for("react.fragment"), hc = /* @__PURE__ */ Symbol.for("react.strict_mode"), Zf = /* @__PURE__ */ Symbol.for("react.profiler"), Lc = /* @__PURE__ */ Symbol.for("react.consumer"), qa = /* @__PURE__ */ Symbol.for("react.context"), Vi = /* @__PURE__ */ Symbol.for("react.forward_ref"), Qf = /* @__PURE__ */ Symbol.for("react.suspense"), Jf = /* @__PURE__ */ Symbol.for("react.suspense_list"), Wi = /* @__PURE__ */ Symbol.for("react.memo"), at = /* @__PURE__ */ Symbol.for("react.lazy"), $f = /* @__PURE__ */ Symbol.for("react.activity"), U1 = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), Nd = Symbol.iterator;
    function fu(e) {
      return e === null || typeof e != "object" ? null : (e = Nd && e[Nd] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var H1 = /* @__PURE__ */ Symbol.for("react.client.reference");
    function ei(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === H1 ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case cl:
          return "Fragment";
        case Zf:
          return "Profiler";
        case hc:
          return "StrictMode";
        case Qf:
          return "Suspense";
        case Jf:
          return "SuspenseList";
        case $f:
          return "Activity";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case mu:
            return "Portal";
          case qa:
            return e.displayName || "Context";
          case Lc:
            return (e._context.displayName || "Context") + ".Consumer";
          case Vi:
            var a = e.render;
            return e = e.displayName, e || (e = a.displayName || a.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case Wi:
            return a = e.displayName || null, a !== null ? a : ei(e.type) || "Memo";
          case at:
            a = e._payload, e = e._init;
            try {
              return ei(e(a));
            } catch {
            }
        }
      return null;
    }
    var hu = Array.isArray, B = dc.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, _ = R1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, zt = {
      pending: !1,
      data: null,
      method: null,
      action: null
    }, ai = [], pl = -1;
    function va(e) {
      return { current: e };
    }
    function we(e) {
      0 > pl || (e.current = ai[pl], ai[pl] = null, pl--);
    }
    function Z(e, a) {
      pl++, ai[pl] = e.current, e.current = a;
    }
    var wa = va(null), Ru = va(null), ct = va(null), as = va(null);
    function ts(e, a) {
      switch (Z(ct, a), Z(Ru, e), Z(wa, null), a.nodeType) {
        case 9:
        case 11:
          e = (e = a.documentElement) && (e = e.namespaceURI) ? Kn(e) : 0;
          break;
        default:
          if (e = a.tagName, a = a.namespaceURI)
            a = Kn(a), e = Hm(a, e);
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
      we(wa), we(Ru), we(ct);
    }
    function ti(e) {
      e.memoizedState !== null && Z(as, e);
      var a = wa.current, t = Hm(a, e.type);
      a !== t && (Z(Ru, e), Z(wa, t));
    }
    function ls(e) {
      Ru.current === e && (we(wa), we(Ru)), as.current === e && (we(as), _u._currentValue = zt);
    }
    var gf, Pd;
    function Et(e) {
      if (gf === void 0)
        try {
          throw Error();
        } catch (t) {
          var a = t.stack.trim().match(/\n( *(at )?)/);
          gf = a && a[1] || "", Pd = -1 < t.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < t.stack.indexOf("@") ? "@unknown:0:0" : "";
        }
      return `
` + gf + e + Pd;
    }
    var xf = !1;
    function yf(e, a) {
      if (!e || xf) return "";
      xf = !0;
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
                    var d = m;
                  }
                  Reflect.construct(e, [], L);
                } else {
                  try {
                    L.call();
                  } catch (m) {
                    d = m;
                  }
                  e.call(L.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (m) {
                  d = m;
                }
                (L = e()) && typeof L.catch == "function" && L.catch(function() {
                });
              }
            } catch (m) {
              if (m && d && typeof m.stack == "string")
                return [m.stack, d.stack];
            }
            return [null, null];
          }
        };
        l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
        var u = Object.getOwnPropertyDescriptor(
          l.DetermineComponentFrameRoot,
          "name"
        );
        u && u.configurable && Object.defineProperty(
          l.DetermineComponentFrameRoot,
          "name",
          { value: "DetermineComponentFrameRoot" }
        );
        var o = l.DetermineComponentFrameRoot(), s = o[0], f = o[1];
        if (s && f) {
          var i = s.split(`
`), r = f.split(`
`);
          for (u = l = 0; l < i.length && !i[l].includes("DetermineComponentFrameRoot"); )
            l++;
          for (; u < r.length && !r[u].includes(
            "DetermineComponentFrameRoot"
          ); )
            u++;
          if (l === i.length || u === r.length)
            for (l = i.length - 1, u = r.length - 1; 1 <= l && 0 <= u && i[l] !== r[u]; )
              u--;
          for (; 1 <= l && 0 <= u; l--, u--)
            if (i[l] !== r[u]) {
              if (l !== 1 || u !== 1)
                do
                  if (l--, u--, 0 > u || i[l] !== r[u]) {
                    var g = `
` + i[l].replace(" at new ", " at ");
                    return e.displayName && g.includes("<anonymous>") && (g = g.replace("<anonymous>", e.displayName)), g;
                  }
                while (1 <= l && 0 <= u);
              break;
            }
        }
      } finally {
        xf = !1, Error.prepareStackTrace = t;
      }
      return (t = e ? e.displayName || e.name : "") ? Et(t) : "";
    }
    function q1(e, a) {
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
          return yf(e.type, !1);
        case 11:
          return yf(e.type.render, !1);
        case 1:
          return yf(e.type, !0);
        case 31:
          return Et("Activity");
        default:
          return "";
      }
    }
    function Fd(e) {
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
    var li = Object.prototype.hasOwnProperty, Ki = Le.unstable_scheduleCallback, Sf = Le.unstable_cancelCallback, z1 = Le.unstable_shouldYield, N1 = Le.unstable_requestPaint, Ye = Le.unstable_now, P1 = Le.unstable_getCurrentPriorityLevel, gc = Le.unstable_ImmediatePriority, xc = Le.unstable_UserBlockingPriority, us = Le.unstable_NormalPriority, F1 = Le.unstable_LowPriority, yc = Le.unstable_IdlePriority, G1 = Le.log, _1 = Le.unstable_setDisableYieldValue, Ku = null, je = null;
    function ft(e) {
      if (typeof G1 == "function" && _1(e), je && typeof je.setStrictMode == "function")
        try {
          je.setStrictMode(Ku, e);
        } catch {
        }
    }
    var Ze = Math.clz32 ? Math.clz32 : W1, X1 = Math.log, V1 = Math.LN2;
    function W1(e) {
      return e >>>= 0, e === 0 ? 32 : 31 - (X1(e) / V1 | 0) | 0;
    }
    var wo = 256, vo = 262144, Io = 4194304;
    function Ut(e) {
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
      var u = 0, o = e.suspendedLanes, s = e.pingedLanes;
      e = e.warmLanes;
      var f = l & 134217727;
      return f !== 0 ? (l = f & ~o, l !== 0 ? u = Ut(l) : (s &= f, s !== 0 ? u = Ut(s) : t || (t = f & ~e, t !== 0 && (u = Ut(t))))) : (f = l & ~o, f !== 0 ? u = Ut(f) : s !== 0 ? u = Ut(s) : t || (t = l & ~e, t !== 0 && (u = Ut(t)))), u === 0 ? 0 : a !== 0 && a !== u && (a & o) === 0 && (o = u & -u, t = a & -a, o >= t || o === 32 && (t & 4194048) !== 0) ? a : u;
    }
    function Yu(e, a) {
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
    function Sc() {
      var e = Io;
      return Io <<= 1, (Io & 62914560) === 0 && (Io = 4194304), e;
    }
    function Cf(e) {
      for (var a = [], t = 0; 31 > t; t++) a.push(e);
      return a;
    }
    function ju(e, a) {
      e.pendingLanes |= a, a !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
    }
    function Y1(e, a, t, l, u, o) {
      var s = e.pendingLanes;
      e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= t, e.entangledLanes &= t, e.errorRecoveryDisabledLanes &= t, e.shellSuspendCounter = 0;
      var f = e.entanglements, i = e.expirationTimes, r = e.hiddenUpdates;
      for (t = s & ~t; 0 < t; ) {
        var g = 31 - Ze(t), L = 1 << g;
        f[g] = 0, i[g] = -1;
        var d = r[g];
        if (d !== null)
          for (r[g] = null, g = 0; g < d.length; g++) {
            var m = d[g];
            m !== null && (m.lane &= -536870913);
          }
        t &= ~L;
      }
      l !== 0 && Cc(e, l, 0), o !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= o & ~(s & ~a));
    }
    function Cc(e, a, t) {
      e.pendingLanes |= a, e.suspendedLanes &= ~a;
      var l = 31 - Ze(a);
      e.entangledLanes |= a, e.entanglements[l] = e.entanglements[l] | 1073741824 | t & 261930;
    }
    function bc(e, a) {
      var t = e.entangledLanes |= a;
      for (e = e.entanglements; t; ) {
        var l = 31 - Ze(t), u = 1 << l;
        u & a | e[l] & a && (e[l] |= a), t &= ~u;
      }
    }
    function wc(e, a) {
      var t = a & -a;
      return t = (t & 42) !== 0 ? 1 : Yi(t), (t & (e.suspendedLanes | a)) !== 0 ? 0 : t;
    }
    function Yi(e) {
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
    function ji(e) {
      return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
    }
    function vc() {
      var e = _.p;
      return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Km(e.type));
    }
    function Gd(e, a) {
      var t = _.p;
      try {
        return _.p = e, a();
      } finally {
        _.p = t;
      }
    }
    var It = Math.random().toString(36).slice(2), Ie = "__reactFiber$" + It, Ge = "__reactProps$" + It, Gl = "__reactContainer$" + It, ui = "__reactEvents$" + It, j1 = "__reactListeners$" + It, Z1 = "__reactHandles$" + It, _d = "__reactResources$" + It, Zu = "__reactMarker$" + It;
    function Zi(e) {
      delete e[Ie], delete e[Ge], delete e[ui], delete e[j1], delete e[Z1];
    }
    function ml(e) {
      var a = e[Ie];
      if (a) return a;
      for (var t = e.parentNode; t; ) {
        if (a = t[Gl] || t[Ie]) {
          if (t = a.alternate, a.child !== null || t !== null && t.child !== null)
            for (e = Jn(e); e !== null; ) {
              if (t = e[Ie]) return t;
              e = Jn(e);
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
    function Lu(e) {
      var a = e.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return e.stateNode;
      throw Error(b(33));
    }
    function vl(e) {
      var a = e[_d];
      return a || (a = e[_d] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), a;
    }
    function be(e) {
      e[Zu] = !0;
    }
    var Ic = /* @__PURE__ */ new Set(), kc = {};
    function Yt(e, a) {
      Rl(e, a), Rl(e + "Capture", a);
    }
    function Rl(e, a) {
      for (kc[e] = a, e = 0; e < a.length; e++)
        Ic.add(a[e]);
    }
    var Q1 = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), Xd = {}, Vd = {};
    function J1(e) {
      return li.call(Vd, e) ? !0 : li.call(Xd, e) ? !1 : Q1.test(e) ? Vd[e] = !0 : (Xd[e] = !0, !1);
    }
    function Po(e, a, t) {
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
    function ko(e, a, t) {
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
    function Ac(e) {
      var a = e.type;
      return (e = e.nodeName) && e.toLowerCase() === "input" && (a === "checkbox" || a === "radio");
    }
    function $1(e, a, t) {
      var l = Object.getOwnPropertyDescriptor(
        e.constructor.prototype,
        a
      );
      if (!e.hasOwnProperty(a) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
        var u = l.get, o = l.set;
        return Object.defineProperty(e, a, {
          configurable: !0,
          get: function() {
            return u.call(this);
          },
          set: function(s) {
            t = "" + s, o.call(this, s);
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
    function oi(e) {
      if (!e._valueTracker) {
        var a = Ac(e) ? "checked" : "value";
        e._valueTracker = $1(
          e,
          a,
          "" + e[a]
        );
      }
    }
    function Mc(e) {
      if (!e) return !1;
      var a = e._valueTracker;
      if (!a) return !0;
      var t = a.getValue(), l = "";
      return e && (l = Ac(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== t ? (a.setValue(e), !0) : !1;
    }
    function os(e) {
      if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var e0 = /[\n"\\]/g;
    function oa(e) {
      return e.replace(
        e0,
        function(a) {
          return "\\" + a.charCodeAt(0).toString(16) + " ";
        }
      );
    }
    function si(e, a, t, l, u, o, s, f) {
      e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), a != null ? s === "number" ? (a === 0 && e.value === "" || e.value != a) && (e.value = "" + ta(a)) : e.value !== "" + ta(a) && (e.value = "" + ta(a)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), a != null ? fi(e, s, ta(a)) : t != null ? fi(e, s, ta(t)) : l != null && e.removeAttribute("value"), u == null && o != null && (e.defaultChecked = !!o), u != null && (e.checked = u && typeof u != "function" && typeof u != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.name = "" + ta(f) : e.removeAttribute("name");
    }
    function Tc(e, a, t, l, u, o, s, f) {
      if (o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.type = o), a != null || t != null) {
        if (!(o !== "submit" && o !== "reset" || a != null)) {
          oi(e);
          return;
        }
        t = t != null ? "" + ta(t) : "", a = a != null ? "" + ta(a) : t, f || a === e.value || (e.value = a), e.defaultValue = a;
      }
      l = l ?? u, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = f ? e.checked : !!l, e.defaultChecked = !!l, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), oi(e);
    }
    function fi(e, a, t) {
      a === "number" && os(e.ownerDocument) === e || e.defaultValue === "" + t || (e.defaultValue = "" + t);
    }
    function Il(e, a, t, l) {
      if (e = e.options, a) {
        a = {};
        for (var u = 0; u < t.length; u++)
          a["$" + t[u]] = !0;
        for (t = 0; t < e.length; t++)
          u = a.hasOwnProperty("$" + e[t].value), e[t].selected !== u && (e[t].selected = u), u && l && (e[t].defaultSelected = !0);
      } else {
        for (t = "" + ta(t), a = null, u = 0; u < e.length; u++) {
          if (e[u].value === t) {
            e[u].selected = !0, l && (e[u].defaultSelected = !0);
            return;
          }
          a !== null || e[u].disabled || (a = e[u]);
        }
        a !== null && (a.selected = !0);
      }
    }
    function Bc(e, a, t) {
      if (a != null && (a = "" + ta(a), a !== e.value && (e.value = a), t == null)) {
        e.defaultValue !== a && (e.defaultValue = a);
        return;
      }
      e.defaultValue = t != null ? "" + ta(t) : "";
    }
    function Dc(e, a, t, l) {
      if (a == null) {
        if (l != null) {
          if (t != null) throw Error(b(92));
          if (hu(l)) {
            if (1 < l.length) throw Error(b(93));
            l = l[0];
          }
          t = l;
        }
        t == null && (t = ""), a = t;
      }
      t = ta(a), e.defaultValue = t, l = e.textContent, l === t && l !== "" && l !== null && (e.value = l), oi(e);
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
    function Wd(e, a, t) {
      var l = a.indexOf("--") === 0;
      t == null || typeof t == "boolean" || t === "" ? l ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "" : l ? e.setProperty(a, t) : typeof t != "number" || t === 0 || a0.has(a) ? a === "float" ? e.cssFloat = t : e[a] = ("" + t).trim() : e[a] = t + "px";
    }
    function Rc(e, a, t) {
      if (a != null && typeof a != "object")
        throw Error(b(62));
      if (e = e.style, t != null) {
        for (var l in t)
          !t.hasOwnProperty(l) || a != null && a.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
        for (var u in a)
          l = a[u], a.hasOwnProperty(u) && t[u] !== l && Wd(e, u, l);
      } else
        for (var o in a)
          a.hasOwnProperty(o) && Wd(e, o, a[o]);
    }
    function Qi(e) {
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
    function Fo(e) {
      return l0.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
    }
    function za() {
    }
    var ii = null;
    function Ji(e) {
      return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
    }
    var hl = null, kl = null;
    function Kd(e) {
      var a = _l(e);
      if (a && (e = a.stateNode)) {
        var t = e[Ge] || null;
        e: switch (e = a.stateNode, a.type) {
          case "input":
            if (si(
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
                'input[name="' + oa(
                  "" + a
                ) + '"][type="radio"]'
              ), a = 0; a < t.length; a++) {
                var l = t[a];
                if (l !== e && l.form === e.form) {
                  var u = l[Ge] || null;
                  if (!u) throw Error(b(90));
                  si(
                    l,
                    u.value,
                    u.defaultValue,
                    u.defaultValue,
                    u.checked,
                    u.defaultChecked,
                    u.type,
                    u.name
                  );
                }
              }
              for (a = 0; a < t.length; a++)
                l = t[a], l.form === e.form && Mc(l);
            }
            break e;
          case "textarea":
            Bc(e, t.value, t.defaultValue);
            break e;
          case "select":
            a = t.value, a != null && Il(e, !!t.multiple, a, !1);
        }
      }
    }
    var bf = !1;
    function Oc(e, a, t) {
      if (bf) return e(a, t);
      bf = !0;
      try {
        var l = e(a);
        return l;
      } finally {
        if (bf = !1, (hl !== null || kl !== null) && (Gs(), hl && (a = hl, e = kl, kl = hl = null, Kd(a), e)))
          for (a = 0; a < e.length; a++) Kd(e[a]);
      }
    }
    function Ou(e, a) {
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
    var _a = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ri = !1;
    if (_a)
      try {
        fl = {}, Object.defineProperty(fl, "passive", {
          get: function() {
            ri = !0;
          }
        }), window.addEventListener("test", fl, fl), window.removeEventListener("test", fl, fl);
      } catch {
        ri = !1;
      }
    var fl, it = null, $i = null, Go = null;
    function Ec() {
      if (Go) return Go;
      var e, a = $i, t = a.length, l, u = "value" in it ? it.value : it.textContent, o = u.length;
      for (e = 0; e < t && a[e] === u[e]; e++) ;
      var s = t - e;
      for (l = 1; l <= s && a[t - l] === u[o - l]; l++) ;
      return Go = u.slice(e, 1 < l ? 1 - l : void 0);
    }
    function _o(e) {
      var a = e.keyCode;
      return "charCode" in e ? (e = e.charCode, e === 0 && a === 13 && (e = 13)) : e = a, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
    }
    function Ao() {
      return !0;
    }
    function Yd() {
      return !1;
    }
    function _e(e) {
      function a(t, l, u, o, s) {
        this._reactName = t, this._targetInst = u, this.type = l, this.nativeEvent = o, this.target = s, this.currentTarget = null;
        for (var f in e)
          e.hasOwnProperty(f) && (t = e[f], this[f] = t ? t(o) : o[f]);
        return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Ao : Yd, this.isPropagationStopped = Yd, this;
      }
      return ae(a.prototype, {
        preventDefault: function() {
          this.defaultPrevented = !0;
          var t = this.nativeEvent;
          t && (t.preventDefault ? t.preventDefault() : typeof t.returnValue != "unknown" && (t.returnValue = !1), this.isDefaultPrevented = Ao);
        },
        stopPropagation: function() {
          var t = this.nativeEvent;
          t && (t.stopPropagation ? t.stopPropagation() : typeof t.cancelBubble != "unknown" && (t.cancelBubble = !0), this.isPropagationStopped = Ao);
        },
        persist: function() {
        },
        isPersistent: Ao
      }), a;
    }
    var jt = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function(e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0
    }, Ds = _e(jt), Qu = ae({}, jt, { view: 0, detail: 0 }), u0 = _e(Qu), wf, vf, iu, Rs = ae({}, Qu, {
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
      getModifierState: er,
      button: 0,
      buttons: 0,
      relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
      },
      movementX: function(e) {
        return "movementX" in e ? e.movementX : (e !== iu && (iu && e.type === "mousemove" ? (wf = e.screenX - iu.screenX, vf = e.screenY - iu.screenY) : vf = wf = 0, iu = e), wf);
      },
      movementY: function(e) {
        return "movementY" in e ? e.movementY : vf;
      }
    }), jd = _e(Rs), o0 = ae({}, Rs, { dataTransfer: 0 }), s0 = _e(o0), f0 = ae({}, Qu, { relatedTarget: 0 }), If = _e(f0), i0 = ae({}, jt, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), r0 = _e(i0), d0 = ae({}, jt, {
      clipboardData: function(e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      }
    }), n0 = _e(d0), c0 = ae({}, jt, { data: 0 }), Zd = _e(c0), p0 = {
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
    function L0(e) {
      var a = this.nativeEvent;
      return a.getModifierState ? a.getModifierState(e) : (e = h0[e]) ? !!a[e] : !1;
    }
    function er() {
      return L0;
    }
    var g0 = ae({}, Qu, {
      key: function(e) {
        if (e.key) {
          var a = p0[e.key] || e.key;
          if (a !== "Unidentified") return a;
        }
        return e.type === "keypress" ? (e = _o(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? m0[e.keyCode] || "Unidentified" : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: er,
      charCode: function(e) {
        return e.type === "keypress" ? _o(e) : 0;
      },
      keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function(e) {
        return e.type === "keypress" ? _o(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      }
    }), x0 = _e(g0), y0 = ae({}, Rs, {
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
    }), Qd = _e(y0), S0 = ae({}, Qu, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: er
    }), C0 = _e(S0), b0 = ae({}, jt, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), w0 = _e(b0), v0 = ae({}, Rs, {
      deltaX: function(e) {
        return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
      },
      deltaY: function(e) {
        return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
      },
      deltaZ: 0,
      deltaMode: 0
    }), I0 = _e(v0), k0 = ae({}, jt, {
      newState: 0,
      oldState: 0
    }), A0 = _e(k0), M0 = [9, 13, 27, 32], ar = _a && "CompositionEvent" in window, yu = null;
    _a && "documentMode" in document && (yu = document.documentMode);
    var T0 = _a && "TextEvent" in window && !yu, Uc = _a && (!ar || yu && 8 < yu && 11 >= yu), Jd = " ", $d = !1;
    function Hc(e, a) {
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
    function qc(e) {
      return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
    }
    var Ll = !1;
    function B0(e, a) {
      switch (e) {
        case "compositionend":
          return qc(a);
        case "keypress":
          return a.which !== 32 ? null : ($d = !0, Jd);
        case "textInput":
          return e = a.data, e === Jd && $d ? null : e;
        default:
          return null;
      }
    }
    function D0(e, a) {
      if (Ll)
        return e === "compositionend" || !ar && Hc(e, a) ? (e = Ec(), Go = $i = it = null, Ll = !1, e) : null;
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
    function en(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a === "input" ? !!R0[e.type] : a === "textarea";
    }
    function zc(e, a, t, l) {
      hl ? kl ? kl.push(l) : kl = [l] : hl = l, a = ws(a, "onChange"), 0 < a.length && (t = new Ds(
        "onChange",
        "change",
        null,
        t,
        l
      ), e.push({ event: t, listeners: a }));
    }
    var Su = null, Eu = null;
    function O0(e) {
      Om(e, 0);
    }
    function Os(e) {
      var a = Lu(e);
      if (Mc(a)) return e;
    }
    function an(e, a) {
      if (e === "change") return a;
    }
    var Nc = !1;
    _a && (_a ? (To = "oninput" in document, To || (kf = document.createElement("div"), kf.setAttribute("oninput", "return;"), To = typeof kf.oninput == "function"), Mo = To) : Mo = !1, Nc = Mo && (!document.documentMode || 9 < document.documentMode));
    var Mo, To, kf;
    function tn() {
      Su && (Su.detachEvent("onpropertychange", Pc), Eu = Su = null);
    }
    function Pc(e) {
      if (e.propertyName === "value" && Os(Eu)) {
        var a = [];
        zc(
          a,
          Eu,
          e,
          Ji(e)
        ), Oc(O0, a);
      }
    }
    function E0(e, a, t) {
      e === "focusin" ? (tn(), Su = a, Eu = t, Su.attachEvent("onpropertychange", Pc)) : e === "focusout" && tn();
    }
    function U0(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Os(Eu);
    }
    function H0(e, a) {
      if (e === "click") return Os(a);
    }
    function q0(e, a) {
      if (e === "input" || e === "change")
        return Os(a);
    }
    function z0(e, a) {
      return e === a && (e !== 0 || 1 / e === 1 / a) || e !== e && a !== a;
    }
    var Je = typeof Object.is == "function" ? Object.is : z0;
    function Uu(e, a) {
      if (Je(e, a)) return !0;
      if (typeof e != "object" || e === null || typeof a != "object" || a === null)
        return !1;
      var t = Object.keys(e), l = Object.keys(a);
      if (t.length !== l.length) return !1;
      for (l = 0; l < t.length; l++) {
        var u = t[l];
        if (!li.call(a, u) || !Je(e[u], a[u]))
          return !1;
      }
      return !0;
    }
    function ln(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function un(e, a) {
      var t = ln(e);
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
        t = ln(t);
      }
    }
    function Fc(e, a) {
      return e && a ? e === a ? !0 : e && e.nodeType === 3 ? !1 : a && a.nodeType === 3 ? Fc(e, a.parentNode) : "contains" in e ? e.contains(a) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(a) & 16) : !1 : !1;
    }
    function Gc(e) {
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
    function tr(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a && (a === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || a === "textarea" || e.contentEditable === "true");
    }
    var N0 = _a && "documentMode" in document && 11 >= document.documentMode, gl = null, di = null, Cu = null, ni = !1;
    function on(e, a, t) {
      var l = t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
      ni || gl == null || gl !== os(l) || (l = gl, "selectionStart" in l && tr(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
        anchorNode: l.anchorNode,
        anchorOffset: l.anchorOffset,
        focusNode: l.focusNode,
        focusOffset: l.focusOffset
      }), Cu && Uu(Cu, l) || (Cu = l, l = ws(di, "onSelect"), 0 < l.length && (a = new Ds(
        "onSelect",
        "select",
        null,
        a,
        t
      ), e.push({ event: a, listeners: l }), a.target = gl)));
    }
    function Ot(e, a) {
      var t = {};
      return t[e.toLowerCase()] = a.toLowerCase(), t["Webkit" + e] = "webkit" + a, t["Moz" + e] = "moz" + a, t;
    }
    var xl = {
      animationend: Ot("Animation", "AnimationEnd"),
      animationiteration: Ot("Animation", "AnimationIteration"),
      animationstart: Ot("Animation", "AnimationStart"),
      transitionrun: Ot("Transition", "TransitionRun"),
      transitionstart: Ot("Transition", "TransitionStart"),
      transitioncancel: Ot("Transition", "TransitionCancel"),
      transitionend: Ot("Transition", "TransitionEnd")
    }, Af = {}, _c = {};
    _a && (_c = document.createElement("div").style, "AnimationEvent" in window || (delete xl.animationend.animation, delete xl.animationiteration.animation, delete xl.animationstart.animation), "TransitionEvent" in window || delete xl.transitionend.transition);
    function Zt(e) {
      if (Af[e]) return Af[e];
      if (!xl[e]) return e;
      var a = xl[e], t;
      for (t in a)
        if (a.hasOwnProperty(t) && t in _c)
          return Af[e] = a[t];
      return e;
    }
    var Xc = Zt("animationend"), Vc = Zt("animationiteration"), Wc = Zt("animationstart"), P0 = Zt("transitionrun"), F0 = Zt("transitionstart"), G0 = Zt("transitioncancel"), Kc = Zt("transitionend"), Yc = /* @__PURE__ */ new Map(), ci = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
    ci.push("scrollEnd");
    function ma(e, a) {
      Yc.set(e, a), Yt(a, [e]);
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
    }, aa = [], yl = 0, lr = 0;
    function Es() {
      for (var e = yl, a = lr = yl = 0; a < e; ) {
        var t = aa[a];
        aa[a++] = null;
        var l = aa[a];
        aa[a++] = null;
        var u = aa[a];
        aa[a++] = null;
        var o = aa[a];
        if (aa[a++] = null, l !== null && u !== null) {
          var s = l.pending;
          s === null ? u.next = u : (u.next = s.next, s.next = u), l.pending = u;
        }
        o !== 0 && jc(t, u, o);
      }
    }
    function Us(e, a, t, l) {
      aa[yl++] = e, aa[yl++] = a, aa[yl++] = t, aa[yl++] = l, lr |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
    }
    function ur(e, a, t, l) {
      return Us(e, a, t, l), fs(e);
    }
    function Qt(e, a) {
      return Us(e, null, null, a), fs(e);
    }
    function jc(e, a, t) {
      e.lanes |= t;
      var l = e.alternate;
      l !== null && (l.lanes |= t);
      for (var u = !1, o = e.return; o !== null; )
        o.childLanes |= t, l = o.alternate, l !== null && (l.childLanes |= t), o.tag === 22 && (e = o.stateNode, e === null || e._visibility & 1 || (u = !0)), e = o, o = o.return;
      return e.tag === 3 ? (o = e.stateNode, u && a !== null && (u = 31 - Ze(t), e = o.hiddenUpdates, l = e[u], l === null ? e[u] = [a] : l.push(a), a.lane = t | 536870912), o) : null;
    }
    function fs(e) {
      if (50 < Bu)
        throw Bu = 0, Oi = null, Error(b(185));
      for (var a = e.return; a !== null; )
        e = a, a = e.return;
      return e.tag === 3 ? e.stateNode : null;
    }
    var Sl = {};
    function _0(e, a, t, l) {
      this.tag = e, this.key = t, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = a, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function We(e, a, t, l) {
      return new _0(e, a, t, l);
    }
    function or(e) {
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
    function Zc(e, a) {
      e.flags &= 65011714;
      var t = e.alternate;
      return t === null ? (e.childLanes = 0, e.lanes = a, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, e.type = t.type, a = t.dependencies, e.dependencies = a === null ? null : {
        lanes: a.lanes,
        firstContext: a.firstContext
      }), e;
    }
    function Xo(e, a, t, l, u, o) {
      var s = 0;
      if (l = e, typeof e == "function") or(e) && (s = 1);
      else if (typeof e == "string")
        s = WL(
          e,
          t,
          wa.current
        ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
      else
        e: switch (e) {
          case $f:
            return e = We(31, t, a, u), e.elementType = $f, e.lanes = o, e;
          case cl:
            return Nt(t.children, u, o, a);
          case hc:
            s = 8, u |= 24;
            break;
          case Zf:
            return e = We(12, t, a, u | 2), e.elementType = Zf, e.lanes = o, e;
          case Qf:
            return e = We(13, t, a, u), e.elementType = Qf, e.lanes = o, e;
          case Jf:
            return e = We(19, t, a, u), e.elementType = Jf, e.lanes = o, e;
          default:
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case qa:
                  s = 10;
                  break e;
                case Lc:
                  s = 9;
                  break e;
                case Vi:
                  s = 11;
                  break e;
                case Wi:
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
      return a = We(s, t, a, u), a.elementType = e, a.type = l, a.lanes = o, a;
    }
    function Nt(e, a, t, l) {
      return e = We(7, e, l, a), e.lanes = t, e;
    }
    function Mf(e, a, t) {
      return e = We(6, e, null, a), e.lanes = t, e;
    }
    function Qc(e) {
      var a = We(18, null, null, 0);
      return a.stateNode = e, a;
    }
    function Tf(e, a, t) {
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
    var sn = /* @__PURE__ */ new WeakMap();
    function sa(e, a) {
      if (typeof e == "object" && e !== null) {
        var t = sn.get(e);
        return t !== void 0 ? t : (a = {
          value: e,
          source: a,
          stack: Fd(a)
        }, sn.set(e, a), a);
      }
      return {
        value: e,
        source: a,
        stack: Fd(a)
      };
    }
    var Cl = [], bl = 0, is = null, Hu = 0, la = [], ua = 0, Ct = null, Sa = 1, Ca = "";
    function Ua(e, a) {
      Cl[bl++] = Hu, Cl[bl++] = is, is = e, Hu = a;
    }
    function Jc(e, a, t) {
      la[ua++] = Sa, la[ua++] = Ca, la[ua++] = Ct, Ct = e;
      var l = Sa;
      e = Ca;
      var u = 32 - Ze(l) - 1;
      l &= ~(1 << u), t += 1;
      var o = 32 - Ze(a) + u;
      if (30 < o) {
        var s = u - u % 5;
        o = (l & (1 << s) - 1).toString(32), l >>= s, u -= s, Sa = 1 << 32 - Ze(a) + u | t << u | l, Ca = o + e;
      } else
        Sa = 1 << o | t << u | l, Ca = e;
    }
    function sr(e) {
      e.return !== null && (Ua(e, 1), Jc(e, 1, 0));
    }
    function fr(e) {
      for (; e === is; )
        is = Cl[--bl], Cl[bl] = null, Hu = Cl[--bl], Cl[bl] = null;
      for (; e === Ct; )
        Ct = la[--ua], la[ua] = null, Ca = la[--ua], la[ua] = null, Sa = la[--ua], la[ua] = null;
    }
    function $c(e, a) {
      la[ua++] = Sa, la[ua++] = Ca, la[ua++] = Ct, Sa = a.id, Ca = a.overflow, Ct = e;
    }
    var ke = null, ee = null, F = !1, pt = null, fa = !1, pi = Error(b(519));
    function bt(e) {
      var a = Error(
        b(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
          ""
        )
      );
      throw qu(sa(a, e)), pi;
    }
    function fn(e) {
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
          for (t = 0; t < Fu.length; t++)
            z(Fu[t], a);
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
          z("invalid", a), Tc(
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
          z("invalid", a), Dc(a, l.value, l.defaultValue, l.children);
      }
      t = l.children, typeof t != "string" && typeof t != "number" && typeof t != "bigint" || a.textContent === "" + t || l.suppressHydrationWarning === !0 || Um(a.textContent, t) ? (l.popover != null && (z("beforetoggle", a), z("toggle", a)), l.onScroll != null && z("scroll", a), l.onScrollEnd != null && z("scrollend", a), l.onClick != null && (a.onclick = za), a = !0) : a = !1, a || bt(e, !0);
    }
    function rn(e) {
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
    function il(e) {
      if (e !== ke) return !1;
      if (!F) return rn(e), F = !0, !1;
      var a = e.tag, t;
      if ((t = a !== 3 && a !== 27) && ((t = a === 5) && (t = e.type, t = !(t !== "form" && t !== "button") || zi(e.type, e.memoizedProps)), t = !t), t && ee && bt(e), rn(e), a === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(b(317));
        ee = Qn(e);
      } else if (a === 31) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(b(317));
        ee = Qn(e);
      } else
        a === 27 ? (a = ee, kt(e.type) ? (e = Gi, Gi = null, ee = e) : ee = a) : ee = ke ? ra(e.stateNode.nextSibling) : null;
      return !0;
    }
    function _t() {
      ee = ke = null, F = !1;
    }
    function Bf() {
      var e = pt;
      return e !== null && (Pe === null ? Pe = e : Pe.push.apply(
        Pe,
        e
      ), pt = null), e;
    }
    function qu(e) {
      pt === null ? pt = [e] : pt.push(e);
    }
    var mi = va(null), Jt = null, Na = null;
    function lt(e, a, t) {
      Z(mi, a._currentValue), a._currentValue = t;
    }
    function Fa(e) {
      e._currentValue = mi.current, we(mi);
    }
    function hi(e, a, t) {
      for (; e !== null; ) {
        var l = e.alternate;
        if ((e.childLanes & a) !== a ? (e.childLanes |= a, l !== null && (l.childLanes |= a)) : l !== null && (l.childLanes & a) !== a && (l.childLanes |= a), e === t) break;
        e = e.return;
      }
    }
    function Li(e, a, t, l) {
      var u = e.child;
      for (u !== null && (u.return = e); u !== null; ) {
        var o = u.dependencies;
        if (o !== null) {
          var s = u.child;
          o = o.firstContext;
          e: for (; o !== null; ) {
            var f = o;
            o = u;
            for (var i = 0; i < a.length; i++)
              if (f.context === a[i]) {
                o.lanes |= t, f = o.alternate, f !== null && (f.lanes |= t), hi(
                  o.return,
                  t,
                  e
                ), l || (s = null);
                break e;
              }
            o = f.next;
          }
        } else if (u.tag === 18) {
          if (s = u.return, s === null) throw Error(b(341));
          s.lanes |= t, o = s.alternate, o !== null && (o.lanes |= t), hi(s, t, e), s = null;
        } else s = u.child;
        if (s !== null) s.return = u;
        else
          for (s = u; s !== null; ) {
            if (s === e) {
              s = null;
              break;
            }
            if (u = s.sibling, u !== null) {
              u.return = s.return, s = u;
              break;
            }
            s = s.return;
          }
        u = s;
      }
    }
    function Xl(e, a, t, l) {
      e = null;
      for (var u = a, o = !1; u !== null; ) {
        if (!o) {
          if ((u.flags & 524288) !== 0) o = !0;
          else if ((u.flags & 262144) !== 0) break;
        }
        if (u.tag === 10) {
          var s = u.alternate;
          if (s === null) throw Error(b(387));
          if (s = s.memoizedProps, s !== null) {
            var f = u.type;
            Je(u.pendingProps.value, s.value) || (e !== null ? e.push(f) : e = [f]);
          }
        } else if (u === as.current) {
          if (s = u.alternate, s === null) throw Error(b(387));
          s.memoizedState.memoizedState !== u.memoizedState.memoizedState && (e !== null ? e.push(_u) : e = [_u]);
        }
        u = u.return;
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
      return ep(Jt, e);
    }
    function Bo(e, a) {
      return Jt === null && Xt(e), ep(e, a);
    }
    function ep(e, a) {
      var t = a._currentValue;
      if (a = { context: a, memoizedValue: t, next: null }, Na === null) {
        if (e === null) throw Error(b(308));
        Na = a, e.dependencies = { lanes: 0, firstContext: a }, e.flags |= 524288;
      } else Na = Na.next = a;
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
    }, V0 = Le.unstable_scheduleCallback, W0 = Le.unstable_NormalPriority, ce = {
      $$typeof: qa,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0
    };
    function ir() {
      return {
        controller: new X0(),
        data: /* @__PURE__ */ new Map(),
        refCount: 0
      };
    }
    function Ju(e) {
      e.refCount--, e.refCount === 0 && V0(W0, function() {
        e.controller.abort();
      });
    }
    var bu = null, gi = 0, El = 0, Al = null;
    function K0(e, a) {
      if (bu === null) {
        var t = bu = [];
        gi = 0, El = Or(), Al = {
          status: "pending",
          value: void 0,
          then: function(l) {
            t.push(l);
          }
        };
      }
      return gi++, a.then(dn, dn), a;
    }
    function dn() {
      if (--gi === 0 && bu !== null) {
        Al !== null && (Al.status = "fulfilled");
        var e = bu;
        bu = null, El = 0, Al = null;
        for (var a = 0; a < e.length; a++) (0, e[a])();
      }
    }
    function Y0(e, a) {
      var t = [], l = {
        status: "pending",
        value: null,
        reason: null,
        then: function(u) {
          t.push(u);
        }
      };
      return e.then(
        function() {
          l.status = "fulfilled", l.value = a;
          for (var u = 0; u < t.length; u++) (0, t[u])(a);
        },
        function(u) {
          for (l.status = "rejected", l.reason = u, u = 0; u < t.length; u++)
            (0, t[u])(void 0);
        }
      ), l;
    }
    var nn = B.S;
    B.S = function(e, a) {
      mm = Ye(), typeof a == "object" && a !== null && typeof a.then == "function" && K0(e, a), nn !== null && nn(e, a);
    };
    var Pt = va(null);
    function rr() {
      var e = Pt.current;
      return e !== null ? e : j.pooledCache;
    }
    function Vo(e, a) {
      a === null ? Z(Pt, Pt.current) : Z(Pt, a.pool);
    }
    function ap() {
      var e = rr();
      return e === null ? null : { parent: ce._currentValue, pool: e };
    }
    var Vl = Error(b(460)), dr = Error(b(474)), Hs = Error(b(542)), ds = { then: function() {
    } };
    function cn(e) {
      return e = e.status, e === "fulfilled" || e === "rejected";
    }
    function tp(e, a, t) {
      switch (t = e[t], t === void 0 ? e.push(a) : t !== a && (a.then(za, za), a = t), a.status) {
        case "fulfilled":
          return a.value;
        case "rejected":
          throw e = a.reason, mn(e), e;
        default:
          if (typeof a.status == "string") a.then(za, za);
          else {
            if (e = j, e !== null && 100 < e.shellSuspendCounter)
              throw Error(b(482));
            e = a, e.status = "pending", e.then(
              function(l) {
                if (a.status === "pending") {
                  var u = a;
                  u.status = "fulfilled", u.value = l;
                }
              },
              function(l) {
                if (a.status === "pending") {
                  var u = a;
                  u.status = "rejected", u.reason = l;
                }
              }
            );
          }
          switch (a.status) {
            case "fulfilled":
              return a.value;
            case "rejected":
              throw e = a.reason, mn(e), e;
          }
          throw Ft = a, Vl;
      }
    }
    function Ht(e) {
      try {
        var a = e._init;
        return a(e._payload);
      } catch (t) {
        throw t !== null && typeof t == "object" && typeof t.then == "function" ? (Ft = t, Vl) : t;
      }
    }
    var Ft = null;
    function pn() {
      if (Ft === null) throw Error(b(459));
      var e = Ft;
      return Ft = null, e;
    }
    function mn(e) {
      if (e === Vl || e === Hs)
        throw Error(b(483));
    }
    var Ml = null, zu = 0;
    function Do(e) {
      var a = zu;
      return zu += 1, Ml === null && (Ml = []), tp(Ml, e, a);
    }
    function ru(e, a) {
      a = a.props.ref, e.ref = a !== void 0 ? a : null;
    }
    function Ro(e, a) {
      throw a.$$typeof === E1 ? Error(b(525)) : (e = Object.prototype.toString.call(a), Error(
        b(
          31,
          e === "[object Object]" ? "object with keys {" + Object.keys(a).join(", ") + "}" : e
        )
      ));
    }
    function lp(e) {
      function a(p, n) {
        if (e) {
          var x = p.deletions;
          x === null ? (p.deletions = [n], p.flags |= 16) : x.push(n);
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
      function u(p, n) {
        return p = Pa(p, n), p.index = 0, p.sibling = null, p;
      }
      function o(p, n, x) {
        return p.index = x, e ? (x = p.alternate, x !== null ? (x = x.index, x < n ? (p.flags |= 67108866, n) : x) : (p.flags |= 67108866, n)) : (p.flags |= 1048576, n);
      }
      function s(p) {
        return e && p.alternate === null && (p.flags |= 67108866), p;
      }
      function f(p, n, x, y) {
        return n === null || n.tag !== 6 ? (n = Mf(x, p.mode, y), n.return = p, n) : (n = u(n, x), n.return = p, n);
      }
      function i(p, n, x, y) {
        var A = x.type;
        return A === cl ? g(
          p,
          n,
          x.props.children,
          y,
          x.key
        ) : n !== null && (n.elementType === A || typeof A == "object" && A !== null && A.$$typeof === at && Ht(A) === n.type) ? (n = u(n, x.props), ru(n, x), n.return = p, n) : (n = Xo(
          x.type,
          x.key,
          x.props,
          null,
          p.mode,
          y
        ), ru(n, x), n.return = p, n);
      }
      function r(p, n, x, y) {
        return n === null || n.tag !== 4 || n.stateNode.containerInfo !== x.containerInfo || n.stateNode.implementation !== x.implementation ? (n = Tf(x, p.mode, y), n.return = p, n) : (n = u(n, x.children || []), n.return = p, n);
      }
      function g(p, n, x, y, A) {
        return n === null || n.tag !== 7 ? (n = Nt(
          x,
          p.mode,
          y,
          A
        ), n.return = p, n) : (n = u(n, x), n.return = p, n);
      }
      function L(p, n, x) {
        if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint")
          return n = Mf(
            "" + n,
            p.mode,
            x
          ), n.return = p, n;
        if (typeof n == "object" && n !== null) {
          switch (n.$$typeof) {
            case bo:
              return x = Xo(
                n.type,
                n.key,
                n.props,
                null,
                p.mode,
                x
              ), ru(x, n), x.return = p, x;
            case mu:
              return n = Tf(
                n,
                p.mode,
                x
              ), n.return = p, n;
            case at:
              return n = Ht(n), L(p, n, x);
          }
          if (hu(n) || fu(n))
            return n = Nt(
              n,
              p.mode,
              x,
              null
            ), n.return = p, n;
          if (typeof n.then == "function")
            return L(p, Do(n), x);
          if (n.$$typeof === qa)
            return L(
              p,
              Bo(p, n),
              x
            );
          Ro(p, n);
        }
        return null;
      }
      function d(p, n, x, y) {
        var A = n !== null ? n.key : null;
        if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
          return A !== null ? null : f(p, n, "" + x, y);
        if (typeof x == "object" && x !== null) {
          switch (x.$$typeof) {
            case bo:
              return x.key === A ? i(p, n, x, y) : null;
            case mu:
              return x.key === A ? r(p, n, x, y) : null;
            case at:
              return x = Ht(x), d(p, n, x, y);
          }
          if (hu(x) || fu(x))
            return A !== null ? null : g(p, n, x, y, null);
          if (typeof x.then == "function")
            return d(
              p,
              n,
              Do(x),
              y
            );
          if (x.$$typeof === qa)
            return d(
              p,
              n,
              Bo(p, x),
              y
            );
          Ro(p, x);
        }
        return null;
      }
      function m(p, n, x, y, A) {
        if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
          return p = p.get(x) || null, f(n, p, "" + y, A);
        if (typeof y == "object" && y !== null) {
          switch (y.$$typeof) {
            case bo:
              return p = p.get(
                y.key === null ? x : y.key
              ) || null, i(n, p, y, A);
            case mu:
              return p = p.get(
                y.key === null ? x : y.key
              ) || null, r(n, p, y, A);
            case at:
              return y = Ht(y), m(
                p,
                n,
                x,
                y,
                A
              );
          }
          if (hu(y) || fu(y))
            return p = p.get(x) || null, g(n, p, y, A, null);
          if (typeof y.then == "function")
            return m(
              p,
              n,
              x,
              Do(y),
              A
            );
          if (y.$$typeof === qa)
            return m(
              p,
              n,
              x,
              Bo(n, y),
              A
            );
          Ro(n, y);
        }
        return null;
      }
      function S(p, n, x, y) {
        for (var A = null, T = null, v = n, M = n = 0, D = null; v !== null && M < x.length; M++) {
          v.index > M ? (D = v, v = null) : D = v.sibling;
          var R = d(
            p,
            v,
            x[M],
            y
          );
          if (R === null) {
            v === null && (v = D);
            break;
          }
          e && v && R.alternate === null && a(p, v), n = o(R, n, M), T === null ? A = R : T.sibling = R, T = R, v = D;
        }
        if (M === x.length)
          return t(p, v), F && Ua(p, M), A;
        if (v === null) {
          for (; M < x.length; M++)
            v = L(p, x[M], y), v !== null && (n = o(
              v,
              n,
              M
            ), T === null ? A = v : T.sibling = v, T = v);
          return F && Ua(p, M), A;
        }
        for (v = l(v); M < x.length; M++)
          D = m(
            v,
            p,
            M,
            x[M],
            y
          ), D !== null && (e && D.alternate !== null && v.delete(
            D.key === null ? M : D.key
          ), n = o(
            D,
            n,
            M
          ), T === null ? A = D : T.sibling = D, T = D);
        return e && v.forEach(function(Q) {
          return a(p, Q);
        }), F && Ua(p, M), A;
      }
      function w(p, n, x, y) {
        if (x == null) throw Error(b(151));
        for (var A = null, T = null, v = n, M = n = 0, D = null, R = x.next(); v !== null && !R.done; M++, R = x.next()) {
          v.index > M ? (D = v, v = null) : D = v.sibling;
          var Q = d(p, v, R.value, y);
          if (Q === null) {
            v === null && (v = D);
            break;
          }
          e && v && Q.alternate === null && a(p, v), n = o(Q, n, M), T === null ? A = Q : T.sibling = Q, T = Q, v = D;
        }
        if (R.done)
          return t(p, v), F && Ua(p, M), A;
        if (v === null) {
          for (; !R.done; M++, R = x.next())
            R = L(p, R.value, y), R !== null && (n = o(R, n, M), T === null ? A = R : T.sibling = R, T = R);
          return F && Ua(p, M), A;
        }
        for (v = l(v); !R.done; M++, R = x.next())
          R = m(v, p, M, R.value, y), R !== null && (e && R.alternate !== null && v.delete(R.key === null ? M : R.key), n = o(R, n, M), T === null ? A = R : T.sibling = R, T = R);
        return e && v.forEach(function(na) {
          return a(p, na);
        }), F && Ua(p, M), A;
      }
      function I(p, n, x, y) {
        if (typeof x == "object" && x !== null && x.type === cl && x.key === null && (x = x.props.children), typeof x == "object" && x !== null) {
          switch (x.$$typeof) {
            case bo:
              e: {
                for (var A = x.key; n !== null; ) {
                  if (n.key === A) {
                    if (A = x.type, A === cl) {
                      if (n.tag === 7) {
                        t(
                          p,
                          n.sibling
                        ), y = u(
                          n,
                          x.props.children
                        ), y.return = p, p = y;
                        break e;
                      }
                    } else if (n.elementType === A || typeof A == "object" && A !== null && A.$$typeof === at && Ht(A) === n.type) {
                      t(
                        p,
                        n.sibling
                      ), y = u(n, x.props), ru(y, x), y.return = p, p = y;
                      break e;
                    }
                    t(p, n);
                    break;
                  } else a(p, n);
                  n = n.sibling;
                }
                x.type === cl ? (y = Nt(
                  x.props.children,
                  p.mode,
                  y,
                  x.key
                ), y.return = p, p = y) : (y = Xo(
                  x.type,
                  x.key,
                  x.props,
                  null,
                  p.mode,
                  y
                ), ru(y, x), y.return = p, p = y);
              }
              return s(p);
            case mu:
              e: {
                for (A = x.key; n !== null; ) {
                  if (n.key === A)
                    if (n.tag === 4 && n.stateNode.containerInfo === x.containerInfo && n.stateNode.implementation === x.implementation) {
                      t(
                        p,
                        n.sibling
                      ), y = u(n, x.children || []), y.return = p, p = y;
                      break e;
                    } else {
                      t(p, n);
                      break;
                    }
                  else a(p, n);
                  n = n.sibling;
                }
                y = Tf(x, p.mode, y), y.return = p, p = y;
              }
              return s(p);
            case at:
              return x = Ht(x), I(
                p,
                n,
                x,
                y
              );
          }
          if (hu(x))
            return S(
              p,
              n,
              x,
              y
            );
          if (fu(x)) {
            if (A = fu(x), typeof A != "function") throw Error(b(150));
            return x = A.call(x), w(
              p,
              n,
              x,
              y
            );
          }
          if (typeof x.then == "function")
            return I(
              p,
              n,
              Do(x),
              y
            );
          if (x.$$typeof === qa)
            return I(
              p,
              n,
              Bo(p, x),
              y
            );
          Ro(p, x);
        }
        return typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint" ? (x = "" + x, n !== null && n.tag === 6 ? (t(p, n.sibling), y = u(n, x), y.return = p, p = y) : (t(p, n), y = Mf(x, p.mode, y), y.return = p, p = y), s(p)) : t(p, n);
      }
      return function(p, n, x, y) {
        try {
          zu = 0;
          var A = I(
            p,
            n,
            x,
            y
          );
          return Ml = null, A;
        } catch (v) {
          if (v === Vl || v === Hs) throw v;
          var T = We(29, v, null, p.mode);
          return T.lanes = y, T.return = p, T;
        }
      };
    }
    var Vt = lp(!0), up = lp(!1), tt = !1;
    function nr(e) {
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
    function mt(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function ht(e, a, t) {
      var l = e.updateQueue;
      if (l === null) return null;
      if (l = l.shared, (G & 2) !== 0) {
        var u = l.pending;
        return u === null ? a.next = a : (a.next = u.next, u.next = a), l.pending = a, a = fs(e), jc(e, null, t), a;
      }
      return Us(e, l, a, t), fs(e);
    }
    function wu(e, a, t) {
      if (a = a.updateQueue, a !== null && (a = a.shared, (t & 4194048) !== 0)) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, bc(e, t);
      }
    }
    function Df(e, a) {
      var t = e.updateQueue, l = e.alternate;
      if (l !== null && (l = l.updateQueue, t === l)) {
        var u = null, o = null;
        if (t = t.firstBaseUpdate, t !== null) {
          do {
            var s = {
              lane: t.lane,
              tag: t.tag,
              payload: t.payload,
              callback: null,
              next: null
            };
            o === null ? u = o = s : o = o.next = s, t = t.next;
          } while (t !== null);
          o === null ? u = o = a : o = o.next = a;
        } else u = o = a;
        t = {
          baseState: l.baseState,
          firstBaseUpdate: u,
          lastBaseUpdate: o,
          shared: l.shared,
          callbacks: l.callbacks
        }, e.updateQueue = t;
        return;
      }
      e = t.lastBaseUpdate, e === null ? t.firstBaseUpdate = a : e.next = a, t.lastBaseUpdate = a;
    }
    var yi = !1;
    function vu() {
      if (yi) {
        var e = Al;
        if (e !== null) throw e;
      }
    }
    function Iu(e, a, t, l) {
      yi = !1;
      var u = e.updateQueue;
      tt = !1;
      var o = u.firstBaseUpdate, s = u.lastBaseUpdate, f = u.shared.pending;
      if (f !== null) {
        u.shared.pending = null;
        var i = f, r = i.next;
        i.next = null, s === null ? o = r : s.next = r, s = i;
        var g = e.alternate;
        g !== null && (g = g.updateQueue, f = g.lastBaseUpdate, f !== s && (f === null ? g.firstBaseUpdate = r : f.next = r, g.lastBaseUpdate = i));
      }
      if (o !== null) {
        var L = u.baseState;
        s = 0, g = r = i = null, f = o;
        do {
          var d = f.lane & -536870913, m = d !== f.lane;
          if (m ? (P & d) === d : (l & d) === d) {
            d !== 0 && d === El && (yi = !0), g !== null && (g = g.next = {
              lane: 0,
              tag: f.tag,
              payload: f.payload,
              callback: null,
              next: null
            });
            e: {
              var S = e, w = f;
              d = a;
              var I = t;
              switch (w.tag) {
                case 1:
                  if (S = w.payload, typeof S == "function") {
                    L = S.call(I, L, d);
                    break e;
                  }
                  L = S;
                  break e;
                case 3:
                  S.flags = S.flags & -65537 | 128;
                case 0:
                  if (S = w.payload, d = typeof S == "function" ? S.call(I, L, d) : S, d == null) break e;
                  L = ae({}, L, d);
                  break e;
                case 2:
                  tt = !0;
              }
            }
            d = f.callback, d !== null && (e.flags |= 64, m && (e.flags |= 8192), m = u.callbacks, m === null ? u.callbacks = [d] : m.push(d));
          } else
            m = {
              lane: d,
              tag: f.tag,
              payload: f.payload,
              callback: f.callback,
              next: null
            }, g === null ? (r = g = m, i = L) : g = g.next = m, s |= d;
          if (f = f.next, f === null) {
            if (f = u.shared.pending, f === null)
              break;
            m = f, f = m.next, m.next = null, u.lastBaseUpdate = m, u.shared.pending = null;
          }
        } while (!0);
        g === null && (i = L), u.baseState = i, u.firstBaseUpdate = r, u.lastBaseUpdate = g, o === null && (u.shared.lanes = 0), vt |= s, e.lanes = s, e.memoizedState = L;
      }
    }
    function op(e, a) {
      if (typeof e != "function")
        throw Error(b(191, e));
      e.call(a);
    }
    function sp(e, a) {
      var t = e.callbacks;
      if (t !== null)
        for (e.callbacks = null, e = 0; e < t.length; e++)
          op(t[e], a);
    }
    var Ul = va(null), ns = va(0);
    function hn(e, a) {
      e = Ka, Z(ns, e), Z(Ul, a), Ka = e | a.baseLanes;
    }
    function Si() {
      Z(ns, Ka), Z(Ul, Ul.current);
    }
    function cr() {
      Ka = ns.current, we(Ul), we(ns);
    }
    var $e = va(null), ia = null;
    function ut(e) {
      var a = e.alternate;
      Z(fe, fe.current & 1), Z($e, e), ia === null && (a === null || Ul.current !== null || a.memoizedState !== null) && (ia = e);
    }
    function Ci(e) {
      Z(fe, fe.current), Z($e, e), ia === null && (ia = e);
    }
    function fp(e) {
      e.tag === 22 ? (Z(fe, fe.current), Z($e, e), ia === null && (ia = e)) : ot(e);
    }
    function ot() {
      Z(fe, fe.current), Z($e, $e.current);
    }
    function Ve(e) {
      we($e), ia === e && (ia = null), we(fe);
    }
    var fe = va(0);
    function cs(e) {
      for (var a = e; a !== null; ) {
        if (a.tag === 13) {
          var t = a.memoizedState;
          if (t !== null && (t = t.dehydrated, t === null || Pi(t) || Fi(t)))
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
    var Xa = 0, U = null, Y = null, de = null, ps = !1, Tl = !1, Wt = !1, ms = 0, Nu = 0, Bl = null, j0 = 0;
    function oe() {
      throw Error(b(321));
    }
    function pr(e, a) {
      if (a === null) return !1;
      for (var t = 0; t < a.length && t < e.length; t++)
        if (!Je(e[t], a[t])) return !1;
      return !0;
    }
    function mr(e, a, t, l, u, o) {
      return Xa = o, U = a, a.memoizedState = null, a.updateQueue = null, a.lanes = 0, B.H = e === null || e.memoizedState === null ? zp : Ir, Wt = !1, o = t(l, u), Wt = !1, Tl && (o = rp(
        a,
        t,
        l,
        u
      )), ip(e), o;
    }
    function ip(e) {
      B.H = Pu;
      var a = Y !== null && Y.next !== null;
      if (Xa = 0, de = Y = U = null, ps = !1, Nu = 0, Bl = null, a) throw Error(b(300));
      e === null || pe || (e = e.dependencies, e !== null && rs(e) && (pe = !0));
    }
    function rp(e, a, t, l) {
      U = e;
      var u = 0;
      do {
        if (Tl && (Bl = null), Nu = 0, Tl = !1, 25 <= u) throw Error(b(301));
        if (u += 1, de = Y = null, e.updateQueue != null) {
          var o = e.updateQueue;
          o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
        }
        B.H = Np, o = a(t, l);
      } while (Tl);
      return o;
    }
    function Z0() {
      var e = B.H, a = e.useState()[0];
      return a = typeof a.then == "function" ? $u(a) : a, e = e.useState()[0], (Y !== null ? Y.memoizedState : null) !== e && (U.flags |= 1024), a;
    }
    function hr() {
      var e = ms !== 0;
      return ms = 0, e;
    }
    function Lr(e, a, t) {
      a.updateQueue = e.updateQueue, a.flags &= -2053, e.lanes &= ~t;
    }
    function gr(e) {
      if (ps) {
        for (e = e.memoizedState; e !== null; ) {
          var a = e.queue;
          a !== null && (a.pending = null), e = e.next;
        }
        ps = !1;
      }
      Xa = 0, de = Y = U = null, Tl = !1, Nu = ms = 0, Bl = null;
    }
    function He() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return de === null ? U.memoizedState = de = e : de = de.next = e, de;
    }
    function ie() {
      if (Y === null) {
        var e = U.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = Y.next;
      var a = de === null ? U.memoizedState : de.next;
      if (a !== null)
        de = a, Y = e;
      else {
        if (e === null)
          throw U.alternate === null ? Error(b(467)) : Error(b(310));
        Y = e, e = {
          memoizedState: Y.memoizedState,
          baseState: Y.baseState,
          baseQueue: Y.baseQueue,
          queue: Y.queue,
          next: null
        }, de === null ? U.memoizedState = de = e : de = de.next = e;
      }
      return de;
    }
    function qs() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function $u(e) {
      var a = Nu;
      return Nu += 1, Bl === null && (Bl = []), e = tp(Bl, e, a), a = U, (de === null ? a.memoizedState : de.next) === null && (a = a.alternate, B.H = a === null || a.memoizedState === null ? zp : Ir), e;
    }
    function zs(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return $u(e);
        if (e.$$typeof === qa) return Ae(e);
      }
      throw Error(b(438, String(e)));
    }
    function xr(e) {
      var a = null, t = U.updateQueue;
      if (t !== null && (a = t.memoCache), a == null) {
        var l = U.alternate;
        l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (a = {
          data: l.data.map(function(u) {
            return u.slice();
          }),
          index: 0
        })));
      }
      if (a == null && (a = { data: [], index: 0 }), t === null && (t = qs(), U.updateQueue = t), t.memoCache = a, t = a.data[a.index], t === void 0)
        for (t = a.data[a.index] = Array(e), l = 0; l < e; l++)
          t[l] = U1;
      return a.index++, t;
    }
    function Va(e, a) {
      return typeof a == "function" ? a(e) : a;
    }
    function Wo(e) {
      var a = ie();
      return yr(a, Y, e);
    }
    function yr(e, a, t) {
      var l = e.queue;
      if (l === null) throw Error(b(311));
      l.lastRenderedReducer = t;
      var u = e.baseQueue, o = l.pending;
      if (o !== null) {
        if (u !== null) {
          var s = u.next;
          u.next = o.next, o.next = s;
        }
        a.baseQueue = u = o, l.pending = null;
      }
      if (o = e.baseState, u === null) e.memoizedState = o;
      else {
        a = u.next;
        var f = s = null, i = null, r = a, g = !1;
        do {
          var L = r.lane & -536870913;
          if (L !== r.lane ? (P & L) === L : (Xa & L) === L) {
            var d = r.revertLane;
            if (d === 0)
              i !== null && (i = i.next = {
                lane: 0,
                revertLane: 0,
                gesture: null,
                action: r.action,
                hasEagerState: r.hasEagerState,
                eagerState: r.eagerState,
                next: null
              }), L === El && (g = !0);
            else if ((Xa & d) === d) {
              r = r.next, d === El && (g = !0);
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
              }, i === null ? (f = i = L, s = o) : i = i.next = L, U.lanes |= d, vt |= d;
            L = r.action, Wt && t(o, L), o = r.hasEagerState ? r.eagerState : t(o, L);
          } else
            d = {
              lane: L,
              revertLane: r.revertLane,
              gesture: r.gesture,
              action: r.action,
              hasEagerState: r.hasEagerState,
              eagerState: r.eagerState,
              next: null
            }, i === null ? (f = i = d, s = o) : i = i.next = d, U.lanes |= L, vt |= L;
          r = r.next;
        } while (r !== null && r !== a);
        if (i === null ? s = o : i.next = f, !Je(o, e.memoizedState) && (pe = !0, g && (t = Al, t !== null)))
          throw t;
        e.memoizedState = o, e.baseState = s, e.baseQueue = i, l.lastRenderedState = o;
      }
      return u === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
    }
    function Rf(e) {
      var a = ie(), t = a.queue;
      if (t === null) throw Error(b(311));
      t.lastRenderedReducer = e;
      var l = t.dispatch, u = t.pending, o = a.memoizedState;
      if (u !== null) {
        t.pending = null;
        var s = u = u.next;
        do
          o = e(o, s.action), s = s.next;
        while (s !== u);
        Je(o, a.memoizedState) || (pe = !0), a.memoizedState = o, a.baseQueue === null && (a.baseState = o), t.lastRenderedState = o;
      }
      return [o, l];
    }
    function dp(e, a, t) {
      var l = U, u = ie(), o = F;
      if (o) {
        if (t === void 0) throw Error(b(407));
        t = t();
      } else t = a();
      var s = !Je(
        (Y || u).memoizedState,
        t
      );
      if (s && (u.memoizedState = t, pe = !0), u = u.queue, Sr(pp.bind(null, l, u, e), [
        e
      ]), u.getSnapshot !== a || s || de !== null && de.memoizedState.tag & 1) {
        if (l.flags |= 2048, Hl(
          9,
          { destroy: void 0 },
          cp.bind(
            null,
            l,
            u,
            t,
            a
          ),
          null
        ), j === null) throw Error(b(349));
        o || (Xa & 127) !== 0 || np(l, a, t);
      }
      return t;
    }
    function np(e, a, t) {
      e.flags |= 16384, e = { getSnapshot: a, value: t }, a = U.updateQueue, a === null ? (a = qs(), U.updateQueue = a, a.stores = [e]) : (t = a.stores, t === null ? a.stores = [e] : t.push(e));
    }
    function cp(e, a, t, l) {
      a.value = t, a.getSnapshot = l, mp(a) && hp(e);
    }
    function pp(e, a, t) {
      return t(function() {
        mp(a) && hp(e);
      });
    }
    function mp(e) {
      var a = e.getSnapshot;
      e = e.value;
      try {
        var t = a();
        return !Je(e, t);
      } catch {
        return !0;
      }
    }
    function hp(e) {
      var a = Qt(e, 2);
      a !== null && Fe(a, e, 2);
    }
    function bi(e) {
      var a = He();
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
    function Lp(e, a, t, l) {
      return e.baseState = t, yr(
        e,
        Y,
        typeof l == "function" ? l : Va
      );
    }
    function Q0(e, a, t, l, u) {
      if (Ps(e)) throw Error(b(485));
      if (e = a.action, e !== null) {
        var o = {
          payload: u,
          action: e,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function(s) {
            o.listeners.push(s);
          }
        };
        B.T !== null ? t(!0) : o.isTransition = !1, l(o), t = a.pending, t === null ? (o.next = a.pending = o, gp(a, o)) : (o.next = t.next, a.pending = t.next = o);
      }
    }
    function gp(e, a) {
      var t = a.action, l = a.payload, u = e.state;
      if (a.isTransition) {
        var o = B.T, s = {};
        B.T = s;
        try {
          var f = t(u, l), i = B.S;
          i !== null && i(s, f), Ln(e, a, f);
        } catch (r) {
          wi(e, a, r);
        } finally {
          o !== null && s.types !== null && (o.types = s.types), B.T = o;
        }
      } else
        try {
          o = t(u, l), Ln(e, a, o);
        } catch (r) {
          wi(e, a, r);
        }
    }
    function Ln(e, a, t) {
      t !== null && typeof t == "object" && typeof t.then == "function" ? t.then(
        function(l) {
          gn(e, a, l);
        },
        function(l) {
          return wi(e, a, l);
        }
      ) : gn(e, a, t);
    }
    function gn(e, a, t) {
      a.status = "fulfilled", a.value = t, xp(a), e.state = t, a = e.pending, a !== null && (t = a.next, t === a ? e.pending = null : (t = t.next, a.next = t, gp(e, t)));
    }
    function wi(e, a, t) {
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
    function yp(e, a) {
      return a;
    }
    function xn(e, a) {
      if (F) {
        var t = j.formState;
        if (t !== null) {
          e: {
            var l = U;
            if (F) {
              if (ee) {
                a: {
                  for (var u = ee, o = fa; u.nodeType !== 8; ) {
                    if (!o) {
                      u = null;
                      break a;
                    }
                    if (u = ra(
                      u.nextSibling
                    ), u === null) {
                      u = null;
                      break a;
                    }
                  }
                  o = u.data, u = o === "F!" || o === "F" ? u : null;
                }
                if (u) {
                  ee = ra(
                    u.nextSibling
                  ), l = u.data === "F!";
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
      return t = He(), t.memoizedState = t.baseState = a, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: yp,
        lastRenderedState: a
      }, t.queue = l, t = Up.bind(
        null,
        U,
        l
      ), l.dispatch = t, l = bi(!1), o = vr.bind(
        null,
        U,
        !1,
        l.queue
      ), l = He(), u = {
        state: a,
        dispatch: null,
        action: e,
        pending: null
      }, l.queue = u, t = Q0.bind(
        null,
        U,
        u,
        o,
        t
      ), u.dispatch = t, l.memoizedState = e, [a, t, !1];
    }
    function yn(e) {
      var a = ie();
      return Sp(a, Y, e);
    }
    function Sp(e, a, t) {
      if (a = yr(
        e,
        a,
        yp
      )[0], e = Wo(Va)[0], typeof a == "object" && a !== null && typeof a.then == "function")
        try {
          var l = $u(a);
        } catch (s) {
          throw s === Vl ? Hs : s;
        }
      else l = a;
      a = ie();
      var u = a.queue, o = u.dispatch;
      return t !== a.memoizedState && (U.flags |= 2048, Hl(
        9,
        { destroy: void 0 },
        J0.bind(null, u, t),
        null
      )), [l, o, e];
    }
    function J0(e, a) {
      e.action = a;
    }
    function Sn(e) {
      var a = ie(), t = Y;
      if (t !== null)
        return Sp(a, t, e);
      ie(), a = a.memoizedState, t = ie();
      var l = t.queue.dispatch;
      return t.memoizedState = e, [a, l, !1];
    }
    function Hl(e, a, t, l) {
      return e = { tag: e, create: t, deps: l, inst: a, next: null }, a = U.updateQueue, a === null && (a = qs(), U.updateQueue = a), t = a.lastEffect, t === null ? a.lastEffect = e.next = e : (l = t.next, t.next = e, e.next = l, a.lastEffect = e), e;
    }
    function Cp() {
      return ie().memoizedState;
    }
    function Ko(e, a, t, l) {
      var u = He();
      U.flags |= e, u.memoizedState = Hl(
        1 | a,
        { destroy: void 0 },
        t,
        l === void 0 ? null : l
      );
    }
    function Ns(e, a, t, l) {
      var u = ie();
      l = l === void 0 ? null : l;
      var o = u.memoizedState.inst;
      Y !== null && l !== null && pr(l, Y.memoizedState.deps) ? u.memoizedState = Hl(a, o, t, l) : (U.flags |= e, u.memoizedState = Hl(
        1 | a,
        o,
        t,
        l
      ));
    }
    function Cn(e, a) {
      Ko(8390656, 8, e, a);
    }
    function Sr(e, a) {
      Ns(2048, 8, e, a);
    }
    function $0(e) {
      U.flags |= 4;
      var a = U.updateQueue;
      if (a === null)
        a = qs(), U.updateQueue = a, a.events = [e];
      else {
        var t = a.events;
        t === null ? a.events = [e] : t.push(e);
      }
    }
    function bp(e) {
      var a = ie().memoizedState;
      return $0({ ref: a, nextImpl: e }), function() {
        if ((G & 2) !== 0) throw Error(b(440));
        return a.impl.apply(void 0, arguments);
      };
    }
    function wp(e, a) {
      return Ns(4, 2, e, a);
    }
    function vp(e, a) {
      return Ns(4, 4, e, a);
    }
    function Ip(e, a) {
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
    function kp(e, a, t) {
      t = t != null ? t.concat([e]) : null, Ns(4, 4, Ip.bind(null, a, e), t);
    }
    function Cr() {
    }
    function Ap(e, a) {
      var t = ie();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      return a !== null && pr(a, l[1]) ? l[0] : (t.memoizedState = [e, a], e);
    }
    function Mp(e, a) {
      var t = ie();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      if (a !== null && pr(a, l[1]))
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
    function br(e, a, t) {
      return t === void 0 || (Xa & 1073741824) !== 0 && (P & 261930) === 0 ? e.memoizedState = a : (e.memoizedState = t, e = Lm(), U.lanes |= e, vt |= e, t);
    }
    function Tp(e, a, t, l) {
      return Je(t, a) ? t : Ul.current !== null ? (e = br(e, t, l), Je(e, a) || (pe = !0), e) : (Xa & 42) === 0 || (Xa & 1073741824) !== 0 && (P & 261930) === 0 ? (pe = !0, e.memoizedState = t) : (e = Lm(), U.lanes |= e, vt |= e, a);
    }
    function Bp(e, a, t, l, u) {
      var o = _.p;
      _.p = o !== 0 && 8 > o ? o : 8;
      var s = B.T, f = {};
      B.T = f, vr(e, !1, a, t);
      try {
        var i = u(), r = B.S;
        if (r !== null && r(f, i), i !== null && typeof i == "object" && typeof i.then == "function") {
          var g = Y0(
            i,
            l
          );
          ku(
            e,
            a,
            g,
            Qe(e)
          );
        } else
          ku(
            e,
            a,
            l,
            Qe(e)
          );
      } catch (L) {
        ku(
          e,
          a,
          { then: function() {
          }, status: "rejected", reason: L },
          Qe()
        );
      } finally {
        _.p = o, s !== null && f.types !== null && (s.types = f.types), B.T = s;
      }
    }
    function eL() {
    }
    function vi(e, a, t, l) {
      if (e.tag !== 5) throw Error(b(476));
      var u = Dp(e).queue;
      Bp(
        e,
        u,
        a,
        zt,
        t === null ? eL : function() {
          return Rp(e), t(l);
        }
      );
    }
    function Dp(e) {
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
    function Rp(e) {
      var a = Dp(e);
      a.next === null && (a = e.alternate.memoizedState), ku(
        e,
        a.next.queue,
        {},
        Qe()
      );
    }
    function wr() {
      return Ae(_u);
    }
    function Op() {
      return ie().memoizedState;
    }
    function Ep() {
      return ie().memoizedState;
    }
    function aL(e) {
      for (var a = e.return; a !== null; ) {
        switch (a.tag) {
          case 24:
          case 3:
            var t = Qe();
            e = mt(t);
            var l = ht(a, e, t);
            l !== null && (Fe(l, a, t), wu(l, a, t)), a = { cache: ir() }, e.payload = a;
            return;
        }
        a = a.return;
      }
    }
    function tL(e, a, t) {
      var l = Qe();
      t = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Ps(e) ? Hp(a, t) : (t = ur(e, a, t, l), t !== null && (Fe(t, e, l), qp(t, a, l)));
    }
    function Up(e, a, t) {
      var l = Qe();
      ku(e, a, t, l);
    }
    function ku(e, a, t, l) {
      var u = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (Ps(e)) Hp(a, u);
      else {
        var o = e.alternate;
        if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = a.lastRenderedReducer, o !== null))
          try {
            var s = a.lastRenderedState, f = o(s, t);
            if (u.hasEagerState = !0, u.eagerState = f, Je(f, s))
              return Us(e, a, u, 0), j === null && Es(), !1;
          } catch {
          }
        if (t = ur(e, a, u, l), t !== null)
          return Fe(t, e, l), qp(t, a, l), !0;
      }
      return !1;
    }
    function vr(e, a, t, l) {
      if (l = {
        lane: 2,
        revertLane: Or(),
        gesture: null,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Ps(e)) {
        if (a) throw Error(b(479));
      } else
        a = ur(
          e,
          t,
          l,
          2
        ), a !== null && Fe(a, e, 2);
    }
    function Ps(e) {
      var a = e.alternate;
      return e === U || a !== null && a === U;
    }
    function Hp(e, a) {
      Tl = ps = !0;
      var t = e.pending;
      t === null ? a.next = a : (a.next = t.next, t.next = a), e.pending = a;
    }
    function qp(e, a, t) {
      if ((t & 4194048) !== 0) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, bc(e, t);
      }
    }
    var Pu = {
      readContext: Ae,
      use: zs,
      useCallback: oe,
      useContext: oe,
      useEffect: oe,
      useImperativeHandle: oe,
      useLayoutEffect: oe,
      useInsertionEffect: oe,
      useMemo: oe,
      useReducer: oe,
      useRef: oe,
      useState: oe,
      useDebugValue: oe,
      useDeferredValue: oe,
      useTransition: oe,
      useSyncExternalStore: oe,
      useId: oe,
      useHostTransitionStatus: oe,
      useFormState: oe,
      useActionState: oe,
      useOptimistic: oe,
      useMemoCache: oe,
      useCacheRefresh: oe
    };
    Pu.useEffectEvent = oe;
    var zp = {
      readContext: Ae,
      use: zs,
      useCallback: function(e, a) {
        return He().memoizedState = [
          e,
          a === void 0 ? null : a
        ], e;
      },
      useContext: Ae,
      useEffect: Cn,
      useImperativeHandle: function(e, a, t) {
        t = t != null ? t.concat([e]) : null, Ko(
          4194308,
          4,
          Ip.bind(null, a, e),
          t
        );
      },
      useLayoutEffect: function(e, a) {
        return Ko(4194308, 4, e, a);
      },
      useInsertionEffect: function(e, a) {
        Ko(4, 2, e, a);
      },
      useMemo: function(e, a) {
        var t = He();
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
        var l = He();
        if (t !== void 0) {
          var u = t(a);
          if (Wt) {
            ft(!0);
            try {
              t(a);
            } finally {
              ft(!1);
            }
          }
        } else u = a;
        return l.memoizedState = l.baseState = u, e = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: u
        }, l.queue = e, e = e.dispatch = tL.bind(
          null,
          U,
          e
        ), [l.memoizedState, e];
      },
      useRef: function(e) {
        var a = He();
        return e = { current: e }, a.memoizedState = e;
      },
      useState: function(e) {
        e = bi(e);
        var a = e.queue, t = Up.bind(null, U, a);
        return a.dispatch = t, [e.memoizedState, t];
      },
      useDebugValue: Cr,
      useDeferredValue: function(e, a) {
        var t = He();
        return br(t, e, a);
      },
      useTransition: function() {
        var e = bi(!1);
        return e = Bp.bind(
          null,
          U,
          e.queue,
          !0,
          !1
        ), He().memoizedState = e, [!1, e];
      },
      useSyncExternalStore: function(e, a, t) {
        var l = U, u = He();
        if (F) {
          if (t === void 0)
            throw Error(b(407));
          t = t();
        } else {
          if (t = a(), j === null)
            throw Error(b(349));
          (P & 127) !== 0 || np(l, a, t);
        }
        u.memoizedState = t;
        var o = { value: t, getSnapshot: a };
        return u.queue = o, Cn(pp.bind(null, l, o, e), [
          e
        ]), l.flags |= 2048, Hl(
          9,
          { destroy: void 0 },
          cp.bind(
            null,
            l,
            o,
            t,
            a
          ),
          null
        ), t;
      },
      useId: function() {
        var e = He(), a = j.identifierPrefix;
        if (F) {
          var t = Ca, l = Sa;
          t = (l & ~(1 << 32 - Ze(l) - 1)).toString(32) + t, a = "_" + a + "R_" + t, t = ms++, 0 < t && (a += "H" + t.toString(32)), a += "_";
        } else
          t = j0++, a = "_" + a + "r_" + t.toString(32) + "_";
        return e.memoizedState = a;
      },
      useHostTransitionStatus: wr,
      useFormState: xn,
      useActionState: xn,
      useOptimistic: function(e) {
        var a = He();
        a.memoizedState = a.baseState = e;
        var t = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null
        };
        return a.queue = t, a = vr.bind(
          null,
          U,
          !0,
          t
        ), t.dispatch = a, [e, a];
      },
      useMemoCache: xr,
      useCacheRefresh: function() {
        return He().memoizedState = aL.bind(
          null,
          U
        );
      },
      useEffectEvent: function(e) {
        var a = He(), t = { impl: e };
        return a.memoizedState = t, function() {
          if ((G & 2) !== 0)
            throw Error(b(440));
          return t.impl.apply(void 0, arguments);
        };
      }
    }, Ir = {
      readContext: Ae,
      use: zs,
      useCallback: Ap,
      useContext: Ae,
      useEffect: Sr,
      useImperativeHandle: kp,
      useInsertionEffect: wp,
      useLayoutEffect: vp,
      useMemo: Mp,
      useReducer: Wo,
      useRef: Cp,
      useState: function() {
        return Wo(Va);
      },
      useDebugValue: Cr,
      useDeferredValue: function(e, a) {
        var t = ie();
        return Tp(
          t,
          Y.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = Wo(Va)[0], a = ie().memoizedState;
        return [
          typeof e == "boolean" ? e : $u(e),
          a
        ];
      },
      useSyncExternalStore: dp,
      useId: Op,
      useHostTransitionStatus: wr,
      useFormState: yn,
      useActionState: yn,
      useOptimistic: function(e, a) {
        var t = ie();
        return Lp(t, Y, e, a);
      },
      useMemoCache: xr,
      useCacheRefresh: Ep
    };
    Ir.useEffectEvent = bp;
    var Np = {
      readContext: Ae,
      use: zs,
      useCallback: Ap,
      useContext: Ae,
      useEffect: Sr,
      useImperativeHandle: kp,
      useInsertionEffect: wp,
      useLayoutEffect: vp,
      useMemo: Mp,
      useReducer: Rf,
      useRef: Cp,
      useState: function() {
        return Rf(Va);
      },
      useDebugValue: Cr,
      useDeferredValue: function(e, a) {
        var t = ie();
        return Y === null ? br(t, e, a) : Tp(
          t,
          Y.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = Rf(Va)[0], a = ie().memoizedState;
        return [
          typeof e == "boolean" ? e : $u(e),
          a
        ];
      },
      useSyncExternalStore: dp,
      useId: Op,
      useHostTransitionStatus: wr,
      useFormState: Sn,
      useActionState: Sn,
      useOptimistic: function(e, a) {
        var t = ie();
        return Y !== null ? Lp(t, Y, e, a) : (t.baseState = e, [e, t.queue.dispatch]);
      },
      useMemoCache: xr,
      useCacheRefresh: Ep
    };
    Np.useEffectEvent = bp;
    function Of(e, a, t, l) {
      a = e.memoizedState, t = t(l, a), t = t == null ? a : ae({}, a, t), e.memoizedState = t, e.lanes === 0 && (e.updateQueue.baseState = t);
    }
    var Ii = {
      enqueueSetState: function(e, a, t) {
        e = e._reactInternals;
        var l = Qe(), u = mt(l);
        u.payload = a, t != null && (u.callback = t), a = ht(e, u, l), a !== null && (Fe(a, e, l), wu(a, e, l));
      },
      enqueueReplaceState: function(e, a, t) {
        e = e._reactInternals;
        var l = Qe(), u = mt(l);
        u.tag = 1, u.payload = a, t != null && (u.callback = t), a = ht(e, u, l), a !== null && (Fe(a, e, l), wu(a, e, l));
      },
      enqueueForceUpdate: function(e, a) {
        e = e._reactInternals;
        var t = Qe(), l = mt(t);
        l.tag = 2, a != null && (l.callback = a), a = ht(e, l, t), a !== null && (Fe(a, e, t), wu(a, e, t));
      }
    };
    function bn(e, a, t, l, u, o, s) {
      return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, o, s) : a.prototype && a.prototype.isPureReactComponent ? !Uu(t, l) || !Uu(u, o) : !0;
    }
    function wn(e, a, t, l) {
      e = a.state, typeof a.componentWillReceiveProps == "function" && a.componentWillReceiveProps(t, l), typeof a.UNSAFE_componentWillReceiveProps == "function" && a.UNSAFE_componentWillReceiveProps(t, l), a.state !== e && Ii.enqueueReplaceState(a, a.state, null);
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
        for (var u in e)
          t[u] === void 0 && (t[u] = e[u]);
      }
      return t;
    }
    function Pp(e) {
      ss(e);
    }
    function Fp(e) {
      console.error(e);
    }
    function Gp(e) {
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
    function vn(e, a, t) {
      try {
        var l = e.onCaughtError;
        l(t.value, {
          componentStack: t.stack,
          errorBoundary: a.tag === 1 ? a.stateNode : null
        });
      } catch (u) {
        setTimeout(function() {
          throw u;
        });
      }
    }
    function ki(e, a, t) {
      return t = mt(t), t.tag = 3, t.payload = { element: null }, t.callback = function() {
        hs(e, a);
      }, t;
    }
    function _p(e) {
      return e = mt(e), e.tag = 3, e;
    }
    function Xp(e, a, t, l) {
      var u = t.type.getDerivedStateFromError;
      if (typeof u == "function") {
        var o = l.value;
        e.payload = function() {
          return u(o);
        }, e.callback = function() {
          vn(a, t, l);
        };
      }
      var s = t.stateNode;
      s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
        vn(a, t, l), typeof u != "function" && (Lt === null ? Lt = /* @__PURE__ */ new Set([this]) : Lt.add(this));
        var f = l.stack;
        this.componentDidCatch(l.value, {
          componentStack: f !== null ? f : ""
        });
      });
    }
    function lL(e, a, t, l, u) {
      if (t.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
        if (a = t.alternate, a !== null && Xl(
          a,
          t,
          u,
          !0
        ), t = $e.current, t !== null) {
          switch (t.tag) {
            case 31:
            case 13:
              return ia === null ? Ss() : t.alternate === null && se === 0 && (se = 3), t.flags &= -257, t.flags |= 65536, t.lanes = u, l === ds ? t.flags |= 16384 : (a = t.updateQueue, a === null ? t.updateQueue = /* @__PURE__ */ new Set([l]) : a.add(l), Xf(e, l, u)), !1;
            case 22:
              return t.flags |= 65536, l === ds ? t.flags |= 16384 : (a = t.updateQueue, a === null ? (a = {
                transitions: null,
                markerInstances: null,
                retryQueue: /* @__PURE__ */ new Set([l])
              }, t.updateQueue = a) : (t = a.retryQueue, t === null ? a.retryQueue = /* @__PURE__ */ new Set([l]) : t.add(l)), Xf(e, l, u)), !1;
          }
          throw Error(b(435, t.tag));
        }
        return Xf(e, l, u), Ss(), !1;
      }
      if (F)
        return a = $e.current, a !== null ? ((a.flags & 65536) === 0 && (a.flags |= 256), a.flags |= 65536, a.lanes = u, l !== pi && (e = Error(b(422), { cause: l }), qu(sa(e, t)))) : (l !== pi && (a = Error(b(423), {
          cause: l
        }), qu(
          sa(a, t)
        )), e = e.current.alternate, e.flags |= 65536, u &= -u, e.lanes |= u, l = sa(l, t), u = ki(
          e.stateNode,
          l,
          u
        ), Df(e, u), se !== 4 && (se = 2)), !1;
      var o = Error(b(520), { cause: l });
      if (o = sa(o, t), Tu === null ? Tu = [o] : Tu.push(o), se !== 4 && (se = 2), a === null) return !0;
      l = sa(l, t), t = a;
      do {
        switch (t.tag) {
          case 3:
            return t.flags |= 65536, e = u & -u, t.lanes |= e, e = ki(t.stateNode, l, e), Df(t, e), !1;
          case 1:
            if (a = t.type, o = t.stateNode, (t.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (Lt === null || !Lt.has(o))))
              return t.flags |= 65536, u &= -u, t.lanes |= u, u = _p(u), Xp(
                u,
                e,
                t,
                l
              ), Df(t, u), !1;
        }
        t = t.return;
      } while (t !== null);
      return !1;
    }
    var kr = Error(b(461)), pe = !1;
    function ve(e, a, t, l) {
      a.child = e === null ? up(a, null, t, l) : Vt(
        a,
        e.child,
        t,
        l
      );
    }
    function In(e, a, t, l, u) {
      t = t.render;
      var o = a.ref;
      if ("ref" in l) {
        var s = {};
        for (var f in l)
          f !== "ref" && (s[f] = l[f]);
      } else s = l;
      return Xt(a), l = mr(
        e,
        a,
        t,
        s,
        o,
        u
      ), f = hr(), e !== null && !pe ? (Lr(e, a, u), Wa(e, a, u)) : (F && f && sr(a), a.flags |= 1, ve(e, a, l, u), a.child);
    }
    function kn(e, a, t, l, u) {
      if (e === null) {
        var o = t.type;
        return typeof o == "function" && !or(o) && o.defaultProps === void 0 && t.compare === null ? (a.tag = 15, a.type = o, Vp(
          e,
          a,
          o,
          l,
          u
        )) : (e = Xo(
          t.type,
          null,
          l,
          a,
          a.mode,
          u
        ), e.ref = a.ref, e.return = a, a.child = e);
      }
      if (o = e.child, !Ar(e, u)) {
        var s = o.memoizedProps;
        if (t = t.compare, t = t !== null ? t : Uu, t(s, l) && e.ref === a.ref)
          return Wa(e, a, u);
      }
      return a.flags |= 1, e = Pa(o, l), e.ref = a.ref, e.return = a, a.child = e;
    }
    function Vp(e, a, t, l, u) {
      if (e !== null) {
        var o = e.memoizedProps;
        if (Uu(o, l) && e.ref === a.ref)
          if (pe = !1, a.pendingProps = l = o, Ar(e, u))
            (e.flags & 131072) !== 0 && (pe = !0);
          else
            return a.lanes = e.lanes, Wa(e, a, u);
      }
      return Ai(
        e,
        a,
        t,
        l,
        u
      );
    }
    function Wp(e, a, t, l) {
      var u = l.children, o = e !== null ? e.memoizedState : null;
      if (e === null && a.stateNode === null && (a.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), l.mode === "hidden") {
        if ((a.flags & 128) !== 0) {
          if (o = o !== null ? o.baseLanes | t : t, e !== null) {
            for (l = a.child = e.child, u = 0; l !== null; )
              u = u | l.lanes | l.childLanes, l = l.sibling;
            l = u & ~o;
          } else l = 0, a.child = null;
          return An(
            e,
            a,
            o,
            t,
            l
          );
        }
        if ((t & 536870912) !== 0)
          a.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Vo(
            a,
            o !== null ? o.cachePool : null
          ), o !== null ? hn(a, o) : Si(), fp(a);
        else
          return l = a.lanes = 536870912, An(
            e,
            a,
            o !== null ? o.baseLanes | t : t,
            t,
            l
          );
      } else
        o !== null ? (Vo(a, o.cachePool), hn(a, o), ot(a), a.memoizedState = null) : (e !== null && Vo(a, null), Si(), ot(a));
      return ve(e, a, u, t), a.child;
    }
    function gu(e, a) {
      return e !== null && e.tag === 22 || a.stateNode !== null || (a.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), a.sibling;
    }
    function An(e, a, t, l, u) {
      var o = rr();
      return o = o === null ? null : { parent: ce._currentValue, pool: o }, a.memoizedState = {
        baseLanes: t,
        cachePool: o
      }, e !== null && Vo(a, null), Si(), fp(a), e !== null && Xl(e, a, l, !0), a.childLanes = u, null;
    }
    function Yo(e, a) {
      return a = Ls(
        { mode: a.mode, children: a.children },
        e.mode
      ), a.ref = e.ref, e.child = a, a.return = e, a;
    }
    function Mn(e, a, t) {
      return Vt(a, e.child, null, t), e = Yo(a, a.pendingProps), e.flags |= 2, Ve(a), a.memoizedState = null, e;
    }
    function uL(e, a, t) {
      var l = a.pendingProps, u = (a.flags & 128) !== 0;
      if (a.flags &= -129, e === null) {
        if (F) {
          if (l.mode === "hidden")
            return e = Yo(a, l), a.lanes = 536870912, gu(null, e);
          if (Ci(a), (e = ee) ? (e = zm(
            e,
            fa
          ), e = e !== null && e.data === "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: Ct !== null ? { id: Sa, overflow: Ca } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = Qc(e), t.return = a, a.child = t, ke = a, ee = null)) : e = null, e === null) throw bt(a);
          return a.lanes = 536870912, null;
        }
        return Yo(a, l);
      }
      var o = e.memoizedState;
      if (o !== null) {
        var s = o.dehydrated;
        if (Ci(a), u)
          if (a.flags & 256)
            a.flags &= -257, a = Mn(
              e,
              a,
              t
            );
          else if (a.memoizedState !== null)
            a.child = e.child, a.flags |= 128, a = null;
          else throw Error(b(558));
        else if (pe || Xl(e, a, t, !1), u = (t & e.childLanes) !== 0, pe || u) {
          if (l = j, l !== null && (s = wc(l, t), s !== 0 && s !== o.retryLane))
            throw o.retryLane = s, Qt(e, s), Fe(l, e, s), kr;
          Ss(), a = Mn(
            e,
            a,
            t
          );
        } else
          e = o.treeContext, ee = ra(s.nextSibling), ke = a, F = !0, pt = null, fa = !1, e !== null && $c(a, e), a = Yo(a, l), a.flags |= 4096;
        return a;
      }
      return e = Pa(e.child, {
        mode: l.mode,
        children: l.children
      }), e.ref = a.ref, a.child = e, e.return = a, e;
    }
    function jo(e, a) {
      var t = a.ref;
      if (t === null)
        e !== null && e.ref !== null && (a.flags |= 4194816);
      else {
        if (typeof t != "function" && typeof t != "object")
          throw Error(b(284));
        (e === null || e.ref !== t) && (a.flags |= 4194816);
      }
    }
    function Ai(e, a, t, l, u) {
      return Xt(a), t = mr(
        e,
        a,
        t,
        l,
        void 0,
        u
      ), l = hr(), e !== null && !pe ? (Lr(e, a, u), Wa(e, a, u)) : (F && l && sr(a), a.flags |= 1, ve(e, a, t, u), a.child);
    }
    function Tn(e, a, t, l, u, o) {
      return Xt(a), a.updateQueue = null, t = rp(
        a,
        l,
        t,
        u
      ), ip(e), l = hr(), e !== null && !pe ? (Lr(e, a, o), Wa(e, a, o)) : (F && l && sr(a), a.flags |= 1, ve(e, a, t, o), a.child);
    }
    function Bn(e, a, t, l, u) {
      if (Xt(a), a.stateNode === null) {
        var o = Sl, s = t.contextType;
        typeof s == "object" && s !== null && (o = Ae(s)), o = new t(l, o), a.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = Ii, a.stateNode = o, o._reactInternals = a, o = a.stateNode, o.props = l, o.state = a.memoizedState, o.refs = {}, nr(a), s = t.contextType, o.context = typeof s == "object" && s !== null ? Ae(s) : Sl, o.state = a.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (Of(
          a,
          t,
          s,
          l
        ), o.state = a.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (s = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), s !== o.state && Ii.enqueueReplaceState(o, o.state, null), Iu(a, l, o, u), vu(), o.state = a.memoizedState), typeof o.componentDidMount == "function" && (a.flags |= 4194308), l = !0;
      } else if (e === null) {
        o = a.stateNode;
        var f = a.memoizedProps, i = Kt(t, f);
        o.props = i;
        var r = o.context, g = t.contextType;
        s = Sl, typeof g == "object" && g !== null && (s = Ae(g));
        var L = t.getDerivedStateFromProps;
        g = typeof L == "function" || typeof o.getSnapshotBeforeUpdate == "function", f = a.pendingProps !== f, g || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (f || r !== s) && wn(
          a,
          o,
          l,
          s
        ), tt = !1;
        var d = a.memoizedState;
        o.state = d, Iu(a, l, o, u), vu(), r = a.memoizedState, f || d !== r || tt ? (typeof L == "function" && (Of(
          a,
          t,
          L,
          l
        ), r = a.memoizedState), (i = tt || bn(
          a,
          t,
          i,
          l,
          d,
          r,
          s
        )) ? (g || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (a.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (a.flags |= 4194308), a.memoizedProps = l, a.memoizedState = r), o.props = l, o.state = r, o.context = s, l = i) : (typeof o.componentDidMount == "function" && (a.flags |= 4194308), l = !1);
      } else {
        o = a.stateNode, xi(e, a), s = a.memoizedProps, g = Kt(t, s), o.props = g, L = a.pendingProps, d = o.context, r = t.contextType, i = Sl, typeof r == "object" && r !== null && (i = Ae(r)), f = t.getDerivedStateFromProps, (r = typeof f == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (s !== L || d !== i) && wn(
          a,
          o,
          l,
          i
        ), tt = !1, d = a.memoizedState, o.state = d, Iu(a, l, o, u), vu();
        var m = a.memoizedState;
        s !== L || d !== m || tt || e !== null && e.dependencies !== null && rs(e.dependencies) ? (typeof f == "function" && (Of(
          a,
          t,
          f,
          l
        ), m = a.memoizedState), (g = tt || bn(
          a,
          t,
          g,
          l,
          d,
          m,
          i
        ) || e !== null && e.dependencies !== null && rs(e.dependencies)) ? (r || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(l, m, i), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(
          l,
          m,
          i
        )), typeof o.componentDidUpdate == "function" && (a.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (a.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || s === e.memoizedProps && d === e.memoizedState || (a.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && d === e.memoizedState || (a.flags |= 1024), a.memoizedProps = l, a.memoizedState = m), o.props = l, o.state = m, o.context = i, l = g) : (typeof o.componentDidUpdate != "function" || s === e.memoizedProps && d === e.memoizedState || (a.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && d === e.memoizedState || (a.flags |= 1024), l = !1);
      }
      return o = l, jo(e, a), l = (a.flags & 128) !== 0, o || l ? (o = a.stateNode, t = l && typeof t.getDerivedStateFromError != "function" ? null : o.render(), a.flags |= 1, e !== null && l ? (a.child = Vt(
        a,
        e.child,
        null,
        u
      ), a.child = Vt(
        a,
        null,
        t,
        u
      )) : ve(e, a, t, u), a.memoizedState = o.state, e = a.child) : e = Wa(
        e,
        a,
        u
      ), e;
    }
    function Dn(e, a, t, l) {
      return _t(), a.flags |= 256, ve(e, a, t, l), a.child;
    }
    var Ef = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    };
    function Uf(e) {
      return { baseLanes: e, cachePool: ap() };
    }
    function Hf(e, a, t) {
      return e = e !== null ? e.childLanes & ~t : 0, a && (e |= Ke), e;
    }
    function Kp(e, a, t) {
      var l = a.pendingProps, u = !1, o = (a.flags & 128) !== 0, s;
      if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : (fe.current & 2) !== 0), s && (u = !0, a.flags &= -129), s = (a.flags & 32) !== 0, a.flags &= -33, e === null) {
        if (F) {
          if (u ? ut(a) : ot(a), (e = ee) ? (e = zm(
            e,
            fa
          ), e = e !== null && e.data !== "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: Ct !== null ? { id: Sa, overflow: Ca } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = Qc(e), t.return = a, a.child = t, ke = a, ee = null)) : e = null, e === null) throw bt(a);
          return Fi(e) ? a.lanes = 32 : a.lanes = 536870912, null;
        }
        var f = l.children;
        return l = l.fallback, u ? (ot(a), u = a.mode, f = Ls(
          { mode: "hidden", children: f },
          u
        ), l = Nt(
          l,
          u,
          t,
          null
        ), f.return = a, l.return = a, f.sibling = l, a.child = f, l = a.child, l.memoizedState = Uf(t), l.childLanes = Hf(
          e,
          s,
          t
        ), a.memoizedState = Ef, gu(null, l)) : (ut(a), Mi(a, f));
      }
      var i = e.memoizedState;
      if (i !== null && (f = i.dehydrated, f !== null)) {
        if (o)
          a.flags & 256 ? (ut(a), a.flags &= -257, a = qf(
            e,
            a,
            t
          )) : a.memoizedState !== null ? (ot(a), a.child = e.child, a.flags |= 128, a = null) : (ot(a), f = l.fallback, u = a.mode, l = Ls(
            { mode: "visible", children: l.children },
            u
          ), f = Nt(
            f,
            u,
            t,
            null
          ), f.flags |= 2, l.return = a, f.return = a, l.sibling = f, a.child = l, Vt(
            a,
            e.child,
            null,
            t
          ), l = a.child, l.memoizedState = Uf(t), l.childLanes = Hf(
            e,
            s,
            t
          ), a.memoizedState = Ef, a = gu(null, l));
        else if (ut(a), Fi(f)) {
          if (s = f.nextSibling && f.nextSibling.dataset, s) var r = s.dgst;
          s = r, l = Error(b(419)), l.stack = "", l.digest = s, qu({ value: l, source: null, stack: null }), a = qf(
            e,
            a,
            t
          );
        } else if (pe || Xl(e, a, t, !1), s = (t & e.childLanes) !== 0, pe || s) {
          if (s = j, s !== null && (l = wc(s, t), l !== 0 && l !== i.retryLane))
            throw i.retryLane = l, Qt(e, l), Fe(s, e, l), kr;
          Pi(f) || Ss(), a = qf(
            e,
            a,
            t
          );
        } else
          Pi(f) ? (a.flags |= 192, a.child = e.child, a = null) : (e = i.treeContext, ee = ra(
            f.nextSibling
          ), ke = a, F = !0, pt = null, fa = !1, e !== null && $c(a, e), a = Mi(
            a,
            l.children
          ), a.flags |= 4096);
        return a;
      }
      return u ? (ot(a), f = l.fallback, u = a.mode, i = e.child, r = i.sibling, l = Pa(i, {
        mode: "hidden",
        children: l.children
      }), l.subtreeFlags = i.subtreeFlags & 65011712, r !== null ? f = Pa(
        r,
        f
      ) : (f = Nt(
        f,
        u,
        t,
        null
      ), f.flags |= 2), f.return = a, l.return = a, l.sibling = f, a.child = l, gu(null, l), l = a.child, f = e.child.memoizedState, f === null ? f = Uf(t) : (u = f.cachePool, u !== null ? (i = ce._currentValue, u = u.parent !== i ? { parent: i, pool: i } : u) : u = ap(), f = {
        baseLanes: f.baseLanes | t,
        cachePool: u
      }), l.memoizedState = f, l.childLanes = Hf(
        e,
        s,
        t
      ), a.memoizedState = Ef, gu(e.child, l)) : (ut(a), t = e.child, e = t.sibling, t = Pa(t, {
        mode: "visible",
        children: l.children
      }), t.return = a, t.sibling = null, e !== null && (s = a.deletions, s === null ? (a.deletions = [e], a.flags |= 16) : s.push(e)), a.child = t, a.memoizedState = null, t);
    }
    function Mi(e, a) {
      return a = Ls(
        { mode: "visible", children: a },
        e.mode
      ), a.return = e, e.child = a;
    }
    function Ls(e, a) {
      return e = We(22, e, null, a), e.lanes = 0, e;
    }
    function qf(e, a, t) {
      return Vt(a, e.child, null, t), e = Mi(
        a,
        a.pendingProps.children
      ), e.flags |= 2, a.memoizedState = null, e;
    }
    function Rn(e, a, t) {
      e.lanes |= a;
      var l = e.alternate;
      l !== null && (l.lanes |= a), hi(e.return, a, t);
    }
    function zf(e, a, t, l, u, o) {
      var s = e.memoizedState;
      s === null ? e.memoizedState = {
        isBackwards: a,
        rendering: null,
        renderingStartTime: 0,
        last: l,
        tail: t,
        tailMode: u,
        treeForkCount: o
      } : (s.isBackwards = a, s.rendering = null, s.renderingStartTime = 0, s.last = l, s.tail = t, s.tailMode = u, s.treeForkCount = o);
    }
    function Yp(e, a, t) {
      var l = a.pendingProps, u = l.revealOrder, o = l.tail;
      l = l.children;
      var s = fe.current, f = (s & 2) !== 0;
      if (f ? (s = s & 1 | 2, a.flags |= 128) : s &= 1, Z(fe, s), ve(e, a, l, t), l = F ? Hu : 0, !f && e !== null && (e.flags & 128) !== 0)
        e: for (e = a.child; e !== null; ) {
          if (e.tag === 13)
            e.memoizedState !== null && Rn(e, t, a);
          else if (e.tag === 19)
            Rn(e, t, a);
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
      switch (u) {
        case "forwards":
          for (t = a.child, u = null; t !== null; )
            e = t.alternate, e !== null && cs(e) === null && (u = t), t = t.sibling;
          t = u, t === null ? (u = a.child, a.child = null) : (u = t.sibling, t.sibling = null), zf(
            a,
            !1,
            u,
            t,
            o,
            l
          );
          break;
        case "backwards":
        case "unstable_legacy-backwards":
          for (t = null, u = a.child, a.child = null; u !== null; ) {
            if (e = u.alternate, e !== null && cs(e) === null) {
              a.child = u;
              break;
            }
            e = u.sibling, u.sibling = t, t = u, u = e;
          }
          zf(
            a,
            !0,
            t,
            null,
            o,
            l
          );
          break;
        case "together":
          zf(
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
    function Ar(e, a) {
      return (e.lanes & a) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && rs(e)));
    }
    function oL(e, a, t) {
      switch (a.tag) {
        case 3:
          ts(a, a.stateNode.containerInfo), lt(a, ce, e.memoizedState.cache), _t();
          break;
        case 27:
        case 5:
          ti(a);
          break;
        case 4:
          ts(a, a.stateNode.containerInfo);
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
            return a.flags |= 128, Ci(a), null;
          break;
        case 13:
          var l = a.memoizedState;
          if (l !== null)
            return l.dehydrated !== null ? (ut(a), a.flags |= 128, null) : (t & a.child.childLanes) !== 0 ? Kp(e, a, t) : (ut(a), e = Wa(
              e,
              a,
              t
            ), e !== null ? e.sibling : null);
          ut(a);
          break;
        case 19:
          var u = (e.flags & 128) !== 0;
          if (l = (t & a.childLanes) !== 0, l || (Xl(
            e,
            a,
            t,
            !1
          ), l = (t & a.childLanes) !== 0), u) {
            if (l)
              return Yp(
                e,
                a,
                t
              );
            a.flags |= 128;
          }
          if (u = a.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Z(fe, fe.current), l) break;
          return null;
        case 22:
          return a.lanes = 0, Wp(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          lt(a, ce, e.memoizedState.cache);
      }
      return Wa(e, a, t);
    }
    function jp(e, a, t) {
      if (e !== null)
        if (e.memoizedProps !== a.pendingProps)
          pe = !0;
        else {
          if (!Ar(e, t) && (a.flags & 128) === 0)
            return pe = !1, oL(
              e,
              a,
              t
            );
          pe = (e.flags & 131072) !== 0;
        }
      else
        pe = !1, F && (a.flags & 1048576) !== 0 && Jc(a, Hu, a.index);
      switch (a.lanes = 0, a.tag) {
        case 16:
          e: {
            var l = a.pendingProps;
            if (e = Ht(a.elementType), a.type = e, typeof e == "function")
              or(e) ? (l = Kt(e, l), a.tag = 1, a = Bn(
                null,
                a,
                e,
                l,
                t
              )) : (a.tag = 0, a = Ai(
                null,
                a,
                e,
                l,
                t
              ));
            else {
              if (e != null) {
                var u = e.$$typeof;
                if (u === Vi) {
                  a.tag = 11, a = In(
                    null,
                    a,
                    e,
                    l,
                    t
                  );
                  break e;
                } else if (u === Wi) {
                  a.tag = 14, a = kn(
                    null,
                    a,
                    e,
                    l,
                    t
                  );
                  break e;
                }
              }
              throw a = ei(e) || e, Error(b(306, a, ""));
            }
          }
          return a;
        case 0:
          return Ai(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 1:
          return l = a.type, u = Kt(
            l,
            a.pendingProps
          ), Bn(
            e,
            a,
            l,
            u,
            t
          );
        case 3:
          e: {
            if (ts(
              a,
              a.stateNode.containerInfo
            ), e === null) throw Error(b(387));
            l = a.pendingProps;
            var o = a.memoizedState;
            u = o.element, xi(e, a), Iu(a, l, null, t);
            var s = a.memoizedState;
            if (l = s.cache, lt(a, ce, l), l !== o.cache && Li(
              a,
              [ce],
              t,
              !0
            ), vu(), l = s.element, o.isDehydrated)
              if (o = {
                element: l,
                isDehydrated: !1,
                cache: s.cache
              }, a.updateQueue.baseState = o, a.memoizedState = o, a.flags & 256) {
                a = Dn(
                  e,
                  a,
                  l,
                  t
                );
                break e;
              } else if (l !== u) {
                u = sa(
                  Error(b(424)),
                  a
                ), qu(u), a = Dn(
                  e,
                  a,
                  l,
                  t
                );
                break e;
              } else
                for (e = a.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, ee = ra(e.firstChild), ke = a, F = !0, pt = null, fa = !0, t = up(
                  a,
                  null,
                  l,
                  t
                ), a.child = t; t; )
                  t.flags = t.flags & -3 | 4096, t = t.sibling;
            else {
              if (_t(), l === u) {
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
          return jo(e, a), e === null ? (t = ec(
            a.type,
            null,
            a.pendingProps,
            null
          )) ? a.memoizedState = t : F || (t = a.type, e = a.pendingProps, l = vs(
            ct.current
          ).createElement(t), l[Ie] = a, l[Ge] = e, Me(l, t, e), be(l), a.stateNode = l) : a.memoizedState = ec(
            a.type,
            e.memoizedProps,
            a.pendingProps,
            e.memoizedState
          ), null;
        case 27:
          return ti(a), e === null && F && (l = a.stateNode = Nm(
            a.type,
            a.pendingProps,
            ct.current
          ), ke = a, fa = !0, u = ee, kt(a.type) ? (Gi = u, ee = ra(l.firstChild)) : ee = u), ve(
            e,
            a,
            a.pendingProps.children,
            t
          ), jo(e, a), e === null && (a.flags |= 4194304), a.child;
        case 5:
          return e === null && F && ((u = l = ee) && (l = OL(
            l,
            a.type,
            a.pendingProps,
            fa
          ), l !== null ? (a.stateNode = l, ke = a, ee = ra(l.firstChild), fa = !1, u = !0) : u = !1), u || bt(a)), ti(a), u = a.type, o = a.pendingProps, s = e !== null ? e.memoizedProps : null, l = o.children, zi(u, o) ? l = null : s !== null && zi(u, s) && (a.flags |= 32), a.memoizedState !== null && (u = mr(
            e,
            a,
            Z0,
            null,
            null,
            t
          ), _u._currentValue = u), jo(e, a), ve(e, a, l, t), a.child;
        case 6:
          return e === null && F && ((e = t = ee) && (t = EL(
            t,
            a.pendingProps,
            fa
          ), t !== null ? (a.stateNode = t, ke = a, ee = null, e = !0) : e = !1), e || bt(a)), null;
        case 13:
          return Kp(e, a, t);
        case 4:
          return ts(
            a,
            a.stateNode.containerInfo
          ), l = a.pendingProps, e === null ? a.child = Vt(
            a,
            null,
            l,
            t
          ) : ve(e, a, l, t), a.child;
        case 11:
          return In(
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
          return u = a.type._context, l = a.pendingProps.children, Xt(a), u = Ae(u), l = l(u), a.flags |= 1, ve(e, a, l, t), a.child;
        case 14:
          return kn(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 15:
          return Vp(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 19:
          return Yp(e, a, t);
        case 31:
          return uL(e, a, t);
        case 22:
          return Wp(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          return Xt(a), l = Ae(ce), e === null ? (u = rr(), u === null && (u = j, o = ir(), u.pooledCache = o, o.refCount++, o !== null && (u.pooledCacheLanes |= t), u = o), a.memoizedState = { parent: l, cache: u }, nr(a), lt(a, ce, u)) : ((e.lanes & t) !== 0 && (xi(e, a), Iu(a, null, null, t), vu()), u = e.memoizedState, o = a.memoizedState, u.parent !== l ? (u = { parent: l, cache: l }, a.memoizedState = u, a.lanes === 0 && (a.memoizedState = a.updateQueue.baseState = u), lt(a, ce, l)) : (l = o.cache, lt(a, ce, l), l !== u.cache && Li(
            a,
            [ce],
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
    function Nf(e, a, t, l, u) {
      if ((a = (e.mode & 32) !== 0) && (a = !1), a) {
        if (e.flags |= 16777216, (u & 335544128) === u)
          if (e.stateNode.complete) e.flags |= 8192;
          else if (ym()) e.flags |= 8192;
          else
            throw Ft = ds, dr;
      } else e.flags &= -16777217;
    }
    function On(e, a) {
      if (a.type !== "stylesheet" || (a.state.loading & 4) !== 0)
        e.flags &= -16777217;
      else if (e.flags |= 16777216, !Gm(a))
        if (ym()) e.flags |= 8192;
        else
          throw Ft = ds, dr;
    }
    function Oo(e, a) {
      a !== null && (e.flags |= 4), e.flags & 16384 && (a = e.tag !== 22 ? Sc() : 536870912, e.lanes |= a, ql |= a);
    }
    function du(e, a) {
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
        for (var u = e.child; u !== null; )
          t |= u.lanes | u.childLanes, l |= u.subtreeFlags & 65011712, l |= u.flags & 65011712, u.return = e, u = u.sibling;
      else
        for (u = e.child; u !== null; )
          t |= u.lanes | u.childLanes, l |= u.subtreeFlags, l |= u.flags, u.return = e, u = u.sibling;
      return e.subtreeFlags |= l, e.childLanes = t, a;
    }
    function sL(e, a, t) {
      var l = a.pendingProps;
      switch (fr(a), a.tag) {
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
          return t = a.stateNode, l = null, e !== null && (l = e.memoizedState.cache), a.memoizedState.cache !== l && (a.flags |= 2048), Fa(ce), Dl(), t.pendingContext && (t.context = t.pendingContext, t.pendingContext = null), (e === null || e.child === null) && (il(a) ? Da(a) : e === null || e.memoizedState.isDehydrated && (a.flags & 256) === 0 || (a.flags |= 1024, Bf())), $(a), null;
        case 26:
          var u = a.type, o = a.memoizedState;
          return e === null ? (Da(a), o !== null ? ($(a), On(a, o)) : ($(a), Nf(
            a,
            u,
            null,
            l,
            t
          ))) : o ? o !== e.memoizedState ? (Da(a), $(a), On(a, o)) : ($(a), a.flags &= -16777217) : (e = e.memoizedProps, e !== l && Da(a), $(a), Nf(
            a,
            u,
            e,
            l,
            t
          )), null;
        case 27:
          if (ls(a), t = ct.current, u = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && Da(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(b(166));
              return $(a), null;
            }
            e = wa.current, il(a) ? fn(a, e) : (e = Nm(u, l, t), a.stateNode = e, Da(a));
          }
          return $(a), null;
        case 5:
          if (ls(a), u = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && Da(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(b(166));
              return $(a), null;
            }
            if (o = wa.current, il(a))
              fn(a, o);
            else {
              var s = vs(
                ct.current
              );
              switch (o) {
                case 1:
                  o = s.createElementNS(
                    "http://www.w3.org/2000/svg",
                    u
                  );
                  break;
                case 2:
                  o = s.createElementNS(
                    "http://www.w3.org/1998/Math/MathML",
                    u
                  );
                  break;
                default:
                  switch (u) {
                    case "svg":
                      o = s.createElementNS(
                        "http://www.w3.org/2000/svg",
                        u
                      );
                      break;
                    case "math":
                      o = s.createElementNS(
                        "http://www.w3.org/1998/Math/MathML",
                        u
                      );
                      break;
                    case "script":
                      o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(
                        o.firstChild
                      );
                      break;
                    case "select":
                      o = typeof l.is == "string" ? s.createElement("select", {
                        is: l.is
                      }) : s.createElement("select"), l.multiple ? o.multiple = !0 : l.size && (o.size = l.size);
                      break;
                    default:
                      o = typeof l.is == "string" ? s.createElement(u, { is: l.is }) : s.createElement(u);
                  }
              }
              o[Ie] = a, o[Ge] = l;
              e: for (s = a.child; s !== null; ) {
                if (s.tag === 5 || s.tag === 6)
                  o.appendChild(s.stateNode);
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
              a.stateNode = o;
              e: switch (Me(o, u, l), u) {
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
          return $(a), Nf(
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
            if (e = ct.current, il(a)) {
              if (e = a.stateNode, t = a.memoizedProps, l = null, u = ke, u !== null)
                switch (u.tag) {
                  case 27:
                  case 5:
                    l = u.memoizedProps;
                }
              e[Ie] = a, e = !!(e.nodeValue === t || l !== null && l.suppressHydrationWarning === !0 || Um(e.nodeValue, t)), e || bt(a, !0);
            } else
              e = vs(e).createTextNode(
                l
              ), e[Ie] = a, a.stateNode = e;
          }
          return $(a), null;
        case 31:
          if (t = a.memoizedState, e === null || e.memoizedState !== null) {
            if (l = il(a), t !== null) {
              if (e === null) {
                if (!l) throw Error(b(318));
                if (e = a.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(b(557));
                e[Ie] = a;
              } else
                _t(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              $(a), e = !1;
            } else
              t = Bf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = t), e = !0;
            if (!e)
              return a.flags & 256 ? (Ve(a), a) : (Ve(a), null);
            if ((a.flags & 128) !== 0)
              throw Error(b(558));
          }
          return $(a), null;
        case 13:
          if (l = a.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (u = il(a), l !== null && l.dehydrated !== null) {
              if (e === null) {
                if (!u) throw Error(b(318));
                if (u = a.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(b(317));
                u[Ie] = a;
              } else
                _t(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              $(a), u = !1;
            } else
              u = Bf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = u), u = !0;
            if (!u)
              return a.flags & 256 ? (Ve(a), a) : (Ve(a), null);
          }
          return Ve(a), (a.flags & 128) !== 0 ? (a.lanes = t, a) : (t = l !== null, e = e !== null && e.memoizedState !== null, t && (l = a.child, u = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (u = l.alternate.memoizedState.cachePool.pool), o = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (o = l.memoizedState.cachePool.pool), o !== u && (l.flags |= 2048)), t !== e && t && (a.child.flags |= 8192), Oo(a, a.updateQueue), $(a), null);
        case 4:
          return Dl(), e === null && Er(a.stateNode.containerInfo), $(a), null;
        case 10:
          return Fa(a.type), $(a), null;
        case 19:
          if (we(fe), l = a.memoizedState, l === null) return $(a), null;
          if (u = (a.flags & 128) !== 0, o = l.rendering, o === null)
            if (u) du(l, !1);
            else {
              if (se !== 0 || e !== null && (e.flags & 128) !== 0)
                for (e = a.child; e !== null; ) {
                  if (o = cs(e), o !== null) {
                    for (a.flags |= 128, du(l, !1), e = o.updateQueue, a.updateQueue = e, Oo(a, e), a.subtreeFlags = 0, e = t, t = a.child; t !== null; )
                      Zc(t, e), t = t.sibling;
                    return Z(
                      fe,
                      fe.current & 1 | 2
                    ), F && Ua(a, l.treeForkCount), a.child;
                  }
                  e = e.sibling;
                }
              l.tail !== null && Ye() > xs && (a.flags |= 128, u = !0, du(l, !1), a.lanes = 4194304);
            }
          else {
            if (!u)
              if (e = cs(o), e !== null) {
                if (a.flags |= 128, u = !0, e = e.updateQueue, a.updateQueue = e, Oo(a, e), du(l, !0), l.tail === null && l.tailMode === "hidden" && !o.alternate && !F)
                  return $(a), null;
              } else
                2 * Ye() - l.renderingStartTime > xs && t !== 536870912 && (a.flags |= 128, u = !0, du(l, !1), a.lanes = 4194304);
            l.isBackwards ? (o.sibling = a.child, a.child = o) : (e = l.last, e !== null ? e.sibling = o : a.child = o, l.last = o);
          }
          return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = Ye(), e.sibling = null, t = fe.current, Z(
            fe,
            u ? t & 1 | 2 : t & 1
          ), F && Ua(a, l.treeForkCount), e) : ($(a), null);
        case 22:
        case 23:
          return Ve(a), cr(), l = a.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (a.flags |= 8192) : l && (a.flags |= 8192), l ? (t & 536870912) !== 0 && (a.flags & 128) === 0 && ($(a), a.subtreeFlags & 6 && (a.flags |= 8192)) : $(a), t = a.updateQueue, t !== null && Oo(a, t.retryQueue), t = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), l = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (l = a.memoizedState.cachePool.pool), l !== t && (a.flags |= 2048), e !== null && we(Pt), null;
        case 24:
          return t = null, e !== null && (t = e.memoizedState.cache), a.memoizedState.cache !== t && (a.flags |= 2048), Fa(ce), $(a), null;
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(b(156, a.tag));
    }
    function fL(e, a) {
      switch (fr(a), a.tag) {
        case 1:
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 3:
          return Fa(ce), Dl(), e = a.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (a.flags = e & -65537 | 128, a) : null;
        case 26:
        case 27:
        case 5:
          return ls(a), null;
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
          return Ve(a), cr(), e !== null && we(Pt), e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 24:
          return Fa(ce), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Zp(e, a) {
      switch (fr(a), a.tag) {
        case 3:
          Fa(ce), Dl();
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
          Ve(a), cr(), e !== null && we(Pt);
          break;
        case 24:
          Fa(ce);
      }
    }
    function eo(e, a) {
      try {
        var t = a.updateQueue, l = t !== null ? t.lastEffect : null;
        if (l !== null) {
          var u = l.next;
          t = u;
          do {
            if ((t.tag & e) === e) {
              l = void 0;
              var o = t.create, s = t.inst;
              l = o(), s.destroy = l;
            }
            t = t.next;
          } while (t !== u);
        }
      } catch (f) {
        W(a, a.return, f);
      }
    }
    function wt(e, a, t) {
      try {
        var l = a.updateQueue, u = l !== null ? l.lastEffect : null;
        if (u !== null) {
          var o = u.next;
          l = o;
          do {
            if ((l.tag & e) === e) {
              var s = l.inst, f = s.destroy;
              if (f !== void 0) {
                s.destroy = void 0, u = a;
                var i = t, r = f;
                try {
                  r();
                } catch (g) {
                  W(
                    u,
                    i,
                    g
                  );
                }
              }
            }
            l = l.next;
          } while (l !== o);
        }
      } catch (g) {
        W(a, a.return, g);
      }
    }
    function Qp(e) {
      var a = e.updateQueue;
      if (a !== null) {
        var t = e.stateNode;
        try {
          sp(a, t);
        } catch (l) {
          W(e, e.return, l);
        }
      }
    }
    function Jp(e, a, t) {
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
    function Au(e, a) {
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
      } catch (u) {
        W(e, a, u);
      }
    }
    function ba(e, a) {
      var t = e.ref, l = e.refCleanup;
      if (t !== null)
        if (typeof l == "function")
          try {
            l();
          } catch (u) {
            W(e, a, u);
          } finally {
            e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
          }
        else if (typeof t == "function")
          try {
            t(null);
          } catch (u) {
            W(e, a, u);
          }
        else t.current = null;
    }
    function $p(e) {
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
      } catch (u) {
        W(e, e.return, u);
      }
    }
    function Pf(e, a, t) {
      try {
        var l = e.stateNode;
        AL(l, e.type, t, a), l[Ge] = a;
      } catch (u) {
        W(e, e.return, u);
      }
    }
    function em(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && kt(e.type) || e.tag === 4;
    }
    function Ff(e) {
      e: for (; ; ) {
        for (; e.sibling === null; ) {
          if (e.return === null || em(e.return)) return null;
          e = e.return;
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
          if (e.tag === 27 && kt(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
          e.child.return = e, e = e.child;
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function Ti(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? (t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t).insertBefore(e, a) : (a = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.appendChild(e), t = t._reactRootContainer, t != null || a.onclick !== null || (a.onclick = za));
      else if (l !== 4 && (l === 27 && kt(e.type) && (t = e.stateNode, a = null), e = e.child, e !== null))
        for (Ti(e, a, t), e = e.sibling; e !== null; )
          Ti(e, a, t), e = e.sibling;
    }
    function gs(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? t.insertBefore(e, a) : t.appendChild(e);
      else if (l !== 4 && (l === 27 && kt(e.type) && (t = e.stateNode), e = e.child, e !== null))
        for (gs(e, a, t), e = e.sibling; e !== null; )
          gs(e, a, t), e = e.sibling;
    }
    function am(e) {
      var a = e.stateNode, t = e.memoizedProps;
      try {
        for (var l = e.type, u = a.attributes; u.length; )
          a.removeAttributeNode(u[0]);
        Me(a, l, t), a[Ie] = e, a[Ge] = t;
      } catch (o) {
        W(e, e.return, o);
      }
    }
    var Ha = !1, ne = !1, Gf = !1, En = typeof WeakSet == "function" ? WeakSet : Set, Ce = null;
    function iL(e, a) {
      if (e = e.containerInfo, Hi = Ms, e = Gc(e), tr(e)) {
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
              var u = l.anchorOffset, o = l.focusNode;
              l = l.focusOffset;
              try {
                t.nodeType, o.nodeType;
              } catch {
                t = null;
                break e;
              }
              var s = 0, f = -1, i = -1, r = 0, g = 0, L = e, d = null;
              a: for (; ; ) {
                for (var m; L !== t || u !== 0 && L.nodeType !== 3 || (f = s + u), L !== o || l !== 0 && L.nodeType !== 3 || (i = s + l), L.nodeType === 3 && (s += L.nodeValue.length), (m = L.firstChild) !== null; )
                  d = L, L = m;
                for (; ; ) {
                  if (L === e) break a;
                  if (d === t && ++r === u && (f = s), d === o && ++g === l && (i = s), (m = L.nextSibling) !== null) break;
                  L = d, d = L.parentNode;
                }
                L = m;
              }
              t = f === -1 || i === -1 ? null : { start: f, end: i };
            } else t = null;
          }
        t = t || { start: 0, end: 0 };
      } else t = null;
      for (qi = { focusedElem: e, selectionRange: t }, Ms = !1, Ce = a; Ce !== null; )
        if (a = Ce, e = a.child, (a.subtreeFlags & 1028) !== 0 && e !== null)
          e.return = a, Ce = e;
        else
          for (; Ce !== null; ) {
            switch (a = Ce, o = a.alternate, e = a.flags, a.tag) {
              case 0:
                if ((e & 4) !== 0 && (e = a.updateQueue, e = e !== null ? e.events : null, e !== null))
                  for (t = 0; t < e.length; t++)
                    u = e[t], u.ref.impl = u.nextImpl;
                break;
              case 11:
              case 15:
                break;
              case 1:
                if ((e & 1024) !== 0 && o !== null) {
                  e = void 0, t = a, u = o.memoizedProps, o = o.memoizedState, l = t.stateNode;
                  try {
                    var S = Kt(
                      t.type,
                      u
                    );
                    e = l.getSnapshotBeforeUpdate(
                      S,
                      o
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
                    Ni(e);
                  else if (t === 1)
                    switch (e.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        Ni(e);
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
    function tm(e, a, t) {
      var l = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          Oa(e, t), l & 4 && eo(5, t);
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
              var u = Kt(
                t.type,
                a.memoizedProps
              );
              a = a.memoizedState;
              try {
                e.componentDidUpdate(
                  u,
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
          l & 64 && Qp(t), l & 512 && Au(t, t.return);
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
              sp(e, a);
            } catch (s) {
              W(t, t.return, s);
            }
          }
          break;
        case 27:
          a === null && l & 4 && am(t);
        case 26:
        case 5:
          Oa(e, t), a === null && l & 4 && $p(t), l & 512 && Au(t, t.return);
          break;
        case 12:
          Oa(e, t);
          break;
        case 31:
          Oa(e, t), l & 4 && om(e, t);
          break;
        case 13:
          Oa(e, t), l & 4 && sm(e, t), l & 64 && (e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null && (t = gL.bind(
            null,
            t
          ), UL(e, t))));
          break;
        case 22:
          if (l = t.memoizedState !== null || Ha, !l) {
            a = a !== null && a.memoizedState !== null || ne, u = Ha;
            var o = ne;
            Ha = l, (ne = a) && !o ? Ea(
              e,
              t,
              (t.subtreeFlags & 8772) !== 0
            ) : Oa(e, t), Ha = u, ne = o;
          }
          break;
        case 30:
          break;
        default:
          Oa(e, t);
      }
    }
    function lm(e) {
      var a = e.alternate;
      a !== null && (e.alternate = null, lm(a)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (a = e.stateNode, a !== null && Zi(a)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
    }
    var ue = null, Ne = !1;
    function Ra(e, a, t) {
      for (t = t.child; t !== null; )
        um(e, a, t), t = t.sibling;
    }
    function um(e, a, t) {
      if (je && typeof je.onCommitFiberUnmount == "function")
        try {
          je.onCommitFiberUnmount(Ku, t);
        } catch {
        }
      switch (t.tag) {
        case 26:
          ne || ba(t, a), Ra(
            e,
            a,
            t
          ), t.memoizedState ? t.memoizedState.count-- : t.stateNode && (t = t.stateNode, t.parentNode.removeChild(t));
          break;
        case 27:
          ne || ba(t, a);
          var l = ue, u = Ne;
          kt(t.type) && (ue = t.stateNode, Ne = !1), Ra(
            e,
            a,
            t
          ), Du(t.stateNode), ue = l, Ne = u;
          break;
        case 5:
          ne || ba(t, a);
        case 6:
          if (l = ue, u = Ne, ue = null, Ra(
            e,
            a,
            t
          ), ue = l, Ne = u, ue !== null)
            if (Ne)
              try {
                (ue.nodeType === 9 ? ue.body : ue.nodeName === "HTML" ? ue.ownerDocument.body : ue).removeChild(t.stateNode);
              } catch (o) {
                W(
                  t,
                  a,
                  o
                );
              }
            else
              try {
                ue.removeChild(t.stateNode);
              } catch (o) {
                W(
                  t,
                  a,
                  o
                );
              }
          break;
        case 18:
          ue !== null && (Ne ? (e = ue, jn(
            e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
            t.stateNode
          ), Fl(e)) : jn(ue, t.stateNode));
          break;
        case 4:
          l = ue, u = Ne, ue = t.stateNode.containerInfo, Ne = !0, Ra(
            e,
            a,
            t
          ), ue = l, Ne = u;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          wt(2, t, a), ne || wt(4, t, a), Ra(
            e,
            a,
            t
          );
          break;
        case 1:
          ne || (ba(t, a), l = t.stateNode, typeof l.componentWillUnmount == "function" && Jp(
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
          ne = (l = ne) || t.memoizedState !== null, Ra(
            e,
            a,
            t
          ), ne = l;
          break;
        default:
          Ra(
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
          Fl(e);
        } catch (t) {
          W(a, a.return, t);
        }
      }
    }
    function sm(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
        try {
          Fl(e);
        } catch (t) {
          W(a, a.return, t);
        }
    }
    function rL(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var a = e.stateNode;
          return a === null && (a = e.stateNode = new En()), a;
        case 22:
          return e = e.stateNode, a = e._retryCache, a === null && (a = e._retryCache = new En()), a;
        default:
          throw Error(b(435, e.tag));
      }
    }
    function Eo(e, a) {
      var t = rL(e);
      a.forEach(function(l) {
        if (!t.has(l)) {
          t.add(l);
          var u = xL.bind(null, e, l);
          l.then(u, u);
        }
      });
    }
    function qe(e, a) {
      var t = a.deletions;
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var u = t[l], o = e, s = a, f = s;
          e: for (; f !== null; ) {
            switch (f.tag) {
              case 27:
                if (kt(f.type)) {
                  ue = f.stateNode, Ne = !1;
                  break e;
                }
                break;
              case 5:
                ue = f.stateNode, Ne = !1;
                break e;
              case 3:
              case 4:
                ue = f.stateNode.containerInfo, Ne = !0;
                break e;
            }
            f = f.return;
          }
          if (ue === null) throw Error(b(160));
          um(o, s, u), ue = null, Ne = !1, o = u.alternate, o !== null && (o.return = null), u.return = null;
        }
      if (a.subtreeFlags & 13886)
        for (a = a.child; a !== null; )
          fm(a, e), a = a.sibling;
    }
    var pa = null;
    function fm(e, a) {
      var t = e.alternate, l = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          qe(a, e), ze(e), l & 4 && (wt(3, e, e.return), eo(3, e), wt(5, e, e.return));
          break;
        case 1:
          qe(a, e), ze(e), l & 512 && (ne || t === null || ba(t, t.return)), l & 64 && Ha && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (t = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = t === null ? l : t.concat(l))));
          break;
        case 26:
          var u = pa;
          if (qe(a, e), ze(e), l & 512 && (ne || t === null || ba(t, t.return)), l & 4) {
            var o = t !== null ? t.memoizedState : null;
            if (l = e.memoizedState, t === null)
              if (l === null)
                if (e.stateNode === null) {
                  e: {
                    l = e.type, t = e.memoizedProps, u = u.ownerDocument || u;
                    a: switch (l) {
                      case "title":
                        o = u.getElementsByTagName("title")[0], (!o || o[Zu] || o[Ie] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = u.createElement(l), u.head.insertBefore(
                          o,
                          u.querySelector("head > title")
                        )), Me(o, l, t), o[Ie] = e, be(o), l = o;
                        break e;
                      case "link":
                        var s = tc(
                          "link",
                          "href",
                          u
                        ).get(l + (t.href || ""));
                        if (s) {
                          for (var f = 0; f < s.length; f++)
                            if (o = s[f], o.getAttribute("href") === (t.href == null || t.href === "" ? null : t.href) && o.getAttribute("rel") === (t.rel == null ? null : t.rel) && o.getAttribute("title") === (t.title == null ? null : t.title) && o.getAttribute("crossorigin") === (t.crossOrigin == null ? null : t.crossOrigin)) {
                              s.splice(f, 1);
                              break a;
                            }
                        }
                        o = u.createElement(l), Me(o, l, t), u.head.appendChild(o);
                        break;
                      case "meta":
                        if (s = tc(
                          "meta",
                          "content",
                          u
                        ).get(l + (t.content || ""))) {
                          for (f = 0; f < s.length; f++)
                            if (o = s[f], o.getAttribute("content") === (t.content == null ? null : "" + t.content) && o.getAttribute("name") === (t.name == null ? null : t.name) && o.getAttribute("property") === (t.property == null ? null : t.property) && o.getAttribute("http-equiv") === (t.httpEquiv == null ? null : t.httpEquiv) && o.getAttribute("charset") === (t.charSet == null ? null : t.charSet)) {
                              s.splice(f, 1);
                              break a;
                            }
                        }
                        o = u.createElement(l), Me(o, l, t), u.head.appendChild(o);
                        break;
                      default:
                        throw Error(b(468, l));
                    }
                    o[Ie] = e, be(o), l = o;
                  }
                  e.stateNode = l;
                } else
                  lc(
                    u,
                    e.type,
                    e.stateNode
                  );
              else
                e.stateNode = ac(
                  u,
                  l,
                  e.memoizedProps
                );
            else
              o !== l ? (o === null ? t.stateNode !== null && (t = t.stateNode, t.parentNode.removeChild(t)) : o.count--, l === null ? lc(
                u,
                e.type,
                e.stateNode
              ) : ac(
                u,
                l,
                e.memoizedProps
              )) : l === null && e.stateNode !== null && Pf(
                e,
                e.memoizedProps,
                t.memoizedProps
              );
          }
          break;
        case 27:
          qe(a, e), ze(e), l & 512 && (ne || t === null || ba(t, t.return)), t !== null && l & 4 && Pf(
            e,
            e.memoizedProps,
            t.memoizedProps
          );
          break;
        case 5:
          if (qe(a, e), ze(e), l & 512 && (ne || t === null || ba(t, t.return)), e.flags & 32) {
            u = e.stateNode;
            try {
              Ol(u, "");
            } catch (S) {
              W(e, e.return, S);
            }
          }
          l & 4 && e.stateNode != null && (u = e.memoizedProps, Pf(
            e,
            u,
            t !== null ? t.memoizedProps : u
          )), l & 1024 && (Gf = !0);
          break;
        case 6:
          if (qe(a, e), ze(e), l & 4) {
            if (e.stateNode === null)
              throw Error(b(162));
            l = e.memoizedProps, t = e.stateNode;
            try {
              t.nodeValue = l;
            } catch (S) {
              W(e, e.return, S);
            }
          }
          break;
        case 3:
          if (Jo = null, u = pa, pa = Is(a.containerInfo), qe(a, e), pa = u, ze(e), l & 4 && t !== null && t.memoizedState.isDehydrated)
            try {
              Fl(a.containerInfo);
            } catch (S) {
              W(e, e.return, S);
            }
          Gf && (Gf = !1, im(e));
          break;
        case 4:
          l = pa, pa = Is(
            e.stateNode.containerInfo
          ), qe(a, e), ze(e), pa = l;
          break;
        case 12:
          qe(a, e), ze(e);
          break;
        case 31:
          qe(a, e), ze(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Eo(e, l)));
          break;
        case 13:
          qe(a, e), ze(e), e.child.flags & 8192 && e.memoizedState !== null != (t !== null && t.memoizedState !== null) && (Fs = Ye()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Eo(e, l)));
          break;
        case 22:
          u = e.memoizedState !== null;
          var i = t !== null && t.memoizedState !== null, r = Ha, g = ne;
          if (Ha = r || u, ne = g || i, qe(a, e), ne = g, Ha = r, ze(e), l & 8192)
            e: for (a = e.stateNode, a._visibility = u ? a._visibility & -2 : a._visibility | 1, u && (t === null || i || Ha || ne || qt(e)), t = null, a = e; ; ) {
              if (a.tag === 5 || a.tag === 26) {
                if (t === null) {
                  i = t = a;
                  try {
                    if (o = i.stateNode, u)
                      s = o.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
                    else {
                      f = i.stateNode;
                      var L = i.memoizedProps.style, d = L != null && L.hasOwnProperty("display") ? L.display : null;
                      f.style.display = d == null || typeof d == "boolean" ? "" : ("" + d).trim();
                    }
                  } catch (S) {
                    W(i, i.return, S);
                  }
                }
              } else if (a.tag === 6) {
                if (t === null) {
                  i = a;
                  try {
                    i.stateNode.nodeValue = u ? "" : i.memoizedProps;
                  } catch (S) {
                    W(i, i.return, S);
                  }
                }
              } else if (a.tag === 18) {
                if (t === null) {
                  i = a;
                  try {
                    var m = i.stateNode;
                    u ? Zn(m, !0) : Zn(i.stateNode, !1);
                  } catch (S) {
                    W(i, i.return, S);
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
          l & 4 && (l = e.updateQueue, l !== null && (t = l.retryQueue, t !== null && (l.retryQueue = null, Eo(e, t))));
          break;
        case 19:
          qe(a, e), ze(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Eo(e, l)));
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
            if (em(l)) {
              t = l;
              break;
            }
            l = l.return;
          }
          if (t == null) throw Error(b(160));
          switch (t.tag) {
            case 27:
              var u = t.stateNode, o = Ff(e);
              gs(e, o, u);
              break;
            case 5:
              var s = t.stateNode;
              t.flags & 32 && (Ol(s, ""), t.flags &= -33);
              var f = Ff(e);
              gs(e, f, s);
              break;
            case 3:
            case 4:
              var i = t.stateNode.containerInfo, r = Ff(e);
              Ti(
                e,
                r,
                i
              );
              break;
            default:
              throw Error(b(161));
          }
        } catch (g) {
          W(e, e.return, g);
        }
        e.flags &= -3;
      }
      a & 4096 && (e.flags &= -4097);
    }
    function im(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var a = e;
          im(a), a.tag === 5 && a.flags & 1024 && a.stateNode.reset(), e = e.sibling;
        }
    }
    function Oa(e, a) {
      if (a.subtreeFlags & 8772)
        for (a = a.child; a !== null; )
          tm(e, a.alternate, a), a = a.sibling;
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
            typeof t.componentWillUnmount == "function" && Jp(
              a,
              a.return,
              t
            ), qt(a);
            break;
          case 27:
            Du(a.stateNode);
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
        var l = a.alternate, u = e, o = a, s = o.flags;
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            Ea(
              u,
              o,
              t
            ), eo(4, o);
            break;
          case 1:
            if (Ea(
              u,
              o,
              t
            ), l = o, u = l.stateNode, typeof u.componentDidMount == "function")
              try {
                u.componentDidMount();
              } catch (r) {
                W(l, l.return, r);
              }
            if (l = o, u = l.updateQueue, u !== null) {
              var f = l.stateNode;
              try {
                var i = u.shared.hiddenCallbacks;
                if (i !== null)
                  for (u.shared.hiddenCallbacks = null, u = 0; u < i.length; u++)
                    op(i[u], f);
              } catch (r) {
                W(l, l.return, r);
              }
            }
            t && s & 64 && Qp(o), Au(o, o.return);
            break;
          case 27:
            am(o);
          case 26:
          case 5:
            Ea(
              u,
              o,
              t
            ), t && l === null && s & 4 && $p(o), Au(o, o.return);
            break;
          case 12:
            Ea(
              u,
              o,
              t
            );
            break;
          case 31:
            Ea(
              u,
              o,
              t
            ), t && s & 4 && om(u, o);
            break;
          case 13:
            Ea(
              u,
              o,
              t
            ), t && s & 4 && sm(u, o);
            break;
          case 22:
            o.memoizedState === null && Ea(
              u,
              o,
              t
            ), Au(o, o.return);
            break;
          case 30:
            break;
          default:
            Ea(
              u,
              o,
              t
            );
        }
        a = a.sibling;
      }
    }
    function Mr(e, a) {
      var t = null;
      e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), e = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (e = a.memoizedState.cachePool.pool), e !== t && (e != null && e.refCount++, t != null && Ju(t));
    }
    function Tr(e, a) {
      e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && Ju(e));
    }
    function ca(e, a, t, l) {
      if (a.subtreeFlags & 10256)
        for (a = a.child; a !== null; )
          rm(
            e,
            a,
            t,
            l
          ), a = a.sibling;
    }
    function rm(e, a, t, l) {
      var u = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          ca(
            e,
            a,
            t,
            l
          ), u & 2048 && eo(9, a);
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
          ), u & 2048 && (e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && Ju(e)));
          break;
        case 12:
          if (u & 2048) {
            ca(
              e,
              a,
              t,
              l
            ), e = a.stateNode;
            try {
              var o = a.memoizedProps, s = o.id, f = o.onPostCommit;
              typeof f == "function" && f(
                s,
                a.alternate === null ? "mount" : "update",
                e.passiveEffectDuration,
                -0
              );
            } catch (i) {
              W(a, a.return, i);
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
          o = a.stateNode, s = a.alternate, a.memoizedState !== null ? o._visibility & 2 ? ca(
            e,
            a,
            t,
            l
          ) : Mu(e, a) : o._visibility & 2 ? ca(
            e,
            a,
            t,
            l
          ) : (o._visibility |= 2, dl(
            e,
            a,
            t,
            l,
            (a.subtreeFlags & 10256) !== 0 || !1
          )), u & 2048 && Mr(s, a);
          break;
        case 24:
          ca(
            e,
            a,
            t,
            l
          ), u & 2048 && Tr(a.alternate, a);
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
    function dl(e, a, t, l, u) {
      for (u = u && ((a.subtreeFlags & 10256) !== 0 || !1), a = a.child; a !== null; ) {
        var o = e, s = a, f = t, i = l, r = s.flags;
        switch (s.tag) {
          case 0:
          case 11:
          case 15:
            dl(
              o,
              s,
              f,
              i,
              u
            ), eo(8, s);
            break;
          case 23:
            break;
          case 22:
            var g = s.stateNode;
            s.memoizedState !== null ? g._visibility & 2 ? dl(
              o,
              s,
              f,
              i,
              u
            ) : Mu(
              o,
              s
            ) : (g._visibility |= 2, dl(
              o,
              s,
              f,
              i,
              u
            )), u && r & 2048 && Mr(
              s.alternate,
              s
            );
            break;
          case 24:
            dl(
              o,
              s,
              f,
              i,
              u
            ), u && r & 2048 && Tr(s.alternate, s);
            break;
          default:
            dl(
              o,
              s,
              f,
              i,
              u
            );
        }
        a = a.sibling;
      }
    }
    function Mu(e, a) {
      if (a.subtreeFlags & 10256)
        for (a = a.child; a !== null; ) {
          var t = e, l = a, u = l.flags;
          switch (l.tag) {
            case 22:
              Mu(t, l), u & 2048 && Mr(
                l.alternate,
                l
              );
              break;
            case 24:
              Mu(t, l), u & 2048 && Tr(l.alternate, l);
              break;
            default:
              Mu(t, l);
          }
          a = a.sibling;
        }
    }
    var xu = 8192;
    function rl(e, a, t) {
      if (e.subtreeFlags & xu)
        for (e = e.child; e !== null; )
          dm(
            e,
            a,
            t
          ), e = e.sibling;
    }
    function dm(e, a, t) {
      switch (e.tag) {
        case 26:
          rl(
            e,
            a,
            t
          ), e.flags & xu && e.memoizedState !== null && KL(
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
          e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = xu, xu = 16777216, rl(
            e,
            a,
            t
          ), xu = l) : rl(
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
    function nm(e) {
      var a = e.alternate;
      if (a !== null && (e = a.child, e !== null)) {
        a.child = null;
        do
          a = e.sibling, e.sibling = null, e = a;
        while (e !== null);
      }
    }
    function nu(e) {
      var a = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (a !== null)
          for (var t = 0; t < a.length; t++) {
            var l = a[t];
            Ce = l, pm(
              l,
              e
            );
          }
        nm(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; )
          cm(e), e = e.sibling;
    }
    function cm(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          nu(e), e.flags & 2048 && wt(9, e, e.return);
          break;
        case 3:
          nu(e);
          break;
        case 12:
          nu(e);
          break;
        case 22:
          var a = e.stateNode;
          e.memoizedState !== null && a._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (a._visibility &= -3, Zo(e)) : nu(e);
          break;
        default:
          nu(e);
      }
    }
    function Zo(e) {
      var a = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (a !== null)
          for (var t = 0; t < a.length; t++) {
            var l = a[t];
            Ce = l, pm(
              l,
              e
            );
          }
        nm(e);
      }
      for (e = e.child; e !== null; ) {
        switch (a = e, a.tag) {
          case 0:
          case 11:
          case 15:
            wt(8, a, a.return), Zo(a);
            break;
          case 22:
            t = a.stateNode, t._visibility & 2 && (t._visibility &= -3, Zo(a));
            break;
          default:
            Zo(a);
        }
        e = e.sibling;
      }
    }
    function pm(e, a) {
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
            Ju(t.memoizedState.cache);
        }
        if (l = t.child, l !== null) l.return = t, Ce = l;
        else
          e: for (t = e; Ce !== null; ) {
            l = Ce;
            var u = l.sibling, o = l.return;
            if (lm(l), l === t) {
              Ce = null;
              break e;
            }
            if (u !== null) {
              u.return = o, Ce = u;
              break e;
            }
            Ce = o;
          }
      }
    }
    var dL = {
      getCacheForType: function(e) {
        var a = Ae(ce), t = a.data.get(e);
        return t === void 0 && (t = e(), a.data.set(e, t)), t;
      },
      cacheSignal: function() {
        return Ae(ce).controller.signal;
      }
    }, nL = typeof WeakMap == "function" ? WeakMap : Map, G = 0, j = null, N = null, P = 0, V = 0, Xe = null, rt = !1, Wl = !1, Br = !1, Ka = 0, se = 0, vt = 0, Gt = 0, Dr = 0, Ke = 0, ql = 0, Tu = null, Pe = null, Bi = !1, Fs = 0, mm = 0, xs = 1 / 0, ys = null, Lt = null, he = 0, gt = null, zl = null, Ga = 0, Di = 0, Ri = null, hm = null, Bu = 0, Oi = null;
    function Qe() {
      return (G & 2) !== 0 && P !== 0 ? P & -P : B.T !== null ? Or() : vc();
    }
    function Lm() {
      if (Ke === 0)
        if ((P & 536870912) === 0 || F) {
          var e = vo;
          vo <<= 1, (vo & 3932160) === 0 && (vo = 262144), Ke = e;
        } else Ke = 536870912;
      return e = $e.current, e !== null && (e.flags |= 32), Ke;
    }
    function Fe(e, a, t) {
      (e === j && (V === 2 || V === 9) || e.cancelPendingCommit !== null) && (Nl(e, 0), dt(
        e,
        P,
        Ke,
        !1
      )), ju(e, t), ((G & 2) === 0 || e !== j) && (e === j && ((G & 2) === 0 && (Gt |= t), se === 4 && dt(
        e,
        P,
        Ke,
        !1
      )), Ia(e));
    }
    function gm(e, a, t) {
      if ((G & 6) !== 0) throw Error(b(327));
      var l = !t && (a & 127) === 0 && (a & e.expiredLanes) === 0 || Yu(e, a), u = l ? mL(e, a) : _f(e, a, !0), o = l;
      do {
        if (u === 0) {
          Wl && !l && dt(e, a, 0, !1);
          break;
        } else {
          if (t = e.current.alternate, o && !cL(t)) {
            u = _f(e, a, !1), o = !1;
            continue;
          }
          if (u === 2) {
            if (o = a, e.errorRecoveryDisabledLanes & o)
              var s = 0;
            else
              s = e.pendingLanes & -536870913, s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
            if (s !== 0) {
              a = s;
              e: {
                var f = e;
                u = Tu;
                var i = f.current.memoizedState.isDehydrated;
                if (i && (Nl(f, s).flags |= 256), s = _f(
                  f,
                  s,
                  !1
                ), s !== 2) {
                  if (Br && !i) {
                    f.errorRecoveryDisabledLanes |= o, Gt |= o, u = 4;
                    break e;
                  }
                  o = Pe, Pe = u, o !== null && (Pe === null ? Pe = o : Pe.push.apply(
                    Pe,
                    o
                  ));
                }
                u = s;
              }
              if (o = !1, u !== 2) continue;
            }
          }
          if (u === 1) {
            Nl(e, 0), dt(e, a, 0, !0);
            break;
          }
          e: {
            switch (l = e, o = u, o) {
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
                  !rt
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
            if ((a & 62914560) === a && (u = Fs + 300 - Ye(), 10 < u)) {
              if (dt(
                l,
                a,
                Ke,
                !rt
              ), Bs(l, 0, !0) !== 0) break e;
              Ga = a, l.timeoutHandle = qm(
                Un.bind(
                  null,
                  l,
                  t,
                  Pe,
                  ys,
                  Bi,
                  a,
                  Ke,
                  Gt,
                  ql,
                  rt,
                  o,
                  "Throttled",
                  -0,
                  0
                ),
                u
              );
              break e;
            }
            Un(
              l,
              t,
              Pe,
              ys,
              Bi,
              a,
              Ke,
              Gt,
              ql,
              rt,
              o,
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
    function Un(e, a, t, l, u, o, s, f, i, r, g, L, d, m) {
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
        }, dm(
          a,
          o,
          L
        );
        var S = (o & 62914560) === o ? Fs - Ye() : (o & 4194048) === o ? mm - Ye() : 0;
        if (S = YL(
          L,
          S
        ), S !== null) {
          Ga = o, e.cancelPendingCommit = S(
            qn.bind(
              null,
              e,
              a,
              o,
              t,
              l,
              u,
              s,
              f,
              i,
              g,
              L,
              null,
              d,
              m
            )
          ), dt(e, o, s, !r);
          return;
        }
      }
      qn(
        e,
        a,
        o,
        t,
        l,
        u,
        s,
        f,
        i
      );
    }
    function cL(e) {
      for (var a = e; ; ) {
        var t = a.tag;
        if ((t === 0 || t === 11 || t === 15) && a.flags & 16384 && (t = a.updateQueue, t !== null && (t = t.stores, t !== null)))
          for (var l = 0; l < t.length; l++) {
            var u = t[l], o = u.getSnapshot;
            u = u.value;
            try {
              if (!Je(o(), u)) return !1;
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
      a &= ~Dr, a &= ~Gt, e.suspendedLanes |= a, e.pingedLanes &= ~a, l && (e.warmLanes |= a), l = e.expirationTimes;
      for (var u = a; 0 < u; ) {
        var o = 31 - Ze(u), s = 1 << o;
        l[o] = -1, u &= ~s;
      }
      t !== 0 && Cc(e, t, a);
    }
    function Gs() {
      return (G & 6) === 0 ? (ao(0, !1), !1) : !0;
    }
    function Rr() {
      if (N !== null) {
        if (V === 0)
          var e = N.return;
        else
          e = N, Na = Jt = null, gr(e), Ml = null, zu = 0, e = N;
        for (; e !== null; )
          Zp(e.alternate, e), e = e.return;
        N = null;
      }
    }
    function Nl(e, a) {
      var t = e.timeoutHandle;
      t !== -1 && (e.timeoutHandle = -1, BL(t)), t = e.cancelPendingCommit, t !== null && (e.cancelPendingCommit = null, t()), Ga = 0, Rr(), j = e, N = t = Pa(e.current, null), P = a, V = 0, Xe = null, rt = !1, Wl = Yu(e, a), Br = !1, ql = Ke = Dr = Gt = vt = se = 0, Pe = Tu = null, Bi = !1, (a & 8) !== 0 && (a |= a & 32);
      var l = e.entangledLanes;
      if (l !== 0)
        for (e = e.entanglements, l &= a; 0 < l; ) {
          var u = 31 - Ze(l), o = 1 << u;
          a |= e[u], l &= ~o;
        }
      return Ka = a, Es(), t;
    }
    function xm(e, a) {
      U = null, B.H = Pu, a === Vl || a === Hs ? (a = pn(), V = 3) : a === dr ? (a = pn(), V = 4) : V = a === kr ? 8 : a !== null && typeof a == "object" && typeof a.then == "function" ? 6 : 1, Xe = a, N === null && (se = 1, hs(
        e,
        sa(a, e.current)
      ));
    }
    function ym() {
      var e = $e.current;
      return e === null ? !0 : (P & 4194048) === P ? ia === null : (P & 62914560) === P || (P & 536870912) !== 0 ? e === ia : !1;
    }
    function Sm() {
      var e = B.H;
      return B.H = Pu, e === null ? Pu : e;
    }
    function Cm() {
      var e = B.A;
      return B.A = dL, e;
    }
    function Ss() {
      se = 4, rt || (P & 4194048) !== P && $e.current !== null || (Wl = !0), (vt & 134217727) === 0 && (Gt & 134217727) === 0 || j === null || dt(
        j,
        P,
        Ke,
        !1
      );
    }
    function _f(e, a, t) {
      var l = G;
      G |= 2;
      var u = Sm(), o = Cm();
      (j !== e || P !== a) && (ys = null, Nl(e, a)), a = !1;
      var s = se;
      e: do
        try {
          if (V !== 0 && N !== null) {
            var f = N, i = Xe;
            switch (V) {
              case 8:
                Rr(), s = 6;
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                $e.current === null && (a = !0);
                var r = V;
                if (V = 0, Xe = null, wl(e, f, i, r), t && Wl) {
                  s = 0;
                  break e;
                }
                break;
              default:
                r = V, V = 0, Xe = null, wl(e, f, i, r);
            }
          }
          pL(), s = se;
          break;
        } catch (g) {
          xm(e, g);
        }
      while (!0);
      return a && e.shellSuspendCounter++, Na = Jt = null, G = l, B.H = u, B.A = o, N === null && (j = null, P = 0, Es()), s;
    }
    function pL() {
      for (; N !== null; ) bm(N);
    }
    function mL(e, a) {
      var t = G;
      G |= 2;
      var l = Sm(), u = Cm();
      j !== e || P !== a ? (ys = null, xs = Ye() + 500, Nl(e, a)) : Wl = Yu(
        e,
        a
      );
      e: do
        try {
          if (V !== 0 && N !== null) {
            a = N;
            var o = Xe;
            a: switch (V) {
              case 1:
                V = 0, Xe = null, wl(e, a, o, 1);
                break;
              case 2:
              case 9:
                if (cn(o)) {
                  V = 0, Xe = null, Hn(a);
                  break;
                }
                a = function() {
                  V !== 2 && V !== 9 || j !== e || (V = 7), Ia(e);
                }, o.then(a, a);
                break e;
              case 3:
                V = 7;
                break e;
              case 4:
                V = 5;
                break e;
              case 7:
                cn(o) ? (V = 0, Xe = null, Hn(a)) : (V = 0, Xe = null, wl(e, a, o, 7));
                break;
              case 5:
                var s = null;
                switch (N.tag) {
                  case 26:
                    s = N.memoizedState;
                  case 5:
                  case 27:
                    var f = N;
                    if (s ? Gm(s) : f.stateNode.complete) {
                      V = 0, Xe = null;
                      var i = f.sibling;
                      if (i !== null) N = i;
                      else {
                        var r = f.return;
                        r !== null ? (N = r, _s(r)) : N = null;
                      }
                      break a;
                    }
                }
                V = 0, Xe = null, wl(e, a, o, 5);
                break;
              case 6:
                V = 0, Xe = null, wl(e, a, o, 6);
                break;
              case 8:
                Rr(), se = 6;
                break e;
              default:
                throw Error(b(462));
            }
          }
          hL();
          break;
        } catch (g) {
          xm(e, g);
        }
      while (!0);
      return Na = Jt = null, B.H = l, B.A = u, G = t, N !== null ? 0 : (j = null, P = 0, Es(), se);
    }
    function hL() {
      for (; N !== null && !z1(); )
        bm(N);
    }
    function bm(e) {
      var a = jp(e.alternate, e, Ka);
      e.memoizedProps = e.pendingProps, a === null ? _s(e) : N = a;
    }
    function Hn(e) {
      var a = e, t = a.alternate;
      switch (a.tag) {
        case 15:
        case 0:
          a = Tn(
            t,
            a,
            a.pendingProps,
            a.type,
            void 0,
            P
          );
          break;
        case 11:
          a = Tn(
            t,
            a,
            a.pendingProps,
            a.type.render,
            a.ref,
            P
          );
          break;
        case 5:
          gr(a);
        default:
          Zp(t, a), a = N = Zc(a, Ka), a = jp(t, a, Ka);
      }
      e.memoizedProps = e.pendingProps, a === null ? _s(e) : N = a;
    }
    function wl(e, a, t, l) {
      Na = Jt = null, gr(a), Ml = null, zu = 0;
      var u = a.return;
      try {
        if (lL(
          e,
          u,
          a,
          t,
          P
        )) {
          se = 1, hs(
            e,
            sa(t, e.current)
          ), N = null;
          return;
        }
      } catch (o) {
        if (u !== null) throw N = u, o;
        se = 1, hs(
          e,
          sa(t, e.current)
        ), N = null;
        return;
      }
      a.flags & 32768 ? (F || l === 1 ? e = !0 : Wl || (P & 536870912) !== 0 ? e = !1 : (rt = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = $e.current, l !== null && l.tag === 13 && (l.flags |= 16384))), wm(a, e)) : _s(a);
    }
    function _s(e) {
      var a = e;
      do {
        if ((a.flags & 32768) !== 0) {
          wm(
            a,
            rt
          );
          return;
        }
        e = a.return;
        var t = sL(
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
    function wm(e, a) {
      do {
        var t = fL(e.alternate, e);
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
    function qn(e, a, t, l, u, o, s, f, i) {
      e.cancelPendingCommit = null;
      do
        Xs();
      while (he !== 0);
      if ((G & 6) !== 0) throw Error(b(327));
      if (a !== null) {
        if (a === e.current) throw Error(b(177));
        if (o = a.lanes | a.childLanes, o |= lr, Y1(
          e,
          t,
          o,
          s,
          f,
          i
        ), e === j && (N = j = null, P = 0), zl = a, gt = e, Ga = t, Di = o, Ri = u, hm = l, (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, yL(us, function() {
          return Mm(), null;
        })) : (e.callbackNode = null, e.callbackPriority = 0), l = (a.flags & 13878) !== 0, (a.subtreeFlags & 13878) !== 0 || l) {
          l = B.T, B.T = null, u = _.p, _.p = 2, s = G, G |= 4;
          try {
            iL(e, a, t);
          } finally {
            G = s, _.p = u, B.T = l;
          }
        }
        he = 1, vm(), Im(), km();
      }
    }
    function vm() {
      if (he === 1) {
        he = 0;
        var e = gt, a = zl, t = (a.flags & 13878) !== 0;
        if ((a.subtreeFlags & 13878) !== 0 || t) {
          t = B.T, B.T = null;
          var l = _.p;
          _.p = 2;
          var u = G;
          G |= 4;
          try {
            fm(a, e);
            var o = qi, s = Gc(e.containerInfo), f = o.focusedElem, i = o.selectionRange;
            if (s !== f && f && f.ownerDocument && Fc(
              f.ownerDocument.documentElement,
              f
            )) {
              if (i !== null && tr(f)) {
                var r = i.start, g = i.end;
                if (g === void 0 && (g = r), "selectionStart" in f)
                  f.selectionStart = r, f.selectionEnd = Math.min(
                    g,
                    f.value.length
                  );
                else {
                  var L = f.ownerDocument || document, d = L && L.defaultView || window;
                  if (d.getSelection) {
                    var m = d.getSelection(), S = f.textContent.length, w = Math.min(i.start, S), I = i.end === void 0 ? w : Math.min(i.end, S);
                    !m.extend && w > I && (s = I, I = w, w = s);
                    var p = un(
                      f,
                      w
                    ), n = un(
                      f,
                      I
                    );
                    if (p && n && (m.rangeCount !== 1 || m.anchorNode !== p.node || m.anchorOffset !== p.offset || m.focusNode !== n.node || m.focusOffset !== n.offset)) {
                      var x = L.createRange();
                      x.setStart(p.node, p.offset), m.removeAllRanges(), w > I ? (m.addRange(x), m.extend(n.node, n.offset)) : (x.setEnd(n.node, n.offset), m.addRange(x));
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
            Ms = !!Hi, qi = Hi = null;
          } finally {
            G = u, _.p = l, B.T = t;
          }
        }
        e.current = a, he = 2;
      }
    }
    function Im() {
      if (he === 2) {
        he = 0;
        var e = gt, a = zl, t = (a.flags & 8772) !== 0;
        if ((a.subtreeFlags & 8772) !== 0 || t) {
          t = B.T, B.T = null;
          var l = _.p;
          _.p = 2;
          var u = G;
          G |= 4;
          try {
            tm(e, a.alternate, a);
          } finally {
            G = u, _.p = l, B.T = t;
          }
        }
        he = 3;
      }
    }
    function km() {
      if (he === 4 || he === 3) {
        he = 0, N1();
        var e = gt, a = zl, t = Ga, l = hm;
        (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? he = 5 : (he = 0, zl = gt = null, Am(e, e.pendingLanes));
        var u = e.pendingLanes;
        if (u === 0 && (Lt = null), ji(t), a = a.stateNode, je && typeof je.onCommitFiberRoot == "function")
          try {
            je.onCommitFiberRoot(
              Ku,
              a,
              void 0,
              (a.current.flags & 128) === 128
            );
          } catch {
          }
        if (l !== null) {
          a = B.T, u = _.p, _.p = 2, B.T = null;
          try {
            for (var o = e.onRecoverableError, s = 0; s < l.length; s++) {
              var f = l[s];
              o(f.value, {
                componentStack: f.stack
              });
            }
          } finally {
            B.T = a, _.p = u;
          }
        }
        (Ga & 3) !== 0 && Xs(), Ia(e), u = e.pendingLanes, (t & 261930) !== 0 && (u & 42) !== 0 ? e === Oi ? Bu++ : (Bu = 0, Oi = e) : Bu = 0, ao(0, !1);
      }
    }
    function Am(e, a) {
      (e.pooledCacheLanes &= a) === 0 && (a = e.pooledCache, a != null && (e.pooledCache = null, Ju(a)));
    }
    function Xs() {
      return vm(), Im(), km(), Mm();
    }
    function Mm() {
      if (he !== 5) return !1;
      var e = gt, a = Di;
      Di = 0;
      var t = ji(Ga), l = B.T, u = _.p;
      try {
        _.p = 32 > t ? 32 : t, B.T = null, t = Ri, Ri = null;
        var o = gt, s = Ga;
        if (he = 0, zl = gt = null, Ga = 0, (G & 6) !== 0) throw Error(b(331));
        var f = G;
        if (G |= 4, cm(o.current), rm(
          o,
          o.current,
          s,
          t
        ), G = f, ao(0, !1), je && typeof je.onPostCommitFiberRoot == "function")
          try {
            je.onPostCommitFiberRoot(Ku, o);
          } catch {
          }
        return !0;
      } finally {
        _.p = u, B.T = l, Am(e, a);
      }
    }
    function zn(e, a, t) {
      a = sa(t, a), a = ki(e.stateNode, a, 2), e = ht(e, a, 2), e !== null && (ju(e, 2), Ia(e));
    }
    function W(e, a, t) {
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
            if (typeof a.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Lt === null || !Lt.has(l))) {
              e = sa(t, e), t = _p(2), l = ht(a, t, 2), l !== null && (Xp(
                t,
                l,
                a,
                e
              ), ju(l, 2), Ia(l));
              break;
            }
          }
          a = a.return;
        }
    }
    function Xf(e, a, t) {
      var l = e.pingCache;
      if (l === null) {
        l = e.pingCache = new nL();
        var u = /* @__PURE__ */ new Set();
        l.set(a, u);
      } else
        u = l.get(a), u === void 0 && (u = /* @__PURE__ */ new Set(), l.set(a, u));
      u.has(t) || (Br = !0, u.add(t), e = LL.bind(null, e, a, t), a.then(e, e));
    }
    function LL(e, a, t) {
      var l = e.pingCache;
      l !== null && l.delete(a), e.pingedLanes |= e.suspendedLanes & t, e.warmLanes &= ~t, j === e && (P & t) === t && (se === 4 || se === 3 && (P & 62914560) === P && 300 > Ye() - Fs ? (G & 2) === 0 && Nl(e, 0) : Dr |= t, ql === P && (ql = 0)), Ia(e);
    }
    function Tm(e, a) {
      a === 0 && (a = Sc()), e = Qt(e, a), e !== null && (ju(e, a), Ia(e));
    }
    function gL(e) {
      var a = e.memoizedState, t = 0;
      a !== null && (t = a.retryLane), Tm(e, t);
    }
    function xL(e, a) {
      var t = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var l = e.stateNode, u = e.memoizedState;
          u !== null && (t = u.retryLane);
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
      l !== null && l.delete(a), Tm(e, t);
    }
    function yL(e, a) {
      return Ki(e, a);
    }
    var Cs = null, nl = null, Ei = !1, bs = !1, Vf = !1, nt = 0;
    function Ia(e) {
      e !== nl && e.next === null && (nl === null ? Cs = nl = e : nl = nl.next = e), bs = !0, Ei || (Ei = !0, CL());
    }
    function ao(e, a) {
      if (!Vf && bs) {
        Vf = !0;
        do
          for (var t = !1, l = Cs; l !== null; ) {
            if (!a)
              if (e !== 0) {
                var u = l.pendingLanes;
                if (u === 0) var o = 0;
                else {
                  var s = l.suspendedLanes, f = l.pingedLanes;
                  o = (1 << 31 - Ze(42 | e) + 1) - 1, o &= u & ~(s & ~f), o = o & 201326741 ? o & 201326741 | 1 : o ? o | 2 : 0;
                }
                o !== 0 && (t = !0, Nn(l, o));
              } else
                o = P, o = Bs(
                  l,
                  l === j ? o : 0,
                  l.cancelPendingCommit !== null || l.timeoutHandle !== -1
                ), (o & 3) === 0 || Yu(l, o) || (t = !0, Nn(l, o));
            l = l.next;
          }
        while (t);
        Vf = !1;
      }
    }
    function SL() {
      Bm();
    }
    function Bm() {
      bs = Ei = !1;
      var e = 0;
      nt !== 0 && TL() && (e = nt);
      for (var a = Ye(), t = null, l = Cs; l !== null; ) {
        var u = l.next, o = Dm(l, a);
        o === 0 ? (l.next = null, t === null ? Cs = u : t.next = u, u === null && (nl = t)) : (t = l, (e !== 0 || (o & 3) !== 0) && (bs = !0)), l = u;
      }
      he !== 0 && he !== 5 || ao(e, !1), nt !== 0 && (nt = 0);
    }
    function Dm(e, a) {
      for (var t = e.suspendedLanes, l = e.pingedLanes, u = e.expirationTimes, o = e.pendingLanes & -62914561; 0 < o; ) {
        var s = 31 - Ze(o), f = 1 << s, i = u[s];
        i === -1 ? ((f & t) === 0 || (f & l) !== 0) && (u[s] = K1(f, a)) : i <= a && (e.expiredLanes |= f), o &= ~f;
      }
      if (a = j, t = P, t = Bs(
        e,
        e === a ? t : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l = e.callbackNode, t === 0 || e === a && (V === 2 || V === 9) || e.cancelPendingCommit !== null)
        return l !== null && l !== null && Sf(l), e.callbackNode = null, e.callbackPriority = 0;
      if ((t & 3) === 0 || Yu(e, t)) {
        if (a = t & -t, a === e.callbackPriority) return a;
        switch (l !== null && Sf(l), ji(t)) {
          case 2:
          case 8:
            t = xc;
            break;
          case 32:
            t = us;
            break;
          case 268435456:
            t = yc;
            break;
          default:
            t = us;
        }
        return l = Rm.bind(null, e), t = Ki(t, l), e.callbackPriority = a, e.callbackNode = t, a;
      }
      return l !== null && l !== null && Sf(l), e.callbackPriority = 2, e.callbackNode = null, 2;
    }
    function Rm(e, a) {
      if (he !== 0 && he !== 5)
        return e.callbackNode = null, e.callbackPriority = 0, null;
      var t = e.callbackNode;
      if (Xs() && e.callbackNode !== t)
        return null;
      var l = P;
      return l = Bs(
        e,
        e === j ? l : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l === 0 ? null : (gm(e, l, a), Dm(e, Ye()), e.callbackNode != null && e.callbackNode === t ? Rm.bind(null, e) : null);
    }
    function Nn(e, a) {
      if (Xs()) return null;
      gm(e, a, !0);
    }
    function CL() {
      DL(function() {
        (G & 6) !== 0 ? Ki(
          gc,
          SL
        ) : Bm();
      });
    }
    function Or() {
      if (nt === 0) {
        var e = El;
        e === 0 && (e = wo, wo <<= 1, (wo & 261888) === 0 && (wo = 256)), nt = e;
      }
      return nt;
    }
    function Pn(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Fo("" + e);
    }
    function Fn(e, a) {
      var t = a.ownerDocument.createElement("input");
      return t.name = a.name, t.value = a.value, e.id && t.setAttribute("form", e.id), a.parentNode.insertBefore(t, a), e = new FormData(e), t.parentNode.removeChild(t), e;
    }
    function bL(e, a, t, l, u) {
      if (a === "submit" && t && t.stateNode === u) {
        var o = Pn(
          (u[Ge] || null).action
        ), s = l.submitter;
        s && (a = (a = s[Ge] || null) ? Pn(a.formAction) : s.getAttribute("formAction"), a !== null && (o = a, s = null));
        var f = new Ds(
          "action",
          "action",
          null,
          l,
          u
        );
        e.push({
          event: f,
          listeners: [
            {
              instance: null,
              listener: function() {
                if (l.defaultPrevented) {
                  if (nt !== 0) {
                    var i = s ? Fn(u, s) : new FormData(u);
                    vi(
                      t,
                      {
                        pending: !0,
                        data: i,
                        method: u.method,
                        action: o
                      },
                      null,
                      i
                    );
                  }
                } else
                  typeof o == "function" && (f.preventDefault(), i = s ? Fn(u, s) : new FormData(u), vi(
                    t,
                    {
                      pending: !0,
                      data: i,
                      method: u.method,
                      action: o
                    },
                    o,
                    i
                  ));
              },
              currentTarget: u
            }
          ]
        });
      }
    }
    for (Uo = 0; Uo < ci.length; Uo++)
      Ho = ci[Uo], Gn = Ho.toLowerCase(), _n = Ho[0].toUpperCase() + Ho.slice(1), ma(
        Gn,
        "on" + _n
      );
    var Ho, Gn, _n, Uo;
    ma(Xc, "onAnimationEnd");
    ma(Vc, "onAnimationIteration");
    ma(Wc, "onAnimationStart");
    ma("dblclick", "onDoubleClick");
    ma("focusin", "onFocus");
    ma("focusout", "onBlur");
    ma(P0, "onTransitionRun");
    ma(F0, "onTransitionStart");
    ma(G0, "onTransitionCancel");
    ma(Kc, "onTransitionEnd");
    Rl("onMouseEnter", ["mouseout", "mouseover"]);
    Rl("onMouseLeave", ["mouseout", "mouseover"]);
    Rl("onPointerEnter", ["pointerout", "pointerover"]);
    Rl("onPointerLeave", ["pointerout", "pointerover"]);
    Yt(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(" ")
    );
    Yt(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    );
    Yt("onBeforeInput", [
      "compositionend",
      "keypress",
      "textInput",
      "paste"
    ]);
    Yt(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    );
    Yt(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    );
    Yt(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
    var Fu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ), wL = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Fu)
    );
    function Om(e, a) {
      a = (a & 4) !== 0;
      for (var t = 0; t < e.length; t++) {
        var l = e[t], u = l.event;
        l = l.listeners;
        e: {
          var o = void 0;
          if (a)
            for (var s = l.length - 1; 0 <= s; s--) {
              var f = l[s], i = f.instance, r = f.currentTarget;
              if (f = f.listener, i !== o && u.isPropagationStopped())
                break e;
              o = f, u.currentTarget = r;
              try {
                o(u);
              } catch (g) {
                ss(g);
              }
              u.currentTarget = null, o = i;
            }
          else
            for (s = 0; s < l.length; s++) {
              if (f = l[s], i = f.instance, r = f.currentTarget, f = f.listener, i !== o && u.isPropagationStopped())
                break e;
              o = f, u.currentTarget = r;
              try {
                o(u);
              } catch (g) {
                ss(g);
              }
              u.currentTarget = null, o = i;
            }
        }
      }
    }
    function z(e, a) {
      var t = a[ui];
      t === void 0 && (t = a[ui] = /* @__PURE__ */ new Set());
      var l = e + "__bubble";
      t.has(l) || (Em(a, e, 2, !1), t.add(l));
    }
    function Wf(e, a, t) {
      var l = 0;
      a && (l |= 4), Em(
        t,
        e,
        l,
        a
      );
    }
    var qo = "_reactListening" + Math.random().toString(36).slice(2);
    function Er(e) {
      if (!e[qo]) {
        e[qo] = !0, Ic.forEach(function(t) {
          t !== "selectionchange" && (wL.has(t) || Wf(t, !1, e), Wf(t, !0, e));
        });
        var a = e.nodeType === 9 ? e : e.ownerDocument;
        a === null || a[qo] || (a[qo] = !0, Wf("selectionchange", !1, a));
      }
    }
    function Em(e, a, t, l) {
      switch (Km(a)) {
        case 2:
          var u = QL;
          break;
        case 8:
          u = JL;
          break;
        default:
          u = zr;
      }
      t = u.bind(
        null,
        a,
        t,
        e
      ), u = void 0, !ri || a !== "touchstart" && a !== "touchmove" && a !== "wheel" || (u = !0), l ? u !== void 0 ? e.addEventListener(a, t, {
        capture: !0,
        passive: u
      }) : e.addEventListener(a, t, !0) : u !== void 0 ? e.addEventListener(a, t, {
        passive: u
      }) : e.addEventListener(a, t, !1);
    }
    function Kf(e, a, t, l, u) {
      var o = l;
      if ((a & 1) === 0 && (a & 2) === 0 && l !== null)
        e: for (; ; ) {
          if (l === null) return;
          var s = l.tag;
          if (s === 3 || s === 4) {
            var f = l.stateNode.containerInfo;
            if (f === u) break;
            if (s === 4)
              for (s = l.return; s !== null; ) {
                var i = s.tag;
                if ((i === 3 || i === 4) && s.stateNode.containerInfo === u)
                  return;
                s = s.return;
              }
            for (; f !== null; ) {
              if (s = ml(f), s === null) return;
              if (i = s.tag, i === 5 || i === 6 || i === 26 || i === 27) {
                l = o = s;
                continue e;
              }
              f = f.parentNode;
            }
          }
          l = l.return;
        }
      Oc(function() {
        var r = o, g = Ji(t), L = [];
        e: {
          var d = Yc.get(e);
          if (d !== void 0) {
            var m = Ds, S = e;
            switch (e) {
              case "keypress":
                if (_o(t) === 0) break e;
              case "keydown":
              case "keyup":
                m = x0;
                break;
              case "focusin":
                S = "focus", m = If;
                break;
              case "focusout":
                S = "blur", m = If;
                break;
              case "beforeblur":
              case "afterblur":
                m = If;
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
                m = jd;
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
                m = C0;
                break;
              case Xc:
              case Vc:
              case Wc:
                m = r0;
                break;
              case Kc:
                m = w0;
                break;
              case "scroll":
              case "scrollend":
                m = u0;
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
                m = Qd;
                break;
              case "toggle":
              case "beforetoggle":
                m = A0;
            }
            var w = (a & 4) !== 0, I = !w && (e === "scroll" || e === "scrollend"), p = w ? d !== null ? d + "Capture" : null : d;
            w = [];
            for (var n = r, x; n !== null; ) {
              var y = n;
              if (x = y.stateNode, y = y.tag, y !== 5 && y !== 26 && y !== 27 || x === null || p === null || (y = Ou(n, p), y != null && w.push(
                Gu(n, y, x)
              )), I) break;
              n = n.return;
            }
            0 < w.length && (d = new m(
              d,
              S,
              null,
              t,
              g
            ), L.push({ event: d, listeners: w }));
          }
        }
        if ((a & 7) === 0) {
          e: {
            if (d = e === "mouseover" || e === "pointerover", m = e === "mouseout" || e === "pointerout", d && t !== ii && (S = t.relatedTarget || t.fromElement) && (ml(S) || S[Gl]))
              break e;
            if ((m || d) && (d = g.window === g ? g : (d = g.ownerDocument) ? d.defaultView || d.parentWindow : window, m ? (S = t.relatedTarget || t.toElement, m = r, S = S ? ml(S) : null, S !== null && (I = Wu(S), w = S.tag, S !== I || w !== 5 && w !== 27 && w !== 6) && (S = null)) : (m = null, S = r), m !== S)) {
              if (w = jd, y = "onMouseLeave", p = "onMouseEnter", n = "mouse", (e === "pointerout" || e === "pointerover") && (w = Qd, y = "onPointerLeave", p = "onPointerEnter", n = "pointer"), I = m == null ? d : Lu(m), x = S == null ? d : Lu(S), d = new w(
                y,
                n + "leave",
                m,
                t,
                g
              ), d.target = I, d.relatedTarget = x, y = null, ml(g) === r && (w = new w(
                p,
                n + "enter",
                S,
                t,
                g
              ), w.target = x, w.relatedTarget = I, y = w), I = y, m && S)
                a: {
                  for (w = vL, p = m, n = S, x = 0, y = p; y; y = w(y))
                    x++;
                  y = 0;
                  for (var A = n; A; A = w(A))
                    y++;
                  for (; 0 < x - y; )
                    p = w(p), x--;
                  for (; 0 < y - x; )
                    n = w(n), y--;
                  for (; x--; ) {
                    if (p === n || n !== null && p === n.alternate) {
                      w = p;
                      break a;
                    }
                    p = w(p), n = w(n);
                  }
                  w = null;
                }
              else w = null;
              m !== null && Xn(
                L,
                d,
                m,
                w,
                !1
              ), S !== null && I !== null && Xn(
                L,
                I,
                S,
                w,
                !0
              );
            }
          }
          e: {
            if (d = r ? Lu(r) : window, m = d.nodeName && d.nodeName.toLowerCase(), m === "select" || m === "input" && d.type === "file")
              var T = an;
            else if (en(d))
              if (Nc)
                T = q0;
              else {
                T = U0;
                var v = E0;
              }
            else
              m = d.nodeName, !m || m.toLowerCase() !== "input" || d.type !== "checkbox" && d.type !== "radio" ? r && Qi(r.elementType) && (T = an) : T = H0;
            if (T && (T = T(e, r))) {
              zc(
                L,
                T,
                t,
                g
              );
              break e;
            }
            v && v(e, d, r), e === "focusout" && r && d.type === "number" && r.memoizedProps.value != null && fi(d, "number", d.value);
          }
          switch (v = r ? Lu(r) : window, e) {
            case "focusin":
              (en(v) || v.contentEditable === "true") && (gl = v, di = r, Cu = null);
              break;
            case "focusout":
              Cu = di = gl = null;
              break;
            case "mousedown":
              ni = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ni = !1, on(L, t, g);
              break;
            case "selectionchange":
              if (N0) break;
            case "keydown":
            case "keyup":
              on(L, t, g);
          }
          var M;
          if (ar)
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
            Ll ? Hc(e, t) && (D = "onCompositionEnd") : e === "keydown" && t.keyCode === 229 && (D = "onCompositionStart");
          D && (Uc && t.locale !== "ko" && (Ll || D !== "onCompositionStart" ? D === "onCompositionEnd" && Ll && (M = Ec()) : (it = g, $i = "value" in it ? it.value : it.textContent, Ll = !0)), v = ws(r, D), 0 < v.length && (D = new Zd(
            D,
            e,
            null,
            t,
            g
          ), L.push({ event: D, listeners: v }), M ? D.data = M : (M = qc(t), M !== null && (D.data = M)))), (M = T0 ? B0(e, t) : D0(e, t)) && (D = ws(r, "onBeforeInput"), 0 < D.length && (v = new Zd(
            "onBeforeInput",
            "beforeinput",
            null,
            t,
            g
          ), L.push({
            event: v,
            listeners: D
          }), v.data = M)), bL(
            L,
            e,
            r,
            t,
            g
          );
        }
        Om(L, a);
      });
    }
    function Gu(e, a, t) {
      return {
        instance: e,
        listener: a,
        currentTarget: t
      };
    }
    function ws(e, a) {
      for (var t = a + "Capture", l = []; e !== null; ) {
        var u = e, o = u.stateNode;
        if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || o === null || (u = Ou(e, t), u != null && l.unshift(
          Gu(e, u, o)
        ), u = Ou(e, a), u != null && l.push(
          Gu(e, u, o)
        )), e.tag === 3) return l;
        e = e.return;
      }
      return [];
    }
    function vL(e) {
      if (e === null) return null;
      do
        e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function Xn(e, a, t, l, u) {
      for (var o = a._reactName, s = []; t !== null && t !== l; ) {
        var f = t, i = f.alternate, r = f.stateNode;
        if (f = f.tag, i !== null && i === l) break;
        f !== 5 && f !== 26 && f !== 27 || r === null || (i = r, u ? (r = Ou(t, o), r != null && s.unshift(
          Gu(t, r, i)
        )) : u || (r = Ou(t, o), r != null && s.push(
          Gu(t, r, i)
        ))), t = t.return;
      }
      s.length !== 0 && e.push({ event: a, listeners: s });
    }
    var IL = /\r\n?/g, kL = /\u0000|\uFFFD/g;
    function Vn(e) {
      return (typeof e == "string" ? e : "" + e).replace(IL, `
`).replace(kL, "");
    }
    function Um(e, a) {
      return a = Vn(a), Vn(e) === a;
    }
    function K(e, a, t, l, u, o) {
      switch (t) {
        case "children":
          typeof l == "string" ? a === "body" || a === "textarea" && l === "" || Ol(e, l) : (typeof l == "number" || typeof l == "bigint") && a !== "body" && Ol(e, "" + l);
          break;
        case "className":
          ko(e, "class", l);
          break;
        case "tabIndex":
          ko(e, "tabindex", l);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          ko(e, t, l);
          break;
        case "style":
          Rc(e, l, o);
          break;
        case "data":
          if (a !== "object") {
            ko(e, "data", l);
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
          l = Fo("" + l), e.setAttribute(t, l);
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
            typeof o == "function" && (t === "formAction" ? (a !== "input" && K(e, a, "name", u.name, u, null), K(
              e,
              a,
              "formEncType",
              u.formEncType,
              u,
              null
            ), K(
              e,
              a,
              "formMethod",
              u.formMethod,
              u,
              null
            ), K(
              e,
              a,
              "formTarget",
              u.formTarget,
              u,
              null
            )) : (K(e, a, "encType", u.encType, u, null), K(e, a, "method", u.method, u, null), K(e, a, "target", u.target, u, null)));
          if (l == null || typeof l == "symbol" || typeof l == "boolean") {
            e.removeAttribute(t);
            break;
          }
          l = Fo("" + l), e.setAttribute(t, l);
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
              if (u.children != null) throw Error(b(60));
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
          t = Fo("" + l), e.setAttributeNS(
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
          z("beforetoggle", e), z("toggle", e), Po(e, "popover", l);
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
          Po(e, "is", l);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (t = t0.get(t) || t, Po(e, t, l));
      }
    }
    function Ui(e, a, t, l, u, o) {
      switch (t) {
        case "style":
          Rc(e, l, o);
          break;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l))
              throw Error(b(61));
            if (t = l.__html, t != null) {
              if (u.children != null) throw Error(b(60));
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
          if (!kc.hasOwnProperty(t))
            e: {
              if (t[0] === "o" && t[1] === "n" && (u = t.endsWith("Capture"), a = t.slice(2, u ? t.length - 7 : void 0), o = e[Ge] || null, o = o != null ? o[t] : null, typeof o == "function" && e.removeEventListener(a, o, u), typeof l == "function")) {
                typeof o != "function" && o !== null && (t in e ? e[t] = null : e.hasAttribute(t) && e.removeAttribute(t)), e.addEventListener(a, l, u);
                break e;
              }
              t in e ? e[t] = l : l === !0 ? e.setAttribute(t, "") : Po(e, t, l);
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
          var l = !1, u = !1, o;
          for (o in t)
            if (t.hasOwnProperty(o)) {
              var s = t[o];
              if (s != null)
                switch (o) {
                  case "src":
                    l = !0;
                    break;
                  case "srcSet":
                    u = !0;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(b(137, a));
                  default:
                    K(e, a, o, s, t, null);
                }
            }
          u && K(e, a, "srcSet", t.srcSet, t, null), l && K(e, a, "src", t.src, t, null);
          return;
        case "input":
          z("invalid", e);
          var f = o = s = u = null, i = null, r = null;
          for (l in t)
            if (t.hasOwnProperty(l)) {
              var g = t[l];
              if (g != null)
                switch (l) {
                  case "name":
                    u = g;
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
                    o = g;
                    break;
                  case "defaultValue":
                    f = g;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (g != null)
                      throw Error(b(137, a));
                    break;
                  default:
                    K(e, a, l, g, t, null);
                }
            }
          Tc(
            e,
            o,
            f,
            i,
            r,
            s,
            u,
            !1
          );
          return;
        case "select":
          z("invalid", e), l = s = o = null;
          for (u in t)
            if (t.hasOwnProperty(u) && (f = t[u], f != null))
              switch (u) {
                case "value":
                  o = f;
                  break;
                case "defaultValue":
                  s = f;
                  break;
                case "multiple":
                  l = f;
                default:
                  K(e, a, u, f, t, null);
              }
          a = o, t = s, e.multiple = !!l, a != null ? Il(e, !!l, a, !1) : t != null && Il(e, !!l, t, !0);
          return;
        case "textarea":
          z("invalid", e), o = u = l = null;
          for (s in t)
            if (t.hasOwnProperty(s) && (f = t[s], f != null))
              switch (s) {
                case "value":
                  l = f;
                  break;
                case "defaultValue":
                  u = f;
                  break;
                case "children":
                  o = f;
                  break;
                case "dangerouslySetInnerHTML":
                  if (f != null) throw Error(b(91));
                  break;
                default:
                  K(e, a, s, f, t, null);
              }
          Dc(e, l, u, o);
          return;
        case "option":
          for (i in t)
            t.hasOwnProperty(i) && (l = t[i], l != null) && (i === "selected" ? e.selected = l && typeof l != "function" && typeof l != "symbol" : K(e, a, i, l, t, null));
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
          for (l = 0; l < Fu.length; l++)
            z(Fu[l], e);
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
                  throw Error(b(137, a));
                default:
                  K(e, a, r, l, t, null);
              }
          return;
        default:
          if (Qi(a)) {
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
        t.hasOwnProperty(f) && (l = t[f], l != null && K(e, a, f, l, t, null));
    }
    function AL(e, a, t, l) {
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
          var u = null, o = null, s = null, f = null, i = null, r = null, g = null;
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
                  l.hasOwnProperty(m) || K(e, a, m, null, l, L);
              }
          }
          for (var d in l) {
            var m = l[d];
            if (L = t[d], l.hasOwnProperty(d) && (m != null || L != null))
              switch (d) {
                case "type":
                  o = m;
                  break;
                case "name":
                  u = m;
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
                    throw Error(b(137, a));
                  break;
                default:
                  m !== L && K(
                    e,
                    a,
                    d,
                    m,
                    l,
                    L
                  );
              }
          }
          si(
            e,
            s,
            f,
            i,
            r,
            g,
            o,
            u
          );
          return;
        case "select":
          m = s = f = d = null;
          for (o in t)
            if (i = t[o], t.hasOwnProperty(o) && i != null)
              switch (o) {
                case "value":
                  break;
                case "multiple":
                  m = i;
                default:
                  l.hasOwnProperty(o) || K(
                    e,
                    a,
                    o,
                    null,
                    l,
                    i
                  );
              }
          for (u in l)
            if (o = l[u], i = t[u], l.hasOwnProperty(u) && (o != null || i != null))
              switch (u) {
                case "value":
                  d = o;
                  break;
                case "defaultValue":
                  f = o;
                  break;
                case "multiple":
                  s = o;
                default:
                  o !== i && K(
                    e,
                    a,
                    u,
                    o,
                    l,
                    i
                  );
              }
          a = f, t = s, l = m, d != null ? Il(e, !!t, d, !1) : !!l != !!t && (a != null ? Il(e, !!t, a, !0) : Il(e, !!t, t ? [] : "", !1));
          return;
        case "textarea":
          m = d = null;
          for (f in t)
            if (u = t[f], t.hasOwnProperty(f) && u != null && !l.hasOwnProperty(f))
              switch (f) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  K(e, a, f, null, l, u);
              }
          for (s in l)
            if (u = l[s], o = t[s], l.hasOwnProperty(s) && (u != null || o != null))
              switch (s) {
                case "value":
                  d = u;
                  break;
                case "defaultValue":
                  m = u;
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (u != null) throw Error(b(91));
                  break;
                default:
                  u !== o && K(e, a, s, u, l, o);
              }
          Bc(e, d, m);
          return;
        case "option":
          for (var S in t)
            d = t[S], t.hasOwnProperty(S) && d != null && !l.hasOwnProperty(S) && (S === "selected" ? e.selected = !1 : K(
              e,
              a,
              S,
              null,
              l,
              d
            ));
          for (i in l)
            d = l[i], m = t[i], l.hasOwnProperty(i) && d !== m && (d != null || m != null) && (i === "selected" ? e.selected = d && typeof d != "function" && typeof d != "symbol" : K(
              e,
              a,
              i,
              d,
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
            d = t[w], t.hasOwnProperty(w) && d != null && !l.hasOwnProperty(w) && K(e, a, w, null, l, d);
          for (r in l)
            if (d = l[r], m = t[r], l.hasOwnProperty(r) && d !== m && (d != null || m != null))
              switch (r) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (d != null)
                    throw Error(b(137, a));
                  break;
                default:
                  K(
                    e,
                    a,
                    r,
                    d,
                    l,
                    m
                  );
              }
          return;
        default:
          if (Qi(a)) {
            for (var I in t)
              d = t[I], t.hasOwnProperty(I) && d !== void 0 && !l.hasOwnProperty(I) && Ui(
                e,
                a,
                I,
                void 0,
                l,
                d
              );
            for (g in l)
              d = l[g], m = t[g], !l.hasOwnProperty(g) || d === m || d === void 0 && m === void 0 || Ui(
                e,
                a,
                g,
                d,
                l,
                m
              );
            return;
          }
      }
      for (var p in t)
        d = t[p], t.hasOwnProperty(p) && d != null && !l.hasOwnProperty(p) && K(e, a, p, null, l, d);
      for (L in l)
        d = l[L], m = t[L], !l.hasOwnProperty(L) || d === m || d == null && m == null || K(e, a, L, d, l, m);
    }
    function Wn(e) {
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
    function ML() {
      if (typeof performance.getEntriesByType == "function") {
        for (var e = 0, a = 0, t = performance.getEntriesByType("resource"), l = 0; l < t.length; l++) {
          var u = t[l], o = u.transferSize, s = u.initiatorType, f = u.duration;
          if (o && f && Wn(s)) {
            for (s = 0, f = u.responseEnd, l += 1; l < t.length; l++) {
              var i = t[l], r = i.startTime;
              if (r > f) break;
              var g = i.transferSize, L = i.initiatorType;
              g && Wn(L) && (i = i.responseEnd, s += g * (i < f ? 1 : (f - r) / (i - r)));
            }
            if (--l, a += 8 * (o + s) / (u.duration / 1e3), e++, 10 < e) break;
          }
        }
        if (0 < e) return a / e / 1e6;
      }
      return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
    }
    var Hi = null, qi = null;
    function vs(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function Kn(e) {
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
    function zi(e, a) {
      return e === "textarea" || e === "noscript" || typeof a.children == "string" || typeof a.children == "number" || typeof a.children == "bigint" || typeof a.dangerouslySetInnerHTML == "object" && a.dangerouslySetInnerHTML !== null && a.dangerouslySetInnerHTML.__html != null;
    }
    var Yf = null;
    function TL() {
      var e = window.event;
      return e && e.type === "popstate" ? e === Yf ? !1 : (Yf = e, !0) : (Yf = null, !1);
    }
    var qm = typeof setTimeout == "function" ? setTimeout : void 0, BL = typeof clearTimeout == "function" ? clearTimeout : void 0, Yn = typeof Promise == "function" ? Promise : void 0, DL = typeof queueMicrotask == "function" ? queueMicrotask : typeof Yn < "u" ? function(e) {
      return Yn.resolve(null).then(e).catch(RL);
    } : qm;
    function RL(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function kt(e) {
      return e === "head";
    }
    function jn(e, a) {
      var t = a, l = 0;
      do {
        var u = t.nextSibling;
        if (e.removeChild(t), u && u.nodeType === 8)
          if (t = u.data, t === "/$" || t === "/&") {
            if (l === 0) {
              e.removeChild(u), Fl(a);
              return;
            }
            l--;
          } else if (t === "$" || t === "$?" || t === "$~" || t === "$!" || t === "&")
            l++;
          else if (t === "html")
            Du(e.ownerDocument.documentElement);
          else if (t === "head") {
            t = e.ownerDocument.head, Du(t);
            for (var o = t.firstChild; o; ) {
              var s = o.nextSibling, f = o.nodeName;
              o[Zu] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && o.rel.toLowerCase() === "stylesheet" || t.removeChild(o), o = s;
            }
          } else
            t === "body" && Du(e.ownerDocument.body);
        t = u;
      } while (t);
      Fl(a);
    }
    function Zn(e, a) {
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
    function Ni(e) {
      var a = e.firstChild;
      for (a && a.nodeType === 10 && (a = a.nextSibling); a; ) {
        var t = a;
        switch (a = a.nextSibling, t.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            Ni(t), Zi(t);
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
    function OL(e, a, t, l) {
      for (; e.nodeType === 1; ) {
        var u = t;
        if (e.nodeName.toLowerCase() !== a.toLowerCase()) {
          if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
            break;
        } else if (l) {
          if (!e[Zu])
            switch (a) {
              case "meta":
                if (!e.hasAttribute("itemprop")) break;
                return e;
              case "link":
                if (o = e.getAttribute("rel"), o === "stylesheet" && e.hasAttribute("data-precedence"))
                  break;
                if (o !== u.rel || e.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || e.getAttribute("title") !== (u.title == null ? null : u.title))
                  break;
                return e;
              case "style":
                if (e.hasAttribute("data-precedence")) break;
                return e;
              case "script":
                if (o = e.getAttribute("src"), (o !== (u.src == null ? null : u.src) || e.getAttribute("type") !== (u.type == null ? null : u.type) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && o && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                  break;
                return e;
              default:
                return e;
            }
        } else if (a === "input" && e.type === "hidden") {
          var o = u.name == null ? null : "" + u.name;
          if (u.type === "hidden" && e.getAttribute("name") === o)
            return e;
        } else return e;
        if (e = ra(e.nextSibling), e === null) break;
      }
      return null;
    }
    function EL(e, a, t) {
      if (a === "") return null;
      for (; e.nodeType !== 3; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = ra(e.nextSibling), e === null)) return null;
      return e;
    }
    function zm(e, a) {
      for (; e.nodeType !== 8; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = ra(e.nextSibling), e === null)) return null;
      return e;
    }
    function Pi(e) {
      return e.data === "$?" || e.data === "$~";
    }
    function Fi(e) {
      return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
    }
    function UL(e, a) {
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
    function ra(e) {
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
    var Gi = null;
    function Qn(e) {
      e = e.nextSibling;
      for (var a = 0; e; ) {
        if (e.nodeType === 8) {
          var t = e.data;
          if (t === "/$" || t === "/&") {
            if (a === 0)
              return ra(e.nextSibling);
            a--;
          } else
            t !== "$" && t !== "$!" && t !== "$?" && t !== "$~" && t !== "&" || a++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function Jn(e) {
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
    function Nm(e, a, t) {
      switch (a = vs(t), e) {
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
    function Du(e) {
      for (var a = e.attributes; a.length; )
        e.removeAttributeNode(a[0]);
      Zi(e);
    }
    var da = /* @__PURE__ */ new Map(), $n = /* @__PURE__ */ new Set();
    function Is(e) {
      return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
    }
    var Ya = _.d;
    _.d = {
      f: HL,
      r: qL,
      D: zL,
      C: NL,
      L: PL,
      m: FL,
      X: _L,
      S: GL,
      M: XL
    };
    function HL() {
      var e = Ya.f(), a = Gs();
      return e || a;
    }
    function qL(e) {
      var a = _l(e);
      a !== null && a.tag === 5 && a.type === "form" ? Rp(a) : Ya.r(e);
    }
    var Kl = typeof document > "u" ? null : document;
    function Pm(e, a, t) {
      var l = Kl;
      if (l && typeof a == "string" && a) {
        var u = oa(a);
        u = 'link[rel="' + e + '"][href="' + u + '"]', typeof t == "string" && (u += '[crossorigin="' + t + '"]'), $n.has(u) || ($n.add(u), e = { rel: e, crossOrigin: t, href: a }, l.querySelector(u) === null && (a = l.createElement("link"), Me(a, "link", e), be(a), l.head.appendChild(a)));
      }
    }
    function zL(e) {
      Ya.D(e), Pm("dns-prefetch", e, null);
    }
    function NL(e, a) {
      Ya.C(e, a), Pm("preconnect", e, a);
    }
    function PL(e, a, t) {
      Ya.L(e, a, t);
      var l = Kl;
      if (l && e && a) {
        var u = 'link[rel="preload"][as="' + oa(a) + '"]';
        a === "image" && t && t.imageSrcSet ? (u += '[imagesrcset="' + oa(
          t.imageSrcSet
        ) + '"]', typeof t.imageSizes == "string" && (u += '[imagesizes="' + oa(
          t.imageSizes
        ) + '"]')) : u += '[href="' + oa(e) + '"]';
        var o = u;
        switch (a) {
          case "style":
            o = Pl(e);
            break;
          case "script":
            o = Yl(e);
        }
        da.has(o) || (e = ae(
          {
            rel: "preload",
            href: a === "image" && t && t.imageSrcSet ? void 0 : e,
            as: a
          },
          t
        ), da.set(o, e), l.querySelector(u) !== null || a === "style" && l.querySelector(to(o)) || a === "script" && l.querySelector(lo(o)) || (a = l.createElement("link"), Me(a, "link", e), be(a), l.head.appendChild(a)));
      }
    }
    function FL(e, a) {
      Ya.m(e, a);
      var t = Kl;
      if (t && e) {
        var l = a && typeof a.as == "string" ? a.as : "script", u = 'link[rel="modulepreload"][as="' + oa(l) + '"][href="' + oa(e) + '"]', o = u;
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            o = Yl(e);
        }
        if (!da.has(o) && (e = ae({ rel: "modulepreload", href: e }, a), da.set(o, e), t.querySelector(u) === null)) {
          switch (l) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (t.querySelector(lo(o)))
                return;
          }
          l = t.createElement("link"), Me(l, "link", e), be(l), t.head.appendChild(l);
        }
      }
    }
    function GL(e, a, t) {
      Ya.S(e, a, t);
      var l = Kl;
      if (l && e) {
        var u = vl(l).hoistableStyles, o = Pl(e);
        a = a || "default";
        var s = u.get(o);
        if (!s) {
          var f = { loading: 0, preload: null };
          if (s = l.querySelector(
            to(o)
          ))
            f.loading = 5;
          else {
            e = ae(
              { rel: "stylesheet", href: e, "data-precedence": a },
              t
            ), (t = da.get(o)) && Ur(e, t);
            var i = s = l.createElement("link");
            be(i), Me(i, "link", e), i._p = new Promise(function(r, g) {
              i.onload = r, i.onerror = g;
            }), i.addEventListener("load", function() {
              f.loading |= 1;
            }), i.addEventListener("error", function() {
              f.loading |= 2;
            }), f.loading |= 4, Qo(s, a, l);
          }
          s = {
            type: "stylesheet",
            instance: s,
            count: 1,
            state: f
          }, u.set(o, s);
        }
      }
    }
    function _L(e, a) {
      Ya.X(e, a);
      var t = Kl;
      if (t && e) {
        var l = vl(t).hoistableScripts, u = Yl(e), o = l.get(u);
        o || (o = t.querySelector(lo(u)), o || (e = ae({ src: e, async: !0 }, a), (a = da.get(u)) && Hr(e, a), o = t.createElement("script"), be(o), Me(o, "link", e), t.head.appendChild(o)), o = {
          type: "script",
          instance: o,
          count: 1,
          state: null
        }, l.set(u, o));
      }
    }
    function XL(e, a) {
      Ya.M(e, a);
      var t = Kl;
      if (t && e) {
        var l = vl(t).hoistableScripts, u = Yl(e), o = l.get(u);
        o || (o = t.querySelector(lo(u)), o || (e = ae({ src: e, async: !0, type: "module" }, a), (a = da.get(u)) && Hr(e, a), o = t.createElement("script"), be(o), Me(o, "link", e), t.head.appendChild(o)), o = {
          type: "script",
          instance: o,
          count: 1,
          state: null
        }, l.set(u, o));
      }
    }
    function ec(e, a, t, l) {
      var u = (u = ct.current) ? Is(u) : null;
      if (!u) throw Error(b(446));
      switch (e) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof t.precedence == "string" && typeof t.href == "string" ? (a = Pl(t.href), t = vl(
            u
          ).hoistableStyles, l = t.get(a), l || (l = {
            type: "style",
            instance: null,
            count: 0,
            state: null
          }, t.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (t.rel === "stylesheet" && typeof t.href == "string" && typeof t.precedence == "string") {
            e = Pl(t.href);
            var o = vl(
              u
            ).hoistableStyles, s = o.get(e);
            if (s || (u = u.ownerDocument || u, s = {
              type: "stylesheet",
              instance: null,
              count: 0,
              state: { loading: 0, preload: null }
            }, o.set(e, s), (o = u.querySelector(
              to(e)
            )) && !o._p && (s.instance = o, s.state.loading = 5), da.has(e) || (t = {
              rel: "preload",
              as: "style",
              href: t.href,
              crossOrigin: t.crossOrigin,
              integrity: t.integrity,
              media: t.media,
              hrefLang: t.hrefLang,
              referrerPolicy: t.referrerPolicy
            }, da.set(e, t), o || VL(
              u,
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
          return a = t.async, t = t.src, typeof t == "string" && a && typeof a != "function" && typeof a != "symbol" ? (a = Yl(t), t = vl(
            u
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
      return 'href="' + oa(e) + '"';
    }
    function to(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function Fm(e) {
      return ae({}, e, {
        "data-precedence": e.precedence,
        precedence: null
      });
    }
    function VL(e, a, t, l) {
      e.querySelector('link[rel="preload"][as="style"][' + a + "]") ? l.loading = 1 : (a = e.createElement("link"), l.preload = a, a.addEventListener("load", function() {
        return l.loading |= 1;
      }), a.addEventListener("error", function() {
        return l.loading |= 2;
      }), Me(a, "link", t), be(a), e.head.appendChild(a));
    }
    function Yl(e) {
      return '[src="' + oa(e) + '"]';
    }
    function lo(e) {
      return "script[async]" + e;
    }
    function ac(e, a, t) {
      if (a.count++, a.instance === null)
        switch (a.type) {
          case "style":
            var l = e.querySelector(
              'style[data-href~="' + oa(t.href) + '"]'
            );
            if (l)
              return a.instance = l, be(l), l;
            var u = ae({}, t, {
              "data-href": t.href,
              "data-precedence": t.precedence,
              href: null,
              precedence: null
            });
            return l = (e.ownerDocument || e).createElement(
              "style"
            ), be(l), Me(l, "style", u), Qo(l, t.precedence, e), a.instance = l;
          case "stylesheet":
            u = Pl(t.href);
            var o = e.querySelector(
              to(u)
            );
            if (o)
              return a.state.loading |= 4, a.instance = o, be(o), o;
            l = Fm(t), (u = da.get(u)) && Ur(l, u), o = (e.ownerDocument || e).createElement("link"), be(o);
            var s = o;
            return s._p = new Promise(function(f, i) {
              s.onload = f, s.onerror = i;
            }), Me(o, "link", l), a.state.loading |= 4, Qo(o, t.precedence, e), a.instance = o;
          case "script":
            return o = Yl(t.src), (u = e.querySelector(
              lo(o)
            )) ? (a.instance = u, be(u), u) : (l = t, (u = da.get(o)) && (l = ae({}, t), Hr(l, u)), e = e.ownerDocument || e, u = e.createElement("script"), be(u), Me(u, "link", l), e.head.appendChild(u), a.instance = u);
          case "void":
            return null;
          default:
            throw Error(b(443, a.type));
        }
      else
        a.type === "stylesheet" && (a.state.loading & 4) === 0 && (l = a.instance, a.state.loading |= 4, Qo(l, t.precedence, e));
      return a.instance;
    }
    function Qo(e, a, t) {
      for (var l = t.querySelectorAll(
        'link[rel="stylesheet"][data-precedence],style[data-precedence]'
      ), u = l.length ? l[l.length - 1] : null, o = u, s = 0; s < l.length; s++) {
        var f = l[s];
        if (f.dataset.precedence === a) o = f;
        else if (o !== u) break;
      }
      o ? o.parentNode.insertBefore(e, o.nextSibling) : (a = t.nodeType === 9 ? t.head : t, a.insertBefore(e, a.firstChild));
    }
    function Ur(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.title == null && (e.title = a.title);
    }
    function Hr(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.integrity == null && (e.integrity = a.integrity);
    }
    var Jo = null;
    function tc(e, a, t) {
      if (Jo === null) {
        var l = /* @__PURE__ */ new Map(), u = Jo = /* @__PURE__ */ new Map();
        u.set(t, l);
      } else
        u = Jo, l = u.get(t), l || (l = /* @__PURE__ */ new Map(), u.set(t, l));
      if (l.has(e)) return l;
      for (l.set(e, null), t = t.getElementsByTagName(e), u = 0; u < t.length; u++) {
        var o = t[u];
        if (!(o[Zu] || o[Ie] || e === "link" && o.getAttribute("rel") === "stylesheet") && o.namespaceURI !== "http://www.w3.org/2000/svg") {
          var s = o.getAttribute(a) || "";
          s = e + s;
          var f = l.get(s);
          f ? f.push(o) : l.set(s, [o]);
        }
      }
      return l;
    }
    function lc(e, a, t) {
      e = e.ownerDocument || e, e.head.insertBefore(
        t,
        a === "title" ? e.querySelector("head > title") : null
      );
    }
    function WL(e, a, t) {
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
    function Gm(e) {
      return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
    }
    function KL(e, a, t, l) {
      if (t.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (t.state.loading & 4) === 0) {
        if (t.instance === null) {
          var u = Pl(l.href), o = a.querySelector(
            to(u)
          );
          if (o) {
            a = o._p, a !== null && typeof a == "object" && typeof a.then == "function" && (e.count++, e = ks.bind(e), a.then(e, e)), t.state.loading |= 4, t.instance = o, be(o);
            return;
          }
          o = a.ownerDocument || a, l = Fm(l), (u = da.get(u)) && Ur(l, u), o = o.createElement("link"), be(o);
          var s = o;
          s._p = new Promise(function(f, i) {
            s.onload = f, s.onerror = i;
          }), Me(o, "link", l), t.instance = o;
        }
        e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(t, a), (a = t.state.preload) && (t.state.loading & 3) === 0 && (e.count++, t = ks.bind(e), a.addEventListener("load", t), a.addEventListener("error", t));
      }
    }
    var jf = 0;
    function YL(e, a) {
      return e.stylesheets && e.count === 0 && $o(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(t) {
        var l = setTimeout(function() {
          if (e.stylesheets && $o(e, e.stylesheets), e.unsuspend) {
            var o = e.unsuspend;
            e.unsuspend = null, o();
          }
        }, 6e4 + a);
        0 < e.imgBytes && jf === 0 && (jf = 62500 * ML());
        var u = setTimeout(
          function() {
            if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && $o(e, e.stylesheets), e.unsuspend)) {
              var o = e.unsuspend;
              e.unsuspend = null, o();
            }
          },
          (e.imgBytes > jf ? 50 : 800) + a
        );
        return e.unsuspend = t, function() {
          e.unsuspend = null, clearTimeout(l), clearTimeout(u);
        };
      } : null;
    }
    function ks() {
      if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
        if (this.stylesheets) $o(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          this.unsuspend = null, e();
        }
      }
    }
    var As = null;
    function $o(e, a) {
      e.stylesheets = null, e.unsuspend !== null && (e.count++, As = /* @__PURE__ */ new Map(), a.forEach(jL, e), As = null, ks.call(e));
    }
    function jL(e, a) {
      if (!(a.state.loading & 4)) {
        var t = As.get(e);
        if (t) var l = t.get(null);
        else {
          t = /* @__PURE__ */ new Map(), As.set(e, t);
          for (var u = e.querySelectorAll(
            "link[data-precedence],style[data-precedence]"
          ), o = 0; o < u.length; o++) {
            var s = u[o];
            (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (t.set(s.dataset.precedence, s), l = s);
          }
          l && t.set(null, l);
        }
        u = a.instance, s = u.getAttribute("data-precedence"), o = t.get(s) || l, o === l && t.set(null, u), t.set(s, u), this.count++, l = ks.bind(this), u.addEventListener("load", l), u.addEventListener("error", l), o ? o.parentNode.insertBefore(u, o.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(u, e.firstChild)), a.state.loading |= 4;
      }
    }
    var _u = {
      $$typeof: qa,
      Provider: null,
      Consumer: null,
      _currentValue: zt,
      _currentValue2: zt,
      _threadCount: 0
    };
    function ZL(e, a, t, l, u, o, s, f, i) {
      this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Cf(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Cf(0), this.hiddenUpdates = Cf(null), this.identifierPrefix = l, this.onUncaughtError = u, this.onCaughtError = o, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = i, this.incompleteTransitions = /* @__PURE__ */ new Map();
    }
    function _m(e, a, t, l, u, o, s, f, i, r, g, L) {
      return e = new ZL(
        e,
        a,
        t,
        s,
        i,
        r,
        g,
        L,
        f
      ), a = 1, o === !0 && (a |= 24), o = We(3, null, null, a), e.current = o, o.stateNode = e, a = ir(), a.refCount++, e.pooledCache = a, a.refCount++, o.memoizedState = {
        element: l,
        isDehydrated: t,
        cache: a
      }, nr(o), e;
    }
    function Xm(e) {
      return e ? (e = Sl, e) : Sl;
    }
    function Vm(e, a, t, l, u, o) {
      u = Xm(u), l.context === null ? l.context = u : l.pendingContext = u, l = mt(a), l.payload = { element: t }, o = o === void 0 ? null : o, o !== null && (l.callback = o), t = ht(e, l, a), t !== null && (Fe(t, e, a), wu(t, e, a));
    }
    function uc(e, a) {
      if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var t = e.retryLane;
        e.retryLane = t !== 0 && t < a ? t : a;
      }
    }
    function qr(e, a) {
      uc(e, a), (e = e.alternate) && uc(e, a);
    }
    function Wm(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = Qt(e, 67108864);
        a !== null && Fe(a, e, 67108864), qr(e, 67108864);
      }
    }
    function oc(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = Qe();
        a = Yi(a);
        var t = Qt(e, a);
        t !== null && Fe(t, e, a), qr(e, a);
      }
    }
    var Ms = !0;
    function QL(e, a, t, l) {
      var u = B.T;
      B.T = null;
      var o = _.p;
      try {
        _.p = 2, zr(e, a, t, l);
      } finally {
        _.p = o, B.T = u;
      }
    }
    function JL(e, a, t, l) {
      var u = B.T;
      B.T = null;
      var o = _.p;
      try {
        _.p = 8, zr(e, a, t, l);
      } finally {
        _.p = o, B.T = u;
      }
    }
    function zr(e, a, t, l) {
      if (Ms) {
        var u = _i(l);
        if (u === null)
          Kf(
            e,
            a,
            l,
            Ts,
            t
          ), sc(e, l);
        else if (eg(
          u,
          e,
          a,
          t,
          l
        ))
          l.stopPropagation();
        else if (sc(e, l), a & 4 && -1 < $L.indexOf(e)) {
          for (; u !== null; ) {
            var o = _l(u);
            if (o !== null)
              switch (o.tag) {
                case 3:
                  if (o = o.stateNode, o.current.memoizedState.isDehydrated) {
                    var s = Ut(o.pendingLanes);
                    if (s !== 0) {
                      var f = o;
                      for (f.pendingLanes |= 2, f.entangledLanes |= 2; s; ) {
                        var i = 1 << 31 - Ze(s);
                        f.entanglements[1] |= i, s &= ~i;
                      }
                      Ia(o), (G & 6) === 0 && (xs = Ye() + 500, ao(0, !1));
                    }
                  }
                  break;
                case 31:
                case 13:
                  f = Qt(o, 2), f !== null && Fe(f, o, 2), Gs(), qr(o, 2);
              }
            if (o = _i(l), o === null && Kf(
              e,
              a,
              l,
              Ts,
              t
            ), o === u) break;
            u = o;
          }
          u !== null && l.stopPropagation();
        } else
          Kf(
            e,
            a,
            l,
            null,
            t
          );
      }
    }
    function _i(e) {
      return e = Ji(e), Nr(e);
    }
    var Ts = null;
    function Nr(e) {
      if (Ts = null, e = ml(e), e !== null) {
        var a = Wu(e);
        if (a === null) e = null;
        else {
          var t = a.tag;
          if (t === 13) {
            if (e = cc(a), e !== null) return e;
            e = null;
          } else if (t === 31) {
            if (e = pc(a), e !== null) return e;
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
    function Km(e) {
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
            case gc:
              return 2;
            case xc:
              return 8;
            case us:
            case F1:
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
    var Xi = !1, xt = null, yt = null, St = null, Xu = /* @__PURE__ */ new Map(), Vu = /* @__PURE__ */ new Map(), st = [], $L = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
      " "
    );
    function sc(e, a) {
      switch (e) {
        case "focusin":
        case "focusout":
          xt = null;
          break;
        case "dragenter":
        case "dragleave":
          yt = null;
          break;
        case "mouseover":
        case "mouseout":
          St = null;
          break;
        case "pointerover":
        case "pointerout":
          Xu.delete(a.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Vu.delete(a.pointerId);
      }
    }
    function cu(e, a, t, l, u, o) {
      return e === null || e.nativeEvent !== o ? (e = {
        blockedOn: a,
        domEventName: t,
        eventSystemFlags: l,
        nativeEvent: o,
        targetContainers: [u]
      }, a !== null && (a = _l(a), a !== null && Wm(a)), e) : (e.eventSystemFlags |= l, a = e.targetContainers, u !== null && a.indexOf(u) === -1 && a.push(u), e);
    }
    function eg(e, a, t, l, u) {
      switch (a) {
        case "focusin":
          return xt = cu(
            xt,
            e,
            a,
            t,
            l,
            u
          ), !0;
        case "dragenter":
          return yt = cu(
            yt,
            e,
            a,
            t,
            l,
            u
          ), !0;
        case "mouseover":
          return St = cu(
            St,
            e,
            a,
            t,
            l,
            u
          ), !0;
        case "pointerover":
          var o = u.pointerId;
          return Xu.set(
            o,
            cu(
              Xu.get(o) || null,
              e,
              a,
              t,
              l,
              u
            )
          ), !0;
        case "gotpointercapture":
          return o = u.pointerId, Vu.set(
            o,
            cu(
              Vu.get(o) || null,
              e,
              a,
              t,
              l,
              u
            )
          ), !0;
      }
      return !1;
    }
    function Ym(e) {
      var a = ml(e.target);
      if (a !== null) {
        var t = Wu(a);
        if (t !== null) {
          if (a = t.tag, a === 13) {
            if (a = cc(t), a !== null) {
              e.blockedOn = a, Gd(e.priority, function() {
                oc(t);
              });
              return;
            }
          } else if (a === 31) {
            if (a = pc(t), a !== null) {
              e.blockedOn = a, Gd(e.priority, function() {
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
    function es(e) {
      if (e.blockedOn !== null) return !1;
      for (var a = e.targetContainers; 0 < a.length; ) {
        var t = _i(e.nativeEvent);
        if (t === null) {
          t = e.nativeEvent;
          var l = new t.constructor(
            t.type,
            t
          );
          ii = l, t.target.dispatchEvent(l), ii = null;
        } else
          return a = _l(t), a !== null && Wm(a), e.blockedOn = t, !1;
        a.shift();
      }
      return !0;
    }
    function fc(e, a, t) {
      es(e) && t.delete(a);
    }
    function ag() {
      Xi = !1, xt !== null && es(xt) && (xt = null), yt !== null && es(yt) && (yt = null), St !== null && es(St) && (St = null), Xu.forEach(fc), Vu.forEach(fc);
    }
    function zo(e, a) {
      e.blockedOn === a && (e.blockedOn = null, Xi || (Xi = !0, Le.unstable_scheduleCallback(
        Le.unstable_NormalPriority,
        ag
      )));
    }
    var No = null;
    function ic(e) {
      No !== e && (No = e, Le.unstable_scheduleCallback(
        Le.unstable_NormalPriority,
        function() {
          No === e && (No = null);
          for (var a = 0; a < e.length; a += 3) {
            var t = e[a], l = e[a + 1], u = e[a + 2];
            if (typeof l != "function") {
              if (Nr(l || t) === null)
                continue;
              break;
            }
            var o = _l(t);
            o !== null && (e.splice(a, 3), a -= 3, vi(
              o,
              {
                pending: !0,
                data: u,
                method: t.method,
                action: l
              },
              l,
              u
            ));
          }
        }
      ));
    }
    function Fl(e) {
      function a(i) {
        return zo(i, e);
      }
      xt !== null && zo(xt, e), yt !== null && zo(yt, e), St !== null && zo(St, e), Xu.forEach(a), Vu.forEach(a);
      for (var t = 0; t < st.length; t++) {
        var l = st[t];
        l.blockedOn === e && (l.blockedOn = null);
      }
      for (; 0 < st.length && (t = st[0], t.blockedOn === null); )
        Ym(t), t.blockedOn === null && st.shift();
      if (t = (e.ownerDocument || e).$$reactFormReplay, t != null)
        for (l = 0; l < t.length; l += 3) {
          var u = t[l], o = t[l + 1], s = u[Ge] || null;
          if (typeof o == "function")
            s || ic(t);
          else if (s) {
            var f = null;
            if (o && o.hasAttribute("formAction")) {
              if (u = o, s = o[Ge] || null)
                f = s.formAction;
              else if (Nr(u) !== null) continue;
            } else f = s.action;
            typeof f == "function" ? t[l + 1] = f : (t.splice(l, 3), l -= 3), ic(t);
          }
        }
    }
    function jm() {
      function e(o) {
        o.canIntercept && o.info === "react-transition" && o.intercept({
          handler: function() {
            return new Promise(function(s) {
              return u = s;
            });
          },
          focusReset: "manual",
          scroll: "manual"
        });
      }
      function a() {
        u !== null && (u(), u = null), l || setTimeout(t, 20);
      }
      function t() {
        if (!l && !navigation.transition) {
          var o = navigation.currentEntry;
          o && o.url != null && navigation.navigate(o.url, {
            state: o.getState(),
            info: "react-transition",
            history: "replace"
          });
        }
      }
      if (typeof navigation == "object") {
        var l = !1, u = null;
        return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", a), navigation.addEventListener("navigateerror", a), setTimeout(t, 100), function() {
          l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", a), navigation.removeEventListener("navigateerror", a), u !== null && (u(), u = null);
        };
      }
    }
    function Pr(e) {
      this._internalRoot = e;
    }
    Vs.prototype.render = Pr.prototype.render = function(e) {
      var a = this._internalRoot;
      if (a === null) throw Error(b(409));
      var t = a.current, l = Qe();
      Vm(t, l, e, a, null, null);
    };
    Vs.prototype.unmount = Pr.prototype.unmount = function() {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var a = e.containerInfo;
        Vm(e.current, 2, null, e, null, null), Gs(), a[Gl] = null;
      }
    };
    function Vs(e) {
      this._internalRoot = e;
    }
    Vs.prototype.unstable_scheduleHydration = function(e) {
      if (e) {
        var a = vc();
        e = { blockedOn: null, target: e, priority: a };
        for (var t = 0; t < st.length && a !== 0 && a < st[t].priority; t++) ;
        st.splice(t, 0, e), t === 0 && Ym(e);
      }
    };
    var rc = dc.version;
    if (rc !== "19.2.8")
      throw Error(
        b(
          527,
          rc,
          "19.2.8"
        )
      );
    _.findDOMNode = function(e) {
      var a = e._reactInternals;
      if (a === void 0)
        throw typeof e.render == "function" ? Error(b(188)) : (e = Object.keys(e).join(","), Error(b(268, e)));
      return e = O1(a), e = e !== null ? mc(e) : null, e = e === null ? null : e.stateNode, e;
    };
    var tg = {
      bundleType: 0,
      version: "19.2.8",
      rendererPackageName: "react-dom",
      currentDispatcherRef: B,
      reconcilerVersion: "19.2.8"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (pu = __REACT_DEVTOOLS_GLOBAL_HOOK__, !pu.isDisabled && pu.supportsFiber))
      try {
        Ku = pu.inject(
          tg
        ), je = pu;
      } catch {
      }
    var pu;
    Ws.createRoot = function(e, a) {
      if (!nc(e)) throw Error(b(299));
      var t = !1, l = "", u = Pp, o = Fp, s = Gp;
      return a != null && (a.unstable_strictMode === !0 && (t = !0), a.identifierPrefix !== void 0 && (l = a.identifierPrefix), a.onUncaughtError !== void 0 && (u = a.onUncaughtError), a.onCaughtError !== void 0 && (o = a.onCaughtError), a.onRecoverableError !== void 0 && (s = a.onRecoverableError)), a = _m(
        e,
        1,
        !1,
        null,
        null,
        t,
        l,
        null,
        u,
        o,
        s,
        jm
      ), e[Gl] = a.current, Er(e), new Pr(a);
    };
    Ws.hydrateRoot = function(e, a, t) {
      if (!nc(e)) throw Error(b(299));
      var l = !1, u = "", o = Pp, s = Fp, f = Gp, i = null;
      return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (u = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError), t.formState !== void 0 && (i = t.formState)), a = _m(
        e,
        1,
        !0,
        a,
        t ?? null,
        l,
        u,
        i,
        o,
        s,
        f,
        jm
      ), a.context = Xm(null), t = a.current, l = Qe(), l = Yi(l), u = mt(l), u.callback = null, ht(t, u, l), t = l, a.current.lanes = t, ju(a, t), Ia(a), e[Gl] = a.current, Er(e), new Vs(a);
    };
    Ws.version = "19.2.8";
  });

  // node_modules/react-dom/client.js
  var $m = xa((Tg, Jm) => {
    "use strict";
    function Qm() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Qm);
        } catch (e) {
          console.error(e);
        }
    }
    Qm(), Jm.exports = Zm();
  });

  // node_modules/react/cjs/react-jsx-runtime.production.js
  var uh = xa((Ys) => {
    "use strict";
    var ig = /* @__PURE__ */ Symbol.for("react.transitional.element"), rg = /* @__PURE__ */ Symbol.for("react.fragment");
    function lh(e, a, t) {
      var l = null;
      if (t !== void 0 && (l = "" + t), a.key !== void 0 && (l = "" + a.key), "key" in a) {
        t = {};
        for (var u in a)
          u !== "key" && (t[u] = a[u]);
      } else t = a;
      return a = t.ref, {
        $$typeof: ig,
        type: e,
        key: l,
        ref: a !== void 0 ? a : null,
        props: t
      };
    }
    Ys.Fragment = rg;
    Ys.jsx = lh;
    Ys.jsxs = lh;
  });

  // node_modules/react/jsx-runtime.js
  var sh = xa((Pg, oh) => {
    "use strict";
    oh.exports = uh();
  });

  // shopify/runtime/client.tsx
  var Bt = Se(me()), o1 = Se($m());

  // src/components/storefront/Storefront.tsx
  var ye = Se(me());

  // shopify/runtime/router.tsx
  var oo = Se(me());

  // src/components/storefront/launch-styles.ts
  var eh = [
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
  var Te = (e) => `/storefront/shoot/${e}.webp`, Fr = {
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
  for (let { sku: e, front: a, back: t } of th)
    Fr[e] = [
      { src: a, label: "On model \xB7 front", status: "generated", view: "front" },
      { src: t, label: "On model \xB7 back", status: "generated", view: "back" }
    ];

  // src/components/storefront/catalog.ts
  var uo = ["men", "women", "unisex"], og = {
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
  }, sg = {
    m02: { mark: "WON OF ONE wordmark", detail: "Full WON OF ONE wordmark on the front hem" },
    m03: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    w03: { mark: "WON OF ONE wordmark", detail: "WON OF ONE wordmark treatment" },
    w04: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    u01: { mark: "WO1 chest logo", detail: "WO1 chest logo" },
    u02: { mark: "WON OF ONE wordmark", detail: "WON OF ONE chest wordmark" }
  }, Be = eh.map((e) => ({
    styleId: e.id,
    id: e.slug,
    name: e.id === "u01" ? "Boxy T-Shirt \u2014 WO1" : e.id === "u02" ? "Boxy T-Shirt \u2014 WON OF ONE" : e.name,
    category: og[e.id],
    audience: e.group,
    price: e.priceMinor,
    treatment: sg[e.id],
    variants: e.colours.map((a) => {
      let t = "backImage" in a ? a.backImage : void 0, l = t ? "photo" : a.image.includes("colour-preview") ? "preview" : "placeholder", u = Fr[a.sku], o = ah[a.sku], s = e.id === "m01" ? `/storefront/shoot/m01-${a.name.toLowerCase().replaceAll(" ", "-")}-product-` : void 0, f = [
        ...u ?? [],
        ...o ? [{ src: o, label: "Product \xB7 front", status: "mockup", view: "front" }] : !u || l !== "placeholder" ? [{ src: s ? `${s}front.webp` : a.image, label: u ? "Product \xB7 front" : t ? "Front" : "Product", status: l }] : [],
        ...t ? [{ src: s ? `${s}back.webp` : t, label: u ? "Product \xB7 back" : "Back", status: l }] : []
      ];
      return { ...a, image: f[0].src, backImage: u?.find((i) => i.view === "back")?.src ?? t, photos: f, mediaStatus: f[0].status };
    })
  }));
  function _r(e) {
    return "backImage" in e && typeof e.backImage == "string" ? e.backImage : void 0;
  }
  function Xr(e) {
    return uo.some((a) => a === e);
  }
  function fg(e, a) {
    return Xr(a) && (e.audience === "Unisex" || e.audience.toLowerCase() === a);
  }
  function Vr(e) {
    return Be.filter((a) => fg(a, e));
  }
  function Ks(e) {
    return [...new Set(Vr(e).map((a) => a.category))];
  }
  var Wr = (e) => new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    currencyDisplay: "code"
  }).format(e / 100), Gr = { "/storefront/court.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-court.jpg?v=1796001113", "/storefront/hanger-rotations/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-side.webp?v=1796001112", "/storefront/hero/studio-intro-end.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112", "/storefront/hero/studio-intro-start.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", "/storefront/instagram/DcCNBKaylHX.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DcCNBKaylHX.jpg?v=1796001112", "/storefront/instagram/Dd1zvRQKQM9.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd1zvRQKQM9.jpg?v=1796001112", "/storefront/instagram/Dd624wVix7l.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd624wVix7l.jpg?v=1796001112", "/storefront/instagram/DdmOLtmI7Hz.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DdmOLtmI7Hz.jpg?v=1796001112", "/storefront/instagram/Ddr0TtNyjuC.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddr0TtNyjuC.jpg?v=1796001112", "/storefront/instagram/Ddz5Hofifcu.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddz5Hofifcu.jpg?v=1796001112", "/storefront/logo.png": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-logo.png?v=1796001112", "/storefront/products/m03-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-blue.webp?v=1796001112", "/storefront/products/m03-light-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-light-gray.webp?v=1796001112", "/storefront/products/m04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-black.webp?v=1796001112", "/storefront/products/m04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-white.webp?v=1796001112", "/storefront/products/m05-beige.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-beige.webp?v=1796001112", "/storefront/products/m05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-black.webp?v=1796001112", "/storefront/products/m05-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-white.webp?v=1796001112", "/storefront/products/u01-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-charcoal.webp?v=1796001112", "/storefront/products/u01-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-dark-blue.webp?v=1796001112", "/storefront/products/u01-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-white.webp?v=1796001112", "/storefront/products/u02-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-charcoal.webp?v=1796001112", "/storefront/products/u02-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-dark-blue.webp?v=1796001112", "/storefront/products/u02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-white.webp?v=1796001112", "/storefront/products/w01-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-coffee-brown.webp?v=1796001112", "/storefront/products/w01-royal-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-royal-blue.webp?v=1796001112", "/storefront/products/w01-wine-red.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-wine-red.webp?v=1796001112", "/storefront/products/w02-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-black.webp?v=1796001112", "/storefront/products/w02-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-coffee-brown.webp?v=1796001112", "/storefront/products/w02-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-navy-blue.webp?v=1796001112", "/storefront/products/w02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-white.webp?v=1796001112", "/storefront/products/w03-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-black.webp?v=1796001112", "/storefront/products/w03-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-brown.webp?v=1796001112", "/storefront/products/w03-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-purple.webp?v=1796001112", "/storefront/products/w03-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-navy-blue.webp?v=1796001112", "/storefront/products/w03-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-pink.webp?v=1796001112", "/storefront/products/w03-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-white.webp?v=1796001112", "/storefront/products/w04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-black.webp?v=1796001112", "/storefront/products/w04-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-brown.webp?v=1796001112", "/storefront/products/w04-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-purple.webp?v=1796001112", "/storefront/products/w04-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-navy-blue.webp?v=1796001112", "/storefront/products/w04-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-pink.webp?v=1796001112", "/storefront/products/w04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-white.webp?v=1796001113", "/storefront/products/w05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-black.webp?v=1796001112", "/storefront/products/w05-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-brown.webp?v=1796001112", "/storefront/products/w05-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-heather-gray.webp?v=1796001112", "/storefront/products/w05-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-pink.webp?v=1796001112", "/storefront/products/w06-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-black.webp?v=1796001112", "/storefront/products/w06-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-brown.webp?v=1796001112", "/storefront/products/w06-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-heather-gray.webp?v=1796001112", "/storefront/products/w06-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-pink.webp?v=1796001112", "/storefront/products/w07-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-black.webp?v=1796001112", "/storefront/products/w07-caramel.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-caramel.webp?v=1796001112", "/storefront/products/w07-khaki.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-khaki.webp?v=1796001112", "/storefront/products/w07-light-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-light-purple.webp?v=1796001112", "/storefront/products/w07-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-pink.webp?v=1796001112", "/storefront/products/w08-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-black.webp?v=1796001112", "/storefront/products/w08-caramel.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-caramel.webp?v=1796001112", "/storefront/products/w08-khaki.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-khaki.webp?v=1796001112", "/storefront/products/w08-light-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-light-purple.webp?v=1796001112", "/storefront/products/w08-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-pink.webp?v=1796001112", "/storefront/shoot/boxy-black-wo1-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wo1-back.webp?v=1796001112", "/storefront/shoot/boxy-black-wo1-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wo1-front.webp?v=1796001112", "/storefront/shoot/boxy-black-wordmark-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wordmark-back.webp?v=1796001112", "/storefront/shoot/boxy-black-wordmark-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wordmark-front.webp?v=1796001112", "/storefront/shoot/m01-black-action.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-action.webp?v=1796001112", "/storefront/shoot/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-back.webp?v=1796001112", "/storefront/shoot/m01-black-detail.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-detail.webp?v=1796001112", "/storefront/shoot/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-front.webp?v=1796001112", "/storefront/shoot/m01-black-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-back.webp?v=1796001112", "/storefront/shoot/m01-black-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-front.webp?v=1796001112", "/storefront/shoot/m01-light-gray-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-back.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-full-body.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-full-body.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-front.webp?v=1796001112", "/storefront/shoot/m01-white-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-white-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-back.webp?v=1796001112", "/storefront/shoot/m01-white-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-front.webp?v=1796001112", "/storefront/shoot/m02-black-front-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-front-retouched.webp?v=1796001112", "/storefront/shoot/m02-black-outfit-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-outfit-retouched.webp?v=1796001112", "/storefront/shoot/m03-black-back-outfit.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m03-black-back-outfit.webp?v=1796001112", "/storefront/shoot/m03-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m03-black-front.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-back.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-front.webp?v=1796001112", "/storefront/womens/w01-royal-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-back.webp?v=1796001112", "/storefront/womens/w01-royal-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-front.webp?v=1796001112", "/storefront/womens/w04-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-back.webp?v=1796001112", "/storefront/womens/w04-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-front.webp?v=1796001112", "/storefront/womens/w06-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-back.webp?v=1796001112", "/storefront/womens/w06-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-black.mp4": "https://cdn.shopify.com/videos/c/vp/722b63f4d406424399a7c09ab56c403c/722b63f4d406424399a7c09ab56c403c.SD-480p-0.9Mbps-103236560.mp4", "/storefront/hanger-rotations/m01-light-gray.mp4": "https://cdn.shopify.com/videos/c/vp/5f87699f9bd74b178baeaf0482e11839/5f87699f9bd74b178baeaf0482e11839.SD-480p-0.9Mbps-103236561.mp4", "/storefront/hanger-rotations/m01-navy-blue.mp4": "https://cdn.shopify.com/videos/c/vp/47509e8995f34232a34ea08cf6e53a47/47509e8995f34232a34ea08cf6e53a47.SD-480p-0.9Mbps-103236562.mp4", "/storefront/hanger-rotations/m01-white.mp4": "https://cdn.shopify.com/videos/c/vp/da528d23332c41478e8dee2953b8b36a/da528d23332c41478e8dee2953b8b36a.SD-480p-0.9Mbps-103236565.mp4", "/storefront/hero/studio-intro.mp4": "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4" };
  for (let e of Be) for (let a of e.variants) {
    a.image = Gr[a.image] || a.image, a.backImage && (a.backImage = Gr[a.backImage] || a.backImage);
    for (let t of a.photos) t.src = Gr[t.src] || t.src;
  }

  // shopify/runtime/jsx-runtime.ts
  var re = Se(sh());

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
  var ih = fh;
  function rh(e, a) {
    let t = a;
    return e === "img" && t && typeof t.src == "string" && ih[t.src] ? { ...ih[t.src], ...t } : t;
  }
  var c = (e, a, t) => (0, re.jsx)(e, rh(e, a), t), C = (e, a, t) => (0, re.jsxs)(e, rh(e, a), t);

  // shopify/runtime/router.tsx
  function Kr(e) {
    if (!e.startsWith("/") || e.startsWith("//")) return e;
    let a = new URL(e, "https://wonof1.com"), t = a.pathname.split("/").filter(Boolean);
    return t[0] === "product" && t[2] ? (a.pathname = "/pages/shop-" + t[2], a.searchParams.set("department", t[1])) : ["men", "women", "unisex"].includes(t[0]) && (a.pathname = "/pages/" + t[0], t[1] && a.searchParams.set("category", decodeURIComponent(t[1]))), a.pathname + a.search + a.hash;
  }
  function Yr(e) {
    let a = /^\/pages\/(men|women|unisex)$/.exec(e.pathname);
    if (a) return "/" + a[1] + (e.searchParams.get("category") ? "/" + encodeURIComponent(e.searchParams.get("category")) : "");
    let t = /^\/(?:pages\/shop-|products\/)([^/]+)$/.exec(e.pathname);
    if (t) {
      let l = Be.find((s) => s.id === t[1]), u = e.searchParams.get("department"), o = l?.audience === "Unisex" && ["men", "women", "unisex"].includes(u ?? "") ? u : l?.audience.toLowerCase();
      return l ? `/product/${o}/${l.id}` : "/";
    }
    return "/";
  }
  var jr = (0, oo.createContext)({ path: "/", router: { push() {
  } } });
  function dh({ path: e, router: a, children: t }) {
    return /* @__PURE__ */ c(jr.Provider, { value: { path: e, router: a }, children: t });
  }
  var nh = () => (0, oo.useContext)(jr).path, Zr = () => (0, oo.useContext)(jr).router;
  function X({ href: e, children: a, onClick: t, prefetch: l, scroll: u, replace: o, ...s }) {
    let f = Zr();
    return /* @__PURE__ */ c("a", { ...s, href: Kr(e), "data-store-route": e, onClick: (i) => {
      t?.(i), !(i.defaultPrevented || i.button !== 0 || i.metaKey || i.ctrlKey || i.shiftKey || i.altKey || s.target === "_blank" || !e.startsWith("/") || e.startsWith("//")) && /^\/(?:$|#|men(?:\/|$)|women(?:\/|$)|unisex(?:\/|$)|product\/)/.test(e) && (i.preventDefault(), f.push(e, { scroll: u }));
    }, children: a });
  }

  // src/components/storefront/useProductTransitions.ts
  var $r = Se(me());

  // src/components/storefront/motion.ts
  var jl = "cubic-bezier(.22,.8,.2,1)";
  function ja() {
    return typeof window > "u" ? !1 : matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("reduced") || new URLSearchParams(location.search).get("motion") === "reduce";
  }
  var At = () => ja() ? "instant" : "smooth";

  // src/components/storefront/useProductTransitions.ts
  var ge, so = /* @__PURE__ */ new Map();
  function hh(e, a) {
    return so.get(e)?.pathname || a;
  }
  var js = ja, Mt = 0.6, Lh = `inset(${Mt}% ${Mt}% ${Mt}% ${Mt}%)`;
  function ch(e, a) {
    let t = e.split("/").filter(Boolean), l = a.split("/").filter(Boolean);
    return e !== a && ["men", "women"].includes(t[0]) && t[0] === l[0] && t.length <= 2 && l.length <= 2;
  }
  function Zl(e) {
    let a = e.getBoundingClientRect(), t = Math.min(a.width / e.naturalWidth, a.height / e.naturalHeight), l = e.naturalWidth * t, u = e.naturalHeight * t;
    return { x: a.x + (a.width - l) / 2, y: a.y + (a.height - u) / 2, width: l, height: u };
  }
  function Qr() {
    let e = Array.from(document.querySelectorAll(".gallery img")), a = e[0] || null, t = 0;
    for (let l of e) {
      if (!l.naturalWidth) continue;
      let u = Zl(l), o = Math.max(0, Math.min(innerHeight, u.y + u.height) - Math.max(0, u.y)) * Math.max(0, Math.min(innerWidth, u.x + u.width) - Math.max(0, u.x));
      o > t && (t = o, a = l);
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
    if (!t) return Lh;
    let l = Math.max(Mt, Math.max(0, t.top - a.y) / a.height * 100), u = Math.max(Mt, Math.max(0, a.x + a.width - t.right) / a.width * 100), o = Math.max(Mt, Math.max(0, a.y + a.height - t.bottom) / a.height * 100), s = Math.max(Mt, Math.max(0, t.left - a.x) / a.width * 100);
    return e.closest(".rail-face") && (e.style.clipPath === "inset(0px 50% 0px 0px)" && (u = Math.max(u, 50)), e.style.clipPath === "inset(0px 0px 0px 50%)" && (s = Math.max(s, 50))), `inset(${l}% ${u}% ${o}% ${s}%)`;
  }
  var ph = null, $t;
  function ng(e, a) {
    ge?.cancel();
    let t = Zl(e), l = document.createElement("img");
    l.src = e.currentSrc, l.alt = "", l.dataset.productTransition = "quarterzip", l.setAttribute("aria-hidden", "true"), Object.assign(l.style, { position: "fixed", left: `${t.x}px`, top: `${t.y}px`, width: `${t.width}px`, height: `${t.height}px`, zIndex: "90", pointerEvents: "none", transformOrigin: "top left", objectFit: "contain" });
    let u = document.createElement("div");
    u.dataset.productTransition = "veil", u.setAttribute("aria-hidden", "true"), u.inert = !0, Object.assign(u.style, { position: "fixed", inset: "0", background: "white", zIndex: "80", pointerEvents: "none" });
    let o = document.getElementById("main");
    if (o) {
      let S = o.cloneNode(!0);
      S.removeAttribute("id"), S.querySelectorAll("[id]").forEach((w) => w.removeAttribute("id")), S.querySelectorAll(".qz-model").forEach((w) => {
        w.style.visibility = "hidden";
      }), Object.assign(S.style, { position: "absolute", width: `${o.offsetWidth}px`, top: `${o.getBoundingClientRect().top}px`, left: `${o.getBoundingClientRect().left}px`, margin: "0" }), u.append(S);
    }
    document.body.append(u, l), l.style.maskImage = "linear-gradient(to right,transparent,#000 12%,#000 88%,transparent)";
    let s = [], f = null, i = null, r = "", g = !1, L = !1, d = () => {
      if (!g) {
        g = !0, s.forEach((S) => S.cancel()), l.remove(), u.remove(), i?.remove(), f && (f.style.visibility = r), clearTimeout(m), ge?.cancel === d && (ge = void 0);
        for (let S of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(S, d);
      }
    }, m = window.setTimeout(d, 2500);
    for (let S of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(S, d, { passive: !0, once: !0 });
    ge = { href: a, cancel: d, arrive: async () => {
      if (L || g) return;
      if (L = !0, window.scrollTo({ top: 0, behavior: "instant" }), f = document.querySelector(".gallery img"), !f) {
        d();
        return;
      }
      if (r = f.style.visibility, f.style.visibility = "hidden", await f.decode().catch(() => {
      }), g || !f.naturalWidth) {
        d();
        return;
      }
      let S = Zl(f), w = Math.min(S.width / (t.width * 0.5), S.height / (t.height * 0.4)), I = S.x + S.width / 2 - t.width * 0.5 * w - t.x, p = S.y + S.height / 2 - t.height * 0.36 * w - t.y, n = `translate(${I}px,${p}px) scale(${w})`;
      s.push(l.animate([
        { transform: "none", clipPath: "inset(0% 0% 0% 0%)" },
        { transform: n, clipPath: "inset(16% 25% 44% 25%)" }
      ], { duration: 850, easing: "cubic-bezier(.4,0,.16,1)", fill: "forwards" })), s.push(l.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 590, duration: 140, fill: "forwards" })), i = document.createElement("img"), i.src = f.currentSrc, i.alt = "", i.dataset.productTransition = "incoming", Object.assign(i.style, { position: "fixed", left: `${S.x}px`, top: `${S.y}px`, width: `${S.width}px`, height: `${S.height}px`, objectFit: "contain", zIndex: "91", pointerEvents: "none" }), document.body.append(i), s.push(u.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 80, duration: 460, easing: "ease-in-out", fill: "forwards" }));
      let x = i.animate([{ clipPath: "inset(0 0 100% 0)", transform: "scale(.98)" }, { clipPath: "inset(0 0 0% 0)", transform: "scale(1)" }], { delay: 460, duration: 440, easing: jl, fill: "both" });
      s.push(x), x.finished.then(d, d);
    } };
  }
  function cg() {
    ge?.cancel(), $t = void 0;
  }
  function gh(e) {
    xh("/", e);
  }
  function xh(e, a) {
    if (cg(), js()) {
      a();
      return;
    }
    let t = document.getElementById("main");
    if (!t) {
      a();
      return;
    }
    let l = e.split("/")[1], u = location.pathname.split("/")[1], o = e === "/" ? "home" : l === "limited" ? "curtain" : l === "accessories" ? "rise" : "slide", s = ["men", "women", "accessories", "limited"].indexOf(l) >= ["men", "women", "accessories", "limited"].indexOf(u) ? 1 : -1, f = document.createElement("div");
    f.dataset.productTransition = "page", f.dataset.transitionStyle = o, f.setAttribute("aria-hidden", "true"), f.inert = !0, Object.assign(f.style, { position: "fixed", inset: "0", zIndex: "45", background: "white", overflow: "hidden", pointerEvents: "none" });
    let i = t.cloneNode(!0);
    i.removeAttribute("id"), i.querySelectorAll("[id]").forEach((m) => m.removeAttribute("id")), Object.assign(i.style, { position: "absolute", width: "100%", top: t.getBoundingClientRect().top + "px", left: "0", margin: "0" }), f.append(i), document.body.append(f);
    let r = !1, g = [], L = () => {
      r || (r = !0, f.remove(), g.forEach((m) => m.cancel()), clearTimeout(d), ge?.cancel === L && (ge = void 0), window.removeEventListener("wheel", L), window.removeEventListener("touchstart", L));
    }, d = window.setTimeout(L, 1800);
    window.addEventListener("wheel", L, { passive: !0, once: !0 }), window.addEventListener("touchstart", L, { passive: !0, once: !0 }), ge = { href: e, cancel: L, arrive: () => {
      window.scrollTo({ top: 0, behavior: "instant" }), requestAnimationFrame(() => {
        if (r) return;
        let m = document.querySelector("#main .hero") || document.getElementById("main"), S = o === "curtain" ? 760 : o === "home" ? 700 : 540, w = jl, I = o === "home" ? [{ transform: "scale(1.09)", opacity: 0.55 }, { transform: "none", opacity: 1 }] : o === "curtain" ? [{ transform: "translateY(65px) scale(.97)" }, { transform: "none" }] : o === "rise" ? [{ transform: "translateY(80px)", opacity: 0.4 }, { transform: "none", opacity: 1 }] : [{ transform: `translateX(${s * 70}px)`, opacity: 0.5 }, { transform: "none", opacity: 1 }], p = o === "curtain" ? [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }] : o === "home" ? [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.94) translateY(30px)" }] : o === "rise" ? [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-65px)" }] : [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-s * 100}px)` }];
        m && g.push(m.animate(I, { duration: S, easing: w }));
        let n = f.animate(p, { duration: S, easing: w, fill: "forwards" });
        g.push(n), n.finished.then(L, L);
      });
    } }, a();
  }
  function mh(e, a, t, l, u) {
    if (ge?.cancel(), !e.naturalWidth || js()) return;
    let o = u || Zl(e), s = u ? Lh : Jr(e, o), f = document.createElement("img");
    f.src = e.currentSrc, f.alt = "", f.dataset.productTransition = l ? "return" : "image", f.setAttribute("aria-hidden", "true"), Object.assign(f.style, { position: "fixed", left: o.x + "px", top: o.y + "px", width: o.width + "px", height: o.height + "px", objectFit: "contain", clipPath: s, mixBlendMode: "multiply", zIndex: "90", pointerEvents: "none", transformOrigin: "top left", willChange: "transform,opacity,clip-path" });
    let i = document.createElement("div");
    i.dataset.productTransition = "veil", i.setAttribute("aria-hidden", "true"), Object.assign(i.style, { position: "fixed", inset: "0", background: "white", zIndex: "80", pointerEvents: "none" }), document.body.append(i, f), i.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 140, fill: "forwards" });
    let r = null, g = null, L = "", d = null, m = [], S = !1, w = !1, I = () => {
      if (!S) {
        S = !0, m.forEach((n) => n.cancel()), i.getAnimations().forEach((n) => n.cancel()), i.remove(), f.remove(), d?.remove(), g && (g.style.visibility = L), ge?.cancel === I && (ge = void 0), clearTimeout(p);
        for (let n of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(n, I);
      }
    }, p = window.setTimeout(I, 1800);
    for (let n of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(n, I, { passive: !0, once: !0 });
    ge = {
      href: a,
      cancel: I,
      arrive: async () => {
        if (w || S) return;
        w = !0;
        let n = so.get(t);
        l ? n?.pathname === a && window.scrollTo({ top: n.scroll, behavior: "instant" }) : window.scrollTo({ top: 0, behavior: "instant" });
        let x = l ? Array.from(document.querySelectorAll("main a[href]")).find((y) => y.getAttribute("data-store-route") === t && (y.querySelector("img") || y.hasAttribute("data-rail-product"))) : null;
        r = l ? x ? ed(x) : null : document.querySelector(".gallery img"), r && (g = r, L = g.style.visibility, g.style.visibility = "hidden", await r.decode().catch(() => {
        })), requestAnimationFrame(() => requestAnimationFrame(() => {
          if (S) return;
          let y = r?.naturalWidth ? Zl(r) : null, A = y && y.y < innerHeight && y.y + y.height > 0;
          if (i.getAnimations().forEach((v) => v.cancel()), m.push(i.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: "ease-out", fill: "forwards" })), A && r && r.currentSrc !== f.src) {
            d = document.createElement("img"), d.src = r.currentSrc, d.alt = "", d.dataset.productTransition = "incoming", d.setAttribute("aria-hidden", "true"), Object.assign(d.style, { position: "fixed", left: y.x + "px", top: y.y + "px", width: y.width + "px", height: y.height + "px", objectFit: "contain", clipPath: Jr(r, y), mixBlendMode: "multiply", zIndex: "91", pointerEvents: "none", willChange: "transform,opacity" }), document.body.append(d), m.push(f.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-8px) scale(.985)" }], { duration: 260, easing: "ease-out", fill: "forwards" }));
            let v = d.animate([{ opacity: 0, transform: "translateY(12px) scale(.985)" }, { opacity: 1, transform: "none" }], { delay: 90, duration: 450, easing: jl, fill: "both" });
            m.push(v), v.finished.then(I, I);
            return;
          }
          let T = f.animate([
            { transform: "translate(0,0) scale(1)", opacity: 1, clipPath: s },
            A && r ? { transform: "translate(" + (y.x - o.x) + "px," + (y.y - o.y) + "px) scale(" + y.width / o.width + ")", opacity: 1, clipPath: Jr(r, y) } : { transform: "translateY(24px) scale(.94)", opacity: 0 }
          ], { duration: l ? 620 : 580, easing: jl, fill: "forwards" });
          m.push(T), T.finished.then(I, I);
        }));
      }
    };
  }
  function yh(e, a) {
    return (0, $r.useLayoutEffect)(() => {
      let t = ph ?? e, l = ch(t, e);
      if (ph = e, l && !js() && document.querySelectorAll(".products .product-card").forEach((u, o) => {
        u.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], {
          duration: 380,
          delay: Math.min(o, 5) * 35,
          easing: jl,
          fill: "backwards"
        });
      }), ge && e !== ge.href && ge.cancel(), !ge && $t && !e.startsWith("/product/") && mh($t.image, e, $t.path, !0, $t.rect), ge) ge.arrive();
      else if (t.startsWith("/product/") && !e.startsWith("/product/")) {
        let u = so.get(t);
        u?.pathname === e && window.scrollTo({ top: u.scroll, behavior: "instant" });
      } else t !== e && e.startsWith("/product/") && window.scrollTo({ top: 0, behavior: "instant" });
      if (!e.startsWith("/product/")) {
        $t = void 0;
        return;
      }
    }, [e]), (0, $r.useLayoutEffect)(() => {
      if (!e.startsWith("/product/")) return;
      let t = () => {
        let s = Qr();
        s?.naturalWidth && ($t = { path: e, image: s, rect: Zl(s) });
      };
      t();
      let l = Qr(), u = !0;
      l?.decode().then(() => {
        u && t();
      }).catch(() => {
      });
      let o = (s) => {
        s.target instanceof HTMLImageElement && s.target.closest(".gallery") && t();
      };
      return document.addEventListener("load", o, !0), window.addEventListener("scroll", t, { passive: !0 }), window.addEventListener("resize", t), () => {
        u = !1, document.removeEventListener("load", o, !0), window.removeEventListener("scroll", t), window.removeEventListener("resize", t);
      };
    }), (t) => {
      if (t.defaultPrevented || t.button !== 0 || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey) return;
      let l = t.target.closest('a[href^="/"]');
      if (l?.hasAttribute("data-quarterzip-product") && (l.dataset.busy === "true" || l.closest(".qz-stage")?.dataset.swiped === "true")) {
        t.preventDefault();
        return;
      }
      if (ge?.cancel(), !l || !l.hasAttribute("data-store-route")) return;
      let u = l.getAttribute("data-store-route") || l.getAttribute("href"), o = new URL(u, location.origin).pathname;
      if (o === e || l.target === "_blank" || l.hasAttribute("download")) return;
      o.startsWith("/product/") && !e.startsWith("/product/") && so.set(o, { pathname: e, scroll: window.scrollY });
      let s = e.startsWith("/product/") && !o.startsWith("/product/");
      if (js()) {
        (s && so.get(e)?.pathname === o || o.startsWith("/product/")) && (t.preventDefault(), a.push(u, { scroll: !1 }));
        return;
      }
      if (l.hasAttribute("data-quarterzip-product")) {
        let i = ed(l);
        if (i?.naturalWidth) {
          t.preventDefault(), ng(i, o), a.push(u, { scroll: !1 });
          return;
        }
      }
      if (ch(e, o)) {
        t.preventDefault(), a.push(u, { scroll: !1 });
        return;
      }
      let f = s ? Qr() : ed(l);
      if (t.preventDefault(), l.classList.contains("brand") || !f?.naturalWidth || !s && !o.startsWith("/product/")) {
        xh(o, () => a.push(u, { scroll: !1 }));
        return;
      }
      mh(f, o, s ? e : o, s), a.push(u, { scroll: !1 });
    };
  }

  // src/components/storefront/MobileMenu.tsx
  var Zs = Se(me());
  function Sh({ open: e, close: a, groups: t }) {
    let l = (0, Zs.useRef)(null);
    return (0, Zs.useEffect)(() => {
      let u = l.current;
      if (!u) return;
      if (!e) {
        u.close();
        return;
      }
      u.showModal();
      let o = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      let s = () => {
        innerWidth > 650 && a();
      };
      return window.addEventListener("resize", s), () => {
        document.body.style.overflow = o, window.removeEventListener("resize", s), u.close();
      };
    }, [e, a]), /* @__PURE__ */ C("dialog", { ref: l, className: "mobile-drawer", "aria-label": "Shop menu", onCancel: a, onClick: (u) => {
      if (u.target === u.currentTarget) {
        let o = u.currentTarget.getBoundingClientRect();
        (u.clientX < o.left || u.clientX > o.right) && a();
      }
    }, children: [
      /* @__PURE__ */ C("div", { className: "drawer-top", children: [
        /* @__PURE__ */ c("span", { children: "WON OF ONE" }),
        /* @__PURE__ */ C("button", { onClick: a, "aria-label": "Close menu", autoFocus: !0, children: [
          "Close ",
          /* @__PURE__ */ c("span", { "aria-hidden": "true", children: "\xD7" })
        ] })
      ] }),
      /* @__PURE__ */ c("nav", { "aria-label": "Mobile shop departments", className: "drawer-departments", children: t.map((u) => /* @__PURE__ */ C("details", { name: "shop-department", children: [
        /* @__PURE__ */ C("summary", { children: [
          u.label,
          /* @__PURE__ */ c("span", { "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ C("div", { className: "drawer-links", children: [
          /* @__PURE__ */ C(X, { href: u.href, onClick: a, children: [
            "Shop all ",
            u.label.toLowerCase(),
            " "
          ] }),
          u.links.map((o) => /* @__PURE__ */ c(X, { href: o.href, onClick: a, children: o.label }, o.href))
        ] })
      ] }, u.label)) }),
      /* @__PURE__ */ C("div", { className: "drawer-bottom", children: [
        /* @__PURE__ */ c(X, { href: "/#top", onClick: a, children: "Home" }),
        /* @__PURE__ */ c("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "Instagram" })
      ] })
    ] });
  }

  // src/components/storefront/InstagramFeed.tsx
  var Aa = Se(me());

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  var Qs = Se(me(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
  var Ch = (e) => e?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

  // node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
  function bh(e, a, t = []) {
    if (a == null)
      throw new Error("[lucide]: iconNode is required when icon name is used");
    return {
      name: Ch(e),
      size: 24,
      node: a,
      ...t.length > 0 ? { aliases: t } : {}
    };
  }

  // node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
  var wh = (e) => {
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
  var vh = (e) => {
    let a = wh(e);
    return a.charAt(0).toUpperCase() + a.slice(1);
  };

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var io = Se(me(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
  var fo = (...e) => e.filter((a, t, l) => !!a && a.trim() !== "" && l.indexOf(a) === t).join(" ").trim();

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
  function ad(e) {
    return e != null;
  }
  function Ih(e, a = {}) {
    let t = a.attributeNames ?? {}, l = (d) => t[d] ?? d, u = e.size ?? e.width ?? Tt.width, o = e.size ?? e.height ?? Tt.height, s = e.aliases?.filter((d) => typeof d == "string" && d.trim() !== "").map((d) => `lucide-${d}`) ?? [], f = [...e.name ? [`lucide-${e.name}`] : [], ...s], i = a.className?.split(" ").filter(Boolean) ?? [], r = a.includeDefaultClasses === !1 ? fo(...i) : fo("lucide", ...f, ...i), g = a.absoluteStrokeWidth ? Number(a.strokeWidth ?? Tt["stroke-width"]) * Number(e.size ?? e.width ?? Tt.width) / Number(a.size ?? a.width ?? Tt.width) : a.strokeWidth ?? Tt["stroke-width"];
    return [
      "svg",
      {
        ...Object.entries(Tt).reduce((d, [m, S]) => (d[l(m)] = S, d), {}),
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
        [l("viewBox")]: `0 0 ${u} ${o}`,
        ...a.hasA11yProp === !1 ? {
          [l("aria-hidden")]: "true"
        } : {},
        ..."attributes" in a && a.attributes
      },
      e.node.map((d) => {
        let [m, S, w] = d, I = a.nonScalingStroke ? { [l("vector-effect")]: "non-scaling-stroke", ...S } : S;
        return w ? [m, I, w] : [m, I];
      })
    ];
  }

  // node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
  function kh(e, a = {}) {
    return Ih(e, {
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
  var Ah = (e) => {
    for (let a in e)
      if (a.startsWith("aria-") || a === "role" || a === "title")
        return !0;
    return !1;
  };

  // node_modules/lucide-react/dist/esm/context.mjs
  var Ql = Se(me(), 1);
  var pg = (0, Ql.createContext)({});
  var Mh = () => (0, Ql.useContext)(pg);

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var Th = (0, io.forwardRef)(
    ({
      color: e,
      size: a,
      width: t,
      height: l,
      strokeWidth: u,
      absoluteStrokeWidth: o,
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
    }, d) => {
      let {
        size: m = 24,
        strokeWidth: S = 2,
        absoluteStrokeWidth: w = !1,
        nonScalingStroke: I = !1,
        color: p = "currentColor",
        className: n = ""
      } = Mh() ?? {}, x = !!i || Ah(L), [y, A, T = []] = kh(g, {
        color: e ?? p,
        width: t ?? a ?? m,
        height: l ?? a ?? m,
        strokeWidth: u ?? S,
        absoluteStrokeWidth: o ?? w,
        nonScalingStroke: s ?? I,
        className: fo(n, f),
        hasA11yProp: x,
        attributes: L
      });
      return (0, io.createElement)(
        y,
        {
          ref: d,
          ...A
        },
        [
          ...T.map(([v, M]) => (0, io.createElement)(v, M)),
          ...Array.isArray(i) ? i : [i]
        ]
      );
    }
  );

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  function ka(e, a = [], t = []) {
    let l = typeof e == "string" ? bh(e, a, t) : e, u = (0, Qs.forwardRef)(
      ({ className: o, ...s }, f) => (0, Qs.createElement)(Th, {
        ref: f,
        icon: l,
        className: o,
        ...s
      })
    );
    return l.name && (u.displayName = vh(l.name)), u;
  }

  // node_modules/lucide-react/dist/esm/icons/check.mjs
  var Bh = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  Bh.node;
  var Jl = ka(Bh);

  // node_modules/lucide-react/dist/esm/icons/pause.mjs
  var Dh = {
    name: "pause",
    size: 24,
    node: [
      ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
      ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
    ]
  };
  Dh.node;
  var ro = ka(Dh);

  // node_modules/lucide-react/dist/esm/icons/play.mjs
  var Rh = {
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
  Rh.node;
  var no = ka(Rh);

  // node_modules/lucide-react/dist/esm/icons/ruler.mjs
  var Oh = {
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
  Oh.node;
  var $l = ka(Oh);

  // node_modules/lucide-react/dist/esm/icons/x.mjs
  var Eh = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  Eh.node;
  var co = ka(Eh);

  // src/components/storefront/instagram.json
  var eu = [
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
    let e = (0, Aa.useRef)(null), a = (0, Aa.useRef)(null), t = (0, Aa.useRef)(!1), l = (0, Aa.useRef)(!1), u = (0, Aa.useRef)(!1), [o, s] = (0, Aa.useState)(!1), f = (i) => {
      let r = e.current;
      if (!r) return;
      let g = (r.firstElementChild?.getBoundingClientRect().width || 280) + 6, L = r.scrollWidth - r.clientWidth, d = i > 0 && r.scrollLeft >= L - 3 ? 0 : i < 0 && r.scrollLeft <= 3 ? L : Math.min(L, Math.max(0, r.scrollLeft + i * g));
      r.scrollTo({ left: d, behavior: At() });
    };
    return (0, Aa.useEffect)(() => {
      let i = new IntersectionObserver(([p]) => {
        u.current = p.isIntersecting;
      }, { threshold: 0.25 });
      a.current && i.observe(a.current);
      let r = e.current;
      if (!r) {
        i.disconnect();
        return;
      }
      let g = 0, L = r.scrollLeft, d = 0, m = 0, S = () => {
        let p = r.children[0];
        g = r.children[eu.length].offsetLeft - p.offsetLeft, L = r.scrollLeft;
      }, w = new ResizeObserver(S);
      w.observe(r), S();
      let I = (p) => {
        let n = d ? Math.min(p - d, 64) : 0;
        d = p, !o && u.current && !t.current && !l.current && !document.hidden && !ja() && g > 0 ? (L = (L + n * 0.025) % g, r.scrollLeft = L) : L = r.scrollLeft, m = requestAnimationFrame(I);
      };
      return m = requestAnimationFrame(I), () => {
        i.disconnect(), w.disconnect(), cancelAnimationFrame(m);
      };
    }, [o]), /* @__PURE__ */ C("section", { ref: a, className: "instagram-section", "aria-labelledby": "instagram-title", "aria-roledescription": "carousel", onPointerEnter: () => {
      t.current = !0;
    }, onPointerLeave: () => {
      t.current = !1;
    }, onFocusCapture: () => {
      l.current = !0;
    }, onBlurCapture: (i) => {
      i.currentTarget.contains(i.relatedTarget) || (l.current = !1);
    }, children: [
      /* @__PURE__ */ C("div", { className: "instagram-heading", children: [
        /* @__PURE__ */ c("h2", { id: "instagram-title", children: /* @__PURE__ */ c("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "@wo1_padel " }) }),
        /* @__PURE__ */ C("div", { className: "instagram-actions", children: [
          /* @__PURE__ */ c("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "Follow on Instagram" }),
          /* @__PURE__ */ C("div", { className: "instagram-arrows", children: [
            /* @__PURE__ */ c("button", { className: "round-control instagram-pause", "aria-label": o ? "Play Instagram carousel" : "Pause Instagram carousel", onClick: () => s((i) => !i), children: o ? /* @__PURE__ */ c(no, { "aria-hidden": "true", size: 14, strokeWidth: 1.75 }) : /* @__PURE__ */ c(ro, { "aria-hidden": "true", size: 14, strokeWidth: 1.75 }) }),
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
      }, children: [...eu, ...eu].map((i, r) => /* @__PURE__ */ C("a", { "aria-hidden": r >= eu.length ? !0 : void 0, tabIndex: r >= eu.length ? -1 : void 0, href: i.href, target: "_blank", rel: "noopener noreferrer", className: "instagram-post", "aria-label": `${i.alt}, view on Instagram`, children: [
        /* @__PURE__ */ c("img", { src: i.image, alt: i.alt, width: 640, height: 800, loading: "lazy", decoding: "async" }),
        /* @__PURE__ */ c("span", { className: "instagram-open", "aria-hidden": "true", children: "View on Instagram" })
      ] }, i.href + r)) })
    ] });
  }

  // src/components/storefront/PurchaseOptions.tsx
  var Fh = Se(me());

  // src/components/storefront/SizeGuide.tsx
  var xe = Se(me());

  // src/components/storefront/size-guides.ts
  var Js = {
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
  Js.w04 = Js.w03;
  var Hh = (e, a) => a === "in" ? e * 2.54 : e, td = (e, a) => a === "in" ? e / 2.54 : e;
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
    })).sort((s, f) => s.score - f.score), u = l[0];
    if (e.compare.some((s) => Math.abs(a[s] - e.measurements[s][u.index]) > 3)) return null;
    let o = u.index + (t === "closer" ? -1 : t === "roomier" ? 1 : 0);
    return o < 0 || o >= e.sizes.length ? null : { size: e.sizes[o], index: o, baseline: u.size, between: Math.abs(l[1].score - u.score) < 0.01 };
  }

  // src/components/storefront/SizeGuide.tsx
  var hg = {
    Chest: "Measure straight across, just below the armholes.",
    Bust: "Measure straight across the fullest part of the top.",
    Underbust: "Measure straight across the band below the bust.",
    Waist: "Measure across the waistband, without stretching it.",
    Hip: "Measure straight across the widest part of the hips.",
    Length: "Measure from the highest shoulder point to the hem.",
    Shoulder: "Measure across the back, from one shoulder seam to the other.",
    "Sleeve length": "Measure from the sleeve\u2019s shoulder seam to the cuff."
  }, zh = { closer: "A little closer", same: "Just like this", roomier: "A little roomier" };
  function Nh({ shape: e }) {
    return /* @__PURE__ */ C("svg", { className: "fit-diagram", viewBox: "0 0 240 200", fill: "none", "aria-hidden": "true", children: [
      /* @__PURE__ */ c("g", { stroke: "currentColor", strokeWidth: "1.5", strokeLinejoin: "round", children: e === "bottom" ? /* @__PURE__ */ C(re.Fragment, { children: [
        /* @__PURE__ */ c("path", { d: "M67 30H173L183 175H132L120 79L108 175H57Z" }),
        /* @__PURE__ */ c("path", { d: "M67 42H173M120 42V79" })
      ] }) : e === "tank" ? /* @__PURE__ */ C(re.Fragment, { children: [
        /* @__PURE__ */ c("path", { d: "M77 25H95Q120 75 145 25H163L158 73L173 170H67L82 73Z" }),
        /* @__PURE__ */ c("path", { d: "M68 154H172" })
      ] }) : /* @__PURE__ */ C(re.Fragment, { children: [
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
  function Ph({ styleId: e, productName: a, availableSizes: t, onSelect: l }) {
    let u = Js[e], o = (0, xe.useId)(), s = (0, xe.useRef)(null), f = (0, xe.useRef)(null), [i, r] = (0, xe.useState)(!1), [g, L] = (0, xe.useState)("finder"), [d, m] = (0, xe.useState)(0), [S, w] = (0, xe.useState)("cm"), [I, p] = (0, xe.useState)({}), [n, x] = (0, xe.useState)({}), [y, A] = (0, xe.useState)("same"), [T, v] = (0, xe.useState)(!1), [M, D] = (0, xe.useState)(""), R = `wo1-fit-v1-${e}`;
    if ((0, xe.useEffect)(() => {
      try {
        let h = JSON.parse(localStorage.getItem(R) || "null");
        h && typeof h.measurements == "object" && h.measurements !== null && Object.values(h.measurements).every((k) => typeof k == "number" && Number.isFinite(k) && k > 0 && k < 300) && ["closer", "same", "roomier"].includes(h.fit) && (p(h.measurements), x(Object.fromEntries(Object.entries(h.measurements).map(([k, H]) => [k, String(H)]))), A(h.fit), v(!0));
      } catch {
      }
    }, [R]), (0, xe.useEffect)(() => {
      let h = s.current;
      if (!h || !i) return;
      h.showModal();
      let k = document.body.style.overflow;
      return document.body.style.overflow = "hidden", () => {
        document.body.style.overflow = k, h.close();
      };
    }, [i]), (0, xe.useEffect)(() => {
      i && (f.current?.focus({ preventScroll: !0 }), s.current?.scrollTo(0, 0));
    }, [i, d, g]), !u) return null;
    let Q = qh(u, I, y), ga = d === 2 ? Q?.size : void 0, Dt = !!ga && t.some((h) => h.toUpperCase() === ga.toUpperCase()), Ma = (h) => Number(td(h, S).toFixed(1)), ef = (h) => {
      h !== S && (x(Object.fromEntries(Object.entries(I).map(([k, H]) => [k, H === void 0 ? "" : String(Number(td(H, h).toFixed(2)))]))), w(h));
    }, mo = (h) => h === "Length" && u.shape === "bottom" ? "Measure from the top of the waistband to the hem. This is the full length, not the inseam." : hg[h], ho = (h) => {
      L(h), r(!0);
    }, al = () => {
      try {
        T ? localStorage.setItem(R, JSON.stringify({ measurements: I, fit: y })) : localStorage.removeItem(R);
      } catch {
      }
    };
    return /* @__PURE__ */ C(re.Fragment, { children: [
      /* @__PURE__ */ C("div", { className: "fit-entry", children: [
        /* @__PURE__ */ C("button", { type: "button", className: "fit-launch", onClick: () => ho("finder"), "aria-haspopup": "dialog", children: [
          /* @__PURE__ */ c($l, { size: 19, strokeWidth: 1.4 }),
          /* @__PURE__ */ C("span", { children: [
            "Find your fit",
            /* @__PURE__ */ c("small", { children: "A few measurements. A closer match." })
          ] })
        ] }),
        /* @__PURE__ */ c("button", { type: "button", className: "fit-chart-link", onClick: () => ho("chart"), "aria-haspopup": "dialog", children: "Size chart" })
      ] }),
      /* @__PURE__ */ C("dialog", { ref: s, className: "fit-drawer", "aria-labelledby": `${o}-title`, onCancel: () => r(!1), onClick: (h) => {
        if (h.target !== h.currentTarget) return;
        let k = h.currentTarget.getBoundingClientRect();
        (h.clientX < k.left || h.clientX > k.right || h.clientY < k.top || h.clientY > k.bottom) && r(!1);
      }, children: [
        /* @__PURE__ */ C("header", { className: "fit-header", children: [
          /* @__PURE__ */ C("span", { children: [
            "WON OF ONE ",
            /* @__PURE__ */ c("i", { children: "/" }),
            " THE FIT GUIDE"
          ] }),
          /* @__PURE__ */ c("button", { type: "button", "aria-label": "Close size guide", onClick: () => r(!1), children: /* @__PURE__ */ c(co, { size: 21, strokeWidth: 1.4 }) })
        ] }),
        /* @__PURE__ */ C("div", { className: "fit-product", children: [
          /* @__PURE__ */ c("span", { children: "Made for your kind of movement." }),
          /* @__PURE__ */ c("p", { children: a })
        ] }),
        /* @__PURE__ */ C("div", { className: "fit-nav", role: "group", "aria-label": "Size guide view", children: [
          /* @__PURE__ */ c("button", { type: "button", "aria-pressed": g === "finder", onClick: () => L("finder"), children: "Find your fit" }),
          /* @__PURE__ */ c("button", { type: "button", "aria-pressed": g === "chart", onClick: () => L("chart"), children: "Size chart" })
        ] }),
        /* @__PURE__ */ C("div", { className: "fit-body", children: [
          /* @__PURE__ */ C("div", { className: "fit-toolbar", children: [
            /* @__PURE__ */ c("span", { children: g === "chart" ? "GARMENT MEASUREMENTS" : `0${d + 1} / 03` }),
            /* @__PURE__ */ c("div", { className: "fit-units", role: "group", "aria-label": "Measurement units", children: ["cm", "in"].map((h) => /* @__PURE__ */ c("button", { type: "button", "aria-pressed": S === h, onClick: () => ef(h), children: h }, h)) })
          ] }),
          g === "chart" ? /* @__PURE__ */ C(re.Fragment, { children: [
            /* @__PURE__ */ c("h2", { id: `${o}-title`, ref: f, tabIndex: -1, children: "The details of a good fit." }),
            /* @__PURE__ */ C("p", { className: "fit-intro", children: [
              "Measured flat, in ",
              S === "cm" ? "centimetres" : "inches",
              ". These are garment dimensions, not body measurements."
            ] }),
            /* @__PURE__ */ c("div", { className: "fit-table-wrap", tabIndex: 0, role: "region", "aria-label": "Garment size chart, scroll horizontally for all measurements", children: /* @__PURE__ */ C("table", { className: "fit-table", children: [
              /* @__PURE__ */ C("caption", { className: "fit-sr-only", children: [
                a,
                " \u2014 garment measurements in ",
                S === "cm" ? "centimetres" : "inches"
              ] }),
              /* @__PURE__ */ c("thead", { children: /* @__PURE__ */ C("tr", { children: [
                /* @__PURE__ */ c("th", { scope: "col", children: "Size" }),
                Object.keys(u.measurements).map((h) => /* @__PURE__ */ C("th", { scope: "col", children: [
                  h,
                  /* @__PURE__ */ c("small", { children: S })
                ] }, h))
              ] }) }),
              /* @__PURE__ */ c("tbody", { children: u.sizes.map((h, k) => /* @__PURE__ */ C("tr", { className: h === ga ? "is-match" : void 0, children: [
                /* @__PURE__ */ C("th", { scope: "row", children: [
                  h,
                  h === ga && /* @__PURE__ */ c("span", { className: "fit-sr-only", children: " \u2014 your closest match" })
                ] }),
                Object.entries(u.measurements).map(([H, E]) => /* @__PURE__ */ c("td", { children: Ma(E[k]) }, H))
              ] }, h)) })
            ] }) }),
            /* @__PURE__ */ c("p", { className: "fit-note", children: "Measurements may vary by 1\u20133 cm (0.4\u20131.2 in). Size labels are specific to this style; the chart does not indicate stock availability." }),
            /* @__PURE__ */ C("details", { className: "fit-measuring", open: !0, children: [
              /* @__PURE__ */ c("summary", { children: "How to measure" }),
              /* @__PURE__ */ c(Nh, { shape: u.shape }),
              /* @__PURE__ */ c("p", { className: "fit-note", children: "Lay a similar garment flat, smooth it gently and measure without stretching. Widths are edge to edge, not around the body." }),
              /* @__PURE__ */ c("ol", { children: u.compare.map((h, k) => /* @__PURE__ */ C("li", { children: [
                /* @__PURE__ */ c("span", { children: String.fromCharCode(65 + k) }),
                /* @__PURE__ */ C("div", { children: [
                  /* @__PURE__ */ c("strong", { children: h }),
                  /* @__PURE__ */ c("p", { children: mo(h) })
                ] })
              ] }, h)) })
            ] }),
            /* @__PURE__ */ c("button", { type: "button", className: "fit-primary", onClick: () => {
              m(0), L("finder");
            }, children: "Find my closest size " })
          ] }) : d === 0 ? /* @__PURE__ */ C("form", { onSubmit: (h) => {
            if (h.preventDefault(), u.compare.some((k) => !Number.isFinite(I[k]) || I[k] <= 0 || I[k] > 300)) {
              D("Enter each measurement to continue.");
              return;
            }
            D(""), m(1);
          }, children: [
            /* @__PURE__ */ c("h2", { id: `${o}-title`, ref: f, tabIndex: -1, children: "Start with a favourite." }),
            /* @__PURE__ */ C("p", { className: "fit-intro", children: [
              "Take a ",
              u.shape === "bottom" ? "pair with a similar cut and stretch" : "top with a similar cut and stretch",
              " that fits you well. Lay it flat and measure without stretching."
            ] }),
            /* @__PURE__ */ C("div", { className: "fit-measure-visual", children: [
              /* @__PURE__ */ c(Nh, { shape: u.shape }),
              /* @__PURE__ */ C("span", { children: [
                "Measure the garment.",
                /* @__PURE__ */ c("br", {}),
                "Keep the tape flat."
              ] })
            ] }),
            /* @__PURE__ */ c("div", { className: "fit-fields", children: u.compare.map((h, k) => /* @__PURE__ */ C("label", { htmlFor: `${o}-${h}`, children: [
              /* @__PURE__ */ C("span", { children: [
                /* @__PURE__ */ c("b", { children: String.fromCharCode(65 + k) }),
                h
              ] }),
              /* @__PURE__ */ C("div", { className: "fit-input", children: [
                /* @__PURE__ */ c("input", { id: `${o}-${h}`, type: "number", inputMode: "decimal", min: "0.1", max: S === "cm" ? 300 : 118.1, step: "any", required: !0, "aria-describedby": `${o}-${h}-help`, value: n[h] ?? "", onChange: (H) => {
                  let E = H.target.value;
                  x((te) => ({ ...te, [h]: E })), p((te) => ({ ...te, [h]: E === "" ? void 0 : Hh(Number(E), S) }));
                } }),
                /* @__PURE__ */ c("span", { children: S })
              ] }),
              /* @__PURE__ */ c("small", { id: `${o}-${h}-help`, children: mo(h) })
            ] }, h)) }),
            M && /* @__PURE__ */ c("p", { className: "fit-error", role: "alert", children: M }),
            /* @__PURE__ */ c("button", { className: "fit-primary", type: "submit", children: "Next: your fit " }),
            /* @__PURE__ */ c("p", { className: "fit-note fit-private", children: "Your measurements stay in this browser." })
          ] }) : d === 1 ? /* @__PURE__ */ C(re.Fragment, { children: [
            /* @__PURE__ */ c("h2", { id: `${o}-title`, ref: f, tabIndex: -1, children: "How do you like it?" }),
            /* @__PURE__ */ c("p", { className: "fit-intro", children: "Compared with the garment you just measured." }),
            /* @__PURE__ */ c("div", { className: "fit-choices", role: "group", "aria-label": "Preferred fit", children: ["closer", "same", "roomier"].map((h) => /* @__PURE__ */ C("button", { type: "button", "aria-pressed": y === h, onClick: () => A(h), children: [
              /* @__PURE__ */ c("span", { className: `fit-outline fit-outline-${h}`, "aria-hidden": "true" }),
              /* @__PURE__ */ C("span", { children: [
                /* @__PURE__ */ c("strong", { children: zh[h] }),
                /* @__PURE__ */ c("small", { children: h === "same" ? "The nearest measurements to your favourite." : h === "closer" ? "One size below the closest match." : "One size above the closest match." })
              ] }),
              /* @__PURE__ */ c("span", { className: "fit-radio", children: y === h && /* @__PURE__ */ c(Jl, { size: 12 }) })
            ] }, h)) }),
            /* @__PURE__ */ C("label", { className: "fit-remember", children: [
              /* @__PURE__ */ c("input", { type: "checkbox", checked: T, onChange: (h) => {
                if (v(h.target.checked), !h.target.checked)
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
          ] }) : /* @__PURE__ */ C(re.Fragment, { children: [
            /* @__PURE__ */ c("h2", { id: `${o}-title`, ref: f, tabIndex: -1, children: Q ? "Your closest match." : "Let\u2019s check the chart." }),
            Q ? /* @__PURE__ */ C(re.Fragment, { children: [
              /* @__PURE__ */ C("div", { className: "fit-result", children: [
                /* @__PURE__ */ c("span", { children: "SIZE" }),
                /* @__PURE__ */ c("strong", { children: Q.size }),
                /* @__PURE__ */ c("p", { children: zh[y] })
              ] }),
              /* @__PURE__ */ c("p", { className: "fit-intro", children: Q.between ? "Your measurements sit between two sizes. Compare the neighbouring row before choosing." : y === "same" ? "This is the closest match to the garment you measured." : `Your closest measurement match is ${Q.baseline}. We\u2019ve moved one size ${y === "closer" ? "down" : "up"} for your preferred fit.` }),
              /* @__PURE__ */ C("dl", { className: "fit-comparison", children: [
                /* @__PURE__ */ C("div", { children: [
                  /* @__PURE__ */ c("dt", { children: "Measurement" }),
                  /* @__PURE__ */ C("dd", { children: [
                    "Your garment / Size ",
                    Q.size
                  ] })
                ] }),
                u.compare.map((h) => /* @__PURE__ */ C("div", { children: [
                  /* @__PURE__ */ c("dt", { children: h }),
                  /* @__PURE__ */ C("dd", { children: [
                    Ma(I[h]),
                    " / ",
                    Ma(u.measurements[h][Q.index]),
                    " ",
                    S
                  ] })
                ] }, h))
              ] }),
              /* @__PURE__ */ c("p", { className: "fit-note", children: "A garment comparison, not a guarantee of fit. Fabric, stretch and cut can change how it feels. Allow for the 1\u20133 cm manufacturing variation." }),
              Dt ? /* @__PURE__ */ C("button", { type: "button", className: "fit-primary", onClick: () => {
                l(Q.size), r(!1);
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
  function Gh({ options: e, styleId: a, productName: t }) {
    let [l, u] = (0, Fh.useState)(""), o = e.find((s) => s.href === l);
    return /* @__PURE__ */ C(re.Fragment, { children: [
      /* @__PURE__ */ c(Ph, { styleId: a, productName: t, availableSizes: e.map((s) => s.size), onSelect: (s) => {
        let f = e.find((i) => i.size.toUpperCase() === s.toUpperCase());
        f && u(f.href);
      } }),
      e.length ? /* @__PURE__ */ C("div", { className: "launch-purchase", children: [
        /* @__PURE__ */ C("label", { children: [
          "Size",
          /* @__PURE__ */ C("select", { value: o?.href ?? "", onChange: (s) => u(s.target.value), children: [
            /* @__PURE__ */ c("option", { value: "", children: "Select a size" }),
            e.map((s) => /* @__PURE__ */ c("option", { value: s.href, children: s.size }, s.href))
          ] })
        ] }),
        o ? /* @__PURE__ */ c("a", { className: "buy-link", href: o.href, children: "Buy now" }) : /* @__PURE__ */ c("button", { disabled: !0, children: "Buy now" })
      ] }) : /* @__PURE__ */ c("p", { className: "launch-status", children: "Coming soon" })
    ] });
  }

  // src/components/storefront/ClothingRail.tsx
  var Za = Se(me());
  var ld = 0;
  function _h({ children: e, title: a, summary: t, count: l }) {
    let u = (0, Za.useRef)(null), o = (0, Za.useRef)(null), [s, f] = (0, Za.useState)({ first: 1, last: 1, start: !0, end: !1 });
    (0, Za.useLayoutEffect)(() => {
      let r = u.current;
      r && ld && (r.scrollLeft = ld);
    }, []), (0, Za.useEffect)(() => {
      let r = u.current;
      if (!r) return;
      let g = 0, L = () => {
        cancelAnimationFrame(g), g = requestAnimationFrame(() => {
          let m = r.getBoundingClientRect(), w = Array.from(r.children).map((n, x) => ({ rect: n.getBoundingClientRect(), index: x })).filter(({ rect: n }) => n.left >= m.left - 2 && n.right <= m.right + 2), I = r.scrollWidth - r.clientWidth, p = {
            first: (w[0]?.index ?? 0) + 1,
            last: (w.at(-1)?.index ?? 0) + 1,
            start: r.scrollLeft <= 2,
            end: r.scrollLeft >= I - 2
          };
          o.current?.style.setProperty("--rail-progress", String(I > 0 ? r.scrollLeft / I : 1)), o.current?.style.setProperty("--rail-window", String(Math.min(1, r.clientWidth / r.scrollWidth))), ld = r.scrollLeft, f((n) => n.first === p.first && n.last === p.last && n.start === p.start && n.end === p.end ? n : p);
        });
      };
      L(), r.addEventListener("scroll", L, { passive: !0 });
      let d = new ResizeObserver(L);
      return d.observe(r), () => {
        cancelAnimationFrame(g), r.removeEventListener("scroll", L), d.disconnect();
      };
    }, []);
    function i(r) {
      let g = u.current;
      if (!g) return;
      let L = Array.from(g.children), d = parseFloat(getComputedStyle(g).paddingLeft) || 0, m = Math.max(1, s.last - s.first + 1), S = r > 0 ? Math.min(L.length - 1, s.last) : Math.max(0, s.first - 1 - m), w = L[S];
      w && g.scrollTo({ left: w.offsetLeft - d, behavior: At() });
    }
    return /* @__PURE__ */ C("section", { ref: o, className: "launch-rail", "aria-labelledby": "launch-rail-title", "data-start": s.start, "data-end": s.end, children: [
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
            s.start || i(-1);
          }, children: "Previous" }),
          /* @__PURE__ */ c("button", { className: "text-control", "aria-label": "Next products", "aria-disabled": s.end, onClick: () => {
            s.end || i(1);
          }, children: "Next" })
        ] })
      ] }),
      /* @__PURE__ */ c("div", { className: "launch-rail-track", ref: u, children: e }),
      /* @__PURE__ */ c("div", { className: "rail-progress", "aria-hidden": "true", children: /* @__PURE__ */ c("span", {}) })
    ] });
  }

  // src/components/storefront/HangerRail.tsx
  var Ja = Se(me());

  // src/components/storefront/StorePreferences.tsx
  var au = Se(me());
  var Xh = (0, au.createContext)(null);
  function Vh({ children: e }) {
    let a = (0, au.useState)({});
    return /* @__PURE__ */ c(Xh.Provider, { value: a, children: e });
  }
  function $s() {
    let e = (0, au.useContext)(Xh);
    if (!e) throw new Error("StorePreferences provider is missing");
    return e;
  }

  // src/components/storefront/GarmentRotation.tsx
  var ha = Se(me());
  function Wh({ clip: e, view: a, moving: t }) {
    let l = (0, ha.useRef)(null), u = (0, ha.useRef)(null), [o, s] = (0, ha.useState)(!1), [f, i] = (0, ha.useState)(!1), [r, g] = (0, ha.useState)(!1), [L, d] = (0, ha.useState)(!0);
    (0, ha.useEffect)(() => {
      let S = matchMedia("(prefers-reduced-motion: reduce)"), w = () => d(ja());
      w(), S.addEventListener("change", w);
      let I = new IntersectionObserver(([p]) => {
        s(p.isIntersecting);
      }, { rootMargin: "250px" });
      return l.current && I.observe(l.current), () => {
        S.removeEventListener("change", w), I.disconnect();
      };
    }, []), (0, ha.useEffect)(() => {
      let S = u.current;
      if (!S || !f || r || !o || L || !t) return;
      let w = S.currentTime, I = Math.min(e.times[a], Math.max(0, S.duration - 0.04)), p = 0, n = null, x = Math.max(350, Math.min(1100, Math.abs(I - w) * 400)), y = (A) => {
        if (document.hidden) {
          S.currentTime = I;
          return;
        }
        n ?? (n = A);
        let T = Math.min(1, (A - n) / x), v = 1 - Math.pow(1 - T, 3);
        (!S.seeking || T === 1) && (S.currentTime = w + (I - w) * v), T < 1 && (p = requestAnimationFrame(y));
      };
      return p = requestAnimationFrame(y), () => cancelAnimationFrame(p);
    }, [e, a, t, o, f, r, L]);
    let m = !L && t && !r;
    return /* @__PURE__ */ C("span", { className: "garment-rotation", ref: l, "data-ready": f && m, children: [
      /* @__PURE__ */ c("img", { className: "garment-rotation-poster", src: e.posters[a], alt: "", loading: "lazy", decoding: "async", draggable: !1 }),
      !r && /* @__PURE__ */ c(
        "video",
        {
          ref: u,
          src: o && m || f ? e.src : void 0,
          muted: !0,
          playsInline: !0,
          preload: "auto",
          "aria-hidden": "true",
          tabIndex: -1,
          onLoadedData: (S) => {
            let w = S.currentTarget;
            Math.abs(w.currentTime - e.times[a]) < 0.01 ? i(!0) : w.currentTime = e.times[a];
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
  var Kh = {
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
  function Lg() {
    return /* @__PURE__ */ C("svg", { className: "shoot-hanger", viewBox: "0 0 280 74", fill: "none", "aria-hidden": "true", children: [
      /* @__PURE__ */ c("path", { d: "M140 28V17c0-5 10-5 10-11 0-7-13-7-13 0", stroke: "currentColor", strokeWidth: "1.8" }),
      /* @__PURE__ */ c("path", { d: "m140 25-68 30c-5 3-3 7 2 7h132c5 0 7-4 2-7L140 25Z", fill: "#ab8c66", stroke: "#806748", strokeWidth: "1.4" }),
      /* @__PURE__ */ c("path", { d: "m86 54 54-24 54 24", stroke: "#d4bb99", strokeWidth: "2" })
    ] });
  }
  function Yh() {
    let [e, a] = $s(), t = e.homeHangerRail ?? 0, [l, u] = (0, Ja.useState)(!1), [o, s] = (0, Ja.useState)(!0), f = (0, Ja.useRef)(null), i = (0, Ja.useRef)([]), r = Qa.variants[t], g = (0, Ja.useRef)(t);
    (0, Ja.useLayoutEffect)(() => {
      let d = i.current[g.current], m = f.current;
      if (!d || !m) return;
      let S = d.getBoundingClientRect(), w = m.getBoundingClientRect();
      m.scrollLeft += S.left - w.left - (w.width - S.width) / 2;
    }, []);
    function L(d, m = !1, S = !0) {
      let w = (d + Qa.variants.length) % Qa.variants.length;
      a((n) => ({ ...n, homeHangerRail: w })), u(!1);
      let I = i.current[w], p = f.current;
      if (I && p) {
        let n = I.getBoundingClientRect(), x = p.getBoundingClientRect();
        S && p.scrollTo({ left: p.scrollLeft + n.left - x.left - (x.width - n.width) / 2, behavior: At() }), m && I.focus({ preventScroll: !0 });
      }
    }
    return /* @__PURE__ */ C("section", { className: "clothing-rail shoot-rail", "aria-labelledby": "hanger-rail-title", "data-moving": o, children: [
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
        Qa.variants.map((d, m) => {
          let S = t === m, w = Kh[d.sku], I = d.photos.filter((p) => p.label.startsWith("Product \xB7"));
          return /* @__PURE__ */ c(
            "button",
            {
              ref: (p) => {
                i.current[m] = p;
              },
              className: "shoot-rail-item",
              "data-video": !!w,
              "aria-label": `${Qa.name}, ${d.name}`,
              "aria-pressed": S,
              tabIndex: S ? 0 : -1,
              onClick: () => L(m),
              onPointerEnter: (p) => {
                p.pointerType === "mouse" && !S && L(m, !1, !1);
              },
              onKeyDown: (p) => {
                ["ArrowLeft", "ArrowRight", "Home", "End"].includes(p.key) && (p.preventDefault(), L(p.key === "Home" ? 0 : p.key === "End" ? Qa.variants.length - 1 : m + (p.key === "ArrowRight" ? 1 : -1), !0));
              },
              style: { "--hanger-angle": `${S ? l ? 180 : 0 : 38}deg`, "--sway-delay": `${m * -0.9}s` },
              children: w ? /* @__PURE__ */ c(Wh, { clip: w, view: S ? l ? "back" : "front" : "side", moving: o }) : /* @__PURE__ */ c("span", { className: "shoot-rail-sway", children: /* @__PURE__ */ C("span", { className: "shoot-rail-turn", children: [
                /* @__PURE__ */ c(Lg, {}),
                I.map((p, n) => /* @__PURE__ */ c("span", { className: `shoot-rail-face${n ? " shoot-rail-back" : ""}`, children: /* @__PURE__ */ c("img", { src: p.src, alt: "", loading: "lazy", decoding: "async", draggable: !1 }) }, p.src))
              ] }) })
            },
            d.sku
          );
        })
      ] }) }),
      /* @__PURE__ */ C("div", { className: "rail-caption", children: [
        /* @__PURE__ */ c("button", { className: "rail-text-control", "aria-label": "Previous hanger", onClick: () => L(t - 1), children: "Previous" }),
        /* @__PURE__ */ C("div", { className: "rail-description", children: [
          /* @__PURE__ */ C("p", { "aria-live": "polite", children: [
            Qa.name,
            /* @__PURE__ */ C("span", { children: [
              r.name,
              " \xB7 ",
              l ? "Back" : "Front"
            ] })
          ] }),
          /* @__PURE__ */ C("div", { className: "rail-actions", children: [
            /* @__PURE__ */ c("button", { onClick: () => u((d) => !d), "aria-pressed": l, children: l ? "Show front" : "Show back" }),
            /* @__PURE__ */ c(X, { href: `/product/men/${Qa.id}`, onClick: () => a((d) => ({ ...d, [Qa.id]: t })), children: "View product" })
          ] })
        ] }),
        /* @__PURE__ */ c("button", { className: "rail-text-control", "aria-label": "Next hanger", onClick: () => L(t + 1), children: "Next" })
      ] }),
      /* @__PURE__ */ c("button", { className: "rail-motion", "aria-label": o ? "Pause hanger movement" : "Resume hanger movement", "aria-pressed": !o, onClick: () => s((d) => !d), children: o ? "\u2161" : "\u25B7" })
    ] });
  }

  // src/components/storefront/HeroIntro.tsx
  var De = Se(me());
  var jh = "wo1-studio-hero-v1", gg = "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4", Zh = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", Qh = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112";
  function Jh() {
    let e = (0, De.useRef)(null), a = (0, De.useRef)(null), [t, l] = (0, De.useState)(!1), [u, o] = (0, De.useState)(!1), [s, f] = (0, De.useState)(!1), [i, r] = (0, De.useState)(!1), [g, L] = (0, De.useState)(!1), [d, m] = (0, De.useState)(!0), [S, w] = (0, De.useState)(!1), [I, p] = (0, De.useState)(!1), [n, x] = (0, De.useState)(!0), [y, A] = (0, De.useState)(!1);
    (0, De.useEffect)(() => {
      let v = matchMedia("(prefers-reduced-motion: reduce)"), M = !1;
      try {
        M = sessionStorage.getItem(jh) === "seen";
      } catch {
      }
      new URLSearchParams(location.search).get("intro") === "replay" && (M = !1), f(M), o(!M);
      let D = () => l(!ja()), R = () => x(!document.hidden), Q = () => A(!document.documentElement.hasAttribute("data-arrival"));
      D(), R(), Q();
      let na = new Image();
      na.src = Qh, v.addEventListener("change", D), document.addEventListener("visibilitychange", R);
      let ga = new MutationObserver(Q);
      ga.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-arrival"] });
      let Dt = new IntersectionObserver(([Ma]) => p(Ma.isIntersecting), { threshold: 0.15 });
      return e.current && Dt.observe(e.current), () => {
        v.removeEventListener("change", D), document.removeEventListener("visibilitychange", R), ga.disconnect(), Dt.disconnect();
      };
    }, []), (0, De.useEffect)(() => {
      let v = a.current;
      if (!(!v || !g)) {
        if (t && d && I && n && y) {
          let M = !1;
          return v.play().catch(() => {
            M || m(!1);
          }), () => {
            M = !0, v.pause();
          };
        }
        v.pause();
      }
    }, [t, d, I, n, y, g]);
    function T() {
      f(!1), r(!1), L(!1), o(!0), m(!0);
    }
    return /* @__PURE__ */ C("div", { className: "hero-intro", ref: e, children: [
      /* @__PURE__ */ c("img", { className: "hero-intro-still", src: s ? Qh : Zh, alt: "", "aria-hidden": "true", fetchPriority: "high" }),
      u && t && !i && /* @__PURE__ */ c(
        "video",
        {
          ref: a,
          className: "hero-intro-video",
          src: gg,
          muted: !0,
          playsInline: !0,
          preload: "auto",
          poster: Zh,
          "aria-hidden": "true",
          tabIndex: -1,
          onCanPlay: () => L(!0),
          onPlaying: () => {
            w(!0);
            try {
              sessionStorage.setItem(jh, "seen");
            } catch {
            }
          },
          onPause: () => w(!1),
          onEnded: () => {
            w(!1), m(!1), f(!0), o(!1), L(!1);
          },
          onError: () => {
            r(!0), o(!1), w(!1);
          }
        }
      ),
      t && !i && y && /* @__PURE__ */ c(
        "button",
        {
          className: "hero-intro-control",
          disabled: !g && !s,
          onClick: () => s ? T() : m((v) => !v),
          "aria-label": s ? "Replay studio introduction" : S ? "Pause studio introduction" : "Play studio introduction",
          children: s ? "Replay intro" : S ? "Pause intro" : g ? "Play intro" : "Intro loading"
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
  var La = (e) => ({ men: "Men", women: "Women", unisex: "Unisex" })[e] || e, e1 = (e, a) => `/product/${a}/${e.id}`, el = (e, a) => `/${e}${a ? "/" + encodeURIComponent(a) : ""}`;
  function po({ src: e, alt: a, eager: t = !1, className: l }) {
    return /* @__PURE__ */ c("img", { src: e, alt: a, className: l, loading: t ? "eager" : "lazy", decoding: "async" });
  }
  function a1({ children: e }) {
    return /* @__PURE__ */ C("nav", { className: "breadcrumb", "aria-label": "Breadcrumb", children: [
      /* @__PURE__ */ c(X, { href: "/", children: "Home" }),
      /* @__PURE__ */ c("span", { "aria-hidden": "true", children: "/" }),
      e
    ] });
  }
  function t1(e, a, t) {
    return `${e.name}, ${a.name}${t ? `, ${t}` : ""}`;
  }
  var l1 = null, u1 = Be.length, yg = Be.reduce((e, a) => e + a.variants.length, 0);
  function ud({ buyOptions: e = [] }) {
    let a = nh(), t = Zr(), l = yh(a, t), u = a.split("/").filter(Boolean).map((h) => {
      try {
        return decodeURIComponent(h);
      } catch {
        return h;
      }
    }), o = u[0] || "home", [s, f] = $s(), i = s.tankLogo === 1 ? "w04" : "w03", [r, g] = (0, ye.useState)(null), [L, d] = (0, ye.useState)(null), m = (0, ye.useCallback)(() => d(null), []), [S, w] = (0, ye.useState)(!1), [I, p] = (0, ye.useState)(null), [n, x] = (0, ye.useState)(!1);
    (0, ye.useEffect)(() => {
      let h = () => x(window.scrollY > 24);
      return h(), window.addEventListener("scroll", h, { passive: !0 }), () => window.removeEventListener("scroll", h);
    }, [a]);
    let y = (0, ye.useRef)(null), A = (0, ye.useRef)(null), T = (0, ye.useRef)(null), v = (0, ye.useRef)(null), M = (0, ye.useRef)(!1), D = (h) => o === "product" && h.id === u[2] && r?.path === a ? r.index : s[h.id] ?? 0, R = (h) => h.variants[D(h)], Q = (h, k) => {
      o === "product" ? g({ path: a, index: k }) : f((H) => ({ ...H, [h.id]: k })), p(null), w(!1);
    };
    (0, ye.useEffect)(() => {
      d(null), w(!1), g(null), p(null);
      let h = l1;
      if (l1 = a, h && h !== a) {
        let k = h.startsWith("/product/") ? Array.from(y.current?.querySelectorAll("a[href]") ?? []).filter((E) => E.getAttribute("data-store-route") === h) : [];
        (k.find((E) => E.closest("h2")) ?? k[0] ?? y.current)?.focus({ preventScroll: !0 });
      }
    }, [a]);
    let na = o === "product" ? Be.find((h) => h.id === u[2]) : void 0, ga = na ? R(na).sku : void 0;
    (0, ye.useEffect)(() => {
      if (!na) return;
      let h = na.variants.find((E) => E.sku === ga), k = [h && _r(h), ...na.variants.filter((E) => E !== h).map((E) => E.image)].flatMap((E) => typeof E == "string" ? [E] : []), H = window.setTimeout(() => k.forEach((E) => {
        let te = new Image();
        te.decoding = "async", te.src = E;
      }), 250);
      return () => clearTimeout(H);
    }, [na, ga]), (0, ye.useEffect)(() => {
      let h = (H) => {
        A.current?.contains(H.target) || d(null);
      }, k = (H) => {
        H.key === "Escape" && (d(null), w(!1), A.current?.contains(document.activeElement) && (M.current = !0, v.current?.focus(), M.current = !1));
      };
      return document.addEventListener("pointerdown", h), document.addEventListener("focusin", h), document.addEventListener("keydown", k), new URLSearchParams(location.search).get("motion") === "reduce" && document.documentElement.classList.add("reduced"), () => {
        document.removeEventListener("pointerdown", h), document.removeEventListener("focusin", h), document.removeEventListener("keydown", k), document.documentElement.classList.remove("reduced");
      };
    }, []);
    function Dt(h) {
      return /* @__PURE__ */ c("div", { className: "swatches", role: "group", "aria-label": `${h.name} colours`, children: h.variants.map((k, H) => /* @__PURE__ */ c("button", { className: "swatch", "aria-label": k.name, title: k.name, "aria-pressed": D(h) === H, style: { "--colour": k.hex }, onClick: () => Q(h, H), children: /* @__PURE__ */ c("i", {}) }, k.name)) });
    }
    function Ma(h, k) {
      let H = h.styleId === "w03", E = H ? Be.find((q) => q.styleId === i) : h, te = R(E), Oe = _r(te);
      return /* @__PURE__ */ C("article", { className: "product-card", children: [
        /* @__PURE__ */ C(X, { className: `picture${Oe ? " has-back" : ""}`, href: e1(E, k), children: [
          /* @__PURE__ */ c(po, { src: te.image, alt: t1(E, te, Oe ? "front" : void 0) }),
          Oe && /* @__PURE__ */ c(po, { className: "card-back", src: Oe, alt: "" })
        ] }),
        /* @__PURE__ */ c("h2", { children: /* @__PURE__ */ c(X, { href: e1(E, k), children: H ? "Women\u2019s Cross-Back Tank" : E.name }) }),
        /* @__PURE__ */ c("p", { className: "card-price", children: Wr(E.price) }),
        /* @__PURE__ */ C("p", { className: "card-colour", children: [
          te.name,
          /* @__PURE__ */ c("span", { "aria-hidden": "true", children: " \xB7 " }),
          E.variants.length,
          " colours"
        ] }),
        H ? /* @__PURE__ */ c("div", { className: "treatment-options", role: "group", "aria-label": "Tank logo", children: ["w03", "w04"].map((q) => /* @__PURE__ */ c("button", { "aria-pressed": i === q, onClick: () => {
          let Rt = Be.find((tl) => tl.styleId === q);
          f((tl) => ({ ...tl, tankLogo: q === "w04" ? 1 : 0, [Rt.id]: Math.max(0, Rt.variants.findIndex((Lo) => Lo.name === te.name)) }));
        }, children: q === "w03" ? "WON OF ONE" : "WO1" }, q)) }) : E.treatment && /* @__PURE__ */ c("p", { className: "card-treatment", children: E.treatment.mark }),
        Dt(E)
      ] }, h.id);
    }
    function ef() {
      return /* @__PURE__ */ C(re.Fragment, { children: [
        /* @__PURE__ */ C("section", { id: "top", className: "hero", children: [
          /* @__PURE__ */ c(Jh, {}),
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
        /* @__PURE__ */ c(Yh, {}),
        /* @__PURE__ */ c(_h, { title: "Shop Collection 001", count: u1 - 1, summary: /* @__PURE__ */ C(re.Fragment, { children: [
          u1,
          " styles \xB7 ",
          yg,
          " colourways"
        ] }), children: Be.filter((h) => h.styleId !== "w04").map((h) => Ma(h, h.audience.toLowerCase())) }),
        /* @__PURE__ */ c("section", { className: "category-stories", "aria-label": "Shop by category", children: [["men-s-athletic-shorts-won-of-one", "Khaki"], ["women-s-cross-back-tank-won-of-one", "Black"]].map(([h, k]) => {
          let H = Be.find((Oe) => Oe.id === h);
          if (!H) return null;
          let E = el(H.audience.toLowerCase(), H.category), te = H.variants.find((Oe) => Oe.name === k) ?? H.variants[0];
          return /* @__PURE__ */ C("article", { className: "category-story", children: [
            /* @__PURE__ */ c(X, { className: "story-image", href: E, tabIndex: -1, "aria-hidden": "true", children: /* @__PURE__ */ c(po, { src: te.image, alt: "" }) }),
            /* @__PURE__ */ C("div", { className: "story-caption", children: [
              /* @__PURE__ */ c("h2", { children: H.category }),
              /* @__PURE__ */ C(X, { href: E, children: [
                "Shop ",
                H.audience.toLowerCase(),
                "\u2019s ",
                H.category.toLowerCase()
              ] })
            ] })
          ] }, H.id);
        }) })
      ] });
    }
    function mo({ dept: h, category: k }) {
      let H = Ks(h), E = Vr(h).filter((q) => !k || q.category === k), te = E.filter((q) => q.audience !== "Unisex"), Oe = E.filter((q) => q.audience === "Unisex");
      return /* @__PURE__ */ C("section", { className: "collection", children: [
        /* @__PURE__ */ c(a1, { children: k ? /* @__PURE__ */ C(re.Fragment, { children: [
          /* @__PURE__ */ c(X, { href: `/${h}`, children: La(h) }),
          /* @__PURE__ */ c("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ c("span", { "aria-current": "page", children: k })
        ] }) : /* @__PURE__ */ c("span", { "aria-current": "page", children: La(h) }) }),
        /* @__PURE__ */ C("div", { className: "collection-heading", children: [
          /* @__PURE__ */ c("h1", { children: k || La(h) }),
          /* @__PURE__ */ c("p", { children: k === "Tanks" ? "1 style \xB7 2 logo options" : te.length && Oe.length ? `${te.length} styles \xB7 ${Oe.length} unisex` : `${E.length} ${E.length === 1 ? "style" : "styles"}` })
        ] }),
        /* @__PURE__ */ C("nav", { className: "categories", "aria-label": `${La(h)} categories`, children: [
          /* @__PURE__ */ C(X, { href: `/${h}`, "aria-current": k ? void 0 : "page", children: [
            "All ",
            h
          ] }),
          H.map((q) => /* @__PURE__ */ c(X, { href: el(h, q), "aria-current": q === k ? "page" : void 0, children: q }, q))
        ] }),
        /* @__PURE__ */ c("label", { className: "mobile-filter", children: /* @__PURE__ */ C("select", { "aria-label": `${La(h)} category`, value: el(h, k), onChange: (q) => {
          t.push(q.target.value, { scroll: !1 });
        }, children: [
          /* @__PURE__ */ C("option", { value: `/${h}`, children: [
            "All ",
            h
          ] }),
          H.map((q) => /* @__PURE__ */ c("option", { value: el(h, q), children: q }, q))
        ] }) }),
        te.length > 0 && /* @__PURE__ */ c("div", { className: "products", children: te.filter((q) => q.styleId !== "w04").map((q) => Ma(q, h)) }),
        Oe.length > 0 && /* @__PURE__ */ C("section", { className: `boxy-collection${te.length ? " has-preceding-styles" : ""}`, "aria-labelledby": "boxy-collection-title", children: [
          /* @__PURE__ */ C("div", { className: "boxy-collection-heading", children: [
            /* @__PURE__ */ C("div", { children: [
              /* @__PURE__ */ c("p", { className: "hero-eyebrow", children: "Unisex" }),
              /* @__PURE__ */ c("h2", { id: "boxy-collection-title", children: "Boxy tees" })
            ] }),
            /* @__PURE__ */ c("p", { children: "Two styles. Made for everyone." })
          ] }),
          /* @__PURE__ */ c("div", { className: "products boxy-products", children: Oe.map((q) => Ma(q, h)) })
        ] })
      ] });
    }
    function ho({ p: h, dept: k }) {
      let H = `/${k}`, E = el(k, h.category), te = hh(a, H), Oe = te === "/" ? "Home" : decodeURIComponent(te.split("/").filter(Boolean).map(La).join(" / ")), q = R(h), Rt = q.photos, tl = I?.sku === q.sku ? I.index : 0, Lo = Rt[tl] ?? Rt[0], sd = Lo.src;
      return /* @__PURE__ */ C("section", { className: "product-page", children: [
        /* @__PURE__ */ C(a1, { children: [
          /* @__PURE__ */ c(X, { href: H, children: La(k) }),
          /* @__PURE__ */ c("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ c(X, { href: E, children: h.category })
        ] }),
        /* @__PURE__ */ C("div", { className: `product-layout${S ? " is-enlarged" : ""}`, children: [
          /* @__PURE__ */ C("div", { className: "product-title", children: [
            /* @__PURE__ */ c(X, { className: "product-back", href: te, children: Oe }),
            /* @__PURE__ */ c("h1", { children: h.name }),
            h.treatment && /* @__PURE__ */ c("p", { className: "product-treatment", children: h.treatment.detail })
          ] }),
          /* @__PURE__ */ C("div", { className: "gallery-stage", children: [
            /* @__PURE__ */ c("button", { className: `gallery${S ? " enlarged" : ""}`, onClick: () => w(!S), "aria-label": `${S ? "Reduce" : "Enlarge"} ${h.name}`, "aria-pressed": S, children: /* @__PURE__ */ c(po, { src: sd, alt: t1(h, q, Lo.label), eager: !0 }, sd) }),
            Rt.length > 1 && /* @__PURE__ */ c("div", { className: "gallery-thumbs", role: "group", "aria-label": `${q.name} views`, children: Rt.map((tu, fd) => /* @__PURE__ */ C("button", { "aria-pressed": fd === tl, onClick: () => {
              p({ sku: q.sku, index: fd }), w(!1);
            }, children: [
              /* @__PURE__ */ c("span", { className: "thumb-frame", children: /* @__PURE__ */ c("img", { src: tu.src, alt: "", decoding: "async" }) }),
              /* @__PURE__ */ c("span", { children: tu.label })
            ] }, tu.src)) })
          ] }),
          /* @__PURE__ */ C("div", { className: "product-info", children: [
            /* @__PURE__ */ c("p", { className: "detail-price", children: Wr(h.price) }),
            /* @__PURE__ */ C("p", { className: "chosen", children: [
              /* @__PURE__ */ c("span", { children: "Colour" }),
              " ",
              q.name
            ] }),
            Dt(h),
            /* @__PURE__ */ c(Gh, { styleId: h.styleId, productName: h.name, options: e.filter((tu) => tu.colour.toLowerCase() === q.name.toLowerCase()) }, q.sku),
            /* @__PURE__ */ c("div", { className: "product-controls", children: /* @__PURE__ */ c("button", { onClick: () => w(!S), children: S ? "Reduce image" : "Enlarge image" }) }),
            /* @__PURE__ */ C(X, { className: "category-link", href: E, children: [
              "All ",
              h.category.toLowerCase()
            ] })
          ] })
        ] })
      ] });
    }
    let al;
    if (Xr(o)) al = mo({ dept: o, category: u[1] });
    else if (o === "product") {
      let h = Be.find((k) => k.id === u[2]);
      h && (al = ho({ p: h, dept: u[1] }));
    } else o === "home" && (al = ef());
    return /* @__PURE__ */ C(re.Fragment, { children: [
      /* @__PURE__ */ c("a", { className: "skip", href: "#main", children: "Skip to content" }),
      o !== "home" && /* @__PURE__ */ c("div", { className: "strip" }),
      /* @__PURE__ */ C("div", { ref: A, onClickCapture: l, className: `site-navigation${o === "home" ? " home-navigation" : ""}${n ? " is-scrolled" : ""}`, onPointerLeave: () => {
        window.innerWidth > 650 && d(null);
      }, children: [
        /* @__PURE__ */ C("header", { className: "header", children: [
          /* @__PURE__ */ c("svg", { width: "0", height: "0", "aria-hidden": "true", style: { position: "absolute" }, children: /* @__PURE__ */ c("defs", { children: /* @__PURE__ */ C("filter", { id: "header-white-mark", colorInterpolationFilters: "sRGB", children: [
            /* @__PURE__ */ c("feColorMatrix", { type: "matrix", values: "0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.2126 -0.7152 -0.0722 0 1" }),
            /* @__PURE__ */ c("feComposite", { in2: "SourceGraphic", operator: "in" })
          ] }) }) }),
          /* @__PURE__ */ c("button", { className: "menu-button", "aria-expanded": L === "all", "aria-haspopup": "dialog", onClick: (h) => {
            v.current = h.currentTarget, d(L ? null : "all");
          }, children: "Menu" }),
          /* @__PURE__ */ c("nav", { className: "main-nav", "aria-label": "Shop", children: uo.filter((h) => h !== "unisex").map((h) => /* @__PURE__ */ c(X, { href: `/${h}`, "aria-expanded": L === h, "aria-controls": "menu", onPointerEnter: (k) => {
            k.pointerType === "mouse" && (v.current = k.currentTarget, d(h));
          }, onFocus: (k) => {
            !M.current && window.innerWidth > 650 && (v.current = k.currentTarget, d(h));
          }, onKeyDown: (k) => {
            k.key === "ArrowDown" && (k.preventDefault(), v.current = k.currentTarget, d(h), requestAnimationFrame(() => T.current?.querySelector("a")?.focus()));
          }, onClick: () => d(null), children: La(h) }, h)) }),
          /* @__PURE__ */ c(X, { className: "brand", href: "/#top", "aria-label": "WON OF ONE home", onPointerEnter: () => d(null), onClick: (h) => {
            h.defaultPrevented || h.metaKey || h.ctrlKey || h.shiftKey || h.altKey || (d(null), o === "home" ? (h.preventDefault(), window.scrollTo({ top: 0, behavior: At() })) : (h.preventDefault(), gh(() => t.push("/#top", { scroll: !1 }))));
          }, children: /* @__PURE__ */ c(po, { src: $h.logo, alt: "WON OF ONE", eager: !0 }) }),
          /* @__PURE__ */ c("nav", { className: "edition-nav", onPointerEnter: () => d(null), children: /* @__PURE__ */ c(X, { href: "/unisex", children: "Unisex" }) })
        ] }),
        /* @__PURE__ */ c("div", { ref: T, id: "menu", className: "menu", hidden: !L || L === "all", onClick: () => d(null), children: (L === "all" ? uo : L ? [L] : []).map((h) => /* @__PURE__ */ C("nav", { "aria-label": `${La(h)} categories`, children: [
          L === "all" && /* @__PURE__ */ c("strong", { children: /* @__PURE__ */ c(X, { href: `/${h}`, children: La(h) }) }),
          /* @__PURE__ */ C(X, { href: `/${h}`, children: [
            "Shop all ",
            h
          ] }),
          Ks(h).map((k) => /* @__PURE__ */ c(X, { href: el(h, k), children: k }, k))
        ] }, h)) }),
        /* @__PURE__ */ c(Sh, { open: L === "all", close: m, groups: uo.map((h) => ({ label: La(h), href: `/${h}`, links: Ks(h).map((k) => ({ label: k, href: el(h, k) })) })) })
      ] }),
      /* @__PURE__ */ c("main", { id: "main", ref: y, tabIndex: -1, onClickCapture: l, children: al }),
      o === "home" && /* @__PURE__ */ c(Uh, {}),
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
  var od = document.getElementById("wo1-storefront");
  function Sg() {
    let [e, a] = (0, Bt.useState)(od?.dataset.path || "/"), [t, l] = (0, Bt.useState)({ path: "", options: [] }), u = (0, Bt.useMemo)(() => ({ push(o, s) {
      let f = new URL(Kr(o), location.origin);
      history.pushState(null, "", f);
      let i = Yr(f);
      a(i), s?.scroll !== !1 && window.scrollTo({ top: 0, behavior: "instant" }), f.hash && requestAnimationFrame(() => document.getElementById(f.hash.slice(1))?.scrollIntoView());
    } }), []);
    return (0, Bt.useEffect)(() => {
      let o = () => a(Yr(new URL(location.href)));
      return o(), window.addEventListener("popstate", o), () => window.removeEventListener("popstate", o);
    }, []), (0, Bt.useEffect)(() => {
      let o = Be.find((f) => f.id === e.split("/")[3]);
      if (document.title = o ? `${o.name} | WON OF ONE` : `${e === "/" ? "WON OF ONE" : e.split("/")[1].replace(/^./, (f) => f.toUpperCase()) + " | WON OF ONE"}`, !o) return;
      let s = new AbortController();
      return fetch(`/products/${encodeURIComponent(o.id)}.js`, { signal: s.signal, headers: { Accept: "application/json" } }).then(async (f) => {
        if (!f.ok) return [];
        let i = await f.json(), r = i.options.map((d) => typeof d == "string" ? d : d.name), g = r.findIndex((d) => /^(color|colour)$/i.test(d)), L = r.findIndex((d) => /^size$/i.test(d));
        return g < 0 || L < 0 || window.Shopify?.currency?.active !== "CAD" ? [] : i.variants.filter((d) => d.available && d.price === o.price).map((d) => ({ colour: d.options[g], size: d.options[L], href: `/cart/${d.id}:1` }));
      }).then((f) => l({ path: e, options: f })).catch((f) => {
        f.name !== "AbortError" && l({ path: e, options: [] });
      }), () => s.abort();
    }, [e]), /* @__PURE__ */ c(dh, { path: e, router: u, children: /* @__PURE__ */ c(Vh, { children: /* @__PURE__ */ c(ud, { buyOptions: t.path === e ? t.options : [] }) }) });
  }
  od && (0, o1.hydrateRoot)(od, /* @__PURE__ */ c(Sg, {}));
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
