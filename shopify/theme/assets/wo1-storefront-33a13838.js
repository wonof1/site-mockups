"use strict";
(() => {
  var T1 = Object.create;
  var yn = Object.defineProperty;
  var D1 = Object.getOwnPropertyDescriptor;
  var B1 = Object.getOwnPropertyNames;
  var R1 = Object.getPrototypeOf, O1 = Object.prototype.hasOwnProperty;
  var Aa = (e, a) => () => {
    try {
      return a || e((a = { exports: {} }).exports, a), a.exports;
    } catch (t) {
      throw a = 0, t;
    }
  };
  var E1 = (e, a, t, l) => {
    if (a && typeof a == "object" || typeof a == "function")
      for (let o of B1(a))
        !O1.call(e, o) && o !== t && yn(e, o, { get: () => a[o], enumerable: !(l = D1(a, o)) || l.enumerable });
    return e;
  };
  var ne = (e, a, t) => (t = e != null ? T1(R1(e)) : {}, E1(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    a || !e || !e.__esModule ? yn(t, "default", { value: e, enumerable: !0 }) : t,
    e
  ));

  // node_modules/react/cjs/react.production.js
  var Dn = Aa((H) => {
    "use strict";
    var pf = /* @__PURE__ */ Symbol.for("react.transitional.element"), H1 = /* @__PURE__ */ Symbol.for("react.portal"), q1 = /* @__PURE__ */ Symbol.for("react.fragment"), z1 = /* @__PURE__ */ Symbol.for("react.strict_mode"), U1 = /* @__PURE__ */ Symbol.for("react.profiler"), N1 = /* @__PURE__ */ Symbol.for("react.consumer"), P1 = /* @__PURE__ */ Symbol.for("react.context"), F1 = /* @__PURE__ */ Symbol.for("react.forward_ref"), G1 = /* @__PURE__ */ Symbol.for("react.suspense"), _1 = /* @__PURE__ */ Symbol.for("react.memo"), Cn = /* @__PURE__ */ Symbol.for("react.lazy"), X1 = /* @__PURE__ */ Symbol.for("react.activity"), bn = Symbol.iterator;
    function V1(e) {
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
    function rl(e, a, t) {
      this.props = e, this.context = a, this.refs = An, this.updater = t || In;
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
    function Mn() {
    }
    Mn.prototype = rl.prototype;
    function mf(e, a, t) {
      this.props = e, this.context = a, this.refs = An, this.updater = t || In;
    }
    var hf = mf.prototype = new Mn();
    hf.constructor = mf;
    kn(hf, rl.prototype);
    hf.isPureReactComponent = !0;
    var xn = Array.isArray;
    function cf() {
    }
    var le = { H: null, A: null, T: null, S: null }, Tn = Object.prototype.hasOwnProperty;
    function gf(e, a, t) {
      var l = t.ref;
      return {
        $$typeof: pf,
        type: e,
        key: a,
        ref: l !== void 0 ? l : null,
        props: t
      };
    }
    function W1(e, a) {
      return gf(e.type, a, e.props);
    }
    function Lf(e) {
      return typeof e == "object" && e !== null && e.$$typeof === pf;
    }
    function Y1(e) {
      var a = { "=": "=0", ":": "=2" };
      return "$" + e.replace(/[=:]/g, function(t) {
        return a[t];
      });
    }
    var Sn = /\/+/g;
    function df(e, a) {
      return typeof e == "object" && e !== null && e.key != null ? Y1("" + e.key) : a.toString(36);
    }
    function K1(e) {
      switch (e.status) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw e.reason;
        default:
          switch (typeof e.status == "string" ? e.then(cf, cf) : (e.status = "pending", e.then(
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
              case pf:
              case H1:
                s = !0;
                break;
              case Cn:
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
        return o = o(e), s = l === "" ? "." + df(e, 0) : l, xn(o) ? (t = "", s != null && (t = s.replace(Sn, "$&/") + "/"), il(o, a, t, "", function(n) {
          return n;
        })) : o != null && (Lf(o) && (o = W1(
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
          l = e[i], u = f + df(l, i), s += il(
            l,
            a,
            t,
            u,
            o
          );
      else if (i = V1(e), typeof i == "function")
        for (e = i.call(e), i = 0; !(l = e.next()).done; )
          l = l.value, u = f + df(l, i++), s += il(
            l,
            a,
            t,
            u,
            o
          );
      else if (u === "object") {
        if (typeof e.then == "function")
          return il(
            K1(e),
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
    function j1(e) {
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
    var vn = typeof reportError == "function" ? reportError : function(e) {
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
    }, Z1 = {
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
        if (!Lf(e))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return e;
      }
    };
    H.Activity = X1;
    H.Children = Z1;
    H.Component = rl;
    H.Fragment = q1;
    H.Profiler = U1;
    H.PureComponent = mf;
    H.StrictMode = z1;
    H.Suspense = G1;
    H.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = le;
    H.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function(e) {
        return le.H.useMemoCache(e);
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
      return gf(e.type, o, l);
    };
    H.createContext = function(e) {
      return e = {
        $$typeof: P1,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null
      }, e.Provider = e, e.Consumer = {
        $$typeof: N1,
        _context: e
      }, e;
    };
    H.createElement = function(e, a, t) {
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
      return gf(e, u, o);
    };
    H.createRef = function() {
      return { current: null };
    };
    H.forwardRef = function(e) {
      return { $$typeof: F1, render: e };
    };
    H.isValidElement = Lf;
    H.lazy = function(e) {
      return {
        $$typeof: Cn,
        _payload: { _status: -1, _result: e },
        _init: j1
      };
    };
    H.memo = function(e, a) {
      return {
        $$typeof: _1,
        type: e,
        compare: a === void 0 ? null : a
      };
    };
    H.startTransition = function(e) {
      var a = le.T, t = {};
      le.T = t;
      try {
        var l = e(), o = le.S;
        o !== null && o(t, l), typeof l == "object" && l !== null && typeof l.then == "function" && l.then(cf, vn);
      } catch (u) {
        vn(u);
      } finally {
        a !== null && t.types !== null && (a.types = t.types), le.T = a;
      }
    };
    H.unstable_useCacheRefresh = function() {
      return le.H.useCacheRefresh();
    };
    H.use = function(e) {
      return le.H.use(e);
    };
    H.useActionState = function(e, a, t) {
      return le.H.useActionState(e, a, t);
    };
    H.useCallback = function(e, a) {
      return le.H.useCallback(e, a);
    };
    H.useContext = function(e) {
      return le.H.useContext(e);
    };
    H.useDebugValue = function() {
    };
    H.useDeferredValue = function(e, a) {
      return le.H.useDeferredValue(e, a);
    };
    H.useEffect = function(e, a) {
      return le.H.useEffect(e, a);
    };
    H.useEffectEvent = function(e) {
      return le.H.useEffectEvent(e);
    };
    H.useId = function() {
      return le.H.useId();
    };
    H.useImperativeHandle = function(e, a, t) {
      return le.H.useImperativeHandle(e, a, t);
    };
    H.useInsertionEffect = function(e, a) {
      return le.H.useInsertionEffect(e, a);
    };
    H.useLayoutEffect = function(e, a) {
      return le.H.useLayoutEffect(e, a);
    };
    H.useMemo = function(e, a) {
      return le.H.useMemo(e, a);
    };
    H.useOptimistic = function(e, a) {
      return le.H.useOptimistic(e, a);
    };
    H.useReducer = function(e, a, t) {
      return le.H.useReducer(e, a, t);
    };
    H.useRef = function(e) {
      return le.H.useRef(e);
    };
    H.useState = function(e) {
      return le.H.useState(e);
    };
    H.useSyncExternalStore = function(e, a, t) {
      return le.H.useSyncExternalStore(
        e,
        a,
        t
      );
    };
    H.useTransition = function() {
      return le.H.useTransition();
    };
    H.version = "19.2.8";
  });

  // node_modules/react/index.js
  var fe = Aa((cw, Bn) => {
    "use strict";
    Bn.exports = Dn();
  });

  // node_modules/scheduler/cjs/scheduler.production.js
  var Fn = Aa((ie) => {
    "use strict";
    function xf(e, a) {
      var t = e.length;
      e.push(a);
      e: for (; 0 < t; ) {
        var l = t - 1 >>> 1, o = e[l];
        if (0 < xu(o, a))
          e[l] = a, e[t] = o, t = l;
        else break e;
      }
    }
    function Ma(e) {
      return e.length === 0 ? null : e[0];
    }
    function vu(e) {
      if (e.length === 0) return null;
      var a = e[0], t = e.pop();
      if (t !== a) {
        e[0] = t;
        e: for (var l = 0, o = e.length, u = o >>> 1; l < u; ) {
          var s = 2 * (l + 1) - 1, f = e[s], i = s + 1, n = e[i];
          if (0 > xu(f, t))
            i < o && 0 > xu(n, f) ? (e[l] = n, e[i] = t, l = i) : (e[l] = f, e[s] = t, l = s);
          else if (i < o && 0 > xu(n, t))
            e[l] = n, e[i] = t, l = i;
          else break e;
        }
      }
      return a;
    }
    function xu(e, a) {
      var t = e.sortIndex - a.sortIndex;
      return t !== 0 ? t : e.id - a.id;
    }
    ie.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function" ? (Rn = performance, ie.unstable_now = function() {
      return Rn.now();
    }) : (wf = Date, On = wf.now(), ie.unstable_now = function() {
      return wf.now() - On;
    });
    var Rn, wf, On, za = [], ot = [], Q1 = 1, ra = null, Pe = 3, Sf = !1, ro = !1, no = !1, vf = !1, qn = typeof setTimeout == "function" ? setTimeout : null, zn = typeof clearTimeout == "function" ? clearTimeout : null, En = typeof setImmediate < "u" ? setImmediate : null;
    function Su(e) {
      for (var a = Ma(ot); a !== null; ) {
        if (a.callback === null) vu(ot);
        else if (a.startTime <= e)
          vu(ot), a.sortIndex = a.expirationTime, xf(za, a);
        else break;
        a = Ma(ot);
      }
    }
    function Cf(e) {
      if (no = !1, Su(e), !ro)
        if (Ma(za) !== null)
          ro = !0, dl || (dl = !0, nl());
        else {
          var a = Ma(ot);
          a !== null && If(Cf, a.startTime - e);
        }
    }
    var dl = !1, co = -1, Un = 5, Nn = -1;
    function Pn() {
      return vf ? !0 : !(ie.unstable_now() - Nn < Un);
    }
    function yf() {
      if (vf = !1, dl) {
        var e = ie.unstable_now();
        Nn = e;
        var a = !0;
        try {
          e: {
            ro = !1, no && (no = !1, zn(co), co = -1), Sf = !0;
            var t = Pe;
            try {
              a: {
                for (Su(e), ra = Ma(za); ra !== null && !(ra.expirationTime > e && Pn()); ) {
                  var l = ra.callback;
                  if (typeof l == "function") {
                    ra.callback = null, Pe = ra.priorityLevel;
                    var o = l(
                      ra.expirationTime <= e
                    );
                    if (e = ie.unstable_now(), typeof o == "function") {
                      ra.callback = o, Su(e), a = !0;
                      break a;
                    }
                    ra === Ma(za) && vu(za), Su(e);
                  } else vu(za);
                  ra = Ma(za);
                }
                if (ra !== null) a = !0;
                else {
                  var u = Ma(ot);
                  u !== null && If(
                    Cf,
                    u.startTime - e
                  ), a = !1;
                }
              }
              break e;
            } finally {
              ra = null, Pe = t, Sf = !1;
            }
            a = void 0;
          }
        } finally {
          a ? nl() : dl = !1;
        }
      }
    }
    var nl;
    typeof En == "function" ? nl = function() {
      En(yf);
    } : typeof MessageChannel < "u" ? (bf = new MessageChannel(), Hn = bf.port2, bf.port1.onmessage = yf, nl = function() {
      Hn.postMessage(null);
    }) : nl = function() {
      qn(yf, 0);
    };
    var bf, Hn;
    function If(e, a) {
      co = qn(function() {
        e(ie.unstable_now());
      }, a);
    }
    ie.unstable_IdlePriority = 5;
    ie.unstable_ImmediatePriority = 1;
    ie.unstable_LowPriority = 4;
    ie.unstable_NormalPriority = 3;
    ie.unstable_Profiling = null;
    ie.unstable_UserBlockingPriority = 2;
    ie.unstable_cancelCallback = function(e) {
      e.callback = null;
    };
    ie.unstable_forceFrameRate = function(e) {
      0 > e || 125 < e ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Un = 0 < e ? Math.floor(1e3 / e) : 5;
    };
    ie.unstable_getCurrentPriorityLevel = function() {
      return Pe;
    };
    ie.unstable_next = function(e) {
      switch (Pe) {
        case 1:
        case 2:
        case 3:
          var a = 3;
          break;
        default:
          a = Pe;
      }
      var t = Pe;
      Pe = a;
      try {
        return e();
      } finally {
        Pe = t;
      }
    };
    ie.unstable_requestPaint = function() {
      vf = !0;
    };
    ie.unstable_runWithPriority = function(e, a) {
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
      var t = Pe;
      Pe = e;
      try {
        return a();
      } finally {
        Pe = t;
      }
    };
    ie.unstable_scheduleCallback = function(e, a, t) {
      var l = ie.unstable_now();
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
        id: Q1++,
        callback: a,
        priorityLevel: e,
        startTime: t,
        expirationTime: o,
        sortIndex: -1
      }, t > l ? (e.sortIndex = t, xf(ot, e), Ma(za) === null && e === Ma(ot) && (no ? (zn(co), co = -1) : no = !0, If(Cf, t - l))) : (e.sortIndex = o, xf(za, e), ro || Sf || (ro = !0, dl || (dl = !0, nl()))), e;
    };
    ie.unstable_shouldYield = Pn;
    ie.unstable_wrapCallback = function(e) {
      var a = Pe;
      return function() {
        var t = Pe;
        Pe = a;
        try {
          return e.apply(this, arguments);
        } finally {
          Pe = t;
        }
      };
    };
  });

  // node_modules/scheduler/index.js
  var _n = Aa((mw, Gn) => {
    "use strict";
    Gn.exports = Fn();
  });

  // node_modules/react-dom/cjs/react-dom.production.js
  var Vn = Aa((Ge) => {
    "use strict";
    var J1 = fe();
    function Xn(e) {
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
    var Fe = {
      d: {
        f: ut,
        r: function() {
          throw Error(Xn(522));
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
    }, $1 = /* @__PURE__ */ Symbol.for("react.portal");
    function e0(e, a, t) {
      var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: $1,
        key: l == null ? null : "" + l,
        children: e,
        containerInfo: a,
        implementation: t
      };
    }
    var po = J1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function Cu(e, a) {
      if (e === "font") return "";
      if (typeof a == "string")
        return a === "use-credentials" ? a : "";
    }
    Ge.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Fe;
    Ge.createPortal = function(e, a) {
      var t = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!a || a.nodeType !== 1 && a.nodeType !== 9 && a.nodeType !== 11)
        throw Error(Xn(299));
      return e0(e, a, null, t);
    };
    Ge.flushSync = function(e) {
      var a = po.T, t = Fe.p;
      try {
        if (po.T = null, Fe.p = 2, e) return e();
      } finally {
        po.T = a, Fe.p = t, Fe.d.f();
      }
    };
    Ge.preconnect = function(e, a) {
      typeof e == "string" && (a ? (a = a.crossOrigin, a = typeof a == "string" ? a === "use-credentials" ? a : "" : void 0) : a = null, Fe.d.C(e, a));
    };
    Ge.prefetchDNS = function(e) {
      typeof e == "string" && Fe.d.D(e);
    };
    Ge.preinit = function(e, a) {
      if (typeof e == "string" && a && typeof a.as == "string") {
        var t = a.as, l = Cu(t, a.crossOrigin), o = typeof a.integrity == "string" ? a.integrity : void 0, u = typeof a.fetchPriority == "string" ? a.fetchPriority : void 0;
        t === "style" ? Fe.d.S(
          e,
          typeof a.precedence == "string" ? a.precedence : void 0,
          {
            crossOrigin: l,
            integrity: o,
            fetchPriority: u
          }
        ) : t === "script" && Fe.d.X(e, {
          crossOrigin: l,
          integrity: o,
          fetchPriority: u,
          nonce: typeof a.nonce == "string" ? a.nonce : void 0
        });
      }
    };
    Ge.preinitModule = function(e, a) {
      if (typeof e == "string")
        if (typeof a == "object" && a !== null) {
          if (a.as == null || a.as === "script") {
            var t = Cu(
              a.as,
              a.crossOrigin
            );
            Fe.d.M(e, {
              crossOrigin: t,
              integrity: typeof a.integrity == "string" ? a.integrity : void 0,
              nonce: typeof a.nonce == "string" ? a.nonce : void 0
            });
          }
        } else a == null && Fe.d.M(e);
    };
    Ge.preload = function(e, a) {
      if (typeof e == "string" && typeof a == "object" && a !== null && typeof a.as == "string") {
        var t = a.as, l = Cu(t, a.crossOrigin);
        Fe.d.L(e, t, {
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
    Ge.preloadModule = function(e, a) {
      if (typeof e == "string")
        if (a) {
          var t = Cu(a.as, a.crossOrigin);
          Fe.d.m(e, {
            as: typeof a.as == "string" && a.as !== "script" ? a.as : void 0,
            crossOrigin: t,
            integrity: typeof a.integrity == "string" ? a.integrity : void 0
          });
        } else Fe.d.m(e);
    };
    Ge.requestFormReset = function(e) {
      Fe.d.r(e);
    };
    Ge.unstable_batchedUpdates = function(e, a) {
      return e(a);
    };
    Ge.useFormState = function(e, a, t) {
      return po.H.useFormState(e, a, t);
    };
    Ge.useFormStatus = function() {
      return po.H.useHostTransitionStatus();
    };
    Ge.version = "19.2.8";
  });

  // node_modules/react-dom/index.js
  var Kn = Aa((gw, Yn) => {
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
  var sh = Aa((js) => {
    "use strict";
    var ve = _n(), bc = fe(), a0 = Kn();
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
    function $o(e) {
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
    function vc(e) {
      if (e.tag === 31) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function jn(e) {
      if ($o(e) !== e)
        throw Error(I(188));
    }
    function t0(e) {
      var a = e.alternate;
      if (!a) {
        if (a = $o(e), a === null) throw Error(I(188));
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
    function Cc(e) {
      var a = e.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return e;
      for (e = e.child; e !== null; ) {
        if (a = Cc(e), a !== null) return a;
        e = e.sibling;
      }
      return null;
    }
    var se = Object.assign, l0 = /* @__PURE__ */ Symbol.for("react.element"), Iu = /* @__PURE__ */ Symbol.for("react.transitional.element"), xo = /* @__PURE__ */ Symbol.for("react.portal"), Ll = /* @__PURE__ */ Symbol.for("react.fragment"), Ic = /* @__PURE__ */ Symbol.for("react.strict_mode"), ui = /* @__PURE__ */ Symbol.for("react.profiler"), kc = /* @__PURE__ */ Symbol.for("react.consumer"), Va = /* @__PURE__ */ Symbol.for("react.context"), er = /* @__PURE__ */ Symbol.for("react.forward_ref"), si = /* @__PURE__ */ Symbol.for("react.suspense"), fi = /* @__PURE__ */ Symbol.for("react.suspense_list"), ar = /* @__PURE__ */ Symbol.for("react.memo"), st = /* @__PURE__ */ Symbol.for("react.lazy"), ii = /* @__PURE__ */ Symbol.for("react.activity"), o0 = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), Zn = Symbol.iterator;
    function mo(e) {
      return e === null || typeof e != "object" ? null : (e = Zn && e[Zn] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var u0 = /* @__PURE__ */ Symbol.for("react.client.reference");
    function ri(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === u0 ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case Ll:
          return "Fragment";
        case ui:
          return "Profiler";
        case Ic:
          return "StrictMode";
        case si:
          return "Suspense";
        case fi:
          return "SuspenseList";
        case ii:
          return "Activity";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case xo:
            return "Portal";
          case Va:
            return e.displayName || "Context";
          case kc:
            return (e._context.displayName || "Context") + ".Consumer";
          case er:
            var a = e.render;
            return e = e.displayName, e || (e = a.displayName || a.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case ar:
            return a = e.displayName || null, a !== null ? a : ri(e.type) || "Memo";
          case st:
            a = e._payload, e = e._init;
            try {
              return ri(e(a));
            } catch {
            }
        }
      return null;
    }
    var So = Array.isArray, E = bc.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Y = a0.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Gt = {
      pending: !1,
      data: null,
      method: null,
      action: null
    }, ni = [], wl = -1;
    function Oa(e) {
      return { current: e };
    }
    function Ae(e) {
      0 > wl || (e.current = ni[wl], ni[wl] = null, wl--);
    }
    function te(e, a) {
      wl++, ni[wl] = e.current, e.current = a;
    }
    var Ra = Oa(null), No = Oa(null), Lt = Oa(null), os = Oa(null);
    function us(e, a) {
      switch (te(Lt, a), te(No, e), te(Ra, null), a.nodeType) {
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
      Ae(Ra), te(Ra, e);
    }
    function ql() {
      Ae(Ra), Ae(No), Ae(Lt);
    }
    function di(e) {
      e.memoizedState !== null && te(os, e);
      var a = Ra.current, t = Wm(a, e.type);
      a !== t && (te(No, e), te(Ra, t));
    }
    function ss(e) {
      No.current === e && (Ae(Ra), Ae(No)), os.current === e && (Ae(os), Zo._currentValue = Gt);
    }
    var kf, Qn;
    function Ut(e) {
      if (kf === void 0)
        try {
          throw Error();
        } catch (t) {
          var a = t.stack.trim().match(/\n( *(at )?)/);
          kf = a && a[1] || "", Qn = -1 < t.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < t.stack.indexOf("@") ? "@unknown:0:0" : "";
        }
      return `
` + kf + e + Qn;
    }
    var Af = !1;
    function Mf(e, a) {
      if (!e || Af) return "";
      Af = !0;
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
                    var g = `
` + i[l].replace(" at new ", " at ");
                    return e.displayName && g.includes("<anonymous>") && (g = g.replace("<anonymous>", e.displayName)), g;
                  }
                while (1 <= l && 0 <= o);
              break;
            }
        }
      } finally {
        Af = !1, Error.prepareStackTrace = t;
      }
      return (t = e ? e.displayName || e.name : "") ? Ut(t) : "";
    }
    function s0(e, a) {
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
          return Mf(e.type, !1);
        case 11:
          return Mf(e.type.render, !1);
        case 1:
          return Mf(e.type, !0);
        case 31:
          return Ut("Activity");
        default:
          return "";
      }
    }
    function Jn(e) {
      try {
        var a = "", t = null;
        do
          a += s0(e, t), t = e, e = e.return;
        while (e);
        return a;
      } catch (l) {
        return `
Error generating stack: ` + l.message + `
` + l.stack;
      }
    }
    var ci = Object.prototype.hasOwnProperty, tr = ve.unstable_scheduleCallback, Tf = ve.unstable_cancelCallback, f0 = ve.unstable_shouldYield, i0 = ve.unstable_requestPaint, ta = ve.unstable_now, r0 = ve.unstable_getCurrentPriorityLevel, Ac = ve.unstable_ImmediatePriority, Mc = ve.unstable_UserBlockingPriority, fs = ve.unstable_NormalPriority, n0 = ve.unstable_LowPriority, Tc = ve.unstable_IdlePriority, d0 = ve.log, c0 = ve.unstable_setDisableYieldValue, eu = null, la = null;
    function ct(e) {
      if (typeof d0 == "function" && c0(e), la && typeof la.setStrictMode == "function")
        try {
          la.setStrictMode(eu, e);
        } catch {
        }
    }
    var oa = Math.clz32 ? Math.clz32 : h0, p0 = Math.log, m0 = Math.LN2;
    function h0(e) {
      return e >>>= 0, e === 0 ? 32 : 31 - (p0(e) / m0 | 0) | 0;
    }
    var ku = 256, Au = 262144, Mu = 4194304;
    function Nt(e) {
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
      return f !== 0 ? (l = f & ~u, l !== 0 ? o = Nt(l) : (s &= f, s !== 0 ? o = Nt(s) : t || (t = f & ~e, t !== 0 && (o = Nt(t))))) : (f = l & ~u, f !== 0 ? o = Nt(f) : s !== 0 ? o = Nt(s) : t || (t = l & ~e, t !== 0 && (o = Nt(t)))), o === 0 ? 0 : a !== 0 && a !== o && (a & u) === 0 && (u = o & -o, t = a & -a, u >= t || u === 32 && (t & 4194048) !== 0) ? a : o;
    }
    function au(e, a) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & a) === 0;
    }
    function g0(e, a) {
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
      var e = Mu;
      return Mu <<= 1, (Mu & 62914560) === 0 && (Mu = 4194304), e;
    }
    function Df(e) {
      for (var a = [], t = 0; 31 > t; t++) a.push(e);
      return a;
    }
    function tu(e, a) {
      e.pendingLanes |= a, a !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
    }
    function L0(e, a, t, l, o, u) {
      var s = e.pendingLanes;
      e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= t, e.entangledLanes &= t, e.errorRecoveryDisabledLanes &= t, e.shellSuspendCounter = 0;
      var f = e.entanglements, i = e.expirationTimes, n = e.hiddenUpdates;
      for (t = s & ~t; 0 < t; ) {
        var g = 31 - oa(t), L = 1 << g;
        f[g] = 0, i[g] = -1;
        var d = n[g];
        if (d !== null)
          for (n[g] = null, g = 0; g < d.length; g++) {
            var m = d[g];
            m !== null && (m.lane &= -536870913);
          }
        t &= ~L;
      }
      l !== 0 && Bc(e, l, 0), u !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(s & ~a));
    }
    function Bc(e, a, t) {
      e.pendingLanes |= a, e.suspendedLanes &= ~a;
      var l = 31 - oa(a);
      e.entangledLanes |= a, e.entanglements[l] = e.entanglements[l] | 1073741824 | t & 261930;
    }
    function Rc(e, a) {
      var t = e.entangledLanes |= a;
      for (e = e.entanglements; t; ) {
        var l = 31 - oa(t), o = 1 << l;
        o & a | e[l] & a && (e[l] |= a), t &= ~o;
      }
    }
    function Oc(e, a) {
      var t = a & -a;
      return t = (t & 42) !== 0 ? 1 : lr(t), (t & (e.suspendedLanes | a)) !== 0 ? 0 : t;
    }
    function lr(e) {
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
    function or(e) {
      return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
    }
    function Ec() {
      var e = Y.p;
      return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : lh(e.type));
    }
    function $n(e, a) {
      var t = Y.p;
      try {
        return Y.p = e, a();
      } finally {
        Y.p = t;
      }
    }
    var Dt = Math.random().toString(36).slice(2), Be = "__reactFiber$" + Dt, Ze = "__reactProps$" + Dt, Yl = "__reactContainer$" + Dt, pi = "__reactEvents$" + Dt, w0 = "__reactListeners$" + Dt, y0 = "__reactHandles$" + Dt, ed = "__reactResources$" + Dt, lu = "__reactMarker$" + Dt;
    function ur(e) {
      delete e[Be], delete e[Ze], delete e[pi], delete e[w0], delete e[y0];
    }
    function yl(e) {
      var a = e[Be];
      if (a) return a;
      for (var t = e.parentNode; t; ) {
        if (a = t[Yl] || t[Be]) {
          if (t = a.alternate, a.child !== null || t !== null && t.child !== null)
            for (e = ic(e); e !== null; ) {
              if (t = e[Be]) return t;
              e = ic(e);
            }
          return a;
        }
        e = t, t = e.parentNode;
      }
      return null;
    }
    function Kl(e) {
      if (e = e[Be] || e[Yl]) {
        var a = e.tag;
        if (a === 5 || a === 6 || a === 13 || a === 31 || a === 26 || a === 27 || a === 3)
          return e;
      }
      return null;
    }
    function vo(e) {
      var a = e.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return e.stateNode;
      throw Error(I(33));
    }
    function Tl(e) {
      var a = e[ed];
      return a || (a = e[ed] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), a;
    }
    function ke(e) {
      e[lu] = !0;
    }
    var Hc = /* @__PURE__ */ new Set(), qc = {};
    function Jt(e, a) {
      zl(e, a), zl(e + "Capture", a);
    }
    function zl(e, a) {
      for (qc[e] = a, e = 0; e < a.length; e++)
        Hc.add(a[e]);
    }
    var b0 = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), ad = {}, td = {};
    function x0(e) {
      return ci.call(td, e) ? !0 : ci.call(ad, e) ? !1 : b0.test(e) ? td[e] = !0 : (ad[e] = !0, !1);
    }
    function _u(e, a, t) {
      if (x0(a))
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
    function da(e) {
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
    function S0(e, a, t) {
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
    function mi(e) {
      if (!e._valueTracker) {
        var a = zc(e) ? "checked" : "value";
        e._valueTracker = S0(
          e,
          a,
          "" + e[a]
        );
      }
    }
    function Uc(e) {
      if (!e) return !1;
      var a = e._valueTracker;
      if (!a) return !0;
      var t = a.getValue(), l = "";
      return e && (l = zc(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== t ? (a.setValue(e), !0) : !1;
    }
    function is(e) {
      if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var v0 = /[\n"\\]/g;
    function ma(e) {
      return e.replace(
        v0,
        function(a) {
          return "\\" + a.charCodeAt(0).toString(16) + " ";
        }
      );
    }
    function hi(e, a, t, l, o, u, s, f) {
      e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), a != null ? s === "number" ? (a === 0 && e.value === "" || e.value != a) && (e.value = "" + da(a)) : e.value !== "" + da(a) && (e.value = "" + da(a)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), a != null ? gi(e, s, da(a)) : t != null ? gi(e, s, da(t)) : l != null && e.removeAttribute("value"), o == null && u != null && (e.defaultChecked = !!u), o != null && (e.checked = o && typeof o != "function" && typeof o != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.name = "" + da(f) : e.removeAttribute("name");
    }
    function Nc(e, a, t, l, o, u, s, f) {
      if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), a != null || t != null) {
        if (!(u !== "submit" && u !== "reset" || a != null)) {
          mi(e);
          return;
        }
        t = t != null ? "" + da(t) : "", a = a != null ? "" + da(a) : t, f || a === e.value || (e.value = a), e.defaultValue = a;
      }
      l = l ?? o, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = f ? e.checked : !!l, e.defaultChecked = !!l, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), mi(e);
    }
    function gi(e, a, t) {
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
        for (t = "" + da(t), a = null, o = 0; o < e.length; o++) {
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
      if (a != null && (a = "" + da(a), a !== e.value && (e.value = a), t == null)) {
        e.defaultValue !== a && (e.defaultValue = a);
        return;
      }
      e.defaultValue = t != null ? "" + da(t) : "";
    }
    function Fc(e, a, t, l) {
      if (a == null) {
        if (l != null) {
          if (t != null) throw Error(I(92));
          if (So(l)) {
            if (1 < l.length) throw Error(I(93));
            l = l[0];
          }
          t = l;
        }
        t == null && (t = ""), a = t;
      }
      t = da(a), e.defaultValue = t, l = e.textContent, l === t && l !== "" && l !== null && (e.value = l), mi(e);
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
    var C0 = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " "
      )
    );
    function ld(e, a, t) {
      var l = a.indexOf("--") === 0;
      t == null || typeof t == "boolean" || t === "" ? l ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "" : l ? e.setProperty(a, t) : typeof t != "number" || t === 0 || C0.has(a) ? a === "float" ? e.cssFloat = t : e[a] = ("" + t).trim() : e[a] = t + "px";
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
    function sr(e) {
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
    var I0 = /* @__PURE__ */ new Map([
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
    ]), k0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Xu(e) {
      return k0.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
    }
    function Wa() {
    }
    var Li = null;
    function fr(e) {
      return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
    }
    var bl = null, Bl = null;
    function od(e) {
      var a = Kl(e);
      if (a && (e = a.stateNode)) {
        var t = e[Ze] || null;
        e: switch (e = a.stateNode, a.type) {
          case "input":
            if (hi(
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
                'input[name="' + ma(
                  "" + a
                ) + '"][type="radio"]'
              ), a = 0; a < t.length; a++) {
                var l = t[a];
                if (l !== e && l.form === e.form) {
                  var o = l[Ze] || null;
                  if (!o) throw Error(I(90));
                  hi(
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
                l = t[a], l.form === e.form && Uc(l);
            }
            break e;
          case "textarea":
            Pc(e, t.value, t.defaultValue);
            break e;
          case "select":
            a = t.value, a != null && Dl(e, !!t.multiple, a, !1);
        }
      }
    }
    var Bf = !1;
    function _c(e, a, t) {
      if (Bf) return e(a, t);
      Bf = !0;
      try {
        var l = e(a);
        return l;
      } finally {
        if (Bf = !1, (bl !== null || Bl !== null) && (Vs(), bl && (a = bl, e = Bl, Bl = bl = null, od(a), e)))
          for (a = 0; a < e.length; a++) od(e[a]);
      }
    }
    function Po(e, a) {
      var t = e.stateNode;
      if (t === null) return null;
      var l = t[Ze] || null;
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
    var Qa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), wi = !1;
    if (Qa)
      try {
        cl = {}, Object.defineProperty(cl, "passive", {
          get: function() {
            wi = !0;
          }
        }), window.addEventListener("test", cl, cl), window.removeEventListener("test", cl, cl);
      } catch {
        wi = !1;
      }
    var cl, pt = null, ir = null, Vu = null;
    function Xc() {
      if (Vu) return Vu;
      var e, a = ir, t = a.length, l, o = "value" in pt ? pt.value : pt.textContent, u = o.length;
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
    function ud() {
      return !1;
    }
    function Qe(e) {
      function a(t, l, o, u, s) {
        this._reactName = t, this._targetInst = o, this.type = l, this.nativeEvent = u, this.target = s, this.currentTarget = null;
        for (var f in e)
          e.hasOwnProperty(f) && (t = e[f], this[f] = t ? t(u) : u[f]);
        return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Du : ud, this.isPropagationStopped = ud, this;
      }
      return se(a.prototype, {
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
    var $t = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function(e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0
    }, Es = Qe($t), ou = se({}, $t, { view: 0, detail: 0 }), A0 = Qe(ou), Rf, Of, ho, Hs = se({}, ou, {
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
      getModifierState: rr,
      button: 0,
      buttons: 0,
      relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
      },
      movementX: function(e) {
        return "movementX" in e ? e.movementX : (e !== ho && (ho && e.type === "mousemove" ? (Rf = e.screenX - ho.screenX, Of = e.screenY - ho.screenY) : Of = Rf = 0, ho = e), Rf);
      },
      movementY: function(e) {
        return "movementY" in e ? e.movementY : Of;
      }
    }), sd = Qe(Hs), M0 = se({}, Hs, { dataTransfer: 0 }), T0 = Qe(M0), D0 = se({}, ou, { relatedTarget: 0 }), Ef = Qe(D0), B0 = se({}, $t, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), R0 = Qe(B0), O0 = se({}, $t, {
      clipboardData: function(e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      }
    }), E0 = Qe(O0), H0 = se({}, $t, { data: 0 }), fd = Qe(H0), q0 = {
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
    }, z0 = {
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
    }, U0 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    };
    function N0(e) {
      var a = this.nativeEvent;
      return a.getModifierState ? a.getModifierState(e) : (e = U0[e]) ? !!a[e] : !1;
    }
    function rr() {
      return N0;
    }
    var P0 = se({}, ou, {
      key: function(e) {
        if (e.key) {
          var a = q0[e.key] || e.key;
          if (a !== "Unidentified") return a;
        }
        return e.type === "keypress" ? (e = Wu(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? z0[e.keyCode] || "Unidentified" : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: rr,
      charCode: function(e) {
        return e.type === "keypress" ? Wu(e) : 0;
      },
      keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function(e) {
        return e.type === "keypress" ? Wu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      }
    }), F0 = Qe(P0), G0 = se({}, Hs, {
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
    }), id = Qe(G0), _0 = se({}, ou, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: rr
    }), X0 = Qe(_0), V0 = se({}, $t, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), W0 = Qe(V0), Y0 = se({}, Hs, {
      deltaX: function(e) {
        return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
      },
      deltaY: function(e) {
        return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
      },
      deltaZ: 0,
      deltaMode: 0
    }), K0 = Qe(Y0), j0 = se({}, $t, {
      newState: 0,
      oldState: 0
    }), Z0 = Qe(j0), Q0 = [9, 13, 27, 32], nr = Qa && "CompositionEvent" in window, ko = null;
    Qa && "documentMode" in document && (ko = document.documentMode);
    var J0 = Qa && "TextEvent" in window && !ko, Vc = Qa && (!nr || ko && 8 < ko && 11 >= ko), rd = " ", nd = !1;
    function Wc(e, a) {
      switch (e) {
        case "keyup":
          return Q0.indexOf(a.keyCode) !== -1;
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
    var xl = !1;
    function $0(e, a) {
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
    function eg(e, a) {
      if (xl)
        return e === "compositionend" || !nr && Wc(e, a) ? (e = Xc(), Vu = ir = pt = null, xl = !1, e) : null;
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
    var ag = {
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
      return a === "input" ? !!ag[e.type] : a === "textarea";
    }
    function Kc(e, a, t, l) {
      bl ? Bl ? Bl.push(l) : Bl = [l] : bl = l, a = ks(a, "onChange"), 0 < a.length && (t = new Es(
        "onChange",
        "change",
        null,
        t,
        l
      ), e.push({ event: t, listeners: a }));
    }
    var Ao = null, Fo = null;
    function tg(e) {
      _m(e, 0);
    }
    function qs(e) {
      var a = vo(e);
      if (Uc(a)) return e;
    }
    function cd(e, a) {
      if (e === "change") return a;
    }
    var jc = !1;
    Qa && (Qa ? (Ru = "oninput" in document, Ru || (Hf = document.createElement("div"), Hf.setAttribute("oninput", "return;"), Ru = typeof Hf.oninput == "function"), Bu = Ru) : Bu = !1, jc = Bu && (!document.documentMode || 9 < document.documentMode));
    var Bu, Ru, Hf;
    function pd() {
      Ao && (Ao.detachEvent("onpropertychange", Zc), Fo = Ao = null);
    }
    function Zc(e) {
      if (e.propertyName === "value" && qs(Fo)) {
        var a = [];
        Kc(
          a,
          Fo,
          e,
          fr(e)
        ), _c(tg, a);
      }
    }
    function lg(e, a, t) {
      e === "focusin" ? (pd(), Ao = a, Fo = t, Ao.attachEvent("onpropertychange", Zc)) : e === "focusout" && pd();
    }
    function og(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return qs(Fo);
    }
    function ug(e, a) {
      if (e === "click") return qs(a);
    }
    function sg(e, a) {
      if (e === "input" || e === "change")
        return qs(a);
    }
    function fg(e, a) {
      return e === a && (e !== 0 || 1 / e === 1 / a) || e !== e && a !== a;
    }
    var sa = typeof Object.is == "function" ? Object.is : fg;
    function Go(e, a) {
      if (sa(e, a)) return !0;
      if (typeof e != "object" || e === null || typeof a != "object" || a === null)
        return !1;
      var t = Object.keys(e), l = Object.keys(a);
      if (t.length !== l.length) return !1;
      for (l = 0; l < t.length; l++) {
        var o = t[l];
        if (!ci.call(a, o) || !sa(e[o], a[o]))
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
    function dr(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a && (a === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || a === "textarea" || e.contentEditable === "true");
    }
    var ig = Qa && "documentMode" in document && 11 >= document.documentMode, Sl = null, yi = null, Mo = null, bi = !1;
    function gd(e, a, t) {
      var l = t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
      bi || Sl == null || Sl !== is(l) || (l = Sl, "selectionStart" in l && dr(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
        anchorNode: l.anchorNode,
        anchorOffset: l.anchorOffset,
        focusNode: l.focusNode,
        focusOffset: l.focusOffset
      }), Mo && Go(Mo, l) || (Mo = l, l = ks(yi, "onSelect"), 0 < l.length && (a = new Es(
        "onSelect",
        "select",
        null,
        a,
        t
      ), e.push({ event: a, listeners: l }), a.target = Sl)));
    }
    function zt(e, a) {
      var t = {};
      return t[e.toLowerCase()] = a.toLowerCase(), t["Webkit" + e] = "webkit" + a, t["Moz" + e] = "moz" + a, t;
    }
    var vl = {
      animationend: zt("Animation", "AnimationEnd"),
      animationiteration: zt("Animation", "AnimationIteration"),
      animationstart: zt("Animation", "AnimationStart"),
      transitionrun: zt("Transition", "TransitionRun"),
      transitionstart: zt("Transition", "TransitionStart"),
      transitioncancel: zt("Transition", "TransitionCancel"),
      transitionend: zt("Transition", "TransitionEnd")
    }, qf = {}, $c = {};
    Qa && ($c = document.createElement("div").style, "AnimationEvent" in window || (delete vl.animationend.animation, delete vl.animationiteration.animation, delete vl.animationstart.animation), "TransitionEvent" in window || delete vl.transitionend.transition);
    function el(e) {
      if (qf[e]) return qf[e];
      if (!vl[e]) return e;
      var a = vl[e], t;
      for (t in a)
        if (a.hasOwnProperty(t) && t in $c)
          return qf[e] = a[t];
      return e;
    }
    var ep = el("animationend"), ap = el("animationiteration"), tp = el("animationstart"), rg = el("transitionrun"), ng = el("transitionstart"), dg = el("transitioncancel"), lp = el("transitionend"), op = /* @__PURE__ */ new Map(), xi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
    xi.push("scrollEnd");
    function va(e, a) {
      op.set(e, a), Jt(a, [e]);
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
    }, na = [], Cl = 0, cr = 0;
    function zs() {
      for (var e = Cl, a = cr = Cl = 0; a < e; ) {
        var t = na[a];
        na[a++] = null;
        var l = na[a];
        na[a++] = null;
        var o = na[a];
        na[a++] = null;
        var u = na[a];
        if (na[a++] = null, l !== null && o !== null) {
          var s = l.pending;
          s === null ? o.next = o : (o.next = s.next, s.next = o), l.pending = o;
        }
        u !== 0 && up(t, o, u);
      }
    }
    function Us(e, a, t, l) {
      na[Cl++] = e, na[Cl++] = a, na[Cl++] = t, na[Cl++] = l, cr |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
    }
    function pr(e, a, t, l) {
      return Us(e, a, t, l), ns(e);
    }
    function al(e, a) {
      return Us(e, null, null, a), ns(e);
    }
    function up(e, a, t) {
      e.lanes |= t;
      var l = e.alternate;
      l !== null && (l.lanes |= t);
      for (var o = !1, u = e.return; u !== null; )
        u.childLanes |= t, l = u.alternate, l !== null && (l.childLanes |= t), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (o = !0)), e = u, u = u.return;
      return e.tag === 3 ? (u = e.stateNode, o && a !== null && (o = 31 - oa(t), e = u.hiddenUpdates, l = e[o], l === null ? e[o] = [a] : l.push(a), a.lane = t | 536870912), u) : null;
    }
    function ns(e) {
      if (50 < zo)
        throw zo = 0, Gi = null, Error(I(185));
      for (var a = e.return; a !== null; )
        e = a, a = e.return;
      return e.tag === 3 ? e.stateNode : null;
    }
    var Il = {};
    function cg(e, a, t, l) {
      this.tag = e, this.key = t, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = a, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function ea(e, a, t, l) {
      return new cg(e, a, t, l);
    }
    function mr(e) {
      return e = e.prototype, !(!e || !e.isReactComponent);
    }
    function Ka(e, a) {
      var t = e.alternate;
      return t === null ? (t = ea(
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
    function Yu(e, a, t, l, o, u) {
      var s = 0;
      if (l = e, typeof e == "function") mr(e) && (s = 1);
      else if (typeof e == "string")
        s = hL(
          e,
          t,
          Ra.current
        ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
      else
        e: switch (e) {
          case ii:
            return e = ea(31, t, a, o), e.elementType = ii, e.lanes = u, e;
          case Ll:
            return _t(t.children, o, u, a);
          case Ic:
            s = 8, o |= 24;
            break;
          case ui:
            return e = ea(12, t, a, o | 2), e.elementType = ui, e.lanes = u, e;
          case si:
            return e = ea(13, t, a, o), e.elementType = si, e.lanes = u, e;
          case fi:
            return e = ea(19, t, a, o), e.elementType = fi, e.lanes = u, e;
          default:
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case Va:
                  s = 10;
                  break e;
                case kc:
                  s = 9;
                  break e;
                case er:
                  s = 11;
                  break e;
                case ar:
                  s = 14;
                  break e;
                case st:
                  s = 16, l = null;
                  break e;
              }
            s = 29, t = Error(
              I(130, e === null ? "null" : typeof e, "")
            ), l = null;
        }
      return a = ea(s, t, a, o), a.elementType = e, a.type = l, a.lanes = u, a;
    }
    function _t(e, a, t, l) {
      return e = ea(7, e, l, a), e.lanes = t, e;
    }
    function zf(e, a, t) {
      return e = ea(6, e, null, a), e.lanes = t, e;
    }
    function fp(e) {
      var a = ea(18, null, null, 0);
      return a.stateNode = e, a;
    }
    function Uf(e, a, t) {
      return a = ea(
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
    function ha(e, a) {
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
    var kl = [], Al = 0, ds = null, _o = 0, ca = [], pa = 0, kt = null, Ta = 1, Da = "";
    function _a(e, a) {
      kl[Al++] = _o, kl[Al++] = ds, ds = e, _o = a;
    }
    function ip(e, a, t) {
      ca[pa++] = Ta, ca[pa++] = Da, ca[pa++] = kt, kt = e;
      var l = Ta;
      e = Da;
      var o = 32 - oa(l) - 1;
      l &= ~(1 << o), t += 1;
      var u = 32 - oa(a) + o;
      if (30 < u) {
        var s = o - o % 5;
        u = (l & (1 << s) - 1).toString(32), l >>= s, o -= s, Ta = 1 << 32 - oa(a) + o | t << o | l, Da = u + e;
      } else
        Ta = 1 << u | t << o | l, Da = e;
    }
    function hr(e) {
      e.return !== null && (_a(e, 1), ip(e, 1, 0));
    }
    function gr(e) {
      for (; e === ds; )
        ds = kl[--Al], kl[Al] = null, _o = kl[--Al], kl[Al] = null;
      for (; e === kt; )
        kt = ca[--pa], ca[pa] = null, Da = ca[--pa], ca[pa] = null, Ta = ca[--pa], ca[pa] = null;
    }
    function rp(e, a) {
      ca[pa++] = Ta, ca[pa++] = Da, ca[pa++] = kt, Ta = a.id, Da = a.overflow, kt = e;
    }
    var Re = null, ue = null, X = !1, wt = null, ga = !1, Si = Error(I(519));
    function At(e) {
      var a = Error(
        I(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
          ""
        )
      );
      throw Xo(ha(a, e)), Si;
    }
    function wd(e) {
      var a = e.stateNode, t = e.type, l = e.memoizedProps;
      switch (a[Be] = e, a[Ze] = l, t) {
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
          for (t = 0; t < Ko.length; t++)
            P(Ko[t], a);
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
          P("invalid", a), Nc(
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
          P("invalid", a), Fc(a, l.value, l.defaultValue, l.children);
      }
      t = l.children, typeof t != "string" && typeof t != "number" && typeof t != "bigint" || a.textContent === "" + t || l.suppressHydrationWarning === !0 || Vm(a.textContent, t) ? (l.popover != null && (P("beforetoggle", a), P("toggle", a)), l.onScroll != null && P("scroll", a), l.onScrollEnd != null && P("scrollend", a), l.onClick != null && (a.onclick = Wa), a = !0) : a = !1, a || At(e, !0);
    }
    function yd(e) {
      for (Re = e.return; Re; )
        switch (Re.tag) {
          case 5:
          case 31:
          case 13:
            ga = !1;
            return;
          case 27:
          case 3:
            ga = !0;
            return;
          default:
            Re = Re.return;
        }
    }
    function pl(e) {
      if (e !== Re) return !1;
      if (!X) return yd(e), X = !0, !1;
      var a = e.tag, t;
      if ((t = a !== 3 && a !== 27) && ((t = a === 5) && (t = e.type, t = !(t !== "form" && t !== "button") || Yi(e.type, e.memoizedProps)), t = !t), t && ue && At(e), yd(e), a === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(I(317));
        ue = fc(e);
      } else if (a === 31) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(I(317));
        ue = fc(e);
      } else
        a === 27 ? (a = ue, Bt(e.type) ? (e = Qi, Qi = null, ue = e) : ue = a) : ue = Re ? wa(e.stateNode.nextSibling) : null;
      return !0;
    }
    function Yt() {
      ue = Re = null, X = !1;
    }
    function Nf() {
      var e = wt;
      return e !== null && (Ke === null ? Ke = e : Ke.push.apply(
        Ke,
        e
      ), wt = null), e;
    }
    function Xo(e) {
      wt === null ? wt = [e] : wt.push(e);
    }
    var vi = Oa(null), tl = null, Ya = null;
    function it(e, a, t) {
      te(vi, a._currentValue), a._currentValue = t;
    }
    function ja(e) {
      e._currentValue = vi.current, Ae(vi);
    }
    function Ci(e, a, t) {
      for (; e !== null; ) {
        var l = e.alternate;
        if ((e.childLanes & a) !== a ? (e.childLanes |= a, l !== null && (l.childLanes |= a)) : l !== null && (l.childLanes & a) !== a && (l.childLanes |= a), e === t) break;
        e = e.return;
      }
    }
    function Ii(e, a, t, l) {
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
          if (s = o.return, s === null) throw Error(I(341));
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
          if (s === null) throw Error(I(387));
          if (s = s.memoizedProps, s !== null) {
            var f = o.type;
            sa(o.pendingProps.value, s.value) || (e !== null ? e.push(f) : e = [f]);
          }
        } else if (o === os.current) {
          if (s = o.alternate, s === null) throw Error(I(387));
          s.memoizedState.memoizedState !== o.memoizedState.memoizedState && (e !== null ? e.push(Zo) : e = [Zo]);
        }
        o = o.return;
      }
      e !== null && Ii(
        a,
        e,
        t,
        l
      ), a.flags |= 262144;
    }
    function cs(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!sa(
          e.context._currentValue,
          e.memoizedValue
        ))
          return !0;
        e = e.next;
      }
      return !1;
    }
    function Kt(e) {
      tl = e, Ya = null, e = e.dependencies, e !== null && (e.firstContext = null);
    }
    function Oe(e) {
      return np(tl, e);
    }
    function Ou(e, a) {
      return tl === null && Kt(e), np(e, a);
    }
    function np(e, a) {
      var t = a._currentValue;
      if (a = { context: a, memoizedValue: t, next: null }, Ya === null) {
        if (e === null) throw Error(I(308));
        Ya = a, e.dependencies = { lanes: 0, firstContext: a }, e.flags |= 524288;
      } else Ya = Ya.next = a;
      return t;
    }
    var pg = typeof AbortController < "u" ? AbortController : function() {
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
    }, mg = ve.unstable_scheduleCallback, hg = ve.unstable_NormalPriority, ye = {
      $$typeof: Va,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0
    };
    function Lr() {
      return {
        controller: new pg(),
        data: /* @__PURE__ */ new Map(),
        refCount: 0
      };
    }
    function uu(e) {
      e.refCount--, e.refCount === 0 && mg(hg, function() {
        e.controller.abort();
      });
    }
    var To = null, ki = 0, Nl = 0, Rl = null;
    function gg(e, a) {
      if (To === null) {
        var t = To = [];
        ki = 0, Nl = Gr(), Rl = {
          status: "pending",
          value: void 0,
          then: function(l) {
            t.push(l);
          }
        };
      }
      return ki++, a.then(bd, bd), a;
    }
    function bd() {
      if (--ki === 0 && To !== null) {
        Rl !== null && (Rl.status = "fulfilled");
        var e = To;
        To = null, Nl = 0, Rl = null;
        for (var a = 0; a < e.length; a++) (0, e[a])();
      }
    }
    function Lg(e, a) {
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
    var xd = E.S;
    E.S = function(e, a) {
      Cm = ta(), typeof a == "object" && a !== null && typeof a.then == "function" && gg(e, a), xd !== null && xd(e, a);
    };
    var Xt = Oa(null);
    function wr() {
      var e = Xt.current;
      return e !== null ? e : ae.pooledCache;
    }
    function Ku(e, a) {
      a === null ? te(Xt, Xt.current) : te(Xt, a.pool);
    }
    function dp() {
      var e = wr();
      return e === null ? null : { parent: ye._currentValue, pool: e };
    }
    var Zl = Error(I(460)), yr = Error(I(474)), Ns = Error(I(542)), ps = { then: function() {
    } };
    function Sd(e) {
      return e = e.status, e === "fulfilled" || e === "rejected";
    }
    function cp(e, a, t) {
      switch (t = e[t], t === void 0 ? e.push(a) : t !== a && (a.then(Wa, Wa), a = t), a.status) {
        case "fulfilled":
          return a.value;
        case "rejected":
          throw e = a.reason, Cd(e), e;
        default:
          if (typeof a.status == "string") a.then(Wa, Wa);
          else {
            if (e = ae, e !== null && 100 < e.shellSuspendCounter)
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
              throw e = a.reason, Cd(e), e;
          }
          throw Vt = a, Zl;
      }
    }
    function Pt(e) {
      try {
        var a = e._init;
        return a(e._payload);
      } catch (t) {
        throw t !== null && typeof t == "object" && typeof t.then == "function" ? (Vt = t, Zl) : t;
      }
    }
    var Vt = null;
    function vd() {
      if (Vt === null) throw Error(I(459));
      var e = Vt;
      return Vt = null, e;
    }
    function Cd(e) {
      if (e === Zl || e === Ns)
        throw Error(I(483));
    }
    var Ol = null, Vo = 0;
    function Eu(e) {
      var a = Vo;
      return Vo += 1, Ol === null && (Ol = []), cp(Ol, e, a);
    }
    function go(e, a) {
      a = a.props.ref, e.ref = a !== void 0 ? a : null;
    }
    function Hu(e, a) {
      throw a.$$typeof === l0 ? Error(I(525)) : (e = Object.prototype.toString.call(a), Error(
        I(
          31,
          e === "[object Object]" ? "object with keys {" + Object.keys(a).join(", ") + "}" : e
        )
      ));
    }
    function pp(e) {
      function a(p, c) {
        if (e) {
          var w = p.deletions;
          w === null ? (p.deletions = [c], p.flags |= 16) : w.push(c);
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
        return p = Ka(p, c), p.index = 0, p.sibling = null, p;
      }
      function u(p, c, w) {
        return p.index = w, e ? (w = p.alternate, w !== null ? (w = w.index, w < c ? (p.flags |= 67108866, c) : w) : (p.flags |= 67108866, c)) : (p.flags |= 1048576, c);
      }
      function s(p) {
        return e && p.alternate === null && (p.flags |= 67108866), p;
      }
      function f(p, c, w, h) {
        return c === null || c.tag !== 6 ? (c = zf(w, p.mode, h), c.return = p, c) : (c = o(c, w), c.return = p, c);
      }
      function i(p, c, w, h) {
        var M = w.type;
        return M === Ll ? g(
          p,
          c,
          w.props.children,
          h,
          w.key
        ) : c !== null && (c.elementType === M || typeof M == "object" && M !== null && M.$$typeof === st && Pt(M) === c.type) ? (c = o(c, w.props), go(c, w), c.return = p, c) : (c = Yu(
          w.type,
          w.key,
          w.props,
          null,
          p.mode,
          h
        ), go(c, w), c.return = p, c);
      }
      function n(p, c, w, h) {
        return c === null || c.tag !== 4 || c.stateNode.containerInfo !== w.containerInfo || c.stateNode.implementation !== w.implementation ? (c = Uf(w, p.mode, h), c.return = p, c) : (c = o(c, w.children || []), c.return = p, c);
      }
      function g(p, c, w, h, M) {
        return c === null || c.tag !== 7 ? (c = _t(
          w,
          p.mode,
          h,
          M
        ), c.return = p, c) : (c = o(c, w), c.return = p, c);
      }
      function L(p, c, w) {
        if (typeof c == "string" && c !== "" || typeof c == "number" || typeof c == "bigint")
          return c = zf(
            "" + c,
            p.mode,
            w
          ), c.return = p, c;
        if (typeof c == "object" && c !== null) {
          switch (c.$$typeof) {
            case Iu:
              return w = Yu(
                c.type,
                c.key,
                c.props,
                null,
                p.mode,
                w
              ), go(w, c), w.return = p, w;
            case xo:
              return c = Uf(
                c,
                p.mode,
                w
              ), c.return = p, c;
            case st:
              return c = Pt(c), L(p, c, w);
          }
          if (So(c) || mo(c))
            return c = _t(
              c,
              p.mode,
              w,
              null
            ), c.return = p, c;
          if (typeof c.then == "function")
            return L(p, Eu(c), w);
          if (c.$$typeof === Va)
            return L(
              p,
              Ou(p, c),
              w
            );
          Hu(p, c);
        }
        return null;
      }
      function d(p, c, w, h) {
        var M = c !== null ? c.key : null;
        if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint")
          return M !== null ? null : f(p, c, "" + w, h);
        if (typeof w == "object" && w !== null) {
          switch (w.$$typeof) {
            case Iu:
              return w.key === M ? i(p, c, w, h) : null;
            case xo:
              return w.key === M ? n(p, c, w, h) : null;
            case st:
              return w = Pt(w), d(p, c, w, h);
          }
          if (So(w) || mo(w))
            return M !== null ? null : g(p, c, w, h, null);
          if (typeof w.then == "function")
            return d(
              p,
              c,
              Eu(w),
              h
            );
          if (w.$$typeof === Va)
            return d(
              p,
              c,
              Ou(p, w),
              h
            );
          Hu(p, w);
        }
        return null;
      }
      function m(p, c, w, h, M) {
        if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
          return p = p.get(w) || null, f(c, p, "" + h, M);
        if (typeof h == "object" && h !== null) {
          switch (h.$$typeof) {
            case Iu:
              return p = p.get(
                h.key === null ? w : h.key
              ) || null, i(c, p, h, M);
            case xo:
              return p = p.get(
                h.key === null ? w : h.key
              ) || null, n(c, p, h, M);
            case st:
              return h = Pt(h), m(
                p,
                c,
                w,
                h,
                M
              );
          }
          if (So(h) || mo(h))
            return p = p.get(w) || null, g(c, p, h, M, null);
          if (typeof h.then == "function")
            return m(
              p,
              c,
              w,
              Eu(h),
              M
            );
          if (h.$$typeof === Va)
            return m(
              p,
              c,
              w,
              Ou(c, h),
              M
            );
          Hu(c, h);
        }
        return null;
      }
      function b(p, c, w, h) {
        for (var M = null, T = null, k = c, D = c = 0, B = null; k !== null && D < w.length; D++) {
          k.index > D ? (B = k, k = null) : B = k.sibling;
          var C = d(
            p,
            k,
            w[D],
            h
          );
          if (C === null) {
            k === null && (k = B);
            break;
          }
          e && k && C.alternate === null && a(p, k), c = u(C, c, D), T === null ? M = C : T.sibling = C, T = C, k = B;
        }
        if (D === w.length)
          return t(p, k), X && _a(p, D), M;
        if (k === null) {
          for (; D < w.length; D++)
            k = L(p, w[D], h), k !== null && (c = u(
              k,
              c,
              D
            ), T === null ? M = k : T.sibling = k, T = k);
          return X && _a(p, D), M;
        }
        for (k = l(k); D < w.length; D++)
          B = m(
            k,
            p,
            D,
            w[D],
            h
          ), B !== null && (e && B.alternate !== null && k.delete(
            B.key === null ? D : B.key
          ), c = u(
            B,
            c,
            D
          ), T === null ? M = B : T.sibling = B, T = B);
        return e && k.forEach(function(O) {
          return a(p, O);
        }), X && _a(p, D), M;
      }
      function x(p, c, w, h) {
        if (w == null) throw Error(I(151));
        for (var M = null, T = null, k = c, D = c = 0, B = null, C = w.next(); k !== null && !C.done; D++, C = w.next()) {
          k.index > D ? (B = k, k = null) : B = k.sibling;
          var O = d(p, k, C.value, h);
          if (O === null) {
            k === null && (k = B);
            break;
          }
          e && k && O.alternate === null && a(p, k), c = u(O, c, D), T === null ? M = O : T.sibling = O, T = O, k = B;
        }
        if (C.done)
          return t(p, k), X && _a(p, D), M;
        if (k === null) {
          for (; !C.done; D++, C = w.next())
            C = L(p, C.value, h), C !== null && (c = u(C, c, D), T === null ? M = C : T.sibling = C, T = C);
          return X && _a(p, D), M;
        }
        for (k = l(k); !C.done; D++, C = w.next())
          C = m(k, p, D, C.value, h), C !== null && (e && C.alternate !== null && k.delete(C.key === null ? D : C.key), c = u(C, c, D), T === null ? M = C : T.sibling = C, T = C);
        return e && k.forEach(function(z) {
          return a(p, z);
        }), X && _a(p, D), M;
      }
      function A(p, c, w, h) {
        if (typeof w == "object" && w !== null && w.type === Ll && w.key === null && (w = w.props.children), typeof w == "object" && w !== null) {
          switch (w.$$typeof) {
            case Iu:
              e: {
                for (var M = w.key; c !== null; ) {
                  if (c.key === M) {
                    if (M = w.type, M === Ll) {
                      if (c.tag === 7) {
                        t(
                          p,
                          c.sibling
                        ), h = o(
                          c,
                          w.props.children
                        ), h.return = p, p = h;
                        break e;
                      }
                    } else if (c.elementType === M || typeof M == "object" && M !== null && M.$$typeof === st && Pt(M) === c.type) {
                      t(
                        p,
                        c.sibling
                      ), h = o(c, w.props), go(h, w), h.return = p, p = h;
                      break e;
                    }
                    t(p, c);
                    break;
                  } else a(p, c);
                  c = c.sibling;
                }
                w.type === Ll ? (h = _t(
                  w.props.children,
                  p.mode,
                  h,
                  w.key
                ), h.return = p, p = h) : (h = Yu(
                  w.type,
                  w.key,
                  w.props,
                  null,
                  p.mode,
                  h
                ), go(h, w), h.return = p, p = h);
              }
              return s(p);
            case xo:
              e: {
                for (M = w.key; c !== null; ) {
                  if (c.key === M)
                    if (c.tag === 4 && c.stateNode.containerInfo === w.containerInfo && c.stateNode.implementation === w.implementation) {
                      t(
                        p,
                        c.sibling
                      ), h = o(c, w.children || []), h.return = p, p = h;
                      break e;
                    } else {
                      t(p, c);
                      break;
                    }
                  else a(p, c);
                  c = c.sibling;
                }
                h = Uf(w, p.mode, h), h.return = p, p = h;
              }
              return s(p);
            case st:
              return w = Pt(w), A(
                p,
                c,
                w,
                h
              );
          }
          if (So(w))
            return b(
              p,
              c,
              w,
              h
            );
          if (mo(w)) {
            if (M = mo(w), typeof M != "function") throw Error(I(150));
            return w = M.call(w), x(
              p,
              c,
              w,
              h
            );
          }
          if (typeof w.then == "function")
            return A(
              p,
              c,
              Eu(w),
              h
            );
          if (w.$$typeof === Va)
            return A(
              p,
              c,
              Ou(p, w),
              h
            );
          Hu(p, w);
        }
        return typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint" ? (w = "" + w, c !== null && c.tag === 6 ? (t(p, c.sibling), h = o(c, w), h.return = p, p = h) : (t(p, c), h = zf(w, p.mode, h), h.return = p, p = h), s(p)) : t(p, c);
      }
      return function(p, c, w, h) {
        try {
          Vo = 0;
          var M = A(
            p,
            c,
            w,
            h
          );
          return Ol = null, M;
        } catch (k) {
          if (k === Zl || k === Ns) throw k;
          var T = ea(29, k, null, p.mode);
          return T.lanes = h, T.return = p, T;
        }
      };
    }
    var jt = pp(!0), mp = pp(!1), ft = !1;
    function br(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null
      };
    }
    function Ai(e, a) {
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
    function bt(e, a, t) {
      var l = e.updateQueue;
      if (l === null) return null;
      if (l = l.shared, (W & 2) !== 0) {
        var o = l.pending;
        return o === null ? a.next = a : (a.next = o.next, o.next = a), l.pending = a, a = ns(e), up(e, null, t), a;
      }
      return Us(e, l, a, t), ns(e);
    }
    function Do(e, a, t) {
      if (a = a.updateQueue, a !== null && (a = a.shared, (t & 4194048) !== 0)) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, Rc(e, t);
      }
    }
    function Pf(e, a) {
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
    var Mi = !1;
    function Bo() {
      if (Mi) {
        var e = Rl;
        if (e !== null) throw e;
      }
    }
    function Ro(e, a, t, l) {
      Mi = !1;
      var o = e.updateQueue;
      ft = !1;
      var u = o.firstBaseUpdate, s = o.lastBaseUpdate, f = o.shared.pending;
      if (f !== null) {
        o.shared.pending = null;
        var i = f, n = i.next;
        i.next = null, s === null ? u = n : s.next = n, s = i;
        var g = e.alternate;
        g !== null && (g = g.updateQueue, f = g.lastBaseUpdate, f !== s && (f === null ? g.firstBaseUpdate = n : f.next = n, g.lastBaseUpdate = i));
      }
      if (u !== null) {
        var L = o.baseState;
        s = 0, g = n = i = null, f = u;
        do {
          var d = f.lane & -536870913, m = d !== f.lane;
          if (m ? (G & d) === d : (l & d) === d) {
            d !== 0 && d === Nl && (Mi = !0), g !== null && (g = g.next = {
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
                    L = b.call(A, L, d);
                    break e;
                  }
                  L = b;
                  break e;
                case 3:
                  b.flags = b.flags & -65537 | 128;
                case 0:
                  if (b = x.payload, d = typeof b == "function" ? b.call(A, L, d) : b, d == null) break e;
                  L = se({}, L, d);
                  break e;
                case 2:
                  ft = !0;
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
            }, g === null ? (n = g = m, i = L) : g = g.next = m, s |= d;
          if (f = f.next, f === null) {
            if (f = o.shared.pending, f === null)
              break;
            m = f, f = m.next, m.next = null, o.lastBaseUpdate = m, o.shared.pending = null;
          }
        } while (!0);
        g === null && (i = L), o.baseState = i, o.firstBaseUpdate = n, o.lastBaseUpdate = g, u === null && (o.shared.lanes = 0), Tt |= s, e.lanes = s, e.memoizedState = L;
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
    var Pl = Oa(null), ms = Oa(0);
    function Id(e, a) {
      e = at, te(ms, e), te(Pl, a), at = e | a.baseLanes;
    }
    function Ti() {
      te(ms, at), te(Pl, Pl.current);
    }
    function xr() {
      at = ms.current, Ae(Pl), Ae(ms);
    }
    var fa = Oa(null), La = null;
    function rt(e) {
      var a = e.alternate;
      te(me, me.current & 1), te(fa, e), La === null && (a === null || Pl.current !== null || a.memoizedState !== null) && (La = e);
    }
    function Di(e) {
      te(me, me.current), te(fa, e), La === null && (La = e);
    }
    function Lp(e) {
      e.tag === 22 ? (te(me, me.current), te(fa, e), La === null && (La = e)) : nt(e);
    }
    function nt() {
      te(me, me.current), te(fa, fa.current);
    }
    function $e(e) {
      Ae(fa), La === e && (La = null), Ae(me);
    }
    var me = Oa(0);
    function hs(e) {
      for (var a = e; a !== null; ) {
        if (a.tag === 13) {
          var t = a.memoizedState;
          if (t !== null && (t = t.dehydrated, t === null || ji(t) || Zi(t)))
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
    var Ja = 0, q = null, $ = null, Le = null, gs = !1, El = !1, Zt = !1, Ls = 0, Wo = 0, Hl = null, wg = 0;
    function de() {
      throw Error(I(321));
    }
    function Sr(e, a) {
      if (a === null) return !1;
      for (var t = 0; t < a.length && t < e.length; t++)
        if (!sa(e[t], a[t])) return !1;
      return !0;
    }
    function vr(e, a, t, l, o, u) {
      return Ja = u, q = a, a.memoizedState = null, a.updateQueue = null, a.lanes = 0, E.H = e === null || e.memoizedState === null ? Kp : Er, Zt = !1, u = t(l, o), Zt = !1, El && (u = yp(
        a,
        t,
        l,
        o
      )), wp(e), u;
    }
    function wp(e) {
      E.H = Yo;
      var a = $ !== null && $.next !== null;
      if (Ja = 0, Le = $ = q = null, gs = !1, Wo = 0, Hl = null, a) throw Error(I(300));
      e === null || be || (e = e.dependencies, e !== null && cs(e) && (be = !0));
    }
    function yp(e, a, t, l) {
      q = e;
      var o = 0;
      do {
        if (El && (Hl = null), Wo = 0, El = !1, 25 <= o) throw Error(I(301));
        if (o += 1, Le = $ = null, e.updateQueue != null) {
          var u = e.updateQueue;
          u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
        }
        E.H = jp, u = a(t, l);
      } while (El);
      return u;
    }
    function yg() {
      var e = E.H, a = e.useState()[0];
      return a = typeof a.then == "function" ? su(a) : a, e = e.useState()[0], ($ !== null ? $.memoizedState : null) !== e && (q.flags |= 1024), a;
    }
    function Cr() {
      var e = Ls !== 0;
      return Ls = 0, e;
    }
    function Ir(e, a, t) {
      a.updateQueue = e.updateQueue, a.flags &= -2053, e.lanes &= ~t;
    }
    function kr(e) {
      if (gs) {
        for (e = e.memoizedState; e !== null; ) {
          var a = e.queue;
          a !== null && (a.pending = null), e = e.next;
        }
        gs = !1;
      }
      Ja = 0, Le = $ = q = null, El = !1, Wo = Ls = 0, Hl = null;
    }
    function _e() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return Le === null ? q.memoizedState = Le = e : Le = Le.next = e, Le;
    }
    function he() {
      if ($ === null) {
        var e = q.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = $.next;
      var a = Le === null ? q.memoizedState : Le.next;
      if (a !== null)
        Le = a, $ = e;
      else {
        if (e === null)
          throw q.alternate === null ? Error(I(467)) : Error(I(310));
        $ = e, e = {
          memoizedState: $.memoizedState,
          baseState: $.baseState,
          baseQueue: $.baseQueue,
          queue: $.queue,
          next: null
        }, Le === null ? q.memoizedState = Le = e : Le = Le.next = e;
      }
      return Le;
    }
    function Ps() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function su(e) {
      var a = Wo;
      return Wo += 1, Hl === null && (Hl = []), e = cp(Hl, e, a), a = q, (Le === null ? a.memoizedState : Le.next) === null && (a = a.alternate, E.H = a === null || a.memoizedState === null ? Kp : Er), e;
    }
    function Fs(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return su(e);
        if (e.$$typeof === Va) return Oe(e);
      }
      throw Error(I(438, String(e)));
    }
    function Ar(e) {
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
      if (a == null && (a = { data: [], index: 0 }), t === null && (t = Ps(), q.updateQueue = t), t.memoCache = a, t = a.data[a.index], t === void 0)
        for (t = a.data[a.index] = Array(e), l = 0; l < e; l++)
          t[l] = o0;
      return a.index++, t;
    }
    function $a(e, a) {
      return typeof a == "function" ? a(e) : a;
    }
    function ju(e) {
      var a = he();
      return Mr(a, $, e);
    }
    function Mr(e, a, t) {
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
        var f = s = null, i = null, n = a, g = !1;
        do {
          var L = n.lane & -536870913;
          if (L !== n.lane ? (G & L) === L : (Ja & L) === L) {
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
              }), L === Nl && (g = !0);
            else if ((Ja & d) === d) {
              n = n.next, d === Nl && (g = !0);
              continue;
            } else
              L = {
                lane: 0,
                revertLane: n.revertLane,
                gesture: null,
                action: n.action,
                hasEagerState: n.hasEagerState,
                eagerState: n.eagerState,
                next: null
              }, i === null ? (f = i = L, s = u) : i = i.next = L, q.lanes |= d, Tt |= d;
            L = n.action, Zt && t(u, L), u = n.hasEagerState ? n.eagerState : t(u, L);
          } else
            d = {
              lane: L,
              revertLane: n.revertLane,
              gesture: n.gesture,
              action: n.action,
              hasEagerState: n.hasEagerState,
              eagerState: n.eagerState,
              next: null
            }, i === null ? (f = i = d, s = u) : i = i.next = d, q.lanes |= L, Tt |= L;
          n = n.next;
        } while (n !== null && n !== a);
        if (i === null ? s = u : i.next = f, !sa(u, e.memoizedState) && (be = !0, g && (t = Rl, t !== null)))
          throw t;
        e.memoizedState = u, e.baseState = s, e.baseQueue = i, l.lastRenderedState = u;
      }
      return o === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
    }
    function Ff(e) {
      var a = he(), t = a.queue;
      if (t === null) throw Error(I(311));
      t.lastRenderedReducer = e;
      var l = t.dispatch, o = t.pending, u = a.memoizedState;
      if (o !== null) {
        t.pending = null;
        var s = o = o.next;
        do
          u = e(u, s.action), s = s.next;
        while (s !== o);
        sa(u, a.memoizedState) || (be = !0), a.memoizedState = u, a.baseQueue === null && (a.baseState = u), t.lastRenderedState = u;
      }
      return [u, l];
    }
    function bp(e, a, t) {
      var l = q, o = he(), u = X;
      if (u) {
        if (t === void 0) throw Error(I(407));
        t = t();
      } else t = a();
      var s = !sa(
        ($ || o).memoizedState,
        t
      );
      if (s && (o.memoizedState = t, be = !0), o = o.queue, Tr(vp.bind(null, l, o, e), [
        e
      ]), o.getSnapshot !== a || s || Le !== null && Le.memoizedState.tag & 1) {
        if (l.flags |= 2048, Fl(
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
        ), ae === null) throw Error(I(349));
        u || (Ja & 127) !== 0 || xp(l, a, t);
      }
      return t;
    }
    function xp(e, a, t) {
      e.flags |= 16384, e = { getSnapshot: a, value: t }, a = q.updateQueue, a === null ? (a = Ps(), q.updateQueue = a, a.stores = [e]) : (t = a.stores, t === null ? a.stores = [e] : t.push(e));
    }
    function Sp(e, a, t, l) {
      a.value = t, a.getSnapshot = l, Cp(a) && Ip(e);
    }
    function vp(e, a, t) {
      return t(function() {
        Cp(a) && Ip(e);
      });
    }
    function Cp(e) {
      var a = e.getSnapshot;
      e = e.value;
      try {
        var t = a();
        return !sa(e, t);
      } catch {
        return !0;
      }
    }
    function Ip(e) {
      var a = al(e, 2);
      a !== null && je(a, e, 2);
    }
    function Bi(e) {
      var a = _e();
      if (typeof e == "function") {
        var t = e;
        if (e = t(), Zt) {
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
        lastRenderedReducer: $a,
        lastRenderedState: e
      }, a;
    }
    function kp(e, a, t, l) {
      return e.baseState = t, Mr(
        e,
        $,
        typeof l == "function" ? l : $a
      );
    }
    function bg(e, a, t, l, o) {
      if (_s(e)) throw Error(I(485));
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
        E.T !== null ? t(!0) : u.isTransition = !1, l(u), t = a.pending, t === null ? (u.next = a.pending = u, Ap(a, u)) : (u.next = t.next, a.pending = t.next = u);
      }
    }
    function Ap(e, a) {
      var t = a.action, l = a.payload, o = e.state;
      if (a.isTransition) {
        var u = E.T, s = {};
        E.T = s;
        try {
          var f = t(o, l), i = E.S;
          i !== null && i(s, f), kd(e, a, f);
        } catch (n) {
          Ri(e, a, n);
        } finally {
          u !== null && s.types !== null && (u.types = s.types), E.T = u;
        }
      } else
        try {
          u = t(o, l), kd(e, a, u);
        } catch (n) {
          Ri(e, a, n);
        }
    }
    function kd(e, a, t) {
      t !== null && typeof t == "object" && typeof t.then == "function" ? t.then(
        function(l) {
          Ad(e, a, l);
        },
        function(l) {
          return Ri(e, a, l);
        }
      ) : Ad(e, a, t);
    }
    function Ad(e, a, t) {
      a.status = "fulfilled", a.value = t, Mp(a), e.state = t, a = e.pending, a !== null && (t = a.next, t === a ? e.pending = null : (t = t.next, a.next = t, Ap(e, t)));
    }
    function Ri(e, a, t) {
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
      if (X) {
        var t = ae.formState;
        if (t !== null) {
          e: {
            var l = q;
            if (X) {
              if (ue) {
                a: {
                  for (var o = ue, u = ga; o.nodeType !== 8; ) {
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
                  ue = wa(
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
      return t = _e(), t.memoizedState = t.baseState = a, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Tp,
        lastRenderedState: a
      }, t.queue = l, t = Vp.bind(
        null,
        q,
        l
      ), l.dispatch = t, l = Bi(!1), u = Or.bind(
        null,
        q,
        !1,
        l.queue
      ), l = _e(), o = {
        state: a,
        dispatch: null,
        action: e,
        pending: null
      }, l.queue = o, t = bg.bind(
        null,
        q,
        o,
        u,
        t
      ), o.dispatch = t, l.memoizedState = e, [a, t, !1];
    }
    function Td(e) {
      var a = he();
      return Dp(a, $, e);
    }
    function Dp(e, a, t) {
      if (a = Mr(
        e,
        a,
        Tp
      )[0], e = ju($a)[0], typeof a == "object" && a !== null && typeof a.then == "function")
        try {
          var l = su(a);
        } catch (s) {
          throw s === Zl ? Ns : s;
        }
      else l = a;
      a = he();
      var o = a.queue, u = o.dispatch;
      return t !== a.memoizedState && (q.flags |= 2048, Fl(
        9,
        { destroy: void 0 },
        xg.bind(null, o, t),
        null
      )), [l, u, e];
    }
    function xg(e, a) {
      e.action = a;
    }
    function Dd(e) {
      var a = he(), t = $;
      if (t !== null)
        return Dp(a, t, e);
      he(), a = a.memoizedState, t = he();
      var l = t.queue.dispatch;
      return t.memoizedState = e, [a, l, !1];
    }
    function Fl(e, a, t, l) {
      return e = { tag: e, create: t, deps: l, inst: a, next: null }, a = q.updateQueue, a === null && (a = Ps(), q.updateQueue = a), t = a.lastEffect, t === null ? a.lastEffect = e.next = e : (l = t.next, t.next = e, e.next = l, a.lastEffect = e), e;
    }
    function Bp() {
      return he().memoizedState;
    }
    function Zu(e, a, t, l) {
      var o = _e();
      q.flags |= e, o.memoizedState = Fl(
        1 | a,
        { destroy: void 0 },
        t,
        l === void 0 ? null : l
      );
    }
    function Gs(e, a, t, l) {
      var o = he();
      l = l === void 0 ? null : l;
      var u = o.memoizedState.inst;
      $ !== null && l !== null && Sr(l, $.memoizedState.deps) ? o.memoizedState = Fl(a, u, t, l) : (q.flags |= e, o.memoizedState = Fl(
        1 | a,
        u,
        t,
        l
      ));
    }
    function Bd(e, a) {
      Zu(8390656, 8, e, a);
    }
    function Tr(e, a) {
      Gs(2048, 8, e, a);
    }
    function Sg(e) {
      q.flags |= 4;
      var a = q.updateQueue;
      if (a === null)
        a = Ps(), q.updateQueue = a, a.events = [e];
      else {
        var t = a.events;
        t === null ? a.events = [e] : t.push(e);
      }
    }
    function Rp(e) {
      var a = he().memoizedState;
      return Sg({ ref: a, nextImpl: e }), function() {
        if ((W & 2) !== 0) throw Error(I(440));
        return a.impl.apply(void 0, arguments);
      };
    }
    function Op(e, a) {
      return Gs(4, 2, e, a);
    }
    function Ep(e, a) {
      return Gs(4, 4, e, a);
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
    function qp(e, a, t) {
      t = t != null ? t.concat([e]) : null, Gs(4, 4, Hp.bind(null, a, e), t);
    }
    function Dr() {
    }
    function zp(e, a) {
      var t = he();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      return a !== null && Sr(a, l[1]) ? l[0] : (t.memoizedState = [e, a], e);
    }
    function Up(e, a) {
      var t = he();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      if (a !== null && Sr(a, l[1]))
        return l[0];
      if (l = e(), Zt) {
        ct(!0);
        try {
          e();
        } finally {
          ct(!1);
        }
      }
      return t.memoizedState = [l, a], l;
    }
    function Br(e, a, t) {
      return t === void 0 || (Ja & 1073741824) !== 0 && (G & 261930) === 0 ? e.memoizedState = a : (e.memoizedState = t, e = km(), q.lanes |= e, Tt |= e, t);
    }
    function Np(e, a, t, l) {
      return sa(t, a) ? t : Pl.current !== null ? (e = Br(e, t, l), sa(e, a) || (be = !0), e) : (Ja & 42) === 0 || (Ja & 1073741824) !== 0 && (G & 261930) === 0 ? (be = !0, e.memoizedState = t) : (e = km(), q.lanes |= e, Tt |= e, a);
    }
    function Pp(e, a, t, l, o) {
      var u = Y.p;
      Y.p = u !== 0 && 8 > u ? u : 8;
      var s = E.T, f = {};
      E.T = f, Or(e, !1, a, t);
      try {
        var i = o(), n = E.S;
        if (n !== null && n(f, i), i !== null && typeof i == "object" && typeof i.then == "function") {
          var g = Lg(
            i,
            l
          );
          Oo(
            e,
            a,
            g,
            ua(e)
          );
        } else
          Oo(
            e,
            a,
            l,
            ua(e)
          );
      } catch (L) {
        Oo(
          e,
          a,
          { then: function() {
          }, status: "rejected", reason: L },
          ua()
        );
      } finally {
        Y.p = u, s !== null && f.types !== null && (s.types = f.types), E.T = s;
      }
    }
    function vg() {
    }
    function Oi(e, a, t, l) {
      if (e.tag !== 5) throw Error(I(476));
      var o = Fp(e).queue;
      Pp(
        e,
        o,
        a,
        Gt,
        t === null ? vg : function() {
          return Gp(e), t(l);
        }
      );
    }
    function Fp(e) {
      var a = e.memoizedState;
      if (a !== null) return a;
      a = {
        memoizedState: Gt,
        baseState: Gt,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: $a,
          lastRenderedState: Gt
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
          lastRenderedReducer: $a,
          lastRenderedState: t
        },
        next: null
      }, e.memoizedState = a, e = e.alternate, e !== null && (e.memoizedState = a), a;
    }
    function Gp(e) {
      var a = Fp(e);
      a.next === null && (a = e.alternate.memoizedState), Oo(
        e,
        a.next.queue,
        {},
        ua()
      );
    }
    function Rr() {
      return Oe(Zo);
    }
    function _p() {
      return he().memoizedState;
    }
    function Xp() {
      return he().memoizedState;
    }
    function Cg(e) {
      for (var a = e.return; a !== null; ) {
        switch (a.tag) {
          case 24:
          case 3:
            var t = ua();
            e = yt(t);
            var l = bt(a, e, t);
            l !== null && (je(l, a, t), Do(l, a, t)), a = { cache: Lr() }, e.payload = a;
            return;
        }
        a = a.return;
      }
    }
    function Ig(e, a, t) {
      var l = ua();
      t = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, _s(e) ? Wp(a, t) : (t = pr(e, a, t, l), t !== null && (je(t, e, l), Yp(t, a, l)));
    }
    function Vp(e, a, t) {
      var l = ua();
      Oo(e, a, t, l);
    }
    function Oo(e, a, t, l) {
      var o = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (_s(e)) Wp(a, o);
      else {
        var u = e.alternate;
        if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = a.lastRenderedReducer, u !== null))
          try {
            var s = a.lastRenderedState, f = u(s, t);
            if (o.hasEagerState = !0, o.eagerState = f, sa(f, s))
              return Us(e, a, o, 0), ae === null && zs(), !1;
          } catch {
          }
        if (t = pr(e, a, o, l), t !== null)
          return je(t, e, l), Yp(t, a, l), !0;
      }
      return !1;
    }
    function Or(e, a, t, l) {
      if (l = {
        lane: 2,
        revertLane: Gr(),
        gesture: null,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, _s(e)) {
        if (a) throw Error(I(479));
      } else
        a = pr(
          e,
          t,
          l,
          2
        ), a !== null && je(a, e, 2);
    }
    function _s(e) {
      var a = e.alternate;
      return e === q || a !== null && a === q;
    }
    function Wp(e, a) {
      El = gs = !0;
      var t = e.pending;
      t === null ? a.next = a : (a.next = t.next, t.next = a), e.pending = a;
    }
    function Yp(e, a, t) {
      if ((t & 4194048) !== 0) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, Rc(e, t);
      }
    }
    var Yo = {
      readContext: Oe,
      use: Fs,
      useCallback: de,
      useContext: de,
      useEffect: de,
      useImperativeHandle: de,
      useLayoutEffect: de,
      useInsertionEffect: de,
      useMemo: de,
      useReducer: de,
      useRef: de,
      useState: de,
      useDebugValue: de,
      useDeferredValue: de,
      useTransition: de,
      useSyncExternalStore: de,
      useId: de,
      useHostTransitionStatus: de,
      useFormState: de,
      useActionState: de,
      useOptimistic: de,
      useMemoCache: de,
      useCacheRefresh: de
    };
    Yo.useEffectEvent = de;
    var Kp = {
      readContext: Oe,
      use: Fs,
      useCallback: function(e, a) {
        return _e().memoizedState = [
          e,
          a === void 0 ? null : a
        ], e;
      },
      useContext: Oe,
      useEffect: Bd,
      useImperativeHandle: function(e, a, t) {
        t = t != null ? t.concat([e]) : null, Zu(
          4194308,
          4,
          Hp.bind(null, a, e),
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
        var t = _e();
        a = a === void 0 ? null : a;
        var l = e();
        if (Zt) {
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
        var l = _e();
        if (t !== void 0) {
          var o = t(a);
          if (Zt) {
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
        }, l.queue = e, e = e.dispatch = Ig.bind(
          null,
          q,
          e
        ), [l.memoizedState, e];
      },
      useRef: function(e) {
        var a = _e();
        return e = { current: e }, a.memoizedState = e;
      },
      useState: function(e) {
        e = Bi(e);
        var a = e.queue, t = Vp.bind(null, q, a);
        return a.dispatch = t, [e.memoizedState, t];
      },
      useDebugValue: Dr,
      useDeferredValue: function(e, a) {
        var t = _e();
        return Br(t, e, a);
      },
      useTransition: function() {
        var e = Bi(!1);
        return e = Pp.bind(
          null,
          q,
          e.queue,
          !0,
          !1
        ), _e().memoizedState = e, [!1, e];
      },
      useSyncExternalStore: function(e, a, t) {
        var l = q, o = _e();
        if (X) {
          if (t === void 0)
            throw Error(I(407));
          t = t();
        } else {
          if (t = a(), ae === null)
            throw Error(I(349));
          (G & 127) !== 0 || xp(l, a, t);
        }
        o.memoizedState = t;
        var u = { value: t, getSnapshot: a };
        return o.queue = u, Bd(vp.bind(null, l, u, e), [
          e
        ]), l.flags |= 2048, Fl(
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
        var e = _e(), a = ae.identifierPrefix;
        if (X) {
          var t = Da, l = Ta;
          t = (l & ~(1 << 32 - oa(l) - 1)).toString(32) + t, a = "_" + a + "R_" + t, t = Ls++, 0 < t && (a += "H" + t.toString(32)), a += "_";
        } else
          t = wg++, a = "_" + a + "r_" + t.toString(32) + "_";
        return e.memoizedState = a;
      },
      useHostTransitionStatus: Rr,
      useFormState: Md,
      useActionState: Md,
      useOptimistic: function(e) {
        var a = _e();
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
          q,
          !0,
          t
        ), t.dispatch = a, [e, a];
      },
      useMemoCache: Ar,
      useCacheRefresh: function() {
        return _e().memoizedState = Cg.bind(
          null,
          q
        );
      },
      useEffectEvent: function(e) {
        var a = _e(), t = { impl: e };
        return a.memoizedState = t, function() {
          if ((W & 2) !== 0)
            throw Error(I(440));
          return t.impl.apply(void 0, arguments);
        };
      }
    }, Er = {
      readContext: Oe,
      use: Fs,
      useCallback: zp,
      useContext: Oe,
      useEffect: Tr,
      useImperativeHandle: qp,
      useInsertionEffect: Op,
      useLayoutEffect: Ep,
      useMemo: Up,
      useReducer: ju,
      useRef: Bp,
      useState: function() {
        return ju($a);
      },
      useDebugValue: Dr,
      useDeferredValue: function(e, a) {
        var t = he();
        return Np(
          t,
          $.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = ju($a)[0], a = he().memoizedState;
        return [
          typeof e == "boolean" ? e : su(e),
          a
        ];
      },
      useSyncExternalStore: bp,
      useId: _p,
      useHostTransitionStatus: Rr,
      useFormState: Td,
      useActionState: Td,
      useOptimistic: function(e, a) {
        var t = he();
        return kp(t, $, e, a);
      },
      useMemoCache: Ar,
      useCacheRefresh: Xp
    };
    Er.useEffectEvent = Rp;
    var jp = {
      readContext: Oe,
      use: Fs,
      useCallback: zp,
      useContext: Oe,
      useEffect: Tr,
      useImperativeHandle: qp,
      useInsertionEffect: Op,
      useLayoutEffect: Ep,
      useMemo: Up,
      useReducer: Ff,
      useRef: Bp,
      useState: function() {
        return Ff($a);
      },
      useDebugValue: Dr,
      useDeferredValue: function(e, a) {
        var t = he();
        return $ === null ? Br(t, e, a) : Np(
          t,
          $.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = Ff($a)[0], a = he().memoizedState;
        return [
          typeof e == "boolean" ? e : su(e),
          a
        ];
      },
      useSyncExternalStore: bp,
      useId: _p,
      useHostTransitionStatus: Rr,
      useFormState: Dd,
      useActionState: Dd,
      useOptimistic: function(e, a) {
        var t = he();
        return $ !== null ? kp(t, $, e, a) : (t.baseState = e, [e, t.queue.dispatch]);
      },
      useMemoCache: Ar,
      useCacheRefresh: Xp
    };
    jp.useEffectEvent = Rp;
    function Gf(e, a, t, l) {
      a = e.memoizedState, t = t(l, a), t = t == null ? a : se({}, a, t), e.memoizedState = t, e.lanes === 0 && (e.updateQueue.baseState = t);
    }
    var Ei = {
      enqueueSetState: function(e, a, t) {
        e = e._reactInternals;
        var l = ua(), o = yt(l);
        o.payload = a, t != null && (o.callback = t), a = bt(e, o, l), a !== null && (je(a, e, l), Do(a, e, l));
      },
      enqueueReplaceState: function(e, a, t) {
        e = e._reactInternals;
        var l = ua(), o = yt(l);
        o.tag = 1, o.payload = a, t != null && (o.callback = t), a = bt(e, o, l), a !== null && (je(a, e, l), Do(a, e, l));
      },
      enqueueForceUpdate: function(e, a) {
        e = e._reactInternals;
        var t = ua(), l = yt(t);
        l.tag = 2, a != null && (l.callback = a), a = bt(e, l, t), a !== null && (je(a, e, t), Do(a, e, t));
      }
    };
    function Rd(e, a, t, l, o, u, s) {
      return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, s) : a.prototype && a.prototype.isPureReactComponent ? !Go(t, l) || !Go(o, u) : !0;
    }
    function Od(e, a, t, l) {
      e = a.state, typeof a.componentWillReceiveProps == "function" && a.componentWillReceiveProps(t, l), typeof a.UNSAFE_componentWillReceiveProps == "function" && a.UNSAFE_componentWillReceiveProps(t, l), a.state !== e && Ei.enqueueReplaceState(a, a.state, null);
    }
    function Qt(e, a) {
      var t = a;
      if ("ref" in a) {
        t = {};
        for (var l in a)
          l !== "ref" && (t[l] = a[l]);
      }
      if (e = e.defaultProps) {
        t === a && (t = se({}, t));
        for (var o in e)
          t[o] === void 0 && (t[o] = e[o]);
      }
      return t;
    }
    function Zp(e) {
      rs(e);
    }
    function Qp(e) {
      console.error(e);
    }
    function Jp(e) {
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
    function Ed(e, a, t) {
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
    function Hi(e, a, t) {
      return t = yt(t), t.tag = 3, t.payload = { element: null }, t.callback = function() {
        ws(e, a);
      }, t;
    }
    function $p(e) {
      return e = yt(e), e.tag = 3, e;
    }
    function em(e, a, t, l) {
      var o = t.type.getDerivedStateFromError;
      if (typeof o == "function") {
        var u = l.value;
        e.payload = function() {
          return o(u);
        }, e.callback = function() {
          Ed(a, t, l);
        };
      }
      var s = t.stateNode;
      s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
        Ed(a, t, l), typeof o != "function" && (xt === null ? xt = /* @__PURE__ */ new Set([this]) : xt.add(this));
        var f = l.stack;
        this.componentDidCatch(l.value, {
          componentStack: f !== null ? f : ""
        });
      });
    }
    function kg(e, a, t, l, o) {
      if (t.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
        if (a = t.alternate, a !== null && jl(
          a,
          t,
          o,
          !0
        ), t = fa.current, t !== null) {
          switch (t.tag) {
            case 31:
            case 13:
              return La === null ? vs() : t.alternate === null && ce === 0 && (ce = 3), t.flags &= -257, t.flags |= 65536, t.lanes = o, l === ps ? t.flags |= 16384 : (a = t.updateQueue, a === null ? t.updateQueue = /* @__PURE__ */ new Set([l]) : a.add(l), $f(e, l, o)), !1;
            case 22:
              return t.flags |= 65536, l === ps ? t.flags |= 16384 : (a = t.updateQueue, a === null ? (a = {
                transitions: null,
                markerInstances: null,
                retryQueue: /* @__PURE__ */ new Set([l])
              }, t.updateQueue = a) : (t = a.retryQueue, t === null ? a.retryQueue = /* @__PURE__ */ new Set([l]) : t.add(l)), $f(e, l, o)), !1;
          }
          throw Error(I(435, t.tag));
        }
        return $f(e, l, o), vs(), !1;
      }
      if (X)
        return a = fa.current, a !== null ? ((a.flags & 65536) === 0 && (a.flags |= 256), a.flags |= 65536, a.lanes = o, l !== Si && (e = Error(I(422), { cause: l }), Xo(ha(e, t)))) : (l !== Si && (a = Error(I(423), {
          cause: l
        }), Xo(
          ha(a, t)
        )), e = e.current.alternate, e.flags |= 65536, o &= -o, e.lanes |= o, l = ha(l, t), o = Hi(
          e.stateNode,
          l,
          o
        ), Pf(e, o), ce !== 4 && (ce = 2)), !1;
      var u = Error(I(520), { cause: l });
      if (u = ha(u, t), qo === null ? qo = [u] : qo.push(u), ce !== 4 && (ce = 2), a === null) return !0;
      l = ha(l, t), t = a;
      do {
        switch (t.tag) {
          case 3:
            return t.flags |= 65536, e = o & -o, t.lanes |= e, e = Hi(t.stateNode, l, e), Pf(t, e), !1;
          case 1:
            if (a = t.type, u = t.stateNode, (t.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (xt === null || !xt.has(u))))
              return t.flags |= 65536, o &= -o, t.lanes |= o, o = $p(o), em(
                o,
                e,
                t,
                l
              ), Pf(t, o), !1;
        }
        t = t.return;
      } while (t !== null);
      return !1;
    }
    var Hr = Error(I(461)), be = !1;
    function De(e, a, t, l) {
      a.child = e === null ? mp(a, null, t, l) : jt(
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
      return Kt(a), l = vr(
        e,
        a,
        t,
        s,
        u,
        o
      ), f = Cr(), e !== null && !be ? (Ir(e, a, o), et(e, a, o)) : (X && f && hr(a), a.flags |= 1, De(e, a, l, o), a.child);
    }
    function qd(e, a, t, l, o) {
      if (e === null) {
        var u = t.type;
        return typeof u == "function" && !mr(u) && u.defaultProps === void 0 && t.compare === null ? (a.tag = 15, a.type = u, am(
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
      if (u = e.child, !qr(e, o)) {
        var s = u.memoizedProps;
        if (t = t.compare, t = t !== null ? t : Go, t(s, l) && e.ref === a.ref)
          return et(e, a, o);
      }
      return a.flags |= 1, e = Ka(u, l), e.ref = a.ref, e.return = a, a.child = e;
    }
    function am(e, a, t, l, o) {
      if (e !== null) {
        var u = e.memoizedProps;
        if (Go(u, l) && e.ref === a.ref)
          if (be = !1, a.pendingProps = l = u, qr(e, o))
            (e.flags & 131072) !== 0 && (be = !0);
          else
            return a.lanes = e.lanes, et(e, a, o);
      }
      return qi(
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
          a.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Ku(
            a,
            u !== null ? u.cachePool : null
          ), u !== null ? Id(a, u) : Ti(), Lp(a);
        else
          return l = a.lanes = 536870912, zd(
            e,
            a,
            u !== null ? u.baseLanes | t : t,
            t,
            l
          );
      } else
        u !== null ? (Ku(a, u.cachePool), Id(a, u), nt(a), a.memoizedState = null) : (e !== null && Ku(a, null), Ti(), nt(a));
      return De(e, a, o, t), a.child;
    }
    function Co(e, a) {
      return e !== null && e.tag === 22 || a.stateNode !== null || (a.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), a.sibling;
    }
    function zd(e, a, t, l, o) {
      var u = wr();
      return u = u === null ? null : { parent: ye._currentValue, pool: u }, a.memoizedState = {
        baseLanes: t,
        cachePool: u
      }, e !== null && Ku(a, null), Ti(), Lp(a), e !== null && jl(e, a, l, !0), a.childLanes = o, null;
    }
    function Qu(e, a) {
      return a = ys(
        { mode: a.mode, children: a.children },
        e.mode
      ), a.ref = e.ref, e.child = a, a.return = e, a;
    }
    function Ud(e, a, t) {
      return jt(a, e.child, null, t), e = Qu(a, a.pendingProps), e.flags |= 2, $e(a), a.memoizedState = null, e;
    }
    function Ag(e, a, t) {
      var l = a.pendingProps, o = (a.flags & 128) !== 0;
      if (a.flags &= -129, e === null) {
        if (X) {
          if (l.mode === "hidden")
            return e = Qu(a, l), a.lanes = 536870912, Co(null, e);
          if (Di(a), (e = ue) ? (e = Km(
            e,
            ga
          ), e = e !== null && e.data === "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: kt !== null ? { id: Ta, overflow: Da } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = fp(e), t.return = a, a.child = t, Re = a, ue = null)) : e = null, e === null) throw At(a);
          return a.lanes = 536870912, null;
        }
        return Qu(a, l);
      }
      var u = e.memoizedState;
      if (u !== null) {
        var s = u.dehydrated;
        if (Di(a), o)
          if (a.flags & 256)
            a.flags &= -257, a = Ud(
              e,
              a,
              t
            );
          else if (a.memoizedState !== null)
            a.child = e.child, a.flags |= 128, a = null;
          else throw Error(I(558));
        else if (be || jl(e, a, t, !1), o = (t & e.childLanes) !== 0, be || o) {
          if (l = ae, l !== null && (s = Oc(l, t), s !== 0 && s !== u.retryLane))
            throw u.retryLane = s, al(e, s), je(l, e, s), Hr;
          vs(), a = Ud(
            e,
            a,
            t
          );
        } else
          e = u.treeContext, ue = wa(s.nextSibling), Re = a, X = !0, wt = null, ga = !1, e !== null && rp(a, e), a = Qu(a, l), a.flags |= 4096;
        return a;
      }
      return e = Ka(e.child, {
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
          throw Error(I(284));
        (e === null || e.ref !== t) && (a.flags |= 4194816);
      }
    }
    function qi(e, a, t, l, o) {
      return Kt(a), t = vr(
        e,
        a,
        t,
        l,
        void 0,
        o
      ), l = Cr(), e !== null && !be ? (Ir(e, a, o), et(e, a, o)) : (X && l && hr(a), a.flags |= 1, De(e, a, t, o), a.child);
    }
    function Nd(e, a, t, l, o, u) {
      return Kt(a), a.updateQueue = null, t = yp(
        a,
        l,
        t,
        o
      ), wp(e), l = Cr(), e !== null && !be ? (Ir(e, a, u), et(e, a, u)) : (X && l && hr(a), a.flags |= 1, De(e, a, t, u), a.child);
    }
    function Pd(e, a, t, l, o) {
      if (Kt(a), a.stateNode === null) {
        var u = Il, s = t.contextType;
        typeof s == "object" && s !== null && (u = Oe(s)), u = new t(l, u), a.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Ei, a.stateNode = u, u._reactInternals = a, u = a.stateNode, u.props = l, u.state = a.memoizedState, u.refs = {}, br(a), s = t.contextType, u.context = typeof s == "object" && s !== null ? Oe(s) : Il, u.state = a.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (Gf(
          a,
          t,
          s,
          l
        ), u.state = a.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (s = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), s !== u.state && Ei.enqueueReplaceState(u, u.state, null), Ro(a, l, u, o), Bo(), u.state = a.memoizedState), typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !0;
      } else if (e === null) {
        u = a.stateNode;
        var f = a.memoizedProps, i = Qt(t, f);
        u.props = i;
        var n = u.context, g = t.contextType;
        s = Il, typeof g == "object" && g !== null && (s = Oe(g));
        var L = t.getDerivedStateFromProps;
        g = typeof L == "function" || typeof u.getSnapshotBeforeUpdate == "function", f = a.pendingProps !== f, g || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f || n !== s) && Od(
          a,
          u,
          l,
          s
        ), ft = !1;
        var d = a.memoizedState;
        u.state = d, Ro(a, l, u, o), Bo(), n = a.memoizedState, f || d !== n || ft ? (typeof L == "function" && (Gf(
          a,
          t,
          L,
          l
        ), n = a.memoizedState), (i = ft || Rd(
          a,
          t,
          i,
          l,
          d,
          n,
          s
        )) ? (g || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (a.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), a.memoizedProps = l, a.memoizedState = n), u.props = l, u.state = n, u.context = s, l = i) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !1);
      } else {
        u = a.stateNode, Ai(e, a), s = a.memoizedProps, g = Qt(t, s), u.props = g, L = a.pendingProps, d = u.context, n = t.contextType, i = Il, typeof n == "object" && n !== null && (i = Oe(n)), f = t.getDerivedStateFromProps, (n = typeof f == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s !== L || d !== i) && Od(
          a,
          u,
          l,
          i
        ), ft = !1, d = a.memoizedState, u.state = d, Ro(a, l, u, o), Bo();
        var m = a.memoizedState;
        s !== L || d !== m || ft || e !== null && e.dependencies !== null && cs(e.dependencies) ? (typeof f == "function" && (Gf(
          a,
          t,
          f,
          l
        ), m = a.memoizedState), (g = ft || Rd(
          a,
          t,
          g,
          l,
          d,
          m,
          i
        ) || e !== null && e.dependencies !== null && cs(e.dependencies)) ? (n || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, m, i), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
          l,
          m,
          i
        )), typeof u.componentDidUpdate == "function" && (a.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (a.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && d === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && d === e.memoizedState || (a.flags |= 1024), a.memoizedProps = l, a.memoizedState = m), u.props = l, u.state = m, u.context = i, l = g) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && d === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && d === e.memoizedState || (a.flags |= 1024), l = !1);
      }
      return u = l, Ju(e, a), l = (a.flags & 128) !== 0, u || l ? (u = a.stateNode, t = l && typeof t.getDerivedStateFromError != "function" ? null : u.render(), a.flags |= 1, e !== null && l ? (a.child = jt(
        a,
        e.child,
        null,
        o
      ), a.child = jt(
        a,
        null,
        t,
        o
      )) : De(e, a, t, o), a.memoizedState = u.state, e = a.child) : e = et(
        e,
        a,
        o
      ), e;
    }
    function Fd(e, a, t, l) {
      return Yt(), a.flags |= 256, De(e, a, t, l), a.child;
    }
    var _f = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    };
    function Xf(e) {
      return { baseLanes: e, cachePool: dp() };
    }
    function Vf(e, a, t) {
      return e = e !== null ? e.childLanes & ~t : 0, a && (e |= aa), e;
    }
    function lm(e, a, t) {
      var l = a.pendingProps, o = !1, u = (a.flags & 128) !== 0, s;
      if ((s = u) || (s = e !== null && e.memoizedState === null ? !1 : (me.current & 2) !== 0), s && (o = !0, a.flags &= -129), s = (a.flags & 32) !== 0, a.flags &= -33, e === null) {
        if (X) {
          if (o ? rt(a) : nt(a), (e = ue) ? (e = Km(
            e,
            ga
          ), e = e !== null && e.data !== "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: kt !== null ? { id: Ta, overflow: Da } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = fp(e), t.return = a, a.child = t, Re = a, ue = null)) : e = null, e === null) throw At(a);
          return Zi(e) ? a.lanes = 32 : a.lanes = 536870912, null;
        }
        var f = l.children;
        return l = l.fallback, o ? (nt(a), o = a.mode, f = ys(
          { mode: "hidden", children: f },
          o
        ), l = _t(
          l,
          o,
          t,
          null
        ), f.return = a, l.return = a, f.sibling = l, a.child = f, l = a.child, l.memoizedState = Xf(t), l.childLanes = Vf(
          e,
          s,
          t
        ), a.memoizedState = _f, Co(null, l)) : (rt(a), zi(a, f));
      }
      var i = e.memoizedState;
      if (i !== null && (f = i.dehydrated, f !== null)) {
        if (u)
          a.flags & 256 ? (rt(a), a.flags &= -257, a = Wf(
            e,
            a,
            t
          )) : a.memoizedState !== null ? (nt(a), a.child = e.child, a.flags |= 128, a = null) : (nt(a), f = l.fallback, o = a.mode, l = ys(
            { mode: "visible", children: l.children },
            o
          ), f = _t(
            f,
            o,
            t,
            null
          ), f.flags |= 2, l.return = a, f.return = a, l.sibling = f, a.child = l, jt(
            a,
            e.child,
            null,
            t
          ), l = a.child, l.memoizedState = Xf(t), l.childLanes = Vf(
            e,
            s,
            t
          ), a.memoizedState = _f, a = Co(null, l));
        else if (rt(a), Zi(f)) {
          if (s = f.nextSibling && f.nextSibling.dataset, s) var n = s.dgst;
          s = n, l = Error(I(419)), l.stack = "", l.digest = s, Xo({ value: l, source: null, stack: null }), a = Wf(
            e,
            a,
            t
          );
        } else if (be || jl(e, a, t, !1), s = (t & e.childLanes) !== 0, be || s) {
          if (s = ae, s !== null && (l = Oc(s, t), l !== 0 && l !== i.retryLane))
            throw i.retryLane = l, al(e, l), je(s, e, l), Hr;
          ji(f) || vs(), a = Wf(
            e,
            a,
            t
          );
        } else
          ji(f) ? (a.flags |= 192, a.child = e.child, a = null) : (e = i.treeContext, ue = wa(
            f.nextSibling
          ), Re = a, X = !0, wt = null, ga = !1, e !== null && rp(a, e), a = zi(
            a,
            l.children
          ), a.flags |= 4096);
        return a;
      }
      return o ? (nt(a), f = l.fallback, o = a.mode, i = e.child, n = i.sibling, l = Ka(i, {
        mode: "hidden",
        children: l.children
      }), l.subtreeFlags = i.subtreeFlags & 65011712, n !== null ? f = Ka(
        n,
        f
      ) : (f = _t(
        f,
        o,
        t,
        null
      ), f.flags |= 2), f.return = a, l.return = a, l.sibling = f, a.child = l, Co(null, l), l = a.child, f = e.child.memoizedState, f === null ? f = Xf(t) : (o = f.cachePool, o !== null ? (i = ye._currentValue, o = o.parent !== i ? { parent: i, pool: i } : o) : o = dp(), f = {
        baseLanes: f.baseLanes | t,
        cachePool: o
      }), l.memoizedState = f, l.childLanes = Vf(
        e,
        s,
        t
      ), a.memoizedState = _f, Co(e.child, l)) : (rt(a), t = e.child, e = t.sibling, t = Ka(t, {
        mode: "visible",
        children: l.children
      }), t.return = a, t.sibling = null, e !== null && (s = a.deletions, s === null ? (a.deletions = [e], a.flags |= 16) : s.push(e)), a.child = t, a.memoizedState = null, t);
    }
    function zi(e, a) {
      return a = ys(
        { mode: "visible", children: a },
        e.mode
      ), a.return = e, e.child = a;
    }
    function ys(e, a) {
      return e = ea(22, e, null, a), e.lanes = 0, e;
    }
    function Wf(e, a, t) {
      return jt(a, e.child, null, t), e = zi(
        a,
        a.pendingProps.children
      ), e.flags |= 2, a.memoizedState = null, e;
    }
    function Gd(e, a, t) {
      e.lanes |= a;
      var l = e.alternate;
      l !== null && (l.lanes |= a), Ci(e.return, a, t);
    }
    function Yf(e, a, t, l, o, u) {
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
      var s = me.current, f = (s & 2) !== 0;
      if (f ? (s = s & 1 | 2, a.flags |= 128) : s &= 1, te(me, s), De(e, a, l, t), l = X ? _o : 0, !f && e !== null && (e.flags & 128) !== 0)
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
            e = t.alternate, e !== null && hs(e) === null && (o = t), t = t.sibling;
          t = o, t === null ? (o = a.child, a.child = null) : (o = t.sibling, t.sibling = null), Yf(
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
          Yf(
            a,
            !0,
            t,
            null,
            u,
            l
          );
          break;
        case "together":
          Yf(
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
    function et(e, a, t) {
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
        throw Error(I(153));
      if (a.child !== null) {
        for (e = a.child, t = Ka(e, e.pendingProps), a.child = t, t.return = a; e.sibling !== null; )
          e = e.sibling, t = t.sibling = Ka(e, e.pendingProps), t.return = a;
        t.sibling = null;
      }
      return a.child;
    }
    function qr(e, a) {
      return (e.lanes & a) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && cs(e)));
    }
    function Mg(e, a, t) {
      switch (a.tag) {
        case 3:
          us(a, a.stateNode.containerInfo), it(a, ye, e.memoizedState.cache), Yt();
          break;
        case 27:
        case 5:
          di(a);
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
            return a.flags |= 128, Di(a), null;
          break;
        case 13:
          var l = a.memoizedState;
          if (l !== null)
            return l.dehydrated !== null ? (rt(a), a.flags |= 128, null) : (t & a.child.childLanes) !== 0 ? lm(e, a, t) : (rt(a), e = et(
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
              return om(
                e,
                a,
                t
              );
            a.flags |= 128;
          }
          if (o = a.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), te(me, me.current), l) break;
          return null;
        case 22:
          return a.lanes = 0, tm(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          it(a, ye, e.memoizedState.cache);
      }
      return et(e, a, t);
    }
    function um(e, a, t) {
      if (e !== null)
        if (e.memoizedProps !== a.pendingProps)
          be = !0;
        else {
          if (!qr(e, t) && (a.flags & 128) === 0)
            return be = !1, Mg(
              e,
              a,
              t
            );
          be = (e.flags & 131072) !== 0;
        }
      else
        be = !1, X && (a.flags & 1048576) !== 0 && ip(a, _o, a.index);
      switch (a.lanes = 0, a.tag) {
        case 16:
          e: {
            var l = a.pendingProps;
            if (e = Pt(a.elementType), a.type = e, typeof e == "function")
              mr(e) ? (l = Qt(e, l), a.tag = 1, a = Pd(
                null,
                a,
                e,
                l,
                t
              )) : (a.tag = 0, a = qi(
                null,
                a,
                e,
                l,
                t
              ));
            else {
              if (e != null) {
                var o = e.$$typeof;
                if (o === er) {
                  a.tag = 11, a = Hd(
                    null,
                    a,
                    e,
                    l,
                    t
                  );
                  break e;
                } else if (o === ar) {
                  a.tag = 14, a = qd(
                    null,
                    a,
                    e,
                    l,
                    t
                  );
                  break e;
                }
              }
              throw a = ri(e) || e, Error(I(306, a, ""));
            }
          }
          return a;
        case 0:
          return qi(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 1:
          return l = a.type, o = Qt(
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
            if (us(
              a,
              a.stateNode.containerInfo
            ), e === null) throw Error(I(387));
            l = a.pendingProps;
            var u = a.memoizedState;
            o = u.element, Ai(e, a), Ro(a, l, null, t);
            var s = a.memoizedState;
            if (l = s.cache, it(a, ye, l), l !== u.cache && Ii(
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
                a = Fd(
                  e,
                  a,
                  l,
                  t
                );
                break e;
              } else if (l !== o) {
                o = ha(
                  Error(I(424)),
                  a
                ), Xo(o), a = Fd(
                  e,
                  a,
                  l,
                  t
                );
                break e;
              } else
                for (e = a.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, ue = wa(e.firstChild), Re = a, X = !0, wt = null, ga = !0, t = mp(
                  a,
                  null,
                  l,
                  t
                ), a.child = t; t; )
                  t.flags = t.flags & -3 | 4096, t = t.sibling;
            else {
              if (Yt(), l === o) {
                a = et(
                  e,
                  a,
                  t
                );
                break e;
              }
              De(e, a, l, t);
            }
            a = a.child;
          }
          return a;
        case 26:
          return Ju(e, a), e === null ? (t = nc(
            a.type,
            null,
            a.pendingProps,
            null
          )) ? a.memoizedState = t : X || (t = a.type, e = a.pendingProps, l = As(
            Lt.current
          ).createElement(t), l[Be] = a, l[Ze] = e, Ee(l, t, e), ke(l), a.stateNode = l) : a.memoizedState = nc(
            a.type,
            e.memoizedProps,
            a.pendingProps,
            e.memoizedState
          ), null;
        case 27:
          return di(a), e === null && X && (l = a.stateNode = jm(
            a.type,
            a.pendingProps,
            Lt.current
          ), Re = a, ga = !0, o = ue, Bt(a.type) ? (Qi = o, ue = wa(l.firstChild)) : ue = o), De(
            e,
            a,
            a.pendingProps.children,
            t
          ), Ju(e, a), e === null && (a.flags |= 4194304), a.child;
        case 5:
          return e === null && X && ((o = l = ue) && (l = tL(
            l,
            a.type,
            a.pendingProps,
            ga
          ), l !== null ? (a.stateNode = l, Re = a, ue = wa(l.firstChild), ga = !1, o = !0) : o = !1), o || At(a)), di(a), o = a.type, u = a.pendingProps, s = e !== null ? e.memoizedProps : null, l = u.children, Yi(o, u) ? l = null : s !== null && Yi(o, s) && (a.flags |= 32), a.memoizedState !== null && (o = vr(
            e,
            a,
            yg,
            null,
            null,
            t
          ), Zo._currentValue = o), Ju(e, a), De(e, a, l, t), a.child;
        case 6:
          return e === null && X && ((e = t = ue) && (t = lL(
            t,
            a.pendingProps,
            ga
          ), t !== null ? (a.stateNode = t, Re = a, ue = null, e = !0) : e = !1), e || At(a)), null;
        case 13:
          return lm(e, a, t);
        case 4:
          return us(
            a,
            a.stateNode.containerInfo
          ), l = a.pendingProps, e === null ? a.child = jt(
            a,
            null,
            l,
            t
          ) : De(e, a, l, t), a.child;
        case 11:
          return Hd(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 7:
          return De(
            e,
            a,
            a.pendingProps,
            t
          ), a.child;
        case 8:
          return De(
            e,
            a,
            a.pendingProps.children,
            t
          ), a.child;
        case 12:
          return De(
            e,
            a,
            a.pendingProps.children,
            t
          ), a.child;
        case 10:
          return l = a.pendingProps, it(a, a.type, l.value), De(e, a, l.children, t), a.child;
        case 9:
          return o = a.type._context, l = a.pendingProps.children, Kt(a), o = Oe(o), l = l(o), a.flags |= 1, De(e, a, l, t), a.child;
        case 14:
          return qd(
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
          return Ag(e, a, t);
        case 22:
          return tm(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          return Kt(a), l = Oe(ye), e === null ? (o = wr(), o === null && (o = ae, u = Lr(), o.pooledCache = u, u.refCount++, u !== null && (o.pooledCacheLanes |= t), o = u), a.memoizedState = { parent: l, cache: o }, br(a), it(a, ye, o)) : ((e.lanes & t) !== 0 && (Ai(e, a), Ro(a, null, null, t), Bo()), o = e.memoizedState, u = a.memoizedState, o.parent !== l ? (o = { parent: l, cache: l }, a.memoizedState = o, a.lanes === 0 && (a.memoizedState = a.updateQueue.baseState = o), it(a, ye, l)) : (l = u.cache, it(a, ye, l), l !== o.cache && Ii(
            a,
            [ye],
            t,
            !0
          ))), De(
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
    function Na(e) {
      e.flags |= 4;
    }
    function Kf(e, a, t, l, o) {
      if ((a = (e.mode & 32) !== 0) && (a = !1), a) {
        if (e.flags |= 16777216, (o & 335544128) === o)
          if (e.stateNode.complete) e.flags |= 8192;
          else if (Tm()) e.flags |= 8192;
          else
            throw Vt = ps, yr;
      } else e.flags &= -16777217;
    }
    function _d(e, a) {
      if (a.type !== "stylesheet" || (a.state.loading & 4) !== 0)
        e.flags &= -16777217;
      else if (e.flags |= 16777216, !Jm(a))
        if (Tm()) e.flags |= 8192;
        else
          throw Vt = ps, yr;
    }
    function qu(e, a) {
      a !== null && (e.flags |= 4), e.flags & 16384 && (a = e.tag !== 22 ? Dc() : 536870912, e.lanes |= a, Gl |= a);
    }
    function Lo(e, a) {
      if (!X)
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
    function oe(e) {
      var a = e.alternate !== null && e.alternate.child === e.child, t = 0, l = 0;
      if (a)
        for (var o = e.child; o !== null; )
          t |= o.lanes | o.childLanes, l |= o.subtreeFlags & 65011712, l |= o.flags & 65011712, o.return = e, o = o.sibling;
      else
        for (o = e.child; o !== null; )
          t |= o.lanes | o.childLanes, l |= o.subtreeFlags, l |= o.flags, o.return = e, o = o.sibling;
      return e.subtreeFlags |= l, e.childLanes = t, a;
    }
    function Tg(e, a, t) {
      var l = a.pendingProps;
      switch (gr(a), a.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return oe(a), null;
        case 1:
          return oe(a), null;
        case 3:
          return t = a.stateNode, l = null, e !== null && (l = e.memoizedState.cache), a.memoizedState.cache !== l && (a.flags |= 2048), ja(ye), ql(), t.pendingContext && (t.context = t.pendingContext, t.pendingContext = null), (e === null || e.child === null) && (pl(a) ? Na(a) : e === null || e.memoizedState.isDehydrated && (a.flags & 256) === 0 || (a.flags |= 1024, Nf())), oe(a), null;
        case 26:
          var o = a.type, u = a.memoizedState;
          return e === null ? (Na(a), u !== null ? (oe(a), _d(a, u)) : (oe(a), Kf(
            a,
            o,
            null,
            l,
            t
          ))) : u ? u !== e.memoizedState ? (Na(a), oe(a), _d(a, u)) : (oe(a), a.flags &= -16777217) : (e = e.memoizedProps, e !== l && Na(a), oe(a), Kf(
            a,
            o,
            e,
            l,
            t
          )), null;
        case 27:
          if (ss(a), t = Lt.current, o = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && Na(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(I(166));
              return oe(a), null;
            }
            e = Ra.current, pl(a) ? wd(a, e) : (e = jm(o, l, t), a.stateNode = e, Na(a));
          }
          return oe(a), null;
        case 5:
          if (ss(a), o = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && Na(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(I(166));
              return oe(a), null;
            }
            if (u = Ra.current, pl(a))
              wd(a, u);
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
              u[Be] = a, u[Ze] = l;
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
              l && Na(a);
            }
          }
          return oe(a), Kf(
            a,
            a.type,
            e === null ? null : e.memoizedProps,
            a.pendingProps,
            t
          ), null;
        case 6:
          if (e && a.stateNode != null)
            e.memoizedProps !== l && Na(a);
          else {
            if (typeof l != "string" && a.stateNode === null)
              throw Error(I(166));
            if (e = Lt.current, pl(a)) {
              if (e = a.stateNode, t = a.memoizedProps, l = null, o = Re, o !== null)
                switch (o.tag) {
                  case 27:
                  case 5:
                    l = o.memoizedProps;
                }
              e[Be] = a, e = !!(e.nodeValue === t || l !== null && l.suppressHydrationWarning === !0 || Vm(e.nodeValue, t)), e || At(a, !0);
            } else
              e = As(e).createTextNode(
                l
              ), e[Be] = a, a.stateNode = e;
          }
          return oe(a), null;
        case 31:
          if (t = a.memoizedState, e === null || e.memoizedState !== null) {
            if (l = pl(a), t !== null) {
              if (e === null) {
                if (!l) throw Error(I(318));
                if (e = a.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(I(557));
                e[Be] = a;
              } else
                Yt(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              oe(a), e = !1;
            } else
              t = Nf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = t), e = !0;
            if (!e)
              return a.flags & 256 ? ($e(a), a) : ($e(a), null);
            if ((a.flags & 128) !== 0)
              throw Error(I(558));
          }
          return oe(a), null;
        case 13:
          if (l = a.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (o = pl(a), l !== null && l.dehydrated !== null) {
              if (e === null) {
                if (!o) throw Error(I(318));
                if (o = a.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(I(317));
                o[Be] = a;
              } else
                Yt(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              oe(a), o = !1;
            } else
              o = Nf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), o = !0;
            if (!o)
              return a.flags & 256 ? ($e(a), a) : ($e(a), null);
          }
          return $e(a), (a.flags & 128) !== 0 ? (a.lanes = t, a) : (t = l !== null, e = e !== null && e.memoizedState !== null, t && (l = a.child, o = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (o = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== o && (l.flags |= 2048)), t !== e && t && (a.child.flags |= 8192), qu(a, a.updateQueue), oe(a), null);
        case 4:
          return ql(), e === null && _r(a.stateNode.containerInfo), oe(a), null;
        case 10:
          return ja(a.type), oe(a), null;
        case 19:
          if (Ae(me), l = a.memoizedState, l === null) return oe(a), null;
          if (o = (a.flags & 128) !== 0, u = l.rendering, u === null)
            if (o) Lo(l, !1);
            else {
              if (ce !== 0 || e !== null && (e.flags & 128) !== 0)
                for (e = a.child; e !== null; ) {
                  if (u = hs(e), u !== null) {
                    for (a.flags |= 128, Lo(l, !1), e = u.updateQueue, a.updateQueue = e, qu(a, e), a.subtreeFlags = 0, e = t, t = a.child; t !== null; )
                      sp(t, e), t = t.sibling;
                    return te(
                      me,
                      me.current & 1 | 2
                    ), X && _a(a, l.treeForkCount), a.child;
                  }
                  e = e.sibling;
                }
              l.tail !== null && ta() > xs && (a.flags |= 128, o = !0, Lo(l, !1), a.lanes = 4194304);
            }
          else {
            if (!o)
              if (e = hs(u), e !== null) {
                if (a.flags |= 128, o = !0, e = e.updateQueue, a.updateQueue = e, qu(a, e), Lo(l, !0), l.tail === null && l.tailMode === "hidden" && !u.alternate && !X)
                  return oe(a), null;
              } else
                2 * ta() - l.renderingStartTime > xs && t !== 536870912 && (a.flags |= 128, o = !0, Lo(l, !1), a.lanes = 4194304);
            l.isBackwards ? (u.sibling = a.child, a.child = u) : (e = l.last, e !== null ? e.sibling = u : a.child = u, l.last = u);
          }
          return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = ta(), e.sibling = null, t = me.current, te(
            me,
            o ? t & 1 | 2 : t & 1
          ), X && _a(a, l.treeForkCount), e) : (oe(a), null);
        case 22:
        case 23:
          return $e(a), xr(), l = a.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (a.flags |= 8192) : l && (a.flags |= 8192), l ? (t & 536870912) !== 0 && (a.flags & 128) === 0 && (oe(a), a.subtreeFlags & 6 && (a.flags |= 8192)) : oe(a), t = a.updateQueue, t !== null && qu(a, t.retryQueue), t = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), l = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (l = a.memoizedState.cachePool.pool), l !== t && (a.flags |= 2048), e !== null && Ae(Xt), null;
        case 24:
          return t = null, e !== null && (t = e.memoizedState.cache), a.memoizedState.cache !== t && (a.flags |= 2048), ja(ye), oe(a), null;
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(I(156, a.tag));
    }
    function Dg(e, a) {
      switch (gr(a), a.tag) {
        case 1:
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 3:
          return ja(ye), ql(), e = a.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (a.flags = e & -65537 | 128, a) : null;
        case 26:
        case 27:
        case 5:
          return ss(a), null;
        case 31:
          if (a.memoizedState !== null) {
            if ($e(a), a.alternate === null)
              throw Error(I(340));
            Yt();
          }
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 13:
          if ($e(a), e = a.memoizedState, e !== null && e.dehydrated !== null) {
            if (a.alternate === null)
              throw Error(I(340));
            Yt();
          }
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 19:
          return Ae(me), null;
        case 4:
          return ql(), null;
        case 10:
          return ja(a.type), null;
        case 22:
        case 23:
          return $e(a), xr(), e !== null && Ae(Xt), e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 24:
          return ja(ye), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function sm(e, a) {
      switch (gr(a), a.tag) {
        case 3:
          ja(ye), ql();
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
          a.memoizedState !== null && $e(a);
          break;
        case 13:
          $e(a);
          break;
        case 19:
          Ae(me);
          break;
        case 10:
          ja(a.type);
          break;
        case 22:
        case 23:
          $e(a), xr(), e !== null && Ae(Xt);
          break;
        case 24:
          ja(ye);
      }
    }
    function fu(e, a) {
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
        Q(a, a.return, f);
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
                var i = t, n = f;
                try {
                  n();
                } catch (g) {
                  Q(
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
        Q(a, a.return, g);
      }
    }
    function fm(e) {
      var a = e.updateQueue;
      if (a !== null) {
        var t = e.stateNode;
        try {
          gp(a, t);
        } catch (l) {
          Q(e, e.return, l);
        }
      }
    }
    function im(e, a, t) {
      t.props = Qt(
        e.type,
        e.memoizedProps
      ), t.state = e.memoizedState;
      try {
        t.componentWillUnmount();
      } catch (l) {
        Q(e, a, l);
      }
    }
    function Eo(e, a) {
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
        Q(e, a, o);
      }
    }
    function Ba(e, a) {
      var t = e.ref, l = e.refCleanup;
      if (t !== null)
        if (typeof l == "function")
          try {
            l();
          } catch (o) {
            Q(e, a, o);
          } finally {
            e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
          }
        else if (typeof t == "function")
          try {
            t(null);
          } catch (o) {
            Q(e, a, o);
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
        Q(e, e.return, o);
      }
    }
    function jf(e, a, t) {
      try {
        var l = e.stateNode;
        Zg(l, e.type, t, a), l[Ze] = a;
      } catch (o) {
        Q(e, e.return, o);
      }
    }
    function nm(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Bt(e.type) || e.tag === 4;
    }
    function Zf(e) {
      e: for (; ; ) {
        for (; e.sibling === null; ) {
          if (e.return === null || nm(e.return)) return null;
          e = e.return;
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
          if (e.tag === 27 && Bt(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
          e.child.return = e, e = e.child;
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function Ui(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? (t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t).insertBefore(e, a) : (a = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.appendChild(e), t = t._reactRootContainer, t != null || a.onclick !== null || (a.onclick = Wa));
      else if (l !== 4 && (l === 27 && Bt(e.type) && (t = e.stateNode, a = null), e = e.child, e !== null))
        for (Ui(e, a, t), e = e.sibling; e !== null; )
          Ui(e, a, t), e = e.sibling;
    }
    function bs(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? t.insertBefore(e, a) : t.appendChild(e);
      else if (l !== 4 && (l === 27 && Bt(e.type) && (t = e.stateNode), e = e.child, e !== null))
        for (bs(e, a, t), e = e.sibling; e !== null; )
          bs(e, a, t), e = e.sibling;
    }
    function dm(e) {
      var a = e.stateNode, t = e.memoizedProps;
      try {
        for (var l = e.type, o = a.attributes; o.length; )
          a.removeAttributeNode(o[0]);
        Ee(a, l, t), a[Be] = e, a[Ze] = t;
      } catch (u) {
        Q(e, e.return, u);
      }
    }
    var Xa = !1, we = !1, Qf = !1, Xd = typeof WeakSet == "function" ? WeakSet : Set, Ie = null;
    function Bg(e, a) {
      if (e = e.containerInfo, Vi = Bs, e = Jc(e), dr(e)) {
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
              var s = 0, f = -1, i = -1, n = 0, g = 0, L = e, d = null;
              a: for (; ; ) {
                for (var m; L !== t || o !== 0 && L.nodeType !== 3 || (f = s + o), L !== u || l !== 0 && L.nodeType !== 3 || (i = s + l), L.nodeType === 3 && (s += L.nodeValue.length), (m = L.firstChild) !== null; )
                  d = L, L = m;
                for (; ; ) {
                  if (L === e) break a;
                  if (d === t && ++n === o && (f = s), d === u && ++g === l && (i = s), (m = L.nextSibling) !== null) break;
                  L = d, d = L.parentNode;
                }
                L = m;
              }
              t = f === -1 || i === -1 ? null : { start: f, end: i };
            } else t = null;
          }
        t = t || { start: 0, end: 0 };
      } else t = null;
      for (Wi = { focusedElem: e, selectionRange: t }, Bs = !1, Ie = a; Ie !== null; )
        if (a = Ie, e = a.child, (a.subtreeFlags & 1028) !== 0 && e !== null)
          e.return = a, Ie = e;
        else
          for (; Ie !== null; ) {
            switch (a = Ie, u = a.alternate, e = a.flags, a.tag) {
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
                    var b = Qt(
                      t.type,
                      o
                    );
                    e = l.getSnapshotBeforeUpdate(
                      b,
                      u
                    ), l.__reactInternalSnapshotBeforeUpdate = e;
                  } catch (x) {
                    Q(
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
                    Ki(e);
                  else if (t === 1)
                    switch (e.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        Ki(e);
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
              e.return = a.return, Ie = e;
              break;
            }
            Ie = a.return;
          }
    }
    function cm(e, a, t) {
      var l = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          Fa(e, t), l & 4 && fu(5, t);
          break;
        case 1:
          if (Fa(e, t), l & 4)
            if (e = t.stateNode, a === null)
              try {
                e.componentDidMount();
              } catch (s) {
                Q(t, t.return, s);
              }
            else {
              var o = Qt(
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
                Q(
                  t,
                  t.return,
                  s
                );
              }
            }
          l & 64 && fm(t), l & 512 && Eo(t, t.return);
          break;
        case 3:
          if (Fa(e, t), l & 64 && (e = t.updateQueue, e !== null)) {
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
              Q(t, t.return, s);
            }
          }
          break;
        case 27:
          a === null && l & 4 && dm(t);
        case 26:
        case 5:
          Fa(e, t), a === null && l & 4 && rm(t), l & 512 && Eo(t, t.return);
          break;
        case 12:
          Fa(e, t);
          break;
        case 31:
          Fa(e, t), l & 4 && hm(e, t);
          break;
        case 13:
          Fa(e, t), l & 4 && gm(e, t), l & 64 && (e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null && (t = Pg.bind(
            null,
            t
          ), oL(e, t))));
          break;
        case 22:
          if (l = t.memoizedState !== null || Xa, !l) {
            a = a !== null && a.memoizedState !== null || we, o = Xa;
            var u = we;
            Xa = l, (we = a) && !u ? Ga(
              e,
              t,
              (t.subtreeFlags & 8772) !== 0
            ) : Fa(e, t), Xa = o, we = u;
          }
          break;
        case 30:
          break;
        default:
          Fa(e, t);
      }
    }
    function pm(e) {
      var a = e.alternate;
      a !== null && (e.alternate = null, pm(a)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (a = e.stateNode, a !== null && ur(a)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
    }
    var re = null, Ye = !1;
    function Pa(e, a, t) {
      for (t = t.child; t !== null; )
        mm(e, a, t), t = t.sibling;
    }
    function mm(e, a, t) {
      if (la && typeof la.onCommitFiberUnmount == "function")
        try {
          la.onCommitFiberUnmount(eu, t);
        } catch {
        }
      switch (t.tag) {
        case 26:
          we || Ba(t, a), Pa(
            e,
            a,
            t
          ), t.memoizedState ? t.memoizedState.count-- : t.stateNode && (t = t.stateNode, t.parentNode.removeChild(t));
          break;
        case 27:
          we || Ba(t, a);
          var l = re, o = Ye;
          Bt(t.type) && (re = t.stateNode, Ye = !1), Pa(
            e,
            a,
            t
          ), Uo(t.stateNode), re = l, Ye = o;
          break;
        case 5:
          we || Ba(t, a);
        case 6:
          if (l = re, o = Ye, re = null, Pa(
            e,
            a,
            t
          ), re = l, Ye = o, re !== null)
            if (Ye)
              try {
                (re.nodeType === 9 ? re.body : re.nodeName === "HTML" ? re.ownerDocument.body : re).removeChild(t.stateNode);
              } catch (u) {
                Q(
                  t,
                  a,
                  u
                );
              }
            else
              try {
                re.removeChild(t.stateNode);
              } catch (u) {
                Q(
                  t,
                  a,
                  u
                );
              }
          break;
        case 18:
          re !== null && (Ye ? (e = re, uc(
            e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
            t.stateNode
          ), Wl(e)) : uc(re, t.stateNode));
          break;
        case 4:
          l = re, o = Ye, re = t.stateNode.containerInfo, Ye = !0, Pa(
            e,
            a,
            t
          ), re = l, Ye = o;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          Mt(2, t, a), we || Mt(4, t, a), Pa(
            e,
            a,
            t
          );
          break;
        case 1:
          we || (Ba(t, a), l = t.stateNode, typeof l.componentWillUnmount == "function" && im(
            t,
            a,
            l
          )), Pa(
            e,
            a,
            t
          );
          break;
        case 21:
          Pa(
            e,
            a,
            t
          );
          break;
        case 22:
          we = (l = we) || t.memoizedState !== null, Pa(
            e,
            a,
            t
          ), we = l;
          break;
        default:
          Pa(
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
          Wl(e);
        } catch (t) {
          Q(a, a.return, t);
        }
      }
    }
    function gm(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
        try {
          Wl(e);
        } catch (t) {
          Q(a, a.return, t);
        }
    }
    function Rg(e) {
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
    function zu(e, a) {
      var t = Rg(e);
      a.forEach(function(l) {
        if (!t.has(l)) {
          t.add(l);
          var o = Fg.bind(null, e, l);
          l.then(o, o);
        }
      });
    }
    function Ve(e, a) {
      var t = a.deletions;
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var o = t[l], u = e, s = a, f = s;
          e: for (; f !== null; ) {
            switch (f.tag) {
              case 27:
                if (Bt(f.type)) {
                  re = f.stateNode, Ye = !1;
                  break e;
                }
                break;
              case 5:
                re = f.stateNode, Ye = !1;
                break e;
              case 3:
              case 4:
                re = f.stateNode.containerInfo, Ye = !0;
                break e;
            }
            f = f.return;
          }
          if (re === null) throw Error(I(160));
          mm(u, s, o), re = null, Ye = !1, u = o.alternate, u !== null && (u.return = null), o.return = null;
        }
      if (a.subtreeFlags & 13886)
        for (a = a.child; a !== null; )
          Lm(a, e), a = a.sibling;
    }
    var Sa = null;
    function Lm(e, a) {
      var t = e.alternate, l = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ve(a, e), We(e), l & 4 && (Mt(3, e, e.return), fu(3, e), Mt(5, e, e.return));
          break;
        case 1:
          Ve(a, e), We(e), l & 512 && (we || t === null || Ba(t, t.return)), l & 64 && Xa && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (t = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = t === null ? l : t.concat(l))));
          break;
        case 26:
          var o = Sa;
          if (Ve(a, e), We(e), l & 512 && (we || t === null || Ba(t, t.return)), l & 4) {
            var u = t !== null ? t.memoizedState : null;
            if (l = e.memoizedState, t === null)
              if (l === null)
                if (e.stateNode === null) {
                  e: {
                    l = e.type, t = e.memoizedProps, o = o.ownerDocument || o;
                    a: switch (l) {
                      case "title":
                        u = o.getElementsByTagName("title")[0], (!u || u[lu] || u[Be] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = o.createElement(l), o.head.insertBefore(
                          u,
                          o.querySelector("head > title")
                        )), Ee(u, l, t), u[Be] = e, ke(u), l = u;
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
                    u[Be] = e, ke(u), l = u;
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
              )) : l === null && e.stateNode !== null && jf(
                e,
                e.memoizedProps,
                t.memoizedProps
              );
          }
          break;
        case 27:
          Ve(a, e), We(e), l & 512 && (we || t === null || Ba(t, t.return)), t !== null && l & 4 && jf(
            e,
            e.memoizedProps,
            t.memoizedProps
          );
          break;
        case 5:
          if (Ve(a, e), We(e), l & 512 && (we || t === null || Ba(t, t.return)), e.flags & 32) {
            o = e.stateNode;
            try {
              Ul(o, "");
            } catch (b) {
              Q(e, e.return, b);
            }
          }
          l & 4 && e.stateNode != null && (o = e.memoizedProps, jf(
            e,
            o,
            t !== null ? t.memoizedProps : o
          )), l & 1024 && (Qf = !0);
          break;
        case 6:
          if (Ve(a, e), We(e), l & 4) {
            if (e.stateNode === null)
              throw Error(I(162));
            l = e.memoizedProps, t = e.stateNode;
            try {
              t.nodeValue = l;
            } catch (b) {
              Q(e, e.return, b);
            }
          }
          break;
        case 3:
          if (as = null, o = Sa, Sa = Ms(a.containerInfo), Ve(a, e), Sa = o, We(e), l & 4 && t !== null && t.memoizedState.isDehydrated)
            try {
              Wl(a.containerInfo);
            } catch (b) {
              Q(e, e.return, b);
            }
          Qf && (Qf = !1, wm(e));
          break;
        case 4:
          l = Sa, Sa = Ms(
            e.stateNode.containerInfo
          ), Ve(a, e), We(e), Sa = l;
          break;
        case 12:
          Ve(a, e), We(e);
          break;
        case 31:
          Ve(a, e), We(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, zu(e, l)));
          break;
        case 13:
          Ve(a, e), We(e), e.child.flags & 8192 && e.memoizedState !== null != (t !== null && t.memoizedState !== null) && (Xs = ta()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, zu(e, l)));
          break;
        case 22:
          o = e.memoizedState !== null;
          var i = t !== null && t.memoizedState !== null, n = Xa, g = we;
          if (Xa = n || o, we = g || i, Ve(a, e), we = g, Xa = n, We(e), l & 8192)
            e: for (a = e.stateNode, a._visibility = o ? a._visibility & -2 : a._visibility | 1, o && (t === null || i || Xa || we || Ft(e)), t = null, a = e; ; ) {
              if (a.tag === 5 || a.tag === 26) {
                if (t === null) {
                  i = t = a;
                  try {
                    if (u = i.stateNode, o)
                      s = u.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
                    else {
                      f = i.stateNode;
                      var L = i.memoizedProps.style, d = L != null && L.hasOwnProperty("display") ? L.display : null;
                      f.style.display = d == null || typeof d == "boolean" ? "" : ("" + d).trim();
                    }
                  } catch (b) {
                    Q(i, i.return, b);
                  }
                }
              } else if (a.tag === 6) {
                if (t === null) {
                  i = a;
                  try {
                    i.stateNode.nodeValue = o ? "" : i.memoizedProps;
                  } catch (b) {
                    Q(i, i.return, b);
                  }
                }
              } else if (a.tag === 18) {
                if (t === null) {
                  i = a;
                  try {
                    var m = i.stateNode;
                    o ? sc(m, !0) : sc(i.stateNode, !1);
                  } catch (b) {
                    Q(i, i.return, b);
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
          Ve(a, e), We(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, zu(e, l)));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          Ve(a, e), We(e);
      }
    }
    function We(e) {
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
              var o = t.stateNode, u = Zf(e);
              bs(e, u, o);
              break;
            case 5:
              var s = t.stateNode;
              t.flags & 32 && (Ul(s, ""), t.flags &= -33);
              var f = Zf(e);
              bs(e, f, s);
              break;
            case 3:
            case 4:
              var i = t.stateNode.containerInfo, n = Zf(e);
              Ui(
                e,
                n,
                i
              );
              break;
            default:
              throw Error(I(161));
          }
        } catch (g) {
          Q(e, e.return, g);
        }
        e.flags &= -3;
      }
      a & 4096 && (e.flags &= -4097);
    }
    function wm(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var a = e;
          wm(a), a.tag === 5 && a.flags & 1024 && a.stateNode.reset(), e = e.sibling;
        }
    }
    function Fa(e, a) {
      if (a.subtreeFlags & 8772)
        for (a = a.child; a !== null; )
          cm(e, a.alternate, a), a = a.sibling;
    }
    function Ft(e) {
      for (e = e.child; e !== null; ) {
        var a = e;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            Mt(4, a, a.return), Ft(a);
            break;
          case 1:
            Ba(a, a.return);
            var t = a.stateNode;
            typeof t.componentWillUnmount == "function" && im(
              a,
              a.return,
              t
            ), Ft(a);
            break;
          case 27:
            Uo(a.stateNode);
          case 26:
          case 5:
            Ba(a, a.return), Ft(a);
            break;
          case 22:
            a.memoizedState === null && Ft(a);
            break;
          case 30:
            Ft(a);
            break;
          default:
            Ft(a);
        }
        e = e.sibling;
      }
    }
    function Ga(e, a, t) {
      for (t = t && (a.subtreeFlags & 8772) !== 0, a = a.child; a !== null; ) {
        var l = a.alternate, o = e, u = a, s = u.flags;
        switch (u.tag) {
          case 0:
          case 11:
          case 15:
            Ga(
              o,
              u,
              t
            ), fu(4, u);
            break;
          case 1:
            if (Ga(
              o,
              u,
              t
            ), l = u, o = l.stateNode, typeof o.componentDidMount == "function")
              try {
                o.componentDidMount();
              } catch (n) {
                Q(l, l.return, n);
              }
            if (l = u, o = l.updateQueue, o !== null) {
              var f = l.stateNode;
              try {
                var i = o.shared.hiddenCallbacks;
                if (i !== null)
                  for (o.shared.hiddenCallbacks = null, o = 0; o < i.length; o++)
                    hp(i[o], f);
              } catch (n) {
                Q(l, l.return, n);
              }
            }
            t && s & 64 && fm(u), Eo(u, u.return);
            break;
          case 27:
            dm(u);
          case 26:
          case 5:
            Ga(
              o,
              u,
              t
            ), t && l === null && s & 4 && rm(u), Eo(u, u.return);
            break;
          case 12:
            Ga(
              o,
              u,
              t
            );
            break;
          case 31:
            Ga(
              o,
              u,
              t
            ), t && s & 4 && hm(o, u);
            break;
          case 13:
            Ga(
              o,
              u,
              t
            ), t && s & 4 && gm(o, u);
            break;
          case 22:
            u.memoizedState === null && Ga(
              o,
              u,
              t
            ), Eo(u, u.return);
            break;
          case 30:
            break;
          default:
            Ga(
              o,
              u,
              t
            );
        }
        a = a.sibling;
      }
    }
    function zr(e, a) {
      var t = null;
      e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), e = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (e = a.memoizedState.cachePool.pool), e !== t && (e != null && e.refCount++, t != null && uu(t));
    }
    function Ur(e, a) {
      e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && uu(e));
    }
    function xa(e, a, t, l) {
      if (a.subtreeFlags & 10256)
        for (a = a.child; a !== null; )
          ym(
            e,
            a,
            t,
            l
          ), a = a.sibling;
    }
    function ym(e, a, t, l) {
      var o = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          xa(
            e,
            a,
            t,
            l
          ), o & 2048 && fu(9, a);
          break;
        case 1:
          xa(
            e,
            a,
            t,
            l
          );
          break;
        case 3:
          xa(
            e,
            a,
            t,
            l
          ), o & 2048 && (e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && uu(e)));
          break;
        case 12:
          if (o & 2048) {
            xa(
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
              Q(a, a.return, i);
            }
          } else
            xa(
              e,
              a,
              t,
              l
            );
          break;
        case 31:
          xa(
            e,
            a,
            t,
            l
          );
          break;
        case 13:
          xa(
            e,
            a,
            t,
            l
          );
          break;
        case 23:
          break;
        case 22:
          u = a.stateNode, s = a.alternate, a.memoizedState !== null ? u._visibility & 2 ? xa(
            e,
            a,
            t,
            l
          ) : Ho(e, a) : u._visibility & 2 ? xa(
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
          )), o & 2048 && zr(s, a);
          break;
        case 24:
          xa(
            e,
            a,
            t,
            l
          ), o & 2048 && Ur(a.alternate, a);
          break;
        default:
          xa(
            e,
            a,
            t,
            l
          );
      }
    }
    function hl(e, a, t, l, o) {
      for (o = o && ((a.subtreeFlags & 10256) !== 0 || !1), a = a.child; a !== null; ) {
        var u = e, s = a, f = t, i = l, n = s.flags;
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
            ), fu(8, s);
            break;
          case 23:
            break;
          case 22:
            var g = s.stateNode;
            s.memoizedState !== null ? g._visibility & 2 ? hl(
              u,
              s,
              f,
              i,
              o
            ) : Ho(
              u,
              s
            ) : (g._visibility |= 2, hl(
              u,
              s,
              f,
              i,
              o
            )), o && n & 2048 && zr(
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
            ), o && n & 2048 && Ur(s.alternate, s);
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
    function Ho(e, a) {
      if (a.subtreeFlags & 10256)
        for (a = a.child; a !== null; ) {
          var t = e, l = a, o = l.flags;
          switch (l.tag) {
            case 22:
              Ho(t, l), o & 2048 && zr(
                l.alternate,
                l
              );
              break;
            case 24:
              Ho(t, l), o & 2048 && Ur(l.alternate, l);
              break;
            default:
              Ho(t, l);
          }
          a = a.sibling;
        }
    }
    var Io = 8192;
    function ml(e, a, t) {
      if (e.subtreeFlags & Io)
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
          ml(
            e,
            a,
            t
          ), e.flags & Io && e.memoizedState !== null && gL(
            t,
            Sa,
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
          var l = Sa;
          Sa = Ms(e.stateNode.containerInfo), ml(
            e,
            a,
            t
          ), Sa = l;
          break;
        case 22:
          e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = Io, Io = 16777216, ml(
            e,
            a,
            t
          ), Io = l) : ml(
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
    function xm(e) {
      var a = e.alternate;
      if (a !== null && (e = a.child, e !== null)) {
        a.child = null;
        do
          a = e.sibling, e.sibling = null, e = a;
        while (e !== null);
      }
    }
    function wo(e) {
      var a = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (a !== null)
          for (var t = 0; t < a.length; t++) {
            var l = a[t];
            Ie = l, vm(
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
          wo(e), e.flags & 2048 && Mt(9, e, e.return);
          break;
        case 3:
          wo(e);
          break;
        case 12:
          wo(e);
          break;
        case 22:
          var a = e.stateNode;
          e.memoizedState !== null && a._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (a._visibility &= -3, $u(e)) : wo(e);
          break;
        default:
          wo(e);
      }
    }
    function $u(e) {
      var a = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (a !== null)
          for (var t = 0; t < a.length; t++) {
            var l = a[t];
            Ie = l, vm(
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
    function vm(e, a) {
      for (; Ie !== null; ) {
        var t = Ie;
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
            uu(t.memoizedState.cache);
        }
        if (l = t.child, l !== null) l.return = t, Ie = l;
        else
          e: for (t = e; Ie !== null; ) {
            l = Ie;
            var o = l.sibling, u = l.return;
            if (pm(l), l === t) {
              Ie = null;
              break e;
            }
            if (o !== null) {
              o.return = u, Ie = o;
              break e;
            }
            Ie = u;
          }
      }
    }
    var Og = {
      getCacheForType: function(e) {
        var a = Oe(ye), t = a.data.get(e);
        return t === void 0 && (t = e(), a.data.set(e, t)), t;
      },
      cacheSignal: function() {
        return Oe(ye).controller.signal;
      }
    }, Eg = typeof WeakMap == "function" ? WeakMap : Map, W = 0, ae = null, F = null, G = 0, Z = 0, Je = null, mt = !1, Ql = !1, Nr = !1, at = 0, ce = 0, Tt = 0, Wt = 0, Pr = 0, aa = 0, Gl = 0, qo = null, Ke = null, Ni = !1, Xs = 0, Cm = 0, xs = 1 / 0, Ss = null, xt = null, Se = 0, St = null, _l = null, Za = 0, Pi = 0, Fi = null, Im = null, zo = 0, Gi = null;
    function ua() {
      return (W & 2) !== 0 && G !== 0 ? G & -G : E.T !== null ? Gr() : Ec();
    }
    function km() {
      if (aa === 0)
        if ((G & 536870912) === 0 || X) {
          var e = Au;
          Au <<= 1, (Au & 3932160) === 0 && (Au = 262144), aa = e;
        } else aa = 536870912;
      return e = fa.current, e !== null && (e.flags |= 32), aa;
    }
    function je(e, a, t) {
      (e === ae && (Z === 2 || Z === 9) || e.cancelPendingCommit !== null) && (Xl(e, 0), ht(
        e,
        G,
        aa,
        !1
      )), tu(e, t), ((W & 2) === 0 || e !== ae) && (e === ae && ((W & 2) === 0 && (Wt |= t), ce === 4 && ht(
        e,
        G,
        aa,
        !1
      )), Ea(e));
    }
    function Am(e, a, t) {
      if ((W & 6) !== 0) throw Error(I(327));
      var l = !t && (a & 127) === 0 && (a & e.expiredLanes) === 0 || au(e, a), o = l ? zg(e, a) : Jf(e, a, !0), u = l;
      do {
        if (o === 0) {
          Ql && !l && ht(e, a, 0, !1);
          break;
        } else {
          if (t = e.current.alternate, u && !Hg(t)) {
            o = Jf(e, a, !1), u = !1;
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
                if (i && (Xl(f, s).flags |= 256), s = Jf(
                  f,
                  s,
                  !1
                ), s !== 2) {
                  if (Nr && !i) {
                    f.errorRecoveryDisabledLanes |= u, Wt |= u, o = 4;
                    break e;
                  }
                  u = Ke, Ke = o, u !== null && (Ke === null ? Ke = u : Ke.push.apply(
                    Ke,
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
                throw Error(I(345));
              case 4:
                if ((a & 4194048) !== a) break;
              case 6:
                ht(
                  l,
                  a,
                  aa,
                  !mt
                );
                break e;
              case 2:
                Ke = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(I(329));
            }
            if ((a & 62914560) === a && (o = Xs + 300 - ta(), 10 < o)) {
              if (ht(
                l,
                a,
                aa,
                !mt
              ), Os(l, 0, !0) !== 0) break e;
              Za = a, l.timeoutHandle = Ym(
                Vd.bind(
                  null,
                  l,
                  t,
                  Ke,
                  Ss,
                  Ni,
                  a,
                  aa,
                  Wt,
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
            Vd(
              l,
              t,
              Ke,
              Ss,
              Ni,
              a,
              aa,
              Wt,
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
      Ea(e);
    }
    function Vd(e, a, t, l, o, u, s, f, i, n, g, L, d, m) {
      if (e.timeoutHandle = -1, L = a.subtreeFlags, L & 8192 || (L & 16785408) === 16785408) {
        L = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: Wa
        }, bm(
          a,
          u,
          L
        );
        var b = (u & 62914560) === u ? Xs - ta() : (u & 4194048) === u ? Cm - ta() : 0;
        if (b = LL(
          L,
          b
        ), b !== null) {
          Za = u, e.cancelPendingCommit = b(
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
              g,
              L,
              null,
              d,
              m
            )
          ), ht(e, u, s, !n);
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
    function Hg(e) {
      for (var a = e; ; ) {
        var t = a.tag;
        if ((t === 0 || t === 11 || t === 15) && a.flags & 16384 && (t = a.updateQueue, t !== null && (t = t.stores, t !== null)))
          for (var l = 0; l < t.length; l++) {
            var o = t[l], u = o.getSnapshot;
            o = o.value;
            try {
              if (!sa(u(), o)) return !1;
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
      a &= ~Pr, a &= ~Wt, e.suspendedLanes |= a, e.pingedLanes &= ~a, l && (e.warmLanes |= a), l = e.expirationTimes;
      for (var o = a; 0 < o; ) {
        var u = 31 - oa(o), s = 1 << u;
        l[u] = -1, o &= ~s;
      }
      t !== 0 && Bc(e, t, a);
    }
    function Vs() {
      return (W & 6) === 0 ? (iu(0, !1), !1) : !0;
    }
    function Fr() {
      if (F !== null) {
        if (Z === 0)
          var e = F.return;
        else
          e = F, Ya = tl = null, kr(e), Ol = null, Vo = 0, e = F;
        for (; e !== null; )
          sm(e.alternate, e), e = e.return;
        F = null;
      }
    }
    function Xl(e, a) {
      var t = e.timeoutHandle;
      t !== -1 && (e.timeoutHandle = -1, $g(t)), t = e.cancelPendingCommit, t !== null && (e.cancelPendingCommit = null, t()), Za = 0, Fr(), ae = e, F = t = Ka(e.current, null), G = a, Z = 0, Je = null, mt = !1, Ql = au(e, a), Nr = !1, Gl = aa = Pr = Wt = Tt = ce = 0, Ke = qo = null, Ni = !1, (a & 8) !== 0 && (a |= a & 32);
      var l = e.entangledLanes;
      if (l !== 0)
        for (e = e.entanglements, l &= a; 0 < l; ) {
          var o = 31 - oa(l), u = 1 << o;
          a |= e[o], l &= ~u;
        }
      return at = a, zs(), t;
    }
    function Mm(e, a) {
      q = null, E.H = Yo, a === Zl || a === Ns ? (a = vd(), Z = 3) : a === yr ? (a = vd(), Z = 4) : Z = a === Hr ? 8 : a !== null && typeof a == "object" && typeof a.then == "function" ? 6 : 1, Je = a, F === null && (ce = 1, ws(
        e,
        ha(a, e.current)
      ));
    }
    function Tm() {
      var e = fa.current;
      return e === null ? !0 : (G & 4194048) === G ? La === null : (G & 62914560) === G || (G & 536870912) !== 0 ? e === La : !1;
    }
    function Dm() {
      var e = E.H;
      return E.H = Yo, e === null ? Yo : e;
    }
    function Bm() {
      var e = E.A;
      return E.A = Og, e;
    }
    function vs() {
      ce = 4, mt || (G & 4194048) !== G && fa.current !== null || (Ql = !0), (Tt & 134217727) === 0 && (Wt & 134217727) === 0 || ae === null || ht(
        ae,
        G,
        aa,
        !1
      );
    }
    function Jf(e, a, t) {
      var l = W;
      W |= 2;
      var o = Dm(), u = Bm();
      (ae !== e || G !== a) && (Ss = null, Xl(e, a)), a = !1;
      var s = ce;
      e: do
        try {
          if (Z !== 0 && F !== null) {
            var f = F, i = Je;
            switch (Z) {
              case 8:
                Fr(), s = 6;
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                fa.current === null && (a = !0);
                var n = Z;
                if (Z = 0, Je = null, Ml(e, f, i, n), t && Ql) {
                  s = 0;
                  break e;
                }
                break;
              default:
                n = Z, Z = 0, Je = null, Ml(e, f, i, n);
            }
          }
          qg(), s = ce;
          break;
        } catch (g) {
          Mm(e, g);
        }
      while (!0);
      return a && e.shellSuspendCounter++, Ya = tl = null, W = l, E.H = o, E.A = u, F === null && (ae = null, G = 0, zs()), s;
    }
    function qg() {
      for (; F !== null; ) Rm(F);
    }
    function zg(e, a) {
      var t = W;
      W |= 2;
      var l = Dm(), o = Bm();
      ae !== e || G !== a ? (Ss = null, xs = ta() + 500, Xl(e, a)) : Ql = au(
        e,
        a
      );
      e: do
        try {
          if (Z !== 0 && F !== null) {
            a = F;
            var u = Je;
            a: switch (Z) {
              case 1:
                Z = 0, Je = null, Ml(e, a, u, 1);
                break;
              case 2:
              case 9:
                if (Sd(u)) {
                  Z = 0, Je = null, Wd(a);
                  break;
                }
                a = function() {
                  Z !== 2 && Z !== 9 || ae !== e || (Z = 7), Ea(e);
                }, u.then(a, a);
                break e;
              case 3:
                Z = 7;
                break e;
              case 4:
                Z = 5;
                break e;
              case 7:
                Sd(u) ? (Z = 0, Je = null, Wd(a)) : (Z = 0, Je = null, Ml(e, a, u, 7));
                break;
              case 5:
                var s = null;
                switch (F.tag) {
                  case 26:
                    s = F.memoizedState;
                  case 5:
                  case 27:
                    var f = F;
                    if (s ? Jm(s) : f.stateNode.complete) {
                      Z = 0, Je = null;
                      var i = f.sibling;
                      if (i !== null) F = i;
                      else {
                        var n = f.return;
                        n !== null ? (F = n, Ws(n)) : F = null;
                      }
                      break a;
                    }
                }
                Z = 0, Je = null, Ml(e, a, u, 5);
                break;
              case 6:
                Z = 0, Je = null, Ml(e, a, u, 6);
                break;
              case 8:
                Fr(), ce = 6;
                break e;
              default:
                throw Error(I(462));
            }
          }
          Ug();
          break;
        } catch (g) {
          Mm(e, g);
        }
      while (!0);
      return Ya = tl = null, E.H = l, E.A = o, W = t, F !== null ? 0 : (ae = null, G = 0, zs(), ce);
    }
    function Ug() {
      for (; F !== null && !f0(); )
        Rm(F);
    }
    function Rm(e) {
      var a = um(e.alternate, e, at);
      e.memoizedProps = e.pendingProps, a === null ? Ws(e) : F = a;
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
            G
          );
          break;
        case 11:
          a = Nd(
            t,
            a,
            a.pendingProps,
            a.type.render,
            a.ref,
            G
          );
          break;
        case 5:
          kr(a);
        default:
          sm(t, a), a = F = sp(a, at), a = um(t, a, at);
      }
      e.memoizedProps = e.pendingProps, a === null ? Ws(e) : F = a;
    }
    function Ml(e, a, t, l) {
      Ya = tl = null, kr(a), Ol = null, Vo = 0;
      var o = a.return;
      try {
        if (kg(
          e,
          o,
          a,
          t,
          G
        )) {
          ce = 1, ws(
            e,
            ha(t, e.current)
          ), F = null;
          return;
        }
      } catch (u) {
        if (o !== null) throw F = o, u;
        ce = 1, ws(
          e,
          ha(t, e.current)
        ), F = null;
        return;
      }
      a.flags & 32768 ? (X || l === 1 ? e = !0 : Ql || (G & 536870912) !== 0 ? e = !1 : (mt = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = fa.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Om(a, e)) : Ws(a);
    }
    function Ws(e) {
      var a = e;
      do {
        if ((a.flags & 32768) !== 0) {
          Om(
            a,
            mt
          );
          return;
        }
        e = a.return;
        var t = Tg(
          a.alternate,
          a,
          at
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
      ce === 0 && (ce = 5);
    }
    function Om(e, a) {
      do {
        var t = Dg(e.alternate, e);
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
      ce = 6, F = null;
    }
    function Yd(e, a, t, l, o, u, s, f, i) {
      e.cancelPendingCommit = null;
      do
        Ys();
      while (Se !== 0);
      if ((W & 6) !== 0) throw Error(I(327));
      if (a !== null) {
        if (a === e.current) throw Error(I(177));
        if (u = a.lanes | a.childLanes, u |= cr, L0(
          e,
          t,
          u,
          s,
          f,
          i
        ), e === ae && (F = ae = null, G = 0), _l = a, St = e, Za = t, Pi = u, Fi = o, Im = l, (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Gg(fs, function() {
          return Um(), null;
        })) : (e.callbackNode = null, e.callbackPriority = 0), l = (a.flags & 13878) !== 0, (a.subtreeFlags & 13878) !== 0 || l) {
          l = E.T, E.T = null, o = Y.p, Y.p = 2, s = W, W |= 4;
          try {
            Bg(e, a, t);
          } finally {
            W = s, Y.p = o, E.T = l;
          }
        }
        Se = 1, Em(), Hm(), qm();
      }
    }
    function Em() {
      if (Se === 1) {
        Se = 0;
        var e = St, a = _l, t = (a.flags & 13878) !== 0;
        if ((a.subtreeFlags & 13878) !== 0 || t) {
          t = E.T, E.T = null;
          var l = Y.p;
          Y.p = 2;
          var o = W;
          W |= 4;
          try {
            Lm(a, e);
            var u = Wi, s = Jc(e.containerInfo), f = u.focusedElem, i = u.selectionRange;
            if (s !== f && f && f.ownerDocument && Qc(
              f.ownerDocument.documentElement,
              f
            )) {
              if (i !== null && dr(f)) {
                var n = i.start, g = i.end;
                if (g === void 0 && (g = n), "selectionStart" in f)
                  f.selectionStart = n, f.selectionEnd = Math.min(
                    g,
                    f.value.length
                  );
                else {
                  var L = f.ownerDocument || document, d = L && L.defaultView || window;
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
                      var w = L.createRange();
                      w.setStart(p.node, p.offset), m.removeAllRanges(), x > A ? (m.addRange(w), m.extend(c.node, c.offset)) : (w.setEnd(c.node, c.offset), m.addRange(w));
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
                var h = L[f];
                h.element.scrollLeft = h.left, h.element.scrollTop = h.top;
              }
            }
            Bs = !!Vi, Wi = Vi = null;
          } finally {
            W = o, Y.p = l, E.T = t;
          }
        }
        e.current = a, Se = 2;
      }
    }
    function Hm() {
      if (Se === 2) {
        Se = 0;
        var e = St, a = _l, t = (a.flags & 8772) !== 0;
        if ((a.subtreeFlags & 8772) !== 0 || t) {
          t = E.T, E.T = null;
          var l = Y.p;
          Y.p = 2;
          var o = W;
          W |= 4;
          try {
            cm(e, a.alternate, a);
          } finally {
            W = o, Y.p = l, E.T = t;
          }
        }
        Se = 3;
      }
    }
    function qm() {
      if (Se === 4 || Se === 3) {
        Se = 0, i0();
        var e = St, a = _l, t = Za, l = Im;
        (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? Se = 5 : (Se = 0, _l = St = null, zm(e, e.pendingLanes));
        var o = e.pendingLanes;
        if (o === 0 && (xt = null), or(t), a = a.stateNode, la && typeof la.onCommitFiberRoot == "function")
          try {
            la.onCommitFiberRoot(
              eu,
              a,
              void 0,
              (a.current.flags & 128) === 128
            );
          } catch {
          }
        if (l !== null) {
          a = E.T, o = Y.p, Y.p = 2, E.T = null;
          try {
            for (var u = e.onRecoverableError, s = 0; s < l.length; s++) {
              var f = l[s];
              u(f.value, {
                componentStack: f.stack
              });
            }
          } finally {
            E.T = a, Y.p = o;
          }
        }
        (Za & 3) !== 0 && Ys(), Ea(e), o = e.pendingLanes, (t & 261930) !== 0 && (o & 42) !== 0 ? e === Gi ? zo++ : (zo = 0, Gi = e) : zo = 0, iu(0, !1);
      }
    }
    function zm(e, a) {
      (e.pooledCacheLanes &= a) === 0 && (a = e.pooledCache, a != null && (e.pooledCache = null, uu(a)));
    }
    function Ys() {
      return Em(), Hm(), qm(), Um();
    }
    function Um() {
      if (Se !== 5) return !1;
      var e = St, a = Pi;
      Pi = 0;
      var t = or(Za), l = E.T, o = Y.p;
      try {
        Y.p = 32 > t ? 32 : t, E.T = null, t = Fi, Fi = null;
        var u = St, s = Za;
        if (Se = 0, _l = St = null, Za = 0, (W & 6) !== 0) throw Error(I(331));
        var f = W;
        if (W |= 4, Sm(u.current), ym(
          u,
          u.current,
          s,
          t
        ), W = f, iu(0, !1), la && typeof la.onPostCommitFiberRoot == "function")
          try {
            la.onPostCommitFiberRoot(eu, u);
          } catch {
          }
        return !0;
      } finally {
        Y.p = o, E.T = l, zm(e, a);
      }
    }
    function Kd(e, a, t) {
      a = ha(t, a), a = Hi(e.stateNode, a, 2), e = bt(e, a, 2), e !== null && (tu(e, 2), Ea(e));
    }
    function Q(e, a, t) {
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
            if (typeof a.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (xt === null || !xt.has(l))) {
              e = ha(t, e), t = $p(2), l = bt(a, t, 2), l !== null && (em(
                t,
                l,
                a,
                e
              ), tu(l, 2), Ea(l));
              break;
            }
          }
          a = a.return;
        }
    }
    function $f(e, a, t) {
      var l = e.pingCache;
      if (l === null) {
        l = e.pingCache = new Eg();
        var o = /* @__PURE__ */ new Set();
        l.set(a, o);
      } else
        o = l.get(a), o === void 0 && (o = /* @__PURE__ */ new Set(), l.set(a, o));
      o.has(t) || (Nr = !0, o.add(t), e = Ng.bind(null, e, a, t), a.then(e, e));
    }
    function Ng(e, a, t) {
      var l = e.pingCache;
      l !== null && l.delete(a), e.pingedLanes |= e.suspendedLanes & t, e.warmLanes &= ~t, ae === e && (G & t) === t && (ce === 4 || ce === 3 && (G & 62914560) === G && 300 > ta() - Xs ? (W & 2) === 0 && Xl(e, 0) : Pr |= t, Gl === G && (Gl = 0)), Ea(e);
    }
    function Nm(e, a) {
      a === 0 && (a = Dc()), e = al(e, a), e !== null && (tu(e, a), Ea(e));
    }
    function Pg(e) {
      var a = e.memoizedState, t = 0;
      a !== null && (t = a.retryLane), Nm(e, t);
    }
    function Fg(e, a) {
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
    function Gg(e, a) {
      return tr(e, a);
    }
    var Cs = null, gl = null, _i = !1, Is = !1, ei = !1, gt = 0;
    function Ea(e) {
      e !== gl && e.next === null && (gl === null ? Cs = gl = e : gl = gl.next = e), Is = !0, _i || (_i = !0, Xg());
    }
    function iu(e, a) {
      if (!ei && Is) {
        ei = !0;
        do
          for (var t = !1, l = Cs; l !== null; ) {
            if (!a)
              if (e !== 0) {
                var o = l.pendingLanes;
                if (o === 0) var u = 0;
                else {
                  var s = l.suspendedLanes, f = l.pingedLanes;
                  u = (1 << 31 - oa(42 | e) + 1) - 1, u &= o & ~(s & ~f), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
                }
                u !== 0 && (t = !0, jd(l, u));
              } else
                u = G, u = Os(
                  l,
                  l === ae ? u : 0,
                  l.cancelPendingCommit !== null || l.timeoutHandle !== -1
                ), (u & 3) === 0 || au(l, u) || (t = !0, jd(l, u));
            l = l.next;
          }
        while (t);
        ei = !1;
      }
    }
    function _g() {
      Pm();
    }
    function Pm() {
      Is = _i = !1;
      var e = 0;
      gt !== 0 && Jg() && (e = gt);
      for (var a = ta(), t = null, l = Cs; l !== null; ) {
        var o = l.next, u = Fm(l, a);
        u === 0 ? (l.next = null, t === null ? Cs = o : t.next = o, o === null && (gl = t)) : (t = l, (e !== 0 || (u & 3) !== 0) && (Is = !0)), l = o;
      }
      Se !== 0 && Se !== 5 || iu(e, !1), gt !== 0 && (gt = 0);
    }
    function Fm(e, a) {
      for (var t = e.suspendedLanes, l = e.pingedLanes, o = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
        var s = 31 - oa(u), f = 1 << s, i = o[s];
        i === -1 ? ((f & t) === 0 || (f & l) !== 0) && (o[s] = g0(f, a)) : i <= a && (e.expiredLanes |= f), u &= ~f;
      }
      if (a = ae, t = G, t = Os(
        e,
        e === a ? t : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l = e.callbackNode, t === 0 || e === a && (Z === 2 || Z === 9) || e.cancelPendingCommit !== null)
        return l !== null && l !== null && Tf(l), e.callbackNode = null, e.callbackPriority = 0;
      if ((t & 3) === 0 || au(e, t)) {
        if (a = t & -t, a === e.callbackPriority) return a;
        switch (l !== null && Tf(l), or(t)) {
          case 2:
          case 8:
            t = Mc;
            break;
          case 32:
            t = fs;
            break;
          case 268435456:
            t = Tc;
            break;
          default:
            t = fs;
        }
        return l = Gm.bind(null, e), t = tr(t, l), e.callbackPriority = a, e.callbackNode = t, a;
      }
      return l !== null && l !== null && Tf(l), e.callbackPriority = 2, e.callbackNode = null, 2;
    }
    function Gm(e, a) {
      if (Se !== 0 && Se !== 5)
        return e.callbackNode = null, e.callbackPriority = 0, null;
      var t = e.callbackNode;
      if (Ys() && e.callbackNode !== t)
        return null;
      var l = G;
      return l = Os(
        e,
        e === ae ? l : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l === 0 ? null : (Am(e, l, a), Fm(e, ta()), e.callbackNode != null && e.callbackNode === t ? Gm.bind(null, e) : null);
    }
    function jd(e, a) {
      if (Ys()) return null;
      Am(e, a, !0);
    }
    function Xg() {
      eL(function() {
        (W & 6) !== 0 ? tr(
          Ac,
          _g
        ) : Pm();
      });
    }
    function Gr() {
      if (gt === 0) {
        var e = Nl;
        e === 0 && (e = ku, ku <<= 1, (ku & 261888) === 0 && (ku = 256)), gt = e;
      }
      return gt;
    }
    function Zd(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Xu("" + e);
    }
    function Qd(e, a) {
      var t = a.ownerDocument.createElement("input");
      return t.name = a.name, t.value = a.value, e.id && t.setAttribute("form", e.id), a.parentNode.insertBefore(t, a), e = new FormData(e), t.parentNode.removeChild(t), e;
    }
    function Vg(e, a, t, l, o) {
      if (a === "submit" && t && t.stateNode === o) {
        var u = Zd(
          (o[Ze] || null).action
        ), s = l.submitter;
        s && (a = (a = s[Ze] || null) ? Zd(a.formAction) : s.getAttribute("formAction"), a !== null && (u = a, s = null));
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
    for (Uu = 0; Uu < xi.length; Uu++)
      Nu = xi[Uu], Jd = Nu.toLowerCase(), $d = Nu[0].toUpperCase() + Nu.slice(1), va(
        Jd,
        "on" + $d
      );
    var Nu, Jd, $d, Uu;
    va(ep, "onAnimationEnd");
    va(ap, "onAnimationIteration");
    va(tp, "onAnimationStart");
    va("dblclick", "onDoubleClick");
    va("focusin", "onFocus");
    va("focusout", "onBlur");
    va(rg, "onTransitionRun");
    va(ng, "onTransitionStart");
    va(dg, "onTransitionCancel");
    va(lp, "onTransitionEnd");
    zl("onMouseEnter", ["mouseout", "mouseover"]);
    zl("onMouseLeave", ["mouseout", "mouseover"]);
    zl("onPointerEnter", ["pointerout", "pointerover"]);
    zl("onPointerLeave", ["pointerout", "pointerover"]);
    Jt(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(" ")
    );
    Jt(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    );
    Jt("onBeforeInput", [
      "compositionend",
      "keypress",
      "textInput",
      "paste"
    ]);
    Jt(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    );
    Jt(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    );
    Jt(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
    var Ko = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ), Wg = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ko)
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
              } catch (g) {
                rs(g);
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
              } catch (g) {
                rs(g);
              }
              o.currentTarget = null, u = i;
            }
        }
      }
    }
    function P(e, a) {
      var t = a[pi];
      t === void 0 && (t = a[pi] = /* @__PURE__ */ new Set());
      var l = e + "__bubble";
      t.has(l) || (Xm(a, e, 2, !1), t.add(l));
    }
    function ai(e, a, t) {
      var l = 0;
      a && (l |= 4), Xm(
        t,
        e,
        l,
        a
      );
    }
    var Pu = "_reactListening" + Math.random().toString(36).slice(2);
    function _r(e) {
      if (!e[Pu]) {
        e[Pu] = !0, Hc.forEach(function(t) {
          t !== "selectionchange" && (Wg.has(t) || ai(t, !1, e), ai(t, !0, e));
        });
        var a = e.nodeType === 9 ? e : e.ownerDocument;
        a === null || a[Pu] || (a[Pu] = !0, ai("selectionchange", !1, a));
      }
    }
    function Xm(e, a, t, l) {
      switch (lh(a)) {
        case 2:
          var o = bL;
          break;
        case 8:
          o = xL;
          break;
        default:
          o = Yr;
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
    function ti(e, a, t, l, o) {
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
      _c(function() {
        var n = u, g = fr(t), L = [];
        e: {
          var d = op.get(e);
          if (d !== void 0) {
            var m = Es, b = e;
            switch (e) {
              case "keypress":
                if (Wu(t) === 0) break e;
              case "keydown":
              case "keyup":
                m = F0;
                break;
              case "focusin":
                b = "focus", m = Ef;
                break;
              case "focusout":
                b = "blur", m = Ef;
                break;
              case "beforeblur":
              case "afterblur":
                m = Ef;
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
                m = T0;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                m = X0;
                break;
              case ep:
              case ap:
              case tp:
                m = R0;
                break;
              case lp:
                m = W0;
                break;
              case "scroll":
              case "scrollend":
                m = A0;
                break;
              case "wheel":
                m = K0;
                break;
              case "copy":
              case "cut":
              case "paste":
                m = E0;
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
                m = Z0;
            }
            var x = (a & 4) !== 0, A = !x && (e === "scroll" || e === "scrollend"), p = x ? d !== null ? d + "Capture" : null : d;
            x = [];
            for (var c = n, w; c !== null; ) {
              var h = c;
              if (w = h.stateNode, h = h.tag, h !== 5 && h !== 26 && h !== 27 || w === null || p === null || (h = Po(c, p), h != null && x.push(
                jo(c, h, w)
              )), A) break;
              c = c.return;
            }
            0 < x.length && (d = new m(
              d,
              b,
              null,
              t,
              g
            ), L.push({ event: d, listeners: x }));
          }
        }
        if ((a & 7) === 0) {
          e: {
            if (d = e === "mouseover" || e === "pointerover", m = e === "mouseout" || e === "pointerout", d && t !== Li && (b = t.relatedTarget || t.fromElement) && (yl(b) || b[Yl]))
              break e;
            if ((m || d) && (d = g.window === g ? g : (d = g.ownerDocument) ? d.defaultView || d.parentWindow : window, m ? (b = t.relatedTarget || t.toElement, m = n, b = b ? yl(b) : null, b !== null && (A = $o(b), x = b.tag, b !== A || x !== 5 && x !== 27 && x !== 6) && (b = null)) : (m = null, b = n), m !== b)) {
              if (x = sd, h = "onMouseLeave", p = "onMouseEnter", c = "mouse", (e === "pointerout" || e === "pointerover") && (x = id, h = "onPointerLeave", p = "onPointerEnter", c = "pointer"), A = m == null ? d : vo(m), w = b == null ? d : vo(b), d = new x(
                h,
                c + "leave",
                m,
                t,
                g
              ), d.target = A, d.relatedTarget = w, h = null, yl(g) === n && (x = new x(
                p,
                c + "enter",
                b,
                t,
                g
              ), x.target = w, x.relatedTarget = A, h = x), A = h, m && b)
                a: {
                  for (x = Yg, p = m, c = b, w = 0, h = p; h; h = x(h))
                    w++;
                  h = 0;
                  for (var M = c; M; M = x(M))
                    h++;
                  for (; 0 < w - h; )
                    p = x(p), w--;
                  for (; 0 < h - w; )
                    c = x(c), h--;
                  for (; w--; ) {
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
                L,
                d,
                m,
                x,
                !1
              ), b !== null && A !== null && ec(
                L,
                A,
                b,
                x,
                !0
              );
            }
          }
          e: {
            if (d = n ? vo(n) : window, m = d.nodeName && d.nodeName.toLowerCase(), m === "select" || m === "input" && d.type === "file")
              var T = cd;
            else if (dd(d))
              if (jc)
                T = sg;
              else {
                T = og;
                var k = lg;
              }
            else
              m = d.nodeName, !m || m.toLowerCase() !== "input" || d.type !== "checkbox" && d.type !== "radio" ? n && sr(n.elementType) && (T = cd) : T = ug;
            if (T && (T = T(e, n))) {
              Kc(
                L,
                T,
                t,
                g
              );
              break e;
            }
            k && k(e, d, n), e === "focusout" && n && d.type === "number" && n.memoizedProps.value != null && gi(d, "number", d.value);
          }
          switch (k = n ? vo(n) : window, e) {
            case "focusin":
              (dd(k) || k.contentEditable === "true") && (Sl = k, yi = n, Mo = null);
              break;
            case "focusout":
              Mo = yi = Sl = null;
              break;
            case "mousedown":
              bi = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              bi = !1, gd(L, t, g);
              break;
            case "selectionchange":
              if (ig) break;
            case "keydown":
            case "keyup":
              gd(L, t, g);
          }
          var D;
          if (nr)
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
            xl ? Wc(e, t) && (B = "onCompositionEnd") : e === "keydown" && t.keyCode === 229 && (B = "onCompositionStart");
          B && (Vc && t.locale !== "ko" && (xl || B !== "onCompositionStart" ? B === "onCompositionEnd" && xl && (D = Xc()) : (pt = g, ir = "value" in pt ? pt.value : pt.textContent, xl = !0)), k = ks(n, B), 0 < k.length && (B = new fd(
            B,
            e,
            null,
            t,
            g
          ), L.push({ event: B, listeners: k }), D ? B.data = D : (D = Yc(t), D !== null && (B.data = D)))), (D = J0 ? $0(e, t) : eg(e, t)) && (B = ks(n, "onBeforeInput"), 0 < B.length && (k = new fd(
            "onBeforeInput",
            "beforeinput",
            null,
            t,
            g
          ), L.push({
            event: k,
            listeners: B
          }), k.data = D)), Vg(
            L,
            e,
            n,
            t,
            g
          );
        }
        _m(L, a);
      });
    }
    function jo(e, a, t) {
      return {
        instance: e,
        listener: a,
        currentTarget: t
      };
    }
    function ks(e, a) {
      for (var t = a + "Capture", l = []; e !== null; ) {
        var o = e, u = o.stateNode;
        if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || u === null || (o = Po(e, t), o != null && l.unshift(
          jo(e, o, u)
        ), o = Po(e, a), o != null && l.push(
          jo(e, o, u)
        )), e.tag === 3) return l;
        e = e.return;
      }
      return [];
    }
    function Yg(e) {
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
        f !== 5 && f !== 26 && f !== 27 || n === null || (i = n, o ? (n = Po(t, u), n != null && s.unshift(
          jo(t, n, i)
        )) : o || (n = Po(t, u), n != null && s.push(
          jo(t, n, i)
        ))), t = t.return;
      }
      s.length !== 0 && e.push({ event: a, listeners: s });
    }
    var Kg = /\r\n?/g, jg = /\u0000|\uFFFD/g;
    function ac(e) {
      return (typeof e == "string" ? e : "" + e).replace(Kg, `
`).replace(jg, "");
    }
    function Vm(e, a) {
      return a = ac(a), ac(e) === a;
    }
    function J(e, a, t, l, o, u) {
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
          Gc(e, l, u);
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
            typeof u == "function" && (t === "formAction" ? (a !== "input" && J(e, a, "name", o.name, o, null), J(
              e,
              a,
              "formEncType",
              o.formEncType,
              o,
              null
            ), J(
              e,
              a,
              "formMethod",
              o.formMethod,
              o,
              null
            ), J(
              e,
              a,
              "formTarget",
              o.formTarget,
              o,
              null
            )) : (J(e, a, "encType", o.encType, o, null), J(e, a, "method", o.method, o, null), J(e, a, "target", o.target, o, null)));
          if (l == null || typeof l == "symbol" || typeof l == "boolean") {
            e.removeAttribute(t);
            break;
          }
          l = Xu("" + l), e.setAttribute(t, l);
          break;
        case "onClick":
          l != null && (e.onclick = Wa);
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
          P("beforetoggle", e), P("toggle", e), _u(e, "popover", l);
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
          (!(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (t = I0.get(t) || t, _u(e, t, l));
      }
    }
    function Xi(e, a, t, l, o, u) {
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
          typeof l == "string" ? Ul(e, l) : (typeof l == "number" || typeof l == "bigint") && Ul(e, "" + l);
          break;
        case "onScroll":
          l != null && P("scroll", e);
          break;
        case "onScrollEnd":
          l != null && P("scrollend", e);
          break;
        case "onClick":
          l != null && (e.onclick = Wa);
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
          if (!qc.hasOwnProperty(t))
            e: {
              if (t[0] === "o" && t[1] === "n" && (o = t.endsWith("Capture"), a = t.slice(2, o ? t.length - 7 : void 0), u = e[Ze] || null, u = u != null ? u[t] : null, typeof u == "function" && e.removeEventListener(a, u, o), typeof l == "function")) {
                typeof u != "function" && u !== null && (t in e ? e[t] = null : e.hasAttribute(t) && e.removeAttribute(t)), e.addEventListener(a, l, o);
                break e;
              }
              t in e ? e[t] = l : l === !0 ? e.setAttribute(t, "") : _u(e, t, l);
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
                    throw Error(I(137, a));
                  default:
                    J(e, a, u, s, t, null);
                }
            }
          o && J(e, a, "srcSet", t.srcSet, t, null), l && J(e, a, "src", t.src, t, null);
          return;
        case "input":
          P("invalid", e);
          var f = u = s = o = null, i = null, n = null;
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
                    n = g;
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
                      throw Error(I(137, a));
                    break;
                  default:
                    J(e, a, l, g, t, null);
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
                  J(e, a, o, f, t, null);
              }
          a = u, t = s, e.multiple = !!l, a != null ? Dl(e, !!l, a, !1) : t != null && Dl(e, !!l, t, !0);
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
                  if (f != null) throw Error(I(91));
                  break;
                default:
                  J(e, a, s, f, t, null);
              }
          Fc(e, l, o, u);
          return;
        case "option":
          for (i in t)
            t.hasOwnProperty(i) && (l = t[i], l != null) && (i === "selected" ? e.selected = l && typeof l != "function" && typeof l != "symbol" : J(e, a, i, l, t, null));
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
          for (l = 0; l < Ko.length; l++)
            P(Ko[l], e);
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
          for (n in t)
            if (t.hasOwnProperty(n) && (l = t[n], l != null))
              switch (n) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(I(137, a));
                default:
                  J(e, a, n, l, t, null);
              }
          return;
        default:
          if (sr(a)) {
            for (g in t)
              t.hasOwnProperty(g) && (l = t[g], l !== void 0 && Xi(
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
        t.hasOwnProperty(f) && (l = t[f], l != null && J(e, a, f, l, t, null));
    }
    function Zg(e, a, t, l) {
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
          var o = null, u = null, s = null, f = null, i = null, n = null, g = null;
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
                  l.hasOwnProperty(m) || J(e, a, m, null, l, L);
              }
          }
          for (var d in l) {
            var m = l[d];
            if (L = t[d], l.hasOwnProperty(d) && (m != null || L != null))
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
                    throw Error(I(137, a));
                  break;
                default:
                  m !== L && J(
                    e,
                    a,
                    d,
                    m,
                    l,
                    L
                  );
              }
          }
          hi(
            e,
            s,
            f,
            i,
            n,
            g,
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
                  l.hasOwnProperty(u) || J(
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
                  u !== i && J(
                    e,
                    a,
                    o,
                    u,
                    l,
                    i
                  );
              }
          a = f, t = s, l = m, d != null ? Dl(e, !!t, d, !1) : !!l != !!t && (a != null ? Dl(e, !!t, a, !0) : Dl(e, !!t, t ? [] : "", !1));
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
                  J(e, a, f, null, l, o);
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
                  o !== u && J(e, a, s, o, l, u);
              }
          Pc(e, d, m);
          return;
        case "option":
          for (var b in t)
            d = t[b], t.hasOwnProperty(b) && d != null && !l.hasOwnProperty(b) && (b === "selected" ? e.selected = !1 : J(
              e,
              a,
              b,
              null,
              l,
              d
            ));
          for (i in l)
            d = l[i], m = t[i], l.hasOwnProperty(i) && d !== m && (d != null || m != null) && (i === "selected" ? e.selected = d && typeof d != "function" && typeof d != "symbol" : J(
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
            d = t[x], t.hasOwnProperty(x) && d != null && !l.hasOwnProperty(x) && J(e, a, x, null, l, d);
          for (n in l)
            if (d = l[n], m = t[n], l.hasOwnProperty(n) && d !== m && (d != null || m != null))
              switch (n) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (d != null)
                    throw Error(I(137, a));
                  break;
                default:
                  J(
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
          if (sr(a)) {
            for (var A in t)
              d = t[A], t.hasOwnProperty(A) && d !== void 0 && !l.hasOwnProperty(A) && Xi(
                e,
                a,
                A,
                void 0,
                l,
                d
              );
            for (g in l)
              d = l[g], m = t[g], !l.hasOwnProperty(g) || d === m || d === void 0 && m === void 0 || Xi(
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
        d = t[p], t.hasOwnProperty(p) && d != null && !l.hasOwnProperty(p) && J(e, a, p, null, l, d);
      for (L in l)
        d = l[L], m = t[L], !l.hasOwnProperty(L) || d === m || d == null && m == null || J(e, a, L, d, l, m);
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
    function Qg() {
      if (typeof performance.getEntriesByType == "function") {
        for (var e = 0, a = 0, t = performance.getEntriesByType("resource"), l = 0; l < t.length; l++) {
          var o = t[l], u = o.transferSize, s = o.initiatorType, f = o.duration;
          if (u && f && tc(s)) {
            for (s = 0, f = o.responseEnd, l += 1; l < t.length; l++) {
              var i = t[l], n = i.startTime;
              if (n > f) break;
              var g = i.transferSize, L = i.initiatorType;
              g && tc(L) && (i = i.responseEnd, s += g * (i < f ? 1 : (f - n) / (i - n)));
            }
            if (--l, a += 8 * (u + s) / (o.duration / 1e3), e++, 10 < e) break;
          }
        }
        if (0 < e) return a / e / 1e6;
      }
      return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
    }
    var Vi = null, Wi = null;
    function As(e) {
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
    function Yi(e, a) {
      return e === "textarea" || e === "noscript" || typeof a.children == "string" || typeof a.children == "number" || typeof a.children == "bigint" || typeof a.dangerouslySetInnerHTML == "object" && a.dangerouslySetInnerHTML !== null && a.dangerouslySetInnerHTML.__html != null;
    }
    var li = null;
    function Jg() {
      var e = window.event;
      return e && e.type === "popstate" ? e === li ? !1 : (li = e, !0) : (li = null, !1);
    }
    var Ym = typeof setTimeout == "function" ? setTimeout : void 0, $g = typeof clearTimeout == "function" ? clearTimeout : void 0, oc = typeof Promise == "function" ? Promise : void 0, eL = typeof queueMicrotask == "function" ? queueMicrotask : typeof oc < "u" ? function(e) {
      return oc.resolve(null).then(e).catch(aL);
    } : Ym;
    function aL(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function Bt(e) {
      return e === "head";
    }
    function uc(e, a) {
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
            Uo(e.ownerDocument.documentElement);
          else if (t === "head") {
            t = e.ownerDocument.head, Uo(t);
            for (var u = t.firstChild; u; ) {
              var s = u.nextSibling, f = u.nodeName;
              u[lu] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && u.rel.toLowerCase() === "stylesheet" || t.removeChild(u), u = s;
            }
          } else
            t === "body" && Uo(e.ownerDocument.body);
        t = o;
      } while (t);
      Wl(a);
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
    function Ki(e) {
      var a = e.firstChild;
      for (a && a.nodeType === 10 && (a = a.nextSibling); a; ) {
        var t = a;
        switch (a = a.nextSibling, t.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            Ki(t), ur(t);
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
    function tL(e, a, t, l) {
      for (; e.nodeType === 1; ) {
        var o = t;
        if (e.nodeName.toLowerCase() !== a.toLowerCase()) {
          if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
            break;
        } else if (l) {
          if (!e[lu])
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
    function lL(e, a, t) {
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
    function ji(e) {
      return e.data === "$?" || e.data === "$~";
    }
    function Zi(e) {
      return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
    }
    function oL(e, a) {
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
    var Qi = null;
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
      switch (a = As(t), e) {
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
    function Uo(e) {
      for (var a = e.attributes; a.length; )
        e.removeAttributeNode(a[0]);
      ur(e);
    }
    var ya = /* @__PURE__ */ new Map(), rc = /* @__PURE__ */ new Set();
    function Ms(e) {
      return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
    }
    var tt = Y.d;
    Y.d = {
      f: uL,
      r: sL,
      D: fL,
      C: iL,
      L: rL,
      m: nL,
      X: cL,
      S: dL,
      M: pL
    };
    function uL() {
      var e = tt.f(), a = Vs();
      return e || a;
    }
    function sL(e) {
      var a = Kl(e);
      a !== null && a.tag === 5 && a.type === "form" ? Gp(a) : tt.r(e);
    }
    var Jl = typeof document > "u" ? null : document;
    function Zm(e, a, t) {
      var l = Jl;
      if (l && typeof a == "string" && a) {
        var o = ma(a);
        o = 'link[rel="' + e + '"][href="' + o + '"]', typeof t == "string" && (o += '[crossorigin="' + t + '"]'), rc.has(o) || (rc.add(o), e = { rel: e, crossOrigin: t, href: a }, l.querySelector(o) === null && (a = l.createElement("link"), Ee(a, "link", e), ke(a), l.head.appendChild(a)));
      }
    }
    function fL(e) {
      tt.D(e), Zm("dns-prefetch", e, null);
    }
    function iL(e, a) {
      tt.C(e, a), Zm("preconnect", e, a);
    }
    function rL(e, a, t) {
      tt.L(e, a, t);
      var l = Jl;
      if (l && e && a) {
        var o = 'link[rel="preload"][as="' + ma(a) + '"]';
        a === "image" && t && t.imageSrcSet ? (o += '[imagesrcset="' + ma(
          t.imageSrcSet
        ) + '"]', typeof t.imageSizes == "string" && (o += '[imagesizes="' + ma(
          t.imageSizes
        ) + '"]')) : o += '[href="' + ma(e) + '"]';
        var u = o;
        switch (a) {
          case "style":
            u = Vl(e);
            break;
          case "script":
            u = $l(e);
        }
        ya.has(u) || (e = se(
          {
            rel: "preload",
            href: a === "image" && t && t.imageSrcSet ? void 0 : e,
            as: a
          },
          t
        ), ya.set(u, e), l.querySelector(o) !== null || a === "style" && l.querySelector(ru(u)) || a === "script" && l.querySelector(nu(u)) || (a = l.createElement("link"), Ee(a, "link", e), ke(a), l.head.appendChild(a)));
      }
    }
    function nL(e, a) {
      tt.m(e, a);
      var t = Jl;
      if (t && e) {
        var l = a && typeof a.as == "string" ? a.as : "script", o = 'link[rel="modulepreload"][as="' + ma(l) + '"][href="' + ma(e) + '"]', u = o;
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            u = $l(e);
        }
        if (!ya.has(u) && (e = se({ rel: "modulepreload", href: e }, a), ya.set(u, e), t.querySelector(o) === null)) {
          switch (l) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (t.querySelector(nu(u)))
                return;
          }
          l = t.createElement("link"), Ee(l, "link", e), ke(l), t.head.appendChild(l);
        }
      }
    }
    function dL(e, a, t) {
      tt.S(e, a, t);
      var l = Jl;
      if (l && e) {
        var o = Tl(l).hoistableStyles, u = Vl(e);
        a = a || "default";
        var s = o.get(u);
        if (!s) {
          var f = { loading: 0, preload: null };
          if (s = l.querySelector(
            ru(u)
          ))
            f.loading = 5;
          else {
            e = se(
              { rel: "stylesheet", href: e, "data-precedence": a },
              t
            ), (t = ya.get(u)) && Xr(e, t);
            var i = s = l.createElement("link");
            ke(i), Ee(i, "link", e), i._p = new Promise(function(n, g) {
              i.onload = n, i.onerror = g;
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
    function cL(e, a) {
      tt.X(e, a);
      var t = Jl;
      if (t && e) {
        var l = Tl(t).hoistableScripts, o = $l(e), u = l.get(o);
        u || (u = t.querySelector(nu(o)), u || (e = se({ src: e, async: !0 }, a), (a = ya.get(o)) && Vr(e, a), u = t.createElement("script"), ke(u), Ee(u, "link", e), t.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, l.set(o, u));
      }
    }
    function pL(e, a) {
      tt.M(e, a);
      var t = Jl;
      if (t && e) {
        var l = Tl(t).hoistableScripts, o = $l(e), u = l.get(o);
        u || (u = t.querySelector(nu(o)), u || (e = se({ src: e, async: !0, type: "module" }, a), (a = ya.get(o)) && Vr(e, a), u = t.createElement("script"), ke(u), Ee(u, "link", e), t.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, l.set(o, u));
      }
    }
    function nc(e, a, t, l) {
      var o = (o = Lt.current) ? Ms(o) : null;
      if (!o) throw Error(I(446));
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
              ru(e)
            )) && !u._p && (s.instance = u, s.state.loading = 5), ya.has(e) || (t = {
              rel: "preload",
              as: "style",
              href: t.href,
              crossOrigin: t.crossOrigin,
              integrity: t.integrity,
              media: t.media,
              hrefLang: t.hrefLang,
              referrerPolicy: t.referrerPolicy
            }, ya.set(e, t), u || mL(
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
          return a = t.async, t = t.src, typeof t == "string" && a && typeof a != "function" && typeof a != "symbol" ? (a = $l(t), t = Tl(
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
    function Vl(e) {
      return 'href="' + ma(e) + '"';
    }
    function ru(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function Qm(e) {
      return se({}, e, {
        "data-precedence": e.precedence,
        precedence: null
      });
    }
    function mL(e, a, t, l) {
      e.querySelector('link[rel="preload"][as="style"][' + a + "]") ? l.loading = 1 : (a = e.createElement("link"), l.preload = a, a.addEventListener("load", function() {
        return l.loading |= 1;
      }), a.addEventListener("error", function() {
        return l.loading |= 2;
      }), Ee(a, "link", t), ke(a), e.head.appendChild(a));
    }
    function $l(e) {
      return '[src="' + ma(e) + '"]';
    }
    function nu(e) {
      return "script[async]" + e;
    }
    function dc(e, a, t) {
      if (a.count++, a.instance === null)
        switch (a.type) {
          case "style":
            var l = e.querySelector(
              'style[data-href~="' + ma(t.href) + '"]'
            );
            if (l)
              return a.instance = l, ke(l), l;
            var o = se({}, t, {
              "data-href": t.href,
              "data-precedence": t.precedence,
              href: null,
              precedence: null
            });
            return l = (e.ownerDocument || e).createElement(
              "style"
            ), ke(l), Ee(l, "style", o), es(l, t.precedence, e), a.instance = l;
          case "stylesheet":
            o = Vl(t.href);
            var u = e.querySelector(
              ru(o)
            );
            if (u)
              return a.state.loading |= 4, a.instance = u, ke(u), u;
            l = Qm(t), (o = ya.get(o)) && Xr(l, o), u = (e.ownerDocument || e).createElement("link"), ke(u);
            var s = u;
            return s._p = new Promise(function(f, i) {
              s.onload = f, s.onerror = i;
            }), Ee(u, "link", l), a.state.loading |= 4, es(u, t.precedence, e), a.instance = u;
          case "script":
            return u = $l(t.src), (o = e.querySelector(
              nu(u)
            )) ? (a.instance = o, ke(o), o) : (l = t, (o = ya.get(u)) && (l = se({}, t), Vr(l, o)), e = e.ownerDocument || e, o = e.createElement("script"), ke(o), Ee(o, "link", l), e.head.appendChild(o), a.instance = o);
          case "void":
            return null;
          default:
            throw Error(I(443, a.type));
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
    function Xr(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.title == null && (e.title = a.title);
    }
    function Vr(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.integrity == null && (e.integrity = a.integrity);
    }
    var as = null;
    function cc(e, a, t) {
      if (as === null) {
        var l = /* @__PURE__ */ new Map(), o = as = /* @__PURE__ */ new Map();
        o.set(t, l);
      } else
        o = as, l = o.get(t), l || (l = /* @__PURE__ */ new Map(), o.set(t, l));
      if (l.has(e)) return l;
      for (l.set(e, null), t = t.getElementsByTagName(e), o = 0; o < t.length; o++) {
        var u = t[o];
        if (!(u[lu] || u[Be] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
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
    function hL(e, a, t) {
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
    function gL(e, a, t, l) {
      if (t.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (t.state.loading & 4) === 0) {
        if (t.instance === null) {
          var o = Vl(l.href), u = a.querySelector(
            ru(o)
          );
          if (u) {
            a = u._p, a !== null && typeof a == "object" && typeof a.then == "function" && (e.count++, e = Ts.bind(e), a.then(e, e)), t.state.loading |= 4, t.instance = u, ke(u);
            return;
          }
          u = a.ownerDocument || a, l = Qm(l), (o = ya.get(o)) && Xr(l, o), u = u.createElement("link"), ke(u);
          var s = u;
          s._p = new Promise(function(f, i) {
            s.onload = f, s.onerror = i;
          }), Ee(u, "link", l), t.instance = u;
        }
        e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(t, a), (a = t.state.preload) && (t.state.loading & 3) === 0 && (e.count++, t = Ts.bind(e), a.addEventListener("load", t), a.addEventListener("error", t));
      }
    }
    var oi = 0;
    function LL(e, a) {
      return e.stylesheets && e.count === 0 && ts(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(t) {
        var l = setTimeout(function() {
          if (e.stylesheets && ts(e, e.stylesheets), e.unsuspend) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        }, 6e4 + a);
        0 < e.imgBytes && oi === 0 && (oi = 62500 * Qg());
        var o = setTimeout(
          function() {
            if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ts(e, e.stylesheets), e.unsuspend)) {
              var u = e.unsuspend;
              e.unsuspend = null, u();
            }
          },
          (e.imgBytes > oi ? 50 : 800) + a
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
      e.stylesheets = null, e.unsuspend !== null && (e.count++, Ds = /* @__PURE__ */ new Map(), a.forEach(wL, e), Ds = null, Ts.call(e));
    }
    function wL(e, a) {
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
    var Zo = {
      $$typeof: Va,
      Provider: null,
      Consumer: null,
      _currentValue: Gt,
      _currentValue2: Gt,
      _threadCount: 0
    };
    function yL(e, a, t, l, o, u, s, f, i) {
      this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Df(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Df(0), this.hiddenUpdates = Df(null), this.identifierPrefix = l, this.onUncaughtError = o, this.onCaughtError = u, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = i, this.incompleteTransitions = /* @__PURE__ */ new Map();
    }
    function $m(e, a, t, l, o, u, s, f, i, n, g, L) {
      return e = new yL(
        e,
        a,
        t,
        s,
        i,
        n,
        g,
        L,
        f
      ), a = 1, u === !0 && (a |= 24), u = ea(3, null, null, a), e.current = u, u.stateNode = e, a = Lr(), a.refCount++, e.pooledCache = a, a.refCount++, u.memoizedState = {
        element: l,
        isDehydrated: t,
        cache: a
      }, br(u), e;
    }
    function eh(e) {
      return e ? (e = Il, e) : Il;
    }
    function ah(e, a, t, l, o, u) {
      o = eh(o), l.context === null ? l.context = o : l.pendingContext = o, l = yt(a), l.payload = { element: t }, u = u === void 0 ? null : u, u !== null && (l.callback = u), t = bt(e, l, a), t !== null && (je(t, e, a), Do(t, e, a));
    }
    function mc(e, a) {
      if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var t = e.retryLane;
        e.retryLane = t !== 0 && t < a ? t : a;
      }
    }
    function Wr(e, a) {
      mc(e, a), (e = e.alternate) && mc(e, a);
    }
    function th(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = al(e, 67108864);
        a !== null && je(a, e, 67108864), Wr(e, 67108864);
      }
    }
    function hc(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = ua();
        a = lr(a);
        var t = al(e, a);
        t !== null && je(t, e, a), Wr(e, a);
      }
    }
    var Bs = !0;
    function bL(e, a, t, l) {
      var o = E.T;
      E.T = null;
      var u = Y.p;
      try {
        Y.p = 2, Yr(e, a, t, l);
      } finally {
        Y.p = u, E.T = o;
      }
    }
    function xL(e, a, t, l) {
      var o = E.T;
      E.T = null;
      var u = Y.p;
      try {
        Y.p = 8, Yr(e, a, t, l);
      } finally {
        Y.p = u, E.T = o;
      }
    }
    function Yr(e, a, t, l) {
      if (Bs) {
        var o = Ji(l);
        if (o === null)
          ti(
            e,
            a,
            l,
            Rs,
            t
          ), gc(e, l);
        else if (vL(
          o,
          e,
          a,
          t,
          l
        ))
          l.stopPropagation();
        else if (gc(e, l), a & 4 && -1 < SL.indexOf(e)) {
          for (; o !== null; ) {
            var u = Kl(o);
            if (u !== null)
              switch (u.tag) {
                case 3:
                  if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                    var s = Nt(u.pendingLanes);
                    if (s !== 0) {
                      var f = u;
                      for (f.pendingLanes |= 2, f.entangledLanes |= 2; s; ) {
                        var i = 1 << 31 - oa(s);
                        f.entanglements[1] |= i, s &= ~i;
                      }
                      Ea(u), (W & 6) === 0 && (xs = ta() + 500, iu(0, !1));
                    }
                  }
                  break;
                case 31:
                case 13:
                  f = al(u, 2), f !== null && je(f, u, 2), Vs(), Wr(u, 2);
              }
            if (u = Ji(l), u === null && ti(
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
          ti(
            e,
            a,
            l,
            null,
            t
          );
      }
    }
    function Ji(e) {
      return e = fr(e), Kr(e);
    }
    var Rs = null;
    function Kr(e) {
      if (Rs = null, e = yl(e), e !== null) {
        var a = $o(e);
        if (a === null) e = null;
        else {
          var t = a.tag;
          if (t === 13) {
            if (e = Sc(a), e !== null) return e;
            e = null;
          } else if (t === 31) {
            if (e = vc(a), e !== null) return e;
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
          switch (r0()) {
            case Ac:
              return 2;
            case Mc:
              return 8;
            case fs:
            case n0:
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
    var $i = !1, vt = null, Ct = null, It = null, Qo = /* @__PURE__ */ new Map(), Jo = /* @__PURE__ */ new Map(), dt = [], SL = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
      " "
    );
    function gc(e, a) {
      switch (e) {
        case "focusin":
        case "focusout":
          vt = null;
          break;
        case "dragenter":
        case "dragleave":
          Ct = null;
          break;
        case "mouseover":
        case "mouseout":
          It = null;
          break;
        case "pointerover":
        case "pointerout":
          Qo.delete(a.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Jo.delete(a.pointerId);
      }
    }
    function yo(e, a, t, l, o, u) {
      return e === null || e.nativeEvent !== u ? (e = {
        blockedOn: a,
        domEventName: t,
        eventSystemFlags: l,
        nativeEvent: u,
        targetContainers: [o]
      }, a !== null && (a = Kl(a), a !== null && th(a)), e) : (e.eventSystemFlags |= l, a = e.targetContainers, o !== null && a.indexOf(o) === -1 && a.push(o), e);
    }
    function vL(e, a, t, l, o) {
      switch (a) {
        case "focusin":
          return vt = yo(
            vt,
            e,
            a,
            t,
            l,
            o
          ), !0;
        case "dragenter":
          return Ct = yo(
            Ct,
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
          return Qo.set(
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
        case "gotpointercapture":
          return u = o.pointerId, Jo.set(
            u,
            yo(
              Jo.get(u) || null,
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
      var a = yl(e.target);
      if (a !== null) {
        var t = $o(a);
        if (t !== null) {
          if (a = t.tag, a === 13) {
            if (a = Sc(t), a !== null) {
              e.blockedOn = a, $n(e.priority, function() {
                hc(t);
              });
              return;
            }
          } else if (a === 31) {
            if (a = vc(t), a !== null) {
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
    function ls(e) {
      if (e.blockedOn !== null) return !1;
      for (var a = e.targetContainers; 0 < a.length; ) {
        var t = Ji(e.nativeEvent);
        if (t === null) {
          t = e.nativeEvent;
          var l = new t.constructor(
            t.type,
            t
          );
          Li = l, t.target.dispatchEvent(l), Li = null;
        } else
          return a = Kl(t), a !== null && th(a), e.blockedOn = t, !1;
        a.shift();
      }
      return !0;
    }
    function Lc(e, a, t) {
      ls(e) && t.delete(a);
    }
    function CL() {
      $i = !1, vt !== null && ls(vt) && (vt = null), Ct !== null && ls(Ct) && (Ct = null), It !== null && ls(It) && (It = null), Qo.forEach(Lc), Jo.forEach(Lc);
    }
    function Fu(e, a) {
      e.blockedOn === a && (e.blockedOn = null, $i || ($i = !0, ve.unstable_scheduleCallback(
        ve.unstable_NormalPriority,
        CL
      )));
    }
    var Gu = null;
    function wc(e) {
      Gu !== e && (Gu = e, ve.unstable_scheduleCallback(
        ve.unstable_NormalPriority,
        function() {
          Gu === e && (Gu = null);
          for (var a = 0; a < e.length; a += 3) {
            var t = e[a], l = e[a + 1], o = e[a + 2];
            if (typeof l != "function") {
              if (Kr(l || t) === null)
                continue;
              break;
            }
            var u = Kl(t);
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
    function Wl(e) {
      function a(i) {
        return Fu(i, e);
      }
      vt !== null && Fu(vt, e), Ct !== null && Fu(Ct, e), It !== null && Fu(It, e), Qo.forEach(a), Jo.forEach(a);
      for (var t = 0; t < dt.length; t++) {
        var l = dt[t];
        l.blockedOn === e && (l.blockedOn = null);
      }
      for (; 0 < dt.length && (t = dt[0], t.blockedOn === null); )
        oh(t), t.blockedOn === null && dt.shift();
      if (t = (e.ownerDocument || e).$$reactFormReplay, t != null)
        for (l = 0; l < t.length; l += 3) {
          var o = t[l], u = t[l + 1], s = o[Ze] || null;
          if (typeof u == "function")
            s || wc(t);
          else if (s) {
            var f = null;
            if (u && u.hasAttribute("formAction")) {
              if (o = u, s = u[Ze] || null)
                f = s.formAction;
              else if (Kr(o) !== null) continue;
            } else f = s.action;
            typeof f == "function" ? t[l + 1] = f : (t.splice(l, 3), l -= 3), wc(t);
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
    function jr(e) {
      this._internalRoot = e;
    }
    Ks.prototype.render = jr.prototype.render = function(e) {
      var a = this._internalRoot;
      if (a === null) throw Error(I(409));
      var t = a.current, l = ua();
      ah(t, l, e, a, null, null);
    };
    Ks.prototype.unmount = jr.prototype.unmount = function() {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var a = e.containerInfo;
        ah(e.current, 2, null, e, null, null), Vs(), a[Yl] = null;
      }
    };
    function Ks(e) {
      this._internalRoot = e;
    }
    Ks.prototype.unstable_scheduleHydration = function(e) {
      if (e) {
        var a = Ec();
        e = { blockedOn: null, target: e, priority: a };
        for (var t = 0; t < dt.length && a !== 0 && a < dt[t].priority; t++) ;
        dt.splice(t, 0, e), t === 0 && oh(e);
      }
    };
    var yc = bc.version;
    if (yc !== "19.2.8")
      throw Error(
        I(
          527,
          yc,
          "19.2.8"
        )
      );
    Y.findDOMNode = function(e) {
      var a = e._reactInternals;
      if (a === void 0)
        throw typeof e.render == "function" ? Error(I(188)) : (e = Object.keys(e).join(","), Error(I(268, e)));
      return e = t0(a), e = e !== null ? Cc(e) : null, e = e === null ? null : e.stateNode, e;
    };
    var IL = {
      bundleType: 0,
      version: "19.2.8",
      rendererPackageName: "react-dom",
      currentDispatcherRef: E,
      reconcilerVersion: "19.2.8"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (bo = __REACT_DEVTOOLS_GLOBAL_HOOK__, !bo.isDisabled && bo.supportsFiber))
      try {
        eu = bo.inject(
          IL
        ), la = bo;
      } catch {
      }
    var bo;
    js.createRoot = function(e, a) {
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
      ), e[Yl] = a.current, _r(e), new jr(a);
    };
    js.hydrateRoot = function(e, a, t) {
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
      ), a.context = eh(null), t = a.current, l = ua(), l = lr(l), o = yt(l), o.callback = null, bt(t, o, l), t = l, a.current.lanes = t, tu(a, t), Ea(a), e[Yl] = a.current, _r(e), new Ks(a);
    };
    js.version = "19.2.8";
  });

  // node_modules/react-dom/client.js
  var rh = Aa((ww, ih) => {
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
  var Lh = Aa(($s) => {
    "use strict";
    var RL = /* @__PURE__ */ Symbol.for("react.transitional.element"), OL = /* @__PURE__ */ Symbol.for("react.fragment");
    function gh(e, a, t) {
      var l = null;
      if (t !== void 0 && (l = "" + t), a.key !== void 0 && (l = "" + a.key), "key" in a) {
        t = {};
        for (var o in a)
          o !== "key" && (t[o] = a[o]);
      } else t = a;
      return a = t.ref, {
        $$typeof: RL,
        type: e,
        key: l,
        ref: a !== void 0 ? a : null,
        props: t
      };
    }
    $s.Fragment = OL;
    $s.jsx = gh;
    $s.jsxs = gh;
  });

  // node_modules/react/jsx-runtime.js
  var yh = Aa((Bw, wh) => {
    "use strict";
    wh.exports = Lh();
  });

  // shopify/runtime/client.tsx
  var Ht = ne(fe()), A1 = ne(rh());

  // src/components/storefront/Storefront.tsx
  var ze = ne(fe());

  // shopify/runtime/router.tsx
  var cu = ne(fe());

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
          hex: "#fbe7e9",
          sku: "W04-PINK",
          shopifyId: "68625348493634",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/Pink_front.png?v=1796260087",
          backImage: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/Pink_back.png?v=1796260087"
        },
        {
          name: "Black",
          hex: "#181818",
          sku: "W04-BLACK",
          shopifyId: "68688445866306",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/Black__front.png?v=1796260087",
          backImage: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/Black_back.png?v=1796260087"
        },
        {
          name: "Gray",
          hex: "#b6b5b0",
          sku: "W04-GRAY",
          shopifyId: "68688446030146",
          image: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/Gray_front.png?v=1796260087",
          backImage: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/Gray_back.png?v=1796260087"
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
    "M05-FLOWER-GRAY": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-flower-gray.webp?v=1796250784",
    "M05-LIGHT-GRAY": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-light-gray.webp?v=1796250784",
    "W01-ROYAL-BLUE": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-royal-blue.webp?v=1796001112",
    "W01-COFFEE-BROWN": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-coffee-brown.webp?v=1796001112",
    "W01-WINE-RED": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-wine-red.webp?v=1796001112",
    "W02-BLACK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-black.webp?v=1796001112",
    "W03-BLACK": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-black.webp?v=1796001112",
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
  var ph = [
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
  var He = (e) => `/storefront/shoot/${e}.webp`, Zr = {
    "M02-BLACK": [
      { src: He("m02-black-front-retouched"), label: "On model \xB7 front", status: "retouched", view: "front" },
      { src: He("m02-black-outfit-retouched"), label: "On model \xB7 outfit", status: "retouched", view: "outfit" }
    ],
    "U01-BLACK": [
      { src: He("boxy-black-wo1-front"), label: "On model \xB7 front", status: "photo", view: "front" },
      { src: He("boxy-black-wo1-back"), label: "On model \xB7 back", status: "photo", view: "back" },
      { src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-front.webp?v=1796001112", label: "On her \xB7 front", status: "generated", view: "outfit" },
      { src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-back.webp?v=1796001112", label: "On her \xB7 back", status: "generated", view: "outfit" }
    ],
    "U02-BLACK": [
      { src: He("boxy-black-wordmark-front"), label: "On model \xB7 front", status: "photo", view: "front" },
      { src: He("boxy-black-wordmark-back"), label: "On model \xB7 back", status: "photo", view: "back" }
    ],
    "M01-BLACK": [
      { src: He("m01-black-front"), label: "On model \xB7 front", status: "photo" },
      { src: He("m01-black-back"), label: "On model \xB7 back", status: "photo", view: "back" },
      { src: He("m01-black-detail"), label: "Logo detail", status: "photo" },
      { src: He("m01-black-action"), label: "In motion", status: "photo", view: "outfit" }
    ],
    "M01-NAVY-BLUE": [
      { src: He("m01-navy-blue-front"), label: "On model \xB7 front", status: "photo" },
      { src: He("m01-navy-blue-back"), label: "On model \xB7 back", status: "photo", view: "back" },
      { src: He("m01-navy-blue-full-body"), label: "Full outfit", status: "photo", view: "outfit" }
    ],
    "M01-WHITE": [
      { src: He("m01-white-front-colour-preview"), label: "On model \xB7 front", status: "preview" }
    ],
    "M01-LIGHT-GRAY": [
      { src: He("m01-light-gray-front-colour-preview"), label: "On model \xB7 front", status: "preview" }
    ],
    "M03-BLACK": [
      { src: He("m03-black-front"), label: "On model \xB7 front", status: "photo", view: "front" },
      { src: He("m03-black-back-outfit"), label: "On model \xB7 back", status: "photo", view: "back" }
    ]
  };
  for (let { sku: e, front: a, back: t } of ph)
    Zr[e] = [
      { src: a, label: "On model \xB7 front", status: "generated", view: "front" },
      { src: t, label: "On model \xB7 back", status: "generated", view: "back" }
    ];

  // src/components/storefront/catalog.ts
  var du = ["men", "women", "unisex"], mh = {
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
  }, ML = /* @__PURE__ */ new Set(["Shorts", "Sweatpants", "Leggings"]), TL = (e) => ML.has(e) ? "Bottoms" : "Tops", DL = {
    m02: { mark: "WON OF ONE wordmark", detail: "Full WON OF ONE wordmark on the front hem" },
    m03: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    w03: { mark: "WON OF ONE wordmark", detail: "WON OF ONE wordmark treatment" },
    w04: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    u01: { mark: "WO1 chest logo", detail: "WO1 chest logo" },
    u02: { mark: "WON OF ONE wordmark", detail: "WON OF ONE chest wordmark" }
  }, pe = nh.map((e) => ({
    styleId: e.id,
    id: e.slug,
    ...dh[e.id],
    kind: mh[e.id],
    category: TL(mh[e.id]),
    audience: e.group,
    price: e.priceMinor,
    treatment: DL[e.id],
    variants: e.colours.map((a) => {
      let t = "backImage" in a ? a.backImage : void 0, l = t ? "photo" : a.image.includes("colour-preview") ? "preview" : "placeholder", o = Zr[a.sku], u = ch[a.sku], s = e.id === "m01" ? `/storefront/shoot/m01-${a.name.toLowerCase().replaceAll(" ", "-")}-product-` : void 0, f = [
        ...o ?? [],
        ...u ? [{ src: u, label: "Product \xB7 front", status: "mockup", view: "front" }] : !o || l !== "placeholder" ? [{ src: s ? `${s}front.webp` : a.image, label: o ? "Product \xB7 front" : t ? "Front" : "Product", status: l }] : [],
        ...t ? [{ src: s ? `${s}back.webp` : t, label: o || u ? "Product \xB7 back" : "Back", status: u ? "mockup" : l }] : []
      ];
      return { ...a, image: f[0].src, backImage: o?.find((i) => i.view === "back")?.src ?? t, photos: f, mediaStatus: f[0].status };
    })
  }));
  function Jr(e) {
    return "backImage" in e && typeof e.backImage == "string" ? e.backImage : void 0;
  }
  function Zs(e) {
    return du.some((a) => a === e);
  }
  function BL(e, a) {
    return Zs(a) && (e.audience === "Unisex" || e.audience.toLowerCase() === a);
  }
  var hh = () => !0;
  function Qs(e, a = hh) {
    return pe.filter((t) => BL(t, e) && a(t));
  }
  function Js(e, a = hh) {
    return [...new Set(Qs(e, a).map((t) => t.category))];
  }
  var eo = (e) => new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    currencyDisplay: "code"
  }).format(e / 100), Qr = { "/storefront/court.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-court.jpg?v=1796001113", "/storefront/hanger-rotations/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-side.webp?v=1796001112", "/storefront/hero/studio-intro-end.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112", "/storefront/hero/studio-intro-start.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", "/storefront/instagram/DcCNBKaylHX.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DcCNBKaylHX.jpg?v=1796001112", "/storefront/instagram/Dd1zvRQKQM9.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd1zvRQKQM9.jpg?v=1796001112", "/storefront/instagram/Dd624wVix7l.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd624wVix7l.jpg?v=1796001112", "/storefront/instagram/DdmOLtmI7Hz.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DdmOLtmI7Hz.jpg?v=1796001112", "/storefront/instagram/Ddr0TtNyjuC.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddr0TtNyjuC.jpg?v=1796001112", "/storefront/instagram/Ddz5Hofifcu.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddz5Hofifcu.jpg?v=1796001112", "/storefront/logo.png": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-logo.png?v=1796001112", "/storefront/products/m03-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-blue.webp?v=1796001112", "/storefront/products/m03-light-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-light-gray.webp?v=1796001112", "/storefront/products/m04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-black.webp?v=1796001112", "/storefront/products/m04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-white.webp?v=1796001112", "/storefront/products/m05-light-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-light-gray.webp?v=1796250784", "/storefront/products/m05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-black.webp?v=1796001112", "/storefront/products/m05-flower-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-flower-gray.webp?v=1796250784", "/storefront/products/u01-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-charcoal.webp?v=1796001112", "/storefront/products/u01-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-dark-blue.webp?v=1796001112", "/storefront/products/u01-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-white.webp?v=1796001112", "/storefront/products/u02-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-charcoal.webp?v=1796001112", "/storefront/products/u02-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-dark-blue.webp?v=1796001112", "/storefront/products/u02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-white.webp?v=1796001112", "/storefront/products/w01-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-coffee-brown.webp?v=1796001112", "/storefront/products/w01-royal-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-royal-blue.webp?v=1796001112", "/storefront/products/w01-wine-red.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-wine-red.webp?v=1796001112", "/storefront/products/w02-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-black.webp?v=1796001112", "/storefront/products/w02-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-coffee-brown.webp?v=1796001112", "/storefront/products/w02-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-navy-blue.webp?v=1796001112", "/storefront/products/w02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-white.webp?v=1796001112", "/storefront/products/w03-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-black.webp?v=1796001112", "/storefront/products/w03-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-brown.webp?v=1796001112", "/storefront/products/w03-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-purple.webp?v=1796001112", "/storefront/products/w03-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-navy-blue.webp?v=1796001112", "/storefront/products/w03-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-pink.webp?v=1796001112", "/storefront/products/w03-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-white.webp?v=1796001112", "/storefront/products/w04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-black.webp?v=1796001112", "/storefront/products/w04-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-brown.webp?v=1796001112", "/storefront/products/w04-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-purple.webp?v=1796001112", "/storefront/products/w04-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-navy-blue.webp?v=1796001112", "/storefront/products/w04-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-pink.webp?v=1796001112", "/storefront/products/w04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-white.webp?v=1796001113", "/storefront/products/w05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-black.webp?v=1796001112", "/storefront/products/w05-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-brown.webp?v=1796001112", "/storefront/products/w05-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-heather-gray.webp?v=1796001112", "/storefront/products/w05-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-pink.webp?v=1796001112", "/storefront/products/w06-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-black.webp?v=1796001112", "/storefront/products/w06-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-brown.webp?v=1796001112", "/storefront/products/w06-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-heather-gray.webp?v=1796001112", "/storefront/products/w06-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-pink.webp?v=1796001112", "/storefront/products/w07-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-black-back-3d.webp?v=1796248945", "/storefront/products/w07-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-black-front-3d.webp?v=1796248945", "/storefront/products/w07-caramel-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-caramel-back-3d.webp?v=1796248945", "/storefront/products/w07-caramel-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-caramel-front-3d.webp?v=1796248945", "/storefront/products/w07-dark-gray-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-dark-gray-back-3d.webp?v=1796248945", "/storefront/products/w07-dark-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-dark-gray-front-3d.webp?v=1796248945", "/storefront/products/w07-khaki-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-khaki-back-3d.webp?v=1796248945", "/storefront/products/w07-khaki-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-khaki-front-3d.webp?v=1796248945", "/storefront/products/w07-light-purple-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-light-purple-back-3d.webp?v=1796248945", "/storefront/products/w07-light-purple-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-light-purple-front-3d.webp?v=1796248945", "/storefront/products/w07-pink-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-pink-back-3d.webp?v=1796248945", "/storefront/products/w07-pink-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-pink-front-3d.webp?v=1796248945", "/storefront/products/w08-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-black-back-3d.webp?v=1796248945", "/storefront/products/w08-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-black-front-3d.webp?v=1796248945", "/storefront/products/w08-gray-apricot-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-gray-apricot-back-3d.webp?v=1796248945", "/storefront/products/w08-gray-apricot-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-gray-apricot-front-3d.webp?v=1796248945", "/storefront/products/w08-pink-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-pink-back-3d.webp?v=1796248945", "/storefront/products/w08-pink-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-pink-front-3d.webp?v=1796248945", "/storefront/shoot/boxy-black-wo1-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-boxy-black-wo1-back-studio-v2.webp?v=1796020925", "/storefront/shoot/boxy-black-wo1-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wo1-front.webp?v=1796001112", "/storefront/shoot/boxy-black-wordmark-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-boxy-black-wordmark-back-studio-v2.webp?v=1796020931", "/storefront/shoot/boxy-black-wordmark-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wordmark-front.webp?v=1796001112", "/storefront/shoot/m01-black-action.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-m01-black-action-studio-v2.webp?v=1796020914", "/storefront/shoot/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-back.webp?v=1796001112", "/storefront/shoot/m01-black-detail.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-detail.webp?v=1796001112", "/storefront/shoot/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-front.webp?v=1796001112", "/storefront/shoot/m01-black-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-back.webp?v=1796001112", "/storefront/shoot/m01-black-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-front.webp?v=1796001112", "/storefront/shoot/m01-light-gray-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-back.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-full-body.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-navy-full-body-studio-v2.webp?v=1796020899", "/storefront/shoot/m01-navy-blue-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-front.webp?v=1796001112", "/storefront/shoot/m01-white-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-white-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-back.webp?v=1796001112", "/storefront/shoot/m01-white-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-front.webp?v=1796001112", "/storefront/shoot/m02-black-front-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-front-retouched.webp?v=1796001112", "/storefront/shoot/m02-black-outfit-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-outfit-retouched.webp?v=1796001112", "/storefront/shoot/m03-black-back-outfit.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-m03-black-back-outfit-studio-v2.webp?v=1796020920", "/storefront/shoot/m03-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m03-black-front.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-back.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-front.webp?v=1796001112", "/storefront/womens/w01-royal-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-back.webp?v=1796001112", "/storefront/womens/w01-royal-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-front.webp?v=1796001112", "/storefront/womens/w04-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-back.webp?v=1796001112", "/storefront/womens/w04-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-front.webp?v=1796001112", "/storefront/womens/w06-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-back.webp?v=1796001112", "/storefront/womens/w06-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-front.webp?v=1796001112", "/storefront/womens/w07-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-black-back.webp?v=1796248945", "/storefront/womens/w07-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-black-front.webp?v=1796248945", "/storefront/womens/w07-caramel-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-caramel-back.webp?v=1796248945", "/storefront/womens/w07-caramel-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-caramel-front.webp?v=1796248945", "/storefront/womens/w07-dark-gray-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-dark-gray-back.webp?v=1796248945", "/storefront/womens/w07-dark-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-dark-gray-front.webp?v=1796248945", "/storefront/womens/w07-khaki-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-khaki-back.webp?v=1796248945", "/storefront/womens/w07-khaki-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-khaki-front.webp?v=1796248945", "/storefront/womens/w07-light-purple-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-light-purple-back.webp?v=1796248945", "/storefront/womens/w07-light-purple-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-light-purple-front.webp?v=1796248945", "/storefront/womens/w07-pink-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-pink-back.webp?v=1796248945", "/storefront/womens/w07-pink-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w07-pink-front.webp?v=1796248945", "/storefront/womens/w08-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-black-back.webp?v=1796248945", "/storefront/womens/w08-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-black-front.webp?v=1796248945", "/storefront/womens/w08-gray-apricot-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-gray-apricot-back.webp?v=1796248945", "/storefront/womens/w08-gray-apricot-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-gray-apricot-front.webp?v=1796248945", "/storefront/womens/w08-pink-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-pink-back.webp?v=1796248945", "/storefront/womens/w08-pink-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w08-pink-front.webp?v=1796248945", "/storefront/hanger-rotations/m01-black.mp4": "https://cdn.shopify.com/videos/c/vp/722b63f4d406424399a7c09ab56c403c/722b63f4d406424399a7c09ab56c403c.SD-480p-0.9Mbps-103236560.mp4", "/storefront/hanger-rotations/m01-light-gray.mp4": "https://cdn.shopify.com/videos/c/vp/5f87699f9bd74b178baeaf0482e11839/5f87699f9bd74b178baeaf0482e11839.SD-480p-0.9Mbps-103236561.mp4", "/storefront/hanger-rotations/m01-navy-blue.mp4": "https://cdn.shopify.com/videos/c/vp/47509e8995f34232a34ea08cf6e53a47/47509e8995f34232a34ea08cf6e53a47.SD-480p-0.9Mbps-103236562.mp4", "/storefront/hanger-rotations/m01-white.mp4": "https://cdn.shopify.com/videos/c/vp/da528d23332c41478e8dee2953b8b36a/da528d23332c41478e8dee2953b8b36a.SD-480p-0.9Mbps-103236565.mp4", "/storefront/hero/studio-intro.mp4": "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4", "/storefront/hanger-rotations/rail/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-back.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-m01-navy-blue-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/m01-navy-blue.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue.mp4?v=1796066226", "/storefront/hanger-rotations/rail/m01-white-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-back.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-m01-white-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/m01-white.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white.mp4?v=1796066226", "/storefront/hanger-rotations/rail/m05-beige-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m05-beige-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-m05-beige-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/m05-beige.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-m05-beige.mp4?v=1796241766", "/storefront/hanger-rotations/rail/u01-charcoal-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/u01-charcoal-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-u01-charcoal-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/u01-charcoal.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-u01-charcoal.mp4?v=1796241766", "/storefront/hanger-rotations/rail/w03-pink-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w03-pink-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w03-pink-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/w03-pink.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w03-pink.mp4?v=1796241766", "/storefront/hanger-rotations/rail/w05-heather-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w05-heather-gray-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w05-heather-gray-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/w05-heather-gray.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w05-heather-gray.mp4?v=1796241766", "/storefront/hanger-rotations/rail/w06-brown-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w06-brown-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w06-brown-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/w06-brown.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w06-brown.mp4?v=1796241766", "/storefront/hanger-rotations/rail/w07-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w07-black-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w07-black-side.webp?v=1796241766", "/storefront/hanger-rotations/rail/w07-black.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-v2-w07-black.mp4?v=1796241766", "/storefront/signup/wo1-signup-rack.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-signup-rack-v2.webp?v=1796112715" };
  for (let e of pe) for (let a of e.variants) {
    a.image = Qr[a.image] || a.image, a.backImage && (a.backImage = Qr[a.backImage] || a.backImage);
    for (let t of a.photos) t.src = Qr[t.src] || t.src;
  }

  // shopify/runtime/jsx-runtime.ts
  var xe = ne(yh());

  // shopify/media-dimensions.json
  var bh = {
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
  var xh = bh;
  function Sh(e, a) {
    let t = a;
    return e === "img" && t && typeof t.src == "string" && xh[t.src] ? { ...xh[t.src], ...t } : t;
  }
  var r = (e, a, t) => (0, xe.jsx)(e, Sh(e, a), t), y = (e, a, t) => (0, xe.jsxs)(e, Sh(e, a), t);

  // shopify/runtime/router.tsx
  function $r(e) {
    if (!e.startsWith("/") || e.startsWith("//")) return e;
    let a = new URL(e, "https://wonof1.com"), t = a.pathname.split("/").filter(Boolean);
    return t[0] === "product" && t[2] ? (a.pathname = "/products/" + t[2], a.searchParams.set("department", t[1])) : ["men", "women", "unisex"].includes(t[0]) && (a.pathname = "/pages/" + t[0], t[1] && a.searchParams.set("category", decodeURIComponent(t[1]))), a.pathname + a.search + a.hash;
  }
  function en(e) {
    let a = /^\/pages\/(men|women|unisex)$/.exec(e.pathname);
    if (a) return "/" + a[1] + (e.searchParams.get("category") ? "/" + encodeURIComponent(e.searchParams.get("category")) : "");
    let t = /^\/(?:pages\/shop-|products\/)([^/]+)$/.exec(e.pathname);
    if (t) {
      let l = pe.find((s) => s.id === t[1]), o = e.searchParams.get("department"), u = l?.audience === "Unisex" && ["men", "women", "unisex"].includes(o ?? "") ? o : l?.audience.toLowerCase();
      return l ? `/product/${u}/${l.id}` : "/";
    }
    return "/";
  }
  var an = (0, cu.createContext)({ path: "/", router: { push() {
  } } });
  function vh({ path: e, router: a, children: t }) {
    return /* @__PURE__ */ r(an.Provider, { value: { path: e, router: a }, children: t });
  }
  var Ch = () => (0, cu.useContext)(an).path, tn = () => (0, cu.useContext)(an).router;
  function V({ href: e, children: a, onClick: t, prefetch: l, scroll: o, replace: u, ...s }) {
    let f = tn();
    return /* @__PURE__ */ r("a", { ...s, href: $r(e), "data-store-route": e, onClick: (i) => {
      t?.(i), !(i.defaultPrevented || i.button !== 0 || i.metaKey || i.ctrlKey || i.shiftKey || i.altKey || s.target === "_blank" || !e.startsWith("/") || e.startsWith("//")) && /^\/(?:$|#|men(?:\/|$)|women(?:\/|$)|unisex(?:\/|$)|product\/)/.test(e) && (i.preventDefault(), f.push(e, { scroll: o }));
    }, children: a });
  }

  // src/components/storefront/useProductTransitions.ts
  var un = ne(fe());

  // src/components/storefront/motion.ts
  var ao = "cubic-bezier(.22,.8,.2,1)";
  function ba() {
    return typeof window > "u" ? !1 : matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("reduced") || new URLSearchParams(location.search).get("motion") === "reduce";
  }
  var Rt = () => ba() ? "instant" : "smooth";

  // src/components/storefront/useProductTransitions.ts
  var Ce, ef = /* @__PURE__ */ new Map();
  var af = ba, Ot = 0.6, Mh = `inset(${Ot}% ${Ot}% ${Ot}% ${Ot}%)`, fn = ".product-gallery img, .gallery img";
  function Ih(e, a) {
    let t = e.split("/").filter(Boolean), l = a.split("/").filter(Boolean);
    return e !== a && ["men", "women"].includes(t[0]) && t[0] === l[0] && t.length <= 2 && l.length <= 2;
  }
  function to(e) {
    let a = e.getBoundingClientRect(), l = (getComputedStyle(e).objectFit === "cover" ? Math.max : Math.min)(a.width / e.naturalWidth, a.height / e.naturalHeight), o = e.naturalWidth * l, u = e.naturalHeight * l;
    return { x: a.x + (a.width - o) / 2, y: a.y + (a.height - u) / 2, width: o, height: u };
  }
  function ln() {
    let e = Array.from(document.querySelectorAll(fn)), a = e[0] || null, t = 0;
    for (let l of e) {
      if (!l.naturalWidth) continue;
      let o = to(l), u = Math.max(0, Math.min(innerHeight, o.y + o.height) - Math.max(0, o.y)) * Math.max(0, Math.min(innerWidth, o.x + o.width) - Math.max(0, o.x));
      u > t && (t = u, a = l);
    }
    return a;
  }
  function sn(e) {
    if (e.hasAttribute("data-rail-product")) {
      let l = e.closest(".clothing-rail"), o = l?.querySelector('.shoot-rail-item[aria-pressed="true"]');
      return o?.querySelector(".garment-rotation-poster") || o?.querySelector(".shoot-rail-face:not(.shoot-rail-back) img") || l?.querySelector('[data-rail-visible="true"] img') || null;
    }
    if (e.hasAttribute("data-quarterzip-product"))
      return e.closest(".qz-showcase")?.querySelector(".qz-worn") || null;
    let a = e.closest(".product-card")?.querySelector(".picture") || e, t = a.matches(":hover") ? a.querySelector("img.card-back") : null;
    return t?.complete && t.naturalWidth ? t : a.querySelector("img");
  }
  function on(e, a) {
    let t = e.closest(".picture, .gallery, .rail-face, .product-photo")?.getBoundingClientRect();
    if (!t) return Mh;
    let l = Math.max(Ot, Math.max(0, t.top - a.y) / a.height * 100), o = Math.max(Ot, Math.max(0, a.x + a.width - t.right) / a.width * 100), u = Math.max(Ot, Math.max(0, a.y + a.height - t.bottom) / a.height * 100), s = Math.max(Ot, Math.max(0, t.left - a.x) / a.width * 100);
    return e.closest(".rail-face") && (e.style.clipPath === "inset(0px 50% 0px 0px)" && (o = Math.max(o, 50)), e.style.clipPath === "inset(0px 0px 0px 50%)" && (s = Math.max(s, 50))), `inset(${l}% ${o}% ${u}% ${s}%)`;
  }
  var kh = null, ll;
  function HL(e, a) {
    Ce?.cancel();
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
    let s = [], f = null, i = null, n = "", g = !1, L = !1, d = () => {
      if (!g) {
        g = !0, s.forEach((b) => b.cancel()), l.remove(), o.remove(), i?.remove(), f && (f.style.visibility = n), clearTimeout(m), Ce?.cancel === d && (Ce = void 0);
        for (let b of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(b, d);
      }
    }, m = window.setTimeout(d, 2500);
    for (let b of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(b, d, { passive: !0, once: !0 });
    Ce = { href: a, cancel: d, arrive: async () => {
      if (L || g) return;
      if (L = !0, window.scrollTo({ top: 0, behavior: "instant" }), f = document.querySelector(fn), !f) {
        d();
        return;
      }
      if (n = f.style.visibility, f.style.visibility = "hidden", await f.decode().catch(() => {
      }), g || !f.naturalWidth) {
        d();
        return;
      }
      let b = to(f), x = Math.min(b.width / (t.width * 0.5), b.height / (t.height * 0.4)), A = b.x + b.width / 2 - t.width * 0.5 * x - t.x, p = b.y + b.height / 2 - t.height * 0.36 * x - t.y, c = `translate(${A}px,${p}px) scale(${x})`;
      s.push(l.animate([
        { transform: "none", clipPath: "inset(0% 0% 0% 0%)" },
        { transform: c, clipPath: "inset(16% 25% 44% 25%)" }
      ], { duration: 850, easing: "cubic-bezier(.4,0,.16,1)", fill: "forwards" })), s.push(l.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 590, duration: 140, fill: "forwards" })), i = document.createElement("img"), i.src = f.currentSrc, i.alt = "", i.dataset.productTransition = "incoming", Object.assign(i.style, { position: "fixed", left: `${b.x}px`, top: `${b.y}px`, width: `${b.width}px`, height: `${b.height}px`, objectFit: "contain", zIndex: "91", pointerEvents: "none" }), document.body.append(i), s.push(o.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 80, duration: 460, easing: "ease-in-out", fill: "forwards" }));
      let w = i.animate([{ clipPath: "inset(0 0 100% 0)", transform: "scale(.98)" }, { clipPath: "inset(0 0 0% 0)", transform: "scale(1)" }], { delay: 460, duration: 440, easing: ao, fill: "both" });
      s.push(w), w.finished.then(d, d);
    } };
  }
  function qL() {
    Ce?.cancel(), ll = void 0;
  }
  function Th(e) {
    Dh("/", e);
  }
  function Dh(e, a) {
    if (qL(), af()) {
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
    let n = !1, g = [], L = () => {
      n || (n = !0, f.remove(), g.forEach((m) => m.cancel()), clearTimeout(d), Ce?.cancel === L && (Ce = void 0), window.removeEventListener("wheel", L), window.removeEventListener("touchstart", L));
    }, d = window.setTimeout(L, 1800);
    window.addEventListener("wheel", L, { passive: !0, once: !0 }), window.addEventListener("touchstart", L, { passive: !0, once: !0 }), Ce = { href: e, cancel: L, arrive: () => {
      window.scrollTo({ top: 0, behavior: "instant" }), requestAnimationFrame(() => {
        if (n) return;
        let m = document.querySelector("#main .hero") || document.getElementById("main"), b = u === "curtain" ? 760 : u === "home" ? 700 : 540, x = ao, A = u === "home" ? [{ transform: "scale(1.09)", opacity: 0.55 }, { transform: "none", opacity: 1 }] : u === "curtain" ? [{ transform: "translateY(65px) scale(.97)" }, { transform: "none" }] : u === "rise" ? [{ transform: "translateY(80px)", opacity: 0.4 }, { transform: "none", opacity: 1 }] : [{ transform: `translateX(${s * 70}px)`, opacity: 0.5 }, { transform: "none", opacity: 1 }], p = u === "curtain" ? [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }] : u === "home" ? [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.94) translateY(30px)" }] : u === "rise" ? [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-65px)" }] : [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-s * 100}px)` }];
        m && g.push(m.animate(A, { duration: b, easing: x }));
        let c = f.animate(p, { duration: b, easing: x, fill: "forwards" });
        g.push(c), c.finished.then(L, L);
      });
    } }, a();
  }
  function Ah(e, a, t, l, o) {
    if (Ce?.cancel(), !e.naturalWidth || af()) return;
    let u = o || to(e), s = o ? Mh : on(e, u), f = document.createElement("img");
    f.src = e.currentSrc, f.alt = "", f.dataset.productTransition = l ? "return" : "image", f.setAttribute("aria-hidden", "true"), Object.assign(f.style, { position: "fixed", left: u.x + "px", top: u.y + "px", width: u.width + "px", height: u.height + "px", objectFit: "contain", clipPath: s, mixBlendMode: "multiply", zIndex: "90", pointerEvents: "none", transformOrigin: "top left", willChange: "transform,opacity,clip-path" });
    let i = document.createElement("div");
    i.dataset.productTransition = "veil", i.setAttribute("aria-hidden", "true"), Object.assign(i.style, { position: "fixed", inset: "0", background: "white", zIndex: "80", pointerEvents: "none" }), document.body.append(i, f), i.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 140, fill: "forwards" });
    let n = null, g = null, L = "", d = null, m = [], b = !1, x = !1, A = () => {
      if (!b) {
        b = !0, m.forEach((c) => c.cancel()), i.getAnimations().forEach((c) => c.cancel()), i.remove(), f.remove(), d?.remove(), g && (g.style.visibility = L), Ce?.cancel === A && (Ce = void 0), clearTimeout(p);
        for (let c of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(c, A);
      }
    }, p = window.setTimeout(A, 1800);
    for (let c of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(c, A, { passive: !0, once: !0 });
    Ce = {
      href: a,
      cancel: A,
      arrive: async () => {
        if (x || b) return;
        x = !0;
        let c = ef.get(t);
        l ? c?.pathname === a && window.scrollTo({ top: c.scroll, behavior: "instant" }) : window.scrollTo({ top: 0, behavior: "instant" });
        let w = l ? Array.from(document.querySelectorAll("main a[href]")).find((h) => h.getAttribute("data-store-route") === t && (h.querySelector("img") || h.hasAttribute("data-rail-product"))) : null;
        n = l ? w ? sn(w) : null : document.querySelector(fn), n && (g = n, L = g.style.visibility, g.style.visibility = "hidden", await n.decode().catch(() => {
        })), requestAnimationFrame(() => requestAnimationFrame(() => {
          if (b) return;
          let h = n?.naturalWidth ? to(n) : null, M = h && h.y < innerHeight && h.y + h.height > 0;
          if (i.getAnimations().forEach((k) => k.cancel()), m.push(i.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: "ease-out", fill: "forwards" })), M && n && n.currentSrc !== f.src) {
            d = document.createElement("img"), d.src = n.currentSrc, d.alt = "", d.dataset.productTransition = "incoming", d.setAttribute("aria-hidden", "true"), Object.assign(d.style, { position: "fixed", left: h.x + "px", top: h.y + "px", width: h.width + "px", height: h.height + "px", objectFit: "contain", clipPath: on(n, h), mixBlendMode: "multiply", zIndex: "91", pointerEvents: "none", willChange: "transform,opacity" }), document.body.append(d), m.push(f.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-8px) scale(.985)" }], { duration: 260, easing: "ease-out", fill: "forwards" }));
            let k = d.animate([{ opacity: 0, transform: "translateY(12px) scale(.985)" }, { opacity: 1, transform: "none" }], { delay: 90, duration: 450, easing: ao, fill: "both" });
            m.push(k), k.finished.then(A, A);
            return;
          }
          let T = f.animate([
            { transform: "translate(0,0) scale(1)", opacity: 1, clipPath: s },
            M && n ? { transform: "translate(" + (h.x - u.x) + "px," + (h.y - u.y) + "px) scale(" + h.width / u.width + ")", opacity: 1, clipPath: on(n, h) } : { transform: "translateY(24px) scale(.94)", opacity: 0 }
          ], { duration: l ? 620 : 580, easing: ao, fill: "forwards" });
          m.push(T), T.finished.then(A, A);
        }));
      }
    };
  }
  function Bh(e, a) {
    return (0, un.useLayoutEffect)(() => {
      let t = kh ?? e, l = Ih(t, e);
      if (kh = e, l && !af() && document.querySelectorAll(".products .product-card").forEach((o, u) => {
        o.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], {
          duration: 380,
          delay: Math.min(u, 5) * 35,
          easing: ao,
          fill: "backwards"
        });
      }), Ce && e !== Ce.href && Ce.cancel(), !Ce && ll && !e.startsWith("/product/") && Ah(ll.image, e, ll.path, !0, ll.rect), Ce) Ce.arrive();
      else if (t.startsWith("/product/") && !e.startsWith("/product/")) {
        let o = ef.get(t);
        o?.pathname === e && window.scrollTo({ top: o.scroll, behavior: "instant" });
      } else t !== e && e.startsWith("/product/") && window.scrollTo({ top: 0, behavior: "instant" });
      if (!e.startsWith("/product/")) {
        ll = void 0;
        return;
      }
    }, [e]), (0, un.useLayoutEffect)(() => {
      if (!e.startsWith("/product/")) return;
      let t = () => {
        let s = ln();
        s?.naturalWidth && (ll = { path: e, image: s, rect: to(s) });
      };
      t();
      let l = ln(), o = !0;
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
        let i = sn(l);
        if (i?.naturalWidth) {
          t.preventDefault(), HL(i, u), a.push(o, { scroll: !1 });
          return;
        }
      }
      if (Ih(e, u)) {
        t.preventDefault(), a.push(o, { scroll: !1 });
        return;
      }
      let f = s ? ln() : sn(l);
      if (t.preventDefault(), l.classList.contains("brand") || !f?.naturalWidth || !s && !u.startsWith("/product/")) {
        Dh(u, () => a.push(o, { scroll: !1 }));
        return;
      }
      Ah(f, u, s ? e : u, s), a.push(o, { scroll: !1 });
    };
  }

  // src/components/storefront/HolidayBanner.tsx
  var tf = ne(fe());
  var zL = 14, Rh = "wo1-holiday-banner-dismissed";
  function UL(e) {
    let a = new Date(e, 11, 25 - zL);
    return a.setHours(23, 59, 59, 999), a;
  }
  function Oh() {
    let [e, a] = (0, tf.useState)(null);
    if ((0, tf.useEffect)(() => {
      let u = /* @__PURE__ */ new Date(), s = UL(u.getFullYear()), f = !1;
      try {
        f = localStorage.getItem(Rh) === String(u.getFullYear());
      } catch {
      }
      if (f || u.getMonth() < 10 || u > s) return;
      let i = new Date(u.getFullYear(), u.getMonth(), u.getDate()), n = Math.round((new Date(s.getFullYear(), s.getMonth(), s.getDate()).getTime() - i.getTime()) / 864e5);
      a({ cutoff: s, daysLeft: n });
    }, []), !e) return null;
    let t = e.cutoff.toLocaleDateString("en-CA", { weekday: "short", month: "short", day: "numeric" }), l = e.daysLeft === 0 ? "Last day" : e.daysLeft === 1 ? "1 day left" : `${e.daysLeft} days left`;
    return /* @__PURE__ */ y("aside", { className: "holiday-banner", "aria-label": "Holiday shipping", children: [
      /* @__PURE__ */ y("p", { children: [
        "Order by ",
        /* @__PURE__ */ r("strong", { children: t }),
        " to get it before Christmas",
        /* @__PURE__ */ y("span", { className: "holiday-banner-left", children: [
          /* @__PURE__ */ r("span", { "aria-hidden": "true", children: " \xB7 " }),
          l
        ] })
      ] }),
      /* @__PURE__ */ r("button", { type: "button", "aria-label": "Dismiss holiday shipping notice", onClick: () => {
        try {
          localStorage.setItem(Rh, String(e.cutoff.getFullYear()));
        } catch {
        }
        a(null);
      }, children: "\xD7" })
    ] });
  }

  // src/components/storefront/SignupPopup.tsx
  var ia = ne(fe());

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  var lf = ne(fe(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
  var Eh = (e) => e?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

  // node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
  function Hh(e, a, t = []) {
    if (a == null)
      throw new Error("[lucide]: iconNode is required when icon name is used");
    return {
      name: Eh(e),
      size: 24,
      node: a,
      ...t.length > 0 ? { aliases: t } : {}
    };
  }

  // node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
  var qh = (e) => {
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
  var zh = (e) => {
    let a = qh(e);
    return a.charAt(0).toUpperCase() + a.slice(1);
  };

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var mu = ne(fe(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
  var pu = (...e) => e.filter((a, t, l) => !!a && a.trim() !== "" && l.indexOf(a) === t).join(" ").trim();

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
  function rn(e) {
    return e != null;
  }
  function Uh(e, a = {}) {
    let t = a.attributeNames ?? {}, l = (d) => t[d] ?? d, o = e.size ?? e.width ?? Et.width, u = e.size ?? e.height ?? Et.height, s = e.aliases?.filter((d) => typeof d == "string" && d.trim() !== "").map((d) => `lucide-${d}`) ?? [], f = [...e.name ? [`lucide-${e.name}`] : [], ...s], i = a.className?.split(" ").filter(Boolean) ?? [], n = a.includeDefaultClasses === !1 ? pu(...i) : pu("lucide", ...f, ...i), g = a.absoluteStrokeWidth ? Number(a.strokeWidth ?? Et["stroke-width"]) * Number(e.size ?? e.width ?? Et.width) / Number(a.size ?? a.width ?? Et.width) : a.strokeWidth ?? Et["stroke-width"];
    return [
      "svg",
      {
        ...Object.entries(Et).reduce((d, [m, b]) => (d[l(m)] = b, d), {}),
        ..."color" in a && a.color && {
          [l("stroke")]: a.color
        },
        ..."size" in a && rn(a.size) && {
          [l("width")]: a.size,
          [l("height")]: a.size
        },
        ..."width" in a && rn(a.width) && {
          [l("width")]: a.width
        },
        ..."height" in a && rn(a.height) && {
          [l("height")]: a.height
        },
        [l("stroke-width")]: g,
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
  function Nh(e, a = {}) {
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
  var Ph = (e) => {
    for (let a in e)
      if (a.startsWith("aria-") || a === "role" || a === "title")
        return !0;
    return !1;
  };

  // node_modules/lucide-react/dist/esm/context.mjs
  var lo = ne(fe(), 1);
  var NL = (0, lo.createContext)({});
  var Fh = () => (0, lo.useContext)(NL);

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var Gh = (0, mu.forwardRef)(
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
      icon: g = {
        node: n,
        aliases: [],
        size: 24
      },
      ...L
    }, d) => {
      let {
        size: m = 24,
        strokeWidth: b = 2,
        absoluteStrokeWidth: x = !1,
        nonScalingStroke: A = !1,
        color: p = "currentColor",
        className: c = ""
      } = Fh() ?? {}, w = !!i || Ph(L), [h, M, T = []] = Nh(g, {
        color: e ?? p,
        width: t ?? a ?? m,
        height: l ?? a ?? m,
        strokeWidth: o ?? b,
        absoluteStrokeWidth: u ?? x,
        nonScalingStroke: s ?? A,
        className: pu(c, f),
        hasA11yProp: w,
        attributes: L
      });
      return (0, mu.createElement)(
        h,
        {
          ref: d,
          ...M
        },
        [
          ...T.map(([k, D]) => (0, mu.createElement)(k, D)),
          ...Array.isArray(i) ? i : [i]
        ]
      );
    }
  );

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  function oo(e, a = [], t = []) {
    let l = typeof e == "string" ? Hh(e, a, t) : e, o = (0, lf.forwardRef)(
      ({ className: u, ...s }, f) => (0, lf.createElement)(Gh, {
        ref: f,
        icon: l,
        className: u,
        ...s
      })
    );
    return l.name && (o.displayName = zh(l.name)), o;
  }

  // node_modules/lucide-react/dist/esm/icons/pause.mjs
  var _h = {
    name: "pause",
    size: 24,
    node: [
      ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
      ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
    ]
  };
  _h.node;
  var hu = oo(_h);

  // node_modules/lucide-react/dist/esm/icons/play.mjs
  var Xh = {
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
  Xh.node;
  var gu = oo(Xh);

  // node_modules/lucide-react/dist/esm/icons/x.mjs
  var Vh = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  Vh.node;
  var Ha = oo(Vh);

  // src/components/storefront/SignupPopup.tsx
  var Wh = "https://app.kit.com/forms/9810222/subscriptions", Yh = { name: "fields[first_drop_offer]", value: "10_percent" }, PL = new Date(2026, 11, 2), of = "wo1-signup-popup", FL = 14, GL = 12e3;
  function _L() {
    try {
      return JSON.parse(localStorage.getItem(of) || "null");
    } catch {
      return null;
    }
  }
  function nn(e) {
    try {
      localStorage.setItem(of, JSON.stringify(e));
    } catch {
    }
  }
  function XL() {
    let e = document.getElementById("shopify-pc__banner");
    return !!e && e.getBoundingClientRect().height > 0 && getComputedStyle(e).visibility !== "hidden";
  }
  var VL = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-signup-rack-v2.webp?v=1796112715";
  function Kh() {
    let e = (0, ia.useId)(), a = (0, ia.useRef)(null), t = (0, ia.useRef)(null), [l, o] = (0, ia.useState)(!1), [u, s] = (0, ia.useState)("idle"), [f, i] = (0, ia.useState)(""), [n, g] = (0, ia.useState)("");
    (0, ia.useEffect)(() => {
      let m = new URLSearchParams(location.search).get("signup") === "preview";
      if (!m) {
        if (/* @__PURE__ */ new Date() < PL) return;
        let w = _L();
        if (w?.state === "subscribed" || w?.state === "dismissed" && w.until > Date.now()) return;
        try {
          if (sessionStorage.getItem(of)) return;
        } catch {
        }
      }
      let b = !1, x = () => {
        if (!b) {
          if (XL()) {
            window.setTimeout(x, 2e3);
            return;
          }
          b = !0;
          try {
            sessionStorage.setItem(of, "shown");
          } catch {
          }
          o(!0), c();
        }
      }, A = () => {
        (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight > 0.5 && x();
      }, p = window.setTimeout(x, m ? 400 : GL);
      window.addEventListener("scroll", A, { passive: !0 });
      let c = () => {
        window.clearTimeout(p), window.removeEventListener("scroll", A);
      };
      return c;
    }, []), (0, ia.useEffect)(() => {
      let m = a.current;
      if (!(!m || !l))
        return m.showModal(), t.current?.focus({ preventScroll: !0 }), () => m.close();
    }, [l]);
    let L = () => {
      u !== "done" && nn({ state: "dismissed", until: Date.now() + FL * 864e5 }), o(!1);
    };
    async function d(m) {
      if (m.preventDefault(), u !== "sending") {
        s("sending"), i("");
        try {
          let b = await fetch(Wh, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(m.currentTarget) }), x = await b.json().catch(() => ({}));
          if (x.status === "quarantined" && typeof x.url == "string" && x.url.startsWith("https://app.kit.com/")) {
            g(x.url), s("verify"), window.open(x.url, "_blank", "noopener");
            return;
          }
          if (!b.ok || x.status !== "success") throw new Error(x.errors?.messages?.[0] || "That email didn't go through. Check it and try again.");
          nn({ state: "subscribed" }), s("done");
        } catch (b) {
          i(b instanceof Error && b.message !== "Failed to fetch" ? b.message : "Couldn't join right now. Please try again in a moment."), s("error");
        }
      }
    }
    return l ? /* @__PURE__ */ y("dialog", { ref: a, className: "signup-popup", "aria-labelledby": `${e}-title`, onCancel: (m) => {
      m.preventDefault(), L();
    }, onClick: (m) => {
      if (m.target !== m.currentTarget) return;
      let b = m.currentTarget.getBoundingClientRect();
      (m.clientX < b.left || m.clientX > b.right || m.clientY < b.top || m.clientY > b.bottom) && L();
    }, children: [
      /* @__PURE__ */ r("div", { className: "signup-photo", children: /* @__PURE__ */ r("img", { src: VL, alt: "" }) }),
      /* @__PURE__ */ y("div", { className: "signup-body", children: [
        /* @__PURE__ */ r("button", { type: "button", className: "signup-close", "aria-label": "Close", onClick: L, children: /* @__PURE__ */ r(Ha, { size: 18, strokeWidth: 1.6 }) }),
        u === "verify" ? /* @__PURE__ */ y("div", { className: "signup-done", "aria-live": "polite", children: [
          /* @__PURE__ */ r("p", { className: "signup-kicker", children: "One more step" }),
          /* @__PURE__ */ r("h2", { id: `${e}-title`, children: "Confirm it\u2019s you." }),
          /* @__PURE__ */ r("p", { className: "signup-text", children: "Our email provider needs a quick check before adding you. Finish it in the new tab and your 10% code will follow." }),
          /* @__PURE__ */ r("a", { className: "signup-submit signup-link", href: n, target: "_blank", rel: "noopener", onClick: () => {
            nn({ state: "subscribed" });
          }, children: "Finish signing up" })
        ] }) : u === "done" ? /* @__PURE__ */ y("div", { className: "signup-done", "aria-live": "polite", children: [
          /* @__PURE__ */ r("p", { className: "signup-kicker", children: "You\u2019re on the list" }),
          /* @__PURE__ */ r("h2", { id: `${e}-title`, children: "Check your inbox." }),
          /* @__PURE__ */ r("p", { className: "signup-text", children: "Your 10% code is on its way. It works on your first order." }),
          /* @__PURE__ */ r("button", { type: "button", className: "signup-submit", onClick: () => o(!1), children: "Keep shopping" })
        ] }) : /* @__PURE__ */ y("form", { action: Wh, method: "post", onSubmit: d, children: [
          /* @__PURE__ */ r("input", { type: "hidden", name: Yh.name, value: Yh.value }),
          /* @__PURE__ */ r("p", { className: "signup-kicker", children: "Won of One" }),
          /* @__PURE__ */ r("h2", { id: `${e}-title`, children: "10% off your first order" }),
          /* @__PURE__ */ r("p", { className: "signup-text", children: "Join the list for new drops, restocks and early access. We\u2019ll email your code." }),
          /* @__PURE__ */ r("label", { className: "signup-sr", htmlFor: `${e}-email`, children: "Email address" }),
          /* @__PURE__ */ y("div", { className: "signup-field", children: [
            /* @__PURE__ */ r("input", { ref: t, id: `${e}-email`, type: "email", name: "email_address", autoComplete: "email", maxLength: 320, placeholder: "Email address", required: !0, "aria-describedby": `${e}-consent` }),
            /* @__PURE__ */ r("button", { type: "submit", className: "signup-submit", disabled: u === "sending", children: u === "sending" ? "Joining\u2026" : "Join" })
          ] }),
          /* @__PURE__ */ y("label", { id: `${e}-consent`, className: "signup-consent", children: [
            /* @__PURE__ */ r("input", { type: "checkbox", required: !0 }),
            /* @__PURE__ */ r("span", { children: "I agree to receive marketing emails from WON OF ONE. I can unsubscribe at any time." })
          ] }),
          u === "error" && /* @__PURE__ */ r("p", { className: "signup-error", role: "alert", children: f }),
          /* @__PURE__ */ r("button", { type: "button", className: "signup-skip", onClick: L, children: "No thanks" })
        ] })
      ] })
    ] }) : null;
  }

  // src/components/storefront/MobileMenu.tsx
  var uf = ne(fe());
  function jh({ open: e, close: a, groups: t }) {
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
        /* @__PURE__ */ r("span", { children: "WON OF ONE" }),
        /* @__PURE__ */ y("button", { onClick: a, "aria-label": "Close menu", autoFocus: !0, children: [
          "Close ",
          /* @__PURE__ */ r("span", { "aria-hidden": "true", children: "\xD7" })
        ] })
      ] }),
      /* @__PURE__ */ r("nav", { "aria-label": "Mobile shop departments", className: "drawer-departments", children: t.map((o) => /* @__PURE__ */ y("details", { name: "shop-department", children: [
        /* @__PURE__ */ y("summary", { children: [
          o.label,
          /* @__PURE__ */ r("span", { "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ y("div", { className: "drawer-links", children: [
          /* @__PURE__ */ y(V, { href: o.href, onClick: a, children: [
            "Shop all ",
            o.label.toLowerCase(),
            " "
          ] }),
          o.links.map((u) => /* @__PURE__ */ r(V, { href: u.href, onClick: a, children: u.label }, u.href))
        ] })
      ] }, o.label)) }),
      /* @__PURE__ */ y("div", { className: "drawer-bottom", children: [
        /* @__PURE__ */ r(V, { href: "/#top", onClick: a, children: "Home" }),
        /* @__PURE__ */ r("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "Instagram" })
      ] })
    ] });
  }

  // src/components/storefront/InstagramFeed.tsx
  var qa = ne(fe());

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
  function Zh() {
    let e = (0, qa.useRef)(null), a = (0, qa.useRef)(null), t = (0, qa.useRef)(!1), l = (0, qa.useRef)(!1), o = (0, qa.useRef)(!1), [u, s] = (0, qa.useState)(!1), f = (i) => {
      let n = e.current;
      if (!n) return;
      let g = (n.firstElementChild?.getBoundingClientRect().width || 280) + 6, L = n.scrollWidth - n.clientWidth, d = i > 0 && n.scrollLeft >= L - 3 ? 0 : i < 0 && n.scrollLeft <= 3 ? L : Math.min(L, Math.max(0, n.scrollLeft + i * g));
      n.scrollTo({ left: d, behavior: Rt() });
    };
    return (0, qa.useEffect)(() => {
      let i = new IntersectionObserver(([p]) => {
        o.current = p.isIntersecting;
      }, { threshold: 0.25 });
      a.current && i.observe(a.current);
      let n = e.current;
      if (!n) {
        i.disconnect();
        return;
      }
      let g = 0, L = n.scrollLeft, d = 0, m = 0, b = () => {
        let p = n.children[0];
        g = n.children[uo.length].offsetLeft - p.offsetLeft, L = n.scrollLeft;
      }, x = new ResizeObserver(b);
      x.observe(n), b();
      let A = (p) => {
        let c = d ? Math.min(p - d, 64) : 0;
        d = p, !u && o.current && !t.current && !l.current && !document.hidden && !ba() && g > 0 ? (L = (L + c * 0.025) % g, n.scrollLeft = L) : L = n.scrollLeft, m = requestAnimationFrame(A);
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
        /* @__PURE__ */ r("h2", { id: "instagram-title", children: /* @__PURE__ */ r("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "@wo1_padel " }) }),
        /* @__PURE__ */ y("div", { className: "instagram-actions", children: [
          /* @__PURE__ */ r("a", { href: "https://www.instagram.com/wo1_padel/", target: "_blank", rel: "noopener noreferrer", children: "Follow on Instagram" }),
          /* @__PURE__ */ y("div", { className: "instagram-arrows", children: [
            /* @__PURE__ */ r("button", { className: "round-control instagram-pause", "aria-label": u ? "Play Instagram carousel" : "Pause Instagram carousel", onClick: () => s((i) => !i), children: u ? /* @__PURE__ */ r(gu, { "aria-hidden": "true", size: 14, strokeWidth: 1.75 }) : /* @__PURE__ */ r(hu, { "aria-hidden": "true", size: 14, strokeWidth: 1.75 }) }),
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
      }, children: [...uo, ...uo].map((i, n) => /* @__PURE__ */ y("a", { "aria-hidden": n >= uo.length ? !0 : void 0, tabIndex: n >= uo.length ? -1 : void 0, href: i.href, target: "_blank", rel: "noopener noreferrer", className: "instagram-post", "aria-label": `${i.alt}, view on Instagram`, children: [
        /* @__PURE__ */ r("img", { src: i.image, alt: i.alt, width: 640, height: 800, loading: "lazy", decoding: "async" }),
        /* @__PURE__ */ r("span", { className: "instagram-open", "aria-hidden": "true", children: "View on Instagram" })
      ] }, i.href + n)) })
    ] });
  }

  // src/components/storefront/PurchaseOptions.tsx
  var ol = ne(fe());

  // src/components/storefront/BagDrawer.tsx
  var Xe = ne(fe());

  // src/components/storefront/listing.ts
  var sf = ne(fe()), Qh = null, dn = /* @__PURE__ */ new Set();
  function Jh(e) {
    Qh = new Set(e), dn.forEach((a) => a());
  }
  function YL(e) {
    return dn.add(e), () => {
      dn.delete(e);
    };
  }
  function so() {
    let e = (0, sf.useSyncExternalStore)(YL, () => Qh, () => null);
    return (0, sf.useCallback)((a) => !e || e.has(a.id), [e]);
  }

  // src/components/storefront/BagDrawer.tsx
  var $h = 2e4, ff = () => window.dispatchEvent(new Event("wo1:bag-open")), KL = {
    "T-shirts": ["Shorts", "Leggings", "Quarter-zips", "Sweatpants"],
    "Boxy tees": ["Shorts", "Sweatpants", "Leggings"],
    Shorts: ["T-shirts", "Quarter-zips", "Boxy tees"],
    "Quarter-zips": ["Shorts", "T-shirts"],
    Tanks: ["Leggings", "Jackets", "Sweatpants"],
    Leggings: ["Tanks", "T-shirts", "Jackets"],
    Sweatpants: ["Jackets", "T-shirts", "Tanks"],
    Jackets: ["Sweatpants", "Leggings", "Tanks"]
  }, cn = (e) => pe.find((a) => a.id === e), e1 = (e) => `/product/${e.audience.toLowerCase()}/${e.id}`, jL = (e) => {
    let a = e.variants[0];
    return a.photos.find((t) => t.label.startsWith("Product"))?.src ?? a.image;
  };
  function ZL(e, a) {
    let t = e?.items.map((f) => cn(f.handle)).find(Boolean);
    if (!e || !t) return [];
    let l = new Set(e.items.map((f) => f.handle)), o = new Set(e.items.map((f) => cn(f.handle)?.kind)), u = KL[t.kind] ?? [], s = (f) => {
      let i = u.indexOf(f.kind);
      return i < 0 ? 99 : i;
    };
    return pe.filter((f) => a(f) && !l.has(f.id) && !o.has(f.kind) && s(f) < 99).filter((f) => f.audience === t.audience || f.audience === "Unisex" || t.audience === "Unisex").sort((f, i) => s(f) - s(i)).filter((f, i, n) => n.findIndex((g) => g.kind === f.kind) === i).slice(0, 2);
  }
  function Lu(e, a) {
    return a === "CAD" ? eo(e) : new Intl.NumberFormat("en-CA", { style: "currency", currency: a, currencyDisplay: "code" }).format(e / 100);
  }
  function QL(e) {
    let a = e.options_with_values?.filter((t) => t.value !== "Default Title");
    return a?.length ? a.map((t) => t.value).join(" \xB7 ") : e.variant_title ?? "";
  }
  function JL(e) {
    if (!e) return null;
    try {
      let a = new URL(e, location.origin);
      return a.searchParams.set("width", "240"), a.toString();
    } catch {
      return e;
    }
  }
  function a1() {
    let e = (0, Xe.useRef)(null), [a, t] = (0, Xe.useState)(!1), [l, o] = (0, Xe.useState)(null), u = so(), [s, f] = (0, Xe.useState)(null), [i, n] = (0, Xe.useState)(""), [g, L] = (0, Xe.useState)(""), [d, m] = (0, Xe.useState)(""), b = (0, Xe.useCallback)(async () => {
      try {
        let C = await fetch("/cart.js", { headers: { Accept: "application/json" } });
        C.ok && o(await C.json());
      } catch {
      }
    }, []);
    (0, Xe.useEffect)(() => {
      if (!window.Shopify) return;
      let C = () => {
        n(""), t(!0), b();
      }, O = () => {
        b();
      };
      return window.addEventListener("wo1:bag-open", C), window.addEventListener("wo1:cart-updated", O), () => {
        window.removeEventListener("wo1:bag-open", C), window.removeEventListener("wo1:cart-updated", O);
      };
    }, [b]);
    let x = (0, Xe.useCallback)(() => t(!1), []);
    (0, Xe.useEffect)(() => {
      let C = e.current;
      if (!C || !a) return;
      C.showModal();
      let O = document.body.style.overflow;
      return document.body.style.overflow = "hidden", () => {
        document.body.style.overflow = O, C.close();
      };
    }, [a]);
    async function A(C, O) {
      let z = await fetch(C, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(O)
      }), Ue = await z.json();
      if (!z.ok) throw new Error(Ue.description || "That didn't update. Please try again.");
      return Ue;
    }
    let p = l?.discount_codes ?? [];
    async function c(C, O) {
      if (!s) {
        f("discount"), n(""), m("");
        try {
          let z = await A("/cart/update.js", { discount: C.join(",") }), Ue = O ? z.discount_codes?.find((ge) => ge.code.toLowerCase() === O.toLowerCase()) : void 0;
          O && !Ue?.applicable ? (z = await A("/cart/update.js", { discount: C.filter((ge) => ge.toLowerCase() !== O.toLowerCase()).join(",") }), m(`\u201C${O}\u201D can't be used on this order.`)) : O && L(""), o(z);
        } catch (z) {
          m(z instanceof Error ? z.message : "That code didn't go through. Please try again.");
        } finally {
          f(null);
        }
      }
    }
    function w(C) {
      C.preventDefault();
      let O = g.trim();
      if (O) {
        if (p.some((z) => z.code.toLowerCase() === O.toLowerCase())) {
          L("");
          return;
        }
        c([...p.filter((z) => z.applicable).map((z) => z.code), O], O);
      }
    }
    async function h(C, O) {
      if (!s) {
        f(C.key), n("");
        try {
          o(await A("/cart/change.js", { id: C.key, quantity: O })), window.dispatchEvent(new Event("wo1:cart-updated"));
        } catch (z) {
          n(z instanceof Error ? z.message : "That didn't update. Please try again.");
        } finally {
          f(null);
        }
      }
    }
    if (!a) return null;
    let M = l?.items ?? [], T = ZL(l, u), k = l?.item_count ?? 0, D = l ? $h - l.total_price : 0, B = l?.currency === "CAD" && M.length > 0;
    return /* @__PURE__ */ y("dialog", { ref: e, className: "mobile-drawer bag-drawer", "aria-labelledby": "bag-title", onCancel: (C) => {
      C.preventDefault(), x();
    }, onClick: (C) => {
      if (C.target !== C.currentTarget) return;
      let O = C.currentTarget.getBoundingClientRect();
      (C.clientX < O.left || C.clientX > O.right || C.clientY < O.top || C.clientY > O.bottom) && x();
    }, children: [
      /* @__PURE__ */ y("div", { className: "drawer-top", children: [
        /* @__PURE__ */ y("h2", { id: "bag-title", children: [
          "Your cart",
          k > 0 && /* @__PURE__ */ y("span", { children: [
            " (",
            k,
            ")"
          ] })
        ] }),
        /* @__PURE__ */ r("button", { type: "button", onClick: x, "aria-label": "Close cart", autoFocus: !0, children: /* @__PURE__ */ r(Ha, { size: 20, strokeWidth: 1.5 }) })
      ] }),
      l ? M.length ? /* @__PURE__ */ y(xe.Fragment, { children: [
        B && /* @__PURE__ */ y("div", { className: "bag-shipping", children: [
          /* @__PURE__ */ r("p", { "aria-live": "polite", children: D > 0 ? /* @__PURE__ */ y(xe.Fragment, { children: [
            "You\u2019re ",
            /* @__PURE__ */ r("strong", { children: Lu(D, l.currency) }),
            " away from free shipping"
          ] }) : /* @__PURE__ */ y(xe.Fragment, { children: [
            "You\u2019ve got ",
            /* @__PURE__ */ r("strong", { children: "free shipping" })
          ] }) }),
          /* @__PURE__ */ r("div", { className: "bag-shipping-track", "aria-hidden": "true", children: /* @__PURE__ */ r("span", { style: { transform: `scaleX(${Math.min(1, Math.max(0, l.total_price / $h))})` } }) })
        ] }),
        /* @__PURE__ */ y("div", { className: "bag-scroll", children: [
          /* @__PURE__ */ r("ul", { className: "bag-items", children: M.map((C) => {
            let O = cn(C.handle), z = (Ue, ge, ka) => O ? /* @__PURE__ */ r(V, { href: e1(O), onClick: x, className: Ue, tabIndex: ka ? -1 : void 0, "aria-hidden": ka || void 0, children: ge }) : /* @__PURE__ */ r("a", { href: C.url, className: Ue, tabIndex: ka ? -1 : void 0, "aria-hidden": ka || void 0, children: ge });
            return /* @__PURE__ */ y("li", { className: "bag-item", "aria-busy": s === C.key, children: [
              z("bag-image", C.image && /* @__PURE__ */ r("img", { src: JL(C.image), alt: "", loading: "lazy" }), !0),
              /* @__PURE__ */ y("div", { className: "bag-info", children: [
                z("bag-name", C.product_title),
                /* @__PURE__ */ r("p", { className: "bag-variant", children: QL(C) }),
                /* @__PURE__ */ y("div", { className: "bag-actions", children: [
                  /* @__PURE__ */ y("div", { className: "bag-quantity", role: "group", "aria-label": `Quantity, ${C.product_title}`, children: [
                    /* @__PURE__ */ r("button", { type: "button", "aria-label": "One fewer", disabled: !!s, onClick: () => h(C, C.quantity - 1), children: "\u2212" }),
                    /* @__PURE__ */ r("span", { "aria-live": "polite", children: C.quantity }),
                    /* @__PURE__ */ r("button", { type: "button", "aria-label": "One more", disabled: !!s, onClick: () => h(C, C.quantity + 1), children: "+" })
                  ] }),
                  /* @__PURE__ */ r("button", { type: "button", className: "bag-remove", disabled: !!s, onClick: () => h(C, 0), children: "Remove" })
                ] })
              ] }),
              /* @__PURE__ */ y("p", { className: "bag-price", children: [
                C.original_line_price > C.final_line_price && /* @__PURE__ */ r("s", { children: Lu(C.original_line_price, l.currency) }),
                Lu(C.final_line_price, l.currency)
              ] })
            ] }, C.key);
          }) }),
          i && /* @__PURE__ */ r("p", { className: "bag-error", role: "alert", children: i }),
          T.length > 0 && /* @__PURE__ */ y("section", { className: "bag-extras", "aria-labelledby": "bag-extras-title", children: [
            /* @__PURE__ */ r("h3", { id: "bag-extras-title", children: "Complete the set" }),
            /* @__PURE__ */ r("div", { children: T.map((C) => /* @__PURE__ */ y(V, { href: e1(C), onClick: x, className: "bag-extra", children: [
              /* @__PURE__ */ r("span", { className: "bag-extra-image", children: /* @__PURE__ */ r("img", { src: jL(C), alt: "", loading: "lazy" }) }),
              /* @__PURE__ */ r("span", { className: "bag-extra-name", children: C.name }),
              /* @__PURE__ */ r("span", { className: "bag-extra-price", children: eo(C.price) })
            ] }, C.id)) })
          ] })
        ] }),
        /* @__PURE__ */ y("div", { className: "bag-footer", children: [
          /* @__PURE__ */ y("form", { className: "bag-code", onSubmit: w, children: [
            /* @__PURE__ */ r("label", { className: "fit-sr-only", htmlFor: "bag-code", children: "Discount code" }),
            /* @__PURE__ */ r("input", { id: "bag-code", value: g, onChange: (C) => {
              L(C.target.value), m("");
            }, placeholder: "Discount code", autoComplete: "off", autoCapitalize: "characters", spellCheck: !1, "aria-describedby": d ? "bag-code-error" : void 0 }),
            /* @__PURE__ */ r("button", { type: "submit", disabled: !g.trim() || !!s, children: s === "discount" ? "\u2026" : "Apply" })
          ] }),
          d && /* @__PURE__ */ r("p", { id: "bag-code-error", className: "bag-code-error", role: "alert", children: d }),
          p.length > 0 && /* @__PURE__ */ r("ul", { className: "bag-codes", "aria-label": "Discount codes", children: p.map((C) => /* @__PURE__ */ y("li", { "data-applies": C.applicable, children: [
            /* @__PURE__ */ y("span", { children: [
              C.code.toUpperCase(),
              !C.applicable && /* @__PURE__ */ r("small", { children: " \xB7 not applied to these items" })
            ] }),
            /* @__PURE__ */ r("button", { type: "button", "aria-label": `Remove code ${C.code}`, disabled: !!s, onClick: () => c(p.filter((O) => O.code !== C.code).map((O) => O.code)), children: /* @__PURE__ */ r(Ha, { size: 13, strokeWidth: 1.6 }) })
          ] }, C.code)) }),
          l.total_discount > 0 && /* @__PURE__ */ y("p", { className: "bag-row", children: [
            /* @__PURE__ */ r("span", { children: "Discounts" }),
            /* @__PURE__ */ y("span", { children: [
              "\u2212",
              Lu(l.total_discount, l.currency)
            ] })
          ] }),
          /* @__PURE__ */ y("p", { className: "bag-row bag-subtotal", children: [
            /* @__PURE__ */ r("span", { children: "Subtotal" }),
            /* @__PURE__ */ r("strong", { children: Lu(l.total_price, l.currency) })
          ] }),
          /* @__PURE__ */ r("p", { className: "bag-note", children: "Shipping and taxes calculated at checkout." }),
          /* @__PURE__ */ r("a", { className: "buy-link bag-checkout", href: "/checkout", children: "Checkout" }),
          /* @__PURE__ */ r("a", { className: "bag-view", href: "/cart", children: "View full cart" })
        ] })
      ] }) : /* @__PURE__ */ y("div", { className: "bag-empty", children: [
        /* @__PURE__ */ r("p", { children: "Your cart is empty." }),
        /* @__PURE__ */ y("div", { children: [
          /* @__PURE__ */ r(V, { className: "buy-link", href: "/men", onClick: x, children: "Shop men" }),
          /* @__PURE__ */ r(V, { className: "buy-link", href: "/women", onClick: x, children: "Shop women" })
        ] })
      ] }) : /* @__PURE__ */ r("p", { className: "bag-loading", children: "Loading\u2026" })
    ] });
  }

  // src/components/storefront/SizeGuide.tsx
  var Me = ne(fe());

  // src/components/storefront/size-guides.ts
  var pn = {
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
  }, t1 = (e, a) => a === "in" ? e * 2.54 : e, mn = (e, a) => a === "in" ? e / 2.54 : e;
  function l1(e, a, t) {
    if (e.compare.some((s) => !Number.isFinite(a[s]) || a[s] <= 0) || e.compare.some((s) => {
      let f = e.measurements[s];
      return a[s] < Math.min(...f) - 3 || a[s] > Math.max(...f) + 3;
    })) return null;
    let l = e.sizes.map((s, f) => ({
      size: s,
      index: f,
      score: e.compare.reduce((i, n) => {
        let g = e.measurements[n], L = (g[g.length - 1] - g[0]) / (g.length - 1) || 1;
        return i + ((a[n] - g[f]) / L) ** 2;
      }, 0)
    })).sort((s, f) => s.score - f.score), o = l[0];
    if (e.compare.some((s) => Math.abs(a[s] - e.measurements[s][o.index]) > 3)) return null;
    let u = o.index + (t === "closer" ? -1 : t === "roomier" ? 1 : 0);
    return u < 0 || u >= e.sizes.length ? null : { size: e.sizes[u], index: u, baseline: o.size, between: Math.abs(l[1].score - o.score) < 0.01 };
  }

  // src/components/storefront/SizeGuide.tsx
  var u1 = (e) => !!pn[e], $L = {
    Chest: "Straight across, just below the armholes.",
    Bust: "Straight across the fullest part of the top.",
    Underbust: "Straight across the band below the bust.",
    Waist: "Across the waistband, without stretching it.",
    Hip: "Straight across the widest part of the hips.",
    Length: "From the highest shoulder point to the hem.",
    Shoulder: "Across the back, seam to seam.",
    "Sleeve length": "From the shoulder seam to the cuff."
  }, ew = [
    { value: "closer", label: "Closer" },
    { value: "same", label: "As is" },
    { value: "roomier", label: "Roomier" }
  ], aw = {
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
  function o1({ shape: e, values: a, keys: t, active: l }) {
    let o = aw[e];
    return /* @__PURE__ */ r("svg", { className: "fit-diagram", viewBox: "44 18 226 190", "aria-hidden": "true", children: /* @__PURE__ */ y("g", { transform: "translate(30 24)", children: [
      /* @__PURE__ */ r("path", { className: "garment", d: o.garment }),
      /* @__PURE__ */ r("path", { className: "seam", d: o.seams }),
      t.map((u) => {
        let s = o.lines[u];
        if (!s) return null;
        let [f, i] = s.label;
        return /* @__PURE__ */ y("g", { className: `fit-line${l === u ? " is-active" : ""}`, children: [
          /* @__PURE__ */ r("line", { x1: s.from[0], y1: s.from[1], x2: s.to[0], y2: s.to[1] }),
          /* @__PURE__ */ r("circle", { cx: s.from[0], cy: s.from[1], r: "2" }),
          /* @__PURE__ */ r("circle", { cx: s.to[0], cy: s.to[1], r: "2" }),
          /* @__PURE__ */ y("text", { x: f, y: i, textAnchor: "middle", transform: s.rotate ? `rotate(${s.rotate} ${f} ${i})` : void 0, children: [
            u === "Sleeve length" ? "Sleeve" : u,
            " ",
            /* @__PURE__ */ r("tspan", { className: "val", children: a[u] || "\u2013" })
          ] })
        ] }, u);
      })
    ] }) });
  }
  function s1({ styleId: e, productName: a, availableSizes: t, selectedSize: l, view: o, onView: u, onClose: s, onSelect: f }) {
    let i = pn[e], n = (0, Me.useId)(), g = (0, Me.useRef)(null), L = (0, Me.useRef)(null), d = o !== null, [m, b] = (0, Me.useState)("cm"), [x, A] = (0, Me.useState)({}), [p, c] = (0, Me.useState)({}), [w, h] = (0, Me.useState)("same"), [M, T] = (0, Me.useState)(!1), [k, D] = (0, Me.useState)(), [B, C] = (0, Me.useState)(), O = `wo1-fit-v1-${e}`;
    (0, Me.useEffect)(() => {
      try {
        let S = JSON.parse(localStorage.getItem(O) || "null");
        S && typeof S.measurements == "object" && S.measurements !== null && Object.values(S.measurements).every((_) => typeof _ == "number" && Number.isFinite(_) && _ > 0 && _ < 300) && ["closer", "same", "roomier"].includes(S.fit) && (A(S.measurements), c(Object.fromEntries(Object.entries(S.measurements).map(([_, Ne]) => [_, String(Ne)]))), h(S.fit), T(!0));
      } catch {
      }
    }, [O]), (0, Me.useEffect)(() => {
      let S = g.current;
      if (!S || !d) return;
      S.showModal(), L.current?.focus({ preventScroll: !0 });
      let _ = document.body.style.overflow;
      return document.body.style.overflow = "hidden", () => {
        document.body.style.overflow = _, S.close();
      };
    }, [d]);
    let z = i ? l1(i, x, w) : null, Ue = i ? i.compare.every((S) => Number.isFinite(x[S])) : !1;
    if ((0, Me.useEffect)(() => {
      !d || !i || C((S) => S && i.sizes.includes(S) ? S : l && i.sizes.includes(l) ? l : z?.size ?? (i.sizes.includes("M") ? "M" : i.sizes[Math.floor((i.sizes.length - 1) / 2)]));
    }, [d]), (0, Me.useEffect)(() => {
      if (M)
        try {
          localStorage.setItem(O, JSON.stringify({ measurements: x, fit: w }));
        } catch {
        }
    }, [M, x, w, O]), !i) return null;
    let ge = B && i.sizes.includes(B) ? B : i.sizes[0], ka = i.sizes.indexOf(ge), qt = Object.keys(i.measurements), io = (S) => String(Number(mn(S, m).toFixed(1))), sl = (S) => t.some((_) => _.toUpperCase() === S.toUpperCase()), v = m === "cm" ? "centimetres" : "inches", R = i.shape === "bottom" ? "pair of shorts or trousers" : "top", K = (S) => S === "Length" && i.shape === "bottom" ? "From the top of the waistband to the hem, not the inseam." : $L[S], U = (S) => {
      S !== m && (c(Object.fromEntries(Object.entries(x).map(([_, Ne]) => [_, Ne === void 0 ? "" : String(Number(mn(Ne, S).toFixed(1)))]))), b(S));
    }, ee = () => {
      try {
        localStorage.removeItem(O);
      } catch {
      }
    }, j = o === "chart" ? ge : z?.size, N = t.length ? j ? sl(j) ? { label: `Select size ${j}`, action: () => {
      f(j), s();
    } } : { label: `${j} isn\u2019t available in this colour` } : { label: Ue ? "No close match" : "Enter your measurements" } : { label: "Done", action: s };
    return /* @__PURE__ */ y("dialog", { ref: g, className: "fit-drawer", "aria-labelledby": `${n}-title`, onCancel: (S) => {
      S.preventDefault(), s();
    }, onClick: (S) => {
      if (S.target !== S.currentTarget) return;
      let _ = S.currentTarget.getBoundingClientRect();
      (S.clientX < _.left || S.clientX > _.right || S.clientY < _.top || S.clientY > _.bottom) && s();
    }, children: [
      /* @__PURE__ */ y("header", { className: "fit-head", children: [
        /* @__PURE__ */ y("div", { children: [
          /* @__PURE__ */ r("p", { className: "fit-kicker", children: "The fit guide" }),
          /* @__PURE__ */ r("h2", { id: `${n}-title`, ref: L, tabIndex: -1, children: a.replace(/^won of one\s+/i, "") })
        ] }),
        /* @__PURE__ */ r("button", { type: "button", className: "fit-close", "aria-label": "Close fit guide", onClick: s, children: /* @__PURE__ */ r(Ha, { size: 18, strokeWidth: 1.6 }) })
      ] }),
      /* @__PURE__ */ y("div", { className: "fit-bar", children: [
        /* @__PURE__ */ r("div", { className: "fit-tabs", role: "tablist", "aria-label": "Fit guide", children: ["chart", "finder"].map((S) => /* @__PURE__ */ r("button", { type: "button", role: "tab", id: `${n}-${S}`, "aria-selected": o === S, "aria-controls": `${n}-panel`, onClick: () => u(S), children: S === "chart" ? "Size chart" : "Find my size" }, S)) }),
        /* @__PURE__ */ r("div", { className: "fit-units", role: "group", "aria-label": "Units", children: ["cm", "in"].map((S) => /* @__PURE__ */ r("button", { type: "button", "aria-pressed": m === S, onClick: () => U(S), children: S }, S)) })
      ] }),
      /* @__PURE__ */ r("div", { className: "fit-scroll", id: `${n}-panel`, role: "tabpanel", "aria-labelledby": `${n}-${o ?? "chart"}`, children: o === "finder" ? /* @__PURE__ */ y(xe.Fragment, { children: [
        /* @__PURE__ */ y("p", { className: "fit-intro", children: [
          "Measure a ",
          R,
          " you already love wearing. Lay it flat and keep the tape straight, without stretching."
        ] }),
        /* @__PURE__ */ y("figure", { className: "fit-figure", children: [
          /* @__PURE__ */ r(o1, { shape: i.shape, keys: i.compare, active: k, values: Object.fromEntries(i.compare.map((S) => [S, p[S] ?? ""])) }),
          /* @__PURE__ */ y("figcaption", { children: [
            /* @__PURE__ */ r("span", { children: "Your garment, laid flat" }),
            /* @__PURE__ */ r("span", { children: m })
          ] })
        ] }),
        /* @__PURE__ */ r("div", { className: "fit-fields", children: i.compare.map((S) => /* @__PURE__ */ y("label", { className: "fit-field", htmlFor: `${n}-${S}`, children: [
          /* @__PURE__ */ r("span", { children: S }),
          /* @__PURE__ */ y("span", { className: "fit-input", children: [
            /* @__PURE__ */ r(
              "input",
              {
                id: `${n}-${S}`,
                type: "number",
                inputMode: "decimal",
                min: "0.1",
                max: m === "cm" ? 300 : 118,
                step: "any",
                placeholder: "0",
                "aria-describedby": `${n}-${S}-help`,
                value: p[S] ?? "",
                onFocus: () => D(S),
                onBlur: () => D(void 0),
                onChange: (_) => {
                  let Ne = _.target.value, yu = Number(Ne);
                  c((fl) => ({ ...fl, [S]: Ne })), A((fl) => ({ ...fl, [S]: Ne === "" || !(yu > 0) ? void 0 : t1(yu, m) }));
                }
              }
            ),
            /* @__PURE__ */ r("span", { children: m })
          ] }),
          /* @__PURE__ */ r("small", { id: `${n}-${S}-help`, children: K(S) })
        ] }, S)) }),
        /* @__PURE__ */ y("fieldset", { className: "fit-pref", children: [
          /* @__PURE__ */ r("legend", { children: "How do you want it to fit, compared with yours?" }),
          /* @__PURE__ */ r("div", { className: "fit-segment", children: ew.map((S) => /* @__PURE__ */ r("button", { type: "button", "aria-pressed": w === S.value, onClick: () => h(S.value), children: S.label }, S.value)) })
        ] }),
        /* @__PURE__ */ r("div", { className: "fit-result", "aria-live": "polite", children: Ue ? z ? /* @__PURE__ */ y(xe.Fragment, { children: [
          /* @__PURE__ */ y("div", { className: "fit-result-head", children: [
            /* @__PURE__ */ r("span", { className: "fit-result-size", children: z.size }),
            /* @__PURE__ */ y("p", { children: [
              z.between ? "You\u2019re between sizes." : "Your best match.",
              /* @__PURE__ */ r("small", { children: z.between ? `Compare ${z.size} with the size next to it in the chart.` : w === "same" ? "Closest to the garment you measured." : `${z.baseline} is closest; we went one size ${w === "closer" ? "down" : "up"}.` })
            ] })
          ] }),
          /* @__PURE__ */ r("dl", { className: "fit-compare", children: i.compare.map((S) => {
            let _ = i.measurements[S][z.index] - x[S], Ne = S === "Length" || S === "Sleeve length", yu = _ > 0 ? Ne ? "longer" : "wider" : Ne ? "shorter" : "narrower", fl = io(Math.abs(_)), M1 = m === "cm" ? "cm" : fl === "1" ? "inch" : "inches";
            return /* @__PURE__ */ y("div", { children: [
              /* @__PURE__ */ r("dt", { children: S }),
              /* @__PURE__ */ r("dd", { children: Math.abs(_) < 0.5 ? "Same" : `${fl} ${M1} ${yu}` })
            ] }, S);
          }) })
        ] }) : /* @__PURE__ */ y("p", { className: "fit-empty", children: [
          "Those measurements don\u2019t sit close to any size in this style. Check them against the ",
          /* @__PURE__ */ r("button", { type: "button", className: "fit-inline", onClick: () => u("chart"), children: "size chart" }),
          "."
        ] }) : /* @__PURE__ */ y("p", { className: "fit-empty", children: [
          "Add ",
          i.compare.length === 2 ? "both" : `all ${i.compare.length}`,
          " measurements and your size appears here."
        ] }) }),
        /* @__PURE__ */ y("label", { className: "fit-remember", children: [
          /* @__PURE__ */ r("input", { type: "checkbox", checked: M, onChange: (S) => {
            T(S.target.checked), S.target.checked || ee();
          } }),
          /* @__PURE__ */ r("span", { children: "Remember these measurements on this device" })
        ] })
      ] }) : /* @__PURE__ */ y(xe.Fragment, { children: [
        /* @__PURE__ */ r("div", { className: "fit-sizes", role: "group", "aria-label": "Show measurements for size", children: i.sizes.map((S) => /* @__PURE__ */ y("button", { type: "button", "aria-pressed": S === ge, "data-match": S === z?.size, onClick: () => C(S), children: [
          S,
          S === z?.size && /* @__PURE__ */ r("span", { className: "fit-sr-only", children: " (your match)" })
        ] }, S)) }),
        /* @__PURE__ */ y("figure", { className: "fit-figure", children: [
          /* @__PURE__ */ r(o1, { shape: i.shape, keys: qt, values: Object.fromEntries(qt.map((S) => [S, io(i.measurements[S][ka])])) }),
          /* @__PURE__ */ y("figcaption", { children: [
            /* @__PURE__ */ y("span", { children: [
              "Size ",
              ge,
              ", measured flat"
            ] }),
            /* @__PURE__ */ r("span", { children: m })
          ] })
        ] }),
        /* @__PURE__ */ r("div", { className: "fit-table-wrap", tabIndex: 0, role: "region", "aria-label": "All sizes. Scroll sideways for every measurement.", children: /* @__PURE__ */ y("table", { className: "fit-table", children: [
          /* @__PURE__ */ y("caption", { className: "fit-sr-only", children: [
            a,
            " garment measurements in ",
            v
          ] }),
          /* @__PURE__ */ r("thead", { children: /* @__PURE__ */ y("tr", { children: [
            /* @__PURE__ */ r("th", { scope: "col", children: "Size" }),
            qt.map((S) => /* @__PURE__ */ r("th", { scope: "col", children: S }, S))
          ] }) }),
          /* @__PURE__ */ r("tbody", { children: i.sizes.map((S, _) => /* @__PURE__ */ y("tr", { className: S === ge ? "is-chosen" : void 0, onClick: () => C(S), children: [
            /* @__PURE__ */ y("th", { scope: "row", children: [
              S,
              S === z?.size && /* @__PURE__ */ r("i", { className: "fit-match-dot", title: "Your match" })
            ] }),
            qt.map((Ne) => /* @__PURE__ */ r("td", { children: io(i.measurements[Ne][_]) }, Ne))
          ] }, S)) })
        ] }) }),
        /* @__PURE__ */ y("p", { className: "fit-note", children: [
          "Garment measurements, taken flat in ",
          v,
          ". Each piece can vary by 1\u20133 cm. Size labels are specific to this style."
        ] }),
        /* @__PURE__ */ y("details", { className: "fit-howto", children: [
          /* @__PURE__ */ r("summary", { children: "How we measure" }),
          /* @__PURE__ */ r("dl", { children: qt.map((S) => /* @__PURE__ */ y("div", { children: [
            /* @__PURE__ */ r("dt", { children: S }),
            /* @__PURE__ */ r("dd", { children: K(S) })
          ] }, S)) })
        ] }),
        /* @__PURE__ */ y("button", { type: "button", className: "fit-finder-cta", onClick: () => u("finder"), children: [
          /* @__PURE__ */ r("span", { children: "Not sure which size?" }),
          /* @__PURE__ */ y("span", { children: [
            "Compare with a ",
            R,
            " you own \u2192"
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ r("footer", { className: "fit-foot", children: /* @__PURE__ */ r("button", { type: "button", className: "fit-cta", disabled: !N.action, onClick: N.action, children: N.label }) })
    ] });
  }

  // src/components/storefront/PurchaseOptions.tsx
  function f1({ options: e, styleId: a, productName: t }) {
    let [l, o] = (0, ol.useState)(""), [u, s] = (0, ol.useState)("idle"), [f, i] = (0, ol.useState)(""), [n, g] = (0, ol.useState)(null), L = (0, ol.useRef)(!1), d = e.find((A) => A.href === l), m = u1(a);
    async function b(A) {
      if (A.preventDefault(), !(!d?.variantId || L.current)) {
        L.current = !0, s("adding"), i("");
        try {
          let p = await fetch("/cart/add.js", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ items: [{ id: d.variantId, quantity: 1 }] })
          }), c = await p.json();
          if (!p.ok) throw new Error(c.description || "This size couldn't be added. Please try again.");
          s("added"), window.dispatchEvent(new Event("wo1:cart-updated")), ff();
        } catch (p) {
          i(p instanceof Error ? p.message : "Couldn't add this item. Please try again."), s("error");
        } finally {
          L.current = !1;
        }
      }
    }
    let x = m && /* @__PURE__ */ r("button", { type: "button", className: "size-guide-link", "aria-haspopup": "dialog", onClick: () => g("chart"), children: "Size guide" });
    return /* @__PURE__ */ y(xe.Fragment, { children: [
      e.length ? /* @__PURE__ */ y("div", { className: "launch-purchase", children: [
        /* @__PURE__ */ y("div", { className: "size-block", children: [
          /* @__PURE__ */ y("fieldset", { className: "size-picker", disabled: u === "adding", children: [
            /* @__PURE__ */ y("legend", { children: [
              "Size",
              d && /* @__PURE__ */ y("span", { children: [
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
        m && /* @__PURE__ */ y("button", { type: "button", className: "fit-finder-link", "aria-haspopup": "dialog", onClick: () => g("finder"), children: [
          "Not sure? ",
          /* @__PURE__ */ r("span", { children: "Find your size" })
        ] }),
        d?.variantId ? /* @__PURE__ */ y("form", { action: "/cart/add", method: "post", onSubmit: b, children: [
          /* @__PURE__ */ r("input", { type: "hidden", name: "id", value: d.variantId }),
          /* @__PURE__ */ r("input", { type: "hidden", name: "quantity", value: "1" }),
          /* @__PURE__ */ r("button", { className: "buy-link", type: "submit", disabled: u === "adding", children: u === "adding" ? "Adding\u2026" : "Add to cart" })
        ] }) : d ? /* @__PURE__ */ r("a", { className: "buy-link", href: d.href, children: "Buy now" }) : /* @__PURE__ */ r("button", { className: "buy-link", type: "button", disabled: !0, children: "Select a size" }),
        /* @__PURE__ */ y("div", { "aria-live": "polite", children: [
          u === "added" && /* @__PURE__ */ r("p", { className: "fit-sr-only", children: "Added to cart." }),
          u === "error" && /* @__PURE__ */ r("p", { role: "alert", children: f })
        ] })
      ] }) : /* @__PURE__ */ y("div", { className: "launch-purchase", children: [
        /* @__PURE__ */ r("p", { className: "launch-status", children: "Coming soon" }),
        x
      ] }),
      m && /* @__PURE__ */ r(
        s1,
        {
          styleId: a,
          productName: t,
          availableSizes: e.map((A) => A.size),
          selectedSize: d?.size,
          view: n,
          onView: g,
          onClose: () => g(null),
          onSelect: (A) => {
            let p = e.find((c) => c.size.toUpperCase() === A.toUpperCase());
            p && (o(p.href), s("idle"));
          }
        }
      )
    ] });
  }

  // src/components/storefront/CartLink.tsx
  var wu = ne(fe());
  function i1() {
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
      o.button || o.metaKey || o.ctrlKey || o.shiftKey || o.altKey || (o.preventDefault(), ff());
    }, "aria-haspopup": "dialog", "aria-label": `Cart, ${e} ${e === 1 ? "item" : "items"}`, children: [
      "Cart",
      e > 0 ? ` (${e})` : ""
    ] }) : null;
  }

  // src/components/storefront/ClothingRail.tsx
  var lt = ne(fe());
  var hn = 0;
  function r1({ children: e, title: a, summary: t, count: l }) {
    let o = (0, lt.useRef)(null), u = (0, lt.useRef)(null), [s, f] = (0, lt.useState)({ first: 1, last: 1, start: !0, end: !1 });
    (0, lt.useLayoutEffect)(() => {
      let n = o.current;
      n && hn && (n.scrollLeft = hn);
    }, []), (0, lt.useEffect)(() => {
      let n = o.current;
      if (!n) return;
      let g = 0, L = () => {
        cancelAnimationFrame(g), g = requestAnimationFrame(() => {
          let m = n.getBoundingClientRect(), x = Array.from(n.children).map((c, w) => ({ rect: c.getBoundingClientRect(), index: w })).filter(({ rect: c }) => c.left >= m.left - 2 && c.right <= m.right + 2), A = n.scrollWidth - n.clientWidth, p = {
            first: (x[0]?.index ?? 0) + 1,
            last: (x.at(-1)?.index ?? 0) + 1,
            start: n.scrollLeft <= 2,
            end: n.scrollLeft >= A - 2
          };
          u.current?.style.setProperty("--rail-progress", String(A > 0 ? n.scrollLeft / A : 1)), u.current?.style.setProperty("--rail-window", String(Math.min(1, n.clientWidth / n.scrollWidth))), hn = n.scrollLeft, f((c) => c.first === p.first && c.last === p.last && c.start === p.start && c.end === p.end ? c : p);
        });
      };
      L(), n.addEventListener("scroll", L, { passive: !0 });
      let d = new ResizeObserver(L);
      return d.observe(n), () => {
        cancelAnimationFrame(g), n.removeEventListener("scroll", L), d.disconnect();
      };
    }, []);
    function i(n) {
      let g = o.current;
      if (!g) return;
      let L = Array.from(g.children), d = parseFloat(getComputedStyle(g).paddingLeft) || 0, m = Math.max(1, s.last - s.first + 1), b = n > 0 ? Math.min(L.length - 1, s.last) : Math.max(0, s.first - 1 - m), x = L[b];
      x && g.scrollTo({ left: x.offsetLeft - d, behavior: Rt() });
    }
    return /* @__PURE__ */ y("section", { ref: u, className: "launch-rail", "aria-labelledby": "launch-rail-title", "data-start": s.start, "data-end": s.end, children: [
      /* @__PURE__ */ y("div", { className: "rail-heading", children: [
        /* @__PURE__ */ y("div", { children: [
          /* @__PURE__ */ r("h2", { id: "launch-rail-title", children: a }),
          /* @__PURE__ */ r("p", { className: "rail-summary", children: t })
        ] }),
        /* @__PURE__ */ y("div", { className: "launch-rail-controls", children: [
          /* @__PURE__ */ y("span", { className: "rail-count", "aria-hidden": "true", children: [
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
  var Te = ne(fe());

  // src/components/storefront/rail-selection.ts
  var tw = [
    "M01-WHITE",
    "M05-LIGHT-GRAY",
    "M01-NAVY-BLUE",
    "W06-BROWN"
  ], n1 = tw.map((e) => {
    let a = pe.find((f) => f.variants.some((i) => i.sku === e));
    if (!a) throw new Error(`Rail product missing: ${e}`);
    let t = a.variants.findIndex((f) => f.sku === e), l = a.variants[t], o = l.photos.filter((f) => f.label.startsWith("Product") || f.label === "Front" || f.label === "Back"), u = o.find((f) => f.view !== "back" && !f.label.endsWith("back") && f.label !== "Back");
    if (!u) throw new Error(`Rail front image missing: ${e}`);
    let s = o.find((f) => f.view === "back" || f.label.endsWith("back") || f.label === "Back");
    return { product: a, variant: l, variantIndex: t, front: u, back: s, department: a.audience.toLowerCase() };
  });

  // src/components/storefront/StorePreferences.tsx
  var fo = ne(fe());
  var d1 = (0, fo.createContext)(null);
  function c1({ children: e }) {
    let a = (0, fo.useState)({});
    return /* @__PURE__ */ r(d1.Provider, { value: a, children: e });
  }
  function rf() {
    let e = (0, fo.useContext)(d1);
    if (!e) throw new Error("StorePreferences provider is missing");
    return e;
  }

  // src/components/storefront/GarmentRotation.tsx
  var Ca = ne(fe());
  function p1({ clip: e, view: a, moving: t }) {
    let l = (0, Ca.useRef)(null), o = (0, Ca.useRef)(null), [u, s] = (0, Ca.useState)(!1), [f, i] = (0, Ca.useState)(!1), [n, g] = (0, Ca.useState)(!1), [L, d] = (0, Ca.useState)(!0);
    (0, Ca.useEffect)(() => {
      let x = matchMedia("(prefers-reduced-motion: reduce)"), A = () => d(ba());
      A(), x.addEventListener("change", A);
      let p = new IntersectionObserver(([c]) => {
        s(c.isIntersecting);
      }, { rootMargin: "250px" });
      return l.current && p.observe(l.current), () => {
        x.removeEventListener("change", A), p.disconnect();
      };
    }, []), (0, Ca.useEffect)(() => {
      let x = o.current;
      if (!x || !f || n || !u || L || !t) return;
      let A = x.currentTime, p = Number.isFinite(x.duration) ? Math.min(e.times[a], Math.max(0, x.duration - 0.04)) : e.times[a], c = 0, w = null, h = Math.max(350, Math.min(1100, Math.abs(p - A) * 400)), M = (T) => {
        if (document.hidden) {
          x.currentTime = p;
          return;
        }
        w ?? (w = T);
        let k = Math.min(1, (T - w) / h), D = 1 - Math.pow(1 - k, 3);
        (!x.seeking || k === 1) && (x.currentTime = A + (p - A) * D), k < 1 && (c = requestAnimationFrame(M));
      };
      return c = requestAnimationFrame(M), () => cancelAnimationFrame(c);
    }, [e, a, t, u, f, n, L]);
    let m = !L && t && !n, b = { "--garment-scale": e.scale ?? 1 };
    return /* @__PURE__ */ y("span", { className: "garment-rotation", ref: l, style: b, "data-ready": f && m, children: [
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
            g(!0), i(!1);
          }
        }
      )
    ] });
  }

  // src/components/storefront/hanger-clips.ts
  var gn = {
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
  var lw = n1.filter((e) => gn[e.variant.sku]);
  function ow(e) {
    return e ? Math.sign(e) * Math.max(0.45, 1 - (Math.abs(e) - 1) * 0.1) : 0;
  }
  function m1() {
    let [, e] = rf(), a = so(), t = (0, Te.useMemo)(() => lw.filter((h) => a(h.product)).map((h, M) => ({ ...h, key: M })), [a]), [l, o] = (0, Te.useState)(null), [u, s] = (0, Te.useState)(null), [f, i] = (0, Te.useState)(!1), n = (0, Te.useRef)(null), g = (0, Te.useRef)(null), L = (0, Te.useRef)([]), d = (0, Te.useRef)(null), m = (0, Te.useRef)(null), b = (0, Te.useRef)(0), x = (0, Te.useRef)(!1), A = l == null ? null : t[l];
    (0, Te.useLayoutEffect)(() => {
      let h = n.current;
      h && (h.scrollLeft = (h.scrollWidth - h.clientWidth) / 2);
    }, []), (0, Te.useEffect)(() => (i(matchMedia("(hover: none)").matches), () => cancelAnimationFrame(b.current)), []);
    function p(h, M = Rt()) {
      let T = L.current[h], k = n.current;
      if (!T || !k) return;
      let D = T.getBoundingClientRect(), B = k.getBoundingClientRect();
      k.scrollTo({ left: k.scrollLeft + D.left - B.left - (B.width - D.width) / 2, behavior: M });
    }
    function c(h) {
      let M = t[h];
      o(h), s(h), p(h), e((T) => ({ ...T, [M.product.id]: M.variantIndex })), window.setTimeout(() => g.current?.click(), ba() ? 0 : 650);
    }
    function w(h, M = !1) {
      o(h), p(h), M && L.current[h]?.focus({ preventScroll: !0 });
    }
    return /* @__PURE__ */ y("section", { id: "on-the-rail", className: "clothing-rail shoot-rail", "aria-labelledby": "hanger-rail-title", "data-opening": u != null, "data-turned": l != null, children: [
      /* @__PURE__ */ y("div", { className: "rail-heading", children: [
        /* @__PURE__ */ y("div", { children: [
          /* @__PURE__ */ r("h2", { id: "hanger-rail-title", children: "On the rail" }),
          /* @__PURE__ */ r("p", { className: "rail-summary", children: "Court essentials. Everyday layers." })
        ] }),
        /* @__PURE__ */ y("nav", { "aria-label": "Shop collections", children: [
          /* @__PURE__ */ r(V, { href: "/men", children: "Men" }),
          /* @__PURE__ */ r(V, { href: "/women", children: "Women" })
        ] })
      ] }),
      /* @__PURE__ */ r(
        "div",
        {
          className: "rail-viewport",
          ref: n,
          onPointerDown: (h) => {
            h.pointerType === "touch" || h.button !== 0 || (cancelAnimationFrame(b.current), m.current = { id: h.pointerId, x: h.clientX, scroll: h.currentTarget.scrollLeft, moved: !1, lastX: h.clientX, lastT: h.timeStamp, velocity: 0 });
          },
          onPointerMove: (h) => {
            let M = !d.current || d.current.x !== h.clientX || d.current.y !== h.clientY;
            d.current = { x: h.clientX, y: h.clientY };
            let T = m.current;
            if (!T || T.id !== h.pointerId || !M) return;
            let k = h.clientX - T.x;
            if (!T.moved && Math.abs(k) < 6) return;
            T.moved || (T.moved = !0, h.currentTarget.setPointerCapture(h.pointerId), h.currentTarget.dataset.dragging = "true", o(null));
            let D = Math.max(1, h.timeStamp - T.lastT);
            T.velocity = T.velocity * 0.6 + (h.clientX - T.lastX) / D * 0.4, T.lastX = h.clientX, T.lastT = h.timeStamp, h.currentTarget.scrollLeft = T.scroll - k;
          },
          onPointerUp: (h) => {
            let M = m.current, T = h.currentTarget;
            if (m.current = null, T.dataset.dragging = "false", !M?.moved || (x.current = !0, window.setTimeout(() => {
              x.current = !1;
            }, 0), ba())) return;
            let k = M.velocity * 16, D = () => {
              Math.abs(k) < 0.4 || (T.scrollLeft -= k, k *= 0.94, b.current = requestAnimationFrame(D));
            };
            b.current = requestAnimationFrame(D);
          },
          onPointerCancel: (h) => {
            m.current = null, h.currentTarget.dataset.dragging = "false";
          },
          onPointerLeave: () => {
            d.current = null, u == null && !m.current && o(null);
          },
          children: /* @__PURE__ */ y("div", { className: "shoot-rail-track", children: [
            /* @__PURE__ */ r("div", { className: "clothes-bar", "aria-hidden": "true" }),
            t.map((h) => {
              let { product: M, variant: T, key: k } = h, D = l === k;
              return /* @__PURE__ */ r(
                "button",
                {
                  "data-product": M.id,
                  ref: (B) => {
                    L.current[k] = B;
                  },
                  className: "shoot-rail-item",
                  "data-video": "true",
                  "aria-pressed": D,
                  "aria-label": `${M.name}, ${T.name}`,
                  tabIndex: (l ?? 0) === k ? 0 : -1,
                  onClick: () => {
                    if (!(x.current || u != null)) {
                      if (f && !D) {
                        o(k);
                        return;
                      }
                      c(k);
                    }
                  },
                  onPointerMove: (B) => {
                    let C = d.current;
                    B.pointerType !== "mouse" || D || m.current?.moved || u != null || C && C.x === B.clientX && C.y === B.clientY || o(k);
                  },
                  onFocus: (B) => {
                    u == null && !D && B.currentTarget.matches(":focus-visible") && w(k);
                  },
                  onKeyDown: (B) => {
                    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(B.key)) return;
                    B.preventDefault();
                    let C = t.length;
                    w(B.key === "Home" ? 0 : B.key === "End" ? C - 1 : (k + (B.key === "ArrowRight" ? 1 : -1) + C) % C, !0);
                  },
                  style: { "--rail-part": l == null ? 0 : ow(k - l) },
                  children: /* @__PURE__ */ r(p1, { clip: gn[T.sku], view: D ? "front" : "side", moving: !0 })
                },
                M.id + T.sku
              );
            })
          ] })
        }
      ),
      /* @__PURE__ */ y("div", { className: "rail-caption", "aria-live": "polite", children: [
        A ? /* @__PURE__ */ y("p", { children: [
          A.product.name,
          /* @__PURE__ */ y("span", { children: [
            A.variant.name,
            " \xB7 ",
            f ? "Tap again to explore" : "Click to explore"
          ] })
        ] }) : /* @__PURE__ */ r("p", { className: "rail-hint", children: f ? "Swipe the rail \xB7 Tap to turn" : "Drag the rail \xB7 Hover to turn \xB7 Click to explore" }),
        A && /* @__PURE__ */ r(
          V,
          {
            ref: g,
            "data-rail-product": !0,
            className: "rail-open",
            href: `/product/${A.department}/${A.product.id}`,
            onClick: () => e((h) => ({ ...h, [A.product.id]: A.variantIndex })),
            children: "View product"
          }
        )
      ] })
    ] });
  }

  // src/components/storefront/HeroIntro.tsx
  var qe = ne(fe());
  var h1 = "wo1-studio-hero-v1", uw = "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4", g1 = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", L1 = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112";
  function w1() {
    let e = (0, qe.useRef)(null), a = (0, qe.useRef)(null), [t, l] = (0, qe.useState)(!1), [o, u] = (0, qe.useState)(!1), [s, f] = (0, qe.useState)(!1), [i, n] = (0, qe.useState)(!1), [g, L] = (0, qe.useState)(!1), [d, m] = (0, qe.useState)(!0), [b, x] = (0, qe.useState)(!1), [A, p] = (0, qe.useState)(!1), [c, w] = (0, qe.useState)(!0), [h, M] = (0, qe.useState)(!1);
    (0, qe.useEffect)(() => {
      let k = matchMedia("(prefers-reduced-motion: reduce)"), D = !1;
      try {
        D = sessionStorage.getItem(h1) === "seen";
      } catch {
      }
      new URLSearchParams(location.search).get("intro") === "replay" && (D = !1), f(D), u(!D);
      let B = () => l(!ba()), C = () => w(!document.hidden), O = () => M(!document.documentElement.hasAttribute("data-arrival"));
      B(), C(), O();
      let z = new Image();
      z.src = L1, k.addEventListener("change", B), document.addEventListener("visibilitychange", C);
      let Ue = new MutationObserver(O);
      Ue.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-arrival"] });
      let ge = new IntersectionObserver(([ka]) => p(ka.isIntersecting), { threshold: 0.15 });
      return e.current && ge.observe(e.current), () => {
        k.removeEventListener("change", B), document.removeEventListener("visibilitychange", C), Ue.disconnect(), ge.disconnect();
      };
    }, []), (0, qe.useEffect)(() => {
      let k = a.current;
      if (!(!k || !g)) {
        if (t && d && A && c && h) {
          let D = !1;
          return k.play().catch(() => {
            D || m(!1);
          }), () => {
            D = !0, k.pause();
          };
        }
        k.pause();
      }
    }, [t, d, A, c, h, g]);
    function T() {
      f(!1), n(!1), L(!1), u(!0), m(!0);
    }
    return /* @__PURE__ */ y("div", { className: "hero-intro", ref: e, children: [
      /* @__PURE__ */ r("img", { className: "hero-intro-still", src: s ? L1 : g1, alt: "", "aria-hidden": "true", fetchPriority: "high" }),
      o && t && !i && /* @__PURE__ */ r(
        "video",
        {
          ref: a,
          className: "hero-intro-video",
          src: uw,
          muted: !0,
          playsInline: !0,
          preload: "auto",
          poster: g1,
          "aria-hidden": "true",
          tabIndex: -1,
          onCanPlay: () => L(!0),
          onPlaying: () => {
            x(!0);
            try {
              sessionStorage.setItem(h1, "seen");
            } catch {
            }
          },
          onPause: () => x(!1),
          onEnded: () => {
            x(!1), m(!1), f(!0), u(!1), L(!1);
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
          disabled: !g && !s,
          onClick: () => s ? T() : m((k) => !k),
          "aria-label": s ? "Replay studio introduction" : b ? "Pause studio introduction" : "Play studio introduction",
          children: s ? "Replay intro" : b ? "Pause intro" : g ? "Play intro" : "Intro loading"
        }
      )
    ] });
  }

  // src/components/storefront/assets.json
  var y1 = {
    court: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-court.jpg?v=1796001113",
    logo: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-logo.png?v=1796001112"
  };

  // src/components/storefront/Storefront.tsx
  var Ia = (e) => ({ men: "Men", women: "Women", unisex: "Unisex" })[e] || e, b1 = (e, a) => `/product/${a}/${e.id}`, ul = (e, a) => `/${e}${a ? "/" + encodeURIComponent(a) : ""}`;
  function Ln({ src: e, alt: a, eager: t = !1, className: l }) {
    return /* @__PURE__ */ r("img", { src: e, alt: a, className: l, loading: t ? "eager" : "lazy", decoding: "async" });
  }
  function x1(e) {
    e?.naturalWidth && (e.naturalWidth / e.naturalHeight < 0.9 ? e.dataset.photo = "" : delete e.dataset.photo);
  }
  function S1({ src: e, alt: a, className: t }) {
    return /* @__PURE__ */ r("img", { ref: x1, onLoad: (l) => x1(l.currentTarget), src: e, alt: a, className: t, loading: "lazy", decoding: "async" }, e);
  }
  function v1({ children: e }) {
    return /* @__PURE__ */ y("nav", { className: "breadcrumb", "aria-label": "Breadcrumb", children: [
      /* @__PURE__ */ r(V, { href: "/", children: "Home" }),
      /* @__PURE__ */ r("span", { "aria-hidden": "true", children: "/" }),
      e
    ] });
  }
  function C1(e, a, t) {
    return `${e.name}, ${a.name}${t ? `, ${t}` : ""}`;
  }
  var I1 = null, fw = pe.find((e) => e.styleId === "w03"), iw = pe.find((e) => e.styleId === "w04");
  function wn({ buyOptions: e = [] }) {
    let a = Ch(), t = tn(), l = Bh(a, t), o = a.split("/").filter(Boolean).map((v) => {
      try {
        return decodeURIComponent(v);
      } catch {
        return v;
      }
    }), u = o[0] || "home", [s, f] = rf(), i = s.tankLogo === 1 ? "w04" : "w03", [n, g] = (0, ze.useState)(null), [L, d] = (0, ze.useState)(null), m = (0, ze.useCallback)(() => d(null), []), [b, x] = (0, ze.useState)(!1), A = so(), p = A(fw) && A(iw), c = (v) => A(v) && !(p && v.styleId === "w04");
    (0, ze.useEffect)(() => {
      let v = () => x(window.scrollY > 24);
      return v(), window.addEventListener("scroll", v, { passive: !0 }), () => window.removeEventListener("scroll", v);
    }, [a]);
    let w = (0, ze.useRef)(null), h = (0, ze.useRef)(null), M = (0, ze.useRef)(null), T = (0, ze.useRef)(null), k = (0, ze.useRef)(!1), D = (v) => u === "product" && v.id === o[2] && n?.path === a ? n.index : s[v.id] ?? 0, B = (v) => v.variants[D(v)], C = (v, R) => {
      u === "product" ? g({ path: a, index: R }) : f((K) => ({ ...K, [v.id]: R }));
    };
    (0, ze.useEffect)(() => {
      d(null), g(null);
      let v = I1;
      if (I1 = a, v && v !== a) {
        let R = v.startsWith("/product/") ? Array.from(w.current?.querySelectorAll("a[href]") ?? []).filter((U) => U.getAttribute("data-store-route") === v) : [];
        (R.find((U) => U.closest("h2")) ?? R[0] ?? w.current)?.focus({ preventScroll: !0 });
      }
    }, [a]);
    let O = u === "product" ? pe.find((v) => v.id === o[2]) : void 0, z = O ? B(O).sku : void 0;
    (0, ze.useEffect)(() => {
      if (!O) return;
      let v = O.variants.find((U) => U.sku === z), R = [v && Jr(v), ...O.variants.filter((U) => U !== v).map((U) => U.image)].flatMap((U) => typeof U == "string" ? [U] : []), K = window.setTimeout(() => R.forEach((U) => {
        let ee = new Image();
        ee.decoding = "async", ee.src = U;
      }), 250);
      return () => clearTimeout(K);
    }, [O, z]), (0, ze.useEffect)(() => {
      let v = (K) => {
        h.current?.contains(K.target) || d(null);
      }, R = (K) => {
        K.key === "Escape" && (d(null), h.current?.contains(document.activeElement) && (k.current = !0, T.current?.focus(), k.current = !1));
      };
      return document.addEventListener("pointerdown", v), document.addEventListener("focusin", v), document.addEventListener("keydown", R), new URLSearchParams(location.search).get("motion") === "reduce" && document.documentElement.classList.add("reduced"), () => {
        document.removeEventListener("pointerdown", v), document.removeEventListener("focusin", v), document.removeEventListener("keydown", R), document.documentElement.classList.remove("reduced");
      };
    }, []);
    function Ue(v) {
      return /* @__PURE__ */ r("div", { className: "swatches", role: "group", "aria-label": `${v.name} colours`, children: v.variants.map((R, K) => /* @__PURE__ */ r("button", { className: "swatch", "aria-label": R.name, title: R.name, "aria-pressed": D(v) === K, style: { "--colour": R.hex }, onClick: () => C(v, K), children: /* @__PURE__ */ r("i", {}) }, R.name)) });
    }
    function ge(v, R) {
      let K = p && v.styleId === "w03", U = K ? pe.find((N) => N.styleId === i) : v, ee = B(U), j = Jr(ee);
      return /* @__PURE__ */ y("article", { className: "product-card", "data-product": v.id, children: [
        /* @__PURE__ */ y(V, { className: `picture${j ? " has-back" : ""}`, href: b1(U, R), children: [
          /* @__PURE__ */ r(S1, { src: ee.image, alt: C1(U, ee, j ? "front" : void 0) }),
          j && /* @__PURE__ */ r(S1, { className: "card-back", src: j, alt: "" })
        ] }),
        /* @__PURE__ */ r("h2", { children: /* @__PURE__ */ r(V, { href: b1(U, R), children: U.name }) }),
        /* @__PURE__ */ r("p", { className: "card-category", children: U.categoryLabel }),
        /* @__PURE__ */ r("p", { className: "card-price", children: eo(U.price) }),
        /* @__PURE__ */ y("p", { className: "card-colour", children: [
          ee.name,
          /* @__PURE__ */ r("span", { "aria-hidden": "true", children: " \xB7 " }),
          U.variants.length,
          " colours"
        ] }),
        K ? /* @__PURE__ */ r("div", { className: "treatment-options", role: "group", "aria-label": "Tank logo", children: ["w03", "w04"].map((N) => /* @__PURE__ */ r("button", { "aria-pressed": i === N, onClick: () => {
          let S = pe.find((_) => _.styleId === N);
          f((_) => ({ ..._, tankLogo: N === "w04" ? 1 : 0, [S.id]: Math.max(0, S.variants.findIndex((Ne) => Ne.name === ee.name)) }));
        }, children: N === "w03" ? "Wordmark" : "Logo" }, N)) }) : null,
        Ue(U)
      ] }, v.id);
    }
    function ka() {
      let v = pe.filter(A), R = pe.filter(c);
      return /* @__PURE__ */ y(xe.Fragment, { children: [
        /* @__PURE__ */ y("section", { id: "top", className: "hero", children: [
          /* @__PURE__ */ r(w1, {}),
          /* @__PURE__ */ y("div", { className: "hero-caption", children: [
            /* @__PURE__ */ y("div", { className: "hero-title", children: [
              /* @__PURE__ */ r("p", { className: "hero-eyebrow", children: "Collection 001 \xB7 Padel apparel" }),
              /* @__PURE__ */ r("h1", { children: "WON OF ONE" })
            ] }),
            /* @__PURE__ */ y("nav", { className: "hero-links", "aria-label": "Shop apparel", children: [
              /* @__PURE__ */ r(V, { href: "/men", children: "Shop men" }),
              /* @__PURE__ */ r(V, { href: "/women", children: "Shop women" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ r(m1, {}),
        /* @__PURE__ */ r(r1, { title: "Shop Collection 001", count: R.length, summary: /* @__PURE__ */ y(xe.Fragment, { children: [
          v.length,
          " styles \xB7 ",
          v.reduce((K, U) => K + U.variants.length, 0),
          " colourways"
        ] }), children: R.map((K) => ge(K, K.audience.toLowerCase())) }),
        /* @__PURE__ */ r("section", { className: "category-stories", "aria-label": "Shop by category", children: [["men-s-athletic-t-shirt", "Black", "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-front.webp?v=1796001112"], ["women-s-lycra-high-waisted-leggings", "Black", void 0]].map(([K, U, ee]) => {
          let j = pe.find((_) => _.id === K);
          if (!j || !A(j)) return null;
          let N = ul(j.audience.toLowerCase(), j.category), S = j.variants.find((_) => _.name === U) ?? j.variants[0];
          return /* @__PURE__ */ y("article", { className: "category-story", "data-product": j.id, children: [
            /* @__PURE__ */ r(V, { className: "story-image", href: N, tabIndex: -1, "aria-hidden": "true", children: /* @__PURE__ */ r(Ln, { src: ee ?? S.image, alt: "" }) }),
            /* @__PURE__ */ y("div", { className: "story-caption", children: [
              /* @__PURE__ */ r("h2", { children: j.category }),
              /* @__PURE__ */ y(V, { href: N, children: [
                "Shop ",
                j.audience.toLowerCase(),
                "\u2019s ",
                j.category.toLowerCase()
              ] })
            ] })
          ] }, j.id);
        }) })
      ] });
    }
    function qt({ dept: v, category: R }) {
      let K = Js(v, A), U = Qs(v, A).filter((N) => !R || N.category === R), ee = U.filter((N) => N.audience !== "Unisex"), j = U.filter((N) => N.audience === "Unisex");
      return /* @__PURE__ */ y("section", { className: "collection", children: [
        /* @__PURE__ */ r(v1, { children: R ? /* @__PURE__ */ y(xe.Fragment, { children: [
          /* @__PURE__ */ r(V, { href: `/${v}`, children: Ia(v) }),
          /* @__PURE__ */ r("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ r("span", { "aria-current": "page", children: R })
        ] }) : /* @__PURE__ */ r("span", { "aria-current": "page", children: Ia(v) }) }),
        /* @__PURE__ */ y("div", { className: "collection-heading", children: [
          /* @__PURE__ */ r("h1", { children: R || Ia(v) }),
          /* @__PURE__ */ r("p", { children: ee.length && j.length ? `${ee.length} styles \xB7 ${j.length} unisex` : `${U.length} ${U.length === 1 ? "style" : "styles"}` })
        ] }),
        /* @__PURE__ */ y("nav", { className: "categories", "aria-label": `${Ia(v)} categories`, children: [
          /* @__PURE__ */ y(V, { href: `/${v}`, "aria-current": R ? void 0 : "page", children: [
            "All ",
            v
          ] }),
          K.map((N) => /* @__PURE__ */ r(V, { href: ul(v, N), "aria-current": N === R ? "page" : void 0, children: N }, N))
        ] }),
        /* @__PURE__ */ r("label", { className: "mobile-filter", children: /* @__PURE__ */ y("select", { "aria-label": `${Ia(v)} category`, value: ul(v, R), onChange: (N) => {
          t.push(N.target.value, { scroll: !1 });
        }, children: [
          /* @__PURE__ */ y("option", { value: `/${v}`, children: [
            "All ",
            v
          ] }),
          K.map((N) => /* @__PURE__ */ r("option", { value: ul(v, N), children: N }, N))
        ] }) }),
        ee.length > 0 && /* @__PURE__ */ r("div", { className: "products", children: ee.filter(c).map((N) => ge(N, v)) }),
        j.length > 0 && /* @__PURE__ */ y("section", { className: `boxy-collection${ee.length ? " has-preceding-styles" : ""}`, "aria-labelledby": "boxy-collection-title", children: [
          /* @__PURE__ */ y("div", { className: "boxy-collection-heading", children: [
            /* @__PURE__ */ y("div", { children: [
              /* @__PURE__ */ r("p", { className: "hero-eyebrow", children: "Unisex" }),
              /* @__PURE__ */ r("h2", { id: "boxy-collection-title", children: "Boxy tees" })
            ] }),
            /* @__PURE__ */ r("p", { children: "Two styles. Made for everyone." })
          ] }),
          /* @__PURE__ */ r("div", { className: "products boxy-products", children: j.map((N) => ge(N, v)) })
        ] })
      ] });
    }
    function io({ p: v, dept: R }) {
      let K = `/${R}`, U = ul(R, v.category), ee = B(v), j = ee.photos, N = (Zs(R) ? Qs(R, A) : pe).filter((S) => c(S) && S.styleId !== v.styleId && !(v.styleId === "w04" && S.styleId === "w03")).slice(0, 4);
      return /* @__PURE__ */ y("section", { className: "product-page", children: [
        /* @__PURE__ */ y(v1, { children: [
          /* @__PURE__ */ r(V, { href: K, children: Ia(R) }),
          /* @__PURE__ */ r("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ r(V, { href: U, children: v.category })
        ] }),
        /* @__PURE__ */ y("div", { className: "product-layout product-layout--split", children: [
          /* @__PURE__ */ r("div", { className: `product-gallery${j.length > 1 ? " has-many" : ""}`, role: "group", "aria-label": `${v.name}, ${ee.name} photos`, children: j.map((S, _) => /* @__PURE__ */ r("figure", { className: `product-photo${/^product/i.test(S.label) ? " is-product" : ""}`, children: /* @__PURE__ */ r(Ln, { src: S.src, alt: C1(v, ee, S.label), eager: _ < 2 }) }, S.src)) }),
          /* @__PURE__ */ y("div", { className: "product-info", children: [
            /* @__PURE__ */ y("p", { className: "product-eyebrow", children: [
              /* @__PURE__ */ r(V, { href: K, children: Ia(R) }),
              /* @__PURE__ */ r("span", { "aria-hidden": "true", children: " \xB7 " }),
              /* @__PURE__ */ r(V, { href: U, children: v.category })
            ] }),
            /* @__PURE__ */ r("h1", { className: "product-name", children: v.name.replace(/^won of one\s+/i, "") }),
            /* @__PURE__ */ r("p", { className: "detail-price", children: eo(v.price) }),
            /* @__PURE__ */ y("p", { className: "chosen", children: [
              /* @__PURE__ */ r("span", { children: "Colour" }),
              " ",
              ee.name
            ] }),
            Ue(v),
            /* @__PURE__ */ r(f1, { styleId: v.styleId, productName: v.name, options: e.filter((S) => S.colour.toLowerCase() === ee.name.toLowerCase()) }, ee.sku),
            /* @__PURE__ */ y("div", { className: "product-sections", children: [
              /* @__PURE__ */ y("details", { children: [
                /* @__PURE__ */ r("summary", { children: "Details" }),
                /* @__PURE__ */ y("ul", { children: [
                  /* @__PURE__ */ r("li", { children: v.categoryLabel }),
                  /* @__PURE__ */ y("li", { children: [
                    "Colour: ",
                    ee.name
                  ] }),
                  /* @__PURE__ */ y("li", { children: [
                    "Style: ",
                    ee.sku
                  ] }),
                  /* @__PURE__ */ r("li", { children: "Produced and shipped by our manufacturing partner." })
                ] })
              ] }),
              /* @__PURE__ */ y("details", { children: [
                /* @__PURE__ */ r("summary", { children: "Shipping & returns" }),
                /* @__PURE__ */ r("p", { children: "Shipping is calculated at checkout. Orders may ship from outside Canada, and delivery times shown at checkout are estimates." }),
                /* @__PURE__ */ y("p", { children: [
                  "If an item arrives faulty, damaged or wrong, email ",
                  /* @__PURE__ */ r("a", { href: "mailto:support@wonof1.com", children: "support@wonof1.com" }),
                  " within 14 days of delivery and we\u2019ll send a replacement or a refund. We don\u2019t accept change-of-mind returns, including the wrong size, so please check the size guide first."
                ] }),
                /* @__PURE__ */ r("p", { children: /* @__PURE__ */ r(V, { href: "/pages/terms", children: "Full terms" }) })
              ] })
            ] })
          ] })
        ] }),
        N.length > 0 && /* @__PURE__ */ y("section", { className: "related-products", "aria-labelledby": "related-title", children: [
          /* @__PURE__ */ r("h2", { id: "related-title", children: "You may also like" }),
          /* @__PURE__ */ r("div", { className: "products", children: N.map((S) => ge(S, R)) })
        ] })
      ] });
    }
    let sl;
    if (Zs(u)) sl = qt({ dept: u, category: o[1] });
    else if (u === "product") {
      let v = pe.find((R) => R.id === o[2]);
      v && (sl = io({ p: v, dept: o[1] }));
    } else u === "home" && (sl = ka());
    return /* @__PURE__ */ y(xe.Fragment, { children: [
      /* @__PURE__ */ r("a", { className: "skip", href: "#main", children: "Skip to content" }),
      u !== "home" && /* @__PURE__ */ r("div", { className: "strip" }),
      /* @__PURE__ */ y("div", { ref: h, onClickCapture: l, className: `site-navigation${u === "home" ? " home-navigation" : ""}${b ? " is-scrolled" : ""}`, onPointerLeave: () => {
        window.innerWidth > 650 && d(null);
      }, children: [
        /* @__PURE__ */ r(Oh, {}),
        /* @__PURE__ */ y("header", { className: "header", children: [
          /* @__PURE__ */ r("svg", { width: "0", height: "0", "aria-hidden": "true", style: { position: "absolute" }, children: /* @__PURE__ */ r("defs", { children: /* @__PURE__ */ y("filter", { id: "header-white-mark", colorInterpolationFilters: "sRGB", children: [
            /* @__PURE__ */ r("feColorMatrix", { type: "matrix", values: "0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.2126 -0.7152 -0.0722 0 1" }),
            /* @__PURE__ */ r("feComposite", { in2: "SourceGraphic", operator: "in" })
          ] }) }) }),
          /* @__PURE__ */ r("button", { className: "menu-button", "aria-expanded": L === "all", "aria-haspopup": "dialog", onClick: (v) => {
            T.current = v.currentTarget, d(L ? null : "all");
          }, children: "Menu" }),
          /* @__PURE__ */ r("nav", { className: "main-nav", "aria-label": "Shop", children: du.map((v) => /* @__PURE__ */ r(V, { href: `/${v}`, "aria-expanded": L === v, "aria-controls": "menu", onPointerEnter: (R) => {
            R.pointerType === "mouse" && (T.current = R.currentTarget, d(v));
          }, onFocus: (R) => {
            !k.current && window.innerWidth > 650 && (T.current = R.currentTarget, d(v));
          }, onKeyDown: (R) => {
            R.key === "ArrowDown" && (R.preventDefault(), T.current = R.currentTarget, d(v), requestAnimationFrame(() => M.current?.querySelector("a")?.focus()));
          }, onClick: () => d(null), children: Ia(v) }, v)) }),
          /* @__PURE__ */ r(V, { className: "brand", href: "/#top", "aria-label": "WON OF ONE home", onPointerEnter: () => d(null), onClick: (v) => {
            v.defaultPrevented || v.metaKey || v.ctrlKey || v.shiftKey || v.altKey || (d(null), u === "home" ? (v.preventDefault(), window.scrollTo({ top: 0, behavior: Rt() })) : (v.preventDefault(), Th(() => t.push("/#top", { scroll: !1 }))));
          }, children: /* @__PURE__ */ r(Ln, { src: y1.logo, alt: "WON OF ONE", eager: !0 }) }),
          /* @__PURE__ */ r("nav", { className: "edition-nav", onPointerEnter: () => d(null), children: /* @__PURE__ */ r(i1, {}) })
        ] }),
        /* @__PURE__ */ r("div", { ref: M, id: "menu", className: "menu", hidden: !L || L === "all", onClick: () => d(null), children: (L === "all" ? du : L ? [L] : []).map((v) => /* @__PURE__ */ y("nav", { "aria-label": `${Ia(v)} categories`, children: [
          L === "all" && /* @__PURE__ */ r("strong", { children: /* @__PURE__ */ r(V, { href: `/${v}`, children: Ia(v) }) }),
          /* @__PURE__ */ y(V, { href: `/${v}`, children: [
            "Shop all ",
            v
          ] }),
          Js(v, A).map((R) => /* @__PURE__ */ r(V, { href: ul(v, R), children: R }, R))
        ] }, v)) }),
        /* @__PURE__ */ r(jh, { open: L === "all", close: m, groups: du.map((v) => ({ label: Ia(v), href: `/${v}`, links: Js(v, A).map((R) => ({ label: R, href: ul(v, R) })) })) })
      ] }),
      /* @__PURE__ */ r("main", { id: "main", ref: w, tabIndex: -1, onClickCapture: l, children: sl }),
      /* @__PURE__ */ r(Kh, {}),
      /* @__PURE__ */ r(a1, {}),
      u === "home" && /* @__PURE__ */ r(Zh, {}),
      /* @__PURE__ */ y("footer", { className: "live-footer", children: [
        /* @__PURE__ */ r("span", { children: "WO1 \xB7 WON OF ONE" }),
        /* @__PURE__ */ y("nav", { "aria-label": "Legal", children: [
          /* @__PURE__ */ r("a", { href: "/pages/privacy", children: "Privacy" }),
          /* @__PURE__ */ r("a", { href: "/pages/terms", children: "Terms" })
        ] }),
        /* @__PURE__ */ y("span", { children: [
          "\xA9 ",
          (/* @__PURE__ */ new Date()).getFullYear()
        ] })
      ] })
    ] });
  }

  // shopify/runtime/client.tsx
  var nf = document.getElementById("wo1-storefront");
  function rw() {
    let [e, a] = (0, Ht.useState)(nf?.dataset.path || "/"), [t, l] = (0, Ht.useState)({ path: "", options: [] }), o = (0, Ht.useMemo)(() => ({ push(u, s) {
      let f = new URL($r(u), location.origin);
      history.pushState(null, "", f);
      let i = en(f);
      a(i), s?.scroll !== !1 && window.scrollTo({ top: 0, behavior: "instant" }), f.hash && requestAnimationFrame(() => document.getElementById(f.hash.slice(1))?.scrollIntoView());
    } }), []);
    return (0, Ht.useEffect)(() => {
      let u = () => a(en(new URL(location.href)));
      return u(), window.addEventListener("popstate", u), () => window.removeEventListener("popstate", u);
    }, []), (0, Ht.useEffect)(() => {
      let u = pe.find((f) => f.id === e.split("/")[3]);
      if (document.title = u ? `${u.name} | WON OF ONE` : `${e === "/" ? "WON OF ONE" : e.split("/")[1].replace(/^./, (f) => f.toUpperCase()) + " | WON OF ONE"}`, !u) return;
      let s = new AbortController();
      return fetch(`/products/${encodeURIComponent(u.id)}.js`, { signal: s.signal, headers: { Accept: "application/json" } }).then(async (f) => {
        if (!f.ok) return [];
        let i = await f.json(), n = i.options.map((d) => typeof d == "string" ? d : d.name), g = n.findIndex((d) => /^(color|colour)$/i.test(d)), L = n.findIndex((d) => /^size$/i.test(d));
        return g < 0 || L < 0 || window.Shopify?.currency?.active !== "CAD" ? [] : i.variants.filter((d) => d.available && d.price === u.price).map((d) => ({ colour: d.options[g], size: d.options[L], href: `/cart/${d.id}:1`, variantId: d.id }));
      }).then((f) => l({ path: e, options: f })).catch((f) => {
        f.name !== "AbortError" && l({ path: e, options: [] });
      }), () => s.abort();
    }, [e]), /* @__PURE__ */ r(vh, { path: e, router: o, children: /* @__PURE__ */ r(c1, { children: /* @__PURE__ */ r(wn, { buyOptions: t.path === e ? t.options : [] }) }) });
  }
  var k1 = nf?.dataset.listed?.split(",").filter(Boolean);
  k1?.length && Jh(k1);
  nf && (0, A1.hydrateRoot)(nf, /* @__PURE__ */ r(rw, {}));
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
