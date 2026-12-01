"use strict";
(() => {
  var p1 = Object.create;
  var mn = Object.defineProperty;
  var m1 = Object.getOwnPropertyDescriptor;
  var h1 = Object.getOwnPropertyNames;
  var g1 = Object.getPrototypeOf, L1 = Object.prototype.hasOwnProperty;
  var ka = (e, a) => () => {
    try {
      return a || e((a = { exports: {} }).exports, a), a.exports;
    } catch (t) {
      throw a = 0, t;
    }
  };
  var y1 = (e, a, t, l) => {
    if (a && typeof a == "object" || typeof a == "function")
      for (let o of h1(a))
        !L1.call(e, o) && o !== t && mn(e, o, { get: () => a[o], enumerable: !(l = m1(a, o)) || l.enumerable });
    return e;
  };
  var de = (e, a, t) => (t = e != null ? p1(g1(e)) : {}, y1(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    a || !e || !e.__esModule ? mn(t, "default", { value: e, enumerable: !0 }) : t,
    e
  ));

  // node_modules/react/cjs/react.production.js
  var In = ka((E) => {
    "use strict";
    var df = /* @__PURE__ */ Symbol.for("react.transitional.element"), w1 = /* @__PURE__ */ Symbol.for("react.portal"), b1 = /* @__PURE__ */ Symbol.for("react.fragment"), x1 = /* @__PURE__ */ Symbol.for("react.strict_mode"), S1 = /* @__PURE__ */ Symbol.for("react.profiler"), C1 = /* @__PURE__ */ Symbol.for("react.consumer"), v1 = /* @__PURE__ */ Symbol.for("react.context"), I1 = /* @__PURE__ */ Symbol.for("react.forward_ref"), k1 = /* @__PURE__ */ Symbol.for("react.suspense"), A1 = /* @__PURE__ */ Symbol.for("react.memo"), wn = /* @__PURE__ */ Symbol.for("react.lazy"), M1 = /* @__PURE__ */ Symbol.for("react.activity"), hn = Symbol.iterator;
    function T1(e) {
      return e === null || typeof e != "object" ? null : (e = hn && e[hn] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var bn = {
      isMounted: function() {
        return !1;
      },
      enqueueForceUpdate: function() {
      },
      enqueueReplaceState: function() {
      },
      enqueueSetState: function() {
      }
    }, xn = Object.assign, Sn = {};
    function rl(e, a, t) {
      this.props = e, this.context = a, this.refs = Sn, this.updater = t || bn;
    }
    rl.prototype.isReactComponent = {};
    rl.prototype.setState = function(e, a) {
      if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, e, a, "setState");
    };
    rl.prototype.forceUpdate = function(e) {
      this.updater.enqueueForceUpdate(this, e, "forceUpdate");
    };
    function Cn() {
    }
    Cn.prototype = rl.prototype;
    function cf(e, a, t) {
      this.props = e, this.context = a, this.refs = Sn, this.updater = t || bn;
    }
    var pf = cf.prototype = new Cn();
    pf.constructor = cf;
    xn(pf, rl.prototype);
    pf.isPureReactComponent = !0;
    var gn = Array.isArray;
    function nf() {
    }
    var te = { H: null, A: null, T: null, S: null }, vn = Object.prototype.hasOwnProperty;
    function mf(e, a, t) {
      var l = t.ref;
      return {
        $$typeof: df,
        type: e,
        key: a,
        ref: l !== void 0 ? l : null,
        props: t
      };
    }
    function B1(e, a) {
      return mf(e.type, a, e.props);
    }
    function hf(e) {
      return typeof e == "object" && e !== null && e.$$typeof === df;
    }
    function D1(e) {
      var a = { "=": "=0", ":": "=2" };
      return "$" + e.replace(/[=:]/g, function(t) {
        return a[t];
      });
    }
    var Ln = /\/+/g;
    function rf(e, a) {
      return typeof e == "object" && e !== null && e.key != null ? D1("" + e.key) : a.toString(36);
    }
    function R1(e) {
      switch (e.status) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw e.reason;
        default:
          switch (typeof e.status == "string" ? e.then(nf, nf) : (e.status = "pending", e.then(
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
    function il(e, a, t, l, o) {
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
              case df:
              case w1:
                s = !0;
                break;
              case wn:
                return s = e._init, il(
                  s(e._payload),
                  a,
                  t,
                  l,
                  o
                );
            }
        }
      if (s)
        return o = o(e), s = l === "" ? "." + rf(e, 0) : l, gn(o) ? (t = "", s != null && (t = s.replace(Ln, "$&/") + "/"), il(o, a, t, "", function(r) {
          return r;
        })) : o != null && (hf(o) && (o = B1(
          o,
          t + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(
            Ln,
            "$&/"
          ) + "/") + s
        )), a.push(o)), 1;
      s = 0;
      var f = l === "" ? "." : l + ":";
      if (gn(e))
        for (var i = 0; i < e.length; i++)
          l = e[i], u = f + rf(l, i), s += il(
            l,
            a,
            t,
            u,
            o
          );
      else if (i = T1(e), typeof i == "function")
        for (e = i.call(e), i = 0; !(l = e.next()).done; )
          l = l.value, u = f + rf(l, i++), s += il(
            l,
            a,
            t,
            u,
            o
          );
      else if (u === "object") {
        if (typeof e.then == "function")
          return il(
            R1(e),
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
    function bu(e, a, t) {
      if (e == null) return e;
      var l = [], o = 0;
      return il(e, l, "", "", function(u) {
        return a.call(t, u, o++);
      }), l;
    }
    function O1(e) {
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
    var yn = typeof reportError == "function" ? reportError : function(e) {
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
    }, E1 = {
      map: bu,
      forEach: function(e, a, t) {
        bu(
          e,
          function() {
            a.apply(this, arguments);
          },
          t
        );
      },
      count: function(e) {
        var a = 0;
        return bu(e, function() {
          a++;
        }), a;
      },
      toArray: function(e) {
        return bu(e, function(a) {
          return a;
        }) || [];
      },
      only: function(e) {
        if (!hf(e))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return e;
      }
    };
    E.Activity = M1;
    E.Children = E1;
    E.Component = rl;
    E.Fragment = b1;
    E.Profiler = S1;
    E.PureComponent = cf;
    E.StrictMode = x1;
    E.Suspense = k1;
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
      var l = xn({}, e.props), o = e.key;
      if (a != null)
        for (u in a.key !== void 0 && (o = "" + a.key), a)
          !vn.call(a, u) || u === "key" || u === "__self" || u === "__source" || u === "ref" && a.ref === void 0 || (l[u] = a[u]);
      var u = arguments.length - 2;
      if (u === 1) l.children = t;
      else if (1 < u) {
        for (var s = Array(u), f = 0; f < u; f++)
          s[f] = arguments[f + 2];
        l.children = s;
      }
      return mf(e.type, o, l);
    };
    E.createContext = function(e) {
      return e = {
        $$typeof: v1,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null
      }, e.Provider = e, e.Consumer = {
        $$typeof: C1,
        _context: e
      }, e;
    };
    E.createElement = function(e, a, t) {
      var l, o = {}, u = null;
      if (a != null)
        for (l in a.key !== void 0 && (u = "" + a.key), a)
          vn.call(a, l) && l !== "key" && l !== "__self" && l !== "__source" && (o[l] = a[l]);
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
      return mf(e, u, o);
    };
    E.createRef = function() {
      return { current: null };
    };
    E.forwardRef = function(e) {
      return { $$typeof: I1, render: e };
    };
    E.isValidElement = hf;
    E.lazy = function(e) {
      return {
        $$typeof: wn,
        _payload: { _status: -1, _result: e },
        _init: O1
      };
    };
    E.memo = function(e, a) {
      return {
        $$typeof: A1,
        type: e,
        compare: a === void 0 ? null : a
      };
    };
    E.startTransition = function(e) {
      var a = te.T, t = {};
      te.T = t;
      try {
        var l = e(), o = te.S;
        o !== null && o(t, l), typeof l == "object" && l !== null && typeof l.then == "function" && l.then(nf, yn);
      } catch (u) {
        yn(u);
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
  var ie = ka((GL, kn) => {
    "use strict";
    kn.exports = In();
  });

  // node_modules/scheduler/cjs/scheduler.production.js
  var Un = ka((se) => {
    "use strict";
    function wf(e, a) {
      var t = e.length;
      e.push(a);
      e: for (; 0 < t; ) {
        var l = t - 1 >>> 1, o = e[l];
        if (0 < xu(o, a))
          e[l] = a, e[t] = o, t = l;
        else break e;
      }
    }
    function Aa(e) {
      return e.length === 0 ? null : e[0];
    }
    function Cu(e) {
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
    typeof performance == "object" && typeof performance.now == "function" ? (An = performance, se.unstable_now = function() {
      return An.now();
    }) : (gf = Date, Mn = gf.now(), se.unstable_now = function() {
      return gf.now() - Mn;
    });
    var An, gf, Mn, Ha = [], ot = [], H1 = 1, fa = null, ze = 3, bf = !1, io = !1, ro = !1, xf = !1, Dn = typeof setTimeout == "function" ? setTimeout : null, Rn = typeof clearTimeout == "function" ? clearTimeout : null, Tn = typeof setImmediate < "u" ? setImmediate : null;
    function Su(e) {
      for (var a = Aa(ot); a !== null; ) {
        if (a.callback === null) Cu(ot);
        else if (a.startTime <= e)
          Cu(ot), a.sortIndex = a.expirationTime, wf(Ha, a);
        else break;
        a = Aa(ot);
      }
    }
    function Sf(e) {
      if (ro = !1, Su(e), !io)
        if (Aa(Ha) !== null)
          io = !0, dl || (dl = !0, nl());
        else {
          var a = Aa(ot);
          a !== null && Cf(Sf, a.startTime - e);
        }
    }
    var dl = !1, no = -1, On = 5, En = -1;
    function Hn() {
      return xf ? !0 : !(se.unstable_now() - En < On);
    }
    function Lf() {
      if (xf = !1, dl) {
        var e = se.unstable_now();
        En = e;
        var a = !0;
        try {
          e: {
            io = !1, ro && (ro = !1, Rn(no), no = -1), bf = !0;
            var t = ze;
            try {
              a: {
                for (Su(e), fa = Aa(Ha); fa !== null && !(fa.expirationTime > e && Hn()); ) {
                  var l = fa.callback;
                  if (typeof l == "function") {
                    fa.callback = null, ze = fa.priorityLevel;
                    var o = l(
                      fa.expirationTime <= e
                    );
                    if (e = se.unstable_now(), typeof o == "function") {
                      fa.callback = o, Su(e), a = !0;
                      break a;
                    }
                    fa === Aa(Ha) && Cu(Ha), Su(e);
                  } else Cu(Ha);
                  fa = Aa(Ha);
                }
                if (fa !== null) a = !0;
                else {
                  var u = Aa(ot);
                  u !== null && Cf(
                    Sf,
                    u.startTime - e
                  ), a = !1;
                }
              }
              break e;
            } finally {
              fa = null, ze = t, bf = !1;
            }
            a = void 0;
          }
        } finally {
          a ? nl() : dl = !1;
        }
      }
    }
    var nl;
    typeof Tn == "function" ? nl = function() {
      Tn(Lf);
    } : typeof MessageChannel < "u" ? (yf = new MessageChannel(), Bn = yf.port2, yf.port1.onmessage = Lf, nl = function() {
      Bn.postMessage(null);
    }) : nl = function() {
      Dn(Lf, 0);
    };
    var yf, Bn;
    function Cf(e, a) {
      no = Dn(function() {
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
      ) : On = 0 < e ? Math.floor(1e3 / e) : 5;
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
      xf = !0;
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
        id: H1++,
        callback: a,
        priorityLevel: e,
        startTime: t,
        expirationTime: o,
        sortIndex: -1
      }, t > l ? (e.sortIndex = t, wf(ot, e), Aa(Ha) === null && e === Aa(ot) && (ro ? (Rn(no), no = -1) : ro = !0, Cf(Sf, t - l))) : (e.sortIndex = o, wf(Ha, e), io || bf || (io = !0, dl || (dl = !0, nl()))), e;
    };
    se.unstable_shouldYield = Hn;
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
  var qn = ka((XL, zn) => {
    "use strict";
    zn.exports = Un();
  });

  // node_modules/react-dom/cjs/react-dom.production.js
  var Pn = ka((Ne) => {
    "use strict";
    var U1 = ie();
    function Nn(e) {
      var a = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++)
          a += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function ut() {
    }
    var qe = {
      d: {
        f: ut,
        r: function() {
          throw Error(Nn(522));
        },
        D: ut,
        C: ut,
        L: ut,
        m: ut,
        X: ut,
        S: ut,
        M: ut
      },
      p: 0,
      findDOMNode: null
    }, z1 = /* @__PURE__ */ Symbol.for("react.portal");
    function q1(e, a, t) {
      var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: z1,
        key: l == null ? null : "" + l,
        children: e,
        containerInfo: a,
        implementation: t
      };
    }
    var co = U1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function vu(e, a) {
      if (e === "font") return "";
      if (typeof a == "string")
        return a === "use-credentials" ? a : "";
    }
    Ne.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = qe;
    Ne.createPortal = function(e, a) {
      var t = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!a || a.nodeType !== 1 && a.nodeType !== 9 && a.nodeType !== 11)
        throw Error(Nn(299));
      return q1(e, a, null, t);
    };
    Ne.flushSync = function(e) {
      var a = co.T, t = qe.p;
      try {
        if (co.T = null, qe.p = 2, e) return e();
      } finally {
        co.T = a, qe.p = t, qe.d.f();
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
        var t = a.as, l = vu(t, a.crossOrigin), o = typeof a.integrity == "string" ? a.integrity : void 0, u = typeof a.fetchPriority == "string" ? a.fetchPriority : void 0;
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
            var t = vu(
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
        var t = a.as, l = vu(t, a.crossOrigin);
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
          var t = vu(a.as, a.crossOrigin);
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
      return co.H.useFormState(e, a, t);
    };
    Ne.useFormStatus = function() {
      return co.H.useHostTransitionStatus();
    };
    Ne.version = "19.2.8";
  });

  // node_modules/react-dom/index.js
  var _n = ka((WL, Gn) => {
    "use strict";
    function Fn() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Fn);
        } catch (e) {
          console.error(e);
        }
    }
    Fn(), Gn.exports = Pn();
  });

  // node_modules/react-dom/cjs/react-dom-client.production.js
  var ah = ka((js) => {
    "use strict";
    var Se = qn(), hc = ie(), N1 = _n();
    function C(e) {
      var a = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++)
          a += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function gc(e) {
      return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
    }
    function Jo(e) {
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
    function Lc(e) {
      if (e.tag === 13) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function yc(e) {
      if (e.tag === 31) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function Xn(e) {
      if (Jo(e) !== e)
        throw Error(C(188));
    }
    function P1(e) {
      var a = e.alternate;
      if (!a) {
        if (a = Jo(e), a === null) throw Error(C(188));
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
            if (u === t) return Xn(o), e;
            if (u === l) return Xn(o), a;
            u = u.sibling;
          }
          throw Error(C(188));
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
            if (!s) throw Error(C(189));
          }
        }
        if (t.alternate !== l) throw Error(C(190));
      }
      if (t.tag !== 3) throw Error(C(188));
      return t.stateNode.current === t ? e : a;
    }
    function wc(e) {
      var a = e.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return e;
      for (e = e.child; e !== null; ) {
        if (a = wc(e), a !== null) return a;
        e = e.sibling;
      }
      return null;
    }
    var ue = Object.assign, F1 = /* @__PURE__ */ Symbol.for("react.element"), Iu = /* @__PURE__ */ Symbol.for("react.transitional.element"), bo = /* @__PURE__ */ Symbol.for("react.portal"), Ll = /* @__PURE__ */ Symbol.for("react.fragment"), bc = /* @__PURE__ */ Symbol.for("react.strict_mode"), li = /* @__PURE__ */ Symbol.for("react.profiler"), xc = /* @__PURE__ */ Symbol.for("react.consumer"), _a = /* @__PURE__ */ Symbol.for("react.context"), Ji = /* @__PURE__ */ Symbol.for("react.forward_ref"), oi = /* @__PURE__ */ Symbol.for("react.suspense"), ui = /* @__PURE__ */ Symbol.for("react.suspense_list"), $i = /* @__PURE__ */ Symbol.for("react.memo"), st = /* @__PURE__ */ Symbol.for("react.lazy"), si = /* @__PURE__ */ Symbol.for("react.activity"), G1 = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), Vn = Symbol.iterator;
    function po(e) {
      return e === null || typeof e != "object" ? null : (e = Vn && e[Vn] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var _1 = /* @__PURE__ */ Symbol.for("react.client.reference");
    function fi(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === _1 ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case Ll:
          return "Fragment";
        case li:
          return "Profiler";
        case bc:
          return "StrictMode";
        case oi:
          return "Suspense";
        case ui:
          return "SuspenseList";
        case si:
          return "Activity";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case bo:
            return "Portal";
          case _a:
            return e.displayName || "Context";
          case xc:
            return (e._context.displayName || "Context") + ".Consumer";
          case Ji:
            var a = e.render;
            return e = e.displayName, e || (e = a.displayName || a.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case $i:
            return a = e.displayName || null, a !== null ? a : fi(e.type) || "Memo";
          case st:
            a = e._payload, e = e._init;
            try {
              return fi(e(a));
            } catch {
            }
        }
      return null;
    }
    var xo = Array.isArray, O = hc.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, W = N1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ft = {
      pending: !1,
      data: null,
      method: null,
      action: null
    }, ii = [], yl = -1;
    function Ra(e) {
      return { current: e };
    }
    function ke(e) {
      0 > yl || (e.current = ii[yl], ii[yl] = null, yl--);
    }
    function ee(e, a) {
      yl++, ii[yl] = e.current, e.current = a;
    }
    var Da = Ra(null), qo = Ra(null), Lt = Ra(null), os = Ra(null);
    function us(e, a) {
      switch (ee(Lt, a), ee(qo, e), ee(Da, null), a.nodeType) {
        case 9:
        case 11:
          e = (e = a.documentElement) && (e = e.namespaceURI) ? Jd(e) : 0;
          break;
        default:
          if (e = a.tagName, a = a.namespaceURI)
            a = Jd(a), e = Fm(a, e);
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
      ke(Da), ee(Da, e);
    }
    function Ul() {
      ke(Da), ke(qo), ke(Lt);
    }
    function ri(e) {
      e.memoizedState !== null && ee(os, e);
      var a = Da.current, t = Fm(a, e.type);
      a !== t && (ee(qo, e), ee(Da, t));
    }
    function ss(e) {
      qo.current === e && (ke(Da), ke(qo)), os.current === e && (ke(os), jo._currentValue = Ft);
    }
    var vf, Wn;
    function zt(e) {
      if (vf === void 0)
        try {
          throw Error();
        } catch (t) {
          var a = t.stack.trim().match(/\n( *(at )?)/);
          vf = a && a[1] || "", Wn = -1 < t.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < t.stack.indexOf("@") ? "@unknown:0:0" : "";
        }
      return `
` + vf + e + Wn;
    }
    var If = !1;
    function kf(e, a) {
      if (!e || If) return "";
      If = !0;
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
                    var h = `
` + i[l].replace(" at new ", " at ");
                    return e.displayName && h.includes("<anonymous>") && (h = h.replace("<anonymous>", e.displayName)), h;
                  }
                while (1 <= l && 0 <= o);
              break;
            }
        }
      } finally {
        If = !1, Error.prepareStackTrace = t;
      }
      return (t = e ? e.displayName || e.name : "") ? zt(t) : "";
    }
    function X1(e, a) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return zt(e.type);
        case 16:
          return zt("Lazy");
        case 13:
          return e.child !== a && a !== null ? zt("Suspense Fallback") : zt("Suspense");
        case 19:
          return zt("SuspenseList");
        case 0:
        case 15:
          return kf(e.type, !1);
        case 11:
          return kf(e.type.render, !1);
        case 1:
          return kf(e.type, !0);
        case 31:
          return zt("Activity");
        default:
          return "";
      }
    }
    function Kn(e) {
      try {
        var a = "", t = null;
        do
          a += X1(e, t), t = e, e = e.return;
        while (e);
        return a;
      } catch (l) {
        return `
Error generating stack: ` + l.message + `
` + l.stack;
      }
    }
    var ni = Object.prototype.hasOwnProperty, er = Se.unstable_scheduleCallback, Af = Se.unstable_cancelCallback, V1 = Se.unstable_shouldYield, W1 = Se.unstable_requestPaint, ea = Se.unstable_now, K1 = Se.unstable_getCurrentPriorityLevel, Sc = Se.unstable_ImmediatePriority, Cc = Se.unstable_UserBlockingPriority, fs = Se.unstable_NormalPriority, Y1 = Se.unstable_LowPriority, vc = Se.unstable_IdlePriority, j1 = Se.log, Z1 = Se.unstable_setDisableYieldValue, $o = null, aa = null;
    function ct(e) {
      if (typeof j1 == "function" && Z1(e), aa && typeof aa.setStrictMode == "function")
        try {
          aa.setStrictMode($o, e);
        } catch {
        }
    }
    var ta = Math.clz32 ? Math.clz32 : $1, Q1 = Math.log, J1 = Math.LN2;
    function $1(e) {
      return e >>>= 0, e === 0 ? 32 : 31 - (Q1(e) / J1 | 0) | 0;
    }
    var ku = 256, Au = 262144, Mu = 4194304;
    function qt(e) {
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
    function Os(e, a, t) {
      var l = e.pendingLanes;
      if (l === 0) return 0;
      var o = 0, u = e.suspendedLanes, s = e.pingedLanes;
      e = e.warmLanes;
      var f = l & 134217727;
      return f !== 0 ? (l = f & ~u, l !== 0 ? o = qt(l) : (s &= f, s !== 0 ? o = qt(s) : t || (t = f & ~e, t !== 0 && (o = qt(t))))) : (f = l & ~u, f !== 0 ? o = qt(f) : s !== 0 ? o = qt(s) : t || (t = l & ~e, t !== 0 && (o = qt(t)))), o === 0 ? 0 : a !== 0 && a !== o && (a & u) === 0 && (u = o & -o, t = a & -a, u >= t || u === 32 && (t & 4194048) !== 0) ? a : o;
    }
    function eu(e, a) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & a) === 0;
    }
    function e0(e, a) {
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
    function Ic() {
      var e = Mu;
      return Mu <<= 1, (Mu & 62914560) === 0 && (Mu = 4194304), e;
    }
    function Mf(e) {
      for (var a = [], t = 0; 31 > t; t++) a.push(e);
      return a;
    }
    function au(e, a) {
      e.pendingLanes |= a, a !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
    }
    function a0(e, a, t, l, o, u) {
      var s = e.pendingLanes;
      e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= t, e.entangledLanes &= t, e.errorRecoveryDisabledLanes &= t, e.shellSuspendCounter = 0;
      var f = e.entanglements, i = e.expirationTimes, r = e.hiddenUpdates;
      for (t = s & ~t; 0 < t; ) {
        var h = 31 - ta(t), L = 1 << h;
        f[h] = 0, i[h] = -1;
        var c = r[h];
        if (c !== null)
          for (r[h] = null, h = 0; h < c.length; h++) {
            var m = c[h];
            m !== null && (m.lane &= -536870913);
          }
        t &= ~L;
      }
      l !== 0 && kc(e, l, 0), u !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(s & ~a));
    }
    function kc(e, a, t) {
      e.pendingLanes |= a, e.suspendedLanes &= ~a;
      var l = 31 - ta(a);
      e.entangledLanes |= a, e.entanglements[l] = e.entanglements[l] | 1073741824 | t & 261930;
    }
    function Ac(e, a) {
      var t = e.entangledLanes |= a;
      for (e = e.entanglements; t; ) {
        var l = 31 - ta(t), o = 1 << l;
        o & a | e[l] & a && (e[l] |= a), t &= ~o;
      }
    }
    function Mc(e, a) {
      var t = a & -a;
      return t = (t & 42) !== 0 ? 1 : ar(t), (t & (e.suspendedLanes | a)) !== 0 ? 0 : t;
    }
    function ar(e) {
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
    function tr(e) {
      return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
    }
    function Tc() {
      var e = W.p;
      return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Jm(e.type));
    }
    function Yn(e, a) {
      var t = W.p;
      try {
        return W.p = e, a();
      } finally {
        W.p = t;
      }
    }
    var Bt = Math.random().toString(36).slice(2), Be = "__reactFiber$" + Bt, Ke = "__reactProps$" + Bt, Kl = "__reactContainer$" + Bt, di = "__reactEvents$" + Bt, t0 = "__reactListeners$" + Bt, l0 = "__reactHandles$" + Bt, jn = "__reactResources$" + Bt, tu = "__reactMarker$" + Bt;
    function lr(e) {
      delete e[Be], delete e[Ke], delete e[di], delete e[t0], delete e[l0];
    }
    function wl(e) {
      var a = e[Be];
      if (a) return a;
      for (var t = e.parentNode; t; ) {
        if (a = t[Kl] || t[Be]) {
          if (t = a.alternate, a.child !== null || t !== null && t.child !== null)
            for (e = lc(e); e !== null; ) {
              if (t = e[Be]) return t;
              e = lc(e);
            }
          return a;
        }
        e = t, t = e.parentNode;
      }
      return null;
    }
    function Yl(e) {
      if (e = e[Be] || e[Kl]) {
        var a = e.tag;
        if (a === 5 || a === 6 || a === 13 || a === 31 || a === 26 || a === 27 || a === 3)
          return e;
      }
      return null;
    }
    function So(e) {
      var a = e.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return e.stateNode;
      throw Error(C(33));
    }
    function Tl(e) {
      var a = e[jn];
      return a || (a = e[jn] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), a;
    }
    function Ie(e) {
      e[tu] = !0;
    }
    var Bc = /* @__PURE__ */ new Set(), Dc = {};
    function Qt(e, a) {
      zl(e, a), zl(e + "Capture", a);
    }
    function zl(e, a) {
      for (Dc[e] = a, e = 0; e < a.length; e++)
        Bc.add(a[e]);
    }
    var o0 = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), Zn = {}, Qn = {};
    function u0(e) {
      return ni.call(Qn, e) ? !0 : ni.call(Zn, e) ? !1 : o0.test(e) ? Qn[e] = !0 : (Zn[e] = !0, !1);
    }
    function _u(e, a, t) {
      if (u0(a))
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
    function Tu(e, a, t) {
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
    function Ua(e, a, t, l) {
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
    function ra(e) {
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
    function Rc(e) {
      var a = e.type;
      return (e = e.nodeName) && e.toLowerCase() === "input" && (a === "checkbox" || a === "radio");
    }
    function s0(e, a, t) {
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
    function ci(e) {
      if (!e._valueTracker) {
        var a = Rc(e) ? "checked" : "value";
        e._valueTracker = s0(
          e,
          a,
          "" + e[a]
        );
      }
    }
    function Oc(e) {
      if (!e) return !1;
      var a = e._valueTracker;
      if (!a) return !0;
      var t = a.getValue(), l = "";
      return e && (l = Rc(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== t ? (a.setValue(e), !0) : !1;
    }
    function is(e) {
      if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var f0 = /[\n"\\]/g;
    function ca(e) {
      return e.replace(
        f0,
        function(a) {
          return "\\" + a.charCodeAt(0).toString(16) + " ";
        }
      );
    }
    function pi(e, a, t, l, o, u, s, f) {
      e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), a != null ? s === "number" ? (a === 0 && e.value === "" || e.value != a) && (e.value = "" + ra(a)) : e.value !== "" + ra(a) && (e.value = "" + ra(a)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), a != null ? mi(e, s, ra(a)) : t != null ? mi(e, s, ra(t)) : l != null && e.removeAttribute("value"), o == null && u != null && (e.defaultChecked = !!u), o != null && (e.checked = o && typeof o != "function" && typeof o != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.name = "" + ra(f) : e.removeAttribute("name");
    }
    function Ec(e, a, t, l, o, u, s, f) {
      if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), a != null || t != null) {
        if (!(u !== "submit" && u !== "reset" || a != null)) {
          ci(e);
          return;
        }
        t = t != null ? "" + ra(t) : "", a = a != null ? "" + ra(a) : t, f || a === e.value || (e.value = a), e.defaultValue = a;
      }
      l = l ?? o, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = f ? e.checked : !!l, e.defaultChecked = !!l, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), ci(e);
    }
    function mi(e, a, t) {
      a === "number" && is(e.ownerDocument) === e || e.defaultValue === "" + t || (e.defaultValue = "" + t);
    }
    function Bl(e, a, t, l) {
      if (e = e.options, a) {
        a = {};
        for (var o = 0; o < t.length; o++)
          a["$" + t[o]] = !0;
        for (t = 0; t < e.length; t++)
          o = a.hasOwnProperty("$" + e[t].value), e[t].selected !== o && (e[t].selected = o), o && l && (e[t].defaultSelected = !0);
      } else {
        for (t = "" + ra(t), a = null, o = 0; o < e.length; o++) {
          if (e[o].value === t) {
            e[o].selected = !0, l && (e[o].defaultSelected = !0);
            return;
          }
          a !== null || e[o].disabled || (a = e[o]);
        }
        a !== null && (a.selected = !0);
      }
    }
    function Hc(e, a, t) {
      if (a != null && (a = "" + ra(a), a !== e.value && (e.value = a), t == null)) {
        e.defaultValue !== a && (e.defaultValue = a);
        return;
      }
      e.defaultValue = t != null ? "" + ra(t) : "";
    }
    function Uc(e, a, t, l) {
      if (a == null) {
        if (l != null) {
          if (t != null) throw Error(C(92));
          if (xo(l)) {
            if (1 < l.length) throw Error(C(93));
            l = l[0];
          }
          t = l;
        }
        t == null && (t = ""), a = t;
      }
      t = ra(a), e.defaultValue = t, l = e.textContent, l === t && l !== "" && l !== null && (e.value = l), ci(e);
    }
    function ql(e, a) {
      if (a) {
        var t = e.firstChild;
        if (t && t === e.lastChild && t.nodeType === 3) {
          t.nodeValue = a;
          return;
        }
      }
      e.textContent = a;
    }
    var i0 = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " "
      )
    );
    function Jn(e, a, t) {
      var l = a.indexOf("--") === 0;
      t == null || typeof t == "boolean" || t === "" ? l ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "" : l ? e.setProperty(a, t) : typeof t != "number" || t === 0 || i0.has(a) ? a === "float" ? e.cssFloat = t : e[a] = ("" + t).trim() : e[a] = t + "px";
    }
    function zc(e, a, t) {
      if (a != null && typeof a != "object")
        throw Error(C(62));
      if (e = e.style, t != null) {
        for (var l in t)
          !t.hasOwnProperty(l) || a != null && a.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
        for (var o in a)
          l = a[o], a.hasOwnProperty(o) && t[o] !== l && Jn(e, o, l);
      } else
        for (var u in a)
          a.hasOwnProperty(u) && Jn(e, u, a[u]);
    }
    function or(e) {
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
    var r0 = /* @__PURE__ */ new Map([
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
    ]), n0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Xu(e) {
      return n0.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
    }
    function Xa() {
    }
    var hi = null;
    function ur(e) {
      return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
    }
    var bl = null, Dl = null;
    function $n(e) {
      var a = Yl(e);
      if (a && (e = a.stateNode)) {
        var t = e[Ke] || null;
        e: switch (e = a.stateNode, a.type) {
          case "input":
            if (pi(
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
                'input[name="' + ca(
                  "" + a
                ) + '"][type="radio"]'
              ), a = 0; a < t.length; a++) {
                var l = t[a];
                if (l !== e && l.form === e.form) {
                  var o = l[Ke] || null;
                  if (!o) throw Error(C(90));
                  pi(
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
                l = t[a], l.form === e.form && Oc(l);
            }
            break e;
          case "textarea":
            Hc(e, t.value, t.defaultValue);
            break e;
          case "select":
            a = t.value, a != null && Bl(e, !!t.multiple, a, !1);
        }
      }
    }
    var Tf = !1;
    function qc(e, a, t) {
      if (Tf) return e(a, t);
      Tf = !0;
      try {
        var l = e(a);
        return l;
      } finally {
        if (Tf = !1, (bl !== null || Dl !== null) && (Vs(), bl && (a = bl, e = Dl, Dl = bl = null, $n(a), e)))
          for (a = 0; a < e.length; a++) $n(e[a]);
      }
    }
    function No(e, a) {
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
          C(231, a, typeof t)
        );
      return t;
    }
    var ja = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), gi = !1;
    if (ja)
      try {
        cl = {}, Object.defineProperty(cl, "passive", {
          get: function() {
            gi = !0;
          }
        }), window.addEventListener("test", cl, cl), window.removeEventListener("test", cl, cl);
      } catch {
        gi = !1;
      }
    var cl, pt = null, sr = null, Vu = null;
    function Nc() {
      if (Vu) return Vu;
      var e, a = sr, t = a.length, l, o = "value" in pt ? pt.value : pt.textContent, u = o.length;
      for (e = 0; e < t && a[e] === o[e]; e++) ;
      var s = t - e;
      for (l = 1; l <= s && a[t - l] === o[u - l]; l++) ;
      return Vu = o.slice(e, 1 < l ? 1 - l : void 0);
    }
    function Wu(e) {
      var a = e.keyCode;
      return "charCode" in e ? (e = e.charCode, e === 0 && a === 13 && (e = 13)) : e = a, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
    }
    function Bu() {
      return !0;
    }
    function ed() {
      return !1;
    }
    function Ye(e) {
      function a(t, l, o, u, s) {
        this._reactName = t, this._targetInst = o, this.type = l, this.nativeEvent = u, this.target = s, this.currentTarget = null;
        for (var f in e)
          e.hasOwnProperty(f) && (t = e[f], this[f] = t ? t(u) : u[f]);
        return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Bu : ed, this.isPropagationStopped = ed, this;
      }
      return ue(a.prototype, {
        preventDefault: function() {
          this.defaultPrevented = !0;
          var t = this.nativeEvent;
          t && (t.preventDefault ? t.preventDefault() : typeof t.returnValue != "unknown" && (t.returnValue = !1), this.isDefaultPrevented = Bu);
        },
        stopPropagation: function() {
          var t = this.nativeEvent;
          t && (t.stopPropagation ? t.stopPropagation() : typeof t.cancelBubble != "unknown" && (t.cancelBubble = !0), this.isPropagationStopped = Bu);
        },
        persist: function() {
        },
        isPersistent: Bu
      }), a;
    }
    var Jt = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function(e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0
    }, Es = Ye(Jt), lu = ue({}, Jt, { view: 0, detail: 0 }), d0 = Ye(lu), Bf, Df, mo, Hs = ue({}, lu, {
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
      getModifierState: fr,
      button: 0,
      buttons: 0,
      relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
      },
      movementX: function(e) {
        return "movementX" in e ? e.movementX : (e !== mo && (mo && e.type === "mousemove" ? (Bf = e.screenX - mo.screenX, Df = e.screenY - mo.screenY) : Df = Bf = 0, mo = e), Bf);
      },
      movementY: function(e) {
        return "movementY" in e ? e.movementY : Df;
      }
    }), ad = Ye(Hs), c0 = ue({}, Hs, { dataTransfer: 0 }), p0 = Ye(c0), m0 = ue({}, lu, { relatedTarget: 0 }), Rf = Ye(m0), h0 = ue({}, Jt, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), g0 = Ye(h0), L0 = ue({}, Jt, {
      clipboardData: function(e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      }
    }), y0 = Ye(L0), w0 = ue({}, Jt, { data: 0 }), td = Ye(w0), b0 = {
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
    }, x0 = {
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
    }, S0 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    };
    function C0(e) {
      var a = this.nativeEvent;
      return a.getModifierState ? a.getModifierState(e) : (e = S0[e]) ? !!a[e] : !1;
    }
    function fr() {
      return C0;
    }
    var v0 = ue({}, lu, {
      key: function(e) {
        if (e.key) {
          var a = b0[e.key] || e.key;
          if (a !== "Unidentified") return a;
        }
        return e.type === "keypress" ? (e = Wu(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? x0[e.keyCode] || "Unidentified" : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: fr,
      charCode: function(e) {
        return e.type === "keypress" ? Wu(e) : 0;
      },
      keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function(e) {
        return e.type === "keypress" ? Wu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      }
    }), I0 = Ye(v0), k0 = ue({}, Hs, {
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
    }), ld = Ye(k0), A0 = ue({}, lu, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: fr
    }), M0 = Ye(A0), T0 = ue({}, Jt, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), B0 = Ye(T0), D0 = ue({}, Hs, {
      deltaX: function(e) {
        return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
      },
      deltaY: function(e) {
        return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
      },
      deltaZ: 0,
      deltaMode: 0
    }), R0 = Ye(D0), O0 = ue({}, Jt, {
      newState: 0,
      oldState: 0
    }), E0 = Ye(O0), H0 = [9, 13, 27, 32], ir = ja && "CompositionEvent" in window, Io = null;
    ja && "documentMode" in document && (Io = document.documentMode);
    var U0 = ja && "TextEvent" in window && !Io, Pc = ja && (!ir || Io && 8 < Io && 11 >= Io), od = " ", ud = !1;
    function Fc(e, a) {
      switch (e) {
        case "keyup":
          return H0.indexOf(a.keyCode) !== -1;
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
    function Gc(e) {
      return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
    }
    var xl = !1;
    function z0(e, a) {
      switch (e) {
        case "compositionend":
          return Gc(a);
        case "keypress":
          return a.which !== 32 ? null : (ud = !0, od);
        case "textInput":
          return e = a.data, e === od && ud ? null : e;
        default:
          return null;
      }
    }
    function q0(e, a) {
      if (xl)
        return e === "compositionend" || !ir && Fc(e, a) ? (e = Nc(), Vu = sr = pt = null, xl = !1, e) : null;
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
          return Pc && a.locale !== "ko" ? null : a.data;
        default:
          return null;
      }
    }
    var N0 = {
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
    function sd(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a === "input" ? !!N0[e.type] : a === "textarea";
    }
    function _c(e, a, t, l) {
      bl ? Dl ? Dl.push(l) : Dl = [l] : bl = l, a = ks(a, "onChange"), 0 < a.length && (t = new Es(
        "onChange",
        "change",
        null,
        t,
        l
      ), e.push({ event: t, listeners: a }));
    }
    var ko = null, Po = null;
    function P0(e) {
      qm(e, 0);
    }
    function Us(e) {
      var a = So(e);
      if (Oc(a)) return e;
    }
    function fd(e, a) {
      if (e === "change") return a;
    }
    var Xc = !1;
    ja && (ja ? (Ru = "oninput" in document, Ru || (Of = document.createElement("div"), Of.setAttribute("oninput", "return;"), Ru = typeof Of.oninput == "function"), Du = Ru) : Du = !1, Xc = Du && (!document.documentMode || 9 < document.documentMode));
    var Du, Ru, Of;
    function id() {
      ko && (ko.detachEvent("onpropertychange", Vc), Po = ko = null);
    }
    function Vc(e) {
      if (e.propertyName === "value" && Us(Po)) {
        var a = [];
        _c(
          a,
          Po,
          e,
          ur(e)
        ), qc(P0, a);
      }
    }
    function F0(e, a, t) {
      e === "focusin" ? (id(), ko = a, Po = t, ko.attachEvent("onpropertychange", Vc)) : e === "focusout" && id();
    }
    function G0(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Us(Po);
    }
    function _0(e, a) {
      if (e === "click") return Us(a);
    }
    function X0(e, a) {
      if (e === "input" || e === "change")
        return Us(a);
    }
    function V0(e, a) {
      return e === a && (e !== 0 || 1 / e === 1 / a) || e !== e && a !== a;
    }
    var oa = typeof Object.is == "function" ? Object.is : V0;
    function Fo(e, a) {
      if (oa(e, a)) return !0;
      if (typeof e != "object" || e === null || typeof a != "object" || a === null)
        return !1;
      var t = Object.keys(e), l = Object.keys(a);
      if (t.length !== l.length) return !1;
      for (l = 0; l < t.length; l++) {
        var o = t[l];
        if (!ni.call(a, o) || !oa(e[o], a[o]))
          return !1;
      }
      return !0;
    }
    function rd(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function nd(e, a) {
      var t = rd(e);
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
        t = rd(t);
      }
    }
    function Wc(e, a) {
      return e && a ? e === a ? !0 : e && e.nodeType === 3 ? !1 : a && a.nodeType === 3 ? Wc(e, a.parentNode) : "contains" in e ? e.contains(a) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(a) & 16) : !1 : !1;
    }
    function Kc(e) {
      e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
      for (var a = is(e.document); a instanceof e.HTMLIFrameElement; ) {
        try {
          var t = typeof a.contentWindow.location.href == "string";
        } catch {
          t = !1;
        }
        if (t) e = a.contentWindow;
        else break;
        a = is(e.document);
      }
      return a;
    }
    function rr(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a && (a === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || a === "textarea" || e.contentEditable === "true");
    }
    var W0 = ja && "documentMode" in document && 11 >= document.documentMode, Sl = null, Li = null, Ao = null, yi = !1;
    function dd(e, a, t) {
      var l = t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
      yi || Sl == null || Sl !== is(l) || (l = Sl, "selectionStart" in l && rr(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
        anchorNode: l.anchorNode,
        anchorOffset: l.anchorOffset,
        focusNode: l.focusNode,
        focusOffset: l.focusOffset
      }), Ao && Fo(Ao, l) || (Ao = l, l = ks(Li, "onSelect"), 0 < l.length && (a = new Es(
        "onSelect",
        "select",
        null,
        a,
        t
      ), e.push({ event: a, listeners: l }), a.target = Sl)));
    }
    function Ut(e, a) {
      var t = {};
      return t[e.toLowerCase()] = a.toLowerCase(), t["Webkit" + e] = "webkit" + a, t["Moz" + e] = "moz" + a, t;
    }
    var Cl = {
      animationend: Ut("Animation", "AnimationEnd"),
      animationiteration: Ut("Animation", "AnimationIteration"),
      animationstart: Ut("Animation", "AnimationStart"),
      transitionrun: Ut("Transition", "TransitionRun"),
      transitionstart: Ut("Transition", "TransitionStart"),
      transitioncancel: Ut("Transition", "TransitionCancel"),
      transitionend: Ut("Transition", "TransitionEnd")
    }, Ef = {}, Yc = {};
    ja && (Yc = document.createElement("div").style, "AnimationEvent" in window || (delete Cl.animationend.animation, delete Cl.animationiteration.animation, delete Cl.animationstart.animation), "TransitionEvent" in window || delete Cl.transitionend.transition);
    function $t(e) {
      if (Ef[e]) return Ef[e];
      if (!Cl[e]) return e;
      var a = Cl[e], t;
      for (t in a)
        if (a.hasOwnProperty(t) && t in Yc)
          return Ef[e] = a[t];
      return e;
    }
    var jc = $t("animationend"), Zc = $t("animationiteration"), Qc = $t("animationstart"), K0 = $t("transitionrun"), Y0 = $t("transitionstart"), j0 = $t("transitioncancel"), Jc = $t("transitionend"), $c = /* @__PURE__ */ new Map(), wi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
    wi.push("scrollEnd");
    function xa(e, a) {
      $c.set(e, a), Qt(a, [e]);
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
    }, ia = [], vl = 0, nr = 0;
    function zs() {
      for (var e = vl, a = nr = vl = 0; a < e; ) {
        var t = ia[a];
        ia[a++] = null;
        var l = ia[a];
        ia[a++] = null;
        var o = ia[a];
        ia[a++] = null;
        var u = ia[a];
        if (ia[a++] = null, l !== null && o !== null) {
          var s = l.pending;
          s === null ? o.next = o : (o.next = s.next, s.next = o), l.pending = o;
        }
        u !== 0 && ep(t, o, u);
      }
    }
    function qs(e, a, t, l) {
      ia[vl++] = e, ia[vl++] = a, ia[vl++] = t, ia[vl++] = l, nr |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
    }
    function dr(e, a, t, l) {
      return qs(e, a, t, l), ns(e);
    }
    function el(e, a) {
      return qs(e, null, null, a), ns(e);
    }
    function ep(e, a, t) {
      e.lanes |= t;
      var l = e.alternate;
      l !== null && (l.lanes |= t);
      for (var o = !1, u = e.return; u !== null; )
        u.childLanes |= t, l = u.alternate, l !== null && (l.childLanes |= t), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (o = !0)), e = u, u = u.return;
      return e.tag === 3 ? (u = e.stateNode, o && a !== null && (o = 31 - ta(t), e = u.hiddenUpdates, l = e[o], l === null ? e[o] = [a] : l.push(a), a.lane = t | 536870912), u) : null;
    }
    function ns(e) {
      if (50 < Uo)
        throw Uo = 0, Pi = null, Error(C(185));
      for (var a = e.return; a !== null; )
        e = a, a = e.return;
      return e.tag === 3 ? e.stateNode : null;
    }
    var Il = {};
    function Z0(e, a, t, l) {
      this.tag = e, this.key = t, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = a, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function Je(e, a, t, l) {
      return new Z0(e, a, t, l);
    }
    function cr(e) {
      return e = e.prototype, !(!e || !e.isReactComponent);
    }
    function Wa(e, a) {
      var t = e.alternate;
      return t === null ? (t = Je(
        e.tag,
        a,
        e.key,
        e.mode
      ), t.elementType = e.elementType, t.type = e.type, t.stateNode = e.stateNode, t.alternate = e, e.alternate = t) : (t.pendingProps = a, t.type = e.type, t.flags = 0, t.subtreeFlags = 0, t.deletions = null), t.flags = e.flags & 65011712, t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, a = e.dependencies, t.dependencies = a === null ? null : { lanes: a.lanes, firstContext: a.firstContext }, t.sibling = e.sibling, t.index = e.index, t.ref = e.ref, t.refCleanup = e.refCleanup, t;
    }
    function ap(e, a) {
      e.flags &= 65011714;
      var t = e.alternate;
      return t === null ? (e.childLanes = 0, e.lanes = a, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, e.type = t.type, a = t.dependencies, e.dependencies = a === null ? null : {
        lanes: a.lanes,
        firstContext: a.firstContext
      }), e;
    }
    function Ku(e, a, t, l, o, u) {
      var s = 0;
      if (l = e, typeof e == "function") cr(e) && (s = 1);
      else if (typeof e == "string")
        s = $g(
          e,
          t,
          Da.current
        ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
      else
        e: switch (e) {
          case si:
            return e = Je(31, t, a, o), e.elementType = si, e.lanes = u, e;
          case Ll:
            return Gt(t.children, o, u, a);
          case bc:
            s = 8, o |= 24;
            break;
          case li:
            return e = Je(12, t, a, o | 2), e.elementType = li, e.lanes = u, e;
          case oi:
            return e = Je(13, t, a, o), e.elementType = oi, e.lanes = u, e;
          case ui:
            return e = Je(19, t, a, o), e.elementType = ui, e.lanes = u, e;
          default:
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case _a:
                  s = 10;
                  break e;
                case xc:
                  s = 9;
                  break e;
                case Ji:
                  s = 11;
                  break e;
                case $i:
                  s = 14;
                  break e;
                case st:
                  s = 16, l = null;
                  break e;
              }
            s = 29, t = Error(
              C(130, e === null ? "null" : typeof e, "")
            ), l = null;
        }
      return a = Je(s, t, a, o), a.elementType = e, a.type = l, a.lanes = u, a;
    }
    function Gt(e, a, t, l) {
      return e = Je(7, e, l, a), e.lanes = t, e;
    }
    function Hf(e, a, t) {
      return e = Je(6, e, null, a), e.lanes = t, e;
    }
    function tp(e) {
      var a = Je(18, null, null, 0);
      return a.stateNode = e, a;
    }
    function Uf(e, a, t) {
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
    var cd = /* @__PURE__ */ new WeakMap();
    function pa(e, a) {
      if (typeof e == "object" && e !== null) {
        var t = cd.get(e);
        return t !== void 0 ? t : (a = {
          value: e,
          source: a,
          stack: Kn(a)
        }, cd.set(e, a), a);
      }
      return {
        value: e,
        source: a,
        stack: Kn(a)
      };
    }
    var kl = [], Al = 0, ds = null, Go = 0, na = [], da = 0, kt = null, Ma = 1, Ta = "";
    function Fa(e, a) {
      kl[Al++] = Go, kl[Al++] = ds, ds = e, Go = a;
    }
    function lp(e, a, t) {
      na[da++] = Ma, na[da++] = Ta, na[da++] = kt, kt = e;
      var l = Ma;
      e = Ta;
      var o = 32 - ta(l) - 1;
      l &= ~(1 << o), t += 1;
      var u = 32 - ta(a) + o;
      if (30 < u) {
        var s = o - o % 5;
        u = (l & (1 << s) - 1).toString(32), l >>= s, o -= s, Ma = 1 << 32 - ta(a) + o | t << o | l, Ta = u + e;
      } else
        Ma = 1 << u | t << o | l, Ta = e;
    }
    function pr(e) {
      e.return !== null && (Fa(e, 1), lp(e, 1, 0));
    }
    function mr(e) {
      for (; e === ds; )
        ds = kl[--Al], kl[Al] = null, Go = kl[--Al], kl[Al] = null;
      for (; e === kt; )
        kt = na[--da], na[da] = null, Ta = na[--da], na[da] = null, Ma = na[--da], na[da] = null;
    }
    function op(e, a) {
      na[da++] = Ma, na[da++] = Ta, na[da++] = kt, Ma = a.id, Ta = a.overflow, kt = e;
    }
    var De = null, oe = null, G = !1, yt = null, ma = !1, bi = Error(C(519));
    function At(e) {
      var a = Error(
        C(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
          ""
        )
      );
      throw _o(pa(a, e)), bi;
    }
    function pd(e) {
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
          for (t = 0; t < Ko.length; t++)
            z(Ko[t], a);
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
          z("invalid", a), Ec(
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
          z("invalid", a), Uc(a, l.value, l.defaultValue, l.children);
      }
      t = l.children, typeof t != "string" && typeof t != "number" && typeof t != "bigint" || a.textContent === "" + t || l.suppressHydrationWarning === !0 || Pm(a.textContent, t) ? (l.popover != null && (z("beforetoggle", a), z("toggle", a)), l.onScroll != null && z("scroll", a), l.onScrollEnd != null && z("scrollend", a), l.onClick != null && (a.onclick = Xa), a = !0) : a = !1, a || At(e, !0);
    }
    function md(e) {
      for (De = e.return; De; )
        switch (De.tag) {
          case 5:
          case 31:
          case 13:
            ma = !1;
            return;
          case 27:
          case 3:
            ma = !0;
            return;
          default:
            De = De.return;
        }
    }
    function pl(e) {
      if (e !== De) return !1;
      if (!G) return md(e), G = !0, !1;
      var a = e.tag, t;
      if ((t = a !== 3 && a !== 27) && ((t = a === 5) && (t = e.type, t = !(t !== "form" && t !== "button") || Vi(e.type, e.memoizedProps)), t = !t), t && oe && At(e), md(e), a === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(C(317));
        oe = tc(e);
      } else if (a === 31) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(C(317));
        oe = tc(e);
      } else
        a === 27 ? (a = oe, Dt(e.type) ? (e = ji, ji = null, oe = e) : oe = a) : oe = De ? ga(e.stateNode.nextSibling) : null;
      return !0;
    }
    function Wt() {
      oe = De = null, G = !1;
    }
    function zf() {
      var e = yt;
      return e !== null && (Ve === null ? Ve = e : Ve.push.apply(
        Ve,
        e
      ), yt = null), e;
    }
    function _o(e) {
      yt === null ? yt = [e] : yt.push(e);
    }
    var xi = Ra(null), al = null, Va = null;
    function it(e, a, t) {
      ee(xi, a._currentValue), a._currentValue = t;
    }
    function Ka(e) {
      e._currentValue = xi.current, ke(xi);
    }
    function Si(e, a, t) {
      for (; e !== null; ) {
        var l = e.alternate;
        if ((e.childLanes & a) !== a ? (e.childLanes |= a, l !== null && (l.childLanes |= a)) : l !== null && (l.childLanes & a) !== a && (l.childLanes |= a), e === t) break;
        e = e.return;
      }
    }
    function Ci(e, a, t, l) {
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
                u.lanes |= t, f = u.alternate, f !== null && (f.lanes |= t), Si(
                  u.return,
                  t,
                  e
                ), l || (s = null);
                break e;
              }
            u = f.next;
          }
        } else if (o.tag === 18) {
          if (s = o.return, s === null) throw Error(C(341));
          s.lanes |= t, u = s.alternate, u !== null && (u.lanes |= t), Si(s, t, e), s = null;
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
    function jl(e, a, t, l) {
      e = null;
      for (var o = a, u = !1; o !== null; ) {
        if (!u) {
          if ((o.flags & 524288) !== 0) u = !0;
          else if ((o.flags & 262144) !== 0) break;
        }
        if (o.tag === 10) {
          var s = o.alternate;
          if (s === null) throw Error(C(387));
          if (s = s.memoizedProps, s !== null) {
            var f = o.type;
            oa(o.pendingProps.value, s.value) || (e !== null ? e.push(f) : e = [f]);
          }
        } else if (o === os.current) {
          if (s = o.alternate, s === null) throw Error(C(387));
          s.memoizedState.memoizedState !== o.memoizedState.memoizedState && (e !== null ? e.push(jo) : e = [jo]);
        }
        o = o.return;
      }
      e !== null && Ci(
        a,
        e,
        t,
        l
      ), a.flags |= 262144;
    }
    function cs(e) {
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
    function Kt(e) {
      al = e, Va = null, e = e.dependencies, e !== null && (e.firstContext = null);
    }
    function Re(e) {
      return up(al, e);
    }
    function Ou(e, a) {
      return al === null && Kt(e), up(e, a);
    }
    function up(e, a) {
      var t = a._currentValue;
      if (a = { context: a, memoizedValue: t, next: null }, Va === null) {
        if (e === null) throw Error(C(308));
        Va = a, e.dependencies = { lanes: 0, firstContext: a }, e.flags |= 524288;
      } else Va = Va.next = a;
      return t;
    }
    var Q0 = typeof AbortController < "u" ? AbortController : function() {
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
    }, J0 = Se.unstable_scheduleCallback, $0 = Se.unstable_NormalPriority, ye = {
      $$typeof: _a,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0
    };
    function hr() {
      return {
        controller: new Q0(),
        data: /* @__PURE__ */ new Map(),
        refCount: 0
      };
    }
    function ou(e) {
      e.refCount--, e.refCount === 0 && J0($0, function() {
        e.controller.abort();
      });
    }
    var Mo = null, vi = 0, Nl = 0, Rl = null;
    function eg(e, a) {
      if (Mo === null) {
        var t = Mo = [];
        vi = 0, Nl = Pr(), Rl = {
          status: "pending",
          value: void 0,
          then: function(l) {
            t.push(l);
          }
        };
      }
      return vi++, a.then(hd, hd), a;
    }
    function hd() {
      if (--vi === 0 && Mo !== null) {
        Rl !== null && (Rl.status = "fulfilled");
        var e = Mo;
        Mo = null, Nl = 0, Rl = null;
        for (var a = 0; a < e.length; a++) (0, e[a])();
      }
    }
    function ag(e, a) {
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
    var gd = O.S;
    O.S = function(e, a) {
      wm = ea(), typeof a == "object" && a !== null && typeof a.then == "function" && eg(e, a), gd !== null && gd(e, a);
    };
    var _t = Ra(null);
    function gr() {
      var e = _t.current;
      return e !== null ? e : $.pooledCache;
    }
    function Yu(e, a) {
      a === null ? ee(_t, _t.current) : ee(_t, a.pool);
    }
    function sp() {
      var e = gr();
      return e === null ? null : { parent: ye._currentValue, pool: e };
    }
    var Zl = Error(C(460)), Lr = Error(C(474)), Ns = Error(C(542)), ps = { then: function() {
    } };
    function Ld(e) {
      return e = e.status, e === "fulfilled" || e === "rejected";
    }
    function fp(e, a, t) {
      switch (t = e[t], t === void 0 ? e.push(a) : t !== a && (a.then(Xa, Xa), a = t), a.status) {
        case "fulfilled":
          return a.value;
        case "rejected":
          throw e = a.reason, wd(e), e;
        default:
          if (typeof a.status == "string") a.then(Xa, Xa);
          else {
            if (e = $, e !== null && 100 < e.shellSuspendCounter)
              throw Error(C(482));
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
              throw e = a.reason, wd(e), e;
          }
          throw Xt = a, Zl;
      }
    }
    function Nt(e) {
      try {
        var a = e._init;
        return a(e._payload);
      } catch (t) {
        throw t !== null && typeof t == "object" && typeof t.then == "function" ? (Xt = t, Zl) : t;
      }
    }
    var Xt = null;
    function yd() {
      if (Xt === null) throw Error(C(459));
      var e = Xt;
      return Xt = null, e;
    }
    function wd(e) {
      if (e === Zl || e === Ns)
        throw Error(C(483));
    }
    var Ol = null, Xo = 0;
    function Eu(e) {
      var a = Xo;
      return Xo += 1, Ol === null && (Ol = []), fp(Ol, e, a);
    }
    function ho(e, a) {
      a = a.props.ref, e.ref = a !== void 0 ? a : null;
    }
    function Hu(e, a) {
      throw a.$$typeof === F1 ? Error(C(525)) : (e = Object.prototype.toString.call(a), Error(
        C(
          31,
          e === "[object Object]" ? "object with keys {" + Object.keys(a).join(", ") + "}" : e
        )
      ));
    }
    function ip(e) {
      function a(p, n) {
        if (e) {
          var g = p.deletions;
          g === null ? (p.deletions = [n], p.flags |= 16) : g.push(n);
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
        return p = Wa(p, n), p.index = 0, p.sibling = null, p;
      }
      function u(p, n, g) {
        return p.index = g, e ? (g = p.alternate, g !== null ? (g = g.index, g < n ? (p.flags |= 67108866, n) : g) : (p.flags |= 67108866, n)) : (p.flags |= 1048576, n);
      }
      function s(p) {
        return e && p.alternate === null && (p.flags |= 67108866), p;
      }
      function f(p, n, g, y) {
        return n === null || n.tag !== 6 ? (n = Hf(g, p.mode, y), n.return = p, n) : (n = o(n, g), n.return = p, n);
      }
      function i(p, n, g, y) {
        var A = g.type;
        return A === Ll ? h(
          p,
          n,
          g.props.children,
          y,
          g.key
        ) : n !== null && (n.elementType === A || typeof A == "object" && A !== null && A.$$typeof === st && Nt(A) === n.type) ? (n = o(n, g.props), ho(n, g), n.return = p, n) : (n = Ku(
          g.type,
          g.key,
          g.props,
          null,
          p.mode,
          y
        ), ho(n, g), n.return = p, n);
      }
      function r(p, n, g, y) {
        return n === null || n.tag !== 4 || n.stateNode.containerInfo !== g.containerInfo || n.stateNode.implementation !== g.implementation ? (n = Uf(g, p.mode, y), n.return = p, n) : (n = o(n, g.children || []), n.return = p, n);
      }
      function h(p, n, g, y, A) {
        return n === null || n.tag !== 7 ? (n = Gt(
          g,
          p.mode,
          y,
          A
        ), n.return = p, n) : (n = o(n, g), n.return = p, n);
      }
      function L(p, n, g) {
        if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint")
          return n = Hf(
            "" + n,
            p.mode,
            g
          ), n.return = p, n;
        if (typeof n == "object" && n !== null) {
          switch (n.$$typeof) {
            case Iu:
              return g = Ku(
                n.type,
                n.key,
                n.props,
                null,
                p.mode,
                g
              ), ho(g, n), g.return = p, g;
            case bo:
              return n = Uf(
                n,
                p.mode,
                g
              ), n.return = p, n;
            case st:
              return n = Nt(n), L(p, n, g);
          }
          if (xo(n) || po(n))
            return n = Gt(
              n,
              p.mode,
              g,
              null
            ), n.return = p, n;
          if (typeof n.then == "function")
            return L(p, Eu(n), g);
          if (n.$$typeof === _a)
            return L(
              p,
              Ou(p, n),
              g
            );
          Hu(p, n);
        }
        return null;
      }
      function c(p, n, g, y) {
        var A = n !== null ? n.key : null;
        if (typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint")
          return A !== null ? null : f(p, n, "" + g, y);
        if (typeof g == "object" && g !== null) {
          switch (g.$$typeof) {
            case Iu:
              return g.key === A ? i(p, n, g, y) : null;
            case bo:
              return g.key === A ? r(p, n, g, y) : null;
            case st:
              return g = Nt(g), c(p, n, g, y);
          }
          if (xo(g) || po(g))
            return A !== null ? null : h(p, n, g, y, null);
          if (typeof g.then == "function")
            return c(
              p,
              n,
              Eu(g),
              y
            );
          if (g.$$typeof === _a)
            return c(
              p,
              n,
              Ou(p, g),
              y
            );
          Hu(p, g);
        }
        return null;
      }
      function m(p, n, g, y, A) {
        if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
          return p = p.get(g) || null, f(n, p, "" + y, A);
        if (typeof y == "object" && y !== null) {
          switch (y.$$typeof) {
            case Iu:
              return p = p.get(
                y.key === null ? g : y.key
              ) || null, i(n, p, y, A);
            case bo:
              return p = p.get(
                y.key === null ? g : y.key
              ) || null, r(n, p, y, A);
            case st:
              return y = Nt(y), m(
                p,
                n,
                g,
                y,
                A
              );
          }
          if (xo(y) || po(y))
            return p = p.get(g) || null, h(n, p, y, A, null);
          if (typeof y.then == "function")
            return m(
              p,
              n,
              g,
              Eu(y),
              A
            );
          if (y.$$typeof === _a)
            return m(
              p,
              n,
              g,
              Ou(n, y),
              A
            );
          Hu(n, y);
        }
        return null;
      }
      function x(p, n, g, y) {
        for (var A = null, D = null, k = n, M = n = 0, T = null; k !== null && M < g.length; M++) {
          k.index > M ? (T = k, k = null) : T = k.sibling;
          var R = c(
            p,
            k,
            g[M],
            y
          );
          if (R === null) {
            k === null && (k = T);
            break;
          }
          e && k && R.alternate === null && a(p, k), n = u(R, n, M), D === null ? A = R : D.sibling = R, D = R, k = T;
        }
        if (M === g.length)
          return t(p, k), G && Fa(p, M), A;
        if (k === null) {
          for (; M < g.length; M++)
            k = L(p, g[M], y), k !== null && (n = u(
              k,
              n,
              M
            ), D === null ? A = k : D.sibling = k, D = k);
          return G && Fa(p, M), A;
        }
        for (k = l(k); M < g.length; M++)
          T = m(
            k,
            p,
            M,
            g[M],
            y
          ), T !== null && (e && T.alternate !== null && k.delete(
            T.key === null ? M : T.key
          ), n = u(
            T,
            n,
            M
          ), D === null ? A = T : D.sibling = T, D = T);
        return e && k.forEach(function(J) {
          return a(p, J);
        }), G && Fa(p, M), A;
      }
      function b(p, n, g, y) {
        if (g == null) throw Error(C(151));
        for (var A = null, D = null, k = n, M = n = 0, T = null, R = g.next(); k !== null && !R.done; M++, R = g.next()) {
          k.index > M ? (T = k, k = null) : T = k.sibling;
          var J = c(p, k, R.value, y);
          if (J === null) {
            k === null && (k = T);
            break;
          }
          e && k && J.alternate === null && a(p, k), n = u(J, n, M), D === null ? A = J : D.sibling = J, D = J, k = T;
        }
        if (R.done)
          return t(p, k), G && Fa(p, M), A;
        if (k === null) {
          for (; !R.done; M++, R = g.next())
            R = L(p, R.value, y), R !== null && (n = u(R, n, M), D === null ? A = R : D.sibling = R, D = R);
          return G && Fa(p, M), A;
        }
        for (k = l(k); !R.done; M++, R = g.next())
          R = m(k, p, M, R.value, y), R !== null && (e && R.alternate !== null && k.delete(R.key === null ? M : R.key), n = u(R, n, M), D === null ? A = R : D.sibling = R, D = R);
        return e && k.forEach(function(_) {
          return a(p, _);
        }), G && Fa(p, M), A;
      }
      function v(p, n, g, y) {
        if (typeof g == "object" && g !== null && g.type === Ll && g.key === null && (g = g.props.children), typeof g == "object" && g !== null) {
          switch (g.$$typeof) {
            case Iu:
              e: {
                for (var A = g.key; n !== null; ) {
                  if (n.key === A) {
                    if (A = g.type, A === Ll) {
                      if (n.tag === 7) {
                        t(
                          p,
                          n.sibling
                        ), y = o(
                          n,
                          g.props.children
                        ), y.return = p, p = y;
                        break e;
                      }
                    } else if (n.elementType === A || typeof A == "object" && A !== null && A.$$typeof === st && Nt(A) === n.type) {
                      t(
                        p,
                        n.sibling
                      ), y = o(n, g.props), ho(y, g), y.return = p, p = y;
                      break e;
                    }
                    t(p, n);
                    break;
                  } else a(p, n);
                  n = n.sibling;
                }
                g.type === Ll ? (y = Gt(
                  g.props.children,
                  p.mode,
                  y,
                  g.key
                ), y.return = p, p = y) : (y = Ku(
                  g.type,
                  g.key,
                  g.props,
                  null,
                  p.mode,
                  y
                ), ho(y, g), y.return = p, p = y);
              }
              return s(p);
            case bo:
              e: {
                for (A = g.key; n !== null; ) {
                  if (n.key === A)
                    if (n.tag === 4 && n.stateNode.containerInfo === g.containerInfo && n.stateNode.implementation === g.implementation) {
                      t(
                        p,
                        n.sibling
                      ), y = o(n, g.children || []), y.return = p, p = y;
                      break e;
                    } else {
                      t(p, n);
                      break;
                    }
                  else a(p, n);
                  n = n.sibling;
                }
                y = Uf(g, p.mode, y), y.return = p, p = y;
              }
              return s(p);
            case st:
              return g = Nt(g), v(
                p,
                n,
                g,
                y
              );
          }
          if (xo(g))
            return x(
              p,
              n,
              g,
              y
            );
          if (po(g)) {
            if (A = po(g), typeof A != "function") throw Error(C(150));
            return g = A.call(g), b(
              p,
              n,
              g,
              y
            );
          }
          if (typeof g.then == "function")
            return v(
              p,
              n,
              Eu(g),
              y
            );
          if (g.$$typeof === _a)
            return v(
              p,
              n,
              Ou(p, g),
              y
            );
          Hu(p, g);
        }
        return typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint" ? (g = "" + g, n !== null && n.tag === 6 ? (t(p, n.sibling), y = o(n, g), y.return = p, p = y) : (t(p, n), y = Hf(g, p.mode, y), y.return = p, p = y), s(p)) : t(p, n);
      }
      return function(p, n, g, y) {
        try {
          Xo = 0;
          var A = v(
            p,
            n,
            g,
            y
          );
          return Ol = null, A;
        } catch (k) {
          if (k === Zl || k === Ns) throw k;
          var D = Je(29, k, null, p.mode);
          return D.lanes = y, D.return = p, D;
        }
      };
    }
    var Yt = ip(!0), rp = ip(!1), ft = !1;
    function yr(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null
      };
    }
    function Ii(e, a) {
      e = e.updateQueue, a.updateQueue === e && (a.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        callbacks: null
      });
    }
    function wt(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function bt(e, a, t) {
      var l = e.updateQueue;
      if (l === null) return null;
      if (l = l.shared, (V & 2) !== 0) {
        var o = l.pending;
        return o === null ? a.next = a : (a.next = o.next, o.next = a), l.pending = a, a = ns(e), ep(e, null, t), a;
      }
      return qs(e, l, a, t), ns(e);
    }
    function To(e, a, t) {
      if (a = a.updateQueue, a !== null && (a = a.shared, (t & 4194048) !== 0)) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, Ac(e, t);
      }
    }
    function qf(e, a) {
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
    var ki = !1;
    function Bo() {
      if (ki) {
        var e = Rl;
        if (e !== null) throw e;
      }
    }
    function Do(e, a, t, l) {
      ki = !1;
      var o = e.updateQueue;
      ft = !1;
      var u = o.firstBaseUpdate, s = o.lastBaseUpdate, f = o.shared.pending;
      if (f !== null) {
        o.shared.pending = null;
        var i = f, r = i.next;
        i.next = null, s === null ? u = r : s.next = r, s = i;
        var h = e.alternate;
        h !== null && (h = h.updateQueue, f = h.lastBaseUpdate, f !== s && (f === null ? h.firstBaseUpdate = r : f.next = r, h.lastBaseUpdate = i));
      }
      if (u !== null) {
        var L = o.baseState;
        s = 0, h = r = i = null, f = u;
        do {
          var c = f.lane & -536870913, m = c !== f.lane;
          if (m ? (N & c) === c : (l & c) === c) {
            c !== 0 && c === Nl && (ki = !0), h !== null && (h = h.next = {
              lane: 0,
              tag: f.tag,
              payload: f.payload,
              callback: null,
              next: null
            });
            e: {
              var x = e, b = f;
              c = a;
              var v = t;
              switch (b.tag) {
                case 1:
                  if (x = b.payload, typeof x == "function") {
                    L = x.call(v, L, c);
                    break e;
                  }
                  L = x;
                  break e;
                case 3:
                  x.flags = x.flags & -65537 | 128;
                case 0:
                  if (x = b.payload, c = typeof x == "function" ? x.call(v, L, c) : x, c == null) break e;
                  L = ue({}, L, c);
                  break e;
                case 2:
                  ft = !0;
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
            }, h === null ? (r = h = m, i = L) : h = h.next = m, s |= c;
          if (f = f.next, f === null) {
            if (f = o.shared.pending, f === null)
              break;
            m = f, f = m.next, m.next = null, o.lastBaseUpdate = m, o.shared.pending = null;
          }
        } while (!0);
        h === null && (i = L), o.baseState = i, o.firstBaseUpdate = r, o.lastBaseUpdate = h, u === null && (o.shared.lanes = 0), Tt |= s, e.lanes = s, e.memoizedState = L;
      }
    }
    function np(e, a) {
      if (typeof e != "function")
        throw Error(C(191, e));
      e.call(a);
    }
    function dp(e, a) {
      var t = e.callbacks;
      if (t !== null)
        for (e.callbacks = null, e = 0; e < t.length; e++)
          np(t[e], a);
    }
    var Pl = Ra(null), ms = Ra(0);
    function bd(e, a) {
      e = $a, ee(ms, e), ee(Pl, a), $a = e | a.baseLanes;
    }
    function Ai() {
      ee(ms, $a), ee(Pl, Pl.current);
    }
    function wr() {
      $a = ms.current, ke(Pl), ke(ms);
    }
    var ua = Ra(null), ha = null;
    function rt(e) {
      var a = e.alternate;
      ee(ce, ce.current & 1), ee(ua, e), ha === null && (a === null || Pl.current !== null || a.memoizedState !== null) && (ha = e);
    }
    function Mi(e) {
      ee(ce, ce.current), ee(ua, e), ha === null && (ha = e);
    }
    function cp(e) {
      e.tag === 22 ? (ee(ce, ce.current), ee(ua, e), ha === null && (ha = e)) : nt(e);
    }
    function nt() {
      ee(ce, ce.current), ee(ua, ua.current);
    }
    function Qe(e) {
      ke(ua), ha === e && (ha = null), ke(ce);
    }
    var ce = Ra(0);
    function hs(e) {
      for (var a = e; a !== null; ) {
        if (a.tag === 13) {
          var t = a.memoizedState;
          if (t !== null && (t = t.dehydrated, t === null || Ki(t) || Yi(t)))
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
    var Za = 0, H = null, Q = null, ge = null, gs = !1, El = !1, jt = !1, Ls = 0, Vo = 0, Hl = null, tg = 0;
    function re() {
      throw Error(C(321));
    }
    function br(e, a) {
      if (a === null) return !1;
      for (var t = 0; t < a.length && t < e.length; t++)
        if (!oa(e[t], a[t])) return !1;
      return !0;
    }
    function xr(e, a, t, l, o, u) {
      return Za = u, H = a, a.memoizedState = null, a.updateQueue = null, a.lanes = 0, O.H = e === null || e.memoizedState === null ? _p : Rr, jt = !1, u = t(l, o), jt = !1, El && (u = mp(
        a,
        t,
        l,
        o
      )), pp(e), u;
    }
    function pp(e) {
      O.H = Wo;
      var a = Q !== null && Q.next !== null;
      if (Za = 0, ge = Q = H = null, gs = !1, Vo = 0, Hl = null, a) throw Error(C(300));
      e === null || we || (e = e.dependencies, e !== null && cs(e) && (we = !0));
    }
    function mp(e, a, t, l) {
      H = e;
      var o = 0;
      do {
        if (El && (Hl = null), Vo = 0, El = !1, 25 <= o) throw Error(C(301));
        if (o += 1, ge = Q = null, e.updateQueue != null) {
          var u = e.updateQueue;
          u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
        }
        O.H = Xp, u = a(t, l);
      } while (El);
      return u;
    }
    function lg() {
      var e = O.H, a = e.useState()[0];
      return a = typeof a.then == "function" ? uu(a) : a, e = e.useState()[0], (Q !== null ? Q.memoizedState : null) !== e && (H.flags |= 1024), a;
    }
    function Sr() {
      var e = Ls !== 0;
      return Ls = 0, e;
    }
    function Cr(e, a, t) {
      a.updateQueue = e.updateQueue, a.flags &= -2053, e.lanes &= ~t;
    }
    function vr(e) {
      if (gs) {
        for (e = e.memoizedState; e !== null; ) {
          var a = e.queue;
          a !== null && (a.pending = null), e = e.next;
        }
        gs = !1;
      }
      Za = 0, ge = Q = H = null, El = !1, Vo = Ls = 0, Hl = null;
    }
    function Pe() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return ge === null ? H.memoizedState = ge = e : ge = ge.next = e, ge;
    }
    function pe() {
      if (Q === null) {
        var e = H.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = Q.next;
      var a = ge === null ? H.memoizedState : ge.next;
      if (a !== null)
        ge = a, Q = e;
      else {
        if (e === null)
          throw H.alternate === null ? Error(C(467)) : Error(C(310));
        Q = e, e = {
          memoizedState: Q.memoizedState,
          baseState: Q.baseState,
          baseQueue: Q.baseQueue,
          queue: Q.queue,
          next: null
        }, ge === null ? H.memoizedState = ge = e : ge = ge.next = e;
      }
      return ge;
    }
    function Ps() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function uu(e) {
      var a = Vo;
      return Vo += 1, Hl === null && (Hl = []), e = fp(Hl, e, a), a = H, (ge === null ? a.memoizedState : ge.next) === null && (a = a.alternate, O.H = a === null || a.memoizedState === null ? _p : Rr), e;
    }
    function Fs(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return uu(e);
        if (e.$$typeof === _a) return Re(e);
      }
      throw Error(C(438, String(e)));
    }
    function Ir(e) {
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
      if (a == null && (a = { data: [], index: 0 }), t === null && (t = Ps(), H.updateQueue = t), t.memoCache = a, t = a.data[a.index], t === void 0)
        for (t = a.data[a.index] = Array(e), l = 0; l < e; l++)
          t[l] = G1;
      return a.index++, t;
    }
    function Qa(e, a) {
      return typeof a == "function" ? a(e) : a;
    }
    function ju(e) {
      var a = pe();
      return kr(a, Q, e);
    }
    function kr(e, a, t) {
      var l = e.queue;
      if (l === null) throw Error(C(311));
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
        var f = s = null, i = null, r = a, h = !1;
        do {
          var L = r.lane & -536870913;
          if (L !== r.lane ? (N & L) === L : (Za & L) === L) {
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
              }), L === Nl && (h = !0);
            else if ((Za & c) === c) {
              r = r.next, c === Nl && (h = !0);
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
              }, i === null ? (f = i = L, s = u) : i = i.next = L, H.lanes |= c, Tt |= c;
            L = r.action, jt && t(u, L), u = r.hasEagerState ? r.eagerState : t(u, L);
          } else
            c = {
              lane: L,
              revertLane: r.revertLane,
              gesture: r.gesture,
              action: r.action,
              hasEagerState: r.hasEagerState,
              eagerState: r.eagerState,
              next: null
            }, i === null ? (f = i = c, s = u) : i = i.next = c, H.lanes |= L, Tt |= L;
          r = r.next;
        } while (r !== null && r !== a);
        if (i === null ? s = u : i.next = f, !oa(u, e.memoizedState) && (we = !0, h && (t = Rl, t !== null)))
          throw t;
        e.memoizedState = u, e.baseState = s, e.baseQueue = i, l.lastRenderedState = u;
      }
      return o === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
    }
    function Nf(e) {
      var a = pe(), t = a.queue;
      if (t === null) throw Error(C(311));
      t.lastRenderedReducer = e;
      var l = t.dispatch, o = t.pending, u = a.memoizedState;
      if (o !== null) {
        t.pending = null;
        var s = o = o.next;
        do
          u = e(u, s.action), s = s.next;
        while (s !== o);
        oa(u, a.memoizedState) || (we = !0), a.memoizedState = u, a.baseQueue === null && (a.baseState = u), t.lastRenderedState = u;
      }
      return [u, l];
    }
    function hp(e, a, t) {
      var l = H, o = pe(), u = G;
      if (u) {
        if (t === void 0) throw Error(C(407));
        t = t();
      } else t = a();
      var s = !oa(
        (Q || o).memoizedState,
        t
      );
      if (s && (o.memoizedState = t, we = !0), o = o.queue, Ar(yp.bind(null, l, o, e), [
        e
      ]), o.getSnapshot !== a || s || ge !== null && ge.memoizedState.tag & 1) {
        if (l.flags |= 2048, Fl(
          9,
          { destroy: void 0 },
          Lp.bind(
            null,
            l,
            o,
            t,
            a
          ),
          null
        ), $ === null) throw Error(C(349));
        u || (Za & 127) !== 0 || gp(l, a, t);
      }
      return t;
    }
    function gp(e, a, t) {
      e.flags |= 16384, e = { getSnapshot: a, value: t }, a = H.updateQueue, a === null ? (a = Ps(), H.updateQueue = a, a.stores = [e]) : (t = a.stores, t === null ? a.stores = [e] : t.push(e));
    }
    function Lp(e, a, t, l) {
      a.value = t, a.getSnapshot = l, wp(a) && bp(e);
    }
    function yp(e, a, t) {
      return t(function() {
        wp(a) && bp(e);
      });
    }
    function wp(e) {
      var a = e.getSnapshot;
      e = e.value;
      try {
        var t = a();
        return !oa(e, t);
      } catch {
        return !0;
      }
    }
    function bp(e) {
      var a = el(e, 2);
      a !== null && We(a, e, 2);
    }
    function Ti(e) {
      var a = Pe();
      if (typeof e == "function") {
        var t = e;
        if (e = t(), jt) {
          ct(!0);
          try {
            t();
          } finally {
            ct(!1);
          }
        }
      }
      return a.memoizedState = a.baseState = e, a.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Qa,
        lastRenderedState: e
      }, a;
    }
    function xp(e, a, t, l) {
      return e.baseState = t, kr(
        e,
        Q,
        typeof l == "function" ? l : Qa
      );
    }
    function og(e, a, t, l, o) {
      if (_s(e)) throw Error(C(485));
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
        O.T !== null ? t(!0) : u.isTransition = !1, l(u), t = a.pending, t === null ? (u.next = a.pending = u, Sp(a, u)) : (u.next = t.next, a.pending = t.next = u);
      }
    }
    function Sp(e, a) {
      var t = a.action, l = a.payload, o = e.state;
      if (a.isTransition) {
        var u = O.T, s = {};
        O.T = s;
        try {
          var f = t(o, l), i = O.S;
          i !== null && i(s, f), xd(e, a, f);
        } catch (r) {
          Bi(e, a, r);
        } finally {
          u !== null && s.types !== null && (u.types = s.types), O.T = u;
        }
      } else
        try {
          u = t(o, l), xd(e, a, u);
        } catch (r) {
          Bi(e, a, r);
        }
    }
    function xd(e, a, t) {
      t !== null && typeof t == "object" && typeof t.then == "function" ? t.then(
        function(l) {
          Sd(e, a, l);
        },
        function(l) {
          return Bi(e, a, l);
        }
      ) : Sd(e, a, t);
    }
    function Sd(e, a, t) {
      a.status = "fulfilled", a.value = t, Cp(a), e.state = t, a = e.pending, a !== null && (t = a.next, t === a ? e.pending = null : (t = t.next, a.next = t, Sp(e, t)));
    }
    function Bi(e, a, t) {
      var l = e.pending;
      if (e.pending = null, l !== null) {
        l = l.next;
        do
          a.status = "rejected", a.reason = t, Cp(a), a = a.next;
        while (a !== l);
      }
      e.action = null;
    }
    function Cp(e) {
      e = e.listeners;
      for (var a = 0; a < e.length; a++) (0, e[a])();
    }
    function vp(e, a) {
      return a;
    }
    function Cd(e, a) {
      if (G) {
        var t = $.formState;
        if (t !== null) {
          e: {
            var l = H;
            if (G) {
              if (oe) {
                a: {
                  for (var o = oe, u = ma; o.nodeType !== 8; ) {
                    if (!u) {
                      o = null;
                      break a;
                    }
                    if (o = ga(
                      o.nextSibling
                    ), o === null) {
                      o = null;
                      break a;
                    }
                  }
                  u = o.data, o = u === "F!" || u === "F" ? o : null;
                }
                if (o) {
                  oe = ga(
                    o.nextSibling
                  ), l = o.data === "F!";
                  break e;
                }
              }
              At(l);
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
        lastRenderedReducer: vp,
        lastRenderedState: a
      }, t.queue = l, t = Pp.bind(
        null,
        H,
        l
      ), l.dispatch = t, l = Ti(!1), u = Dr.bind(
        null,
        H,
        !1,
        l.queue
      ), l = Pe(), o = {
        state: a,
        dispatch: null,
        action: e,
        pending: null
      }, l.queue = o, t = og.bind(
        null,
        H,
        o,
        u,
        t
      ), o.dispatch = t, l.memoizedState = e, [a, t, !1];
    }
    function vd(e) {
      var a = pe();
      return Ip(a, Q, e);
    }
    function Ip(e, a, t) {
      if (a = kr(
        e,
        a,
        vp
      )[0], e = ju(Qa)[0], typeof a == "object" && a !== null && typeof a.then == "function")
        try {
          var l = uu(a);
        } catch (s) {
          throw s === Zl ? Ns : s;
        }
      else l = a;
      a = pe();
      var o = a.queue, u = o.dispatch;
      return t !== a.memoizedState && (H.flags |= 2048, Fl(
        9,
        { destroy: void 0 },
        ug.bind(null, o, t),
        null
      )), [l, u, e];
    }
    function ug(e, a) {
      e.action = a;
    }
    function Id(e) {
      var a = pe(), t = Q;
      if (t !== null)
        return Ip(a, t, e);
      pe(), a = a.memoizedState, t = pe();
      var l = t.queue.dispatch;
      return t.memoizedState = e, [a, l, !1];
    }
    function Fl(e, a, t, l) {
      return e = { tag: e, create: t, deps: l, inst: a, next: null }, a = H.updateQueue, a === null && (a = Ps(), H.updateQueue = a), t = a.lastEffect, t === null ? a.lastEffect = e.next = e : (l = t.next, t.next = e, e.next = l, a.lastEffect = e), e;
    }
    function kp() {
      return pe().memoizedState;
    }
    function Zu(e, a, t, l) {
      var o = Pe();
      H.flags |= e, o.memoizedState = Fl(
        1 | a,
        { destroy: void 0 },
        t,
        l === void 0 ? null : l
      );
    }
    function Gs(e, a, t, l) {
      var o = pe();
      l = l === void 0 ? null : l;
      var u = o.memoizedState.inst;
      Q !== null && l !== null && br(l, Q.memoizedState.deps) ? o.memoizedState = Fl(a, u, t, l) : (H.flags |= e, o.memoizedState = Fl(
        1 | a,
        u,
        t,
        l
      ));
    }
    function kd(e, a) {
      Zu(8390656, 8, e, a);
    }
    function Ar(e, a) {
      Gs(2048, 8, e, a);
    }
    function sg(e) {
      H.flags |= 4;
      var a = H.updateQueue;
      if (a === null)
        a = Ps(), H.updateQueue = a, a.events = [e];
      else {
        var t = a.events;
        t === null ? a.events = [e] : t.push(e);
      }
    }
    function Ap(e) {
      var a = pe().memoizedState;
      return sg({ ref: a, nextImpl: e }), function() {
        if ((V & 2) !== 0) throw Error(C(440));
        return a.impl.apply(void 0, arguments);
      };
    }
    function Mp(e, a) {
      return Gs(4, 2, e, a);
    }
    function Tp(e, a) {
      return Gs(4, 4, e, a);
    }
    function Bp(e, a) {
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
    function Dp(e, a, t) {
      t = t != null ? t.concat([e]) : null, Gs(4, 4, Bp.bind(null, a, e), t);
    }
    function Mr() {
    }
    function Rp(e, a) {
      var t = pe();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      return a !== null && br(a, l[1]) ? l[0] : (t.memoizedState = [e, a], e);
    }
    function Op(e, a) {
      var t = pe();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      if (a !== null && br(a, l[1]))
        return l[0];
      if (l = e(), jt) {
        ct(!0);
        try {
          e();
        } finally {
          ct(!1);
        }
      }
      return t.memoizedState = [l, a], l;
    }
    function Tr(e, a, t) {
      return t === void 0 || (Za & 1073741824) !== 0 && (N & 261930) === 0 ? e.memoizedState = a : (e.memoizedState = t, e = xm(), H.lanes |= e, Tt |= e, t);
    }
    function Ep(e, a, t, l) {
      return oa(t, a) ? t : Pl.current !== null ? (e = Tr(e, t, l), oa(e, a) || (we = !0), e) : (Za & 42) === 0 || (Za & 1073741824) !== 0 && (N & 261930) === 0 ? (we = !0, e.memoizedState = t) : (e = xm(), H.lanes |= e, Tt |= e, a);
    }
    function Hp(e, a, t, l, o) {
      var u = W.p;
      W.p = u !== 0 && 8 > u ? u : 8;
      var s = O.T, f = {};
      O.T = f, Dr(e, !1, a, t);
      try {
        var i = o(), r = O.S;
        if (r !== null && r(f, i), i !== null && typeof i == "object" && typeof i.then == "function") {
          var h = ag(
            i,
            l
          );
          Ro(
            e,
            a,
            h,
            la(e)
          );
        } else
          Ro(
            e,
            a,
            l,
            la(e)
          );
      } catch (L) {
        Ro(
          e,
          a,
          { then: function() {
          }, status: "rejected", reason: L },
          la()
        );
      } finally {
        W.p = u, s !== null && f.types !== null && (s.types = f.types), O.T = s;
      }
    }
    function fg() {
    }
    function Di(e, a, t, l) {
      if (e.tag !== 5) throw Error(C(476));
      var o = Up(e).queue;
      Hp(
        e,
        o,
        a,
        Ft,
        t === null ? fg : function() {
          return zp(e), t(l);
        }
      );
    }
    function Up(e) {
      var a = e.memoizedState;
      if (a !== null) return a;
      a = {
        memoizedState: Ft,
        baseState: Ft,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Qa,
          lastRenderedState: Ft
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
          lastRenderedReducer: Qa,
          lastRenderedState: t
        },
        next: null
      }, e.memoizedState = a, e = e.alternate, e !== null && (e.memoizedState = a), a;
    }
    function zp(e) {
      var a = Up(e);
      a.next === null && (a = e.alternate.memoizedState), Ro(
        e,
        a.next.queue,
        {},
        la()
      );
    }
    function Br() {
      return Re(jo);
    }
    function qp() {
      return pe().memoizedState;
    }
    function Np() {
      return pe().memoizedState;
    }
    function ig(e) {
      for (var a = e.return; a !== null; ) {
        switch (a.tag) {
          case 24:
          case 3:
            var t = la();
            e = wt(t);
            var l = bt(a, e, t);
            l !== null && (We(l, a, t), To(l, a, t)), a = { cache: hr() }, e.payload = a;
            return;
        }
        a = a.return;
      }
    }
    function rg(e, a, t) {
      var l = la();
      t = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, _s(e) ? Fp(a, t) : (t = dr(e, a, t, l), t !== null && (We(t, e, l), Gp(t, a, l)));
    }
    function Pp(e, a, t) {
      var l = la();
      Ro(e, a, t, l);
    }
    function Ro(e, a, t, l) {
      var o = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (_s(e)) Fp(a, o);
      else {
        var u = e.alternate;
        if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = a.lastRenderedReducer, u !== null))
          try {
            var s = a.lastRenderedState, f = u(s, t);
            if (o.hasEagerState = !0, o.eagerState = f, oa(f, s))
              return qs(e, a, o, 0), $ === null && zs(), !1;
          } catch {
          }
        if (t = dr(e, a, o, l), t !== null)
          return We(t, e, l), Gp(t, a, l), !0;
      }
      return !1;
    }
    function Dr(e, a, t, l) {
      if (l = {
        lane: 2,
        revertLane: Pr(),
        gesture: null,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, _s(e)) {
        if (a) throw Error(C(479));
      } else
        a = dr(
          e,
          t,
          l,
          2
        ), a !== null && We(a, e, 2);
    }
    function _s(e) {
      var a = e.alternate;
      return e === H || a !== null && a === H;
    }
    function Fp(e, a) {
      El = gs = !0;
      var t = e.pending;
      t === null ? a.next = a : (a.next = t.next, t.next = a), e.pending = a;
    }
    function Gp(e, a, t) {
      if ((t & 4194048) !== 0) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, Ac(e, t);
      }
    }
    var Wo = {
      readContext: Re,
      use: Fs,
      useCallback: re,
      useContext: re,
      useEffect: re,
      useImperativeHandle: re,
      useLayoutEffect: re,
      useInsertionEffect: re,
      useMemo: re,
      useReducer: re,
      useRef: re,
      useState: re,
      useDebugValue: re,
      useDeferredValue: re,
      useTransition: re,
      useSyncExternalStore: re,
      useId: re,
      useHostTransitionStatus: re,
      useFormState: re,
      useActionState: re,
      useOptimistic: re,
      useMemoCache: re,
      useCacheRefresh: re
    };
    Wo.useEffectEvent = re;
    var _p = {
      readContext: Re,
      use: Fs,
      useCallback: function(e, a) {
        return Pe().memoizedState = [
          e,
          a === void 0 ? null : a
        ], e;
      },
      useContext: Re,
      useEffect: kd,
      useImperativeHandle: function(e, a, t) {
        t = t != null ? t.concat([e]) : null, Zu(
          4194308,
          4,
          Bp.bind(null, a, e),
          t
        );
      },
      useLayoutEffect: function(e, a) {
        return Zu(4194308, 4, e, a);
      },
      useInsertionEffect: function(e, a) {
        Zu(4, 2, e, a);
      },
      useMemo: function(e, a) {
        var t = Pe();
        a = a === void 0 ? null : a;
        var l = e();
        if (jt) {
          ct(!0);
          try {
            e();
          } finally {
            ct(!1);
          }
        }
        return t.memoizedState = [l, a], l;
      },
      useReducer: function(e, a, t) {
        var l = Pe();
        if (t !== void 0) {
          var o = t(a);
          if (jt) {
            ct(!0);
            try {
              t(a);
            } finally {
              ct(!1);
            }
          }
        } else o = a;
        return l.memoizedState = l.baseState = o, e = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: o
        }, l.queue = e, e = e.dispatch = rg.bind(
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
        e = Ti(e);
        var a = e.queue, t = Pp.bind(null, H, a);
        return a.dispatch = t, [e.memoizedState, t];
      },
      useDebugValue: Mr,
      useDeferredValue: function(e, a) {
        var t = Pe();
        return Tr(t, e, a);
      },
      useTransition: function() {
        var e = Ti(!1);
        return e = Hp.bind(
          null,
          H,
          e.queue,
          !0,
          !1
        ), Pe().memoizedState = e, [!1, e];
      },
      useSyncExternalStore: function(e, a, t) {
        var l = H, o = Pe();
        if (G) {
          if (t === void 0)
            throw Error(C(407));
          t = t();
        } else {
          if (t = a(), $ === null)
            throw Error(C(349));
          (N & 127) !== 0 || gp(l, a, t);
        }
        o.memoizedState = t;
        var u = { value: t, getSnapshot: a };
        return o.queue = u, kd(yp.bind(null, l, u, e), [
          e
        ]), l.flags |= 2048, Fl(
          9,
          { destroy: void 0 },
          Lp.bind(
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
        if (G) {
          var t = Ta, l = Ma;
          t = (l & ~(1 << 32 - ta(l) - 1)).toString(32) + t, a = "_" + a + "R_" + t, t = Ls++, 0 < t && (a += "H" + t.toString(32)), a += "_";
        } else
          t = tg++, a = "_" + a + "r_" + t.toString(32) + "_";
        return e.memoizedState = a;
      },
      useHostTransitionStatus: Br,
      useFormState: Cd,
      useActionState: Cd,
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
        return a.queue = t, a = Dr.bind(
          null,
          H,
          !0,
          t
        ), t.dispatch = a, [e, a];
      },
      useMemoCache: Ir,
      useCacheRefresh: function() {
        return Pe().memoizedState = ig.bind(
          null,
          H
        );
      },
      useEffectEvent: function(e) {
        var a = Pe(), t = { impl: e };
        return a.memoizedState = t, function() {
          if ((V & 2) !== 0)
            throw Error(C(440));
          return t.impl.apply(void 0, arguments);
        };
      }
    }, Rr = {
      readContext: Re,
      use: Fs,
      useCallback: Rp,
      useContext: Re,
      useEffect: Ar,
      useImperativeHandle: Dp,
      useInsertionEffect: Mp,
      useLayoutEffect: Tp,
      useMemo: Op,
      useReducer: ju,
      useRef: kp,
      useState: function() {
        return ju(Qa);
      },
      useDebugValue: Mr,
      useDeferredValue: function(e, a) {
        var t = pe();
        return Ep(
          t,
          Q.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = ju(Qa)[0], a = pe().memoizedState;
        return [
          typeof e == "boolean" ? e : uu(e),
          a
        ];
      },
      useSyncExternalStore: hp,
      useId: qp,
      useHostTransitionStatus: Br,
      useFormState: vd,
      useActionState: vd,
      useOptimistic: function(e, a) {
        var t = pe();
        return xp(t, Q, e, a);
      },
      useMemoCache: Ir,
      useCacheRefresh: Np
    };
    Rr.useEffectEvent = Ap;
    var Xp = {
      readContext: Re,
      use: Fs,
      useCallback: Rp,
      useContext: Re,
      useEffect: Ar,
      useImperativeHandle: Dp,
      useInsertionEffect: Mp,
      useLayoutEffect: Tp,
      useMemo: Op,
      useReducer: Nf,
      useRef: kp,
      useState: function() {
        return Nf(Qa);
      },
      useDebugValue: Mr,
      useDeferredValue: function(e, a) {
        var t = pe();
        return Q === null ? Tr(t, e, a) : Ep(
          t,
          Q.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = Nf(Qa)[0], a = pe().memoizedState;
        return [
          typeof e == "boolean" ? e : uu(e),
          a
        ];
      },
      useSyncExternalStore: hp,
      useId: qp,
      useHostTransitionStatus: Br,
      useFormState: Id,
      useActionState: Id,
      useOptimistic: function(e, a) {
        var t = pe();
        return Q !== null ? xp(t, Q, e, a) : (t.baseState = e, [e, t.queue.dispatch]);
      },
      useMemoCache: Ir,
      useCacheRefresh: Np
    };
    Xp.useEffectEvent = Ap;
    function Pf(e, a, t, l) {
      a = e.memoizedState, t = t(l, a), t = t == null ? a : ue({}, a, t), e.memoizedState = t, e.lanes === 0 && (e.updateQueue.baseState = t);
    }
    var Ri = {
      enqueueSetState: function(e, a, t) {
        e = e._reactInternals;
        var l = la(), o = wt(l);
        o.payload = a, t != null && (o.callback = t), a = bt(e, o, l), a !== null && (We(a, e, l), To(a, e, l));
      },
      enqueueReplaceState: function(e, a, t) {
        e = e._reactInternals;
        var l = la(), o = wt(l);
        o.tag = 1, o.payload = a, t != null && (o.callback = t), a = bt(e, o, l), a !== null && (We(a, e, l), To(a, e, l));
      },
      enqueueForceUpdate: function(e, a) {
        e = e._reactInternals;
        var t = la(), l = wt(t);
        l.tag = 2, a != null && (l.callback = a), a = bt(e, l, t), a !== null && (We(a, e, t), To(a, e, t));
      }
    };
    function Ad(e, a, t, l, o, u, s) {
      return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, s) : a.prototype && a.prototype.isPureReactComponent ? !Fo(t, l) || !Fo(o, u) : !0;
    }
    function Md(e, a, t, l) {
      e = a.state, typeof a.componentWillReceiveProps == "function" && a.componentWillReceiveProps(t, l), typeof a.UNSAFE_componentWillReceiveProps == "function" && a.UNSAFE_componentWillReceiveProps(t, l), a.state !== e && Ri.enqueueReplaceState(a, a.state, null);
    }
    function Zt(e, a) {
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
    function Vp(e) {
      rs(e);
    }
    function Wp(e) {
      console.error(e);
    }
    function Kp(e) {
      rs(e);
    }
    function ys(e, a) {
      try {
        var t = e.onUncaughtError;
        t(a.value, { componentStack: a.stack });
      } catch (l) {
        setTimeout(function() {
          throw l;
        });
      }
    }
    function Td(e, a, t) {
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
    function Oi(e, a, t) {
      return t = wt(t), t.tag = 3, t.payload = { element: null }, t.callback = function() {
        ys(e, a);
      }, t;
    }
    function Yp(e) {
      return e = wt(e), e.tag = 3, e;
    }
    function jp(e, a, t, l) {
      var o = t.type.getDerivedStateFromError;
      if (typeof o == "function") {
        var u = l.value;
        e.payload = function() {
          return o(u);
        }, e.callback = function() {
          Td(a, t, l);
        };
      }
      var s = t.stateNode;
      s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
        Td(a, t, l), typeof o != "function" && (xt === null ? xt = /* @__PURE__ */ new Set([this]) : xt.add(this));
        var f = l.stack;
        this.componentDidCatch(l.value, {
          componentStack: f !== null ? f : ""
        });
      });
    }
    function ng(e, a, t, l, o) {
      if (t.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
        if (a = t.alternate, a !== null && jl(
          a,
          t,
          o,
          !0
        ), t = ua.current, t !== null) {
          switch (t.tag) {
            case 31:
            case 13:
              return ha === null ? Cs() : t.alternate === null && ne === 0 && (ne = 3), t.flags &= -257, t.flags |= 65536, t.lanes = o, l === ps ? t.flags |= 16384 : (a = t.updateQueue, a === null ? t.updateQueue = /* @__PURE__ */ new Set([l]) : a.add(l), Qf(e, l, o)), !1;
            case 22:
              return t.flags |= 65536, l === ps ? t.flags |= 16384 : (a = t.updateQueue, a === null ? (a = {
                transitions: null,
                markerInstances: null,
                retryQueue: /* @__PURE__ */ new Set([l])
              }, t.updateQueue = a) : (t = a.retryQueue, t === null ? a.retryQueue = /* @__PURE__ */ new Set([l]) : t.add(l)), Qf(e, l, o)), !1;
          }
          throw Error(C(435, t.tag));
        }
        return Qf(e, l, o), Cs(), !1;
      }
      if (G)
        return a = ua.current, a !== null ? ((a.flags & 65536) === 0 && (a.flags |= 256), a.flags |= 65536, a.lanes = o, l !== bi && (e = Error(C(422), { cause: l }), _o(pa(e, t)))) : (l !== bi && (a = Error(C(423), {
          cause: l
        }), _o(
          pa(a, t)
        )), e = e.current.alternate, e.flags |= 65536, o &= -o, e.lanes |= o, l = pa(l, t), o = Oi(
          e.stateNode,
          l,
          o
        ), qf(e, o), ne !== 4 && (ne = 2)), !1;
      var u = Error(C(520), { cause: l });
      if (u = pa(u, t), Ho === null ? Ho = [u] : Ho.push(u), ne !== 4 && (ne = 2), a === null) return !0;
      l = pa(l, t), t = a;
      do {
        switch (t.tag) {
          case 3:
            return t.flags |= 65536, e = o & -o, t.lanes |= e, e = Oi(t.stateNode, l, e), qf(t, e), !1;
          case 1:
            if (a = t.type, u = t.stateNode, (t.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (xt === null || !xt.has(u))))
              return t.flags |= 65536, o &= -o, t.lanes |= o, o = Yp(o), jp(
                o,
                e,
                t,
                l
              ), qf(t, o), !1;
        }
        t = t.return;
      } while (t !== null);
      return !1;
    }
    var Or = Error(C(461)), we = !1;
    function Te(e, a, t, l) {
      a.child = e === null ? rp(a, null, t, l) : Yt(
        a,
        e.child,
        t,
        l
      );
    }
    function Bd(e, a, t, l, o) {
      t = t.render;
      var u = a.ref;
      if ("ref" in l) {
        var s = {};
        for (var f in l)
          f !== "ref" && (s[f] = l[f]);
      } else s = l;
      return Kt(a), l = xr(
        e,
        a,
        t,
        s,
        u,
        o
      ), f = Sr(), e !== null && !we ? (Cr(e, a, o), Ja(e, a, o)) : (G && f && pr(a), a.flags |= 1, Te(e, a, l, o), a.child);
    }
    function Dd(e, a, t, l, o) {
      if (e === null) {
        var u = t.type;
        return typeof u == "function" && !cr(u) && u.defaultProps === void 0 && t.compare === null ? (a.tag = 15, a.type = u, Zp(
          e,
          a,
          u,
          l,
          o
        )) : (e = Ku(
          t.type,
          null,
          l,
          a,
          a.mode,
          o
        ), e.ref = a.ref, e.return = a, a.child = e);
      }
      if (u = e.child, !Er(e, o)) {
        var s = u.memoizedProps;
        if (t = t.compare, t = t !== null ? t : Fo, t(s, l) && e.ref === a.ref)
          return Ja(e, a, o);
      }
      return a.flags |= 1, e = Wa(u, l), e.ref = a.ref, e.return = a, a.child = e;
    }
    function Zp(e, a, t, l, o) {
      if (e !== null) {
        var u = e.memoizedProps;
        if (Fo(u, l) && e.ref === a.ref)
          if (we = !1, a.pendingProps = l = u, Er(e, o))
            (e.flags & 131072) !== 0 && (we = !0);
          else
            return a.lanes = e.lanes, Ja(e, a, o);
      }
      return Ei(
        e,
        a,
        t,
        l,
        o
      );
    }
    function Qp(e, a, t, l) {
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
          return Rd(
            e,
            a,
            u,
            t,
            l
          );
        }
        if ((t & 536870912) !== 0)
          a.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Yu(
            a,
            u !== null ? u.cachePool : null
          ), u !== null ? bd(a, u) : Ai(), cp(a);
        else
          return l = a.lanes = 536870912, Rd(
            e,
            a,
            u !== null ? u.baseLanes | t : t,
            t,
            l
          );
      } else
        u !== null ? (Yu(a, u.cachePool), bd(a, u), nt(a), a.memoizedState = null) : (e !== null && Yu(a, null), Ai(), nt(a));
      return Te(e, a, o, t), a.child;
    }
    function Co(e, a) {
      return e !== null && e.tag === 22 || a.stateNode !== null || (a.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), a.sibling;
    }
    function Rd(e, a, t, l, o) {
      var u = gr();
      return u = u === null ? null : { parent: ye._currentValue, pool: u }, a.memoizedState = {
        baseLanes: t,
        cachePool: u
      }, e !== null && Yu(a, null), Ai(), cp(a), e !== null && jl(e, a, l, !0), a.childLanes = o, null;
    }
    function Qu(e, a) {
      return a = ws(
        { mode: a.mode, children: a.children },
        e.mode
      ), a.ref = e.ref, e.child = a, a.return = e, a;
    }
    function Od(e, a, t) {
      return Yt(a, e.child, null, t), e = Qu(a, a.pendingProps), e.flags |= 2, Qe(a), a.memoizedState = null, e;
    }
    function dg(e, a, t) {
      var l = a.pendingProps, o = (a.flags & 128) !== 0;
      if (a.flags &= -129, e === null) {
        if (G) {
          if (l.mode === "hidden")
            return e = Qu(a, l), a.lanes = 536870912, Co(null, e);
          if (Mi(a), (e = oe) ? (e = _m(
            e,
            ma
          ), e = e !== null && e.data === "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: kt !== null ? { id: Ma, overflow: Ta } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = tp(e), t.return = a, a.child = t, De = a, oe = null)) : e = null, e === null) throw At(a);
          return a.lanes = 536870912, null;
        }
        return Qu(a, l);
      }
      var u = e.memoizedState;
      if (u !== null) {
        var s = u.dehydrated;
        if (Mi(a), o)
          if (a.flags & 256)
            a.flags &= -257, a = Od(
              e,
              a,
              t
            );
          else if (a.memoizedState !== null)
            a.child = e.child, a.flags |= 128, a = null;
          else throw Error(C(558));
        else if (we || jl(e, a, t, !1), o = (t & e.childLanes) !== 0, we || o) {
          if (l = $, l !== null && (s = Mc(l, t), s !== 0 && s !== u.retryLane))
            throw u.retryLane = s, el(e, s), We(l, e, s), Or;
          Cs(), a = Od(
            e,
            a,
            t
          );
        } else
          e = u.treeContext, oe = ga(s.nextSibling), De = a, G = !0, yt = null, ma = !1, e !== null && op(a, e), a = Qu(a, l), a.flags |= 4096;
        return a;
      }
      return e = Wa(e.child, {
        mode: l.mode,
        children: l.children
      }), e.ref = a.ref, a.child = e, e.return = a, e;
    }
    function Ju(e, a) {
      var t = a.ref;
      if (t === null)
        e !== null && e.ref !== null && (a.flags |= 4194816);
      else {
        if (typeof t != "function" && typeof t != "object")
          throw Error(C(284));
        (e === null || e.ref !== t) && (a.flags |= 4194816);
      }
    }
    function Ei(e, a, t, l, o) {
      return Kt(a), t = xr(
        e,
        a,
        t,
        l,
        void 0,
        o
      ), l = Sr(), e !== null && !we ? (Cr(e, a, o), Ja(e, a, o)) : (G && l && pr(a), a.flags |= 1, Te(e, a, t, o), a.child);
    }
    function Ed(e, a, t, l, o, u) {
      return Kt(a), a.updateQueue = null, t = mp(
        a,
        l,
        t,
        o
      ), pp(e), l = Sr(), e !== null && !we ? (Cr(e, a, u), Ja(e, a, u)) : (G && l && pr(a), a.flags |= 1, Te(e, a, t, u), a.child);
    }
    function Hd(e, a, t, l, o) {
      if (Kt(a), a.stateNode === null) {
        var u = Il, s = t.contextType;
        typeof s == "object" && s !== null && (u = Re(s)), u = new t(l, u), a.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Ri, a.stateNode = u, u._reactInternals = a, u = a.stateNode, u.props = l, u.state = a.memoizedState, u.refs = {}, yr(a), s = t.contextType, u.context = typeof s == "object" && s !== null ? Re(s) : Il, u.state = a.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (Pf(
          a,
          t,
          s,
          l
        ), u.state = a.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (s = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), s !== u.state && Ri.enqueueReplaceState(u, u.state, null), Do(a, l, u, o), Bo(), u.state = a.memoizedState), typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !0;
      } else if (e === null) {
        u = a.stateNode;
        var f = a.memoizedProps, i = Zt(t, f);
        u.props = i;
        var r = u.context, h = t.contextType;
        s = Il, typeof h == "object" && h !== null && (s = Re(h));
        var L = t.getDerivedStateFromProps;
        h = typeof L == "function" || typeof u.getSnapshotBeforeUpdate == "function", f = a.pendingProps !== f, h || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f || r !== s) && Md(
          a,
          u,
          l,
          s
        ), ft = !1;
        var c = a.memoizedState;
        u.state = c, Do(a, l, u, o), Bo(), r = a.memoizedState, f || c !== r || ft ? (typeof L == "function" && (Pf(
          a,
          t,
          L,
          l
        ), r = a.memoizedState), (i = ft || Ad(
          a,
          t,
          i,
          l,
          c,
          r,
          s
        )) ? (h || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (a.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), a.memoizedProps = l, a.memoizedState = r), u.props = l, u.state = r, u.context = s, l = i) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !1);
      } else {
        u = a.stateNode, Ii(e, a), s = a.memoizedProps, h = Zt(t, s), u.props = h, L = a.pendingProps, c = u.context, r = t.contextType, i = Il, typeof r == "object" && r !== null && (i = Re(r)), f = t.getDerivedStateFromProps, (r = typeof f == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s !== L || c !== i) && Md(
          a,
          u,
          l,
          i
        ), ft = !1, c = a.memoizedState, u.state = c, Do(a, l, u, o), Bo();
        var m = a.memoizedState;
        s !== L || c !== m || ft || e !== null && e.dependencies !== null && cs(e.dependencies) ? (typeof f == "function" && (Pf(
          a,
          t,
          f,
          l
        ), m = a.memoizedState), (h = ft || Ad(
          a,
          t,
          h,
          l,
          c,
          m,
          i
        ) || e !== null && e.dependencies !== null && cs(e.dependencies)) ? (r || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, m, i), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
          l,
          m,
          i
        )), typeof u.componentDidUpdate == "function" && (a.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (a.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && c === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && c === e.memoizedState || (a.flags |= 1024), a.memoizedProps = l, a.memoizedState = m), u.props = l, u.state = m, u.context = i, l = h) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && c === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && c === e.memoizedState || (a.flags |= 1024), l = !1);
      }
      return u = l, Ju(e, a), l = (a.flags & 128) !== 0, u || l ? (u = a.stateNode, t = l && typeof t.getDerivedStateFromError != "function" ? null : u.render(), a.flags |= 1, e !== null && l ? (a.child = Yt(
        a,
        e.child,
        null,
        o
      ), a.child = Yt(
        a,
        null,
        t,
        o
      )) : Te(e, a, t, o), a.memoizedState = u.state, e = a.child) : e = Ja(
        e,
        a,
        o
      ), e;
    }
    function Ud(e, a, t, l) {
      return Wt(), a.flags |= 256, Te(e, a, t, l), a.child;
    }
    var Ff = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    };
    function Gf(e) {
      return { baseLanes: e, cachePool: sp() };
    }
    function _f(e, a, t) {
      return e = e !== null ? e.childLanes & ~t : 0, a && (e |= $e), e;
    }
    function Jp(e, a, t) {
      var l = a.pendingProps, o = !1, u = (a.flags & 128) !== 0, s;
      if ((s = u) || (s = e !== null && e.memoizedState === null ? !1 : (ce.current & 2) !== 0), s && (o = !0, a.flags &= -129), s = (a.flags & 32) !== 0, a.flags &= -33, e === null) {
        if (G) {
          if (o ? rt(a) : nt(a), (e = oe) ? (e = _m(
            e,
            ma
          ), e = e !== null && e.data !== "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: kt !== null ? { id: Ma, overflow: Ta } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = tp(e), t.return = a, a.child = t, De = a, oe = null)) : e = null, e === null) throw At(a);
          return Yi(e) ? a.lanes = 32 : a.lanes = 536870912, null;
        }
        var f = l.children;
        return l = l.fallback, o ? (nt(a), o = a.mode, f = ws(
          { mode: "hidden", children: f },
          o
        ), l = Gt(
          l,
          o,
          t,
          null
        ), f.return = a, l.return = a, f.sibling = l, a.child = f, l = a.child, l.memoizedState = Gf(t), l.childLanes = _f(
          e,
          s,
          t
        ), a.memoizedState = Ff, Co(null, l)) : (rt(a), Hi(a, f));
      }
      var i = e.memoizedState;
      if (i !== null && (f = i.dehydrated, f !== null)) {
        if (u)
          a.flags & 256 ? (rt(a), a.flags &= -257, a = Xf(
            e,
            a,
            t
          )) : a.memoizedState !== null ? (nt(a), a.child = e.child, a.flags |= 128, a = null) : (nt(a), f = l.fallback, o = a.mode, l = ws(
            { mode: "visible", children: l.children },
            o
          ), f = Gt(
            f,
            o,
            t,
            null
          ), f.flags |= 2, l.return = a, f.return = a, l.sibling = f, a.child = l, Yt(
            a,
            e.child,
            null,
            t
          ), l = a.child, l.memoizedState = Gf(t), l.childLanes = _f(
            e,
            s,
            t
          ), a.memoizedState = Ff, a = Co(null, l));
        else if (rt(a), Yi(f)) {
          if (s = f.nextSibling && f.nextSibling.dataset, s) var r = s.dgst;
          s = r, l = Error(C(419)), l.stack = "", l.digest = s, _o({ value: l, source: null, stack: null }), a = Xf(
            e,
            a,
            t
          );
        } else if (we || jl(e, a, t, !1), s = (t & e.childLanes) !== 0, we || s) {
          if (s = $, s !== null && (l = Mc(s, t), l !== 0 && l !== i.retryLane))
            throw i.retryLane = l, el(e, l), We(s, e, l), Or;
          Ki(f) || Cs(), a = Xf(
            e,
            a,
            t
          );
        } else
          Ki(f) ? (a.flags |= 192, a.child = e.child, a = null) : (e = i.treeContext, oe = ga(
            f.nextSibling
          ), De = a, G = !0, yt = null, ma = !1, e !== null && op(a, e), a = Hi(
            a,
            l.children
          ), a.flags |= 4096);
        return a;
      }
      return o ? (nt(a), f = l.fallback, o = a.mode, i = e.child, r = i.sibling, l = Wa(i, {
        mode: "hidden",
        children: l.children
      }), l.subtreeFlags = i.subtreeFlags & 65011712, r !== null ? f = Wa(
        r,
        f
      ) : (f = Gt(
        f,
        o,
        t,
        null
      ), f.flags |= 2), f.return = a, l.return = a, l.sibling = f, a.child = l, Co(null, l), l = a.child, f = e.child.memoizedState, f === null ? f = Gf(t) : (o = f.cachePool, o !== null ? (i = ye._currentValue, o = o.parent !== i ? { parent: i, pool: i } : o) : o = sp(), f = {
        baseLanes: f.baseLanes | t,
        cachePool: o
      }), l.memoizedState = f, l.childLanes = _f(
        e,
        s,
        t
      ), a.memoizedState = Ff, Co(e.child, l)) : (rt(a), t = e.child, e = t.sibling, t = Wa(t, {
        mode: "visible",
        children: l.children
      }), t.return = a, t.sibling = null, e !== null && (s = a.deletions, s === null ? (a.deletions = [e], a.flags |= 16) : s.push(e)), a.child = t, a.memoizedState = null, t);
    }
    function Hi(e, a) {
      return a = ws(
        { mode: "visible", children: a },
        e.mode
      ), a.return = e, e.child = a;
    }
    function ws(e, a) {
      return e = Je(22, e, null, a), e.lanes = 0, e;
    }
    function Xf(e, a, t) {
      return Yt(a, e.child, null, t), e = Hi(
        a,
        a.pendingProps.children
      ), e.flags |= 2, a.memoizedState = null, e;
    }
    function zd(e, a, t) {
      e.lanes |= a;
      var l = e.alternate;
      l !== null && (l.lanes |= a), Si(e.return, a, t);
    }
    function Vf(e, a, t, l, o, u) {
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
    function $p(e, a, t) {
      var l = a.pendingProps, o = l.revealOrder, u = l.tail;
      l = l.children;
      var s = ce.current, f = (s & 2) !== 0;
      if (f ? (s = s & 1 | 2, a.flags |= 128) : s &= 1, ee(ce, s), Te(e, a, l, t), l = G ? Go : 0, !f && e !== null && (e.flags & 128) !== 0)
        e: for (e = a.child; e !== null; ) {
          if (e.tag === 13)
            e.memoizedState !== null && zd(e, t, a);
          else if (e.tag === 19)
            zd(e, t, a);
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
            e = t.alternate, e !== null && hs(e) === null && (o = t), t = t.sibling;
          t = o, t === null ? (o = a.child, a.child = null) : (o = t.sibling, t.sibling = null), Vf(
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
            if (e = o.alternate, e !== null && hs(e) === null) {
              a.child = o;
              break;
            }
            e = o.sibling, o.sibling = t, t = o, o = e;
          }
          Vf(
            a,
            !0,
            t,
            null,
            u,
            l
          );
          break;
        case "together":
          Vf(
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
    function Ja(e, a, t) {
      if (e !== null && (a.dependencies = e.dependencies), Tt |= a.lanes, (t & a.childLanes) === 0)
        if (e !== null) {
          if (jl(
            e,
            a,
            t,
            !1
          ), (t & a.childLanes) === 0)
            return null;
        } else return null;
      if (e !== null && a.child !== e.child)
        throw Error(C(153));
      if (a.child !== null) {
        for (e = a.child, t = Wa(e, e.pendingProps), a.child = t, t.return = a; e.sibling !== null; )
          e = e.sibling, t = t.sibling = Wa(e, e.pendingProps), t.return = a;
        t.sibling = null;
      }
      return a.child;
    }
    function Er(e, a) {
      return (e.lanes & a) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && cs(e)));
    }
    function cg(e, a, t) {
      switch (a.tag) {
        case 3:
          us(a, a.stateNode.containerInfo), it(a, ye, e.memoizedState.cache), Wt();
          break;
        case 27:
        case 5:
          ri(a);
          break;
        case 4:
          us(a, a.stateNode.containerInfo);
          break;
        case 10:
          it(
            a,
            a.type,
            a.memoizedProps.value
          );
          break;
        case 31:
          if (a.memoizedState !== null)
            return a.flags |= 128, Mi(a), null;
          break;
        case 13:
          var l = a.memoizedState;
          if (l !== null)
            return l.dehydrated !== null ? (rt(a), a.flags |= 128, null) : (t & a.child.childLanes) !== 0 ? Jp(e, a, t) : (rt(a), e = Ja(
              e,
              a,
              t
            ), e !== null ? e.sibling : null);
          rt(a);
          break;
        case 19:
          var o = (e.flags & 128) !== 0;
          if (l = (t & a.childLanes) !== 0, l || (jl(
            e,
            a,
            t,
            !1
          ), l = (t & a.childLanes) !== 0), o) {
            if (l)
              return $p(
                e,
                a,
                t
              );
            a.flags |= 128;
          }
          if (o = a.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), ee(ce, ce.current), l) break;
          return null;
        case 22:
          return a.lanes = 0, Qp(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          it(a, ye, e.memoizedState.cache);
      }
      return Ja(e, a, t);
    }
    function em(e, a, t) {
      if (e !== null)
        if (e.memoizedProps !== a.pendingProps)
          we = !0;
        else {
          if (!Er(e, t) && (a.flags & 128) === 0)
            return we = !1, cg(
              e,
              a,
              t
            );
          we = (e.flags & 131072) !== 0;
        }
      else
        we = !1, G && (a.flags & 1048576) !== 0 && lp(a, Go, a.index);
      switch (a.lanes = 0, a.tag) {
        case 16:
          e: {
            var l = a.pendingProps;
            if (e = Nt(a.elementType), a.type = e, typeof e == "function")
              cr(e) ? (l = Zt(e, l), a.tag = 1, a = Hd(
                null,
                a,
                e,
                l,
                t
              )) : (a.tag = 0, a = Ei(
                null,
                a,
                e,
                l,
                t
              ));
            else {
              if (e != null) {
                var o = e.$$typeof;
                if (o === Ji) {
                  a.tag = 11, a = Bd(
                    null,
                    a,
                    e,
                    l,
                    t
                  );
                  break e;
                } else if (o === $i) {
                  a.tag = 14, a = Dd(
                    null,
                    a,
                    e,
                    l,
                    t
                  );
                  break e;
                }
              }
              throw a = fi(e) || e, Error(C(306, a, ""));
            }
          }
          return a;
        case 0:
          return Ei(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 1:
          return l = a.type, o = Zt(
            l,
            a.pendingProps
          ), Hd(
            e,
            a,
            l,
            o,
            t
          );
        case 3:
          e: {
            if (us(
              a,
              a.stateNode.containerInfo
            ), e === null) throw Error(C(387));
            l = a.pendingProps;
            var u = a.memoizedState;
            o = u.element, Ii(e, a), Do(a, l, null, t);
            var s = a.memoizedState;
            if (l = s.cache, it(a, ye, l), l !== u.cache && Ci(
              a,
              [ye],
              t,
              !0
            ), Bo(), l = s.element, u.isDehydrated)
              if (u = {
                element: l,
                isDehydrated: !1,
                cache: s.cache
              }, a.updateQueue.baseState = u, a.memoizedState = u, a.flags & 256) {
                a = Ud(
                  e,
                  a,
                  l,
                  t
                );
                break e;
              } else if (l !== o) {
                o = pa(
                  Error(C(424)),
                  a
                ), _o(o), a = Ud(
                  e,
                  a,
                  l,
                  t
                );
                break e;
              } else
                for (e = a.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, oe = ga(e.firstChild), De = a, G = !0, yt = null, ma = !0, t = rp(
                  a,
                  null,
                  l,
                  t
                ), a.child = t; t; )
                  t.flags = t.flags & -3 | 4096, t = t.sibling;
            else {
              if (Wt(), l === o) {
                a = Ja(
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
          return Ju(e, a), e === null ? (t = uc(
            a.type,
            null,
            a.pendingProps,
            null
          )) ? a.memoizedState = t : G || (t = a.type, e = a.pendingProps, l = As(
            Lt.current
          ).createElement(t), l[Be] = a, l[Ke] = e, Oe(l, t, e), Ie(l), a.stateNode = l) : a.memoizedState = uc(
            a.type,
            e.memoizedProps,
            a.pendingProps,
            e.memoizedState
          ), null;
        case 27:
          return ri(a), e === null && G && (l = a.stateNode = Xm(
            a.type,
            a.pendingProps,
            Lt.current
          ), De = a, ma = !0, o = oe, Dt(a.type) ? (ji = o, oe = ga(l.firstChild)) : oe = o), Te(
            e,
            a,
            a.pendingProps.children,
            t
          ), Ju(e, a), e === null && (a.flags |= 4194304), a.child;
        case 5:
          return e === null && G && ((o = l = oe) && (l = Pg(
            l,
            a.type,
            a.pendingProps,
            ma
          ), l !== null ? (a.stateNode = l, De = a, oe = ga(l.firstChild), ma = !1, o = !0) : o = !1), o || At(a)), ri(a), o = a.type, u = a.pendingProps, s = e !== null ? e.memoizedProps : null, l = u.children, Vi(o, u) ? l = null : s !== null && Vi(o, s) && (a.flags |= 32), a.memoizedState !== null && (o = xr(
            e,
            a,
            lg,
            null,
            null,
            t
          ), jo._currentValue = o), Ju(e, a), Te(e, a, l, t), a.child;
        case 6:
          return e === null && G && ((e = t = oe) && (t = Fg(
            t,
            a.pendingProps,
            ma
          ), t !== null ? (a.stateNode = t, De = a, oe = null, e = !0) : e = !1), e || At(a)), null;
        case 13:
          return Jp(e, a, t);
        case 4:
          return us(
            a,
            a.stateNode.containerInfo
          ), l = a.pendingProps, e === null ? a.child = Yt(
            a,
            null,
            l,
            t
          ) : Te(e, a, l, t), a.child;
        case 11:
          return Bd(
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
          return l = a.pendingProps, it(a, a.type, l.value), Te(e, a, l.children, t), a.child;
        case 9:
          return o = a.type._context, l = a.pendingProps.children, Kt(a), o = Re(o), l = l(o), a.flags |= 1, Te(e, a, l, t), a.child;
        case 14:
          return Dd(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 15:
          return Zp(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 19:
          return $p(e, a, t);
        case 31:
          return dg(e, a, t);
        case 22:
          return Qp(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          return Kt(a), l = Re(ye), e === null ? (o = gr(), o === null && (o = $, u = hr(), o.pooledCache = u, u.refCount++, u !== null && (o.pooledCacheLanes |= t), o = u), a.memoizedState = { parent: l, cache: o }, yr(a), it(a, ye, o)) : ((e.lanes & t) !== 0 && (Ii(e, a), Do(a, null, null, t), Bo()), o = e.memoizedState, u = a.memoizedState, o.parent !== l ? (o = { parent: l, cache: l }, a.memoizedState = o, a.lanes === 0 && (a.memoizedState = a.updateQueue.baseState = o), it(a, ye, l)) : (l = u.cache, it(a, ye, l), l !== o.cache && Ci(
            a,
            [ye],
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
      throw Error(C(156, a.tag));
    }
    function za(e) {
      e.flags |= 4;
    }
    function Wf(e, a, t, l, o) {
      if ((a = (e.mode & 32) !== 0) && (a = !1), a) {
        if (e.flags |= 16777216, (o & 335544128) === o)
          if (e.stateNode.complete) e.flags |= 8192;
          else if (vm()) e.flags |= 8192;
          else
            throw Xt = ps, Lr;
      } else e.flags &= -16777217;
    }
    function qd(e, a) {
      if (a.type !== "stylesheet" || (a.state.loading & 4) !== 0)
        e.flags &= -16777217;
      else if (e.flags |= 16777216, !Km(a))
        if (vm()) e.flags |= 8192;
        else
          throw Xt = ps, Lr;
    }
    function Uu(e, a) {
      a !== null && (e.flags |= 4), e.flags & 16384 && (a = e.tag !== 22 ? Ic() : 536870912, e.lanes |= a, Gl |= a);
    }
    function go(e, a) {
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
    function pg(e, a, t) {
      var l = a.pendingProps;
      switch (mr(a), a.tag) {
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
          return t = a.stateNode, l = null, e !== null && (l = e.memoizedState.cache), a.memoizedState.cache !== l && (a.flags |= 2048), Ka(ye), Ul(), t.pendingContext && (t.context = t.pendingContext, t.pendingContext = null), (e === null || e.child === null) && (pl(a) ? za(a) : e === null || e.memoizedState.isDehydrated && (a.flags & 256) === 0 || (a.flags |= 1024, zf())), le(a), null;
        case 26:
          var o = a.type, u = a.memoizedState;
          return e === null ? (za(a), u !== null ? (le(a), qd(a, u)) : (le(a), Wf(
            a,
            o,
            null,
            l,
            t
          ))) : u ? u !== e.memoizedState ? (za(a), le(a), qd(a, u)) : (le(a), a.flags &= -16777217) : (e = e.memoizedProps, e !== l && za(a), le(a), Wf(
            a,
            o,
            e,
            l,
            t
          )), null;
        case 27:
          if (ss(a), t = Lt.current, o = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && za(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(C(166));
              return le(a), null;
            }
            e = Da.current, pl(a) ? pd(a, e) : (e = Xm(o, l, t), a.stateNode = e, za(a));
          }
          return le(a), null;
        case 5:
          if (ss(a), o = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && za(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(C(166));
              return le(a), null;
            }
            if (u = Da.current, pl(a))
              pd(a, u);
            else {
              var s = As(
                Lt.current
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
              l && za(a);
            }
          }
          return le(a), Wf(
            a,
            a.type,
            e === null ? null : e.memoizedProps,
            a.pendingProps,
            t
          ), null;
        case 6:
          if (e && a.stateNode != null)
            e.memoizedProps !== l && za(a);
          else {
            if (typeof l != "string" && a.stateNode === null)
              throw Error(C(166));
            if (e = Lt.current, pl(a)) {
              if (e = a.stateNode, t = a.memoizedProps, l = null, o = De, o !== null)
                switch (o.tag) {
                  case 27:
                  case 5:
                    l = o.memoizedProps;
                }
              e[Be] = a, e = !!(e.nodeValue === t || l !== null && l.suppressHydrationWarning === !0 || Pm(e.nodeValue, t)), e || At(a, !0);
            } else
              e = As(e).createTextNode(
                l
              ), e[Be] = a, a.stateNode = e;
          }
          return le(a), null;
        case 31:
          if (t = a.memoizedState, e === null || e.memoizedState !== null) {
            if (l = pl(a), t !== null) {
              if (e === null) {
                if (!l) throw Error(C(318));
                if (e = a.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(C(557));
                e[Be] = a;
              } else
                Wt(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              le(a), e = !1;
            } else
              t = zf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = t), e = !0;
            if (!e)
              return a.flags & 256 ? (Qe(a), a) : (Qe(a), null);
            if ((a.flags & 128) !== 0)
              throw Error(C(558));
          }
          return le(a), null;
        case 13:
          if (l = a.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (o = pl(a), l !== null && l.dehydrated !== null) {
              if (e === null) {
                if (!o) throw Error(C(318));
                if (o = a.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(C(317));
                o[Be] = a;
              } else
                Wt(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              le(a), o = !1;
            } else
              o = zf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), o = !0;
            if (!o)
              return a.flags & 256 ? (Qe(a), a) : (Qe(a), null);
          }
          return Qe(a), (a.flags & 128) !== 0 ? (a.lanes = t, a) : (t = l !== null, e = e !== null && e.memoizedState !== null, t && (l = a.child, o = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (o = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== o && (l.flags |= 2048)), t !== e && t && (a.child.flags |= 8192), Uu(a, a.updateQueue), le(a), null);
        case 4:
          return Ul(), e === null && Fr(a.stateNode.containerInfo), le(a), null;
        case 10:
          return Ka(a.type), le(a), null;
        case 19:
          if (ke(ce), l = a.memoizedState, l === null) return le(a), null;
          if (o = (a.flags & 128) !== 0, u = l.rendering, u === null)
            if (o) go(l, !1);
            else {
              if (ne !== 0 || e !== null && (e.flags & 128) !== 0)
                for (e = a.child; e !== null; ) {
                  if (u = hs(e), u !== null) {
                    for (a.flags |= 128, go(l, !1), e = u.updateQueue, a.updateQueue = e, Uu(a, e), a.subtreeFlags = 0, e = t, t = a.child; t !== null; )
                      ap(t, e), t = t.sibling;
                    return ee(
                      ce,
                      ce.current & 1 | 2
                    ), G && Fa(a, l.treeForkCount), a.child;
                  }
                  e = e.sibling;
                }
              l.tail !== null && ea() > xs && (a.flags |= 128, o = !0, go(l, !1), a.lanes = 4194304);
            }
          else {
            if (!o)
              if (e = hs(u), e !== null) {
                if (a.flags |= 128, o = !0, e = e.updateQueue, a.updateQueue = e, Uu(a, e), go(l, !0), l.tail === null && l.tailMode === "hidden" && !u.alternate && !G)
                  return le(a), null;
              } else
                2 * ea() - l.renderingStartTime > xs && t !== 536870912 && (a.flags |= 128, o = !0, go(l, !1), a.lanes = 4194304);
            l.isBackwards ? (u.sibling = a.child, a.child = u) : (e = l.last, e !== null ? e.sibling = u : a.child = u, l.last = u);
          }
          return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = ea(), e.sibling = null, t = ce.current, ee(
            ce,
            o ? t & 1 | 2 : t & 1
          ), G && Fa(a, l.treeForkCount), e) : (le(a), null);
        case 22:
        case 23:
          return Qe(a), wr(), l = a.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (a.flags |= 8192) : l && (a.flags |= 8192), l ? (t & 536870912) !== 0 && (a.flags & 128) === 0 && (le(a), a.subtreeFlags & 6 && (a.flags |= 8192)) : le(a), t = a.updateQueue, t !== null && Uu(a, t.retryQueue), t = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), l = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (l = a.memoizedState.cachePool.pool), l !== t && (a.flags |= 2048), e !== null && ke(_t), null;
        case 24:
          return t = null, e !== null && (t = e.memoizedState.cache), a.memoizedState.cache !== t && (a.flags |= 2048), Ka(ye), le(a), null;
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(C(156, a.tag));
    }
    function mg(e, a) {
      switch (mr(a), a.tag) {
        case 1:
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 3:
          return Ka(ye), Ul(), e = a.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (a.flags = e & -65537 | 128, a) : null;
        case 26:
        case 27:
        case 5:
          return ss(a), null;
        case 31:
          if (a.memoizedState !== null) {
            if (Qe(a), a.alternate === null)
              throw Error(C(340));
            Wt();
          }
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 13:
          if (Qe(a), e = a.memoizedState, e !== null && e.dehydrated !== null) {
            if (a.alternate === null)
              throw Error(C(340));
            Wt();
          }
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 19:
          return ke(ce), null;
        case 4:
          return Ul(), null;
        case 10:
          return Ka(a.type), null;
        case 22:
        case 23:
          return Qe(a), wr(), e !== null && ke(_t), e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 24:
          return Ka(ye), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function am(e, a) {
      switch (mr(a), a.tag) {
        case 3:
          Ka(ye), Ul();
          break;
        case 26:
        case 27:
        case 5:
          ss(a);
          break;
        case 4:
          Ul();
          break;
        case 31:
          a.memoizedState !== null && Qe(a);
          break;
        case 13:
          Qe(a);
          break;
        case 19:
          ke(ce);
          break;
        case 10:
          Ka(a.type);
          break;
        case 22:
        case 23:
          Qe(a), wr(), e !== null && ke(_t);
          break;
        case 24:
          Ka(ye);
      }
    }
    function su(e, a) {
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
    function Mt(e, a, t) {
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
                } catch (h) {
                  Y(
                    o,
                    i,
                    h
                  );
                }
              }
            }
            l = l.next;
          } while (l !== u);
        }
      } catch (h) {
        Y(a, a.return, h);
      }
    }
    function tm(e) {
      var a = e.updateQueue;
      if (a !== null) {
        var t = e.stateNode;
        try {
          dp(a, t);
        } catch (l) {
          Y(e, e.return, l);
        }
      }
    }
    function lm(e, a, t) {
      t.props = Zt(
        e.type,
        e.memoizedProps
      ), t.state = e.memoizedState;
      try {
        t.componentWillUnmount();
      } catch (l) {
        Y(e, a, l);
      }
    }
    function Oo(e, a) {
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
    function Ba(e, a) {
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
    function om(e) {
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
    function Kf(e, a, t) {
      try {
        var l = e.stateNode;
        Eg(l, e.type, t, a), l[Ke] = a;
      } catch (o) {
        Y(e, e.return, o);
      }
    }
    function um(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Dt(e.type) || e.tag === 4;
    }
    function Yf(e) {
      e: for (; ; ) {
        for (; e.sibling === null; ) {
          if (e.return === null || um(e.return)) return null;
          e = e.return;
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
          if (e.tag === 27 && Dt(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
          e.child.return = e, e = e.child;
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function Ui(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? (t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t).insertBefore(e, a) : (a = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.appendChild(e), t = t._reactRootContainer, t != null || a.onclick !== null || (a.onclick = Xa));
      else if (l !== 4 && (l === 27 && Dt(e.type) && (t = e.stateNode, a = null), e = e.child, e !== null))
        for (Ui(e, a, t), e = e.sibling; e !== null; )
          Ui(e, a, t), e = e.sibling;
    }
    function bs(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? t.insertBefore(e, a) : t.appendChild(e);
      else if (l !== 4 && (l === 27 && Dt(e.type) && (t = e.stateNode), e = e.child, e !== null))
        for (bs(e, a, t), e = e.sibling; e !== null; )
          bs(e, a, t), e = e.sibling;
    }
    function sm(e) {
      var a = e.stateNode, t = e.memoizedProps;
      try {
        for (var l = e.type, o = a.attributes; o.length; )
          a.removeAttributeNode(o[0]);
        Oe(a, l, t), a[Be] = e, a[Ke] = t;
      } catch (u) {
        Y(e, e.return, u);
      }
    }
    var Ga = !1, Le = !1, jf = !1, Nd = typeof WeakSet == "function" ? WeakSet : Set, ve = null;
    function hg(e, a) {
      if (e = e.containerInfo, _i = Ds, e = Kc(e), rr(e)) {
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
              var s = 0, f = -1, i = -1, r = 0, h = 0, L = e, c = null;
              a: for (; ; ) {
                for (var m; L !== t || o !== 0 && L.nodeType !== 3 || (f = s + o), L !== u || l !== 0 && L.nodeType !== 3 || (i = s + l), L.nodeType === 3 && (s += L.nodeValue.length), (m = L.firstChild) !== null; )
                  c = L, L = m;
                for (; ; ) {
                  if (L === e) break a;
                  if (c === t && ++r === o && (f = s), c === u && ++h === l && (i = s), (m = L.nextSibling) !== null) break;
                  L = c, c = L.parentNode;
                }
                L = m;
              }
              t = f === -1 || i === -1 ? null : { start: f, end: i };
            } else t = null;
          }
        t = t || { start: 0, end: 0 };
      } else t = null;
      for (Xi = { focusedElem: e, selectionRange: t }, Ds = !1, ve = a; ve !== null; )
        if (a = ve, e = a.child, (a.subtreeFlags & 1028) !== 0 && e !== null)
          e.return = a, ve = e;
        else
          for (; ve !== null; ) {
            switch (a = ve, u = a.alternate, e = a.flags, a.tag) {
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
                    var x = Zt(
                      t.type,
                      o
                    );
                    e = l.getSnapshotBeforeUpdate(
                      x,
                      u
                    ), l.__reactInternalSnapshotBeforeUpdate = e;
                  } catch (b) {
                    Y(
                      t,
                      t.return,
                      b
                    );
                  }
                }
                break;
              case 3:
                if ((e & 1024) !== 0) {
                  if (e = a.stateNode.containerInfo, t = e.nodeType, t === 9)
                    Wi(e);
                  else if (t === 1)
                    switch (e.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        Wi(e);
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
                if ((e & 1024) !== 0) throw Error(C(163));
            }
            if (e = a.sibling, e !== null) {
              e.return = a.return, ve = e;
              break;
            }
            ve = a.return;
          }
    }
    function fm(e, a, t) {
      var l = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          Na(e, t), l & 4 && su(5, t);
          break;
        case 1:
          if (Na(e, t), l & 4)
            if (e = t.stateNode, a === null)
              try {
                e.componentDidMount();
              } catch (s) {
                Y(t, t.return, s);
              }
            else {
              var o = Zt(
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
          l & 64 && tm(t), l & 512 && Oo(t, t.return);
          break;
        case 3:
          if (Na(e, t), l & 64 && (e = t.updateQueue, e !== null)) {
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
              dp(e, a);
            } catch (s) {
              Y(t, t.return, s);
            }
          }
          break;
        case 27:
          a === null && l & 4 && sm(t);
        case 26:
        case 5:
          Na(e, t), a === null && l & 4 && om(t), l & 512 && Oo(t, t.return);
          break;
        case 12:
          Na(e, t);
          break;
        case 31:
          Na(e, t), l & 4 && nm(e, t);
          break;
        case 13:
          Na(e, t), l & 4 && dm(e, t), l & 64 && (e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null && (t = vg.bind(
            null,
            t
          ), Gg(e, t))));
          break;
        case 22:
          if (l = t.memoizedState !== null || Ga, !l) {
            a = a !== null && a.memoizedState !== null || Le, o = Ga;
            var u = Le;
            Ga = l, (Le = a) && !u ? Pa(
              e,
              t,
              (t.subtreeFlags & 8772) !== 0
            ) : Na(e, t), Ga = o, Le = u;
          }
          break;
        case 30:
          break;
        default:
          Na(e, t);
      }
    }
    function im(e) {
      var a = e.alternate;
      a !== null && (e.alternate = null, im(a)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (a = e.stateNode, a !== null && lr(a)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
    }
    var fe = null, Xe = !1;
    function qa(e, a, t) {
      for (t = t.child; t !== null; )
        rm(e, a, t), t = t.sibling;
    }
    function rm(e, a, t) {
      if (aa && typeof aa.onCommitFiberUnmount == "function")
        try {
          aa.onCommitFiberUnmount($o, t);
        } catch {
        }
      switch (t.tag) {
        case 26:
          Le || Ba(t, a), qa(
            e,
            a,
            t
          ), t.memoizedState ? t.memoizedState.count-- : t.stateNode && (t = t.stateNode, t.parentNode.removeChild(t));
          break;
        case 27:
          Le || Ba(t, a);
          var l = fe, o = Xe;
          Dt(t.type) && (fe = t.stateNode, Xe = !1), qa(
            e,
            a,
            t
          ), zo(t.stateNode), fe = l, Xe = o;
          break;
        case 5:
          Le || Ba(t, a);
        case 6:
          if (l = fe, o = Xe, fe = null, qa(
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
          fe !== null && (Xe ? (e = fe, ec(
            e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
            t.stateNode
          ), Wl(e)) : ec(fe, t.stateNode));
          break;
        case 4:
          l = fe, o = Xe, fe = t.stateNode.containerInfo, Xe = !0, qa(
            e,
            a,
            t
          ), fe = l, Xe = o;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          Mt(2, t, a), Le || Mt(4, t, a), qa(
            e,
            a,
            t
          );
          break;
        case 1:
          Le || (Ba(t, a), l = t.stateNode, typeof l.componentWillUnmount == "function" && lm(
            t,
            a,
            l
          )), qa(
            e,
            a,
            t
          );
          break;
        case 21:
          qa(
            e,
            a,
            t
          );
          break;
        case 22:
          Le = (l = Le) || t.memoizedState !== null, qa(
            e,
            a,
            t
          ), Le = l;
          break;
        default:
          qa(
            e,
            a,
            t
          );
      }
    }
    function nm(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null))) {
        e = e.dehydrated;
        try {
          Wl(e);
        } catch (t) {
          Y(a, a.return, t);
        }
      }
    }
    function dm(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
        try {
          Wl(e);
        } catch (t) {
          Y(a, a.return, t);
        }
    }
    function gg(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var a = e.stateNode;
          return a === null && (a = e.stateNode = new Nd()), a;
        case 22:
          return e = e.stateNode, a = e._retryCache, a === null && (a = e._retryCache = new Nd()), a;
        default:
          throw Error(C(435, e.tag));
      }
    }
    function zu(e, a) {
      var t = gg(e);
      a.forEach(function(l) {
        if (!t.has(l)) {
          t.add(l);
          var o = Ig.bind(null, e, l);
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
                if (Dt(f.type)) {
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
          if (fe === null) throw Error(C(160));
          rm(u, s, o), fe = null, Xe = !1, u = o.alternate, u !== null && (u.return = null), o.return = null;
        }
      if (a.subtreeFlags & 13886)
        for (a = a.child; a !== null; )
          cm(a, e), a = a.sibling;
    }
    var ba = null;
    function cm(e, a) {
      var t = e.alternate, l = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ge(a, e), _e(e), l & 4 && (Mt(3, e, e.return), su(3, e), Mt(5, e, e.return));
          break;
        case 1:
          Ge(a, e), _e(e), l & 512 && (Le || t === null || Ba(t, t.return)), l & 64 && Ga && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (t = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = t === null ? l : t.concat(l))));
          break;
        case 26:
          var o = ba;
          if (Ge(a, e), _e(e), l & 512 && (Le || t === null || Ba(t, t.return)), l & 4) {
            var u = t !== null ? t.memoizedState : null;
            if (l = e.memoizedState, t === null)
              if (l === null)
                if (e.stateNode === null) {
                  e: {
                    l = e.type, t = e.memoizedProps, o = o.ownerDocument || o;
                    a: switch (l) {
                      case "title":
                        u = o.getElementsByTagName("title")[0], (!u || u[tu] || u[Be] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = o.createElement(l), o.head.insertBefore(
                          u,
                          o.querySelector("head > title")
                        )), Oe(u, l, t), u[Be] = e, Ie(u), l = u;
                        break e;
                      case "link":
                        var s = fc(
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
                        if (s = fc(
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
                        throw Error(C(468, l));
                    }
                    u[Be] = e, Ie(u), l = u;
                  }
                  e.stateNode = l;
                } else
                  ic(
                    o,
                    e.type,
                    e.stateNode
                  );
              else
                e.stateNode = sc(
                  o,
                  l,
                  e.memoizedProps
                );
            else
              u !== l ? (u === null ? t.stateNode !== null && (t = t.stateNode, t.parentNode.removeChild(t)) : u.count--, l === null ? ic(
                o,
                e.type,
                e.stateNode
              ) : sc(
                o,
                l,
                e.memoizedProps
              )) : l === null && e.stateNode !== null && Kf(
                e,
                e.memoizedProps,
                t.memoizedProps
              );
          }
          break;
        case 27:
          Ge(a, e), _e(e), l & 512 && (Le || t === null || Ba(t, t.return)), t !== null && l & 4 && Kf(
            e,
            e.memoizedProps,
            t.memoizedProps
          );
          break;
        case 5:
          if (Ge(a, e), _e(e), l & 512 && (Le || t === null || Ba(t, t.return)), e.flags & 32) {
            o = e.stateNode;
            try {
              ql(o, "");
            } catch (x) {
              Y(e, e.return, x);
            }
          }
          l & 4 && e.stateNode != null && (o = e.memoizedProps, Kf(
            e,
            o,
            t !== null ? t.memoizedProps : o
          )), l & 1024 && (jf = !0);
          break;
        case 6:
          if (Ge(a, e), _e(e), l & 4) {
            if (e.stateNode === null)
              throw Error(C(162));
            l = e.memoizedProps, t = e.stateNode;
            try {
              t.nodeValue = l;
            } catch (x) {
              Y(e, e.return, x);
            }
          }
          break;
        case 3:
          if (as = null, o = ba, ba = Ms(a.containerInfo), Ge(a, e), ba = o, _e(e), l & 4 && t !== null && t.memoizedState.isDehydrated)
            try {
              Wl(a.containerInfo);
            } catch (x) {
              Y(e, e.return, x);
            }
          jf && (jf = !1, pm(e));
          break;
        case 4:
          l = ba, ba = Ms(
            e.stateNode.containerInfo
          ), Ge(a, e), _e(e), ba = l;
          break;
        case 12:
          Ge(a, e), _e(e);
          break;
        case 31:
          Ge(a, e), _e(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, zu(e, l)));
          break;
        case 13:
          Ge(a, e), _e(e), e.child.flags & 8192 && e.memoizedState !== null != (t !== null && t.memoizedState !== null) && (Xs = ea()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, zu(e, l)));
          break;
        case 22:
          o = e.memoizedState !== null;
          var i = t !== null && t.memoizedState !== null, r = Ga, h = Le;
          if (Ga = r || o, Le = h || i, Ge(a, e), Le = h, Ga = r, _e(e), l & 8192)
            e: for (a = e.stateNode, a._visibility = o ? a._visibility & -2 : a._visibility | 1, o && (t === null || i || Ga || Le || Pt(e)), t = null, a = e; ; ) {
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
                  } catch (x) {
                    Y(i, i.return, x);
                  }
                }
              } else if (a.tag === 6) {
                if (t === null) {
                  i = a;
                  try {
                    i.stateNode.nodeValue = o ? "" : i.memoizedProps;
                  } catch (x) {
                    Y(i, i.return, x);
                  }
                }
              } else if (a.tag === 18) {
                if (t === null) {
                  i = a;
                  try {
                    var m = i.stateNode;
                    o ? ac(m, !0) : ac(i.stateNode, !1);
                  } catch (x) {
                    Y(i, i.return, x);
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
          l & 4 && (l = e.updateQueue, l !== null && (t = l.retryQueue, t !== null && (l.retryQueue = null, zu(e, t))));
          break;
        case 19:
          Ge(a, e), _e(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, zu(e, l)));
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
            if (um(l)) {
              t = l;
              break;
            }
            l = l.return;
          }
          if (t == null) throw Error(C(160));
          switch (t.tag) {
            case 27:
              var o = t.stateNode, u = Yf(e);
              bs(e, u, o);
              break;
            case 5:
              var s = t.stateNode;
              t.flags & 32 && (ql(s, ""), t.flags &= -33);
              var f = Yf(e);
              bs(e, f, s);
              break;
            case 3:
            case 4:
              var i = t.stateNode.containerInfo, r = Yf(e);
              Ui(
                e,
                r,
                i
              );
              break;
            default:
              throw Error(C(161));
          }
        } catch (h) {
          Y(e, e.return, h);
        }
        e.flags &= -3;
      }
      a & 4096 && (e.flags &= -4097);
    }
    function pm(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var a = e;
          pm(a), a.tag === 5 && a.flags & 1024 && a.stateNode.reset(), e = e.sibling;
        }
    }
    function Na(e, a) {
      if (a.subtreeFlags & 8772)
        for (a = a.child; a !== null; )
          fm(e, a.alternate, a), a = a.sibling;
    }
    function Pt(e) {
      for (e = e.child; e !== null; ) {
        var a = e;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            Mt(4, a, a.return), Pt(a);
            break;
          case 1:
            Ba(a, a.return);
            var t = a.stateNode;
            typeof t.componentWillUnmount == "function" && lm(
              a,
              a.return,
              t
            ), Pt(a);
            break;
          case 27:
            zo(a.stateNode);
          case 26:
          case 5:
            Ba(a, a.return), Pt(a);
            break;
          case 22:
            a.memoizedState === null && Pt(a);
            break;
          case 30:
            Pt(a);
            break;
          default:
            Pt(a);
        }
        e = e.sibling;
      }
    }
    function Pa(e, a, t) {
      for (t = t && (a.subtreeFlags & 8772) !== 0, a = a.child; a !== null; ) {
        var l = a.alternate, o = e, u = a, s = u.flags;
        switch (u.tag) {
          case 0:
          case 11:
          case 15:
            Pa(
              o,
              u,
              t
            ), su(4, u);
            break;
          case 1:
            if (Pa(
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
                    np(i[o], f);
              } catch (r) {
                Y(l, l.return, r);
              }
            }
            t && s & 64 && tm(u), Oo(u, u.return);
            break;
          case 27:
            sm(u);
          case 26:
          case 5:
            Pa(
              o,
              u,
              t
            ), t && l === null && s & 4 && om(u), Oo(u, u.return);
            break;
          case 12:
            Pa(
              o,
              u,
              t
            );
            break;
          case 31:
            Pa(
              o,
              u,
              t
            ), t && s & 4 && nm(o, u);
            break;
          case 13:
            Pa(
              o,
              u,
              t
            ), t && s & 4 && dm(o, u);
            break;
          case 22:
            u.memoizedState === null && Pa(
              o,
              u,
              t
            ), Oo(u, u.return);
            break;
          case 30:
            break;
          default:
            Pa(
              o,
              u,
              t
            );
        }
        a = a.sibling;
      }
    }
    function Hr(e, a) {
      var t = null;
      e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), e = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (e = a.memoizedState.cachePool.pool), e !== t && (e != null && e.refCount++, t != null && ou(t));
    }
    function Ur(e, a) {
      e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && ou(e));
    }
    function wa(e, a, t, l) {
      if (a.subtreeFlags & 10256)
        for (a = a.child; a !== null; )
          mm(
            e,
            a,
            t,
            l
          ), a = a.sibling;
    }
    function mm(e, a, t, l) {
      var o = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          wa(
            e,
            a,
            t,
            l
          ), o & 2048 && su(9, a);
          break;
        case 1:
          wa(
            e,
            a,
            t,
            l
          );
          break;
        case 3:
          wa(
            e,
            a,
            t,
            l
          ), o & 2048 && (e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && ou(e)));
          break;
        case 12:
          if (o & 2048) {
            wa(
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
            wa(
              e,
              a,
              t,
              l
            );
          break;
        case 31:
          wa(
            e,
            a,
            t,
            l
          );
          break;
        case 13:
          wa(
            e,
            a,
            t,
            l
          );
          break;
        case 23:
          break;
        case 22:
          u = a.stateNode, s = a.alternate, a.memoizedState !== null ? u._visibility & 2 ? wa(
            e,
            a,
            t,
            l
          ) : Eo(e, a) : u._visibility & 2 ? wa(
            e,
            a,
            t,
            l
          ) : (u._visibility |= 2, hl(
            e,
            a,
            t,
            l,
            (a.subtreeFlags & 10256) !== 0 || !1
          )), o & 2048 && Hr(s, a);
          break;
        case 24:
          wa(
            e,
            a,
            t,
            l
          ), o & 2048 && Ur(a.alternate, a);
          break;
        default:
          wa(
            e,
            a,
            t,
            l
          );
      }
    }
    function hl(e, a, t, l, o) {
      for (o = o && ((a.subtreeFlags & 10256) !== 0 || !1), a = a.child; a !== null; ) {
        var u = e, s = a, f = t, i = l, r = s.flags;
        switch (s.tag) {
          case 0:
          case 11:
          case 15:
            hl(
              u,
              s,
              f,
              i,
              o
            ), su(8, s);
            break;
          case 23:
            break;
          case 22:
            var h = s.stateNode;
            s.memoizedState !== null ? h._visibility & 2 ? hl(
              u,
              s,
              f,
              i,
              o
            ) : Eo(
              u,
              s
            ) : (h._visibility |= 2, hl(
              u,
              s,
              f,
              i,
              o
            )), o && r & 2048 && Hr(
              s.alternate,
              s
            );
            break;
          case 24:
            hl(
              u,
              s,
              f,
              i,
              o
            ), o && r & 2048 && Ur(s.alternate, s);
            break;
          default:
            hl(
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
    function Eo(e, a) {
      if (a.subtreeFlags & 10256)
        for (a = a.child; a !== null; ) {
          var t = e, l = a, o = l.flags;
          switch (l.tag) {
            case 22:
              Eo(t, l), o & 2048 && Hr(
                l.alternate,
                l
              );
              break;
            case 24:
              Eo(t, l), o & 2048 && Ur(l.alternate, l);
              break;
            default:
              Eo(t, l);
          }
          a = a.sibling;
        }
    }
    var vo = 8192;
    function ml(e, a, t) {
      if (e.subtreeFlags & vo)
        for (e = e.child; e !== null; )
          hm(
            e,
            a,
            t
          ), e = e.sibling;
    }
    function hm(e, a, t) {
      switch (e.tag) {
        case 26:
          ml(
            e,
            a,
            t
          ), e.flags & vo && e.memoizedState !== null && eL(
            t,
            ba,
            e.memoizedState,
            e.memoizedProps
          );
          break;
        case 5:
          ml(
            e,
            a,
            t
          );
          break;
        case 3:
        case 4:
          var l = ba;
          ba = Ms(e.stateNode.containerInfo), ml(
            e,
            a,
            t
          ), ba = l;
          break;
        case 22:
          e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = vo, vo = 16777216, ml(
            e,
            a,
            t
          ), vo = l) : ml(
            e,
            a,
            t
          ));
          break;
        default:
          ml(
            e,
            a,
            t
          );
      }
    }
    function gm(e) {
      var a = e.alternate;
      if (a !== null && (e = a.child, e !== null)) {
        a.child = null;
        do
          a = e.sibling, e.sibling = null, e = a;
        while (e !== null);
      }
    }
    function Lo(e) {
      var a = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (a !== null)
          for (var t = 0; t < a.length; t++) {
            var l = a[t];
            ve = l, ym(
              l,
              e
            );
          }
        gm(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; )
          Lm(e), e = e.sibling;
    }
    function Lm(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Lo(e), e.flags & 2048 && Mt(9, e, e.return);
          break;
        case 3:
          Lo(e);
          break;
        case 12:
          Lo(e);
          break;
        case 22:
          var a = e.stateNode;
          e.memoizedState !== null && a._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (a._visibility &= -3, $u(e)) : Lo(e);
          break;
        default:
          Lo(e);
      }
    }
    function $u(e) {
      var a = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (a !== null)
          for (var t = 0; t < a.length; t++) {
            var l = a[t];
            ve = l, ym(
              l,
              e
            );
          }
        gm(e);
      }
      for (e = e.child; e !== null; ) {
        switch (a = e, a.tag) {
          case 0:
          case 11:
          case 15:
            Mt(8, a, a.return), $u(a);
            break;
          case 22:
            t = a.stateNode, t._visibility & 2 && (t._visibility &= -3, $u(a));
            break;
          default:
            $u(a);
        }
        e = e.sibling;
      }
    }
    function ym(e, a) {
      for (; ve !== null; ) {
        var t = ve;
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            Mt(8, t, a);
            break;
          case 23:
          case 22:
            if (t.memoizedState !== null && t.memoizedState.cachePool !== null) {
              var l = t.memoizedState.cachePool.pool;
              l != null && l.refCount++;
            }
            break;
          case 24:
            ou(t.memoizedState.cache);
        }
        if (l = t.child, l !== null) l.return = t, ve = l;
        else
          e: for (t = e; ve !== null; ) {
            l = ve;
            var o = l.sibling, u = l.return;
            if (im(l), l === t) {
              ve = null;
              break e;
            }
            if (o !== null) {
              o.return = u, ve = o;
              break e;
            }
            ve = u;
          }
      }
    }
    var Lg = {
      getCacheForType: function(e) {
        var a = Re(ye), t = a.data.get(e);
        return t === void 0 && (t = e(), a.data.set(e, t)), t;
      },
      cacheSignal: function() {
        return Re(ye).controller.signal;
      }
    }, yg = typeof WeakMap == "function" ? WeakMap : Map, V = 0, $ = null, q = null, N = 0, K = 0, Ze = null, mt = !1, Ql = !1, zr = !1, $a = 0, ne = 0, Tt = 0, Vt = 0, qr = 0, $e = 0, Gl = 0, Ho = null, Ve = null, zi = !1, Xs = 0, wm = 0, xs = 1 / 0, Ss = null, xt = null, xe = 0, St = null, _l = null, Ya = 0, qi = 0, Ni = null, bm = null, Uo = 0, Pi = null;
    function la() {
      return (V & 2) !== 0 && N !== 0 ? N & -N : O.T !== null ? Pr() : Tc();
    }
    function xm() {
      if ($e === 0)
        if ((N & 536870912) === 0 || G) {
          var e = Au;
          Au <<= 1, (Au & 3932160) === 0 && (Au = 262144), $e = e;
        } else $e = 536870912;
      return e = ua.current, e !== null && (e.flags |= 32), $e;
    }
    function We(e, a, t) {
      (e === $ && (K === 2 || K === 9) || e.cancelPendingCommit !== null) && (Xl(e, 0), ht(
        e,
        N,
        $e,
        !1
      )), au(e, t), ((V & 2) === 0 || e !== $) && (e === $ && ((V & 2) === 0 && (Vt |= t), ne === 4 && ht(
        e,
        N,
        $e,
        !1
      )), Oa(e));
    }
    function Sm(e, a, t) {
      if ((V & 6) !== 0) throw Error(C(327));
      var l = !t && (a & 127) === 0 && (a & e.expiredLanes) === 0 || eu(e, a), o = l ? xg(e, a) : Zf(e, a, !0), u = l;
      do {
        if (o === 0) {
          Ql && !l && ht(e, a, 0, !1);
          break;
        } else {
          if (t = e.current.alternate, u && !wg(t)) {
            o = Zf(e, a, !1), u = !1;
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
                o = Ho;
                var i = f.current.memoizedState.isDehydrated;
                if (i && (Xl(f, s).flags |= 256), s = Zf(
                  f,
                  s,
                  !1
                ), s !== 2) {
                  if (zr && !i) {
                    f.errorRecoveryDisabledLanes |= u, Vt |= u, o = 4;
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
            Xl(e, 0), ht(e, a, 0, !0);
            break;
          }
          e: {
            switch (l = e, u = o, u) {
              case 0:
              case 1:
                throw Error(C(345));
              case 4:
                if ((a & 4194048) !== a) break;
              case 6:
                ht(
                  l,
                  a,
                  $e,
                  !mt
                );
                break e;
              case 2:
                Ve = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(C(329));
            }
            if ((a & 62914560) === a && (o = Xs + 300 - ea(), 10 < o)) {
              if (ht(
                l,
                a,
                $e,
                !mt
              ), Os(l, 0, !0) !== 0) break e;
              Ya = a, l.timeoutHandle = Gm(
                Pd.bind(
                  null,
                  l,
                  t,
                  Ve,
                  Ss,
                  zi,
                  a,
                  $e,
                  Vt,
                  Gl,
                  mt,
                  u,
                  "Throttled",
                  -0,
                  0
                ),
                o
              );
              break e;
            }
            Pd(
              l,
              t,
              Ve,
              Ss,
              zi,
              a,
              $e,
              Vt,
              Gl,
              mt,
              u,
              null,
              -0,
              0
            );
          }
        }
        break;
      } while (!0);
      Oa(e);
    }
    function Pd(e, a, t, l, o, u, s, f, i, r, h, L, c, m) {
      if (e.timeoutHandle = -1, L = a.subtreeFlags, L & 8192 || (L & 16785408) === 16785408) {
        L = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: Xa
        }, hm(
          a,
          u,
          L
        );
        var x = (u & 62914560) === u ? Xs - ea() : (u & 4194048) === u ? wm - ea() : 0;
        if (x = aL(
          L,
          x
        ), x !== null) {
          Ya = u, e.cancelPendingCommit = x(
            Gd.bind(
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
              h,
              L,
              null,
              c,
              m
            )
          ), ht(e, u, s, !r);
          return;
        }
      }
      Gd(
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
    function wg(e) {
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
    function ht(e, a, t, l) {
      a &= ~qr, a &= ~Vt, e.suspendedLanes |= a, e.pingedLanes &= ~a, l && (e.warmLanes |= a), l = e.expirationTimes;
      for (var o = a; 0 < o; ) {
        var u = 31 - ta(o), s = 1 << u;
        l[u] = -1, o &= ~s;
      }
      t !== 0 && kc(e, t, a);
    }
    function Vs() {
      return (V & 6) === 0 ? (fu(0, !1), !1) : !0;
    }
    function Nr() {
      if (q !== null) {
        if (K === 0)
          var e = q.return;
        else
          e = q, Va = al = null, vr(e), Ol = null, Xo = 0, e = q;
        for (; e !== null; )
          am(e.alternate, e), e = e.return;
        q = null;
      }
    }
    function Xl(e, a) {
      var t = e.timeoutHandle;
      t !== -1 && (e.timeoutHandle = -1, zg(t)), t = e.cancelPendingCommit, t !== null && (e.cancelPendingCommit = null, t()), Ya = 0, Nr(), $ = e, q = t = Wa(e.current, null), N = a, K = 0, Ze = null, mt = !1, Ql = eu(e, a), zr = !1, Gl = $e = qr = Vt = Tt = ne = 0, Ve = Ho = null, zi = !1, (a & 8) !== 0 && (a |= a & 32);
      var l = e.entangledLanes;
      if (l !== 0)
        for (e = e.entanglements, l &= a; 0 < l; ) {
          var o = 31 - ta(l), u = 1 << o;
          a |= e[o], l &= ~u;
        }
      return $a = a, zs(), t;
    }
    function Cm(e, a) {
      H = null, O.H = Wo, a === Zl || a === Ns ? (a = yd(), K = 3) : a === Lr ? (a = yd(), K = 4) : K = a === Or ? 8 : a !== null && typeof a == "object" && typeof a.then == "function" ? 6 : 1, Ze = a, q === null && (ne = 1, ys(
        e,
        pa(a, e.current)
      ));
    }
    function vm() {
      var e = ua.current;
      return e === null ? !0 : (N & 4194048) === N ? ha === null : (N & 62914560) === N || (N & 536870912) !== 0 ? e === ha : !1;
    }
    function Im() {
      var e = O.H;
      return O.H = Wo, e === null ? Wo : e;
    }
    function km() {
      var e = O.A;
      return O.A = Lg, e;
    }
    function Cs() {
      ne = 4, mt || (N & 4194048) !== N && ua.current !== null || (Ql = !0), (Tt & 134217727) === 0 && (Vt & 134217727) === 0 || $ === null || ht(
        $,
        N,
        $e,
        !1
      );
    }
    function Zf(e, a, t) {
      var l = V;
      V |= 2;
      var o = Im(), u = km();
      ($ !== e || N !== a) && (Ss = null, Xl(e, a)), a = !1;
      var s = ne;
      e: do
        try {
          if (K !== 0 && q !== null) {
            var f = q, i = Ze;
            switch (K) {
              case 8:
                Nr(), s = 6;
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                ua.current === null && (a = !0);
                var r = K;
                if (K = 0, Ze = null, Ml(e, f, i, r), t && Ql) {
                  s = 0;
                  break e;
                }
                break;
              default:
                r = K, K = 0, Ze = null, Ml(e, f, i, r);
            }
          }
          bg(), s = ne;
          break;
        } catch (h) {
          Cm(e, h);
        }
      while (!0);
      return a && e.shellSuspendCounter++, Va = al = null, V = l, O.H = o, O.A = u, q === null && ($ = null, N = 0, zs()), s;
    }
    function bg() {
      for (; q !== null; ) Am(q);
    }
    function xg(e, a) {
      var t = V;
      V |= 2;
      var l = Im(), o = km();
      $ !== e || N !== a ? (Ss = null, xs = ea() + 500, Xl(e, a)) : Ql = eu(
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
                K = 0, Ze = null, Ml(e, a, u, 1);
                break;
              case 2:
              case 9:
                if (Ld(u)) {
                  K = 0, Ze = null, Fd(a);
                  break;
                }
                a = function() {
                  K !== 2 && K !== 9 || $ !== e || (K = 7), Oa(e);
                }, u.then(a, a);
                break e;
              case 3:
                K = 7;
                break e;
              case 4:
                K = 5;
                break e;
              case 7:
                Ld(u) ? (K = 0, Ze = null, Fd(a)) : (K = 0, Ze = null, Ml(e, a, u, 7));
                break;
              case 5:
                var s = null;
                switch (q.tag) {
                  case 26:
                    s = q.memoizedState;
                  case 5:
                  case 27:
                    var f = q;
                    if (s ? Km(s) : f.stateNode.complete) {
                      K = 0, Ze = null;
                      var i = f.sibling;
                      if (i !== null) q = i;
                      else {
                        var r = f.return;
                        r !== null ? (q = r, Ws(r)) : q = null;
                      }
                      break a;
                    }
                }
                K = 0, Ze = null, Ml(e, a, u, 5);
                break;
              case 6:
                K = 0, Ze = null, Ml(e, a, u, 6);
                break;
              case 8:
                Nr(), ne = 6;
                break e;
              default:
                throw Error(C(462));
            }
          }
          Sg();
          break;
        } catch (h) {
          Cm(e, h);
        }
      while (!0);
      return Va = al = null, O.H = l, O.A = o, V = t, q !== null ? 0 : ($ = null, N = 0, zs(), ne);
    }
    function Sg() {
      for (; q !== null && !V1(); )
        Am(q);
    }
    function Am(e) {
      var a = em(e.alternate, e, $a);
      e.memoizedProps = e.pendingProps, a === null ? Ws(e) : q = a;
    }
    function Fd(e) {
      var a = e, t = a.alternate;
      switch (a.tag) {
        case 15:
        case 0:
          a = Ed(
            t,
            a,
            a.pendingProps,
            a.type,
            void 0,
            N
          );
          break;
        case 11:
          a = Ed(
            t,
            a,
            a.pendingProps,
            a.type.render,
            a.ref,
            N
          );
          break;
        case 5:
          vr(a);
        default:
          am(t, a), a = q = ap(a, $a), a = em(t, a, $a);
      }
      e.memoizedProps = e.pendingProps, a === null ? Ws(e) : q = a;
    }
    function Ml(e, a, t, l) {
      Va = al = null, vr(a), Ol = null, Xo = 0;
      var o = a.return;
      try {
        if (ng(
          e,
          o,
          a,
          t,
          N
        )) {
          ne = 1, ys(
            e,
            pa(t, e.current)
          ), q = null;
          return;
        }
      } catch (u) {
        if (o !== null) throw q = o, u;
        ne = 1, ys(
          e,
          pa(t, e.current)
        ), q = null;
        return;
      }
      a.flags & 32768 ? (G || l === 1 ? e = !0 : Ql || (N & 536870912) !== 0 ? e = !1 : (mt = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = ua.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Mm(a, e)) : Ws(a);
    }
    function Ws(e) {
      var a = e;
      do {
        if ((a.flags & 32768) !== 0) {
          Mm(
            a,
            mt
          );
          return;
        }
        e = a.return;
        var t = pg(
          a.alternate,
          a,
          $a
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
      ne === 0 && (ne = 5);
    }
    function Mm(e, a) {
      do {
        var t = mg(e.alternate, e);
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
      ne = 6, q = null;
    }
    function Gd(e, a, t, l, o, u, s, f, i) {
      e.cancelPendingCommit = null;
      do
        Ks();
      while (xe !== 0);
      if ((V & 6) !== 0) throw Error(C(327));
      if (a !== null) {
        if (a === e.current) throw Error(C(177));
        if (u = a.lanes | a.childLanes, u |= nr, a0(
          e,
          t,
          u,
          s,
          f,
          i
        ), e === $ && (q = $ = null, N = 0), _l = a, St = e, Ya = t, qi = u, Ni = o, bm = l, (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, kg(fs, function() {
          return Om(), null;
        })) : (e.callbackNode = null, e.callbackPriority = 0), l = (a.flags & 13878) !== 0, (a.subtreeFlags & 13878) !== 0 || l) {
          l = O.T, O.T = null, o = W.p, W.p = 2, s = V, V |= 4;
          try {
            hg(e, a, t);
          } finally {
            V = s, W.p = o, O.T = l;
          }
        }
        xe = 1, Tm(), Bm(), Dm();
      }
    }
    function Tm() {
      if (xe === 1) {
        xe = 0;
        var e = St, a = _l, t = (a.flags & 13878) !== 0;
        if ((a.subtreeFlags & 13878) !== 0 || t) {
          t = O.T, O.T = null;
          var l = W.p;
          W.p = 2;
          var o = V;
          V |= 4;
          try {
            cm(a, e);
            var u = Xi, s = Kc(e.containerInfo), f = u.focusedElem, i = u.selectionRange;
            if (s !== f && f && f.ownerDocument && Wc(
              f.ownerDocument.documentElement,
              f
            )) {
              if (i !== null && rr(f)) {
                var r = i.start, h = i.end;
                if (h === void 0 && (h = r), "selectionStart" in f)
                  f.selectionStart = r, f.selectionEnd = Math.min(
                    h,
                    f.value.length
                  );
                else {
                  var L = f.ownerDocument || document, c = L && L.defaultView || window;
                  if (c.getSelection) {
                    var m = c.getSelection(), x = f.textContent.length, b = Math.min(i.start, x), v = i.end === void 0 ? b : Math.min(i.end, x);
                    !m.extend && b > v && (s = v, v = b, b = s);
                    var p = nd(
                      f,
                      b
                    ), n = nd(
                      f,
                      v
                    );
                    if (p && n && (m.rangeCount !== 1 || m.anchorNode !== p.node || m.anchorOffset !== p.offset || m.focusNode !== n.node || m.focusOffset !== n.offset)) {
                      var g = L.createRange();
                      g.setStart(p.node, p.offset), m.removeAllRanges(), b > v ? (m.addRange(g), m.extend(n.node, n.offset)) : (g.setEnd(n.node, n.offset), m.addRange(g));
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
            Ds = !!_i, Xi = _i = null;
          } finally {
            V = o, W.p = l, O.T = t;
          }
        }
        e.current = a, xe = 2;
      }
    }
    function Bm() {
      if (xe === 2) {
        xe = 0;
        var e = St, a = _l, t = (a.flags & 8772) !== 0;
        if ((a.subtreeFlags & 8772) !== 0 || t) {
          t = O.T, O.T = null;
          var l = W.p;
          W.p = 2;
          var o = V;
          V |= 4;
          try {
            fm(e, a.alternate, a);
          } finally {
            V = o, W.p = l, O.T = t;
          }
        }
        xe = 3;
      }
    }
    function Dm() {
      if (xe === 4 || xe === 3) {
        xe = 0, W1();
        var e = St, a = _l, t = Ya, l = bm;
        (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? xe = 5 : (xe = 0, _l = St = null, Rm(e, e.pendingLanes));
        var o = e.pendingLanes;
        if (o === 0 && (xt = null), tr(t), a = a.stateNode, aa && typeof aa.onCommitFiberRoot == "function")
          try {
            aa.onCommitFiberRoot(
              $o,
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
        (Ya & 3) !== 0 && Ks(), Oa(e), o = e.pendingLanes, (t & 261930) !== 0 && (o & 42) !== 0 ? e === Pi ? Uo++ : (Uo = 0, Pi = e) : Uo = 0, fu(0, !1);
      }
    }
    function Rm(e, a) {
      (e.pooledCacheLanes &= a) === 0 && (a = e.pooledCache, a != null && (e.pooledCache = null, ou(a)));
    }
    function Ks() {
      return Tm(), Bm(), Dm(), Om();
    }
    function Om() {
      if (xe !== 5) return !1;
      var e = St, a = qi;
      qi = 0;
      var t = tr(Ya), l = O.T, o = W.p;
      try {
        W.p = 32 > t ? 32 : t, O.T = null, t = Ni, Ni = null;
        var u = St, s = Ya;
        if (xe = 0, _l = St = null, Ya = 0, (V & 6) !== 0) throw Error(C(331));
        var f = V;
        if (V |= 4, Lm(u.current), mm(
          u,
          u.current,
          s,
          t
        ), V = f, fu(0, !1), aa && typeof aa.onPostCommitFiberRoot == "function")
          try {
            aa.onPostCommitFiberRoot($o, u);
          } catch {
          }
        return !0;
      } finally {
        W.p = o, O.T = l, Rm(e, a);
      }
    }
    function _d(e, a, t) {
      a = pa(t, a), a = Oi(e.stateNode, a, 2), e = bt(e, a, 2), e !== null && (au(e, 2), Oa(e));
    }
    function Y(e, a, t) {
      if (e.tag === 3)
        _d(e, e, t);
      else
        for (; a !== null; ) {
          if (a.tag === 3) {
            _d(
              a,
              e,
              t
            );
            break;
          } else if (a.tag === 1) {
            var l = a.stateNode;
            if (typeof a.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (xt === null || !xt.has(l))) {
              e = pa(t, e), t = Yp(2), l = bt(a, t, 2), l !== null && (jp(
                t,
                l,
                a,
                e
              ), au(l, 2), Oa(l));
              break;
            }
          }
          a = a.return;
        }
    }
    function Qf(e, a, t) {
      var l = e.pingCache;
      if (l === null) {
        l = e.pingCache = new yg();
        var o = /* @__PURE__ */ new Set();
        l.set(a, o);
      } else
        o = l.get(a), o === void 0 && (o = /* @__PURE__ */ new Set(), l.set(a, o));
      o.has(t) || (zr = !0, o.add(t), e = Cg.bind(null, e, a, t), a.then(e, e));
    }
    function Cg(e, a, t) {
      var l = e.pingCache;
      l !== null && l.delete(a), e.pingedLanes |= e.suspendedLanes & t, e.warmLanes &= ~t, $ === e && (N & t) === t && (ne === 4 || ne === 3 && (N & 62914560) === N && 300 > ea() - Xs ? (V & 2) === 0 && Xl(e, 0) : qr |= t, Gl === N && (Gl = 0)), Oa(e);
    }
    function Em(e, a) {
      a === 0 && (a = Ic()), e = el(e, a), e !== null && (au(e, a), Oa(e));
    }
    function vg(e) {
      var a = e.memoizedState, t = 0;
      a !== null && (t = a.retryLane), Em(e, t);
    }
    function Ig(e, a) {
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
          throw Error(C(314));
      }
      l !== null && l.delete(a), Em(e, t);
    }
    function kg(e, a) {
      return er(e, a);
    }
    var vs = null, gl = null, Fi = !1, Is = !1, Jf = !1, gt = 0;
    function Oa(e) {
      e !== gl && e.next === null && (gl === null ? vs = gl = e : gl = gl.next = e), Is = !0, Fi || (Fi = !0, Mg());
    }
    function fu(e, a) {
      if (!Jf && Is) {
        Jf = !0;
        do
          for (var t = !1, l = vs; l !== null; ) {
            if (!a)
              if (e !== 0) {
                var o = l.pendingLanes;
                if (o === 0) var u = 0;
                else {
                  var s = l.suspendedLanes, f = l.pingedLanes;
                  u = (1 << 31 - ta(42 | e) + 1) - 1, u &= o & ~(s & ~f), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
                }
                u !== 0 && (t = !0, Xd(l, u));
              } else
                u = N, u = Os(
                  l,
                  l === $ ? u : 0,
                  l.cancelPendingCommit !== null || l.timeoutHandle !== -1
                ), (u & 3) === 0 || eu(l, u) || (t = !0, Xd(l, u));
            l = l.next;
          }
        while (t);
        Jf = !1;
      }
    }
    function Ag() {
      Hm();
    }
    function Hm() {
      Is = Fi = !1;
      var e = 0;
      gt !== 0 && Ug() && (e = gt);
      for (var a = ea(), t = null, l = vs; l !== null; ) {
        var o = l.next, u = Um(l, a);
        u === 0 ? (l.next = null, t === null ? vs = o : t.next = o, o === null && (gl = t)) : (t = l, (e !== 0 || (u & 3) !== 0) && (Is = !0)), l = o;
      }
      xe !== 0 && xe !== 5 || fu(e, !1), gt !== 0 && (gt = 0);
    }
    function Um(e, a) {
      for (var t = e.suspendedLanes, l = e.pingedLanes, o = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
        var s = 31 - ta(u), f = 1 << s, i = o[s];
        i === -1 ? ((f & t) === 0 || (f & l) !== 0) && (o[s] = e0(f, a)) : i <= a && (e.expiredLanes |= f), u &= ~f;
      }
      if (a = $, t = N, t = Os(
        e,
        e === a ? t : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l = e.callbackNode, t === 0 || e === a && (K === 2 || K === 9) || e.cancelPendingCommit !== null)
        return l !== null && l !== null && Af(l), e.callbackNode = null, e.callbackPriority = 0;
      if ((t & 3) === 0 || eu(e, t)) {
        if (a = t & -t, a === e.callbackPriority) return a;
        switch (l !== null && Af(l), tr(t)) {
          case 2:
          case 8:
            t = Cc;
            break;
          case 32:
            t = fs;
            break;
          case 268435456:
            t = vc;
            break;
          default:
            t = fs;
        }
        return l = zm.bind(null, e), t = er(t, l), e.callbackPriority = a, e.callbackNode = t, a;
      }
      return l !== null && l !== null && Af(l), e.callbackPriority = 2, e.callbackNode = null, 2;
    }
    function zm(e, a) {
      if (xe !== 0 && xe !== 5)
        return e.callbackNode = null, e.callbackPriority = 0, null;
      var t = e.callbackNode;
      if (Ks() && e.callbackNode !== t)
        return null;
      var l = N;
      return l = Os(
        e,
        e === $ ? l : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l === 0 ? null : (Sm(e, l, a), Um(e, ea()), e.callbackNode != null && e.callbackNode === t ? zm.bind(null, e) : null);
    }
    function Xd(e, a) {
      if (Ks()) return null;
      Sm(e, a, !0);
    }
    function Mg() {
      qg(function() {
        (V & 6) !== 0 ? er(
          Sc,
          Ag
        ) : Hm();
      });
    }
    function Pr() {
      if (gt === 0) {
        var e = Nl;
        e === 0 && (e = ku, ku <<= 1, (ku & 261888) === 0 && (ku = 256)), gt = e;
      }
      return gt;
    }
    function Vd(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Xu("" + e);
    }
    function Wd(e, a) {
      var t = a.ownerDocument.createElement("input");
      return t.name = a.name, t.value = a.value, e.id && t.setAttribute("form", e.id), a.parentNode.insertBefore(t, a), e = new FormData(e), t.parentNode.removeChild(t), e;
    }
    function Tg(e, a, t, l, o) {
      if (a === "submit" && t && t.stateNode === o) {
        var u = Vd(
          (o[Ke] || null).action
        ), s = l.submitter;
        s && (a = (a = s[Ke] || null) ? Vd(a.formAction) : s.getAttribute("formAction"), a !== null && (u = a, s = null));
        var f = new Es(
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
                  if (gt !== 0) {
                    var i = s ? Wd(o, s) : new FormData(o);
                    Di(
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
                  typeof u == "function" && (f.preventDefault(), i = s ? Wd(o, s) : new FormData(o), Di(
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
    for (qu = 0; qu < wi.length; qu++)
      Nu = wi[qu], Kd = Nu.toLowerCase(), Yd = Nu[0].toUpperCase() + Nu.slice(1), xa(
        Kd,
        "on" + Yd
      );
    var Nu, Kd, Yd, qu;
    xa(jc, "onAnimationEnd");
    xa(Zc, "onAnimationIteration");
    xa(Qc, "onAnimationStart");
    xa("dblclick", "onDoubleClick");
    xa("focusin", "onFocus");
    xa("focusout", "onBlur");
    xa(K0, "onTransitionRun");
    xa(Y0, "onTransitionStart");
    xa(j0, "onTransitionCancel");
    xa(Jc, "onTransitionEnd");
    zl("onMouseEnter", ["mouseout", "mouseover"]);
    zl("onMouseLeave", ["mouseout", "mouseover"]);
    zl("onPointerEnter", ["pointerout", "pointerover"]);
    zl("onPointerLeave", ["pointerout", "pointerover"]);
    Qt(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(" ")
    );
    Qt(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    );
    Qt("onBeforeInput", [
      "compositionend",
      "keypress",
      "textInput",
      "paste"
    ]);
    Qt(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    );
    Qt(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    );
    Qt(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
    var Ko = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ), Bg = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ko)
    );
    function qm(e, a) {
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
              } catch (h) {
                rs(h);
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
              } catch (h) {
                rs(h);
              }
              o.currentTarget = null, u = i;
            }
        }
      }
    }
    function z(e, a) {
      var t = a[di];
      t === void 0 && (t = a[di] = /* @__PURE__ */ new Set());
      var l = e + "__bubble";
      t.has(l) || (Nm(a, e, 2, !1), t.add(l));
    }
    function $f(e, a, t) {
      var l = 0;
      a && (l |= 4), Nm(
        t,
        e,
        l,
        a
      );
    }
    var Pu = "_reactListening" + Math.random().toString(36).slice(2);
    function Fr(e) {
      if (!e[Pu]) {
        e[Pu] = !0, Bc.forEach(function(t) {
          t !== "selectionchange" && (Bg.has(t) || $f(t, !1, e), $f(t, !0, e));
        });
        var a = e.nodeType === 9 ? e : e.ownerDocument;
        a === null || a[Pu] || (a[Pu] = !0, $f("selectionchange", !1, a));
      }
    }
    function Nm(e, a, t, l) {
      switch (Jm(a)) {
        case 2:
          var o = oL;
          break;
        case 8:
          o = uL;
          break;
        default:
          o = Vr;
      }
      t = o.bind(
        null,
        a,
        t,
        e
      ), o = void 0, !gi || a !== "touchstart" && a !== "touchmove" && a !== "wheel" || (o = !0), l ? o !== void 0 ? e.addEventListener(a, t, {
        capture: !0,
        passive: o
      }) : e.addEventListener(a, t, !0) : o !== void 0 ? e.addEventListener(a, t, {
        passive: o
      }) : e.addEventListener(a, t, !1);
    }
    function ei(e, a, t, l, o) {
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
              if (s = wl(f), s === null) return;
              if (i = s.tag, i === 5 || i === 6 || i === 26 || i === 27) {
                l = u = s;
                continue e;
              }
              f = f.parentNode;
            }
          }
          l = l.return;
        }
      qc(function() {
        var r = u, h = ur(t), L = [];
        e: {
          var c = $c.get(e);
          if (c !== void 0) {
            var m = Es, x = e;
            switch (e) {
              case "keypress":
                if (Wu(t) === 0) break e;
              case "keydown":
              case "keyup":
                m = I0;
                break;
              case "focusin":
                x = "focus", m = Rf;
                break;
              case "focusout":
                x = "blur", m = Rf;
                break;
              case "beforeblur":
              case "afterblur":
                m = Rf;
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
                m = ad;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                m = p0;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                m = M0;
                break;
              case jc:
              case Zc:
              case Qc:
                m = g0;
                break;
              case Jc:
                m = B0;
                break;
              case "scroll":
              case "scrollend":
                m = d0;
                break;
              case "wheel":
                m = R0;
                break;
              case "copy":
              case "cut":
              case "paste":
                m = y0;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                m = ld;
                break;
              case "toggle":
              case "beforetoggle":
                m = E0;
            }
            var b = (a & 4) !== 0, v = !b && (e === "scroll" || e === "scrollend"), p = b ? c !== null ? c + "Capture" : null : c;
            b = [];
            for (var n = r, g; n !== null; ) {
              var y = n;
              if (g = y.stateNode, y = y.tag, y !== 5 && y !== 26 && y !== 27 || g === null || p === null || (y = No(n, p), y != null && b.push(
                Yo(n, y, g)
              )), v) break;
              n = n.return;
            }
            0 < b.length && (c = new m(
              c,
              x,
              null,
              t,
              h
            ), L.push({ event: c, listeners: b }));
          }
        }
        if ((a & 7) === 0) {
          e: {
            if (c = e === "mouseover" || e === "pointerover", m = e === "mouseout" || e === "pointerout", c && t !== hi && (x = t.relatedTarget || t.fromElement) && (wl(x) || x[Kl]))
              break e;
            if ((m || c) && (c = h.window === h ? h : (c = h.ownerDocument) ? c.defaultView || c.parentWindow : window, m ? (x = t.relatedTarget || t.toElement, m = r, x = x ? wl(x) : null, x !== null && (v = Jo(x), b = x.tag, x !== v || b !== 5 && b !== 27 && b !== 6) && (x = null)) : (m = null, x = r), m !== x)) {
              if (b = ad, y = "onMouseLeave", p = "onMouseEnter", n = "mouse", (e === "pointerout" || e === "pointerover") && (b = ld, y = "onPointerLeave", p = "onPointerEnter", n = "pointer"), v = m == null ? c : So(m), g = x == null ? c : So(x), c = new b(
                y,
                n + "leave",
                m,
                t,
                h
              ), c.target = v, c.relatedTarget = g, y = null, wl(h) === r && (b = new b(
                p,
                n + "enter",
                x,
                t,
                h
              ), b.target = g, b.relatedTarget = v, y = b), v = y, m && x)
                a: {
                  for (b = Dg, p = m, n = x, g = 0, y = p; y; y = b(y))
                    g++;
                  y = 0;
                  for (var A = n; A; A = b(A))
                    y++;
                  for (; 0 < g - y; )
                    p = b(p), g--;
                  for (; 0 < y - g; )
                    n = b(n), y--;
                  for (; g--; ) {
                    if (p === n || n !== null && p === n.alternate) {
                      b = p;
                      break a;
                    }
                    p = b(p), n = b(n);
                  }
                  b = null;
                }
              else b = null;
              m !== null && jd(
                L,
                c,
                m,
                b,
                !1
              ), x !== null && v !== null && jd(
                L,
                v,
                x,
                b,
                !0
              );
            }
          }
          e: {
            if (c = r ? So(r) : window, m = c.nodeName && c.nodeName.toLowerCase(), m === "select" || m === "input" && c.type === "file")
              var D = fd;
            else if (sd(c))
              if (Xc)
                D = X0;
              else {
                D = G0;
                var k = F0;
              }
            else
              m = c.nodeName, !m || m.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && or(r.elementType) && (D = fd) : D = _0;
            if (D && (D = D(e, r))) {
              _c(
                L,
                D,
                t,
                h
              );
              break e;
            }
            k && k(e, c, r), e === "focusout" && r && c.type === "number" && r.memoizedProps.value != null && mi(c, "number", c.value);
          }
          switch (k = r ? So(r) : window, e) {
            case "focusin":
              (sd(k) || k.contentEditable === "true") && (Sl = k, Li = r, Ao = null);
              break;
            case "focusout":
              Ao = Li = Sl = null;
              break;
            case "mousedown":
              yi = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              yi = !1, dd(L, t, h);
              break;
            case "selectionchange":
              if (W0) break;
            case "keydown":
            case "keyup":
              dd(L, t, h);
          }
          var M;
          if (ir)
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
            xl ? Fc(e, t) && (T = "onCompositionEnd") : e === "keydown" && t.keyCode === 229 && (T = "onCompositionStart");
          T && (Pc && t.locale !== "ko" && (xl || T !== "onCompositionStart" ? T === "onCompositionEnd" && xl && (M = Nc()) : (pt = h, sr = "value" in pt ? pt.value : pt.textContent, xl = !0)), k = ks(r, T), 0 < k.length && (T = new td(
            T,
            e,
            null,
            t,
            h
          ), L.push({ event: T, listeners: k }), M ? T.data = M : (M = Gc(t), M !== null && (T.data = M)))), (M = U0 ? z0(e, t) : q0(e, t)) && (T = ks(r, "onBeforeInput"), 0 < T.length && (k = new td(
            "onBeforeInput",
            "beforeinput",
            null,
            t,
            h
          ), L.push({
            event: k,
            listeners: T
          }), k.data = M)), Tg(
            L,
            e,
            r,
            t,
            h
          );
        }
        qm(L, a);
      });
    }
    function Yo(e, a, t) {
      return {
        instance: e,
        listener: a,
        currentTarget: t
      };
    }
    function ks(e, a) {
      for (var t = a + "Capture", l = []; e !== null; ) {
        var o = e, u = o.stateNode;
        if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || u === null || (o = No(e, t), o != null && l.unshift(
          Yo(e, o, u)
        ), o = No(e, a), o != null && l.push(
          Yo(e, o, u)
        )), e.tag === 3) return l;
        e = e.return;
      }
      return [];
    }
    function Dg(e) {
      if (e === null) return null;
      do
        e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function jd(e, a, t, l, o) {
      for (var u = a._reactName, s = []; t !== null && t !== l; ) {
        var f = t, i = f.alternate, r = f.stateNode;
        if (f = f.tag, i !== null && i === l) break;
        f !== 5 && f !== 26 && f !== 27 || r === null || (i = r, o ? (r = No(t, u), r != null && s.unshift(
          Yo(t, r, i)
        )) : o || (r = No(t, u), r != null && s.push(
          Yo(t, r, i)
        ))), t = t.return;
      }
      s.length !== 0 && e.push({ event: a, listeners: s });
    }
    var Rg = /\r\n?/g, Og = /\u0000|\uFFFD/g;
    function Zd(e) {
      return (typeof e == "string" ? e : "" + e).replace(Rg, `
`).replace(Og, "");
    }
    function Pm(e, a) {
      return a = Zd(a), Zd(e) === a;
    }
    function Z(e, a, t, l, o, u) {
      switch (t) {
        case "children":
          typeof l == "string" ? a === "body" || a === "textarea" && l === "" || ql(e, l) : (typeof l == "number" || typeof l == "bigint") && a !== "body" && ql(e, "" + l);
          break;
        case "className":
          Tu(e, "class", l);
          break;
        case "tabIndex":
          Tu(e, "tabindex", l);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          Tu(e, t, l);
          break;
        case "style":
          zc(e, l, u);
          break;
        case "data":
          if (a !== "object") {
            Tu(e, "data", l);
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
          l = Xu("" + l), e.setAttribute(t, l);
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
          l = Xu("" + l), e.setAttribute(t, l);
          break;
        case "onClick":
          l != null && (e.onclick = Xa);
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
              throw Error(C(61));
            if (t = l.__html, t != null) {
              if (o.children != null) throw Error(C(60));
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
          t = Xu("" + l), e.setAttributeNS(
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
          z("beforetoggle", e), z("toggle", e), _u(e, "popover", l);
          break;
        case "xlinkActuate":
          Ua(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:actuate",
            l
          );
          break;
        case "xlinkArcrole":
          Ua(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:arcrole",
            l
          );
          break;
        case "xlinkRole":
          Ua(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:role",
            l
          );
          break;
        case "xlinkShow":
          Ua(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:show",
            l
          );
          break;
        case "xlinkTitle":
          Ua(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:title",
            l
          );
          break;
        case "xlinkType":
          Ua(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:type",
            l
          );
          break;
        case "xmlBase":
          Ua(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:base",
            l
          );
          break;
        case "xmlLang":
          Ua(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:lang",
            l
          );
          break;
        case "xmlSpace":
          Ua(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:space",
            l
          );
          break;
        case "is":
          _u(e, "is", l);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (t = r0.get(t) || t, _u(e, t, l));
      }
    }
    function Gi(e, a, t, l, o, u) {
      switch (t) {
        case "style":
          zc(e, l, u);
          break;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l))
              throw Error(C(61));
            if (t = l.__html, t != null) {
              if (o.children != null) throw Error(C(60));
              e.innerHTML = t;
            }
          }
          break;
        case "children":
          typeof l == "string" ? ql(e, l) : (typeof l == "number" || typeof l == "bigint") && ql(e, "" + l);
          break;
        case "onScroll":
          l != null && z("scroll", e);
          break;
        case "onScrollEnd":
          l != null && z("scrollend", e);
          break;
        case "onClick":
          l != null && (e.onclick = Xa);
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
          if (!Dc.hasOwnProperty(t))
            e: {
              if (t[0] === "o" && t[1] === "n" && (o = t.endsWith("Capture"), a = t.slice(2, o ? t.length - 7 : void 0), u = e[Ke] || null, u = u != null ? u[t] : null, typeof u == "function" && e.removeEventListener(a, u, o), typeof l == "function")) {
                typeof u != "function" && u !== null && (t in e ? e[t] = null : e.hasAttribute(t) && e.removeAttribute(t)), e.addEventListener(a, l, o);
                break e;
              }
              t in e ? e[t] = l : l === !0 ? e.setAttribute(t, "") : _u(e, t, l);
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
                    throw Error(C(137, a));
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
                    i = h;
                    break;
                  case "defaultChecked":
                    r = h;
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
                      throw Error(C(137, a));
                    break;
                  default:
                    Z(e, a, l, h, t, null);
                }
            }
          Ec(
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
          a = u, t = s, e.multiple = !!l, a != null ? Bl(e, !!l, a, !1) : t != null && Bl(e, !!l, t, !0);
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
                  if (f != null) throw Error(C(91));
                  break;
                default:
                  Z(e, a, s, f, t, null);
              }
          Uc(e, l, o, u);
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
          for (l = 0; l < Ko.length; l++)
            z(Ko[l], e);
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
                  throw Error(C(137, a));
                default:
                  Z(e, a, r, l, t, null);
              }
          return;
        default:
          if (or(a)) {
            for (h in t)
              t.hasOwnProperty(h) && (l = t[h], l !== void 0 && Gi(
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
        t.hasOwnProperty(f) && (l = t[f], l != null && Z(e, a, f, l, t, null));
    }
    function Eg(e, a, t, l) {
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
          var o = null, u = null, s = null, f = null, i = null, r = null, h = null;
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
                    throw Error(C(137, a));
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
          pi(
            e,
            s,
            f,
            i,
            r,
            h,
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
          a = f, t = s, l = m, c != null ? Bl(e, !!t, c, !1) : !!l != !!t && (a != null ? Bl(e, !!t, a, !0) : Bl(e, !!t, t ? [] : "", !1));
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
                  if (o != null) throw Error(C(91));
                  break;
                default:
                  o !== u && Z(e, a, s, o, l, u);
              }
          Hc(e, c, m);
          return;
        case "option":
          for (var x in t)
            c = t[x], t.hasOwnProperty(x) && c != null && !l.hasOwnProperty(x) && (x === "selected" ? e.selected = !1 : Z(
              e,
              a,
              x,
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
          for (var b in t)
            c = t[b], t.hasOwnProperty(b) && c != null && !l.hasOwnProperty(b) && Z(e, a, b, null, l, c);
          for (r in l)
            if (c = l[r], m = t[r], l.hasOwnProperty(r) && c !== m && (c != null || m != null))
              switch (r) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (c != null)
                    throw Error(C(137, a));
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
          if (or(a)) {
            for (var v in t)
              c = t[v], t.hasOwnProperty(v) && c !== void 0 && !l.hasOwnProperty(v) && Gi(
                e,
                a,
                v,
                void 0,
                l,
                c
              );
            for (h in l)
              c = l[h], m = t[h], !l.hasOwnProperty(h) || c === m || c === void 0 && m === void 0 || Gi(
                e,
                a,
                h,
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
    function Qd(e) {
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
    function Hg() {
      if (typeof performance.getEntriesByType == "function") {
        for (var e = 0, a = 0, t = performance.getEntriesByType("resource"), l = 0; l < t.length; l++) {
          var o = t[l], u = o.transferSize, s = o.initiatorType, f = o.duration;
          if (u && f && Qd(s)) {
            for (s = 0, f = o.responseEnd, l += 1; l < t.length; l++) {
              var i = t[l], r = i.startTime;
              if (r > f) break;
              var h = i.transferSize, L = i.initiatorType;
              h && Qd(L) && (i = i.responseEnd, s += h * (i < f ? 1 : (f - r) / (i - r)));
            }
            if (--l, a += 8 * (u + s) / (o.duration / 1e3), e++, 10 < e) break;
          }
        }
        if (0 < e) return a / e / 1e6;
      }
      return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
    }
    var _i = null, Xi = null;
    function As(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function Jd(e) {
      switch (e) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function Fm(e, a) {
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
    function Vi(e, a) {
      return e === "textarea" || e === "noscript" || typeof a.children == "string" || typeof a.children == "number" || typeof a.children == "bigint" || typeof a.dangerouslySetInnerHTML == "object" && a.dangerouslySetInnerHTML !== null && a.dangerouslySetInnerHTML.__html != null;
    }
    var ai = null;
    function Ug() {
      var e = window.event;
      return e && e.type === "popstate" ? e === ai ? !1 : (ai = e, !0) : (ai = null, !1);
    }
    var Gm = typeof setTimeout == "function" ? setTimeout : void 0, zg = typeof clearTimeout == "function" ? clearTimeout : void 0, $d = typeof Promise == "function" ? Promise : void 0, qg = typeof queueMicrotask == "function" ? queueMicrotask : typeof $d < "u" ? function(e) {
      return $d.resolve(null).then(e).catch(Ng);
    } : Gm;
    function Ng(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function Dt(e) {
      return e === "head";
    }
    function ec(e, a) {
      var t = a, l = 0;
      do {
        var o = t.nextSibling;
        if (e.removeChild(t), o && o.nodeType === 8)
          if (t = o.data, t === "/$" || t === "/&") {
            if (l === 0) {
              e.removeChild(o), Wl(a);
              return;
            }
            l--;
          } else if (t === "$" || t === "$?" || t === "$~" || t === "$!" || t === "&")
            l++;
          else if (t === "html")
            zo(e.ownerDocument.documentElement);
          else if (t === "head") {
            t = e.ownerDocument.head, zo(t);
            for (var u = t.firstChild; u; ) {
              var s = u.nextSibling, f = u.nodeName;
              u[tu] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && u.rel.toLowerCase() === "stylesheet" || t.removeChild(u), u = s;
            }
          } else
            t === "body" && zo(e.ownerDocument.body);
        t = o;
      } while (t);
      Wl(a);
    }
    function ac(e, a) {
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
    function Wi(e) {
      var a = e.firstChild;
      for (a && a.nodeType === 10 && (a = a.nextSibling); a; ) {
        var t = a;
        switch (a = a.nextSibling, t.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            Wi(t), lr(t);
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
    function Pg(e, a, t, l) {
      for (; e.nodeType === 1; ) {
        var o = t;
        if (e.nodeName.toLowerCase() !== a.toLowerCase()) {
          if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
            break;
        } else if (l) {
          if (!e[tu])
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
        if (e = ga(e.nextSibling), e === null) break;
      }
      return null;
    }
    function Fg(e, a, t) {
      if (a === "") return null;
      for (; e.nodeType !== 3; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = ga(e.nextSibling), e === null)) return null;
      return e;
    }
    function _m(e, a) {
      for (; e.nodeType !== 8; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = ga(e.nextSibling), e === null)) return null;
      return e;
    }
    function Ki(e) {
      return e.data === "$?" || e.data === "$~";
    }
    function Yi(e) {
      return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
    }
    function Gg(e, a) {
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
    function ga(e) {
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
    var ji = null;
    function tc(e) {
      e = e.nextSibling;
      for (var a = 0; e; ) {
        if (e.nodeType === 8) {
          var t = e.data;
          if (t === "/$" || t === "/&") {
            if (a === 0)
              return ga(e.nextSibling);
            a--;
          } else
            t !== "$" && t !== "$!" && t !== "$?" && t !== "$~" && t !== "&" || a++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function lc(e) {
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
    function Xm(e, a, t) {
      switch (a = As(t), e) {
        case "html":
          if (e = a.documentElement, !e) throw Error(C(452));
          return e;
        case "head":
          if (e = a.head, !e) throw Error(C(453));
          return e;
        case "body":
          if (e = a.body, !e) throw Error(C(454));
          return e;
        default:
          throw Error(C(451));
      }
    }
    function zo(e) {
      for (var a = e.attributes; a.length; )
        e.removeAttributeNode(a[0]);
      lr(e);
    }
    var La = /* @__PURE__ */ new Map(), oc = /* @__PURE__ */ new Set();
    function Ms(e) {
      return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
    }
    var et = W.d;
    W.d = {
      f: _g,
      r: Xg,
      D: Vg,
      C: Wg,
      L: Kg,
      m: Yg,
      X: Zg,
      S: jg,
      M: Qg
    };
    function _g() {
      var e = et.f(), a = Vs();
      return e || a;
    }
    function Xg(e) {
      var a = Yl(e);
      a !== null && a.tag === 5 && a.type === "form" ? zp(a) : et.r(e);
    }
    var Jl = typeof document > "u" ? null : document;
    function Vm(e, a, t) {
      var l = Jl;
      if (l && typeof a == "string" && a) {
        var o = ca(a);
        o = 'link[rel="' + e + '"][href="' + o + '"]', typeof t == "string" && (o += '[crossorigin="' + t + '"]'), oc.has(o) || (oc.add(o), e = { rel: e, crossOrigin: t, href: a }, l.querySelector(o) === null && (a = l.createElement("link"), Oe(a, "link", e), Ie(a), l.head.appendChild(a)));
      }
    }
    function Vg(e) {
      et.D(e), Vm("dns-prefetch", e, null);
    }
    function Wg(e, a) {
      et.C(e, a), Vm("preconnect", e, a);
    }
    function Kg(e, a, t) {
      et.L(e, a, t);
      var l = Jl;
      if (l && e && a) {
        var o = 'link[rel="preload"][as="' + ca(a) + '"]';
        a === "image" && t && t.imageSrcSet ? (o += '[imagesrcset="' + ca(
          t.imageSrcSet
        ) + '"]', typeof t.imageSizes == "string" && (o += '[imagesizes="' + ca(
          t.imageSizes
        ) + '"]')) : o += '[href="' + ca(e) + '"]';
        var u = o;
        switch (a) {
          case "style":
            u = Vl(e);
            break;
          case "script":
            u = $l(e);
        }
        La.has(u) || (e = ue(
          {
            rel: "preload",
            href: a === "image" && t && t.imageSrcSet ? void 0 : e,
            as: a
          },
          t
        ), La.set(u, e), l.querySelector(o) !== null || a === "style" && l.querySelector(iu(u)) || a === "script" && l.querySelector(ru(u)) || (a = l.createElement("link"), Oe(a, "link", e), Ie(a), l.head.appendChild(a)));
      }
    }
    function Yg(e, a) {
      et.m(e, a);
      var t = Jl;
      if (t && e) {
        var l = a && typeof a.as == "string" ? a.as : "script", o = 'link[rel="modulepreload"][as="' + ca(l) + '"][href="' + ca(e) + '"]', u = o;
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            u = $l(e);
        }
        if (!La.has(u) && (e = ue({ rel: "modulepreload", href: e }, a), La.set(u, e), t.querySelector(o) === null)) {
          switch (l) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (t.querySelector(ru(u)))
                return;
          }
          l = t.createElement("link"), Oe(l, "link", e), Ie(l), t.head.appendChild(l);
        }
      }
    }
    function jg(e, a, t) {
      et.S(e, a, t);
      var l = Jl;
      if (l && e) {
        var o = Tl(l).hoistableStyles, u = Vl(e);
        a = a || "default";
        var s = o.get(u);
        if (!s) {
          var f = { loading: 0, preload: null };
          if (s = l.querySelector(
            iu(u)
          ))
            f.loading = 5;
          else {
            e = ue(
              { rel: "stylesheet", href: e, "data-precedence": a },
              t
            ), (t = La.get(u)) && Gr(e, t);
            var i = s = l.createElement("link");
            Ie(i), Oe(i, "link", e), i._p = new Promise(function(r, h) {
              i.onload = r, i.onerror = h;
            }), i.addEventListener("load", function() {
              f.loading |= 1;
            }), i.addEventListener("error", function() {
              f.loading |= 2;
            }), f.loading |= 4, es(s, a, l);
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
    function Zg(e, a) {
      et.X(e, a);
      var t = Jl;
      if (t && e) {
        var l = Tl(t).hoistableScripts, o = $l(e), u = l.get(o);
        u || (u = t.querySelector(ru(o)), u || (e = ue({ src: e, async: !0 }, a), (a = La.get(o)) && _r(e, a), u = t.createElement("script"), Ie(u), Oe(u, "link", e), t.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, l.set(o, u));
      }
    }
    function Qg(e, a) {
      et.M(e, a);
      var t = Jl;
      if (t && e) {
        var l = Tl(t).hoistableScripts, o = $l(e), u = l.get(o);
        u || (u = t.querySelector(ru(o)), u || (e = ue({ src: e, async: !0, type: "module" }, a), (a = La.get(o)) && _r(e, a), u = t.createElement("script"), Ie(u), Oe(u, "link", e), t.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, l.set(o, u));
      }
    }
    function uc(e, a, t, l) {
      var o = (o = Lt.current) ? Ms(o) : null;
      if (!o) throw Error(C(446));
      switch (e) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof t.precedence == "string" && typeof t.href == "string" ? (a = Vl(t.href), t = Tl(
            o
          ).hoistableStyles, l = t.get(a), l || (l = {
            type: "style",
            instance: null,
            count: 0,
            state: null
          }, t.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (t.rel === "stylesheet" && typeof t.href == "string" && typeof t.precedence == "string") {
            e = Vl(t.href);
            var u = Tl(
              o
            ).hoistableStyles, s = u.get(e);
            if (s || (o = o.ownerDocument || o, s = {
              type: "stylesheet",
              instance: null,
              count: 0,
              state: { loading: 0, preload: null }
            }, u.set(e, s), (u = o.querySelector(
              iu(e)
            )) && !u._p && (s.instance = u, s.state.loading = 5), La.has(e) || (t = {
              rel: "preload",
              as: "style",
              href: t.href,
              crossOrigin: t.crossOrigin,
              integrity: t.integrity,
              media: t.media,
              hrefLang: t.hrefLang,
              referrerPolicy: t.referrerPolicy
            }, La.set(e, t), u || Jg(
              o,
              e,
              t,
              s.state
            ))), a && l === null)
              throw Error(C(528, ""));
            return s;
          }
          if (a && l !== null)
            throw Error(C(529, ""));
          return null;
        case "script":
          return a = t.async, t = t.src, typeof t == "string" && a && typeof a != "function" && typeof a != "symbol" ? (a = $l(t), t = Tl(
            o
          ).hoistableScripts, l = t.get(a), l || (l = {
            type: "script",
            instance: null,
            count: 0,
            state: null
          }, t.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
        default:
          throw Error(C(444, e));
      }
    }
    function Vl(e) {
      return 'href="' + ca(e) + '"';
    }
    function iu(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function Wm(e) {
      return ue({}, e, {
        "data-precedence": e.precedence,
        precedence: null
      });
    }
    function Jg(e, a, t, l) {
      e.querySelector('link[rel="preload"][as="style"][' + a + "]") ? l.loading = 1 : (a = e.createElement("link"), l.preload = a, a.addEventListener("load", function() {
        return l.loading |= 1;
      }), a.addEventListener("error", function() {
        return l.loading |= 2;
      }), Oe(a, "link", t), Ie(a), e.head.appendChild(a));
    }
    function $l(e) {
      return '[src="' + ca(e) + '"]';
    }
    function ru(e) {
      return "script[async]" + e;
    }
    function sc(e, a, t) {
      if (a.count++, a.instance === null)
        switch (a.type) {
          case "style":
            var l = e.querySelector(
              'style[data-href~="' + ca(t.href) + '"]'
            );
            if (l)
              return a.instance = l, Ie(l), l;
            var o = ue({}, t, {
              "data-href": t.href,
              "data-precedence": t.precedence,
              href: null,
              precedence: null
            });
            return l = (e.ownerDocument || e).createElement(
              "style"
            ), Ie(l), Oe(l, "style", o), es(l, t.precedence, e), a.instance = l;
          case "stylesheet":
            o = Vl(t.href);
            var u = e.querySelector(
              iu(o)
            );
            if (u)
              return a.state.loading |= 4, a.instance = u, Ie(u), u;
            l = Wm(t), (o = La.get(o)) && Gr(l, o), u = (e.ownerDocument || e).createElement("link"), Ie(u);
            var s = u;
            return s._p = new Promise(function(f, i) {
              s.onload = f, s.onerror = i;
            }), Oe(u, "link", l), a.state.loading |= 4, es(u, t.precedence, e), a.instance = u;
          case "script":
            return u = $l(t.src), (o = e.querySelector(
              ru(u)
            )) ? (a.instance = o, Ie(o), o) : (l = t, (o = La.get(u)) && (l = ue({}, t), _r(l, o)), e = e.ownerDocument || e, o = e.createElement("script"), Ie(o), Oe(o, "link", l), e.head.appendChild(o), a.instance = o);
          case "void":
            return null;
          default:
            throw Error(C(443, a.type));
        }
      else
        a.type === "stylesheet" && (a.state.loading & 4) === 0 && (l = a.instance, a.state.loading |= 4, es(l, t.precedence, e));
      return a.instance;
    }
    function es(e, a, t) {
      for (var l = t.querySelectorAll(
        'link[rel="stylesheet"][data-precedence],style[data-precedence]'
      ), o = l.length ? l[l.length - 1] : null, u = o, s = 0; s < l.length; s++) {
        var f = l[s];
        if (f.dataset.precedence === a) u = f;
        else if (u !== o) break;
      }
      u ? u.parentNode.insertBefore(e, u.nextSibling) : (a = t.nodeType === 9 ? t.head : t, a.insertBefore(e, a.firstChild));
    }
    function Gr(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.title == null && (e.title = a.title);
    }
    function _r(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.integrity == null && (e.integrity = a.integrity);
    }
    var as = null;
    function fc(e, a, t) {
      if (as === null) {
        var l = /* @__PURE__ */ new Map(), o = as = /* @__PURE__ */ new Map();
        o.set(t, l);
      } else
        o = as, l = o.get(t), l || (l = /* @__PURE__ */ new Map(), o.set(t, l));
      if (l.has(e)) return l;
      for (l.set(e, null), t = t.getElementsByTagName(e), o = 0; o < t.length; o++) {
        var u = t[o];
        if (!(u[tu] || u[Be] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
          var s = u.getAttribute(a) || "";
          s = e + s;
          var f = l.get(s);
          f ? f.push(u) : l.set(s, [u]);
        }
      }
      return l;
    }
    function ic(e, a, t) {
      e = e.ownerDocument || e, e.head.insertBefore(
        t,
        a === "title" ? e.querySelector("head > title") : null
      );
    }
    function $g(e, a, t) {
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
    function Km(e) {
      return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
    }
    function eL(e, a, t, l) {
      if (t.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (t.state.loading & 4) === 0) {
        if (t.instance === null) {
          var o = Vl(l.href), u = a.querySelector(
            iu(o)
          );
          if (u) {
            a = u._p, a !== null && typeof a == "object" && typeof a.then == "function" && (e.count++, e = Ts.bind(e), a.then(e, e)), t.state.loading |= 4, t.instance = u, Ie(u);
            return;
          }
          u = a.ownerDocument || a, l = Wm(l), (o = La.get(o)) && Gr(l, o), u = u.createElement("link"), Ie(u);
          var s = u;
          s._p = new Promise(function(f, i) {
            s.onload = f, s.onerror = i;
          }), Oe(u, "link", l), t.instance = u;
        }
        e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(t, a), (a = t.state.preload) && (t.state.loading & 3) === 0 && (e.count++, t = Ts.bind(e), a.addEventListener("load", t), a.addEventListener("error", t));
      }
    }
    var ti = 0;
    function aL(e, a) {
      return e.stylesheets && e.count === 0 && ts(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(t) {
        var l = setTimeout(function() {
          if (e.stylesheets && ts(e, e.stylesheets), e.unsuspend) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        }, 6e4 + a);
        0 < e.imgBytes && ti === 0 && (ti = 62500 * Hg());
        var o = setTimeout(
          function() {
            if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ts(e, e.stylesheets), e.unsuspend)) {
              var u = e.unsuspend;
              e.unsuspend = null, u();
            }
          },
          (e.imgBytes > ti ? 50 : 800) + a
        );
        return e.unsuspend = t, function() {
          e.unsuspend = null, clearTimeout(l), clearTimeout(o);
        };
      } : null;
    }
    function Ts() {
      if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
        if (this.stylesheets) ts(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          this.unsuspend = null, e();
        }
      }
    }
    var Bs = null;
    function ts(e, a) {
      e.stylesheets = null, e.unsuspend !== null && (e.count++, Bs = /* @__PURE__ */ new Map(), a.forEach(tL, e), Bs = null, Ts.call(e));
    }
    function tL(e, a) {
      if (!(a.state.loading & 4)) {
        var t = Bs.get(e);
        if (t) var l = t.get(null);
        else {
          t = /* @__PURE__ */ new Map(), Bs.set(e, t);
          for (var o = e.querySelectorAll(
            "link[data-precedence],style[data-precedence]"
          ), u = 0; u < o.length; u++) {
            var s = o[u];
            (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (t.set(s.dataset.precedence, s), l = s);
          }
          l && t.set(null, l);
        }
        o = a.instance, s = o.getAttribute("data-precedence"), u = t.get(s) || l, u === l && t.set(null, o), t.set(s, o), this.count++, l = Ts.bind(this), o.addEventListener("load", l), o.addEventListener("error", l), u ? u.parentNode.insertBefore(o, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(o, e.firstChild)), a.state.loading |= 4;
      }
    }
    var jo = {
      $$typeof: _a,
      Provider: null,
      Consumer: null,
      _currentValue: Ft,
      _currentValue2: Ft,
      _threadCount: 0
    };
    function lL(e, a, t, l, o, u, s, f, i) {
      this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Mf(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Mf(0), this.hiddenUpdates = Mf(null), this.identifierPrefix = l, this.onUncaughtError = o, this.onCaughtError = u, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = i, this.incompleteTransitions = /* @__PURE__ */ new Map();
    }
    function Ym(e, a, t, l, o, u, s, f, i, r, h, L) {
      return e = new lL(
        e,
        a,
        t,
        s,
        i,
        r,
        h,
        L,
        f
      ), a = 1, u === !0 && (a |= 24), u = Je(3, null, null, a), e.current = u, u.stateNode = e, a = hr(), a.refCount++, e.pooledCache = a, a.refCount++, u.memoizedState = {
        element: l,
        isDehydrated: t,
        cache: a
      }, yr(u), e;
    }
    function jm(e) {
      return e ? (e = Il, e) : Il;
    }
    function Zm(e, a, t, l, o, u) {
      o = jm(o), l.context === null ? l.context = o : l.pendingContext = o, l = wt(a), l.payload = { element: t }, u = u === void 0 ? null : u, u !== null && (l.callback = u), t = bt(e, l, a), t !== null && (We(t, e, a), To(t, e, a));
    }
    function rc(e, a) {
      if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var t = e.retryLane;
        e.retryLane = t !== 0 && t < a ? t : a;
      }
    }
    function Xr(e, a) {
      rc(e, a), (e = e.alternate) && rc(e, a);
    }
    function Qm(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = el(e, 67108864);
        a !== null && We(a, e, 67108864), Xr(e, 67108864);
      }
    }
    function nc(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = la();
        a = ar(a);
        var t = el(e, a);
        t !== null && We(t, e, a), Xr(e, a);
      }
    }
    var Ds = !0;
    function oL(e, a, t, l) {
      var o = O.T;
      O.T = null;
      var u = W.p;
      try {
        W.p = 2, Vr(e, a, t, l);
      } finally {
        W.p = u, O.T = o;
      }
    }
    function uL(e, a, t, l) {
      var o = O.T;
      O.T = null;
      var u = W.p;
      try {
        W.p = 8, Vr(e, a, t, l);
      } finally {
        W.p = u, O.T = o;
      }
    }
    function Vr(e, a, t, l) {
      if (Ds) {
        var o = Zi(l);
        if (o === null)
          ei(
            e,
            a,
            l,
            Rs,
            t
          ), dc(e, l);
        else if (fL(
          o,
          e,
          a,
          t,
          l
        ))
          l.stopPropagation();
        else if (dc(e, l), a & 4 && -1 < sL.indexOf(e)) {
          for (; o !== null; ) {
            var u = Yl(o);
            if (u !== null)
              switch (u.tag) {
                case 3:
                  if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                    var s = qt(u.pendingLanes);
                    if (s !== 0) {
                      var f = u;
                      for (f.pendingLanes |= 2, f.entangledLanes |= 2; s; ) {
                        var i = 1 << 31 - ta(s);
                        f.entanglements[1] |= i, s &= ~i;
                      }
                      Oa(u), (V & 6) === 0 && (xs = ea() + 500, fu(0, !1));
                    }
                  }
                  break;
                case 31:
                case 13:
                  f = el(u, 2), f !== null && We(f, u, 2), Vs(), Xr(u, 2);
              }
            if (u = Zi(l), u === null && ei(
              e,
              a,
              l,
              Rs,
              t
            ), u === o) break;
            o = u;
          }
          o !== null && l.stopPropagation();
        } else
          ei(
            e,
            a,
            l,
            null,
            t
          );
      }
    }
    function Zi(e) {
      return e = ur(e), Wr(e);
    }
    var Rs = null;
    function Wr(e) {
      if (Rs = null, e = wl(e), e !== null) {
        var a = Jo(e);
        if (a === null) e = null;
        else {
          var t = a.tag;
          if (t === 13) {
            if (e = Lc(a), e !== null) return e;
            e = null;
          } else if (t === 31) {
            if (e = yc(a), e !== null) return e;
            e = null;
          } else if (t === 3) {
            if (a.stateNode.current.memoizedState.isDehydrated)
              return a.tag === 3 ? a.stateNode.containerInfo : null;
            e = null;
          } else a !== e && (e = null);
        }
      }
      return Rs = e, null;
    }
    function Jm(e) {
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
          switch (K1()) {
            case Sc:
              return 2;
            case Cc:
              return 8;
            case fs:
            case Y1:
              return 32;
            case vc:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Qi = !1, Ct = null, vt = null, It = null, Zo = /* @__PURE__ */ new Map(), Qo = /* @__PURE__ */ new Map(), dt = [], sL = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
      " "
    );
    function dc(e, a) {
      switch (e) {
        case "focusin":
        case "focusout":
          Ct = null;
          break;
        case "dragenter":
        case "dragleave":
          vt = null;
          break;
        case "mouseover":
        case "mouseout":
          It = null;
          break;
        case "pointerover":
        case "pointerout":
          Zo.delete(a.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Qo.delete(a.pointerId);
      }
    }
    function yo(e, a, t, l, o, u) {
      return e === null || e.nativeEvent !== u ? (e = {
        blockedOn: a,
        domEventName: t,
        eventSystemFlags: l,
        nativeEvent: u,
        targetContainers: [o]
      }, a !== null && (a = Yl(a), a !== null && Qm(a)), e) : (e.eventSystemFlags |= l, a = e.targetContainers, o !== null && a.indexOf(o) === -1 && a.push(o), e);
    }
    function fL(e, a, t, l, o) {
      switch (a) {
        case "focusin":
          return Ct = yo(
            Ct,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "dragenter":
          return vt = yo(
            vt,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "mouseover":
          return It = yo(
            It,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "pointerover":
          var u = o.pointerId;
          return Zo.set(
            u,
            yo(
              Zo.get(u) || null,
              e,
              a,
              t,
              l,
              o
            )
          ), !0;
        case "gotpointercapture":
          return u = o.pointerId, Qo.set(
            u,
            yo(
              Qo.get(u) || null,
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
    function $m(e) {
      var a = wl(e.target);
      if (a !== null) {
        var t = Jo(a);
        if (t !== null) {
          if (a = t.tag, a === 13) {
            if (a = Lc(t), a !== null) {
              e.blockedOn = a, Yn(e.priority, function() {
                nc(t);
              });
              return;
            }
          } else if (a === 31) {
            if (a = yc(t), a !== null) {
              e.blockedOn = a, Yn(e.priority, function() {
                nc(t);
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
    function ls(e) {
      if (e.blockedOn !== null) return !1;
      for (var a = e.targetContainers; 0 < a.length; ) {
        var t = Zi(e.nativeEvent);
        if (t === null) {
          t = e.nativeEvent;
          var l = new t.constructor(
            t.type,
            t
          );
          hi = l, t.target.dispatchEvent(l), hi = null;
        } else
          return a = Yl(t), a !== null && Qm(a), e.blockedOn = t, !1;
        a.shift();
      }
      return !0;
    }
    function cc(e, a, t) {
      ls(e) && t.delete(a);
    }
    function iL() {
      Qi = !1, Ct !== null && ls(Ct) && (Ct = null), vt !== null && ls(vt) && (vt = null), It !== null && ls(It) && (It = null), Zo.forEach(cc), Qo.forEach(cc);
    }
    function Fu(e, a) {
      e.blockedOn === a && (e.blockedOn = null, Qi || (Qi = !0, Se.unstable_scheduleCallback(
        Se.unstable_NormalPriority,
        iL
      )));
    }
    var Gu = null;
    function pc(e) {
      Gu !== e && (Gu = e, Se.unstable_scheduleCallback(
        Se.unstable_NormalPriority,
        function() {
          Gu === e && (Gu = null);
          for (var a = 0; a < e.length; a += 3) {
            var t = e[a], l = e[a + 1], o = e[a + 2];
            if (typeof l != "function") {
              if (Wr(l || t) === null)
                continue;
              break;
            }
            var u = Yl(t);
            u !== null && (e.splice(a, 3), a -= 3, Di(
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
    function Wl(e) {
      function a(i) {
        return Fu(i, e);
      }
      Ct !== null && Fu(Ct, e), vt !== null && Fu(vt, e), It !== null && Fu(It, e), Zo.forEach(a), Qo.forEach(a);
      for (var t = 0; t < dt.length; t++) {
        var l = dt[t];
        l.blockedOn === e && (l.blockedOn = null);
      }
      for (; 0 < dt.length && (t = dt[0], t.blockedOn === null); )
        $m(t), t.blockedOn === null && dt.shift();
      if (t = (e.ownerDocument || e).$$reactFormReplay, t != null)
        for (l = 0; l < t.length; l += 3) {
          var o = t[l], u = t[l + 1], s = o[Ke] || null;
          if (typeof u == "function")
            s || pc(t);
          else if (s) {
            var f = null;
            if (u && u.hasAttribute("formAction")) {
              if (o = u, s = u[Ke] || null)
                f = s.formAction;
              else if (Wr(o) !== null) continue;
            } else f = s.action;
            typeof f == "function" ? t[l + 1] = f : (t.splice(l, 3), l -= 3), pc(t);
          }
        }
    }
    function eh() {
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
    function Kr(e) {
      this._internalRoot = e;
    }
    Ys.prototype.render = Kr.prototype.render = function(e) {
      var a = this._internalRoot;
      if (a === null) throw Error(C(409));
      var t = a.current, l = la();
      Zm(t, l, e, a, null, null);
    };
    Ys.prototype.unmount = Kr.prototype.unmount = function() {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var a = e.containerInfo;
        Zm(e.current, 2, null, e, null, null), Vs(), a[Kl] = null;
      }
    };
    function Ys(e) {
      this._internalRoot = e;
    }
    Ys.prototype.unstable_scheduleHydration = function(e) {
      if (e) {
        var a = Tc();
        e = { blockedOn: null, target: e, priority: a };
        for (var t = 0; t < dt.length && a !== 0 && a < dt[t].priority; t++) ;
        dt.splice(t, 0, e), t === 0 && $m(e);
      }
    };
    var mc = hc.version;
    if (mc !== "19.2.8")
      throw Error(
        C(
          527,
          mc,
          "19.2.8"
        )
      );
    W.findDOMNode = function(e) {
      var a = e._reactInternals;
      if (a === void 0)
        throw typeof e.render == "function" ? Error(C(188)) : (e = Object.keys(e).join(","), Error(C(268, e)));
      return e = P1(a), e = e !== null ? wc(e) : null, e = e === null ? null : e.stateNode, e;
    };
    var rL = {
      bundleType: 0,
      version: "19.2.8",
      rendererPackageName: "react-dom",
      currentDispatcherRef: O,
      reconcilerVersion: "19.2.8"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (wo = __REACT_DEVTOOLS_GLOBAL_HOOK__, !wo.isDisabled && wo.supportsFiber))
      try {
        $o = wo.inject(
          rL
        ), aa = wo;
      } catch {
      }
    var wo;
    js.createRoot = function(e, a) {
      if (!gc(e)) throw Error(C(299));
      var t = !1, l = "", o = Vp, u = Wp, s = Kp;
      return a != null && (a.unstable_strictMode === !0 && (t = !0), a.identifierPrefix !== void 0 && (l = a.identifierPrefix), a.onUncaughtError !== void 0 && (o = a.onUncaughtError), a.onCaughtError !== void 0 && (u = a.onCaughtError), a.onRecoverableError !== void 0 && (s = a.onRecoverableError)), a = Ym(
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
        eh
      ), e[Kl] = a.current, Fr(e), new Kr(a);
    };
    js.hydrateRoot = function(e, a, t) {
      if (!gc(e)) throw Error(C(299));
      var l = !1, o = "", u = Vp, s = Wp, f = Kp, i = null;
      return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (o = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError), t.formState !== void 0 && (i = t.formState)), a = Ym(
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
        eh
      ), a.context = jm(null), t = a.current, l = la(), l = ar(l), o = wt(l), o.callback = null, bt(t, o, l), t = l, a.current.lanes = t, au(a, t), Oa(a), e[Kl] = a.current, Fr(e), new Ys(a);
    };
    js.version = "19.2.8";
  });

  // node_modules/react-dom/client.js
  var oh = ka((YL, lh) => {
    "use strict";
    function th() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(th);
        } catch (e) {
          console.error(e);
        }
    }
    th(), lh.exports = ah();
  });

  // node_modules/react/cjs/react-jsx-runtime.production.js
  var nh = ka(($s) => {
    "use strict";
    var hL = /* @__PURE__ */ Symbol.for("react.transitional.element"), gL = /* @__PURE__ */ Symbol.for("react.fragment");
    function rh(e, a, t) {
      var l = null;
      if (t !== void 0 && (l = "" + t), a.key !== void 0 && (l = "" + a.key), "key" in a) {
        t = {};
        for (var o in a)
          o !== "key" && (t[o] = a[o]);
      } else t = a;
      return a = t.ref, {
        $$typeof: hL,
        type: e,
        key: l,
        ref: a !== void 0 ? a : null,
        props: t
      };
    }
    $s.Fragment = gL;
    $s.jsx = rh;
    $s.jsxs = rh;
  });

  // node_modules/react/jsx-runtime.js
  var ch = ka((fy, dh) => {
    "use strict";
    dh.exports = nh();
  });

  // shopify/runtime/client.tsx
  var Ht = de(ie()), d1 = de(oh());

  // src/components/storefront/Storefront.tsx
  var Ue = de(ie());

  // shopify/runtime/router.tsx
  var du = de(ie());

  // src/components/storefront/launch-styles.ts
  var uh = [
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
  var sh = {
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
  var fh = {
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
  var ih = [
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
  var Ee = (e) => `/storefront/shoot/${e}.webp`, Yr = {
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
  for (let { sku: e, front: a, back: t } of ih)
    Yr[e] = [
      { src: a, label: "On model \xB7 front", status: "generated", view: "front" },
      { src: t, label: "On model \xB7 back", status: "generated", view: "back" }
    ];

  // src/components/storefront/catalog.ts
  var nu = ["men", "women", "unisex"], cL = {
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
  }, pL = {
    m02: { mark: "WON OF ONE wordmark", detail: "Full WON OF ONE wordmark on the front hem" },
    m03: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    w03: { mark: "WON OF ONE wordmark", detail: "WON OF ONE wordmark treatment" },
    w04: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    u01: { mark: "WO1 chest logo", detail: "WO1 chest logo" },
    u02: { mark: "WON OF ONE wordmark", detail: "WON OF ONE chest wordmark" }
  }, me = uh.map((e) => ({
    styleId: e.id,
    id: e.slug,
    ...sh[e.id],
    category: cL[e.id],
    audience: e.group,
    price: e.priceMinor,
    treatment: pL[e.id],
    variants: e.colours.map((a) => {
      let t = "backImage" in a ? a.backImage : void 0, l = t ? "photo" : a.image.includes("colour-preview") ? "preview" : "placeholder", o = Yr[a.sku], u = fh[a.sku], s = e.id === "m01" ? `/storefront/shoot/m01-${a.name.toLowerCase().replaceAll(" ", "-")}-product-` : void 0, f = [
        ...o ?? [],
        ...u ? [{ src: u, label: "Product \xB7 front", status: "mockup", view: "front" }] : !o || l !== "placeholder" ? [{ src: s ? `${s}front.webp` : a.image, label: o ? "Product \xB7 front" : t ? "Front" : "Product", status: l }] : [],
        ...t ? [{ src: s ? `${s}back.webp` : t, label: o ? "Product \xB7 back" : "Back", status: l }] : []
      ];
      return { ...a, image: f[0].src, backImage: o?.find((i) => i.view === "back")?.src ?? t, photos: f, mediaStatus: f[0].status };
    })
  }));
  function Zr(e) {
    return "backImage" in e && typeof e.backImage == "string" ? e.backImage : void 0;
  }
  function Zs(e) {
    return nu.some((a) => a === e);
  }
  function mL(e, a) {
    return Zs(a) && (e.audience === "Unisex" || e.audience.toLowerCase() === a);
  }
  function Qs(e) {
    return me.filter((a) => mL(a, e));
  }
  function Js(e) {
    return [...new Set(Qs(e).map((a) => a.category))];
  }
  var eo = (e) => new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    currencyDisplay: "code"
  }).format(e / 100), jr = { "/storefront/court.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-court.jpg?v=1796001113", "/storefront/hanger-rotations/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-side.webp?v=1796001112", "/storefront/hero/studio-intro-end.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112", "/storefront/hero/studio-intro-start.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", "/storefront/instagram/DcCNBKaylHX.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DcCNBKaylHX.jpg?v=1796001112", "/storefront/instagram/Dd1zvRQKQM9.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd1zvRQKQM9.jpg?v=1796001112", "/storefront/instagram/Dd624wVix7l.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd624wVix7l.jpg?v=1796001112", "/storefront/instagram/DdmOLtmI7Hz.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DdmOLtmI7Hz.jpg?v=1796001112", "/storefront/instagram/Ddr0TtNyjuC.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddr0TtNyjuC.jpg?v=1796001112", "/storefront/instagram/Ddz5Hofifcu.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddz5Hofifcu.jpg?v=1796001112", "/storefront/logo.png": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-logo.png?v=1796001112", "/storefront/products/m03-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-blue.webp?v=1796001112", "/storefront/products/m03-light-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-light-gray.webp?v=1796001112", "/storefront/products/m04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-black.webp?v=1796001112", "/storefront/products/m04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-white.webp?v=1796001112", "/storefront/products/m05-beige.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-beige.webp?v=1796001112", "/storefront/products/m05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-black.webp?v=1796001112", "/storefront/products/m05-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-white.webp?v=1796001112", "/storefront/products/u01-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-charcoal.webp?v=1796001112", "/storefront/products/u01-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-dark-blue.webp?v=1796001112", "/storefront/products/u01-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-white.webp?v=1796001112", "/storefront/products/u02-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-charcoal.webp?v=1796001112", "/storefront/products/u02-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-dark-blue.webp?v=1796001112", "/storefront/products/u02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-white.webp?v=1796001112", "/storefront/products/w01-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-coffee-brown.webp?v=1796001112", "/storefront/products/w01-royal-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-royal-blue.webp?v=1796001112", "/storefront/products/w01-wine-red.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-wine-red.webp?v=1796001112", "/storefront/products/w02-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-black.webp?v=1796001112", "/storefront/products/w02-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-coffee-brown.webp?v=1796001112", "/storefront/products/w02-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-navy-blue.webp?v=1796001112", "/storefront/products/w02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-white.webp?v=1796001112", "/storefront/products/w03-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-black.webp?v=1796001112", "/storefront/products/w03-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-brown.webp?v=1796001112", "/storefront/products/w03-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-purple.webp?v=1796001112", "/storefront/products/w03-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-navy-blue.webp?v=1796001112", "/storefront/products/w03-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-pink.webp?v=1796001112", "/storefront/products/w03-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-white.webp?v=1796001112", "/storefront/products/w04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-black.webp?v=1796001112", "/storefront/products/w04-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-brown.webp?v=1796001112", "/storefront/products/w04-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-purple.webp?v=1796001112", "/storefront/products/w04-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-navy-blue.webp?v=1796001112", "/storefront/products/w04-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-pink.webp?v=1796001112", "/storefront/products/w04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-white.webp?v=1796001113", "/storefront/products/w05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-black.webp?v=1796001112", "/storefront/products/w05-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-brown.webp?v=1796001112", "/storefront/products/w05-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-heather-gray.webp?v=1796001112", "/storefront/products/w05-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-pink.webp?v=1796001112", "/storefront/products/w06-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-black.webp?v=1796001112", "/storefront/products/w06-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-brown.webp?v=1796001112", "/storefront/products/w06-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-heather-gray.webp?v=1796001112", "/storefront/products/w06-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-pink.webp?v=1796001112", "/storefront/products/w07-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-black.webp?v=1796001112", "/storefront/products/w07-caramel.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-caramel.webp?v=1796001112", "/storefront/products/w07-khaki.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-khaki.webp?v=1796001112", "/storefront/products/w07-light-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-light-purple.webp?v=1796001112", "/storefront/products/w07-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-pink.webp?v=1796001112", "/storefront/products/w08-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-black.webp?v=1796001112", "/storefront/products/w08-caramel.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-caramel.webp?v=1796001112", "/storefront/products/w08-khaki.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-khaki.webp?v=1796001112", "/storefront/products/w08-light-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-light-purple.webp?v=1796001112", "/storefront/products/w08-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-pink.webp?v=1796001112", "/storefront/shoot/boxy-black-wo1-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-boxy-black-wo1-back-studio-v2.webp?v=1796020925", "/storefront/shoot/boxy-black-wo1-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wo1-front.webp?v=1796001112", "/storefront/shoot/boxy-black-wordmark-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-boxy-black-wordmark-back-studio-v2.webp?v=1796020931", "/storefront/shoot/boxy-black-wordmark-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wordmark-front.webp?v=1796001112", "/storefront/shoot/m01-black-action.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-m01-black-action-studio-v2.webp?v=1796020914", "/storefront/shoot/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-back.webp?v=1796001112", "/storefront/shoot/m01-black-detail.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-detail.webp?v=1796001112", "/storefront/shoot/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-front.webp?v=1796001112", "/storefront/shoot/m01-black-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-back.webp?v=1796001112", "/storefront/shoot/m01-black-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-front.webp?v=1796001112", "/storefront/shoot/m01-light-gray-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-back.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-full-body.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-navy-full-body-studio-v2.webp?v=1796020899", "/storefront/shoot/m01-navy-blue-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-front.webp?v=1796001112", "/storefront/shoot/m01-white-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-white-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-back.webp?v=1796001112", "/storefront/shoot/m01-white-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-front.webp?v=1796001112", "/storefront/shoot/m02-black-front-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-front-retouched.webp?v=1796001112", "/storefront/shoot/m02-black-outfit-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-outfit-retouched.webp?v=1796001112", "/storefront/shoot/m03-black-back-outfit.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-m03-black-back-outfit-studio-v2.webp?v=1796020920", "/storefront/shoot/m03-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m03-black-front.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-back.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-front.webp?v=1796001112", "/storefront/womens/w01-royal-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-back.webp?v=1796001112", "/storefront/womens/w01-royal-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-front.webp?v=1796001112", "/storefront/womens/w04-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-back.webp?v=1796001112", "/storefront/womens/w04-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-front.webp?v=1796001112", "/storefront/womens/w06-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-back.webp?v=1796001112", "/storefront/womens/w06-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-black.mp4": "https://cdn.shopify.com/videos/c/vp/722b63f4d406424399a7c09ab56c403c/722b63f4d406424399a7c09ab56c403c.SD-480p-0.9Mbps-103236560.mp4", "/storefront/hanger-rotations/m01-light-gray.mp4": "https://cdn.shopify.com/videos/c/vp/5f87699f9bd74b178baeaf0482e11839/5f87699f9bd74b178baeaf0482e11839.SD-480p-0.9Mbps-103236561.mp4", "/storefront/hanger-rotations/m01-navy-blue.mp4": "https://cdn.shopify.com/videos/c/vp/47509e8995f34232a34ea08cf6e53a47/47509e8995f34232a34ea08cf6e53a47.SD-480p-0.9Mbps-103236562.mp4", "/storefront/hanger-rotations/m01-white.mp4": "https://cdn.shopify.com/videos/c/vp/da528d23332c41478e8dee2953b8b36a/da528d23332c41478e8dee2953b8b36a.SD-480p-0.9Mbps-103236565.mp4", "/storefront/hero/studio-intro.mp4": "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4", "/storefront/hanger-rotations/rail/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-back.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue.mp4?v=1796066226", "/storefront/hanger-rotations/rail/m01-white-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-back.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white.mp4?v=1796066226", "/storefront/hanger-rotations/rail/m05-beige-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m05-beige-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/m05-beige.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige.mp4?v=1796066226", "/storefront/hanger-rotations/rail/u01-charcoal-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/u01-charcoal-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/u01-charcoal.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal.mp4?v=1796066226", "/storefront/hanger-rotations/rail/w03-pink-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w03-pink-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w03-pink.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink.mp4?v=1796066226", "/storefront/hanger-rotations/rail/w05-heather-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w05-heather-gray-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w05-heather-gray.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray.mp4?v=1796066226", "/storefront/hanger-rotations/rail/w06-brown-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w06-brown-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w06-brown.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown.mp4?v=1796066227", "/storefront/hanger-rotations/rail/w07-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w07-black-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w07-black.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black.mp4?v=1796066210" };
  for (let e of me) for (let a of e.variants) {
    a.image = jr[a.image] || a.image, a.backImage && (a.backImage = jr[a.backImage] || a.backImage);
    for (let t of a.photos) t.src = jr[t.src] || t.src;
  }

  // shopify/runtime/jsx-runtime.ts
  var he = de(ch());

  // shopify/media-dimensions.json
  var ph = {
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
  var mh = ph;
  function hh(e, a) {
    let t = a;
    return e === "img" && t && typeof t.src == "string" && mh[t.src] ? { ...mh[t.src], ...t } : t;
  }
  var d = (e, a, t) => (0, he.jsx)(e, hh(e, a), t), w = (e, a, t) => (0, he.jsxs)(e, hh(e, a), t);

  // shopify/runtime/router.tsx
  function Qr(e) {
    if (!e.startsWith("/") || e.startsWith("//")) return e;
    let a = new URL(e, "https://wonof1.com"), t = a.pathname.split("/").filter(Boolean);
    return t[0] === "product" && t[2] ? (a.pathname = "/products/" + t[2], a.searchParams.set("department", t[1])) : ["men", "women", "unisex"].includes(t[0]) && (a.pathname = "/pages/" + t[0], t[1] && a.searchParams.set("category", decodeURIComponent(t[1]))), a.pathname + a.search + a.hash;
  }
  function Jr(e) {
    let a = /^\/pages\/(men|women|unisex)$/.exec(e.pathname);
    if (a) return "/" + a[1] + (e.searchParams.get("category") ? "/" + encodeURIComponent(e.searchParams.get("category")) : "");
    let t = /^\/(?:pages\/shop-|products\/)([^/]+)$/.exec(e.pathname);
    if (t) {
      let l = me.find((s) => s.id === t[1]), o = e.searchParams.get("department"), u = l?.audience === "Unisex" && ["men", "women", "unisex"].includes(o ?? "") ? o : l?.audience.toLowerCase();
      return l ? `/product/${u}/${l.id}` : "/";
    }
    return "/";
  }
  var $r = (0, du.createContext)({ path: "/", router: { push() {
  } } });
  function gh({ path: e, router: a, children: t }) {
    return /* @__PURE__ */ d($r.Provider, { value: { path: e, router: a }, children: t });
  }
  var Lh = () => (0, du.useContext)($r).path, en = () => (0, du.useContext)($r).router;
  function P({ href: e, children: a, onClick: t, prefetch: l, scroll: o, replace: u, ...s }) {
    let f = en();
    return /* @__PURE__ */ d("a", { ...s, href: Qr(e), "data-store-route": e, onClick: (i) => {
      t?.(i), !(i.defaultPrevented || i.button !== 0 || i.metaKey || i.ctrlKey || i.shiftKey || i.altKey || s.target === "_blank" || !e.startsWith("/") || e.startsWith("//")) && /^\/(?:$|#|men(?:\/|$)|women(?:\/|$)|unisex(?:\/|$)|product\/)/.test(e) && (i.preventDefault(), f.push(e, { scroll: o }));
    }, children: a });
  }

  // src/components/storefront/useProductTransitions.ts
  var ln = de(ie());

  // src/components/storefront/motion.ts
  var ao = "cubic-bezier(.22,.8,.2,1)";
  function at() {
    return typeof window > "u" ? !1 : matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("reduced") || new URLSearchParams(location.search).get("motion") === "reduce";
  }
  var Rt = () => at() ? "instant" : "smooth";

  // src/components/storefront/useProductTransitions.ts
  var Ce, ef = /* @__PURE__ */ new Map();
  var af = at, Ot = 0.6, xh = `inset(${Ot}% ${Ot}% ${Ot}% ${Ot}%)`, un = ".product-gallery img, .gallery img";
  function yh(e, a) {
    let t = e.split("/").filter(Boolean), l = a.split("/").filter(Boolean);
    return e !== a && ["men", "women"].includes(t[0]) && t[0] === l[0] && t.length <= 2 && l.length <= 2;
  }
  function to(e) {
    let a = e.getBoundingClientRect(), l = (getComputedStyle(e).objectFit === "cover" ? Math.max : Math.min)(a.width / e.naturalWidth, a.height / e.naturalHeight), o = e.naturalWidth * l, u = e.naturalHeight * l;
    return { x: a.x + (a.width - o) / 2, y: a.y + (a.height - u) / 2, width: o, height: u };
  }
  function an() {
    let e = Array.from(document.querySelectorAll(un)), a = e[0] || null, t = 0;
    for (let l of e) {
      if (!l.naturalWidth) continue;
      let o = to(l), u = Math.max(0, Math.min(innerHeight, o.y + o.height) - Math.max(0, o.y)) * Math.max(0, Math.min(innerWidth, o.x + o.width) - Math.max(0, o.x));
      u > t && (t = u, a = l);
    }
    return a;
  }
  function on(e) {
    if (e.hasAttribute("data-rail-product")) {
      let l = e.closest(".clothing-rail"), o = l?.querySelector('.shoot-rail-item[aria-pressed="true"]');
      return o?.querySelector(".garment-rotation-poster") || o?.querySelector(".shoot-rail-face:not(.shoot-rail-back) img") || l?.querySelector('[data-rail-visible="true"] img') || null;
    }
    if (e.hasAttribute("data-quarterzip-product"))
      return e.closest(".qz-showcase")?.querySelector(".qz-worn") || null;
    let a = e.closest(".product-card")?.querySelector(".picture") || e, t = a.matches(":hover") ? a.querySelector("img.card-back") : null;
    return t?.complete && t.naturalWidth ? t : a.querySelector("img");
  }
  function tn(e, a) {
    let t = e.closest(".picture, .gallery, .rail-face, .product-photo")?.getBoundingClientRect();
    if (!t) return xh;
    let l = Math.max(Ot, Math.max(0, t.top - a.y) / a.height * 100), o = Math.max(Ot, Math.max(0, a.x + a.width - t.right) / a.width * 100), u = Math.max(Ot, Math.max(0, a.y + a.height - t.bottom) / a.height * 100), s = Math.max(Ot, Math.max(0, t.left - a.x) / a.width * 100);
    return e.closest(".rail-face") && (e.style.clipPath === "inset(0px 50% 0px 0px)" && (o = Math.max(o, 50)), e.style.clipPath === "inset(0px 0px 0px 50%)" && (s = Math.max(s, 50))), `inset(${l}% ${o}% ${u}% ${s}%)`;
  }
  var wh = null, tl;
  function yL(e, a) {
    Ce?.cancel();
    let t = to(e), l = document.createElement("img");
    l.src = e.currentSrc, l.alt = "", l.dataset.productTransition = "quarterzip", l.setAttribute("aria-hidden", "true"), Object.assign(l.style, { position: "fixed", left: `${t.x}px`, top: `${t.y}px`, width: `${t.width}px`, height: `${t.height}px`, zIndex: "90", pointerEvents: "none", transformOrigin: "top left", objectFit: "contain" });
    let o = document.createElement("div");
    o.dataset.productTransition = "veil", o.setAttribute("aria-hidden", "true"), o.inert = !0, Object.assign(o.style, { position: "fixed", inset: "0", background: "white", zIndex: "80", pointerEvents: "none" });
    let u = document.getElementById("main");
    if (u) {
      let x = u.cloneNode(!0);
      x.removeAttribute("id"), x.querySelectorAll("[id]").forEach((b) => b.removeAttribute("id")), x.querySelectorAll(".qz-model").forEach((b) => {
        b.style.visibility = "hidden";
      }), Object.assign(x.style, { position: "absolute", width: `${u.offsetWidth}px`, top: `${u.getBoundingClientRect().top}px`, left: `${u.getBoundingClientRect().left}px`, margin: "0" }), o.append(x);
    }
    document.body.append(o, l), l.style.maskImage = "linear-gradient(to right,transparent,#000 12%,#000 88%,transparent)";
    let s = [], f = null, i = null, r = "", h = !1, L = !1, c = () => {
      if (!h) {
        h = !0, s.forEach((x) => x.cancel()), l.remove(), o.remove(), i?.remove(), f && (f.style.visibility = r), clearTimeout(m), Ce?.cancel === c && (Ce = void 0);
        for (let x of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(x, c);
      }
    }, m = window.setTimeout(c, 2500);
    for (let x of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(x, c, { passive: !0, once: !0 });
    Ce = { href: a, cancel: c, arrive: async () => {
      if (L || h) return;
      if (L = !0, window.scrollTo({ top: 0, behavior: "instant" }), f = document.querySelector(un), !f) {
        c();
        return;
      }
      if (r = f.style.visibility, f.style.visibility = "hidden", await f.decode().catch(() => {
      }), h || !f.naturalWidth) {
        c();
        return;
      }
      let x = to(f), b = Math.min(x.width / (t.width * 0.5), x.height / (t.height * 0.4)), v = x.x + x.width / 2 - t.width * 0.5 * b - t.x, p = x.y + x.height / 2 - t.height * 0.36 * b - t.y, n = `translate(${v}px,${p}px) scale(${b})`;
      s.push(l.animate([
        { transform: "none", clipPath: "inset(0% 0% 0% 0%)" },
        { transform: n, clipPath: "inset(16% 25% 44% 25%)" }
      ], { duration: 850, easing: "cubic-bezier(.4,0,.16,1)", fill: "forwards" })), s.push(l.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 590, duration: 140, fill: "forwards" })), i = document.createElement("img"), i.src = f.currentSrc, i.alt = "", i.dataset.productTransition = "incoming", Object.assign(i.style, { position: "fixed", left: `${x.x}px`, top: `${x.y}px`, width: `${x.width}px`, height: `${x.height}px`, objectFit: "contain", zIndex: "91", pointerEvents: "none" }), document.body.append(i), s.push(o.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 80, duration: 460, easing: "ease-in-out", fill: "forwards" }));
      let g = i.animate([{ clipPath: "inset(0 0 100% 0)", transform: "scale(.98)" }, { clipPath: "inset(0 0 0% 0)", transform: "scale(1)" }], { delay: 460, duration: 440, easing: ao, fill: "both" });
      s.push(g), g.finished.then(c, c);
    } };
  }
  function wL() {
    Ce?.cancel(), tl = void 0;
  }
  function Sh(e) {
    Ch("/", e);
  }
  function Ch(e, a) {
    if (wL(), af()) {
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
    let r = !1, h = [], L = () => {
      r || (r = !0, f.remove(), h.forEach((m) => m.cancel()), clearTimeout(c), Ce?.cancel === L && (Ce = void 0), window.removeEventListener("wheel", L), window.removeEventListener("touchstart", L));
    }, c = window.setTimeout(L, 1800);
    window.addEventListener("wheel", L, { passive: !0, once: !0 }), window.addEventListener("touchstart", L, { passive: !0, once: !0 }), Ce = { href: e, cancel: L, arrive: () => {
      window.scrollTo({ top: 0, behavior: "instant" }), requestAnimationFrame(() => {
        if (r) return;
        let m = document.querySelector("#main .hero") || document.getElementById("main"), x = u === "curtain" ? 760 : u === "home" ? 700 : 540, b = ao, v = u === "home" ? [{ transform: "scale(1.09)", opacity: 0.55 }, { transform: "none", opacity: 1 }] : u === "curtain" ? [{ transform: "translateY(65px) scale(.97)" }, { transform: "none" }] : u === "rise" ? [{ transform: "translateY(80px)", opacity: 0.4 }, { transform: "none", opacity: 1 }] : [{ transform: `translateX(${s * 70}px)`, opacity: 0.5 }, { transform: "none", opacity: 1 }], p = u === "curtain" ? [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }] : u === "home" ? [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.94) translateY(30px)" }] : u === "rise" ? [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-65px)" }] : [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-s * 100}px)` }];
        m && h.push(m.animate(v, { duration: x, easing: b }));
        let n = f.animate(p, { duration: x, easing: b, fill: "forwards" });
        h.push(n), n.finished.then(L, L);
      });
    } }, a();
  }
  function bh(e, a, t, l, o) {
    if (Ce?.cancel(), !e.naturalWidth || af()) return;
    let u = o || to(e), s = o ? xh : tn(e, u), f = document.createElement("img");
    f.src = e.currentSrc, f.alt = "", f.dataset.productTransition = l ? "return" : "image", f.setAttribute("aria-hidden", "true"), Object.assign(f.style, { position: "fixed", left: u.x + "px", top: u.y + "px", width: u.width + "px", height: u.height + "px", objectFit: "contain", clipPath: s, mixBlendMode: "multiply", zIndex: "90", pointerEvents: "none", transformOrigin: "top left", willChange: "transform,opacity,clip-path" });
    let i = document.createElement("div");
    i.dataset.productTransition = "veil", i.setAttribute("aria-hidden", "true"), Object.assign(i.style, { position: "fixed", inset: "0", background: "white", zIndex: "80", pointerEvents: "none" }), document.body.append(i, f), i.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 140, fill: "forwards" });
    let r = null, h = null, L = "", c = null, m = [], x = !1, b = !1, v = () => {
      if (!x) {
        x = !0, m.forEach((n) => n.cancel()), i.getAnimations().forEach((n) => n.cancel()), i.remove(), f.remove(), c?.remove(), h && (h.style.visibility = L), Ce?.cancel === v && (Ce = void 0), clearTimeout(p);
        for (let n of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(n, v);
      }
    }, p = window.setTimeout(v, 1800);
    for (let n of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(n, v, { passive: !0, once: !0 });
    Ce = {
      href: a,
      cancel: v,
      arrive: async () => {
        if (b || x) return;
        b = !0;
        let n = ef.get(t);
        l ? n?.pathname === a && window.scrollTo({ top: n.scroll, behavior: "instant" }) : window.scrollTo({ top: 0, behavior: "instant" });
        let g = l ? Array.from(document.querySelectorAll("main a[href]")).find((y) => y.getAttribute("data-store-route") === t && (y.querySelector("img") || y.hasAttribute("data-rail-product"))) : null;
        r = l ? g ? on(g) : null : document.querySelector(un), r && (h = r, L = h.style.visibility, h.style.visibility = "hidden", await r.decode().catch(() => {
        })), requestAnimationFrame(() => requestAnimationFrame(() => {
          if (x) return;
          let y = r?.naturalWidth ? to(r) : null, A = y && y.y < innerHeight && y.y + y.height > 0;
          if (i.getAnimations().forEach((k) => k.cancel()), m.push(i.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: "ease-out", fill: "forwards" })), A && r && r.currentSrc !== f.src) {
            c = document.createElement("img"), c.src = r.currentSrc, c.alt = "", c.dataset.productTransition = "incoming", c.setAttribute("aria-hidden", "true"), Object.assign(c.style, { position: "fixed", left: y.x + "px", top: y.y + "px", width: y.width + "px", height: y.height + "px", objectFit: "contain", clipPath: tn(r, y), mixBlendMode: "multiply", zIndex: "91", pointerEvents: "none", willChange: "transform,opacity" }), document.body.append(c), m.push(f.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-8px) scale(.985)" }], { duration: 260, easing: "ease-out", fill: "forwards" }));
            let k = c.animate([{ opacity: 0, transform: "translateY(12px) scale(.985)" }, { opacity: 1, transform: "none" }], { delay: 90, duration: 450, easing: ao, fill: "both" });
            m.push(k), k.finished.then(v, v);
            return;
          }
          let D = f.animate([
            { transform: "translate(0,0) scale(1)", opacity: 1, clipPath: s },
            A && r ? { transform: "translate(" + (y.x - u.x) + "px," + (y.y - u.y) + "px) scale(" + y.width / u.width + ")", opacity: 1, clipPath: tn(r, y) } : { transform: "translateY(24px) scale(.94)", opacity: 0 }
          ], { duration: l ? 620 : 580, easing: ao, fill: "forwards" });
          m.push(D), D.finished.then(v, v);
        }));
      }
    };
  }
  function vh(e, a) {
    return (0, ln.useLayoutEffect)(() => {
      let t = wh ?? e, l = yh(t, e);
      if (wh = e, l && !af() && document.querySelectorAll(".products .product-card").forEach((o, u) => {
        o.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], {
          duration: 380,
          delay: Math.min(u, 5) * 35,
          easing: ao,
          fill: "backwards"
        });
      }), Ce && e !== Ce.href && Ce.cancel(), !Ce && tl && !e.startsWith("/product/") && bh(tl.image, e, tl.path, !0, tl.rect), Ce) Ce.arrive();
      else if (t.startsWith("/product/") && !e.startsWith("/product/")) {
        let o = ef.get(t);
        o?.pathname === e && window.scrollTo({ top: o.scroll, behavior: "instant" });
      } else t !== e && e.startsWith("/product/") && window.scrollTo({ top: 0, behavior: "instant" });
      if (!e.startsWith("/product/")) {
        tl = void 0;
        return;
      }
    }, [e]), (0, ln.useLayoutEffect)(() => {
      if (!e.startsWith("/product/")) return;
      let t = () => {
        let s = an();
        s?.naturalWidth && (tl = { path: e, image: s, rect: to(s) });
      };
      t();
      let l = an(), o = !0;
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
      if (Ce?.cancel(), !l || !l.hasAttribute("data-store-route")) return;
      let o = l.getAttribute("data-store-route") || l.getAttribute("href");
      if (/^\/(?:pages|policies|cart|account|collections|search)(?:\/|$|\?|#)/.test(l.dataset.storeRoute ?? o)) return;
      let u = new URL(o, location.origin).pathname;
      if (u === e || l.target === "_blank" || l.hasAttribute("download")) return;
      u.startsWith("/product/") && !e.startsWith("/product/") && ef.set(u, { pathname: e, scroll: window.scrollY });
      let s = e.startsWith("/product/") && !u.startsWith("/product/");
      if (af()) {
        (s && ef.get(e)?.pathname === u || u.startsWith("/product/")) && (t.preventDefault(), a.push(o, { scroll: !1 }));
        return;
      }
      if (l.hasAttribute("data-quarterzip-product")) {
        let i = on(l);
        if (i?.naturalWidth) {
          t.preventDefault(), yL(i, u), a.push(o, { scroll: !1 });
          return;
        }
      }
      if (yh(e, u)) {
        t.preventDefault(), a.push(o, { scroll: !1 });
        return;
      }
      let f = s ? an() : on(l);
      if (t.preventDefault(), l.classList.contains("brand") || !f?.naturalWidth || !s && !u.startsWith("/product/")) {
        Ch(u, () => a.push(o, { scroll: !1 }));
        return;
      }
      bh(f, u, s ? e : u, s), a.push(o, { scroll: !1 });
    };
  }

  // src/components/storefront/HolidayBanner.tsx
  var tf = de(ie());
  var bL = 14, Ih = "wo1-holiday-banner-dismissed";
  function xL(e) {
    let a = new Date(e, 11, 25 - bL);
    return a.setHours(23, 59, 59, 999), a;
  }
  function kh() {
    let [e, a] = (0, tf.useState)(null);
    if ((0, tf.useEffect)(() => {
      let u = /* @__PURE__ */ new Date(), s = xL(u.getFullYear()), f = !1;
      try {
        f = localStorage.getItem(Ih) === String(u.getFullYear());
      } catch {
      }
      if (f || u.getMonth() < 10 || u > s) return;
      let i = new Date(u.getFullYear(), u.getMonth(), u.getDate()), r = Math.round((new Date(s.getFullYear(), s.getMonth(), s.getDate()).getTime() - i.getTime()) / 864e5);
      a({ cutoff: s, daysLeft: r });
    }, []), !e) return null;
    let t = e.cutoff.toLocaleDateString("en-CA", { weekday: "short", month: "short", day: "numeric" }), l = e.daysLeft === 0 ? "Last day" : e.daysLeft === 1 ? "1 day left" : `${e.daysLeft} days left`;
    return /* @__PURE__ */ w("aside", { className: "holiday-banner", "aria-label": "Holiday shipping", children: [
      /* @__PURE__ */ w("p", { children: [
        "Order by ",
        /* @__PURE__ */ d("strong", { children: t }),
        " to get it before Christmas",
        /* @__PURE__ */ w("span", { className: "holiday-banner-left", children: [
          /* @__PURE__ */ d("span", { "aria-hidden": "true", children: " \xB7 " }),
          l
        ] })
      ] }),
      /* @__PURE__ */ d("button", { type: "button", "aria-label": "Dismiss holiday shipping notice", onClick: () => {
        try {
          localStorage.setItem(Ih, String(e.cutoff.getFullYear()));
        } catch {
        }
        a(null);
      }, children: "\xD7" })
    ] });
  }

  // src/components/storefront/MobileMenu.tsx
  var lf = de(ie());
  function Ah({ open: e, close: a, groups: t }) {
    let l = (0, lf.useRef)(null);
    return (0, lf.useEffect)(() => {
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
        /* @__PURE__ */ d("span", { children: "WON OF ONE" }),
        /* @__PURE__ */ w("button", { onClick: a, "aria-label": "Close menu", autoFocus: !0, children: [
          "Close ",
          /* @__PURE__ */ d("span", { "aria-hidden": "true", children: "\xD7" })
        ] })
      ] }),
      /* @__PURE__ */ d("nav", { "aria-label": "Mobile shop departments", className: "drawer-departments", children: t.map((o) => /* @__PURE__ */ w("details", { name: "shop-department", children: [
        /* @__PURE__ */ w("summary", { children: [
          o.label,
          /* @__PURE__ */ d("span", { "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ w("div", { className: "drawer-links", children: [
          /* @__PURE__ */ w(P, { href: o.href, onClick: a, children: [
            "Shop all ",
            o.label.toLowerCase(),
            " "
          ] }),
          o.links.map((u) => /* @__PURE__ */ d(P, { href: u.href, onClick: a, children: u.label }, u.href))
        ] })
      ] }, o.label)) }),
      /* @__PURE__ */ w("div", { className: "drawer-bottom", children: [
        /* @__PURE__ */ d(P, { href: "/#top", onClick: a, children: "Home" }),
        /* @__PURE__ */ d("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "Instagram" })
      ] })
    ] });
  }

  // src/components/storefront/InstagramFeed.tsx
  var Ea = de(ie());

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  var of = de(ie(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
  var Mh = (e) => e?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

  // node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
  function Th(e, a, t = []) {
    if (a == null)
      throw new Error("[lucide]: iconNode is required when icon name is used");
    return {
      name: Mh(e),
      size: 24,
      node: a,
      ...t.length > 0 ? { aliases: t } : {}
    };
  }

  // node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
  var Bh = (e) => {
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
  var Dh = (e) => {
    let a = Bh(e);
    return a.charAt(0).toUpperCase() + a.slice(1);
  };

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var pu = de(ie(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
  var cu = (...e) => e.filter((a, t, l) => !!a && a.trim() !== "" && l.indexOf(a) === t).join(" ").trim();

  // node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
  var Et = {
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
  function sn(e) {
    return e != null;
  }
  function Rh(e, a = {}) {
    let t = a.attributeNames ?? {}, l = (c) => t[c] ?? c, o = e.size ?? e.width ?? Et.width, u = e.size ?? e.height ?? Et.height, s = e.aliases?.filter((c) => typeof c == "string" && c.trim() !== "").map((c) => `lucide-${c}`) ?? [], f = [...e.name ? [`lucide-${e.name}`] : [], ...s], i = a.className?.split(" ").filter(Boolean) ?? [], r = a.includeDefaultClasses === !1 ? cu(...i) : cu("lucide", ...f, ...i), h = a.absoluteStrokeWidth ? Number(a.strokeWidth ?? Et["stroke-width"]) * Number(e.size ?? e.width ?? Et.width) / Number(a.size ?? a.width ?? Et.width) : a.strokeWidth ?? Et["stroke-width"];
    return [
      "svg",
      {
        ...Object.entries(Et).reduce((c, [m, x]) => (c[l(m)] = x, c), {}),
        ..."color" in a && a.color && {
          [l("stroke")]: a.color
        },
        ..."size" in a && sn(a.size) && {
          [l("width")]: a.size,
          [l("height")]: a.size
        },
        ..."width" in a && sn(a.width) && {
          [l("width")]: a.width
        },
        ..."height" in a && sn(a.height) && {
          [l("height")]: a.height
        },
        [l("stroke-width")]: h,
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
        let [m, x, b] = c, v = a.nonScalingStroke ? { [l("vector-effect")]: "non-scaling-stroke", ...x } : x;
        return b ? [m, v, b] : [m, v];
      })
    ];
  }

  // node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
  function Oh(e, a = {}) {
    return Rh(e, {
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
  var Eh = (e) => {
    for (let a in e)
      if (a.startsWith("aria-") || a === "role" || a === "title")
        return !0;
    return !1;
  };

  // node_modules/lucide-react/dist/esm/context.mjs
  var lo = de(ie(), 1);
  var SL = (0, lo.createContext)({});
  var Hh = () => (0, lo.useContext)(SL);

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var Uh = (0, pu.forwardRef)(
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
      icon: h = {
        node: r,
        aliases: [],
        size: 24
      },
      ...L
    }, c) => {
      let {
        size: m = 24,
        strokeWidth: x = 2,
        absoluteStrokeWidth: b = !1,
        nonScalingStroke: v = !1,
        color: p = "currentColor",
        className: n = ""
      } = Hh() ?? {}, g = !!i || Eh(L), [y, A, D = []] = Oh(h, {
        color: e ?? p,
        width: t ?? a ?? m,
        height: l ?? a ?? m,
        strokeWidth: o ?? x,
        absoluteStrokeWidth: u ?? b,
        nonScalingStroke: s ?? v,
        className: cu(n, f),
        hasA11yProp: g,
        attributes: L
      });
      return (0, pu.createElement)(
        y,
        {
          ref: c,
          ...A
        },
        [
          ...D.map(([k, M]) => (0, pu.createElement)(k, M)),
          ...Array.isArray(i) ? i : [i]
        ]
      );
    }
  );

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  function oo(e, a = [], t = []) {
    let l = typeof e == "string" ? Th(e, a, t) : e, o = (0, of.forwardRef)(
      ({ className: u, ...s }, f) => (0, of.createElement)(Uh, {
        ref: f,
        icon: l,
        className: u,
        ...s
      })
    );
    return l.name && (o.displayName = Dh(l.name)), o;
  }

  // node_modules/lucide-react/dist/esm/icons/pause.mjs
  var zh = {
    name: "pause",
    size: 24,
    node: [
      ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
      ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
    ]
  };
  zh.node;
  var mu = oo(zh);

  // node_modules/lucide-react/dist/esm/icons/play.mjs
  var qh = {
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
  qh.node;
  var hu = oo(qh);

  // node_modules/lucide-react/dist/esm/icons/x.mjs
  var Nh = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  Nh.node;
  var ll = oo(Nh);

  // src/components/storefront/instagram.json
  var uo = [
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
  function Ph() {
    let e = (0, Ea.useRef)(null), a = (0, Ea.useRef)(null), t = (0, Ea.useRef)(!1), l = (0, Ea.useRef)(!1), o = (0, Ea.useRef)(!1), [u, s] = (0, Ea.useState)(!1), f = (i) => {
      let r = e.current;
      if (!r) return;
      let h = (r.firstElementChild?.getBoundingClientRect().width || 280) + 6, L = r.scrollWidth - r.clientWidth, c = i > 0 && r.scrollLeft >= L - 3 ? 0 : i < 0 && r.scrollLeft <= 3 ? L : Math.min(L, Math.max(0, r.scrollLeft + i * h));
      r.scrollTo({ left: c, behavior: Rt() });
    };
    return (0, Ea.useEffect)(() => {
      let i = new IntersectionObserver(([p]) => {
        o.current = p.isIntersecting;
      }, { threshold: 0.25 });
      a.current && i.observe(a.current);
      let r = e.current;
      if (!r) {
        i.disconnect();
        return;
      }
      let h = 0, L = r.scrollLeft, c = 0, m = 0, x = () => {
        let p = r.children[0];
        h = r.children[uo.length].offsetLeft - p.offsetLeft, L = r.scrollLeft;
      }, b = new ResizeObserver(x);
      b.observe(r), x();
      let v = (p) => {
        let n = c ? Math.min(p - c, 64) : 0;
        c = p, !u && o.current && !t.current && !l.current && !document.hidden && !at() && h > 0 ? (L = (L + n * 0.025) % h, r.scrollLeft = L) : L = r.scrollLeft, m = requestAnimationFrame(v);
      };
      return m = requestAnimationFrame(v), () => {
        i.disconnect(), b.disconnect(), cancelAnimationFrame(m);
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
        /* @__PURE__ */ d("h2", { id: "instagram-title", children: /* @__PURE__ */ d("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "@wo1_padel " }) }),
        /* @__PURE__ */ w("div", { className: "instagram-actions", children: [
          /* @__PURE__ */ d("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "Follow on Instagram" }),
          /* @__PURE__ */ w("div", { className: "instagram-arrows", children: [
            /* @__PURE__ */ d("button", { className: "round-control instagram-pause", "aria-label": u ? "Play Instagram carousel" : "Pause Instagram carousel", onClick: () => s((i) => !i), children: u ? /* @__PURE__ */ d(hu, { "aria-hidden": "true", size: 14, strokeWidth: 1.75 }) : /* @__PURE__ */ d(mu, { "aria-hidden": "true", size: 14, strokeWidth: 1.75 }) }),
            /* @__PURE__ */ d("button", { className: "text-control", "aria-label": "Previous Instagram posts", onClick: () => {
              s(!0), f(-1);
            }, children: "Previous" }),
            /* @__PURE__ */ d("button", { className: "text-control", "aria-label": "Next Instagram posts", onClick: () => {
              s(!0), f(1);
            }, children: "Next" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ d("div", { className: "instagram-track instagram-continuous", ref: e, onTouchStart: () => s(!0), onWheel: (i) => {
        Math.abs(i.deltaX) > Math.abs(i.deltaY) && s(!0);
      }, children: [...uo, ...uo].map((i, r) => /* @__PURE__ */ w("a", { "aria-hidden": r >= uo.length ? !0 : void 0, tabIndex: r >= uo.length ? -1 : void 0, href: i.href, target: "_blank", rel: "noopener noreferrer", className: "instagram-post", "aria-label": `${i.alt}, view on Instagram`, children: [
        /* @__PURE__ */ d("img", { src: i.image, alt: i.alt, width: 640, height: 800, loading: "lazy", decoding: "async" }),
        /* @__PURE__ */ d("span", { className: "instagram-open", "aria-hidden": "true", children: "View on Instagram" })
      ] }, i.href + r)) })
    ] });
  }

  // src/components/storefront/PurchaseOptions.tsx
  var ol = de(ie());

  // src/components/storefront/BagDrawer.tsx
  var sa = de(ie());
  var sf = () => window.dispatchEvent(new Event("wo1:bag-open")), vL = {
    "T-shirts": ["Shorts", "Leggings", "Quarter-zips", "Sweatpants"],
    "Boxy tees": ["Shorts", "Sweatpants", "Leggings"],
    Shorts: ["T-shirts", "Quarter-zips", "Boxy tees"],
    "Quarter-zips": ["Shorts", "T-shirts"],
    Tanks: ["Leggings", "Jackets", "Sweatpants"],
    Leggings: ["Tanks", "T-shirts", "Jackets"],
    Sweatpants: ["Jackets", "T-shirts", "Tanks"],
    Jackets: ["Sweatpants", "Leggings", "Tanks"]
  }, fn = (e) => me.find((a) => a.id === e), Fh = (e) => `/product/${e.audience.toLowerCase()}/${e.id}`, IL = (e) => {
    let a = e.variants[0];
    return a.photos.find((t) => t.label.startsWith("Product"))?.src ?? a.image;
  };
  function kL(e) {
    let a = e?.items.map((s) => fn(s.handle)).find(Boolean);
    if (!e || !a) return [];
    let t = new Set(e.items.map((s) => s.handle)), l = new Set(e.items.map((s) => fn(s.handle)?.category)), o = vL[a.category] ?? [], u = (s) => {
      let f = o.indexOf(s.category);
      return f < 0 ? 99 : f;
    };
    return me.filter((s) => !t.has(s.id) && !l.has(s.category) && u(s) < 99).filter((s) => s.audience === a.audience || s.audience === "Unisex" || a.audience === "Unisex").sort((s, f) => u(s) - u(f)).filter((s, f, i) => i.findIndex((r) => r.category === s.category) === f).slice(0, 2);
  }
  function uf(e, a) {
    return a === "CAD" ? eo(e) : new Intl.NumberFormat("en-CA", { style: "currency", currency: a, currencyDisplay: "code" }).format(e / 100);
  }
  function AL(e) {
    let a = e.options_with_values?.filter((t) => t.value !== "Default Title");
    return a?.length ? a.map((t) => t.value).join(" \xB7 ") : e.variant_title ?? "";
  }
  function ML(e) {
    if (!e) return null;
    try {
      let a = new URL(e, location.origin);
      return a.searchParams.set("width", "240"), a.toString();
    } catch {
      return e;
    }
  }
  function Gh() {
    let e = (0, sa.useRef)(null), [a, t] = (0, sa.useState)(!1), [l, o] = (0, sa.useState)(null), [u, s] = (0, sa.useState)(null), [f, i] = (0, sa.useState)(""), r = (0, sa.useCallback)(async () => {
      try {
        let b = await fetch("/cart.js", { headers: { Accept: "application/json" } });
        b.ok && o(await b.json());
      } catch {
      }
    }, []);
    (0, sa.useEffect)(() => {
      if (!window.Shopify) return;
      let b = () => {
        i(""), t(!0), r();
      }, v = () => {
        r();
      };
      return window.addEventListener("wo1:bag-open", b), window.addEventListener("wo1:cart-updated", v), () => {
        window.removeEventListener("wo1:bag-open", b), window.removeEventListener("wo1:cart-updated", v);
      };
    }, [r]);
    let h = (0, sa.useCallback)(() => t(!1), []);
    (0, sa.useEffect)(() => {
      let b = e.current;
      if (!b || !a) return;
      b.showModal();
      let v = document.body.style.overflow;
      return document.body.style.overflow = "hidden", () => {
        document.body.style.overflow = v, b.close();
      };
    }, [a]);
    async function L(b, v) {
      if (!u) {
        s(b.key), i("");
        try {
          let p = await fetch("/cart/change.js", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ id: b.key, quantity: v })
          }), n = await p.json();
          if (!p.ok) throw new Error(n.description || "That didn't update. Please try again.");
          o(n), window.dispatchEvent(new Event("wo1:cart-updated"));
        } catch (p) {
          i(p instanceof Error ? p.message : "That didn't update. Please try again.");
        } finally {
          s(null);
        }
      }
    }
    if (!a) return null;
    let c = l?.items ?? [], m = kL(l), x = l?.item_count ?? 0;
    return /* @__PURE__ */ w("dialog", { ref: e, className: "mobile-drawer bag-drawer", "aria-labelledby": "bag-title", onCancel: (b) => {
      b.preventDefault(), h();
    }, onClick: (b) => {
      if (b.target !== b.currentTarget) return;
      let v = b.currentTarget.getBoundingClientRect();
      (b.clientX < v.left || b.clientX > v.right || b.clientY < v.top || b.clientY > v.bottom) && h();
    }, children: [
      /* @__PURE__ */ w("div", { className: "drawer-top", children: [
        /* @__PURE__ */ w("h2", { id: "bag-title", children: [
          "Your cart",
          x > 0 && /* @__PURE__ */ w("span", { children: [
            " (",
            x,
            ")"
          ] })
        ] }),
        /* @__PURE__ */ d("button", { type: "button", onClick: h, "aria-label": "Close cart", autoFocus: !0, children: /* @__PURE__ */ d(ll, { size: 20, strokeWidth: 1.5 }) })
      ] }),
      l ? c.length ? /* @__PURE__ */ w(he.Fragment, { children: [
        /* @__PURE__ */ w("div", { className: "bag-scroll", children: [
          /* @__PURE__ */ d("ul", { className: "bag-items", children: c.map((b) => {
            let v = fn(b.handle), p = (n, g, y) => v ? /* @__PURE__ */ d(P, { href: Fh(v), onClick: h, className: n, tabIndex: y ? -1 : void 0, "aria-hidden": y || void 0, children: g }) : /* @__PURE__ */ d("a", { href: b.url, className: n, tabIndex: y ? -1 : void 0, "aria-hidden": y || void 0, children: g });
            return /* @__PURE__ */ w("li", { className: "bag-item", "aria-busy": u === b.key, children: [
              p("bag-image", b.image && /* @__PURE__ */ d("img", { src: ML(b.image), alt: "", loading: "lazy" }), !0),
              /* @__PURE__ */ w("div", { className: "bag-info", children: [
                p("bag-name", b.product_title),
                /* @__PURE__ */ d("p", { className: "bag-variant", children: AL(b) }),
                /* @__PURE__ */ w("div", { className: "bag-actions", children: [
                  /* @__PURE__ */ w("div", { className: "bag-quantity", role: "group", "aria-label": `Quantity, ${b.product_title}`, children: [
                    /* @__PURE__ */ d("button", { type: "button", "aria-label": "One fewer", disabled: !!u, onClick: () => L(b, b.quantity - 1), children: "\u2212" }),
                    /* @__PURE__ */ d("span", { "aria-live": "polite", children: b.quantity }),
                    /* @__PURE__ */ d("button", { type: "button", "aria-label": "One more", disabled: !!u, onClick: () => L(b, b.quantity + 1), children: "+" })
                  ] }),
                  /* @__PURE__ */ d("button", { type: "button", className: "bag-remove", disabled: !!u, onClick: () => L(b, 0), children: "Remove" })
                ] })
              ] }),
              /* @__PURE__ */ w("p", { className: "bag-price", children: [
                b.original_line_price > b.final_line_price && /* @__PURE__ */ d("s", { children: uf(b.original_line_price, l.currency) }),
                uf(b.final_line_price, l.currency)
              ] })
            ] }, b.key);
          }) }),
          f && /* @__PURE__ */ d("p", { className: "bag-error", role: "alert", children: f }),
          m.length > 0 && /* @__PURE__ */ w("section", { className: "bag-extras", "aria-labelledby": "bag-extras-title", children: [
            /* @__PURE__ */ d("h3", { id: "bag-extras-title", children: "Complete the set" }),
            /* @__PURE__ */ d("div", { children: m.map((b) => /* @__PURE__ */ w(P, { href: Fh(b), onClick: h, className: "bag-extra", children: [
              /* @__PURE__ */ d("span", { className: "bag-extra-image", children: /* @__PURE__ */ d("img", { src: IL(b), alt: "", loading: "lazy" }) }),
              /* @__PURE__ */ d("span", { className: "bag-extra-name", children: b.name }),
              /* @__PURE__ */ d("span", { className: "bag-extra-price", children: eo(b.price) })
            ] }, b.id)) })
          ] })
        ] }),
        /* @__PURE__ */ w("div", { className: "bag-footer", children: [
          l.total_discount > 0 && /* @__PURE__ */ w("p", { className: "bag-row", children: [
            /* @__PURE__ */ d("span", { children: "Discounts" }),
            /* @__PURE__ */ w("span", { children: [
              "\u2212",
              uf(l.total_discount, l.currency)
            ] })
          ] }),
          /* @__PURE__ */ w("p", { className: "bag-row bag-subtotal", children: [
            /* @__PURE__ */ d("span", { children: "Subtotal" }),
            /* @__PURE__ */ d("strong", { children: uf(l.total_price, l.currency) })
          ] }),
          /* @__PURE__ */ d("p", { className: "bag-note", children: "Shipping and taxes calculated at checkout." }),
          /* @__PURE__ */ d("a", { className: "buy-link bag-checkout", href: "/checkout", children: "Checkout" }),
          /* @__PURE__ */ d("a", { className: "bag-view", href: "/cart", children: "View full cart" })
        ] })
      ] }) : /* @__PURE__ */ w("div", { className: "bag-empty", children: [
        /* @__PURE__ */ d("p", { children: "Your cart is empty." }),
        /* @__PURE__ */ w("div", { children: [
          /* @__PURE__ */ d(P, { className: "buy-link", href: "/men", onClick: h, children: "Shop men" }),
          /* @__PURE__ */ d(P, { className: "buy-link", href: "/women", onClick: h, children: "Shop women" })
        ] })
      ] }) : /* @__PURE__ */ d("p", { className: "bag-loading", children: "Loading\u2026" })
    ] });
  }

  // src/components/storefront/SizeGuide.tsx
  var Ae = de(ie());

  // src/components/storefront/size-guides.ts
  var gu = {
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
  gu.w04 = gu.w03;
  var _h = (e, a) => a === "in" ? e * 2.54 : e, rn = (e, a) => a === "in" ? e / 2.54 : e;
  function Xh(e, a, t) {
    if (e.compare.some((s) => !Number.isFinite(a[s]) || a[s] <= 0) || e.compare.some((s) => {
      let f = e.measurements[s];
      return a[s] < Math.min(...f) - 3 || a[s] > Math.max(...f) + 3;
    })) return null;
    let l = e.sizes.map((s, f) => ({
      size: s,
      index: f,
      score: e.compare.reduce((i, r) => {
        let h = e.measurements[r], L = (h[h.length - 1] - h[0]) / (h.length - 1) || 1;
        return i + ((a[r] - h[f]) / L) ** 2;
      }, 0)
    })).sort((s, f) => s.score - f.score), o = l[0];
    if (e.compare.some((s) => Math.abs(a[s] - e.measurements[s][o.index]) > 3)) return null;
    let u = o.index + (t === "closer" ? -1 : t === "roomier" ? 1 : 0);
    return u < 0 || u >= e.sizes.length ? null : { size: e.sizes[u], index: u, baseline: o.size, between: Math.abs(l[1].score - o.score) < 0.01 };
  }

  // src/components/storefront/SizeGuide.tsx
  var Wh = (e) => !!gu[e], TL = {
    Chest: "Straight across, just below the armholes.",
    Bust: "Straight across the fullest part of the top.",
    Underbust: "Straight across the band below the bust.",
    Waist: "Across the waistband, without stretching it.",
    Hip: "Straight across the widest part of the hips.",
    Length: "From the highest shoulder point to the hem.",
    Shoulder: "Across the back, seam to seam.",
    "Sleeve length": "From the shoulder seam to the cuff."
  }, BL = [
    { value: "closer", label: "Closer" },
    { value: "same", label: "As is" },
    { value: "roomier", label: "Roomier" }
  ], DL = {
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
  function Vh({ shape: e, values: a, keys: t, active: l }) {
    let o = DL[e];
    return /* @__PURE__ */ d("svg", { className: "fit-diagram", viewBox: "44 18 226 190", "aria-hidden": "true", children: /* @__PURE__ */ w("g", { transform: "translate(30 24)", children: [
      /* @__PURE__ */ d("path", { className: "garment", d: o.garment }),
      /* @__PURE__ */ d("path", { className: "seam", d: o.seams }),
      t.map((u) => {
        let s = o.lines[u];
        if (!s) return null;
        let [f, i] = s.label;
        return /* @__PURE__ */ w("g", { className: `fit-line${l === u ? " is-active" : ""}`, children: [
          /* @__PURE__ */ d("line", { x1: s.from[0], y1: s.from[1], x2: s.to[0], y2: s.to[1] }),
          /* @__PURE__ */ d("circle", { cx: s.from[0], cy: s.from[1], r: "2" }),
          /* @__PURE__ */ d("circle", { cx: s.to[0], cy: s.to[1], r: "2" }),
          /* @__PURE__ */ w("text", { x: f, y: i, textAnchor: "middle", transform: s.rotate ? `rotate(${s.rotate} ${f} ${i})` : void 0, children: [
            u === "Sleeve length" ? "Sleeve" : u,
            " ",
            /* @__PURE__ */ d("tspan", { className: "val", children: a[u] || "\u2013" })
          ] })
        ] }, u);
      })
    ] }) });
  }
  function Kh({ styleId: e, productName: a, availableSizes: t, selectedSize: l, view: o, onView: u, onClose: s, onSelect: f }) {
    let i = gu[e], r = (0, Ae.useId)(), h = (0, Ae.useRef)(null), L = (0, Ae.useRef)(null), c = o !== null, [m, x] = (0, Ae.useState)("cm"), [b, v] = (0, Ae.useState)({}), [p, n] = (0, Ae.useState)({}), [g, y] = (0, Ae.useState)("same"), [A, D] = (0, Ae.useState)(!1), [k, M] = (0, Ae.useState)(), [T, R] = (0, Ae.useState)(), J = `wo1-fit-v1-${e}`;
    (0, Ae.useEffect)(() => {
      try {
        let I = JSON.parse(localStorage.getItem(J) || "null");
        I && typeof I.measurements == "object" && I.measurements !== null && Object.values(I.measurements).every((ae) => typeof ae == "number" && Number.isFinite(ae) && ae > 0 && ae < 300) && ["closer", "same", "roomier"].includes(I.fit) && (v(I.measurements), n(Object.fromEntries(Object.entries(I.measurements).map(([ae, Fe]) => [ae, String(Fe)]))), y(I.fit), D(!0));
      } catch {
      }
    }, [J]), (0, Ae.useEffect)(() => {
      let I = h.current;
      if (!I || !c) return;
      I.showModal(), L.current?.focus({ preventScroll: !0 });
      let ae = document.body.style.overflow;
      return document.body.style.overflow = "hidden", () => {
        document.body.style.overflow = ae, I.close();
      };
    }, [c]);
    let _ = i ? Xh(i, b, g) : null, je = i ? i.compare.every((I) => Number.isFinite(b[I])) : !1;
    if ((0, Ae.useEffect)(() => {
      !c || !i || R((I) => I && i.sizes.includes(I) ? I : l && i.sizes.includes(l) ? l : _?.size ?? (i.sizes.includes("M") ? "M" : i.sizes[Math.floor((i.sizes.length - 1) / 2)]));
    }, [c]), (0, Ae.useEffect)(() => {
      if (A)
        try {
          localStorage.setItem(J, JSON.stringify({ measurements: b, fit: g }));
        } catch {
        }
    }, [A, b, g, J]), !i) return null;
    let Ia = T && i.sizes.includes(T) ? T : i.sizes[0], lt = i.sizes.indexOf(Ia), S = Object.keys(i.measurements), B = (I) => String(Number(rn(I, m).toFixed(1))), X = (I) => t.some((ae) => ae.toUpperCase() === I.toUpperCase()), U = m === "cm" ? "centimetres" : "inches", j = i.shape === "bottom" ? "pair of shorts or trousers" : "top", be = (I) => I === "Length" && i.shape === "bottom" ? "From the top of the waistband to the hem, not the inseam." : TL[I], F = (I) => {
      I !== m && (n(Object.fromEntries(Object.entries(b).map(([ae, Fe]) => [ae, Fe === void 0 ? "" : String(Number(rn(Fe, I).toFixed(1)))]))), x(I));
    }, Me = () => {
      try {
        localStorage.removeItem(J);
      } catch {
      }
    }, ya = o === "chart" ? Ia : _?.size, fo = t.length ? ya ? X(ya) ? { label: `Select size ${ya}`, action: () => {
      f(ya), s();
    } } : { label: `${ya} isn\u2019t available in this colour` } : { label: je ? "No close match" : "Enter your measurements" } : { label: "Done", action: s };
    return /* @__PURE__ */ w("dialog", { ref: h, className: "fit-drawer", "aria-labelledby": `${r}-title`, onCancel: (I) => {
      I.preventDefault(), s();
    }, onClick: (I) => {
      if (I.target !== I.currentTarget) return;
      let ae = I.currentTarget.getBoundingClientRect();
      (I.clientX < ae.left || I.clientX > ae.right || I.clientY < ae.top || I.clientY > ae.bottom) && s();
    }, children: [
      /* @__PURE__ */ w("header", { className: "fit-head", children: [
        /* @__PURE__ */ w("div", { children: [
          /* @__PURE__ */ d("p", { className: "fit-kicker", children: "The fit guide" }),
          /* @__PURE__ */ d("h2", { id: `${r}-title`, ref: L, tabIndex: -1, children: a.replace(/^won of one\s+/i, "") })
        ] }),
        /* @__PURE__ */ d("button", { type: "button", className: "fit-close", "aria-label": "Close fit guide", onClick: s, children: /* @__PURE__ */ d(ll, { size: 18, strokeWidth: 1.6 }) })
      ] }),
      /* @__PURE__ */ w("div", { className: "fit-bar", children: [
        /* @__PURE__ */ d("div", { className: "fit-tabs", role: "tablist", "aria-label": "Fit guide", children: ["chart", "finder"].map((I) => /* @__PURE__ */ d("button", { type: "button", role: "tab", id: `${r}-${I}`, "aria-selected": o === I, "aria-controls": `${r}-panel`, onClick: () => u(I), children: I === "chart" ? "Size chart" : "Find my size" }, I)) }),
        /* @__PURE__ */ d("div", { className: "fit-units", role: "group", "aria-label": "Units", children: ["cm", "in"].map((I) => /* @__PURE__ */ d("button", { type: "button", "aria-pressed": m === I, onClick: () => F(I), children: I }, I)) })
      ] }),
      /* @__PURE__ */ d("div", { className: "fit-scroll", id: `${r}-panel`, role: "tabpanel", "aria-labelledby": `${r}-${o ?? "chart"}`, children: o === "finder" ? /* @__PURE__ */ w(he.Fragment, { children: [
        /* @__PURE__ */ w("p", { className: "fit-intro", children: [
          "Measure a ",
          j,
          " you already love wearing. Lay it flat and keep the tape straight, without stretching."
        ] }),
        /* @__PURE__ */ w("figure", { className: "fit-figure", children: [
          /* @__PURE__ */ d(Vh, { shape: i.shape, keys: i.compare, active: k, values: Object.fromEntries(i.compare.map((I) => [I, p[I] ?? ""])) }),
          /* @__PURE__ */ w("figcaption", { children: [
            /* @__PURE__ */ d("span", { children: "Your garment, laid flat" }),
            /* @__PURE__ */ d("span", { children: m })
          ] })
        ] }),
        /* @__PURE__ */ d("div", { className: "fit-fields", children: i.compare.map((I) => /* @__PURE__ */ w("label", { className: "fit-field", htmlFor: `${r}-${I}`, children: [
          /* @__PURE__ */ d("span", { children: I }),
          /* @__PURE__ */ w("span", { className: "fit-input", children: [
            /* @__PURE__ */ d(
              "input",
              {
                id: `${r}-${I}`,
                type: "number",
                inputMode: "decimal",
                min: "0.1",
                max: m === "cm" ? 300 : 118,
                step: "any",
                placeholder: "0",
                "aria-describedby": `${r}-${I}-help`,
                value: p[I] ?? "",
                onFocus: () => M(I),
                onBlur: () => M(void 0),
                onChange: (ae) => {
                  let Fe = ae.target.value, wu = Number(Fe);
                  n((fl) => ({ ...fl, [I]: Fe })), v((fl) => ({ ...fl, [I]: Fe === "" || !(wu > 0) ? void 0 : _h(wu, m) }));
                }
              }
            ),
            /* @__PURE__ */ d("span", { children: m })
          ] }),
          /* @__PURE__ */ d("small", { id: `${r}-${I}-help`, children: be(I) })
        ] }, I)) }),
        /* @__PURE__ */ w("fieldset", { className: "fit-pref", children: [
          /* @__PURE__ */ d("legend", { children: "How do you want it to fit, compared with yours?" }),
          /* @__PURE__ */ d("div", { className: "fit-segment", children: BL.map((I) => /* @__PURE__ */ d("button", { type: "button", "aria-pressed": g === I.value, onClick: () => y(I.value), children: I.label }, I.value)) })
        ] }),
        /* @__PURE__ */ d("div", { className: "fit-result", "aria-live": "polite", children: je ? _ ? /* @__PURE__ */ w(he.Fragment, { children: [
          /* @__PURE__ */ w("div", { className: "fit-result-head", children: [
            /* @__PURE__ */ d("span", { className: "fit-result-size", children: _.size }),
            /* @__PURE__ */ w("p", { children: [
              _.between ? "You\u2019re between sizes." : "Your best match.",
              /* @__PURE__ */ d("small", { children: _.between ? `Compare ${_.size} with the size next to it in the chart.` : g === "same" ? "Closest to the garment you measured." : `${_.baseline} is closest; we went one size ${g === "closer" ? "down" : "up"}.` })
            ] })
          ] }),
          /* @__PURE__ */ d("dl", { className: "fit-compare", children: i.compare.map((I) => {
            let ae = i.measurements[I][_.index] - b[I], Fe = I === "Length" || I === "Sleeve length", wu = ae > 0 ? Fe ? "longer" : "wider" : Fe ? "shorter" : "narrower", fl = B(Math.abs(ae)), c1 = m === "cm" ? "cm" : fl === "1" ? "inch" : "inches";
            return /* @__PURE__ */ w("div", { children: [
              /* @__PURE__ */ d("dt", { children: I }),
              /* @__PURE__ */ d("dd", { children: Math.abs(ae) < 0.5 ? "Same" : `${fl} ${c1} ${wu}` })
            ] }, I);
          }) })
        ] }) : /* @__PURE__ */ w("p", { className: "fit-empty", children: [
          "Those measurements don\u2019t sit close to any size in this style. Check them against the ",
          /* @__PURE__ */ d("button", { type: "button", className: "fit-inline", onClick: () => u("chart"), children: "size chart" }),
          "."
        ] }) : /* @__PURE__ */ w("p", { className: "fit-empty", children: [
          "Add ",
          i.compare.length === 2 ? "both" : `all ${i.compare.length}`,
          " measurements and your size appears here."
        ] }) }),
        /* @__PURE__ */ w("label", { className: "fit-remember", children: [
          /* @__PURE__ */ d("input", { type: "checkbox", checked: A, onChange: (I) => {
            D(I.target.checked), I.target.checked || Me();
          } }),
          /* @__PURE__ */ d("span", { children: "Remember these measurements on this device" })
        ] })
      ] }) : /* @__PURE__ */ w(he.Fragment, { children: [
        /* @__PURE__ */ d("div", { className: "fit-sizes", role: "group", "aria-label": "Show measurements for size", children: i.sizes.map((I) => /* @__PURE__ */ w("button", { type: "button", "aria-pressed": I === Ia, "data-match": I === _?.size, onClick: () => R(I), children: [
          I,
          I === _?.size && /* @__PURE__ */ d("span", { className: "fit-sr-only", children: " (your match)" })
        ] }, I)) }),
        /* @__PURE__ */ w("figure", { className: "fit-figure", children: [
          /* @__PURE__ */ d(Vh, { shape: i.shape, keys: S, values: Object.fromEntries(S.map((I) => [I, B(i.measurements[I][lt])])) }),
          /* @__PURE__ */ w("figcaption", { children: [
            /* @__PURE__ */ w("span", { children: [
              "Size ",
              Ia,
              ", measured flat"
            ] }),
            /* @__PURE__ */ d("span", { children: m })
          ] })
        ] }),
        /* @__PURE__ */ d("div", { className: "fit-table-wrap", tabIndex: 0, role: "region", "aria-label": "All sizes. Scroll sideways for every measurement.", children: /* @__PURE__ */ w("table", { className: "fit-table", children: [
          /* @__PURE__ */ w("caption", { className: "fit-sr-only", children: [
            a,
            " garment measurements in ",
            U
          ] }),
          /* @__PURE__ */ d("thead", { children: /* @__PURE__ */ w("tr", { children: [
            /* @__PURE__ */ d("th", { scope: "col", children: "Size" }),
            S.map((I) => /* @__PURE__ */ d("th", { scope: "col", children: I }, I))
          ] }) }),
          /* @__PURE__ */ d("tbody", { children: i.sizes.map((I, ae) => /* @__PURE__ */ w("tr", { className: I === Ia ? "is-chosen" : void 0, onClick: () => R(I), children: [
            /* @__PURE__ */ w("th", { scope: "row", children: [
              I,
              I === _?.size && /* @__PURE__ */ d("i", { className: "fit-match-dot", title: "Your match" })
            ] }),
            S.map((Fe) => /* @__PURE__ */ d("td", { children: B(i.measurements[Fe][ae]) }, Fe))
          ] }, I)) })
        ] }) }),
        /* @__PURE__ */ w("p", { className: "fit-note", children: [
          "Garment measurements, taken flat in ",
          U,
          ". Each piece can vary by 1\u20133 cm. Size labels are specific to this style."
        ] }),
        /* @__PURE__ */ w("details", { className: "fit-howto", children: [
          /* @__PURE__ */ d("summary", { children: "How we measure" }),
          /* @__PURE__ */ d("dl", { children: S.map((I) => /* @__PURE__ */ w("div", { children: [
            /* @__PURE__ */ d("dt", { children: I }),
            /* @__PURE__ */ d("dd", { children: be(I) })
          ] }, I)) })
        ] }),
        /* @__PURE__ */ w("button", { type: "button", className: "fit-finder-cta", onClick: () => u("finder"), children: [
          /* @__PURE__ */ d("span", { children: "Not sure which size?" }),
          /* @__PURE__ */ w("span", { children: [
            "Compare with a ",
            j,
            " you own \u2192"
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ d("footer", { className: "fit-foot", children: /* @__PURE__ */ d("button", { type: "button", className: "fit-cta", disabled: !fo.action, onClick: fo.action, children: fo.label }) })
    ] });
  }

  // src/components/storefront/PurchaseOptions.tsx
  function Yh({ options: e, styleId: a, productName: t }) {
    let [l, o] = (0, ol.useState)(""), [u, s] = (0, ol.useState)("idle"), [f, i] = (0, ol.useState)(""), [r, h] = (0, ol.useState)(null), L = (0, ol.useRef)(!1), c = e.find((v) => v.href === l), m = Wh(a);
    async function x(v) {
      if (v.preventDefault(), !(!c?.variantId || L.current)) {
        L.current = !0, s("adding"), i("");
        try {
          let p = await fetch("/cart/add.js", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ items: [{ id: c.variantId, quantity: 1 }] })
          }), n = await p.json();
          if (!p.ok) throw new Error(n.description || "This size couldn't be added. Please try again.");
          s("added"), window.dispatchEvent(new Event("wo1:cart-updated")), sf();
        } catch (p) {
          i(p instanceof Error ? p.message : "Couldn't add this item. Please try again."), s("error");
        } finally {
          L.current = !1;
        }
      }
    }
    let b = m && /* @__PURE__ */ d("button", { type: "button", className: "size-guide-link", "aria-haspopup": "dialog", onClick: () => h("chart"), children: "Size guide" });
    return /* @__PURE__ */ w(he.Fragment, { children: [
      e.length ? /* @__PURE__ */ w("div", { className: "launch-purchase", children: [
        /* @__PURE__ */ w("div", { className: "size-block", children: [
          /* @__PURE__ */ w("fieldset", { className: "size-picker", disabled: u === "adding", children: [
            /* @__PURE__ */ w("legend", { children: [
              "Size",
              c && /* @__PURE__ */ w("span", { children: [
                " ",
                c.size
              ] })
            ] }),
            /* @__PURE__ */ d("div", { className: "size-options", children: e.map((v) => /* @__PURE__ */ d("button", { type: "button", "aria-pressed": v.href === l, onClick: () => {
              o(v.href), s("idle");
            }, children: v.size }, v.href)) })
          ] }),
          b
        ] }),
        m && /* @__PURE__ */ w("button", { type: "button", className: "fit-finder-link", "aria-haspopup": "dialog", onClick: () => h("finder"), children: [
          "Not sure? ",
          /* @__PURE__ */ d("span", { children: "Find your size" })
        ] }),
        c?.variantId ? /* @__PURE__ */ w("form", { action: "/cart/add", method: "post", onSubmit: x, children: [
          /* @__PURE__ */ d("input", { type: "hidden", name: "id", value: c.variantId }),
          /* @__PURE__ */ d("input", { type: "hidden", name: "quantity", value: "1" }),
          /* @__PURE__ */ d("button", { className: "buy-link", type: "submit", disabled: u === "adding", children: u === "adding" ? "Adding\u2026" : "Add to cart" })
        ] }) : c ? /* @__PURE__ */ d("a", { className: "buy-link", href: c.href, children: "Buy now" }) : /* @__PURE__ */ d("button", { className: "buy-link", type: "button", disabled: !0, children: "Select a size" }),
        /* @__PURE__ */ w("div", { "aria-live": "polite", children: [
          u === "added" && /* @__PURE__ */ d("p", { className: "fit-sr-only", children: "Added to cart." }),
          u === "error" && /* @__PURE__ */ d("p", { role: "alert", children: f })
        ] })
      ] }) : /* @__PURE__ */ w("div", { className: "launch-purchase", children: [
        /* @__PURE__ */ d("p", { className: "launch-status", children: "Coming soon" }),
        b
      ] }),
      m && /* @__PURE__ */ d(
        Kh,
        {
          styleId: a,
          productName: t,
          availableSizes: e.map((v) => v.size),
          selectedSize: c?.size,
          view: r,
          onView: h,
          onClose: () => h(null),
          onSelect: (v) => {
            let p = e.find((n) => n.size.toUpperCase() === v.toUpperCase());
            p && (o(p.href), s("idle"));
          }
        }
      )
    ] });
  }

  // src/components/storefront/CartLink.tsx
  var Lu = de(ie());
  function jh() {
    let [e, a] = (0, Lu.useState)(0), [t, l] = (0, Lu.useState)(!1);
    return (0, Lu.useEffect)(() => {
      if (!window.Shopify) return;
      l(!0);
      let o = new AbortController(), u = () => fetch("/cart.js", { signal: o.signal, headers: { Accept: "application/json" } }).then((s) => s.ok ? s.json() : null).then((s) => {
        s && a(s.item_count);
      }).catch(() => {
      });
      return u(), window.addEventListener("wo1:cart-updated", u), window.addEventListener("pageshow", u), () => {
        o.abort(), window.removeEventListener("wo1:cart-updated", u), window.removeEventListener("pageshow", u);
      };
    }, []), t ? /* @__PURE__ */ w("a", { href: "/cart", onClick: (o) => {
      o.button || o.metaKey || o.ctrlKey || o.shiftKey || o.altKey || (o.preventDefault(), sf());
    }, "aria-haspopup": "dialog", "aria-label": `Cart, ${e} ${e === 1 ? "item" : "items"}`, children: [
      "Cart",
      e > 0 ? ` (${e})` : ""
    ] }) : null;
  }

  // src/components/storefront/ClothingRail.tsx
  var tt = de(ie());
  var nn = 0;
  function Zh({ children: e, title: a, summary: t, count: l }) {
    let o = (0, tt.useRef)(null), u = (0, tt.useRef)(null), [s, f] = (0, tt.useState)({ first: 1, last: 1, start: !0, end: !1 });
    (0, tt.useLayoutEffect)(() => {
      let r = o.current;
      r && nn && (r.scrollLeft = nn);
    }, []), (0, tt.useEffect)(() => {
      let r = o.current;
      if (!r) return;
      let h = 0, L = () => {
        cancelAnimationFrame(h), h = requestAnimationFrame(() => {
          let m = r.getBoundingClientRect(), b = Array.from(r.children).map((n, g) => ({ rect: n.getBoundingClientRect(), index: g })).filter(({ rect: n }) => n.left >= m.left - 2 && n.right <= m.right + 2), v = r.scrollWidth - r.clientWidth, p = {
            first: (b[0]?.index ?? 0) + 1,
            last: (b.at(-1)?.index ?? 0) + 1,
            start: r.scrollLeft <= 2,
            end: r.scrollLeft >= v - 2
          };
          u.current?.style.setProperty("--rail-progress", String(v > 0 ? r.scrollLeft / v : 1)), u.current?.style.setProperty("--rail-window", String(Math.min(1, r.clientWidth / r.scrollWidth))), nn = r.scrollLeft, f((n) => n.first === p.first && n.last === p.last && n.start === p.start && n.end === p.end ? n : p);
        });
      };
      L(), r.addEventListener("scroll", L, { passive: !0 });
      let c = new ResizeObserver(L);
      return c.observe(r), () => {
        cancelAnimationFrame(h), r.removeEventListener("scroll", L), c.disconnect();
      };
    }, []);
    function i(r) {
      let h = o.current;
      if (!h) return;
      let L = Array.from(h.children), c = parseFloat(getComputedStyle(h).paddingLeft) || 0, m = Math.max(1, s.last - s.first + 1), x = r > 0 ? Math.min(L.length - 1, s.last) : Math.max(0, s.first - 1 - m), b = L[x];
      b && h.scrollTo({ left: b.offsetLeft - c, behavior: Rt() });
    }
    return /* @__PURE__ */ w("section", { ref: u, className: "launch-rail", "aria-labelledby": "launch-rail-title", "data-start": s.start, "data-end": s.end, children: [
      /* @__PURE__ */ w("div", { className: "rail-heading", children: [
        /* @__PURE__ */ w("div", { children: [
          /* @__PURE__ */ d("h2", { id: "launch-rail-title", children: a }),
          /* @__PURE__ */ d("p", { className: "rail-summary", children: t })
        ] }),
        /* @__PURE__ */ w("div", { className: "launch-rail-controls", children: [
          /* @__PURE__ */ w("span", { className: "rail-count", "aria-hidden": "true", children: [
            s.first === s.last ? s.first : `${s.first}\u2013${s.last}`,
            " / ",
            l
          ] }),
          /* @__PURE__ */ d("button", { className: "text-control", "aria-label": "Previous products", "aria-disabled": s.start, onClick: () => {
            s.start || i(-1);
          }, children: "Previous" }),
          /* @__PURE__ */ d("button", { className: "text-control", "aria-label": "Next products", "aria-disabled": s.end, onClick: () => {
            s.end || i(1);
          }, children: "Next" })
        ] })
      ] }),
      /* @__PURE__ */ d("div", { className: "launch-rail-track", ref: o, children: e }),
      /* @__PURE__ */ d("div", { className: "rail-progress", "aria-hidden": "true", children: /* @__PURE__ */ d("span", {}) })
    ] });
  }

  // src/components/storefront/HangerRail.tsx
  var Ca = de(ie());

  // src/components/storefront/rail-selection.ts
  var RL = [
    "M01-WHITE",
    "W05-HEATHER-GRAY",
    "W03-PINK",
    "M05-BEIGE",
    "M01-NAVY-BLUE",
    "W06-BROWN",
    "W07-BLACK",
    "U01-CHARCOAL"
  ], ul = RL.map((e) => {
    let a = me.find((f) => f.variants.some((i) => i.sku === e));
    if (!a) throw new Error(`Rail product missing: ${e}`);
    let t = a.variants.findIndex((f) => f.sku === e), l = a.variants[t], o = l.photos.filter((f) => f.label.startsWith("Product") || f.label === "Front" || f.label === "Back"), u = o.find((f) => f.view !== "back" && !f.label.endsWith("back") && f.label !== "Back");
    if (!u) throw new Error(`Rail front image missing: ${e}`);
    let s = o.find((f) => f.view === "back" || f.label.endsWith("back") || f.label === "Back");
    return { product: a, variant: l, variantIndex: t, front: u, back: s, department: a.audience.toLowerCase() };
  });

  // src/components/storefront/StorePreferences.tsx
  var so = de(ie());
  var Qh = (0, so.createContext)(null);
  function Jh({ children: e }) {
    let a = (0, so.useState)({});
    return /* @__PURE__ */ d(Qh.Provider, { value: a, children: e });
  }
  function ff() {
    let e = (0, so.useContext)(Qh);
    if (!e) throw new Error("StorePreferences provider is missing");
    return e;
  }

  // src/components/storefront/GarmentRotation.tsx
  var Sa = de(ie());
  function $h({ clip: e, view: a, moving: t }) {
    let l = (0, Sa.useRef)(null), o = (0, Sa.useRef)(null), [u, s] = (0, Sa.useState)(!1), [f, i] = (0, Sa.useState)(!1), [r, h] = (0, Sa.useState)(!1), [L, c] = (0, Sa.useState)(!0);
    (0, Sa.useEffect)(() => {
      let b = matchMedia("(prefers-reduced-motion: reduce)"), v = () => c(at());
      v(), b.addEventListener("change", v);
      let p = new IntersectionObserver(([n]) => {
        s(n.isIntersecting);
      }, { rootMargin: "250px" });
      return l.current && p.observe(l.current), () => {
        b.removeEventListener("change", v), p.disconnect();
      };
    }, []), (0, Sa.useEffect)(() => {
      let b = o.current;
      if (!b || !f || r || !u || L || !t) return;
      let v = b.currentTime, p = Math.min(e.times[a], Math.max(0, b.duration - 0.04)), n = 0, g = null, y = Math.max(350, Math.min(1100, Math.abs(p - v) * 400)), A = (D) => {
        if (document.hidden) {
          b.currentTime = p;
          return;
        }
        g ?? (g = D);
        let k = Math.min(1, (D - g) / y), M = 1 - Math.pow(1 - k, 3);
        (!b.seeking || k === 1) && (b.currentTime = v + (p - v) * M), k < 1 && (n = requestAnimationFrame(A));
      };
      return n = requestAnimationFrame(A), () => cancelAnimationFrame(n);
    }, [e, a, t, u, f, r, L]);
    let m = !L && t && !r, x = { "--garment-scale": e.scale ?? 1 };
    return /* @__PURE__ */ w("span", { className: "garment-rotation", ref: l, style: x, "data-ready": f && m, children: [
      /* @__PURE__ */ d("img", { className: "garment-rotation-poster", src: e.posters[a], alt: "", loading: "lazy", decoding: "async", draggable: !1 }),
      !r && /* @__PURE__ */ d(
        "video",
        {
          ref: o,
          src: u && m || f ? e.src : void 0,
          muted: !0,
          playsInline: !0,
          preload: "auto",
          "aria-hidden": "true",
          tabIndex: -1,
          onLoadedData: (b) => {
            let v = b.currentTarget;
            Math.abs(v.currentTime - e.times[a]) < 0.01 ? i(!0) : v.currentTime = e.times[a];
          },
          onSeeked: () => i(!0),
          onError: () => {
            h(!0), i(!1);
          }
        }
      )
    ] });
  }

  // src/components/storefront/hanger-clips.ts
  var dn = {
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
  function OL({ bottoms: e = !1 }) {
    return /* @__PURE__ */ w("svg", { className: "shoot-hanger", viewBox: "0 0 280 74", fill: "none", "aria-hidden": "true", children: [
      /* @__PURE__ */ d("path", { d: "M140 28V17c0-5 10-5 10-11 0-7-13-7-13 0", stroke: "currentColor", strokeWidth: "1.8" }),
      e ? /* @__PURE__ */ w(he.Fragment, { children: [
        /* @__PURE__ */ d("path", { d: "M140 26v17", stroke: "currentColor", strokeWidth: "1.8" }),
        /* @__PURE__ */ d("rect", { x: "64", y: "40", width: "152", height: "8", rx: "3", fill: "#ab8c66", stroke: "#806748" }),
        /* @__PURE__ */ d("path", { d: "M76 44v18M204 44v18", stroke: "#62655e", strokeWidth: "9", strokeLinecap: "round" })
      ] }) : /* @__PURE__ */ w(he.Fragment, { children: [
        /* @__PURE__ */ d("path", { d: "m140 25-68 30c-5 3-3 7 2 7h132c5 0 7-4 2-7L140 25Z", fill: "#ab8c66", stroke: "#806748", strokeWidth: "1.4" }),
        /* @__PURE__ */ d("path", { d: "m86 54 54-24 54 24", stroke: "#d4bb99", strokeWidth: "2" })
      ] })
    ] });
  }
  var EL = [0, 22, 13, 7, 3];
  function HL(e) {
    return Math.sign(e) * (EL[Math.abs(e)] ?? 0);
  }
  function e1() {
    let [e, a] = ff(), t = Math.min(Math.max(e.homeHangerRail ?? 0, 0), ul.length - 1), [l, o] = (0, Ca.useState)(!1), [u, s] = (0, Ca.useState)(!0), f = (0, Ca.useRef)(null), i = (0, Ca.useRef)(null), r = (0, Ca.useRef)([]), { product: h, variant: L, variantIndex: c, department: m, back: x } = ul[t], b = dn[L.sku], v = b ? b.backAvailable !== !1 : !!x, p = (0, Ca.useRef)(t), n = (0, Ca.useRef)(null);
    (0, Ca.useLayoutEffect)(() => {
      let y = r.current[p.current], A = f.current;
      if (!y || !A) return;
      let D = y.getBoundingClientRect(), k = A.getBoundingClientRect();
      A.scrollLeft += D.left - k.left - (k.width - D.width) / 2;
    }, []);
    function g(y, A = !1, D = !0) {
      let k = (y + ul.length) % ul.length;
      a((R) => ({ ...R, homeHangerRail: k })), o(!1);
      let M = r.current[k], T = f.current;
      if (M && T) {
        let R = M.getBoundingClientRect(), J = T.getBoundingClientRect();
        D && T.scrollTo({ left: T.scrollLeft + R.left - J.left - (J.width - R.width) / 2, behavior: Rt() }), A && M.focus({ preventScroll: !0 });
      }
    }
    return /* @__PURE__ */ w("section", { id: "on-the-rail", className: "clothing-rail shoot-rail", "aria-labelledby": "hanger-rail-title", "data-moving": u, children: [
      /* @__PURE__ */ w("div", { className: "rail-heading", children: [
        /* @__PURE__ */ w("div", { children: [
          /* @__PURE__ */ d("h2", { id: "hanger-rail-title", children: "On the rail" }),
          /* @__PURE__ */ d("p", { className: "rail-summary", children: "Court essentials. Everyday layers." })
        ] }),
        /* @__PURE__ */ w("nav", { "aria-label": "Shop collections", children: [
          /* @__PURE__ */ d(P, { href: "/men", children: "Men" }),
          /* @__PURE__ */ d(P, { href: "/women", children: "Women" })
        ] })
      ] }),
      /* @__PURE__ */ d("div", { className: "rail-viewport", ref: f, onPointerMove: (y) => {
        n.current = { x: y.clientX, y: y.clientY };
      }, onPointerLeave: () => {
        n.current = null;
      }, children: /* @__PURE__ */ w("div", { className: "shoot-rail-track", children: [
        /* @__PURE__ */ d("div", { className: "clothes-bar", "aria-hidden": "true" }),
        ul.map(({ product: y, variant: A, front: D, back: k }, M) => {
          let T = t === M, R = dn[A.sku], J = [D, ...k ? [k] : []];
          return /* @__PURE__ */ d(
            "button",
            {
              ref: (_) => {
                r.current[M] = _;
              },
              className: "shoot-rail-item",
              "data-video": !!R,
              "aria-label": T ? `Open ${y.name}, ${A.name}` : `${y.name}, ${A.name}`,
              "aria-pressed": T,
              tabIndex: T ? 0 : -1,
              onClick: () => {
                T ? i.current?.click() : g(M);
              },
              onPointerMove: (_) => {
                let je = n.current;
                _.pointerType !== "mouse" || T || je && je.x === _.clientX && je.y === _.clientY || g(M, !1, !1);
              },
              onKeyDown: (_) => {
                ["ArrowLeft", "ArrowRight", "Home", "End"].includes(_.key) && (_.preventDefault(), g(_.key === "Home" ? 0 : _.key === "End" ? ul.length - 1 : M + (_.key === "ArrowRight" ? 1 : -1), !0));
              },
              style: { "--hanger-angle": `${T ? l ? 180 : 0 : 38}deg`, "--sway-delay": `${M * -0.9}s`, "--rail-part": `${HL(M - t)}%` },
              children: R ? /* @__PURE__ */ d($h, { clip: R, view: T ? l ? "back" : "front" : "side", moving: u }) : /* @__PURE__ */ d("span", { className: "shoot-rail-sway", children: /* @__PURE__ */ w("span", { className: "shoot-rail-turn", children: [
                /* @__PURE__ */ d(OL, { bottoms: y.category === "Sweatpants" || y.category === "Leggings" }),
                J.map((_, je) => /* @__PURE__ */ d("span", { className: `shoot-rail-face${je ? " shoot-rail-back" : ""}`, children: /* @__PURE__ */ d("img", { src: _.src, alt: "", loading: "lazy", decoding: "async", draggable: !1 }) }, _.src))
              ] }) })
            },
            A.sku
          );
        })
      ] }) }),
      /* @__PURE__ */ w("div", { className: "rail-caption", children: [
        /* @__PURE__ */ d("button", { className: "rail-text-control", "aria-label": "Previous hanger", onClick: () => g(t - 1), children: "Previous" }),
        /* @__PURE__ */ w("div", { className: "rail-description", children: [
          /* @__PURE__ */ w("p", { "aria-live": "polite", children: [
            h.name,
            /* @__PURE__ */ w("span", { children: [
              L.name,
              " \xB7 ",
              h.category,
              v ? ` \xB7 ${l ? "Back" : "Front"}` : ""
            ] })
          ] }),
          /* @__PURE__ */ w("div", { className: "rail-actions", children: [
            v && /* @__PURE__ */ d("button", { onClick: () => o((y) => !y), "aria-pressed": l, children: l ? "Show front" : "Show back" }),
            /* @__PURE__ */ d(P, { ref: i, "data-rail-product": !0, href: `/product/${m}/${h.id}`, onClick: () => a((y) => ({ ...y, [h.id]: c })), children: "View product" })
          ] })
        ] }),
        /* @__PURE__ */ d("button", { className: "rail-text-control", "aria-label": "Next hanger", onClick: () => g(t + 1), children: "Next" })
      ] }),
      /* @__PURE__ */ d("button", { className: "rail-motion", "aria-label": u ? "Pause hanger movement" : "Resume hanger movement", "aria-pressed": !u, onClick: () => s((y) => !y), children: u ? "\u2161" : "\u25B7" })
    ] });
  }

  // src/components/storefront/HeroIntro.tsx
  var He = de(ie());
  var a1 = "wo1-studio-hero-v1", UL = "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4", t1 = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", l1 = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112";
  function o1() {
    let e = (0, He.useRef)(null), a = (0, He.useRef)(null), [t, l] = (0, He.useState)(!1), [o, u] = (0, He.useState)(!1), [s, f] = (0, He.useState)(!1), [i, r] = (0, He.useState)(!1), [h, L] = (0, He.useState)(!1), [c, m] = (0, He.useState)(!0), [x, b] = (0, He.useState)(!1), [v, p] = (0, He.useState)(!1), [n, g] = (0, He.useState)(!0), [y, A] = (0, He.useState)(!1);
    (0, He.useEffect)(() => {
      let k = matchMedia("(prefers-reduced-motion: reduce)"), M = !1;
      try {
        M = sessionStorage.getItem(a1) === "seen";
      } catch {
      }
      new URLSearchParams(location.search).get("intro") === "replay" && (M = !1), f(M), u(!M);
      let T = () => l(!at()), R = () => g(!document.hidden), J = () => A(!document.documentElement.hasAttribute("data-arrival"));
      T(), R(), J();
      let _ = new Image();
      _.src = l1, k.addEventListener("change", T), document.addEventListener("visibilitychange", R);
      let je = new MutationObserver(J);
      je.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-arrival"] });
      let Ia = new IntersectionObserver(([lt]) => p(lt.isIntersecting), { threshold: 0.15 });
      return e.current && Ia.observe(e.current), () => {
        k.removeEventListener("change", T), document.removeEventListener("visibilitychange", R), je.disconnect(), Ia.disconnect();
      };
    }, []), (0, He.useEffect)(() => {
      let k = a.current;
      if (!(!k || !h)) {
        if (t && c && v && n && y) {
          let M = !1;
          return k.play().catch(() => {
            M || m(!1);
          }), () => {
            M = !0, k.pause();
          };
        }
        k.pause();
      }
    }, [t, c, v, n, y, h]);
    function D() {
      f(!1), r(!1), L(!1), u(!0), m(!0);
    }
    return /* @__PURE__ */ w("div", { className: "hero-intro", ref: e, children: [
      /* @__PURE__ */ d("img", { className: "hero-intro-still", src: s ? l1 : t1, alt: "", "aria-hidden": "true", fetchPriority: "high" }),
      o && t && !i && /* @__PURE__ */ d(
        "video",
        {
          ref: a,
          className: "hero-intro-video",
          src: UL,
          muted: !0,
          playsInline: !0,
          preload: "auto",
          poster: t1,
          "aria-hidden": "true",
          tabIndex: -1,
          onCanPlay: () => L(!0),
          onPlaying: () => {
            b(!0);
            try {
              sessionStorage.setItem(a1, "seen");
            } catch {
            }
          },
          onPause: () => b(!1),
          onEnded: () => {
            b(!1), m(!1), f(!0), u(!1), L(!1);
          },
          onError: () => {
            r(!0), u(!1), b(!1);
          }
        }
      ),
      t && !i && y && /* @__PURE__ */ d(
        "button",
        {
          className: "hero-intro-control",
          disabled: !h && !s,
          onClick: () => s ? D() : m((k) => !k),
          "aria-label": s ? "Replay studio introduction" : x ? "Pause studio introduction" : "Play studio introduction",
          children: s ? "Replay intro" : x ? "Pause intro" : h ? "Play intro" : "Intro loading"
        }
      )
    ] });
  }

  // src/components/storefront/assets.json
  var u1 = {
    court: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-court.jpg?v=1796001113",
    logo: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-logo.png?v=1796001112"
  };

  // src/components/storefront/Storefront.tsx
  var va = (e) => ({ men: "Men", women: "Women", unisex: "Unisex" })[e] || e, s1 = (e, a) => `/product/${a}/${e.id}`, sl = (e, a) => `/${e}${a ? "/" + encodeURIComponent(a) : ""}`;
  function yu({ src: e, alt: a, eager: t = !1, className: l }) {
    return /* @__PURE__ */ d("img", { src: e, alt: a, className: l, loading: t ? "eager" : "lazy", decoding: "async" });
  }
  function f1({ children: e }) {
    return /* @__PURE__ */ w("nav", { className: "breadcrumb", "aria-label": "Breadcrumb", children: [
      /* @__PURE__ */ d(P, { href: "/", children: "Home" }),
      /* @__PURE__ */ d("span", { "aria-hidden": "true", children: "/" }),
      e
    ] });
  }
  function i1(e, a, t) {
    return `${e.name}, ${a.name}${t ? `, ${t}` : ""}`;
  }
  var r1 = null, n1 = me.length, qL = me.reduce((e, a) => e + a.variants.length, 0);
  function cn({ buyOptions: e = [] }) {
    let a = Lh(), t = en(), l = vh(a, t), o = a.split("/").filter(Boolean).map((S) => {
      try {
        return decodeURIComponent(S);
      } catch {
        return S;
      }
    }), u = o[0] || "home", [s, f] = ff(), i = s.tankLogo === 1 ? "w04" : "w03", [r, h] = (0, Ue.useState)(null), [L, c] = (0, Ue.useState)(null), m = (0, Ue.useCallback)(() => c(null), []), [x, b] = (0, Ue.useState)(!1);
    (0, Ue.useEffect)(() => {
      let S = () => b(window.scrollY > 24);
      return S(), window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S);
    }, [a]);
    let v = (0, Ue.useRef)(null), p = (0, Ue.useRef)(null), n = (0, Ue.useRef)(null), g = (0, Ue.useRef)(null), y = (0, Ue.useRef)(!1), A = (S) => u === "product" && S.id === o[2] && r?.path === a ? r.index : s[S.id] ?? 0, D = (S) => S.variants[A(S)], k = (S, B) => {
      u === "product" ? h({ path: a, index: B }) : f((X) => ({ ...X, [S.id]: B }));
    };
    (0, Ue.useEffect)(() => {
      c(null), h(null);
      let S = r1;
      if (r1 = a, S && S !== a) {
        let B = S.startsWith("/product/") ? Array.from(v.current?.querySelectorAll("a[href]") ?? []).filter((U) => U.getAttribute("data-store-route") === S) : [];
        (B.find((U) => U.closest("h2")) ?? B[0] ?? v.current)?.focus({ preventScroll: !0 });
      }
    }, [a]);
    let M = u === "product" ? me.find((S) => S.id === o[2]) : void 0, T = M ? D(M).sku : void 0;
    (0, Ue.useEffect)(() => {
      if (!M) return;
      let S = M.variants.find((U) => U.sku === T), B = [S && Zr(S), ...M.variants.filter((U) => U !== S).map((U) => U.image)].flatMap((U) => typeof U == "string" ? [U] : []), X = window.setTimeout(() => B.forEach((U) => {
        let j = new Image();
        j.decoding = "async", j.src = U;
      }), 250);
      return () => clearTimeout(X);
    }, [M, T]), (0, Ue.useEffect)(() => {
      let S = (X) => {
        p.current?.contains(X.target) || c(null);
      }, B = (X) => {
        X.key === "Escape" && (c(null), p.current?.contains(document.activeElement) && (y.current = !0, g.current?.focus(), y.current = !1));
      };
      return document.addEventListener("pointerdown", S), document.addEventListener("focusin", S), document.addEventListener("keydown", B), new URLSearchParams(location.search).get("motion") === "reduce" && document.documentElement.classList.add("reduced"), () => {
        document.removeEventListener("pointerdown", S), document.removeEventListener("focusin", S), document.removeEventListener("keydown", B), document.documentElement.classList.remove("reduced");
      };
    }, []);
    function R(S) {
      return /* @__PURE__ */ d("div", { className: "swatches", role: "group", "aria-label": `${S.name} colours`, children: S.variants.map((B, X) => /* @__PURE__ */ d("button", { className: "swatch", "aria-label": B.name, title: B.name, "aria-pressed": A(S) === X, style: { "--colour": B.hex }, onClick: () => k(S, X), children: /* @__PURE__ */ d("i", {}) }, B.name)) });
    }
    function J(S, B) {
      let X = S.styleId === "w03", U = X ? me.find((F) => F.styleId === i) : S, j = D(U), be = Zr(j);
      return /* @__PURE__ */ w("article", { className: "product-card", children: [
        /* @__PURE__ */ w(P, { className: `picture${be ? " has-back" : ""}`, href: s1(U, B), children: [
          /* @__PURE__ */ d(yu, { src: j.image, alt: i1(U, j, be ? "front" : void 0) }),
          be && /* @__PURE__ */ d(yu, { className: "card-back", src: be, alt: "" })
        ] }),
        /* @__PURE__ */ d("h2", { children: /* @__PURE__ */ d(P, { href: s1(U, B), children: U.name }) }),
        /* @__PURE__ */ d("p", { className: "card-category", children: U.categoryLabel }),
        /* @__PURE__ */ d("p", { className: "card-price", children: eo(U.price) }),
        /* @__PURE__ */ w("p", { className: "card-colour", children: [
          j.name,
          /* @__PURE__ */ d("span", { "aria-hidden": "true", children: " \xB7 " }),
          U.variants.length,
          " colours"
        ] }),
        X ? /* @__PURE__ */ d("div", { className: "treatment-options", role: "group", "aria-label": "Tank logo", children: ["w03", "w04"].map((F) => /* @__PURE__ */ d("button", { "aria-pressed": i === F, onClick: () => {
          let Me = me.find((ya) => ya.styleId === F);
          f((ya) => ({ ...ya, tankLogo: F === "w04" ? 1 : 0, [Me.id]: Math.max(0, Me.variants.findIndex((fo) => fo.name === j.name)) }));
        }, children: F === "w03" ? "Wordmark" : "Logo" }, F)) }) : null,
        R(U)
      ] }, S.id);
    }
    function _() {
      return /* @__PURE__ */ w(he.Fragment, { children: [
        /* @__PURE__ */ w("section", { id: "top", className: "hero", children: [
          /* @__PURE__ */ d(o1, {}),
          /* @__PURE__ */ w("div", { className: "hero-caption", children: [
            /* @__PURE__ */ w("div", { className: "hero-title", children: [
              /* @__PURE__ */ d("p", { className: "hero-eyebrow", children: "Collection 001 \xB7 Padel apparel" }),
              /* @__PURE__ */ d("h1", { children: "WON OF ONE" })
            ] }),
            /* @__PURE__ */ w("nav", { className: "hero-links", "aria-label": "Shop apparel", children: [
              /* @__PURE__ */ d(P, { href: "/men", children: "Shop men" }),
              /* @__PURE__ */ d(P, { href: "/women", children: "Shop women" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ d(e1, {}),
        /* @__PURE__ */ d(Zh, { title: "Shop Collection 001", count: n1 - 1, summary: /* @__PURE__ */ w(he.Fragment, { children: [
          n1,
          " styles \xB7 ",
          qL,
          " colourways"
        ] }), children: me.filter((S) => S.styleId !== "w04").map((S) => J(S, S.audience.toLowerCase())) }),
        /* @__PURE__ */ d("section", { className: "category-stories", "aria-label": "Shop by category", children: [["men-s-athletic-shorts-won-of-one", "Khaki"], ["women-s-cross-back-tank-won-of-one", "Black"]].map(([S, B]) => {
          let X = me.find((be) => be.id === S);
          if (!X) return null;
          let U = sl(X.audience.toLowerCase(), X.category), j = X.variants.find((be) => be.name === B) ?? X.variants[0];
          return /* @__PURE__ */ w("article", { className: "category-story", children: [
            /* @__PURE__ */ d(P, { className: "story-image", href: U, tabIndex: -1, "aria-hidden": "true", children: /* @__PURE__ */ d(yu, { src: j.image, alt: "" }) }),
            /* @__PURE__ */ w("div", { className: "story-caption", children: [
              /* @__PURE__ */ d("h2", { children: X.category }),
              /* @__PURE__ */ w(P, { href: U, children: [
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
    function je({ dept: S, category: B }) {
      let X = Js(S), U = Qs(S).filter((F) => !B || F.category === B), j = U.filter((F) => F.audience !== "Unisex"), be = U.filter((F) => F.audience === "Unisex");
      return /* @__PURE__ */ w("section", { className: "collection", children: [
        /* @__PURE__ */ d(f1, { children: B ? /* @__PURE__ */ w(he.Fragment, { children: [
          /* @__PURE__ */ d(P, { href: `/${S}`, children: va(S) }),
          /* @__PURE__ */ d("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ d("span", { "aria-current": "page", children: B })
        ] }) : /* @__PURE__ */ d("span", { "aria-current": "page", children: va(S) }) }),
        /* @__PURE__ */ w("div", { className: "collection-heading", children: [
          /* @__PURE__ */ d("h1", { children: B || va(S) }),
          /* @__PURE__ */ d("p", { children: B === "Tanks" ? "1 style \xB7 2 logo options" : j.length && be.length ? `${j.length} styles \xB7 ${be.length} unisex` : `${U.length} ${U.length === 1 ? "style" : "styles"}` })
        ] }),
        /* @__PURE__ */ w("nav", { className: "categories", "aria-label": `${va(S)} categories`, children: [
          /* @__PURE__ */ w(P, { href: `/${S}`, "aria-current": B ? void 0 : "page", children: [
            "All ",
            S
          ] }),
          X.map((F) => /* @__PURE__ */ d(P, { href: sl(S, F), "aria-current": F === B ? "page" : void 0, children: F }, F))
        ] }),
        /* @__PURE__ */ d("label", { className: "mobile-filter", children: /* @__PURE__ */ w("select", { "aria-label": `${va(S)} category`, value: sl(S, B), onChange: (F) => {
          t.push(F.target.value, { scroll: !1 });
        }, children: [
          /* @__PURE__ */ w("option", { value: `/${S}`, children: [
            "All ",
            S
          ] }),
          X.map((F) => /* @__PURE__ */ d("option", { value: sl(S, F), children: F }, F))
        ] }) }),
        j.length > 0 && /* @__PURE__ */ d("div", { className: "products", children: j.filter((F) => F.styleId !== "w04").map((F) => J(F, S)) }),
        be.length > 0 && /* @__PURE__ */ w("section", { className: `boxy-collection${j.length ? " has-preceding-styles" : ""}`, "aria-labelledby": "boxy-collection-title", children: [
          /* @__PURE__ */ w("div", { className: "boxy-collection-heading", children: [
            /* @__PURE__ */ w("div", { children: [
              /* @__PURE__ */ d("p", { className: "hero-eyebrow", children: "Unisex" }),
              /* @__PURE__ */ d("h2", { id: "boxy-collection-title", children: "Boxy tees" })
            ] }),
            /* @__PURE__ */ d("p", { children: "Two styles. Made for everyone." })
          ] }),
          /* @__PURE__ */ d("div", { className: "products boxy-products", children: be.map((F) => J(F, S)) })
        ] })
      ] });
    }
    function Ia({ p: S, dept: B }) {
      let X = `/${B}`, U = sl(B, S.category), j = D(S), be = j.photos, F = (Zs(B) ? Qs(B) : me).filter((Me) => Me.styleId !== S.styleId && Me.styleId !== "w04" && !(S.styleId === "w04" && Me.styleId === "w03")).slice(0, 4);
      return /* @__PURE__ */ w("section", { className: "product-page", children: [
        /* @__PURE__ */ w(f1, { children: [
          /* @__PURE__ */ d(P, { href: X, children: va(B) }),
          /* @__PURE__ */ d("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ d(P, { href: U, children: S.category })
        ] }),
        /* @__PURE__ */ w("div", { className: "product-layout product-layout--split", children: [
          /* @__PURE__ */ d("div", { className: `product-gallery${be.length > 1 ? " has-many" : ""}`, role: "group", "aria-label": `${S.name}, ${j.name} photos`, children: be.map((Me, ya) => /* @__PURE__ */ d("figure", { className: `product-photo${/^product/i.test(Me.label) ? " is-product" : ""}`, children: /* @__PURE__ */ d(yu, { src: Me.src, alt: i1(S, j, Me.label), eager: ya < 2 }) }, Me.src)) }),
          /* @__PURE__ */ w("div", { className: "product-info", children: [
            /* @__PURE__ */ w("p", { className: "product-eyebrow", children: [
              /* @__PURE__ */ d(P, { href: X, children: va(B) }),
              /* @__PURE__ */ d("span", { "aria-hidden": "true", children: " \xB7 " }),
              /* @__PURE__ */ d(P, { href: U, children: S.category })
            ] }),
            /* @__PURE__ */ d("h1", { className: "product-name", children: S.name.replace(/^won of one\s+/i, "") }),
            /* @__PURE__ */ d("p", { className: "detail-price", children: eo(S.price) }),
            /* @__PURE__ */ w("p", { className: "chosen", children: [
              /* @__PURE__ */ d("span", { children: "Colour" }),
              " ",
              j.name
            ] }),
            R(S),
            /* @__PURE__ */ d(Yh, { styleId: S.styleId, productName: S.name, options: e.filter((Me) => Me.colour.toLowerCase() === j.name.toLowerCase()) }, j.sku),
            /* @__PURE__ */ w("div", { className: "product-sections", children: [
              /* @__PURE__ */ w("details", { children: [
                /* @__PURE__ */ d("summary", { children: "Details" }),
                /* @__PURE__ */ w("ul", { children: [
                  /* @__PURE__ */ d("li", { children: S.categoryLabel }),
                  /* @__PURE__ */ w("li", { children: [
                    "Colour: ",
                    j.name
                  ] }),
                  /* @__PURE__ */ w("li", { children: [
                    "Style: ",
                    j.sku
                  ] }),
                  /* @__PURE__ */ d("li", { children: "Produced and shipped by our manufacturing partner." })
                ] })
              ] }),
              /* @__PURE__ */ w("details", { children: [
                /* @__PURE__ */ d("summary", { children: "Shipping & returns" }),
                /* @__PURE__ */ d("p", { children: "Shipping is calculated at checkout. Orders may ship from outside Canada, and delivery times shown at checkout are estimates." }),
                /* @__PURE__ */ w("p", { children: [
                  "If an item arrives faulty, damaged or wrong, email ",
                  /* @__PURE__ */ d("a", { href: "mailto:support@wonof1.com", children: "support@wonof1.com" }),
                  " within 14 days of delivery and we\u2019ll send a replacement or a refund. We don\u2019t accept change-of-mind returns, including the wrong size, so please check the size guide first."
                ] }),
                /* @__PURE__ */ d("p", { children: /* @__PURE__ */ d(P, { href: "/pages/terms", children: "Full terms" }) })
              ] })
            ] })
          ] })
        ] }),
        F.length > 0 && /* @__PURE__ */ w("section", { className: "related-products", "aria-labelledby": "related-title", children: [
          /* @__PURE__ */ d("h2", { id: "related-title", children: "You may also like" }),
          /* @__PURE__ */ d("div", { className: "products", children: F.map((Me) => J(Me, B)) })
        ] })
      ] });
    }
    let lt;
    if (Zs(u)) lt = je({ dept: u, category: o[1] });
    else if (u === "product") {
      let S = me.find((B) => B.id === o[2]);
      S && (lt = Ia({ p: S, dept: o[1] }));
    } else u === "home" && (lt = _());
    return /* @__PURE__ */ w(he.Fragment, { children: [
      /* @__PURE__ */ d("a", { className: "skip", href: "#main", children: "Skip to content" }),
      u !== "home" && /* @__PURE__ */ d("div", { className: "strip" }),
      /* @__PURE__ */ w("div", { ref: p, onClickCapture: l, className: `site-navigation${u === "home" ? " home-navigation" : ""}${x ? " is-scrolled" : ""}`, onPointerLeave: () => {
        window.innerWidth > 650 && c(null);
      }, children: [
        /* @__PURE__ */ d(kh, {}),
        /* @__PURE__ */ w("header", { className: "header", children: [
          /* @__PURE__ */ d("svg", { width: "0", height: "0", "aria-hidden": "true", style: { position: "absolute" }, children: /* @__PURE__ */ d("defs", { children: /* @__PURE__ */ w("filter", { id: "header-white-mark", colorInterpolationFilters: "sRGB", children: [
            /* @__PURE__ */ d("feColorMatrix", { type: "matrix", values: "0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.2126 -0.7152 -0.0722 0 1" }),
            /* @__PURE__ */ d("feComposite", { in2: "SourceGraphic", operator: "in" })
          ] }) }) }),
          /* @__PURE__ */ d("button", { className: "menu-button", "aria-expanded": L === "all", "aria-haspopup": "dialog", onClick: (S) => {
            g.current = S.currentTarget, c(L ? null : "all");
          }, children: "Menu" }),
          /* @__PURE__ */ d("nav", { className: "main-nav", "aria-label": "Shop", children: nu.filter((S) => S !== "unisex").map((S) => /* @__PURE__ */ d(P, { href: `/${S}`, "aria-expanded": L === S, "aria-controls": "menu", onPointerEnter: (B) => {
            B.pointerType === "mouse" && (g.current = B.currentTarget, c(S));
          }, onFocus: (B) => {
            !y.current && window.innerWidth > 650 && (g.current = B.currentTarget, c(S));
          }, onKeyDown: (B) => {
            B.key === "ArrowDown" && (B.preventDefault(), g.current = B.currentTarget, c(S), requestAnimationFrame(() => n.current?.querySelector("a")?.focus()));
          }, onClick: () => c(null), children: va(S) }, S)) }),
          /* @__PURE__ */ d(P, { className: "brand", href: "/#top", "aria-label": "WON OF ONE home", onPointerEnter: () => c(null), onClick: (S) => {
            S.defaultPrevented || S.metaKey || S.ctrlKey || S.shiftKey || S.altKey || (c(null), u === "home" ? (S.preventDefault(), window.scrollTo({ top: 0, behavior: Rt() })) : (S.preventDefault(), Sh(() => t.push("/#top", { scroll: !1 }))));
          }, children: /* @__PURE__ */ d(yu, { src: u1.logo, alt: "WON OF ONE", eager: !0 }) }),
          /* @__PURE__ */ w("nav", { className: "edition-nav", onPointerEnter: () => c(null), children: [
            /* @__PURE__ */ d(P, { href: "/unisex", children: "Unisex" }),
            /* @__PURE__ */ d(jh, {})
          ] })
        ] }),
        /* @__PURE__ */ d("div", { ref: n, id: "menu", className: "menu", hidden: !L || L === "all", onClick: () => c(null), children: (L === "all" ? nu : L ? [L] : []).map((S) => /* @__PURE__ */ w("nav", { "aria-label": `${va(S)} categories`, children: [
          L === "all" && /* @__PURE__ */ d("strong", { children: /* @__PURE__ */ d(P, { href: `/${S}`, children: va(S) }) }),
          /* @__PURE__ */ w(P, { href: `/${S}`, children: [
            "Shop all ",
            S
          ] }),
          Js(S).map((B) => /* @__PURE__ */ d(P, { href: sl(S, B), children: B }, B))
        ] }, S)) }),
        /* @__PURE__ */ d(Ah, { open: L === "all", close: m, groups: nu.map((S) => ({ label: va(S), href: `/${S}`, links: Js(S).map((B) => ({ label: B, href: sl(S, B) })) })) })
      ] }),
      /* @__PURE__ */ d("main", { id: "main", ref: v, tabIndex: -1, onClickCapture: l, children: lt }),
      /* @__PURE__ */ d(Gh, {}),
      u === "home" && /* @__PURE__ */ d(Ph, {}),
      /* @__PURE__ */ w("footer", { className: "live-footer", children: [
        /* @__PURE__ */ d("span", { children: "WO1 \xB7 WON OF ONE" }),
        /* @__PURE__ */ w("nav", { "aria-label": "Legal", children: [
          /* @__PURE__ */ d("a", { href: "/pages/privacy", children: "Privacy" }),
          /* @__PURE__ */ d("a", { href: "/pages/terms", children: "Terms" })
        ] }),
        /* @__PURE__ */ w("span", { children: [
          "\xA9 ",
          (/* @__PURE__ */ new Date()).getFullYear()
        ] })
      ] })
    ] });
  }

  // shopify/runtime/client.tsx
  var pn = document.getElementById("wo1-storefront");
  function NL() {
    let [e, a] = (0, Ht.useState)(pn?.dataset.path || "/"), [t, l] = (0, Ht.useState)({ path: "", options: [] }), o = (0, Ht.useMemo)(() => ({ push(u, s) {
      let f = new URL(Qr(u), location.origin);
      history.pushState(null, "", f);
      let i = Jr(f);
      a(i), s?.scroll !== !1 && window.scrollTo({ top: 0, behavior: "instant" }), f.hash && requestAnimationFrame(() => document.getElementById(f.hash.slice(1))?.scrollIntoView());
    } }), []);
    return (0, Ht.useEffect)(() => {
      let u = () => a(Jr(new URL(location.href)));
      return u(), window.addEventListener("popstate", u), () => window.removeEventListener("popstate", u);
    }, []), (0, Ht.useEffect)(() => {
      let u = me.find((f) => f.id === e.split("/")[3]);
      if (document.title = u ? `${u.name} | WON OF ONE` : `${e === "/" ? "WON OF ONE" : e.split("/")[1].replace(/^./, (f) => f.toUpperCase()) + " | WON OF ONE"}`, !u) return;
      let s = new AbortController();
      return fetch(`/products/${encodeURIComponent(u.id)}.js`, { signal: s.signal, headers: { Accept: "application/json" } }).then(async (f) => {
        if (!f.ok) return [];
        let i = await f.json(), r = i.options.map((c) => typeof c == "string" ? c : c.name), h = r.findIndex((c) => /^(color|colour)$/i.test(c)), L = r.findIndex((c) => /^size$/i.test(c));
        return h < 0 || L < 0 || window.Shopify?.currency?.active !== "CAD" ? [] : i.variants.filter((c) => c.available && c.price === u.price).map((c) => ({ colour: c.options[h], size: c.options[L], href: `/cart/${c.id}:1`, variantId: c.id }));
      }).then((f) => l({ path: e, options: f })).catch((f) => {
        f.name !== "AbortError" && l({ path: e, options: [] });
      }), () => s.abort();
    }, [e]), /* @__PURE__ */ d(gh, { path: e, router: o, children: /* @__PURE__ */ d(Jh, { children: /* @__PURE__ */ d(cn, { buyOptions: t.path === e ? t.options : [] }) }) });
  }
  pn && (0, d1.hydrateRoot)(pn, /* @__PURE__ */ d(NL, {}));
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
