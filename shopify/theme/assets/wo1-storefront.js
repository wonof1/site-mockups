"use strict";
(() => {
  var I1 = Object.create;
  var wn = Object.defineProperty;
  var k1 = Object.getOwnPropertyDescriptor;
  var A1 = Object.getOwnPropertyNames;
  var M1 = Object.getPrototypeOf, T1 = Object.prototype.hasOwnProperty;
  var Ma = (e, a) => () => {
    try {
      return a || e((a = { exports: {} }).exports, a), a.exports;
    } catch (t) {
      throw a = 0, t;
    }
  };
  var D1 = (e, a, t, l) => {
    if (a && typeof a == "object" || typeof a == "function")
      for (let o of A1(a))
        !T1.call(e, o) && o !== t && wn(e, o, { get: () => a[o], enumerable: !(l = k1(a, o)) || l.enumerable });
    return e;
  };
  var re = (e, a, t) => (t = e != null ? I1(M1(e)) : {}, D1(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    a || !e || !e.__esModule ? wn(t, "default", { value: e, enumerable: !0 }) : t,
    e
  ));

  // node_modules/react/cjs/react.production.js
  var Dn = Ma((U) => {
    "use strict";
    var mf = /* @__PURE__ */ Symbol.for("react.transitional.element"), B1 = /* @__PURE__ */ Symbol.for("react.portal"), R1 = /* @__PURE__ */ Symbol.for("react.fragment"), E1 = /* @__PURE__ */ Symbol.for("react.strict_mode"), O1 = /* @__PURE__ */ Symbol.for("react.profiler"), H1 = /* @__PURE__ */ Symbol.for("react.consumer"), U1 = /* @__PURE__ */ Symbol.for("react.context"), z1 = /* @__PURE__ */ Symbol.for("react.forward_ref"), q1 = /* @__PURE__ */ Symbol.for("react.suspense"), N1 = /* @__PURE__ */ Symbol.for("react.memo"), vn = /* @__PURE__ */ Symbol.for("react.lazy"), P1 = /* @__PURE__ */ Symbol.for("react.activity"), bn = Symbol.iterator;
    function F1(e) {
      return e === null || typeof e != "object" ? null : (e = bn && e[bn] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var In = {
      isMounted: function() {
        return !1;
      },
      enqueueForceUpdate: function() {
      },
      enqueueReplaceState: function() {
      },
      enqueueSetState: function() {
      }
    }, kn = Object.assign, An = {};
    function cl(e, a, t) {
      this.props = e, this.context = a, this.refs = An, this.updater = t || In;
    }
    cl.prototype.isReactComponent = {};
    cl.prototype.setState = function(e, a) {
      if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, e, a, "setState");
    };
    cl.prototype.forceUpdate = function(e) {
      this.updater.enqueueForceUpdate(this, e, "forceUpdate");
    };
    function Mn() {
    }
    Mn.prototype = cl.prototype;
    function hf(e, a, t) {
      this.props = e, this.context = a, this.refs = An, this.updater = t || In;
    }
    var gf = hf.prototype = new Mn();
    gf.constructor = hf;
    kn(gf, cl.prototype);
    gf.isPureReactComponent = !0;
    var xn = Array.isArray;
    function pf() {
    }
    var ae = { H: null, A: null, T: null, S: null }, Tn = Object.prototype.hasOwnProperty;
    function Lf(e, a, t) {
      var l = t.ref;
      return {
        $$typeof: mf,
        type: e,
        key: a,
        ref: l !== void 0 ? l : null,
        props: t
      };
    }
    function G1(e, a) {
      return Lf(e.type, a, e.props);
    }
    function yf(e) {
      return typeof e == "object" && e !== null && e.$$typeof === mf;
    }
    function _1(e) {
      var a = { "=": "=0", ":": "=2" };
      return "$" + e.replace(/[=:]/g, function(t) {
        return a[t];
      });
    }
    var Sn = /\/+/g;
    function cf(e, a) {
      return typeof e == "object" && e !== null && e.key != null ? _1("" + e.key) : a.toString(36);
    }
    function X1(e) {
      switch (e.status) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw e.reason;
        default:
          switch (typeof e.status == "string" ? e.then(pf, pf) : (e.status = "pending", e.then(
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
    function dl(e, a, t, l, o) {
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
              case mf:
              case B1:
                s = !0;
                break;
              case vn:
                return s = e._init, dl(
                  s(e._payload),
                  a,
                  t,
                  l,
                  o
                );
            }
        }
      if (s)
        return o = o(e), s = l === "" ? "." + cf(e, 0) : l, xn(o) ? (t = "", s != null && (t = s.replace(Sn, "$&/") + "/"), dl(o, a, t, "", function(n) {
          return n;
        })) : o != null && (yf(o) && (o = G1(
          o,
          t + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(
            Sn,
            "$&/"
          ) + "/") + s
        )), a.push(o)), 1;
      s = 0;
      var f = l === "" ? "." : l + ":";
      if (xn(e))
        for (var i = 0; i < e.length; i++)
          l = e[i], u = f + cf(l, i), s += dl(
            l,
            a,
            t,
            u,
            o
          );
      else if (i = F1(e), typeof i == "function")
        for (e = i.call(e), i = 0; !(l = e.next()).done; )
          l = l.value, u = f + cf(l, i++), s += dl(
            l,
            a,
            t,
            u,
            o
          );
      else if (u === "object") {
        if (typeof e.then == "function")
          return dl(
            X1(e),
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
    function Cu(e, a, t) {
      if (e == null) return e;
      var l = [], o = 0;
      return dl(e, l, "", "", function(u) {
        return a.call(t, u, o++);
      }), l;
    }
    function V1(e) {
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
    var Cn = typeof reportError == "function" ? reportError : function(e) {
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
    }, W1 = {
      map: Cu,
      forEach: function(e, a, t) {
        Cu(
          e,
          function() {
            a.apply(this, arguments);
          },
          t
        );
      },
      count: function(e) {
        var a = 0;
        return Cu(e, function() {
          a++;
        }), a;
      },
      toArray: function(e) {
        return Cu(e, function(a) {
          return a;
        }) || [];
      },
      only: function(e) {
        if (!yf(e))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return e;
      }
    };
    U.Activity = P1;
    U.Children = W1;
    U.Component = cl;
    U.Fragment = R1;
    U.Profiler = O1;
    U.PureComponent = hf;
    U.StrictMode = E1;
    U.Suspense = q1;
    U.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ae;
    U.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function(e) {
        return ae.H.useMemoCache(e);
      }
    };
    U.cache = function(e) {
      return function() {
        return e.apply(null, arguments);
      };
    };
    U.cacheSignal = function() {
      return null;
    };
    U.cloneElement = function(e, a, t) {
      if (e == null)
        throw Error(
          "The argument must be a React element, but you passed " + e + "."
        );
      var l = kn({}, e.props), o = e.key;
      if (a != null)
        for (u in a.key !== void 0 && (o = "" + a.key), a)
          !Tn.call(a, u) || u === "key" || u === "__self" || u === "__source" || u === "ref" && a.ref === void 0 || (l[u] = a[u]);
      var u = arguments.length - 2;
      if (u === 1) l.children = t;
      else if (1 < u) {
        for (var s = Array(u), f = 0; f < u; f++)
          s[f] = arguments[f + 2];
        l.children = s;
      }
      return Lf(e.type, o, l);
    };
    U.createContext = function(e) {
      return e = {
        $$typeof: U1,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null
      }, e.Provider = e, e.Consumer = {
        $$typeof: H1,
        _context: e
      }, e;
    };
    U.createElement = function(e, a, t) {
      var l, o = {}, u = null;
      if (a != null)
        for (l in a.key !== void 0 && (u = "" + a.key), a)
          Tn.call(a, l) && l !== "key" && l !== "__self" && l !== "__source" && (o[l] = a[l]);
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
      return Lf(e, u, o);
    };
    U.createRef = function() {
      return { current: null };
    };
    U.forwardRef = function(e) {
      return { $$typeof: z1, render: e };
    };
    U.isValidElement = yf;
    U.lazy = function(e) {
      return {
        $$typeof: vn,
        _payload: { _status: -1, _result: e },
        _init: V1
      };
    };
    U.memo = function(e, a) {
      return {
        $$typeof: N1,
        type: e,
        compare: a === void 0 ? null : a
      };
    };
    U.startTransition = function(e) {
      var a = ae.T, t = {};
      ae.T = t;
      try {
        var l = e(), o = ae.S;
        o !== null && o(t, l), typeof l == "object" && l !== null && typeof l.then == "function" && l.then(pf, Cn);
      } catch (u) {
        Cn(u);
      } finally {
        a !== null && t.types !== null && (a.types = t.types), ae.T = a;
      }
    };
    U.unstable_useCacheRefresh = function() {
      return ae.H.useCacheRefresh();
    };
    U.use = function(e) {
      return ae.H.use(e);
    };
    U.useActionState = function(e, a, t) {
      return ae.H.useActionState(e, a, t);
    };
    U.useCallback = function(e, a) {
      return ae.H.useCallback(e, a);
    };
    U.useContext = function(e) {
      return ae.H.useContext(e);
    };
    U.useDebugValue = function() {
    };
    U.useDeferredValue = function(e, a) {
      return ae.H.useDeferredValue(e, a);
    };
    U.useEffect = function(e, a) {
      return ae.H.useEffect(e, a);
    };
    U.useEffectEvent = function(e) {
      return ae.H.useEffectEvent(e);
    };
    U.useId = function() {
      return ae.H.useId();
    };
    U.useImperativeHandle = function(e, a, t) {
      return ae.H.useImperativeHandle(e, a, t);
    };
    U.useInsertionEffect = function(e, a) {
      return ae.H.useInsertionEffect(e, a);
    };
    U.useLayoutEffect = function(e, a) {
      return ae.H.useLayoutEffect(e, a);
    };
    U.useMemo = function(e, a) {
      return ae.H.useMemo(e, a);
    };
    U.useOptimistic = function(e, a) {
      return ae.H.useOptimistic(e, a);
    };
    U.useReducer = function(e, a, t) {
      return ae.H.useReducer(e, a, t);
    };
    U.useRef = function(e) {
      return ae.H.useRef(e);
    };
    U.useState = function(e) {
      return ae.H.useState(e);
    };
    U.useSyncExternalStore = function(e, a, t) {
      return ae.H.useSyncExternalStore(
        e,
        a,
        t
      );
    };
    U.useTransition = function() {
      return ae.H.useTransition();
    };
    U.version = "19.2.8";
  });

  // node_modules/react/index.js
  var ie = Ma((uy, Bn) => {
    "use strict";
    Bn.exports = Dn();
  });

  // node_modules/scheduler/cjs/scheduler.production.js
  var Fn = Ma((se) => {
    "use strict";
    function Sf(e, a) {
      var t = e.length;
      e.push(a);
      e: for (; 0 < t; ) {
        var l = t - 1 >>> 1, o = e[l];
        if (0 < vu(o, a))
          e[l] = a, e[t] = o, t = l;
        else break e;
      }
    }
    function Ta(e) {
      return e.length === 0 ? null : e[0];
    }
    function ku(e) {
      if (e.length === 0) return null;
      var a = e[0], t = e.pop();
      if (t !== a) {
        e[0] = t;
        e: for (var l = 0, o = e.length, u = o >>> 1; l < u; ) {
          var s = 2 * (l + 1) - 1, f = e[s], i = s + 1, n = e[i];
          if (0 > vu(f, t))
            i < o && 0 > vu(n, f) ? (e[l] = n, e[i] = t, l = i) : (e[l] = f, e[s] = t, l = s);
          else if (i < o && 0 > vu(n, t))
            e[l] = n, e[i] = t, l = i;
          else break e;
        }
      }
      return a;
    }
    function vu(e, a) {
      var t = e.sortIndex - a.sortIndex;
      return t !== 0 ? t : e.id - a.id;
    }
    se.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function" ? (Rn = performance, se.unstable_now = function() {
      return Rn.now();
    }) : (wf = Date, En = wf.now(), se.unstable_now = function() {
      return wf.now() - En;
    });
    var Rn, wf, En, qa = [], ft = [], Y1 = 1, na = null, qe = 3, Cf = !1, co = !1, po = !1, vf = !1, Un = typeof setTimeout == "function" ? setTimeout : null, zn = typeof clearTimeout == "function" ? clearTimeout : null, On = typeof setImmediate < "u" ? setImmediate : null;
    function Iu(e) {
      for (var a = Ta(ft); a !== null; ) {
        if (a.callback === null) ku(ft);
        else if (a.startTime <= e)
          ku(ft), a.sortIndex = a.expirationTime, Sf(qa, a);
        else break;
        a = Ta(ft);
      }
    }
    function If(e) {
      if (po = !1, Iu(e), !co)
        if (Ta(qa) !== null)
          co = !0, ml || (ml = !0, pl());
        else {
          var a = Ta(ft);
          a !== null && kf(If, a.startTime - e);
        }
    }
    var ml = !1, mo = -1, qn = 5, Nn = -1;
    function Pn() {
      return vf ? !0 : !(se.unstable_now() - Nn < qn);
    }
    function bf() {
      if (vf = !1, ml) {
        var e = se.unstable_now();
        Nn = e;
        var a = !0;
        try {
          e: {
            co = !1, po && (po = !1, zn(mo), mo = -1), Cf = !0;
            var t = qe;
            try {
              a: {
                for (Iu(e), na = Ta(qa); na !== null && !(na.expirationTime > e && Pn()); ) {
                  var l = na.callback;
                  if (typeof l == "function") {
                    na.callback = null, qe = na.priorityLevel;
                    var o = l(
                      na.expirationTime <= e
                    );
                    if (e = se.unstable_now(), typeof o == "function") {
                      na.callback = o, Iu(e), a = !0;
                      break a;
                    }
                    na === Ta(qa) && ku(qa), Iu(e);
                  } else ku(qa);
                  na = Ta(qa);
                }
                if (na !== null) a = !0;
                else {
                  var u = Ta(ft);
                  u !== null && kf(
                    If,
                    u.startTime - e
                  ), a = !1;
                }
              }
              break e;
            } finally {
              na = null, qe = t, Cf = !1;
            }
            a = void 0;
          }
        } finally {
          a ? pl() : ml = !1;
        }
      }
    }
    var pl;
    typeof On == "function" ? pl = function() {
      On(bf);
    } : typeof MessageChannel < "u" ? (xf = new MessageChannel(), Hn = xf.port2, xf.port1.onmessage = bf, pl = function() {
      Hn.postMessage(null);
    }) : pl = function() {
      Un(bf, 0);
    };
    var xf, Hn;
    function kf(e, a) {
      mo = Un(function() {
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
      ) : qn = 0 < e ? Math.floor(1e3 / e) : 5;
    };
    se.unstable_getCurrentPriorityLevel = function() {
      return qe;
    };
    se.unstable_next = function(e) {
      switch (qe) {
        case 1:
        case 2:
        case 3:
          var a = 3;
          break;
        default:
          a = qe;
      }
      var t = qe;
      qe = a;
      try {
        return e();
      } finally {
        qe = t;
      }
    };
    se.unstable_requestPaint = function() {
      vf = !0;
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
      var t = qe;
      qe = e;
      try {
        return a();
      } finally {
        qe = t;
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
        id: Y1++,
        callback: a,
        priorityLevel: e,
        startTime: t,
        expirationTime: o,
        sortIndex: -1
      }, t > l ? (e.sortIndex = t, Sf(ft, e), Ta(qa) === null && e === Ta(ft) && (po ? (zn(mo), mo = -1) : po = !0, kf(If, t - l))) : (e.sortIndex = o, Sf(qa, e), co || Cf || (co = !0, ml || (ml = !0, pl()))), e;
    };
    se.unstable_shouldYield = Pn;
    se.unstable_wrapCallback = function(e) {
      var a = qe;
      return function() {
        var t = qe;
        qe = a;
        try {
          return e.apply(this, arguments);
        } finally {
          qe = t;
        }
      };
    };
  });

  // node_modules/scheduler/index.js
  var _n = Ma((fy, Gn) => {
    "use strict";
    Gn.exports = Fn();
  });

  // node_modules/react-dom/cjs/react-dom.production.js
  var Vn = Ma((Fe) => {
    "use strict";
    var K1 = ie();
    function Xn(e) {
      var a = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++)
          a += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function it() {
    }
    var Pe = {
      d: {
        f: it,
        r: function() {
          throw Error(Xn(522));
        },
        D: it,
        C: it,
        L: it,
        m: it,
        X: it,
        S: it,
        M: it
      },
      p: 0,
      findDOMNode: null
    }, j1 = /* @__PURE__ */ Symbol.for("react.portal");
    function Z1(e, a, t) {
      var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: j1,
        key: l == null ? null : "" + l,
        children: e,
        containerInfo: a,
        implementation: t
      };
    }
    var ho = K1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function Au(e, a) {
      if (e === "font") return "";
      if (typeof a == "string")
        return a === "use-credentials" ? a : "";
    }
    Fe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Pe;
    Fe.createPortal = function(e, a) {
      var t = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!a || a.nodeType !== 1 && a.nodeType !== 9 && a.nodeType !== 11)
        throw Error(Xn(299));
      return Z1(e, a, null, t);
    };
    Fe.flushSync = function(e) {
      var a = ho.T, t = Pe.p;
      try {
        if (ho.T = null, Pe.p = 2, e) return e();
      } finally {
        ho.T = a, Pe.p = t, Pe.d.f();
      }
    };
    Fe.preconnect = function(e, a) {
      typeof e == "string" && (a ? (a = a.crossOrigin, a = typeof a == "string" ? a === "use-credentials" ? a : "" : void 0) : a = null, Pe.d.C(e, a));
    };
    Fe.prefetchDNS = function(e) {
      typeof e == "string" && Pe.d.D(e);
    };
    Fe.preinit = function(e, a) {
      if (typeof e == "string" && a && typeof a.as == "string") {
        var t = a.as, l = Au(t, a.crossOrigin), o = typeof a.integrity == "string" ? a.integrity : void 0, u = typeof a.fetchPriority == "string" ? a.fetchPriority : void 0;
        t === "style" ? Pe.d.S(
          e,
          typeof a.precedence == "string" ? a.precedence : void 0,
          {
            crossOrigin: l,
            integrity: o,
            fetchPriority: u
          }
        ) : t === "script" && Pe.d.X(e, {
          crossOrigin: l,
          integrity: o,
          fetchPriority: u,
          nonce: typeof a.nonce == "string" ? a.nonce : void 0
        });
      }
    };
    Fe.preinitModule = function(e, a) {
      if (typeof e == "string")
        if (typeof a == "object" && a !== null) {
          if (a.as == null || a.as === "script") {
            var t = Au(
              a.as,
              a.crossOrigin
            );
            Pe.d.M(e, {
              crossOrigin: t,
              integrity: typeof a.integrity == "string" ? a.integrity : void 0,
              nonce: typeof a.nonce == "string" ? a.nonce : void 0
            });
          }
        } else a == null && Pe.d.M(e);
    };
    Fe.preload = function(e, a) {
      if (typeof e == "string" && typeof a == "object" && a !== null && typeof a.as == "string") {
        var t = a.as, l = Au(t, a.crossOrigin);
        Pe.d.L(e, t, {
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
    Fe.preloadModule = function(e, a) {
      if (typeof e == "string")
        if (a) {
          var t = Au(a.as, a.crossOrigin);
          Pe.d.m(e, {
            as: typeof a.as == "string" && a.as !== "script" ? a.as : void 0,
            crossOrigin: t,
            integrity: typeof a.integrity == "string" ? a.integrity : void 0
          });
        } else Pe.d.m(e);
    };
    Fe.requestFormReset = function(e) {
      Pe.d.r(e);
    };
    Fe.unstable_batchedUpdates = function(e, a) {
      return e(a);
    };
    Fe.useFormState = function(e, a, t) {
      return ho.H.useFormState(e, a, t);
    };
    Fe.useFormStatus = function() {
      return ho.H.useHostTransitionStatus();
    };
    Fe.version = "19.2.8";
  });

  // node_modules/react-dom/index.js
  var Kn = Ma((ry, Yn) => {
    "use strict";
    function Wn() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Wn);
        } catch (e) {
          console.error(e);
        }
    }
    Wn(), Yn.exports = Vn();
  });

  // node_modules/react-dom/cjs/react-dom-client.production.js
  var sh = Ma((Js) => {
    "use strict";
    var xe = _n(), bc = ie(), Q1 = Kn();
    function I(e) {
      var a = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++)
          a += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function xc(e) {
      return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
    }
    function au(e) {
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
    function Sc(e) {
      if (e.tag === 13) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function Cc(e) {
      if (e.tag === 31) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function jn(e) {
      if (au(e) !== e)
        throw Error(I(188));
    }
    function J1(e) {
      var a = e.alternate;
      if (!a) {
        if (a = au(e), a === null) throw Error(I(188));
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
            if (u === t) return jn(o), e;
            if (u === l) return jn(o), a;
            u = u.sibling;
          }
          throw Error(I(188));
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
            if (!s) throw Error(I(189));
          }
        }
        if (t.alternate !== l) throw Error(I(190));
      }
      if (t.tag !== 3) throw Error(I(188));
      return t.stateNode.current === t ? e : a;
    }
    function vc(e) {
      var a = e.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return e;
      for (e = e.child; e !== null; ) {
        if (a = vc(e), a !== null) return a;
        e = e.sibling;
      }
      return null;
    }
    var oe = Object.assign, $1 = /* @__PURE__ */ Symbol.for("react.element"), Mu = /* @__PURE__ */ Symbol.for("react.transitional.element"), Co = /* @__PURE__ */ Symbol.for("react.portal"), bl = /* @__PURE__ */ Symbol.for("react.fragment"), Ic = /* @__PURE__ */ Symbol.for("react.strict_mode"), si = /* @__PURE__ */ Symbol.for("react.profiler"), kc = /* @__PURE__ */ Symbol.for("react.consumer"), Wa = /* @__PURE__ */ Symbol.for("react.context"), ar = /* @__PURE__ */ Symbol.for("react.forward_ref"), fi = /* @__PURE__ */ Symbol.for("react.suspense"), ii = /* @__PURE__ */ Symbol.for("react.suspense_list"), tr = /* @__PURE__ */ Symbol.for("react.memo"), rt = /* @__PURE__ */ Symbol.for("react.lazy"), ri = /* @__PURE__ */ Symbol.for("react.activity"), e0 = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), Zn = Symbol.iterator;
    function go(e) {
      return e === null || typeof e != "object" ? null : (e = Zn && e[Zn] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var a0 = /* @__PURE__ */ Symbol.for("react.client.reference");
    function ni(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === a0 ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case bl:
          return "Fragment";
        case si:
          return "Profiler";
        case Ic:
          return "StrictMode";
        case fi:
          return "Suspense";
        case ii:
          return "SuspenseList";
        case ri:
          return "Activity";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case Co:
            return "Portal";
          case Wa:
            return e.displayName || "Context";
          case kc:
            return (e._context.displayName || "Context") + ".Consumer";
          case ar:
            var a = e.render;
            return e = e.displayName, e || (e = a.displayName || a.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case tr:
            return a = e.displayName || null, a !== null ? a : ni(e.type) || "Memo";
          case rt:
            a = e._payload, e = e._init;
            try {
              return ni(e(a));
            } catch {
            }
        }
      return null;
    }
    var vo = Array.isArray, O = bc.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, W = Q1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Vt = {
      pending: !1,
      data: null,
      method: null,
      action: null
    }, di = [], xl = -1;
    function Oa(e) {
      return { current: e };
    }
    function Ie(e) {
      0 > xl || (e.current = di[xl], di[xl] = null, xl--);
    }
    function $(e, a) {
      xl++, di[xl] = e.current, e.current = a;
    }
    var Ea = Oa(null), Fo = Oa(null), bt = Oa(null), fs = Oa(null);
    function is(e, a) {
      switch ($(bt, a), $(Fo, e), $(Ea, null), a.nodeType) {
        case 9:
        case 11:
          e = (e = a.documentElement) && (e = e.namespaceURI) ? lc(e) : 0;
          break;
        default:
          if (e = a.tagName, a = a.namespaceURI)
            a = lc(a), e = Wm(a, e);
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
      Ie(Ea), $(Ea, e);
    }
    function Nl() {
      Ie(Ea), Ie(Fo), Ie(bt);
    }
    function ci(e) {
      e.memoizedState !== null && $(fs, e);
      var a = Ea.current, t = Wm(a, e.type);
      a !== t && ($(Fo, e), $(Ea, t));
    }
    function rs(e) {
      Fo.current === e && (Ie(Ea), Ie(Fo)), fs.current === e && (Ie(fs), Jo._currentValue = Vt);
    }
    var Af, Qn;
    function Ft(e) {
      if (Af === void 0)
        try {
          throw Error();
        } catch (t) {
          var a = t.stack.trim().match(/\n( *(at )?)/);
          Af = a && a[1] || "", Qn = -1 < t.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < t.stack.indexOf("@") ? "@unknown:0:0" : "";
        }
      return `
` + Af + e + Qn;
    }
    var Mf = !1;
    function Tf(e, a) {
      if (!e || Mf) return "";
      Mf = !0;
      var t = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var l = {
          DetermineComponentFrameRoot: function() {
            try {
              if (a) {
                var g = function() {
                  throw Error();
                };
                if (Object.defineProperty(g.prototype, "props", {
                  set: function() {
                    throw Error();
                  }
                }), typeof Reflect == "object" && Reflect.construct) {
                  try {
                    Reflect.construct(g, []);
                  } catch (m) {
                    var d = m;
                  }
                  Reflect.construct(e, [], g);
                } else {
                  try {
                    g.call();
                  } catch (m) {
                    d = m;
                  }
                  e.call(g.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (m) {
                  d = m;
                }
                (g = e()) && typeof g.catch == "function" && g.catch(function() {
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
`), n = f.split(`
`);
          for (o = l = 0; l < i.length && !i[l].includes("DetermineComponentFrameRoot"); )
            l++;
          for (; o < n.length && !n[o].includes(
            "DetermineComponentFrameRoot"
          ); )
            o++;
          if (l === i.length || o === n.length)
            for (l = i.length - 1, o = n.length - 1; 1 <= l && 0 <= o && i[l] !== n[o]; )
              o--;
          for (; 1 <= l && 0 <= o; l--, o--)
            if (i[l] !== n[o]) {
              if (l !== 1 || o !== 1)
                do
                  if (l--, o--, 0 > o || i[l] !== n[o]) {
                    var y = `
` + i[l].replace(" at new ", " at ");
                    return e.displayName && y.includes("<anonymous>") && (y = y.replace("<anonymous>", e.displayName)), y;
                  }
                while (1 <= l && 0 <= o);
              break;
            }
        }
      } finally {
        Mf = !1, Error.prepareStackTrace = t;
      }
      return (t = e ? e.displayName || e.name : "") ? Ft(t) : "";
    }
    function t0(e, a) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return Ft(e.type);
        case 16:
          return Ft("Lazy");
        case 13:
          return e.child !== a && a !== null ? Ft("Suspense Fallback") : Ft("Suspense");
        case 19:
          return Ft("SuspenseList");
        case 0:
        case 15:
          return Tf(e.type, !1);
        case 11:
          return Tf(e.type.render, !1);
        case 1:
          return Tf(e.type, !0);
        case 31:
          return Ft("Activity");
        default:
          return "";
      }
    }
    function Jn(e) {
      try {
        var a = "", t = null;
        do
          a += t0(e, t), t = e, e = e.return;
        while (e);
        return a;
      } catch (l) {
        return `
Error generating stack: ` + l.message + `
` + l.stack;
      }
    }
    var pi = Object.prototype.hasOwnProperty, lr = xe.unstable_scheduleCallback, Df = xe.unstable_cancelCallback, l0 = xe.unstable_shouldYield, o0 = xe.unstable_requestPaint, la = xe.unstable_now, u0 = xe.unstable_getCurrentPriorityLevel, Ac = xe.unstable_ImmediatePriority, Mc = xe.unstable_UserBlockingPriority, ns = xe.unstable_NormalPriority, s0 = xe.unstable_LowPriority, Tc = xe.unstable_IdlePriority, f0 = xe.log, i0 = xe.unstable_setDisableYieldValue, tu = null, oa = null;
    function ht(e) {
      if (typeof f0 == "function" && i0(e), oa && typeof oa.setStrictMode == "function")
        try {
          oa.setStrictMode(tu, e);
        } catch {
        }
    }
    var ua = Math.clz32 ? Math.clz32 : d0, r0 = Math.log, n0 = Math.LN2;
    function d0(e) {
      return e >>>= 0, e === 0 ? 32 : 31 - (r0(e) / n0 | 0) | 0;
    }
    var Tu = 256, Du = 262144, Bu = 4194304;
    function Gt(e) {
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
    function Us(e, a, t) {
      var l = e.pendingLanes;
      if (l === 0) return 0;
      var o = 0, u = e.suspendedLanes, s = e.pingedLanes;
      e = e.warmLanes;
      var f = l & 134217727;
      return f !== 0 ? (l = f & ~u, l !== 0 ? o = Gt(l) : (s &= f, s !== 0 ? o = Gt(s) : t || (t = f & ~e, t !== 0 && (o = Gt(t))))) : (f = l & ~u, f !== 0 ? o = Gt(f) : s !== 0 ? o = Gt(s) : t || (t = l & ~e, t !== 0 && (o = Gt(t)))), o === 0 ? 0 : a !== 0 && a !== o && (a & u) === 0 && (u = o & -o, t = a & -a, u >= t || u === 32 && (t & 4194048) !== 0) ? a : o;
    }
    function lu(e, a) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & a) === 0;
    }
    function c0(e, a) {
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
    function Dc() {
      var e = Bu;
      return Bu <<= 1, (Bu & 62914560) === 0 && (Bu = 4194304), e;
    }
    function Bf(e) {
      for (var a = [], t = 0; 31 > t; t++) a.push(e);
      return a;
    }
    function ou(e, a) {
      e.pendingLanes |= a, a !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
    }
    function p0(e, a, t, l, o, u) {
      var s = e.pendingLanes;
      e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= t, e.entangledLanes &= t, e.errorRecoveryDisabledLanes &= t, e.shellSuspendCounter = 0;
      var f = e.entanglements, i = e.expirationTimes, n = e.hiddenUpdates;
      for (t = s & ~t; 0 < t; ) {
        var y = 31 - ua(t), g = 1 << y;
        f[y] = 0, i[y] = -1;
        var d = n[y];
        if (d !== null)
          for (n[y] = null, y = 0; y < d.length; y++) {
            var m = d[y];
            m !== null && (m.lane &= -536870913);
          }
        t &= ~g;
      }
      l !== 0 && Bc(e, l, 0), u !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(s & ~a));
    }
    function Bc(e, a, t) {
      e.pendingLanes |= a, e.suspendedLanes &= ~a;
      var l = 31 - ua(a);
      e.entangledLanes |= a, e.entanglements[l] = e.entanglements[l] | 1073741824 | t & 261930;
    }
    function Rc(e, a) {
      var t = e.entangledLanes |= a;
      for (e = e.entanglements; t; ) {
        var l = 31 - ua(t), o = 1 << l;
        o & a | e[l] & a && (e[l] |= a), t &= ~o;
      }
    }
    function Ec(e, a) {
      var t = a & -a;
      return t = (t & 42) !== 0 ? 1 : or(t), (t & (e.suspendedLanes | a)) !== 0 ? 0 : t;
    }
    function or(e) {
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
    function ur(e) {
      return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
    }
    function Oc() {
      var e = W.p;
      return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : lh(e.type));
    }
    function $n(e, a) {
      var t = W.p;
      try {
        return W.p = e, a();
      } finally {
        W.p = t;
      }
    }
    var Et = Math.random().toString(36).slice(2), De = "__reactFiber$" + Et, Qe = "__reactProps$" + Et, Zl = "__reactContainer$" + Et, mi = "__reactEvents$" + Et, m0 = "__reactListeners$" + Et, h0 = "__reactHandles$" + Et, ed = "__reactResources$" + Et, uu = "__reactMarker$" + Et;
    function sr(e) {
      delete e[De], delete e[Qe], delete e[mi], delete e[m0], delete e[h0];
    }
    function Sl(e) {
      var a = e[De];
      if (a) return a;
      for (var t = e.parentNode; t; ) {
        if (a = t[Zl] || t[De]) {
          if (t = a.alternate, a.child !== null || t !== null && t.child !== null)
            for (e = ic(e); e !== null; ) {
              if (t = e[De]) return t;
              e = ic(e);
            }
          return a;
        }
        e = t, t = e.parentNode;
      }
      return null;
    }
    function Ql(e) {
      if (e = e[De] || e[Zl]) {
        var a = e.tag;
        if (a === 5 || a === 6 || a === 13 || a === 31 || a === 26 || a === 27 || a === 3)
          return e;
      }
      return null;
    }
    function Io(e) {
      var a = e.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return e.stateNode;
      throw Error(I(33));
    }
    function Rl(e) {
      var a = e[ed];
      return a || (a = e[ed] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), a;
    }
    function ve(e) {
      e[uu] = !0;
    }
    var Hc = /* @__PURE__ */ new Set(), Uc = {};
    function al(e, a) {
      Pl(e, a), Pl(e + "Capture", a);
    }
    function Pl(e, a) {
      for (Uc[e] = a, e = 0; e < a.length; e++)
        Hc.add(a[e]);
    }
    var g0 = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), ad = {}, td = {};
    function L0(e) {
      return pi.call(td, e) ? !0 : pi.call(ad, e) ? !1 : g0.test(e) ? td[e] = !0 : (ad[e] = !0, !1);
    }
    function Wu(e, a, t) {
      if (L0(a))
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
    function Ru(e, a, t) {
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
    function Na(e, a, t, l) {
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
    function ca(e) {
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
    function zc(e) {
      var a = e.type;
      return (e = e.nodeName) && e.toLowerCase() === "input" && (a === "checkbox" || a === "radio");
    }
    function y0(e, a, t) {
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
    function hi(e) {
      if (!e._valueTracker) {
        var a = zc(e) ? "checked" : "value";
        e._valueTracker = y0(
          e,
          a,
          "" + e[a]
        );
      }
    }
    function qc(e) {
      if (!e) return !1;
      var a = e._valueTracker;
      if (!a) return !0;
      var t = a.getValue(), l = "";
      return e && (l = zc(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== t ? (a.setValue(e), !0) : !1;
    }
    function ds(e) {
      if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var w0 = /[\n"\\]/g;
    function ha(e) {
      return e.replace(
        w0,
        function(a) {
          return "\\" + a.charCodeAt(0).toString(16) + " ";
        }
      );
    }
    function gi(e, a, t, l, o, u, s, f) {
      e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), a != null ? s === "number" ? (a === 0 && e.value === "" || e.value != a) && (e.value = "" + ca(a)) : e.value !== "" + ca(a) && (e.value = "" + ca(a)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), a != null ? Li(e, s, ca(a)) : t != null ? Li(e, s, ca(t)) : l != null && e.removeAttribute("value"), o == null && u != null && (e.defaultChecked = !!u), o != null && (e.checked = o && typeof o != "function" && typeof o != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.name = "" + ca(f) : e.removeAttribute("name");
    }
    function Nc(e, a, t, l, o, u, s, f) {
      if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), a != null || t != null) {
        if (!(u !== "submit" && u !== "reset" || a != null)) {
          hi(e);
          return;
        }
        t = t != null ? "" + ca(t) : "", a = a != null ? "" + ca(a) : t, f || a === e.value || (e.value = a), e.defaultValue = a;
      }
      l = l ?? o, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = f ? e.checked : !!l, e.defaultChecked = !!l, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), hi(e);
    }
    function Li(e, a, t) {
      a === "number" && ds(e.ownerDocument) === e || e.defaultValue === "" + t || (e.defaultValue = "" + t);
    }
    function El(e, a, t, l) {
      if (e = e.options, a) {
        a = {};
        for (var o = 0; o < t.length; o++)
          a["$" + t[o]] = !0;
        for (t = 0; t < e.length; t++)
          o = a.hasOwnProperty("$" + e[t].value), e[t].selected !== o && (e[t].selected = o), o && l && (e[t].defaultSelected = !0);
      } else {
        for (t = "" + ca(t), a = null, o = 0; o < e.length; o++) {
          if (e[o].value === t) {
            e[o].selected = !0, l && (e[o].defaultSelected = !0);
            return;
          }
          a !== null || e[o].disabled || (a = e[o]);
        }
        a !== null && (a.selected = !0);
      }
    }
    function Pc(e, a, t) {
      if (a != null && (a = "" + ca(a), a !== e.value && (e.value = a), t == null)) {
        e.defaultValue !== a && (e.defaultValue = a);
        return;
      }
      e.defaultValue = t != null ? "" + ca(t) : "";
    }
    function Fc(e, a, t, l) {
      if (a == null) {
        if (l != null) {
          if (t != null) throw Error(I(92));
          if (vo(l)) {
            if (1 < l.length) throw Error(I(93));
            l = l[0];
          }
          t = l;
        }
        t == null && (t = ""), a = t;
      }
      t = ca(a), e.defaultValue = t, l = e.textContent, l === t && l !== "" && l !== null && (e.value = l), hi(e);
    }
    function Fl(e, a) {
      if (a) {
        var t = e.firstChild;
        if (t && t === e.lastChild && t.nodeType === 3) {
          t.nodeValue = a;
          return;
        }
      }
      e.textContent = a;
    }
    var b0 = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " "
      )
    );
    function ld(e, a, t) {
      var l = a.indexOf("--") === 0;
      t == null || typeof t == "boolean" || t === "" ? l ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "" : l ? e.setProperty(a, t) : typeof t != "number" || t === 0 || b0.has(a) ? a === "float" ? e.cssFloat = t : e[a] = ("" + t).trim() : e[a] = t + "px";
    }
    function Gc(e, a, t) {
      if (a != null && typeof a != "object")
        throw Error(I(62));
      if (e = e.style, t != null) {
        for (var l in t)
          !t.hasOwnProperty(l) || a != null && a.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
        for (var o in a)
          l = a[o], a.hasOwnProperty(o) && t[o] !== l && ld(e, o, l);
      } else
        for (var u in a)
          a.hasOwnProperty(u) && ld(e, u, a[u]);
    }
    function fr(e) {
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
    var x0 = /* @__PURE__ */ new Map([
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
    ]), S0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Yu(e) {
      return S0.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
    }
    function Ya() {
    }
    var yi = null;
    function ir(e) {
      return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
    }
    var Cl = null, Ol = null;
    function od(e) {
      var a = Ql(e);
      if (a && (e = a.stateNode)) {
        var t = e[Qe] || null;
        e: switch (e = a.stateNode, a.type) {
          case "input":
            if (gi(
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
                'input[name="' + ha(
                  "" + a
                ) + '"][type="radio"]'
              ), a = 0; a < t.length; a++) {
                var l = t[a];
                if (l !== e && l.form === e.form) {
                  var o = l[Qe] || null;
                  if (!o) throw Error(I(90));
                  gi(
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
                l = t[a], l.form === e.form && qc(l);
            }
            break e;
          case "textarea":
            Pc(e, t.value, t.defaultValue);
            break e;
          case "select":
            a = t.value, a != null && El(e, !!t.multiple, a, !1);
        }
      }
    }
    var Rf = !1;
    function _c(e, a, t) {
      if (Rf) return e(a, t);
      Rf = !0;
      try {
        var l = e(a);
        return l;
      } finally {
        if (Rf = !1, (Cl !== null || Ol !== null) && (Ks(), Cl && (a = Cl, e = Ol, Ol = Cl = null, od(a), e)))
          for (a = 0; a < e.length; a++) od(e[a]);
      }
    }
    function Go(e, a) {
      var t = e.stateNode;
      if (t === null) return null;
      var l = t[Qe] || null;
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
          I(231, a, typeof t)
        );
      return t;
    }
    var Ja = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), wi = !1;
    if (Ja)
      try {
        hl = {}, Object.defineProperty(hl, "passive", {
          get: function() {
            wi = !0;
          }
        }), window.addEventListener("test", hl, hl), window.removeEventListener("test", hl, hl);
      } catch {
        wi = !1;
      }
    var hl, gt = null, rr = null, Ku = null;
    function Xc() {
      if (Ku) return Ku;
      var e, a = rr, t = a.length, l, o = "value" in gt ? gt.value : gt.textContent, u = o.length;
      for (e = 0; e < t && a[e] === o[e]; e++) ;
      var s = t - e;
      for (l = 1; l <= s && a[t - l] === o[u - l]; l++) ;
      return Ku = o.slice(e, 1 < l ? 1 - l : void 0);
    }
    function ju(e) {
      var a = e.keyCode;
      return "charCode" in e ? (e = e.charCode, e === 0 && a === 13 && (e = 13)) : e = a, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
    }
    function Eu() {
      return !0;
    }
    function ud() {
      return !1;
    }
    function Je(e) {
      function a(t, l, o, u, s) {
        this._reactName = t, this._targetInst = o, this.type = l, this.nativeEvent = u, this.target = s, this.currentTarget = null;
        for (var f in e)
          e.hasOwnProperty(f) && (t = e[f], this[f] = t ? t(u) : u[f]);
        return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Eu : ud, this.isPropagationStopped = ud, this;
      }
      return oe(a.prototype, {
        preventDefault: function() {
          this.defaultPrevented = !0;
          var t = this.nativeEvent;
          t && (t.preventDefault ? t.preventDefault() : typeof t.returnValue != "unknown" && (t.returnValue = !1), this.isDefaultPrevented = Eu);
        },
        stopPropagation: function() {
          var t = this.nativeEvent;
          t && (t.stopPropagation ? t.stopPropagation() : typeof t.cancelBubble != "unknown" && (t.cancelBubble = !0), this.isPropagationStopped = Eu);
        },
        persist: function() {
        },
        isPersistent: Eu
      }), a;
    }
    var tl = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function(e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0
    }, zs = Je(tl), su = oe({}, tl, { view: 0, detail: 0 }), C0 = Je(su), Ef, Of, Lo, qs = oe({}, su, {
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
      getModifierState: nr,
      button: 0,
      buttons: 0,
      relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
      },
      movementX: function(e) {
        return "movementX" in e ? e.movementX : (e !== Lo && (Lo && e.type === "mousemove" ? (Ef = e.screenX - Lo.screenX, Of = e.screenY - Lo.screenY) : Of = Ef = 0, Lo = e), Ef);
      },
      movementY: function(e) {
        return "movementY" in e ? e.movementY : Of;
      }
    }), sd = Je(qs), v0 = oe({}, qs, { dataTransfer: 0 }), I0 = Je(v0), k0 = oe({}, su, { relatedTarget: 0 }), Hf = Je(k0), A0 = oe({}, tl, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), M0 = Je(A0), T0 = oe({}, tl, {
      clipboardData: function(e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      }
    }), D0 = Je(T0), B0 = oe({}, tl, { data: 0 }), fd = Je(B0), R0 = {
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
    }, E0 = {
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
    }, O0 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    };
    function H0(e) {
      var a = this.nativeEvent;
      return a.getModifierState ? a.getModifierState(e) : (e = O0[e]) ? !!a[e] : !1;
    }
    function nr() {
      return H0;
    }
    var U0 = oe({}, su, {
      key: function(e) {
        if (e.key) {
          var a = R0[e.key] || e.key;
          if (a !== "Unidentified") return a;
        }
        return e.type === "keypress" ? (e = ju(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? E0[e.keyCode] || "Unidentified" : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: nr,
      charCode: function(e) {
        return e.type === "keypress" ? ju(e) : 0;
      },
      keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function(e) {
        return e.type === "keypress" ? ju(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      }
    }), z0 = Je(U0), q0 = oe({}, qs, {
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
    }), id = Je(q0), N0 = oe({}, su, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: nr
    }), P0 = Je(N0), F0 = oe({}, tl, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), G0 = Je(F0), _0 = oe({}, qs, {
      deltaX: function(e) {
        return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
      },
      deltaY: function(e) {
        return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
      },
      deltaZ: 0,
      deltaMode: 0
    }), X0 = Je(_0), V0 = oe({}, tl, {
      newState: 0,
      oldState: 0
    }), W0 = Je(V0), Y0 = [9, 13, 27, 32], dr = Ja && "CompositionEvent" in window, Mo = null;
    Ja && "documentMode" in document && (Mo = document.documentMode);
    var K0 = Ja && "TextEvent" in window && !Mo, Vc = Ja && (!dr || Mo && 8 < Mo && 11 >= Mo), rd = " ", nd = !1;
    function Wc(e, a) {
      switch (e) {
        case "keyup":
          return Y0.indexOf(a.keyCode) !== -1;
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
    function Yc(e) {
      return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
    }
    var vl = !1;
    function j0(e, a) {
      switch (e) {
        case "compositionend":
          return Yc(a);
        case "keypress":
          return a.which !== 32 ? null : (nd = !0, rd);
        case "textInput":
          return e = a.data, e === rd && nd ? null : e;
        default:
          return null;
      }
    }
    function Z0(e, a) {
      if (vl)
        return e === "compositionend" || !dr && Wc(e, a) ? (e = Xc(), Ku = rr = gt = null, vl = !1, e) : null;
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
          return Vc && a.locale !== "ko" ? null : a.data;
        default:
          return null;
      }
    }
    var Q0 = {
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
    function dd(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a === "input" ? !!Q0[e.type] : a === "textarea";
    }
    function Kc(e, a, t, l) {
      Cl ? Ol ? Ol.push(l) : Ol = [l] : Cl = l, a = Ts(a, "onChange"), 0 < a.length && (t = new zs(
        "onChange",
        "change",
        null,
        t,
        l
      ), e.push({ event: t, listeners: a }));
    }
    var To = null, _o = null;
    function J0(e) {
      _m(e, 0);
    }
    function Ns(e) {
      var a = Io(e);
      if (qc(a)) return e;
    }
    function cd(e, a) {
      if (e === "change") return a;
    }
    var jc = !1;
    Ja && (Ja ? (Hu = "oninput" in document, Hu || (Uf = document.createElement("div"), Uf.setAttribute("oninput", "return;"), Hu = typeof Uf.oninput == "function"), Ou = Hu) : Ou = !1, jc = Ou && (!document.documentMode || 9 < document.documentMode));
    var Ou, Hu, Uf;
    function pd() {
      To && (To.detachEvent("onpropertychange", Zc), _o = To = null);
    }
    function Zc(e) {
      if (e.propertyName === "value" && Ns(_o)) {
        var a = [];
        Kc(
          a,
          _o,
          e,
          ir(e)
        ), _c(J0, a);
      }
    }
    function $0(e, a, t) {
      e === "focusin" ? (pd(), To = a, _o = t, To.attachEvent("onpropertychange", Zc)) : e === "focusout" && pd();
    }
    function eg(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Ns(_o);
    }
    function ag(e, a) {
      if (e === "click") return Ns(a);
    }
    function tg(e, a) {
      if (e === "input" || e === "change")
        return Ns(a);
    }
    function lg(e, a) {
      return e === a && (e !== 0 || 1 / e === 1 / a) || e !== e && a !== a;
    }
    var fa = typeof Object.is == "function" ? Object.is : lg;
    function Xo(e, a) {
      if (fa(e, a)) return !0;
      if (typeof e != "object" || e === null || typeof a != "object" || a === null)
        return !1;
      var t = Object.keys(e), l = Object.keys(a);
      if (t.length !== l.length) return !1;
      for (l = 0; l < t.length; l++) {
        var o = t[l];
        if (!pi.call(a, o) || !fa(e[o], a[o]))
          return !1;
      }
      return !0;
    }
    function md(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function hd(e, a) {
      var t = md(e);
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
        t = md(t);
      }
    }
    function Qc(e, a) {
      return e && a ? e === a ? !0 : e && e.nodeType === 3 ? !1 : a && a.nodeType === 3 ? Qc(e, a.parentNode) : "contains" in e ? e.contains(a) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(a) & 16) : !1 : !1;
    }
    function Jc(e) {
      e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
      for (var a = ds(e.document); a instanceof e.HTMLIFrameElement; ) {
        try {
          var t = typeof a.contentWindow.location.href == "string";
        } catch {
          t = !1;
        }
        if (t) e = a.contentWindow;
        else break;
        a = ds(e.document);
      }
      return a;
    }
    function cr(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a && (a === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || a === "textarea" || e.contentEditable === "true");
    }
    var og = Ja && "documentMode" in document && 11 >= document.documentMode, Il = null, bi = null, Do = null, xi = !1;
    function gd(e, a, t) {
      var l = t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
      xi || Il == null || Il !== ds(l) || (l = Il, "selectionStart" in l && cr(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
        anchorNode: l.anchorNode,
        anchorOffset: l.anchorOffset,
        focusNode: l.focusNode,
        focusOffset: l.focusOffset
      }), Do && Xo(Do, l) || (Do = l, l = Ts(bi, "onSelect"), 0 < l.length && (a = new zs(
        "onSelect",
        "select",
        null,
        a,
        t
      ), e.push({ event: a, listeners: l }), a.target = Il)));
    }
    function Pt(e, a) {
      var t = {};
      return t[e.toLowerCase()] = a.toLowerCase(), t["Webkit" + e] = "webkit" + a, t["Moz" + e] = "moz" + a, t;
    }
    var kl = {
      animationend: Pt("Animation", "AnimationEnd"),
      animationiteration: Pt("Animation", "AnimationIteration"),
      animationstart: Pt("Animation", "AnimationStart"),
      transitionrun: Pt("Transition", "TransitionRun"),
      transitionstart: Pt("Transition", "TransitionStart"),
      transitioncancel: Pt("Transition", "TransitionCancel"),
      transitionend: Pt("Transition", "TransitionEnd")
    }, zf = {}, $c = {};
    Ja && ($c = document.createElement("div").style, "AnimationEvent" in window || (delete kl.animationend.animation, delete kl.animationiteration.animation, delete kl.animationstart.animation), "TransitionEvent" in window || delete kl.transitionend.transition);
    function ll(e) {
      if (zf[e]) return zf[e];
      if (!kl[e]) return e;
      var a = kl[e], t;
      for (t in a)
        if (a.hasOwnProperty(t) && t in $c)
          return zf[e] = a[t];
      return e;
    }
    var ep = ll("animationend"), ap = ll("animationiteration"), tp = ll("animationstart"), ug = ll("transitionrun"), sg = ll("transitionstart"), fg = ll("transitioncancel"), lp = ll("transitionend"), op = /* @__PURE__ */ new Map(), Si = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
    Si.push("scrollEnd");
    function Ia(e, a) {
      op.set(e, a), al(a, [e]);
    }
    var cs = typeof reportError == "function" ? reportError : function(e) {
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
    }, da = [], Al = 0, pr = 0;
    function Ps() {
      for (var e = Al, a = pr = Al = 0; a < e; ) {
        var t = da[a];
        da[a++] = null;
        var l = da[a];
        da[a++] = null;
        var o = da[a];
        da[a++] = null;
        var u = da[a];
        if (da[a++] = null, l !== null && o !== null) {
          var s = l.pending;
          s === null ? o.next = o : (o.next = s.next, s.next = o), l.pending = o;
        }
        u !== 0 && up(t, o, u);
      }
    }
    function Fs(e, a, t, l) {
      da[Al++] = e, da[Al++] = a, da[Al++] = t, da[Al++] = l, pr |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
    }
    function mr(e, a, t, l) {
      return Fs(e, a, t, l), ps(e);
    }
    function ol(e, a) {
      return Fs(e, null, null, a), ps(e);
    }
    function up(e, a, t) {
      e.lanes |= t;
      var l = e.alternate;
      l !== null && (l.lanes |= t);
      for (var o = !1, u = e.return; u !== null; )
        u.childLanes |= t, l = u.alternate, l !== null && (l.childLanes |= t), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (o = !0)), e = u, u = u.return;
      return e.tag === 3 ? (u = e.stateNode, o && a !== null && (o = 31 - ua(t), e = u.hiddenUpdates, l = e[o], l === null ? e[o] = [a] : l.push(a), a.lane = t | 536870912), u) : null;
    }
    function ps(e) {
      if (50 < No)
        throw No = 0, _i = null, Error(I(185));
      for (var a = e.return; a !== null; )
        e = a, a = e.return;
      return e.tag === 3 ? e.stateNode : null;
    }
    var Ml = {};
    function ig(e, a, t, l) {
      this.tag = e, this.key = t, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = a, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function aa(e, a, t, l) {
      return new ig(e, a, t, l);
    }
    function hr(e) {
      return e = e.prototype, !(!e || !e.isReactComponent);
    }
    function ja(e, a) {
      var t = e.alternate;
      return t === null ? (t = aa(
        e.tag,
        a,
        e.key,
        e.mode
      ), t.elementType = e.elementType, t.type = e.type, t.stateNode = e.stateNode, t.alternate = e, e.alternate = t) : (t.pendingProps = a, t.type = e.type, t.flags = 0, t.subtreeFlags = 0, t.deletions = null), t.flags = e.flags & 65011712, t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, a = e.dependencies, t.dependencies = a === null ? null : { lanes: a.lanes, firstContext: a.firstContext }, t.sibling = e.sibling, t.index = e.index, t.ref = e.ref, t.refCleanup = e.refCleanup, t;
    }
    function sp(e, a) {
      e.flags &= 65011714;
      var t = e.alternate;
      return t === null ? (e.childLanes = 0, e.lanes = a, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, e.type = t.type, a = t.dependencies, e.dependencies = a === null ? null : {
        lanes: a.lanes,
        firstContext: a.firstContext
      }), e;
    }
    function Zu(e, a, t, l, o, u) {
      var s = 0;
      if (l = e, typeof e == "function") hr(e) && (s = 1);
      else if (typeof e == "string")
        s = dL(
          e,
          t,
          Ea.current
        ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
      else
        e: switch (e) {
          case ri:
            return e = aa(31, t, a, o), e.elementType = ri, e.lanes = u, e;
          case bl:
            return Wt(t.children, o, u, a);
          case Ic:
            s = 8, o |= 24;
            break;
          case si:
            return e = aa(12, t, a, o | 2), e.elementType = si, e.lanes = u, e;
          case fi:
            return e = aa(13, t, a, o), e.elementType = fi, e.lanes = u, e;
          case ii:
            return e = aa(19, t, a, o), e.elementType = ii, e.lanes = u, e;
          default:
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case Wa:
                  s = 10;
                  break e;
                case kc:
                  s = 9;
                  break e;
                case ar:
                  s = 11;
                  break e;
                case tr:
                  s = 14;
                  break e;
                case rt:
                  s = 16, l = null;
                  break e;
              }
            s = 29, t = Error(
              I(130, e === null ? "null" : typeof e, "")
            ), l = null;
        }
      return a = aa(s, t, a, o), a.elementType = e, a.type = l, a.lanes = u, a;
    }
    function Wt(e, a, t, l) {
      return e = aa(7, e, l, a), e.lanes = t, e;
    }
    function qf(e, a, t) {
      return e = aa(6, e, null, a), e.lanes = t, e;
    }
    function fp(e) {
      var a = aa(18, null, null, 0);
      return a.stateNode = e, a;
    }
    function Nf(e, a, t) {
      return a = aa(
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
    var Ld = /* @__PURE__ */ new WeakMap();
    function ga(e, a) {
      if (typeof e == "object" && e !== null) {
        var t = Ld.get(e);
        return t !== void 0 ? t : (a = {
          value: e,
          source: a,
          stack: Jn(a)
        }, Ld.set(e, a), a);
      }
      return {
        value: e,
        source: a,
        stack: Jn(a)
      };
    }
    var Tl = [], Dl = 0, ms = null, Vo = 0, pa = [], ma = 0, Tt = null, Da = 1, Ba = "";
    function Xa(e, a) {
      Tl[Dl++] = Vo, Tl[Dl++] = ms, ms = e, Vo = a;
    }
    function ip(e, a, t) {
      pa[ma++] = Da, pa[ma++] = Ba, pa[ma++] = Tt, Tt = e;
      var l = Da;
      e = Ba;
      var o = 32 - ua(l) - 1;
      l &= ~(1 << o), t += 1;
      var u = 32 - ua(a) + o;
      if (30 < u) {
        var s = o - o % 5;
        u = (l & (1 << s) - 1).toString(32), l >>= s, o -= s, Da = 1 << 32 - ua(a) + o | t << o | l, Ba = u + e;
      } else
        Da = 1 << u | t << o | l, Ba = e;
    }
    function gr(e) {
      e.return !== null && (Xa(e, 1), ip(e, 1, 0));
    }
    function Lr(e) {
      for (; e === ms; )
        ms = Tl[--Dl], Tl[Dl] = null, Vo = Tl[--Dl], Tl[Dl] = null;
      for (; e === Tt; )
        Tt = pa[--ma], pa[ma] = null, Ba = pa[--ma], pa[ma] = null, Da = pa[--ma], pa[ma] = null;
    }
    function rp(e, a) {
      pa[ma++] = Da, pa[ma++] = Ba, pa[ma++] = Tt, Da = a.id, Ba = a.overflow, Tt = e;
    }
    var Be = null, le = null, G = !1, xt = null, La = !1, Ci = Error(I(519));
    function Dt(e) {
      var a = Error(
        I(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
          ""
        )
      );
      throw Wo(ga(a, e)), Ci;
    }
    function yd(e) {
      var a = e.stateNode, t = e.type, l = e.memoizedProps;
      switch (a[De] = e, a[Qe] = l, t) {
        case "dialog":
          N("cancel", a), N("close", a);
          break;
        case "iframe":
        case "object":
        case "embed":
          N("load", a);
          break;
        case "video":
        case "audio":
          for (t = 0; t < Zo.length; t++)
            N(Zo[t], a);
          break;
        case "source":
          N("error", a);
          break;
        case "img":
        case "image":
        case "link":
          N("error", a), N("load", a);
          break;
        case "details":
          N("toggle", a);
          break;
        case "input":
          N("invalid", a), Nc(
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
          N("invalid", a);
          break;
        case "textarea":
          N("invalid", a), Fc(a, l.value, l.defaultValue, l.children);
      }
      t = l.children, typeof t != "string" && typeof t != "number" && typeof t != "bigint" || a.textContent === "" + t || l.suppressHydrationWarning === !0 || Vm(a.textContent, t) ? (l.popover != null && (N("beforetoggle", a), N("toggle", a)), l.onScroll != null && N("scroll", a), l.onScrollEnd != null && N("scrollend", a), l.onClick != null && (a.onclick = Ya), a = !0) : a = !1, a || Dt(e, !0);
    }
    function wd(e) {
      for (Be = e.return; Be; )
        switch (Be.tag) {
          case 5:
          case 31:
          case 13:
            La = !1;
            return;
          case 27:
          case 3:
            La = !0;
            return;
          default:
            Be = Be.return;
        }
    }
    function gl(e) {
      if (e !== Be) return !1;
      if (!G) return wd(e), G = !0, !1;
      var a = e.tag, t;
      if ((t = a !== 3 && a !== 27) && ((t = a === 5) && (t = e.type, t = !(t !== "form" && t !== "button") || Ki(e.type, e.memoizedProps)), t = !t), t && le && Dt(e), wd(e), a === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(I(317));
        le = fc(e);
      } else if (a === 31) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(I(317));
        le = fc(e);
      } else
        a === 27 ? (a = le, Ot(e.type) ? (e = Ji, Ji = null, le = e) : le = a) : le = Be ? wa(e.stateNode.nextSibling) : null;
      return !0;
    }
    function Zt() {
      le = Be = null, G = !1;
    }
    function Pf() {
      var e = xt;
      return e !== null && (je === null ? je = e : je.push.apply(
        je,
        e
      ), xt = null), e;
    }
    function Wo(e) {
      xt === null ? xt = [e] : xt.push(e);
    }
    var vi = Oa(null), ul = null, Ka = null;
    function dt(e, a, t) {
      $(vi, a._currentValue), a._currentValue = t;
    }
    function Za(e) {
      e._currentValue = vi.current, Ie(vi);
    }
    function Ii(e, a, t) {
      for (; e !== null; ) {
        var l = e.alternate;
        if ((e.childLanes & a) !== a ? (e.childLanes |= a, l !== null && (l.childLanes |= a)) : l !== null && (l.childLanes & a) !== a && (l.childLanes |= a), e === t) break;
        e = e.return;
      }
    }
    function ki(e, a, t, l) {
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
                u.lanes |= t, f = u.alternate, f !== null && (f.lanes |= t), Ii(
                  u.return,
                  t,
                  e
                ), l || (s = null);
                break e;
              }
            u = f.next;
          }
        } else if (o.tag === 18) {
          if (s = o.return, s === null) throw Error(I(341));
          s.lanes |= t, u = s.alternate, u !== null && (u.lanes |= t), Ii(s, t, e), s = null;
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
    function Jl(e, a, t, l) {
      e = null;
      for (var o = a, u = !1; o !== null; ) {
        if (!u) {
          if ((o.flags & 524288) !== 0) u = !0;
          else if ((o.flags & 262144) !== 0) break;
        }
        if (o.tag === 10) {
          var s = o.alternate;
          if (s === null) throw Error(I(387));
          if (s = s.memoizedProps, s !== null) {
            var f = o.type;
            fa(o.pendingProps.value, s.value) || (e !== null ? e.push(f) : e = [f]);
          }
        } else if (o === fs.current) {
          if (s = o.alternate, s === null) throw Error(I(387));
          s.memoizedState.memoizedState !== o.memoizedState.memoizedState && (e !== null ? e.push(Jo) : e = [Jo]);
        }
        o = o.return;
      }
      e !== null && ki(
        a,
        e,
        t,
        l
      ), a.flags |= 262144;
    }
    function hs(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!fa(
          e.context._currentValue,
          e.memoizedValue
        ))
          return !0;
        e = e.next;
      }
      return !1;
    }
    function Qt(e) {
      ul = e, Ka = null, e = e.dependencies, e !== null && (e.firstContext = null);
    }
    function Re(e) {
      return np(ul, e);
    }
    function Uu(e, a) {
      return ul === null && Qt(e), np(e, a);
    }
    function np(e, a) {
      var t = a._currentValue;
      if (a = { context: a, memoizedValue: t, next: null }, Ka === null) {
        if (e === null) throw Error(I(308));
        Ka = a, e.dependencies = { lanes: 0, firstContext: a }, e.flags |= 524288;
      } else Ka = Ka.next = a;
      return t;
    }
    var rg = typeof AbortController < "u" ? AbortController : function() {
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
    }, ng = xe.unstable_scheduleCallback, dg = xe.unstable_NormalPriority, Le = {
      $$typeof: Wa,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0
    };
    function yr() {
      return {
        controller: new rg(),
        data: /* @__PURE__ */ new Map(),
        refCount: 0
      };
    }
    function fu(e) {
      e.refCount--, e.refCount === 0 && ng(dg, function() {
        e.controller.abort();
      });
    }
    var Bo = null, Ai = 0, Gl = 0, Hl = null;
    function cg(e, a) {
      if (Bo === null) {
        var t = Bo = [];
        Ai = 0, Gl = _r(), Hl = {
          status: "pending",
          value: void 0,
          then: function(l) {
            t.push(l);
          }
        };
      }
      return Ai++, a.then(bd, bd), a;
    }
    function bd() {
      if (--Ai === 0 && Bo !== null) {
        Hl !== null && (Hl.status = "fulfilled");
        var e = Bo;
        Bo = null, Gl = 0, Hl = null;
        for (var a = 0; a < e.length; a++) (0, e[a])();
      }
    }
    function pg(e, a) {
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
    var xd = O.S;
    O.S = function(e, a) {
      vm = la(), typeof a == "object" && a !== null && typeof a.then == "function" && cg(e, a), xd !== null && xd(e, a);
    };
    var Yt = Oa(null);
    function wr() {
      var e = Yt.current;
      return e !== null ? e : J.pooledCache;
    }
    function Qu(e, a) {
      a === null ? $(Yt, Yt.current) : $(Yt, a.pool);
    }
    function dp() {
      var e = wr();
      return e === null ? null : { parent: Le._currentValue, pool: e };
    }
    var $l = Error(I(460)), br = Error(I(474)), Gs = Error(I(542)), gs = { then: function() {
    } };
    function Sd(e) {
      return e = e.status, e === "fulfilled" || e === "rejected";
    }
    function cp(e, a, t) {
      switch (t = e[t], t === void 0 ? e.push(a) : t !== a && (a.then(Ya, Ya), a = t), a.status) {
        case "fulfilled":
          return a.value;
        case "rejected":
          throw e = a.reason, vd(e), e;
        default:
          if (typeof a.status == "string") a.then(Ya, Ya);
          else {
            if (e = J, e !== null && 100 < e.shellSuspendCounter)
              throw Error(I(482));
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
              throw e = a.reason, vd(e), e;
          }
          throw Kt = a, $l;
      }
    }
    function _t(e) {
      try {
        var a = e._init;
        return a(e._payload);
      } catch (t) {
        throw t !== null && typeof t == "object" && typeof t.then == "function" ? (Kt = t, $l) : t;
      }
    }
    var Kt = null;
    function Cd() {
      if (Kt === null) throw Error(I(459));
      var e = Kt;
      return Kt = null, e;
    }
    function vd(e) {
      if (e === $l || e === Gs)
        throw Error(I(483));
    }
    var Ul = null, Yo = 0;
    function zu(e) {
      var a = Yo;
      return Yo += 1, Ul === null && (Ul = []), cp(Ul, e, a);
    }
    function yo(e, a) {
      a = a.props.ref, e.ref = a !== void 0 ? a : null;
    }
    function qu(e, a) {
      throw a.$$typeof === $1 ? Error(I(525)) : (e = Object.prototype.toString.call(a), Error(
        I(
          31,
          e === "[object Object]" ? "object with keys {" + Object.keys(a).join(", ") + "}" : e
        )
      ));
    }
    function pp(e) {
      function a(p, c) {
        if (e) {
          var L = p.deletions;
          L === null ? (p.deletions = [c], p.flags |= 16) : L.push(c);
        }
      }
      function t(p, c) {
        if (!e) return null;
        for (; c !== null; )
          a(p, c), c = c.sibling;
        return null;
      }
      function l(p) {
        for (var c = /* @__PURE__ */ new Map(); p !== null; )
          p.key !== null ? c.set(p.key, p) : c.set(p.index, p), p = p.sibling;
        return c;
      }
      function o(p, c) {
        return p = ja(p, c), p.index = 0, p.sibling = null, p;
      }
      function u(p, c, L) {
        return p.index = L, e ? (L = p.alternate, L !== null ? (L = L.index, L < c ? (p.flags |= 67108866, c) : L) : (p.flags |= 67108866, c)) : (p.flags |= 1048576, c);
      }
      function s(p) {
        return e && p.alternate === null && (p.flags |= 67108866), p;
      }
      function f(p, c, L, h) {
        return c === null || c.tag !== 6 ? (c = qf(L, p.mode, h), c.return = p, c) : (c = o(c, L), c.return = p, c);
      }
      function i(p, c, L, h) {
        var M = L.type;
        return M === bl ? y(
          p,
          c,
          L.props.children,
          h,
          L.key
        ) : c !== null && (c.elementType === M || typeof M == "object" && M !== null && M.$$typeof === rt && _t(M) === c.type) ? (c = o(c, L.props), yo(c, L), c.return = p, c) : (c = Zu(
          L.type,
          L.key,
          L.props,
          null,
          p.mode,
          h
        ), yo(c, L), c.return = p, c);
      }
      function n(p, c, L, h) {
        return c === null || c.tag !== 4 || c.stateNode.containerInfo !== L.containerInfo || c.stateNode.implementation !== L.implementation ? (c = Nf(L, p.mode, h), c.return = p, c) : (c = o(c, L.children || []), c.return = p, c);
      }
      function y(p, c, L, h, M) {
        return c === null || c.tag !== 7 ? (c = Wt(
          L,
          p.mode,
          h,
          M
        ), c.return = p, c) : (c = o(c, L), c.return = p, c);
      }
      function g(p, c, L) {
        if (typeof c == "string" && c !== "" || typeof c == "number" || typeof c == "bigint")
          return c = qf(
            "" + c,
            p.mode,
            L
          ), c.return = p, c;
        if (typeof c == "object" && c !== null) {
          switch (c.$$typeof) {
            case Mu:
              return L = Zu(
                c.type,
                c.key,
                c.props,
                null,
                p.mode,
                L
              ), yo(L, c), L.return = p, L;
            case Co:
              return c = Nf(
                c,
                p.mode,
                L
              ), c.return = p, c;
            case rt:
              return c = _t(c), g(p, c, L);
          }
          if (vo(c) || go(c))
            return c = Wt(
              c,
              p.mode,
              L,
              null
            ), c.return = p, c;
          if (typeof c.then == "function")
            return g(p, zu(c), L);
          if (c.$$typeof === Wa)
            return g(
              p,
              Uu(p, c),
              L
            );
          qu(p, c);
        }
        return null;
      }
      function d(p, c, L, h) {
        var M = c !== null ? c.key : null;
        if (typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint")
          return M !== null ? null : f(p, c, "" + L, h);
        if (typeof L == "object" && L !== null) {
          switch (L.$$typeof) {
            case Mu:
              return L.key === M ? i(p, c, L, h) : null;
            case Co:
              return L.key === M ? n(p, c, L, h) : null;
            case rt:
              return L = _t(L), d(p, c, L, h);
          }
          if (vo(L) || go(L))
            return M !== null ? null : y(p, c, L, h, null);
          if (typeof L.then == "function")
            return d(
              p,
              c,
              zu(L),
              h
            );
          if (L.$$typeof === Wa)
            return d(
              p,
              c,
              Uu(p, L),
              h
            );
          qu(p, L);
        }
        return null;
      }
      function m(p, c, L, h, M) {
        if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
          return p = p.get(L) || null, f(c, p, "" + h, M);
        if (typeof h == "object" && h !== null) {
          switch (h.$$typeof) {
            case Mu:
              return p = p.get(
                h.key === null ? L : h.key
              ) || null, i(c, p, h, M);
            case Co:
              return p = p.get(
                h.key === null ? L : h.key
              ) || null, n(c, p, h, M);
            case rt:
              return h = _t(h), m(
                p,
                c,
                L,
                h,
                M
              );
          }
          if (vo(h) || go(h))
            return p = p.get(L) || null, y(c, p, h, M, null);
          if (typeof h.then == "function")
            return m(
              p,
              c,
              L,
              zu(h),
              M
            );
          if (h.$$typeof === Wa)
            return m(
              p,
              c,
              L,
              Uu(c, h),
              M
            );
          qu(c, h);
        }
        return null;
      }
      function b(p, c, L, h) {
        for (var M = null, T = null, v = c, B = c = 0, S = null; v !== null && B < L.length; B++) {
          v.index > B ? (S = v, v = null) : S = v.sibling;
          var D = d(
            p,
            v,
            L[B],
            h
          );
          if (D === null) {
            v === null && (v = S);
            break;
          }
          e && v && D.alternate === null && a(p, v), c = u(D, c, B), T === null ? M = D : T.sibling = D, T = D, v = S;
        }
        if (B === L.length)
          return t(p, v), G && Xa(p, B), M;
        if (v === null) {
          for (; B < L.length; B++)
            v = g(p, L[B], h), v !== null && (c = u(
              v,
              c,
              B
            ), T === null ? M = v : T.sibling = v, T = v);
          return G && Xa(p, B), M;
        }
        for (v = l(v); B < L.length; B++)
          S = m(
            v,
            p,
            B,
            L[B],
            h
          ), S !== null && (e && S.alternate !== null && v.delete(
            S.key === null ? B : S.key
          ), c = u(
            S,
            c,
            B
          ), T === null ? M = S : T.sibling = S, T = S);
        return e && v.forEach(function(E) {
          return a(p, E);
        }), G && Xa(p, B), M;
      }
      function x(p, c, L, h) {
        if (L == null) throw Error(I(151));
        for (var M = null, T = null, v = c, B = c = 0, S = null, D = L.next(); v !== null && !D.done; B++, D = L.next()) {
          v.index > B ? (S = v, v = null) : S = v.sibling;
          var E = d(p, v, D.value, h);
          if (E === null) {
            v === null && (v = S);
            break;
          }
          e && v && E.alternate === null && a(p, v), c = u(E, c, B), T === null ? M = E : T.sibling = E, T = E, v = S;
        }
        if (D.done)
          return t(p, v), G && Xa(p, B), M;
        if (v === null) {
          for (; !D.done; B++, D = L.next())
            D = g(p, D.value, h), D !== null && (c = u(D, c, B), T === null ? M = D : T.sibling = D, T = D);
          return G && Xa(p, B), M;
        }
        for (v = l(v); !D.done; B++, D = L.next())
          D = m(v, p, B, D.value, h), D !== null && (e && D.alternate !== null && v.delete(D.key === null ? B : D.key), c = u(D, c, B), T === null ? M = D : T.sibling = D, T = D);
        return e && v.forEach(function(X) {
          return a(p, X);
        }), G && Xa(p, B), M;
      }
      function A(p, c, L, h) {
        if (typeof L == "object" && L !== null && L.type === bl && L.key === null && (L = L.props.children), typeof L == "object" && L !== null) {
          switch (L.$$typeof) {
            case Mu:
              e: {
                for (var M = L.key; c !== null; ) {
                  if (c.key === M) {
                    if (M = L.type, M === bl) {
                      if (c.tag === 7) {
                        t(
                          p,
                          c.sibling
                        ), h = o(
                          c,
                          L.props.children
                        ), h.return = p, p = h;
                        break e;
                      }
                    } else if (c.elementType === M || typeof M == "object" && M !== null && M.$$typeof === rt && _t(M) === c.type) {
                      t(
                        p,
                        c.sibling
                      ), h = o(c, L.props), yo(h, L), h.return = p, p = h;
                      break e;
                    }
                    t(p, c);
                    break;
                  } else a(p, c);
                  c = c.sibling;
                }
                L.type === bl ? (h = Wt(
                  L.props.children,
                  p.mode,
                  h,
                  L.key
                ), h.return = p, p = h) : (h = Zu(
                  L.type,
                  L.key,
                  L.props,
                  null,
                  p.mode,
                  h
                ), yo(h, L), h.return = p, p = h);
              }
              return s(p);
            case Co:
              e: {
                for (M = L.key; c !== null; ) {
                  if (c.key === M)
                    if (c.tag === 4 && c.stateNode.containerInfo === L.containerInfo && c.stateNode.implementation === L.implementation) {
                      t(
                        p,
                        c.sibling
                      ), h = o(c, L.children || []), h.return = p, p = h;
                      break e;
                    } else {
                      t(p, c);
                      break;
                    }
                  else a(p, c);
                  c = c.sibling;
                }
                h = Nf(L, p.mode, h), h.return = p, p = h;
              }
              return s(p);
            case rt:
              return L = _t(L), A(
                p,
                c,
                L,
                h
              );
          }
          if (vo(L))
            return b(
              p,
              c,
              L,
              h
            );
          if (go(L)) {
            if (M = go(L), typeof M != "function") throw Error(I(150));
            return L = M.call(L), x(
              p,
              c,
              L,
              h
            );
          }
          if (typeof L.then == "function")
            return A(
              p,
              c,
              zu(L),
              h
            );
          if (L.$$typeof === Wa)
            return A(
              p,
              c,
              Uu(p, L),
              h
            );
          qu(p, L);
        }
        return typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint" ? (L = "" + L, c !== null && c.tag === 6 ? (t(p, c.sibling), h = o(c, L), h.return = p, p = h) : (t(p, c), h = qf(L, p.mode, h), h.return = p, p = h), s(p)) : t(p, c);
      }
      return function(p, c, L, h) {
        try {
          Yo = 0;
          var M = A(
            p,
            c,
            L,
            h
          );
          return Ul = null, M;
        } catch (v) {
          if (v === $l || v === Gs) throw v;
          var T = aa(29, v, null, p.mode);
          return T.lanes = h, T.return = p, T;
        }
      };
    }
    var Jt = pp(!0), mp = pp(!1), nt = !1;
    function xr(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null
      };
    }
    function Mi(e, a) {
      e = e.updateQueue, a.updateQueue === e && (a.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        callbacks: null
      });
    }
    function St(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function Ct(e, a, t) {
      var l = e.updateQueue;
      if (l === null) return null;
      if (l = l.shared, (V & 2) !== 0) {
        var o = l.pending;
        return o === null ? a.next = a : (a.next = o.next, o.next = a), l.pending = a, a = ps(e), up(e, null, t), a;
      }
      return Fs(e, l, a, t), ps(e);
    }
    function Ro(e, a, t) {
      if (a = a.updateQueue, a !== null && (a = a.shared, (t & 4194048) !== 0)) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, Rc(e, t);
      }
    }
    function Ff(e, a) {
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
    var Ti = !1;
    function Eo() {
      if (Ti) {
        var e = Hl;
        if (e !== null) throw e;
      }
    }
    function Oo(e, a, t, l) {
      Ti = !1;
      var o = e.updateQueue;
      nt = !1;
      var u = o.firstBaseUpdate, s = o.lastBaseUpdate, f = o.shared.pending;
      if (f !== null) {
        o.shared.pending = null;
        var i = f, n = i.next;
        i.next = null, s === null ? u = n : s.next = n, s = i;
        var y = e.alternate;
        y !== null && (y = y.updateQueue, f = y.lastBaseUpdate, f !== s && (f === null ? y.firstBaseUpdate = n : f.next = n, y.lastBaseUpdate = i));
      }
      if (u !== null) {
        var g = o.baseState;
        s = 0, y = n = i = null, f = u;
        do {
          var d = f.lane & -536870913, m = d !== f.lane;
          if (m ? (F & d) === d : (l & d) === d) {
            d !== 0 && d === Gl && (Ti = !0), y !== null && (y = y.next = {
              lane: 0,
              tag: f.tag,
              payload: f.payload,
              callback: null,
              next: null
            });
            e: {
              var b = e, x = f;
              d = a;
              var A = t;
              switch (x.tag) {
                case 1:
                  if (b = x.payload, typeof b == "function") {
                    g = b.call(A, g, d);
                    break e;
                  }
                  g = b;
                  break e;
                case 3:
                  b.flags = b.flags & -65537 | 128;
                case 0:
                  if (b = x.payload, d = typeof b == "function" ? b.call(A, g, d) : b, d == null) break e;
                  g = oe({}, g, d);
                  break e;
                case 2:
                  nt = !0;
              }
            }
            d = f.callback, d !== null && (e.flags |= 64, m && (e.flags |= 8192), m = o.callbacks, m === null ? o.callbacks = [d] : m.push(d));
          } else
            m = {
              lane: d,
              tag: f.tag,
              payload: f.payload,
              callback: f.callback,
              next: null
            }, y === null ? (n = y = m, i = g) : y = y.next = m, s |= d;
          if (f = f.next, f === null) {
            if (f = o.shared.pending, f === null)
              break;
            m = f, f = m.next, m.next = null, o.lastBaseUpdate = m, o.shared.pending = null;
          }
        } while (!0);
        y === null && (i = g), o.baseState = i, o.firstBaseUpdate = n, o.lastBaseUpdate = y, u === null && (o.shared.lanes = 0), Rt |= s, e.lanes = s, e.memoizedState = g;
      }
    }
    function hp(e, a) {
      if (typeof e != "function")
        throw Error(I(191, e));
      e.call(a);
    }
    function gp(e, a) {
      var t = e.callbacks;
      if (t !== null)
        for (e.callbacks = null, e = 0; e < t.length; e++)
          hp(t[e], a);
    }
    var _l = Oa(null), Ls = Oa(0);
    function Id(e, a) {
      e = tt, $(Ls, e), $(_l, a), tt = e | a.baseLanes;
    }
    function Di() {
      $(Ls, tt), $(_l, _l.current);
    }
    function Sr() {
      tt = Ls.current, Ie(_l), Ie(Ls);
    }
    var ia = Oa(null), ya = null;
    function ct(e) {
      var a = e.alternate;
      $(ce, ce.current & 1), $(ia, e), ya === null && (a === null || _l.current !== null || a.memoizedState !== null) && (ya = e);
    }
    function Bi(e) {
      $(ce, ce.current), $(ia, e), ya === null && (ya = e);
    }
    function Lp(e) {
      e.tag === 22 ? ($(ce, ce.current), $(ia, e), ya === null && (ya = e)) : pt(e);
    }
    function pt() {
      $(ce, ce.current), $(ia, ia.current);
    }
    function ea(e) {
      Ie(ia), ya === e && (ya = null), Ie(ce);
    }
    var ce = Oa(0);
    function ys(e) {
      for (var a = e; a !== null; ) {
        if (a.tag === 13) {
          var t = a.memoizedState;
          if (t !== null && (t = t.dehydrated, t === null || Zi(t) || Qi(t)))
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
    var $a = 0, z = null, Q = null, he = null, ws = !1, zl = !1, $t = !1, bs = 0, Ko = 0, ql = null, mg = 0;
    function ne() {
      throw Error(I(321));
    }
    function Cr(e, a) {
      if (a === null) return !1;
      for (var t = 0; t < a.length && t < e.length; t++)
        if (!fa(e[t], a[t])) return !1;
      return !0;
    }
    function vr(e, a, t, l, o, u) {
      return $a = u, z = a, a.memoizedState = null, a.updateQueue = null, a.lanes = 0, O.H = e === null || e.memoizedState === null ? Kp : Hr, $t = !1, u = t(l, o), $t = !1, zl && (u = wp(
        a,
        t,
        l,
        o
      )), yp(e), u;
    }
    function yp(e) {
      O.H = jo;
      var a = Q !== null && Q.next !== null;
      if ($a = 0, he = Q = z = null, ws = !1, Ko = 0, ql = null, a) throw Error(I(300));
      e === null || ye || (e = e.dependencies, e !== null && hs(e) && (ye = !0));
    }
    function wp(e, a, t, l) {
      z = e;
      var o = 0;
      do {
        if (zl && (ql = null), Ko = 0, zl = !1, 25 <= o) throw Error(I(301));
        if (o += 1, he = Q = null, e.updateQueue != null) {
          var u = e.updateQueue;
          u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
        }
        O.H = jp, u = a(t, l);
      } while (zl);
      return u;
    }
    function hg() {
      var e = O.H, a = e.useState()[0];
      return a = typeof a.then == "function" ? iu(a) : a, e = e.useState()[0], (Q !== null ? Q.memoizedState : null) !== e && (z.flags |= 1024), a;
    }
    function Ir() {
      var e = bs !== 0;
      return bs = 0, e;
    }
    function kr(e, a, t) {
      a.updateQueue = e.updateQueue, a.flags &= -2053, e.lanes &= ~t;
    }
    function Ar(e) {
      if (ws) {
        for (e = e.memoizedState; e !== null; ) {
          var a = e.queue;
          a !== null && (a.pending = null), e = e.next;
        }
        ws = !1;
      }
      $a = 0, he = Q = z = null, zl = !1, Ko = bs = 0, ql = null;
    }
    function Ge() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return he === null ? z.memoizedState = he = e : he = he.next = e, he;
    }
    function pe() {
      if (Q === null) {
        var e = z.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = Q.next;
      var a = he === null ? z.memoizedState : he.next;
      if (a !== null)
        he = a, Q = e;
      else {
        if (e === null)
          throw z.alternate === null ? Error(I(467)) : Error(I(310));
        Q = e, e = {
          memoizedState: Q.memoizedState,
          baseState: Q.baseState,
          baseQueue: Q.baseQueue,
          queue: Q.queue,
          next: null
        }, he === null ? z.memoizedState = he = e : he = he.next = e;
      }
      return he;
    }
    function _s() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function iu(e) {
      var a = Ko;
      return Ko += 1, ql === null && (ql = []), e = cp(ql, e, a), a = z, (he === null ? a.memoizedState : he.next) === null && (a = a.alternate, O.H = a === null || a.memoizedState === null ? Kp : Hr), e;
    }
    function Xs(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return iu(e);
        if (e.$$typeof === Wa) return Re(e);
      }
      throw Error(I(438, String(e)));
    }
    function Mr(e) {
      var a = null, t = z.updateQueue;
      if (t !== null && (a = t.memoCache), a == null) {
        var l = z.alternate;
        l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (a = {
          data: l.data.map(function(o) {
            return o.slice();
          }),
          index: 0
        })));
      }
      if (a == null && (a = { data: [], index: 0 }), t === null && (t = _s(), z.updateQueue = t), t.memoCache = a, t = a.data[a.index], t === void 0)
        for (t = a.data[a.index] = Array(e), l = 0; l < e; l++)
          t[l] = e0;
      return a.index++, t;
    }
    function et(e, a) {
      return typeof a == "function" ? a(e) : a;
    }
    function Ju(e) {
      var a = pe();
      return Tr(a, Q, e);
    }
    function Tr(e, a, t) {
      var l = e.queue;
      if (l === null) throw Error(I(311));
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
        var f = s = null, i = null, n = a, y = !1;
        do {
          var g = n.lane & -536870913;
          if (g !== n.lane ? (F & g) === g : ($a & g) === g) {
            var d = n.revertLane;
            if (d === 0)
              i !== null && (i = i.next = {
                lane: 0,
                revertLane: 0,
                gesture: null,
                action: n.action,
                hasEagerState: n.hasEagerState,
                eagerState: n.eagerState,
                next: null
              }), g === Gl && (y = !0);
            else if (($a & d) === d) {
              n = n.next, d === Gl && (y = !0);
              continue;
            } else
              g = {
                lane: 0,
                revertLane: n.revertLane,
                gesture: null,
                action: n.action,
                hasEagerState: n.hasEagerState,
                eagerState: n.eagerState,
                next: null
              }, i === null ? (f = i = g, s = u) : i = i.next = g, z.lanes |= d, Rt |= d;
            g = n.action, $t && t(u, g), u = n.hasEagerState ? n.eagerState : t(u, g);
          } else
            d = {
              lane: g,
              revertLane: n.revertLane,
              gesture: n.gesture,
              action: n.action,
              hasEagerState: n.hasEagerState,
              eagerState: n.eagerState,
              next: null
            }, i === null ? (f = i = d, s = u) : i = i.next = d, z.lanes |= g, Rt |= g;
          n = n.next;
        } while (n !== null && n !== a);
        if (i === null ? s = u : i.next = f, !fa(u, e.memoizedState) && (ye = !0, y && (t = Hl, t !== null)))
          throw t;
        e.memoizedState = u, e.baseState = s, e.baseQueue = i, l.lastRenderedState = u;
      }
      return o === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
    }
    function Gf(e) {
      var a = pe(), t = a.queue;
      if (t === null) throw Error(I(311));
      t.lastRenderedReducer = e;
      var l = t.dispatch, o = t.pending, u = a.memoizedState;
      if (o !== null) {
        t.pending = null;
        var s = o = o.next;
        do
          u = e(u, s.action), s = s.next;
        while (s !== o);
        fa(u, a.memoizedState) || (ye = !0), a.memoizedState = u, a.baseQueue === null && (a.baseState = u), t.lastRenderedState = u;
      }
      return [u, l];
    }
    function bp(e, a, t) {
      var l = z, o = pe(), u = G;
      if (u) {
        if (t === void 0) throw Error(I(407));
        t = t();
      } else t = a();
      var s = !fa(
        (Q || o).memoizedState,
        t
      );
      if (s && (o.memoizedState = t, ye = !0), o = o.queue, Dr(Cp.bind(null, l, o, e), [
        e
      ]), o.getSnapshot !== a || s || he !== null && he.memoizedState.tag & 1) {
        if (l.flags |= 2048, Xl(
          9,
          { destroy: void 0 },
          Sp.bind(
            null,
            l,
            o,
            t,
            a
          ),
          null
        ), J === null) throw Error(I(349));
        u || ($a & 127) !== 0 || xp(l, a, t);
      }
      return t;
    }
    function xp(e, a, t) {
      e.flags |= 16384, e = { getSnapshot: a, value: t }, a = z.updateQueue, a === null ? (a = _s(), z.updateQueue = a, a.stores = [e]) : (t = a.stores, t === null ? a.stores = [e] : t.push(e));
    }
    function Sp(e, a, t, l) {
      a.value = t, a.getSnapshot = l, vp(a) && Ip(e);
    }
    function Cp(e, a, t) {
      return t(function() {
        vp(a) && Ip(e);
      });
    }
    function vp(e) {
      var a = e.getSnapshot;
      e = e.value;
      try {
        var t = a();
        return !fa(e, t);
      } catch {
        return !0;
      }
    }
    function Ip(e) {
      var a = ol(e, 2);
      a !== null && Ze(a, e, 2);
    }
    function Ri(e) {
      var a = Ge();
      if (typeof e == "function") {
        var t = e;
        if (e = t(), $t) {
          ht(!0);
          try {
            t();
          } finally {
            ht(!1);
          }
        }
      }
      return a.memoizedState = a.baseState = e, a.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: et,
        lastRenderedState: e
      }, a;
    }
    function kp(e, a, t, l) {
      return e.baseState = t, Tr(
        e,
        Q,
        typeof l == "function" ? l : et
      );
    }
    function gg(e, a, t, l, o) {
      if (Ws(e)) throw Error(I(485));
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
        O.T !== null ? t(!0) : u.isTransition = !1, l(u), t = a.pending, t === null ? (u.next = a.pending = u, Ap(a, u)) : (u.next = t.next, a.pending = t.next = u);
      }
    }
    function Ap(e, a) {
      var t = a.action, l = a.payload, o = e.state;
      if (a.isTransition) {
        var u = O.T, s = {};
        O.T = s;
        try {
          var f = t(o, l), i = O.S;
          i !== null && i(s, f), kd(e, a, f);
        } catch (n) {
          Ei(e, a, n);
        } finally {
          u !== null && s.types !== null && (u.types = s.types), O.T = u;
        }
      } else
        try {
          u = t(o, l), kd(e, a, u);
        } catch (n) {
          Ei(e, a, n);
        }
    }
    function kd(e, a, t) {
      t !== null && typeof t == "object" && typeof t.then == "function" ? t.then(
        function(l) {
          Ad(e, a, l);
        },
        function(l) {
          return Ei(e, a, l);
        }
      ) : Ad(e, a, t);
    }
    function Ad(e, a, t) {
      a.status = "fulfilled", a.value = t, Mp(a), e.state = t, a = e.pending, a !== null && (t = a.next, t === a ? e.pending = null : (t = t.next, a.next = t, Ap(e, t)));
    }
    function Ei(e, a, t) {
      var l = e.pending;
      if (e.pending = null, l !== null) {
        l = l.next;
        do
          a.status = "rejected", a.reason = t, Mp(a), a = a.next;
        while (a !== l);
      }
      e.action = null;
    }
    function Mp(e) {
      e = e.listeners;
      for (var a = 0; a < e.length; a++) (0, e[a])();
    }
    function Tp(e, a) {
      return a;
    }
    function Md(e, a) {
      if (G) {
        var t = J.formState;
        if (t !== null) {
          e: {
            var l = z;
            if (G) {
              if (le) {
                a: {
                  for (var o = le, u = La; o.nodeType !== 8; ) {
                    if (!u) {
                      o = null;
                      break a;
                    }
                    if (o = wa(
                      o.nextSibling
                    ), o === null) {
                      o = null;
                      break a;
                    }
                  }
                  u = o.data, o = u === "F!" || u === "F" ? o : null;
                }
                if (o) {
                  le = wa(
                    o.nextSibling
                  ), l = o.data === "F!";
                  break e;
                }
              }
              Dt(l);
            }
            l = !1;
          }
          l && (a = t[0]);
        }
      }
      return t = Ge(), t.memoizedState = t.baseState = a, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Tp,
        lastRenderedState: a
      }, t.queue = l, t = Vp.bind(
        null,
        z,
        l
      ), l.dispatch = t, l = Ri(!1), u = Or.bind(
        null,
        z,
        !1,
        l.queue
      ), l = Ge(), o = {
        state: a,
        dispatch: null,
        action: e,
        pending: null
      }, l.queue = o, t = gg.bind(
        null,
        z,
        o,
        u,
        t
      ), o.dispatch = t, l.memoizedState = e, [a, t, !1];
    }
    function Td(e) {
      var a = pe();
      return Dp(a, Q, e);
    }
    function Dp(e, a, t) {
      if (a = Tr(
        e,
        a,
        Tp
      )[0], e = Ju(et)[0], typeof a == "object" && a !== null && typeof a.then == "function")
        try {
          var l = iu(a);
        } catch (s) {
          throw s === $l ? Gs : s;
        }
      else l = a;
      a = pe();
      var o = a.queue, u = o.dispatch;
      return t !== a.memoizedState && (z.flags |= 2048, Xl(
        9,
        { destroy: void 0 },
        Lg.bind(null, o, t),
        null
      )), [l, u, e];
    }
    function Lg(e, a) {
      e.action = a;
    }
    function Dd(e) {
      var a = pe(), t = Q;
      if (t !== null)
        return Dp(a, t, e);
      pe(), a = a.memoizedState, t = pe();
      var l = t.queue.dispatch;
      return t.memoizedState = e, [a, l, !1];
    }
    function Xl(e, a, t, l) {
      return e = { tag: e, create: t, deps: l, inst: a, next: null }, a = z.updateQueue, a === null && (a = _s(), z.updateQueue = a), t = a.lastEffect, t === null ? a.lastEffect = e.next = e : (l = t.next, t.next = e, e.next = l, a.lastEffect = e), e;
    }
    function Bp() {
      return pe().memoizedState;
    }
    function $u(e, a, t, l) {
      var o = Ge();
      z.flags |= e, o.memoizedState = Xl(
        1 | a,
        { destroy: void 0 },
        t,
        l === void 0 ? null : l
      );
    }
    function Vs(e, a, t, l) {
      var o = pe();
      l = l === void 0 ? null : l;
      var u = o.memoizedState.inst;
      Q !== null && l !== null && Cr(l, Q.memoizedState.deps) ? o.memoizedState = Xl(a, u, t, l) : (z.flags |= e, o.memoizedState = Xl(
        1 | a,
        u,
        t,
        l
      ));
    }
    function Bd(e, a) {
      $u(8390656, 8, e, a);
    }
    function Dr(e, a) {
      Vs(2048, 8, e, a);
    }
    function yg(e) {
      z.flags |= 4;
      var a = z.updateQueue;
      if (a === null)
        a = _s(), z.updateQueue = a, a.events = [e];
      else {
        var t = a.events;
        t === null ? a.events = [e] : t.push(e);
      }
    }
    function Rp(e) {
      var a = pe().memoizedState;
      return yg({ ref: a, nextImpl: e }), function() {
        if ((V & 2) !== 0) throw Error(I(440));
        return a.impl.apply(void 0, arguments);
      };
    }
    function Ep(e, a) {
      return Vs(4, 2, e, a);
    }
    function Op(e, a) {
      return Vs(4, 4, e, a);
    }
    function Hp(e, a) {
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
    function Up(e, a, t) {
      t = t != null ? t.concat([e]) : null, Vs(4, 4, Hp.bind(null, a, e), t);
    }
    function Br() {
    }
    function zp(e, a) {
      var t = pe();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      return a !== null && Cr(a, l[1]) ? l[0] : (t.memoizedState = [e, a], e);
    }
    function qp(e, a) {
      var t = pe();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      if (a !== null && Cr(a, l[1]))
        return l[0];
      if (l = e(), $t) {
        ht(!0);
        try {
          e();
        } finally {
          ht(!1);
        }
      }
      return t.memoizedState = [l, a], l;
    }
    function Rr(e, a, t) {
      return t === void 0 || ($a & 1073741824) !== 0 && (F & 261930) === 0 ? e.memoizedState = a : (e.memoizedState = t, e = km(), z.lanes |= e, Rt |= e, t);
    }
    function Np(e, a, t, l) {
      return fa(t, a) ? t : _l.current !== null ? (e = Rr(e, t, l), fa(e, a) || (ye = !0), e) : ($a & 42) === 0 || ($a & 1073741824) !== 0 && (F & 261930) === 0 ? (ye = !0, e.memoizedState = t) : (e = km(), z.lanes |= e, Rt |= e, a);
    }
    function Pp(e, a, t, l, o) {
      var u = W.p;
      W.p = u !== 0 && 8 > u ? u : 8;
      var s = O.T, f = {};
      O.T = f, Or(e, !1, a, t);
      try {
        var i = o(), n = O.S;
        if (n !== null && n(f, i), i !== null && typeof i == "object" && typeof i.then == "function") {
          var y = pg(
            i,
            l
          );
          Ho(
            e,
            a,
            y,
            sa(e)
          );
        } else
          Ho(
            e,
            a,
            l,
            sa(e)
          );
      } catch (g) {
        Ho(
          e,
          a,
          { then: function() {
          }, status: "rejected", reason: g },
          sa()
        );
      } finally {
        W.p = u, s !== null && f.types !== null && (s.types = f.types), O.T = s;
      }
    }
    function wg() {
    }
    function Oi(e, a, t, l) {
      if (e.tag !== 5) throw Error(I(476));
      var o = Fp(e).queue;
      Pp(
        e,
        o,
        a,
        Vt,
        t === null ? wg : function() {
          return Gp(e), t(l);
        }
      );
    }
    function Fp(e) {
      var a = e.memoizedState;
      if (a !== null) return a;
      a = {
        memoizedState: Vt,
        baseState: Vt,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: et,
          lastRenderedState: Vt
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
          lastRenderedReducer: et,
          lastRenderedState: t
        },
        next: null
      }, e.memoizedState = a, e = e.alternate, e !== null && (e.memoizedState = a), a;
    }
    function Gp(e) {
      var a = Fp(e);
      a.next === null && (a = e.alternate.memoizedState), Ho(
        e,
        a.next.queue,
        {},
        sa()
      );
    }
    function Er() {
      return Re(Jo);
    }
    function _p() {
      return pe().memoizedState;
    }
    function Xp() {
      return pe().memoizedState;
    }
    function bg(e) {
      for (var a = e.return; a !== null; ) {
        switch (a.tag) {
          case 24:
          case 3:
            var t = sa();
            e = St(t);
            var l = Ct(a, e, t);
            l !== null && (Ze(l, a, t), Ro(l, a, t)), a = { cache: yr() }, e.payload = a;
            return;
        }
        a = a.return;
      }
    }
    function xg(e, a, t) {
      var l = sa();
      t = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Ws(e) ? Wp(a, t) : (t = mr(e, a, t, l), t !== null && (Ze(t, e, l), Yp(t, a, l)));
    }
    function Vp(e, a, t) {
      var l = sa();
      Ho(e, a, t, l);
    }
    function Ho(e, a, t, l) {
      var o = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (Ws(e)) Wp(a, o);
      else {
        var u = e.alternate;
        if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = a.lastRenderedReducer, u !== null))
          try {
            var s = a.lastRenderedState, f = u(s, t);
            if (o.hasEagerState = !0, o.eagerState = f, fa(f, s))
              return Fs(e, a, o, 0), J === null && Ps(), !1;
          } catch {
          }
        if (t = mr(e, a, o, l), t !== null)
          return Ze(t, e, l), Yp(t, a, l), !0;
      }
      return !1;
    }
    function Or(e, a, t, l) {
      if (l = {
        lane: 2,
        revertLane: _r(),
        gesture: null,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Ws(e)) {
        if (a) throw Error(I(479));
      } else
        a = mr(
          e,
          t,
          l,
          2
        ), a !== null && Ze(a, e, 2);
    }
    function Ws(e) {
      var a = e.alternate;
      return e === z || a !== null && a === z;
    }
    function Wp(e, a) {
      zl = ws = !0;
      var t = e.pending;
      t === null ? a.next = a : (a.next = t.next, t.next = a), e.pending = a;
    }
    function Yp(e, a, t) {
      if ((t & 4194048) !== 0) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, Rc(e, t);
      }
    }
    var jo = {
      readContext: Re,
      use: Xs,
      useCallback: ne,
      useContext: ne,
      useEffect: ne,
      useImperativeHandle: ne,
      useLayoutEffect: ne,
      useInsertionEffect: ne,
      useMemo: ne,
      useReducer: ne,
      useRef: ne,
      useState: ne,
      useDebugValue: ne,
      useDeferredValue: ne,
      useTransition: ne,
      useSyncExternalStore: ne,
      useId: ne,
      useHostTransitionStatus: ne,
      useFormState: ne,
      useActionState: ne,
      useOptimistic: ne,
      useMemoCache: ne,
      useCacheRefresh: ne
    };
    jo.useEffectEvent = ne;
    var Kp = {
      readContext: Re,
      use: Xs,
      useCallback: function(e, a) {
        return Ge().memoizedState = [
          e,
          a === void 0 ? null : a
        ], e;
      },
      useContext: Re,
      useEffect: Bd,
      useImperativeHandle: function(e, a, t) {
        t = t != null ? t.concat([e]) : null, $u(
          4194308,
          4,
          Hp.bind(null, a, e),
          t
        );
      },
      useLayoutEffect: function(e, a) {
        return $u(4194308, 4, e, a);
      },
      useInsertionEffect: function(e, a) {
        $u(4, 2, e, a);
      },
      useMemo: function(e, a) {
        var t = Ge();
        a = a === void 0 ? null : a;
        var l = e();
        if ($t) {
          ht(!0);
          try {
            e();
          } finally {
            ht(!1);
          }
        }
        return t.memoizedState = [l, a], l;
      },
      useReducer: function(e, a, t) {
        var l = Ge();
        if (t !== void 0) {
          var o = t(a);
          if ($t) {
            ht(!0);
            try {
              t(a);
            } finally {
              ht(!1);
            }
          }
        } else o = a;
        return l.memoizedState = l.baseState = o, e = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: o
        }, l.queue = e, e = e.dispatch = xg.bind(
          null,
          z,
          e
        ), [l.memoizedState, e];
      },
      useRef: function(e) {
        var a = Ge();
        return e = { current: e }, a.memoizedState = e;
      },
      useState: function(e) {
        e = Ri(e);
        var a = e.queue, t = Vp.bind(null, z, a);
        return a.dispatch = t, [e.memoizedState, t];
      },
      useDebugValue: Br,
      useDeferredValue: function(e, a) {
        var t = Ge();
        return Rr(t, e, a);
      },
      useTransition: function() {
        var e = Ri(!1);
        return e = Pp.bind(
          null,
          z,
          e.queue,
          !0,
          !1
        ), Ge().memoizedState = e, [!1, e];
      },
      useSyncExternalStore: function(e, a, t) {
        var l = z, o = Ge();
        if (G) {
          if (t === void 0)
            throw Error(I(407));
          t = t();
        } else {
          if (t = a(), J === null)
            throw Error(I(349));
          (F & 127) !== 0 || xp(l, a, t);
        }
        o.memoizedState = t;
        var u = { value: t, getSnapshot: a };
        return o.queue = u, Bd(Cp.bind(null, l, u, e), [
          e
        ]), l.flags |= 2048, Xl(
          9,
          { destroy: void 0 },
          Sp.bind(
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
        var e = Ge(), a = J.identifierPrefix;
        if (G) {
          var t = Ba, l = Da;
          t = (l & ~(1 << 32 - ua(l) - 1)).toString(32) + t, a = "_" + a + "R_" + t, t = bs++, 0 < t && (a += "H" + t.toString(32)), a += "_";
        } else
          t = mg++, a = "_" + a + "r_" + t.toString(32) + "_";
        return e.memoizedState = a;
      },
      useHostTransitionStatus: Er,
      useFormState: Md,
      useActionState: Md,
      useOptimistic: function(e) {
        var a = Ge();
        a.memoizedState = a.baseState = e;
        var t = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null
        };
        return a.queue = t, a = Or.bind(
          null,
          z,
          !0,
          t
        ), t.dispatch = a, [e, a];
      },
      useMemoCache: Mr,
      useCacheRefresh: function() {
        return Ge().memoizedState = bg.bind(
          null,
          z
        );
      },
      useEffectEvent: function(e) {
        var a = Ge(), t = { impl: e };
        return a.memoizedState = t, function() {
          if ((V & 2) !== 0)
            throw Error(I(440));
          return t.impl.apply(void 0, arguments);
        };
      }
    }, Hr = {
      readContext: Re,
      use: Xs,
      useCallback: zp,
      useContext: Re,
      useEffect: Dr,
      useImperativeHandle: Up,
      useInsertionEffect: Ep,
      useLayoutEffect: Op,
      useMemo: qp,
      useReducer: Ju,
      useRef: Bp,
      useState: function() {
        return Ju(et);
      },
      useDebugValue: Br,
      useDeferredValue: function(e, a) {
        var t = pe();
        return Np(
          t,
          Q.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = Ju(et)[0], a = pe().memoizedState;
        return [
          typeof e == "boolean" ? e : iu(e),
          a
        ];
      },
      useSyncExternalStore: bp,
      useId: _p,
      useHostTransitionStatus: Er,
      useFormState: Td,
      useActionState: Td,
      useOptimistic: function(e, a) {
        var t = pe();
        return kp(t, Q, e, a);
      },
      useMemoCache: Mr,
      useCacheRefresh: Xp
    };
    Hr.useEffectEvent = Rp;
    var jp = {
      readContext: Re,
      use: Xs,
      useCallback: zp,
      useContext: Re,
      useEffect: Dr,
      useImperativeHandle: Up,
      useInsertionEffect: Ep,
      useLayoutEffect: Op,
      useMemo: qp,
      useReducer: Gf,
      useRef: Bp,
      useState: function() {
        return Gf(et);
      },
      useDebugValue: Br,
      useDeferredValue: function(e, a) {
        var t = pe();
        return Q === null ? Rr(t, e, a) : Np(
          t,
          Q.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = Gf(et)[0], a = pe().memoizedState;
        return [
          typeof e == "boolean" ? e : iu(e),
          a
        ];
      },
      useSyncExternalStore: bp,
      useId: _p,
      useHostTransitionStatus: Er,
      useFormState: Dd,
      useActionState: Dd,
      useOptimistic: function(e, a) {
        var t = pe();
        return Q !== null ? kp(t, Q, e, a) : (t.baseState = e, [e, t.queue.dispatch]);
      },
      useMemoCache: Mr,
      useCacheRefresh: Xp
    };
    jp.useEffectEvent = Rp;
    function _f(e, a, t, l) {
      a = e.memoizedState, t = t(l, a), t = t == null ? a : oe({}, a, t), e.memoizedState = t, e.lanes === 0 && (e.updateQueue.baseState = t);
    }
    var Hi = {
      enqueueSetState: function(e, a, t) {
        e = e._reactInternals;
        var l = sa(), o = St(l);
        o.payload = a, t != null && (o.callback = t), a = Ct(e, o, l), a !== null && (Ze(a, e, l), Ro(a, e, l));
      },
      enqueueReplaceState: function(e, a, t) {
        e = e._reactInternals;
        var l = sa(), o = St(l);
        o.tag = 1, o.payload = a, t != null && (o.callback = t), a = Ct(e, o, l), a !== null && (Ze(a, e, l), Ro(a, e, l));
      },
      enqueueForceUpdate: function(e, a) {
        e = e._reactInternals;
        var t = sa(), l = St(t);
        l.tag = 2, a != null && (l.callback = a), a = Ct(e, l, t), a !== null && (Ze(a, e, t), Ro(a, e, t));
      }
    };
    function Rd(e, a, t, l, o, u, s) {
      return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, s) : a.prototype && a.prototype.isPureReactComponent ? !Xo(t, l) || !Xo(o, u) : !0;
    }
    function Ed(e, a, t, l) {
      e = a.state, typeof a.componentWillReceiveProps == "function" && a.componentWillReceiveProps(t, l), typeof a.UNSAFE_componentWillReceiveProps == "function" && a.UNSAFE_componentWillReceiveProps(t, l), a.state !== e && Hi.enqueueReplaceState(a, a.state, null);
    }
    function el(e, a) {
      var t = a;
      if ("ref" in a) {
        t = {};
        for (var l in a)
          l !== "ref" && (t[l] = a[l]);
      }
      if (e = e.defaultProps) {
        t === a && (t = oe({}, t));
        for (var o in e)
          t[o] === void 0 && (t[o] = e[o]);
      }
      return t;
    }
    function Zp(e) {
      cs(e);
    }
    function Qp(e) {
      console.error(e);
    }
    function Jp(e) {
      cs(e);
    }
    function xs(e, a) {
      try {
        var t = e.onUncaughtError;
        t(a.value, { componentStack: a.stack });
      } catch (l) {
        setTimeout(function() {
          throw l;
        });
      }
    }
    function Od(e, a, t) {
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
    function Ui(e, a, t) {
      return t = St(t), t.tag = 3, t.payload = { element: null }, t.callback = function() {
        xs(e, a);
      }, t;
    }
    function $p(e) {
      return e = St(e), e.tag = 3, e;
    }
    function em(e, a, t, l) {
      var o = t.type.getDerivedStateFromError;
      if (typeof o == "function") {
        var u = l.value;
        e.payload = function() {
          return o(u);
        }, e.callback = function() {
          Od(a, t, l);
        };
      }
      var s = t.stateNode;
      s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
        Od(a, t, l), typeof o != "function" && (vt === null ? vt = /* @__PURE__ */ new Set([this]) : vt.add(this));
        var f = l.stack;
        this.componentDidCatch(l.value, {
          componentStack: f !== null ? f : ""
        });
      });
    }
    function Sg(e, a, t, l, o) {
      if (t.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
        if (a = t.alternate, a !== null && Jl(
          a,
          t,
          o,
          !0
        ), t = ia.current, t !== null) {
          switch (t.tag) {
            case 31:
            case 13:
              return ya === null ? ks() : t.alternate === null && de === 0 && (de = 3), t.flags &= -257, t.flags |= 65536, t.lanes = o, l === gs ? t.flags |= 16384 : (a = t.updateQueue, a === null ? t.updateQueue = /* @__PURE__ */ new Set([l]) : a.add(l), ei(e, l, o)), !1;
            case 22:
              return t.flags |= 65536, l === gs ? t.flags |= 16384 : (a = t.updateQueue, a === null ? (a = {
                transitions: null,
                markerInstances: null,
                retryQueue: /* @__PURE__ */ new Set([l])
              }, t.updateQueue = a) : (t = a.retryQueue, t === null ? a.retryQueue = /* @__PURE__ */ new Set([l]) : t.add(l)), ei(e, l, o)), !1;
          }
          throw Error(I(435, t.tag));
        }
        return ei(e, l, o), ks(), !1;
      }
      if (G)
        return a = ia.current, a !== null ? ((a.flags & 65536) === 0 && (a.flags |= 256), a.flags |= 65536, a.lanes = o, l !== Ci && (e = Error(I(422), { cause: l }), Wo(ga(e, t)))) : (l !== Ci && (a = Error(I(423), {
          cause: l
        }), Wo(
          ga(a, t)
        )), e = e.current.alternate, e.flags |= 65536, o &= -o, e.lanes |= o, l = ga(l, t), o = Ui(
          e.stateNode,
          l,
          o
        ), Ff(e, o), de !== 4 && (de = 2)), !1;
      var u = Error(I(520), { cause: l });
      if (u = ga(u, t), qo === null ? qo = [u] : qo.push(u), de !== 4 && (de = 2), a === null) return !0;
      l = ga(l, t), t = a;
      do {
        switch (t.tag) {
          case 3:
            return t.flags |= 65536, e = o & -o, t.lanes |= e, e = Ui(t.stateNode, l, e), Ff(t, e), !1;
          case 1:
            if (a = t.type, u = t.stateNode, (t.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (vt === null || !vt.has(u))))
              return t.flags |= 65536, o &= -o, t.lanes |= o, o = $p(o), em(
                o,
                e,
                t,
                l
              ), Ff(t, o), !1;
        }
        t = t.return;
      } while (t !== null);
      return !1;
    }
    var Ur = Error(I(461)), ye = !1;
    function Te(e, a, t, l) {
      a.child = e === null ? mp(a, null, t, l) : Jt(
        a,
        e.child,
        t,
        l
      );
    }
    function Hd(e, a, t, l, o) {
      t = t.render;
      var u = a.ref;
      if ("ref" in l) {
        var s = {};
        for (var f in l)
          f !== "ref" && (s[f] = l[f]);
      } else s = l;
      return Qt(a), l = vr(
        e,
        a,
        t,
        s,
        u,
        o
      ), f = Ir(), e !== null && !ye ? (kr(e, a, o), at(e, a, o)) : (G && f && gr(a), a.flags |= 1, Te(e, a, l, o), a.child);
    }
    function Ud(e, a, t, l, o) {
      if (e === null) {
        var u = t.type;
        return typeof u == "function" && !hr(u) && u.defaultProps === void 0 && t.compare === null ? (a.tag = 15, a.type = u, am(
          e,
          a,
          u,
          l,
          o
        )) : (e = Zu(
          t.type,
          null,
          l,
          a,
          a.mode,
          o
        ), e.ref = a.ref, e.return = a, a.child = e);
      }
      if (u = e.child, !zr(e, o)) {
        var s = u.memoizedProps;
        if (t = t.compare, t = t !== null ? t : Xo, t(s, l) && e.ref === a.ref)
          return at(e, a, o);
      }
      return a.flags |= 1, e = ja(u, l), e.ref = a.ref, e.return = a, a.child = e;
    }
    function am(e, a, t, l, o) {
      if (e !== null) {
        var u = e.memoizedProps;
        if (Xo(u, l) && e.ref === a.ref)
          if (ye = !1, a.pendingProps = l = u, zr(e, o))
            (e.flags & 131072) !== 0 && (ye = !0);
          else
            return a.lanes = e.lanes, at(e, a, o);
      }
      return zi(
        e,
        a,
        t,
        l,
        o
      );
    }
    function tm(e, a, t, l) {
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
          return zd(
            e,
            a,
            u,
            t,
            l
          );
        }
        if ((t & 536870912) !== 0)
          a.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Qu(
            a,
            u !== null ? u.cachePool : null
          ), u !== null ? Id(a, u) : Di(), Lp(a);
        else
          return l = a.lanes = 536870912, zd(
            e,
            a,
            u !== null ? u.baseLanes | t : t,
            t,
            l
          );
      } else
        u !== null ? (Qu(a, u.cachePool), Id(a, u), pt(a), a.memoizedState = null) : (e !== null && Qu(a, null), Di(), pt(a));
      return Te(e, a, o, t), a.child;
    }
    function ko(e, a) {
      return e !== null && e.tag === 22 || a.stateNode !== null || (a.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), a.sibling;
    }
    function zd(e, a, t, l, o) {
      var u = wr();
      return u = u === null ? null : { parent: Le._currentValue, pool: u }, a.memoizedState = {
        baseLanes: t,
        cachePool: u
      }, e !== null && Qu(a, null), Di(), Lp(a), e !== null && Jl(e, a, l, !0), a.childLanes = o, null;
    }
    function es(e, a) {
      return a = Ss(
        { mode: a.mode, children: a.children },
        e.mode
      ), a.ref = e.ref, e.child = a, a.return = e, a;
    }
    function qd(e, a, t) {
      return Jt(a, e.child, null, t), e = es(a, a.pendingProps), e.flags |= 2, ea(a), a.memoizedState = null, e;
    }
    function Cg(e, a, t) {
      var l = a.pendingProps, o = (a.flags & 128) !== 0;
      if (a.flags &= -129, e === null) {
        if (G) {
          if (l.mode === "hidden")
            return e = es(a, l), a.lanes = 536870912, ko(null, e);
          if (Bi(a), (e = le) ? (e = Km(
            e,
            La
          ), e = e !== null && e.data === "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: Tt !== null ? { id: Da, overflow: Ba } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = fp(e), t.return = a, a.child = t, Be = a, le = null)) : e = null, e === null) throw Dt(a);
          return a.lanes = 536870912, null;
        }
        return es(a, l);
      }
      var u = e.memoizedState;
      if (u !== null) {
        var s = u.dehydrated;
        if (Bi(a), o)
          if (a.flags & 256)
            a.flags &= -257, a = qd(
              e,
              a,
              t
            );
          else if (a.memoizedState !== null)
            a.child = e.child, a.flags |= 128, a = null;
          else throw Error(I(558));
        else if (ye || Jl(e, a, t, !1), o = (t & e.childLanes) !== 0, ye || o) {
          if (l = J, l !== null && (s = Ec(l, t), s !== 0 && s !== u.retryLane))
            throw u.retryLane = s, ol(e, s), Ze(l, e, s), Ur;
          ks(), a = qd(
            e,
            a,
            t
          );
        } else
          e = u.treeContext, le = wa(s.nextSibling), Be = a, G = !0, xt = null, La = !1, e !== null && rp(a, e), a = es(a, l), a.flags |= 4096;
        return a;
      }
      return e = ja(e.child, {
        mode: l.mode,
        children: l.children
      }), e.ref = a.ref, a.child = e, e.return = a, e;
    }
    function as(e, a) {
      var t = a.ref;
      if (t === null)
        e !== null && e.ref !== null && (a.flags |= 4194816);
      else {
        if (typeof t != "function" && typeof t != "object")
          throw Error(I(284));
        (e === null || e.ref !== t) && (a.flags |= 4194816);
      }
    }
    function zi(e, a, t, l, o) {
      return Qt(a), t = vr(
        e,
        a,
        t,
        l,
        void 0,
        o
      ), l = Ir(), e !== null && !ye ? (kr(e, a, o), at(e, a, o)) : (G && l && gr(a), a.flags |= 1, Te(e, a, t, o), a.child);
    }
    function Nd(e, a, t, l, o, u) {
      return Qt(a), a.updateQueue = null, t = wp(
        a,
        l,
        t,
        o
      ), yp(e), l = Ir(), e !== null && !ye ? (kr(e, a, u), at(e, a, u)) : (G && l && gr(a), a.flags |= 1, Te(e, a, t, u), a.child);
    }
    function Pd(e, a, t, l, o) {
      if (Qt(a), a.stateNode === null) {
        var u = Ml, s = t.contextType;
        typeof s == "object" && s !== null && (u = Re(s)), u = new t(l, u), a.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Hi, a.stateNode = u, u._reactInternals = a, u = a.stateNode, u.props = l, u.state = a.memoizedState, u.refs = {}, xr(a), s = t.contextType, u.context = typeof s == "object" && s !== null ? Re(s) : Ml, u.state = a.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (_f(
          a,
          t,
          s,
          l
        ), u.state = a.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (s = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), s !== u.state && Hi.enqueueReplaceState(u, u.state, null), Oo(a, l, u, o), Eo(), u.state = a.memoizedState), typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !0;
      } else if (e === null) {
        u = a.stateNode;
        var f = a.memoizedProps, i = el(t, f);
        u.props = i;
        var n = u.context, y = t.contextType;
        s = Ml, typeof y == "object" && y !== null && (s = Re(y));
        var g = t.getDerivedStateFromProps;
        y = typeof g == "function" || typeof u.getSnapshotBeforeUpdate == "function", f = a.pendingProps !== f, y || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f || n !== s) && Ed(
          a,
          u,
          l,
          s
        ), nt = !1;
        var d = a.memoizedState;
        u.state = d, Oo(a, l, u, o), Eo(), n = a.memoizedState, f || d !== n || nt ? (typeof g == "function" && (_f(
          a,
          t,
          g,
          l
        ), n = a.memoizedState), (i = nt || Rd(
          a,
          t,
          i,
          l,
          d,
          n,
          s
        )) ? (y || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (a.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), a.memoizedProps = l, a.memoizedState = n), u.props = l, u.state = n, u.context = s, l = i) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !1);
      } else {
        u = a.stateNode, Mi(e, a), s = a.memoizedProps, y = el(t, s), u.props = y, g = a.pendingProps, d = u.context, n = t.contextType, i = Ml, typeof n == "object" && n !== null && (i = Re(n)), f = t.getDerivedStateFromProps, (n = typeof f == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s !== g || d !== i) && Ed(
          a,
          u,
          l,
          i
        ), nt = !1, d = a.memoizedState, u.state = d, Oo(a, l, u, o), Eo();
        var m = a.memoizedState;
        s !== g || d !== m || nt || e !== null && e.dependencies !== null && hs(e.dependencies) ? (typeof f == "function" && (_f(
          a,
          t,
          f,
          l
        ), m = a.memoizedState), (y = nt || Rd(
          a,
          t,
          y,
          l,
          d,
          m,
          i
        ) || e !== null && e.dependencies !== null && hs(e.dependencies)) ? (n || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, m, i), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
          l,
          m,
          i
        )), typeof u.componentDidUpdate == "function" && (a.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (a.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && d === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && d === e.memoizedState || (a.flags |= 1024), a.memoizedProps = l, a.memoizedState = m), u.props = l, u.state = m, u.context = i, l = y) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && d === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && d === e.memoizedState || (a.flags |= 1024), l = !1);
      }
      return u = l, as(e, a), l = (a.flags & 128) !== 0, u || l ? (u = a.stateNode, t = l && typeof t.getDerivedStateFromError != "function" ? null : u.render(), a.flags |= 1, e !== null && l ? (a.child = Jt(
        a,
        e.child,
        null,
        o
      ), a.child = Jt(
        a,
        null,
        t,
        o
      )) : Te(e, a, t, o), a.memoizedState = u.state, e = a.child) : e = at(
        e,
        a,
        o
      ), e;
    }
    function Fd(e, a, t, l) {
      return Zt(), a.flags |= 256, Te(e, a, t, l), a.child;
    }
    var Xf = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    };
    function Vf(e) {
      return { baseLanes: e, cachePool: dp() };
    }
    function Wf(e, a, t) {
      return e = e !== null ? e.childLanes & ~t : 0, a && (e |= ta), e;
    }
    function lm(e, a, t) {
      var l = a.pendingProps, o = !1, u = (a.flags & 128) !== 0, s;
      if ((s = u) || (s = e !== null && e.memoizedState === null ? !1 : (ce.current & 2) !== 0), s && (o = !0, a.flags &= -129), s = (a.flags & 32) !== 0, a.flags &= -33, e === null) {
        if (G) {
          if (o ? ct(a) : pt(a), (e = le) ? (e = Km(
            e,
            La
          ), e = e !== null && e.data !== "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: Tt !== null ? { id: Da, overflow: Ba } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = fp(e), t.return = a, a.child = t, Be = a, le = null)) : e = null, e === null) throw Dt(a);
          return Qi(e) ? a.lanes = 32 : a.lanes = 536870912, null;
        }
        var f = l.children;
        return l = l.fallback, o ? (pt(a), o = a.mode, f = Ss(
          { mode: "hidden", children: f },
          o
        ), l = Wt(
          l,
          o,
          t,
          null
        ), f.return = a, l.return = a, f.sibling = l, a.child = f, l = a.child, l.memoizedState = Vf(t), l.childLanes = Wf(
          e,
          s,
          t
        ), a.memoizedState = Xf, ko(null, l)) : (ct(a), qi(a, f));
      }
      var i = e.memoizedState;
      if (i !== null && (f = i.dehydrated, f !== null)) {
        if (u)
          a.flags & 256 ? (ct(a), a.flags &= -257, a = Yf(
            e,
            a,
            t
          )) : a.memoizedState !== null ? (pt(a), a.child = e.child, a.flags |= 128, a = null) : (pt(a), f = l.fallback, o = a.mode, l = Ss(
            { mode: "visible", children: l.children },
            o
          ), f = Wt(
            f,
            o,
            t,
            null
          ), f.flags |= 2, l.return = a, f.return = a, l.sibling = f, a.child = l, Jt(
            a,
            e.child,
            null,
            t
          ), l = a.child, l.memoizedState = Vf(t), l.childLanes = Wf(
            e,
            s,
            t
          ), a.memoizedState = Xf, a = ko(null, l));
        else if (ct(a), Qi(f)) {
          if (s = f.nextSibling && f.nextSibling.dataset, s) var n = s.dgst;
          s = n, l = Error(I(419)), l.stack = "", l.digest = s, Wo({ value: l, source: null, stack: null }), a = Yf(
            e,
            a,
            t
          );
        } else if (ye || Jl(e, a, t, !1), s = (t & e.childLanes) !== 0, ye || s) {
          if (s = J, s !== null && (l = Ec(s, t), l !== 0 && l !== i.retryLane))
            throw i.retryLane = l, ol(e, l), Ze(s, e, l), Ur;
          Zi(f) || ks(), a = Yf(
            e,
            a,
            t
          );
        } else
          Zi(f) ? (a.flags |= 192, a.child = e.child, a = null) : (e = i.treeContext, le = wa(
            f.nextSibling
          ), Be = a, G = !0, xt = null, La = !1, e !== null && rp(a, e), a = qi(
            a,
            l.children
          ), a.flags |= 4096);
        return a;
      }
      return o ? (pt(a), f = l.fallback, o = a.mode, i = e.child, n = i.sibling, l = ja(i, {
        mode: "hidden",
        children: l.children
      }), l.subtreeFlags = i.subtreeFlags & 65011712, n !== null ? f = ja(
        n,
        f
      ) : (f = Wt(
        f,
        o,
        t,
        null
      ), f.flags |= 2), f.return = a, l.return = a, l.sibling = f, a.child = l, ko(null, l), l = a.child, f = e.child.memoizedState, f === null ? f = Vf(t) : (o = f.cachePool, o !== null ? (i = Le._currentValue, o = o.parent !== i ? { parent: i, pool: i } : o) : o = dp(), f = {
        baseLanes: f.baseLanes | t,
        cachePool: o
      }), l.memoizedState = f, l.childLanes = Wf(
        e,
        s,
        t
      ), a.memoizedState = Xf, ko(e.child, l)) : (ct(a), t = e.child, e = t.sibling, t = ja(t, {
        mode: "visible",
        children: l.children
      }), t.return = a, t.sibling = null, e !== null && (s = a.deletions, s === null ? (a.deletions = [e], a.flags |= 16) : s.push(e)), a.child = t, a.memoizedState = null, t);
    }
    function qi(e, a) {
      return a = Ss(
        { mode: "visible", children: a },
        e.mode
      ), a.return = e, e.child = a;
    }
    function Ss(e, a) {
      return e = aa(22, e, null, a), e.lanes = 0, e;
    }
    function Yf(e, a, t) {
      return Jt(a, e.child, null, t), e = qi(
        a,
        a.pendingProps.children
      ), e.flags |= 2, a.memoizedState = null, e;
    }
    function Gd(e, a, t) {
      e.lanes |= a;
      var l = e.alternate;
      l !== null && (l.lanes |= a), Ii(e.return, a, t);
    }
    function Kf(e, a, t, l, o, u) {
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
    function om(e, a, t) {
      var l = a.pendingProps, o = l.revealOrder, u = l.tail;
      l = l.children;
      var s = ce.current, f = (s & 2) !== 0;
      if (f ? (s = s & 1 | 2, a.flags |= 128) : s &= 1, $(ce, s), Te(e, a, l, t), l = G ? Vo : 0, !f && e !== null && (e.flags & 128) !== 0)
        e: for (e = a.child; e !== null; ) {
          if (e.tag === 13)
            e.memoizedState !== null && Gd(e, t, a);
          else if (e.tag === 19)
            Gd(e, t, a);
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
            e = t.alternate, e !== null && ys(e) === null && (o = t), t = t.sibling;
          t = o, t === null ? (o = a.child, a.child = null) : (o = t.sibling, t.sibling = null), Kf(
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
            if (e = o.alternate, e !== null && ys(e) === null) {
              a.child = o;
              break;
            }
            e = o.sibling, o.sibling = t, t = o, o = e;
          }
          Kf(
            a,
            !0,
            t,
            null,
            u,
            l
          );
          break;
        case "together":
          Kf(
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
    function at(e, a, t) {
      if (e !== null && (a.dependencies = e.dependencies), Rt |= a.lanes, (t & a.childLanes) === 0)
        if (e !== null) {
          if (Jl(
            e,
            a,
            t,
            !1
          ), (t & a.childLanes) === 0)
            return null;
        } else return null;
      if (e !== null && a.child !== e.child)
        throw Error(I(153));
      if (a.child !== null) {
        for (e = a.child, t = ja(e, e.pendingProps), a.child = t, t.return = a; e.sibling !== null; )
          e = e.sibling, t = t.sibling = ja(e, e.pendingProps), t.return = a;
        t.sibling = null;
      }
      return a.child;
    }
    function zr(e, a) {
      return (e.lanes & a) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && hs(e)));
    }
    function vg(e, a, t) {
      switch (a.tag) {
        case 3:
          is(a, a.stateNode.containerInfo), dt(a, Le, e.memoizedState.cache), Zt();
          break;
        case 27:
        case 5:
          ci(a);
          break;
        case 4:
          is(a, a.stateNode.containerInfo);
          break;
        case 10:
          dt(
            a,
            a.type,
            a.memoizedProps.value
          );
          break;
        case 31:
          if (a.memoizedState !== null)
            return a.flags |= 128, Bi(a), null;
          break;
        case 13:
          var l = a.memoizedState;
          if (l !== null)
            return l.dehydrated !== null ? (ct(a), a.flags |= 128, null) : (t & a.child.childLanes) !== 0 ? lm(e, a, t) : (ct(a), e = at(
              e,
              a,
              t
            ), e !== null ? e.sibling : null);
          ct(a);
          break;
        case 19:
          var o = (e.flags & 128) !== 0;
          if (l = (t & a.childLanes) !== 0, l || (Jl(
            e,
            a,
            t,
            !1
          ), l = (t & a.childLanes) !== 0), o) {
            if (l)
              return om(
                e,
                a,
                t
              );
            a.flags |= 128;
          }
          if (o = a.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), $(ce, ce.current), l) break;
          return null;
        case 22:
          return a.lanes = 0, tm(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          dt(a, Le, e.memoizedState.cache);
      }
      return at(e, a, t);
    }
    function um(e, a, t) {
      if (e !== null)
        if (e.memoizedProps !== a.pendingProps)
          ye = !0;
        else {
          if (!zr(e, t) && (a.flags & 128) === 0)
            return ye = !1, vg(
              e,
              a,
              t
            );
          ye = (e.flags & 131072) !== 0;
        }
      else
        ye = !1, G && (a.flags & 1048576) !== 0 && ip(a, Vo, a.index);
      switch (a.lanes = 0, a.tag) {
        case 16:
          e: {
            var l = a.pendingProps;
            if (e = _t(a.elementType), a.type = e, typeof e == "function")
              hr(e) ? (l = el(e, l), a.tag = 1, a = Pd(
                null,
                a,
                e,
                l,
                t
              )) : (a.tag = 0, a = zi(
                null,
                a,
                e,
                l,
                t
              ));
            else {
              if (e != null) {
                var o = e.$$typeof;
                if (o === ar) {
                  a.tag = 11, a = Hd(
                    null,
                    a,
                    e,
                    l,
                    t
                  );
                  break e;
                } else if (o === tr) {
                  a.tag = 14, a = Ud(
                    null,
                    a,
                    e,
                    l,
                    t
                  );
                  break e;
                }
              }
              throw a = ni(e) || e, Error(I(306, a, ""));
            }
          }
          return a;
        case 0:
          return zi(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 1:
          return l = a.type, o = el(
            l,
            a.pendingProps
          ), Pd(
            e,
            a,
            l,
            o,
            t
          );
        case 3:
          e: {
            if (is(
              a,
              a.stateNode.containerInfo
            ), e === null) throw Error(I(387));
            l = a.pendingProps;
            var u = a.memoizedState;
            o = u.element, Mi(e, a), Oo(a, l, null, t);
            var s = a.memoizedState;
            if (l = s.cache, dt(a, Le, l), l !== u.cache && ki(
              a,
              [Le],
              t,
              !0
            ), Eo(), l = s.element, u.isDehydrated)
              if (u = {
                element: l,
                isDehydrated: !1,
                cache: s.cache
              }, a.updateQueue.baseState = u, a.memoizedState = u, a.flags & 256) {
                a = Fd(
                  e,
                  a,
                  l,
                  t
                );
                break e;
              } else if (l !== o) {
                o = ga(
                  Error(I(424)),
                  a
                ), Wo(o), a = Fd(
                  e,
                  a,
                  l,
                  t
                );
                break e;
              } else
                for (e = a.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, le = wa(e.firstChild), Be = a, G = !0, xt = null, La = !0, t = mp(
                  a,
                  null,
                  l,
                  t
                ), a.child = t; t; )
                  t.flags = t.flags & -3 | 4096, t = t.sibling;
            else {
              if (Zt(), l === o) {
                a = at(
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
          return as(e, a), e === null ? (t = nc(
            a.type,
            null,
            a.pendingProps,
            null
          )) ? a.memoizedState = t : G || (t = a.type, e = a.pendingProps, l = Ds(
            bt.current
          ).createElement(t), l[De] = a, l[Qe] = e, Ee(l, t, e), ve(l), a.stateNode = l) : a.memoizedState = nc(
            a.type,
            e.memoizedProps,
            a.pendingProps,
            e.memoizedState
          ), null;
        case 27:
          return ci(a), e === null && G && (l = a.stateNode = jm(
            a.type,
            a.pendingProps,
            bt.current
          ), Be = a, La = !0, o = le, Ot(a.type) ? (Ji = o, le = wa(l.firstChild)) : le = o), Te(
            e,
            a,
            a.pendingProps.children,
            t
          ), as(e, a), e === null && (a.flags |= 4194304), a.child;
        case 5:
          return e === null && G && ((o = l = le) && (l = Jg(
            l,
            a.type,
            a.pendingProps,
            La
          ), l !== null ? (a.stateNode = l, Be = a, le = wa(l.firstChild), La = !1, o = !0) : o = !1), o || Dt(a)), ci(a), o = a.type, u = a.pendingProps, s = e !== null ? e.memoizedProps : null, l = u.children, Ki(o, u) ? l = null : s !== null && Ki(o, s) && (a.flags |= 32), a.memoizedState !== null && (o = vr(
            e,
            a,
            hg,
            null,
            null,
            t
          ), Jo._currentValue = o), as(e, a), Te(e, a, l, t), a.child;
        case 6:
          return e === null && G && ((e = t = le) && (t = $g(
            t,
            a.pendingProps,
            La
          ), t !== null ? (a.stateNode = t, Be = a, le = null, e = !0) : e = !1), e || Dt(a)), null;
        case 13:
          return lm(e, a, t);
        case 4:
          return is(
            a,
            a.stateNode.containerInfo
          ), l = a.pendingProps, e === null ? a.child = Jt(
            a,
            null,
            l,
            t
          ) : Te(e, a, l, t), a.child;
        case 11:
          return Hd(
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
          return l = a.pendingProps, dt(a, a.type, l.value), Te(e, a, l.children, t), a.child;
        case 9:
          return o = a.type._context, l = a.pendingProps.children, Qt(a), o = Re(o), l = l(o), a.flags |= 1, Te(e, a, l, t), a.child;
        case 14:
          return Ud(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 15:
          return am(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 19:
          return om(e, a, t);
        case 31:
          return Cg(e, a, t);
        case 22:
          return tm(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          return Qt(a), l = Re(Le), e === null ? (o = wr(), o === null && (o = J, u = yr(), o.pooledCache = u, u.refCount++, u !== null && (o.pooledCacheLanes |= t), o = u), a.memoizedState = { parent: l, cache: o }, xr(a), dt(a, Le, o)) : ((e.lanes & t) !== 0 && (Mi(e, a), Oo(a, null, null, t), Eo()), o = e.memoizedState, u = a.memoizedState, o.parent !== l ? (o = { parent: l, cache: l }, a.memoizedState = o, a.lanes === 0 && (a.memoizedState = a.updateQueue.baseState = o), dt(a, Le, l)) : (l = u.cache, dt(a, Le, l), l !== o.cache && ki(
            a,
            [Le],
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
      throw Error(I(156, a.tag));
    }
    function Pa(e) {
      e.flags |= 4;
    }
    function jf(e, a, t, l, o) {
      if ((a = (e.mode & 32) !== 0) && (a = !1), a) {
        if (e.flags |= 16777216, (o & 335544128) === o)
          if (e.stateNode.complete) e.flags |= 8192;
          else if (Tm()) e.flags |= 8192;
          else
            throw Kt = gs, br;
      } else e.flags &= -16777217;
    }
    function _d(e, a) {
      if (a.type !== "stylesheet" || (a.state.loading & 4) !== 0)
        e.flags &= -16777217;
      else if (e.flags |= 16777216, !Jm(a))
        if (Tm()) e.flags |= 8192;
        else
          throw Kt = gs, br;
    }
    function Nu(e, a) {
      a !== null && (e.flags |= 4), e.flags & 16384 && (a = e.tag !== 22 ? Dc() : 536870912, e.lanes |= a, Vl |= a);
    }
    function wo(e, a) {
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
    function te(e) {
      var a = e.alternate !== null && e.alternate.child === e.child, t = 0, l = 0;
      if (a)
        for (var o = e.child; o !== null; )
          t |= o.lanes | o.childLanes, l |= o.subtreeFlags & 65011712, l |= o.flags & 65011712, o.return = e, o = o.sibling;
      else
        for (o = e.child; o !== null; )
          t |= o.lanes | o.childLanes, l |= o.subtreeFlags, l |= o.flags, o.return = e, o = o.sibling;
      return e.subtreeFlags |= l, e.childLanes = t, a;
    }
    function Ig(e, a, t) {
      var l = a.pendingProps;
      switch (Lr(a), a.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return te(a), null;
        case 1:
          return te(a), null;
        case 3:
          return t = a.stateNode, l = null, e !== null && (l = e.memoizedState.cache), a.memoizedState.cache !== l && (a.flags |= 2048), Za(Le), Nl(), t.pendingContext && (t.context = t.pendingContext, t.pendingContext = null), (e === null || e.child === null) && (gl(a) ? Pa(a) : e === null || e.memoizedState.isDehydrated && (a.flags & 256) === 0 || (a.flags |= 1024, Pf())), te(a), null;
        case 26:
          var o = a.type, u = a.memoizedState;
          return e === null ? (Pa(a), u !== null ? (te(a), _d(a, u)) : (te(a), jf(
            a,
            o,
            null,
            l,
            t
          ))) : u ? u !== e.memoizedState ? (Pa(a), te(a), _d(a, u)) : (te(a), a.flags &= -16777217) : (e = e.memoizedProps, e !== l && Pa(a), te(a), jf(
            a,
            o,
            e,
            l,
            t
          )), null;
        case 27:
          if (rs(a), t = bt.current, o = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && Pa(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(I(166));
              return te(a), null;
            }
            e = Ea.current, gl(a) ? yd(a, e) : (e = jm(o, l, t), a.stateNode = e, Pa(a));
          }
          return te(a), null;
        case 5:
          if (rs(a), o = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && Pa(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(I(166));
              return te(a), null;
            }
            if (u = Ea.current, gl(a))
              yd(a, u);
            else {
              var s = Ds(
                bt.current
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
              u[De] = a, u[Qe] = l;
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
              e: switch (Ee(u, o, l), o) {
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
              l && Pa(a);
            }
          }
          return te(a), jf(
            a,
            a.type,
            e === null ? null : e.memoizedProps,
            a.pendingProps,
            t
          ), null;
        case 6:
          if (e && a.stateNode != null)
            e.memoizedProps !== l && Pa(a);
          else {
            if (typeof l != "string" && a.stateNode === null)
              throw Error(I(166));
            if (e = bt.current, gl(a)) {
              if (e = a.stateNode, t = a.memoizedProps, l = null, o = Be, o !== null)
                switch (o.tag) {
                  case 27:
                  case 5:
                    l = o.memoizedProps;
                }
              e[De] = a, e = !!(e.nodeValue === t || l !== null && l.suppressHydrationWarning === !0 || Vm(e.nodeValue, t)), e || Dt(a, !0);
            } else
              e = Ds(e).createTextNode(
                l
              ), e[De] = a, a.stateNode = e;
          }
          return te(a), null;
        case 31:
          if (t = a.memoizedState, e === null || e.memoizedState !== null) {
            if (l = gl(a), t !== null) {
              if (e === null) {
                if (!l) throw Error(I(318));
                if (e = a.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(I(557));
                e[De] = a;
              } else
                Zt(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              te(a), e = !1;
            } else
              t = Pf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = t), e = !0;
            if (!e)
              return a.flags & 256 ? (ea(a), a) : (ea(a), null);
            if ((a.flags & 128) !== 0)
              throw Error(I(558));
          }
          return te(a), null;
        case 13:
          if (l = a.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (o = gl(a), l !== null && l.dehydrated !== null) {
              if (e === null) {
                if (!o) throw Error(I(318));
                if (o = a.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(I(317));
                o[De] = a;
              } else
                Zt(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              te(a), o = !1;
            } else
              o = Pf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), o = !0;
            if (!o)
              return a.flags & 256 ? (ea(a), a) : (ea(a), null);
          }
          return ea(a), (a.flags & 128) !== 0 ? (a.lanes = t, a) : (t = l !== null, e = e !== null && e.memoizedState !== null, t && (l = a.child, o = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (o = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== o && (l.flags |= 2048)), t !== e && t && (a.child.flags |= 8192), Nu(a, a.updateQueue), te(a), null);
        case 4:
          return Nl(), e === null && Xr(a.stateNode.containerInfo), te(a), null;
        case 10:
          return Za(a.type), te(a), null;
        case 19:
          if (Ie(ce), l = a.memoizedState, l === null) return te(a), null;
          if (o = (a.flags & 128) !== 0, u = l.rendering, u === null)
            if (o) wo(l, !1);
            else {
              if (de !== 0 || e !== null && (e.flags & 128) !== 0)
                for (e = a.child; e !== null; ) {
                  if (u = ys(e), u !== null) {
                    for (a.flags |= 128, wo(l, !1), e = u.updateQueue, a.updateQueue = e, Nu(a, e), a.subtreeFlags = 0, e = t, t = a.child; t !== null; )
                      sp(t, e), t = t.sibling;
                    return $(
                      ce,
                      ce.current & 1 | 2
                    ), G && Xa(a, l.treeForkCount), a.child;
                  }
                  e = e.sibling;
                }
              l.tail !== null && la() > vs && (a.flags |= 128, o = !0, wo(l, !1), a.lanes = 4194304);
            }
          else {
            if (!o)
              if (e = ys(u), e !== null) {
                if (a.flags |= 128, o = !0, e = e.updateQueue, a.updateQueue = e, Nu(a, e), wo(l, !0), l.tail === null && l.tailMode === "hidden" && !u.alternate && !G)
                  return te(a), null;
              } else
                2 * la() - l.renderingStartTime > vs && t !== 536870912 && (a.flags |= 128, o = !0, wo(l, !1), a.lanes = 4194304);
            l.isBackwards ? (u.sibling = a.child, a.child = u) : (e = l.last, e !== null ? e.sibling = u : a.child = u, l.last = u);
          }
          return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = la(), e.sibling = null, t = ce.current, $(
            ce,
            o ? t & 1 | 2 : t & 1
          ), G && Xa(a, l.treeForkCount), e) : (te(a), null);
        case 22:
        case 23:
          return ea(a), Sr(), l = a.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (a.flags |= 8192) : l && (a.flags |= 8192), l ? (t & 536870912) !== 0 && (a.flags & 128) === 0 && (te(a), a.subtreeFlags & 6 && (a.flags |= 8192)) : te(a), t = a.updateQueue, t !== null && Nu(a, t.retryQueue), t = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), l = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (l = a.memoizedState.cachePool.pool), l !== t && (a.flags |= 2048), e !== null && Ie(Yt), null;
        case 24:
          return t = null, e !== null && (t = e.memoizedState.cache), a.memoizedState.cache !== t && (a.flags |= 2048), Za(Le), te(a), null;
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(I(156, a.tag));
    }
    function kg(e, a) {
      switch (Lr(a), a.tag) {
        case 1:
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 3:
          return Za(Le), Nl(), e = a.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (a.flags = e & -65537 | 128, a) : null;
        case 26:
        case 27:
        case 5:
          return rs(a), null;
        case 31:
          if (a.memoizedState !== null) {
            if (ea(a), a.alternate === null)
              throw Error(I(340));
            Zt();
          }
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 13:
          if (ea(a), e = a.memoizedState, e !== null && e.dehydrated !== null) {
            if (a.alternate === null)
              throw Error(I(340));
            Zt();
          }
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 19:
          return Ie(ce), null;
        case 4:
          return Nl(), null;
        case 10:
          return Za(a.type), null;
        case 22:
        case 23:
          return ea(a), Sr(), e !== null && Ie(Yt), e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 24:
          return Za(Le), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function sm(e, a) {
      switch (Lr(a), a.tag) {
        case 3:
          Za(Le), Nl();
          break;
        case 26:
        case 27:
        case 5:
          rs(a);
          break;
        case 4:
          Nl();
          break;
        case 31:
          a.memoizedState !== null && ea(a);
          break;
        case 13:
          ea(a);
          break;
        case 19:
          Ie(ce);
          break;
        case 10:
          Za(a.type);
          break;
        case 22:
        case 23:
          ea(a), Sr(), e !== null && Ie(Yt);
          break;
        case 24:
          Za(Le);
      }
    }
    function ru(e, a) {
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
    function Bt(e, a, t) {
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
                var i = t, n = f;
                try {
                  n();
                } catch (y) {
                  j(
                    o,
                    i,
                    y
                  );
                }
              }
            }
            l = l.next;
          } while (l !== u);
        }
      } catch (y) {
        j(a, a.return, y);
      }
    }
    function fm(e) {
      var a = e.updateQueue;
      if (a !== null) {
        var t = e.stateNode;
        try {
          gp(a, t);
        } catch (l) {
          j(e, e.return, l);
        }
      }
    }
    function im(e, a, t) {
      t.props = el(
        e.type,
        e.memoizedProps
      ), t.state = e.memoizedState;
      try {
        t.componentWillUnmount();
      } catch (l) {
        j(e, a, l);
      }
    }
    function Uo(e, a) {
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
    function Ra(e, a) {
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
    function rm(e) {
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
    function Zf(e, a, t) {
      try {
        var l = e.stateNode;
        Wg(l, e.type, t, a), l[Qe] = a;
      } catch (o) {
        j(e, e.return, o);
      }
    }
    function nm(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Ot(e.type) || e.tag === 4;
    }
    function Qf(e) {
      e: for (; ; ) {
        for (; e.sibling === null; ) {
          if (e.return === null || nm(e.return)) return null;
          e = e.return;
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
          if (e.tag === 27 && Ot(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
          e.child.return = e, e = e.child;
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function Ni(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? (t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t).insertBefore(e, a) : (a = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.appendChild(e), t = t._reactRootContainer, t != null || a.onclick !== null || (a.onclick = Ya));
      else if (l !== 4 && (l === 27 && Ot(e.type) && (t = e.stateNode, a = null), e = e.child, e !== null))
        for (Ni(e, a, t), e = e.sibling; e !== null; )
          Ni(e, a, t), e = e.sibling;
    }
    function Cs(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? t.insertBefore(e, a) : t.appendChild(e);
      else if (l !== 4 && (l === 27 && Ot(e.type) && (t = e.stateNode), e = e.child, e !== null))
        for (Cs(e, a, t), e = e.sibling; e !== null; )
          Cs(e, a, t), e = e.sibling;
    }
    function dm(e) {
      var a = e.stateNode, t = e.memoizedProps;
      try {
        for (var l = e.type, o = a.attributes; o.length; )
          a.removeAttributeNode(o[0]);
        Ee(a, l, t), a[De] = e, a[Qe] = t;
      } catch (u) {
        j(e, e.return, u);
      }
    }
    var Va = !1, ge = !1, Jf = !1, Xd = typeof WeakSet == "function" ? WeakSet : Set, Ce = null;
    function Ag(e, a) {
      if (e = e.containerInfo, Wi = Os, e = Jc(e), cr(e)) {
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
              var s = 0, f = -1, i = -1, n = 0, y = 0, g = e, d = null;
              a: for (; ; ) {
                for (var m; g !== t || o !== 0 && g.nodeType !== 3 || (f = s + o), g !== u || l !== 0 && g.nodeType !== 3 || (i = s + l), g.nodeType === 3 && (s += g.nodeValue.length), (m = g.firstChild) !== null; )
                  d = g, g = m;
                for (; ; ) {
                  if (g === e) break a;
                  if (d === t && ++n === o && (f = s), d === u && ++y === l && (i = s), (m = g.nextSibling) !== null) break;
                  g = d, d = g.parentNode;
                }
                g = m;
              }
              t = f === -1 || i === -1 ? null : { start: f, end: i };
            } else t = null;
          }
        t = t || { start: 0, end: 0 };
      } else t = null;
      for (Yi = { focusedElem: e, selectionRange: t }, Os = !1, Ce = a; Ce !== null; )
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
                    var b = el(
                      t.type,
                      o
                    );
                    e = l.getSnapshotBeforeUpdate(
                      b,
                      u
                    ), l.__reactInternalSnapshotBeforeUpdate = e;
                  } catch (x) {
                    j(
                      t,
                      t.return,
                      x
                    );
                  }
                }
                break;
              case 3:
                if ((e & 1024) !== 0) {
                  if (e = a.stateNode.containerInfo, t = e.nodeType, t === 9)
                    ji(e);
                  else if (t === 1)
                    switch (e.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        ji(e);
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
                if ((e & 1024) !== 0) throw Error(I(163));
            }
            if (e = a.sibling, e !== null) {
              e.return = a.return, Ce = e;
              break;
            }
            Ce = a.return;
          }
    }
    function cm(e, a, t) {
      var l = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          Ga(e, t), l & 4 && ru(5, t);
          break;
        case 1:
          if (Ga(e, t), l & 4)
            if (e = t.stateNode, a === null)
              try {
                e.componentDidMount();
              } catch (s) {
                j(t, t.return, s);
              }
            else {
              var o = el(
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
          l & 64 && fm(t), l & 512 && Uo(t, t.return);
          break;
        case 3:
          if (Ga(e, t), l & 64 && (e = t.updateQueue, e !== null)) {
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
              gp(e, a);
            } catch (s) {
              j(t, t.return, s);
            }
          }
          break;
        case 27:
          a === null && l & 4 && dm(t);
        case 26:
        case 5:
          Ga(e, t), a === null && l & 4 && rm(t), l & 512 && Uo(t, t.return);
          break;
        case 12:
          Ga(e, t);
          break;
        case 31:
          Ga(e, t), l & 4 && hm(e, t);
          break;
        case 13:
          Ga(e, t), l & 4 && gm(e, t), l & 64 && (e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null && (t = Ug.bind(
            null,
            t
          ), eL(e, t))));
          break;
        case 22:
          if (l = t.memoizedState !== null || Va, !l) {
            a = a !== null && a.memoizedState !== null || ge, o = Va;
            var u = ge;
            Va = l, (ge = a) && !u ? _a(
              e,
              t,
              (t.subtreeFlags & 8772) !== 0
            ) : Ga(e, t), Va = o, ge = u;
          }
          break;
        case 30:
          break;
        default:
          Ga(e, t);
      }
    }
    function pm(e) {
      var a = e.alternate;
      a !== null && (e.alternate = null, pm(a)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (a = e.stateNode, a !== null && sr(a)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
    }
    var fe = null, Ke = !1;
    function Fa(e, a, t) {
      for (t = t.child; t !== null; )
        mm(e, a, t), t = t.sibling;
    }
    function mm(e, a, t) {
      if (oa && typeof oa.onCommitFiberUnmount == "function")
        try {
          oa.onCommitFiberUnmount(tu, t);
        } catch {
        }
      switch (t.tag) {
        case 26:
          ge || Ra(t, a), Fa(
            e,
            a,
            t
          ), t.memoizedState ? t.memoizedState.count-- : t.stateNode && (t = t.stateNode, t.parentNode.removeChild(t));
          break;
        case 27:
          ge || Ra(t, a);
          var l = fe, o = Ke;
          Ot(t.type) && (fe = t.stateNode, Ke = !1), Fa(
            e,
            a,
            t
          ), Po(t.stateNode), fe = l, Ke = o;
          break;
        case 5:
          ge || Ra(t, a);
        case 6:
          if (l = fe, o = Ke, fe = null, Fa(
            e,
            a,
            t
          ), fe = l, Ke = o, fe !== null)
            if (Ke)
              try {
                (fe.nodeType === 9 ? fe.body : fe.nodeName === "HTML" ? fe.ownerDocument.body : fe).removeChild(t.stateNode);
              } catch (u) {
                j(
                  t,
                  a,
                  u
                );
              }
            else
              try {
                fe.removeChild(t.stateNode);
              } catch (u) {
                j(
                  t,
                  a,
                  u
                );
              }
          break;
        case 18:
          fe !== null && (Ke ? (e = fe, uc(
            e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
            t.stateNode
          ), jl(e)) : uc(fe, t.stateNode));
          break;
        case 4:
          l = fe, o = Ke, fe = t.stateNode.containerInfo, Ke = !0, Fa(
            e,
            a,
            t
          ), fe = l, Ke = o;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          Bt(2, t, a), ge || Bt(4, t, a), Fa(
            e,
            a,
            t
          );
          break;
        case 1:
          ge || (Ra(t, a), l = t.stateNode, typeof l.componentWillUnmount == "function" && im(
            t,
            a,
            l
          )), Fa(
            e,
            a,
            t
          );
          break;
        case 21:
          Fa(
            e,
            a,
            t
          );
          break;
        case 22:
          ge = (l = ge) || t.memoizedState !== null, Fa(
            e,
            a,
            t
          ), ge = l;
          break;
        default:
          Fa(
            e,
            a,
            t
          );
      }
    }
    function hm(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null))) {
        e = e.dehydrated;
        try {
          jl(e);
        } catch (t) {
          j(a, a.return, t);
        }
      }
    }
    function gm(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
        try {
          jl(e);
        } catch (t) {
          j(a, a.return, t);
        }
    }
    function Mg(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var a = e.stateNode;
          return a === null && (a = e.stateNode = new Xd()), a;
        case 22:
          return e = e.stateNode, a = e._retryCache, a === null && (a = e._retryCache = new Xd()), a;
        default:
          throw Error(I(435, e.tag));
      }
    }
    function Pu(e, a) {
      var t = Mg(e);
      a.forEach(function(l) {
        if (!t.has(l)) {
          t.add(l);
          var o = zg.bind(null, e, l);
          l.then(o, o);
        }
      });
    }
    function We(e, a) {
      var t = a.deletions;
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var o = t[l], u = e, s = a, f = s;
          e: for (; f !== null; ) {
            switch (f.tag) {
              case 27:
                if (Ot(f.type)) {
                  fe = f.stateNode, Ke = !1;
                  break e;
                }
                break;
              case 5:
                fe = f.stateNode, Ke = !1;
                break e;
              case 3:
              case 4:
                fe = f.stateNode.containerInfo, Ke = !0;
                break e;
            }
            f = f.return;
          }
          if (fe === null) throw Error(I(160));
          mm(u, s, o), fe = null, Ke = !1, u = o.alternate, u !== null && (u.return = null), o.return = null;
        }
      if (a.subtreeFlags & 13886)
        for (a = a.child; a !== null; )
          Lm(a, e), a = a.sibling;
    }
    var va = null;
    function Lm(e, a) {
      var t = e.alternate, l = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          We(a, e), Ye(e), l & 4 && (Bt(3, e, e.return), ru(3, e), Bt(5, e, e.return));
          break;
        case 1:
          We(a, e), Ye(e), l & 512 && (ge || t === null || Ra(t, t.return)), l & 64 && Va && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (t = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = t === null ? l : t.concat(l))));
          break;
        case 26:
          var o = va;
          if (We(a, e), Ye(e), l & 512 && (ge || t === null || Ra(t, t.return)), l & 4) {
            var u = t !== null ? t.memoizedState : null;
            if (l = e.memoizedState, t === null)
              if (l === null)
                if (e.stateNode === null) {
                  e: {
                    l = e.type, t = e.memoizedProps, o = o.ownerDocument || o;
                    a: switch (l) {
                      case "title":
                        u = o.getElementsByTagName("title")[0], (!u || u[uu] || u[De] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = o.createElement(l), o.head.insertBefore(
                          u,
                          o.querySelector("head > title")
                        )), Ee(u, l, t), u[De] = e, ve(u), l = u;
                        break e;
                      case "link":
                        var s = cc(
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
                        u = o.createElement(l), Ee(u, l, t), o.head.appendChild(u);
                        break;
                      case "meta":
                        if (s = cc(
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
                        u = o.createElement(l), Ee(u, l, t), o.head.appendChild(u);
                        break;
                      default:
                        throw Error(I(468, l));
                    }
                    u[De] = e, ve(u), l = u;
                  }
                  e.stateNode = l;
                } else
                  pc(
                    o,
                    e.type,
                    e.stateNode
                  );
              else
                e.stateNode = dc(
                  o,
                  l,
                  e.memoizedProps
                );
            else
              u !== l ? (u === null ? t.stateNode !== null && (t = t.stateNode, t.parentNode.removeChild(t)) : u.count--, l === null ? pc(
                o,
                e.type,
                e.stateNode
              ) : dc(
                o,
                l,
                e.memoizedProps
              )) : l === null && e.stateNode !== null && Zf(
                e,
                e.memoizedProps,
                t.memoizedProps
              );
          }
          break;
        case 27:
          We(a, e), Ye(e), l & 512 && (ge || t === null || Ra(t, t.return)), t !== null && l & 4 && Zf(
            e,
            e.memoizedProps,
            t.memoizedProps
          );
          break;
        case 5:
          if (We(a, e), Ye(e), l & 512 && (ge || t === null || Ra(t, t.return)), e.flags & 32) {
            o = e.stateNode;
            try {
              Fl(o, "");
            } catch (b) {
              j(e, e.return, b);
            }
          }
          l & 4 && e.stateNode != null && (o = e.memoizedProps, Zf(
            e,
            o,
            t !== null ? t.memoizedProps : o
          )), l & 1024 && (Jf = !0);
          break;
        case 6:
          if (We(a, e), Ye(e), l & 4) {
            if (e.stateNode === null)
              throw Error(I(162));
            l = e.memoizedProps, t = e.stateNode;
            try {
              t.nodeValue = l;
            } catch (b) {
              j(e, e.return, b);
            }
          }
          break;
        case 3:
          if (os = null, o = va, va = Bs(a.containerInfo), We(a, e), va = o, Ye(e), l & 4 && t !== null && t.memoizedState.isDehydrated)
            try {
              jl(a.containerInfo);
            } catch (b) {
              j(e, e.return, b);
            }
          Jf && (Jf = !1, ym(e));
          break;
        case 4:
          l = va, va = Bs(
            e.stateNode.containerInfo
          ), We(a, e), Ye(e), va = l;
          break;
        case 12:
          We(a, e), Ye(e);
          break;
        case 31:
          We(a, e), Ye(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Pu(e, l)));
          break;
        case 13:
          We(a, e), Ye(e), e.child.flags & 8192 && e.memoizedState !== null != (t !== null && t.memoizedState !== null) && (Ys = la()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Pu(e, l)));
          break;
        case 22:
          o = e.memoizedState !== null;
          var i = t !== null && t.memoizedState !== null, n = Va, y = ge;
          if (Va = n || o, ge = y || i, We(a, e), ge = y, Va = n, Ye(e), l & 8192)
            e: for (a = e.stateNode, a._visibility = o ? a._visibility & -2 : a._visibility | 1, o && (t === null || i || Va || ge || Xt(e)), t = null, a = e; ; ) {
              if (a.tag === 5 || a.tag === 26) {
                if (t === null) {
                  i = t = a;
                  try {
                    if (u = i.stateNode, o)
                      s = u.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
                    else {
                      f = i.stateNode;
                      var g = i.memoizedProps.style, d = g != null && g.hasOwnProperty("display") ? g.display : null;
                      f.style.display = d == null || typeof d == "boolean" ? "" : ("" + d).trim();
                    }
                  } catch (b) {
                    j(i, i.return, b);
                  }
                }
              } else if (a.tag === 6) {
                if (t === null) {
                  i = a;
                  try {
                    i.stateNode.nodeValue = o ? "" : i.memoizedProps;
                  } catch (b) {
                    j(i, i.return, b);
                  }
                }
              } else if (a.tag === 18) {
                if (t === null) {
                  i = a;
                  try {
                    var m = i.stateNode;
                    o ? sc(m, !0) : sc(i.stateNode, !1);
                  } catch (b) {
                    j(i, i.return, b);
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
          l & 4 && (l = e.updateQueue, l !== null && (t = l.retryQueue, t !== null && (l.retryQueue = null, Pu(e, t))));
          break;
        case 19:
          We(a, e), Ye(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Pu(e, l)));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          We(a, e), Ye(e);
      }
    }
    function Ye(e) {
      var a = e.flags;
      if (a & 2) {
        try {
          for (var t, l = e.return; l !== null; ) {
            if (nm(l)) {
              t = l;
              break;
            }
            l = l.return;
          }
          if (t == null) throw Error(I(160));
          switch (t.tag) {
            case 27:
              var o = t.stateNode, u = Qf(e);
              Cs(e, u, o);
              break;
            case 5:
              var s = t.stateNode;
              t.flags & 32 && (Fl(s, ""), t.flags &= -33);
              var f = Qf(e);
              Cs(e, f, s);
              break;
            case 3:
            case 4:
              var i = t.stateNode.containerInfo, n = Qf(e);
              Ni(
                e,
                n,
                i
              );
              break;
            default:
              throw Error(I(161));
          }
        } catch (y) {
          j(e, e.return, y);
        }
        e.flags &= -3;
      }
      a & 4096 && (e.flags &= -4097);
    }
    function ym(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var a = e;
          ym(a), a.tag === 5 && a.flags & 1024 && a.stateNode.reset(), e = e.sibling;
        }
    }
    function Ga(e, a) {
      if (a.subtreeFlags & 8772)
        for (a = a.child; a !== null; )
          cm(e, a.alternate, a), a = a.sibling;
    }
    function Xt(e) {
      for (e = e.child; e !== null; ) {
        var a = e;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            Bt(4, a, a.return), Xt(a);
            break;
          case 1:
            Ra(a, a.return);
            var t = a.stateNode;
            typeof t.componentWillUnmount == "function" && im(
              a,
              a.return,
              t
            ), Xt(a);
            break;
          case 27:
            Po(a.stateNode);
          case 26:
          case 5:
            Ra(a, a.return), Xt(a);
            break;
          case 22:
            a.memoizedState === null && Xt(a);
            break;
          case 30:
            Xt(a);
            break;
          default:
            Xt(a);
        }
        e = e.sibling;
      }
    }
    function _a(e, a, t) {
      for (t = t && (a.subtreeFlags & 8772) !== 0, a = a.child; a !== null; ) {
        var l = a.alternate, o = e, u = a, s = u.flags;
        switch (u.tag) {
          case 0:
          case 11:
          case 15:
            _a(
              o,
              u,
              t
            ), ru(4, u);
            break;
          case 1:
            if (_a(
              o,
              u,
              t
            ), l = u, o = l.stateNode, typeof o.componentDidMount == "function")
              try {
                o.componentDidMount();
              } catch (n) {
                j(l, l.return, n);
              }
            if (l = u, o = l.updateQueue, o !== null) {
              var f = l.stateNode;
              try {
                var i = o.shared.hiddenCallbacks;
                if (i !== null)
                  for (o.shared.hiddenCallbacks = null, o = 0; o < i.length; o++)
                    hp(i[o], f);
              } catch (n) {
                j(l, l.return, n);
              }
            }
            t && s & 64 && fm(u), Uo(u, u.return);
            break;
          case 27:
            dm(u);
          case 26:
          case 5:
            _a(
              o,
              u,
              t
            ), t && l === null && s & 4 && rm(u), Uo(u, u.return);
            break;
          case 12:
            _a(
              o,
              u,
              t
            );
            break;
          case 31:
            _a(
              o,
              u,
              t
            ), t && s & 4 && hm(o, u);
            break;
          case 13:
            _a(
              o,
              u,
              t
            ), t && s & 4 && gm(o, u);
            break;
          case 22:
            u.memoizedState === null && _a(
              o,
              u,
              t
            ), Uo(u, u.return);
            break;
          case 30:
            break;
          default:
            _a(
              o,
              u,
              t
            );
        }
        a = a.sibling;
      }
    }
    function qr(e, a) {
      var t = null;
      e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), e = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (e = a.memoizedState.cachePool.pool), e !== t && (e != null && e.refCount++, t != null && fu(t));
    }
    function Nr(e, a) {
      e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && fu(e));
    }
    function Ca(e, a, t, l) {
      if (a.subtreeFlags & 10256)
        for (a = a.child; a !== null; )
          wm(
            e,
            a,
            t,
            l
          ), a = a.sibling;
    }
    function wm(e, a, t, l) {
      var o = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Ca(
            e,
            a,
            t,
            l
          ), o & 2048 && ru(9, a);
          break;
        case 1:
          Ca(
            e,
            a,
            t,
            l
          );
          break;
        case 3:
          Ca(
            e,
            a,
            t,
            l
          ), o & 2048 && (e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && fu(e)));
          break;
        case 12:
          if (o & 2048) {
            Ca(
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
            Ca(
              e,
              a,
              t,
              l
            );
          break;
        case 31:
          Ca(
            e,
            a,
            t,
            l
          );
          break;
        case 13:
          Ca(
            e,
            a,
            t,
            l
          );
          break;
        case 23:
          break;
        case 22:
          u = a.stateNode, s = a.alternate, a.memoizedState !== null ? u._visibility & 2 ? Ca(
            e,
            a,
            t,
            l
          ) : zo(e, a) : u._visibility & 2 ? Ca(
            e,
            a,
            t,
            l
          ) : (u._visibility |= 2, yl(
            e,
            a,
            t,
            l,
            (a.subtreeFlags & 10256) !== 0 || !1
          )), o & 2048 && qr(s, a);
          break;
        case 24:
          Ca(
            e,
            a,
            t,
            l
          ), o & 2048 && Nr(a.alternate, a);
          break;
        default:
          Ca(
            e,
            a,
            t,
            l
          );
      }
    }
    function yl(e, a, t, l, o) {
      for (o = o && ((a.subtreeFlags & 10256) !== 0 || !1), a = a.child; a !== null; ) {
        var u = e, s = a, f = t, i = l, n = s.flags;
        switch (s.tag) {
          case 0:
          case 11:
          case 15:
            yl(
              u,
              s,
              f,
              i,
              o
            ), ru(8, s);
            break;
          case 23:
            break;
          case 22:
            var y = s.stateNode;
            s.memoizedState !== null ? y._visibility & 2 ? yl(
              u,
              s,
              f,
              i,
              o
            ) : zo(
              u,
              s
            ) : (y._visibility |= 2, yl(
              u,
              s,
              f,
              i,
              o
            )), o && n & 2048 && qr(
              s.alternate,
              s
            );
            break;
          case 24:
            yl(
              u,
              s,
              f,
              i,
              o
            ), o && n & 2048 && Nr(s.alternate, s);
            break;
          default:
            yl(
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
    function zo(e, a) {
      if (a.subtreeFlags & 10256)
        for (a = a.child; a !== null; ) {
          var t = e, l = a, o = l.flags;
          switch (l.tag) {
            case 22:
              zo(t, l), o & 2048 && qr(
                l.alternate,
                l
              );
              break;
            case 24:
              zo(t, l), o & 2048 && Nr(l.alternate, l);
              break;
            default:
              zo(t, l);
          }
          a = a.sibling;
        }
    }
    var Ao = 8192;
    function Ll(e, a, t) {
      if (e.subtreeFlags & Ao)
        for (e = e.child; e !== null; )
          bm(
            e,
            a,
            t
          ), e = e.sibling;
    }
    function bm(e, a, t) {
      switch (e.tag) {
        case 26:
          Ll(
            e,
            a,
            t
          ), e.flags & Ao && e.memoizedState !== null && cL(
            t,
            va,
            e.memoizedState,
            e.memoizedProps
          );
          break;
        case 5:
          Ll(
            e,
            a,
            t
          );
          break;
        case 3:
        case 4:
          var l = va;
          va = Bs(e.stateNode.containerInfo), Ll(
            e,
            a,
            t
          ), va = l;
          break;
        case 22:
          e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = Ao, Ao = 16777216, Ll(
            e,
            a,
            t
          ), Ao = l) : Ll(
            e,
            a,
            t
          ));
          break;
        default:
          Ll(
            e,
            a,
            t
          );
      }
    }
    function xm(e) {
      var a = e.alternate;
      if (a !== null && (e = a.child, e !== null)) {
        a.child = null;
        do
          a = e.sibling, e.sibling = null, e = a;
        while (e !== null);
      }
    }
    function bo(e) {
      var a = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (a !== null)
          for (var t = 0; t < a.length; t++) {
            var l = a[t];
            Ce = l, Cm(
              l,
              e
            );
          }
        xm(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; )
          Sm(e), e = e.sibling;
    }
    function Sm(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          bo(e), e.flags & 2048 && Bt(9, e, e.return);
          break;
        case 3:
          bo(e);
          break;
        case 12:
          bo(e);
          break;
        case 22:
          var a = e.stateNode;
          e.memoizedState !== null && a._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (a._visibility &= -3, ts(e)) : bo(e);
          break;
        default:
          bo(e);
      }
    }
    function ts(e) {
      var a = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (a !== null)
          for (var t = 0; t < a.length; t++) {
            var l = a[t];
            Ce = l, Cm(
              l,
              e
            );
          }
        xm(e);
      }
      for (e = e.child; e !== null; ) {
        switch (a = e, a.tag) {
          case 0:
          case 11:
          case 15:
            Bt(8, a, a.return), ts(a);
            break;
          case 22:
            t = a.stateNode, t._visibility & 2 && (t._visibility &= -3, ts(a));
            break;
          default:
            ts(a);
        }
        e = e.sibling;
      }
    }
    function Cm(e, a) {
      for (; Ce !== null; ) {
        var t = Ce;
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            Bt(8, t, a);
            break;
          case 23:
          case 22:
            if (t.memoizedState !== null && t.memoizedState.cachePool !== null) {
              var l = t.memoizedState.cachePool.pool;
              l != null && l.refCount++;
            }
            break;
          case 24:
            fu(t.memoizedState.cache);
        }
        if (l = t.child, l !== null) l.return = t, Ce = l;
        else
          e: for (t = e; Ce !== null; ) {
            l = Ce;
            var o = l.sibling, u = l.return;
            if (pm(l), l === t) {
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
    var Tg = {
      getCacheForType: function(e) {
        var a = Re(Le), t = a.data.get(e);
        return t === void 0 && (t = e(), a.data.set(e, t)), t;
      },
      cacheSignal: function() {
        return Re(Le).controller.signal;
      }
    }, Dg = typeof WeakMap == "function" ? WeakMap : Map, V = 0, J = null, P = null, F = 0, K = 0, $e = null, Lt = !1, eo = !1, Pr = !1, tt = 0, de = 0, Rt = 0, jt = 0, Fr = 0, ta = 0, Vl = 0, qo = null, je = null, Pi = !1, Ys = 0, vm = 0, vs = 1 / 0, Is = null, vt = null, be = 0, It = null, Wl = null, Qa = 0, Fi = 0, Gi = null, Im = null, No = 0, _i = null;
    function sa() {
      return (V & 2) !== 0 && F !== 0 ? F & -F : O.T !== null ? _r() : Oc();
    }
    function km() {
      if (ta === 0)
        if ((F & 536870912) === 0 || G) {
          var e = Du;
          Du <<= 1, (Du & 3932160) === 0 && (Du = 262144), ta = e;
        } else ta = 536870912;
      return e = ia.current, e !== null && (e.flags |= 32), ta;
    }
    function Ze(e, a, t) {
      (e === J && (K === 2 || K === 9) || e.cancelPendingCommit !== null) && (Yl(e, 0), yt(
        e,
        F,
        ta,
        !1
      )), ou(e, t), ((V & 2) === 0 || e !== J) && (e === J && ((V & 2) === 0 && (jt |= t), de === 4 && yt(
        e,
        F,
        ta,
        !1
      )), Ha(e));
    }
    function Am(e, a, t) {
      if ((V & 6) !== 0) throw Error(I(327));
      var l = !t && (a & 127) === 0 && (a & e.expiredLanes) === 0 || lu(e, a), o = l ? Eg(e, a) : $f(e, a, !0), u = l;
      do {
        if (o === 0) {
          eo && !l && yt(e, a, 0, !1);
          break;
        } else {
          if (t = e.current.alternate, u && !Bg(t)) {
            o = $f(e, a, !1), u = !1;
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
                o = qo;
                var i = f.current.memoizedState.isDehydrated;
                if (i && (Yl(f, s).flags |= 256), s = $f(
                  f,
                  s,
                  !1
                ), s !== 2) {
                  if (Pr && !i) {
                    f.errorRecoveryDisabledLanes |= u, jt |= u, o = 4;
                    break e;
                  }
                  u = je, je = o, u !== null && (je === null ? je = u : je.push.apply(
                    je,
                    u
                  ));
                }
                o = s;
              }
              if (u = !1, o !== 2) continue;
            }
          }
          if (o === 1) {
            Yl(e, 0), yt(e, a, 0, !0);
            break;
          }
          e: {
            switch (l = e, u = o, u) {
              case 0:
              case 1:
                throw Error(I(345));
              case 4:
                if ((a & 4194048) !== a) break;
              case 6:
                yt(
                  l,
                  a,
                  ta,
                  !Lt
                );
                break e;
              case 2:
                je = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(I(329));
            }
            if ((a & 62914560) === a && (o = Ys + 300 - la(), 10 < o)) {
              if (yt(
                l,
                a,
                ta,
                !Lt
              ), Us(l, 0, !0) !== 0) break e;
              Qa = a, l.timeoutHandle = Ym(
                Vd.bind(
                  null,
                  l,
                  t,
                  je,
                  Is,
                  Pi,
                  a,
                  ta,
                  jt,
                  Vl,
                  Lt,
                  u,
                  "Throttled",
                  -0,
                  0
                ),
                o
              );
              break e;
            }
            Vd(
              l,
              t,
              je,
              Is,
              Pi,
              a,
              ta,
              jt,
              Vl,
              Lt,
              u,
              null,
              -0,
              0
            );
          }
        }
        break;
      } while (!0);
      Ha(e);
    }
    function Vd(e, a, t, l, o, u, s, f, i, n, y, g, d, m) {
      if (e.timeoutHandle = -1, g = a.subtreeFlags, g & 8192 || (g & 16785408) === 16785408) {
        g = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: Ya
        }, bm(
          a,
          u,
          g
        );
        var b = (u & 62914560) === u ? Ys - la() : (u & 4194048) === u ? vm - la() : 0;
        if (b = pL(
          g,
          b
        ), b !== null) {
          Qa = u, e.cancelPendingCommit = b(
            Yd.bind(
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
              y,
              g,
              null,
              d,
              m
            )
          ), yt(e, u, s, !n);
          return;
        }
      }
      Yd(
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
    function Bg(e) {
      for (var a = e; ; ) {
        var t = a.tag;
        if ((t === 0 || t === 11 || t === 15) && a.flags & 16384 && (t = a.updateQueue, t !== null && (t = t.stores, t !== null)))
          for (var l = 0; l < t.length; l++) {
            var o = t[l], u = o.getSnapshot;
            o = o.value;
            try {
              if (!fa(u(), o)) return !1;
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
    function yt(e, a, t, l) {
      a &= ~Fr, a &= ~jt, e.suspendedLanes |= a, e.pingedLanes &= ~a, l && (e.warmLanes |= a), l = e.expirationTimes;
      for (var o = a; 0 < o; ) {
        var u = 31 - ua(o), s = 1 << u;
        l[u] = -1, o &= ~s;
      }
      t !== 0 && Bc(e, t, a);
    }
    function Ks() {
      return (V & 6) === 0 ? (nu(0, !1), !1) : !0;
    }
    function Gr() {
      if (P !== null) {
        if (K === 0)
          var e = P.return;
        else
          e = P, Ka = ul = null, Ar(e), Ul = null, Yo = 0, e = P;
        for (; e !== null; )
          sm(e.alternate, e), e = e.return;
        P = null;
      }
    }
    function Yl(e, a) {
      var t = e.timeoutHandle;
      t !== -1 && (e.timeoutHandle = -1, jg(t)), t = e.cancelPendingCommit, t !== null && (e.cancelPendingCommit = null, t()), Qa = 0, Gr(), J = e, P = t = ja(e.current, null), F = a, K = 0, $e = null, Lt = !1, eo = lu(e, a), Pr = !1, Vl = ta = Fr = jt = Rt = de = 0, je = qo = null, Pi = !1, (a & 8) !== 0 && (a |= a & 32);
      var l = e.entangledLanes;
      if (l !== 0)
        for (e = e.entanglements, l &= a; 0 < l; ) {
          var o = 31 - ua(l), u = 1 << o;
          a |= e[o], l &= ~u;
        }
      return tt = a, Ps(), t;
    }
    function Mm(e, a) {
      z = null, O.H = jo, a === $l || a === Gs ? (a = Cd(), K = 3) : a === br ? (a = Cd(), K = 4) : K = a === Ur ? 8 : a !== null && typeof a == "object" && typeof a.then == "function" ? 6 : 1, $e = a, P === null && (de = 1, xs(
        e,
        ga(a, e.current)
      ));
    }
    function Tm() {
      var e = ia.current;
      return e === null ? !0 : (F & 4194048) === F ? ya === null : (F & 62914560) === F || (F & 536870912) !== 0 ? e === ya : !1;
    }
    function Dm() {
      var e = O.H;
      return O.H = jo, e === null ? jo : e;
    }
    function Bm() {
      var e = O.A;
      return O.A = Tg, e;
    }
    function ks() {
      de = 4, Lt || (F & 4194048) !== F && ia.current !== null || (eo = !0), (Rt & 134217727) === 0 && (jt & 134217727) === 0 || J === null || yt(
        J,
        F,
        ta,
        !1
      );
    }
    function $f(e, a, t) {
      var l = V;
      V |= 2;
      var o = Dm(), u = Bm();
      (J !== e || F !== a) && (Is = null, Yl(e, a)), a = !1;
      var s = de;
      e: do
        try {
          if (K !== 0 && P !== null) {
            var f = P, i = $e;
            switch (K) {
              case 8:
                Gr(), s = 6;
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                ia.current === null && (a = !0);
                var n = K;
                if (K = 0, $e = null, Bl(e, f, i, n), t && eo) {
                  s = 0;
                  break e;
                }
                break;
              default:
                n = K, K = 0, $e = null, Bl(e, f, i, n);
            }
          }
          Rg(), s = de;
          break;
        } catch (y) {
          Mm(e, y);
        }
      while (!0);
      return a && e.shellSuspendCounter++, Ka = ul = null, V = l, O.H = o, O.A = u, P === null && (J = null, F = 0, Ps()), s;
    }
    function Rg() {
      for (; P !== null; ) Rm(P);
    }
    function Eg(e, a) {
      var t = V;
      V |= 2;
      var l = Dm(), o = Bm();
      J !== e || F !== a ? (Is = null, vs = la() + 500, Yl(e, a)) : eo = lu(
        e,
        a
      );
      e: do
        try {
          if (K !== 0 && P !== null) {
            a = P;
            var u = $e;
            a: switch (K) {
              case 1:
                K = 0, $e = null, Bl(e, a, u, 1);
                break;
              case 2:
              case 9:
                if (Sd(u)) {
                  K = 0, $e = null, Wd(a);
                  break;
                }
                a = function() {
                  K !== 2 && K !== 9 || J !== e || (K = 7), Ha(e);
                }, u.then(a, a);
                break e;
              case 3:
                K = 7;
                break e;
              case 4:
                K = 5;
                break e;
              case 7:
                Sd(u) ? (K = 0, $e = null, Wd(a)) : (K = 0, $e = null, Bl(e, a, u, 7));
                break;
              case 5:
                var s = null;
                switch (P.tag) {
                  case 26:
                    s = P.memoizedState;
                  case 5:
                  case 27:
                    var f = P;
                    if (s ? Jm(s) : f.stateNode.complete) {
                      K = 0, $e = null;
                      var i = f.sibling;
                      if (i !== null) P = i;
                      else {
                        var n = f.return;
                        n !== null ? (P = n, js(n)) : P = null;
                      }
                      break a;
                    }
                }
                K = 0, $e = null, Bl(e, a, u, 5);
                break;
              case 6:
                K = 0, $e = null, Bl(e, a, u, 6);
                break;
              case 8:
                Gr(), de = 6;
                break e;
              default:
                throw Error(I(462));
            }
          }
          Og();
          break;
        } catch (y) {
          Mm(e, y);
        }
      while (!0);
      return Ka = ul = null, O.H = l, O.A = o, V = t, P !== null ? 0 : (J = null, F = 0, Ps(), de);
    }
    function Og() {
      for (; P !== null && !l0(); )
        Rm(P);
    }
    function Rm(e) {
      var a = um(e.alternate, e, tt);
      e.memoizedProps = e.pendingProps, a === null ? js(e) : P = a;
    }
    function Wd(e) {
      var a = e, t = a.alternate;
      switch (a.tag) {
        case 15:
        case 0:
          a = Nd(
            t,
            a,
            a.pendingProps,
            a.type,
            void 0,
            F
          );
          break;
        case 11:
          a = Nd(
            t,
            a,
            a.pendingProps,
            a.type.render,
            a.ref,
            F
          );
          break;
        case 5:
          Ar(a);
        default:
          sm(t, a), a = P = sp(a, tt), a = um(t, a, tt);
      }
      e.memoizedProps = e.pendingProps, a === null ? js(e) : P = a;
    }
    function Bl(e, a, t, l) {
      Ka = ul = null, Ar(a), Ul = null, Yo = 0;
      var o = a.return;
      try {
        if (Sg(
          e,
          o,
          a,
          t,
          F
        )) {
          de = 1, xs(
            e,
            ga(t, e.current)
          ), P = null;
          return;
        }
      } catch (u) {
        if (o !== null) throw P = o, u;
        de = 1, xs(
          e,
          ga(t, e.current)
        ), P = null;
        return;
      }
      a.flags & 32768 ? (G || l === 1 ? e = !0 : eo || (F & 536870912) !== 0 ? e = !1 : (Lt = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = ia.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Em(a, e)) : js(a);
    }
    function js(e) {
      var a = e;
      do {
        if ((a.flags & 32768) !== 0) {
          Em(
            a,
            Lt
          );
          return;
        }
        e = a.return;
        var t = Ig(
          a.alternate,
          a,
          tt
        );
        if (t !== null) {
          P = t;
          return;
        }
        if (a = a.sibling, a !== null) {
          P = a;
          return;
        }
        P = a = e;
      } while (a !== null);
      de === 0 && (de = 5);
    }
    function Em(e, a) {
      do {
        var t = kg(e.alternate, e);
        if (t !== null) {
          t.flags &= 32767, P = t;
          return;
        }
        if (t = e.return, t !== null && (t.flags |= 32768, t.subtreeFlags = 0, t.deletions = null), !a && (e = e.sibling, e !== null)) {
          P = e;
          return;
        }
        P = e = t;
      } while (e !== null);
      de = 6, P = null;
    }
    function Yd(e, a, t, l, o, u, s, f, i) {
      e.cancelPendingCommit = null;
      do
        Zs();
      while (be !== 0);
      if ((V & 6) !== 0) throw Error(I(327));
      if (a !== null) {
        if (a === e.current) throw Error(I(177));
        if (u = a.lanes | a.childLanes, u |= pr, p0(
          e,
          t,
          u,
          s,
          f,
          i
        ), e === J && (P = J = null, F = 0), Wl = a, It = e, Qa = t, Fi = u, Gi = o, Im = l, (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, qg(ns, function() {
          return qm(), null;
        })) : (e.callbackNode = null, e.callbackPriority = 0), l = (a.flags & 13878) !== 0, (a.subtreeFlags & 13878) !== 0 || l) {
          l = O.T, O.T = null, o = W.p, W.p = 2, s = V, V |= 4;
          try {
            Ag(e, a, t);
          } finally {
            V = s, W.p = o, O.T = l;
          }
        }
        be = 1, Om(), Hm(), Um();
      }
    }
    function Om() {
      if (be === 1) {
        be = 0;
        var e = It, a = Wl, t = (a.flags & 13878) !== 0;
        if ((a.subtreeFlags & 13878) !== 0 || t) {
          t = O.T, O.T = null;
          var l = W.p;
          W.p = 2;
          var o = V;
          V |= 4;
          try {
            Lm(a, e);
            var u = Yi, s = Jc(e.containerInfo), f = u.focusedElem, i = u.selectionRange;
            if (s !== f && f && f.ownerDocument && Qc(
              f.ownerDocument.documentElement,
              f
            )) {
              if (i !== null && cr(f)) {
                var n = i.start, y = i.end;
                if (y === void 0 && (y = n), "selectionStart" in f)
                  f.selectionStart = n, f.selectionEnd = Math.min(
                    y,
                    f.value.length
                  );
                else {
                  var g = f.ownerDocument || document, d = g && g.defaultView || window;
                  if (d.getSelection) {
                    var m = d.getSelection(), b = f.textContent.length, x = Math.min(i.start, b), A = i.end === void 0 ? x : Math.min(i.end, b);
                    !m.extend && x > A && (s = A, A = x, x = s);
                    var p = hd(
                      f,
                      x
                    ), c = hd(
                      f,
                      A
                    );
                    if (p && c && (m.rangeCount !== 1 || m.anchorNode !== p.node || m.anchorOffset !== p.offset || m.focusNode !== c.node || m.focusOffset !== c.offset)) {
                      var L = g.createRange();
                      L.setStart(p.node, p.offset), m.removeAllRanges(), x > A ? (m.addRange(L), m.extend(c.node, c.offset)) : (L.setEnd(c.node, c.offset), m.addRange(L));
                    }
                  }
                }
              }
              for (g = [], m = f; m = m.parentNode; )
                m.nodeType === 1 && g.push({
                  element: m,
                  left: m.scrollLeft,
                  top: m.scrollTop
                });
              for (typeof f.focus == "function" && f.focus(), f = 0; f < g.length; f++) {
                var h = g[f];
                h.element.scrollLeft = h.left, h.element.scrollTop = h.top;
              }
            }
            Os = !!Wi, Yi = Wi = null;
          } finally {
            V = o, W.p = l, O.T = t;
          }
        }
        e.current = a, be = 2;
      }
    }
    function Hm() {
      if (be === 2) {
        be = 0;
        var e = It, a = Wl, t = (a.flags & 8772) !== 0;
        if ((a.subtreeFlags & 8772) !== 0 || t) {
          t = O.T, O.T = null;
          var l = W.p;
          W.p = 2;
          var o = V;
          V |= 4;
          try {
            cm(e, a.alternate, a);
          } finally {
            V = o, W.p = l, O.T = t;
          }
        }
        be = 3;
      }
    }
    function Um() {
      if (be === 4 || be === 3) {
        be = 0, o0();
        var e = It, a = Wl, t = Qa, l = Im;
        (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? be = 5 : (be = 0, Wl = It = null, zm(e, e.pendingLanes));
        var o = e.pendingLanes;
        if (o === 0 && (vt = null), ur(t), a = a.stateNode, oa && typeof oa.onCommitFiberRoot == "function")
          try {
            oa.onCommitFiberRoot(
              tu,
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
        (Qa & 3) !== 0 && Zs(), Ha(e), o = e.pendingLanes, (t & 261930) !== 0 && (o & 42) !== 0 ? e === _i ? No++ : (No = 0, _i = e) : No = 0, nu(0, !1);
      }
    }
    function zm(e, a) {
      (e.pooledCacheLanes &= a) === 0 && (a = e.pooledCache, a != null && (e.pooledCache = null, fu(a)));
    }
    function Zs() {
      return Om(), Hm(), Um(), qm();
    }
    function qm() {
      if (be !== 5) return !1;
      var e = It, a = Fi;
      Fi = 0;
      var t = ur(Qa), l = O.T, o = W.p;
      try {
        W.p = 32 > t ? 32 : t, O.T = null, t = Gi, Gi = null;
        var u = It, s = Qa;
        if (be = 0, Wl = It = null, Qa = 0, (V & 6) !== 0) throw Error(I(331));
        var f = V;
        if (V |= 4, Sm(u.current), wm(
          u,
          u.current,
          s,
          t
        ), V = f, nu(0, !1), oa && typeof oa.onPostCommitFiberRoot == "function")
          try {
            oa.onPostCommitFiberRoot(tu, u);
          } catch {
          }
        return !0;
      } finally {
        W.p = o, O.T = l, zm(e, a);
      }
    }
    function Kd(e, a, t) {
      a = ga(t, a), a = Ui(e.stateNode, a, 2), e = Ct(e, a, 2), e !== null && (ou(e, 2), Ha(e));
    }
    function j(e, a, t) {
      if (e.tag === 3)
        Kd(e, e, t);
      else
        for (; a !== null; ) {
          if (a.tag === 3) {
            Kd(
              a,
              e,
              t
            );
            break;
          } else if (a.tag === 1) {
            var l = a.stateNode;
            if (typeof a.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (vt === null || !vt.has(l))) {
              e = ga(t, e), t = $p(2), l = Ct(a, t, 2), l !== null && (em(
                t,
                l,
                a,
                e
              ), ou(l, 2), Ha(l));
              break;
            }
          }
          a = a.return;
        }
    }
    function ei(e, a, t) {
      var l = e.pingCache;
      if (l === null) {
        l = e.pingCache = new Dg();
        var o = /* @__PURE__ */ new Set();
        l.set(a, o);
      } else
        o = l.get(a), o === void 0 && (o = /* @__PURE__ */ new Set(), l.set(a, o));
      o.has(t) || (Pr = !0, o.add(t), e = Hg.bind(null, e, a, t), a.then(e, e));
    }
    function Hg(e, a, t) {
      var l = e.pingCache;
      l !== null && l.delete(a), e.pingedLanes |= e.suspendedLanes & t, e.warmLanes &= ~t, J === e && (F & t) === t && (de === 4 || de === 3 && (F & 62914560) === F && 300 > la() - Ys ? (V & 2) === 0 && Yl(e, 0) : Fr |= t, Vl === F && (Vl = 0)), Ha(e);
    }
    function Nm(e, a) {
      a === 0 && (a = Dc()), e = ol(e, a), e !== null && (ou(e, a), Ha(e));
    }
    function Ug(e) {
      var a = e.memoizedState, t = 0;
      a !== null && (t = a.retryLane), Nm(e, t);
    }
    function zg(e, a) {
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
          throw Error(I(314));
      }
      l !== null && l.delete(a), Nm(e, t);
    }
    function qg(e, a) {
      return lr(e, a);
    }
    var As = null, wl = null, Xi = !1, Ms = !1, ai = !1, wt = 0;
    function Ha(e) {
      e !== wl && e.next === null && (wl === null ? As = wl = e : wl = wl.next = e), Ms = !0, Xi || (Xi = !0, Pg());
    }
    function nu(e, a) {
      if (!ai && Ms) {
        ai = !0;
        do
          for (var t = !1, l = As; l !== null; ) {
            if (!a)
              if (e !== 0) {
                var o = l.pendingLanes;
                if (o === 0) var u = 0;
                else {
                  var s = l.suspendedLanes, f = l.pingedLanes;
                  u = (1 << 31 - ua(42 | e) + 1) - 1, u &= o & ~(s & ~f), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
                }
                u !== 0 && (t = !0, jd(l, u));
              } else
                u = F, u = Us(
                  l,
                  l === J ? u : 0,
                  l.cancelPendingCommit !== null || l.timeoutHandle !== -1
                ), (u & 3) === 0 || lu(l, u) || (t = !0, jd(l, u));
            l = l.next;
          }
        while (t);
        ai = !1;
      }
    }
    function Ng() {
      Pm();
    }
    function Pm() {
      Ms = Xi = !1;
      var e = 0;
      wt !== 0 && Kg() && (e = wt);
      for (var a = la(), t = null, l = As; l !== null; ) {
        var o = l.next, u = Fm(l, a);
        u === 0 ? (l.next = null, t === null ? As = o : t.next = o, o === null && (wl = t)) : (t = l, (e !== 0 || (u & 3) !== 0) && (Ms = !0)), l = o;
      }
      be !== 0 && be !== 5 || nu(e, !1), wt !== 0 && (wt = 0);
    }
    function Fm(e, a) {
      for (var t = e.suspendedLanes, l = e.pingedLanes, o = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
        var s = 31 - ua(u), f = 1 << s, i = o[s];
        i === -1 ? ((f & t) === 0 || (f & l) !== 0) && (o[s] = c0(f, a)) : i <= a && (e.expiredLanes |= f), u &= ~f;
      }
      if (a = J, t = F, t = Us(
        e,
        e === a ? t : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l = e.callbackNode, t === 0 || e === a && (K === 2 || K === 9) || e.cancelPendingCommit !== null)
        return l !== null && l !== null && Df(l), e.callbackNode = null, e.callbackPriority = 0;
      if ((t & 3) === 0 || lu(e, t)) {
        if (a = t & -t, a === e.callbackPriority) return a;
        switch (l !== null && Df(l), ur(t)) {
          case 2:
          case 8:
            t = Mc;
            break;
          case 32:
            t = ns;
            break;
          case 268435456:
            t = Tc;
            break;
          default:
            t = ns;
        }
        return l = Gm.bind(null, e), t = lr(t, l), e.callbackPriority = a, e.callbackNode = t, a;
      }
      return l !== null && l !== null && Df(l), e.callbackPriority = 2, e.callbackNode = null, 2;
    }
    function Gm(e, a) {
      if (be !== 0 && be !== 5)
        return e.callbackNode = null, e.callbackPriority = 0, null;
      var t = e.callbackNode;
      if (Zs() && e.callbackNode !== t)
        return null;
      var l = F;
      return l = Us(
        e,
        e === J ? l : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l === 0 ? null : (Am(e, l, a), Fm(e, la()), e.callbackNode != null && e.callbackNode === t ? Gm.bind(null, e) : null);
    }
    function jd(e, a) {
      if (Zs()) return null;
      Am(e, a, !0);
    }
    function Pg() {
      Zg(function() {
        (V & 6) !== 0 ? lr(
          Ac,
          Ng
        ) : Pm();
      });
    }
    function _r() {
      if (wt === 0) {
        var e = Gl;
        e === 0 && (e = Tu, Tu <<= 1, (Tu & 261888) === 0 && (Tu = 256)), wt = e;
      }
      return wt;
    }
    function Zd(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Yu("" + e);
    }
    function Qd(e, a) {
      var t = a.ownerDocument.createElement("input");
      return t.name = a.name, t.value = a.value, e.id && t.setAttribute("form", e.id), a.parentNode.insertBefore(t, a), e = new FormData(e), t.parentNode.removeChild(t), e;
    }
    function Fg(e, a, t, l, o) {
      if (a === "submit" && t && t.stateNode === o) {
        var u = Zd(
          (o[Qe] || null).action
        ), s = l.submitter;
        s && (a = (a = s[Qe] || null) ? Zd(a.formAction) : s.getAttribute("formAction"), a !== null && (u = a, s = null));
        var f = new zs(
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
                  if (wt !== 0) {
                    var i = s ? Qd(o, s) : new FormData(o);
                    Oi(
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
                  typeof u == "function" && (f.preventDefault(), i = s ? Qd(o, s) : new FormData(o), Oi(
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
    for (Fu = 0; Fu < Si.length; Fu++)
      Gu = Si[Fu], Jd = Gu.toLowerCase(), $d = Gu[0].toUpperCase() + Gu.slice(1), Ia(
        Jd,
        "on" + $d
      );
    var Gu, Jd, $d, Fu;
    Ia(ep, "onAnimationEnd");
    Ia(ap, "onAnimationIteration");
    Ia(tp, "onAnimationStart");
    Ia("dblclick", "onDoubleClick");
    Ia("focusin", "onFocus");
    Ia("focusout", "onBlur");
    Ia(ug, "onTransitionRun");
    Ia(sg, "onTransitionStart");
    Ia(fg, "onTransitionCancel");
    Ia(lp, "onTransitionEnd");
    Pl("onMouseEnter", ["mouseout", "mouseover"]);
    Pl("onMouseLeave", ["mouseout", "mouseover"]);
    Pl("onPointerEnter", ["pointerout", "pointerover"]);
    Pl("onPointerLeave", ["pointerout", "pointerover"]);
    al(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(" ")
    );
    al(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    );
    al("onBeforeInput", [
      "compositionend",
      "keypress",
      "textInput",
      "paste"
    ]);
    al(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    );
    al(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    );
    al(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
    var Zo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ), Gg = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Zo)
    );
    function _m(e, a) {
      a = (a & 4) !== 0;
      for (var t = 0; t < e.length; t++) {
        var l = e[t], o = l.event;
        l = l.listeners;
        e: {
          var u = void 0;
          if (a)
            for (var s = l.length - 1; 0 <= s; s--) {
              var f = l[s], i = f.instance, n = f.currentTarget;
              if (f = f.listener, i !== u && o.isPropagationStopped())
                break e;
              u = f, o.currentTarget = n;
              try {
                u(o);
              } catch (y) {
                cs(y);
              }
              o.currentTarget = null, u = i;
            }
          else
            for (s = 0; s < l.length; s++) {
              if (f = l[s], i = f.instance, n = f.currentTarget, f = f.listener, i !== u && o.isPropagationStopped())
                break e;
              u = f, o.currentTarget = n;
              try {
                u(o);
              } catch (y) {
                cs(y);
              }
              o.currentTarget = null, u = i;
            }
        }
      }
    }
    function N(e, a) {
      var t = a[mi];
      t === void 0 && (t = a[mi] = /* @__PURE__ */ new Set());
      var l = e + "__bubble";
      t.has(l) || (Xm(a, e, 2, !1), t.add(l));
    }
    function ti(e, a, t) {
      var l = 0;
      a && (l |= 4), Xm(
        t,
        e,
        l,
        a
      );
    }
    var _u = "_reactListening" + Math.random().toString(36).slice(2);
    function Xr(e) {
      if (!e[_u]) {
        e[_u] = !0, Hc.forEach(function(t) {
          t !== "selectionchange" && (Gg.has(t) || ti(t, !1, e), ti(t, !0, e));
        });
        var a = e.nodeType === 9 ? e : e.ownerDocument;
        a === null || a[_u] || (a[_u] = !0, ti("selectionchange", !1, a));
      }
    }
    function Xm(e, a, t, l) {
      switch (lh(a)) {
        case 2:
          var o = gL;
          break;
        case 8:
          o = LL;
          break;
        default:
          o = Kr;
      }
      t = o.bind(
        null,
        a,
        t,
        e
      ), o = void 0, !wi || a !== "touchstart" && a !== "touchmove" && a !== "wheel" || (o = !0), l ? o !== void 0 ? e.addEventListener(a, t, {
        capture: !0,
        passive: o
      }) : e.addEventListener(a, t, !0) : o !== void 0 ? e.addEventListener(a, t, {
        passive: o
      }) : e.addEventListener(a, t, !1);
    }
    function li(e, a, t, l, o) {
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
              if (s = Sl(f), s === null) return;
              if (i = s.tag, i === 5 || i === 6 || i === 26 || i === 27) {
                l = u = s;
                continue e;
              }
              f = f.parentNode;
            }
          }
          l = l.return;
        }
      _c(function() {
        var n = u, y = ir(t), g = [];
        e: {
          var d = op.get(e);
          if (d !== void 0) {
            var m = zs, b = e;
            switch (e) {
              case "keypress":
                if (ju(t) === 0) break e;
              case "keydown":
              case "keyup":
                m = z0;
                break;
              case "focusin":
                b = "focus", m = Hf;
                break;
              case "focusout":
                b = "blur", m = Hf;
                break;
              case "beforeblur":
              case "afterblur":
                m = Hf;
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
                m = sd;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                m = I0;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                m = P0;
                break;
              case ep:
              case ap:
              case tp:
                m = M0;
                break;
              case lp:
                m = G0;
                break;
              case "scroll":
              case "scrollend":
                m = C0;
                break;
              case "wheel":
                m = X0;
                break;
              case "copy":
              case "cut":
              case "paste":
                m = D0;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                m = id;
                break;
              case "toggle":
              case "beforetoggle":
                m = W0;
            }
            var x = (a & 4) !== 0, A = !x && (e === "scroll" || e === "scrollend"), p = x ? d !== null ? d + "Capture" : null : d;
            x = [];
            for (var c = n, L; c !== null; ) {
              var h = c;
              if (L = h.stateNode, h = h.tag, h !== 5 && h !== 26 && h !== 27 || L === null || p === null || (h = Go(c, p), h != null && x.push(
                Qo(c, h, L)
              )), A) break;
              c = c.return;
            }
            0 < x.length && (d = new m(
              d,
              b,
              null,
              t,
              y
            ), g.push({ event: d, listeners: x }));
          }
        }
        if ((a & 7) === 0) {
          e: {
            if (d = e === "mouseover" || e === "pointerover", m = e === "mouseout" || e === "pointerout", d && t !== yi && (b = t.relatedTarget || t.fromElement) && (Sl(b) || b[Zl]))
              break e;
            if ((m || d) && (d = y.window === y ? y : (d = y.ownerDocument) ? d.defaultView || d.parentWindow : window, m ? (b = t.relatedTarget || t.toElement, m = n, b = b ? Sl(b) : null, b !== null && (A = au(b), x = b.tag, b !== A || x !== 5 && x !== 27 && x !== 6) && (b = null)) : (m = null, b = n), m !== b)) {
              if (x = sd, h = "onMouseLeave", p = "onMouseEnter", c = "mouse", (e === "pointerout" || e === "pointerover") && (x = id, h = "onPointerLeave", p = "onPointerEnter", c = "pointer"), A = m == null ? d : Io(m), L = b == null ? d : Io(b), d = new x(
                h,
                c + "leave",
                m,
                t,
                y
              ), d.target = A, d.relatedTarget = L, h = null, Sl(y) === n && (x = new x(
                p,
                c + "enter",
                b,
                t,
                y
              ), x.target = L, x.relatedTarget = A, h = x), A = h, m && b)
                a: {
                  for (x = _g, p = m, c = b, L = 0, h = p; h; h = x(h))
                    L++;
                  h = 0;
                  for (var M = c; M; M = x(M))
                    h++;
                  for (; 0 < L - h; )
                    p = x(p), L--;
                  for (; 0 < h - L; )
                    c = x(c), h--;
                  for (; L--; ) {
                    if (p === c || c !== null && p === c.alternate) {
                      x = p;
                      break a;
                    }
                    p = x(p), c = x(c);
                  }
                  x = null;
                }
              else x = null;
              m !== null && ec(
                g,
                d,
                m,
                x,
                !1
              ), b !== null && A !== null && ec(
                g,
                A,
                b,
                x,
                !0
              );
            }
          }
          e: {
            if (d = n ? Io(n) : window, m = d.nodeName && d.nodeName.toLowerCase(), m === "select" || m === "input" && d.type === "file")
              var T = cd;
            else if (dd(d))
              if (jc)
                T = tg;
              else {
                T = eg;
                var v = $0;
              }
            else
              m = d.nodeName, !m || m.toLowerCase() !== "input" || d.type !== "checkbox" && d.type !== "radio" ? n && fr(n.elementType) && (T = cd) : T = ag;
            if (T && (T = T(e, n))) {
              Kc(
                g,
                T,
                t,
                y
              );
              break e;
            }
            v && v(e, d, n), e === "focusout" && n && d.type === "number" && n.memoizedProps.value != null && Li(d, "number", d.value);
          }
          switch (v = n ? Io(n) : window, e) {
            case "focusin":
              (dd(v) || v.contentEditable === "true") && (Il = v, bi = n, Do = null);
              break;
            case "focusout":
              Do = bi = Il = null;
              break;
            case "mousedown":
              xi = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              xi = !1, gd(g, t, y);
              break;
            case "selectionchange":
              if (og) break;
            case "keydown":
            case "keyup":
              gd(g, t, y);
          }
          var B;
          if (dr)
            e: {
              switch (e) {
                case "compositionstart":
                  var S = "onCompositionStart";
                  break e;
                case "compositionend":
                  S = "onCompositionEnd";
                  break e;
                case "compositionupdate":
                  S = "onCompositionUpdate";
                  break e;
              }
              S = void 0;
            }
          else
            vl ? Wc(e, t) && (S = "onCompositionEnd") : e === "keydown" && t.keyCode === 229 && (S = "onCompositionStart");
          S && (Vc && t.locale !== "ko" && (vl || S !== "onCompositionStart" ? S === "onCompositionEnd" && vl && (B = Xc()) : (gt = y, rr = "value" in gt ? gt.value : gt.textContent, vl = !0)), v = Ts(n, S), 0 < v.length && (S = new fd(
            S,
            e,
            null,
            t,
            y
          ), g.push({ event: S, listeners: v }), B ? S.data = B : (B = Yc(t), B !== null && (S.data = B)))), (B = K0 ? j0(e, t) : Z0(e, t)) && (S = Ts(n, "onBeforeInput"), 0 < S.length && (v = new fd(
            "onBeforeInput",
            "beforeinput",
            null,
            t,
            y
          ), g.push({
            event: v,
            listeners: S
          }), v.data = B)), Fg(
            g,
            e,
            n,
            t,
            y
          );
        }
        _m(g, a);
      });
    }
    function Qo(e, a, t) {
      return {
        instance: e,
        listener: a,
        currentTarget: t
      };
    }
    function Ts(e, a) {
      for (var t = a + "Capture", l = []; e !== null; ) {
        var o = e, u = o.stateNode;
        if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || u === null || (o = Go(e, t), o != null && l.unshift(
          Qo(e, o, u)
        ), o = Go(e, a), o != null && l.push(
          Qo(e, o, u)
        )), e.tag === 3) return l;
        e = e.return;
      }
      return [];
    }
    function _g(e) {
      if (e === null) return null;
      do
        e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function ec(e, a, t, l, o) {
      for (var u = a._reactName, s = []; t !== null && t !== l; ) {
        var f = t, i = f.alternate, n = f.stateNode;
        if (f = f.tag, i !== null && i === l) break;
        f !== 5 && f !== 26 && f !== 27 || n === null || (i = n, o ? (n = Go(t, u), n != null && s.unshift(
          Qo(t, n, i)
        )) : o || (n = Go(t, u), n != null && s.push(
          Qo(t, n, i)
        ))), t = t.return;
      }
      s.length !== 0 && e.push({ event: a, listeners: s });
    }
    var Xg = /\r\n?/g, Vg = /\u0000|\uFFFD/g;
    function ac(e) {
      return (typeof e == "string" ? e : "" + e).replace(Xg, `
`).replace(Vg, "");
    }
    function Vm(e, a) {
      return a = ac(a), ac(e) === a;
    }
    function Z(e, a, t, l, o, u) {
      switch (t) {
        case "children":
          typeof l == "string" ? a === "body" || a === "textarea" && l === "" || Fl(e, l) : (typeof l == "number" || typeof l == "bigint") && a !== "body" && Fl(e, "" + l);
          break;
        case "className":
          Ru(e, "class", l);
          break;
        case "tabIndex":
          Ru(e, "tabindex", l);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          Ru(e, t, l);
          break;
        case "style":
          Gc(e, l, u);
          break;
        case "data":
          if (a !== "object") {
            Ru(e, "data", l);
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
          l = Yu("" + l), e.setAttribute(t, l);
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
          l = Yu("" + l), e.setAttribute(t, l);
          break;
        case "onClick":
          l != null && (e.onclick = Ya);
          break;
        case "onScroll":
          l != null && N("scroll", e);
          break;
        case "onScrollEnd":
          l != null && N("scrollend", e);
          break;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l))
              throw Error(I(61));
            if (t = l.__html, t != null) {
              if (o.children != null) throw Error(I(60));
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
          t = Yu("" + l), e.setAttributeNS(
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
          N("beforetoggle", e), N("toggle", e), Wu(e, "popover", l);
          break;
        case "xlinkActuate":
          Na(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:actuate",
            l
          );
          break;
        case "xlinkArcrole":
          Na(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:arcrole",
            l
          );
          break;
        case "xlinkRole":
          Na(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:role",
            l
          );
          break;
        case "xlinkShow":
          Na(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:show",
            l
          );
          break;
        case "xlinkTitle":
          Na(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:title",
            l
          );
          break;
        case "xlinkType":
          Na(
            e,
            "http://www.w3.org/1999/xlink",
            "xlink:type",
            l
          );
          break;
        case "xmlBase":
          Na(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:base",
            l
          );
          break;
        case "xmlLang":
          Na(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:lang",
            l
          );
          break;
        case "xmlSpace":
          Na(
            e,
            "http://www.w3.org/XML/1998/namespace",
            "xml:space",
            l
          );
          break;
        case "is":
          Wu(e, "is", l);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (t = x0.get(t) || t, Wu(e, t, l));
      }
    }
    function Vi(e, a, t, l, o, u) {
      switch (t) {
        case "style":
          Gc(e, l, u);
          break;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l))
              throw Error(I(61));
            if (t = l.__html, t != null) {
              if (o.children != null) throw Error(I(60));
              e.innerHTML = t;
            }
          }
          break;
        case "children":
          typeof l == "string" ? Fl(e, l) : (typeof l == "number" || typeof l == "bigint") && Fl(e, "" + l);
          break;
        case "onScroll":
          l != null && N("scroll", e);
          break;
        case "onScrollEnd":
          l != null && N("scrollend", e);
          break;
        case "onClick":
          l != null && (e.onclick = Ya);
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
          if (!Uc.hasOwnProperty(t))
            e: {
              if (t[0] === "o" && t[1] === "n" && (o = t.endsWith("Capture"), a = t.slice(2, o ? t.length - 7 : void 0), u = e[Qe] || null, u = u != null ? u[t] : null, typeof u == "function" && e.removeEventListener(a, u, o), typeof l == "function")) {
                typeof u != "function" && u !== null && (t in e ? e[t] = null : e.hasAttribute(t) && e.removeAttribute(t)), e.addEventListener(a, l, o);
                break e;
              }
              t in e ? e[t] = l : l === !0 ? e.setAttribute(t, "") : Wu(e, t, l);
            }
      }
    }
    function Ee(e, a, t) {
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
          N("error", e), N("load", e);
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
                    throw Error(I(137, a));
                  default:
                    Z(e, a, u, s, t, null);
                }
            }
          o && Z(e, a, "srcSet", t.srcSet, t, null), l && Z(e, a, "src", t.src, t, null);
          return;
        case "input":
          N("invalid", e);
          var f = u = s = o = null, i = null, n = null;
          for (l in t)
            if (t.hasOwnProperty(l)) {
              var y = t[l];
              if (y != null)
                switch (l) {
                  case "name":
                    o = y;
                    break;
                  case "type":
                    s = y;
                    break;
                  case "checked":
                    i = y;
                    break;
                  case "defaultChecked":
                    n = y;
                    break;
                  case "value":
                    u = y;
                    break;
                  case "defaultValue":
                    f = y;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (y != null)
                      throw Error(I(137, a));
                    break;
                  default:
                    Z(e, a, l, y, t, null);
                }
            }
          Nc(
            e,
            u,
            f,
            i,
            n,
            s,
            o,
            !1
          );
          return;
        case "select":
          N("invalid", e), l = s = u = null;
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
          a = u, t = s, e.multiple = !!l, a != null ? El(e, !!l, a, !1) : t != null && El(e, !!l, t, !0);
          return;
        case "textarea":
          N("invalid", e), u = o = l = null;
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
                  if (f != null) throw Error(I(91));
                  break;
                default:
                  Z(e, a, s, f, t, null);
              }
          Fc(e, l, o, u);
          return;
        case "option":
          for (i in t)
            t.hasOwnProperty(i) && (l = t[i], l != null) && (i === "selected" ? e.selected = l && typeof l != "function" && typeof l != "symbol" : Z(e, a, i, l, t, null));
          return;
        case "dialog":
          N("beforetoggle", e), N("toggle", e), N("cancel", e), N("close", e);
          break;
        case "iframe":
        case "object":
          N("load", e);
          break;
        case "video":
        case "audio":
          for (l = 0; l < Zo.length; l++)
            N(Zo[l], e);
          break;
        case "image":
          N("error", e), N("load", e);
          break;
        case "details":
          N("toggle", e);
          break;
        case "embed":
        case "source":
        case "link":
          N("error", e), N("load", e);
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
          for (n in t)
            if (t.hasOwnProperty(n) && (l = t[n], l != null))
              switch (n) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(I(137, a));
                default:
                  Z(e, a, n, l, t, null);
              }
          return;
        default:
          if (fr(a)) {
            for (y in t)
              t.hasOwnProperty(y) && (l = t[y], l !== void 0 && Vi(
                e,
                a,
                y,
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
    function Wg(e, a, t, l) {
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
          var o = null, u = null, s = null, f = null, i = null, n = null, y = null;
          for (m in t) {
            var g = t[m];
            if (t.hasOwnProperty(m) && g != null)
              switch (m) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  i = g;
                default:
                  l.hasOwnProperty(m) || Z(e, a, m, null, l, g);
              }
          }
          for (var d in l) {
            var m = l[d];
            if (g = t[d], l.hasOwnProperty(d) && (m != null || g != null))
              switch (d) {
                case "type":
                  u = m;
                  break;
                case "name":
                  o = m;
                  break;
                case "checked":
                  n = m;
                  break;
                case "defaultChecked":
                  y = m;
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
                    throw Error(I(137, a));
                  break;
                default:
                  m !== g && Z(
                    e,
                    a,
                    d,
                    m,
                    l,
                    g
                  );
              }
          }
          gi(
            e,
            s,
            f,
            i,
            n,
            y,
            u,
            o
          );
          return;
        case "select":
          m = s = f = d = null;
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
                  d = u;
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
          a = f, t = s, l = m, d != null ? El(e, !!t, d, !1) : !!l != !!t && (a != null ? El(e, !!t, a, !0) : El(e, !!t, t ? [] : "", !1));
          return;
        case "textarea":
          m = d = null;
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
                  d = o;
                  break;
                case "defaultValue":
                  m = o;
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (o != null) throw Error(I(91));
                  break;
                default:
                  o !== u && Z(e, a, s, o, l, u);
              }
          Pc(e, d, m);
          return;
        case "option":
          for (var b in t)
            d = t[b], t.hasOwnProperty(b) && d != null && !l.hasOwnProperty(b) && (b === "selected" ? e.selected = !1 : Z(
              e,
              a,
              b,
              null,
              l,
              d
            ));
          for (i in l)
            d = l[i], m = t[i], l.hasOwnProperty(i) && d !== m && (d != null || m != null) && (i === "selected" ? e.selected = d && typeof d != "function" && typeof d != "symbol" : Z(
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
          for (var x in t)
            d = t[x], t.hasOwnProperty(x) && d != null && !l.hasOwnProperty(x) && Z(e, a, x, null, l, d);
          for (n in l)
            if (d = l[n], m = t[n], l.hasOwnProperty(n) && d !== m && (d != null || m != null))
              switch (n) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (d != null)
                    throw Error(I(137, a));
                  break;
                default:
                  Z(
                    e,
                    a,
                    n,
                    d,
                    l,
                    m
                  );
              }
          return;
        default:
          if (fr(a)) {
            for (var A in t)
              d = t[A], t.hasOwnProperty(A) && d !== void 0 && !l.hasOwnProperty(A) && Vi(
                e,
                a,
                A,
                void 0,
                l,
                d
              );
            for (y in l)
              d = l[y], m = t[y], !l.hasOwnProperty(y) || d === m || d === void 0 && m === void 0 || Vi(
                e,
                a,
                y,
                d,
                l,
                m
              );
            return;
          }
      }
      for (var p in t)
        d = t[p], t.hasOwnProperty(p) && d != null && !l.hasOwnProperty(p) && Z(e, a, p, null, l, d);
      for (g in l)
        d = l[g], m = t[g], !l.hasOwnProperty(g) || d === m || d == null && m == null || Z(e, a, g, d, l, m);
    }
    function tc(e) {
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
    function Yg() {
      if (typeof performance.getEntriesByType == "function") {
        for (var e = 0, a = 0, t = performance.getEntriesByType("resource"), l = 0; l < t.length; l++) {
          var o = t[l], u = o.transferSize, s = o.initiatorType, f = o.duration;
          if (u && f && tc(s)) {
            for (s = 0, f = o.responseEnd, l += 1; l < t.length; l++) {
              var i = t[l], n = i.startTime;
              if (n > f) break;
              var y = i.transferSize, g = i.initiatorType;
              y && tc(g) && (i = i.responseEnd, s += y * (i < f ? 1 : (f - n) / (i - n)));
            }
            if (--l, a += 8 * (u + s) / (o.duration / 1e3), e++, 10 < e) break;
          }
        }
        if (0 < e) return a / e / 1e6;
      }
      return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
    }
    var Wi = null, Yi = null;
    function Ds(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function lc(e) {
      switch (e) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function Wm(e, a) {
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
    function Ki(e, a) {
      return e === "textarea" || e === "noscript" || typeof a.children == "string" || typeof a.children == "number" || typeof a.children == "bigint" || typeof a.dangerouslySetInnerHTML == "object" && a.dangerouslySetInnerHTML !== null && a.dangerouslySetInnerHTML.__html != null;
    }
    var oi = null;
    function Kg() {
      var e = window.event;
      return e && e.type === "popstate" ? e === oi ? !1 : (oi = e, !0) : (oi = null, !1);
    }
    var Ym = typeof setTimeout == "function" ? setTimeout : void 0, jg = typeof clearTimeout == "function" ? clearTimeout : void 0, oc = typeof Promise == "function" ? Promise : void 0, Zg = typeof queueMicrotask == "function" ? queueMicrotask : typeof oc < "u" ? function(e) {
      return oc.resolve(null).then(e).catch(Qg);
    } : Ym;
    function Qg(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function Ot(e) {
      return e === "head";
    }
    function uc(e, a) {
      var t = a, l = 0;
      do {
        var o = t.nextSibling;
        if (e.removeChild(t), o && o.nodeType === 8)
          if (t = o.data, t === "/$" || t === "/&") {
            if (l === 0) {
              e.removeChild(o), jl(a);
              return;
            }
            l--;
          } else if (t === "$" || t === "$?" || t === "$~" || t === "$!" || t === "&")
            l++;
          else if (t === "html")
            Po(e.ownerDocument.documentElement);
          else if (t === "head") {
            t = e.ownerDocument.head, Po(t);
            for (var u = t.firstChild; u; ) {
              var s = u.nextSibling, f = u.nodeName;
              u[uu] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && u.rel.toLowerCase() === "stylesheet" || t.removeChild(u), u = s;
            }
          } else
            t === "body" && Po(e.ownerDocument.body);
        t = o;
      } while (t);
      jl(a);
    }
    function sc(e, a) {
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
    function ji(e) {
      var a = e.firstChild;
      for (a && a.nodeType === 10 && (a = a.nextSibling); a; ) {
        var t = a;
        switch (a = a.nextSibling, t.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            ji(t), sr(t);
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
    function Jg(e, a, t, l) {
      for (; e.nodeType === 1; ) {
        var o = t;
        if (e.nodeName.toLowerCase() !== a.toLowerCase()) {
          if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
            break;
        } else if (l) {
          if (!e[uu])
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
        if (e = wa(e.nextSibling), e === null) break;
      }
      return null;
    }
    function $g(e, a, t) {
      if (a === "") return null;
      for (; e.nodeType !== 3; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = wa(e.nextSibling), e === null)) return null;
      return e;
    }
    function Km(e, a) {
      for (; e.nodeType !== 8; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = wa(e.nextSibling), e === null)) return null;
      return e;
    }
    function Zi(e) {
      return e.data === "$?" || e.data === "$~";
    }
    function Qi(e) {
      return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
    }
    function eL(e, a) {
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
    function wa(e) {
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
    var Ji = null;
    function fc(e) {
      e = e.nextSibling;
      for (var a = 0; e; ) {
        if (e.nodeType === 8) {
          var t = e.data;
          if (t === "/$" || t === "/&") {
            if (a === 0)
              return wa(e.nextSibling);
            a--;
          } else
            t !== "$" && t !== "$!" && t !== "$?" && t !== "$~" && t !== "&" || a++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function ic(e) {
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
    function jm(e, a, t) {
      switch (a = Ds(t), e) {
        case "html":
          if (e = a.documentElement, !e) throw Error(I(452));
          return e;
        case "head":
          if (e = a.head, !e) throw Error(I(453));
          return e;
        case "body":
          if (e = a.body, !e) throw Error(I(454));
          return e;
        default:
          throw Error(I(451));
      }
    }
    function Po(e) {
      for (var a = e.attributes; a.length; )
        e.removeAttributeNode(a[0]);
      sr(e);
    }
    var ba = /* @__PURE__ */ new Map(), rc = /* @__PURE__ */ new Set();
    function Bs(e) {
      return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
    }
    var lt = W.d;
    W.d = {
      f: aL,
      r: tL,
      D: lL,
      C: oL,
      L: uL,
      m: sL,
      X: iL,
      S: fL,
      M: rL
    };
    function aL() {
      var e = lt.f(), a = Ks();
      return e || a;
    }
    function tL(e) {
      var a = Ql(e);
      a !== null && a.tag === 5 && a.type === "form" ? Gp(a) : lt.r(e);
    }
    var ao = typeof document > "u" ? null : document;
    function Zm(e, a, t) {
      var l = ao;
      if (l && typeof a == "string" && a) {
        var o = ha(a);
        o = 'link[rel="' + e + '"][href="' + o + '"]', typeof t == "string" && (o += '[crossorigin="' + t + '"]'), rc.has(o) || (rc.add(o), e = { rel: e, crossOrigin: t, href: a }, l.querySelector(o) === null && (a = l.createElement("link"), Ee(a, "link", e), ve(a), l.head.appendChild(a)));
      }
    }
    function lL(e) {
      lt.D(e), Zm("dns-prefetch", e, null);
    }
    function oL(e, a) {
      lt.C(e, a), Zm("preconnect", e, a);
    }
    function uL(e, a, t) {
      lt.L(e, a, t);
      var l = ao;
      if (l && e && a) {
        var o = 'link[rel="preload"][as="' + ha(a) + '"]';
        a === "image" && t && t.imageSrcSet ? (o += '[imagesrcset="' + ha(
          t.imageSrcSet
        ) + '"]', typeof t.imageSizes == "string" && (o += '[imagesizes="' + ha(
          t.imageSizes
        ) + '"]')) : o += '[href="' + ha(e) + '"]';
        var u = o;
        switch (a) {
          case "style":
            u = Kl(e);
            break;
          case "script":
            u = to(e);
        }
        ba.has(u) || (e = oe(
          {
            rel: "preload",
            href: a === "image" && t && t.imageSrcSet ? void 0 : e,
            as: a
          },
          t
        ), ba.set(u, e), l.querySelector(o) !== null || a === "style" && l.querySelector(du(u)) || a === "script" && l.querySelector(cu(u)) || (a = l.createElement("link"), Ee(a, "link", e), ve(a), l.head.appendChild(a)));
      }
    }
    function sL(e, a) {
      lt.m(e, a);
      var t = ao;
      if (t && e) {
        var l = a && typeof a.as == "string" ? a.as : "script", o = 'link[rel="modulepreload"][as="' + ha(l) + '"][href="' + ha(e) + '"]', u = o;
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            u = to(e);
        }
        if (!ba.has(u) && (e = oe({ rel: "modulepreload", href: e }, a), ba.set(u, e), t.querySelector(o) === null)) {
          switch (l) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (t.querySelector(cu(u)))
                return;
          }
          l = t.createElement("link"), Ee(l, "link", e), ve(l), t.head.appendChild(l);
        }
      }
    }
    function fL(e, a, t) {
      lt.S(e, a, t);
      var l = ao;
      if (l && e) {
        var o = Rl(l).hoistableStyles, u = Kl(e);
        a = a || "default";
        var s = o.get(u);
        if (!s) {
          var f = { loading: 0, preload: null };
          if (s = l.querySelector(
            du(u)
          ))
            f.loading = 5;
          else {
            e = oe(
              { rel: "stylesheet", href: e, "data-precedence": a },
              t
            ), (t = ba.get(u)) && Vr(e, t);
            var i = s = l.createElement("link");
            ve(i), Ee(i, "link", e), i._p = new Promise(function(n, y) {
              i.onload = n, i.onerror = y;
            }), i.addEventListener("load", function() {
              f.loading |= 1;
            }), i.addEventListener("error", function() {
              f.loading |= 2;
            }), f.loading |= 4, ls(s, a, l);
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
    function iL(e, a) {
      lt.X(e, a);
      var t = ao;
      if (t && e) {
        var l = Rl(t).hoistableScripts, o = to(e), u = l.get(o);
        u || (u = t.querySelector(cu(o)), u || (e = oe({ src: e, async: !0 }, a), (a = ba.get(o)) && Wr(e, a), u = t.createElement("script"), ve(u), Ee(u, "link", e), t.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, l.set(o, u));
      }
    }
    function rL(e, a) {
      lt.M(e, a);
      var t = ao;
      if (t && e) {
        var l = Rl(t).hoistableScripts, o = to(e), u = l.get(o);
        u || (u = t.querySelector(cu(o)), u || (e = oe({ src: e, async: !0, type: "module" }, a), (a = ba.get(o)) && Wr(e, a), u = t.createElement("script"), ve(u), Ee(u, "link", e), t.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, l.set(o, u));
      }
    }
    function nc(e, a, t, l) {
      var o = (o = bt.current) ? Bs(o) : null;
      if (!o) throw Error(I(446));
      switch (e) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof t.precedence == "string" && typeof t.href == "string" ? (a = Kl(t.href), t = Rl(
            o
          ).hoistableStyles, l = t.get(a), l || (l = {
            type: "style",
            instance: null,
            count: 0,
            state: null
          }, t.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (t.rel === "stylesheet" && typeof t.href == "string" && typeof t.precedence == "string") {
            e = Kl(t.href);
            var u = Rl(
              o
            ).hoistableStyles, s = u.get(e);
            if (s || (o = o.ownerDocument || o, s = {
              type: "stylesheet",
              instance: null,
              count: 0,
              state: { loading: 0, preload: null }
            }, u.set(e, s), (u = o.querySelector(
              du(e)
            )) && !u._p && (s.instance = u, s.state.loading = 5), ba.has(e) || (t = {
              rel: "preload",
              as: "style",
              href: t.href,
              crossOrigin: t.crossOrigin,
              integrity: t.integrity,
              media: t.media,
              hrefLang: t.hrefLang,
              referrerPolicy: t.referrerPolicy
            }, ba.set(e, t), u || nL(
              o,
              e,
              t,
              s.state
            ))), a && l === null)
              throw Error(I(528, ""));
            return s;
          }
          if (a && l !== null)
            throw Error(I(529, ""));
          return null;
        case "script":
          return a = t.async, t = t.src, typeof t == "string" && a && typeof a != "function" && typeof a != "symbol" ? (a = to(t), t = Rl(
            o
          ).hoistableScripts, l = t.get(a), l || (l = {
            type: "script",
            instance: null,
            count: 0,
            state: null
          }, t.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
        default:
          throw Error(I(444, e));
      }
    }
    function Kl(e) {
      return 'href="' + ha(e) + '"';
    }
    function du(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function Qm(e) {
      return oe({}, e, {
        "data-precedence": e.precedence,
        precedence: null
      });
    }
    function nL(e, a, t, l) {
      e.querySelector('link[rel="preload"][as="style"][' + a + "]") ? l.loading = 1 : (a = e.createElement("link"), l.preload = a, a.addEventListener("load", function() {
        return l.loading |= 1;
      }), a.addEventListener("error", function() {
        return l.loading |= 2;
      }), Ee(a, "link", t), ve(a), e.head.appendChild(a));
    }
    function to(e) {
      return '[src="' + ha(e) + '"]';
    }
    function cu(e) {
      return "script[async]" + e;
    }
    function dc(e, a, t) {
      if (a.count++, a.instance === null)
        switch (a.type) {
          case "style":
            var l = e.querySelector(
              'style[data-href~="' + ha(t.href) + '"]'
            );
            if (l)
              return a.instance = l, ve(l), l;
            var o = oe({}, t, {
              "data-href": t.href,
              "data-precedence": t.precedence,
              href: null,
              precedence: null
            });
            return l = (e.ownerDocument || e).createElement(
              "style"
            ), ve(l), Ee(l, "style", o), ls(l, t.precedence, e), a.instance = l;
          case "stylesheet":
            o = Kl(t.href);
            var u = e.querySelector(
              du(o)
            );
            if (u)
              return a.state.loading |= 4, a.instance = u, ve(u), u;
            l = Qm(t), (o = ba.get(o)) && Vr(l, o), u = (e.ownerDocument || e).createElement("link"), ve(u);
            var s = u;
            return s._p = new Promise(function(f, i) {
              s.onload = f, s.onerror = i;
            }), Ee(u, "link", l), a.state.loading |= 4, ls(u, t.precedence, e), a.instance = u;
          case "script":
            return u = to(t.src), (o = e.querySelector(
              cu(u)
            )) ? (a.instance = o, ve(o), o) : (l = t, (o = ba.get(u)) && (l = oe({}, t), Wr(l, o)), e = e.ownerDocument || e, o = e.createElement("script"), ve(o), Ee(o, "link", l), e.head.appendChild(o), a.instance = o);
          case "void":
            return null;
          default:
            throw Error(I(443, a.type));
        }
      else
        a.type === "stylesheet" && (a.state.loading & 4) === 0 && (l = a.instance, a.state.loading |= 4, ls(l, t.precedence, e));
      return a.instance;
    }
    function ls(e, a, t) {
      for (var l = t.querySelectorAll(
        'link[rel="stylesheet"][data-precedence],style[data-precedence]'
      ), o = l.length ? l[l.length - 1] : null, u = o, s = 0; s < l.length; s++) {
        var f = l[s];
        if (f.dataset.precedence === a) u = f;
        else if (u !== o) break;
      }
      u ? u.parentNode.insertBefore(e, u.nextSibling) : (a = t.nodeType === 9 ? t.head : t, a.insertBefore(e, a.firstChild));
    }
    function Vr(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.title == null && (e.title = a.title);
    }
    function Wr(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.integrity == null && (e.integrity = a.integrity);
    }
    var os = null;
    function cc(e, a, t) {
      if (os === null) {
        var l = /* @__PURE__ */ new Map(), o = os = /* @__PURE__ */ new Map();
        o.set(t, l);
      } else
        o = os, l = o.get(t), l || (l = /* @__PURE__ */ new Map(), o.set(t, l));
      if (l.has(e)) return l;
      for (l.set(e, null), t = t.getElementsByTagName(e), o = 0; o < t.length; o++) {
        var u = t[o];
        if (!(u[uu] || u[De] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
          var s = u.getAttribute(a) || "";
          s = e + s;
          var f = l.get(s);
          f ? f.push(u) : l.set(s, [u]);
        }
      }
      return l;
    }
    function pc(e, a, t) {
      e = e.ownerDocument || e, e.head.insertBefore(
        t,
        a === "title" ? e.querySelector("head > title") : null
      );
    }
    function dL(e, a, t) {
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
    function Jm(e) {
      return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
    }
    function cL(e, a, t, l) {
      if (t.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (t.state.loading & 4) === 0) {
        if (t.instance === null) {
          var o = Kl(l.href), u = a.querySelector(
            du(o)
          );
          if (u) {
            a = u._p, a !== null && typeof a == "object" && typeof a.then == "function" && (e.count++, e = Rs.bind(e), a.then(e, e)), t.state.loading |= 4, t.instance = u, ve(u);
            return;
          }
          u = a.ownerDocument || a, l = Qm(l), (o = ba.get(o)) && Vr(l, o), u = u.createElement("link"), ve(u);
          var s = u;
          s._p = new Promise(function(f, i) {
            s.onload = f, s.onerror = i;
          }), Ee(u, "link", l), t.instance = u;
        }
        e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(t, a), (a = t.state.preload) && (t.state.loading & 3) === 0 && (e.count++, t = Rs.bind(e), a.addEventListener("load", t), a.addEventListener("error", t));
      }
    }
    var ui = 0;
    function pL(e, a) {
      return e.stylesheets && e.count === 0 && us(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(t) {
        var l = setTimeout(function() {
          if (e.stylesheets && us(e, e.stylesheets), e.unsuspend) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        }, 6e4 + a);
        0 < e.imgBytes && ui === 0 && (ui = 62500 * Yg());
        var o = setTimeout(
          function() {
            if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && us(e, e.stylesheets), e.unsuspend)) {
              var u = e.unsuspend;
              e.unsuspend = null, u();
            }
          },
          (e.imgBytes > ui ? 50 : 800) + a
        );
        return e.unsuspend = t, function() {
          e.unsuspend = null, clearTimeout(l), clearTimeout(o);
        };
      } : null;
    }
    function Rs() {
      if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
        if (this.stylesheets) us(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          this.unsuspend = null, e();
        }
      }
    }
    var Es = null;
    function us(e, a) {
      e.stylesheets = null, e.unsuspend !== null && (e.count++, Es = /* @__PURE__ */ new Map(), a.forEach(mL, e), Es = null, Rs.call(e));
    }
    function mL(e, a) {
      if (!(a.state.loading & 4)) {
        var t = Es.get(e);
        if (t) var l = t.get(null);
        else {
          t = /* @__PURE__ */ new Map(), Es.set(e, t);
          for (var o = e.querySelectorAll(
            "link[data-precedence],style[data-precedence]"
          ), u = 0; u < o.length; u++) {
            var s = o[u];
            (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (t.set(s.dataset.precedence, s), l = s);
          }
          l && t.set(null, l);
        }
        o = a.instance, s = o.getAttribute("data-precedence"), u = t.get(s) || l, u === l && t.set(null, o), t.set(s, o), this.count++, l = Rs.bind(this), o.addEventListener("load", l), o.addEventListener("error", l), u ? u.parentNode.insertBefore(o, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(o, e.firstChild)), a.state.loading |= 4;
      }
    }
    var Jo = {
      $$typeof: Wa,
      Provider: null,
      Consumer: null,
      _currentValue: Vt,
      _currentValue2: Vt,
      _threadCount: 0
    };
    function hL(e, a, t, l, o, u, s, f, i) {
      this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Bf(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Bf(0), this.hiddenUpdates = Bf(null), this.identifierPrefix = l, this.onUncaughtError = o, this.onCaughtError = u, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = i, this.incompleteTransitions = /* @__PURE__ */ new Map();
    }
    function $m(e, a, t, l, o, u, s, f, i, n, y, g) {
      return e = new hL(
        e,
        a,
        t,
        s,
        i,
        n,
        y,
        g,
        f
      ), a = 1, u === !0 && (a |= 24), u = aa(3, null, null, a), e.current = u, u.stateNode = e, a = yr(), a.refCount++, e.pooledCache = a, a.refCount++, u.memoizedState = {
        element: l,
        isDehydrated: t,
        cache: a
      }, xr(u), e;
    }
    function eh(e) {
      return e ? (e = Ml, e) : Ml;
    }
    function ah(e, a, t, l, o, u) {
      o = eh(o), l.context === null ? l.context = o : l.pendingContext = o, l = St(a), l.payload = { element: t }, u = u === void 0 ? null : u, u !== null && (l.callback = u), t = Ct(e, l, a), t !== null && (Ze(t, e, a), Ro(t, e, a));
    }
    function mc(e, a) {
      if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var t = e.retryLane;
        e.retryLane = t !== 0 && t < a ? t : a;
      }
    }
    function Yr(e, a) {
      mc(e, a), (e = e.alternate) && mc(e, a);
    }
    function th(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = ol(e, 67108864);
        a !== null && Ze(a, e, 67108864), Yr(e, 67108864);
      }
    }
    function hc(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = sa();
        a = or(a);
        var t = ol(e, a);
        t !== null && Ze(t, e, a), Yr(e, a);
      }
    }
    var Os = !0;
    function gL(e, a, t, l) {
      var o = O.T;
      O.T = null;
      var u = W.p;
      try {
        W.p = 2, Kr(e, a, t, l);
      } finally {
        W.p = u, O.T = o;
      }
    }
    function LL(e, a, t, l) {
      var o = O.T;
      O.T = null;
      var u = W.p;
      try {
        W.p = 8, Kr(e, a, t, l);
      } finally {
        W.p = u, O.T = o;
      }
    }
    function Kr(e, a, t, l) {
      if (Os) {
        var o = $i(l);
        if (o === null)
          li(
            e,
            a,
            l,
            Hs,
            t
          ), gc(e, l);
        else if (wL(
          o,
          e,
          a,
          t,
          l
        ))
          l.stopPropagation();
        else if (gc(e, l), a & 4 && -1 < yL.indexOf(e)) {
          for (; o !== null; ) {
            var u = Ql(o);
            if (u !== null)
              switch (u.tag) {
                case 3:
                  if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                    var s = Gt(u.pendingLanes);
                    if (s !== 0) {
                      var f = u;
                      for (f.pendingLanes |= 2, f.entangledLanes |= 2; s; ) {
                        var i = 1 << 31 - ua(s);
                        f.entanglements[1] |= i, s &= ~i;
                      }
                      Ha(u), (V & 6) === 0 && (vs = la() + 500, nu(0, !1));
                    }
                  }
                  break;
                case 31:
                case 13:
                  f = ol(u, 2), f !== null && Ze(f, u, 2), Ks(), Yr(u, 2);
              }
            if (u = $i(l), u === null && li(
              e,
              a,
              l,
              Hs,
              t
            ), u === o) break;
            o = u;
          }
          o !== null && l.stopPropagation();
        } else
          li(
            e,
            a,
            l,
            null,
            t
          );
      }
    }
    function $i(e) {
      return e = ir(e), jr(e);
    }
    var Hs = null;
    function jr(e) {
      if (Hs = null, e = Sl(e), e !== null) {
        var a = au(e);
        if (a === null) e = null;
        else {
          var t = a.tag;
          if (t === 13) {
            if (e = Sc(a), e !== null) return e;
            e = null;
          } else if (t === 31) {
            if (e = Cc(a), e !== null) return e;
            e = null;
          } else if (t === 3) {
            if (a.stateNode.current.memoizedState.isDehydrated)
              return a.tag === 3 ? a.stateNode.containerInfo : null;
            e = null;
          } else a !== e && (e = null);
        }
      }
      return Hs = e, null;
    }
    function lh(e) {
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
          switch (u0()) {
            case Ac:
              return 2;
            case Mc:
              return 8;
            case ns:
            case s0:
              return 32;
            case Tc:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var er = !1, kt = null, At = null, Mt = null, $o = /* @__PURE__ */ new Map(), eu = /* @__PURE__ */ new Map(), mt = [], yL = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
      " "
    );
    function gc(e, a) {
      switch (e) {
        case "focusin":
        case "focusout":
          kt = null;
          break;
        case "dragenter":
        case "dragleave":
          At = null;
          break;
        case "mouseover":
        case "mouseout":
          Mt = null;
          break;
        case "pointerover":
        case "pointerout":
          $o.delete(a.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          eu.delete(a.pointerId);
      }
    }
    function xo(e, a, t, l, o, u) {
      return e === null || e.nativeEvent !== u ? (e = {
        blockedOn: a,
        domEventName: t,
        eventSystemFlags: l,
        nativeEvent: u,
        targetContainers: [o]
      }, a !== null && (a = Ql(a), a !== null && th(a)), e) : (e.eventSystemFlags |= l, a = e.targetContainers, o !== null && a.indexOf(o) === -1 && a.push(o), e);
    }
    function wL(e, a, t, l, o) {
      switch (a) {
        case "focusin":
          return kt = xo(
            kt,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "dragenter":
          return At = xo(
            At,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "mouseover":
          return Mt = xo(
            Mt,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "pointerover":
          var u = o.pointerId;
          return $o.set(
            u,
            xo(
              $o.get(u) || null,
              e,
              a,
              t,
              l,
              o
            )
          ), !0;
        case "gotpointercapture":
          return u = o.pointerId, eu.set(
            u,
            xo(
              eu.get(u) || null,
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
    function oh(e) {
      var a = Sl(e.target);
      if (a !== null) {
        var t = au(a);
        if (t !== null) {
          if (a = t.tag, a === 13) {
            if (a = Sc(t), a !== null) {
              e.blockedOn = a, $n(e.priority, function() {
                hc(t);
              });
              return;
            }
          } else if (a === 31) {
            if (a = Cc(t), a !== null) {
              e.blockedOn = a, $n(e.priority, function() {
                hc(t);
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
    function ss(e) {
      if (e.blockedOn !== null) return !1;
      for (var a = e.targetContainers; 0 < a.length; ) {
        var t = $i(e.nativeEvent);
        if (t === null) {
          t = e.nativeEvent;
          var l = new t.constructor(
            t.type,
            t
          );
          yi = l, t.target.dispatchEvent(l), yi = null;
        } else
          return a = Ql(t), a !== null && th(a), e.blockedOn = t, !1;
        a.shift();
      }
      return !0;
    }
    function Lc(e, a, t) {
      ss(e) && t.delete(a);
    }
    function bL() {
      er = !1, kt !== null && ss(kt) && (kt = null), At !== null && ss(At) && (At = null), Mt !== null && ss(Mt) && (Mt = null), $o.forEach(Lc), eu.forEach(Lc);
    }
    function Xu(e, a) {
      e.blockedOn === a && (e.blockedOn = null, er || (er = !0, xe.unstable_scheduleCallback(
        xe.unstable_NormalPriority,
        bL
      )));
    }
    var Vu = null;
    function yc(e) {
      Vu !== e && (Vu = e, xe.unstable_scheduleCallback(
        xe.unstable_NormalPriority,
        function() {
          Vu === e && (Vu = null);
          for (var a = 0; a < e.length; a += 3) {
            var t = e[a], l = e[a + 1], o = e[a + 2];
            if (typeof l != "function") {
              if (jr(l || t) === null)
                continue;
              break;
            }
            var u = Ql(t);
            u !== null && (e.splice(a, 3), a -= 3, Oi(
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
    function jl(e) {
      function a(i) {
        return Xu(i, e);
      }
      kt !== null && Xu(kt, e), At !== null && Xu(At, e), Mt !== null && Xu(Mt, e), $o.forEach(a), eu.forEach(a);
      for (var t = 0; t < mt.length; t++) {
        var l = mt[t];
        l.blockedOn === e && (l.blockedOn = null);
      }
      for (; 0 < mt.length && (t = mt[0], t.blockedOn === null); )
        oh(t), t.blockedOn === null && mt.shift();
      if (t = (e.ownerDocument || e).$$reactFormReplay, t != null)
        for (l = 0; l < t.length; l += 3) {
          var o = t[l], u = t[l + 1], s = o[Qe] || null;
          if (typeof u == "function")
            s || yc(t);
          else if (s) {
            var f = null;
            if (u && u.hasAttribute("formAction")) {
              if (o = u, s = u[Qe] || null)
                f = s.formAction;
              else if (jr(o) !== null) continue;
            } else f = s.action;
            typeof f == "function" ? t[l + 1] = f : (t.splice(l, 3), l -= 3), yc(t);
          }
        }
    }
    function uh() {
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
    function Zr(e) {
      this._internalRoot = e;
    }
    Qs.prototype.render = Zr.prototype.render = function(e) {
      var a = this._internalRoot;
      if (a === null) throw Error(I(409));
      var t = a.current, l = sa();
      ah(t, l, e, a, null, null);
    };
    Qs.prototype.unmount = Zr.prototype.unmount = function() {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var a = e.containerInfo;
        ah(e.current, 2, null, e, null, null), Ks(), a[Zl] = null;
      }
    };
    function Qs(e) {
      this._internalRoot = e;
    }
    Qs.prototype.unstable_scheduleHydration = function(e) {
      if (e) {
        var a = Oc();
        e = { blockedOn: null, target: e, priority: a };
        for (var t = 0; t < mt.length && a !== 0 && a < mt[t].priority; t++) ;
        mt.splice(t, 0, e), t === 0 && oh(e);
      }
    };
    var wc = bc.version;
    if (wc !== "19.2.8")
      throw Error(
        I(
          527,
          wc,
          "19.2.8"
        )
      );
    W.findDOMNode = function(e) {
      var a = e._reactInternals;
      if (a === void 0)
        throw typeof e.render == "function" ? Error(I(188)) : (e = Object.keys(e).join(","), Error(I(268, e)));
      return e = J1(a), e = e !== null ? vc(e) : null, e = e === null ? null : e.stateNode, e;
    };
    var xL = {
      bundleType: 0,
      version: "19.2.8",
      rendererPackageName: "react-dom",
      currentDispatcherRef: O,
      reconcilerVersion: "19.2.8"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (So = __REACT_DEVTOOLS_GLOBAL_HOOK__, !So.isDisabled && So.supportsFiber))
      try {
        tu = So.inject(
          xL
        ), oa = So;
      } catch {
      }
    var So;
    Js.createRoot = function(e, a) {
      if (!xc(e)) throw Error(I(299));
      var t = !1, l = "", o = Zp, u = Qp, s = Jp;
      return a != null && (a.unstable_strictMode === !0 && (t = !0), a.identifierPrefix !== void 0 && (l = a.identifierPrefix), a.onUncaughtError !== void 0 && (o = a.onUncaughtError), a.onCaughtError !== void 0 && (u = a.onCaughtError), a.onRecoverableError !== void 0 && (s = a.onRecoverableError)), a = $m(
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
        uh
      ), e[Zl] = a.current, Xr(e), new Zr(a);
    };
    Js.hydrateRoot = function(e, a, t) {
      if (!xc(e)) throw Error(I(299));
      var l = !1, o = "", u = Zp, s = Qp, f = Jp, i = null;
      return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (o = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError), t.formState !== void 0 && (i = t.formState)), a = $m(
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
        uh
      ), a.context = eh(null), t = a.current, l = sa(), l = or(l), o = St(l), o.callback = null, Ct(t, o, l), t = l, a.current.lanes = t, ou(a, t), Ha(a), e[Zl] = a.current, Xr(e), new Qs(a);
    };
    Js.version = "19.2.8";
  });

  // node_modules/react-dom/client.js
  var rh = Ma((dy, ih) => {
    "use strict";
    function fh() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(fh);
        } catch (e) {
          console.error(e);
        }
    }
    fh(), ih.exports = sh();
  });

  // node_modules/react/cjs/react-jsx-runtime.production.js
  var hh = Ma((tf) => {
    "use strict";
    var AL = /* @__PURE__ */ Symbol.for("react.transitional.element"), ML = /* @__PURE__ */ Symbol.for("react.fragment");
    function mh(e, a, t) {
      var l = null;
      if (t !== void 0 && (l = "" + t), a.key !== void 0 && (l = "" + a.key), "key" in a) {
        t = {};
        for (var o in a)
          o !== "key" && (t[o] = a[o]);
      } else t = a;
      return a = t.ref, {
        $$typeof: AL,
        type: e,
        key: l,
        ref: a !== void 0 ? a : null,
        props: t
      };
    }
    tf.Fragment = ML;
    tf.jsx = mh;
    tf.jsxs = mh;
  });

  // node_modules/react/jsx-runtime.js
  var Lh = Ma((vy, gh) => {
    "use strict";
    gh.exports = hh();
  });

  // shopify/runtime/client.tsx
  var Nt = re(ie()), C1 = re(rh());

  // src/components/storefront/Storefront.tsx
  var ze = re(ie());

  // shopify/runtime/router.tsx
  var mu = re(ie());

  // src/components/storefront/launch-styles.ts
  var nh = [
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
  var dh = {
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
  var ch = {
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
  var ph = [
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
  var Oe = (e) => `/storefront/shoot/${e}.webp`, Qr = {
    "M02-BLACK": [
      { src: Oe("m02-black-front-retouched"), label: "On model \xB7 front", status: "retouched", view: "front" },
      { src: Oe("m02-black-outfit-retouched"), label: "On model \xB7 outfit", status: "retouched", view: "outfit" }
    ],
    "U01-BLACK": [
      { src: Oe("boxy-black-wo1-front"), label: "On model \xB7 front", status: "photo", view: "front" },
      { src: Oe("boxy-black-wo1-back"), label: "On model \xB7 back", status: "photo", view: "back" },
      { src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-front.webp?v=1796001112", label: "On her \xB7 front", status: "generated", view: "outfit" },
      { src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-back.webp?v=1796001112", label: "On her \xB7 back", status: "generated", view: "outfit" }
    ],
    "U02-BLACK": [
      { src: Oe("boxy-black-wordmark-front"), label: "On model \xB7 front", status: "photo", view: "front" },
      { src: Oe("boxy-black-wordmark-back"), label: "On model \xB7 back", status: "photo", view: "back" }
    ],
    "M01-BLACK": [
      { src: Oe("m01-black-front"), label: "On model \xB7 front", status: "photo" },
      { src: Oe("m01-black-back"), label: "On model \xB7 back", status: "photo", view: "back" },
      { src: Oe("m01-black-detail"), label: "Logo detail", status: "photo" },
      { src: Oe("m01-black-action"), label: "In motion", status: "photo", view: "outfit" }
    ],
    "M01-NAVY-BLUE": [
      { src: Oe("m01-navy-blue-front"), label: "On model \xB7 front", status: "photo" },
      { src: Oe("m01-navy-blue-back"), label: "On model \xB7 back", status: "photo", view: "back" },
      { src: Oe("m01-navy-blue-full-body"), label: "Full outfit", status: "photo", view: "outfit" }
    ],
    "M01-WHITE": [
      { src: Oe("m01-white-front-colour-preview"), label: "On model \xB7 front", status: "preview" }
    ],
    "M01-LIGHT-GRAY": [
      { src: Oe("m01-light-gray-front-colour-preview"), label: "On model \xB7 front", status: "preview" }
    ],
    "M03-BLACK": [
      { src: Oe("m03-black-front"), label: "On model \xB7 front", status: "photo", view: "front" },
      { src: Oe("m03-black-back-outfit"), label: "On model \xB7 back", status: "photo", view: "back" }
    ]
  };
  for (let { sku: e, front: a, back: t } of ph)
    Qr[e] = [
      { src: a, label: "On model \xB7 front", status: "generated", view: "front" },
      { src: t, label: "On model \xB7 back", status: "generated", view: "back" }
    ];

  // src/components/storefront/catalog.ts
  var pu = ["men", "women", "unisex"], vL = {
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
  }, IL = {
    m02: { mark: "WON OF ONE wordmark", detail: "Full WON OF ONE wordmark on the front hem" },
    m03: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    w03: { mark: "WON OF ONE wordmark", detail: "WON OF ONE wordmark treatment" },
    w04: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    u01: { mark: "WO1 chest logo", detail: "WO1 chest logo" },
    u02: { mark: "WON OF ONE wordmark", detail: "WON OF ONE chest wordmark" }
  }, me = nh.map((e) => ({
    styleId: e.id,
    id: e.slug,
    ...dh[e.id],
    category: vL[e.id],
    audience: e.group,
    price: e.priceMinor,
    treatment: IL[e.id],
    variants: e.colours.map((a) => {
      let t = "backImage" in a ? a.backImage : void 0, l = t ? "photo" : a.image.includes("colour-preview") ? "preview" : "placeholder", o = Qr[a.sku], u = ch[a.sku], s = e.id === "m01" ? `/storefront/shoot/m01-${a.name.toLowerCase().replaceAll(" ", "-")}-product-` : void 0, f = [
        ...o ?? [],
        ...u ? [{ src: u, label: "Product \xB7 front", status: "mockup", view: "front" }] : !o || l !== "placeholder" ? [{ src: s ? `${s}front.webp` : a.image, label: o ? "Product \xB7 front" : t ? "Front" : "Product", status: l }] : [],
        ...t ? [{ src: s ? `${s}back.webp` : t, label: o ? "Product \xB7 back" : "Back", status: l }] : []
      ];
      return { ...a, image: f[0].src, backImage: o?.find((i) => i.view === "back")?.src ?? t, photos: f, mediaStatus: f[0].status };
    })
  }));
  function $r(e) {
    return "backImage" in e && typeof e.backImage == "string" ? e.backImage : void 0;
  }
  function $s(e) {
    return pu.some((a) => a === e);
  }
  function kL(e, a) {
    return $s(a) && (e.audience === "Unisex" || e.audience.toLowerCase() === a);
  }
  function ef(e) {
    return me.filter((a) => kL(a, e));
  }
  function af(e) {
    return [...new Set(ef(e).map((a) => a.category))];
  }
  var lo = (e) => new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    currencyDisplay: "code"
  }).format(e / 100), Jr = { "/storefront/court.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-court.jpg?v=1796001113", "/storefront/hanger-rotations/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-side.webp?v=1796001112", "/storefront/hero/studio-intro-end.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112", "/storefront/hero/studio-intro-start.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", "/storefront/instagram/DcCNBKaylHX.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DcCNBKaylHX.jpg?v=1796001112", "/storefront/instagram/Dd1zvRQKQM9.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd1zvRQKQM9.jpg?v=1796001112", "/storefront/instagram/Dd624wVix7l.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd624wVix7l.jpg?v=1796001112", "/storefront/instagram/DdmOLtmI7Hz.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DdmOLtmI7Hz.jpg?v=1796001112", "/storefront/instagram/Ddr0TtNyjuC.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddr0TtNyjuC.jpg?v=1796001112", "/storefront/instagram/Ddz5Hofifcu.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddz5Hofifcu.jpg?v=1796001112", "/storefront/logo.png": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-logo.png?v=1796001112", "/storefront/products/m03-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-blue.webp?v=1796001112", "/storefront/products/m03-light-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-light-gray.webp?v=1796001112", "/storefront/products/m04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-black.webp?v=1796001112", "/storefront/products/m04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-white.webp?v=1796001112", "/storefront/products/m05-beige.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-beige.webp?v=1796001112", "/storefront/products/m05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-black.webp?v=1796001112", "/storefront/products/m05-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-white.webp?v=1796001112", "/storefront/products/u01-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-charcoal.webp?v=1796001112", "/storefront/products/u01-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-dark-blue.webp?v=1796001112", "/storefront/products/u01-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-white.webp?v=1796001112", "/storefront/products/u02-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-charcoal.webp?v=1796001112", "/storefront/products/u02-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-dark-blue.webp?v=1796001112", "/storefront/products/u02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-white.webp?v=1796001112", "/storefront/products/w01-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-coffee-brown.webp?v=1796001112", "/storefront/products/w01-royal-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-royal-blue.webp?v=1796001112", "/storefront/products/w01-wine-red.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-wine-red.webp?v=1796001112", "/storefront/products/w02-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-black.webp?v=1796001112", "/storefront/products/w02-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-coffee-brown.webp?v=1796001112", "/storefront/products/w02-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-navy-blue.webp?v=1796001112", "/storefront/products/w02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-white.webp?v=1796001112", "/storefront/products/w03-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-black.webp?v=1796001112", "/storefront/products/w03-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-brown.webp?v=1796001112", "/storefront/products/w03-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-purple.webp?v=1796001112", "/storefront/products/w03-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-navy-blue.webp?v=1796001112", "/storefront/products/w03-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-pink.webp?v=1796001112", "/storefront/products/w03-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-white.webp?v=1796001112", "/storefront/products/w04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-black.webp?v=1796001112", "/storefront/products/w04-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-brown.webp?v=1796001112", "/storefront/products/w04-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-purple.webp?v=1796001112", "/storefront/products/w04-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-navy-blue.webp?v=1796001112", "/storefront/products/w04-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-pink.webp?v=1796001112", "/storefront/products/w04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-white.webp?v=1796001113", "/storefront/products/w05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-black.webp?v=1796001112", "/storefront/products/w05-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-brown.webp?v=1796001112", "/storefront/products/w05-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-heather-gray.webp?v=1796001112", "/storefront/products/w05-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-pink.webp?v=1796001112", "/storefront/products/w06-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-black.webp?v=1796001112", "/storefront/products/w06-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-brown.webp?v=1796001112", "/storefront/products/w06-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-heather-gray.webp?v=1796001112", "/storefront/products/w06-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-pink.webp?v=1796001112", "/storefront/products/w07-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-black.webp?v=1796001112", "/storefront/products/w07-caramel.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-caramel.webp?v=1796001112", "/storefront/products/w07-khaki.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-khaki.webp?v=1796001112", "/storefront/products/w07-light-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-light-purple.webp?v=1796001112", "/storefront/products/w07-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-pink.webp?v=1796001112", "/storefront/products/w08-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-black.webp?v=1796001112", "/storefront/products/w08-caramel.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-caramel.webp?v=1796001112", "/storefront/products/w08-khaki.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-khaki.webp?v=1796001112", "/storefront/products/w08-light-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-light-purple.webp?v=1796001112", "/storefront/products/w08-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-pink.webp?v=1796001112", "/storefront/shoot/boxy-black-wo1-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-boxy-black-wo1-back-studio-v2.webp?v=1796020925", "/storefront/shoot/boxy-black-wo1-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wo1-front.webp?v=1796001112", "/storefront/shoot/boxy-black-wordmark-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-boxy-black-wordmark-back-studio-v2.webp?v=1796020931", "/storefront/shoot/boxy-black-wordmark-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wordmark-front.webp?v=1796001112", "/storefront/shoot/m01-black-action.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-m01-black-action-studio-v2.webp?v=1796020914", "/storefront/shoot/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-back.webp?v=1796001112", "/storefront/shoot/m01-black-detail.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-detail.webp?v=1796001112", "/storefront/shoot/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-front.webp?v=1796001112", "/storefront/shoot/m01-black-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-back.webp?v=1796001112", "/storefront/shoot/m01-black-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-front.webp?v=1796001112", "/storefront/shoot/m01-light-gray-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-back.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-full-body.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-navy-full-body-studio-v2.webp?v=1796020899", "/storefront/shoot/m01-navy-blue-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-front.webp?v=1796001112", "/storefront/shoot/m01-white-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-white-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-back.webp?v=1796001112", "/storefront/shoot/m01-white-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-front.webp?v=1796001112", "/storefront/shoot/m02-black-front-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-front-retouched.webp?v=1796001112", "/storefront/shoot/m02-black-outfit-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-outfit-retouched.webp?v=1796001112", "/storefront/shoot/m03-black-back-outfit.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-m03-black-back-outfit-studio-v2.webp?v=1796020920", "/storefront/shoot/m03-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m03-black-front.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-back.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-front.webp?v=1796001112", "/storefront/womens/w01-royal-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-back.webp?v=1796001112", "/storefront/womens/w01-royal-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-front.webp?v=1796001112", "/storefront/womens/w04-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-back.webp?v=1796001112", "/storefront/womens/w04-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-front.webp?v=1796001112", "/storefront/womens/w06-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-back.webp?v=1796001112", "/storefront/womens/w06-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-black.mp4": "https://cdn.shopify.com/videos/c/vp/722b63f4d406424399a7c09ab56c403c/722b63f4d406424399a7c09ab56c403c.SD-480p-0.9Mbps-103236560.mp4", "/storefront/hanger-rotations/m01-light-gray.mp4": "https://cdn.shopify.com/videos/c/vp/5f87699f9bd74b178baeaf0482e11839/5f87699f9bd74b178baeaf0482e11839.SD-480p-0.9Mbps-103236561.mp4", "/storefront/hanger-rotations/m01-navy-blue.mp4": "https://cdn.shopify.com/videos/c/vp/47509e8995f34232a34ea08cf6e53a47/47509e8995f34232a34ea08cf6e53a47.SD-480p-0.9Mbps-103236562.mp4", "/storefront/hanger-rotations/m01-white.mp4": "https://cdn.shopify.com/videos/c/vp/da528d23332c41478e8dee2953b8b36a/da528d23332c41478e8dee2953b8b36a.SD-480p-0.9Mbps-103236565.mp4", "/storefront/hero/studio-intro.mp4": "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4", "/storefront/hanger-rotations/rail/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-back.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-m01-navy-blue-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/m01-navy-blue.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue.mp4?v=1796066226", "/storefront/hanger-rotations/rail/m01-white-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-back.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-m01-white-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/m01-white.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white.mp4?v=1796066226", "/storefront/hanger-rotations/rail/m05-beige-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m05-beige-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-m05-beige-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/m05-beige.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-m05-beige.mp4?v=1796241766", "/storefront/hanger-rotations/rail/u01-charcoal-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/u01-charcoal-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-u01-charcoal-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/u01-charcoal.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-u01-charcoal.mp4?v=1796241766", "/storefront/hanger-rotations/rail/w03-pink-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w03-pink-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w03-pink-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/w03-pink.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w03-pink.mp4?v=1796241766", "/storefront/hanger-rotations/rail/w05-heather-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w05-heather-gray-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w05-heather-gray-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/w05-heather-gray.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w05-heather-gray.mp4?v=1796241766", "/storefront/hanger-rotations/rail/w06-brown-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w06-brown-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w06-brown-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/w06-brown.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w06-brown.mp4?v=1796241766", "/storefront/hanger-rotations/rail/w07-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w07-black-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w07-black-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/w07-black.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w07-black.mp4?v=1796241766", "/storefront/signup/wo1-signup-rack.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-signup-rack-v2.webp?v=1796112715" };
  for (let e of me) for (let a of e.variants) {
    a.image = Jr[a.image] || a.image, a.backImage && (a.backImage = Jr[a.backImage] || a.backImage);
    for (let t of a.photos) t.src = Jr[t.src] || t.src;
  }

  // shopify/runtime/jsx-runtime.ts
  var we = re(Lh());

  // shopify/media-dimensions.json
  var yh = {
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
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-m01-navy-blue-side.webp?v=1796241766": {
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
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-m01-white-side.webp?v=1796241766": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-front.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-m05-beige-side.webp?v=1796241766": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-front.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-u01-charcoal-side.webp?v=1796241766": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-front.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w03-pink-side.webp?v=1796241766": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-front.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w05-heather-gray-side.webp?v=1796241766": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-front.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w06-brown-side.webp?v=1796241766": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-front.webp?v=1796066200": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w07-black-side.webp?v=1796241766": {
      width: 450,
      height: 600
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-signup-rack-v2.webp?v=1796112715": {
      width: 900,
      height: 1200
    }
  };

  // shopify/runtime/jsx-runtime.ts
  var wh = yh;
  function bh(e, a) {
    let t = a;
    return e === "img" && t && typeof t.src == "string" && wh[t.src] ? { ...wh[t.src], ...t } : t;
  }
  var r = (e, a, t) => (0, we.jsx)(e, bh(e, a), t), w = (e, a, t) => (0, we.jsxs)(e, bh(e, a), t);

  // shopify/runtime/router.tsx
  function en(e) {
    if (!e.startsWith("/") || e.startsWith("//")) return e;
    let a = new URL(e, "https://wonof1.com"), t = a.pathname.split("/").filter(Boolean);
    return t[0] === "product" && t[2] ? (a.pathname = "/products/" + t[2], a.searchParams.set("department", t[1])) : ["men", "women", "unisex"].includes(t[0]) && (a.pathname = "/pages/" + t[0], t[1] && a.searchParams.set("category", decodeURIComponent(t[1]))), a.pathname + a.search + a.hash;
  }
  function an(e) {
    let a = /^\/pages\/(men|women|unisex)$/.exec(e.pathname);
    if (a) return "/" + a[1] + (e.searchParams.get("category") ? "/" + encodeURIComponent(e.searchParams.get("category")) : "");
    let t = /^\/(?:pages\/shop-|products\/)([^/]+)$/.exec(e.pathname);
    if (t) {
      let l = me.find((s) => s.id === t[1]), o = e.searchParams.get("department"), u = l?.audience === "Unisex" && ["men", "women", "unisex"].includes(o ?? "") ? o : l?.audience.toLowerCase();
      return l ? `/product/${u}/${l.id}` : "/";
    }
    return "/";
  }
  var tn = (0, mu.createContext)({ path: "/", router: { push() {
  } } });
  function xh({ path: e, router: a, children: t }) {
    return /* @__PURE__ */ r(tn.Provider, { value: { path: e, router: a }, children: t });
  }
  var Sh = () => (0, mu.useContext)(tn).path, ln = () => (0, mu.useContext)(tn).router;
  function _({ href: e, children: a, onClick: t, prefetch: l, scroll: o, replace: u, ...s }) {
    let f = ln();
    return /* @__PURE__ */ r("a", { ...s, href: en(e), "data-store-route": e, onClick: (i) => {
      t?.(i), !(i.defaultPrevented || i.button !== 0 || i.metaKey || i.ctrlKey || i.shiftKey || i.altKey || s.target === "_blank" || !e.startsWith("/") || e.startsWith("//")) && /^\/(?:$|#|men(?:\/|$)|women(?:\/|$)|unisex(?:\/|$)|product\/)/.test(e) && (i.preventDefault(), f.push(e, { scroll: o }));
    }, children: a });
  }

  // src/components/storefront/useProductTransitions.ts
  var sn = re(ie());

  // src/components/storefront/motion.ts
  var oo = "cubic-bezier(.22,.8,.2,1)";
  function xa() {
    return typeof window > "u" ? !1 : matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("reduced") || new URLSearchParams(location.search).get("motion") === "reduce";
  }
  var Ht = () => xa() ? "instant" : "smooth";

  // src/components/storefront/useProductTransitions.ts
  var Se, lf = /* @__PURE__ */ new Map();
  var of = xa, Ut = 0.6, kh = `inset(${Ut}% ${Ut}% ${Ut}% ${Ut}%)`, rn = ".product-gallery img, .gallery img";
  function Ch(e, a) {
    let t = e.split("/").filter(Boolean), l = a.split("/").filter(Boolean);
    return e !== a && ["men", "women"].includes(t[0]) && t[0] === l[0] && t.length <= 2 && l.length <= 2;
  }
  function uo(e) {
    let a = e.getBoundingClientRect(), l = (getComputedStyle(e).objectFit === "cover" ? Math.max : Math.min)(a.width / e.naturalWidth, a.height / e.naturalHeight), o = e.naturalWidth * l, u = e.naturalHeight * l;
    return { x: a.x + (a.width - o) / 2, y: a.y + (a.height - u) / 2, width: o, height: u };
  }
  function on() {
    let e = Array.from(document.querySelectorAll(rn)), a = e[0] || null, t = 0;
    for (let l of e) {
      if (!l.naturalWidth) continue;
      let o = uo(l), u = Math.max(0, Math.min(innerHeight, o.y + o.height) - Math.max(0, o.y)) * Math.max(0, Math.min(innerWidth, o.x + o.width) - Math.max(0, o.x));
      u > t && (t = u, a = l);
    }
    return a;
  }
  function fn(e) {
    if (e.hasAttribute("data-rail-product")) {
      let l = e.closest(".clothing-rail"), o = l?.querySelector('.shoot-rail-item[aria-pressed="true"]');
      return o?.querySelector(".garment-rotation-poster") || o?.querySelector(".shoot-rail-face:not(.shoot-rail-back) img") || l?.querySelector('[data-rail-visible="true"] img') || null;
    }
    if (e.hasAttribute("data-quarterzip-product"))
      return e.closest(".qz-showcase")?.querySelector(".qz-worn") || null;
    let a = e.closest(".product-card")?.querySelector(".picture") || e, t = a.matches(":hover") ? a.querySelector("img.card-back") : null;
    return t?.complete && t.naturalWidth ? t : a.querySelector("img");
  }
  function un(e, a) {
    let t = e.closest(".picture, .gallery, .rail-face, .product-photo")?.getBoundingClientRect();
    if (!t) return kh;
    let l = Math.max(Ut, Math.max(0, t.top - a.y) / a.height * 100), o = Math.max(Ut, Math.max(0, a.x + a.width - t.right) / a.width * 100), u = Math.max(Ut, Math.max(0, a.y + a.height - t.bottom) / a.height * 100), s = Math.max(Ut, Math.max(0, t.left - a.x) / a.width * 100);
    return e.closest(".rail-face") && (e.style.clipPath === "inset(0px 50% 0px 0px)" && (o = Math.max(o, 50)), e.style.clipPath === "inset(0px 0px 0px 50%)" && (s = Math.max(s, 50))), `inset(${l}% ${o}% ${u}% ${s}%)`;
  }
  var vh = null, sl;
  function DL(e, a) {
    Se?.cancel();
    let t = uo(e), l = document.createElement("img");
    l.src = e.currentSrc, l.alt = "", l.dataset.productTransition = "quarterzip", l.setAttribute("aria-hidden", "true"), Object.assign(l.style, { position: "fixed", left: `${t.x}px`, top: `${t.y}px`, width: `${t.width}px`, height: `${t.height}px`, zIndex: "90", pointerEvents: "none", transformOrigin: "top left", objectFit: "contain" });
    let o = document.createElement("div");
    o.dataset.productTransition = "veil", o.setAttribute("aria-hidden", "true"), o.inert = !0, Object.assign(o.style, { position: "fixed", inset: "0", background: "white", zIndex: "80", pointerEvents: "none" });
    let u = document.getElementById("main");
    if (u) {
      let b = u.cloneNode(!0);
      b.removeAttribute("id"), b.querySelectorAll("[id]").forEach((x) => x.removeAttribute("id")), b.querySelectorAll(".qz-model").forEach((x) => {
        x.style.visibility = "hidden";
      }), Object.assign(b.style, { position: "absolute", width: `${u.offsetWidth}px`, top: `${u.getBoundingClientRect().top}px`, left: `${u.getBoundingClientRect().left}px`, margin: "0" }), o.append(b);
    }
    document.body.append(o, l), l.style.maskImage = "linear-gradient(to right,transparent,#000 12%,#000 88%,transparent)";
    let s = [], f = null, i = null, n = "", y = !1, g = !1, d = () => {
      if (!y) {
        y = !0, s.forEach((b) => b.cancel()), l.remove(), o.remove(), i?.remove(), f && (f.style.visibility = n), clearTimeout(m), Se?.cancel === d && (Se = void 0);
        for (let b of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(b, d);
      }
    }, m = window.setTimeout(d, 2500);
    for (let b of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(b, d, { passive: !0, once: !0 });
    Se = { href: a, cancel: d, arrive: async () => {
      if (g || y) return;
      if (g = !0, window.scrollTo({ top: 0, behavior: "instant" }), f = document.querySelector(rn), !f) {
        d();
        return;
      }
      if (n = f.style.visibility, f.style.visibility = "hidden", await f.decode().catch(() => {
      }), y || !f.naturalWidth) {
        d();
        return;
      }
      let b = uo(f), x = Math.min(b.width / (t.width * 0.5), b.height / (t.height * 0.4)), A = b.x + b.width / 2 - t.width * 0.5 * x - t.x, p = b.y + b.height / 2 - t.height * 0.36 * x - t.y, c = `translate(${A}px,${p}px) scale(${x})`;
      s.push(l.animate([
        { transform: "none", clipPath: "inset(0% 0% 0% 0%)" },
        { transform: c, clipPath: "inset(16% 25% 44% 25%)" }
      ], { duration: 850, easing: "cubic-bezier(.4,0,.16,1)", fill: "forwards" })), s.push(l.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 590, duration: 140, fill: "forwards" })), i = document.createElement("img"), i.src = f.currentSrc, i.alt = "", i.dataset.productTransition = "incoming", Object.assign(i.style, { position: "fixed", left: `${b.x}px`, top: `${b.y}px`, width: `${b.width}px`, height: `${b.height}px`, objectFit: "contain", zIndex: "91", pointerEvents: "none" }), document.body.append(i), s.push(o.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 80, duration: 460, easing: "ease-in-out", fill: "forwards" }));
      let L = i.animate([{ clipPath: "inset(0 0 100% 0)", transform: "scale(.98)" }, { clipPath: "inset(0 0 0% 0)", transform: "scale(1)" }], { delay: 460, duration: 440, easing: oo, fill: "both" });
      s.push(L), L.finished.then(d, d);
    } };
  }
  function BL() {
    Se?.cancel(), sl = void 0;
  }
  function Ah(e) {
    Mh("/", e);
  }
  function Mh(e, a) {
    if (BL(), of()) {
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
    let n = !1, y = [], g = () => {
      n || (n = !0, f.remove(), y.forEach((m) => m.cancel()), clearTimeout(d), Se?.cancel === g && (Se = void 0), window.removeEventListener("wheel", g), window.removeEventListener("touchstart", g));
    }, d = window.setTimeout(g, 1800);
    window.addEventListener("wheel", g, { passive: !0, once: !0 }), window.addEventListener("touchstart", g, { passive: !0, once: !0 }), Se = { href: e, cancel: g, arrive: () => {
      window.scrollTo({ top: 0, behavior: "instant" }), requestAnimationFrame(() => {
        if (n) return;
        let m = document.querySelector("#main .hero") || document.getElementById("main"), b = u === "curtain" ? 760 : u === "home" ? 700 : 540, x = oo, A = u === "home" ? [{ transform: "scale(1.09)", opacity: 0.55 }, { transform: "none", opacity: 1 }] : u === "curtain" ? [{ transform: "translateY(65px) scale(.97)" }, { transform: "none" }] : u === "rise" ? [{ transform: "translateY(80px)", opacity: 0.4 }, { transform: "none", opacity: 1 }] : [{ transform: `translateX(${s * 70}px)`, opacity: 0.5 }, { transform: "none", opacity: 1 }], p = u === "curtain" ? [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }] : u === "home" ? [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.94) translateY(30px)" }] : u === "rise" ? [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-65px)" }] : [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-s * 100}px)` }];
        m && y.push(m.animate(A, { duration: b, easing: x }));
        let c = f.animate(p, { duration: b, easing: x, fill: "forwards" });
        y.push(c), c.finished.then(g, g);
      });
    } }, a();
  }
  function Ih(e, a, t, l, o) {
    if (Se?.cancel(), !e.naturalWidth || of()) return;
    let u = o || uo(e), s = o ? kh : un(e, u), f = document.createElement("img");
    f.src = e.currentSrc, f.alt = "", f.dataset.productTransition = l ? "return" : "image", f.setAttribute("aria-hidden", "true"), Object.assign(f.style, { position: "fixed", left: u.x + "px", top: u.y + "px", width: u.width + "px", height: u.height + "px", objectFit: "contain", clipPath: s, mixBlendMode: "multiply", zIndex: "90", pointerEvents: "none", transformOrigin: "top left", willChange: "transform,opacity,clip-path" });
    let i = document.createElement("div");
    i.dataset.productTransition = "veil", i.setAttribute("aria-hidden", "true"), Object.assign(i.style, { position: "fixed", inset: "0", background: "white", zIndex: "80", pointerEvents: "none" }), document.body.append(i, f), i.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 140, fill: "forwards" });
    let n = null, y = null, g = "", d = null, m = [], b = !1, x = !1, A = () => {
      if (!b) {
        b = !0, m.forEach((c) => c.cancel()), i.getAnimations().forEach((c) => c.cancel()), i.remove(), f.remove(), d?.remove(), y && (y.style.visibility = g), Se?.cancel === A && (Se = void 0), clearTimeout(p);
        for (let c of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(c, A);
      }
    }, p = window.setTimeout(A, 1800);
    for (let c of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(c, A, { passive: !0, once: !0 });
    Se = {
      href: a,
      cancel: A,
      arrive: async () => {
        if (x || b) return;
        x = !0;
        let c = lf.get(t);
        l ? c?.pathname === a && window.scrollTo({ top: c.scroll, behavior: "instant" }) : window.scrollTo({ top: 0, behavior: "instant" });
        let L = l ? Array.from(document.querySelectorAll("main a[href]")).find((h) => h.getAttribute("data-store-route") === t && (h.querySelector("img") || h.hasAttribute("data-rail-product"))) : null;
        n = l ? L ? fn(L) : null : document.querySelector(rn), n && (y = n, g = y.style.visibility, y.style.visibility = "hidden", await n.decode().catch(() => {
        })), requestAnimationFrame(() => requestAnimationFrame(() => {
          if (b) return;
          let h = n?.naturalWidth ? uo(n) : null, M = h && h.y < innerHeight && h.y + h.height > 0;
          if (i.getAnimations().forEach((v) => v.cancel()), m.push(i.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: "ease-out", fill: "forwards" })), M && n && n.currentSrc !== f.src) {
            d = document.createElement("img"), d.src = n.currentSrc, d.alt = "", d.dataset.productTransition = "incoming", d.setAttribute("aria-hidden", "true"), Object.assign(d.style, { position: "fixed", left: h.x + "px", top: h.y + "px", width: h.width + "px", height: h.height + "px", objectFit: "contain", clipPath: un(n, h), mixBlendMode: "multiply", zIndex: "91", pointerEvents: "none", willChange: "transform,opacity" }), document.body.append(d), m.push(f.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-8px) scale(.985)" }], { duration: 260, easing: "ease-out", fill: "forwards" }));
            let v = d.animate([{ opacity: 0, transform: "translateY(12px) scale(.985)" }, { opacity: 1, transform: "none" }], { delay: 90, duration: 450, easing: oo, fill: "both" });
            m.push(v), v.finished.then(A, A);
            return;
          }
          let T = f.animate([
            { transform: "translate(0,0) scale(1)", opacity: 1, clipPath: s },
            M && n ? { transform: "translate(" + (h.x - u.x) + "px," + (h.y - u.y) + "px) scale(" + h.width / u.width + ")", opacity: 1, clipPath: un(n, h) } : { transform: "translateY(24px) scale(.94)", opacity: 0 }
          ], { duration: l ? 620 : 580, easing: oo, fill: "forwards" });
          m.push(T), T.finished.then(A, A);
        }));
      }
    };
  }
  function Th(e, a) {
    return (0, sn.useLayoutEffect)(() => {
      let t = vh ?? e, l = Ch(t, e);
      if (vh = e, l && !of() && document.querySelectorAll(".products .product-card").forEach((o, u) => {
        o.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], {
          duration: 380,
          delay: Math.min(u, 5) * 35,
          easing: oo,
          fill: "backwards"
        });
      }), Se && e !== Se.href && Se.cancel(), !Se && sl && !e.startsWith("/product/") && Ih(sl.image, e, sl.path, !0, sl.rect), Se) Se.arrive();
      else if (t.startsWith("/product/") && !e.startsWith("/product/")) {
        let o = lf.get(t);
        o?.pathname === e && window.scrollTo({ top: o.scroll, behavior: "instant" });
      } else t !== e && e.startsWith("/product/") && window.scrollTo({ top: 0, behavior: "instant" });
      if (!e.startsWith("/product/")) {
        sl = void 0;
        return;
      }
    }, [e]), (0, sn.useLayoutEffect)(() => {
      if (!e.startsWith("/product/")) return;
      let t = () => {
        let s = on();
        s?.naturalWidth && (sl = { path: e, image: s, rect: uo(s) });
      };
      t();
      let l = on(), o = !0;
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
      u.startsWith("/product/") && !e.startsWith("/product/") && lf.set(u, { pathname: e, scroll: window.scrollY });
      let s = e.startsWith("/product/") && !u.startsWith("/product/");
      if (of()) {
        (s && lf.get(e)?.pathname === u || u.startsWith("/product/")) && (t.preventDefault(), a.push(o, { scroll: !1 }));
        return;
      }
      if (l.hasAttribute("data-quarterzip-product")) {
        let i = fn(l);
        if (i?.naturalWidth) {
          t.preventDefault(), DL(i, u), a.push(o, { scroll: !1 });
          return;
        }
      }
      if (Ch(e, u)) {
        t.preventDefault(), a.push(o, { scroll: !1 });
        return;
      }
      let f = s ? on() : fn(l);
      if (t.preventDefault(), l.classList.contains("brand") || !f?.naturalWidth || !s && !u.startsWith("/product/")) {
        Mh(u, () => a.push(o, { scroll: !1 }));
        return;
      }
      Ih(f, u, s ? e : u, s), a.push(o, { scroll: !1 });
    };
  }

  // src/components/storefront/HolidayBanner.tsx
  var uf = re(ie());
  var RL = 14, Dh = "wo1-holiday-banner-dismissed";
  function EL(e) {
    let a = new Date(e, 11, 25 - RL);
    return a.setHours(23, 59, 59, 999), a;
  }
  function Bh() {
    let [e, a] = (0, uf.useState)(null);
    if ((0, uf.useEffect)(() => {
      let u = /* @__PURE__ */ new Date(), s = EL(u.getFullYear()), f = !1;
      try {
        f = localStorage.getItem(Dh) === String(u.getFullYear());
      } catch {
      }
      if (f || u.getMonth() < 10 || u > s) return;
      let i = new Date(u.getFullYear(), u.getMonth(), u.getDate()), n = Math.round((new Date(s.getFullYear(), s.getMonth(), s.getDate()).getTime() - i.getTime()) / 864e5);
      a({ cutoff: s, daysLeft: n });
    }, []), !e) return null;
    let t = e.cutoff.toLocaleDateString("en-CA", { weekday: "short", month: "short", day: "numeric" }), l = e.daysLeft === 0 ? "Last day" : e.daysLeft === 1 ? "1 day left" : `${e.daysLeft} days left`;
    return /* @__PURE__ */ w("aside", { className: "holiday-banner", "aria-label": "Holiday shipping", children: [
      /* @__PURE__ */ w("p", { children: [
        "Order by ",
        /* @__PURE__ */ r("strong", { children: t }),
        " to get it before Christmas",
        /* @__PURE__ */ w("span", { className: "holiday-banner-left", children: [
          /* @__PURE__ */ r("span", { "aria-hidden": "true", children: " \xB7 " }),
          l
        ] })
      ] }),
      /* @__PURE__ */ r("button", { type: "button", "aria-label": "Dismiss holiday shipping notice", onClick: () => {
        try {
          localStorage.setItem(Dh, String(e.cutoff.getFullYear()));
        } catch {
        }
        a(null);
      }, children: "\xD7" })
    ] });
  }

  // src/components/storefront/SignupPopup.tsx
  var ra = re(ie());

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  var sf = re(ie(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
  var Rh = (e) => e?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

  // node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
  function Eh(e, a, t = []) {
    if (a == null)
      throw new Error("[lucide]: iconNode is required when icon name is used");
    return {
      name: Rh(e),
      size: 24,
      node: a,
      ...t.length > 0 ? { aliases: t } : {}
    };
  }

  // node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
  var Oh = (e) => {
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
  var Hh = (e) => {
    let a = Oh(e);
    return a.charAt(0).toUpperCase() + a.slice(1);
  };

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var gu = re(ie(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
  var hu = (...e) => e.filter((a, t, l) => !!a && a.trim() !== "" && l.indexOf(a) === t).join(" ").trim();

  // node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
  var zt = {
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
  function nn(e) {
    return e != null;
  }
  function Uh(e, a = {}) {
    let t = a.attributeNames ?? {}, l = (d) => t[d] ?? d, o = e.size ?? e.width ?? zt.width, u = e.size ?? e.height ?? zt.height, s = e.aliases?.filter((d) => typeof d == "string" && d.trim() !== "").map((d) => `lucide-${d}`) ?? [], f = [...e.name ? [`lucide-${e.name}`] : [], ...s], i = a.className?.split(" ").filter(Boolean) ?? [], n = a.includeDefaultClasses === !1 ? hu(...i) : hu("lucide", ...f, ...i), y = a.absoluteStrokeWidth ? Number(a.strokeWidth ?? zt["stroke-width"]) * Number(e.size ?? e.width ?? zt.width) / Number(a.size ?? a.width ?? zt.width) : a.strokeWidth ?? zt["stroke-width"];
    return [
      "svg",
      {
        ...Object.entries(zt).reduce((d, [m, b]) => (d[l(m)] = b, d), {}),
        ..."color" in a && a.color && {
          [l("stroke")]: a.color
        },
        ..."size" in a && nn(a.size) && {
          [l("width")]: a.size,
          [l("height")]: a.size
        },
        ..."width" in a && nn(a.width) && {
          [l("width")]: a.width
        },
        ..."height" in a && nn(a.height) && {
          [l("height")]: a.height
        },
        [l("stroke-width")]: y,
        ...n && {
          [l("class")]: n
        },
        [l("viewBox")]: `0 0 ${o} ${u}`,
        ...a.hasA11yProp === !1 ? {
          [l("aria-hidden")]: "true"
        } : {},
        ..."attributes" in a && a.attributes
      },
      e.node.map((d) => {
        let [m, b, x] = d, A = a.nonScalingStroke ? { [l("vector-effect")]: "non-scaling-stroke", ...b } : b;
        return x ? [m, A, x] : [m, A];
      })
    ];
  }

  // node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
  function zh(e, a = {}) {
    return Uh(e, {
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
  var qh = (e) => {
    for (let a in e)
      if (a.startsWith("aria-") || a === "role" || a === "title")
        return !0;
    return !1;
  };

  // node_modules/lucide-react/dist/esm/context.mjs
  var so = re(ie(), 1);
  var OL = (0, so.createContext)({});
  var Nh = () => (0, so.useContext)(OL);

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var Ph = (0, gu.forwardRef)(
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
      iconNode: n = [],
      icon: y = {
        node: n,
        aliases: [],
        size: 24
      },
      ...g
    }, d) => {
      let {
        size: m = 24,
        strokeWidth: b = 2,
        absoluteStrokeWidth: x = !1,
        nonScalingStroke: A = !1,
        color: p = "currentColor",
        className: c = ""
      } = Nh() ?? {}, L = !!i || qh(g), [h, M, T = []] = zh(y, {
        color: e ?? p,
        width: t ?? a ?? m,
        height: l ?? a ?? m,
        strokeWidth: o ?? b,
        absoluteStrokeWidth: u ?? x,
        nonScalingStroke: s ?? A,
        className: hu(c, f),
        hasA11yProp: L,
        attributes: g
      });
      return (0, gu.createElement)(
        h,
        {
          ref: d,
          ...M
        },
        [
          ...T.map(([v, B]) => (0, gu.createElement)(v, B)),
          ...Array.isArray(i) ? i : [i]
        ]
      );
    }
  );

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  function fo(e, a = [], t = []) {
    let l = typeof e == "string" ? Eh(e, a, t) : e, o = (0, sf.forwardRef)(
      ({ className: u, ...s }, f) => (0, sf.createElement)(Ph, {
        ref: f,
        icon: l,
        className: u,
        ...s
      })
    );
    return l.name && (o.displayName = Hh(l.name)), o;
  }

  // node_modules/lucide-react/dist/esm/icons/pause.mjs
  var Fh = {
    name: "pause",
    size: 24,
    node: [
      ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
      ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
    ]
  };
  Fh.node;
  var Lu = fo(Fh);

  // node_modules/lucide-react/dist/esm/icons/play.mjs
  var Gh = {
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
  Gh.node;
  var yu = fo(Gh);

  // node_modules/lucide-react/dist/esm/icons/x.mjs
  var _h = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  _h.node;
  var Ua = fo(_h);

  // src/components/storefront/SignupPopup.tsx
  var Xh = "https://app.kit.com/forms/9810222/subscriptions", Vh = { name: "fields[first_drop_offer]", value: "10_percent" }, HL = new Date(2026, 11, 2), ff = "wo1-signup-popup", UL = 14, zL = 12e3;
  function qL() {
    try {
      return JSON.parse(localStorage.getItem(ff) || "null");
    } catch {
      return null;
    }
  }
  function dn(e) {
    try {
      localStorage.setItem(ff, JSON.stringify(e));
    } catch {
    }
  }
  function NL() {
    let e = document.getElementById("shopify-pc__banner");
    return !!e && e.getBoundingClientRect().height > 0 && getComputedStyle(e).visibility !== "hidden";
  }
  var PL = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-signup-rack-v2.webp?v=1796112715";
  function Wh() {
    let e = (0, ra.useId)(), a = (0, ra.useRef)(null), t = (0, ra.useRef)(null), [l, o] = (0, ra.useState)(!1), [u, s] = (0, ra.useState)("idle"), [f, i] = (0, ra.useState)(""), [n, y] = (0, ra.useState)("");
    (0, ra.useEffect)(() => {
      let m = new URLSearchParams(location.search).get("signup") === "preview";
      if (!m) {
        if (/* @__PURE__ */ new Date() < HL) return;
        let L = qL();
        if (L?.state === "subscribed" || L?.state === "dismissed" && L.until > Date.now()) return;
        try {
          if (sessionStorage.getItem(ff)) return;
        } catch {
        }
      }
      let b = !1, x = () => {
        if (!b) {
          if (NL()) {
            window.setTimeout(x, 2e3);
            return;
          }
          b = !0;
          try {
            sessionStorage.setItem(ff, "shown");
          } catch {
          }
          o(!0), c();
        }
      }, A = () => {
        (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight > 0.5 && x();
      }, p = window.setTimeout(x, m ? 400 : zL);
      window.addEventListener("scroll", A, { passive: !0 });
      let c = () => {
        window.clearTimeout(p), window.removeEventListener("scroll", A);
      };
      return c;
    }, []), (0, ra.useEffect)(() => {
      let m = a.current;
      if (!(!m || !l))
        return m.showModal(), t.current?.focus({ preventScroll: !0 }), () => m.close();
    }, [l]);
    let g = () => {
      u !== "done" && dn({ state: "dismissed", until: Date.now() + UL * 864e5 }), o(!1);
    };
    async function d(m) {
      if (m.preventDefault(), u !== "sending") {
        s("sending"), i("");
        try {
          let b = await fetch(Xh, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(m.currentTarget) }), x = await b.json().catch(() => ({}));
          if (x.status === "quarantined" && typeof x.url == "string" && x.url.startsWith("https://app.kit.com/")) {
            y(x.url), s("verify"), window.open(x.url, "_blank", "noopener");
            return;
          }
          if (!b.ok || x.status !== "success") throw new Error(x.errors?.messages?.[0] || "That email didn't go through. Check it and try again.");
          dn({ state: "subscribed" }), s("done");
        } catch (b) {
          i(b instanceof Error && b.message !== "Failed to fetch" ? b.message : "Couldn't join right now. Please try again in a moment."), s("error");
        }
      }
    }
    return l ? /* @__PURE__ */ w("dialog", { ref: a, className: "signup-popup", "aria-labelledby": `${e}-title`, onCancel: (m) => {
      m.preventDefault(), g();
    }, onClick: (m) => {
      if (m.target !== m.currentTarget) return;
      let b = m.currentTarget.getBoundingClientRect();
      (m.clientX < b.left || m.clientX > b.right || m.clientY < b.top || m.clientY > b.bottom) && g();
    }, children: [
      /* @__PURE__ */ r("div", { className: "signup-photo", children: /* @__PURE__ */ r("img", { src: PL, alt: "" }) }),
      /* @__PURE__ */ w("div", { className: "signup-body", children: [
        /* @__PURE__ */ r("button", { type: "button", className: "signup-close", "aria-label": "Close", onClick: g, children: /* @__PURE__ */ r(Ua, { size: 18, strokeWidth: 1.6 }) }),
        u === "verify" ? /* @__PURE__ */ w("div", { className: "signup-done", "aria-live": "polite", children: [
          /* @__PURE__ */ r("p", { className: "signup-kicker", children: "One more step" }),
          /* @__PURE__ */ r("h2", { id: `${e}-title`, children: "Confirm it\u2019s you." }),
          /* @__PURE__ */ r("p", { className: "signup-text", children: "Our email provider needs a quick check before adding you. Finish it in the new tab and your 10% code will follow." }),
          /* @__PURE__ */ r("a", { className: "signup-submit signup-link", href: n, target: "_blank", rel: "noopener", onClick: () => {
            dn({ state: "subscribed" });
          }, children: "Finish signing up" })
        ] }) : u === "done" ? /* @__PURE__ */ w("div", { className: "signup-done", "aria-live": "polite", children: [
          /* @__PURE__ */ r("p", { className: "signup-kicker", children: "You\u2019re on the list" }),
          /* @__PURE__ */ r("h2", { id: `${e}-title`, children: "Check your inbox." }),
          /* @__PURE__ */ r("p", { className: "signup-text", children: "Your 10% code is on its way. It works on your first order." }),
          /* @__PURE__ */ r("button", { type: "button", className: "signup-submit", onClick: () => o(!1), children: "Keep shopping" })
        ] }) : /* @__PURE__ */ w("form", { action: Xh, method: "post", onSubmit: d, children: [
          /* @__PURE__ */ r("input", { type: "hidden", name: Vh.name, value: Vh.value }),
          /* @__PURE__ */ r("p", { className: "signup-kicker", children: "Won of One" }),
          /* @__PURE__ */ r("h2", { id: `${e}-title`, children: "10% off your first order" }),
          /* @__PURE__ */ r("p", { className: "signup-text", children: "Join the list for new drops, restocks and early access. We\u2019ll email your code." }),
          /* @__PURE__ */ r("label", { className: "signup-sr", htmlFor: `${e}-email`, children: "Email address" }),
          /* @__PURE__ */ w("div", { className: "signup-field", children: [
            /* @__PURE__ */ r("input", { ref: t, id: `${e}-email`, type: "email", name: "email_address", autoComplete: "email", maxLength: 320, placeholder: "Email address", required: !0, "aria-describedby": `${e}-consent` }),
            /* @__PURE__ */ r("button", { type: "submit", className: "signup-submit", disabled: u === "sending", children: u === "sending" ? "Joining\u2026" : "Join" })
          ] }),
          /* @__PURE__ */ w("label", { id: `${e}-consent`, className: "signup-consent", children: [
            /* @__PURE__ */ r("input", { type: "checkbox", required: !0 }),
            /* @__PURE__ */ r("span", { children: "I agree to receive marketing emails from WON OF ONE. I can unsubscribe at any time." })
          ] }),
          u === "error" && /* @__PURE__ */ r("p", { className: "signup-error", role: "alert", children: f }),
          /* @__PURE__ */ r("button", { type: "button", className: "signup-skip", onClick: g, children: "No thanks" })
        ] })
      ] })
    ] }) : null;
  }

  // src/components/storefront/MobileMenu.tsx
  var rf = re(ie());
  function Yh({ open: e, close: a, groups: t }) {
    let l = (0, rf.useRef)(null);
    return (0, rf.useEffect)(() => {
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
        /* @__PURE__ */ r("span", { children: "WON OF ONE" }),
        /* @__PURE__ */ w("button", { onClick: a, "aria-label": "Close menu", autoFocus: !0, children: [
          "Close ",
          /* @__PURE__ */ r("span", { "aria-hidden": "true", children: "\xD7" })
        ] })
      ] }),
      /* @__PURE__ */ r("nav", { "aria-label": "Mobile shop departments", className: "drawer-departments", children: t.map((o) => /* @__PURE__ */ w("details", { name: "shop-department", children: [
        /* @__PURE__ */ w("summary", { children: [
          o.label,
          /* @__PURE__ */ r("span", { "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ w("div", { className: "drawer-links", children: [
          /* @__PURE__ */ w(_, { href: o.href, onClick: a, children: [
            "Shop all ",
            o.label.toLowerCase(),
            " "
          ] }),
          o.links.map((u) => /* @__PURE__ */ r(_, { href: u.href, onClick: a, children: u.label }, u.href))
        ] })
      ] }, o.label)) }),
      /* @__PURE__ */ w("div", { className: "drawer-bottom", children: [
        /* @__PURE__ */ r(_, { href: "/#top", onClick: a, children: "Home" }),
        /* @__PURE__ */ r("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "Instagram" })
      ] })
    ] });
  }

  // src/components/storefront/InstagramFeed.tsx
  var za = re(ie());

  // src/components/storefront/instagram.json
  var io = [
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
  function Kh() {
    let e = (0, za.useRef)(null), a = (0, za.useRef)(null), t = (0, za.useRef)(!1), l = (0, za.useRef)(!1), o = (0, za.useRef)(!1), [u, s] = (0, za.useState)(!1), f = (i) => {
      let n = e.current;
      if (!n) return;
      let y = (n.firstElementChild?.getBoundingClientRect().width || 280) + 6, g = n.scrollWidth - n.clientWidth, d = i > 0 && n.scrollLeft >= g - 3 ? 0 : i < 0 && n.scrollLeft <= 3 ? g : Math.min(g, Math.max(0, n.scrollLeft + i * y));
      n.scrollTo({ left: d, behavior: Ht() });
    };
    return (0, za.useEffect)(() => {
      let i = new IntersectionObserver(([p]) => {
        o.current = p.isIntersecting;
      }, { threshold: 0.25 });
      a.current && i.observe(a.current);
      let n = e.current;
      if (!n) {
        i.disconnect();
        return;
      }
      let y = 0, g = n.scrollLeft, d = 0, m = 0, b = () => {
        let p = n.children[0];
        y = n.children[io.length].offsetLeft - p.offsetLeft, g = n.scrollLeft;
      }, x = new ResizeObserver(b);
      x.observe(n), b();
      let A = (p) => {
        let c = d ? Math.min(p - d, 64) : 0;
        d = p, !u && o.current && !t.current && !l.current && !document.hidden && !xa() && y > 0 ? (g = (g + c * 0.025) % y, n.scrollLeft = g) : g = n.scrollLeft, m = requestAnimationFrame(A);
      };
      return m = requestAnimationFrame(A), () => {
        i.disconnect(), x.disconnect(), cancelAnimationFrame(m);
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
        /* @__PURE__ */ r("h2", { id: "instagram-title", children: /* @__PURE__ */ r("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "@wo1_padel " }) }),
        /* @__PURE__ */ w("div", { className: "instagram-actions", children: [
          /* @__PURE__ */ r("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "Follow on Instagram" }),
          /* @__PURE__ */ w("div", { className: "instagram-arrows", children: [
            /* @__PURE__ */ r("button", { className: "round-control instagram-pause", "aria-label": u ? "Play Instagram carousel" : "Pause Instagram carousel", onClick: () => s((i) => !i), children: u ? /* @__PURE__ */ r(yu, { "aria-hidden": "true", size: 14, strokeWidth: 1.75 }) : /* @__PURE__ */ r(Lu, { "aria-hidden": "true", size: 14, strokeWidth: 1.75 }) }),
            /* @__PURE__ */ r("button", { className: "text-control", "aria-label": "Previous Instagram posts", onClick: () => {
              s(!0), f(-1);
            }, children: "Previous" }),
            /* @__PURE__ */ r("button", { className: "text-control", "aria-label": "Next Instagram posts", onClick: () => {
              s(!0), f(1);
            }, children: "Next" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "instagram-track instagram-continuous", ref: e, onTouchStart: () => s(!0), onWheel: (i) => {
        Math.abs(i.deltaX) > Math.abs(i.deltaY) && s(!0);
      }, children: [...io, ...io].map((i, n) => /* @__PURE__ */ w("a", { "aria-hidden": n >= io.length ? !0 : void 0, tabIndex: n >= io.length ? -1 : void 0, href: i.href, target: "_blank", rel: "noopener noreferrer", className: "instagram-post", "aria-label": `${i.alt}, view on Instagram`, children: [
        /* @__PURE__ */ r("img", { src: i.image, alt: i.alt, width: 640, height: 800, loading: "lazy", decoding: "async" }),
        /* @__PURE__ */ r("span", { className: "instagram-open", "aria-hidden": "true", children: "View on Instagram" })
      ] }, i.href + n)) })
    ] });
  }

  // src/components/storefront/PurchaseOptions.tsx
  var fl = re(ie());

  // src/components/storefront/BagDrawer.tsx
  var _e = re(ie());
  var jh = 2e4, nf = () => window.dispatchEvent(new Event("wo1:bag-open")), GL = {
    "T-shirts": ["Shorts", "Leggings", "Quarter-zips", "Sweatpants"],
    "Boxy tees": ["Shorts", "Sweatpants", "Leggings"],
    Shorts: ["T-shirts", "Quarter-zips", "Boxy tees"],
    "Quarter-zips": ["Shorts", "T-shirts"],
    Tanks: ["Leggings", "Jackets", "Sweatpants"],
    Leggings: ["Tanks", "T-shirts", "Jackets"],
    Sweatpants: ["Jackets", "T-shirts", "Tanks"],
    Jackets: ["Sweatpants", "Leggings", "Tanks"]
  }, cn = (e) => me.find((a) => a.id === e), Zh = (e) => `/product/${e.audience.toLowerCase()}/${e.id}`, _L = (e) => {
    let a = e.variants[0];
    return a.photos.find((t) => t.label.startsWith("Product"))?.src ?? a.image;
  };
  function XL(e) {
    let a = e?.items.map((s) => cn(s.handle)).find(Boolean);
    if (!e || !a) return [];
    let t = new Set(e.items.map((s) => s.handle)), l = new Set(e.items.map((s) => cn(s.handle)?.category)), o = GL[a.category] ?? [], u = (s) => {
      let f = o.indexOf(s.category);
      return f < 0 ? 99 : f;
    };
    return me.filter((s) => !t.has(s.id) && !l.has(s.category) && u(s) < 99).filter((s) => s.audience === a.audience || s.audience === "Unisex" || a.audience === "Unisex").sort((s, f) => u(s) - u(f)).filter((s, f, i) => i.findIndex((n) => n.category === s.category) === f).slice(0, 2);
  }
  function wu(e, a) {
    return a === "CAD" ? lo(e) : new Intl.NumberFormat("en-CA", { style: "currency", currency: a, currencyDisplay: "code" }).format(e / 100);
  }
  function VL(e) {
    let a = e.options_with_values?.filter((t) => t.value !== "Default Title");
    return a?.length ? a.map((t) => t.value).join(" \xB7 ") : e.variant_title ?? "";
  }
  function WL(e) {
    if (!e) return null;
    try {
      let a = new URL(e, location.origin);
      return a.searchParams.set("width", "240"), a.toString();
    } catch {
      return e;
    }
  }
  function Qh() {
    let e = (0, _e.useRef)(null), [a, t] = (0, _e.useState)(!1), [l, o] = (0, _e.useState)(null), [u, s] = (0, _e.useState)(null), [f, i] = (0, _e.useState)(""), [n, y] = (0, _e.useState)(""), [g, d] = (0, _e.useState)(""), m = (0, _e.useCallback)(async () => {
      try {
        let S = await fetch("/cart.js", { headers: { Accept: "application/json" } });
        S.ok && o(await S.json());
      } catch {
      }
    }, []);
    (0, _e.useEffect)(() => {
      if (!window.Shopify) return;
      let S = () => {
        i(""), t(!0), m();
      }, D = () => {
        m();
      };
      return window.addEventListener("wo1:bag-open", S), window.addEventListener("wo1:cart-updated", D), () => {
        window.removeEventListener("wo1:bag-open", S), window.removeEventListener("wo1:cart-updated", D);
      };
    }, [m]);
    let b = (0, _e.useCallback)(() => t(!1), []);
    (0, _e.useEffect)(() => {
      let S = e.current;
      if (!S || !a) return;
      S.showModal();
      let D = document.body.style.overflow;
      return document.body.style.overflow = "hidden", () => {
        document.body.style.overflow = D, S.close();
      };
    }, [a]);
    async function x(S, D) {
      let E = await fetch(S, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(D)
      }), X = await E.json();
      if (!E.ok) throw new Error(X.description || "That didn't update. Please try again.");
      return X;
    }
    let A = l?.discount_codes ?? [];
    async function p(S, D) {
      if (!u) {
        s("discount"), i(""), d("");
        try {
          let E = await x("/cart/update.js", { discount: S.join(",") }), X = D ? E.discount_codes?.find((Xe) => Xe.code.toLowerCase() === D.toLowerCase()) : void 0;
          D && !X?.applicable ? (E = await x("/cart/update.js", { discount: S.filter((Xe) => Xe.toLowerCase() !== D.toLowerCase()).join(",") }), d(`\u201C${D}\u201D can't be used on this order.`)) : D && y(""), o(E);
        } catch (E) {
          d(E instanceof Error ? E.message : "That code didn't go through. Please try again.");
        } finally {
          s(null);
        }
      }
    }
    function c(S) {
      S.preventDefault();
      let D = n.trim();
      if (D) {
        if (A.some((E) => E.code.toLowerCase() === D.toLowerCase())) {
          y("");
          return;
        }
        p([...A.filter((E) => E.applicable).map((E) => E.code), D], D);
      }
    }
    async function L(S, D) {
      if (!u) {
        s(S.key), i("");
        try {
          o(await x("/cart/change.js", { id: S.key, quantity: D })), window.dispatchEvent(new Event("wo1:cart-updated"));
        } catch (E) {
          i(E instanceof Error ? E.message : "That didn't update. Please try again.");
        } finally {
          s(null);
        }
      }
    }
    if (!a) return null;
    let h = l?.items ?? [], M = XL(l), T = l?.item_count ?? 0, v = l ? jh - l.total_price : 0, B = l?.currency === "CAD" && h.length > 0;
    return /* @__PURE__ */ w("dialog", { ref: e, className: "mobile-drawer bag-drawer", "aria-labelledby": "bag-title", onCancel: (S) => {
      S.preventDefault(), b();
    }, onClick: (S) => {
      if (S.target !== S.currentTarget) return;
      let D = S.currentTarget.getBoundingClientRect();
      (S.clientX < D.left || S.clientX > D.right || S.clientY < D.top || S.clientY > D.bottom) && b();
    }, children: [
      /* @__PURE__ */ w("div", { className: "drawer-top", children: [
        /* @__PURE__ */ w("h2", { id: "bag-title", children: [
          "Your cart",
          T > 0 && /* @__PURE__ */ w("span", { children: [
            " (",
            T,
            ")"
          ] })
        ] }),
        /* @__PURE__ */ r("button", { type: "button", onClick: b, "aria-label": "Close cart", autoFocus: !0, children: /* @__PURE__ */ r(Ua, { size: 20, strokeWidth: 1.5 }) })
      ] }),
      l ? h.length ? /* @__PURE__ */ w(we.Fragment, { children: [
        B && /* @__PURE__ */ w("div", { className: "bag-shipping", children: [
          /* @__PURE__ */ r("p", { "aria-live": "polite", children: v > 0 ? /* @__PURE__ */ w(we.Fragment, { children: [
            "You\u2019re ",
            /* @__PURE__ */ r("strong", { children: wu(v, l.currency) }),
            " away from free shipping"
          ] }) : /* @__PURE__ */ w(we.Fragment, { children: [
            "You\u2019ve got ",
            /* @__PURE__ */ r("strong", { children: "free shipping" })
          ] }) }),
          /* @__PURE__ */ r("div", { className: "bag-shipping-track", "aria-hidden": "true", children: /* @__PURE__ */ r("span", { style: { transform: `scaleX(${Math.min(1, Math.max(0, l.total_price / jh))})` } }) })
        ] }),
        /* @__PURE__ */ w("div", { className: "bag-scroll", children: [
          /* @__PURE__ */ r("ul", { className: "bag-items", children: h.map((S) => {
            let D = cn(S.handle), E = (X, Xe, Ne) => D ? /* @__PURE__ */ r(_, { href: Zh(D), onClick: b, className: X, tabIndex: Ne ? -1 : void 0, "aria-hidden": Ne || void 0, children: Xe }) : /* @__PURE__ */ r("a", { href: S.url, className: X, tabIndex: Ne ? -1 : void 0, "aria-hidden": Ne || void 0, children: Xe });
            return /* @__PURE__ */ w("li", { className: "bag-item", "aria-busy": u === S.key, children: [
              E("bag-image", S.image && /* @__PURE__ */ r("img", { src: WL(S.image), alt: "", loading: "lazy" }), !0),
              /* @__PURE__ */ w("div", { className: "bag-info", children: [
                E("bag-name", S.product_title),
                /* @__PURE__ */ r("p", { className: "bag-variant", children: VL(S) }),
                /* @__PURE__ */ w("div", { className: "bag-actions", children: [
                  /* @__PURE__ */ w("div", { className: "bag-quantity", role: "group", "aria-label": `Quantity, ${S.product_title}`, children: [
                    /* @__PURE__ */ r("button", { type: "button", "aria-label": "One fewer", disabled: !!u, onClick: () => L(S, S.quantity - 1), children: "\u2212" }),
                    /* @__PURE__ */ r("span", { "aria-live": "polite", children: S.quantity }),
                    /* @__PURE__ */ r("button", { type: "button", "aria-label": "One more", disabled: !!u, onClick: () => L(S, S.quantity + 1), children: "+" })
                  ] }),
                  /* @__PURE__ */ r("button", { type: "button", className: "bag-remove", disabled: !!u, onClick: () => L(S, 0), children: "Remove" })
                ] })
              ] }),
              /* @__PURE__ */ w("p", { className: "bag-price", children: [
                S.original_line_price > S.final_line_price && /* @__PURE__ */ r("s", { children: wu(S.original_line_price, l.currency) }),
                wu(S.final_line_price, l.currency)
              ] })
            ] }, S.key);
          }) }),
          f && /* @__PURE__ */ r("p", { className: "bag-error", role: "alert", children: f }),
          M.length > 0 && /* @__PURE__ */ w("section", { className: "bag-extras", "aria-labelledby": "bag-extras-title", children: [
            /* @__PURE__ */ r("h3", { id: "bag-extras-title", children: "Complete the set" }),
            /* @__PURE__ */ r("div", { children: M.map((S) => /* @__PURE__ */ w(_, { href: Zh(S), onClick: b, className: "bag-extra", children: [
              /* @__PURE__ */ r("span", { className: "bag-extra-image", children: /* @__PURE__ */ r("img", { src: _L(S), alt: "", loading: "lazy" }) }),
              /* @__PURE__ */ r("span", { className: "bag-extra-name", children: S.name }),
              /* @__PURE__ */ r("span", { className: "bag-extra-price", children: lo(S.price) })
            ] }, S.id)) })
          ] })
        ] }),
        /* @__PURE__ */ w("div", { className: "bag-footer", children: [
          /* @__PURE__ */ w("form", { className: "bag-code", onSubmit: c, children: [
            /* @__PURE__ */ r("label", { className: "fit-sr-only", htmlFor: "bag-code", children: "Discount code" }),
            /* @__PURE__ */ r("input", { id: "bag-code", value: n, onChange: (S) => {
              y(S.target.value), d("");
            }, placeholder: "Discount code", autoComplete: "off", autoCapitalize: "characters", spellCheck: !1, "aria-describedby": g ? "bag-code-error" : void 0 }),
            /* @__PURE__ */ r("button", { type: "submit", disabled: !n.trim() || !!u, children: u === "discount" ? "\u2026" : "Apply" })
          ] }),
          g && /* @__PURE__ */ r("p", { id: "bag-code-error", className: "bag-code-error", role: "alert", children: g }),
          A.length > 0 && /* @__PURE__ */ r("ul", { className: "bag-codes", "aria-label": "Discount codes", children: A.map((S) => /* @__PURE__ */ w("li", { "data-applies": S.applicable, children: [
            /* @__PURE__ */ w("span", { children: [
              S.code.toUpperCase(),
              !S.applicable && /* @__PURE__ */ r("small", { children: " \xB7 not applied to these items" })
            ] }),
            /* @__PURE__ */ r("button", { type: "button", "aria-label": `Remove code ${S.code}`, disabled: !!u, onClick: () => p(A.filter((D) => D.code !== S.code).map((D) => D.code)), children: /* @__PURE__ */ r(Ua, { size: 13, strokeWidth: 1.6 }) })
          ] }, S.code)) }),
          l.total_discount > 0 && /* @__PURE__ */ w("p", { className: "bag-row", children: [
            /* @__PURE__ */ r("span", { children: "Discounts" }),
            /* @__PURE__ */ w("span", { children: [
              "\u2212",
              wu(l.total_discount, l.currency)
            ] })
          ] }),
          /* @__PURE__ */ w("p", { className: "bag-row bag-subtotal", children: [
            /* @__PURE__ */ r("span", { children: "Subtotal" }),
            /* @__PURE__ */ r("strong", { children: wu(l.total_price, l.currency) })
          ] }),
          /* @__PURE__ */ r("p", { className: "bag-note", children: "Shipping and taxes calculated at checkout." }),
          /* @__PURE__ */ r("a", { className: "buy-link bag-checkout", href: "/checkout", children: "Checkout" }),
          /* @__PURE__ */ r("a", { className: "bag-view", href: "/cart", children: "View full cart" })
        ] })
      ] }) : /* @__PURE__ */ w("div", { className: "bag-empty", children: [
        /* @__PURE__ */ r("p", { children: "Your cart is empty." }),
        /* @__PURE__ */ w("div", { children: [
          /* @__PURE__ */ r(_, { className: "buy-link", href: "/men", onClick: b, children: "Shop men" }),
          /* @__PURE__ */ r(_, { className: "buy-link", href: "/women", onClick: b, children: "Shop women" })
        ] })
      ] }) : /* @__PURE__ */ r("p", { className: "bag-loading", children: "Loading\u2026" })
    ] });
  }

  // src/components/storefront/SizeGuide.tsx
  var ke = re(ie());

  // src/components/storefront/size-guides.ts
  var bu = {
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
  bu.w04 = bu.w03;
  var Jh = (e, a) => a === "in" ? e * 2.54 : e, pn = (e, a) => a === "in" ? e / 2.54 : e;
  function $h(e, a, t) {
    if (e.compare.some((s) => !Number.isFinite(a[s]) || a[s] <= 0) || e.compare.some((s) => {
      let f = e.measurements[s];
      return a[s] < Math.min(...f) - 3 || a[s] > Math.max(...f) + 3;
    })) return null;
    let l = e.sizes.map((s, f) => ({
      size: s,
      index: f,
      score: e.compare.reduce((i, n) => {
        let y = e.measurements[n], g = (y[y.length - 1] - y[0]) / (y.length - 1) || 1;
        return i + ((a[n] - y[f]) / g) ** 2;
      }, 0)
    })).sort((s, f) => s.score - f.score), o = l[0];
    if (e.compare.some((s) => Math.abs(a[s] - e.measurements[s][o.index]) > 3)) return null;
    let u = o.index + (t === "closer" ? -1 : t === "roomier" ? 1 : 0);
    return u < 0 || u >= e.sizes.length ? null : { size: e.sizes[u], index: u, baseline: o.size, between: Math.abs(l[1].score - o.score) < 0.01 };
  }

  // src/components/storefront/SizeGuide.tsx
  var a1 = (e) => !!bu[e], YL = {
    Chest: "Straight across, just below the armholes.",
    Bust: "Straight across the fullest part of the top.",
    Underbust: "Straight across the band below the bust.",
    Waist: "Across the waistband, without stretching it.",
    Hip: "Straight across the widest part of the hips.",
    Length: "From the highest shoulder point to the hem.",
    Shoulder: "Across the back, seam to seam.",
    "Sleeve length": "From the shoulder seam to the cuff."
  }, KL = [
    { value: "closer", label: "Closer" },
    { value: "same", label: "As is" },
    { value: "roomier", label: "Roomier" }
  ], jL = {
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
  function e1({ shape: e, values: a, keys: t, active: l }) {
    let o = jL[e];
    return /* @__PURE__ */ r("svg", { className: "fit-diagram", viewBox: "44 18 226 190", "aria-hidden": "true", children: /* @__PURE__ */ w("g", { transform: "translate(30 24)", children: [
      /* @__PURE__ */ r("path", { className: "garment", d: o.garment }),
      /* @__PURE__ */ r("path", { className: "seam", d: o.seams }),
      t.map((u) => {
        let s = o.lines[u];
        if (!s) return null;
        let [f, i] = s.label;
        return /* @__PURE__ */ w("g", { className: `fit-line${l === u ? " is-active" : ""}`, children: [
          /* @__PURE__ */ r("line", { x1: s.from[0], y1: s.from[1], x2: s.to[0], y2: s.to[1] }),
          /* @__PURE__ */ r("circle", { cx: s.from[0], cy: s.from[1], r: "2" }),
          /* @__PURE__ */ r("circle", { cx: s.to[0], cy: s.to[1], r: "2" }),
          /* @__PURE__ */ w("text", { x: f, y: i, textAnchor: "middle", transform: s.rotate ? `rotate(${s.rotate} ${f} ${i})` : void 0, children: [
            u === "Sleeve length" ? "Sleeve" : u,
            " ",
            /* @__PURE__ */ r("tspan", { className: "val", children: a[u] || "\u2013" })
          ] })
        ] }, u);
      })
    ] }) });
  }
  function t1({ styleId: e, productName: a, availableSizes: t, selectedSize: l, view: o, onView: u, onClose: s, onSelect: f }) {
    let i = bu[e], n = (0, ke.useId)(), y = (0, ke.useRef)(null), g = (0, ke.useRef)(null), d = o !== null, [m, b] = (0, ke.useState)("cm"), [x, A] = (0, ke.useState)({}), [p, c] = (0, ke.useState)({}), [L, h] = (0, ke.useState)("same"), [M, T] = (0, ke.useState)(!1), [v, B] = (0, ke.useState)(), [S, D] = (0, ke.useState)(), E = `wo1-fit-v1-${e}`;
    (0, ke.useEffect)(() => {
      try {
        let k = JSON.parse(localStorage.getItem(E) || "null");
        k && typeof k.measurements == "object" && k.measurements !== null && Object.values(k.measurements).every((ee) => typeof ee == "number" && Number.isFinite(ee) && ee > 0 && ee < 300) && ["closer", "same", "roomier"].includes(k.fit) && (A(k.measurements), c(Object.fromEntries(Object.entries(k.measurements).map(([ee, Ve]) => [ee, String(Ve)]))), h(k.fit), T(!0));
      } catch {
      }
    }, [E]), (0, ke.useEffect)(() => {
      let k = y.current;
      if (!k || !d) return;
      k.showModal(), g.current?.focus({ preventScroll: !0 });
      let ee = document.body.style.overflow;
      return document.body.style.overflow = "hidden", () => {
        document.body.style.overflow = ee, k.close();
      };
    }, [d]);
    let X = i ? $h(i, x, L) : null, Xe = i ? i.compare.every((k) => Number.isFinite(x[k])) : !1;
    if ((0, ke.useEffect)(() => {
      !d || !i || D((k) => k && i.sizes.includes(k) ? k : l && i.sizes.includes(l) ? l : X?.size ?? (i.sizes.includes("M") ? "M" : i.sizes[Math.floor((i.sizes.length - 1) / 2)]));
    }, [d]), (0, ke.useEffect)(() => {
      if (M)
        try {
          localStorage.setItem(E, JSON.stringify({ measurements: x, fit: L }));
        } catch {
        }
    }, [M, x, L, E]), !i) return null;
    let Ne = S && i.sizes.includes(S) ? S : i.sizes[0], st = i.sizes.indexOf(Ne), C = Object.keys(i.measurements), R = (k) => String(Number(pn(k, m).toFixed(1))), ue = (k) => t.some((ee) => ee.toUpperCase() === k.toUpperCase()), H = m === "cm" ? "centimetres" : "inches", Y = i.shape === "bottom" ? "pair of shorts or trousers" : "top", Ae = (k) => k === "Length" && i.shape === "bottom" ? "From the top of the waistband to the hem, not the inseam." : YL[k], q = (k) => {
      k !== m && (c(Object.fromEntries(Object.entries(x).map(([ee, Ve]) => [ee, Ve === void 0 ? "" : String(Number(pn(Ve, k).toFixed(1)))]))), b(k));
    }, Me = () => {
      try {
        localStorage.removeItem(E);
      } catch {
      }
    }, Sa = o === "chart" ? Ne : X?.size, no = t.length ? Sa ? ue(Sa) ? { label: `Select size ${Sa}`, action: () => {
      f(Sa), s();
    } } : { label: `${Sa} isn\u2019t available in this colour` } : { label: Xe ? "No close match" : "Enter your measurements" } : { label: "Done", action: s };
    return /* @__PURE__ */ w("dialog", { ref: y, className: "fit-drawer", "aria-labelledby": `${n}-title`, onCancel: (k) => {
      k.preventDefault(), s();
    }, onClick: (k) => {
      if (k.target !== k.currentTarget) return;
      let ee = k.currentTarget.getBoundingClientRect();
      (k.clientX < ee.left || k.clientX > ee.right || k.clientY < ee.top || k.clientY > ee.bottom) && s();
    }, children: [
      /* @__PURE__ */ w("header", { className: "fit-head", children: [
        /* @__PURE__ */ w("div", { children: [
          /* @__PURE__ */ r("p", { className: "fit-kicker", children: "The fit guide" }),
          /* @__PURE__ */ r("h2", { id: `${n}-title`, ref: g, tabIndex: -1, children: a.replace(/^won of one\s+/i, "") })
        ] }),
        /* @__PURE__ */ r("button", { type: "button", className: "fit-close", "aria-label": "Close fit guide", onClick: s, children: /* @__PURE__ */ r(Ua, { size: 18, strokeWidth: 1.6 }) })
      ] }),
      /* @__PURE__ */ w("div", { className: "fit-bar", children: [
        /* @__PURE__ */ r("div", { className: "fit-tabs", role: "tablist", "aria-label": "Fit guide", children: ["chart", "finder"].map((k) => /* @__PURE__ */ r("button", { type: "button", role: "tab", id: `${n}-${k}`, "aria-selected": o === k, "aria-controls": `${n}-panel`, onClick: () => u(k), children: k === "chart" ? "Size chart" : "Find my size" }, k)) }),
        /* @__PURE__ */ r("div", { className: "fit-units", role: "group", "aria-label": "Units", children: ["cm", "in"].map((k) => /* @__PURE__ */ r("button", { type: "button", "aria-pressed": m === k, onClick: () => q(k), children: k }, k)) })
      ] }),
      /* @__PURE__ */ r("div", { className: "fit-scroll", id: `${n}-panel`, role: "tabpanel", "aria-labelledby": `${n}-${o ?? "chart"}`, children: o === "finder" ? /* @__PURE__ */ w(we.Fragment, { children: [
        /* @__PURE__ */ w("p", { className: "fit-intro", children: [
          "Measure a ",
          Y,
          " you already love wearing. Lay it flat and keep the tape straight, without stretching."
        ] }),
        /* @__PURE__ */ w("figure", { className: "fit-figure", children: [
          /* @__PURE__ */ r(e1, { shape: i.shape, keys: i.compare, active: v, values: Object.fromEntries(i.compare.map((k) => [k, p[k] ?? ""])) }),
          /* @__PURE__ */ w("figcaption", { children: [
            /* @__PURE__ */ r("span", { children: "Your garment, laid flat" }),
            /* @__PURE__ */ r("span", { children: m })
          ] })
        ] }),
        /* @__PURE__ */ r("div", { className: "fit-fields", children: i.compare.map((k) => /* @__PURE__ */ w("label", { className: "fit-field", htmlFor: `${n}-${k}`, children: [
          /* @__PURE__ */ r("span", { children: k }),
          /* @__PURE__ */ w("span", { className: "fit-input", children: [
            /* @__PURE__ */ r(
              "input",
              {
                id: `${n}-${k}`,
                type: "number",
                inputMode: "decimal",
                min: "0.1",
                max: m === "cm" ? 300 : 118,
                step: "any",
                placeholder: "0",
                "aria-describedby": `${n}-${k}-help`,
                value: p[k] ?? "",
                onFocus: () => B(k),
                onBlur: () => B(void 0),
                onChange: (ee) => {
                  let Ve = ee.target.value, Su = Number(Ve);
                  c((nl) => ({ ...nl, [k]: Ve })), A((nl) => ({ ...nl, [k]: Ve === "" || !(Su > 0) ? void 0 : Jh(Su, m) }));
                }
              }
            ),
            /* @__PURE__ */ r("span", { children: m })
          ] }),
          /* @__PURE__ */ r("small", { id: `${n}-${k}-help`, children: Ae(k) })
        ] }, k)) }),
        /* @__PURE__ */ w("fieldset", { className: "fit-pref", children: [
          /* @__PURE__ */ r("legend", { children: "How do you want it to fit, compared with yours?" }),
          /* @__PURE__ */ r("div", { className: "fit-segment", children: KL.map((k) => /* @__PURE__ */ r("button", { type: "button", "aria-pressed": L === k.value, onClick: () => h(k.value), children: k.label }, k.value)) })
        ] }),
        /* @__PURE__ */ r("div", { className: "fit-result", "aria-live": "polite", children: Xe ? X ? /* @__PURE__ */ w(we.Fragment, { children: [
          /* @__PURE__ */ w("div", { className: "fit-result-head", children: [
            /* @__PURE__ */ r("span", { className: "fit-result-size", children: X.size }),
            /* @__PURE__ */ w("p", { children: [
              X.between ? "You\u2019re between sizes." : "Your best match.",
              /* @__PURE__ */ r("small", { children: X.between ? `Compare ${X.size} with the size next to it in the chart.` : L === "same" ? "Closest to the garment you measured." : `${X.baseline} is closest; we went one size ${L === "closer" ? "down" : "up"}.` })
            ] })
          ] }),
          /* @__PURE__ */ r("dl", { className: "fit-compare", children: i.compare.map((k) => {
            let ee = i.measurements[k][X.index] - x[k], Ve = k === "Length" || k === "Sleeve length", Su = ee > 0 ? Ve ? "longer" : "wider" : Ve ? "shorter" : "narrower", nl = R(Math.abs(ee)), v1 = m === "cm" ? "cm" : nl === "1" ? "inch" : "inches";
            return /* @__PURE__ */ w("div", { children: [
              /* @__PURE__ */ r("dt", { children: k }),
              /* @__PURE__ */ r("dd", { children: Math.abs(ee) < 0.5 ? "Same" : `${nl} ${v1} ${Su}` })
            ] }, k);
          }) })
        ] }) : /* @__PURE__ */ w("p", { className: "fit-empty", children: [
          "Those measurements don\u2019t sit close to any size in this style. Check them against the ",
          /* @__PURE__ */ r("button", { type: "button", className: "fit-inline", onClick: () => u("chart"), children: "size chart" }),
          "."
        ] }) : /* @__PURE__ */ w("p", { className: "fit-empty", children: [
          "Add ",
          i.compare.length === 2 ? "both" : `all ${i.compare.length}`,
          " measurements and your size appears here."
        ] }) }),
        /* @__PURE__ */ w("label", { className: "fit-remember", children: [
          /* @__PURE__ */ r("input", { type: "checkbox", checked: M, onChange: (k) => {
            T(k.target.checked), k.target.checked || Me();
          } }),
          /* @__PURE__ */ r("span", { children: "Remember these measurements on this device" })
        ] })
      ] }) : /* @__PURE__ */ w(we.Fragment, { children: [
        /* @__PURE__ */ r("div", { className: "fit-sizes", role: "group", "aria-label": "Show measurements for size", children: i.sizes.map((k) => /* @__PURE__ */ w("button", { type: "button", "aria-pressed": k === Ne, "data-match": k === X?.size, onClick: () => D(k), children: [
          k,
          k === X?.size && /* @__PURE__ */ r("span", { className: "fit-sr-only", children: " (your match)" })
        ] }, k)) }),
        /* @__PURE__ */ w("figure", { className: "fit-figure", children: [
          /* @__PURE__ */ r(e1, { shape: i.shape, keys: C, values: Object.fromEntries(C.map((k) => [k, R(i.measurements[k][st])])) }),
          /* @__PURE__ */ w("figcaption", { children: [
            /* @__PURE__ */ w("span", { children: [
              "Size ",
              Ne,
              ", measured flat"
            ] }),
            /* @__PURE__ */ r("span", { children: m })
          ] })
        ] }),
        /* @__PURE__ */ r("div", { className: "fit-table-wrap", tabIndex: 0, role: "region", "aria-label": "All sizes. Scroll sideways for every measurement.", children: /* @__PURE__ */ w("table", { className: "fit-table", children: [
          /* @__PURE__ */ w("caption", { className: "fit-sr-only", children: [
            a,
            " garment measurements in ",
            H
          ] }),
          /* @__PURE__ */ r("thead", { children: /* @__PURE__ */ w("tr", { children: [
            /* @__PURE__ */ r("th", { scope: "col", children: "Size" }),
            C.map((k) => /* @__PURE__ */ r("th", { scope: "col", children: k }, k))
          ] }) }),
          /* @__PURE__ */ r("tbody", { children: i.sizes.map((k, ee) => /* @__PURE__ */ w("tr", { className: k === Ne ? "is-chosen" : void 0, onClick: () => D(k), children: [
            /* @__PURE__ */ w("th", { scope: "row", children: [
              k,
              k === X?.size && /* @__PURE__ */ r("i", { className: "fit-match-dot", title: "Your match" })
            ] }),
            C.map((Ve) => /* @__PURE__ */ r("td", { children: R(i.measurements[Ve][ee]) }, Ve))
          ] }, k)) })
        ] }) }),
        /* @__PURE__ */ w("p", { className: "fit-note", children: [
          "Garment measurements, taken flat in ",
          H,
          ". Each piece can vary by 1\u20133 cm. Size labels are specific to this style."
        ] }),
        /* @__PURE__ */ w("details", { className: "fit-howto", children: [
          /* @__PURE__ */ r("summary", { children: "How we measure" }),
          /* @__PURE__ */ r("dl", { children: C.map((k) => /* @__PURE__ */ w("div", { children: [
            /* @__PURE__ */ r("dt", { children: k }),
            /* @__PURE__ */ r("dd", { children: Ae(k) })
          ] }, k)) })
        ] }),
        /* @__PURE__ */ w("button", { type: "button", className: "fit-finder-cta", onClick: () => u("finder"), children: [
          /* @__PURE__ */ r("span", { children: "Not sure which size?" }),
          /* @__PURE__ */ w("span", { children: [
            "Compare with a ",
            Y,
            " you own \u2192"
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ r("footer", { className: "fit-foot", children: /* @__PURE__ */ r("button", { type: "button", className: "fit-cta", disabled: !no.action, onClick: no.action, children: no.label }) })
    ] });
  }

  // src/components/storefront/PurchaseOptions.tsx
  function l1({ options: e, styleId: a, productName: t }) {
    let [l, o] = (0, fl.useState)(""), [u, s] = (0, fl.useState)("idle"), [f, i] = (0, fl.useState)(""), [n, y] = (0, fl.useState)(null), g = (0, fl.useRef)(!1), d = e.find((A) => A.href === l), m = a1(a);
    async function b(A) {
      if (A.preventDefault(), !(!d?.variantId || g.current)) {
        g.current = !0, s("adding"), i("");
        try {
          let p = await fetch("/cart/add.js", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ items: [{ id: d.variantId, quantity: 1 }] })
          }), c = await p.json();
          if (!p.ok) throw new Error(c.description || "This size couldn't be added. Please try again.");
          s("added"), window.dispatchEvent(new Event("wo1:cart-updated")), nf();
        } catch (p) {
          i(p instanceof Error ? p.message : "Couldn't add this item. Please try again."), s("error");
        } finally {
          g.current = !1;
        }
      }
    }
    let x = m && /* @__PURE__ */ r("button", { type: "button", className: "size-guide-link", "aria-haspopup": "dialog", onClick: () => y("chart"), children: "Size guide" });
    return /* @__PURE__ */ w(we.Fragment, { children: [
      e.length ? /* @__PURE__ */ w("div", { className: "launch-purchase", children: [
        /* @__PURE__ */ w("div", { className: "size-block", children: [
          /* @__PURE__ */ w("fieldset", { className: "size-picker", disabled: u === "adding", children: [
            /* @__PURE__ */ w("legend", { children: [
              "Size",
              d && /* @__PURE__ */ w("span", { children: [
                " ",
                d.size
              ] })
            ] }),
            /* @__PURE__ */ r("div", { className: "size-options", children: e.map((A) => /* @__PURE__ */ r("button", { type: "button", "aria-pressed": A.href === l, onClick: () => {
              o(A.href), s("idle");
            }, children: A.size }, A.href)) })
          ] }),
          x
        ] }),
        m && /* @__PURE__ */ w("button", { type: "button", className: "fit-finder-link", "aria-haspopup": "dialog", onClick: () => y("finder"), children: [
          "Not sure? ",
          /* @__PURE__ */ r("span", { children: "Find your size" })
        ] }),
        d?.variantId ? /* @__PURE__ */ w("form", { action: "/cart/add", method: "post", onSubmit: b, children: [
          /* @__PURE__ */ r("input", { type: "hidden", name: "id", value: d.variantId }),
          /* @__PURE__ */ r("input", { type: "hidden", name: "quantity", value: "1" }),
          /* @__PURE__ */ r("button", { className: "buy-link", type: "submit", disabled: u === "adding", children: u === "adding" ? "Adding\u2026" : "Add to cart" })
        ] }) : d ? /* @__PURE__ */ r("a", { className: "buy-link", href: d.href, children: "Buy now" }) : /* @__PURE__ */ r("button", { className: "buy-link", type: "button", disabled: !0, children: "Select a size" }),
        /* @__PURE__ */ w("div", { "aria-live": "polite", children: [
          u === "added" && /* @__PURE__ */ r("p", { className: "fit-sr-only", children: "Added to cart." }),
          u === "error" && /* @__PURE__ */ r("p", { role: "alert", children: f })
        ] })
      ] }) : /* @__PURE__ */ w("div", { className: "launch-purchase", children: [
        /* @__PURE__ */ r("p", { className: "launch-status", children: "Coming soon" }),
        x
      ] }),
      m && /* @__PURE__ */ r(
        t1,
        {
          styleId: a,
          productName: t,
          availableSizes: e.map((A) => A.size),
          selectedSize: d?.size,
          view: n,
          onView: y,
          onClose: () => y(null),
          onSelect: (A) => {
            let p = e.find((c) => c.size.toUpperCase() === A.toUpperCase());
            p && (o(p.href), s("idle"));
          }
        }
      )
    ] });
  }

  // src/components/storefront/CartLink.tsx
  var xu = re(ie());
  function o1() {
    let [e, a] = (0, xu.useState)(0), [t, l] = (0, xu.useState)(!1);
    return (0, xu.useEffect)(() => {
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
      o.button || o.metaKey || o.ctrlKey || o.shiftKey || o.altKey || (o.preventDefault(), nf());
    }, "aria-haspopup": "dialog", "aria-label": `Cart, ${e} ${e === 1 ? "item" : "items"}`, children: [
      "Cart",
      e > 0 ? ` (${e})` : ""
    ] }) : null;
  }

  // src/components/storefront/ClothingRail.tsx
  var ot = re(ie());
  var mn = 0;
  function u1({ children: e, title: a, summary: t, count: l }) {
    let o = (0, ot.useRef)(null), u = (0, ot.useRef)(null), [s, f] = (0, ot.useState)({ first: 1, last: 1, start: !0, end: !1 });
    (0, ot.useLayoutEffect)(() => {
      let n = o.current;
      n && mn && (n.scrollLeft = mn);
    }, []), (0, ot.useEffect)(() => {
      let n = o.current;
      if (!n) return;
      let y = 0, g = () => {
        cancelAnimationFrame(y), y = requestAnimationFrame(() => {
          let m = n.getBoundingClientRect(), x = Array.from(n.children).map((c, L) => ({ rect: c.getBoundingClientRect(), index: L })).filter(({ rect: c }) => c.left >= m.left - 2 && c.right <= m.right + 2), A = n.scrollWidth - n.clientWidth, p = {
            first: (x[0]?.index ?? 0) + 1,
            last: (x.at(-1)?.index ?? 0) + 1,
            start: n.scrollLeft <= 2,
            end: n.scrollLeft >= A - 2
          };
          u.current?.style.setProperty("--rail-progress", String(A > 0 ? n.scrollLeft / A : 1)), u.current?.style.setProperty("--rail-window", String(Math.min(1, n.clientWidth / n.scrollWidth))), mn = n.scrollLeft, f((c) => c.first === p.first && c.last === p.last && c.start === p.start && c.end === p.end ? c : p);
        });
      };
      g(), n.addEventListener("scroll", g, { passive: !0 });
      let d = new ResizeObserver(g);
      return d.observe(n), () => {
        cancelAnimationFrame(y), n.removeEventListener("scroll", g), d.disconnect();
      };
    }, []);
    function i(n) {
      let y = o.current;
      if (!y) return;
      let g = Array.from(y.children), d = parseFloat(getComputedStyle(y).paddingLeft) || 0, m = Math.max(1, s.last - s.first + 1), b = n > 0 ? Math.min(g.length - 1, s.last) : Math.max(0, s.first - 1 - m), x = g[b];
      x && y.scrollTo({ left: x.offsetLeft - d, behavior: Ht() });
    }
    return /* @__PURE__ */ w("section", { ref: u, className: "launch-rail", "aria-labelledby": "launch-rail-title", "data-start": s.start, "data-end": s.end, children: [
      /* @__PURE__ */ w("div", { className: "rail-heading", children: [
        /* @__PURE__ */ w("div", { children: [
          /* @__PURE__ */ r("h2", { id: "launch-rail-title", children: a }),
          /* @__PURE__ */ r("p", { className: "rail-summary", children: t })
        ] }),
        /* @__PURE__ */ w("div", { className: "launch-rail-controls", children: [
          /* @__PURE__ */ w("span", { className: "rail-count", "aria-hidden": "true", children: [
            s.first === s.last ? s.first : `${s.first}\u2013${s.last}`,
            " / ",
            l
          ] }),
          /* @__PURE__ */ r("button", { className: "text-control", "aria-label": "Previous products", "aria-disabled": s.start, onClick: () => {
            s.start || i(-1);
          }, children: "Previous" }),
          /* @__PURE__ */ r("button", { className: "text-control", "aria-label": "Next products", "aria-disabled": s.end, onClick: () => {
            s.end || i(1);
          }, children: "Next" })
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "launch-rail-track", ref: o, children: e }),
      /* @__PURE__ */ r("div", { className: "rail-progress", "aria-hidden": "true", children: /* @__PURE__ */ r("span", {}) })
    ] });
  }

  // src/components/storefront/HangerRail.tsx
  var He = re(ie());

  // src/components/storefront/rail-selection.ts
  var ZL = [
    "M01-WHITE",
    "W05-HEATHER-GRAY",
    "W03-PINK",
    "M05-BEIGE",
    "M01-NAVY-BLUE",
    "W06-BROWN",
    "W07-BLACK",
    "U01-CHARCOAL"
  ], s1 = ZL.map((e) => {
    let a = me.find((f) => f.variants.some((i) => i.sku === e));
    if (!a) throw new Error(`Rail product missing: ${e}`);
    let t = a.variants.findIndex((f) => f.sku === e), l = a.variants[t], o = l.photos.filter((f) => f.label.startsWith("Product") || f.label === "Front" || f.label === "Back"), u = o.find((f) => f.view !== "back" && !f.label.endsWith("back") && f.label !== "Back");
    if (!u) throw new Error(`Rail front image missing: ${e}`);
    let s = o.find((f) => f.view === "back" || f.label.endsWith("back") || f.label === "Back");
    return { product: a, variant: l, variantIndex: t, front: u, back: s, department: a.audience.toLowerCase() };
  });

  // src/components/storefront/StorePreferences.tsx
  var ro = re(ie());
  var f1 = (0, ro.createContext)(null);
  function i1({ children: e }) {
    let a = (0, ro.useState)({});
    return /* @__PURE__ */ r(f1.Provider, { value: a, children: e });
  }
  function df() {
    let e = (0, ro.useContext)(f1);
    if (!e) throw new Error("StorePreferences provider is missing");
    return e;
  }

  // src/components/storefront/GarmentRotation.tsx
  var ka = re(ie());
  function r1({ clip: e, view: a, moving: t }) {
    let l = (0, ka.useRef)(null), o = (0, ka.useRef)(null), [u, s] = (0, ka.useState)(!1), [f, i] = (0, ka.useState)(!1), [n, y] = (0, ka.useState)(!1), [g, d] = (0, ka.useState)(!0);
    (0, ka.useEffect)(() => {
      let x = matchMedia("(prefers-reduced-motion: reduce)"), A = () => d(xa());
      A(), x.addEventListener("change", A);
      let p = new IntersectionObserver(([c]) => {
        s(c.isIntersecting);
      }, { rootMargin: "250px" });
      return l.current && p.observe(l.current), () => {
        x.removeEventListener("change", A), p.disconnect();
      };
    }, []), (0, ka.useEffect)(() => {
      let x = o.current;
      if (!x || !f || n || !u || g || !t) return;
      let A = x.currentTime, p = Number.isFinite(x.duration) ? Math.min(e.times[a], Math.max(0, x.duration - 0.04)) : e.times[a], c = 0, L = null, h = Math.max(350, Math.min(1100, Math.abs(p - A) * 400)), M = (T) => {
        if (document.hidden) {
          x.currentTime = p;
          return;
        }
        L ?? (L = T);
        let v = Math.min(1, (T - L) / h), B = 1 - Math.pow(1 - v, 3);
        (!x.seeking || v === 1) && (x.currentTime = A + (p - A) * B), v < 1 && (c = requestAnimationFrame(M));
      };
      return c = requestAnimationFrame(M), () => cancelAnimationFrame(c);
    }, [e, a, t, u, f, n, g]);
    let m = !g && t && !n, b = { "--garment-scale": e.scale ?? 1 };
    return /* @__PURE__ */ w("span", { className: "garment-rotation", ref: l, style: b, "data-ready": f && m, children: [
      /* @__PURE__ */ r("img", { className: "garment-rotation-poster", src: e.posters[a], alt: "", loading: "lazy", decoding: "async", draggable: !1 }),
      !n && /* @__PURE__ */ r(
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
            let A = x.currentTarget;
            Math.abs(A.currentTime - e.times[a]) < 0.01 ? i(!0) : A.currentTime = e.times[a];
          },
          onSeeked: () => i(!0),
          onError: () => {
            y(!0), i(!1);
          }
        }
      )
    ] });
  }

  // src/components/storefront/hanger-clips.ts
  var hn = {
    "W05-HEATHER-GRAY": {
      src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w05-heather-gray.mp4?v=1796241766",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-front.webp?v=1796066200",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-front.webp?v=1796066200",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w05-heather-gray-side.webp?v=1796241766"
      },
      times: {
        front: 0,
        back: 0,
        side: 1.55
      },
      backAvailable: !1,
      scale: 1
    },
    "W03-PINK": {
      src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w03-pink.mp4?v=1796241766",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-front.webp?v=1796066200",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-front.webp?v=1796066200",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w03-pink-side.webp?v=1796241766"
      },
      times: {
        front: 0,
        back: 0,
        side: 2.04
      },
      backAvailable: !1,
      scale: 0.82
    },
    "M05-BEIGE": {
      src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-m05-beige.mp4?v=1796241766",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-front.webp?v=1796066200",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-front.webp?v=1796066200",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-m05-beige-side.webp?v=1796241766"
      },
      times: {
        front: 0,
        back: 0,
        side: 2.42
      },
      backAvailable: !1,
      scale: 1
    },
    "W06-BROWN": {
      src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w06-brown.mp4?v=1796241766",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-front.webp?v=1796066200",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-front.webp?v=1796066200",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w06-brown-side.webp?v=1796241766"
      },
      times: {
        front: 0,
        back: 0,
        side: 2.54
      },
      backAvailable: !1,
      scale: 1
    },
    "W07-BLACK": {
      src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w07-black.mp4?v=1796241766",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-front.webp?v=1796066200",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-front.webp?v=1796066200",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w07-black-side.webp?v=1796241766"
      },
      times: {
        front: 0,
        back: 0,
        side: 2.9
      },
      backAvailable: !1,
      scale: 1
    },
    "U01-CHARCOAL": {
      src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-u01-charcoal.mp4?v=1796241766",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-front.webp?v=1796066200",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-front.webp?v=1796066200",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-u01-charcoal-side.webp?v=1796241766"
      },
      times: {
        front: 0,
        back: 0,
        side: 2.42
      },
      backAvailable: !1,
      scale: 1
    },
    "M01-WHITE": {
      src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white.mp4?v=1796066226",
      posters: {
        front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-front.webp?v=1796066200",
        back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-back.webp?v=1796066200",
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-m01-white-side.webp?v=1796241766"
      },
      times: {
        front: 0,
        back: 4,
        side: 2.2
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
        side: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-m01-navy-blue-side.webp?v=1796241766"
      },
      times: {
        front: 0,
        back: 4,
        side: 2.22
      }
    }
  };

  // src/components/storefront/HangerRail.tsx
  var QL = 6, il = 2, ut = s1.filter((e) => hn[e.variant.sku]), qt = Array.from({ length: QL }, (e, a) => ut.map((t, l) => ({ ...t, copy: a, index: l, key: a * ut.length + l }))).flat();
  function JL(e) {
    return e ? Math.sign(e) * Math.max(0.45, 1 - (Math.abs(e) - 1) * 0.1) : 0;
  }
  function n1() {
    let [, e] = df(), [a, t] = (0, He.useState)(null), [l, o] = (0, He.useState)(null), [u, s] = (0, He.useState)(!1), f = (0, He.useRef)(null), i = (0, He.useRef)(null), n = (0, He.useRef)([]), y = (0, He.useRef)(0), g = (0, He.useRef)(null), d = (0, He.useRef)(null), m = (0, He.useRef)(0), b = (0, He.useRef)(!1), x = a == null ? null : qt[a];
    (0, He.useLayoutEffect)(() => {
      let h = f.current;
      if (!h) return;
      let M = () => {
        let v = n.current[0], B = n.current[ut.length];
        if (!v || !B) return;
        let S = y.current;
        y.current = B.offsetLeft - v.offsetLeft, S ? h.scrollLeft = h.scrollLeft / S * y.current : h.scrollLeft = y.current * il;
      };
      M();
      let T = new ResizeObserver(M);
      return T.observe(h), () => T.disconnect();
    }, []), (0, He.useEffect)(() => (s(matchMedia("(hover: none)").matches), () => cancelAnimationFrame(m.current)), []);
    function A() {
      let h = f.current, M = y.current;
      if (!h || !M) return;
      let T = 0;
      h.scrollLeft < M * (il - 0.5) ? T = M : h.scrollLeft > M * (il + 0.5) && (T = -M), T && (h.scrollLeft += T, d.current && (d.current.scroll += T), t((v) => v == null ? null : (v + Math.sign(T) * ut.length + qt.length) % qt.length));
    }
    function p(h, M = Ht()) {
      let T = n.current[h], v = f.current;
      if (!T || !v) return;
      let B = T.getBoundingClientRect(), S = v.getBoundingClientRect();
      v.scrollTo({ left: v.scrollLeft + B.left - S.left - (S.width - B.width) / 2, behavior: M });
    }
    function c(h) {
      let M = qt[h];
      t(h), o(h), p(h), e((T) => ({ ...T, [M.product.id]: M.variantIndex })), window.setTimeout(() => i.current?.click(), xa() ? 0 : 650);
    }
    function L(h, M = !1) {
      let T = qt[h].copy === il ? h : il * ut.length + qt[h].index;
      t(T), p(T), M && n.current[T]?.focus({ preventScroll: !0 });
    }
    return /* @__PURE__ */ w("section", { id: "on-the-rail", className: "clothing-rail shoot-rail", "aria-labelledby": "hanger-rail-title", "data-opening": l != null, "data-turned": a != null, children: [
      /* @__PURE__ */ w("div", { className: "rail-heading", children: [
        /* @__PURE__ */ w("div", { children: [
          /* @__PURE__ */ r("h2", { id: "hanger-rail-title", children: "On the rail" }),
          /* @__PURE__ */ r("p", { className: "rail-summary", children: "Court essentials. Everyday layers." })
        ] }),
        /* @__PURE__ */ w("nav", { "aria-label": "Shop collections", children: [
          /* @__PURE__ */ r(_, { href: "/men", children: "Men" }),
          /* @__PURE__ */ r(_, { href: "/women", children: "Women" })
        ] })
      ] }),
      /* @__PURE__ */ r(
        "div",
        {
          className: "rail-viewport",
          ref: f,
          onScroll: A,
          onPointerDown: (h) => {
            h.pointerType === "touch" || h.button !== 0 || (cancelAnimationFrame(m.current), d.current = { id: h.pointerId, x: h.clientX, scroll: h.currentTarget.scrollLeft, moved: !1, lastX: h.clientX, lastT: h.timeStamp, velocity: 0 });
          },
          onPointerMove: (h) => {
            let M = !g.current || g.current.x !== h.clientX || g.current.y !== h.clientY;
            g.current = { x: h.clientX, y: h.clientY };
            let T = d.current;
            if (!T || T.id !== h.pointerId || !M) return;
            let v = h.clientX - T.x;
            if (!T.moved && Math.abs(v) < 6) return;
            T.moved || (T.moved = !0, h.currentTarget.setPointerCapture(h.pointerId), h.currentTarget.dataset.dragging = "true", t(null));
            let B = Math.max(1, h.timeStamp - T.lastT);
            T.velocity = T.velocity * 0.6 + (h.clientX - T.lastX) / B * 0.4, T.lastX = h.clientX, T.lastT = h.timeStamp, h.currentTarget.scrollLeft = T.scroll - v;
          },
          onPointerUp: (h) => {
            let M = d.current, T = h.currentTarget;
            if (d.current = null, T.dataset.dragging = "false", !M?.moved || (b.current = !0, window.setTimeout(() => {
              b.current = !1;
            }, 0), xa())) return;
            let v = M.velocity * 16, B = () => {
              Math.abs(v) < 0.4 || (T.scrollLeft -= v, v *= 0.94, m.current = requestAnimationFrame(B));
            };
            m.current = requestAnimationFrame(B);
          },
          onPointerCancel: (h) => {
            d.current = null, h.currentTarget.dataset.dragging = "false";
          },
          onPointerLeave: () => {
            g.current = null, l == null && !d.current && t(null);
          },
          children: /* @__PURE__ */ w("div", { className: "shoot-rail-track", children: [
            /* @__PURE__ */ r("div", { className: "clothes-bar", "aria-hidden": "true" }),
            qt.map((h) => {
              let { product: M, variant: T, key: v, copy: B } = h, S = a === v, D = B === il;
              return /* @__PURE__ */ r(
                "button",
                {
                  ref: (E) => {
                    n.current[v] = E;
                  },
                  className: "shoot-rail-item",
                  "data-video": "true",
                  "aria-pressed": S,
                  "aria-hidden": D ? void 0 : !0,
                  "aria-label": `${M.name}, ${T.name}`,
                  tabIndex: D && (a == null ? h.index === 0 : qt[a].index === h.index) ? 0 : -1,
                  onClick: () => {
                    if (!(b.current || l != null)) {
                      if (u && !S) {
                        t(v);
                        return;
                      }
                      c(v);
                    }
                  },
                  onPointerMove: (E) => {
                    let X = g.current;
                    E.pointerType !== "mouse" || S || d.current?.moved || l != null || X && X.x === E.clientX && X.y === E.clientY || t(v);
                  },
                  onFocus: (E) => {
                    l == null && !S && D && E.currentTarget.matches(":focus-visible") && L(v);
                  },
                  onKeyDown: (E) => {
                    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(E.key)) return;
                    E.preventDefault();
                    let X = E.key === "Home" ? 0 : E.key === "End" ? ut.length - 1 : (h.index + (E.key === "ArrowRight" ? 1 : -1) + ut.length) % ut.length;
                    L(il * ut.length + X, !0);
                  },
                  style: { "--rail-part": a == null ? 0 : JL(v - a) },
                  children: /* @__PURE__ */ r(r1, { clip: hn[T.sku], view: S ? "front" : "side", moving: !0 })
                },
                v
              );
            })
          ] })
        }
      ),
      /* @__PURE__ */ w("div", { className: "rail-caption", "aria-live": "polite", children: [
        x ? /* @__PURE__ */ w("p", { children: [
          x.product.name,
          /* @__PURE__ */ w("span", { children: [
            x.variant.name,
            " \xB7 ",
            u ? "Tap again to explore" : "Click to explore"
          ] })
        ] }) : /* @__PURE__ */ r("p", { className: "rail-hint", children: u ? "Swipe the rail \xB7 Tap to turn" : "Drag the rail \xB7 Hover to turn \xB7 Click to explore" }),
        x && /* @__PURE__ */ r(
          _,
          {
            ref: i,
            "data-rail-product": !0,
            className: "rail-open",
            href: `/product/${x.department}/${x.product.id}`,
            onClick: () => e((h) => ({ ...h, [x.product.id]: x.variantIndex })),
            children: "View product"
          }
        )
      ] })
    ] });
  }

  // src/components/storefront/HeroIntro.tsx
  var Ue = re(ie());
  var d1 = "wo1-studio-hero-v1", $L = "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4", c1 = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", p1 = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112";
  function m1() {
    let e = (0, Ue.useRef)(null), a = (0, Ue.useRef)(null), [t, l] = (0, Ue.useState)(!1), [o, u] = (0, Ue.useState)(!1), [s, f] = (0, Ue.useState)(!1), [i, n] = (0, Ue.useState)(!1), [y, g] = (0, Ue.useState)(!1), [d, m] = (0, Ue.useState)(!0), [b, x] = (0, Ue.useState)(!1), [A, p] = (0, Ue.useState)(!1), [c, L] = (0, Ue.useState)(!0), [h, M] = (0, Ue.useState)(!1);
    (0, Ue.useEffect)(() => {
      let v = matchMedia("(prefers-reduced-motion: reduce)"), B = !1;
      try {
        B = sessionStorage.getItem(d1) === "seen";
      } catch {
      }
      new URLSearchParams(location.search).get("intro") === "replay" && (B = !1), f(B), u(!B);
      let S = () => l(!xa()), D = () => L(!document.hidden), E = () => M(!document.documentElement.hasAttribute("data-arrival"));
      S(), D(), E();
      let X = new Image();
      X.src = p1, v.addEventListener("change", S), document.addEventListener("visibilitychange", D);
      let Xe = new MutationObserver(E);
      Xe.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-arrival"] });
      let Ne = new IntersectionObserver(([st]) => p(st.isIntersecting), { threshold: 0.15 });
      return e.current && Ne.observe(e.current), () => {
        v.removeEventListener("change", S), document.removeEventListener("visibilitychange", D), Xe.disconnect(), Ne.disconnect();
      };
    }, []), (0, Ue.useEffect)(() => {
      let v = a.current;
      if (!(!v || !y)) {
        if (t && d && A && c && h) {
          let B = !1;
          return v.play().catch(() => {
            B || m(!1);
          }), () => {
            B = !0, v.pause();
          };
        }
        v.pause();
      }
    }, [t, d, A, c, h, y]);
    function T() {
      f(!1), n(!1), g(!1), u(!0), m(!0);
    }
    return /* @__PURE__ */ w("div", { className: "hero-intro", ref: e, children: [
      /* @__PURE__ */ r("img", { className: "hero-intro-still", src: s ? p1 : c1, alt: "", "aria-hidden": "true", fetchPriority: "high" }),
      o && t && !i && /* @__PURE__ */ r(
        "video",
        {
          ref: a,
          className: "hero-intro-video",
          src: $L,
          muted: !0,
          playsInline: !0,
          preload: "auto",
          poster: c1,
          "aria-hidden": "true",
          tabIndex: -1,
          onCanPlay: () => g(!0),
          onPlaying: () => {
            x(!0);
            try {
              sessionStorage.setItem(d1, "seen");
            } catch {
            }
          },
          onPause: () => x(!1),
          onEnded: () => {
            x(!1), m(!1), f(!0), u(!1), g(!1);
          },
          onError: () => {
            n(!0), u(!1), x(!1);
          }
        }
      ),
      t && !i && h && /* @__PURE__ */ r(
        "button",
        {
          className: "hero-intro-control",
          disabled: !y && !s,
          onClick: () => s ? T() : m((v) => !v),
          "aria-label": s ? "Replay studio introduction" : b ? "Pause studio introduction" : "Play studio introduction",
          children: s ? "Replay intro" : b ? "Pause intro" : y ? "Play intro" : "Intro loading"
        }
      )
    ] });
  }

  // src/components/storefront/assets.json
  var h1 = {
    court: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-court.jpg?v=1796001113",
    logo: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-logo.png?v=1796001112"
  };

  // src/components/storefront/Storefront.tsx
  var Aa = (e) => ({ men: "Men", women: "Women", unisex: "Unisex" })[e] || e, g1 = (e, a) => `/product/${a}/${e.id}`, rl = (e, a) => `/${e}${a ? "/" + encodeURIComponent(a) : ""}`;
  function gn({ src: e, alt: a, eager: t = !1, className: l }) {
    return /* @__PURE__ */ r("img", { src: e, alt: a, className: l, loading: t ? "eager" : "lazy", decoding: "async" });
  }
  function L1(e) {
    e?.naturalWidth && (e.naturalWidth / e.naturalHeight < 0.9 ? e.dataset.photo = "" : delete e.dataset.photo);
  }
  function y1({ src: e, alt: a, className: t }) {
    return /* @__PURE__ */ r("img", { ref: L1, onLoad: (l) => L1(l.currentTarget), src: e, alt: a, className: t, loading: "lazy", decoding: "async" }, e);
  }
  function w1({ children: e }) {
    return /* @__PURE__ */ w("nav", { className: "breadcrumb", "aria-label": "Breadcrumb", children: [
      /* @__PURE__ */ r(_, { href: "/", children: "Home" }),
      /* @__PURE__ */ r("span", { "aria-hidden": "true", children: "/" }),
      e
    ] });
  }
  function b1(e, a, t) {
    return `${e.name}, ${a.name}${t ? `, ${t}` : ""}`;
  }
  var x1 = null, S1 = me.length, ay = me.reduce((e, a) => e + a.variants.length, 0);
  function Ln({ buyOptions: e = [] }) {
    let a = Sh(), t = ln(), l = Th(a, t), o = a.split("/").filter(Boolean).map((C) => {
      try {
        return decodeURIComponent(C);
      } catch {
        return C;
      }
    }), u = o[0] || "home", [s, f] = df(), i = s.tankLogo === 1 ? "w04" : "w03", [n, y] = (0, ze.useState)(null), [g, d] = (0, ze.useState)(null), m = (0, ze.useCallback)(() => d(null), []), [b, x] = (0, ze.useState)(!1);
    (0, ze.useEffect)(() => {
      let C = () => x(window.scrollY > 24);
      return C(), window.addEventListener("scroll", C, { passive: !0 }), () => window.removeEventListener("scroll", C);
    }, [a]);
    let A = (0, ze.useRef)(null), p = (0, ze.useRef)(null), c = (0, ze.useRef)(null), L = (0, ze.useRef)(null), h = (0, ze.useRef)(!1), M = (C) => u === "product" && C.id === o[2] && n?.path === a ? n.index : s[C.id] ?? 0, T = (C) => C.variants[M(C)], v = (C, R) => {
      u === "product" ? y({ path: a, index: R }) : f((ue) => ({ ...ue, [C.id]: R }));
    };
    (0, ze.useEffect)(() => {
      d(null), y(null);
      let C = x1;
      if (x1 = a, C && C !== a) {
        let R = C.startsWith("/product/") ? Array.from(A.current?.querySelectorAll("a[href]") ?? []).filter((H) => H.getAttribute("data-store-route") === C) : [];
        (R.find((H) => H.closest("h2")) ?? R[0] ?? A.current)?.focus({ preventScroll: !0 });
      }
    }, [a]);
    let B = u === "product" ? me.find((C) => C.id === o[2]) : void 0, S = B ? T(B).sku : void 0;
    (0, ze.useEffect)(() => {
      if (!B) return;
      let C = B.variants.find((H) => H.sku === S), R = [C && $r(C), ...B.variants.filter((H) => H !== C).map((H) => H.image)].flatMap((H) => typeof H == "string" ? [H] : []), ue = window.setTimeout(() => R.forEach((H) => {
        let Y = new Image();
        Y.decoding = "async", Y.src = H;
      }), 250);
      return () => clearTimeout(ue);
    }, [B, S]), (0, ze.useEffect)(() => {
      let C = (ue) => {
        p.current?.contains(ue.target) || d(null);
      }, R = (ue) => {
        ue.key === "Escape" && (d(null), p.current?.contains(document.activeElement) && (h.current = !0, L.current?.focus(), h.current = !1));
      };
      return document.addEventListener("pointerdown", C), document.addEventListener("focusin", C), document.addEventListener("keydown", R), new URLSearchParams(location.search).get("motion") === "reduce" && document.documentElement.classList.add("reduced"), () => {
        document.removeEventListener("pointerdown", C), document.removeEventListener("focusin", C), document.removeEventListener("keydown", R), document.documentElement.classList.remove("reduced");
      };
    }, []);
    function D(C) {
      return /* @__PURE__ */ r("div", { className: "swatches", role: "group", "aria-label": `${C.name} colours`, children: C.variants.map((R, ue) => /* @__PURE__ */ r("button", { className: "swatch", "aria-label": R.name, title: R.name, "aria-pressed": M(C) === ue, style: { "--colour": R.hex }, onClick: () => v(C, ue), children: /* @__PURE__ */ r("i", {}) }, R.name)) });
    }
    function E(C, R) {
      let ue = C.styleId === "w03", H = ue ? me.find((q) => q.styleId === i) : C, Y = T(H), Ae = $r(Y);
      return /* @__PURE__ */ w("article", { className: "product-card", children: [
        /* @__PURE__ */ w(_, { className: `picture${Ae ? " has-back" : ""}`, href: g1(H, R), children: [
          /* @__PURE__ */ r(y1, { src: Y.image, alt: b1(H, Y, Ae ? "front" : void 0) }),
          Ae && /* @__PURE__ */ r(y1, { className: "card-back", src: Ae, alt: "" })
        ] }),
        /* @__PURE__ */ r("h2", { children: /* @__PURE__ */ r(_, { href: g1(H, R), children: H.name }) }),
        /* @__PURE__ */ r("p", { className: "card-category", children: H.categoryLabel }),
        /* @__PURE__ */ r("p", { className: "card-price", children: lo(H.price) }),
        /* @__PURE__ */ w("p", { className: "card-colour", children: [
          Y.name,
          /* @__PURE__ */ r("span", { "aria-hidden": "true", children: " \xB7 " }),
          H.variants.length,
          " colours"
        ] }),
        ue ? /* @__PURE__ */ r("div", { className: "treatment-options", role: "group", "aria-label": "Tank logo", children: ["w03", "w04"].map((q) => /* @__PURE__ */ r("button", { "aria-pressed": i === q, onClick: () => {
          let Me = me.find((Sa) => Sa.styleId === q);
          f((Sa) => ({ ...Sa, tankLogo: q === "w04" ? 1 : 0, [Me.id]: Math.max(0, Me.variants.findIndex((no) => no.name === Y.name)) }));
        }, children: q === "w03" ? "Wordmark" : "Logo" }, q)) }) : null,
        D(H)
      ] }, C.id);
    }
    function X() {
      return /* @__PURE__ */ w(we.Fragment, { children: [
        /* @__PURE__ */ w("section", { id: "top", className: "hero", children: [
          /* @__PURE__ */ r(m1, {}),
          /* @__PURE__ */ w("div", { className: "hero-caption", children: [
            /* @__PURE__ */ w("div", { className: "hero-title", children: [
              /* @__PURE__ */ r("p", { className: "hero-eyebrow", children: "Collection 001 \xB7 Padel apparel" }),
              /* @__PURE__ */ r("h1", { children: "WON OF ONE" })
            ] }),
            /* @__PURE__ */ w("nav", { className: "hero-links", "aria-label": "Shop apparel", children: [
              /* @__PURE__ */ r(_, { href: "/men", children: "Shop men" }),
              /* @__PURE__ */ r(_, { href: "/women", children: "Shop women" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ r(n1, {}),
        /* @__PURE__ */ r(u1, { title: "Shop Collection 001", count: S1 - 1, summary: /* @__PURE__ */ w(we.Fragment, { children: [
          S1,
          " styles \xB7 ",
          ay,
          " colourways"
        ] }), children: me.filter((C) => C.styleId !== "w04").map((C) => E(C, C.audience.toLowerCase())) }),
        /* @__PURE__ */ r("section", { className: "category-stories", "aria-label": "Shop by category", children: [["men-s-athletic-t-shirt", "Black", "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-front.webp?v=1796001112"], ["women-s-lycra-high-waisted-leggings", "Black", void 0]].map(([C, R, ue]) => {
          let H = me.find((q) => q.id === C);
          if (!H) return null;
          let Y = rl(H.audience.toLowerCase(), H.category), Ae = H.variants.find((q) => q.name === R) ?? H.variants[0];
          return /* @__PURE__ */ w("article", { className: "category-story", children: [
            /* @__PURE__ */ r(_, { className: "story-image", href: Y, tabIndex: -1, "aria-hidden": "true", children: /* @__PURE__ */ r(gn, { src: ue ?? Ae.image, alt: "" }) }),
            /* @__PURE__ */ w("div", { className: "story-caption", children: [
              /* @__PURE__ */ r("h2", { children: H.category }),
              /* @__PURE__ */ w(_, { href: Y, children: [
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
    function Xe({ dept: C, category: R }) {
      let ue = af(C), H = ef(C).filter((q) => !R || q.category === R), Y = H.filter((q) => q.audience !== "Unisex"), Ae = H.filter((q) => q.audience === "Unisex");
      return /* @__PURE__ */ w("section", { className: "collection", children: [
        /* @__PURE__ */ r(w1, { children: R ? /* @__PURE__ */ w(we.Fragment, { children: [
          /* @__PURE__ */ r(_, { href: `/${C}`, children: Aa(C) }),
          /* @__PURE__ */ r("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ r("span", { "aria-current": "page", children: R })
        ] }) : /* @__PURE__ */ r("span", { "aria-current": "page", children: Aa(C) }) }),
        /* @__PURE__ */ w("div", { className: "collection-heading", children: [
          /* @__PURE__ */ r("h1", { children: R || Aa(C) }),
          /* @__PURE__ */ r("p", { children: R === "Tanks" ? "1 style \xB7 2 logo options" : Y.length && Ae.length ? `${Y.length} styles \xB7 ${Ae.length} unisex` : `${H.length} ${H.length === 1 ? "style" : "styles"}` })
        ] }),
        /* @__PURE__ */ w("nav", { className: "categories", "aria-label": `${Aa(C)} categories`, children: [
          /* @__PURE__ */ w(_, { href: `/${C}`, "aria-current": R ? void 0 : "page", children: [
            "All ",
            C
          ] }),
          ue.map((q) => /* @__PURE__ */ r(_, { href: rl(C, q), "aria-current": q === R ? "page" : void 0, children: q }, q))
        ] }),
        /* @__PURE__ */ r("label", { className: "mobile-filter", children: /* @__PURE__ */ w("select", { "aria-label": `${Aa(C)} category`, value: rl(C, R), onChange: (q) => {
          t.push(q.target.value, { scroll: !1 });
        }, children: [
          /* @__PURE__ */ w("option", { value: `/${C}`, children: [
            "All ",
            C
          ] }),
          ue.map((q) => /* @__PURE__ */ r("option", { value: rl(C, q), children: q }, q))
        ] }) }),
        Y.length > 0 && /* @__PURE__ */ r("div", { className: "products", children: Y.filter((q) => q.styleId !== "w04").map((q) => E(q, C)) }),
        Ae.length > 0 && /* @__PURE__ */ w("section", { className: `boxy-collection${Y.length ? " has-preceding-styles" : ""}`, "aria-labelledby": "boxy-collection-title", children: [
          /* @__PURE__ */ w("div", { className: "boxy-collection-heading", children: [
            /* @__PURE__ */ w("div", { children: [
              /* @__PURE__ */ r("p", { className: "hero-eyebrow", children: "Unisex" }),
              /* @__PURE__ */ r("h2", { id: "boxy-collection-title", children: "Boxy tees" })
            ] }),
            /* @__PURE__ */ r("p", { children: "Two styles. Made for everyone." })
          ] }),
          /* @__PURE__ */ r("div", { className: "products boxy-products", children: Ae.map((q) => E(q, C)) })
        ] })
      ] });
    }
    function Ne({ p: C, dept: R }) {
      let ue = `/${R}`, H = rl(R, C.category), Y = T(C), Ae = Y.photos, q = ($s(R) ? ef(R) : me).filter((Me) => Me.styleId !== C.styleId && Me.styleId !== "w04" && !(C.styleId === "w04" && Me.styleId === "w03")).slice(0, 4);
      return /* @__PURE__ */ w("section", { className: "product-page", children: [
        /* @__PURE__ */ w(w1, { children: [
          /* @__PURE__ */ r(_, { href: ue, children: Aa(R) }),
          /* @__PURE__ */ r("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ r(_, { href: H, children: C.category })
        ] }),
        /* @__PURE__ */ w("div", { className: "product-layout product-layout--split", children: [
          /* @__PURE__ */ r("div", { className: `product-gallery${Ae.length > 1 ? " has-many" : ""}`, role: "group", "aria-label": `${C.name}, ${Y.name} photos`, children: Ae.map((Me, Sa) => /* @__PURE__ */ r("figure", { className: `product-photo${/^product/i.test(Me.label) ? " is-product" : ""}`, children: /* @__PURE__ */ r(gn, { src: Me.src, alt: b1(C, Y, Me.label), eager: Sa < 2 }) }, Me.src)) }),
          /* @__PURE__ */ w("div", { className: "product-info", children: [
            /* @__PURE__ */ w("p", { className: "product-eyebrow", children: [
              /* @__PURE__ */ r(_, { href: ue, children: Aa(R) }),
              /* @__PURE__ */ r("span", { "aria-hidden": "true", children: " \xB7 " }),
              /* @__PURE__ */ r(_, { href: H, children: C.category })
            ] }),
            /* @__PURE__ */ r("h1", { className: "product-name", children: C.name.replace(/^won of one\s+/i, "") }),
            /* @__PURE__ */ r("p", { className: "detail-price", children: lo(C.price) }),
            /* @__PURE__ */ w("p", { className: "chosen", children: [
              /* @__PURE__ */ r("span", { children: "Colour" }),
              " ",
              Y.name
            ] }),
            D(C),
            /* @__PURE__ */ r(l1, { styleId: C.styleId, productName: C.name, options: e.filter((Me) => Me.colour.toLowerCase() === Y.name.toLowerCase()) }, Y.sku),
            /* @__PURE__ */ w("div", { className: "product-sections", children: [
              /* @__PURE__ */ w("details", { children: [
                /* @__PURE__ */ r("summary", { children: "Details" }),
                /* @__PURE__ */ w("ul", { children: [
                  /* @__PURE__ */ r("li", { children: C.categoryLabel }),
                  /* @__PURE__ */ w("li", { children: [
                    "Colour: ",
                    Y.name
                  ] }),
                  /* @__PURE__ */ w("li", { children: [
                    "Style: ",
                    Y.sku
                  ] }),
                  /* @__PURE__ */ r("li", { children: "Produced and shipped by our manufacturing partner." })
                ] })
              ] }),
              /* @__PURE__ */ w("details", { children: [
                /* @__PURE__ */ r("summary", { children: "Shipping & returns" }),
                /* @__PURE__ */ r("p", { children: "Shipping is calculated at checkout. Orders may ship from outside Canada, and delivery times shown at checkout are estimates." }),
                /* @__PURE__ */ w("p", { children: [
                  "If an item arrives faulty, damaged or wrong, email ",
                  /* @__PURE__ */ r("a", { href: "mailto:support@wonof1.com", children: "support@wonof1.com" }),
                  " within 14 days of delivery and we\u2019ll send a replacement or a refund. We don\u2019t accept change-of-mind returns, including the wrong size, so please check the size guide first."
                ] }),
                /* @__PURE__ */ r("p", { children: /* @__PURE__ */ r(_, { href: "/pages/terms", children: "Full terms" }) })
              ] })
            ] })
          ] })
        ] }),
        q.length > 0 && /* @__PURE__ */ w("section", { className: "related-products", "aria-labelledby": "related-title", children: [
          /* @__PURE__ */ r("h2", { id: "related-title", children: "You may also like" }),
          /* @__PURE__ */ r("div", { className: "products", children: q.map((Me) => E(Me, R)) })
        ] })
      ] });
    }
    let st;
    if ($s(u)) st = Xe({ dept: u, category: o[1] });
    else if (u === "product") {
      let C = me.find((R) => R.id === o[2]);
      C && (st = Ne({ p: C, dept: o[1] }));
    } else u === "home" && (st = X());
    return /* @__PURE__ */ w(we.Fragment, { children: [
      /* @__PURE__ */ r("a", { className: "skip", href: "#main", children: "Skip to content" }),
      u !== "home" && /* @__PURE__ */ r("div", { className: "strip" }),
      /* @__PURE__ */ w("div", { ref: p, onClickCapture: l, className: `site-navigation${u === "home" ? " home-navigation" : ""}${b ? " is-scrolled" : ""}`, onPointerLeave: () => {
        window.innerWidth > 650 && d(null);
      }, children: [
        /* @__PURE__ */ r(Bh, {}),
        /* @__PURE__ */ w("header", { className: "header", children: [
          /* @__PURE__ */ r("svg", { width: "0", height: "0", "aria-hidden": "true", style: { position: "absolute" }, children: /* @__PURE__ */ r("defs", { children: /* @__PURE__ */ w("filter", { id: "header-white-mark", colorInterpolationFilters: "sRGB", children: [
            /* @__PURE__ */ r("feColorMatrix", { type: "matrix", values: "0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.2126 -0.7152 -0.0722 0 1" }),
            /* @__PURE__ */ r("feComposite", { in2: "SourceGraphic", operator: "in" })
          ] }) }) }),
          /* @__PURE__ */ r("button", { className: "menu-button", "aria-expanded": g === "all", "aria-haspopup": "dialog", onClick: (C) => {
            L.current = C.currentTarget, d(g ? null : "all");
          }, children: "Menu" }),
          /* @__PURE__ */ r("nav", { className: "main-nav", "aria-label": "Shop", children: pu.map((C) => /* @__PURE__ */ r(_, { href: `/${C}`, "aria-expanded": g === C, "aria-controls": "menu", onPointerEnter: (R) => {
            R.pointerType === "mouse" && (L.current = R.currentTarget, d(C));
          }, onFocus: (R) => {
            !h.current && window.innerWidth > 650 && (L.current = R.currentTarget, d(C));
          }, onKeyDown: (R) => {
            R.key === "ArrowDown" && (R.preventDefault(), L.current = R.currentTarget, d(C), requestAnimationFrame(() => c.current?.querySelector("a")?.focus()));
          }, onClick: () => d(null), children: Aa(C) }, C)) }),
          /* @__PURE__ */ r(_, { className: "brand", href: "/#top", "aria-label": "WON OF ONE home", onPointerEnter: () => d(null), onClick: (C) => {
            C.defaultPrevented || C.metaKey || C.ctrlKey || C.shiftKey || C.altKey || (d(null), u === "home" ? (C.preventDefault(), window.scrollTo({ top: 0, behavior: Ht() })) : (C.preventDefault(), Ah(() => t.push("/#top", { scroll: !1 }))));
          }, children: /* @__PURE__ */ r(gn, { src: h1.logo, alt: "WON OF ONE", eager: !0 }) }),
          /* @__PURE__ */ r("nav", { className: "edition-nav", onPointerEnter: () => d(null), children: /* @__PURE__ */ r(o1, {}) })
        ] }),
        /* @__PURE__ */ r("div", { ref: c, id: "menu", className: "menu", hidden: !g || g === "all", onClick: () => d(null), children: (g === "all" ? pu : g ? [g] : []).map((C) => /* @__PURE__ */ w("nav", { "aria-label": `${Aa(C)} categories`, children: [
          g === "all" && /* @__PURE__ */ r("strong", { children: /* @__PURE__ */ r(_, { href: `/${C}`, children: Aa(C) }) }),
          /* @__PURE__ */ w(_, { href: `/${C}`, children: [
            "Shop all ",
            C
          ] }),
          af(C).map((R) => /* @__PURE__ */ r(_, { href: rl(C, R), children: R }, R))
        ] }, C)) }),
        /* @__PURE__ */ r(Yh, { open: g === "all", close: m, groups: pu.map((C) => ({ label: Aa(C), href: `/${C}`, links: af(C).map((R) => ({ label: R, href: rl(C, R) })) })) })
      ] }),
      /* @__PURE__ */ r("main", { id: "main", ref: A, tabIndex: -1, onClickCapture: l, children: st }),
      /* @__PURE__ */ r(Wh, {}),
      /* @__PURE__ */ r(Qh, {}),
      u === "home" && /* @__PURE__ */ r(Kh, {}),
      /* @__PURE__ */ w("footer", { className: "live-footer", children: [
        /* @__PURE__ */ r("span", { children: "WO1 \xB7 WON OF ONE" }),
        /* @__PURE__ */ w("nav", { "aria-label": "Legal", children: [
          /* @__PURE__ */ r("a", { href: "/pages/privacy", children: "Privacy" }),
          /* @__PURE__ */ r("a", { href: "/pages/terms", children: "Terms" })
        ] }),
        /* @__PURE__ */ w("span", { children: [
          "\xA9 ",
          (/* @__PURE__ */ new Date()).getFullYear()
        ] })
      ] })
    ] });
  }

  // shopify/runtime/client.tsx
  var yn = document.getElementById("wo1-storefront");
  function ty() {
    let [e, a] = (0, Nt.useState)(yn?.dataset.path || "/"), [t, l] = (0, Nt.useState)({ path: "", options: [] }), o = (0, Nt.useMemo)(() => ({ push(u, s) {
      let f = new URL(en(u), location.origin);
      history.pushState(null, "", f);
      let i = an(f);
      a(i), s?.scroll !== !1 && window.scrollTo({ top: 0, behavior: "instant" }), f.hash && requestAnimationFrame(() => document.getElementById(f.hash.slice(1))?.scrollIntoView());
    } }), []);
    return (0, Nt.useEffect)(() => {
      let u = () => a(an(new URL(location.href)));
      return u(), window.addEventListener("popstate", u), () => window.removeEventListener("popstate", u);
    }, []), (0, Nt.useEffect)(() => {
      let u = me.find((f) => f.id === e.split("/")[3]);
      if (document.title = u ? `${u.name} | WON OF ONE` : `${e === "/" ? "WON OF ONE" : e.split("/")[1].replace(/^./, (f) => f.toUpperCase()) + " | WON OF ONE"}`, !u) return;
      let s = new AbortController();
      return fetch(`/products/${encodeURIComponent(u.id)}.js`, { signal: s.signal, headers: { Accept: "application/json" } }).then(async (f) => {
        if (!f.ok) return [];
        let i = await f.json(), n = i.options.map((d) => typeof d == "string" ? d : d.name), y = n.findIndex((d) => /^(color|colour)$/i.test(d)), g = n.findIndex((d) => /^size$/i.test(d));
        return y < 0 || g < 0 || window.Shopify?.currency?.active !== "CAD" ? [] : i.variants.filter((d) => d.available && d.price === u.price).map((d) => ({ colour: d.options[y], size: d.options[g], href: `/cart/${d.id}:1`, variantId: d.id }));
      }).then((f) => l({ path: e, options: f })).catch((f) => {
        f.name !== "AbortError" && l({ path: e, options: [] });
      }), () => s.abort();
    }, [e]), /* @__PURE__ */ r(xh, { path: e, router: o, children: /* @__PURE__ */ r(i1, { children: /* @__PURE__ */ r(Ln, { buyOptions: t.path === e ? t.options : [] }) }) });
  }
  yn && (0, C1.hydrateRoot)(yn, /* @__PURE__ */ r(ty, {}));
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
