"use strict";
(() => {
  var v1 = Object.create;
  var Ln = Object.defineProperty;
  var I1 = Object.getOwnPropertyDescriptor;
  var k1 = Object.getOwnPropertyNames;
  var A1 = Object.getPrototypeOf, M1 = Object.prototype.hasOwnProperty;
  var Ma = (e, a) => () => {
    try {
      return a || e((a = { exports: {} }).exports, a), a.exports;
    } catch (t) {
      throw a = 0, t;
    }
  };
  var T1 = (e, a, t, l) => {
    if (a && typeof a == "object" || typeof a == "function")
      for (let o of k1(a))
        !M1.call(e, o) && o !== t && Ln(e, o, { get: () => a[o], enumerable: !(l = I1(a, o)) || l.enumerable });
    return e;
  };
  var re = (e, a, t) => (t = e != null ? v1(A1(e)) : {}, T1(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    a || !e || !e.__esModule ? Ln(t, "default", { value: e, enumerable: !0 }) : t,
    e
  ));

  // node_modules/react/cjs/react.production.js
  var Mn = Ma((q) => {
    "use strict";
    var cf = /* @__PURE__ */ Symbol.for("react.transitional.element"), D1 = /* @__PURE__ */ Symbol.for("react.portal"), B1 = /* @__PURE__ */ Symbol.for("react.fragment"), R1 = /* @__PURE__ */ Symbol.for("react.strict_mode"), O1 = /* @__PURE__ */ Symbol.for("react.profiler"), E1 = /* @__PURE__ */ Symbol.for("react.consumer"), H1 = /* @__PURE__ */ Symbol.for("react.context"), q1 = /* @__PURE__ */ Symbol.for("react.forward_ref"), z1 = /* @__PURE__ */ Symbol.for("react.suspense"), U1 = /* @__PURE__ */ Symbol.for("react.memo"), Sn = /* @__PURE__ */ Symbol.for("react.lazy"), N1 = /* @__PURE__ */ Symbol.for("react.activity"), wn = Symbol.iterator;
    function P1(e) {
      return e === null || typeof e != "object" ? null : (e = wn && e[wn] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var Cn = {
      isMounted: function() {
        return !1;
      },
      enqueueForceUpdate: function() {
      },
      enqueueReplaceState: function() {
      },
      enqueueSetState: function() {
      }
    }, vn = Object.assign, In = {};
    function rl(e, a, t) {
      this.props = e, this.context = a, this.refs = In, this.updater = t || Cn;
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
    function kn() {
    }
    kn.prototype = rl.prototype;
    function pf(e, a, t) {
      this.props = e, this.context = a, this.refs = In, this.updater = t || Cn;
    }
    var mf = pf.prototype = new kn();
    mf.constructor = pf;
    vn(mf, rl.prototype);
    mf.isPureReactComponent = !0;
    var yn = Array.isArray;
    function df() {
    }
    var ae = { H: null, A: null, T: null, S: null }, An = Object.prototype.hasOwnProperty;
    function hf(e, a, t) {
      var l = t.ref;
      return {
        $$typeof: cf,
        type: e,
        key: a,
        ref: l !== void 0 ? l : null,
        props: t
      };
    }
    function F1(e, a) {
      return hf(e.type, a, e.props);
    }
    function gf(e) {
      return typeof e == "object" && e !== null && e.$$typeof === cf;
    }
    function G1(e) {
      var a = { "=": "=0", ":": "=2" };
      return "$" + e.replace(/[=:]/g, function(t) {
        return a[t];
      });
    }
    var bn = /\/+/g;
    function nf(e, a) {
      return typeof e == "object" && e !== null && e.key != null ? G1("" + e.key) : a.toString(36);
    }
    function _1(e) {
      switch (e.status) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw e.reason;
        default:
          switch (typeof e.status == "string" ? e.then(df, df) : (e.status = "pending", e.then(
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
              case cf:
              case D1:
                s = !0;
                break;
              case Sn:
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
        return o = o(e), s = l === "" ? "." + nf(e, 0) : l, yn(o) ? (t = "", s != null && (t = s.replace(bn, "$&/") + "/"), il(o, a, t, "", function(d) {
          return d;
        })) : o != null && (gf(o) && (o = F1(
          o,
          t + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(
            bn,
            "$&/"
          ) + "/") + s
        )), a.push(o)), 1;
      s = 0;
      var f = l === "" ? "." : l + ":";
      if (yn(e))
        for (var i = 0; i < e.length; i++)
          l = e[i], u = f + nf(l, i), s += il(
            l,
            a,
            t,
            u,
            o
          );
      else if (i = P1(e), typeof i == "function")
        for (e = i.call(e), i = 0; !(l = e.next()).done; )
          l = l.value, u = f + nf(l, i++), s += il(
            l,
            a,
            t,
            u,
            o
          );
      else if (u === "object") {
        if (typeof e.then == "function")
          return il(
            _1(e),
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
    function X1(e) {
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
    var xn = typeof reportError == "function" ? reportError : function(e) {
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
    }, V1 = {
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
        if (!gf(e))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return e;
      }
    };
    q.Activity = N1;
    q.Children = V1;
    q.Component = rl;
    q.Fragment = B1;
    q.Profiler = O1;
    q.PureComponent = pf;
    q.StrictMode = R1;
    q.Suspense = z1;
    q.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ae;
    q.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function(e) {
        return ae.H.useMemoCache(e);
      }
    };
    q.cache = function(e) {
      return function() {
        return e.apply(null, arguments);
      };
    };
    q.cacheSignal = function() {
      return null;
    };
    q.cloneElement = function(e, a, t) {
      if (e == null)
        throw Error(
          "The argument must be a React element, but you passed " + e + "."
        );
      var l = vn({}, e.props), o = e.key;
      if (a != null)
        for (u in a.key !== void 0 && (o = "" + a.key), a)
          !An.call(a, u) || u === "key" || u === "__self" || u === "__source" || u === "ref" && a.ref === void 0 || (l[u] = a[u]);
      var u = arguments.length - 2;
      if (u === 1) l.children = t;
      else if (1 < u) {
        for (var s = Array(u), f = 0; f < u; f++)
          s[f] = arguments[f + 2];
        l.children = s;
      }
      return hf(e.type, o, l);
    };
    q.createContext = function(e) {
      return e = {
        $$typeof: H1,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null
      }, e.Provider = e, e.Consumer = {
        $$typeof: E1,
        _context: e
      }, e;
    };
    q.createElement = function(e, a, t) {
      var l, o = {}, u = null;
      if (a != null)
        for (l in a.key !== void 0 && (u = "" + a.key), a)
          An.call(a, l) && l !== "key" && l !== "__self" && l !== "__source" && (o[l] = a[l]);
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
      return hf(e, u, o);
    };
    q.createRef = function() {
      return { current: null };
    };
    q.forwardRef = function(e) {
      return { $$typeof: q1, render: e };
    };
    q.isValidElement = gf;
    q.lazy = function(e) {
      return {
        $$typeof: Sn,
        _payload: { _status: -1, _result: e },
        _init: X1
      };
    };
    q.memo = function(e, a) {
      return {
        $$typeof: U1,
        type: e,
        compare: a === void 0 ? null : a
      };
    };
    q.startTransition = function(e) {
      var a = ae.T, t = {};
      ae.T = t;
      try {
        var l = e(), o = ae.S;
        o !== null && o(t, l), typeof l == "object" && l !== null && typeof l.then == "function" && l.then(df, xn);
      } catch (u) {
        xn(u);
      } finally {
        a !== null && t.types !== null && (a.types = t.types), ae.T = a;
      }
    };
    q.unstable_useCacheRefresh = function() {
      return ae.H.useCacheRefresh();
    };
    q.use = function(e) {
      return ae.H.use(e);
    };
    q.useActionState = function(e, a, t) {
      return ae.H.useActionState(e, a, t);
    };
    q.useCallback = function(e, a) {
      return ae.H.useCallback(e, a);
    };
    q.useContext = function(e) {
      return ae.H.useContext(e);
    };
    q.useDebugValue = function() {
    };
    q.useDeferredValue = function(e, a) {
      return ae.H.useDeferredValue(e, a);
    };
    q.useEffect = function(e, a) {
      return ae.H.useEffect(e, a);
    };
    q.useEffectEvent = function(e) {
      return ae.H.useEffectEvent(e);
    };
    q.useId = function() {
      return ae.H.useId();
    };
    q.useImperativeHandle = function(e, a, t) {
      return ae.H.useImperativeHandle(e, a, t);
    };
    q.useInsertionEffect = function(e, a) {
      return ae.H.useInsertionEffect(e, a);
    };
    q.useLayoutEffect = function(e, a) {
      return ae.H.useLayoutEffect(e, a);
    };
    q.useMemo = function(e, a) {
      return ae.H.useMemo(e, a);
    };
    q.useOptimistic = function(e, a) {
      return ae.H.useOptimistic(e, a);
    };
    q.useReducer = function(e, a, t) {
      return ae.H.useReducer(e, a, t);
    };
    q.useRef = function(e) {
      return ae.H.useRef(e);
    };
    q.useState = function(e) {
      return ae.H.useState(e);
    };
    q.useSyncExternalStore = function(e, a, t) {
      return ae.H.useSyncExternalStore(
        e,
        a,
        t
      );
    };
    q.useTransition = function() {
      return ae.H.useTransition();
    };
    q.version = "19.2.8";
  });

  // node_modules/react/index.js
  var ie = Ma((ow, Tn) => {
    "use strict";
    Tn.exports = Mn();
  });

  // node_modules/scheduler/cjs/scheduler.production.js
  var Nn = Ma((se) => {
    "use strict";
    function bf(e, a) {
      var t = e.length;
      e.push(a);
      e: for (; 0 < t; ) {
        var l = t - 1 >>> 1, o = e[l];
        if (0 < xu(o, a))
          e[l] = a, e[t] = o, t = l;
        else break e;
      }
    }
    function Ta(e) {
      return e.length === 0 ? null : e[0];
    }
    function Cu(e) {
      if (e.length === 0) return null;
      var a = e[0], t = e.pop();
      if (t !== a) {
        e[0] = t;
        e: for (var l = 0, o = e.length, u = o >>> 1; l < u; ) {
          var s = 2 * (l + 1) - 1, f = e[s], i = s + 1, d = e[i];
          if (0 > xu(f, t))
            i < o && 0 > xu(d, f) ? (e[l] = d, e[i] = t, l = i) : (e[l] = f, e[s] = t, l = s);
          else if (i < o && 0 > xu(d, t))
            e[l] = d, e[i] = t, l = i;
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
    typeof performance == "object" && typeof performance.now == "function" ? (Dn = performance, se.unstable_now = function() {
      return Dn.now();
    }) : (Lf = Date, Bn = Lf.now(), se.unstable_now = function() {
      return Lf.now() - Bn;
    });
    var Dn, Lf, Bn, Ua = [], st = [], W1 = 1, na = null, ze = 3, xf = !1, io = !1, ro = !1, Sf = !1, En = typeof setTimeout == "function" ? setTimeout : null, Hn = typeof clearTimeout == "function" ? clearTimeout : null, Rn = typeof setImmediate < "u" ? setImmediate : null;
    function Su(e) {
      for (var a = Ta(st); a !== null; ) {
        if (a.callback === null) Cu(st);
        else if (a.startTime <= e)
          Cu(st), a.sortIndex = a.expirationTime, bf(Ua, a);
        else break;
        a = Ta(st);
      }
    }
    function Cf(e) {
      if (ro = !1, Su(e), !io)
        if (Ta(Ua) !== null)
          io = !0, dl || (dl = !0, nl());
        else {
          var a = Ta(st);
          a !== null && vf(Cf, a.startTime - e);
        }
    }
    var dl = !1, no = -1, qn = 5, zn = -1;
    function Un() {
      return Sf ? !0 : !(se.unstable_now() - zn < qn);
    }
    function wf() {
      if (Sf = !1, dl) {
        var e = se.unstable_now();
        zn = e;
        var a = !0;
        try {
          e: {
            io = !1, ro && (ro = !1, Hn(no), no = -1), xf = !0;
            var t = ze;
            try {
              a: {
                for (Su(e), na = Ta(Ua); na !== null && !(na.expirationTime > e && Un()); ) {
                  var l = na.callback;
                  if (typeof l == "function") {
                    na.callback = null, ze = na.priorityLevel;
                    var o = l(
                      na.expirationTime <= e
                    );
                    if (e = se.unstable_now(), typeof o == "function") {
                      na.callback = o, Su(e), a = !0;
                      break a;
                    }
                    na === Ta(Ua) && Cu(Ua), Su(e);
                  } else Cu(Ua);
                  na = Ta(Ua);
                }
                if (na !== null) a = !0;
                else {
                  var u = Ta(st);
                  u !== null && vf(
                    Cf,
                    u.startTime - e
                  ), a = !1;
                }
              }
              break e;
            } finally {
              na = null, ze = t, xf = !1;
            }
            a = void 0;
          }
        } finally {
          a ? nl() : dl = !1;
        }
      }
    }
    var nl;
    typeof Rn == "function" ? nl = function() {
      Rn(wf);
    } : typeof MessageChannel < "u" ? (yf = new MessageChannel(), On = yf.port2, yf.port1.onmessage = wf, nl = function() {
      On.postMessage(null);
    }) : nl = function() {
      En(wf, 0);
    };
    var yf, On;
    function vf(e, a) {
      no = En(function() {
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
      Sf = !0;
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
        id: W1++,
        callback: a,
        priorityLevel: e,
        startTime: t,
        expirationTime: o,
        sortIndex: -1
      }, t > l ? (e.sortIndex = t, bf(st, e), Ta(Ua) === null && e === Ta(st) && (ro ? (Hn(no), no = -1) : ro = !0, vf(Cf, t - l))) : (e.sortIndex = o, bf(Ua, e), io || xf || (io = !0, dl || (dl = !0, nl()))), e;
    };
    se.unstable_shouldYield = Un;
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
  var Fn = Ma((sw, Pn) => {
    "use strict";
    Pn.exports = Nn();
  });

  // node_modules/react-dom/cjs/react-dom.production.js
  var _n = Ma((Fe) => {
    "use strict";
    var Y1 = ie();
    function Gn(e) {
      var a = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++)
          a += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function ft() {
    }
    var Pe = {
      d: {
        f: ft,
        r: function() {
          throw Error(Gn(522));
        },
        D: ft,
        C: ft,
        L: ft,
        m: ft,
        X: ft,
        S: ft,
        M: ft
      },
      p: 0,
      findDOMNode: null
    }, K1 = /* @__PURE__ */ Symbol.for("react.portal");
    function j1(e, a, t) {
      var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: K1,
        key: l == null ? null : "" + l,
        children: e,
        containerInfo: a,
        implementation: t
      };
    }
    var co = Y1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function vu(e, a) {
      if (e === "font") return "";
      if (typeof a == "string")
        return a === "use-credentials" ? a : "";
    }
    Fe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Pe;
    Fe.createPortal = function(e, a) {
      var t = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!a || a.nodeType !== 1 && a.nodeType !== 9 && a.nodeType !== 11)
        throw Error(Gn(299));
      return j1(e, a, null, t);
    };
    Fe.flushSync = function(e) {
      var a = co.T, t = Pe.p;
      try {
        if (co.T = null, Pe.p = 2, e) return e();
      } finally {
        co.T = a, Pe.p = t, Pe.d.f();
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
        var t = a.as, l = vu(t, a.crossOrigin), o = typeof a.integrity == "string" ? a.integrity : void 0, u = typeof a.fetchPriority == "string" ? a.fetchPriority : void 0;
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
            var t = vu(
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
        var t = a.as, l = vu(t, a.crossOrigin);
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
          var t = vu(a.as, a.crossOrigin);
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
      return co.H.useFormState(e, a, t);
    };
    Fe.useFormStatus = function() {
      return co.H.useHostTransitionStatus();
    };
    Fe.version = "19.2.8";
  });

  // node_modules/react-dom/index.js
  var Wn = Ma((iw, Vn) => {
    "use strict";
    function Xn() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Xn);
        } catch (e) {
          console.error(e);
        }
    }
    Xn(), Vn.exports = _n();
  });

  // node_modules/react-dom/cjs/react-dom-client.production.js
  var oh = Ma((js) => {
    "use strict";
    var xe = Fn(), wc = ie(), Z1 = Wn();
    function C(e) {
      var a = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++)
          a += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function yc(e) {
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
    function bc(e) {
      if (e.tag === 13) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function xc(e) {
      if (e.tag === 31) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function Yn(e) {
      if (Jo(e) !== e)
        throw Error(C(188));
    }
    function Q1(e) {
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
            if (u === t) return Yn(o), e;
            if (u === l) return Yn(o), a;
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
    function Sc(e) {
      var a = e.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return e;
      for (e = e.child; e !== null; ) {
        if (a = Sc(e), a !== null) return a;
        e = e.sibling;
      }
      return null;
    }
    var oe = Object.assign, J1 = /* @__PURE__ */ Symbol.for("react.element"), Iu = /* @__PURE__ */ Symbol.for("react.transitional.element"), bo = /* @__PURE__ */ Symbol.for("react.portal"), Ll = /* @__PURE__ */ Symbol.for("react.fragment"), Cc = /* @__PURE__ */ Symbol.for("react.strict_mode"), oi = /* @__PURE__ */ Symbol.for("react.profiler"), vc = /* @__PURE__ */ Symbol.for("react.consumer"), Wa = /* @__PURE__ */ Symbol.for("react.context"), $i = /* @__PURE__ */ Symbol.for("react.forward_ref"), ui = /* @__PURE__ */ Symbol.for("react.suspense"), si = /* @__PURE__ */ Symbol.for("react.suspense_list"), er = /* @__PURE__ */ Symbol.for("react.memo"), it = /* @__PURE__ */ Symbol.for("react.lazy"), fi = /* @__PURE__ */ Symbol.for("react.activity"), $1 = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), Kn = Symbol.iterator;
    function po(e) {
      return e === null || typeof e != "object" ? null : (e = Kn && e[Kn] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var e0 = /* @__PURE__ */ Symbol.for("react.client.reference");
    function ii(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === e0 ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case Ll:
          return "Fragment";
        case oi:
          return "Profiler";
        case Cc:
          return "StrictMode";
        case ui:
          return "Suspense";
        case si:
          return "SuspenseList";
        case fi:
          return "Activity";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case bo:
            return "Portal";
          case Wa:
            return e.displayName || "Context";
          case vc:
            return (e._context.displayName || "Context") + ".Consumer";
          case $i:
            var a = e.render;
            return e = e.displayName, e || (e = a.displayName || a.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case er:
            return a = e.displayName || null, a !== null ? a : ii(e.type) || "Memo";
          case it:
            a = e._payload, e = e._init;
            try {
              return ii(e(a));
            } catch {
            }
        }
      return null;
    }
    var xo = Array.isArray, O = wc.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, V = Z1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, _t = {
      pending: !1,
      data: null,
      method: null,
      action: null
    }, ri = [], wl = -1;
    function Ea(e) {
      return { current: e };
    }
    function Ie(e) {
      0 > wl || (e.current = ri[wl], ri[wl] = null, wl--);
    }
    function $(e, a) {
      wl++, ri[wl] = e.current, e.current = a;
    }
    var Oa = Ea(null), Uo = Ea(null), yt = Ea(null), os = Ea(null);
    function us(e, a) {
      switch ($(yt, a), $(Uo, e), $(Oa, null), a.nodeType) {
        case 9:
        case 11:
          e = (e = a.documentElement) && (e = e.namespaceURI) ? ac(e) : 0;
          break;
        default:
          if (e = a.tagName, a = a.namespaceURI)
            a = ac(a), e = Xm(a, e);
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
      Ie(Oa), $(Oa, e);
    }
    function ql() {
      Ie(Oa), Ie(Uo), Ie(yt);
    }
    function ni(e) {
      e.memoizedState !== null && $(os, e);
      var a = Oa.current, t = Xm(a, e.type);
      a !== t && ($(Uo, e), $(Oa, t));
    }
    function ss(e) {
      Uo.current === e && (Ie(Oa), Ie(Uo)), os.current === e && (Ie(os), jo._currentValue = _t);
    }
    var If, jn;
    function Nt(e) {
      if (If === void 0)
        try {
          throw Error();
        } catch (t) {
          var a = t.stack.trim().match(/\n( *(at )?)/);
          If = a && a[1] || "", jn = -1 < t.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < t.stack.indexOf("@") ? "@unknown:0:0" : "";
        }
      return `
` + If + e + jn;
    }
    var kf = !1;
    function Af(e, a) {
      if (!e || kf) return "";
      kf = !0;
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
                    var c = m;
                  }
                  Reflect.construct(e, [], g);
                } else {
                  try {
                    g.call();
                  } catch (m) {
                    c = m;
                  }
                  e.call(g.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (m) {
                  c = m;
                }
                (g = e()) && typeof g.catch == "function" && g.catch(function() {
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
`), d = f.split(`
`);
          for (o = l = 0; l < i.length && !i[l].includes("DetermineComponentFrameRoot"); )
            l++;
          for (; o < d.length && !d[o].includes(
            "DetermineComponentFrameRoot"
          ); )
            o++;
          if (l === i.length || o === d.length)
            for (l = i.length - 1, o = d.length - 1; 1 <= l && 0 <= o && i[l] !== d[o]; )
              o--;
          for (; 1 <= l && 0 <= o; l--, o--)
            if (i[l] !== d[o]) {
              if (l !== 1 || o !== 1)
                do
                  if (l--, o--, 0 > o || i[l] !== d[o]) {
                    var L = `
` + i[l].replace(" at new ", " at ");
                    return e.displayName && L.includes("<anonymous>") && (L = L.replace("<anonymous>", e.displayName)), L;
                  }
                while (1 <= l && 0 <= o);
              break;
            }
        }
      } finally {
        kf = !1, Error.prepareStackTrace = t;
      }
      return (t = e ? e.displayName || e.name : "") ? Nt(t) : "";
    }
    function a0(e, a) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return Nt(e.type);
        case 16:
          return Nt("Lazy");
        case 13:
          return e.child !== a && a !== null ? Nt("Suspense Fallback") : Nt("Suspense");
        case 19:
          return Nt("SuspenseList");
        case 0:
        case 15:
          return Af(e.type, !1);
        case 11:
          return Af(e.type.render, !1);
        case 1:
          return Af(e.type, !0);
        case 31:
          return Nt("Activity");
        default:
          return "";
      }
    }
    function Zn(e) {
      try {
        var a = "", t = null;
        do
          a += a0(e, t), t = e, e = e.return;
        while (e);
        return a;
      } catch (l) {
        return `
Error generating stack: ` + l.message + `
` + l.stack;
      }
    }
    var di = Object.prototype.hasOwnProperty, ar = xe.unstable_scheduleCallback, Mf = xe.unstable_cancelCallback, t0 = xe.unstable_shouldYield, l0 = xe.unstable_requestPaint, la = xe.unstable_now, o0 = xe.unstable_getCurrentPriorityLevel, Ic = xe.unstable_ImmediatePriority, kc = xe.unstable_UserBlockingPriority, fs = xe.unstable_NormalPriority, u0 = xe.unstable_LowPriority, Ac = xe.unstable_IdlePriority, s0 = xe.log, f0 = xe.unstable_setDisableYieldValue, $o = null, oa = null;
    function mt(e) {
      if (typeof s0 == "function" && f0(e), oa && typeof oa.setStrictMode == "function")
        try {
          oa.setStrictMode($o, e);
        } catch {
        }
    }
    var ua = Math.clz32 ? Math.clz32 : n0, i0 = Math.log, r0 = Math.LN2;
    function n0(e) {
      return e >>>= 0, e === 0 ? 32 : 31 - (i0(e) / r0 | 0) | 0;
    }
    var ku = 256, Au = 262144, Mu = 4194304;
    function Pt(e) {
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
      return f !== 0 ? (l = f & ~u, l !== 0 ? o = Pt(l) : (s &= f, s !== 0 ? o = Pt(s) : t || (t = f & ~e, t !== 0 && (o = Pt(t))))) : (f = l & ~u, f !== 0 ? o = Pt(f) : s !== 0 ? o = Pt(s) : t || (t = l & ~e, t !== 0 && (o = Pt(t)))), o === 0 ? 0 : a !== 0 && a !== o && (a & u) === 0 && (u = o & -o, t = a & -a, u >= t || u === 32 && (t & 4194048) !== 0) ? a : o;
    }
    function eu(e, a) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & a) === 0;
    }
    function d0(e, a) {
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
    function Mc() {
      var e = Mu;
      return Mu <<= 1, (Mu & 62914560) === 0 && (Mu = 4194304), e;
    }
    function Tf(e) {
      for (var a = [], t = 0; 31 > t; t++) a.push(e);
      return a;
    }
    function au(e, a) {
      e.pendingLanes |= a, a !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
    }
    function c0(e, a, t, l, o, u) {
      var s = e.pendingLanes;
      e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= t, e.entangledLanes &= t, e.errorRecoveryDisabledLanes &= t, e.shellSuspendCounter = 0;
      var f = e.entanglements, i = e.expirationTimes, d = e.hiddenUpdates;
      for (t = s & ~t; 0 < t; ) {
        var L = 31 - ua(t), g = 1 << L;
        f[L] = 0, i[L] = -1;
        var c = d[L];
        if (c !== null)
          for (d[L] = null, L = 0; L < c.length; L++) {
            var m = c[L];
            m !== null && (m.lane &= -536870913);
          }
        t &= ~g;
      }
      l !== 0 && Tc(e, l, 0), u !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(s & ~a));
    }
    function Tc(e, a, t) {
      e.pendingLanes |= a, e.suspendedLanes &= ~a;
      var l = 31 - ua(a);
      e.entangledLanes |= a, e.entanglements[l] = e.entanglements[l] | 1073741824 | t & 261930;
    }
    function Dc(e, a) {
      var t = e.entangledLanes |= a;
      for (e = e.entanglements; t; ) {
        var l = 31 - ua(t), o = 1 << l;
        o & a | e[l] & a && (e[l] |= a), t &= ~o;
      }
    }
    function Bc(e, a) {
      var t = a & -a;
      return t = (t & 42) !== 0 ? 1 : tr(t), (t & (e.suspendedLanes | a)) !== 0 ? 0 : t;
    }
    function tr(e) {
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
    function lr(e) {
      return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
    }
    function Rc() {
      var e = V.p;
      return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : ah(e.type));
    }
    function Qn(e, a) {
      var t = V.p;
      try {
        return V.p = e, a();
      } finally {
        V.p = t;
      }
    }
    var Rt = Math.random().toString(36).slice(2), De = "__reactFiber$" + Rt, Qe = "__reactProps$" + Rt, Yl = "__reactContainer$" + Rt, ci = "__reactEvents$" + Rt, p0 = "__reactListeners$" + Rt, m0 = "__reactHandles$" + Rt, Jn = "__reactResources$" + Rt, tu = "__reactMarker$" + Rt;
    function or(e) {
      delete e[De], delete e[Qe], delete e[ci], delete e[p0], delete e[m0];
    }
    function yl(e) {
      var a = e[De];
      if (a) return a;
      for (var t = e.parentNode; t; ) {
        if (a = t[Yl] || t[De]) {
          if (t = a.alternate, a.child !== null || t !== null && t.child !== null)
            for (e = sc(e); e !== null; ) {
              if (t = e[De]) return t;
              e = sc(e);
            }
          return a;
        }
        e = t, t = e.parentNode;
      }
      return null;
    }
    function Kl(e) {
      if (e = e[De] || e[Yl]) {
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
      var a = e[Jn];
      return a || (a = e[Jn] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), a;
    }
    function ve(e) {
      e[tu] = !0;
    }
    var Oc = /* @__PURE__ */ new Set(), Ec = {};
    function $t(e, a) {
      zl(e, a), zl(e + "Capture", a);
    }
    function zl(e, a) {
      for (Ec[e] = a, e = 0; e < a.length; e++)
        Oc.add(a[e]);
    }
    var h0 = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), $n = {}, ed = {};
    function g0(e) {
      return di.call(ed, e) ? !0 : di.call($n, e) ? !1 : h0.test(e) ? ed[e] = !0 : ($n[e] = !0, !1);
    }
    function _u(e, a, t) {
      if (g0(a))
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
    function Hc(e) {
      var a = e.type;
      return (e = e.nodeName) && e.toLowerCase() === "input" && (a === "checkbox" || a === "radio");
    }
    function L0(e, a, t) {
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
    function pi(e) {
      if (!e._valueTracker) {
        var a = Hc(e) ? "checked" : "value";
        e._valueTracker = L0(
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
      return e && (l = Hc(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== t ? (a.setValue(e), !0) : !1;
    }
    function is(e) {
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
    function mi(e, a, t, l, o, u, s, f) {
      e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), a != null ? s === "number" ? (a === 0 && e.value === "" || e.value != a) && (e.value = "" + ca(a)) : e.value !== "" + ca(a) && (e.value = "" + ca(a)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), a != null ? hi(e, s, ca(a)) : t != null ? hi(e, s, ca(t)) : l != null && e.removeAttribute("value"), o == null && u != null && (e.defaultChecked = !!u), o != null && (e.checked = o && typeof o != "function" && typeof o != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.name = "" + ca(f) : e.removeAttribute("name");
    }
    function zc(e, a, t, l, o, u, s, f) {
      if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), a != null || t != null) {
        if (!(u !== "submit" && u !== "reset" || a != null)) {
          pi(e);
          return;
        }
        t = t != null ? "" + ca(t) : "", a = a != null ? "" + ca(a) : t, f || a === e.value || (e.value = a), e.defaultValue = a;
      }
      l = l ?? o, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = f ? e.checked : !!l, e.defaultChecked = !!l, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), pi(e);
    }
    function hi(e, a, t) {
      a === "number" && is(e.ownerDocument) === e || e.defaultValue === "" + t || (e.defaultValue = "" + t);
    }
    function Dl(e, a, t, l) {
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
    function Uc(e, a, t) {
      if (a != null && (a = "" + ca(a), a !== e.value && (e.value = a), t == null)) {
        e.defaultValue !== a && (e.defaultValue = a);
        return;
      }
      e.defaultValue = t != null ? "" + ca(t) : "";
    }
    function Nc(e, a, t, l) {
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
      t = ca(a), e.defaultValue = t, l = e.textContent, l === t && l !== "" && l !== null && (e.value = l), pi(e);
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
    var y0 = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " "
      )
    );
    function ad(e, a, t) {
      var l = a.indexOf("--") === 0;
      t == null || typeof t == "boolean" || t === "" ? l ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "" : l ? e.setProperty(a, t) : typeof t != "number" || t === 0 || y0.has(a) ? a === "float" ? e.cssFloat = t : e[a] = ("" + t).trim() : e[a] = t + "px";
    }
    function Pc(e, a, t) {
      if (a != null && typeof a != "object")
        throw Error(C(62));
      if (e = e.style, t != null) {
        for (var l in t)
          !t.hasOwnProperty(l) || a != null && a.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
        for (var o in a)
          l = a[o], a.hasOwnProperty(o) && t[o] !== l && ad(e, o, l);
      } else
        for (var u in a)
          a.hasOwnProperty(u) && ad(e, u, a[u]);
    }
    function ur(e) {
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
    var b0 = /* @__PURE__ */ new Map([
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
    ]), x0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Xu(e) {
      return x0.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
    }
    function Ya() {
    }
    var gi = null;
    function sr(e) {
      return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
    }
    var bl = null, Bl = null;
    function td(e) {
      var a = Kl(e);
      if (a && (e = a.stateNode)) {
        var t = e[Qe] || null;
        e: switch (e = a.stateNode, a.type) {
          case "input":
            if (mi(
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
                  if (!o) throw Error(C(90));
                  mi(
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
            Uc(e, t.value, t.defaultValue);
            break e;
          case "select":
            a = t.value, a != null && Dl(e, !!t.multiple, a, !1);
        }
      }
    }
    var Df = !1;
    function Fc(e, a, t) {
      if (Df) return e(a, t);
      Df = !0;
      try {
        var l = e(a);
        return l;
      } finally {
        if (Df = !1, (bl !== null || Bl !== null) && (Vs(), bl && (a = bl, e = Bl, Bl = bl = null, td(a), e)))
          for (a = 0; a < e.length; a++) td(e[a]);
      }
    }
    function No(e, a) {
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
          C(231, a, typeof t)
        );
      return t;
    }
    var Ja = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Li = !1;
    if (Ja)
      try {
        cl = {}, Object.defineProperty(cl, "passive", {
          get: function() {
            Li = !0;
          }
        }), window.addEventListener("test", cl, cl), window.removeEventListener("test", cl, cl);
      } catch {
        Li = !1;
      }
    var cl, ht = null, fr = null, Vu = null;
    function Gc() {
      if (Vu) return Vu;
      var e, a = fr, t = a.length, l, o = "value" in ht ? ht.value : ht.textContent, u = o.length;
      for (e = 0; e < t && a[e] === o[e]; e++) ;
      var s = t - e;
      for (l = 1; l <= s && a[t - l] === o[u - l]; l++) ;
      return Vu = o.slice(e, 1 < l ? 1 - l : void 0);
    }
    function Wu(e) {
      var a = e.keyCode;
      return "charCode" in e ? (e = e.charCode, e === 0 && a === 13 && (e = 13)) : e = a, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
    }
    function Du() {
      return !0;
    }
    function ld() {
      return !1;
    }
    function Je(e) {
      function a(t, l, o, u, s) {
        this._reactName = t, this._targetInst = o, this.type = l, this.nativeEvent = u, this.target = s, this.currentTarget = null;
        for (var f in e)
          e.hasOwnProperty(f) && (t = e[f], this[f] = t ? t(u) : u[f]);
        return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Du : ld, this.isPropagationStopped = ld, this;
      }
      return oe(a.prototype, {
        preventDefault: function() {
          this.defaultPrevented = !0;
          var t = this.nativeEvent;
          t && (t.preventDefault ? t.preventDefault() : typeof t.returnValue != "unknown" && (t.returnValue = !1), this.isDefaultPrevented = Du);
        },
        stopPropagation: function() {
          var t = this.nativeEvent;
          t && (t.stopPropagation ? t.stopPropagation() : typeof t.cancelBubble != "unknown" && (t.cancelBubble = !0), this.isPropagationStopped = Du);
        },
        persist: function() {
        },
        isPersistent: Du
      }), a;
    }
    var el = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function(e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0
    }, Es = Je(el), lu = oe({}, el, { view: 0, detail: 0 }), S0 = Je(lu), Bf, Rf, mo, Hs = oe({}, lu, {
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
      getModifierState: ir,
      button: 0,
      buttons: 0,
      relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
      },
      movementX: function(e) {
        return "movementX" in e ? e.movementX : (e !== mo && (mo && e.type === "mousemove" ? (Bf = e.screenX - mo.screenX, Rf = e.screenY - mo.screenY) : Rf = Bf = 0, mo = e), Bf);
      },
      movementY: function(e) {
        return "movementY" in e ? e.movementY : Rf;
      }
    }), od = Je(Hs), C0 = oe({}, Hs, { dataTransfer: 0 }), v0 = Je(C0), I0 = oe({}, lu, { relatedTarget: 0 }), Of = Je(I0), k0 = oe({}, el, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), A0 = Je(k0), M0 = oe({}, el, {
      clipboardData: function(e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      }
    }), T0 = Je(M0), D0 = oe({}, el, { data: 0 }), ud = Je(D0), B0 = {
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
    }, R0 = {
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
    function E0(e) {
      var a = this.nativeEvent;
      return a.getModifierState ? a.getModifierState(e) : (e = O0[e]) ? !!a[e] : !1;
    }
    function ir() {
      return E0;
    }
    var H0 = oe({}, lu, {
      key: function(e) {
        if (e.key) {
          var a = B0[e.key] || e.key;
          if (a !== "Unidentified") return a;
        }
        return e.type === "keypress" ? (e = Wu(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? R0[e.keyCode] || "Unidentified" : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: ir,
      charCode: function(e) {
        return e.type === "keypress" ? Wu(e) : 0;
      },
      keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function(e) {
        return e.type === "keypress" ? Wu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      }
    }), q0 = Je(H0), z0 = oe({}, Hs, {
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
    }), sd = Je(z0), U0 = oe({}, lu, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: ir
    }), N0 = Je(U0), P0 = oe({}, el, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), F0 = Je(P0), G0 = oe({}, Hs, {
      deltaX: function(e) {
        return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
      },
      deltaY: function(e) {
        return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
      },
      deltaZ: 0,
      deltaMode: 0
    }), _0 = Je(G0), X0 = oe({}, el, {
      newState: 0,
      oldState: 0
    }), V0 = Je(X0), W0 = [9, 13, 27, 32], rr = Ja && "CompositionEvent" in window, Io = null;
    Ja && "documentMode" in document && (Io = document.documentMode);
    var Y0 = Ja && "TextEvent" in window && !Io, _c = Ja && (!rr || Io && 8 < Io && 11 >= Io), fd = " ", id = !1;
    function Xc(e, a) {
      switch (e) {
        case "keyup":
          return W0.indexOf(a.keyCode) !== -1;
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
    function Vc(e) {
      return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
    }
    var xl = !1;
    function K0(e, a) {
      switch (e) {
        case "compositionend":
          return Vc(a);
        case "keypress":
          return a.which !== 32 ? null : (id = !0, fd);
        case "textInput":
          return e = a.data, e === fd && id ? null : e;
        default:
          return null;
      }
    }
    function j0(e, a) {
      if (xl)
        return e === "compositionend" || !rr && Xc(e, a) ? (e = Gc(), Vu = fr = ht = null, xl = !1, e) : null;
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
          return _c && a.locale !== "ko" ? null : a.data;
        default:
          return null;
      }
    }
    var Z0 = {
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
    function rd(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a === "input" ? !!Z0[e.type] : a === "textarea";
    }
    function Wc(e, a, t, l) {
      bl ? Bl ? Bl.push(l) : Bl = [l] : bl = l, a = ks(a, "onChange"), 0 < a.length && (t = new Es(
        "onChange",
        "change",
        null,
        t,
        l
      ), e.push({ event: t, listeners: a }));
    }
    var ko = null, Po = null;
    function Q0(e) {
      Fm(e, 0);
    }
    function qs(e) {
      var a = So(e);
      if (qc(a)) return e;
    }
    function nd(e, a) {
      if (e === "change") return a;
    }
    var Yc = !1;
    Ja && (Ja ? (Ru = "oninput" in document, Ru || (Ef = document.createElement("div"), Ef.setAttribute("oninput", "return;"), Ru = typeof Ef.oninput == "function"), Bu = Ru) : Bu = !1, Yc = Bu && (!document.documentMode || 9 < document.documentMode));
    var Bu, Ru, Ef;
    function dd() {
      ko && (ko.detachEvent("onpropertychange", Kc), Po = ko = null);
    }
    function Kc(e) {
      if (e.propertyName === "value" && qs(Po)) {
        var a = [];
        Wc(
          a,
          Po,
          e,
          sr(e)
        ), Fc(Q0, a);
      }
    }
    function J0(e, a, t) {
      e === "focusin" ? (dd(), ko = a, Po = t, ko.attachEvent("onpropertychange", Kc)) : e === "focusout" && dd();
    }
    function $0(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return qs(Po);
    }
    function eg(e, a) {
      if (e === "click") return qs(a);
    }
    function ag(e, a) {
      if (e === "input" || e === "change")
        return qs(a);
    }
    function tg(e, a) {
      return e === a && (e !== 0 || 1 / e === 1 / a) || e !== e && a !== a;
    }
    var fa = typeof Object.is == "function" ? Object.is : tg;
    function Fo(e, a) {
      if (fa(e, a)) return !0;
      if (typeof e != "object" || e === null || typeof a != "object" || a === null)
        return !1;
      var t = Object.keys(e), l = Object.keys(a);
      if (t.length !== l.length) return !1;
      for (l = 0; l < t.length; l++) {
        var o = t[l];
        if (!di.call(a, o) || !fa(e[o], a[o]))
          return !1;
      }
      return !0;
    }
    function cd(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function pd(e, a) {
      var t = cd(e);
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
        t = cd(t);
      }
    }
    function jc(e, a) {
      return e && a ? e === a ? !0 : e && e.nodeType === 3 ? !1 : a && a.nodeType === 3 ? jc(e, a.parentNode) : "contains" in e ? e.contains(a) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(a) & 16) : !1 : !1;
    }
    function Zc(e) {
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
    function nr(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a && (a === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || a === "textarea" || e.contentEditable === "true");
    }
    var lg = Ja && "documentMode" in document && 11 >= document.documentMode, Sl = null, wi = null, Ao = null, yi = !1;
    function md(e, a, t) {
      var l = t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
      yi || Sl == null || Sl !== is(l) || (l = Sl, "selectionStart" in l && nr(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
        anchorNode: l.anchorNode,
        anchorOffset: l.anchorOffset,
        focusNode: l.focusNode,
        focusOffset: l.focusOffset
      }), Ao && Fo(Ao, l) || (Ao = l, l = ks(wi, "onSelect"), 0 < l.length && (a = new Es(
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
    }, Hf = {}, Qc = {};
    Ja && (Qc = document.createElement("div").style, "AnimationEvent" in window || (delete Cl.animationend.animation, delete Cl.animationiteration.animation, delete Cl.animationstart.animation), "TransitionEvent" in window || delete Cl.transitionend.transition);
    function al(e) {
      if (Hf[e]) return Hf[e];
      if (!Cl[e]) return e;
      var a = Cl[e], t;
      for (t in a)
        if (a.hasOwnProperty(t) && t in Qc)
          return Hf[e] = a[t];
      return e;
    }
    var Jc = al("animationend"), $c = al("animationiteration"), ep = al("animationstart"), og = al("transitionrun"), ug = al("transitionstart"), sg = al("transitioncancel"), ap = al("transitionend"), tp = /* @__PURE__ */ new Map(), bi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
    bi.push("scrollEnd");
    function Ia(e, a) {
      tp.set(e, a), $t(a, [e]);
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
    }, da = [], vl = 0, dr = 0;
    function zs() {
      for (var e = vl, a = dr = vl = 0; a < e; ) {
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
        u !== 0 && lp(t, o, u);
      }
    }
    function Us(e, a, t, l) {
      da[vl++] = e, da[vl++] = a, da[vl++] = t, da[vl++] = l, dr |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
    }
    function cr(e, a, t, l) {
      return Us(e, a, t, l), ns(e);
    }
    function tl(e, a) {
      return Us(e, null, null, a), ns(e);
    }
    function lp(e, a, t) {
      e.lanes |= t;
      var l = e.alternate;
      l !== null && (l.lanes |= t);
      for (var o = !1, u = e.return; u !== null; )
        u.childLanes |= t, l = u.alternate, l !== null && (l.childLanes |= t), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (o = !0)), e = u, u = u.return;
      return e.tag === 3 ? (u = e.stateNode, o && a !== null && (o = 31 - ua(t), e = u.hiddenUpdates, l = e[o], l === null ? e[o] = [a] : l.push(a), a.lane = t | 536870912), u) : null;
    }
    function ns(e) {
      if (50 < qo)
        throw qo = 0, Fi = null, Error(C(185));
      for (var a = e.return; a !== null; )
        e = a, a = e.return;
      return e.tag === 3 ? e.stateNode : null;
    }
    var Il = {};
    function fg(e, a, t, l) {
      this.tag = e, this.key = t, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = a, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function aa(e, a, t, l) {
      return new fg(e, a, t, l);
    }
    function pr(e) {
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
    function op(e, a) {
      e.flags &= 65011714;
      var t = e.alternate;
      return t === null ? (e.childLanes = 0, e.lanes = a, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, e.type = t.type, a = t.dependencies, e.dependencies = a === null ? null : {
        lanes: a.lanes,
        firstContext: a.firstContext
      }), e;
    }
    function Yu(e, a, t, l, o, u) {
      var s = 0;
      if (l = e, typeof e == "function") pr(e) && (s = 1);
      else if (typeof e == "string")
        s = nL(
          e,
          t,
          Oa.current
        ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
      else
        e: switch (e) {
          case fi:
            return e = aa(31, t, a, o), e.elementType = fi, e.lanes = u, e;
          case Ll:
            return Xt(t.children, o, u, a);
          case Cc:
            s = 8, o |= 24;
            break;
          case oi:
            return e = aa(12, t, a, o | 2), e.elementType = oi, e.lanes = u, e;
          case ui:
            return e = aa(13, t, a, o), e.elementType = ui, e.lanes = u, e;
          case si:
            return e = aa(19, t, a, o), e.elementType = si, e.lanes = u, e;
          default:
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case Wa:
                  s = 10;
                  break e;
                case vc:
                  s = 9;
                  break e;
                case $i:
                  s = 11;
                  break e;
                case er:
                  s = 14;
                  break e;
                case it:
                  s = 16, l = null;
                  break e;
              }
            s = 29, t = Error(
              C(130, e === null ? "null" : typeof e, "")
            ), l = null;
        }
      return a = aa(s, t, a, o), a.elementType = e, a.type = l, a.lanes = u, a;
    }
    function Xt(e, a, t, l) {
      return e = aa(7, e, l, a), e.lanes = t, e;
    }
    function qf(e, a, t) {
      return e = aa(6, e, null, a), e.lanes = t, e;
    }
    function up(e) {
      var a = aa(18, null, null, 0);
      return a.stateNode = e, a;
    }
    function zf(e, a, t) {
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
    var hd = /* @__PURE__ */ new WeakMap();
    function ga(e, a) {
      if (typeof e == "object" && e !== null) {
        var t = hd.get(e);
        return t !== void 0 ? t : (a = {
          value: e,
          source: a,
          stack: Zn(a)
        }, hd.set(e, a), a);
      }
      return {
        value: e,
        source: a,
        stack: Zn(a)
      };
    }
    var kl = [], Al = 0, ds = null, Go = 0, pa = [], ma = 0, Mt = null, Da = 1, Ba = "";
    function Xa(e, a) {
      kl[Al++] = Go, kl[Al++] = ds, ds = e, Go = a;
    }
    function sp(e, a, t) {
      pa[ma++] = Da, pa[ma++] = Ba, pa[ma++] = Mt, Mt = e;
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
    function mr(e) {
      e.return !== null && (Xa(e, 1), sp(e, 1, 0));
    }
    function hr(e) {
      for (; e === ds; )
        ds = kl[--Al], kl[Al] = null, Go = kl[--Al], kl[Al] = null;
      for (; e === Mt; )
        Mt = pa[--ma], pa[ma] = null, Ba = pa[--ma], pa[ma] = null, Da = pa[--ma], pa[ma] = null;
    }
    function fp(e, a) {
      pa[ma++] = Da, pa[ma++] = Ba, pa[ma++] = Mt, Da = a.id, Ba = a.overflow, Mt = e;
    }
    var Be = null, le = null, G = !1, bt = null, La = !1, xi = Error(C(519));
    function Tt(e) {
      var a = Error(
        C(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
          ""
        )
      );
      throw _o(ga(a, e)), xi;
    }
    function gd(e) {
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
          for (t = 0; t < Yo.length; t++)
            N(Yo[t], a);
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
          N("invalid", a), zc(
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
          N("invalid", a), Nc(a, l.value, l.defaultValue, l.children);
      }
      t = l.children, typeof t != "string" && typeof t != "number" && typeof t != "bigint" || a.textContent === "" + t || l.suppressHydrationWarning === !0 || _m(a.textContent, t) ? (l.popover != null && (N("beforetoggle", a), N("toggle", a)), l.onScroll != null && N("scroll", a), l.onScrollEnd != null && N("scrollend", a), l.onClick != null && (a.onclick = Ya), a = !0) : a = !1, a || Tt(e, !0);
    }
    function Ld(e) {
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
    function pl(e) {
      if (e !== Be) return !1;
      if (!G) return Ld(e), G = !0, !1;
      var a = e.tag, t;
      if ((t = a !== 3 && a !== 27) && ((t = a === 5) && (t = e.type, t = !(t !== "form" && t !== "button") || Wi(e.type, e.memoizedProps)), t = !t), t && le && Tt(e), Ld(e), a === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(C(317));
        le = uc(e);
      } else if (a === 31) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(C(317));
        le = uc(e);
      } else
        a === 27 ? (a = le, Ot(e.type) ? (e = Zi, Zi = null, le = e) : le = a) : le = Be ? ya(e.stateNode.nextSibling) : null;
      return !0;
    }
    function Kt() {
      le = Be = null, G = !1;
    }
    function Uf() {
      var e = bt;
      return e !== null && (je === null ? je = e : je.push.apply(
        je,
        e
      ), bt = null), e;
    }
    function _o(e) {
      bt === null ? bt = [e] : bt.push(e);
    }
    var Si = Ea(null), ll = null, Ka = null;
    function nt(e, a, t) {
      $(Si, a._currentValue), a._currentValue = t;
    }
    function Za(e) {
      e._currentValue = Si.current, Ie(Si);
    }
    function Ci(e, a, t) {
      for (; e !== null; ) {
        var l = e.alternate;
        if ((e.childLanes & a) !== a ? (e.childLanes |= a, l !== null && (l.childLanes |= a)) : l !== null && (l.childLanes & a) !== a && (l.childLanes |= a), e === t) break;
        e = e.return;
      }
    }
    function vi(e, a, t, l) {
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
                u.lanes |= t, f = u.alternate, f !== null && (f.lanes |= t), Ci(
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
          s.lanes |= t, u = s.alternate, u !== null && (u.lanes |= t), Ci(s, t, e), s = null;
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
            fa(o.pendingProps.value, s.value) || (e !== null ? e.push(f) : e = [f]);
          }
        } else if (o === os.current) {
          if (s = o.alternate, s === null) throw Error(C(387));
          s.memoizedState.memoizedState !== o.memoizedState.memoizedState && (e !== null ? e.push(jo) : e = [jo]);
        }
        o = o.return;
      }
      e !== null && vi(
        a,
        e,
        t,
        l
      ), a.flags |= 262144;
    }
    function cs(e) {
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
    function jt(e) {
      ll = e, Ka = null, e = e.dependencies, e !== null && (e.firstContext = null);
    }
    function Re(e) {
      return ip(ll, e);
    }
    function Ou(e, a) {
      return ll === null && jt(e), ip(e, a);
    }
    function ip(e, a) {
      var t = a._currentValue;
      if (a = { context: a, memoizedValue: t, next: null }, Ka === null) {
        if (e === null) throw Error(C(308));
        Ka = a, e.dependencies = { lanes: 0, firstContext: a }, e.flags |= 524288;
      } else Ka = Ka.next = a;
      return t;
    }
    var ig = typeof AbortController < "u" ? AbortController : function() {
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
    }, rg = xe.unstable_scheduleCallback, ng = xe.unstable_NormalPriority, Le = {
      $$typeof: Wa,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0
    };
    function gr() {
      return {
        controller: new ig(),
        data: /* @__PURE__ */ new Map(),
        refCount: 0
      };
    }
    function ou(e) {
      e.refCount--, e.refCount === 0 && rg(ng, function() {
        e.controller.abort();
      });
    }
    var Mo = null, Ii = 0, Nl = 0, Rl = null;
    function dg(e, a) {
      if (Mo === null) {
        var t = Mo = [];
        Ii = 0, Nl = Fr(), Rl = {
          status: "pending",
          value: void 0,
          then: function(l) {
            t.push(l);
          }
        };
      }
      return Ii++, a.then(wd, wd), a;
    }
    function wd() {
      if (--Ii === 0 && Mo !== null) {
        Rl !== null && (Rl.status = "fulfilled");
        var e = Mo;
        Mo = null, Nl = 0, Rl = null;
        for (var a = 0; a < e.length; a++) (0, e[a])();
      }
    }
    function cg(e, a) {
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
    var yd = O.S;
    O.S = function(e, a) {
      Sm = la(), typeof a == "object" && a !== null && typeof a.then == "function" && dg(e, a), yd !== null && yd(e, a);
    };
    var Vt = Ea(null);
    function Lr() {
      var e = Vt.current;
      return e !== null ? e : Q.pooledCache;
    }
    function Ku(e, a) {
      a === null ? $(Vt, Vt.current) : $(Vt, a.pool);
    }
    function rp() {
      var e = Lr();
      return e === null ? null : { parent: Le._currentValue, pool: e };
    }
    var Zl = Error(C(460)), wr = Error(C(474)), Ns = Error(C(542)), ps = { then: function() {
    } };
    function bd(e) {
      return e = e.status, e === "fulfilled" || e === "rejected";
    }
    function np(e, a, t) {
      switch (t = e[t], t === void 0 ? e.push(a) : t !== a && (a.then(Ya, Ya), a = t), a.status) {
        case "fulfilled":
          return a.value;
        case "rejected":
          throw e = a.reason, Sd(e), e;
        default:
          if (typeof a.status == "string") a.then(Ya, Ya);
          else {
            if (e = Q, e !== null && 100 < e.shellSuspendCounter)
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
              throw e = a.reason, Sd(e), e;
          }
          throw Wt = a, Zl;
      }
    }
    function Ft(e) {
      try {
        var a = e._init;
        return a(e._payload);
      } catch (t) {
        throw t !== null && typeof t == "object" && typeof t.then == "function" ? (Wt = t, Zl) : t;
      }
    }
    var Wt = null;
    function xd() {
      if (Wt === null) throw Error(C(459));
      var e = Wt;
      return Wt = null, e;
    }
    function Sd(e) {
      if (e === Zl || e === Ns)
        throw Error(C(483));
    }
    var Ol = null, Xo = 0;
    function Eu(e) {
      var a = Xo;
      return Xo += 1, Ol === null && (Ol = []), np(Ol, e, a);
    }
    function ho(e, a) {
      a = a.props.ref, e.ref = a !== void 0 ? a : null;
    }
    function Hu(e, a) {
      throw a.$$typeof === J1 ? Error(C(525)) : (e = Object.prototype.toString.call(a), Error(
        C(
          31,
          e === "[object Object]" ? "object with keys {" + Object.keys(a).join(", ") + "}" : e
        )
      ));
    }
    function dp(e) {
      function a(p, r) {
        if (e) {
          var h = p.deletions;
          h === null ? (p.deletions = [r], p.flags |= 16) : h.push(r);
        }
      }
      function t(p, r) {
        if (!e) return null;
        for (; r !== null; )
          a(p, r), r = r.sibling;
        return null;
      }
      function l(p) {
        for (var r = /* @__PURE__ */ new Map(); p !== null; )
          p.key !== null ? r.set(p.key, p) : r.set(p.index, p), p = p.sibling;
        return r;
      }
      function o(p, r) {
        return p = ja(p, r), p.index = 0, p.sibling = null, p;
      }
      function u(p, r, h) {
        return p.index = h, e ? (h = p.alternate, h !== null ? (h = h.index, h < r ? (p.flags |= 67108866, r) : h) : (p.flags |= 67108866, r)) : (p.flags |= 1048576, r);
      }
      function s(p) {
        return e && p.alternate === null && (p.flags |= 67108866), p;
      }
      function f(p, r, h, w) {
        return r === null || r.tag !== 6 ? (r = qf(h, p.mode, w), r.return = p, r) : (r = o(r, h), r.return = p, r);
      }
      function i(p, r, h, w) {
        var M = h.type;
        return M === Ll ? L(
          p,
          r,
          h.props.children,
          w,
          h.key
        ) : r !== null && (r.elementType === M || typeof M == "object" && M !== null && M.$$typeof === it && Ft(M) === r.type) ? (r = o(r, h.props), ho(r, h), r.return = p, r) : (r = Yu(
          h.type,
          h.key,
          h.props,
          null,
          p.mode,
          w
        ), ho(r, h), r.return = p, r);
      }
      function d(p, r, h, w) {
        return r === null || r.tag !== 4 || r.stateNode.containerInfo !== h.containerInfo || r.stateNode.implementation !== h.implementation ? (r = zf(h, p.mode, w), r.return = p, r) : (r = o(r, h.children || []), r.return = p, r);
      }
      function L(p, r, h, w, M) {
        return r === null || r.tag !== 7 ? (r = Xt(
          h,
          p.mode,
          w,
          M
        ), r.return = p, r) : (r = o(r, h), r.return = p, r);
      }
      function g(p, r, h) {
        if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint")
          return r = qf(
            "" + r,
            p.mode,
            h
          ), r.return = p, r;
        if (typeof r == "object" && r !== null) {
          switch (r.$$typeof) {
            case Iu:
              return h = Yu(
                r.type,
                r.key,
                r.props,
                null,
                p.mode,
                h
              ), ho(h, r), h.return = p, h;
            case bo:
              return r = zf(
                r,
                p.mode,
                h
              ), r.return = p, r;
            case it:
              return r = Ft(r), g(p, r, h);
          }
          if (xo(r) || po(r))
            return r = Xt(
              r,
              p.mode,
              h,
              null
            ), r.return = p, r;
          if (typeof r.then == "function")
            return g(p, Eu(r), h);
          if (r.$$typeof === Wa)
            return g(
              p,
              Ou(p, r),
              h
            );
          Hu(p, r);
        }
        return null;
      }
      function c(p, r, h, w) {
        var M = r !== null ? r.key : null;
        if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
          return M !== null ? null : f(p, r, "" + h, w);
        if (typeof h == "object" && h !== null) {
          switch (h.$$typeof) {
            case Iu:
              return h.key === M ? i(p, r, h, w) : null;
            case bo:
              return h.key === M ? d(p, r, h, w) : null;
            case it:
              return h = Ft(h), c(p, r, h, w);
          }
          if (xo(h) || po(h))
            return M !== null ? null : L(p, r, h, w, null);
          if (typeof h.then == "function")
            return c(
              p,
              r,
              Eu(h),
              w
            );
          if (h.$$typeof === Wa)
            return c(
              p,
              r,
              Ou(p, h),
              w
            );
          Hu(p, h);
        }
        return null;
      }
      function m(p, r, h, w, M) {
        if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint")
          return p = p.get(h) || null, f(r, p, "" + w, M);
        if (typeof w == "object" && w !== null) {
          switch (w.$$typeof) {
            case Iu:
              return p = p.get(
                w.key === null ? h : w.key
              ) || null, i(r, p, w, M);
            case bo:
              return p = p.get(
                w.key === null ? h : w.key
              ) || null, d(r, p, w, M);
            case it:
              return w = Ft(w), m(
                p,
                r,
                h,
                w,
                M
              );
          }
          if (xo(w) || po(w))
            return p = p.get(h) || null, L(r, p, w, M, null);
          if (typeof w.then == "function")
            return m(
              p,
              r,
              h,
              Eu(w),
              M
            );
          if (w.$$typeof === Wa)
            return m(
              p,
              r,
              h,
              Ou(r, w),
              M
            );
          Hu(r, w);
        }
        return null;
      }
      function b(p, r, h, w) {
        for (var M = null, B = null, I = r, D = r = 0, v = null; I !== null && D < h.length; D++) {
          I.index > D ? (v = I, I = null) : v = I.sibling;
          var T = c(
            p,
            I,
            h[D],
            w
          );
          if (T === null) {
            I === null && (I = v);
            break;
          }
          e && I && T.alternate === null && a(p, I), r = u(T, r, D), B === null ? M = T : B.sibling = T, B = T, I = v;
        }
        if (D === h.length)
          return t(p, I), G && Xa(p, D), M;
        if (I === null) {
          for (; D < h.length; D++)
            I = g(p, h[D], w), I !== null && (r = u(
              I,
              r,
              D
            ), B === null ? M = I : B.sibling = I, B = I);
          return G && Xa(p, D), M;
        }
        for (I = l(I); D < h.length; D++)
          v = m(
            I,
            p,
            D,
            h[D],
            w
          ), v !== null && (e && v.alternate !== null && I.delete(
            v.key === null ? D : v.key
          ), r = u(
            v,
            r,
            D
          ), B === null ? M = v : B.sibling = v, B = v);
        return e && I.forEach(function(H) {
          return a(p, H);
        }), G && Xa(p, D), M;
      }
      function x(p, r, h, w) {
        if (h == null) throw Error(C(151));
        for (var M = null, B = null, I = r, D = r = 0, v = null, T = h.next(); I !== null && !T.done; D++, T = h.next()) {
          I.index > D ? (v = I, I = null) : v = I.sibling;
          var H = c(p, I, T.value, w);
          if (H === null) {
            I === null && (I = v);
            break;
          }
          e && I && H.alternate === null && a(p, I), r = u(H, r, D), B === null ? M = H : B.sibling = H, B = H, I = v;
        }
        if (T.done)
          return t(p, I), G && Xa(p, D), M;
        if (I === null) {
          for (; !T.done; D++, T = h.next())
            T = g(p, T.value, w), T !== null && (r = u(T, r, D), B === null ? M = T : B.sibling = T, B = T);
          return G && Xa(p, D), M;
        }
        for (I = l(I); !T.done; D++, T = h.next())
          T = m(I, p, D, T.value, w), T !== null && (e && T.alternate !== null && I.delete(T.key === null ? D : T.key), r = u(T, r, D), B === null ? M = T : B.sibling = T, B = T);
        return e && I.forEach(function(J) {
          return a(p, J);
        }), G && Xa(p, D), M;
      }
      function A(p, r, h, w) {
        if (typeof h == "object" && h !== null && h.type === Ll && h.key === null && (h = h.props.children), typeof h == "object" && h !== null) {
          switch (h.$$typeof) {
            case Iu:
              e: {
                for (var M = h.key; r !== null; ) {
                  if (r.key === M) {
                    if (M = h.type, M === Ll) {
                      if (r.tag === 7) {
                        t(
                          p,
                          r.sibling
                        ), w = o(
                          r,
                          h.props.children
                        ), w.return = p, p = w;
                        break e;
                      }
                    } else if (r.elementType === M || typeof M == "object" && M !== null && M.$$typeof === it && Ft(M) === r.type) {
                      t(
                        p,
                        r.sibling
                      ), w = o(r, h.props), ho(w, h), w.return = p, p = w;
                      break e;
                    }
                    t(p, r);
                    break;
                  } else a(p, r);
                  r = r.sibling;
                }
                h.type === Ll ? (w = Xt(
                  h.props.children,
                  p.mode,
                  w,
                  h.key
                ), w.return = p, p = w) : (w = Yu(
                  h.type,
                  h.key,
                  h.props,
                  null,
                  p.mode,
                  w
                ), ho(w, h), w.return = p, p = w);
              }
              return s(p);
            case bo:
              e: {
                for (M = h.key; r !== null; ) {
                  if (r.key === M)
                    if (r.tag === 4 && r.stateNode.containerInfo === h.containerInfo && r.stateNode.implementation === h.implementation) {
                      t(
                        p,
                        r.sibling
                      ), w = o(r, h.children || []), w.return = p, p = w;
                      break e;
                    } else {
                      t(p, r);
                      break;
                    }
                  else a(p, r);
                  r = r.sibling;
                }
                w = zf(h, p.mode, w), w.return = p, p = w;
              }
              return s(p);
            case it:
              return h = Ft(h), A(
                p,
                r,
                h,
                w
              );
          }
          if (xo(h))
            return b(
              p,
              r,
              h,
              w
            );
          if (po(h)) {
            if (M = po(h), typeof M != "function") throw Error(C(150));
            return h = M.call(h), x(
              p,
              r,
              h,
              w
            );
          }
          if (typeof h.then == "function")
            return A(
              p,
              r,
              Eu(h),
              w
            );
          if (h.$$typeof === Wa)
            return A(
              p,
              r,
              Ou(p, h),
              w
            );
          Hu(p, h);
        }
        return typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint" ? (h = "" + h, r !== null && r.tag === 6 ? (t(p, r.sibling), w = o(r, h), w.return = p, p = w) : (t(p, r), w = qf(h, p.mode, w), w.return = p, p = w), s(p)) : t(p, r);
      }
      return function(p, r, h, w) {
        try {
          Xo = 0;
          var M = A(
            p,
            r,
            h,
            w
          );
          return Ol = null, M;
        } catch (I) {
          if (I === Zl || I === Ns) throw I;
          var B = aa(29, I, null, p.mode);
          return B.lanes = w, B.return = p, B;
        }
      };
    }
    var Zt = dp(!0), cp = dp(!1), rt = !1;
    function yr(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null
      };
    }
    function ki(e, a) {
      e = e.updateQueue, a.updateQueue === e && (a.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        callbacks: null
      });
    }
    function xt(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function St(e, a, t) {
      var l = e.updateQueue;
      if (l === null) return null;
      if (l = l.shared, (X & 2) !== 0) {
        var o = l.pending;
        return o === null ? a.next = a : (a.next = o.next, o.next = a), l.pending = a, a = ns(e), lp(e, null, t), a;
      }
      return Us(e, l, a, t), ns(e);
    }
    function To(e, a, t) {
      if (a = a.updateQueue, a !== null && (a = a.shared, (t & 4194048) !== 0)) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, Dc(e, t);
      }
    }
    function Nf(e, a) {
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
    var Ai = !1;
    function Do() {
      if (Ai) {
        var e = Rl;
        if (e !== null) throw e;
      }
    }
    function Bo(e, a, t, l) {
      Ai = !1;
      var o = e.updateQueue;
      rt = !1;
      var u = o.firstBaseUpdate, s = o.lastBaseUpdate, f = o.shared.pending;
      if (f !== null) {
        o.shared.pending = null;
        var i = f, d = i.next;
        i.next = null, s === null ? u = d : s.next = d, s = i;
        var L = e.alternate;
        L !== null && (L = L.updateQueue, f = L.lastBaseUpdate, f !== s && (f === null ? L.firstBaseUpdate = d : f.next = d, L.lastBaseUpdate = i));
      }
      if (u !== null) {
        var g = o.baseState;
        s = 0, L = d = i = null, f = u;
        do {
          var c = f.lane & -536870913, m = c !== f.lane;
          if (m ? (F & c) === c : (l & c) === c) {
            c !== 0 && c === Nl && (Ai = !0), L !== null && (L = L.next = {
              lane: 0,
              tag: f.tag,
              payload: f.payload,
              callback: null,
              next: null
            });
            e: {
              var b = e, x = f;
              c = a;
              var A = t;
              switch (x.tag) {
                case 1:
                  if (b = x.payload, typeof b == "function") {
                    g = b.call(A, g, c);
                    break e;
                  }
                  g = b;
                  break e;
                case 3:
                  b.flags = b.flags & -65537 | 128;
                case 0:
                  if (b = x.payload, c = typeof b == "function" ? b.call(A, g, c) : b, c == null) break e;
                  g = oe({}, g, c);
                  break e;
                case 2:
                  rt = !0;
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
            }, L === null ? (d = L = m, i = g) : L = L.next = m, s |= c;
          if (f = f.next, f === null) {
            if (f = o.shared.pending, f === null)
              break;
            m = f, f = m.next, m.next = null, o.lastBaseUpdate = m, o.shared.pending = null;
          }
        } while (!0);
        L === null && (i = g), o.baseState = i, o.firstBaseUpdate = d, o.lastBaseUpdate = L, u === null && (o.shared.lanes = 0), Bt |= s, e.lanes = s, e.memoizedState = g;
      }
    }
    function pp(e, a) {
      if (typeof e != "function")
        throw Error(C(191, e));
      e.call(a);
    }
    function mp(e, a) {
      var t = e.callbacks;
      if (t !== null)
        for (e.callbacks = null, e = 0; e < t.length; e++)
          pp(t[e], a);
    }
    var Pl = Ea(null), ms = Ea(0);
    function Cd(e, a) {
      e = tt, $(ms, e), $(Pl, a), tt = e | a.baseLanes;
    }
    function Mi() {
      $(ms, tt), $(Pl, Pl.current);
    }
    function br() {
      tt = ms.current, Ie(Pl), Ie(ms);
    }
    var ia = Ea(null), wa = null;
    function dt(e) {
      var a = e.alternate;
      $(ce, ce.current & 1), $(ia, e), wa === null && (a === null || Pl.current !== null || a.memoizedState !== null) && (wa = e);
    }
    function Ti(e) {
      $(ce, ce.current), $(ia, e), wa === null && (wa = e);
    }
    function hp(e) {
      e.tag === 22 ? ($(ce, ce.current), $(ia, e), wa === null && (wa = e)) : ct(e);
    }
    function ct() {
      $(ce, ce.current), $(ia, ia.current);
    }
    function ea(e) {
      Ie(ia), wa === e && (wa = null), Ie(ce);
    }
    var ce = Ea(0);
    function hs(e) {
      for (var a = e; a !== null; ) {
        if (a.tag === 13) {
          var t = a.memoizedState;
          if (t !== null && (t = t.dehydrated, t === null || Ki(t) || ji(t)))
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
    var $a = 0, z = null, Z = null, he = null, gs = !1, El = !1, Qt = !1, Ls = 0, Vo = 0, Hl = null, pg = 0;
    function ne() {
      throw Error(C(321));
    }
    function xr(e, a) {
      if (a === null) return !1;
      for (var t = 0; t < a.length && t < e.length; t++)
        if (!fa(e[t], a[t])) return !1;
      return !0;
    }
    function Sr(e, a, t, l, o, u) {
      return $a = u, z = a, a.memoizedState = null, a.updateQueue = null, a.lanes = 0, O.H = e === null || e.memoizedState === null ? Wp : Or, Qt = !1, u = t(l, o), Qt = !1, El && (u = Lp(
        a,
        t,
        l,
        o
      )), gp(e), u;
    }
    function gp(e) {
      O.H = Wo;
      var a = Z !== null && Z.next !== null;
      if ($a = 0, he = Z = z = null, gs = !1, Vo = 0, Hl = null, a) throw Error(C(300));
      e === null || we || (e = e.dependencies, e !== null && cs(e) && (we = !0));
    }
    function Lp(e, a, t, l) {
      z = e;
      var o = 0;
      do {
        if (El && (Hl = null), Vo = 0, El = !1, 25 <= o) throw Error(C(301));
        if (o += 1, he = Z = null, e.updateQueue != null) {
          var u = e.updateQueue;
          u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
        }
        O.H = Yp, u = a(t, l);
      } while (El);
      return u;
    }
    function mg() {
      var e = O.H, a = e.useState()[0];
      return a = typeof a.then == "function" ? uu(a) : a, e = e.useState()[0], (Z !== null ? Z.memoizedState : null) !== e && (z.flags |= 1024), a;
    }
    function Cr() {
      var e = Ls !== 0;
      return Ls = 0, e;
    }
    function vr(e, a, t) {
      a.updateQueue = e.updateQueue, a.flags &= -2053, e.lanes &= ~t;
    }
    function Ir(e) {
      if (gs) {
        for (e = e.memoizedState; e !== null; ) {
          var a = e.queue;
          a !== null && (a.pending = null), e = e.next;
        }
        gs = !1;
      }
      $a = 0, he = Z = z = null, El = !1, Vo = Ls = 0, Hl = null;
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
      if (Z === null) {
        var e = z.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = Z.next;
      var a = he === null ? z.memoizedState : he.next;
      if (a !== null)
        he = a, Z = e;
      else {
        if (e === null)
          throw z.alternate === null ? Error(C(467)) : Error(C(310));
        Z = e, e = {
          memoizedState: Z.memoizedState,
          baseState: Z.baseState,
          baseQueue: Z.baseQueue,
          queue: Z.queue,
          next: null
        }, he === null ? z.memoizedState = he = e : he = he.next = e;
      }
      return he;
    }
    function Ps() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function uu(e) {
      var a = Vo;
      return Vo += 1, Hl === null && (Hl = []), e = np(Hl, e, a), a = z, (he === null ? a.memoizedState : he.next) === null && (a = a.alternate, O.H = a === null || a.memoizedState === null ? Wp : Or), e;
    }
    function Fs(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return uu(e);
        if (e.$$typeof === Wa) return Re(e);
      }
      throw Error(C(438, String(e)));
    }
    function kr(e) {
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
      if (a == null && (a = { data: [], index: 0 }), t === null && (t = Ps(), z.updateQueue = t), t.memoCache = a, t = a.data[a.index], t === void 0)
        for (t = a.data[a.index] = Array(e), l = 0; l < e; l++)
          t[l] = $1;
      return a.index++, t;
    }
    function et(e, a) {
      return typeof a == "function" ? a(e) : a;
    }
    function ju(e) {
      var a = pe();
      return Ar(a, Z, e);
    }
    function Ar(e, a, t) {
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
        var f = s = null, i = null, d = a, L = !1;
        do {
          var g = d.lane & -536870913;
          if (g !== d.lane ? (F & g) === g : ($a & g) === g) {
            var c = d.revertLane;
            if (c === 0)
              i !== null && (i = i.next = {
                lane: 0,
                revertLane: 0,
                gesture: null,
                action: d.action,
                hasEagerState: d.hasEagerState,
                eagerState: d.eagerState,
                next: null
              }), g === Nl && (L = !0);
            else if (($a & c) === c) {
              d = d.next, c === Nl && (L = !0);
              continue;
            } else
              g = {
                lane: 0,
                revertLane: d.revertLane,
                gesture: null,
                action: d.action,
                hasEagerState: d.hasEagerState,
                eagerState: d.eagerState,
                next: null
              }, i === null ? (f = i = g, s = u) : i = i.next = g, z.lanes |= c, Bt |= c;
            g = d.action, Qt && t(u, g), u = d.hasEagerState ? d.eagerState : t(u, g);
          } else
            c = {
              lane: g,
              revertLane: d.revertLane,
              gesture: d.gesture,
              action: d.action,
              hasEagerState: d.hasEagerState,
              eagerState: d.eagerState,
              next: null
            }, i === null ? (f = i = c, s = u) : i = i.next = c, z.lanes |= g, Bt |= g;
          d = d.next;
        } while (d !== null && d !== a);
        if (i === null ? s = u : i.next = f, !fa(u, e.memoizedState) && (we = !0, L && (t = Rl, t !== null)))
          throw t;
        e.memoizedState = u, e.baseState = s, e.baseQueue = i, l.lastRenderedState = u;
      }
      return o === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
    }
    function Pf(e) {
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
        fa(u, a.memoizedState) || (we = !0), a.memoizedState = u, a.baseQueue === null && (a.baseState = u), t.lastRenderedState = u;
      }
      return [u, l];
    }
    function wp(e, a, t) {
      var l = z, o = pe(), u = G;
      if (u) {
        if (t === void 0) throw Error(C(407));
        t = t();
      } else t = a();
      var s = !fa(
        (Z || o).memoizedState,
        t
      );
      if (s && (o.memoizedState = t, we = !0), o = o.queue, Mr(xp.bind(null, l, o, e), [
        e
      ]), o.getSnapshot !== a || s || he !== null && he.memoizedState.tag & 1) {
        if (l.flags |= 2048, Fl(
          9,
          { destroy: void 0 },
          bp.bind(
            null,
            l,
            o,
            t,
            a
          ),
          null
        ), Q === null) throw Error(C(349));
        u || ($a & 127) !== 0 || yp(l, a, t);
      }
      return t;
    }
    function yp(e, a, t) {
      e.flags |= 16384, e = { getSnapshot: a, value: t }, a = z.updateQueue, a === null ? (a = Ps(), z.updateQueue = a, a.stores = [e]) : (t = a.stores, t === null ? a.stores = [e] : t.push(e));
    }
    function bp(e, a, t, l) {
      a.value = t, a.getSnapshot = l, Sp(a) && Cp(e);
    }
    function xp(e, a, t) {
      return t(function() {
        Sp(a) && Cp(e);
      });
    }
    function Sp(e) {
      var a = e.getSnapshot;
      e = e.value;
      try {
        var t = a();
        return !fa(e, t);
      } catch {
        return !0;
      }
    }
    function Cp(e) {
      var a = tl(e, 2);
      a !== null && Ze(a, e, 2);
    }
    function Di(e) {
      var a = Ge();
      if (typeof e == "function") {
        var t = e;
        if (e = t(), Qt) {
          mt(!0);
          try {
            t();
          } finally {
            mt(!1);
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
    function vp(e, a, t, l) {
      return e.baseState = t, Ar(
        e,
        Z,
        typeof l == "function" ? l : et
      );
    }
    function hg(e, a, t, l, o) {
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
        O.T !== null ? t(!0) : u.isTransition = !1, l(u), t = a.pending, t === null ? (u.next = a.pending = u, Ip(a, u)) : (u.next = t.next, a.pending = t.next = u);
      }
    }
    function Ip(e, a) {
      var t = a.action, l = a.payload, o = e.state;
      if (a.isTransition) {
        var u = O.T, s = {};
        O.T = s;
        try {
          var f = t(o, l), i = O.S;
          i !== null && i(s, f), vd(e, a, f);
        } catch (d) {
          Bi(e, a, d);
        } finally {
          u !== null && s.types !== null && (u.types = s.types), O.T = u;
        }
      } else
        try {
          u = t(o, l), vd(e, a, u);
        } catch (d) {
          Bi(e, a, d);
        }
    }
    function vd(e, a, t) {
      t !== null && typeof t == "object" && typeof t.then == "function" ? t.then(
        function(l) {
          Id(e, a, l);
        },
        function(l) {
          return Bi(e, a, l);
        }
      ) : Id(e, a, t);
    }
    function Id(e, a, t) {
      a.status = "fulfilled", a.value = t, kp(a), e.state = t, a = e.pending, a !== null && (t = a.next, t === a ? e.pending = null : (t = t.next, a.next = t, Ip(e, t)));
    }
    function Bi(e, a, t) {
      var l = e.pending;
      if (e.pending = null, l !== null) {
        l = l.next;
        do
          a.status = "rejected", a.reason = t, kp(a), a = a.next;
        while (a !== l);
      }
      e.action = null;
    }
    function kp(e) {
      e = e.listeners;
      for (var a = 0; a < e.length; a++) (0, e[a])();
    }
    function Ap(e, a) {
      return a;
    }
    function kd(e, a) {
      if (G) {
        var t = Q.formState;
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
                    if (o = ya(
                      o.nextSibling
                    ), o === null) {
                      o = null;
                      break a;
                    }
                  }
                  u = o.data, o = u === "F!" || u === "F" ? o : null;
                }
                if (o) {
                  le = ya(
                    o.nextSibling
                  ), l = o.data === "F!";
                  break e;
                }
              }
              Tt(l);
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
        lastRenderedReducer: Ap,
        lastRenderedState: a
      }, t.queue = l, t = _p.bind(
        null,
        z,
        l
      ), l.dispatch = t, l = Di(!1), u = Rr.bind(
        null,
        z,
        !1,
        l.queue
      ), l = Ge(), o = {
        state: a,
        dispatch: null,
        action: e,
        pending: null
      }, l.queue = o, t = hg.bind(
        null,
        z,
        o,
        u,
        t
      ), o.dispatch = t, l.memoizedState = e, [a, t, !1];
    }
    function Ad(e) {
      var a = pe();
      return Mp(a, Z, e);
    }
    function Mp(e, a, t) {
      if (a = Ar(
        e,
        a,
        Ap
      )[0], e = ju(et)[0], typeof a == "object" && a !== null && typeof a.then == "function")
        try {
          var l = uu(a);
        } catch (s) {
          throw s === Zl ? Ns : s;
        }
      else l = a;
      a = pe();
      var o = a.queue, u = o.dispatch;
      return t !== a.memoizedState && (z.flags |= 2048, Fl(
        9,
        { destroy: void 0 },
        gg.bind(null, o, t),
        null
      )), [l, u, e];
    }
    function gg(e, a) {
      e.action = a;
    }
    function Md(e) {
      var a = pe(), t = Z;
      if (t !== null)
        return Mp(a, t, e);
      pe(), a = a.memoizedState, t = pe();
      var l = t.queue.dispatch;
      return t.memoizedState = e, [a, l, !1];
    }
    function Fl(e, a, t, l) {
      return e = { tag: e, create: t, deps: l, inst: a, next: null }, a = z.updateQueue, a === null && (a = Ps(), z.updateQueue = a), t = a.lastEffect, t === null ? a.lastEffect = e.next = e : (l = t.next, t.next = e, e.next = l, a.lastEffect = e), e;
    }
    function Tp() {
      return pe().memoizedState;
    }
    function Zu(e, a, t, l) {
      var o = Ge();
      z.flags |= e, o.memoizedState = Fl(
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
      Z !== null && l !== null && xr(l, Z.memoizedState.deps) ? o.memoizedState = Fl(a, u, t, l) : (z.flags |= e, o.memoizedState = Fl(
        1 | a,
        u,
        t,
        l
      ));
    }
    function Td(e, a) {
      Zu(8390656, 8, e, a);
    }
    function Mr(e, a) {
      Gs(2048, 8, e, a);
    }
    function Lg(e) {
      z.flags |= 4;
      var a = z.updateQueue;
      if (a === null)
        a = Ps(), z.updateQueue = a, a.events = [e];
      else {
        var t = a.events;
        t === null ? a.events = [e] : t.push(e);
      }
    }
    function Dp(e) {
      var a = pe().memoizedState;
      return Lg({ ref: a, nextImpl: e }), function() {
        if ((X & 2) !== 0) throw Error(C(440));
        return a.impl.apply(void 0, arguments);
      };
    }
    function Bp(e, a) {
      return Gs(4, 2, e, a);
    }
    function Rp(e, a) {
      return Gs(4, 4, e, a);
    }
    function Op(e, a) {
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
    function Ep(e, a, t) {
      t = t != null ? t.concat([e]) : null, Gs(4, 4, Op.bind(null, a, e), t);
    }
    function Tr() {
    }
    function Hp(e, a) {
      var t = pe();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      return a !== null && xr(a, l[1]) ? l[0] : (t.memoizedState = [e, a], e);
    }
    function qp(e, a) {
      var t = pe();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      if (a !== null && xr(a, l[1]))
        return l[0];
      if (l = e(), Qt) {
        mt(!0);
        try {
          e();
        } finally {
          mt(!1);
        }
      }
      return t.memoizedState = [l, a], l;
    }
    function Dr(e, a, t) {
      return t === void 0 || ($a & 1073741824) !== 0 && (F & 261930) === 0 ? e.memoizedState = a : (e.memoizedState = t, e = vm(), z.lanes |= e, Bt |= e, t);
    }
    function zp(e, a, t, l) {
      return fa(t, a) ? t : Pl.current !== null ? (e = Dr(e, t, l), fa(e, a) || (we = !0), e) : ($a & 42) === 0 || ($a & 1073741824) !== 0 && (F & 261930) === 0 ? (we = !0, e.memoizedState = t) : (e = vm(), z.lanes |= e, Bt |= e, a);
    }
    function Up(e, a, t, l, o) {
      var u = V.p;
      V.p = u !== 0 && 8 > u ? u : 8;
      var s = O.T, f = {};
      O.T = f, Rr(e, !1, a, t);
      try {
        var i = o(), d = O.S;
        if (d !== null && d(f, i), i !== null && typeof i == "object" && typeof i.then == "function") {
          var L = cg(
            i,
            l
          );
          Ro(
            e,
            a,
            L,
            sa(e)
          );
        } else
          Ro(
            e,
            a,
            l,
            sa(e)
          );
      } catch (g) {
        Ro(
          e,
          a,
          { then: function() {
          }, status: "rejected", reason: g },
          sa()
        );
      } finally {
        V.p = u, s !== null && f.types !== null && (s.types = f.types), O.T = s;
      }
    }
    function wg() {
    }
    function Ri(e, a, t, l) {
      if (e.tag !== 5) throw Error(C(476));
      var o = Np(e).queue;
      Up(
        e,
        o,
        a,
        _t,
        t === null ? wg : function() {
          return Pp(e), t(l);
        }
      );
    }
    function Np(e) {
      var a = e.memoizedState;
      if (a !== null) return a;
      a = {
        memoizedState: _t,
        baseState: _t,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: et,
          lastRenderedState: _t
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
    function Pp(e) {
      var a = Np(e);
      a.next === null && (a = e.alternate.memoizedState), Ro(
        e,
        a.next.queue,
        {},
        sa()
      );
    }
    function Br() {
      return Re(jo);
    }
    function Fp() {
      return pe().memoizedState;
    }
    function Gp() {
      return pe().memoizedState;
    }
    function yg(e) {
      for (var a = e.return; a !== null; ) {
        switch (a.tag) {
          case 24:
          case 3:
            var t = sa();
            e = xt(t);
            var l = St(a, e, t);
            l !== null && (Ze(l, a, t), To(l, a, t)), a = { cache: gr() }, e.payload = a;
            return;
        }
        a = a.return;
      }
    }
    function bg(e, a, t) {
      var l = sa();
      t = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, _s(e) ? Xp(a, t) : (t = cr(e, a, t, l), t !== null && (Ze(t, e, l), Vp(t, a, l)));
    }
    function _p(e, a, t) {
      var l = sa();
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
      if (_s(e)) Xp(a, o);
      else {
        var u = e.alternate;
        if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = a.lastRenderedReducer, u !== null))
          try {
            var s = a.lastRenderedState, f = u(s, t);
            if (o.hasEagerState = !0, o.eagerState = f, fa(f, s))
              return Us(e, a, o, 0), Q === null && zs(), !1;
          } catch {
          }
        if (t = cr(e, a, o, l), t !== null)
          return Ze(t, e, l), Vp(t, a, l), !0;
      }
      return !1;
    }
    function Rr(e, a, t, l) {
      if (l = {
        lane: 2,
        revertLane: Fr(),
        gesture: null,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, _s(e)) {
        if (a) throw Error(C(479));
      } else
        a = cr(
          e,
          t,
          l,
          2
        ), a !== null && Ze(a, e, 2);
    }
    function _s(e) {
      var a = e.alternate;
      return e === z || a !== null && a === z;
    }
    function Xp(e, a) {
      El = gs = !0;
      var t = e.pending;
      t === null ? a.next = a : (a.next = t.next, t.next = a), e.pending = a;
    }
    function Vp(e, a, t) {
      if ((t & 4194048) !== 0) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, Dc(e, t);
      }
    }
    var Wo = {
      readContext: Re,
      use: Fs,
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
    Wo.useEffectEvent = ne;
    var Wp = {
      readContext: Re,
      use: Fs,
      useCallback: function(e, a) {
        return Ge().memoizedState = [
          e,
          a === void 0 ? null : a
        ], e;
      },
      useContext: Re,
      useEffect: Td,
      useImperativeHandle: function(e, a, t) {
        t = t != null ? t.concat([e]) : null, Zu(
          4194308,
          4,
          Op.bind(null, a, e),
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
        var t = Ge();
        a = a === void 0 ? null : a;
        var l = e();
        if (Qt) {
          mt(!0);
          try {
            e();
          } finally {
            mt(!1);
          }
        }
        return t.memoizedState = [l, a], l;
      },
      useReducer: function(e, a, t) {
        var l = Ge();
        if (t !== void 0) {
          var o = t(a);
          if (Qt) {
            mt(!0);
            try {
              t(a);
            } finally {
              mt(!1);
            }
          }
        } else o = a;
        return l.memoizedState = l.baseState = o, e = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: o
        }, l.queue = e, e = e.dispatch = bg.bind(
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
        e = Di(e);
        var a = e.queue, t = _p.bind(null, z, a);
        return a.dispatch = t, [e.memoizedState, t];
      },
      useDebugValue: Tr,
      useDeferredValue: function(e, a) {
        var t = Ge();
        return Dr(t, e, a);
      },
      useTransition: function() {
        var e = Di(!1);
        return e = Up.bind(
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
            throw Error(C(407));
          t = t();
        } else {
          if (t = a(), Q === null)
            throw Error(C(349));
          (F & 127) !== 0 || yp(l, a, t);
        }
        o.memoizedState = t;
        var u = { value: t, getSnapshot: a };
        return o.queue = u, Td(xp.bind(null, l, u, e), [
          e
        ]), l.flags |= 2048, Fl(
          9,
          { destroy: void 0 },
          bp.bind(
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
        var e = Ge(), a = Q.identifierPrefix;
        if (G) {
          var t = Ba, l = Da;
          t = (l & ~(1 << 32 - ua(l) - 1)).toString(32) + t, a = "_" + a + "R_" + t, t = Ls++, 0 < t && (a += "H" + t.toString(32)), a += "_";
        } else
          t = pg++, a = "_" + a + "r_" + t.toString(32) + "_";
        return e.memoizedState = a;
      },
      useHostTransitionStatus: Br,
      useFormState: kd,
      useActionState: kd,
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
        return a.queue = t, a = Rr.bind(
          null,
          z,
          !0,
          t
        ), t.dispatch = a, [e, a];
      },
      useMemoCache: kr,
      useCacheRefresh: function() {
        return Ge().memoizedState = yg.bind(
          null,
          z
        );
      },
      useEffectEvent: function(e) {
        var a = Ge(), t = { impl: e };
        return a.memoizedState = t, function() {
          if ((X & 2) !== 0)
            throw Error(C(440));
          return t.impl.apply(void 0, arguments);
        };
      }
    }, Or = {
      readContext: Re,
      use: Fs,
      useCallback: Hp,
      useContext: Re,
      useEffect: Mr,
      useImperativeHandle: Ep,
      useInsertionEffect: Bp,
      useLayoutEffect: Rp,
      useMemo: qp,
      useReducer: ju,
      useRef: Tp,
      useState: function() {
        return ju(et);
      },
      useDebugValue: Tr,
      useDeferredValue: function(e, a) {
        var t = pe();
        return zp(
          t,
          Z.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = ju(et)[0], a = pe().memoizedState;
        return [
          typeof e == "boolean" ? e : uu(e),
          a
        ];
      },
      useSyncExternalStore: wp,
      useId: Fp,
      useHostTransitionStatus: Br,
      useFormState: Ad,
      useActionState: Ad,
      useOptimistic: function(e, a) {
        var t = pe();
        return vp(t, Z, e, a);
      },
      useMemoCache: kr,
      useCacheRefresh: Gp
    };
    Or.useEffectEvent = Dp;
    var Yp = {
      readContext: Re,
      use: Fs,
      useCallback: Hp,
      useContext: Re,
      useEffect: Mr,
      useImperativeHandle: Ep,
      useInsertionEffect: Bp,
      useLayoutEffect: Rp,
      useMemo: qp,
      useReducer: Pf,
      useRef: Tp,
      useState: function() {
        return Pf(et);
      },
      useDebugValue: Tr,
      useDeferredValue: function(e, a) {
        var t = pe();
        return Z === null ? Dr(t, e, a) : zp(
          t,
          Z.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = Pf(et)[0], a = pe().memoizedState;
        return [
          typeof e == "boolean" ? e : uu(e),
          a
        ];
      },
      useSyncExternalStore: wp,
      useId: Fp,
      useHostTransitionStatus: Br,
      useFormState: Md,
      useActionState: Md,
      useOptimistic: function(e, a) {
        var t = pe();
        return Z !== null ? vp(t, Z, e, a) : (t.baseState = e, [e, t.queue.dispatch]);
      },
      useMemoCache: kr,
      useCacheRefresh: Gp
    };
    Yp.useEffectEvent = Dp;
    function Ff(e, a, t, l) {
      a = e.memoizedState, t = t(l, a), t = t == null ? a : oe({}, a, t), e.memoizedState = t, e.lanes === 0 && (e.updateQueue.baseState = t);
    }
    var Oi = {
      enqueueSetState: function(e, a, t) {
        e = e._reactInternals;
        var l = sa(), o = xt(l);
        o.payload = a, t != null && (o.callback = t), a = St(e, o, l), a !== null && (Ze(a, e, l), To(a, e, l));
      },
      enqueueReplaceState: function(e, a, t) {
        e = e._reactInternals;
        var l = sa(), o = xt(l);
        o.tag = 1, o.payload = a, t != null && (o.callback = t), a = St(e, o, l), a !== null && (Ze(a, e, l), To(a, e, l));
      },
      enqueueForceUpdate: function(e, a) {
        e = e._reactInternals;
        var t = sa(), l = xt(t);
        l.tag = 2, a != null && (l.callback = a), a = St(e, l, t), a !== null && (Ze(a, e, t), To(a, e, t));
      }
    };
    function Dd(e, a, t, l, o, u, s) {
      return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, s) : a.prototype && a.prototype.isPureReactComponent ? !Fo(t, l) || !Fo(o, u) : !0;
    }
    function Bd(e, a, t, l) {
      e = a.state, typeof a.componentWillReceiveProps == "function" && a.componentWillReceiveProps(t, l), typeof a.UNSAFE_componentWillReceiveProps == "function" && a.UNSAFE_componentWillReceiveProps(t, l), a.state !== e && Oi.enqueueReplaceState(a, a.state, null);
    }
    function Jt(e, a) {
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
    function Kp(e) {
      rs(e);
    }
    function jp(e) {
      console.error(e);
    }
    function Zp(e) {
      rs(e);
    }
    function ws(e, a) {
      try {
        var t = e.onUncaughtError;
        t(a.value, { componentStack: a.stack });
      } catch (l) {
        setTimeout(function() {
          throw l;
        });
      }
    }
    function Rd(e, a, t) {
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
    function Ei(e, a, t) {
      return t = xt(t), t.tag = 3, t.payload = { element: null }, t.callback = function() {
        ws(e, a);
      }, t;
    }
    function Qp(e) {
      return e = xt(e), e.tag = 3, e;
    }
    function Jp(e, a, t, l) {
      var o = t.type.getDerivedStateFromError;
      if (typeof o == "function") {
        var u = l.value;
        e.payload = function() {
          return o(u);
        }, e.callback = function() {
          Rd(a, t, l);
        };
      }
      var s = t.stateNode;
      s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
        Rd(a, t, l), typeof o != "function" && (Ct === null ? Ct = /* @__PURE__ */ new Set([this]) : Ct.add(this));
        var f = l.stack;
        this.componentDidCatch(l.value, {
          componentStack: f !== null ? f : ""
        });
      });
    }
    function xg(e, a, t, l, o) {
      if (t.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
        if (a = t.alternate, a !== null && jl(
          a,
          t,
          o,
          !0
        ), t = ia.current, t !== null) {
          switch (t.tag) {
            case 31:
            case 13:
              return wa === null ? Cs() : t.alternate === null && de === 0 && (de = 3), t.flags &= -257, t.flags |= 65536, t.lanes = o, l === ps ? t.flags |= 16384 : (a = t.updateQueue, a === null ? t.updateQueue = /* @__PURE__ */ new Set([l]) : a.add(l), Jf(e, l, o)), !1;
            case 22:
              return t.flags |= 65536, l === ps ? t.flags |= 16384 : (a = t.updateQueue, a === null ? (a = {
                transitions: null,
                markerInstances: null,
                retryQueue: /* @__PURE__ */ new Set([l])
              }, t.updateQueue = a) : (t = a.retryQueue, t === null ? a.retryQueue = /* @__PURE__ */ new Set([l]) : t.add(l)), Jf(e, l, o)), !1;
          }
          throw Error(C(435, t.tag));
        }
        return Jf(e, l, o), Cs(), !1;
      }
      if (G)
        return a = ia.current, a !== null ? ((a.flags & 65536) === 0 && (a.flags |= 256), a.flags |= 65536, a.lanes = o, l !== xi && (e = Error(C(422), { cause: l }), _o(ga(e, t)))) : (l !== xi && (a = Error(C(423), {
          cause: l
        }), _o(
          ga(a, t)
        )), e = e.current.alternate, e.flags |= 65536, o &= -o, e.lanes |= o, l = ga(l, t), o = Ei(
          e.stateNode,
          l,
          o
        ), Nf(e, o), de !== 4 && (de = 2)), !1;
      var u = Error(C(520), { cause: l });
      if (u = ga(u, t), Ho === null ? Ho = [u] : Ho.push(u), de !== 4 && (de = 2), a === null) return !0;
      l = ga(l, t), t = a;
      do {
        switch (t.tag) {
          case 3:
            return t.flags |= 65536, e = o & -o, t.lanes |= e, e = Ei(t.stateNode, l, e), Nf(t, e), !1;
          case 1:
            if (a = t.type, u = t.stateNode, (t.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Ct === null || !Ct.has(u))))
              return t.flags |= 65536, o &= -o, t.lanes |= o, o = Qp(o), Jp(
                o,
                e,
                t,
                l
              ), Nf(t, o), !1;
        }
        t = t.return;
      } while (t !== null);
      return !1;
    }
    var Er = Error(C(461)), we = !1;
    function Te(e, a, t, l) {
      a.child = e === null ? cp(a, null, t, l) : Zt(
        a,
        e.child,
        t,
        l
      );
    }
    function Od(e, a, t, l, o) {
      t = t.render;
      var u = a.ref;
      if ("ref" in l) {
        var s = {};
        for (var f in l)
          f !== "ref" && (s[f] = l[f]);
      } else s = l;
      return jt(a), l = Sr(
        e,
        a,
        t,
        s,
        u,
        o
      ), f = Cr(), e !== null && !we ? (vr(e, a, o), at(e, a, o)) : (G && f && mr(a), a.flags |= 1, Te(e, a, l, o), a.child);
    }
    function Ed(e, a, t, l, o) {
      if (e === null) {
        var u = t.type;
        return typeof u == "function" && !pr(u) && u.defaultProps === void 0 && t.compare === null ? (a.tag = 15, a.type = u, $p(
          e,
          a,
          u,
          l,
          o
        )) : (e = Yu(
          t.type,
          null,
          l,
          a,
          a.mode,
          o
        ), e.ref = a.ref, e.return = a, a.child = e);
      }
      if (u = e.child, !Hr(e, o)) {
        var s = u.memoizedProps;
        if (t = t.compare, t = t !== null ? t : Fo, t(s, l) && e.ref === a.ref)
          return at(e, a, o);
      }
      return a.flags |= 1, e = ja(u, l), e.ref = a.ref, e.return = a, a.child = e;
    }
    function $p(e, a, t, l, o) {
      if (e !== null) {
        var u = e.memoizedProps;
        if (Fo(u, l) && e.ref === a.ref)
          if (we = !1, a.pendingProps = l = u, Hr(e, o))
            (e.flags & 131072) !== 0 && (we = !0);
          else
            return a.lanes = e.lanes, at(e, a, o);
      }
      return Hi(
        e,
        a,
        t,
        l,
        o
      );
    }
    function em(e, a, t, l) {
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
          return Hd(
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
          ), u !== null ? Cd(a, u) : Mi(), hp(a);
        else
          return l = a.lanes = 536870912, Hd(
            e,
            a,
            u !== null ? u.baseLanes | t : t,
            t,
            l
          );
      } else
        u !== null ? (Ku(a, u.cachePool), Cd(a, u), ct(a), a.memoizedState = null) : (e !== null && Ku(a, null), Mi(), ct(a));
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
    function Hd(e, a, t, l, o) {
      var u = Lr();
      return u = u === null ? null : { parent: Le._currentValue, pool: u }, a.memoizedState = {
        baseLanes: t,
        cachePool: u
      }, e !== null && Ku(a, null), Mi(), hp(a), e !== null && jl(e, a, l, !0), a.childLanes = o, null;
    }
    function Qu(e, a) {
      return a = ys(
        { mode: a.mode, children: a.children },
        e.mode
      ), a.ref = e.ref, e.child = a, a.return = e, a;
    }
    function qd(e, a, t) {
      return Zt(a, e.child, null, t), e = Qu(a, a.pendingProps), e.flags |= 2, ea(a), a.memoizedState = null, e;
    }
    function Sg(e, a, t) {
      var l = a.pendingProps, o = (a.flags & 128) !== 0;
      if (a.flags &= -129, e === null) {
        if (G) {
          if (l.mode === "hidden")
            return e = Qu(a, l), a.lanes = 536870912, Co(null, e);
          if (Ti(a), (e = le) ? (e = Wm(
            e,
            La
          ), e = e !== null && e.data === "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: Mt !== null ? { id: Da, overflow: Ba } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = up(e), t.return = a, a.child = t, Be = a, le = null)) : e = null, e === null) throw Tt(a);
          return a.lanes = 536870912, null;
        }
        return Qu(a, l);
      }
      var u = e.memoizedState;
      if (u !== null) {
        var s = u.dehydrated;
        if (Ti(a), o)
          if (a.flags & 256)
            a.flags &= -257, a = qd(
              e,
              a,
              t
            );
          else if (a.memoizedState !== null)
            a.child = e.child, a.flags |= 128, a = null;
          else throw Error(C(558));
        else if (we || jl(e, a, t, !1), o = (t & e.childLanes) !== 0, we || o) {
          if (l = Q, l !== null && (s = Bc(l, t), s !== 0 && s !== u.retryLane))
            throw u.retryLane = s, tl(e, s), Ze(l, e, s), Er;
          Cs(), a = qd(
            e,
            a,
            t
          );
        } else
          e = u.treeContext, le = ya(s.nextSibling), Be = a, G = !0, bt = null, La = !1, e !== null && fp(a, e), a = Qu(a, l), a.flags |= 4096;
        return a;
      }
      return e = ja(e.child, {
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
    function Hi(e, a, t, l, o) {
      return jt(a), t = Sr(
        e,
        a,
        t,
        l,
        void 0,
        o
      ), l = Cr(), e !== null && !we ? (vr(e, a, o), at(e, a, o)) : (G && l && mr(a), a.flags |= 1, Te(e, a, t, o), a.child);
    }
    function zd(e, a, t, l, o, u) {
      return jt(a), a.updateQueue = null, t = Lp(
        a,
        l,
        t,
        o
      ), gp(e), l = Cr(), e !== null && !we ? (vr(e, a, u), at(e, a, u)) : (G && l && mr(a), a.flags |= 1, Te(e, a, t, u), a.child);
    }
    function Ud(e, a, t, l, o) {
      if (jt(a), a.stateNode === null) {
        var u = Il, s = t.contextType;
        typeof s == "object" && s !== null && (u = Re(s)), u = new t(l, u), a.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Oi, a.stateNode = u, u._reactInternals = a, u = a.stateNode, u.props = l, u.state = a.memoizedState, u.refs = {}, yr(a), s = t.contextType, u.context = typeof s == "object" && s !== null ? Re(s) : Il, u.state = a.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (Ff(
          a,
          t,
          s,
          l
        ), u.state = a.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (s = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), s !== u.state && Oi.enqueueReplaceState(u, u.state, null), Bo(a, l, u, o), Do(), u.state = a.memoizedState), typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !0;
      } else if (e === null) {
        u = a.stateNode;
        var f = a.memoizedProps, i = Jt(t, f);
        u.props = i;
        var d = u.context, L = t.contextType;
        s = Il, typeof L == "object" && L !== null && (s = Re(L));
        var g = t.getDerivedStateFromProps;
        L = typeof g == "function" || typeof u.getSnapshotBeforeUpdate == "function", f = a.pendingProps !== f, L || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f || d !== s) && Bd(
          a,
          u,
          l,
          s
        ), rt = !1;
        var c = a.memoizedState;
        u.state = c, Bo(a, l, u, o), Do(), d = a.memoizedState, f || c !== d || rt ? (typeof g == "function" && (Ff(
          a,
          t,
          g,
          l
        ), d = a.memoizedState), (i = rt || Dd(
          a,
          t,
          i,
          l,
          c,
          d,
          s
        )) ? (L || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (a.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), a.memoizedProps = l, a.memoizedState = d), u.props = l, u.state = d, u.context = s, l = i) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !1);
      } else {
        u = a.stateNode, ki(e, a), s = a.memoizedProps, L = Jt(t, s), u.props = L, g = a.pendingProps, c = u.context, d = t.contextType, i = Il, typeof d == "object" && d !== null && (i = Re(d)), f = t.getDerivedStateFromProps, (d = typeof f == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s !== g || c !== i) && Bd(
          a,
          u,
          l,
          i
        ), rt = !1, c = a.memoizedState, u.state = c, Bo(a, l, u, o), Do();
        var m = a.memoizedState;
        s !== g || c !== m || rt || e !== null && e.dependencies !== null && cs(e.dependencies) ? (typeof f == "function" && (Ff(
          a,
          t,
          f,
          l
        ), m = a.memoizedState), (L = rt || Dd(
          a,
          t,
          L,
          l,
          c,
          m,
          i
        ) || e !== null && e.dependencies !== null && cs(e.dependencies)) ? (d || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, m, i), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
          l,
          m,
          i
        )), typeof u.componentDidUpdate == "function" && (a.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (a.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && c === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && c === e.memoizedState || (a.flags |= 1024), a.memoizedProps = l, a.memoizedState = m), u.props = l, u.state = m, u.context = i, l = L) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && c === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && c === e.memoizedState || (a.flags |= 1024), l = !1);
      }
      return u = l, Ju(e, a), l = (a.flags & 128) !== 0, u || l ? (u = a.stateNode, t = l && typeof t.getDerivedStateFromError != "function" ? null : u.render(), a.flags |= 1, e !== null && l ? (a.child = Zt(
        a,
        e.child,
        null,
        o
      ), a.child = Zt(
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
    function Nd(e, a, t, l) {
      return Kt(), a.flags |= 256, Te(e, a, t, l), a.child;
    }
    var Gf = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    };
    function _f(e) {
      return { baseLanes: e, cachePool: rp() };
    }
    function Xf(e, a, t) {
      return e = e !== null ? e.childLanes & ~t : 0, a && (e |= ta), e;
    }
    function am(e, a, t) {
      var l = a.pendingProps, o = !1, u = (a.flags & 128) !== 0, s;
      if ((s = u) || (s = e !== null && e.memoizedState === null ? !1 : (ce.current & 2) !== 0), s && (o = !0, a.flags &= -129), s = (a.flags & 32) !== 0, a.flags &= -33, e === null) {
        if (G) {
          if (o ? dt(a) : ct(a), (e = le) ? (e = Wm(
            e,
            La
          ), e = e !== null && e.data !== "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: Mt !== null ? { id: Da, overflow: Ba } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = up(e), t.return = a, a.child = t, Be = a, le = null)) : e = null, e === null) throw Tt(a);
          return ji(e) ? a.lanes = 32 : a.lanes = 536870912, null;
        }
        var f = l.children;
        return l = l.fallback, o ? (ct(a), o = a.mode, f = ys(
          { mode: "hidden", children: f },
          o
        ), l = Xt(
          l,
          o,
          t,
          null
        ), f.return = a, l.return = a, f.sibling = l, a.child = f, l = a.child, l.memoizedState = _f(t), l.childLanes = Xf(
          e,
          s,
          t
        ), a.memoizedState = Gf, Co(null, l)) : (dt(a), qi(a, f));
      }
      var i = e.memoizedState;
      if (i !== null && (f = i.dehydrated, f !== null)) {
        if (u)
          a.flags & 256 ? (dt(a), a.flags &= -257, a = Vf(
            e,
            a,
            t
          )) : a.memoizedState !== null ? (ct(a), a.child = e.child, a.flags |= 128, a = null) : (ct(a), f = l.fallback, o = a.mode, l = ys(
            { mode: "visible", children: l.children },
            o
          ), f = Xt(
            f,
            o,
            t,
            null
          ), f.flags |= 2, l.return = a, f.return = a, l.sibling = f, a.child = l, Zt(
            a,
            e.child,
            null,
            t
          ), l = a.child, l.memoizedState = _f(t), l.childLanes = Xf(
            e,
            s,
            t
          ), a.memoizedState = Gf, a = Co(null, l));
        else if (dt(a), ji(f)) {
          if (s = f.nextSibling && f.nextSibling.dataset, s) var d = s.dgst;
          s = d, l = Error(C(419)), l.stack = "", l.digest = s, _o({ value: l, source: null, stack: null }), a = Vf(
            e,
            a,
            t
          );
        } else if (we || jl(e, a, t, !1), s = (t & e.childLanes) !== 0, we || s) {
          if (s = Q, s !== null && (l = Bc(s, t), l !== 0 && l !== i.retryLane))
            throw i.retryLane = l, tl(e, l), Ze(s, e, l), Er;
          Ki(f) || Cs(), a = Vf(
            e,
            a,
            t
          );
        } else
          Ki(f) ? (a.flags |= 192, a.child = e.child, a = null) : (e = i.treeContext, le = ya(
            f.nextSibling
          ), Be = a, G = !0, bt = null, La = !1, e !== null && fp(a, e), a = qi(
            a,
            l.children
          ), a.flags |= 4096);
        return a;
      }
      return o ? (ct(a), f = l.fallback, o = a.mode, i = e.child, d = i.sibling, l = ja(i, {
        mode: "hidden",
        children: l.children
      }), l.subtreeFlags = i.subtreeFlags & 65011712, d !== null ? f = ja(
        d,
        f
      ) : (f = Xt(
        f,
        o,
        t,
        null
      ), f.flags |= 2), f.return = a, l.return = a, l.sibling = f, a.child = l, Co(null, l), l = a.child, f = e.child.memoizedState, f === null ? f = _f(t) : (o = f.cachePool, o !== null ? (i = Le._currentValue, o = o.parent !== i ? { parent: i, pool: i } : o) : o = rp(), f = {
        baseLanes: f.baseLanes | t,
        cachePool: o
      }), l.memoizedState = f, l.childLanes = Xf(
        e,
        s,
        t
      ), a.memoizedState = Gf, Co(e.child, l)) : (dt(a), t = e.child, e = t.sibling, t = ja(t, {
        mode: "visible",
        children: l.children
      }), t.return = a, t.sibling = null, e !== null && (s = a.deletions, s === null ? (a.deletions = [e], a.flags |= 16) : s.push(e)), a.child = t, a.memoizedState = null, t);
    }
    function qi(e, a) {
      return a = ys(
        { mode: "visible", children: a },
        e.mode
      ), a.return = e, e.child = a;
    }
    function ys(e, a) {
      return e = aa(22, e, null, a), e.lanes = 0, e;
    }
    function Vf(e, a, t) {
      return Zt(a, e.child, null, t), e = qi(
        a,
        a.pendingProps.children
      ), e.flags |= 2, a.memoizedState = null, e;
    }
    function Pd(e, a, t) {
      e.lanes |= a;
      var l = e.alternate;
      l !== null && (l.lanes |= a), Ci(e.return, a, t);
    }
    function Wf(e, a, t, l, o, u) {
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
    function tm(e, a, t) {
      var l = a.pendingProps, o = l.revealOrder, u = l.tail;
      l = l.children;
      var s = ce.current, f = (s & 2) !== 0;
      if (f ? (s = s & 1 | 2, a.flags |= 128) : s &= 1, $(ce, s), Te(e, a, l, t), l = G ? Go : 0, !f && e !== null && (e.flags & 128) !== 0)
        e: for (e = a.child; e !== null; ) {
          if (e.tag === 13)
            e.memoizedState !== null && Pd(e, t, a);
          else if (e.tag === 19)
            Pd(e, t, a);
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
          t = o, t === null ? (o = a.child, a.child = null) : (o = t.sibling, t.sibling = null), Wf(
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
          Wf(
            a,
            !0,
            t,
            null,
            u,
            l
          );
          break;
        case "together":
          Wf(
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
      if (e !== null && (a.dependencies = e.dependencies), Bt |= a.lanes, (t & a.childLanes) === 0)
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
        for (e = a.child, t = ja(e, e.pendingProps), a.child = t, t.return = a; e.sibling !== null; )
          e = e.sibling, t = t.sibling = ja(e, e.pendingProps), t.return = a;
        t.sibling = null;
      }
      return a.child;
    }
    function Hr(e, a) {
      return (e.lanes & a) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && cs(e)));
    }
    function Cg(e, a, t) {
      switch (a.tag) {
        case 3:
          us(a, a.stateNode.containerInfo), nt(a, Le, e.memoizedState.cache), Kt();
          break;
        case 27:
        case 5:
          ni(a);
          break;
        case 4:
          us(a, a.stateNode.containerInfo);
          break;
        case 10:
          nt(
            a,
            a.type,
            a.memoizedProps.value
          );
          break;
        case 31:
          if (a.memoizedState !== null)
            return a.flags |= 128, Ti(a), null;
          break;
        case 13:
          var l = a.memoizedState;
          if (l !== null)
            return l.dehydrated !== null ? (dt(a), a.flags |= 128, null) : (t & a.child.childLanes) !== 0 ? am(e, a, t) : (dt(a), e = at(
              e,
              a,
              t
            ), e !== null ? e.sibling : null);
          dt(a);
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
              return tm(
                e,
                a,
                t
              );
            a.flags |= 128;
          }
          if (o = a.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), $(ce, ce.current), l) break;
          return null;
        case 22:
          return a.lanes = 0, em(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          nt(a, Le, e.memoizedState.cache);
      }
      return at(e, a, t);
    }
    function lm(e, a, t) {
      if (e !== null)
        if (e.memoizedProps !== a.pendingProps)
          we = !0;
        else {
          if (!Hr(e, t) && (a.flags & 128) === 0)
            return we = !1, Cg(
              e,
              a,
              t
            );
          we = (e.flags & 131072) !== 0;
        }
      else
        we = !1, G && (a.flags & 1048576) !== 0 && sp(a, Go, a.index);
      switch (a.lanes = 0, a.tag) {
        case 16:
          e: {
            var l = a.pendingProps;
            if (e = Ft(a.elementType), a.type = e, typeof e == "function")
              pr(e) ? (l = Jt(e, l), a.tag = 1, a = Ud(
                null,
                a,
                e,
                l,
                t
              )) : (a.tag = 0, a = Hi(
                null,
                a,
                e,
                l,
                t
              ));
            else {
              if (e != null) {
                var o = e.$$typeof;
                if (o === $i) {
                  a.tag = 11, a = Od(
                    null,
                    a,
                    e,
                    l,
                    t
                  );
                  break e;
                } else if (o === er) {
                  a.tag = 14, a = Ed(
                    null,
                    a,
                    e,
                    l,
                    t
                  );
                  break e;
                }
              }
              throw a = ii(e) || e, Error(C(306, a, ""));
            }
          }
          return a;
        case 0:
          return Hi(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 1:
          return l = a.type, o = Jt(
            l,
            a.pendingProps
          ), Ud(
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
            o = u.element, ki(e, a), Bo(a, l, null, t);
            var s = a.memoizedState;
            if (l = s.cache, nt(a, Le, l), l !== u.cache && vi(
              a,
              [Le],
              t,
              !0
            ), Do(), l = s.element, u.isDehydrated)
              if (u = {
                element: l,
                isDehydrated: !1,
                cache: s.cache
              }, a.updateQueue.baseState = u, a.memoizedState = u, a.flags & 256) {
                a = Nd(
                  e,
                  a,
                  l,
                  t
                );
                break e;
              } else if (l !== o) {
                o = ga(
                  Error(C(424)),
                  a
                ), _o(o), a = Nd(
                  e,
                  a,
                  l,
                  t
                );
                break e;
              } else
                for (e = a.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, le = ya(e.firstChild), Be = a, G = !0, bt = null, La = !0, t = cp(
                  a,
                  null,
                  l,
                  t
                ), a.child = t; t; )
                  t.flags = t.flags & -3 | 4096, t = t.sibling;
            else {
              if (Kt(), l === o) {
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
          return Ju(e, a), e === null ? (t = ic(
            a.type,
            null,
            a.pendingProps,
            null
          )) ? a.memoizedState = t : G || (t = a.type, e = a.pendingProps, l = As(
            yt.current
          ).createElement(t), l[De] = a, l[Qe] = e, Oe(l, t, e), ve(l), a.stateNode = l) : a.memoizedState = ic(
            a.type,
            e.memoizedProps,
            a.pendingProps,
            e.memoizedState
          ), null;
        case 27:
          return ni(a), e === null && G && (l = a.stateNode = Ym(
            a.type,
            a.pendingProps,
            yt.current
          ), Be = a, La = !0, o = le, Ot(a.type) ? (Zi = o, le = ya(l.firstChild)) : le = o), Te(
            e,
            a,
            a.pendingProps.children,
            t
          ), Ju(e, a), e === null && (a.flags |= 4194304), a.child;
        case 5:
          return e === null && G && ((o = l = le) && (l = Qg(
            l,
            a.type,
            a.pendingProps,
            La
          ), l !== null ? (a.stateNode = l, Be = a, le = ya(l.firstChild), La = !1, o = !0) : o = !1), o || Tt(a)), ni(a), o = a.type, u = a.pendingProps, s = e !== null ? e.memoizedProps : null, l = u.children, Wi(o, u) ? l = null : s !== null && Wi(o, s) && (a.flags |= 32), a.memoizedState !== null && (o = Sr(
            e,
            a,
            mg,
            null,
            null,
            t
          ), jo._currentValue = o), Ju(e, a), Te(e, a, l, t), a.child;
        case 6:
          return e === null && G && ((e = t = le) && (t = Jg(
            t,
            a.pendingProps,
            La
          ), t !== null ? (a.stateNode = t, Be = a, le = null, e = !0) : e = !1), e || Tt(a)), null;
        case 13:
          return am(e, a, t);
        case 4:
          return us(
            a,
            a.stateNode.containerInfo
          ), l = a.pendingProps, e === null ? a.child = Zt(
            a,
            null,
            l,
            t
          ) : Te(e, a, l, t), a.child;
        case 11:
          return Od(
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
          return l = a.pendingProps, nt(a, a.type, l.value), Te(e, a, l.children, t), a.child;
        case 9:
          return o = a.type._context, l = a.pendingProps.children, jt(a), o = Re(o), l = l(o), a.flags |= 1, Te(e, a, l, t), a.child;
        case 14:
          return Ed(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 15:
          return $p(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 19:
          return tm(e, a, t);
        case 31:
          return Sg(e, a, t);
        case 22:
          return em(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          return jt(a), l = Re(Le), e === null ? (o = Lr(), o === null && (o = Q, u = gr(), o.pooledCache = u, u.refCount++, u !== null && (o.pooledCacheLanes |= t), o = u), a.memoizedState = { parent: l, cache: o }, yr(a), nt(a, Le, o)) : ((e.lanes & t) !== 0 && (ki(e, a), Bo(a, null, null, t), Do()), o = e.memoizedState, u = a.memoizedState, o.parent !== l ? (o = { parent: l, cache: l }, a.memoizedState = o, a.lanes === 0 && (a.memoizedState = a.updateQueue.baseState = o), nt(a, Le, l)) : (l = u.cache, nt(a, Le, l), l !== o.cache && vi(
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
      throw Error(C(156, a.tag));
    }
    function Pa(e) {
      e.flags |= 4;
    }
    function Yf(e, a, t, l, o) {
      if ((a = (e.mode & 32) !== 0) && (a = !1), a) {
        if (e.flags |= 16777216, (o & 335544128) === o)
          if (e.stateNode.complete) e.flags |= 8192;
          else if (Am()) e.flags |= 8192;
          else
            throw Wt = ps, wr;
      } else e.flags &= -16777217;
    }
    function Fd(e, a) {
      if (a.type !== "stylesheet" || (a.state.loading & 4) !== 0)
        e.flags &= -16777217;
      else if (e.flags |= 16777216, !Zm(a))
        if (Am()) e.flags |= 8192;
        else
          throw Wt = ps, wr;
    }
    function qu(e, a) {
      a !== null && (e.flags |= 4), e.flags & 16384 && (a = e.tag !== 22 ? Mc() : 536870912, e.lanes |= a, Gl |= a);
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
    function vg(e, a, t) {
      var l = a.pendingProps;
      switch (hr(a), a.tag) {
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
          return t = a.stateNode, l = null, e !== null && (l = e.memoizedState.cache), a.memoizedState.cache !== l && (a.flags |= 2048), Za(Le), ql(), t.pendingContext && (t.context = t.pendingContext, t.pendingContext = null), (e === null || e.child === null) && (pl(a) ? Pa(a) : e === null || e.memoizedState.isDehydrated && (a.flags & 256) === 0 || (a.flags |= 1024, Uf())), te(a), null;
        case 26:
          var o = a.type, u = a.memoizedState;
          return e === null ? (Pa(a), u !== null ? (te(a), Fd(a, u)) : (te(a), Yf(
            a,
            o,
            null,
            l,
            t
          ))) : u ? u !== e.memoizedState ? (Pa(a), te(a), Fd(a, u)) : (te(a), a.flags &= -16777217) : (e = e.memoizedProps, e !== l && Pa(a), te(a), Yf(
            a,
            o,
            e,
            l,
            t
          )), null;
        case 27:
          if (ss(a), t = yt.current, o = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && Pa(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(C(166));
              return te(a), null;
            }
            e = Oa.current, pl(a) ? gd(a, e) : (e = Ym(o, l, t), a.stateNode = e, Pa(a));
          }
          return te(a), null;
        case 5:
          if (ss(a), o = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && Pa(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(C(166));
              return te(a), null;
            }
            if (u = Oa.current, pl(a))
              gd(a, u);
            else {
              var s = As(
                yt.current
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
              l && Pa(a);
            }
          }
          return te(a), Yf(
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
              throw Error(C(166));
            if (e = yt.current, pl(a)) {
              if (e = a.stateNode, t = a.memoizedProps, l = null, o = Be, o !== null)
                switch (o.tag) {
                  case 27:
                  case 5:
                    l = o.memoizedProps;
                }
              e[De] = a, e = !!(e.nodeValue === t || l !== null && l.suppressHydrationWarning === !0 || _m(e.nodeValue, t)), e || Tt(a, !0);
            } else
              e = As(e).createTextNode(
                l
              ), e[De] = a, a.stateNode = e;
          }
          return te(a), null;
        case 31:
          if (t = a.memoizedState, e === null || e.memoizedState !== null) {
            if (l = pl(a), t !== null) {
              if (e === null) {
                if (!l) throw Error(C(318));
                if (e = a.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(C(557));
                e[De] = a;
              } else
                Kt(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              te(a), e = !1;
            } else
              t = Uf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = t), e = !0;
            if (!e)
              return a.flags & 256 ? (ea(a), a) : (ea(a), null);
            if ((a.flags & 128) !== 0)
              throw Error(C(558));
          }
          return te(a), null;
        case 13:
          if (l = a.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (o = pl(a), l !== null && l.dehydrated !== null) {
              if (e === null) {
                if (!o) throw Error(C(318));
                if (o = a.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(C(317));
                o[De] = a;
              } else
                Kt(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              te(a), o = !1;
            } else
              o = Uf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), o = !0;
            if (!o)
              return a.flags & 256 ? (ea(a), a) : (ea(a), null);
          }
          return ea(a), (a.flags & 128) !== 0 ? (a.lanes = t, a) : (t = l !== null, e = e !== null && e.memoizedState !== null, t && (l = a.child, o = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (o = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== o && (l.flags |= 2048)), t !== e && t && (a.child.flags |= 8192), qu(a, a.updateQueue), te(a), null);
        case 4:
          return ql(), e === null && Gr(a.stateNode.containerInfo), te(a), null;
        case 10:
          return Za(a.type), te(a), null;
        case 19:
          if (Ie(ce), l = a.memoizedState, l === null) return te(a), null;
          if (o = (a.flags & 128) !== 0, u = l.rendering, u === null)
            if (o) go(l, !1);
            else {
              if (de !== 0 || e !== null && (e.flags & 128) !== 0)
                for (e = a.child; e !== null; ) {
                  if (u = hs(e), u !== null) {
                    for (a.flags |= 128, go(l, !1), e = u.updateQueue, a.updateQueue = e, qu(a, e), a.subtreeFlags = 0, e = t, t = a.child; t !== null; )
                      op(t, e), t = t.sibling;
                    return $(
                      ce,
                      ce.current & 1 | 2
                    ), G && Xa(a, l.treeForkCount), a.child;
                  }
                  e = e.sibling;
                }
              l.tail !== null && la() > xs && (a.flags |= 128, o = !0, go(l, !1), a.lanes = 4194304);
            }
          else {
            if (!o)
              if (e = hs(u), e !== null) {
                if (a.flags |= 128, o = !0, e = e.updateQueue, a.updateQueue = e, qu(a, e), go(l, !0), l.tail === null && l.tailMode === "hidden" && !u.alternate && !G)
                  return te(a), null;
              } else
                2 * la() - l.renderingStartTime > xs && t !== 536870912 && (a.flags |= 128, o = !0, go(l, !1), a.lanes = 4194304);
            l.isBackwards ? (u.sibling = a.child, a.child = u) : (e = l.last, e !== null ? e.sibling = u : a.child = u, l.last = u);
          }
          return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = la(), e.sibling = null, t = ce.current, $(
            ce,
            o ? t & 1 | 2 : t & 1
          ), G && Xa(a, l.treeForkCount), e) : (te(a), null);
        case 22:
        case 23:
          return ea(a), br(), l = a.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (a.flags |= 8192) : l && (a.flags |= 8192), l ? (t & 536870912) !== 0 && (a.flags & 128) === 0 && (te(a), a.subtreeFlags & 6 && (a.flags |= 8192)) : te(a), t = a.updateQueue, t !== null && qu(a, t.retryQueue), t = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), l = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (l = a.memoizedState.cachePool.pool), l !== t && (a.flags |= 2048), e !== null && Ie(Vt), null;
        case 24:
          return t = null, e !== null && (t = e.memoizedState.cache), a.memoizedState.cache !== t && (a.flags |= 2048), Za(Le), te(a), null;
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(C(156, a.tag));
    }
    function Ig(e, a) {
      switch (hr(a), a.tag) {
        case 1:
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 3:
          return Za(Le), ql(), e = a.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (a.flags = e & -65537 | 128, a) : null;
        case 26:
        case 27:
        case 5:
          return ss(a), null;
        case 31:
          if (a.memoizedState !== null) {
            if (ea(a), a.alternate === null)
              throw Error(C(340));
            Kt();
          }
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 13:
          if (ea(a), e = a.memoizedState, e !== null && e.dehydrated !== null) {
            if (a.alternate === null)
              throw Error(C(340));
            Kt();
          }
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 19:
          return Ie(ce), null;
        case 4:
          return ql(), null;
        case 10:
          return Za(a.type), null;
        case 22:
        case 23:
          return ea(a), br(), e !== null && Ie(Vt), e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 24:
          return Za(Le), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function om(e, a) {
      switch (hr(a), a.tag) {
        case 3:
          Za(Le), ql();
          break;
        case 26:
        case 27:
        case 5:
          ss(a);
          break;
        case 4:
          ql();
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
          ea(a), br(), e !== null && Ie(Vt);
          break;
        case 24:
          Za(Le);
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
        K(a, a.return, f);
      }
    }
    function Dt(e, a, t) {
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
                var i = t, d = f;
                try {
                  d();
                } catch (L) {
                  K(
                    o,
                    i,
                    L
                  );
                }
              }
            }
            l = l.next;
          } while (l !== u);
        }
      } catch (L) {
        K(a, a.return, L);
      }
    }
    function um(e) {
      var a = e.updateQueue;
      if (a !== null) {
        var t = e.stateNode;
        try {
          mp(a, t);
        } catch (l) {
          K(e, e.return, l);
        }
      }
    }
    function sm(e, a, t) {
      t.props = Jt(
        e.type,
        e.memoizedProps
      ), t.state = e.memoizedState;
      try {
        t.componentWillUnmount();
      } catch (l) {
        K(e, a, l);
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
        K(e, a, o);
      }
    }
    function Ra(e, a) {
      var t = e.ref, l = e.refCleanup;
      if (t !== null)
        if (typeof l == "function")
          try {
            l();
          } catch (o) {
            K(e, a, o);
          } finally {
            e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
          }
        else if (typeof t == "function")
          try {
            t(null);
          } catch (o) {
            K(e, a, o);
          }
        else t.current = null;
    }
    function fm(e) {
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
        K(e, e.return, o);
      }
    }
    function Kf(e, a, t) {
      try {
        var l = e.stateNode;
        Vg(l, e.type, t, a), l[Qe] = a;
      } catch (o) {
        K(e, e.return, o);
      }
    }
    function im(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Ot(e.type) || e.tag === 4;
    }
    function jf(e) {
      e: for (; ; ) {
        for (; e.sibling === null; ) {
          if (e.return === null || im(e.return)) return null;
          e = e.return;
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
          if (e.tag === 27 && Ot(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
          e.child.return = e, e = e.child;
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function zi(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? (t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t).insertBefore(e, a) : (a = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.appendChild(e), t = t._reactRootContainer, t != null || a.onclick !== null || (a.onclick = Ya));
      else if (l !== 4 && (l === 27 && Ot(e.type) && (t = e.stateNode, a = null), e = e.child, e !== null))
        for (zi(e, a, t), e = e.sibling; e !== null; )
          zi(e, a, t), e = e.sibling;
    }
    function bs(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? t.insertBefore(e, a) : t.appendChild(e);
      else if (l !== 4 && (l === 27 && Ot(e.type) && (t = e.stateNode), e = e.child, e !== null))
        for (bs(e, a, t), e = e.sibling; e !== null; )
          bs(e, a, t), e = e.sibling;
    }
    function rm(e) {
      var a = e.stateNode, t = e.memoizedProps;
      try {
        for (var l = e.type, o = a.attributes; o.length; )
          a.removeAttributeNode(o[0]);
        Oe(a, l, t), a[De] = e, a[Qe] = t;
      } catch (u) {
        K(e, e.return, u);
      }
    }
    var Va = !1, ge = !1, Zf = !1, Gd = typeof WeakSet == "function" ? WeakSet : Set, Ce = null;
    function kg(e, a) {
      if (e = e.containerInfo, Xi = Bs, e = Zc(e), nr(e)) {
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
              var s = 0, f = -1, i = -1, d = 0, L = 0, g = e, c = null;
              a: for (; ; ) {
                for (var m; g !== t || o !== 0 && g.nodeType !== 3 || (f = s + o), g !== u || l !== 0 && g.nodeType !== 3 || (i = s + l), g.nodeType === 3 && (s += g.nodeValue.length), (m = g.firstChild) !== null; )
                  c = g, g = m;
                for (; ; ) {
                  if (g === e) break a;
                  if (c === t && ++d === o && (f = s), c === u && ++L === l && (i = s), (m = g.nextSibling) !== null) break;
                  g = c, c = g.parentNode;
                }
                g = m;
              }
              t = f === -1 || i === -1 ? null : { start: f, end: i };
            } else t = null;
          }
        t = t || { start: 0, end: 0 };
      } else t = null;
      for (Vi = { focusedElem: e, selectionRange: t }, Bs = !1, Ce = a; Ce !== null; )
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
                    var b = Jt(
                      t.type,
                      o
                    );
                    e = l.getSnapshotBeforeUpdate(
                      b,
                      u
                    ), l.__reactInternalSnapshotBeforeUpdate = e;
                  } catch (x) {
                    K(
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
                    Yi(e);
                  else if (t === 1)
                    switch (e.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        Yi(e);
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
              e.return = a.return, Ce = e;
              break;
            }
            Ce = a.return;
          }
    }
    function nm(e, a, t) {
      var l = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          Ga(e, t), l & 4 && su(5, t);
          break;
        case 1:
          if (Ga(e, t), l & 4)
            if (e = t.stateNode, a === null)
              try {
                e.componentDidMount();
              } catch (s) {
                K(t, t.return, s);
              }
            else {
              var o = Jt(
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
                K(
                  t,
                  t.return,
                  s
                );
              }
            }
          l & 64 && um(t), l & 512 && Oo(t, t.return);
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
              mp(e, a);
            } catch (s) {
              K(t, t.return, s);
            }
          }
          break;
        case 27:
          a === null && l & 4 && rm(t);
        case 26:
        case 5:
          Ga(e, t), a === null && l & 4 && fm(t), l & 512 && Oo(t, t.return);
          break;
        case 12:
          Ga(e, t);
          break;
        case 31:
          Ga(e, t), l & 4 && pm(e, t);
          break;
        case 13:
          Ga(e, t), l & 4 && mm(e, t), l & 64 && (e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null && (t = Hg.bind(
            null,
            t
          ), $g(e, t))));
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
    function dm(e) {
      var a = e.alternate;
      a !== null && (e.alternate = null, dm(a)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (a = e.stateNode, a !== null && or(a)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
    }
    var fe = null, Ke = !1;
    function Fa(e, a, t) {
      for (t = t.child; t !== null; )
        cm(e, a, t), t = t.sibling;
    }
    function cm(e, a, t) {
      if (oa && typeof oa.onCommitFiberUnmount == "function")
        try {
          oa.onCommitFiberUnmount($o, t);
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
          ), zo(t.stateNode), fe = l, Ke = o;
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
                K(
                  t,
                  a,
                  u
                );
              }
            else
              try {
                fe.removeChild(t.stateNode);
              } catch (u) {
                K(
                  t,
                  a,
                  u
                );
              }
          break;
        case 18:
          fe !== null && (Ke ? (e = fe, lc(
            e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
            t.stateNode
          ), Wl(e)) : lc(fe, t.stateNode));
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
          Dt(2, t, a), ge || Dt(4, t, a), Fa(
            e,
            a,
            t
          );
          break;
        case 1:
          ge || (Ra(t, a), l = t.stateNode, typeof l.componentWillUnmount == "function" && sm(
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
    function pm(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null))) {
        e = e.dehydrated;
        try {
          Wl(e);
        } catch (t) {
          K(a, a.return, t);
        }
      }
    }
    function mm(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
        try {
          Wl(e);
        } catch (t) {
          K(a, a.return, t);
        }
    }
    function Ag(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var a = e.stateNode;
          return a === null && (a = e.stateNode = new Gd()), a;
        case 22:
          return e = e.stateNode, a = e._retryCache, a === null && (a = e._retryCache = new Gd()), a;
        default:
          throw Error(C(435, e.tag));
      }
    }
    function zu(e, a) {
      var t = Ag(e);
      a.forEach(function(l) {
        if (!t.has(l)) {
          t.add(l);
          var o = qg.bind(null, e, l);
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
          if (fe === null) throw Error(C(160));
          cm(u, s, o), fe = null, Ke = !1, u = o.alternate, u !== null && (u.return = null), o.return = null;
        }
      if (a.subtreeFlags & 13886)
        for (a = a.child; a !== null; )
          hm(a, e), a = a.sibling;
    }
    var va = null;
    function hm(e, a) {
      var t = e.alternate, l = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          We(a, e), Ye(e), l & 4 && (Dt(3, e, e.return), su(3, e), Dt(5, e, e.return));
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
                        u = o.getElementsByTagName("title")[0], (!u || u[tu] || u[De] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = o.createElement(l), o.head.insertBefore(
                          u,
                          o.querySelector("head > title")
                        )), Oe(u, l, t), u[De] = e, ve(u), l = u;
                        break e;
                      case "link":
                        var s = nc(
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
                        if (s = nc(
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
                    u[De] = e, ve(u), l = u;
                  }
                  e.stateNode = l;
                } else
                  dc(
                    o,
                    e.type,
                    e.stateNode
                  );
              else
                e.stateNode = rc(
                  o,
                  l,
                  e.memoizedProps
                );
            else
              u !== l ? (u === null ? t.stateNode !== null && (t = t.stateNode, t.parentNode.removeChild(t)) : u.count--, l === null ? dc(
                o,
                e.type,
                e.stateNode
              ) : rc(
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
          We(a, e), Ye(e), l & 512 && (ge || t === null || Ra(t, t.return)), t !== null && l & 4 && Kf(
            e,
            e.memoizedProps,
            t.memoizedProps
          );
          break;
        case 5:
          if (We(a, e), Ye(e), l & 512 && (ge || t === null || Ra(t, t.return)), e.flags & 32) {
            o = e.stateNode;
            try {
              Ul(o, "");
            } catch (b) {
              K(e, e.return, b);
            }
          }
          l & 4 && e.stateNode != null && (o = e.memoizedProps, Kf(
            e,
            o,
            t !== null ? t.memoizedProps : o
          )), l & 1024 && (Zf = !0);
          break;
        case 6:
          if (We(a, e), Ye(e), l & 4) {
            if (e.stateNode === null)
              throw Error(C(162));
            l = e.memoizedProps, t = e.stateNode;
            try {
              t.nodeValue = l;
            } catch (b) {
              K(e, e.return, b);
            }
          }
          break;
        case 3:
          if (as = null, o = va, va = Ms(a.containerInfo), We(a, e), va = o, Ye(e), l & 4 && t !== null && t.memoizedState.isDehydrated)
            try {
              Wl(a.containerInfo);
            } catch (b) {
              K(e, e.return, b);
            }
          Zf && (Zf = !1, gm(e));
          break;
        case 4:
          l = va, va = Ms(
            e.stateNode.containerInfo
          ), We(a, e), Ye(e), va = l;
          break;
        case 12:
          We(a, e), Ye(e);
          break;
        case 31:
          We(a, e), Ye(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, zu(e, l)));
          break;
        case 13:
          We(a, e), Ye(e), e.child.flags & 8192 && e.memoizedState !== null != (t !== null && t.memoizedState !== null) && (Xs = la()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, zu(e, l)));
          break;
        case 22:
          o = e.memoizedState !== null;
          var i = t !== null && t.memoizedState !== null, d = Va, L = ge;
          if (Va = d || o, ge = L || i, We(a, e), ge = L, Va = d, Ye(e), l & 8192)
            e: for (a = e.stateNode, a._visibility = o ? a._visibility & -2 : a._visibility | 1, o && (t === null || i || Va || ge || Gt(e)), t = null, a = e; ; ) {
              if (a.tag === 5 || a.tag === 26) {
                if (t === null) {
                  i = t = a;
                  try {
                    if (u = i.stateNode, o)
                      s = u.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
                    else {
                      f = i.stateNode;
                      var g = i.memoizedProps.style, c = g != null && g.hasOwnProperty("display") ? g.display : null;
                      f.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
                    }
                  } catch (b) {
                    K(i, i.return, b);
                  }
                }
              } else if (a.tag === 6) {
                if (t === null) {
                  i = a;
                  try {
                    i.stateNode.nodeValue = o ? "" : i.memoizedProps;
                  } catch (b) {
                    K(i, i.return, b);
                  }
                }
              } else if (a.tag === 18) {
                if (t === null) {
                  i = a;
                  try {
                    var m = i.stateNode;
                    o ? oc(m, !0) : oc(i.stateNode, !1);
                  } catch (b) {
                    K(i, i.return, b);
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
          We(a, e), Ye(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, zu(e, l)));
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
            if (im(l)) {
              t = l;
              break;
            }
            l = l.return;
          }
          if (t == null) throw Error(C(160));
          switch (t.tag) {
            case 27:
              var o = t.stateNode, u = jf(e);
              bs(e, u, o);
              break;
            case 5:
              var s = t.stateNode;
              t.flags & 32 && (Ul(s, ""), t.flags &= -33);
              var f = jf(e);
              bs(e, f, s);
              break;
            case 3:
            case 4:
              var i = t.stateNode.containerInfo, d = jf(e);
              zi(
                e,
                d,
                i
              );
              break;
            default:
              throw Error(C(161));
          }
        } catch (L) {
          K(e, e.return, L);
        }
        e.flags &= -3;
      }
      a & 4096 && (e.flags &= -4097);
    }
    function gm(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var a = e;
          gm(a), a.tag === 5 && a.flags & 1024 && a.stateNode.reset(), e = e.sibling;
        }
    }
    function Ga(e, a) {
      if (a.subtreeFlags & 8772)
        for (a = a.child; a !== null; )
          nm(e, a.alternate, a), a = a.sibling;
    }
    function Gt(e) {
      for (e = e.child; e !== null; ) {
        var a = e;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            Dt(4, a, a.return), Gt(a);
            break;
          case 1:
            Ra(a, a.return);
            var t = a.stateNode;
            typeof t.componentWillUnmount == "function" && sm(
              a,
              a.return,
              t
            ), Gt(a);
            break;
          case 27:
            zo(a.stateNode);
          case 26:
          case 5:
            Ra(a, a.return), Gt(a);
            break;
          case 22:
            a.memoizedState === null && Gt(a);
            break;
          case 30:
            Gt(a);
            break;
          default:
            Gt(a);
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
            ), su(4, u);
            break;
          case 1:
            if (_a(
              o,
              u,
              t
            ), l = u, o = l.stateNode, typeof o.componentDidMount == "function")
              try {
                o.componentDidMount();
              } catch (d) {
                K(l, l.return, d);
              }
            if (l = u, o = l.updateQueue, o !== null) {
              var f = l.stateNode;
              try {
                var i = o.shared.hiddenCallbacks;
                if (i !== null)
                  for (o.shared.hiddenCallbacks = null, o = 0; o < i.length; o++)
                    pp(i[o], f);
              } catch (d) {
                K(l, l.return, d);
              }
            }
            t && s & 64 && um(u), Oo(u, u.return);
            break;
          case 27:
            rm(u);
          case 26:
          case 5:
            _a(
              o,
              u,
              t
            ), t && l === null && s & 4 && fm(u), Oo(u, u.return);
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
            ), t && s & 4 && pm(o, u);
            break;
          case 13:
            _a(
              o,
              u,
              t
            ), t && s & 4 && mm(o, u);
            break;
          case 22:
            u.memoizedState === null && _a(
              o,
              u,
              t
            ), Oo(u, u.return);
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
      e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), e = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (e = a.memoizedState.cachePool.pool), e !== t && (e != null && e.refCount++, t != null && ou(t));
    }
    function zr(e, a) {
      e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && ou(e));
    }
    function Ca(e, a, t, l) {
      if (a.subtreeFlags & 10256)
        for (a = a.child; a !== null; )
          Lm(
            e,
            a,
            t,
            l
          ), a = a.sibling;
    }
    function Lm(e, a, t, l) {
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
          ), o & 2048 && su(9, a);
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
          ), o & 2048 && (e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && ou(e)));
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
              K(a, a.return, i);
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
          ) : Eo(e, a) : u._visibility & 2 ? Ca(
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
          )), o & 2048 && qr(s, a);
          break;
        case 24:
          Ca(
            e,
            a,
            t,
            l
          ), o & 2048 && zr(a.alternate, a);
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
    function hl(e, a, t, l, o) {
      for (o = o && ((a.subtreeFlags & 10256) !== 0 || !1), a = a.child; a !== null; ) {
        var u = e, s = a, f = t, i = l, d = s.flags;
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
            var L = s.stateNode;
            s.memoizedState !== null ? L._visibility & 2 ? hl(
              u,
              s,
              f,
              i,
              o
            ) : Eo(
              u,
              s
            ) : (L._visibility |= 2, hl(
              u,
              s,
              f,
              i,
              o
            )), o && d & 2048 && qr(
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
            ), o && d & 2048 && zr(s.alternate, s);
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
              Eo(t, l), o & 2048 && qr(
                l.alternate,
                l
              );
              break;
            case 24:
              Eo(t, l), o & 2048 && zr(l.alternate, l);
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
          wm(
            e,
            a,
            t
          ), e = e.sibling;
    }
    function wm(e, a, t) {
      switch (e.tag) {
        case 26:
          ml(
            e,
            a,
            t
          ), e.flags & vo && e.memoizedState !== null && dL(
            t,
            va,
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
          var l = va;
          va = Ms(e.stateNode.containerInfo), ml(
            e,
            a,
            t
          ), va = l;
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
    function ym(e) {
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
            Ce = l, xm(
              l,
              e
            );
          }
        ym(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; )
          bm(e), e = e.sibling;
    }
    function bm(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Lo(e), e.flags & 2048 && Dt(9, e, e.return);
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
            Ce = l, xm(
              l,
              e
            );
          }
        ym(e);
      }
      for (e = e.child; e !== null; ) {
        switch (a = e, a.tag) {
          case 0:
          case 11:
          case 15:
            Dt(8, a, a.return), $u(a);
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
    function xm(e, a) {
      for (; Ce !== null; ) {
        var t = Ce;
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            Dt(8, t, a);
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
        if (l = t.child, l !== null) l.return = t, Ce = l;
        else
          e: for (t = e; Ce !== null; ) {
            l = Ce;
            var o = l.sibling, u = l.return;
            if (dm(l), l === t) {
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
    var Mg = {
      getCacheForType: function(e) {
        var a = Re(Le), t = a.data.get(e);
        return t === void 0 && (t = e(), a.data.set(e, t)), t;
      },
      cacheSignal: function() {
        return Re(Le).controller.signal;
      }
    }, Tg = typeof WeakMap == "function" ? WeakMap : Map, X = 0, Q = null, P = null, F = 0, Y = 0, $e = null, gt = !1, Ql = !1, Ur = !1, tt = 0, de = 0, Bt = 0, Yt = 0, Nr = 0, ta = 0, Gl = 0, Ho = null, je = null, Ui = !1, Xs = 0, Sm = 0, xs = 1 / 0, Ss = null, Ct = null, be = 0, vt = null, _l = null, Qa = 0, Ni = 0, Pi = null, Cm = null, qo = 0, Fi = null;
    function sa() {
      return (X & 2) !== 0 && F !== 0 ? F & -F : O.T !== null ? Fr() : Rc();
    }
    function vm() {
      if (ta === 0)
        if ((F & 536870912) === 0 || G) {
          var e = Au;
          Au <<= 1, (Au & 3932160) === 0 && (Au = 262144), ta = e;
        } else ta = 536870912;
      return e = ia.current, e !== null && (e.flags |= 32), ta;
    }
    function Ze(e, a, t) {
      (e === Q && (Y === 2 || Y === 9) || e.cancelPendingCommit !== null) && (Xl(e, 0), Lt(
        e,
        F,
        ta,
        !1
      )), au(e, t), ((X & 2) === 0 || e !== Q) && (e === Q && ((X & 2) === 0 && (Yt |= t), de === 4 && Lt(
        e,
        F,
        ta,
        !1
      )), Ha(e));
    }
    function Im(e, a, t) {
      if ((X & 6) !== 0) throw Error(C(327));
      var l = !t && (a & 127) === 0 && (a & e.expiredLanes) === 0 || eu(e, a), o = l ? Rg(e, a) : Qf(e, a, !0), u = l;
      do {
        if (o === 0) {
          Ql && !l && Lt(e, a, 0, !1);
          break;
        } else {
          if (t = e.current.alternate, u && !Dg(t)) {
            o = Qf(e, a, !1), u = !1;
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
                if (i && (Xl(f, s).flags |= 256), s = Qf(
                  f,
                  s,
                  !1
                ), s !== 2) {
                  if (Ur && !i) {
                    f.errorRecoveryDisabledLanes |= u, Yt |= u, o = 4;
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
            Xl(e, 0), Lt(e, a, 0, !0);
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
                Lt(
                  l,
                  a,
                  ta,
                  !gt
                );
                break e;
              case 2:
                je = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(C(329));
            }
            if ((a & 62914560) === a && (o = Xs + 300 - la(), 10 < o)) {
              if (Lt(
                l,
                a,
                ta,
                !gt
              ), Os(l, 0, !0) !== 0) break e;
              Qa = a, l.timeoutHandle = Vm(
                _d.bind(
                  null,
                  l,
                  t,
                  je,
                  Ss,
                  Ui,
                  a,
                  ta,
                  Yt,
                  Gl,
                  gt,
                  u,
                  "Throttled",
                  -0,
                  0
                ),
                o
              );
              break e;
            }
            _d(
              l,
              t,
              je,
              Ss,
              Ui,
              a,
              ta,
              Yt,
              Gl,
              gt,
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
    function _d(e, a, t, l, o, u, s, f, i, d, L, g, c, m) {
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
        }, wm(
          a,
          u,
          g
        );
        var b = (u & 62914560) === u ? Xs - la() : (u & 4194048) === u ? Sm - la() : 0;
        if (b = cL(
          g,
          b
        ), b !== null) {
          Qa = u, e.cancelPendingCommit = b(
            Vd.bind(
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
              L,
              g,
              null,
              c,
              m
            )
          ), Lt(e, u, s, !d);
          return;
        }
      }
      Vd(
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
    function Dg(e) {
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
    function Lt(e, a, t, l) {
      a &= ~Nr, a &= ~Yt, e.suspendedLanes |= a, e.pingedLanes &= ~a, l && (e.warmLanes |= a), l = e.expirationTimes;
      for (var o = a; 0 < o; ) {
        var u = 31 - ua(o), s = 1 << u;
        l[u] = -1, o &= ~s;
      }
      t !== 0 && Tc(e, t, a);
    }
    function Vs() {
      return (X & 6) === 0 ? (fu(0, !1), !1) : !0;
    }
    function Pr() {
      if (P !== null) {
        if (Y === 0)
          var e = P.return;
        else
          e = P, Ka = ll = null, Ir(e), Ol = null, Xo = 0, e = P;
        for (; e !== null; )
          om(e.alternate, e), e = e.return;
        P = null;
      }
    }
    function Xl(e, a) {
      var t = e.timeoutHandle;
      t !== -1 && (e.timeoutHandle = -1, Kg(t)), t = e.cancelPendingCommit, t !== null && (e.cancelPendingCommit = null, t()), Qa = 0, Pr(), Q = e, P = t = ja(e.current, null), F = a, Y = 0, $e = null, gt = !1, Ql = eu(e, a), Ur = !1, Gl = ta = Nr = Yt = Bt = de = 0, je = Ho = null, Ui = !1, (a & 8) !== 0 && (a |= a & 32);
      var l = e.entangledLanes;
      if (l !== 0)
        for (e = e.entanglements, l &= a; 0 < l; ) {
          var o = 31 - ua(l), u = 1 << o;
          a |= e[o], l &= ~u;
        }
      return tt = a, zs(), t;
    }
    function km(e, a) {
      z = null, O.H = Wo, a === Zl || a === Ns ? (a = xd(), Y = 3) : a === wr ? (a = xd(), Y = 4) : Y = a === Er ? 8 : a !== null && typeof a == "object" && typeof a.then == "function" ? 6 : 1, $e = a, P === null && (de = 1, ws(
        e,
        ga(a, e.current)
      ));
    }
    function Am() {
      var e = ia.current;
      return e === null ? !0 : (F & 4194048) === F ? wa === null : (F & 62914560) === F || (F & 536870912) !== 0 ? e === wa : !1;
    }
    function Mm() {
      var e = O.H;
      return O.H = Wo, e === null ? Wo : e;
    }
    function Tm() {
      var e = O.A;
      return O.A = Mg, e;
    }
    function Cs() {
      de = 4, gt || (F & 4194048) !== F && ia.current !== null || (Ql = !0), (Bt & 134217727) === 0 && (Yt & 134217727) === 0 || Q === null || Lt(
        Q,
        F,
        ta,
        !1
      );
    }
    function Qf(e, a, t) {
      var l = X;
      X |= 2;
      var o = Mm(), u = Tm();
      (Q !== e || F !== a) && (Ss = null, Xl(e, a)), a = !1;
      var s = de;
      e: do
        try {
          if (Y !== 0 && P !== null) {
            var f = P, i = $e;
            switch (Y) {
              case 8:
                Pr(), s = 6;
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                ia.current === null && (a = !0);
                var d = Y;
                if (Y = 0, $e = null, Ml(e, f, i, d), t && Ql) {
                  s = 0;
                  break e;
                }
                break;
              default:
                d = Y, Y = 0, $e = null, Ml(e, f, i, d);
            }
          }
          Bg(), s = de;
          break;
        } catch (L) {
          km(e, L);
        }
      while (!0);
      return a && e.shellSuspendCounter++, Ka = ll = null, X = l, O.H = o, O.A = u, P === null && (Q = null, F = 0, zs()), s;
    }
    function Bg() {
      for (; P !== null; ) Dm(P);
    }
    function Rg(e, a) {
      var t = X;
      X |= 2;
      var l = Mm(), o = Tm();
      Q !== e || F !== a ? (Ss = null, xs = la() + 500, Xl(e, a)) : Ql = eu(
        e,
        a
      );
      e: do
        try {
          if (Y !== 0 && P !== null) {
            a = P;
            var u = $e;
            a: switch (Y) {
              case 1:
                Y = 0, $e = null, Ml(e, a, u, 1);
                break;
              case 2:
              case 9:
                if (bd(u)) {
                  Y = 0, $e = null, Xd(a);
                  break;
                }
                a = function() {
                  Y !== 2 && Y !== 9 || Q !== e || (Y = 7), Ha(e);
                }, u.then(a, a);
                break e;
              case 3:
                Y = 7;
                break e;
              case 4:
                Y = 5;
                break e;
              case 7:
                bd(u) ? (Y = 0, $e = null, Xd(a)) : (Y = 0, $e = null, Ml(e, a, u, 7));
                break;
              case 5:
                var s = null;
                switch (P.tag) {
                  case 26:
                    s = P.memoizedState;
                  case 5:
                  case 27:
                    var f = P;
                    if (s ? Zm(s) : f.stateNode.complete) {
                      Y = 0, $e = null;
                      var i = f.sibling;
                      if (i !== null) P = i;
                      else {
                        var d = f.return;
                        d !== null ? (P = d, Ws(d)) : P = null;
                      }
                      break a;
                    }
                }
                Y = 0, $e = null, Ml(e, a, u, 5);
                break;
              case 6:
                Y = 0, $e = null, Ml(e, a, u, 6);
                break;
              case 8:
                Pr(), de = 6;
                break e;
              default:
                throw Error(C(462));
            }
          }
          Og();
          break;
        } catch (L) {
          km(e, L);
        }
      while (!0);
      return Ka = ll = null, O.H = l, O.A = o, X = t, P !== null ? 0 : (Q = null, F = 0, zs(), de);
    }
    function Og() {
      for (; P !== null && !t0(); )
        Dm(P);
    }
    function Dm(e) {
      var a = lm(e.alternate, e, tt);
      e.memoizedProps = e.pendingProps, a === null ? Ws(e) : P = a;
    }
    function Xd(e) {
      var a = e, t = a.alternate;
      switch (a.tag) {
        case 15:
        case 0:
          a = zd(
            t,
            a,
            a.pendingProps,
            a.type,
            void 0,
            F
          );
          break;
        case 11:
          a = zd(
            t,
            a,
            a.pendingProps,
            a.type.render,
            a.ref,
            F
          );
          break;
        case 5:
          Ir(a);
        default:
          om(t, a), a = P = op(a, tt), a = lm(t, a, tt);
      }
      e.memoizedProps = e.pendingProps, a === null ? Ws(e) : P = a;
    }
    function Ml(e, a, t, l) {
      Ka = ll = null, Ir(a), Ol = null, Xo = 0;
      var o = a.return;
      try {
        if (xg(
          e,
          o,
          a,
          t,
          F
        )) {
          de = 1, ws(
            e,
            ga(t, e.current)
          ), P = null;
          return;
        }
      } catch (u) {
        if (o !== null) throw P = o, u;
        de = 1, ws(
          e,
          ga(t, e.current)
        ), P = null;
        return;
      }
      a.flags & 32768 ? (G || l === 1 ? e = !0 : Ql || (F & 536870912) !== 0 ? e = !1 : (gt = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = ia.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Bm(a, e)) : Ws(a);
    }
    function Ws(e) {
      var a = e;
      do {
        if ((a.flags & 32768) !== 0) {
          Bm(
            a,
            gt
          );
          return;
        }
        e = a.return;
        var t = vg(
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
    function Bm(e, a) {
      do {
        var t = Ig(e.alternate, e);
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
    function Vd(e, a, t, l, o, u, s, f, i) {
      e.cancelPendingCommit = null;
      do
        Ys();
      while (be !== 0);
      if ((X & 6) !== 0) throw Error(C(327));
      if (a !== null) {
        if (a === e.current) throw Error(C(177));
        if (u = a.lanes | a.childLanes, u |= dr, c0(
          e,
          t,
          u,
          s,
          f,
          i
        ), e === Q && (P = Q = null, F = 0), _l = a, vt = e, Qa = t, Ni = u, Pi = o, Cm = l, (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, zg(fs, function() {
          return qm(), null;
        })) : (e.callbackNode = null, e.callbackPriority = 0), l = (a.flags & 13878) !== 0, (a.subtreeFlags & 13878) !== 0 || l) {
          l = O.T, O.T = null, o = V.p, V.p = 2, s = X, X |= 4;
          try {
            kg(e, a, t);
          } finally {
            X = s, V.p = o, O.T = l;
          }
        }
        be = 1, Rm(), Om(), Em();
      }
    }
    function Rm() {
      if (be === 1) {
        be = 0;
        var e = vt, a = _l, t = (a.flags & 13878) !== 0;
        if ((a.subtreeFlags & 13878) !== 0 || t) {
          t = O.T, O.T = null;
          var l = V.p;
          V.p = 2;
          var o = X;
          X |= 4;
          try {
            hm(a, e);
            var u = Vi, s = Zc(e.containerInfo), f = u.focusedElem, i = u.selectionRange;
            if (s !== f && f && f.ownerDocument && jc(
              f.ownerDocument.documentElement,
              f
            )) {
              if (i !== null && nr(f)) {
                var d = i.start, L = i.end;
                if (L === void 0 && (L = d), "selectionStart" in f)
                  f.selectionStart = d, f.selectionEnd = Math.min(
                    L,
                    f.value.length
                  );
                else {
                  var g = f.ownerDocument || document, c = g && g.defaultView || window;
                  if (c.getSelection) {
                    var m = c.getSelection(), b = f.textContent.length, x = Math.min(i.start, b), A = i.end === void 0 ? x : Math.min(i.end, b);
                    !m.extend && x > A && (s = A, A = x, x = s);
                    var p = pd(
                      f,
                      x
                    ), r = pd(
                      f,
                      A
                    );
                    if (p && r && (m.rangeCount !== 1 || m.anchorNode !== p.node || m.anchorOffset !== p.offset || m.focusNode !== r.node || m.focusOffset !== r.offset)) {
                      var h = g.createRange();
                      h.setStart(p.node, p.offset), m.removeAllRanges(), x > A ? (m.addRange(h), m.extend(r.node, r.offset)) : (h.setEnd(r.node, r.offset), m.addRange(h));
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
                var w = g[f];
                w.element.scrollLeft = w.left, w.element.scrollTop = w.top;
              }
            }
            Bs = !!Xi, Vi = Xi = null;
          } finally {
            X = o, V.p = l, O.T = t;
          }
        }
        e.current = a, be = 2;
      }
    }
    function Om() {
      if (be === 2) {
        be = 0;
        var e = vt, a = _l, t = (a.flags & 8772) !== 0;
        if ((a.subtreeFlags & 8772) !== 0 || t) {
          t = O.T, O.T = null;
          var l = V.p;
          V.p = 2;
          var o = X;
          X |= 4;
          try {
            nm(e, a.alternate, a);
          } finally {
            X = o, V.p = l, O.T = t;
          }
        }
        be = 3;
      }
    }
    function Em() {
      if (be === 4 || be === 3) {
        be = 0, l0();
        var e = vt, a = _l, t = Qa, l = Cm;
        (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? be = 5 : (be = 0, _l = vt = null, Hm(e, e.pendingLanes));
        var o = e.pendingLanes;
        if (o === 0 && (Ct = null), lr(t), a = a.stateNode, oa && typeof oa.onCommitFiberRoot == "function")
          try {
            oa.onCommitFiberRoot(
              $o,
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
        (Qa & 3) !== 0 && Ys(), Ha(e), o = e.pendingLanes, (t & 261930) !== 0 && (o & 42) !== 0 ? e === Fi ? qo++ : (qo = 0, Fi = e) : qo = 0, fu(0, !1);
      }
    }
    function Hm(e, a) {
      (e.pooledCacheLanes &= a) === 0 && (a = e.pooledCache, a != null && (e.pooledCache = null, ou(a)));
    }
    function Ys() {
      return Rm(), Om(), Em(), qm();
    }
    function qm() {
      if (be !== 5) return !1;
      var e = vt, a = Ni;
      Ni = 0;
      var t = lr(Qa), l = O.T, o = V.p;
      try {
        V.p = 32 > t ? 32 : t, O.T = null, t = Pi, Pi = null;
        var u = vt, s = Qa;
        if (be = 0, _l = vt = null, Qa = 0, (X & 6) !== 0) throw Error(C(331));
        var f = X;
        if (X |= 4, bm(u.current), Lm(
          u,
          u.current,
          s,
          t
        ), X = f, fu(0, !1), oa && typeof oa.onPostCommitFiberRoot == "function")
          try {
            oa.onPostCommitFiberRoot($o, u);
          } catch {
          }
        return !0;
      } finally {
        V.p = o, O.T = l, Hm(e, a);
      }
    }
    function Wd(e, a, t) {
      a = ga(t, a), a = Ei(e.stateNode, a, 2), e = St(e, a, 2), e !== null && (au(e, 2), Ha(e));
    }
    function K(e, a, t) {
      if (e.tag === 3)
        Wd(e, e, t);
      else
        for (; a !== null; ) {
          if (a.tag === 3) {
            Wd(
              a,
              e,
              t
            );
            break;
          } else if (a.tag === 1) {
            var l = a.stateNode;
            if (typeof a.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Ct === null || !Ct.has(l))) {
              e = ga(t, e), t = Qp(2), l = St(a, t, 2), l !== null && (Jp(
                t,
                l,
                a,
                e
              ), au(l, 2), Ha(l));
              break;
            }
          }
          a = a.return;
        }
    }
    function Jf(e, a, t) {
      var l = e.pingCache;
      if (l === null) {
        l = e.pingCache = new Tg();
        var o = /* @__PURE__ */ new Set();
        l.set(a, o);
      } else
        o = l.get(a), o === void 0 && (o = /* @__PURE__ */ new Set(), l.set(a, o));
      o.has(t) || (Ur = !0, o.add(t), e = Eg.bind(null, e, a, t), a.then(e, e));
    }
    function Eg(e, a, t) {
      var l = e.pingCache;
      l !== null && l.delete(a), e.pingedLanes |= e.suspendedLanes & t, e.warmLanes &= ~t, Q === e && (F & t) === t && (de === 4 || de === 3 && (F & 62914560) === F && 300 > la() - Xs ? (X & 2) === 0 && Xl(e, 0) : Nr |= t, Gl === F && (Gl = 0)), Ha(e);
    }
    function zm(e, a) {
      a === 0 && (a = Mc()), e = tl(e, a), e !== null && (au(e, a), Ha(e));
    }
    function Hg(e) {
      var a = e.memoizedState, t = 0;
      a !== null && (t = a.retryLane), zm(e, t);
    }
    function qg(e, a) {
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
      l !== null && l.delete(a), zm(e, t);
    }
    function zg(e, a) {
      return ar(e, a);
    }
    var vs = null, gl = null, Gi = !1, Is = !1, $f = !1, wt = 0;
    function Ha(e) {
      e !== gl && e.next === null && (gl === null ? vs = gl = e : gl = gl.next = e), Is = !0, Gi || (Gi = !0, Ng());
    }
    function fu(e, a) {
      if (!$f && Is) {
        $f = !0;
        do
          for (var t = !1, l = vs; l !== null; ) {
            if (!a)
              if (e !== 0) {
                var o = l.pendingLanes;
                if (o === 0) var u = 0;
                else {
                  var s = l.suspendedLanes, f = l.pingedLanes;
                  u = (1 << 31 - ua(42 | e) + 1) - 1, u &= o & ~(s & ~f), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
                }
                u !== 0 && (t = !0, Yd(l, u));
              } else
                u = F, u = Os(
                  l,
                  l === Q ? u : 0,
                  l.cancelPendingCommit !== null || l.timeoutHandle !== -1
                ), (u & 3) === 0 || eu(l, u) || (t = !0, Yd(l, u));
            l = l.next;
          }
        while (t);
        $f = !1;
      }
    }
    function Ug() {
      Um();
    }
    function Um() {
      Is = Gi = !1;
      var e = 0;
      wt !== 0 && Yg() && (e = wt);
      for (var a = la(), t = null, l = vs; l !== null; ) {
        var o = l.next, u = Nm(l, a);
        u === 0 ? (l.next = null, t === null ? vs = o : t.next = o, o === null && (gl = t)) : (t = l, (e !== 0 || (u & 3) !== 0) && (Is = !0)), l = o;
      }
      be !== 0 && be !== 5 || fu(e, !1), wt !== 0 && (wt = 0);
    }
    function Nm(e, a) {
      for (var t = e.suspendedLanes, l = e.pingedLanes, o = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
        var s = 31 - ua(u), f = 1 << s, i = o[s];
        i === -1 ? ((f & t) === 0 || (f & l) !== 0) && (o[s] = d0(f, a)) : i <= a && (e.expiredLanes |= f), u &= ~f;
      }
      if (a = Q, t = F, t = Os(
        e,
        e === a ? t : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l = e.callbackNode, t === 0 || e === a && (Y === 2 || Y === 9) || e.cancelPendingCommit !== null)
        return l !== null && l !== null && Mf(l), e.callbackNode = null, e.callbackPriority = 0;
      if ((t & 3) === 0 || eu(e, t)) {
        if (a = t & -t, a === e.callbackPriority) return a;
        switch (l !== null && Mf(l), lr(t)) {
          case 2:
          case 8:
            t = kc;
            break;
          case 32:
            t = fs;
            break;
          case 268435456:
            t = Ac;
            break;
          default:
            t = fs;
        }
        return l = Pm.bind(null, e), t = ar(t, l), e.callbackPriority = a, e.callbackNode = t, a;
      }
      return l !== null && l !== null && Mf(l), e.callbackPriority = 2, e.callbackNode = null, 2;
    }
    function Pm(e, a) {
      if (be !== 0 && be !== 5)
        return e.callbackNode = null, e.callbackPriority = 0, null;
      var t = e.callbackNode;
      if (Ys() && e.callbackNode !== t)
        return null;
      var l = F;
      return l = Os(
        e,
        e === Q ? l : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l === 0 ? null : (Im(e, l, a), Nm(e, la()), e.callbackNode != null && e.callbackNode === t ? Pm.bind(null, e) : null);
    }
    function Yd(e, a) {
      if (Ys()) return null;
      Im(e, a, !0);
    }
    function Ng() {
      jg(function() {
        (X & 6) !== 0 ? ar(
          Ic,
          Ug
        ) : Um();
      });
    }
    function Fr() {
      if (wt === 0) {
        var e = Nl;
        e === 0 && (e = ku, ku <<= 1, (ku & 261888) === 0 && (ku = 256)), wt = e;
      }
      return wt;
    }
    function Kd(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Xu("" + e);
    }
    function jd(e, a) {
      var t = a.ownerDocument.createElement("input");
      return t.name = a.name, t.value = a.value, e.id && t.setAttribute("form", e.id), a.parentNode.insertBefore(t, a), e = new FormData(e), t.parentNode.removeChild(t), e;
    }
    function Pg(e, a, t, l, o) {
      if (a === "submit" && t && t.stateNode === o) {
        var u = Kd(
          (o[Qe] || null).action
        ), s = l.submitter;
        s && (a = (a = s[Qe] || null) ? Kd(a.formAction) : s.getAttribute("formAction"), a !== null && (u = a, s = null));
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
                  if (wt !== 0) {
                    var i = s ? jd(o, s) : new FormData(o);
                    Ri(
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
                  typeof u == "function" && (f.preventDefault(), i = s ? jd(o, s) : new FormData(o), Ri(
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
    for (Uu = 0; Uu < bi.length; Uu++)
      Nu = bi[Uu], Zd = Nu.toLowerCase(), Qd = Nu[0].toUpperCase() + Nu.slice(1), Ia(
        Zd,
        "on" + Qd
      );
    var Nu, Zd, Qd, Uu;
    Ia(Jc, "onAnimationEnd");
    Ia($c, "onAnimationIteration");
    Ia(ep, "onAnimationStart");
    Ia("dblclick", "onDoubleClick");
    Ia("focusin", "onFocus");
    Ia("focusout", "onBlur");
    Ia(og, "onTransitionRun");
    Ia(ug, "onTransitionStart");
    Ia(sg, "onTransitionCancel");
    Ia(ap, "onTransitionEnd");
    zl("onMouseEnter", ["mouseout", "mouseover"]);
    zl("onMouseLeave", ["mouseout", "mouseover"]);
    zl("onPointerEnter", ["pointerout", "pointerover"]);
    zl("onPointerLeave", ["pointerout", "pointerover"]);
    $t(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(" ")
    );
    $t(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    );
    $t("onBeforeInput", [
      "compositionend",
      "keypress",
      "textInput",
      "paste"
    ]);
    $t(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    );
    $t(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    );
    $t(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
    var Yo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ), Fg = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Yo)
    );
    function Fm(e, a) {
      a = (a & 4) !== 0;
      for (var t = 0; t < e.length; t++) {
        var l = e[t], o = l.event;
        l = l.listeners;
        e: {
          var u = void 0;
          if (a)
            for (var s = l.length - 1; 0 <= s; s--) {
              var f = l[s], i = f.instance, d = f.currentTarget;
              if (f = f.listener, i !== u && o.isPropagationStopped())
                break e;
              u = f, o.currentTarget = d;
              try {
                u(o);
              } catch (L) {
                rs(L);
              }
              o.currentTarget = null, u = i;
            }
          else
            for (s = 0; s < l.length; s++) {
              if (f = l[s], i = f.instance, d = f.currentTarget, f = f.listener, i !== u && o.isPropagationStopped())
                break e;
              u = f, o.currentTarget = d;
              try {
                u(o);
              } catch (L) {
                rs(L);
              }
              o.currentTarget = null, u = i;
            }
        }
      }
    }
    function N(e, a) {
      var t = a[ci];
      t === void 0 && (t = a[ci] = /* @__PURE__ */ new Set());
      var l = e + "__bubble";
      t.has(l) || (Gm(a, e, 2, !1), t.add(l));
    }
    function ei(e, a, t) {
      var l = 0;
      a && (l |= 4), Gm(
        t,
        e,
        l,
        a
      );
    }
    var Pu = "_reactListening" + Math.random().toString(36).slice(2);
    function Gr(e) {
      if (!e[Pu]) {
        e[Pu] = !0, Oc.forEach(function(t) {
          t !== "selectionchange" && (Fg.has(t) || ei(t, !1, e), ei(t, !0, e));
        });
        var a = e.nodeType === 9 ? e : e.ownerDocument;
        a === null || a[Pu] || (a[Pu] = !0, ei("selectionchange", !1, a));
      }
    }
    function Gm(e, a, t, l) {
      switch (ah(a)) {
        case 2:
          var o = hL;
          break;
        case 8:
          o = gL;
          break;
        default:
          o = Wr;
      }
      t = o.bind(
        null,
        a,
        t,
        e
      ), o = void 0, !Li || a !== "touchstart" && a !== "touchmove" && a !== "wheel" || (o = !0), l ? o !== void 0 ? e.addEventListener(a, t, {
        capture: !0,
        passive: o
      }) : e.addEventListener(a, t, !0) : o !== void 0 ? e.addEventListener(a, t, {
        passive: o
      }) : e.addEventListener(a, t, !1);
    }
    function ai(e, a, t, l, o) {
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
              if (s = yl(f), s === null) return;
              if (i = s.tag, i === 5 || i === 6 || i === 26 || i === 27) {
                l = u = s;
                continue e;
              }
              f = f.parentNode;
            }
          }
          l = l.return;
        }
      Fc(function() {
        var d = u, L = sr(t), g = [];
        e: {
          var c = tp.get(e);
          if (c !== void 0) {
            var m = Es, b = e;
            switch (e) {
              case "keypress":
                if (Wu(t) === 0) break e;
              case "keydown":
              case "keyup":
                m = q0;
                break;
              case "focusin":
                b = "focus", m = Of;
                break;
              case "focusout":
                b = "blur", m = Of;
                break;
              case "beforeblur":
              case "afterblur":
                m = Of;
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
                m = od;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                m = v0;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                m = N0;
                break;
              case Jc:
              case $c:
              case ep:
                m = A0;
                break;
              case ap:
                m = F0;
                break;
              case "scroll":
              case "scrollend":
                m = S0;
                break;
              case "wheel":
                m = _0;
                break;
              case "copy":
              case "cut":
              case "paste":
                m = T0;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                m = sd;
                break;
              case "toggle":
              case "beforetoggle":
                m = V0;
            }
            var x = (a & 4) !== 0, A = !x && (e === "scroll" || e === "scrollend"), p = x ? c !== null ? c + "Capture" : null : c;
            x = [];
            for (var r = d, h; r !== null; ) {
              var w = r;
              if (h = w.stateNode, w = w.tag, w !== 5 && w !== 26 && w !== 27 || h === null || p === null || (w = No(r, p), w != null && x.push(
                Ko(r, w, h)
              )), A) break;
              r = r.return;
            }
            0 < x.length && (c = new m(
              c,
              b,
              null,
              t,
              L
            ), g.push({ event: c, listeners: x }));
          }
        }
        if ((a & 7) === 0) {
          e: {
            if (c = e === "mouseover" || e === "pointerover", m = e === "mouseout" || e === "pointerout", c && t !== gi && (b = t.relatedTarget || t.fromElement) && (yl(b) || b[Yl]))
              break e;
            if ((m || c) && (c = L.window === L ? L : (c = L.ownerDocument) ? c.defaultView || c.parentWindow : window, m ? (b = t.relatedTarget || t.toElement, m = d, b = b ? yl(b) : null, b !== null && (A = Jo(b), x = b.tag, b !== A || x !== 5 && x !== 27 && x !== 6) && (b = null)) : (m = null, b = d), m !== b)) {
              if (x = od, w = "onMouseLeave", p = "onMouseEnter", r = "mouse", (e === "pointerout" || e === "pointerover") && (x = sd, w = "onPointerLeave", p = "onPointerEnter", r = "pointer"), A = m == null ? c : So(m), h = b == null ? c : So(b), c = new x(
                w,
                r + "leave",
                m,
                t,
                L
              ), c.target = A, c.relatedTarget = h, w = null, yl(L) === d && (x = new x(
                p,
                r + "enter",
                b,
                t,
                L
              ), x.target = h, x.relatedTarget = A, w = x), A = w, m && b)
                a: {
                  for (x = Gg, p = m, r = b, h = 0, w = p; w; w = x(w))
                    h++;
                  w = 0;
                  for (var M = r; M; M = x(M))
                    w++;
                  for (; 0 < h - w; )
                    p = x(p), h--;
                  for (; 0 < w - h; )
                    r = x(r), w--;
                  for (; h--; ) {
                    if (p === r || r !== null && p === r.alternate) {
                      x = p;
                      break a;
                    }
                    p = x(p), r = x(r);
                  }
                  x = null;
                }
              else x = null;
              m !== null && Jd(
                g,
                c,
                m,
                x,
                !1
              ), b !== null && A !== null && Jd(
                g,
                A,
                b,
                x,
                !0
              );
            }
          }
          e: {
            if (c = d ? So(d) : window, m = c.nodeName && c.nodeName.toLowerCase(), m === "select" || m === "input" && c.type === "file")
              var B = nd;
            else if (rd(c))
              if (Yc)
                B = ag;
              else {
                B = $0;
                var I = J0;
              }
            else
              m = c.nodeName, !m || m.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? d && ur(d.elementType) && (B = nd) : B = eg;
            if (B && (B = B(e, d))) {
              Wc(
                g,
                B,
                t,
                L
              );
              break e;
            }
            I && I(e, c, d), e === "focusout" && d && c.type === "number" && d.memoizedProps.value != null && hi(c, "number", c.value);
          }
          switch (I = d ? So(d) : window, e) {
            case "focusin":
              (rd(I) || I.contentEditable === "true") && (Sl = I, wi = d, Ao = null);
              break;
            case "focusout":
              Ao = wi = Sl = null;
              break;
            case "mousedown":
              yi = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              yi = !1, md(g, t, L);
              break;
            case "selectionchange":
              if (lg) break;
            case "keydown":
            case "keyup":
              md(g, t, L);
          }
          var D;
          if (rr)
            e: {
              switch (e) {
                case "compositionstart":
                  var v = "onCompositionStart";
                  break e;
                case "compositionend":
                  v = "onCompositionEnd";
                  break e;
                case "compositionupdate":
                  v = "onCompositionUpdate";
                  break e;
              }
              v = void 0;
            }
          else
            xl ? Xc(e, t) && (v = "onCompositionEnd") : e === "keydown" && t.keyCode === 229 && (v = "onCompositionStart");
          v && (_c && t.locale !== "ko" && (xl || v !== "onCompositionStart" ? v === "onCompositionEnd" && xl && (D = Gc()) : (ht = L, fr = "value" in ht ? ht.value : ht.textContent, xl = !0)), I = ks(d, v), 0 < I.length && (v = new ud(
            v,
            e,
            null,
            t,
            L
          ), g.push({ event: v, listeners: I }), D ? v.data = D : (D = Vc(t), D !== null && (v.data = D)))), (D = Y0 ? K0(e, t) : j0(e, t)) && (v = ks(d, "onBeforeInput"), 0 < v.length && (I = new ud(
            "onBeforeInput",
            "beforeinput",
            null,
            t,
            L
          ), g.push({
            event: I,
            listeners: v
          }), I.data = D)), Pg(
            g,
            e,
            d,
            t,
            L
          );
        }
        Fm(g, a);
      });
    }
    function Ko(e, a, t) {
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
          Ko(e, o, u)
        ), o = No(e, a), o != null && l.push(
          Ko(e, o, u)
        )), e.tag === 3) return l;
        e = e.return;
      }
      return [];
    }
    function Gg(e) {
      if (e === null) return null;
      do
        e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function Jd(e, a, t, l, o) {
      for (var u = a._reactName, s = []; t !== null && t !== l; ) {
        var f = t, i = f.alternate, d = f.stateNode;
        if (f = f.tag, i !== null && i === l) break;
        f !== 5 && f !== 26 && f !== 27 || d === null || (i = d, o ? (d = No(t, u), d != null && s.unshift(
          Ko(t, d, i)
        )) : o || (d = No(t, u), d != null && s.push(
          Ko(t, d, i)
        ))), t = t.return;
      }
      s.length !== 0 && e.push({ event: a, listeners: s });
    }
    var _g = /\r\n?/g, Xg = /\u0000|\uFFFD/g;
    function $d(e) {
      return (typeof e == "string" ? e : "" + e).replace(_g, `
`).replace(Xg, "");
    }
    function _m(e, a) {
      return a = $d(a), $d(e) === a;
    }
    function j(e, a, t, l, o, u) {
      switch (t) {
        case "children":
          typeof l == "string" ? a === "body" || a === "textarea" && l === "" || Ul(e, l) : (typeof l == "number" || typeof l == "bigint") && a !== "body" && Ul(e, "" + l);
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
          Pc(e, l, u);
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
          l = Xu("" + l), e.setAttribute(t, l);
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
          N("beforetoggle", e), N("toggle", e), _u(e, "popover", l);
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
          _u(e, "is", l);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (t = b0.get(t) || t, _u(e, t, l));
      }
    }
    function _i(e, a, t, l, o, u) {
      switch (t) {
        case "style":
          Pc(e, l, u);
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
          typeof l == "string" ? Ul(e, l) : (typeof l == "number" || typeof l == "bigint") && Ul(e, "" + l);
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
          if (!Ec.hasOwnProperty(t))
            e: {
              if (t[0] === "o" && t[1] === "n" && (o = t.endsWith("Capture"), a = t.slice(2, o ? t.length - 7 : void 0), u = e[Qe] || null, u = u != null ? u[t] : null, typeof u == "function" && e.removeEventListener(a, u, o), typeof l == "function")) {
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
                    throw Error(C(137, a));
                  default:
                    j(e, a, u, s, t, null);
                }
            }
          o && j(e, a, "srcSet", t.srcSet, t, null), l && j(e, a, "src", t.src, t, null);
          return;
        case "input":
          N("invalid", e);
          var f = u = s = o = null, i = null, d = null;
          for (l in t)
            if (t.hasOwnProperty(l)) {
              var L = t[l];
              if (L != null)
                switch (l) {
                  case "name":
                    o = L;
                    break;
                  case "type":
                    s = L;
                    break;
                  case "checked":
                    i = L;
                    break;
                  case "defaultChecked":
                    d = L;
                    break;
                  case "value":
                    u = L;
                    break;
                  case "defaultValue":
                    f = L;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (L != null)
                      throw Error(C(137, a));
                    break;
                  default:
                    j(e, a, l, L, t, null);
                }
            }
          zc(
            e,
            u,
            f,
            i,
            d,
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
                  j(e, a, o, f, t, null);
              }
          a = u, t = s, e.multiple = !!l, a != null ? Dl(e, !!l, a, !1) : t != null && Dl(e, !!l, t, !0);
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
                  if (f != null) throw Error(C(91));
                  break;
                default:
                  j(e, a, s, f, t, null);
              }
          Nc(e, l, o, u);
          return;
        case "option":
          for (i in t)
            t.hasOwnProperty(i) && (l = t[i], l != null) && (i === "selected" ? e.selected = l && typeof l != "function" && typeof l != "symbol" : j(e, a, i, l, t, null));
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
          for (l = 0; l < Yo.length; l++)
            N(Yo[l], e);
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
          for (d in t)
            if (t.hasOwnProperty(d) && (l = t[d], l != null))
              switch (d) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(C(137, a));
                default:
                  j(e, a, d, l, t, null);
              }
          return;
        default:
          if (ur(a)) {
            for (L in t)
              t.hasOwnProperty(L) && (l = t[L], l !== void 0 && _i(
                e,
                a,
                L,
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
    function Vg(e, a, t, l) {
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
          var o = null, u = null, s = null, f = null, i = null, d = null, L = null;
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
                  l.hasOwnProperty(m) || j(e, a, m, null, l, g);
              }
          }
          for (var c in l) {
            var m = l[c];
            if (g = t[c], l.hasOwnProperty(c) && (m != null || g != null))
              switch (c) {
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
                  L = m;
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
                  m !== g && j(
                    e,
                    a,
                    c,
                    m,
                    l,
                    g
                  );
              }
          }
          mi(
            e,
            s,
            f,
            i,
            d,
            L,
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
                  c = u;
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
          a = f, t = s, l = m, c != null ? Dl(e, !!t, c, !1) : !!l != !!t && (a != null ? Dl(e, !!t, a, !0) : Dl(e, !!t, t ? [] : "", !1));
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
                  j(e, a, f, null, l, o);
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
                  o !== u && j(e, a, s, o, l, u);
              }
          Uc(e, c, m);
          return;
        case "option":
          for (var b in t)
            c = t[b], t.hasOwnProperty(b) && c != null && !l.hasOwnProperty(b) && (b === "selected" ? e.selected = !1 : j(
              e,
              a,
              b,
              null,
              l,
              c
            ));
          for (i in l)
            c = l[i], m = t[i], l.hasOwnProperty(i) && c !== m && (c != null || m != null) && (i === "selected" ? e.selected = c && typeof c != "function" && typeof c != "symbol" : j(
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
          for (var x in t)
            c = t[x], t.hasOwnProperty(x) && c != null && !l.hasOwnProperty(x) && j(e, a, x, null, l, c);
          for (d in l)
            if (c = l[d], m = t[d], l.hasOwnProperty(d) && c !== m && (c != null || m != null))
              switch (d) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (c != null)
                    throw Error(C(137, a));
                  break;
                default:
                  j(
                    e,
                    a,
                    d,
                    c,
                    l,
                    m
                  );
              }
          return;
        default:
          if (ur(a)) {
            for (var A in t)
              c = t[A], t.hasOwnProperty(A) && c !== void 0 && !l.hasOwnProperty(A) && _i(
                e,
                a,
                A,
                void 0,
                l,
                c
              );
            for (L in l)
              c = l[L], m = t[L], !l.hasOwnProperty(L) || c === m || c === void 0 && m === void 0 || _i(
                e,
                a,
                L,
                c,
                l,
                m
              );
            return;
          }
      }
      for (var p in t)
        c = t[p], t.hasOwnProperty(p) && c != null && !l.hasOwnProperty(p) && j(e, a, p, null, l, c);
      for (g in l)
        c = l[g], m = t[g], !l.hasOwnProperty(g) || c === m || c == null && m == null || j(e, a, g, c, l, m);
    }
    function ec(e) {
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
    function Wg() {
      if (typeof performance.getEntriesByType == "function") {
        for (var e = 0, a = 0, t = performance.getEntriesByType("resource"), l = 0; l < t.length; l++) {
          var o = t[l], u = o.transferSize, s = o.initiatorType, f = o.duration;
          if (u && f && ec(s)) {
            for (s = 0, f = o.responseEnd, l += 1; l < t.length; l++) {
              var i = t[l], d = i.startTime;
              if (d > f) break;
              var L = i.transferSize, g = i.initiatorType;
              L && ec(g) && (i = i.responseEnd, s += L * (i < f ? 1 : (f - d) / (i - d)));
            }
            if (--l, a += 8 * (u + s) / (o.duration / 1e3), e++, 10 < e) break;
          }
        }
        if (0 < e) return a / e / 1e6;
      }
      return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
    }
    var Xi = null, Vi = null;
    function As(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function ac(e) {
      switch (e) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function Xm(e, a) {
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
    function Wi(e, a) {
      return e === "textarea" || e === "noscript" || typeof a.children == "string" || typeof a.children == "number" || typeof a.children == "bigint" || typeof a.dangerouslySetInnerHTML == "object" && a.dangerouslySetInnerHTML !== null && a.dangerouslySetInnerHTML.__html != null;
    }
    var ti = null;
    function Yg() {
      var e = window.event;
      return e && e.type === "popstate" ? e === ti ? !1 : (ti = e, !0) : (ti = null, !1);
    }
    var Vm = typeof setTimeout == "function" ? setTimeout : void 0, Kg = typeof clearTimeout == "function" ? clearTimeout : void 0, tc = typeof Promise == "function" ? Promise : void 0, jg = typeof queueMicrotask == "function" ? queueMicrotask : typeof tc < "u" ? function(e) {
      return tc.resolve(null).then(e).catch(Zg);
    } : Vm;
    function Zg(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function Ot(e) {
      return e === "head";
    }
    function lc(e, a) {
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
    function oc(e, a) {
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
    function Yi(e) {
      var a = e.firstChild;
      for (a && a.nodeType === 10 && (a = a.nextSibling); a; ) {
        var t = a;
        switch (a = a.nextSibling, t.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            Yi(t), or(t);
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
    function Qg(e, a, t, l) {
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
        if (e = ya(e.nextSibling), e === null) break;
      }
      return null;
    }
    function Jg(e, a, t) {
      if (a === "") return null;
      for (; e.nodeType !== 3; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = ya(e.nextSibling), e === null)) return null;
      return e;
    }
    function Wm(e, a) {
      for (; e.nodeType !== 8; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = ya(e.nextSibling), e === null)) return null;
      return e;
    }
    function Ki(e) {
      return e.data === "$?" || e.data === "$~";
    }
    function ji(e) {
      return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
    }
    function $g(e, a) {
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
    function ya(e) {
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
    var Zi = null;
    function uc(e) {
      e = e.nextSibling;
      for (var a = 0; e; ) {
        if (e.nodeType === 8) {
          var t = e.data;
          if (t === "/$" || t === "/&") {
            if (a === 0)
              return ya(e.nextSibling);
            a--;
          } else
            t !== "$" && t !== "$!" && t !== "$?" && t !== "$~" && t !== "&" || a++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function sc(e) {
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
    function Ym(e, a, t) {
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
      or(e);
    }
    var ba = /* @__PURE__ */ new Map(), fc = /* @__PURE__ */ new Set();
    function Ms(e) {
      return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
    }
    var lt = V.d;
    V.d = {
      f: eL,
      r: aL,
      D: tL,
      C: lL,
      L: oL,
      m: uL,
      X: fL,
      S: sL,
      M: iL
    };
    function eL() {
      var e = lt.f(), a = Vs();
      return e || a;
    }
    function aL(e) {
      var a = Kl(e);
      a !== null && a.tag === 5 && a.type === "form" ? Pp(a) : lt.r(e);
    }
    var Jl = typeof document > "u" ? null : document;
    function Km(e, a, t) {
      var l = Jl;
      if (l && typeof a == "string" && a) {
        var o = ha(a);
        o = 'link[rel="' + e + '"][href="' + o + '"]', typeof t == "string" && (o += '[crossorigin="' + t + '"]'), fc.has(o) || (fc.add(o), e = { rel: e, crossOrigin: t, href: a }, l.querySelector(o) === null && (a = l.createElement("link"), Oe(a, "link", e), ve(a), l.head.appendChild(a)));
      }
    }
    function tL(e) {
      lt.D(e), Km("dns-prefetch", e, null);
    }
    function lL(e, a) {
      lt.C(e, a), Km("preconnect", e, a);
    }
    function oL(e, a, t) {
      lt.L(e, a, t);
      var l = Jl;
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
            u = Vl(e);
            break;
          case "script":
            u = $l(e);
        }
        ba.has(u) || (e = oe(
          {
            rel: "preload",
            href: a === "image" && t && t.imageSrcSet ? void 0 : e,
            as: a
          },
          t
        ), ba.set(u, e), l.querySelector(o) !== null || a === "style" && l.querySelector(iu(u)) || a === "script" && l.querySelector(ru(u)) || (a = l.createElement("link"), Oe(a, "link", e), ve(a), l.head.appendChild(a)));
      }
    }
    function uL(e, a) {
      lt.m(e, a);
      var t = Jl;
      if (t && e) {
        var l = a && typeof a.as == "string" ? a.as : "script", o = 'link[rel="modulepreload"][as="' + ha(l) + '"][href="' + ha(e) + '"]', u = o;
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            u = $l(e);
        }
        if (!ba.has(u) && (e = oe({ rel: "modulepreload", href: e }, a), ba.set(u, e), t.querySelector(o) === null)) {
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
          l = t.createElement("link"), Oe(l, "link", e), ve(l), t.head.appendChild(l);
        }
      }
    }
    function sL(e, a, t) {
      lt.S(e, a, t);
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
            e = oe(
              { rel: "stylesheet", href: e, "data-precedence": a },
              t
            ), (t = ba.get(u)) && _r(e, t);
            var i = s = l.createElement("link");
            ve(i), Oe(i, "link", e), i._p = new Promise(function(d, L) {
              i.onload = d, i.onerror = L;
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
    function fL(e, a) {
      lt.X(e, a);
      var t = Jl;
      if (t && e) {
        var l = Tl(t).hoistableScripts, o = $l(e), u = l.get(o);
        u || (u = t.querySelector(ru(o)), u || (e = oe({ src: e, async: !0 }, a), (a = ba.get(o)) && Xr(e, a), u = t.createElement("script"), ve(u), Oe(u, "link", e), t.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, l.set(o, u));
      }
    }
    function iL(e, a) {
      lt.M(e, a);
      var t = Jl;
      if (t && e) {
        var l = Tl(t).hoistableScripts, o = $l(e), u = l.get(o);
        u || (u = t.querySelector(ru(o)), u || (e = oe({ src: e, async: !0, type: "module" }, a), (a = ba.get(o)) && Xr(e, a), u = t.createElement("script"), ve(u), Oe(u, "link", e), t.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, l.set(o, u));
      }
    }
    function ic(e, a, t, l) {
      var o = (o = yt.current) ? Ms(o) : null;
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
            )) && !u._p && (s.instance = u, s.state.loading = 5), ba.has(e) || (t = {
              rel: "preload",
              as: "style",
              href: t.href,
              crossOrigin: t.crossOrigin,
              integrity: t.integrity,
              media: t.media,
              hrefLang: t.hrefLang,
              referrerPolicy: t.referrerPolicy
            }, ba.set(e, t), u || rL(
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
      return 'href="' + ha(e) + '"';
    }
    function iu(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function jm(e) {
      return oe({}, e, {
        "data-precedence": e.precedence,
        precedence: null
      });
    }
    function rL(e, a, t, l) {
      e.querySelector('link[rel="preload"][as="style"][' + a + "]") ? l.loading = 1 : (a = e.createElement("link"), l.preload = a, a.addEventListener("load", function() {
        return l.loading |= 1;
      }), a.addEventListener("error", function() {
        return l.loading |= 2;
      }), Oe(a, "link", t), ve(a), e.head.appendChild(a));
    }
    function $l(e) {
      return '[src="' + ha(e) + '"]';
    }
    function ru(e) {
      return "script[async]" + e;
    }
    function rc(e, a, t) {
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
            ), ve(l), Oe(l, "style", o), es(l, t.precedence, e), a.instance = l;
          case "stylesheet":
            o = Vl(t.href);
            var u = e.querySelector(
              iu(o)
            );
            if (u)
              return a.state.loading |= 4, a.instance = u, ve(u), u;
            l = jm(t), (o = ba.get(o)) && _r(l, o), u = (e.ownerDocument || e).createElement("link"), ve(u);
            var s = u;
            return s._p = new Promise(function(f, i) {
              s.onload = f, s.onerror = i;
            }), Oe(u, "link", l), a.state.loading |= 4, es(u, t.precedence, e), a.instance = u;
          case "script":
            return u = $l(t.src), (o = e.querySelector(
              ru(u)
            )) ? (a.instance = o, ve(o), o) : (l = t, (o = ba.get(u)) && (l = oe({}, t), Xr(l, o)), e = e.ownerDocument || e, o = e.createElement("script"), ve(o), Oe(o, "link", l), e.head.appendChild(o), a.instance = o);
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
    function _r(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.title == null && (e.title = a.title);
    }
    function Xr(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.integrity == null && (e.integrity = a.integrity);
    }
    var as = null;
    function nc(e, a, t) {
      if (as === null) {
        var l = /* @__PURE__ */ new Map(), o = as = /* @__PURE__ */ new Map();
        o.set(t, l);
      } else
        o = as, l = o.get(t), l || (l = /* @__PURE__ */ new Map(), o.set(t, l));
      if (l.has(e)) return l;
      for (l.set(e, null), t = t.getElementsByTagName(e), o = 0; o < t.length; o++) {
        var u = t[o];
        if (!(u[tu] || u[De] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
          var s = u.getAttribute(a) || "";
          s = e + s;
          var f = l.get(s);
          f ? f.push(u) : l.set(s, [u]);
        }
      }
      return l;
    }
    function dc(e, a, t) {
      e = e.ownerDocument || e, e.head.insertBefore(
        t,
        a === "title" ? e.querySelector("head > title") : null
      );
    }
    function nL(e, a, t) {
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
    function Zm(e) {
      return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
    }
    function dL(e, a, t, l) {
      if (t.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (t.state.loading & 4) === 0) {
        if (t.instance === null) {
          var o = Vl(l.href), u = a.querySelector(
            iu(o)
          );
          if (u) {
            a = u._p, a !== null && typeof a == "object" && typeof a.then == "function" && (e.count++, e = Ts.bind(e), a.then(e, e)), t.state.loading |= 4, t.instance = u, ve(u);
            return;
          }
          u = a.ownerDocument || a, l = jm(l), (o = ba.get(o)) && _r(l, o), u = u.createElement("link"), ve(u);
          var s = u;
          s._p = new Promise(function(f, i) {
            s.onload = f, s.onerror = i;
          }), Oe(u, "link", l), t.instance = u;
        }
        e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(t, a), (a = t.state.preload) && (t.state.loading & 3) === 0 && (e.count++, t = Ts.bind(e), a.addEventListener("load", t), a.addEventListener("error", t));
      }
    }
    var li = 0;
    function cL(e, a) {
      return e.stylesheets && e.count === 0 && ts(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(t) {
        var l = setTimeout(function() {
          if (e.stylesheets && ts(e, e.stylesheets), e.unsuspend) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        }, 6e4 + a);
        0 < e.imgBytes && li === 0 && (li = 62500 * Wg());
        var o = setTimeout(
          function() {
            if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ts(e, e.stylesheets), e.unsuspend)) {
              var u = e.unsuspend;
              e.unsuspend = null, u();
            }
          },
          (e.imgBytes > li ? 50 : 800) + a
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
    var Ds = null;
    function ts(e, a) {
      e.stylesheets = null, e.unsuspend !== null && (e.count++, Ds = /* @__PURE__ */ new Map(), a.forEach(pL, e), Ds = null, Ts.call(e));
    }
    function pL(e, a) {
      if (!(a.state.loading & 4)) {
        var t = Ds.get(e);
        if (t) var l = t.get(null);
        else {
          t = /* @__PURE__ */ new Map(), Ds.set(e, t);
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
      $$typeof: Wa,
      Provider: null,
      Consumer: null,
      _currentValue: _t,
      _currentValue2: _t,
      _threadCount: 0
    };
    function mL(e, a, t, l, o, u, s, f, i) {
      this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Tf(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Tf(0), this.hiddenUpdates = Tf(null), this.identifierPrefix = l, this.onUncaughtError = o, this.onCaughtError = u, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = i, this.incompleteTransitions = /* @__PURE__ */ new Map();
    }
    function Qm(e, a, t, l, o, u, s, f, i, d, L, g) {
      return e = new mL(
        e,
        a,
        t,
        s,
        i,
        d,
        L,
        g,
        f
      ), a = 1, u === !0 && (a |= 24), u = aa(3, null, null, a), e.current = u, u.stateNode = e, a = gr(), a.refCount++, e.pooledCache = a, a.refCount++, u.memoizedState = {
        element: l,
        isDehydrated: t,
        cache: a
      }, yr(u), e;
    }
    function Jm(e) {
      return e ? (e = Il, e) : Il;
    }
    function $m(e, a, t, l, o, u) {
      o = Jm(o), l.context === null ? l.context = o : l.pendingContext = o, l = xt(a), l.payload = { element: t }, u = u === void 0 ? null : u, u !== null && (l.callback = u), t = St(e, l, a), t !== null && (Ze(t, e, a), To(t, e, a));
    }
    function cc(e, a) {
      if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var t = e.retryLane;
        e.retryLane = t !== 0 && t < a ? t : a;
      }
    }
    function Vr(e, a) {
      cc(e, a), (e = e.alternate) && cc(e, a);
    }
    function eh(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = tl(e, 67108864);
        a !== null && Ze(a, e, 67108864), Vr(e, 67108864);
      }
    }
    function pc(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = sa();
        a = tr(a);
        var t = tl(e, a);
        t !== null && Ze(t, e, a), Vr(e, a);
      }
    }
    var Bs = !0;
    function hL(e, a, t, l) {
      var o = O.T;
      O.T = null;
      var u = V.p;
      try {
        V.p = 2, Wr(e, a, t, l);
      } finally {
        V.p = u, O.T = o;
      }
    }
    function gL(e, a, t, l) {
      var o = O.T;
      O.T = null;
      var u = V.p;
      try {
        V.p = 8, Wr(e, a, t, l);
      } finally {
        V.p = u, O.T = o;
      }
    }
    function Wr(e, a, t, l) {
      if (Bs) {
        var o = Qi(l);
        if (o === null)
          ai(
            e,
            a,
            l,
            Rs,
            t
          ), mc(e, l);
        else if (wL(
          o,
          e,
          a,
          t,
          l
        ))
          l.stopPropagation();
        else if (mc(e, l), a & 4 && -1 < LL.indexOf(e)) {
          for (; o !== null; ) {
            var u = Kl(o);
            if (u !== null)
              switch (u.tag) {
                case 3:
                  if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                    var s = Pt(u.pendingLanes);
                    if (s !== 0) {
                      var f = u;
                      for (f.pendingLanes |= 2, f.entangledLanes |= 2; s; ) {
                        var i = 1 << 31 - ua(s);
                        f.entanglements[1] |= i, s &= ~i;
                      }
                      Ha(u), (X & 6) === 0 && (xs = la() + 500, fu(0, !1));
                    }
                  }
                  break;
                case 31:
                case 13:
                  f = tl(u, 2), f !== null && Ze(f, u, 2), Vs(), Vr(u, 2);
              }
            if (u = Qi(l), u === null && ai(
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
          ai(
            e,
            a,
            l,
            null,
            t
          );
      }
    }
    function Qi(e) {
      return e = sr(e), Yr(e);
    }
    var Rs = null;
    function Yr(e) {
      if (Rs = null, e = yl(e), e !== null) {
        var a = Jo(e);
        if (a === null) e = null;
        else {
          var t = a.tag;
          if (t === 13) {
            if (e = bc(a), e !== null) return e;
            e = null;
          } else if (t === 31) {
            if (e = xc(a), e !== null) return e;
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
    function ah(e) {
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
          switch (o0()) {
            case Ic:
              return 2;
            case kc:
              return 8;
            case fs:
            case u0:
              return 32;
            case Ac:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Ji = !1, It = null, kt = null, At = null, Zo = /* @__PURE__ */ new Map(), Qo = /* @__PURE__ */ new Map(), pt = [], LL = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
      " "
    );
    function mc(e, a) {
      switch (e) {
        case "focusin":
        case "focusout":
          It = null;
          break;
        case "dragenter":
        case "dragleave":
          kt = null;
          break;
        case "mouseover":
        case "mouseout":
          At = null;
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
    function wo(e, a, t, l, o, u) {
      return e === null || e.nativeEvent !== u ? (e = {
        blockedOn: a,
        domEventName: t,
        eventSystemFlags: l,
        nativeEvent: u,
        targetContainers: [o]
      }, a !== null && (a = Kl(a), a !== null && eh(a)), e) : (e.eventSystemFlags |= l, a = e.targetContainers, o !== null && a.indexOf(o) === -1 && a.push(o), e);
    }
    function wL(e, a, t, l, o) {
      switch (a) {
        case "focusin":
          return It = wo(
            It,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "dragenter":
          return kt = wo(
            kt,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "mouseover":
          return At = wo(
            At,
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
            wo(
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
            wo(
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
    function th(e) {
      var a = yl(e.target);
      if (a !== null) {
        var t = Jo(a);
        if (t !== null) {
          if (a = t.tag, a === 13) {
            if (a = bc(t), a !== null) {
              e.blockedOn = a, Qn(e.priority, function() {
                pc(t);
              });
              return;
            }
          } else if (a === 31) {
            if (a = xc(t), a !== null) {
              e.blockedOn = a, Qn(e.priority, function() {
                pc(t);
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
        var t = Qi(e.nativeEvent);
        if (t === null) {
          t = e.nativeEvent;
          var l = new t.constructor(
            t.type,
            t
          );
          gi = l, t.target.dispatchEvent(l), gi = null;
        } else
          return a = Kl(t), a !== null && eh(a), e.blockedOn = t, !1;
        a.shift();
      }
      return !0;
    }
    function hc(e, a, t) {
      ls(e) && t.delete(a);
    }
    function yL() {
      Ji = !1, It !== null && ls(It) && (It = null), kt !== null && ls(kt) && (kt = null), At !== null && ls(At) && (At = null), Zo.forEach(hc), Qo.forEach(hc);
    }
    function Fu(e, a) {
      e.blockedOn === a && (e.blockedOn = null, Ji || (Ji = !0, xe.unstable_scheduleCallback(
        xe.unstable_NormalPriority,
        yL
      )));
    }
    var Gu = null;
    function gc(e) {
      Gu !== e && (Gu = e, xe.unstable_scheduleCallback(
        xe.unstable_NormalPriority,
        function() {
          Gu === e && (Gu = null);
          for (var a = 0; a < e.length; a += 3) {
            var t = e[a], l = e[a + 1], o = e[a + 2];
            if (typeof l != "function") {
              if (Yr(l || t) === null)
                continue;
              break;
            }
            var u = Kl(t);
            u !== null && (e.splice(a, 3), a -= 3, Ri(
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
      It !== null && Fu(It, e), kt !== null && Fu(kt, e), At !== null && Fu(At, e), Zo.forEach(a), Qo.forEach(a);
      for (var t = 0; t < pt.length; t++) {
        var l = pt[t];
        l.blockedOn === e && (l.blockedOn = null);
      }
      for (; 0 < pt.length && (t = pt[0], t.blockedOn === null); )
        th(t), t.blockedOn === null && pt.shift();
      if (t = (e.ownerDocument || e).$$reactFormReplay, t != null)
        for (l = 0; l < t.length; l += 3) {
          var o = t[l], u = t[l + 1], s = o[Qe] || null;
          if (typeof u == "function")
            s || gc(t);
          else if (s) {
            var f = null;
            if (u && u.hasAttribute("formAction")) {
              if (o = u, s = u[Qe] || null)
                f = s.formAction;
              else if (Yr(o) !== null) continue;
            } else f = s.action;
            typeof f == "function" ? t[l + 1] = f : (t.splice(l, 3), l -= 3), gc(t);
          }
        }
    }
    function lh() {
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
    Ks.prototype.render = Kr.prototype.render = function(e) {
      var a = this._internalRoot;
      if (a === null) throw Error(C(409));
      var t = a.current, l = sa();
      $m(t, l, e, a, null, null);
    };
    Ks.prototype.unmount = Kr.prototype.unmount = function() {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var a = e.containerInfo;
        $m(e.current, 2, null, e, null, null), Vs(), a[Yl] = null;
      }
    };
    function Ks(e) {
      this._internalRoot = e;
    }
    Ks.prototype.unstable_scheduleHydration = function(e) {
      if (e) {
        var a = Rc();
        e = { blockedOn: null, target: e, priority: a };
        for (var t = 0; t < pt.length && a !== 0 && a < pt[t].priority; t++) ;
        pt.splice(t, 0, e), t === 0 && th(e);
      }
    };
    var Lc = wc.version;
    if (Lc !== "19.2.8")
      throw Error(
        C(
          527,
          Lc,
          "19.2.8"
        )
      );
    V.findDOMNode = function(e) {
      var a = e._reactInternals;
      if (a === void 0)
        throw typeof e.render == "function" ? Error(C(188)) : (e = Object.keys(e).join(","), Error(C(268, e)));
      return e = Q1(a), e = e !== null ? Sc(e) : null, e = e === null ? null : e.stateNode, e;
    };
    var bL = {
      bundleType: 0,
      version: "19.2.8",
      rendererPackageName: "react-dom",
      currentDispatcherRef: O,
      reconcilerVersion: "19.2.8"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (yo = __REACT_DEVTOOLS_GLOBAL_HOOK__, !yo.isDisabled && yo.supportsFiber))
      try {
        $o = yo.inject(
          bL
        ), oa = yo;
      } catch {
      }
    var yo;
    js.createRoot = function(e, a) {
      if (!yc(e)) throw Error(C(299));
      var t = !1, l = "", o = Kp, u = jp, s = Zp;
      return a != null && (a.unstable_strictMode === !0 && (t = !0), a.identifierPrefix !== void 0 && (l = a.identifierPrefix), a.onUncaughtError !== void 0 && (o = a.onUncaughtError), a.onCaughtError !== void 0 && (u = a.onCaughtError), a.onRecoverableError !== void 0 && (s = a.onRecoverableError)), a = Qm(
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
        lh
      ), e[Yl] = a.current, Gr(e), new Kr(a);
    };
    js.hydrateRoot = function(e, a, t) {
      if (!yc(e)) throw Error(C(299));
      var l = !1, o = "", u = Kp, s = jp, f = Zp, i = null;
      return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (o = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError), t.formState !== void 0 && (i = t.formState)), a = Qm(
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
        lh
      ), a.context = Jm(null), t = a.current, l = sa(), l = tr(l), o = xt(l), o.callback = null, St(t, o, l), t = l, a.current.lanes = t, au(a, t), Ha(a), e[Yl] = a.current, Gr(e), new Ks(a);
    };
    js.version = "19.2.8";
  });

  // node_modules/react-dom/client.js
  var fh = Ma((nw, sh) => {
    "use strict";
    function uh() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(uh);
        } catch (e) {
          console.error(e);
        }
    }
    uh(), sh.exports = oh();
  });

  // node_modules/react/cjs/react-jsx-runtime.production.js
  var mh = Ma(($s) => {
    "use strict";
    var AL = /* @__PURE__ */ Symbol.for("react.transitional.element"), ML = /* @__PURE__ */ Symbol.for("react.fragment");
    function ph(e, a, t) {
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
    $s.Fragment = ML;
    $s.jsx = ph;
    $s.jsxs = ph;
  });

  // node_modules/react/jsx-runtime.js
  var gh = Ma((Cw, hh) => {
    "use strict";
    hh.exports = mh();
  });

  // shopify/runtime/client.tsx
  var zt = re(ie()), S1 = re(fh());

  // src/components/storefront/Storefront.tsx
  var qe = re(ie());

  // shopify/runtime/router.tsx
  var du = re(ie());

  // src/components/storefront/launch-styles.ts
  var ih = [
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
          name: "Flower Gray",
          hex: "#CDCDCB",
          sku: "M05-FLOWER-GRAY",
          shopifyId: "68313710297410",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-flower-gray.webp?v=1796250784"
        },
        {
          name: "Light Gray",
          hex: "#E4DDCD",
          sku: "M05-LIGHT-GRAY",
          shopifyId: "68313710330178",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-light-gray.webp?v=1796250784"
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
          name: "Black",
          hex: "#212121",
          sku: "W02-BLACK",
          shopifyId: "68313352700226",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w02-black-placeholder.jpg?v=1795466052"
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
          name: "Pink",
          hex: "#f5dfe2",
          sku: "W04-PINK",
          shopifyId: "68313353453890",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/w04-pink-placeholder.jpg?v=1795466060"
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
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-black-front-3d.webp?v=1796248945",
          backImage: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-black-back-3d.webp?v=1796248945"
        },
        {
          name: "Pink",
          hex: "#fbdbdc",
          sku: "W07-PINK",
          shopifyId: "68313354371394",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-pink-front-3d.webp?v=1796248945",
          backImage: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-pink-back-3d.webp?v=1796248945"
        },
        {
          name: "Khaki",
          hex: "#aea294",
          sku: "W07-KHAKI",
          shopifyId: "68313354404162",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-khaki-front-3d.webp?v=1796248945",
          backImage: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-khaki-back-3d.webp?v=1796248945"
        },
        {
          name: "Light Purple",
          hex: "#d4c7e5",
          sku: "W07-LIGHT-PURPLE",
          shopifyId: "68313354436930",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-light-purple-front-3d.webp?v=1796248945",
          backImage: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-light-purple-back-3d.webp?v=1796248945"
        },
        {
          name: "Caramel",
          hex: "#9a5f3d",
          sku: "W07-CARAMEL",
          shopifyId: "68313354469698",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-caramel-front-3d.webp?v=1796248945",
          backImage: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-caramel-back-3d.webp?v=1796248945"
        },
        {
          name: "Dark Gray",
          hex: "#566069",
          sku: "W07-DARK-GRAY",
          shopifyId: "68686459863362",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-dark-gray-front-3d.webp?v=1796248945",
          backImage: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-dark-gray-back-3d.webp?v=1796248945"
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
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-black-front-3d.webp?v=1796248945",
          backImage: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-black-back-3d.webp?v=1796248945"
        },
        {
          name: "Gray Apricot",
          hex: "#ece9da",
          sku: "W08-GRAY-APRICOT",
          shopifyId: "68686458945858",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-gray-apricot-front-3d.webp?v=1796248945",
          backImage: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-gray-apricot-back-3d.webp?v=1796248945"
        },
        {
          name: "Pink",
          hex: "#f5d7d9",
          sku: "W08-PINK",
          shopifyId: "68313354699074",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-pink-front-3d.webp?v=1796248945",
          backImage: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-pink-back-3d.webp?v=1796248945"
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
        }
      ]
    }
  ];

  // src/components/storefront/product-presentation.ts
  var rh = {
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
  var nh = {
    "M03-LIGHT-GRAY": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-light-gray.webp?v=1796001112",
    "M03-BLUE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-blue.webp?v=1796001112",
    "M04-BLACK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-black.webp?v=1796001112",
    "M04-WHITE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-white.webp?v=1796001112",
    "M05-BLACK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-black.webp?v=1796001112",
    "M05-FLOWER-GRAY": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-flower-gray.webp?v=1796250784",
    "M05-LIGHT-GRAY": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-light-gray.webp?v=1796250784",
    "W01-ROYAL-BLUE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-royal-blue.webp?v=1796001112",
    "W01-COFFEE-BROWN": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-coffee-brown.webp?v=1796001112",
    "W01-WINE-RED": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-wine-red.webp?v=1796001112",
    "W02-BLACK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-black.webp?v=1796001112",
    "W03-BLACK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-black.webp?v=1796001112",
    "W04-PINK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-pink.webp?v=1796001112",
    "W05-PINK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-pink.webp?v=1796001112",
    "W05-BROWN": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-brown.webp?v=1796001112",
    "W06-BLACK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-black.webp?v=1796001112",
    "W06-HEATHER-GRAY": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-heather-gray.webp?v=1796001112",
    "W06-PINK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-pink.webp?v=1796001112",
    "W06-BROWN": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-brown.webp?v=1796001112",
    "W07-BLACK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-black-front-3d.webp?v=1796248945",
    "W07-PINK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-pink-front-3d.webp?v=1796248945",
    "W07-KHAKI": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-khaki-front-3d.webp?v=1796248945",
    "W07-LIGHT-PURPLE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-light-purple-front-3d.webp?v=1796248945",
    "W07-CARAMEL": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-caramel-front-3d.webp?v=1796248945",
    "W07-DARK-GRAY": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-dark-gray-front-3d.webp?v=1796248945",
    "W08-BLACK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-black-front-3d.webp?v=1796248945",
    "W08-GRAY-APRICOT": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-gray-apricot-front-3d.webp?v=1796248945",
    "W08-PINK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-pink-front-3d.webp?v=1796248945"
  };

  // src/components/storefront/womens-media.json
  var dh = [
    {
      sku: "W01-ROYAL-BLUE",
      front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-front.webp?v=1796001112",
      back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-back.webp?v=1796001112"
    },
    {
      sku: "W06-BLACK",
      front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-front.webp?v=1796001112",
      back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-back.webp?v=1796001112"
    },
    {
      sku: "W07-BLACK",
      front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-black-front.webp?v=1796248945",
      back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-black-back.webp?v=1796248945"
    },
    {
      sku: "W07-PINK",
      front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-pink-front.webp?v=1796248945",
      back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-pink-back.webp?v=1796248945"
    },
    {
      sku: "W07-KHAKI",
      front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-khaki-front.webp?v=1796248945",
      back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-khaki-back.webp?v=1796248945"
    },
    {
      sku: "W07-LIGHT-PURPLE",
      front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-light-purple-front.webp?v=1796248945",
      back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-light-purple-back.webp?v=1796248945"
    },
    {
      sku: "W07-CARAMEL",
      front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-caramel-front.webp?v=1796248945",
      back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-caramel-back.webp?v=1796248945"
    },
    {
      sku: "W07-DARK-GRAY",
      front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-dark-gray-front.webp?v=1796248945",
      back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-dark-gray-back.webp?v=1796248945"
    },
    {
      sku: "W08-BLACK",
      front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-black-front.webp?v=1796248945",
      back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-black-back.webp?v=1796248945"
    },
    {
      sku: "W08-GRAY-APRICOT",
      front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-gray-apricot-front.webp?v=1796248945",
      back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-gray-apricot-back.webp?v=1796248945"
    },
    {
      sku: "W08-PINK",
      front: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-pink-front.webp?v=1796248945",
      back: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-pink-back.webp?v=1796248945"
    }
  ];

  // src/components/storefront/shoot-media.ts
  var Ee = (e) => `/storefront/shoot/${e}.webp`, jr = {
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
  for (let { sku: e, front: a, back: t } of dh)
    jr[e] = [
      { src: a, label: "On model \xB7 front", status: "generated", view: "front" },
      { src: t, label: "On model \xB7 back", status: "generated", view: "back" }
    ];

  // src/components/storefront/catalog.ts
  var nu = ["men", "women", "unisex"], ch = {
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
  }, CL = /* @__PURE__ */ new Set(["Shorts", "Sweatpants", "Leggings"]), vL = (e) => CL.has(e) ? "Bottoms" : "Tops", IL = {
    m02: { mark: "WON OF ONE wordmark", detail: "Full WON OF ONE wordmark on the front hem" },
    m03: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    w03: { mark: "WON OF ONE wordmark", detail: "WON OF ONE wordmark treatment" },
    w04: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    u01: { mark: "WO1 chest logo", detail: "WO1 chest logo" },
    u02: { mark: "WON OF ONE wordmark", detail: "WON OF ONE chest wordmark" }
  }, me = ih.map((e) => ({
    styleId: e.id,
    id: e.slug,
    ...rh[e.id],
    kind: ch[e.id],
    category: vL(ch[e.id]),
    audience: e.group,
    price: e.priceMinor,
    treatment: IL[e.id],
    variants: e.colours.map((a) => {
      let t = "backImage" in a ? a.backImage : void 0, l = t ? "photo" : a.image.includes("colour-preview") ? "preview" : "placeholder", o = jr[a.sku], u = nh[a.sku], s = e.id === "m01" ? `/storefront/shoot/m01-${a.name.toLowerCase().replaceAll(" ", "-")}-product-` : void 0, f = [
        ...o ?? [],
        ...u ? [{ src: u, label: "Product \xB7 front", status: "mockup", view: "front" }] : !o || l !== "placeholder" ? [{ src: s ? `${s}front.webp` : a.image, label: o ? "Product \xB7 front" : t ? "Front" : "Product", status: l }] : [],
        ...t ? [{ src: s ? `${s}back.webp` : t, label: o || u ? "Product \xB7 back" : "Back", status: u ? "mockup" : l }] : []
      ];
      return { ...a, image: f[0].src, backImage: o?.find((i) => i.view === "back")?.src ?? t, photos: f, mediaStatus: f[0].status };
    })
  }));
  function Qr(e) {
    return "backImage" in e && typeof e.backImage == "string" ? e.backImage : void 0;
  }
  function Zs(e) {
    return nu.some((a) => a === e);
  }
  function kL(e, a) {
    return Zs(a) && (e.audience === "Unisex" || e.audience.toLowerCase() === a);
  }
  function Qs(e) {
    return me.filter((a) => kL(a, e));
  }
  function Js(e) {
    return [...new Set(Qs(e).map((a) => a.category))];
  }
  var eo = (e) => new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    currencyDisplay: "code"
  }).format(e / 100), Zr = { "/storefront/court.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-court.jpg?v=1796001113", "/storefront/hanger-rotations/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-side.webp?v=1796001112", "/storefront/hero/studio-intro-end.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112", "/storefront/hero/studio-intro-start.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", "/storefront/instagram/DcCNBKaylHX.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DcCNBKaylHX.jpg?v=1796001112", "/storefront/instagram/Dd1zvRQKQM9.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd1zvRQKQM9.jpg?v=1796001112", "/storefront/instagram/Dd624wVix7l.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd624wVix7l.jpg?v=1796001112", "/storefront/instagram/DdmOLtmI7Hz.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DdmOLtmI7Hz.jpg?v=1796001112", "/storefront/instagram/Ddr0TtNyjuC.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddr0TtNyjuC.jpg?v=1796001112", "/storefront/instagram/Ddz5Hofifcu.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddz5Hofifcu.jpg?v=1796001112", "/storefront/logo.png": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-logo.png?v=1796001112", "/storefront/products/m03-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-blue.webp?v=1796001112", "/storefront/products/m03-light-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-light-gray.webp?v=1796001112", "/storefront/products/m04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-black.webp?v=1796001112", "/storefront/products/m04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-white.webp?v=1796001112", "/storefront/products/m05-light-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-light-gray.webp?v=1796250784", "/storefront/products/m05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-black.webp?v=1796001112", "/storefront/products/m05-flower-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-flower-gray.webp?v=1796250784", "/storefront/products/u01-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-charcoal.webp?v=1796001112", "/storefront/products/u01-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-dark-blue.webp?v=1796001112", "/storefront/products/u01-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-white.webp?v=1796001112", "/storefront/products/u02-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-charcoal.webp?v=1796001112", "/storefront/products/u02-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-dark-blue.webp?v=1796001112", "/storefront/products/u02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-white.webp?v=1796001112", "/storefront/products/w01-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-coffee-brown.webp?v=1796001112", "/storefront/products/w01-royal-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-royal-blue.webp?v=1796001112", "/storefront/products/w01-wine-red.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-wine-red.webp?v=1796001112", "/storefront/products/w02-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-black.webp?v=1796001112", "/storefront/products/w02-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-coffee-brown.webp?v=1796001112", "/storefront/products/w02-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-navy-blue.webp?v=1796001112", "/storefront/products/w02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-white.webp?v=1796001112", "/storefront/products/w03-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-black.webp?v=1796001112", "/storefront/products/w03-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-brown.webp?v=1796001112", "/storefront/products/w03-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-purple.webp?v=1796001112", "/storefront/products/w03-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-navy-blue.webp?v=1796001112", "/storefront/products/w03-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-pink.webp?v=1796001112", "/storefront/products/w03-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-white.webp?v=1796001112", "/storefront/products/w04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-black.webp?v=1796001112", "/storefront/products/w04-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-brown.webp?v=1796001112", "/storefront/products/w04-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-purple.webp?v=1796001112", "/storefront/products/w04-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-navy-blue.webp?v=1796001112", "/storefront/products/w04-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-pink.webp?v=1796001112", "/storefront/products/w04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-white.webp?v=1796001113", "/storefront/products/w05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-black.webp?v=1796001112", "/storefront/products/w05-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-brown.webp?v=1796001112", "/storefront/products/w05-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-heather-gray.webp?v=1796001112", "/storefront/products/w05-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-pink.webp?v=1796001112", "/storefront/products/w06-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-black.webp?v=1796001112", "/storefront/products/w06-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-brown.webp?v=1796001112", "/storefront/products/w06-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-heather-gray.webp?v=1796001112", "/storefront/products/w06-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-pink.webp?v=1796001112", "/storefront/products/w07-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-black-back-3d.webp?v=1796248945", "/storefront/products/w07-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-black-front-3d.webp?v=1796248945", "/storefront/products/w07-caramel-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-caramel-back-3d.webp?v=1796248945", "/storefront/products/w07-caramel-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-caramel-front-3d.webp?v=1796248945", "/storefront/products/w07-dark-gray-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-dark-gray-back-3d.webp?v=1796248945", "/storefront/products/w07-dark-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-dark-gray-front-3d.webp?v=1796248945", "/storefront/products/w07-khaki-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-khaki-back-3d.webp?v=1796248945", "/storefront/products/w07-khaki-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-khaki-front-3d.webp?v=1796248945", "/storefront/products/w07-light-purple-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-light-purple-back-3d.webp?v=1796248945", "/storefront/products/w07-light-purple-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-light-purple-front-3d.webp?v=1796248945", "/storefront/products/w07-pink-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-pink-back-3d.webp?v=1796248945", "/storefront/products/w07-pink-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-pink-front-3d.webp?v=1796248945", "/storefront/products/w08-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-black-back-3d.webp?v=1796248945", "/storefront/products/w08-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-black-front-3d.webp?v=1796248945", "/storefront/products/w08-gray-apricot-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-gray-apricot-back-3d.webp?v=1796248945", "/storefront/products/w08-gray-apricot-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-gray-apricot-front-3d.webp?v=1796248945", "/storefront/products/w08-pink-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-pink-back-3d.webp?v=1796248945", "/storefront/products/w08-pink-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-pink-front-3d.webp?v=1796248945", "/storefront/shoot/boxy-black-wo1-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-boxy-black-wo1-back-studio-v2.webp?v=1796020925", "/storefront/shoot/boxy-black-wo1-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wo1-front.webp?v=1796001112", "/storefront/shoot/boxy-black-wordmark-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-boxy-black-wordmark-back-studio-v2.webp?v=1796020931", "/storefront/shoot/boxy-black-wordmark-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wordmark-front.webp?v=1796001112", "/storefront/shoot/m01-black-action.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-m01-black-action-studio-v2.webp?v=1796020914", "/storefront/shoot/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-back.webp?v=1796001112", "/storefront/shoot/m01-black-detail.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-detail.webp?v=1796001112", "/storefront/shoot/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-front.webp?v=1796001112", "/storefront/shoot/m01-black-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-back.webp?v=1796001112", "/storefront/shoot/m01-black-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-front.webp?v=1796001112", "/storefront/shoot/m01-light-gray-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-back.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-full-body.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-navy-full-body-studio-v2.webp?v=1796020899", "/storefront/shoot/m01-navy-blue-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-front.webp?v=1796001112", "/storefront/shoot/m01-white-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-white-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-back.webp?v=1796001112", "/storefront/shoot/m01-white-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-front.webp?v=1796001112", "/storefront/shoot/m02-black-front-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-front-retouched.webp?v=1796001112", "/storefront/shoot/m02-black-outfit-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-outfit-retouched.webp?v=1796001112", "/storefront/shoot/m03-black-back-outfit.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-m03-black-back-outfit-studio-v2.webp?v=1796020920", "/storefront/shoot/m03-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m03-black-front.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-back.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-front.webp?v=1796001112", "/storefront/womens/w01-royal-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-back.webp?v=1796001112", "/storefront/womens/w01-royal-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-front.webp?v=1796001112", "/storefront/womens/w04-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-back.webp?v=1796001112", "/storefront/womens/w04-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-front.webp?v=1796001112", "/storefront/womens/w06-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-back.webp?v=1796001112", "/storefront/womens/w06-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-front.webp?v=1796001112", "/storefront/womens/w07-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-black-back.webp?v=1796248945", "/storefront/womens/w07-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-black-front.webp?v=1796248945", "/storefront/womens/w07-caramel-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-caramel-back.webp?v=1796248945", "/storefront/womens/w07-caramel-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-caramel-front.webp?v=1796248945", "/storefront/womens/w07-dark-gray-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-dark-gray-back.webp?v=1796248945", "/storefront/womens/w07-dark-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-dark-gray-front.webp?v=1796248945", "/storefront/womens/w07-khaki-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-khaki-back.webp?v=1796248945", "/storefront/womens/w07-khaki-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-khaki-front.webp?v=1796248945", "/storefront/womens/w07-light-purple-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-light-purple-back.webp?v=1796248945", "/storefront/womens/w07-light-purple-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-light-purple-front.webp?v=1796248945", "/storefront/womens/w07-pink-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-pink-back.webp?v=1796248945", "/storefront/womens/w07-pink-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-pink-front.webp?v=1796248945", "/storefront/womens/w08-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-black-back.webp?v=1796248945", "/storefront/womens/w08-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-black-front.webp?v=1796248945", "/storefront/womens/w08-gray-apricot-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-gray-apricot-back.webp?v=1796248945", "/storefront/womens/w08-gray-apricot-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-gray-apricot-front.webp?v=1796248945", "/storefront/womens/w08-pink-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-pink-back.webp?v=1796248945", "/storefront/womens/w08-pink-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-pink-front.webp?v=1796248945", "/storefront/hanger-rotations/m01-black.mp4": "https://cdn.shopify.com/videos/c/vp/722b63f4d406424399a7c09ab56c403c/722b63f4d406424399a7c09ab56c403c.SD-480p-0.9Mbps-103236560.mp4", "/storefront/hanger-rotations/m01-light-gray.mp4": "https://cdn.shopify.com/videos/c/vp/5f87699f9bd74b178baeaf0482e11839/5f87699f9bd74b178baeaf0482e11839.SD-480p-0.9Mbps-103236561.mp4", "/storefront/hanger-rotations/m01-navy-blue.mp4": "https://cdn.shopify.com/videos/c/vp/47509e8995f34232a34ea08cf6e53a47/47509e8995f34232a34ea08cf6e53a47.SD-480p-0.9Mbps-103236562.mp4", "/storefront/hanger-rotations/m01-white.mp4": "https://cdn.shopify.com/videos/c/vp/da528d23332c41478e8dee2953b8b36a/da528d23332c41478e8dee2953b8b36a.SD-480p-0.9Mbps-103236565.mp4", "/storefront/hero/studio-intro.mp4": "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4", "/storefront/hanger-rotations/rail/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-back.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-m01-navy-blue-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/m01-navy-blue.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue.mp4?v=1796066226", "/storefront/hanger-rotations/rail/m01-white-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-back.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-m01-white-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/m01-white.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white.mp4?v=1796066226", "/storefront/hanger-rotations/rail/m05-beige-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m05-beige-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-m05-beige-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/m05-beige.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-m05-beige.mp4?v=1796241766", "/storefront/hanger-rotations/rail/u01-charcoal-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/u01-charcoal-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-u01-charcoal-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/u01-charcoal.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-u01-charcoal.mp4?v=1796241766", "/storefront/hanger-rotations/rail/w03-pink-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w03-pink-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w03-pink-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/w03-pink.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w03-pink.mp4?v=1796241766", "/storefront/hanger-rotations/rail/w05-heather-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w05-heather-gray-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w05-heather-gray-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/w05-heather-gray.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w05-heather-gray.mp4?v=1796241766", "/storefront/hanger-rotations/rail/w06-brown-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w06-brown-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w06-brown-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/w06-brown.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w06-brown.mp4?v=1796241766", "/storefront/hanger-rotations/rail/w07-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w07-black-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w07-black-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/w07-black.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w07-black.mp4?v=1796241766", "/storefront/signup/wo1-signup-rack.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-signup-rack-v2.webp?v=1796112715" };
  for (let e of me) for (let a of e.variants) {
    a.image = Zr[a.image] || a.image, a.backImage && (a.backImage = Zr[a.backImage] || a.backImage);
    for (let t of a.photos) t.src = Zr[t.src] || t.src;
  }

  // shopify/runtime/jsx-runtime.ts
  var ye = re(gh());

  // shopify/media-dimensions.json
  var Lh = {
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
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-light-gray.webp?v=1796250784": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-black.webp?v=1796001112": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-flower-gray.webp?v=1796250784": {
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
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-black-back-3d.webp?v=1796248945": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-black-front-3d.webp?v=1796248945": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-caramel-back-3d.webp?v=1796248945": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-caramel-front-3d.webp?v=1796248945": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-dark-gray-back-3d.webp?v=1796248945": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-dark-gray-front-3d.webp?v=1796248945": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-khaki-back-3d.webp?v=1796248945": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-khaki-front-3d.webp?v=1796248945": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-light-purple-back-3d.webp?v=1796248945": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-light-purple-front-3d.webp?v=1796248945": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-pink-back-3d.webp?v=1796248945": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-pink-front-3d.webp?v=1796248945": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-black-back-3d.webp?v=1796248945": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-black-front-3d.webp?v=1796248945": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-gray-apricot-back-3d.webp?v=1796248945": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-gray-apricot-front-3d.webp?v=1796248945": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-pink-back-3d.webp?v=1796248945": {
      width: 1254,
      height: 1254
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-pink-front-3d.webp?v=1796248945": {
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
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-black-back.webp?v=1796248945": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-black-front.webp?v=1796248945": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-caramel-back.webp?v=1796248945": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-caramel-front.webp?v=1796248945": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-dark-gray-back.webp?v=1796248945": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-dark-gray-front.webp?v=1796248945": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-khaki-back.webp?v=1796248945": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-khaki-front.webp?v=1796248945": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-light-purple-back.webp?v=1796248945": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-light-purple-front.webp?v=1796248945": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-pink-back.webp?v=1796248945": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-pink-front.webp?v=1796248945": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-black-back.webp?v=1796248945": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-black-front.webp?v=1796248945": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-gray-apricot-back.webp?v=1796248945": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-gray-apricot-front.webp?v=1796248945": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-pink-back.webp?v=1796248945": {
      width: 724,
      height: 1086
    },
    "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-pink-front.webp?v=1796248945": {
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
  var wh = Lh;
  function yh(e, a) {
    let t = a;
    return e === "img" && t && typeof t.src == "string" && wh[t.src] ? { ...wh[t.src], ...t } : t;
  }
  var n = (e, a, t) => (0, ye.jsx)(e, yh(e, a), t), y = (e, a, t) => (0, ye.jsxs)(e, yh(e, a), t);

  // shopify/runtime/router.tsx
  function Jr(e) {
    if (!e.startsWith("/") || e.startsWith("//")) return e;
    let a = new URL(e, "https://wonof1.com"), t = a.pathname.split("/").filter(Boolean);
    return t[0] === "product" && t[2] ? (a.pathname = "/products/" + t[2], a.searchParams.set("department", t[1])) : ["men", "women", "unisex"].includes(t[0]) && (a.pathname = "/pages/" + t[0], t[1] && a.searchParams.set("category", decodeURIComponent(t[1]))), a.pathname + a.search + a.hash;
  }
  function $r(e) {
    let a = /^\/pages\/(men|women|unisex)$/.exec(e.pathname);
    if (a) return "/" + a[1] + (e.searchParams.get("category") ? "/" + encodeURIComponent(e.searchParams.get("category")) : "");
    let t = /^\/(?:pages\/shop-|products\/)([^/]+)$/.exec(e.pathname);
    if (t) {
      let l = me.find((s) => s.id === t[1]), o = e.searchParams.get("department"), u = l?.audience === "Unisex" && ["men", "women", "unisex"].includes(o ?? "") ? o : l?.audience.toLowerCase();
      return l ? `/product/${u}/${l.id}` : "/";
    }
    return "/";
  }
  var en = (0, du.createContext)({ path: "/", router: { push() {
  } } });
  function bh({ path: e, router: a, children: t }) {
    return /* @__PURE__ */ n(en.Provider, { value: { path: e, router: a }, children: t });
  }
  var xh = () => (0, du.useContext)(en).path, an = () => (0, du.useContext)(en).router;
  function _({ href: e, children: a, onClick: t, prefetch: l, scroll: o, replace: u, ...s }) {
    let f = an();
    return /* @__PURE__ */ n("a", { ...s, href: Jr(e), "data-store-route": e, onClick: (i) => {
      t?.(i), !(i.defaultPrevented || i.button !== 0 || i.metaKey || i.ctrlKey || i.shiftKey || i.altKey || s.target === "_blank" || !e.startsWith("/") || e.startsWith("//")) && /^\/(?:$|#|men(?:\/|$)|women(?:\/|$)|unisex(?:\/|$)|product\/)/.test(e) && (i.preventDefault(), f.push(e, { scroll: o }));
    }, children: a });
  }

  // src/components/storefront/useProductTransitions.ts
  var on = re(ie());

  // src/components/storefront/motion.ts
  var ao = "cubic-bezier(.22,.8,.2,1)";
  function xa() {
    return typeof window > "u" ? !1 : matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("reduced") || new URLSearchParams(location.search).get("motion") === "reduce";
  }
  var Et = () => xa() ? "instant" : "smooth";

  // src/components/storefront/useProductTransitions.ts
  var Se, ef = /* @__PURE__ */ new Map();
  var af = xa, Ht = 0.6, Ih = `inset(${Ht}% ${Ht}% ${Ht}% ${Ht}%)`, sn = ".product-gallery img, .gallery img";
  function Sh(e, a) {
    let t = e.split("/").filter(Boolean), l = a.split("/").filter(Boolean);
    return e !== a && ["men", "women"].includes(t[0]) && t[0] === l[0] && t.length <= 2 && l.length <= 2;
  }
  function to(e) {
    let a = e.getBoundingClientRect(), l = (getComputedStyle(e).objectFit === "cover" ? Math.max : Math.min)(a.width / e.naturalWidth, a.height / e.naturalHeight), o = e.naturalWidth * l, u = e.naturalHeight * l;
    return { x: a.x + (a.width - o) / 2, y: a.y + (a.height - u) / 2, width: o, height: u };
  }
  function tn() {
    let e = Array.from(document.querySelectorAll(sn)), a = e[0] || null, t = 0;
    for (let l of e) {
      if (!l.naturalWidth) continue;
      let o = to(l), u = Math.max(0, Math.min(innerHeight, o.y + o.height) - Math.max(0, o.y)) * Math.max(0, Math.min(innerWidth, o.x + o.width) - Math.max(0, o.x));
      u > t && (t = u, a = l);
    }
    return a;
  }
  function un(e) {
    if (e.hasAttribute("data-rail-product")) {
      let l = e.closest(".clothing-rail"), o = l?.querySelector('.shoot-rail-item[aria-pressed="true"]');
      return o?.querySelector(".garment-rotation-poster") || o?.querySelector(".shoot-rail-face:not(.shoot-rail-back) img") || l?.querySelector('[data-rail-visible="true"] img') || null;
    }
    if (e.hasAttribute("data-quarterzip-product"))
      return e.closest(".qz-showcase")?.querySelector(".qz-worn") || null;
    let a = e.closest(".product-card")?.querySelector(".picture") || e, t = a.matches(":hover") ? a.querySelector("img.card-back") : null;
    return t?.complete && t.naturalWidth ? t : a.querySelector("img");
  }
  function ln(e, a) {
    let t = e.closest(".picture, .gallery, .rail-face, .product-photo")?.getBoundingClientRect();
    if (!t) return Ih;
    let l = Math.max(Ht, Math.max(0, t.top - a.y) / a.height * 100), o = Math.max(Ht, Math.max(0, a.x + a.width - t.right) / a.width * 100), u = Math.max(Ht, Math.max(0, a.y + a.height - t.bottom) / a.height * 100), s = Math.max(Ht, Math.max(0, t.left - a.x) / a.width * 100);
    return e.closest(".rail-face") && (e.style.clipPath === "inset(0px 50% 0px 0px)" && (o = Math.max(o, 50)), e.style.clipPath === "inset(0px 0px 0px 50%)" && (s = Math.max(s, 50))), `inset(${l}% ${o}% ${u}% ${s}%)`;
  }
  var Ch = null, ol;
  function DL(e, a) {
    Se?.cancel();
    let t = to(e), l = document.createElement("img");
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
    let s = [], f = null, i = null, d = "", L = !1, g = !1, c = () => {
      if (!L) {
        L = !0, s.forEach((b) => b.cancel()), l.remove(), o.remove(), i?.remove(), f && (f.style.visibility = d), clearTimeout(m), Se?.cancel === c && (Se = void 0);
        for (let b of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(b, c);
      }
    }, m = window.setTimeout(c, 2500);
    for (let b of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(b, c, { passive: !0, once: !0 });
    Se = { href: a, cancel: c, arrive: async () => {
      if (g || L) return;
      if (g = !0, window.scrollTo({ top: 0, behavior: "instant" }), f = document.querySelector(sn), !f) {
        c();
        return;
      }
      if (d = f.style.visibility, f.style.visibility = "hidden", await f.decode().catch(() => {
      }), L || !f.naturalWidth) {
        c();
        return;
      }
      let b = to(f), x = Math.min(b.width / (t.width * 0.5), b.height / (t.height * 0.4)), A = b.x + b.width / 2 - t.width * 0.5 * x - t.x, p = b.y + b.height / 2 - t.height * 0.36 * x - t.y, r = `translate(${A}px,${p}px) scale(${x})`;
      s.push(l.animate([
        { transform: "none", clipPath: "inset(0% 0% 0% 0%)" },
        { transform: r, clipPath: "inset(16% 25% 44% 25%)" }
      ], { duration: 850, easing: "cubic-bezier(.4,0,.16,1)", fill: "forwards" })), s.push(l.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 590, duration: 140, fill: "forwards" })), i = document.createElement("img"), i.src = f.currentSrc, i.alt = "", i.dataset.productTransition = "incoming", Object.assign(i.style, { position: "fixed", left: `${b.x}px`, top: `${b.y}px`, width: `${b.width}px`, height: `${b.height}px`, objectFit: "contain", zIndex: "91", pointerEvents: "none" }), document.body.append(i), s.push(o.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 80, duration: 460, easing: "ease-in-out", fill: "forwards" }));
      let h = i.animate([{ clipPath: "inset(0 0 100% 0)", transform: "scale(.98)" }, { clipPath: "inset(0 0 0% 0)", transform: "scale(1)" }], { delay: 460, duration: 440, easing: ao, fill: "both" });
      s.push(h), h.finished.then(c, c);
    } };
  }
  function BL() {
    Se?.cancel(), ol = void 0;
  }
  function kh(e) {
    Ah("/", e);
  }
  function Ah(e, a) {
    if (BL(), af()) {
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
    let d = !1, L = [], g = () => {
      d || (d = !0, f.remove(), L.forEach((m) => m.cancel()), clearTimeout(c), Se?.cancel === g && (Se = void 0), window.removeEventListener("wheel", g), window.removeEventListener("touchstart", g));
    }, c = window.setTimeout(g, 1800);
    window.addEventListener("wheel", g, { passive: !0, once: !0 }), window.addEventListener("touchstart", g, { passive: !0, once: !0 }), Se = { href: e, cancel: g, arrive: () => {
      window.scrollTo({ top: 0, behavior: "instant" }), requestAnimationFrame(() => {
        if (d) return;
        let m = document.querySelector("#main .hero") || document.getElementById("main"), b = u === "curtain" ? 760 : u === "home" ? 700 : 540, x = ao, A = u === "home" ? [{ transform: "scale(1.09)", opacity: 0.55 }, { transform: "none", opacity: 1 }] : u === "curtain" ? [{ transform: "translateY(65px) scale(.97)" }, { transform: "none" }] : u === "rise" ? [{ transform: "translateY(80px)", opacity: 0.4 }, { transform: "none", opacity: 1 }] : [{ transform: `translateX(${s * 70}px)`, opacity: 0.5 }, { transform: "none", opacity: 1 }], p = u === "curtain" ? [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }] : u === "home" ? [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.94) translateY(30px)" }] : u === "rise" ? [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-65px)" }] : [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-s * 100}px)` }];
        m && L.push(m.animate(A, { duration: b, easing: x }));
        let r = f.animate(p, { duration: b, easing: x, fill: "forwards" });
        L.push(r), r.finished.then(g, g);
      });
    } }, a();
  }
  function vh(e, a, t, l, o) {
    if (Se?.cancel(), !e.naturalWidth || af()) return;
    let u = o || to(e), s = o ? Ih : ln(e, u), f = document.createElement("img");
    f.src = e.currentSrc, f.alt = "", f.dataset.productTransition = l ? "return" : "image", f.setAttribute("aria-hidden", "true"), Object.assign(f.style, { position: "fixed", left: u.x + "px", top: u.y + "px", width: u.width + "px", height: u.height + "px", objectFit: "contain", clipPath: s, mixBlendMode: "multiply", zIndex: "90", pointerEvents: "none", transformOrigin: "top left", willChange: "transform,opacity,clip-path" });
    let i = document.createElement("div");
    i.dataset.productTransition = "veil", i.setAttribute("aria-hidden", "true"), Object.assign(i.style, { position: "fixed", inset: "0", background: "white", zIndex: "80", pointerEvents: "none" }), document.body.append(i, f), i.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 140, fill: "forwards" });
    let d = null, L = null, g = "", c = null, m = [], b = !1, x = !1, A = () => {
      if (!b) {
        b = !0, m.forEach((r) => r.cancel()), i.getAnimations().forEach((r) => r.cancel()), i.remove(), f.remove(), c?.remove(), L && (L.style.visibility = g), Se?.cancel === A && (Se = void 0), clearTimeout(p);
        for (let r of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(r, A);
      }
    }, p = window.setTimeout(A, 1800);
    for (let r of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(r, A, { passive: !0, once: !0 });
    Se = {
      href: a,
      cancel: A,
      arrive: async () => {
        if (x || b) return;
        x = !0;
        let r = ef.get(t);
        l ? r?.pathname === a && window.scrollTo({ top: r.scroll, behavior: "instant" }) : window.scrollTo({ top: 0, behavior: "instant" });
        let h = l ? Array.from(document.querySelectorAll("main a[href]")).find((w) => w.getAttribute("data-store-route") === t && (w.querySelector("img") || w.hasAttribute("data-rail-product"))) : null;
        d = l ? h ? un(h) : null : document.querySelector(sn), d && (L = d, g = L.style.visibility, L.style.visibility = "hidden", await d.decode().catch(() => {
        })), requestAnimationFrame(() => requestAnimationFrame(() => {
          if (b) return;
          let w = d?.naturalWidth ? to(d) : null, M = w && w.y < innerHeight && w.y + w.height > 0;
          if (i.getAnimations().forEach((I) => I.cancel()), m.push(i.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: "ease-out", fill: "forwards" })), M && d && d.currentSrc !== f.src) {
            c = document.createElement("img"), c.src = d.currentSrc, c.alt = "", c.dataset.productTransition = "incoming", c.setAttribute("aria-hidden", "true"), Object.assign(c.style, { position: "fixed", left: w.x + "px", top: w.y + "px", width: w.width + "px", height: w.height + "px", objectFit: "contain", clipPath: ln(d, w), mixBlendMode: "multiply", zIndex: "91", pointerEvents: "none", willChange: "transform,opacity" }), document.body.append(c), m.push(f.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-8px) scale(.985)" }], { duration: 260, easing: "ease-out", fill: "forwards" }));
            let I = c.animate([{ opacity: 0, transform: "translateY(12px) scale(.985)" }, { opacity: 1, transform: "none" }], { delay: 90, duration: 450, easing: ao, fill: "both" });
            m.push(I), I.finished.then(A, A);
            return;
          }
          let B = f.animate([
            { transform: "translate(0,0) scale(1)", opacity: 1, clipPath: s },
            M && d ? { transform: "translate(" + (w.x - u.x) + "px," + (w.y - u.y) + "px) scale(" + w.width / u.width + ")", opacity: 1, clipPath: ln(d, w) } : { transform: "translateY(24px) scale(.94)", opacity: 0 }
          ], { duration: l ? 620 : 580, easing: ao, fill: "forwards" });
          m.push(B), B.finished.then(A, A);
        }));
      }
    };
  }
  function Mh(e, a) {
    return (0, on.useLayoutEffect)(() => {
      let t = Ch ?? e, l = Sh(t, e);
      if (Ch = e, l && !af() && document.querySelectorAll(".products .product-card").forEach((o, u) => {
        o.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], {
          duration: 380,
          delay: Math.min(u, 5) * 35,
          easing: ao,
          fill: "backwards"
        });
      }), Se && e !== Se.href && Se.cancel(), !Se && ol && !e.startsWith("/product/") && vh(ol.image, e, ol.path, !0, ol.rect), Se) Se.arrive();
      else if (t.startsWith("/product/") && !e.startsWith("/product/")) {
        let o = ef.get(t);
        o?.pathname === e && window.scrollTo({ top: o.scroll, behavior: "instant" });
      } else t !== e && e.startsWith("/product/") && window.scrollTo({ top: 0, behavior: "instant" });
      if (!e.startsWith("/product/")) {
        ol = void 0;
        return;
      }
    }, [e]), (0, on.useLayoutEffect)(() => {
      if (!e.startsWith("/product/")) return;
      let t = () => {
        let s = tn();
        s?.naturalWidth && (ol = { path: e, image: s, rect: to(s) });
      };
      t();
      let l = tn(), o = !0;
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
      u.startsWith("/product/") && !e.startsWith("/product/") && ef.set(u, { pathname: e, scroll: window.scrollY });
      let s = e.startsWith("/product/") && !u.startsWith("/product/");
      if (af()) {
        (s && ef.get(e)?.pathname === u || u.startsWith("/product/")) && (t.preventDefault(), a.push(o, { scroll: !1 }));
        return;
      }
      if (l.hasAttribute("data-quarterzip-product")) {
        let i = un(l);
        if (i?.naturalWidth) {
          t.preventDefault(), DL(i, u), a.push(o, { scroll: !1 });
          return;
        }
      }
      if (Sh(e, u)) {
        t.preventDefault(), a.push(o, { scroll: !1 });
        return;
      }
      let f = s ? tn() : un(l);
      if (t.preventDefault(), l.classList.contains("brand") || !f?.naturalWidth || !s && !u.startsWith("/product/")) {
        Ah(u, () => a.push(o, { scroll: !1 }));
        return;
      }
      vh(f, u, s ? e : u, s), a.push(o, { scroll: !1 });
    };
  }

  // src/components/storefront/HolidayBanner.tsx
  var tf = re(ie());
  var RL = 14, Th = "wo1-holiday-banner-dismissed";
  function OL(e) {
    let a = new Date(e, 11, 25 - RL);
    return a.setHours(23, 59, 59, 999), a;
  }
  function Dh() {
    let [e, a] = (0, tf.useState)(null);
    if ((0, tf.useEffect)(() => {
      let u = /* @__PURE__ */ new Date(), s = OL(u.getFullYear()), f = !1;
      try {
        f = localStorage.getItem(Th) === String(u.getFullYear());
      } catch {
      }
      if (f || u.getMonth() < 10 || u > s) return;
      let i = new Date(u.getFullYear(), u.getMonth(), u.getDate()), d = Math.round((new Date(s.getFullYear(), s.getMonth(), s.getDate()).getTime() - i.getTime()) / 864e5);
      a({ cutoff: s, daysLeft: d });
    }, []), !e) return null;
    let t = e.cutoff.toLocaleDateString("en-CA", { weekday: "short", month: "short", day: "numeric" }), l = e.daysLeft === 0 ? "Last day" : e.daysLeft === 1 ? "1 day left" : `${e.daysLeft} days left`;
    return /* @__PURE__ */ y("aside", { className: "holiday-banner", "aria-label": "Holiday shipping", children: [
      /* @__PURE__ */ y("p", { children: [
        "Order by ",
        /* @__PURE__ */ n("strong", { children: t }),
        " to get it before Christmas",
        /* @__PURE__ */ y("span", { className: "holiday-banner-left", children: [
          /* @__PURE__ */ n("span", { "aria-hidden": "true", children: " \xB7 " }),
          l
        ] })
      ] }),
      /* @__PURE__ */ n("button", { type: "button", "aria-label": "Dismiss holiday shipping notice", onClick: () => {
        try {
          localStorage.setItem(Th, String(e.cutoff.getFullYear()));
        } catch {
        }
        a(null);
      }, children: "\xD7" })
    ] });
  }

  // src/components/storefront/SignupPopup.tsx
  var ra = re(ie());

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  var lf = re(ie(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
  var Bh = (e) => e?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

  // node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
  function Rh(e, a, t = []) {
    if (a == null)
      throw new Error("[lucide]: iconNode is required when icon name is used");
    return {
      name: Bh(e),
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
  var Eh = (e) => {
    let a = Oh(e);
    return a.charAt(0).toUpperCase() + a.slice(1);
  };

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var pu = re(ie(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
  var cu = (...e) => e.filter((a, t, l) => !!a && a.trim() !== "" && l.indexOf(a) === t).join(" ").trim();

  // node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
  var qt = {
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
  function fn(e) {
    return e != null;
  }
  function Hh(e, a = {}) {
    let t = a.attributeNames ?? {}, l = (c) => t[c] ?? c, o = e.size ?? e.width ?? qt.width, u = e.size ?? e.height ?? qt.height, s = e.aliases?.filter((c) => typeof c == "string" && c.trim() !== "").map((c) => `lucide-${c}`) ?? [], f = [...e.name ? [`lucide-${e.name}`] : [], ...s], i = a.className?.split(" ").filter(Boolean) ?? [], d = a.includeDefaultClasses === !1 ? cu(...i) : cu("lucide", ...f, ...i), L = a.absoluteStrokeWidth ? Number(a.strokeWidth ?? qt["stroke-width"]) * Number(e.size ?? e.width ?? qt.width) / Number(a.size ?? a.width ?? qt.width) : a.strokeWidth ?? qt["stroke-width"];
    return [
      "svg",
      {
        ...Object.entries(qt).reduce((c, [m, b]) => (c[l(m)] = b, c), {}),
        ..."color" in a && a.color && {
          [l("stroke")]: a.color
        },
        ..."size" in a && fn(a.size) && {
          [l("width")]: a.size,
          [l("height")]: a.size
        },
        ..."width" in a && fn(a.width) && {
          [l("width")]: a.width
        },
        ..."height" in a && fn(a.height) && {
          [l("height")]: a.height
        },
        [l("stroke-width")]: L,
        ...d && {
          [l("class")]: d
        },
        [l("viewBox")]: `0 0 ${o} ${u}`,
        ...a.hasA11yProp === !1 ? {
          [l("aria-hidden")]: "true"
        } : {},
        ..."attributes" in a && a.attributes
      },
      e.node.map((c) => {
        let [m, b, x] = c, A = a.nonScalingStroke ? { [l("vector-effect")]: "non-scaling-stroke", ...b } : b;
        return x ? [m, A, x] : [m, A];
      })
    ];
  }

  // node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
  function qh(e, a = {}) {
    return Hh(e, {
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
  var zh = (e) => {
    for (let a in e)
      if (a.startsWith("aria-") || a === "role" || a === "title")
        return !0;
    return !1;
  };

  // node_modules/lucide-react/dist/esm/context.mjs
  var lo = re(ie(), 1);
  var EL = (0, lo.createContext)({});
  var Uh = () => (0, lo.useContext)(EL);

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var Nh = (0, pu.forwardRef)(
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
      iconNode: d = [],
      icon: L = {
        node: d,
        aliases: [],
        size: 24
      },
      ...g
    }, c) => {
      let {
        size: m = 24,
        strokeWidth: b = 2,
        absoluteStrokeWidth: x = !1,
        nonScalingStroke: A = !1,
        color: p = "currentColor",
        className: r = ""
      } = Uh() ?? {}, h = !!i || zh(g), [w, M, B = []] = qh(L, {
        color: e ?? p,
        width: t ?? a ?? m,
        height: l ?? a ?? m,
        strokeWidth: o ?? b,
        absoluteStrokeWidth: u ?? x,
        nonScalingStroke: s ?? A,
        className: cu(r, f),
        hasA11yProp: h,
        attributes: g
      });
      return (0, pu.createElement)(
        w,
        {
          ref: c,
          ...M
        },
        [
          ...B.map(([I, D]) => (0, pu.createElement)(I, D)),
          ...Array.isArray(i) ? i : [i]
        ]
      );
    }
  );

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  function oo(e, a = [], t = []) {
    let l = typeof e == "string" ? Rh(e, a, t) : e, o = (0, lf.forwardRef)(
      ({ className: u, ...s }, f) => (0, lf.createElement)(Nh, {
        ref: f,
        icon: l,
        className: u,
        ...s
      })
    );
    return l.name && (o.displayName = Eh(l.name)), o;
  }

  // node_modules/lucide-react/dist/esm/icons/pause.mjs
  var Ph = {
    name: "pause",
    size: 24,
    node: [
      ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
      ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
    ]
  };
  Ph.node;
  var mu = oo(Ph);

  // node_modules/lucide-react/dist/esm/icons/play.mjs
  var Fh = {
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
  Fh.node;
  var hu = oo(Fh);

  // node_modules/lucide-react/dist/esm/icons/x.mjs
  var Gh = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  Gh.node;
  var qa = oo(Gh);

  // src/components/storefront/SignupPopup.tsx
  var _h = "https://app.kit.com/forms/9810222/subscriptions", Xh = { name: "fields[first_drop_offer]", value: "10_percent" }, HL = new Date(2026, 11, 2), of = "wo1-signup-popup", qL = 14, zL = 12e3;
  function UL() {
    try {
      return JSON.parse(localStorage.getItem(of) || "null");
    } catch {
      return null;
    }
  }
  function rn(e) {
    try {
      localStorage.setItem(of, JSON.stringify(e));
    } catch {
    }
  }
  function NL() {
    let e = document.getElementById("shopify-pc__banner");
    return !!e && e.getBoundingClientRect().height > 0 && getComputedStyle(e).visibility !== "hidden";
  }
  var PL = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-signup-rack-v2.webp?v=1796112715";
  function Vh() {
    let e = (0, ra.useId)(), a = (0, ra.useRef)(null), t = (0, ra.useRef)(null), [l, o] = (0, ra.useState)(!1), [u, s] = (0, ra.useState)("idle"), [f, i] = (0, ra.useState)(""), [d, L] = (0, ra.useState)("");
    (0, ra.useEffect)(() => {
      let m = new URLSearchParams(location.search).get("signup") === "preview";
      if (!m) {
        if (/* @__PURE__ */ new Date() < HL) return;
        let h = UL();
        if (h?.state === "subscribed" || h?.state === "dismissed" && h.until > Date.now()) return;
        try {
          if (sessionStorage.getItem(of)) return;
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
            sessionStorage.setItem(of, "shown");
          } catch {
          }
          o(!0), r();
        }
      }, A = () => {
        (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight > 0.5 && x();
      }, p = window.setTimeout(x, m ? 400 : zL);
      window.addEventListener("scroll", A, { passive: !0 });
      let r = () => {
        window.clearTimeout(p), window.removeEventListener("scroll", A);
      };
      return r;
    }, []), (0, ra.useEffect)(() => {
      let m = a.current;
      if (!(!m || !l))
        return m.showModal(), t.current?.focus({ preventScroll: !0 }), () => m.close();
    }, [l]);
    let g = () => {
      u !== "done" && rn({ state: "dismissed", until: Date.now() + qL * 864e5 }), o(!1);
    };
    async function c(m) {
      if (m.preventDefault(), u !== "sending") {
        s("sending"), i("");
        try {
          let b = await fetch(_h, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(m.currentTarget) }), x = await b.json().catch(() => ({}));
          if (x.status === "quarantined" && typeof x.url == "string" && x.url.startsWith("https://app.kit.com/")) {
            L(x.url), s("verify"), window.open(x.url, "_blank", "noopener");
            return;
          }
          if (!b.ok || x.status !== "success") throw new Error(x.errors?.messages?.[0] || "That email didn't go through. Check it and try again.");
          rn({ state: "subscribed" }), s("done");
        } catch (b) {
          i(b instanceof Error && b.message !== "Failed to fetch" ? b.message : "Couldn't join right now. Please try again in a moment."), s("error");
        }
      }
    }
    return l ? /* @__PURE__ */ y("dialog", { ref: a, className: "signup-popup", "aria-labelledby": `${e}-title`, onCancel: (m) => {
      m.preventDefault(), g();
    }, onClick: (m) => {
      if (m.target !== m.currentTarget) return;
      let b = m.currentTarget.getBoundingClientRect();
      (m.clientX < b.left || m.clientX > b.right || m.clientY < b.top || m.clientY > b.bottom) && g();
    }, children: [
      /* @__PURE__ */ n("div", { className: "signup-photo", children: /* @__PURE__ */ n("img", { src: PL, alt: "" }) }),
      /* @__PURE__ */ y("div", { className: "signup-body", children: [
        /* @__PURE__ */ n("button", { type: "button", className: "signup-close", "aria-label": "Close", onClick: g, children: /* @__PURE__ */ n(qa, { size: 18, strokeWidth: 1.6 }) }),
        u === "verify" ? /* @__PURE__ */ y("div", { className: "signup-done", "aria-live": "polite", children: [
          /* @__PURE__ */ n("p", { className: "signup-kicker", children: "One more step" }),
          /* @__PURE__ */ n("h2", { id: `${e}-title`, children: "Confirm it\u2019s you." }),
          /* @__PURE__ */ n("p", { className: "signup-text", children: "Our email provider needs a quick check before adding you. Finish it in the new tab and your 10% code will follow." }),
          /* @__PURE__ */ n("a", { className: "signup-submit signup-link", href: d, target: "_blank", rel: "noopener", onClick: () => {
            rn({ state: "subscribed" });
          }, children: "Finish signing up" })
        ] }) : u === "done" ? /* @__PURE__ */ y("div", { className: "signup-done", "aria-live": "polite", children: [
          /* @__PURE__ */ n("p", { className: "signup-kicker", children: "You\u2019re on the list" }),
          /* @__PURE__ */ n("h2", { id: `${e}-title`, children: "Check your inbox." }),
          /* @__PURE__ */ n("p", { className: "signup-text", children: "Your 10% code is on its way. It works on your first order." }),
          /* @__PURE__ */ n("button", { type: "button", className: "signup-submit", onClick: () => o(!1), children: "Keep shopping" })
        ] }) : /* @__PURE__ */ y("form", { action: _h, method: "post", onSubmit: c, children: [
          /* @__PURE__ */ n("input", { type: "hidden", name: Xh.name, value: Xh.value }),
          /* @__PURE__ */ n("p", { className: "signup-kicker", children: "Won of One" }),
          /* @__PURE__ */ n("h2", { id: `${e}-title`, children: "10% off your first order" }),
          /* @__PURE__ */ n("p", { className: "signup-text", children: "Join the list for new drops, restocks and early access. We\u2019ll email your code." }),
          /* @__PURE__ */ n("label", { className: "signup-sr", htmlFor: `${e}-email`, children: "Email address" }),
          /* @__PURE__ */ y("div", { className: "signup-field", children: [
            /* @__PURE__ */ n("input", { ref: t, id: `${e}-email`, type: "email", name: "email_address", autoComplete: "email", maxLength: 320, placeholder: "Email address", required: !0, "aria-describedby": `${e}-consent` }),
            /* @__PURE__ */ n("button", { type: "submit", className: "signup-submit", disabled: u === "sending", children: u === "sending" ? "Joining\u2026" : "Join" })
          ] }),
          /* @__PURE__ */ y("label", { id: `${e}-consent`, className: "signup-consent", children: [
            /* @__PURE__ */ n("input", { type: "checkbox", required: !0 }),
            /* @__PURE__ */ n("span", { children: "I agree to receive marketing emails from WON OF ONE. I can unsubscribe at any time." })
          ] }),
          u === "error" && /* @__PURE__ */ n("p", { className: "signup-error", role: "alert", children: f }),
          /* @__PURE__ */ n("button", { type: "button", className: "signup-skip", onClick: g, children: "No thanks" })
        ] })
      ] })
    ] }) : null;
  }

  // src/components/storefront/MobileMenu.tsx
  var uf = re(ie());
  function Wh({ open: e, close: a, groups: t }) {
    let l = (0, uf.useRef)(null);
    return (0, uf.useEffect)(() => {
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
    }, [e, a]), /* @__PURE__ */ y("dialog", { ref: l, className: "mobile-drawer", "aria-label": "Shop menu", onCancel: a, onClick: (o) => {
      if (o.target === o.currentTarget) {
        let u = o.currentTarget.getBoundingClientRect();
        (o.clientX < u.left || o.clientX > u.right) && a();
      }
    }, children: [
      /* @__PURE__ */ y("div", { className: "drawer-top", children: [
        /* @__PURE__ */ n("span", { children: "WON OF ONE" }),
        /* @__PURE__ */ y("button", { onClick: a, "aria-label": "Close menu", autoFocus: !0, children: [
          "Close ",
          /* @__PURE__ */ n("span", { "aria-hidden": "true", children: "\xD7" })
        ] })
      ] }),
      /* @__PURE__ */ n("nav", { "aria-label": "Mobile shop departments", className: "drawer-departments", children: t.map((o) => /* @__PURE__ */ y("details", { name: "shop-department", children: [
        /* @__PURE__ */ y("summary", { children: [
          o.label,
          /* @__PURE__ */ n("span", { "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ y("div", { className: "drawer-links", children: [
          /* @__PURE__ */ y(_, { href: o.href, onClick: a, children: [
            "Shop all ",
            o.label.toLowerCase(),
            " "
          ] }),
          o.links.map((u) => /* @__PURE__ */ n(_, { href: u.href, onClick: a, children: u.label }, u.href))
        ] })
      ] }, o.label)) }),
      /* @__PURE__ */ y("div", { className: "drawer-bottom", children: [
        /* @__PURE__ */ n(_, { href: "/#top", onClick: a, children: "Home" }),
        /* @__PURE__ */ n("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "Instagram" })
      ] })
    ] });
  }

  // src/components/storefront/InstagramFeed.tsx
  var za = re(ie());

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
  function Yh() {
    let e = (0, za.useRef)(null), a = (0, za.useRef)(null), t = (0, za.useRef)(!1), l = (0, za.useRef)(!1), o = (0, za.useRef)(!1), [u, s] = (0, za.useState)(!1), f = (i) => {
      let d = e.current;
      if (!d) return;
      let L = (d.firstElementChild?.getBoundingClientRect().width || 280) + 6, g = d.scrollWidth - d.clientWidth, c = i > 0 && d.scrollLeft >= g - 3 ? 0 : i < 0 && d.scrollLeft <= 3 ? g : Math.min(g, Math.max(0, d.scrollLeft + i * L));
      d.scrollTo({ left: c, behavior: Et() });
    };
    return (0, za.useEffect)(() => {
      let i = new IntersectionObserver(([p]) => {
        o.current = p.isIntersecting;
      }, { threshold: 0.25 });
      a.current && i.observe(a.current);
      let d = e.current;
      if (!d) {
        i.disconnect();
        return;
      }
      let L = 0, g = d.scrollLeft, c = 0, m = 0, b = () => {
        let p = d.children[0];
        L = d.children[uo.length].offsetLeft - p.offsetLeft, g = d.scrollLeft;
      }, x = new ResizeObserver(b);
      x.observe(d), b();
      let A = (p) => {
        let r = c ? Math.min(p - c, 64) : 0;
        c = p, !u && o.current && !t.current && !l.current && !document.hidden && !xa() && L > 0 ? (g = (g + r * 0.025) % L, d.scrollLeft = g) : g = d.scrollLeft, m = requestAnimationFrame(A);
      };
      return m = requestAnimationFrame(A), () => {
        i.disconnect(), x.disconnect(), cancelAnimationFrame(m);
      };
    }, [u]), /* @__PURE__ */ y("section", { ref: a, className: "instagram-section", "aria-labelledby": "instagram-title", "aria-roledescription": "carousel", onPointerEnter: () => {
      t.current = !0;
    }, onPointerLeave: () => {
      t.current = !1;
    }, onFocusCapture: () => {
      l.current = !0;
    }, onBlurCapture: (i) => {
      i.currentTarget.contains(i.relatedTarget) || (l.current = !1);
    }, children: [
      /* @__PURE__ */ y("div", { className: "instagram-heading", children: [
        /* @__PURE__ */ n("h2", { id: "instagram-title", children: /* @__PURE__ */ n("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "@wo1_padel " }) }),
        /* @__PURE__ */ y("div", { className: "instagram-actions", children: [
          /* @__PURE__ */ n("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "Follow on Instagram" }),
          /* @__PURE__ */ y("div", { className: "instagram-arrows", children: [
            /* @__PURE__ */ n("button", { className: "round-control instagram-pause", "aria-label": u ? "Play Instagram carousel" : "Pause Instagram carousel", onClick: () => s((i) => !i), children: u ? /* @__PURE__ */ n(hu, { "aria-hidden": "true", size: 14, strokeWidth: 1.75 }) : /* @__PURE__ */ n(mu, { "aria-hidden": "true", size: 14, strokeWidth: 1.75 }) }),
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
      }, children: [...uo, ...uo].map((i, d) => /* @__PURE__ */ y("a", { "aria-hidden": d >= uo.length ? !0 : void 0, tabIndex: d >= uo.length ? -1 : void 0, href: i.href, target: "_blank", rel: "noopener noreferrer", className: "instagram-post", "aria-label": `${i.alt}, view on Instagram`, children: [
        /* @__PURE__ */ n("img", { src: i.image, alt: i.alt, width: 640, height: 800, loading: "lazy", decoding: "async" }),
        /* @__PURE__ */ n("span", { className: "instagram-open", "aria-hidden": "true", children: "View on Instagram" })
      ] }, i.href + d)) })
    ] });
  }

  // src/components/storefront/PurchaseOptions.tsx
  var ul = re(ie());

  // src/components/storefront/BagDrawer.tsx
  var _e = re(ie());
  var Kh = 2e4, sf = () => window.dispatchEvent(new Event("wo1:bag-open")), GL = {
    "T-shirts": ["Shorts", "Leggings", "Quarter-zips", "Sweatpants"],
    "Boxy tees": ["Shorts", "Sweatpants", "Leggings"],
    Shorts: ["T-shirts", "Quarter-zips", "Boxy tees"],
    "Quarter-zips": ["Shorts", "T-shirts"],
    Tanks: ["Leggings", "Jackets", "Sweatpants"],
    Leggings: ["Tanks", "T-shirts", "Jackets"],
    Sweatpants: ["Jackets", "T-shirts", "Tanks"],
    Jackets: ["Sweatpants", "Leggings", "Tanks"]
  }, nn = (e) => me.find((a) => a.id === e), jh = (e) => `/product/${e.audience.toLowerCase()}/${e.id}`, _L = (e) => {
    let a = e.variants[0];
    return a.photos.find((t) => t.label.startsWith("Product"))?.src ?? a.image;
  };
  function XL(e) {
    let a = e?.items.map((s) => nn(s.handle)).find(Boolean);
    if (!e || !a) return [];
    let t = new Set(e.items.map((s) => s.handle)), l = new Set(e.items.map((s) => nn(s.handle)?.kind)), o = GL[a.kind] ?? [], u = (s) => {
      let f = o.indexOf(s.kind);
      return f < 0 ? 99 : f;
    };
    return me.filter((s) => !t.has(s.id) && !l.has(s.kind) && u(s) < 99).filter((s) => s.audience === a.audience || s.audience === "Unisex" || a.audience === "Unisex").sort((s, f) => u(s) - u(f)).filter((s, f, i) => i.findIndex((d) => d.kind === s.kind) === f).slice(0, 2);
  }
  function gu(e, a) {
    return a === "CAD" ? eo(e) : new Intl.NumberFormat("en-CA", { style: "currency", currency: a, currencyDisplay: "code" }).format(e / 100);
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
  function Zh() {
    let e = (0, _e.useRef)(null), [a, t] = (0, _e.useState)(!1), [l, o] = (0, _e.useState)(null), [u, s] = (0, _e.useState)(null), [f, i] = (0, _e.useState)(""), [d, L] = (0, _e.useState)(""), [g, c] = (0, _e.useState)(""), m = (0, _e.useCallback)(async () => {
      try {
        let v = await fetch("/cart.js", { headers: { Accept: "application/json" } });
        v.ok && o(await v.json());
      } catch {
      }
    }, []);
    (0, _e.useEffect)(() => {
      if (!window.Shopify) return;
      let v = () => {
        i(""), t(!0), m();
      }, T = () => {
        m();
      };
      return window.addEventListener("wo1:bag-open", v), window.addEventListener("wo1:cart-updated", T), () => {
        window.removeEventListener("wo1:bag-open", v), window.removeEventListener("wo1:cart-updated", T);
      };
    }, [m]);
    let b = (0, _e.useCallback)(() => t(!1), []);
    (0, _e.useEffect)(() => {
      let v = e.current;
      if (!v || !a) return;
      v.showModal();
      let T = document.body.style.overflow;
      return document.body.style.overflow = "hidden", () => {
        document.body.style.overflow = T, v.close();
      };
    }, [a]);
    async function x(v, T) {
      let H = await fetch(v, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(T)
      }), J = await H.json();
      if (!H.ok) throw new Error(J.description || "That didn't update. Please try again.");
      return J;
    }
    let A = l?.discount_codes ?? [];
    async function p(v, T) {
      if (!u) {
        s("discount"), i(""), c("");
        try {
          let H = await x("/cart/update.js", { discount: v.join(",") }), J = T ? H.discount_codes?.find((Xe) => Xe.code.toLowerCase() === T.toLowerCase()) : void 0;
          T && !J?.applicable ? (H = await x("/cart/update.js", { discount: v.filter((Xe) => Xe.toLowerCase() !== T.toLowerCase()).join(",") }), c(`\u201C${T}\u201D can't be used on this order.`)) : T && L(""), o(H);
        } catch (H) {
          c(H instanceof Error ? H.message : "That code didn't go through. Please try again.");
        } finally {
          s(null);
        }
      }
    }
    function r(v) {
      v.preventDefault();
      let T = d.trim();
      if (T) {
        if (A.some((H) => H.code.toLowerCase() === T.toLowerCase())) {
          L("");
          return;
        }
        p([...A.filter((H) => H.applicable).map((H) => H.code), T], T);
      }
    }
    async function h(v, T) {
      if (!u) {
        s(v.key), i("");
        try {
          o(await x("/cart/change.js", { id: v.key, quantity: T })), window.dispatchEvent(new Event("wo1:cart-updated"));
        } catch (H) {
          i(H instanceof Error ? H.message : "That didn't update. Please try again.");
        } finally {
          s(null);
        }
      }
    }
    if (!a) return null;
    let w = l?.items ?? [], M = XL(l), B = l?.item_count ?? 0, I = l ? Kh - l.total_price : 0, D = l?.currency === "CAD" && w.length > 0;
    return /* @__PURE__ */ y("dialog", { ref: e, className: "mobile-drawer bag-drawer", "aria-labelledby": "bag-title", onCancel: (v) => {
      v.preventDefault(), b();
    }, onClick: (v) => {
      if (v.target !== v.currentTarget) return;
      let T = v.currentTarget.getBoundingClientRect();
      (v.clientX < T.left || v.clientX > T.right || v.clientY < T.top || v.clientY > T.bottom) && b();
    }, children: [
      /* @__PURE__ */ y("div", { className: "drawer-top", children: [
        /* @__PURE__ */ y("h2", { id: "bag-title", children: [
          "Your cart",
          B > 0 && /* @__PURE__ */ y("span", { children: [
            " (",
            B,
            ")"
          ] })
        ] }),
        /* @__PURE__ */ n("button", { type: "button", onClick: b, "aria-label": "Close cart", autoFocus: !0, children: /* @__PURE__ */ n(qa, { size: 20, strokeWidth: 1.5 }) })
      ] }),
      l ? w.length ? /* @__PURE__ */ y(ye.Fragment, { children: [
        D && /* @__PURE__ */ y("div", { className: "bag-shipping", children: [
          /* @__PURE__ */ n("p", { "aria-live": "polite", children: I > 0 ? /* @__PURE__ */ y(ye.Fragment, { children: [
            "You\u2019re ",
            /* @__PURE__ */ n("strong", { children: gu(I, l.currency) }),
            " away from free shipping"
          ] }) : /* @__PURE__ */ y(ye.Fragment, { children: [
            "You\u2019ve got ",
            /* @__PURE__ */ n("strong", { children: "free shipping" })
          ] }) }),
          /* @__PURE__ */ n("div", { className: "bag-shipping-track", "aria-hidden": "true", children: /* @__PURE__ */ n("span", { style: { transform: `scaleX(${Math.min(1, Math.max(0, l.total_price / Kh))})` } }) })
        ] }),
        /* @__PURE__ */ y("div", { className: "bag-scroll", children: [
          /* @__PURE__ */ n("ul", { className: "bag-items", children: w.map((v) => {
            let T = nn(v.handle), H = (J, Xe, Ne) => T ? /* @__PURE__ */ n(_, { href: jh(T), onClick: b, className: J, tabIndex: Ne ? -1 : void 0, "aria-hidden": Ne || void 0, children: Xe }) : /* @__PURE__ */ n("a", { href: v.url, className: J, tabIndex: Ne ? -1 : void 0, "aria-hidden": Ne || void 0, children: Xe });
            return /* @__PURE__ */ y("li", { className: "bag-item", "aria-busy": u === v.key, children: [
              H("bag-image", v.image && /* @__PURE__ */ n("img", { src: WL(v.image), alt: "", loading: "lazy" }), !0),
              /* @__PURE__ */ y("div", { className: "bag-info", children: [
                H("bag-name", v.product_title),
                /* @__PURE__ */ n("p", { className: "bag-variant", children: VL(v) }),
                /* @__PURE__ */ y("div", { className: "bag-actions", children: [
                  /* @__PURE__ */ y("div", { className: "bag-quantity", role: "group", "aria-label": `Quantity, ${v.product_title}`, children: [
                    /* @__PURE__ */ n("button", { type: "button", "aria-label": "One fewer", disabled: !!u, onClick: () => h(v, v.quantity - 1), children: "\u2212" }),
                    /* @__PURE__ */ n("span", { "aria-live": "polite", children: v.quantity }),
                    /* @__PURE__ */ n("button", { type: "button", "aria-label": "One more", disabled: !!u, onClick: () => h(v, v.quantity + 1), children: "+" })
                  ] }),
                  /* @__PURE__ */ n("button", { type: "button", className: "bag-remove", disabled: !!u, onClick: () => h(v, 0), children: "Remove" })
                ] })
              ] }),
              /* @__PURE__ */ y("p", { className: "bag-price", children: [
                v.original_line_price > v.final_line_price && /* @__PURE__ */ n("s", { children: gu(v.original_line_price, l.currency) }),
                gu(v.final_line_price, l.currency)
              ] })
            ] }, v.key);
          }) }),
          f && /* @__PURE__ */ n("p", { className: "bag-error", role: "alert", children: f }),
          M.length > 0 && /* @__PURE__ */ y("section", { className: "bag-extras", "aria-labelledby": "bag-extras-title", children: [
            /* @__PURE__ */ n("h3", { id: "bag-extras-title", children: "Complete the set" }),
            /* @__PURE__ */ n("div", { children: M.map((v) => /* @__PURE__ */ y(_, { href: jh(v), onClick: b, className: "bag-extra", children: [
              /* @__PURE__ */ n("span", { className: "bag-extra-image", children: /* @__PURE__ */ n("img", { src: _L(v), alt: "", loading: "lazy" }) }),
              /* @__PURE__ */ n("span", { className: "bag-extra-name", children: v.name }),
              /* @__PURE__ */ n("span", { className: "bag-extra-price", children: eo(v.price) })
            ] }, v.id)) })
          ] })
        ] }),
        /* @__PURE__ */ y("div", { className: "bag-footer", children: [
          /* @__PURE__ */ y("form", { className: "bag-code", onSubmit: r, children: [
            /* @__PURE__ */ n("label", { className: "fit-sr-only", htmlFor: "bag-code", children: "Discount code" }),
            /* @__PURE__ */ n("input", { id: "bag-code", value: d, onChange: (v) => {
              L(v.target.value), c("");
            }, placeholder: "Discount code", autoComplete: "off", autoCapitalize: "characters", spellCheck: !1, "aria-describedby": g ? "bag-code-error" : void 0 }),
            /* @__PURE__ */ n("button", { type: "submit", disabled: !d.trim() || !!u, children: u === "discount" ? "\u2026" : "Apply" })
          ] }),
          g && /* @__PURE__ */ n("p", { id: "bag-code-error", className: "bag-code-error", role: "alert", children: g }),
          A.length > 0 && /* @__PURE__ */ n("ul", { className: "bag-codes", "aria-label": "Discount codes", children: A.map((v) => /* @__PURE__ */ y("li", { "data-applies": v.applicable, children: [
            /* @__PURE__ */ y("span", { children: [
              v.code.toUpperCase(),
              !v.applicable && /* @__PURE__ */ n("small", { children: " \xB7 not applied to these items" })
            ] }),
            /* @__PURE__ */ n("button", { type: "button", "aria-label": `Remove code ${v.code}`, disabled: !!u, onClick: () => p(A.filter((T) => T.code !== v.code).map((T) => T.code)), children: /* @__PURE__ */ n(qa, { size: 13, strokeWidth: 1.6 }) })
          ] }, v.code)) }),
          l.total_discount > 0 && /* @__PURE__ */ y("p", { className: "bag-row", children: [
            /* @__PURE__ */ n("span", { children: "Discounts" }),
            /* @__PURE__ */ y("span", { children: [
              "\u2212",
              gu(l.total_discount, l.currency)
            ] })
          ] }),
          /* @__PURE__ */ y("p", { className: "bag-row bag-subtotal", children: [
            /* @__PURE__ */ n("span", { children: "Subtotal" }),
            /* @__PURE__ */ n("strong", { children: gu(l.total_price, l.currency) })
          ] }),
          /* @__PURE__ */ n("p", { className: "bag-note", children: "Shipping and taxes calculated at checkout." }),
          /* @__PURE__ */ n("a", { className: "buy-link bag-checkout", href: "/checkout", children: "Checkout" }),
          /* @__PURE__ */ n("a", { className: "bag-view", href: "/cart", children: "View full cart" })
        ] })
      ] }) : /* @__PURE__ */ y("div", { className: "bag-empty", children: [
        /* @__PURE__ */ n("p", { children: "Your cart is empty." }),
        /* @__PURE__ */ y("div", { children: [
          /* @__PURE__ */ n(_, { className: "buy-link", href: "/men", onClick: b, children: "Shop men" }),
          /* @__PURE__ */ n(_, { className: "buy-link", href: "/women", onClick: b, children: "Shop women" })
        ] })
      ] }) : /* @__PURE__ */ n("p", { className: "bag-loading", children: "Loading\u2026" })
    ] });
  }

  // src/components/storefront/SizeGuide.tsx
  var ke = re(ie());

  // src/components/storefront/size-guides.ts
  var Lu = {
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
  Lu.w04 = Lu.w03;
  var Qh = (e, a) => a === "in" ? e * 2.54 : e, dn = (e, a) => a === "in" ? e / 2.54 : e;
  function Jh(e, a, t) {
    if (e.compare.some((s) => !Number.isFinite(a[s]) || a[s] <= 0) || e.compare.some((s) => {
      let f = e.measurements[s];
      return a[s] < Math.min(...f) - 3 || a[s] > Math.max(...f) + 3;
    })) return null;
    let l = e.sizes.map((s, f) => ({
      size: s,
      index: f,
      score: e.compare.reduce((i, d) => {
        let L = e.measurements[d], g = (L[L.length - 1] - L[0]) / (L.length - 1) || 1;
        return i + ((a[d] - L[f]) / g) ** 2;
      }, 0)
    })).sort((s, f) => s.score - f.score), o = l[0];
    if (e.compare.some((s) => Math.abs(a[s] - e.measurements[s][o.index]) > 3)) return null;
    let u = o.index + (t === "closer" ? -1 : t === "roomier" ? 1 : 0);
    return u < 0 || u >= e.sizes.length ? null : { size: e.sizes[u], index: u, baseline: o.size, between: Math.abs(l[1].score - o.score) < 0.01 };
  }

  // src/components/storefront/SizeGuide.tsx
  var e1 = (e) => !!Lu[e], YL = {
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
  function $h({ shape: e, values: a, keys: t, active: l }) {
    let o = jL[e];
    return /* @__PURE__ */ n("svg", { className: "fit-diagram", viewBox: "44 18 226 190", "aria-hidden": "true", children: /* @__PURE__ */ y("g", { transform: "translate(30 24)", children: [
      /* @__PURE__ */ n("path", { className: "garment", d: o.garment }),
      /* @__PURE__ */ n("path", { className: "seam", d: o.seams }),
      t.map((u) => {
        let s = o.lines[u];
        if (!s) return null;
        let [f, i] = s.label;
        return /* @__PURE__ */ y("g", { className: `fit-line${l === u ? " is-active" : ""}`, children: [
          /* @__PURE__ */ n("line", { x1: s.from[0], y1: s.from[1], x2: s.to[0], y2: s.to[1] }),
          /* @__PURE__ */ n("circle", { cx: s.from[0], cy: s.from[1], r: "2" }),
          /* @__PURE__ */ n("circle", { cx: s.to[0], cy: s.to[1], r: "2" }),
          /* @__PURE__ */ y("text", { x: f, y: i, textAnchor: "middle", transform: s.rotate ? `rotate(${s.rotate} ${f} ${i})` : void 0, children: [
            u === "Sleeve length" ? "Sleeve" : u,
            " ",
            /* @__PURE__ */ n("tspan", { className: "val", children: a[u] || "\u2013" })
          ] })
        ] }, u);
      })
    ] }) });
  }
  function a1({ styleId: e, productName: a, availableSizes: t, selectedSize: l, view: o, onView: u, onClose: s, onSelect: f }) {
    let i = Lu[e], d = (0, ke.useId)(), L = (0, ke.useRef)(null), g = (0, ke.useRef)(null), c = o !== null, [m, b] = (0, ke.useState)("cm"), [x, A] = (0, ke.useState)({}), [p, r] = (0, ke.useState)({}), [h, w] = (0, ke.useState)("same"), [M, B] = (0, ke.useState)(!1), [I, D] = (0, ke.useState)(), [v, T] = (0, ke.useState)(), H = `wo1-fit-v1-${e}`;
    (0, ke.useEffect)(() => {
      try {
        let k = JSON.parse(localStorage.getItem(H) || "null");
        k && typeof k.measurements == "object" && k.measurements !== null && Object.values(k.measurements).every((ee) => typeof ee == "number" && Number.isFinite(ee) && ee > 0 && ee < 300) && ["closer", "same", "roomier"].includes(k.fit) && (A(k.measurements), r(Object.fromEntries(Object.entries(k.measurements).map(([ee, Ve]) => [ee, String(Ve)]))), w(k.fit), B(!0));
      } catch {
      }
    }, [H]), (0, ke.useEffect)(() => {
      let k = L.current;
      if (!k || !c) return;
      k.showModal(), g.current?.focus({ preventScroll: !0 });
      let ee = document.body.style.overflow;
      return document.body.style.overflow = "hidden", () => {
        document.body.style.overflow = ee, k.close();
      };
    }, [c]);
    let J = i ? Jh(i, x, h) : null, Xe = i ? i.compare.every((k) => Number.isFinite(x[k])) : !1;
    if ((0, ke.useEffect)(() => {
      !c || !i || T((k) => k && i.sizes.includes(k) ? k : l && i.sizes.includes(l) ? l : J?.size ?? (i.sizes.includes("M") ? "M" : i.sizes[Math.floor((i.sizes.length - 1) / 2)]));
    }, [c]), (0, ke.useEffect)(() => {
      if (M)
        try {
          localStorage.setItem(H, JSON.stringify({ measurements: x, fit: h }));
        } catch {
        }
    }, [M, x, h, H]), !i) return null;
    let Ne = v && i.sizes.includes(v) ? v : i.sizes[0], ut = i.sizes.indexOf(Ne), S = Object.keys(i.measurements), R = (k) => String(Number(dn(k, m).toFixed(1))), ue = (k) => t.some((ee) => ee.toUpperCase() === k.toUpperCase()), E = m === "cm" ? "centimetres" : "inches", W = i.shape === "bottom" ? "pair of shorts or trousers" : "top", Ae = (k) => k === "Length" && i.shape === "bottom" ? "From the top of the waistband to the hem, not the inseam." : YL[k], U = (k) => {
      k !== m && (r(Object.fromEntries(Object.entries(x).map(([ee, Ve]) => [ee, Ve === void 0 ? "" : String(Number(dn(Ve, k).toFixed(1)))]))), b(k));
    }, Me = () => {
      try {
        localStorage.removeItem(H);
      } catch {
      }
    }, Sa = o === "chart" ? Ne : J?.size, fo = t.length ? Sa ? ue(Sa) ? { label: `Select size ${Sa}`, action: () => {
      f(Sa), s();
    } } : { label: `${Sa} isn\u2019t available in this colour` } : { label: Xe ? "No close match" : "Enter your measurements" } : { label: "Done", action: s };
    return /* @__PURE__ */ y("dialog", { ref: L, className: "fit-drawer", "aria-labelledby": `${d}-title`, onCancel: (k) => {
      k.preventDefault(), s();
    }, onClick: (k) => {
      if (k.target !== k.currentTarget) return;
      let ee = k.currentTarget.getBoundingClientRect();
      (k.clientX < ee.left || k.clientX > ee.right || k.clientY < ee.top || k.clientY > ee.bottom) && s();
    }, children: [
      /* @__PURE__ */ y("header", { className: "fit-head", children: [
        /* @__PURE__ */ y("div", { children: [
          /* @__PURE__ */ n("p", { className: "fit-kicker", children: "The fit guide" }),
          /* @__PURE__ */ n("h2", { id: `${d}-title`, ref: g, tabIndex: -1, children: a.replace(/^won of one\s+/i, "") })
        ] }),
        /* @__PURE__ */ n("button", { type: "button", className: "fit-close", "aria-label": "Close fit guide", onClick: s, children: /* @__PURE__ */ n(qa, { size: 18, strokeWidth: 1.6 }) })
      ] }),
      /* @__PURE__ */ y("div", { className: "fit-bar", children: [
        /* @__PURE__ */ n("div", { className: "fit-tabs", role: "tablist", "aria-label": "Fit guide", children: ["chart", "finder"].map((k) => /* @__PURE__ */ n("button", { type: "button", role: "tab", id: `${d}-${k}`, "aria-selected": o === k, "aria-controls": `${d}-panel`, onClick: () => u(k), children: k === "chart" ? "Size chart" : "Find my size" }, k)) }),
        /* @__PURE__ */ n("div", { className: "fit-units", role: "group", "aria-label": "Units", children: ["cm", "in"].map((k) => /* @__PURE__ */ n("button", { type: "button", "aria-pressed": m === k, onClick: () => U(k), children: k }, k)) })
      ] }),
      /* @__PURE__ */ n("div", { className: "fit-scroll", id: `${d}-panel`, role: "tabpanel", "aria-labelledby": `${d}-${o ?? "chart"}`, children: o === "finder" ? /* @__PURE__ */ y(ye.Fragment, { children: [
        /* @__PURE__ */ y("p", { className: "fit-intro", children: [
          "Measure a ",
          W,
          " you already love wearing. Lay it flat and keep the tape straight, without stretching."
        ] }),
        /* @__PURE__ */ y("figure", { className: "fit-figure", children: [
          /* @__PURE__ */ n($h, { shape: i.shape, keys: i.compare, active: I, values: Object.fromEntries(i.compare.map((k) => [k, p[k] ?? ""])) }),
          /* @__PURE__ */ y("figcaption", { children: [
            /* @__PURE__ */ n("span", { children: "Your garment, laid flat" }),
            /* @__PURE__ */ n("span", { children: m })
          ] })
        ] }),
        /* @__PURE__ */ n("div", { className: "fit-fields", children: i.compare.map((k) => /* @__PURE__ */ y("label", { className: "fit-field", htmlFor: `${d}-${k}`, children: [
          /* @__PURE__ */ n("span", { children: k }),
          /* @__PURE__ */ y("span", { className: "fit-input", children: [
            /* @__PURE__ */ n(
              "input",
              {
                id: `${d}-${k}`,
                type: "number",
                inputMode: "decimal",
                min: "0.1",
                max: m === "cm" ? 300 : 118,
                step: "any",
                placeholder: "0",
                "aria-describedby": `${d}-${k}-help`,
                value: p[k] ?? "",
                onFocus: () => D(k),
                onBlur: () => D(void 0),
                onChange: (ee) => {
                  let Ve = ee.target.value, yu = Number(Ve);
                  r((fl) => ({ ...fl, [k]: Ve })), A((fl) => ({ ...fl, [k]: Ve === "" || !(yu > 0) ? void 0 : Qh(yu, m) }));
                }
              }
            ),
            /* @__PURE__ */ n("span", { children: m })
          ] }),
          /* @__PURE__ */ n("small", { id: `${d}-${k}-help`, children: Ae(k) })
        ] }, k)) }),
        /* @__PURE__ */ y("fieldset", { className: "fit-pref", children: [
          /* @__PURE__ */ n("legend", { children: "How do you want it to fit, compared with yours?" }),
          /* @__PURE__ */ n("div", { className: "fit-segment", children: KL.map((k) => /* @__PURE__ */ n("button", { type: "button", "aria-pressed": h === k.value, onClick: () => w(k.value), children: k.label }, k.value)) })
        ] }),
        /* @__PURE__ */ n("div", { className: "fit-result", "aria-live": "polite", children: Xe ? J ? /* @__PURE__ */ y(ye.Fragment, { children: [
          /* @__PURE__ */ y("div", { className: "fit-result-head", children: [
            /* @__PURE__ */ n("span", { className: "fit-result-size", children: J.size }),
            /* @__PURE__ */ y("p", { children: [
              J.between ? "You\u2019re between sizes." : "Your best match.",
              /* @__PURE__ */ n("small", { children: J.between ? `Compare ${J.size} with the size next to it in the chart.` : h === "same" ? "Closest to the garment you measured." : `${J.baseline} is closest; we went one size ${h === "closer" ? "down" : "up"}.` })
            ] })
          ] }),
          /* @__PURE__ */ n("dl", { className: "fit-compare", children: i.compare.map((k) => {
            let ee = i.measurements[k][J.index] - x[k], Ve = k === "Length" || k === "Sleeve length", yu = ee > 0 ? Ve ? "longer" : "wider" : Ve ? "shorter" : "narrower", fl = R(Math.abs(ee)), C1 = m === "cm" ? "cm" : fl === "1" ? "inch" : "inches";
            return /* @__PURE__ */ y("div", { children: [
              /* @__PURE__ */ n("dt", { children: k }),
              /* @__PURE__ */ n("dd", { children: Math.abs(ee) < 0.5 ? "Same" : `${fl} ${C1} ${yu}` })
            ] }, k);
          }) })
        ] }) : /* @__PURE__ */ y("p", { className: "fit-empty", children: [
          "Those measurements don\u2019t sit close to any size in this style. Check them against the ",
          /* @__PURE__ */ n("button", { type: "button", className: "fit-inline", onClick: () => u("chart"), children: "size chart" }),
          "."
        ] }) : /* @__PURE__ */ y("p", { className: "fit-empty", children: [
          "Add ",
          i.compare.length === 2 ? "both" : `all ${i.compare.length}`,
          " measurements and your size appears here."
        ] }) }),
        /* @__PURE__ */ y("label", { className: "fit-remember", children: [
          /* @__PURE__ */ n("input", { type: "checkbox", checked: M, onChange: (k) => {
            B(k.target.checked), k.target.checked || Me();
          } }),
          /* @__PURE__ */ n("span", { children: "Remember these measurements on this device" })
        ] })
      ] }) : /* @__PURE__ */ y(ye.Fragment, { children: [
        /* @__PURE__ */ n("div", { className: "fit-sizes", role: "group", "aria-label": "Show measurements for size", children: i.sizes.map((k) => /* @__PURE__ */ y("button", { type: "button", "aria-pressed": k === Ne, "data-match": k === J?.size, onClick: () => T(k), children: [
          k,
          k === J?.size && /* @__PURE__ */ n("span", { className: "fit-sr-only", children: " (your match)" })
        ] }, k)) }),
        /* @__PURE__ */ y("figure", { className: "fit-figure", children: [
          /* @__PURE__ */ n($h, { shape: i.shape, keys: S, values: Object.fromEntries(S.map((k) => [k, R(i.measurements[k][ut])])) }),
          /* @__PURE__ */ y("figcaption", { children: [
            /* @__PURE__ */ y("span", { children: [
              "Size ",
              Ne,
              ", measured flat"
            ] }),
            /* @__PURE__ */ n("span", { children: m })
          ] })
        ] }),
        /* @__PURE__ */ n("div", { className: "fit-table-wrap", tabIndex: 0, role: "region", "aria-label": "All sizes. Scroll sideways for every measurement.", children: /* @__PURE__ */ y("table", { className: "fit-table", children: [
          /* @__PURE__ */ y("caption", { className: "fit-sr-only", children: [
            a,
            " garment measurements in ",
            E
          ] }),
          /* @__PURE__ */ n("thead", { children: /* @__PURE__ */ y("tr", { children: [
            /* @__PURE__ */ n("th", { scope: "col", children: "Size" }),
            S.map((k) => /* @__PURE__ */ n("th", { scope: "col", children: k }, k))
          ] }) }),
          /* @__PURE__ */ n("tbody", { children: i.sizes.map((k, ee) => /* @__PURE__ */ y("tr", { className: k === Ne ? "is-chosen" : void 0, onClick: () => T(k), children: [
            /* @__PURE__ */ y("th", { scope: "row", children: [
              k,
              k === J?.size && /* @__PURE__ */ n("i", { className: "fit-match-dot", title: "Your match" })
            ] }),
            S.map((Ve) => /* @__PURE__ */ n("td", { children: R(i.measurements[Ve][ee]) }, Ve))
          ] }, k)) })
        ] }) }),
        /* @__PURE__ */ y("p", { className: "fit-note", children: [
          "Garment measurements, taken flat in ",
          E,
          ". Each piece can vary by 1\u20133 cm. Size labels are specific to this style."
        ] }),
        /* @__PURE__ */ y("details", { className: "fit-howto", children: [
          /* @__PURE__ */ n("summary", { children: "How we measure" }),
          /* @__PURE__ */ n("dl", { children: S.map((k) => /* @__PURE__ */ y("div", { children: [
            /* @__PURE__ */ n("dt", { children: k }),
            /* @__PURE__ */ n("dd", { children: Ae(k) })
          ] }, k)) })
        ] }),
        /* @__PURE__ */ y("button", { type: "button", className: "fit-finder-cta", onClick: () => u("finder"), children: [
          /* @__PURE__ */ n("span", { children: "Not sure which size?" }),
          /* @__PURE__ */ y("span", { children: [
            "Compare with a ",
            W,
            " you own \u2192"
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ n("footer", { className: "fit-foot", children: /* @__PURE__ */ n("button", { type: "button", className: "fit-cta", disabled: !fo.action, onClick: fo.action, children: fo.label }) })
    ] });
  }

  // src/components/storefront/PurchaseOptions.tsx
  function t1({ options: e, styleId: a, productName: t }) {
    let [l, o] = (0, ul.useState)(""), [u, s] = (0, ul.useState)("idle"), [f, i] = (0, ul.useState)(""), [d, L] = (0, ul.useState)(null), g = (0, ul.useRef)(!1), c = e.find((A) => A.href === l), m = e1(a);
    async function b(A) {
      if (A.preventDefault(), !(!c?.variantId || g.current)) {
        g.current = !0, s("adding"), i("");
        try {
          let p = await fetch("/cart/add.js", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ items: [{ id: c.variantId, quantity: 1 }] })
          }), r = await p.json();
          if (!p.ok) throw new Error(r.description || "This size couldn't be added. Please try again.");
          s("added"), window.dispatchEvent(new Event("wo1:cart-updated")), sf();
        } catch (p) {
          i(p instanceof Error ? p.message : "Couldn't add this item. Please try again."), s("error");
        } finally {
          g.current = !1;
        }
      }
    }
    let x = m && /* @__PURE__ */ n("button", { type: "button", className: "size-guide-link", "aria-haspopup": "dialog", onClick: () => L("chart"), children: "Size guide" });
    return /* @__PURE__ */ y(ye.Fragment, { children: [
      e.length ? /* @__PURE__ */ y("div", { className: "launch-purchase", children: [
        /* @__PURE__ */ y("div", { className: "size-block", children: [
          /* @__PURE__ */ y("fieldset", { className: "size-picker", disabled: u === "adding", children: [
            /* @__PURE__ */ y("legend", { children: [
              "Size",
              c && /* @__PURE__ */ y("span", { children: [
                " ",
                c.size
              ] })
            ] }),
            /* @__PURE__ */ n("div", { className: "size-options", children: e.map((A) => /* @__PURE__ */ n("button", { type: "button", "aria-pressed": A.href === l, onClick: () => {
              o(A.href), s("idle");
            }, children: A.size }, A.href)) })
          ] }),
          x
        ] }),
        m && /* @__PURE__ */ y("button", { type: "button", className: "fit-finder-link", "aria-haspopup": "dialog", onClick: () => L("finder"), children: [
          "Not sure? ",
          /* @__PURE__ */ n("span", { children: "Find your size" })
        ] }),
        c?.variantId ? /* @__PURE__ */ y("form", { action: "/cart/add", method: "post", onSubmit: b, children: [
          /* @__PURE__ */ n("input", { type: "hidden", name: "id", value: c.variantId }),
          /* @__PURE__ */ n("input", { type: "hidden", name: "quantity", value: "1" }),
          /* @__PURE__ */ n("button", { className: "buy-link", type: "submit", disabled: u === "adding", children: u === "adding" ? "Adding\u2026" : "Add to cart" })
        ] }) : c ? /* @__PURE__ */ n("a", { className: "buy-link", href: c.href, children: "Buy now" }) : /* @__PURE__ */ n("button", { className: "buy-link", type: "button", disabled: !0, children: "Select a size" }),
        /* @__PURE__ */ y("div", { "aria-live": "polite", children: [
          u === "added" && /* @__PURE__ */ n("p", { className: "fit-sr-only", children: "Added to cart." }),
          u === "error" && /* @__PURE__ */ n("p", { role: "alert", children: f })
        ] })
      ] }) : /* @__PURE__ */ y("div", { className: "launch-purchase", children: [
        /* @__PURE__ */ n("p", { className: "launch-status", children: "Coming soon" }),
        x
      ] }),
      m && /* @__PURE__ */ n(
        a1,
        {
          styleId: a,
          productName: t,
          availableSizes: e.map((A) => A.size),
          selectedSize: c?.size,
          view: d,
          onView: L,
          onClose: () => L(null),
          onSelect: (A) => {
            let p = e.find((r) => r.size.toUpperCase() === A.toUpperCase());
            p && (o(p.href), s("idle"));
          }
        }
      )
    ] });
  }

  // src/components/storefront/CartLink.tsx
  var wu = re(ie());
  function l1() {
    let [e, a] = (0, wu.useState)(0), [t, l] = (0, wu.useState)(!1);
    return (0, wu.useEffect)(() => {
      if (!window.Shopify) return;
      l(!0);
      let o = new AbortController(), u = () => fetch("/cart.js", { signal: o.signal, headers: { Accept: "application/json" } }).then((s) => s.ok ? s.json() : null).then((s) => {
        s && a(s.item_count);
      }).catch(() => {
      });
      return u(), window.addEventListener("wo1:cart-updated", u), window.addEventListener("pageshow", u), () => {
        o.abort(), window.removeEventListener("wo1:cart-updated", u), window.removeEventListener("pageshow", u);
      };
    }, []), t ? /* @__PURE__ */ y("a", { href: "/cart", onClick: (o) => {
      o.button || o.metaKey || o.ctrlKey || o.shiftKey || o.altKey || (o.preventDefault(), sf());
    }, "aria-haspopup": "dialog", "aria-label": `Cart, ${e} ${e === 1 ? "item" : "items"}`, children: [
      "Cart",
      e > 0 ? ` (${e})` : ""
    ] }) : null;
  }

  // src/components/storefront/ClothingRail.tsx
  var ot = re(ie());
  var cn = 0;
  function o1({ children: e, title: a, summary: t, count: l }) {
    let o = (0, ot.useRef)(null), u = (0, ot.useRef)(null), [s, f] = (0, ot.useState)({ first: 1, last: 1, start: !0, end: !1 });
    (0, ot.useLayoutEffect)(() => {
      let d = o.current;
      d && cn && (d.scrollLeft = cn);
    }, []), (0, ot.useEffect)(() => {
      let d = o.current;
      if (!d) return;
      let L = 0, g = () => {
        cancelAnimationFrame(L), L = requestAnimationFrame(() => {
          let m = d.getBoundingClientRect(), x = Array.from(d.children).map((r, h) => ({ rect: r.getBoundingClientRect(), index: h })).filter(({ rect: r }) => r.left >= m.left - 2 && r.right <= m.right + 2), A = d.scrollWidth - d.clientWidth, p = {
            first: (x[0]?.index ?? 0) + 1,
            last: (x.at(-1)?.index ?? 0) + 1,
            start: d.scrollLeft <= 2,
            end: d.scrollLeft >= A - 2
          };
          u.current?.style.setProperty("--rail-progress", String(A > 0 ? d.scrollLeft / A : 1)), u.current?.style.setProperty("--rail-window", String(Math.min(1, d.clientWidth / d.scrollWidth))), cn = d.scrollLeft, f((r) => r.first === p.first && r.last === p.last && r.start === p.start && r.end === p.end ? r : p);
        });
      };
      g(), d.addEventListener("scroll", g, { passive: !0 });
      let c = new ResizeObserver(g);
      return c.observe(d), () => {
        cancelAnimationFrame(L), d.removeEventListener("scroll", g), c.disconnect();
      };
    }, []);
    function i(d) {
      let L = o.current;
      if (!L) return;
      let g = Array.from(L.children), c = parseFloat(getComputedStyle(L).paddingLeft) || 0, m = Math.max(1, s.last - s.first + 1), b = d > 0 ? Math.min(g.length - 1, s.last) : Math.max(0, s.first - 1 - m), x = g[b];
      x && L.scrollTo({ left: x.offsetLeft - c, behavior: Et() });
    }
    return /* @__PURE__ */ y("section", { ref: u, className: "launch-rail", "aria-labelledby": "launch-rail-title", "data-start": s.start, "data-end": s.end, children: [
      /* @__PURE__ */ y("div", { className: "rail-heading", children: [
        /* @__PURE__ */ y("div", { children: [
          /* @__PURE__ */ n("h2", { id: "launch-rail-title", children: a }),
          /* @__PURE__ */ n("p", { className: "rail-summary", children: t })
        ] }),
        /* @__PURE__ */ y("div", { className: "launch-rail-controls", children: [
          /* @__PURE__ */ y("span", { className: "rail-count", "aria-hidden": "true", children: [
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
  var Ue = re(ie());

  // src/components/storefront/rail-selection.ts
  var ZL = [
    "M01-WHITE",
    "M05-LIGHT-GRAY",
    "M01-NAVY-BLUE",
    "W06-BROWN"
  ], u1 = ZL.map((e) => {
    let a = me.find((f) => f.variants.some((i) => i.sku === e));
    if (!a) throw new Error(`Rail product missing: ${e}`);
    let t = a.variants.findIndex((f) => f.sku === e), l = a.variants[t], o = l.photos.filter((f) => f.label.startsWith("Product") || f.label === "Front" || f.label === "Back"), u = o.find((f) => f.view !== "back" && !f.label.endsWith("back") && f.label !== "Back");
    if (!u) throw new Error(`Rail front image missing: ${e}`);
    let s = o.find((f) => f.view === "back" || f.label.endsWith("back") || f.label === "Back");
    return { product: a, variant: l, variantIndex: t, front: u, back: s, department: a.audience.toLowerCase() };
  });

  // src/components/storefront/StorePreferences.tsx
  var so = re(ie());
  var s1 = (0, so.createContext)(null);
  function f1({ children: e }) {
    let a = (0, so.useState)({});
    return /* @__PURE__ */ n(s1.Provider, { value: a, children: e });
  }
  function ff() {
    let e = (0, so.useContext)(s1);
    if (!e) throw new Error("StorePreferences provider is missing");
    return e;
  }

  // src/components/storefront/GarmentRotation.tsx
  var ka = re(ie());
  function i1({ clip: e, view: a, moving: t }) {
    let l = (0, ka.useRef)(null), o = (0, ka.useRef)(null), [u, s] = (0, ka.useState)(!1), [f, i] = (0, ka.useState)(!1), [d, L] = (0, ka.useState)(!1), [g, c] = (0, ka.useState)(!0);
    (0, ka.useEffect)(() => {
      let x = matchMedia("(prefers-reduced-motion: reduce)"), A = () => c(xa());
      A(), x.addEventListener("change", A);
      let p = new IntersectionObserver(([r]) => {
        s(r.isIntersecting);
      }, { rootMargin: "250px" });
      return l.current && p.observe(l.current), () => {
        x.removeEventListener("change", A), p.disconnect();
      };
    }, []), (0, ka.useEffect)(() => {
      let x = o.current;
      if (!x || !f || d || !u || g || !t) return;
      let A = x.currentTime, p = Number.isFinite(x.duration) ? Math.min(e.times[a], Math.max(0, x.duration - 0.04)) : e.times[a], r = 0, h = null, w = Math.max(350, Math.min(1100, Math.abs(p - A) * 400)), M = (B) => {
        if (document.hidden) {
          x.currentTime = p;
          return;
        }
        h ?? (h = B);
        let I = Math.min(1, (B - h) / w), D = 1 - Math.pow(1 - I, 3);
        (!x.seeking || I === 1) && (x.currentTime = A + (p - A) * D), I < 1 && (r = requestAnimationFrame(M));
      };
      return r = requestAnimationFrame(M), () => cancelAnimationFrame(r);
    }, [e, a, t, u, f, d, g]);
    let m = !g && t && !d, b = { "--garment-scale": e.scale ?? 1 };
    return /* @__PURE__ */ y("span", { className: "garment-rotation", ref: l, style: b, "data-ready": f && m, children: [
      /* @__PURE__ */ n("img", { className: "garment-rotation-poster", src: e.posters[a], alt: "", loading: "lazy", decoding: "async", draggable: !1 }),
      !d && /* @__PURE__ */ n(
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
            L(!0), i(!1);
          }
        }
      )
    ] });
  }

  // src/components/storefront/hanger-clips.ts
  var pn = {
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
    "M05-LIGHT-GRAY": {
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
  var rf = u1.filter((e) => pn[e.variant.sku]).map((e, a) => ({ ...e, key: a }));
  function QL(e) {
    return e ? Math.sign(e) * Math.max(0.45, 1 - (Math.abs(e) - 1) * 0.1) : 0;
  }
  function r1() {
    let [, e] = ff(), [a, t] = (0, Ue.useState)(null), [l, o] = (0, Ue.useState)(null), [u, s] = (0, Ue.useState)(!1), f = (0, Ue.useRef)(null), i = (0, Ue.useRef)(null), d = (0, Ue.useRef)([]), L = (0, Ue.useRef)(null), g = (0, Ue.useRef)(null), c = (0, Ue.useRef)(0), m = (0, Ue.useRef)(!1), b = a == null ? null : rf[a];
    (0, Ue.useLayoutEffect)(() => {
      let r = f.current;
      r && (r.scrollLeft = (r.scrollWidth - r.clientWidth) / 2);
    }, []), (0, Ue.useEffect)(() => (s(matchMedia("(hover: none)").matches), () => cancelAnimationFrame(c.current)), []);
    function x(r, h = Et()) {
      let w = d.current[r], M = f.current;
      if (!w || !M) return;
      let B = w.getBoundingClientRect(), I = M.getBoundingClientRect();
      M.scrollTo({ left: M.scrollLeft + B.left - I.left - (I.width - B.width) / 2, behavior: h });
    }
    function A(r) {
      let h = rf[r];
      t(r), o(r), x(r), e((w) => ({ ...w, [h.product.id]: h.variantIndex })), window.setTimeout(() => i.current?.click(), xa() ? 0 : 650);
    }
    function p(r, h = !1) {
      t(r), x(r), h && d.current[r]?.focus({ preventScroll: !0 });
    }
    return /* @__PURE__ */ y("section", { id: "on-the-rail", className: "clothing-rail shoot-rail", "aria-labelledby": "hanger-rail-title", "data-opening": l != null, "data-turned": a != null, children: [
      /* @__PURE__ */ y("div", { className: "rail-heading", children: [
        /* @__PURE__ */ y("div", { children: [
          /* @__PURE__ */ n("h2", { id: "hanger-rail-title", children: "On the rail" }),
          /* @__PURE__ */ n("p", { className: "rail-summary", children: "Court essentials. Everyday layers." })
        ] }),
        /* @__PURE__ */ y("nav", { "aria-label": "Shop collections", children: [
          /* @__PURE__ */ n(_, { href: "/men", children: "Men" }),
          /* @__PURE__ */ n(_, { href: "/women", children: "Women" })
        ] })
      ] }),
      /* @__PURE__ */ n(
        "div",
        {
          className: "rail-viewport",
          ref: f,
          onPointerDown: (r) => {
            r.pointerType === "touch" || r.button !== 0 || (cancelAnimationFrame(c.current), g.current = { id: r.pointerId, x: r.clientX, scroll: r.currentTarget.scrollLeft, moved: !1, lastX: r.clientX, lastT: r.timeStamp, velocity: 0 });
          },
          onPointerMove: (r) => {
            let h = !L.current || L.current.x !== r.clientX || L.current.y !== r.clientY;
            L.current = { x: r.clientX, y: r.clientY };
            let w = g.current;
            if (!w || w.id !== r.pointerId || !h) return;
            let M = r.clientX - w.x;
            if (!w.moved && Math.abs(M) < 6) return;
            w.moved || (w.moved = !0, r.currentTarget.setPointerCapture(r.pointerId), r.currentTarget.dataset.dragging = "true", t(null));
            let B = Math.max(1, r.timeStamp - w.lastT);
            w.velocity = w.velocity * 0.6 + (r.clientX - w.lastX) / B * 0.4, w.lastX = r.clientX, w.lastT = r.timeStamp, r.currentTarget.scrollLeft = w.scroll - M;
          },
          onPointerUp: (r) => {
            let h = g.current, w = r.currentTarget;
            if (g.current = null, w.dataset.dragging = "false", !h?.moved || (m.current = !0, window.setTimeout(() => {
              m.current = !1;
            }, 0), xa())) return;
            let M = h.velocity * 16, B = () => {
              Math.abs(M) < 0.4 || (w.scrollLeft -= M, M *= 0.94, c.current = requestAnimationFrame(B));
            };
            c.current = requestAnimationFrame(B);
          },
          onPointerCancel: (r) => {
            g.current = null, r.currentTarget.dataset.dragging = "false";
          },
          onPointerLeave: () => {
            L.current = null, l == null && !g.current && t(null);
          },
          children: /* @__PURE__ */ y("div", { className: "shoot-rail-track", children: [
            /* @__PURE__ */ n("div", { className: "clothes-bar", "aria-hidden": "true" }),
            rf.map((r) => {
              let { product: h, variant: w, key: M } = r, B = a === M;
              return /* @__PURE__ */ n(
                "button",
                {
                  ref: (I) => {
                    d.current[M] = I;
                  },
                  className: "shoot-rail-item",
                  "data-video": "true",
                  "aria-pressed": B,
                  "aria-label": `${h.name}, ${w.name}`,
                  tabIndex: (a ?? 0) === M ? 0 : -1,
                  onClick: () => {
                    if (!(m.current || l != null)) {
                      if (u && !B) {
                        t(M);
                        return;
                      }
                      A(M);
                    }
                  },
                  onPointerMove: (I) => {
                    let D = L.current;
                    I.pointerType !== "mouse" || B || g.current?.moved || l != null || D && D.x === I.clientX && D.y === I.clientY || t(M);
                  },
                  onFocus: (I) => {
                    l == null && !B && I.currentTarget.matches(":focus-visible") && p(M);
                  },
                  onKeyDown: (I) => {
                    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(I.key)) return;
                    I.preventDefault();
                    let D = rf.length;
                    p(I.key === "Home" ? 0 : I.key === "End" ? D - 1 : (M + (I.key === "ArrowRight" ? 1 : -1) + D) % D, !0);
                  },
                  style: { "--rail-part": a == null ? 0 : QL(M - a) },
                  children: /* @__PURE__ */ n(i1, { clip: pn[w.sku], view: B ? "front" : "side", moving: !0 })
                },
                M
              );
            })
          ] })
        }
      ),
      /* @__PURE__ */ y("div", { className: "rail-caption", "aria-live": "polite", children: [
        b ? /* @__PURE__ */ y("p", { children: [
          b.product.name,
          /* @__PURE__ */ y("span", { children: [
            b.variant.name,
            " \xB7 ",
            u ? "Tap again to explore" : "Click to explore"
          ] })
        ] }) : /* @__PURE__ */ n("p", { className: "rail-hint", children: u ? "Swipe the rail \xB7 Tap to turn" : "Drag the rail \xB7 Hover to turn \xB7 Click to explore" }),
        b && /* @__PURE__ */ n(
          _,
          {
            ref: i,
            "data-rail-product": !0,
            className: "rail-open",
            href: `/product/${b.department}/${b.product.id}`,
            onClick: () => e((r) => ({ ...r, [b.product.id]: b.variantIndex })),
            children: "View product"
          }
        )
      ] })
    ] });
  }

  // src/components/storefront/HeroIntro.tsx
  var He = re(ie());
  var n1 = "wo1-studio-hero-v1", JL = "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4", d1 = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", c1 = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112";
  function p1() {
    let e = (0, He.useRef)(null), a = (0, He.useRef)(null), [t, l] = (0, He.useState)(!1), [o, u] = (0, He.useState)(!1), [s, f] = (0, He.useState)(!1), [i, d] = (0, He.useState)(!1), [L, g] = (0, He.useState)(!1), [c, m] = (0, He.useState)(!0), [b, x] = (0, He.useState)(!1), [A, p] = (0, He.useState)(!1), [r, h] = (0, He.useState)(!0), [w, M] = (0, He.useState)(!1);
    (0, He.useEffect)(() => {
      let I = matchMedia("(prefers-reduced-motion: reduce)"), D = !1;
      try {
        D = sessionStorage.getItem(n1) === "seen";
      } catch {
      }
      new URLSearchParams(location.search).get("intro") === "replay" && (D = !1), f(D), u(!D);
      let v = () => l(!xa()), T = () => h(!document.hidden), H = () => M(!document.documentElement.hasAttribute("data-arrival"));
      v(), T(), H();
      let J = new Image();
      J.src = c1, I.addEventListener("change", v), document.addEventListener("visibilitychange", T);
      let Xe = new MutationObserver(H);
      Xe.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-arrival"] });
      let Ne = new IntersectionObserver(([ut]) => p(ut.isIntersecting), { threshold: 0.15 });
      return e.current && Ne.observe(e.current), () => {
        I.removeEventListener("change", v), document.removeEventListener("visibilitychange", T), Xe.disconnect(), Ne.disconnect();
      };
    }, []), (0, He.useEffect)(() => {
      let I = a.current;
      if (!(!I || !L)) {
        if (t && c && A && r && w) {
          let D = !1;
          return I.play().catch(() => {
            D || m(!1);
          }), () => {
            D = !0, I.pause();
          };
        }
        I.pause();
      }
    }, [t, c, A, r, w, L]);
    function B() {
      f(!1), d(!1), g(!1), u(!0), m(!0);
    }
    return /* @__PURE__ */ y("div", { className: "hero-intro", ref: e, children: [
      /* @__PURE__ */ n("img", { className: "hero-intro-still", src: s ? c1 : d1, alt: "", "aria-hidden": "true", fetchPriority: "high" }),
      o && t && !i && /* @__PURE__ */ n(
        "video",
        {
          ref: a,
          className: "hero-intro-video",
          src: JL,
          muted: !0,
          playsInline: !0,
          preload: "auto",
          poster: d1,
          "aria-hidden": "true",
          tabIndex: -1,
          onCanPlay: () => g(!0),
          onPlaying: () => {
            x(!0);
            try {
              sessionStorage.setItem(n1, "seen");
            } catch {
            }
          },
          onPause: () => x(!1),
          onEnded: () => {
            x(!1), m(!1), f(!0), u(!1), g(!1);
          },
          onError: () => {
            d(!0), u(!1), x(!1);
          }
        }
      ),
      t && !i && w && /* @__PURE__ */ n(
        "button",
        {
          className: "hero-intro-control",
          disabled: !L && !s,
          onClick: () => s ? B() : m((I) => !I),
          "aria-label": s ? "Replay studio introduction" : b ? "Pause studio introduction" : "Play studio introduction",
          children: s ? "Replay intro" : b ? "Pause intro" : L ? "Play intro" : "Intro loading"
        }
      )
    ] });
  }

  // src/components/storefront/assets.json
  var m1 = {
    court: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-court.jpg?v=1796001113",
    logo: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-logo.png?v=1796001112"
  };

  // src/components/storefront/Storefront.tsx
  var Aa = (e) => ({ men: "Men", women: "Women", unisex: "Unisex" })[e] || e, h1 = (e, a) => `/product/${a}/${e.id}`, sl = (e, a) => `/${e}${a ? "/" + encodeURIComponent(a) : ""}`;
  function mn({ src: e, alt: a, eager: t = !1, className: l }) {
    return /* @__PURE__ */ n("img", { src: e, alt: a, className: l, loading: t ? "eager" : "lazy", decoding: "async" });
  }
  function g1(e) {
    e?.naturalWidth && (e.naturalWidth / e.naturalHeight < 0.9 ? e.dataset.photo = "" : delete e.dataset.photo);
  }
  function L1({ src: e, alt: a, className: t }) {
    return /* @__PURE__ */ n("img", { ref: g1, onLoad: (l) => g1(l.currentTarget), src: e, alt: a, className: t, loading: "lazy", decoding: "async" }, e);
  }
  function w1({ children: e }) {
    return /* @__PURE__ */ y("nav", { className: "breadcrumb", "aria-label": "Breadcrumb", children: [
      /* @__PURE__ */ n(_, { href: "/", children: "Home" }),
      /* @__PURE__ */ n("span", { "aria-hidden": "true", children: "/" }),
      e
    ] });
  }
  function y1(e, a, t) {
    return `${e.name}, ${a.name}${t ? `, ${t}` : ""}`;
  }
  var b1 = null, x1 = me.length, ew = me.reduce((e, a) => e + a.variants.length, 0);
  function hn({ buyOptions: e = [] }) {
    let a = xh(), t = an(), l = Mh(a, t), o = a.split("/").filter(Boolean).map((S) => {
      try {
        return decodeURIComponent(S);
      } catch {
        return S;
      }
    }), u = o[0] || "home", [s, f] = ff(), i = s.tankLogo === 1 ? "w04" : "w03", [d, L] = (0, qe.useState)(null), [g, c] = (0, qe.useState)(null), m = (0, qe.useCallback)(() => c(null), []), [b, x] = (0, qe.useState)(!1);
    (0, qe.useEffect)(() => {
      let S = () => x(window.scrollY > 24);
      return S(), window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S);
    }, [a]);
    let A = (0, qe.useRef)(null), p = (0, qe.useRef)(null), r = (0, qe.useRef)(null), h = (0, qe.useRef)(null), w = (0, qe.useRef)(!1), M = (S) => u === "product" && S.id === o[2] && d?.path === a ? d.index : s[S.id] ?? 0, B = (S) => S.variants[M(S)], I = (S, R) => {
      u === "product" ? L({ path: a, index: R }) : f((ue) => ({ ...ue, [S.id]: R }));
    };
    (0, qe.useEffect)(() => {
      c(null), L(null);
      let S = b1;
      if (b1 = a, S && S !== a) {
        let R = S.startsWith("/product/") ? Array.from(A.current?.querySelectorAll("a[href]") ?? []).filter((E) => E.getAttribute("data-store-route") === S) : [];
        (R.find((E) => E.closest("h2")) ?? R[0] ?? A.current)?.focus({ preventScroll: !0 });
      }
    }, [a]);
    let D = u === "product" ? me.find((S) => S.id === o[2]) : void 0, v = D ? B(D).sku : void 0;
    (0, qe.useEffect)(() => {
      if (!D) return;
      let S = D.variants.find((E) => E.sku === v), R = [S && Qr(S), ...D.variants.filter((E) => E !== S).map((E) => E.image)].flatMap((E) => typeof E == "string" ? [E] : []), ue = window.setTimeout(() => R.forEach((E) => {
        let W = new Image();
        W.decoding = "async", W.src = E;
      }), 250);
      return () => clearTimeout(ue);
    }, [D, v]), (0, qe.useEffect)(() => {
      let S = (ue) => {
        p.current?.contains(ue.target) || c(null);
      }, R = (ue) => {
        ue.key === "Escape" && (c(null), p.current?.contains(document.activeElement) && (w.current = !0, h.current?.focus(), w.current = !1));
      };
      return document.addEventListener("pointerdown", S), document.addEventListener("focusin", S), document.addEventListener("keydown", R), new URLSearchParams(location.search).get("motion") === "reduce" && document.documentElement.classList.add("reduced"), () => {
        document.removeEventListener("pointerdown", S), document.removeEventListener("focusin", S), document.removeEventListener("keydown", R), document.documentElement.classList.remove("reduced");
      };
    }, []);
    function T(S) {
      return /* @__PURE__ */ n("div", { className: "swatches", role: "group", "aria-label": `${S.name} colours`, children: S.variants.map((R, ue) => /* @__PURE__ */ n("button", { className: "swatch", "aria-label": R.name, title: R.name, "aria-pressed": M(S) === ue, style: { "--colour": R.hex }, onClick: () => I(S, ue), children: /* @__PURE__ */ n("i", {}) }, R.name)) });
    }
    function H(S, R) {
      let ue = S.styleId === "w03", E = ue ? me.find((U) => U.styleId === i) : S, W = B(E), Ae = Qr(W);
      return /* @__PURE__ */ y("article", { className: "product-card", children: [
        /* @__PURE__ */ y(_, { className: `picture${Ae ? " has-back" : ""}`, href: h1(E, R), children: [
          /* @__PURE__ */ n(L1, { src: W.image, alt: y1(E, W, Ae ? "front" : void 0) }),
          Ae && /* @__PURE__ */ n(L1, { className: "card-back", src: Ae, alt: "" })
        ] }),
        /* @__PURE__ */ n("h2", { children: /* @__PURE__ */ n(_, { href: h1(E, R), children: E.name }) }),
        /* @__PURE__ */ n("p", { className: "card-category", children: E.categoryLabel }),
        /* @__PURE__ */ n("p", { className: "card-price", children: eo(E.price) }),
        /* @__PURE__ */ y("p", { className: "card-colour", children: [
          W.name,
          /* @__PURE__ */ n("span", { "aria-hidden": "true", children: " \xB7 " }),
          E.variants.length,
          " colours"
        ] }),
        ue ? /* @__PURE__ */ n("div", { className: "treatment-options", role: "group", "aria-label": "Tank logo", children: ["w03", "w04"].map((U) => /* @__PURE__ */ n("button", { "aria-pressed": i === U, onClick: () => {
          let Me = me.find((Sa) => Sa.styleId === U);
          f((Sa) => ({ ...Sa, tankLogo: U === "w04" ? 1 : 0, [Me.id]: Math.max(0, Me.variants.findIndex((fo) => fo.name === W.name)) }));
        }, children: U === "w03" ? "Wordmark" : "Logo" }, U)) }) : null,
        T(E)
      ] }, S.id);
    }
    function J() {
      return /* @__PURE__ */ y(ye.Fragment, { children: [
        /* @__PURE__ */ y("section", { id: "top", className: "hero", children: [
          /* @__PURE__ */ n(p1, {}),
          /* @__PURE__ */ y("div", { className: "hero-caption", children: [
            /* @__PURE__ */ y("div", { className: "hero-title", children: [
              /* @__PURE__ */ n("p", { className: "hero-eyebrow", children: "Collection 001 \xB7 Padel apparel" }),
              /* @__PURE__ */ n("h1", { children: "WON OF ONE" })
            ] }),
            /* @__PURE__ */ y("nav", { className: "hero-links", "aria-label": "Shop apparel", children: [
              /* @__PURE__ */ n(_, { href: "/men", children: "Shop men" }),
              /* @__PURE__ */ n(_, { href: "/women", children: "Shop women" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ n(r1, {}),
        /* @__PURE__ */ n(o1, { title: "Shop Collection 001", count: x1 - 1, summary: /* @__PURE__ */ y(ye.Fragment, { children: [
          x1,
          " styles \xB7 ",
          ew,
          " colourways"
        ] }), children: me.filter((S) => S.styleId !== "w04").map((S) => H(S, S.audience.toLowerCase())) }),
        /* @__PURE__ */ n("section", { className: "category-stories", "aria-label": "Shop by category", children: [["men-s-athletic-t-shirt", "Black", "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-front.webp?v=1796001112"], ["women-s-lycra-high-waisted-leggings", "Black", void 0]].map(([S, R, ue]) => {
          let E = me.find((U) => U.id === S);
          if (!E) return null;
          let W = sl(E.audience.toLowerCase(), E.category), Ae = E.variants.find((U) => U.name === R) ?? E.variants[0];
          return /* @__PURE__ */ y("article", { className: "category-story", children: [
            /* @__PURE__ */ n(_, { className: "story-image", href: W, tabIndex: -1, "aria-hidden": "true", children: /* @__PURE__ */ n(mn, { src: ue ?? Ae.image, alt: "" }) }),
            /* @__PURE__ */ y("div", { className: "story-caption", children: [
              /* @__PURE__ */ n("h2", { children: E.category }),
              /* @__PURE__ */ y(_, { href: W, children: [
                "Shop ",
                E.audience.toLowerCase(),
                "\u2019s ",
                E.category.toLowerCase()
              ] })
            ] })
          ] }, E.id);
        }) })
      ] });
    }
    function Xe({ dept: S, category: R }) {
      let ue = Js(S), E = Qs(S).filter((U) => !R || U.category === R), W = E.filter((U) => U.audience !== "Unisex"), Ae = E.filter((U) => U.audience === "Unisex");
      return /* @__PURE__ */ y("section", { className: "collection", children: [
        /* @__PURE__ */ n(w1, { children: R ? /* @__PURE__ */ y(ye.Fragment, { children: [
          /* @__PURE__ */ n(_, { href: `/${S}`, children: Aa(S) }),
          /* @__PURE__ */ n("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ n("span", { "aria-current": "page", children: R })
        ] }) : /* @__PURE__ */ n("span", { "aria-current": "page", children: Aa(S) }) }),
        /* @__PURE__ */ y("div", { className: "collection-heading", children: [
          /* @__PURE__ */ n("h1", { children: R || Aa(S) }),
          /* @__PURE__ */ n("p", { children: W.length && Ae.length ? `${W.length} styles \xB7 ${Ae.length} unisex` : `${E.length} ${E.length === 1 ? "style" : "styles"}` })
        ] }),
        /* @__PURE__ */ y("nav", { className: "categories", "aria-label": `${Aa(S)} categories`, children: [
          /* @__PURE__ */ y(_, { href: `/${S}`, "aria-current": R ? void 0 : "page", children: [
            "All ",
            S
          ] }),
          ue.map((U) => /* @__PURE__ */ n(_, { href: sl(S, U), "aria-current": U === R ? "page" : void 0, children: U }, U))
        ] }),
        /* @__PURE__ */ n("label", { className: "mobile-filter", children: /* @__PURE__ */ y("select", { "aria-label": `${Aa(S)} category`, value: sl(S, R), onChange: (U) => {
          t.push(U.target.value, { scroll: !1 });
        }, children: [
          /* @__PURE__ */ y("option", { value: `/${S}`, children: [
            "All ",
            S
          ] }),
          ue.map((U) => /* @__PURE__ */ n("option", { value: sl(S, U), children: U }, U))
        ] }) }),
        W.length > 0 && /* @__PURE__ */ n("div", { className: "products", children: W.filter((U) => U.styleId !== "w04").map((U) => H(U, S)) }),
        Ae.length > 0 && /* @__PURE__ */ y("section", { className: `boxy-collection${W.length ? " has-preceding-styles" : ""}`, "aria-labelledby": "boxy-collection-title", children: [
          /* @__PURE__ */ y("div", { className: "boxy-collection-heading", children: [
            /* @__PURE__ */ y("div", { children: [
              /* @__PURE__ */ n("p", { className: "hero-eyebrow", children: "Unisex" }),
              /* @__PURE__ */ n("h2", { id: "boxy-collection-title", children: "Boxy tees" })
            ] }),
            /* @__PURE__ */ n("p", { children: "Two styles. Made for everyone." })
          ] }),
          /* @__PURE__ */ n("div", { className: "products boxy-products", children: Ae.map((U) => H(U, S)) })
        ] })
      ] });
    }
    function Ne({ p: S, dept: R }) {
      let ue = `/${R}`, E = sl(R, S.category), W = B(S), Ae = W.photos, U = (Zs(R) ? Qs(R) : me).filter((Me) => Me.styleId !== S.styleId && Me.styleId !== "w04" && !(S.styleId === "w04" && Me.styleId === "w03")).slice(0, 4);
      return /* @__PURE__ */ y("section", { className: "product-page", children: [
        /* @__PURE__ */ y(w1, { children: [
          /* @__PURE__ */ n(_, { href: ue, children: Aa(R) }),
          /* @__PURE__ */ n("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ n(_, { href: E, children: S.category })
        ] }),
        /* @__PURE__ */ y("div", { className: "product-layout product-layout--split", children: [
          /* @__PURE__ */ n("div", { className: `product-gallery${Ae.length > 1 ? " has-many" : ""}`, role: "group", "aria-label": `${S.name}, ${W.name} photos`, children: Ae.map((Me, Sa) => /* @__PURE__ */ n("figure", { className: `product-photo${/^product/i.test(Me.label) ? " is-product" : ""}`, children: /* @__PURE__ */ n(mn, { src: Me.src, alt: y1(S, W, Me.label), eager: Sa < 2 }) }, Me.src)) }),
          /* @__PURE__ */ y("div", { className: "product-info", children: [
            /* @__PURE__ */ y("p", { className: "product-eyebrow", children: [
              /* @__PURE__ */ n(_, { href: ue, children: Aa(R) }),
              /* @__PURE__ */ n("span", { "aria-hidden": "true", children: " \xB7 " }),
              /* @__PURE__ */ n(_, { href: E, children: S.category })
            ] }),
            /* @__PURE__ */ n("h1", { className: "product-name", children: S.name.replace(/^won of one\s+/i, "") }),
            /* @__PURE__ */ n("p", { className: "detail-price", children: eo(S.price) }),
            /* @__PURE__ */ y("p", { className: "chosen", children: [
              /* @__PURE__ */ n("span", { children: "Colour" }),
              " ",
              W.name
            ] }),
            T(S),
            /* @__PURE__ */ n(t1, { styleId: S.styleId, productName: S.name, options: e.filter((Me) => Me.colour.toLowerCase() === W.name.toLowerCase()) }, W.sku),
            /* @__PURE__ */ y("div", { className: "product-sections", children: [
              /* @__PURE__ */ y("details", { children: [
                /* @__PURE__ */ n("summary", { children: "Details" }),
                /* @__PURE__ */ y("ul", { children: [
                  /* @__PURE__ */ n("li", { children: S.categoryLabel }),
                  /* @__PURE__ */ y("li", { children: [
                    "Colour: ",
                    W.name
                  ] }),
                  /* @__PURE__ */ y("li", { children: [
                    "Style: ",
                    W.sku
                  ] }),
                  /* @__PURE__ */ n("li", { children: "Produced and shipped by our manufacturing partner." })
                ] })
              ] }),
              /* @__PURE__ */ y("details", { children: [
                /* @__PURE__ */ n("summary", { children: "Shipping & returns" }),
                /* @__PURE__ */ n("p", { children: "Shipping is calculated at checkout. Orders may ship from outside Canada, and delivery times shown at checkout are estimates." }),
                /* @__PURE__ */ y("p", { children: [
                  "If an item arrives faulty, damaged or wrong, email ",
                  /* @__PURE__ */ n("a", { href: "mailto:support@wonof1.com", children: "support@wonof1.com" }),
                  " within 14 days of delivery and we\u2019ll send a replacement or a refund. We don\u2019t accept change-of-mind returns, including the wrong size, so please check the size guide first."
                ] }),
                /* @__PURE__ */ n("p", { children: /* @__PURE__ */ n(_, { href: "/pages/terms", children: "Full terms" }) })
              ] })
            ] })
          ] })
        ] }),
        U.length > 0 && /* @__PURE__ */ y("section", { className: "related-products", "aria-labelledby": "related-title", children: [
          /* @__PURE__ */ n("h2", { id: "related-title", children: "You may also like" }),
          /* @__PURE__ */ n("div", { className: "products", children: U.map((Me) => H(Me, R)) })
        ] })
      ] });
    }
    let ut;
    if (Zs(u)) ut = Xe({ dept: u, category: o[1] });
    else if (u === "product") {
      let S = me.find((R) => R.id === o[2]);
      S && (ut = Ne({ p: S, dept: o[1] }));
    } else u === "home" && (ut = J());
    return /* @__PURE__ */ y(ye.Fragment, { children: [
      /* @__PURE__ */ n("a", { className: "skip", href: "#main", children: "Skip to content" }),
      u !== "home" && /* @__PURE__ */ n("div", { className: "strip" }),
      /* @__PURE__ */ y("div", { ref: p, onClickCapture: l, className: `site-navigation${u === "home" ? " home-navigation" : ""}${b ? " is-scrolled" : ""}`, onPointerLeave: () => {
        window.innerWidth > 650 && c(null);
      }, children: [
        /* @__PURE__ */ n(Dh, {}),
        /* @__PURE__ */ y("header", { className: "header", children: [
          /* @__PURE__ */ n("svg", { width: "0", height: "0", "aria-hidden": "true", style: { position: "absolute" }, children: /* @__PURE__ */ n("defs", { children: /* @__PURE__ */ y("filter", { id: "header-white-mark", colorInterpolationFilters: "sRGB", children: [
            /* @__PURE__ */ n("feColorMatrix", { type: "matrix", values: "0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.2126 -0.7152 -0.0722 0 1" }),
            /* @__PURE__ */ n("feComposite", { in2: "SourceGraphic", operator: "in" })
          ] }) }) }),
          /* @__PURE__ */ n("button", { className: "menu-button", "aria-expanded": g === "all", "aria-haspopup": "dialog", onClick: (S) => {
            h.current = S.currentTarget, c(g ? null : "all");
          }, children: "Menu" }),
          /* @__PURE__ */ n("nav", { className: "main-nav", "aria-label": "Shop", children: nu.map((S) => /* @__PURE__ */ n(_, { href: `/${S}`, "aria-expanded": g === S, "aria-controls": "menu", onPointerEnter: (R) => {
            R.pointerType === "mouse" && (h.current = R.currentTarget, c(S));
          }, onFocus: (R) => {
            !w.current && window.innerWidth > 650 && (h.current = R.currentTarget, c(S));
          }, onKeyDown: (R) => {
            R.key === "ArrowDown" && (R.preventDefault(), h.current = R.currentTarget, c(S), requestAnimationFrame(() => r.current?.querySelector("a")?.focus()));
          }, onClick: () => c(null), children: Aa(S) }, S)) }),
          /* @__PURE__ */ n(_, { className: "brand", href: "/#top", "aria-label": "WON OF ONE home", onPointerEnter: () => c(null), onClick: (S) => {
            S.defaultPrevented || S.metaKey || S.ctrlKey || S.shiftKey || S.altKey || (c(null), u === "home" ? (S.preventDefault(), window.scrollTo({ top: 0, behavior: Et() })) : (S.preventDefault(), kh(() => t.push("/#top", { scroll: !1 }))));
          }, children: /* @__PURE__ */ n(mn, { src: m1.logo, alt: "WON OF ONE", eager: !0 }) }),
          /* @__PURE__ */ n("nav", { className: "edition-nav", onPointerEnter: () => c(null), children: /* @__PURE__ */ n(l1, {}) })
        ] }),
        /* @__PURE__ */ n("div", { ref: r, id: "menu", className: "menu", hidden: !g || g === "all", onClick: () => c(null), children: (g === "all" ? nu : g ? [g] : []).map((S) => /* @__PURE__ */ y("nav", { "aria-label": `${Aa(S)} categories`, children: [
          g === "all" && /* @__PURE__ */ n("strong", { children: /* @__PURE__ */ n(_, { href: `/${S}`, children: Aa(S) }) }),
          /* @__PURE__ */ y(_, { href: `/${S}`, children: [
            "Shop all ",
            S
          ] }),
          Js(S).map((R) => /* @__PURE__ */ n(_, { href: sl(S, R), children: R }, R))
        ] }, S)) }),
        /* @__PURE__ */ n(Wh, { open: g === "all", close: m, groups: nu.map((S) => ({ label: Aa(S), href: `/${S}`, links: Js(S).map((R) => ({ label: R, href: sl(S, R) })) })) })
      ] }),
      /* @__PURE__ */ n("main", { id: "main", ref: A, tabIndex: -1, onClickCapture: l, children: ut }),
      /* @__PURE__ */ n(Vh, {}),
      /* @__PURE__ */ n(Zh, {}),
      u === "home" && /* @__PURE__ */ n(Yh, {}),
      /* @__PURE__ */ y("footer", { className: "live-footer", children: [
        /* @__PURE__ */ n("span", { children: "WO1 \xB7 WON OF ONE" }),
        /* @__PURE__ */ y("nav", { "aria-label": "Legal", children: [
          /* @__PURE__ */ n("a", { href: "/pages/privacy", children: "Privacy" }),
          /* @__PURE__ */ n("a", { href: "/pages/terms", children: "Terms" })
        ] }),
        /* @__PURE__ */ y("span", { children: [
          "\xA9 ",
          (/* @__PURE__ */ new Date()).getFullYear()
        ] })
      ] })
    ] });
  }

  // shopify/runtime/client.tsx
  var gn = document.getElementById("wo1-storefront");
  function aw() {
    let [e, a] = (0, zt.useState)(gn?.dataset.path || "/"), [t, l] = (0, zt.useState)({ path: "", options: [] }), o = (0, zt.useMemo)(() => ({ push(u, s) {
      let f = new URL(Jr(u), location.origin);
      history.pushState(null, "", f);
      let i = $r(f);
      a(i), s?.scroll !== !1 && window.scrollTo({ top: 0, behavior: "instant" }), f.hash && requestAnimationFrame(() => document.getElementById(f.hash.slice(1))?.scrollIntoView());
    } }), []);
    return (0, zt.useEffect)(() => {
      let u = () => a($r(new URL(location.href)));
      return u(), window.addEventListener("popstate", u), () => window.removeEventListener("popstate", u);
    }, []), (0, zt.useEffect)(() => {
      let u = me.find((f) => f.id === e.split("/")[3]);
      if (document.title = u ? `${u.name} | WON OF ONE` : `${e === "/" ? "WON OF ONE" : e.split("/")[1].replace(/^./, (f) => f.toUpperCase()) + " | WON OF ONE"}`, !u) return;
      let s = new AbortController();
      return fetch(`/products/${encodeURIComponent(u.id)}.js`, { signal: s.signal, headers: { Accept: "application/json" } }).then(async (f) => {
        if (!f.ok) return [];
        let i = await f.json(), d = i.options.map((c) => typeof c == "string" ? c : c.name), L = d.findIndex((c) => /^(color|colour)$/i.test(c)), g = d.findIndex((c) => /^size$/i.test(c));
        return L < 0 || g < 0 || window.Shopify?.currency?.active !== "CAD" ? [] : i.variants.filter((c) => c.available && c.price === u.price).map((c) => ({ colour: c.options[L], size: c.options[g], href: `/cart/${c.id}:1`, variantId: c.id }));
      }).then((f) => l({ path: e, options: f })).catch((f) => {
        f.name !== "AbortError" && l({ path: e, options: [] });
      }), () => s.abort();
    }, [e]), /* @__PURE__ */ n(bh, { path: e, router: o, children: /* @__PURE__ */ n(f1, { children: /* @__PURE__ */ n(hn, { buyOptions: t.path === e ? t.options : [] }) }) });
  }
  gn && (0, S1.hydrateRoot)(gn, /* @__PURE__ */ n(aw, {}));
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
