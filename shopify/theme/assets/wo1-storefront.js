"use strict";
(() => {
  var r1 = Object.create;
  var nd = Object.defineProperty;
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
        !p1.call(e, o) && o !== t && nd(e, o, { get: () => a[o], enumerable: !(l = d1(a, o)) || l.enumerable });
    return e;
  };
  var he = (e, a, t) => (t = e != null ? r1(c1(e)) : {}, m1(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    a || !e || !e.__esModule ? nd(t, "default", { value: e, enumerable: !0 }) : t,
    e
  ));

  // node_modules/react/cjs/react.production.js
  var Sd = ya((O) => {
    "use strict";
    var uf = /* @__PURE__ */ Symbol.for("react.transitional.element"), h1 = /* @__PURE__ */ Symbol.for("react.portal"), g1 = /* @__PURE__ */ Symbol.for("react.fragment"), L1 = /* @__PURE__ */ Symbol.for("react.strict_mode"), y1 = /* @__PURE__ */ Symbol.for("react.profiler"), x1 = /* @__PURE__ */ Symbol.for("react.consumer"), w1 = /* @__PURE__ */ Symbol.for("react.context"), b1 = /* @__PURE__ */ Symbol.for("react.forward_ref"), S1 = /* @__PURE__ */ Symbol.for("react.suspense"), C1 = /* @__PURE__ */ Symbol.for("react.memo"), gd = /* @__PURE__ */ Symbol.for("react.lazy"), v1 = /* @__PURE__ */ Symbol.for("react.activity"), cd = Symbol.iterator;
    function I1(e) {
      return e === null || typeof e != "object" ? null : (e = cd && e[cd] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var Ld = {
      isMounted: function() {
        return !1;
      },
      enqueueForceUpdate: function() {
      },
      enqueueReplaceState: function() {
      },
      enqueueSetState: function() {
      }
    }, yd = Object.assign, xd = {};
    function ol(e, a, t) {
      this.props = e, this.context = a, this.refs = xd, this.updater = t || Ld;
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
    function wd() {
    }
    wd.prototype = ol.prototype;
    function sf(e, a, t) {
      this.props = e, this.context = a, this.refs = xd, this.updater = t || Ld;
    }
    var ff = sf.prototype = new wd();
    ff.constructor = sf;
    yd(ff, ol.prototype);
    ff.isPureReactComponent = !0;
    var pd = Array.isArray;
    function of() {
    }
    var J = { H: null, A: null, T: null, S: null }, bd = Object.prototype.hasOwnProperty;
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
    var md = /\/+/g;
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
              case gd:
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
        return o = o(e), s = l === "" ? "." + lf(e, 0) : l, pd(o) ? (t = "", s != null && (t = s.replace(md, "$&/") + "/"), ll(o, a, t, "", function(r) {
          return r;
        })) : o != null && (df(o) && (o = k1(
          o,
          t + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(
            md,
            "$&/"
          ) + "/") + s
        )), a.push(o)), 1;
      s = 0;
      var f = l === "" ? "." : l + ":";
      if (pd(e))
        for (var i = 0; i < e.length; i++)
          l = e[i], u = f + lf(l, i), s += ll(
            l,
            a,
            t,
            u,
            o
          );
      else if (i = I1(e), typeof i == "function")
        for (e = i.call(e), i = 0; !(l = e.next()).done; )
          l = l.value, u = f + lf(l, i++), s += ll(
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
    var hd = typeof reportError == "function" ? reportError : function(e) {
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
    O.Suspense = S1;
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
      var l = yd({}, e.props), o = e.key;
      if (a != null)
        for (u in a.key !== void 0 && (o = "" + a.key), a)
          !bd.call(a, u) || u === "key" || u === "__self" || u === "__source" || u === "ref" && a.ref === void 0 || (l[u] = a[u]);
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
        $$typeof: w1,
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
          bd.call(a, l) && l !== "key" && l !== "__self" && l !== "__source" && (o[l] = a[l]);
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
    O.createRef = function() {
      return { current: null };
    };
    O.forwardRef = function(e) {
      return { $$typeof: b1, render: e };
    };
    O.isValidElement = df;
    O.lazy = function(e) {
      return {
        $$typeof: gd,
        _payload: { _status: -1, _result: e },
        _init: T1
      };
    };
    O.memo = function(e, a) {
      return {
        $$typeof: C1,
        type: e,
        compare: a === void 0 ? null : a
      };
    };
    O.startTransition = function(e) {
      var a = J.T, t = {};
      J.T = t;
      try {
        var l = e(), o = J.S;
        o !== null && o(t, l), typeof l == "object" && l !== null && typeof l.then == "function" && l.then(of, hd);
      } catch (u) {
        hd(u);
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
  var de = ya((TL, Cd) => {
    "use strict";
    Cd.exports = Sd();
  });

  // node_modules/scheduler/cjs/scheduler.production.js
  var Od = ya((le) => {
    "use strict";
    function mf(e, a) {
      var t = e.length;
      e.push(a);
      e: for (; 0 < t; ) {
        var l = t - 1 >>> 1, o = e[l];
        if (0 < wu(o, a))
          e[l] = a, e[t] = o, t = l;
        else break e;
      }
    }
    function xa(e) {
      return e.length === 0 ? null : e[0];
    }
    function Su(e) {
      if (e.length === 0) return null;
      var a = e[0], t = e.pop();
      if (t !== a) {
        e[0] = t;
        e: for (var l = 0, o = e.length, u = o >>> 1; l < u; ) {
          var s = 2 * (l + 1) - 1, f = e[s], i = s + 1, r = e[i];
          if (0 > wu(f, t))
            i < o && 0 > wu(r, f) ? (e[l] = r, e[i] = t, l = i) : (e[l] = f, e[s] = t, l = s);
          else if (i < o && 0 > wu(r, t))
            e[l] = r, e[i] = t, l = i;
          else break e;
        }
      }
      return a;
    }
    function wu(e, a) {
      var t = e.sortIndex - a.sortIndex;
      return t !== 0 ? t : e.id - a.id;
    }
    le.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function" ? (vd = performance, le.unstable_now = function() {
      return vd.now();
    }) : (nf = Date, Id = nf.now(), le.unstable_now = function() {
      return nf.now() - Id;
    });
    var vd, nf, Id, Ba = [], Ja = [], D1 = 1, aa = null, Oe = 3, hf = !1, oo = !1, uo = !1, gf = !1, Md = typeof setTimeout == "function" ? setTimeout : null, Td = typeof clearTimeout == "function" ? clearTimeout : null, kd = typeof setImmediate < "u" ? setImmediate : null;
    function bu(e) {
      for (var a = xa(Ja); a !== null; ) {
        if (a.callback === null) Su(Ja);
        else if (a.startTime <= e)
          Su(Ja), a.sortIndex = a.expirationTime, mf(Ba, a);
        else break;
        a = xa(Ja);
      }
    }
    function Lf(e) {
      if (uo = !1, bu(e), !oo)
        if (xa(Ba) !== null)
          oo = !0, sl || (sl = !0, ul());
        else {
          var a = xa(Ja);
          a !== null && yf(Lf, a.startTime - e);
        }
    }
    var sl = !1, so = -1, Bd = 5, Dd = -1;
    function Rd() {
      return gf ? !0 : !(le.unstable_now() - Dd < Bd);
    }
    function cf() {
      if (gf = !1, sl) {
        var e = le.unstable_now();
        Dd = e;
        var a = !0;
        try {
          e: {
            oo = !1, uo && (uo = !1, Td(so), so = -1), hf = !0;
            var t = Oe;
            try {
              a: {
                for (bu(e), aa = xa(Ba); aa !== null && !(aa.expirationTime > e && Rd()); ) {
                  var l = aa.callback;
                  if (typeof l == "function") {
                    aa.callback = null, Oe = aa.priorityLevel;
                    var o = l(
                      aa.expirationTime <= e
                    );
                    if (e = le.unstable_now(), typeof o == "function") {
                      aa.callback = o, bu(e), a = !0;
                      break a;
                    }
                    aa === xa(Ba) && Su(Ba), bu(e);
                  } else Su(Ba);
                  aa = xa(Ba);
                }
                if (aa !== null) a = !0;
                else {
                  var u = xa(Ja);
                  u !== null && yf(
                    Lf,
                    u.startTime - e
                  ), a = !1;
                }
              }
              break e;
            } finally {
              aa = null, Oe = t, hf = !1;
            }
            a = void 0;
          }
        } finally {
          a ? ul() : sl = !1;
        }
      }
    }
    var ul;
    typeof kd == "function" ? ul = function() {
      kd(cf);
    } : typeof MessageChannel < "u" ? (pf = new MessageChannel(), Ad = pf.port2, pf.port1.onmessage = cf, ul = function() {
      Ad.postMessage(null);
    }) : ul = function() {
      Md(cf, 0);
    };
    var pf, Ad;
    function yf(e, a) {
      so = Md(function() {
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
      ) : Bd = 0 < e ? Math.floor(1e3 / e) : 5;
    };
    le.unstable_getCurrentPriorityLevel = function() {
      return Oe;
    };
    le.unstable_next = function(e) {
      switch (Oe) {
        case 1:
        case 2:
        case 3:
          var a = 3;
          break;
        default:
          a = Oe;
      }
      var t = Oe;
      Oe = a;
      try {
        return e();
      } finally {
        Oe = t;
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
      var t = Oe;
      Oe = e;
      try {
        return a();
      } finally {
        Oe = t;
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
      }, t > l ? (e.sortIndex = t, mf(Ja, e), xa(Ba) === null && e === xa(Ja) && (uo ? (Td(so), so = -1) : uo = !0, yf(Lf, t - l))) : (e.sortIndex = o, mf(Ba, e), oo || hf || (oo = !0, sl || (sl = !0, ul()))), e;
    };
    le.unstable_shouldYield = Rd;
    le.unstable_wrapCallback = function(e) {
      var a = Oe;
      return function() {
        var t = Oe;
        Oe = a;
        try {
          return e.apply(this, arguments);
        } finally {
          Oe = t;
        }
      };
    };
  });

  // node_modules/scheduler/index.js
  var Hd = ya((DL, Ed) => {
    "use strict";
    Ed.exports = Od();
  });

  // node_modules/react-dom/cjs/react-dom.production.js
  var qd = ya((Ue) => {
    "use strict";
    var R1 = de();
    function Ud(e) {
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
          throw Error(Ud(522));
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
    function Cu(e, a) {
      if (e === "font") return "";
      if (typeof a == "string")
        return a === "use-credentials" ? a : "";
    }
    Ue.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = He;
    Ue.createPortal = function(e, a) {
      var t = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!a || a.nodeType !== 1 && a.nodeType !== 9 && a.nodeType !== 11)
        throw Error(Ud(299));
      return E1(e, a, null, t);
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
        var t = a.as, l = Cu(t, a.crossOrigin), o = typeof a.integrity == "string" ? a.integrity : void 0, u = typeof a.fetchPriority == "string" ? a.fetchPriority : void 0;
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
            var t = Cu(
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
        var t = a.as, l = Cu(t, a.crossOrigin);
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
          var t = Cu(a.as, a.crossOrigin);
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
  var Pd = ya((OL, Nd) => {
    "use strict";
    function zd() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(zd);
        } catch (e) {
          console.error(e);
        }
    }
    zd(), Nd.exports = qd();
  });

  // node_modules/react-dom/cjs/react-dom-client.production.js
  var $m = ya((js) => {
    "use strict";
    var Le = Hd(), pc = de(), H1 = Pd();
    function S(e) {
      var a = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++)
          a += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function mc(e) {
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
    function hc(e) {
      if (e.tag === 13) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function gc(e) {
      if (e.tag === 31) {
        var a = e.memoizedState;
        if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
      }
      return null;
    }
    function Fd(e) {
      if (jo(e) !== e)
        throw Error(S(188));
    }
    function U1(e) {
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
            if (u === t) return Fd(o), e;
            if (u === l) return Fd(o), a;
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
    function Lc(e) {
      var a = e.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return e;
      for (e = e.child; e !== null; ) {
        if (a = Lc(e), a !== null) return a;
        e = e.sibling;
      }
      return null;
    }
    var ae = Object.assign, q1 = /* @__PURE__ */ Symbol.for("react.element"), vu = /* @__PURE__ */ Symbol.for("react.transitional.element"), go = /* @__PURE__ */ Symbol.for("react.portal"), cl = /* @__PURE__ */ Symbol.for("react.fragment"), yc = /* @__PURE__ */ Symbol.for("react.strict_mode"), Jf = /* @__PURE__ */ Symbol.for("react.profiler"), xc = /* @__PURE__ */ Symbol.for("react.consumer"), za = /* @__PURE__ */ Symbol.for("react.context"), Ki = /* @__PURE__ */ Symbol.for("react.forward_ref"), $f = /* @__PURE__ */ Symbol.for("react.suspense"), ei = /* @__PURE__ */ Symbol.for("react.suspense_list"), ji = /* @__PURE__ */ Symbol.for("react.memo"), et = /* @__PURE__ */ Symbol.for("react.lazy"), ai = /* @__PURE__ */ Symbol.for("react.activity"), z1 = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), Gd = Symbol.iterator;
    function io(e) {
      return e === null || typeof e != "object" ? null : (e = Gd && e[Gd] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var N1 = /* @__PURE__ */ Symbol.for("react.client.reference");
    function ti(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === N1 ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case cl:
          return "Fragment";
        case Jf:
          return "Profiler";
        case yc:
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
          case za:
            return e.displayName || "Context";
          case xc:
            return (e._context.displayName || "Context") + ".Consumer";
          case Ki:
            var a = e.render;
            return e = e.displayName, e || (e = a.displayName || a.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case ji:
            return a = e.displayName || null, a !== null ? a : ti(e.type) || "Memo";
          case et:
            a = e._payload, e = e._init;
            try {
              return ti(e(a));
            } catch {
            }
        }
      return null;
    }
    var Lo = Array.isArray, R = pc.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, X = H1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, qt = {
      pending: !1,
      data: null,
      method: null,
      action: null
    }, li = [], pl = -1;
    function va(e) {
      return { current: e };
    }
    function Ce(e) {
      0 > pl || (e.current = li[pl], li[pl] = null, pl--);
    }
    function Q(e, a) {
      pl++, li[pl] = e.current, e.current = a;
    }
    var Ca = va(null), Eo = va(null), nt = va(null), ls = va(null);
    function os(e, a) {
      switch (Q(nt, a), Q(Eo, e), Q(Ca, null), a.nodeType) {
        case 9:
        case 11:
          e = (e = a.documentElement) && (e = e.namespaceURI) ? Zn(e) : 0;
          break;
        default:
          if (e = a.tagName, a = a.namespaceURI)
            a = Zn(a), e = Nm(a, e);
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
      Ce(Ca), Q(Ca, e);
    }
    function Dl() {
      Ce(Ca), Ce(Eo), Ce(nt);
    }
    function oi(e) {
      e.memoizedState !== null && Q(ls, e);
      var a = Ca.current, t = Nm(a, e.type);
      a !== t && (Q(Eo, e), Q(Ca, t));
    }
    function us(e) {
      Eo.current === e && (Ce(Ca), Ce(Eo)), ls.current === e && (Ce(ls), Vo._currentValue = qt);
    }
    var xf, _d;
    function Ot(e) {
      if (xf === void 0)
        try {
          throw Error();
        } catch (t) {
          var a = t.stack.trim().match(/\n( *(at )?)/);
          xf = a && a[1] || "", _d = -1 < t.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < t.stack.indexOf("@") ? "@unknown:0:0" : "";
        }
      return `
` + xf + e + _d;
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
                    var d = m;
                  }
                  Reflect.construct(e, [], y);
                } else {
                  try {
                    y.call();
                  } catch (m) {
                    d = m;
                  }
                  e.call(y.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (m) {
                  d = m;
                }
                (y = e()) && typeof y.catch == "function" && y.catch(function() {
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
      return (t = e ? e.displayName || e.name : "") ? Ot(t) : "";
    }
    function P1(e, a) {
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
          return bf(e.type, !1);
        case 11:
          return bf(e.type.render, !1);
        case 1:
          return bf(e.type, !0);
        case 31:
          return Ot("Activity");
        default:
          return "";
      }
    }
    function Xd(e) {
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
    var ui = Object.prototype.hasOwnProperty, Yi = Le.unstable_scheduleCallback, Sf = Le.unstable_cancelCallback, F1 = Le.unstable_shouldYield, G1 = Le.unstable_requestPaint, Ye = Le.unstable_now, _1 = Le.unstable_getCurrentPriorityLevel, wc = Le.unstable_ImmediatePriority, bc = Le.unstable_UserBlockingPriority, ss = Le.unstable_NormalPriority, X1 = Le.unstable_LowPriority, Sc = Le.unstable_IdlePriority, V1 = Le.log, W1 = Le.unstable_setDisableYieldValue, Yo = null, Ze = null;
    function st(e) {
      if (typeof V1 == "function" && W1(e), Ze && typeof Ze.setStrictMode == "function")
        try {
          Ze.setStrictMode(Yo, e);
        } catch {
        }
    }
    var Qe = Math.clz32 ? Math.clz32 : Y1, K1 = Math.log, j1 = Math.LN2;
    function Y1(e) {
      return e >>>= 0, e === 0 ? 32 : 31 - (K1(e) / j1 | 0) | 0;
    }
    var Iu = 256, ku = 262144, Au = 4194304;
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
    function Rs(e, a, t) {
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
    function Cc() {
      var e = Au;
      return Au <<= 1, (Au & 62914560) === 0 && (Au = 4194304), e;
    }
    function Cf(e) {
      for (var a = [], t = 0; 31 > t; t++) a.push(e);
      return a;
    }
    function Qo(e, a) {
      e.pendingLanes |= a, a !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
    }
    function Q1(e, a, t, l, o, u) {
      var s = e.pendingLanes;
      e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= t, e.entangledLanes &= t, e.errorRecoveryDisabledLanes &= t, e.shellSuspendCounter = 0;
      var f = e.entanglements, i = e.expirationTimes, r = e.hiddenUpdates;
      for (t = s & ~t; 0 < t; ) {
        var g = 31 - Qe(t), y = 1 << g;
        f[g] = 0, i[g] = -1;
        var d = r[g];
        if (d !== null)
          for (r[g] = null, g = 0; g < d.length; g++) {
            var m = d[g];
            m !== null && (m.lane &= -536870913);
          }
        t &= ~y;
      }
      l !== 0 && vc(e, l, 0), u !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(s & ~a));
    }
    function vc(e, a, t) {
      e.pendingLanes |= a, e.suspendedLanes &= ~a;
      var l = 31 - Qe(a);
      e.entangledLanes |= a, e.entanglements[l] = e.entanglements[l] | 1073741824 | t & 261930;
    }
    function Ic(e, a) {
      var t = e.entangledLanes |= a;
      for (e = e.entanglements; t; ) {
        var l = 31 - Qe(t), o = 1 << l;
        o & a | e[l] & a && (e[l] |= a), t &= ~o;
      }
    }
    function kc(e, a) {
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
    function Ac() {
      var e = X.p;
      return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Zm(e.type));
    }
    function Vd(e, a) {
      var t = X.p;
      try {
        return X.p = e, a();
      } finally {
        X.p = t;
      }
    }
    var vt = Math.random().toString(36).slice(2), ke = "__reactFiber$" + vt, _e = "__reactProps$" + vt, Gl = "__reactContainer$" + vt, si = "__reactEvents$" + vt, J1 = "__reactListeners$" + vt, $1 = "__reactHandles$" + vt, Wd = "__reactResources$" + vt, Jo = "__reactMarker$" + vt;
    function Ji(e) {
      delete e[ke], delete e[_e], delete e[si], delete e[J1], delete e[$1];
    }
    function ml(e) {
      var a = e[ke];
      if (a) return a;
      for (var t = e.parentNode; t; ) {
        if (a = t[Gl] || t[ke]) {
          if (t = a.alternate, a.child !== null || t !== null && t.child !== null)
            for (e = ac(e); e !== null; ) {
              if (t = e[ke]) return t;
              e = ac(e);
            }
          return a;
        }
        e = t, t = e.parentNode;
      }
      return null;
    }
    function _l(e) {
      if (e = e[ke] || e[Gl]) {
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
      var a = e[Wd];
      return a || (a = e[Wd] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), a;
    }
    function Se(e) {
      e[Jo] = !0;
    }
    var Mc = /* @__PURE__ */ new Set(), Tc = {};
    function Kt(e, a) {
      Rl(e, a), Rl(e + "Capture", a);
    }
    function Rl(e, a) {
      for (Tc[e] = a, e = 0; e < a.length; e++)
        Mc.add(a[e]);
    }
    var e0 = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), Kd = {}, jd = {};
    function a0(e) {
      return ui.call(jd, e) ? !0 : ui.call(Kd, e) ? !1 : e0.test(e) ? jd[e] = !0 : (Kd[e] = !0, !1);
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
    function Bc(e) {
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
    function fi(e) {
      if (!e._valueTracker) {
        var a = Bc(e) ? "checked" : "value";
        e._valueTracker = t0(
          e,
          a,
          "" + e[a]
        );
      }
    }
    function Dc(e) {
      if (!e) return !1;
      var a = e._valueTracker;
      if (!a) return !0;
      var t = a.getValue(), l = "";
      return e && (l = Bc(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== t ? (a.setValue(e), !0) : !1;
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
    function sa(e) {
      return e.replace(
        l0,
        function(a) {
          return "\\" + a.charCodeAt(0).toString(16) + " ";
        }
      );
    }
    function ii(e, a, t, l, o, u, s, f) {
      e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), a != null ? s === "number" ? (a === 0 && e.value === "" || e.value != a) && (e.value = "" + la(a)) : e.value !== "" + la(a) && (e.value = "" + la(a)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), a != null ? ri(e, s, la(a)) : t != null ? ri(e, s, la(t)) : l != null && e.removeAttribute("value"), o == null && u != null && (e.defaultChecked = !!u), o != null && (e.checked = o && typeof o != "function" && typeof o != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.name = "" + la(f) : e.removeAttribute("name");
    }
    function Rc(e, a, t, l, o, u, s, f) {
      if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), a != null || t != null) {
        if (!(u !== "submit" && u !== "reset" || a != null)) {
          fi(e);
          return;
        }
        t = t != null ? "" + la(t) : "", a = a != null ? "" + la(a) : t, f || a === e.value || (e.value = a), e.defaultValue = a;
      }
      l = l ?? o, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = f ? e.checked : !!l, e.defaultChecked = !!l, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), fi(e);
    }
    function ri(e, a, t) {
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
    function Oc(e, a, t) {
      if (a != null && (a = "" + la(a), a !== e.value && (e.value = a), t == null)) {
        e.defaultValue !== a && (e.defaultValue = a);
        return;
      }
      e.defaultValue = t != null ? "" + la(t) : "";
    }
    function Ec(e, a, t, l) {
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
      t = la(a), e.defaultValue = t, l = e.textContent, l === t && l !== "" && l !== null && (e.value = l), fi(e);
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
    function Yd(e, a, t) {
      var l = a.indexOf("--") === 0;
      t == null || typeof t == "boolean" || t === "" ? l ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "" : l ? e.setProperty(a, t) : typeof t != "number" || t === 0 || o0.has(a) ? a === "float" ? e.cssFloat = t : e[a] = ("" + t).trim() : e[a] = t + "px";
    }
    function Hc(e, a, t) {
      if (a != null && typeof a != "object")
        throw Error(S(62));
      if (e = e.style, t != null) {
        for (var l in t)
          !t.hasOwnProperty(l) || a != null && a.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
        for (var o in a)
          l = a[o], a.hasOwnProperty(o) && t[o] !== l && Yd(e, o, l);
      } else
        for (var u in a)
          a.hasOwnProperty(u) && Yd(e, u, a[u]);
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
    function Na() {
    }
    var di = null;
    function er(e) {
      return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
    }
    var hl = null, kl = null;
    function Zd(e) {
      var a = _l(e);
      if (a && (e = a.stateNode)) {
        var t = e[_e] || null;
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
                'input[name="' + sa(
                  "" + a
                ) + '"][type="radio"]'
              ), a = 0; a < t.length; a++) {
                var l = t[a];
                if (l !== e && l.form === e.form) {
                  var o = l[_e] || null;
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
                l = t[a], l.form === e.form && Dc(l);
            }
            break e;
          case "textarea":
            Oc(e, t.value, t.defaultValue);
            break e;
          case "select":
            a = t.value, a != null && Il(e, !!t.multiple, a, !1);
        }
      }
    }
    var vf = !1;
    function Uc(e, a, t) {
      if (vf) return e(a, t);
      vf = !0;
      try {
        var l = e(a);
        return l;
      } finally {
        if (vf = !1, (hl !== null || kl !== null) && (Xs(), hl && (a = hl, e = kl, kl = hl = null, Zd(a), e)))
          for (a = 0; a < e.length; a++) Zd(e[a]);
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
    var Xa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ni = !1;
    if (Xa)
      try {
        fl = {}, Object.defineProperty(fl, "passive", {
          get: function() {
            ni = !0;
          }
        }), window.addEventListener("test", fl, fl), window.removeEventListener("test", fl, fl);
      } catch {
        ni = !1;
      }
    var fl, ft = null, ar = null, Xu = null;
    function qc() {
      if (Xu) return Xu;
      var e, a = ar, t = a.length, l, o = "value" in ft ? ft.value : ft.textContent, u = o.length;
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
    function Qd() {
      return !1;
    }
    function Xe(e) {
      function a(t, l, o, u, s) {
        this._reactName = t, this._targetInst = o, this.type = l, this.nativeEvent = u, this.target = s, this.currentTarget = null;
        for (var f in e)
          e.hasOwnProperty(f) && (t = e[f], this[f] = t ? t(u) : u[f]);
        return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Tu : Qd, this.isPropagationStopped = Qd, this;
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
    var jt = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function(e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0
    }, Os = Xe(jt), $o = ae({}, jt, { view: 0, detail: 0 }), f0 = Xe($o), If, kf, ro, Es = ae({}, $o, {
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
    }), Jd = Xe(Es), i0 = ae({}, Es, { dataTransfer: 0 }), r0 = Xe(i0), d0 = ae({}, $o, { relatedTarget: 0 }), Af = Xe(d0), n0 = ae({}, jt, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), c0 = Xe(n0), p0 = ae({}, jt, {
      clipboardData: function(e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      }
    }), m0 = Xe(p0), h0 = ae({}, jt, { data: 0 }), $d = Xe(h0), g0 = {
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
    function tr() {
      return x0;
    }
    var w0 = ae({}, $o, {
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
      getModifierState: tr,
      charCode: function(e) {
        return e.type === "keypress" ? Vu(e) : 0;
      },
      keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function(e) {
        return e.type === "keypress" ? Vu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      }
    }), b0 = Xe(w0), S0 = ae({}, Es, {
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
    }), en = Xe(S0), C0 = ae({}, $o, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: tr
    }), v0 = Xe(C0), I0 = ae({}, jt, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), k0 = Xe(I0), A0 = ae({}, Es, {
      deltaX: function(e) {
        return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
      },
      deltaY: function(e) {
        return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
      },
      deltaZ: 0,
      deltaMode: 0
    }), M0 = Xe(A0), T0 = ae({}, jt, {
      newState: 0,
      oldState: 0
    }), B0 = Xe(T0), D0 = [9, 13, 27, 32], lr = Xa && "CompositionEvent" in window, bo = null;
    Xa && "documentMode" in document && (bo = document.documentMode);
    var R0 = Xa && "TextEvent" in window && !bo, zc = Xa && (!lr || bo && 8 < bo && 11 >= bo), an = " ", tn = !1;
    function Nc(e, a) {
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
    function Pc(e) {
      return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
    }
    var gl = !1;
    function O0(e, a) {
      switch (e) {
        case "compositionend":
          return Pc(a);
        case "keypress":
          return a.which !== 32 ? null : (tn = !0, an);
        case "textInput":
          return e = a.data, e === an && tn ? null : e;
        default:
          return null;
      }
    }
    function E0(e, a) {
      if (gl)
        return e === "compositionend" || !lr && Nc(e, a) ? (e = qc(), Xu = ar = ft = null, gl = !1, e) : null;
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
          return zc && a.locale !== "ko" ? null : a.data;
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
    function ln(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a === "input" ? !!H0[e.type] : a === "textarea";
    }
    function Fc(e, a, t, l) {
      hl ? kl ? kl.push(l) : kl = [l] : hl = l, a = Is(a, "onChange"), 0 < a.length && (t = new Os(
        "onChange",
        "change",
        null,
        t,
        l
      ), e.push({ event: t, listeners: a }));
    }
    var So = null, Uo = null;
    function U0(e) {
      Um(e, 0);
    }
    function Hs(e) {
      var a = yo(e);
      if (Dc(a)) return e;
    }
    function on(e, a) {
      if (e === "change") return a;
    }
    var Gc = !1;
    Xa && (Xa ? (Du = "oninput" in document, Du || (Mf = document.createElement("div"), Mf.setAttribute("oninput", "return;"), Du = typeof Mf.oninput == "function"), Bu = Du) : Bu = !1, Gc = Bu && (!document.documentMode || 9 < document.documentMode));
    var Bu, Du, Mf;
    function un() {
      So && (So.detachEvent("onpropertychange", _c), Uo = So = null);
    }
    function _c(e) {
      if (e.propertyName === "value" && Hs(Uo)) {
        var a = [];
        Fc(
          a,
          Uo,
          e,
          er(e)
        ), Uc(U0, a);
      }
    }
    function q0(e, a, t) {
      e === "focusin" ? (un(), So = a, Uo = t, So.attachEvent("onpropertychange", _c)) : e === "focusout" && un();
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
    var $e = typeof Object.is == "function" ? Object.is : F0;
    function qo(e, a) {
      if ($e(e, a)) return !0;
      if (typeof e != "object" || e === null || typeof a != "object" || a === null)
        return !1;
      var t = Object.keys(e), l = Object.keys(a);
      if (t.length !== l.length) return !1;
      for (l = 0; l < t.length; l++) {
        var o = t[l];
        if (!ui.call(a, o) || !$e(e[o], a[o]))
          return !1;
      }
      return !0;
    }
    function sn(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function fn(e, a) {
      var t = sn(e);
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
        t = sn(t);
      }
    }
    function Xc(e, a) {
      return e && a ? e === a ? !0 : e && e.nodeType === 3 ? !1 : a && a.nodeType === 3 ? Xc(e, a.parentNode) : "contains" in e ? e.contains(a) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(a) & 16) : !1 : !1;
    }
    function Vc(e) {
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
    function or(e) {
      var a = e && e.nodeName && e.nodeName.toLowerCase();
      return a && (a === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || a === "textarea" || e.contentEditable === "true");
    }
    var G0 = Xa && "documentMode" in document && 11 >= document.documentMode, Ll = null, ci = null, Co = null, pi = !1;
    function rn(e, a, t) {
      var l = t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
      pi || Ll == null || Ll !== fs(l) || (l = Ll, "selectionStart" in l && or(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
        anchorNode: l.anchorNode,
        anchorOffset: l.anchorOffset,
        focusNode: l.focusNode,
        focusOffset: l.focusOffset
      }), Co && qo(Co, l) || (Co = l, l = Is(ci, "onSelect"), 0 < l.length && (a = new Os(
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
    }, Tf = {}, Wc = {};
    Xa && (Wc = document.createElement("div").style, "AnimationEvent" in window || (delete yl.animationend.animation, delete yl.animationiteration.animation, delete yl.animationstart.animation), "TransitionEvent" in window || delete yl.transitionend.transition);
    function Yt(e) {
      if (Tf[e]) return Tf[e];
      if (!yl[e]) return e;
      var a = yl[e], t;
      for (t in a)
        if (a.hasOwnProperty(t) && t in Wc)
          return Tf[e] = a[t];
      return e;
    }
    var Kc = Yt("animationend"), jc = Yt("animationiteration"), Yc = Yt("animationstart"), _0 = Yt("transitionrun"), X0 = Yt("transitionstart"), V0 = Yt("transitioncancel"), Zc = Yt("transitionend"), Qc = /* @__PURE__ */ new Map(), mi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
    mi.push("scrollEnd");
    function ma(e, a) {
      Qc.set(e, a), Kt(a, [e]);
    }
    var is = typeof reportError == "function" ? reportError : function(e) {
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
    }, ta = [], xl = 0, ur = 0;
    function Us() {
      for (var e = xl, a = ur = xl = 0; a < e; ) {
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
        u !== 0 && Jc(t, o, u);
      }
    }
    function qs(e, a, t, l) {
      ta[xl++] = e, ta[xl++] = a, ta[xl++] = t, ta[xl++] = l, ur |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
    }
    function sr(e, a, t, l) {
      return qs(e, a, t, l), rs(e);
    }
    function Zt(e, a) {
      return qs(e, null, null, a), rs(e);
    }
    function Jc(e, a, t) {
      e.lanes |= t;
      var l = e.alternate;
      l !== null && (l.lanes |= t);
      for (var o = !1, u = e.return; u !== null; )
        u.childLanes |= t, l = u.alternate, l !== null && (l.childLanes |= t), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (o = !0)), e = u, u = u.return;
      return e.tag === 3 ? (u = e.stateNode, o && a !== null && (o = 31 - Qe(t), e = u.hiddenUpdates, l = e[o], l === null ? e[o] = [a] : l.push(a), a.lane = t | 536870912), u) : null;
    }
    function rs(e) {
      if (50 < Ro)
        throw Ro = 0, Hi = null, Error(S(185));
      for (var a = e.return; a !== null; )
        e = a, a = e.return;
      return e.tag === 3 ? e.stateNode : null;
    }
    var wl = {};
    function W0(e, a, t, l) {
      this.tag = e, this.key = t, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = a, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function Ke(e, a, t, l) {
      return new W0(e, a, t, l);
    }
    function fr(e) {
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
    function $c(e, a) {
      e.flags &= 65011714;
      var t = e.alternate;
      return t === null ? (e.childLanes = 0, e.lanes = a, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, e.type = t.type, a = t.dependencies, e.dependencies = a === null ? null : {
        lanes: a.lanes,
        firstContext: a.firstContext
      }), e;
    }
    function Wu(e, a, t, l, o, u) {
      var s = 0;
      if (l = e, typeof e == "function") fr(e) && (s = 1);
      else if (typeof e == "string")
        s = Yg(
          e,
          t,
          Ca.current
        ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
      else
        e: switch (e) {
          case ai:
            return e = Ke(31, t, a, o), e.elementType = ai, e.lanes = u, e;
          case cl:
            return zt(t.children, o, u, a);
          case yc:
            s = 8, o |= 24;
            break;
          case Jf:
            return e = Ke(12, t, a, o | 2), e.elementType = Jf, e.lanes = u, e;
          case $f:
            return e = Ke(13, t, a, o), e.elementType = $f, e.lanes = u, e;
          case ei:
            return e = Ke(19, t, a, o), e.elementType = ei, e.lanes = u, e;
          default:
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case za:
                  s = 10;
                  break e;
                case xc:
                  s = 9;
                  break e;
                case Ki:
                  s = 11;
                  break e;
                case ji:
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
    function Bf(e, a, t) {
      return e = Ke(6, e, null, a), e.lanes = t, e;
    }
    function ep(e) {
      var a = Ke(18, null, null, 0);
      return a.stateNode = e, a;
    }
    function Df(e, a, t) {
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
    var dn = /* @__PURE__ */ new WeakMap();
    function fa(e, a) {
      if (typeof e == "object" && e !== null) {
        var t = dn.get(e);
        return t !== void 0 ? t : (a = {
          value: e,
          source: a,
          stack: Xd(a)
        }, dn.set(e, a), a);
      }
      return {
        value: e,
        source: a,
        stack: Xd(a)
      };
    }
    var bl = [], Sl = 0, ds = null, zo = 0, oa = [], ua = 0, wt = null, wa = 1, ba = "";
    function Ua(e, a) {
      bl[Sl++] = zo, bl[Sl++] = ds, ds = e, zo = a;
    }
    function ap(e, a, t) {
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
    function ir(e) {
      e.return !== null && (Ua(e, 1), ap(e, 1, 0));
    }
    function rr(e) {
      for (; e === ds; )
        ds = bl[--Sl], bl[Sl] = null, zo = bl[--Sl], bl[Sl] = null;
      for (; e === wt; )
        wt = oa[--ua], oa[ua] = null, ba = oa[--ua], oa[ua] = null, wa = oa[--ua], oa[ua] = null;
    }
    function tp(e, a) {
      oa[ua++] = wa, oa[ua++] = ba, oa[ua++] = wt, wa = a.id, ba = a.overflow, wt = e;
    }
    var Ae = null, ee = null, G = !1, ct = null, ia = !1, hi = Error(S(519));
    function bt(e) {
      var a = Error(
        S(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
          ""
        )
      );
      throw No(fa(a, e)), hi;
    }
    function nn(e) {
      var a = e.stateNode, t = e.type, l = e.memoizedProps;
      switch (a[ke] = e, a[_e] = l, t) {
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
          for (t = 0; t < _o.length; t++)
            N(_o[t], a);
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
          N("invalid", a), Rc(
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
          N("invalid", a), Ec(a, l.value, l.defaultValue, l.children);
      }
      t = l.children, typeof t != "string" && typeof t != "number" && typeof t != "bigint" || a.textContent === "" + t || l.suppressHydrationWarning === !0 || zm(a.textContent, t) ? (l.popover != null && (N("beforetoggle", a), N("toggle", a)), l.onScroll != null && N("scroll", a), l.onScrollEnd != null && N("scrollend", a), l.onClick != null && (a.onclick = Na), a = !0) : a = !1, a || bt(e, !0);
    }
    function cn(e) {
      for (Ae = e.return; Ae; )
        switch (Ae.tag) {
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
            Ae = Ae.return;
        }
    }
    function il(e) {
      if (e !== Ae) return !1;
      if (!G) return cn(e), G = !0, !1;
      var a = e.tag, t;
      if ((t = a !== 3 && a !== 27) && ((t = a === 5) && (t = e.type, t = !(t !== "form" && t !== "button") || Pi(e.type, e.memoizedProps)), t = !t), t && ee && bt(e), cn(e), a === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(S(317));
        ee = ec(e);
      } else if (a === 31) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(S(317));
        ee = ec(e);
      } else
        a === 27 ? (a = ee, It(e.type) ? (e = Xi, Xi = null, ee = e) : ee = a) : ee = Ae ? da(e.stateNode.nextSibling) : null;
      return !0;
    }
    function Gt() {
      ee = Ae = null, G = !1;
    }
    function Rf() {
      var e = ct;
      return e !== null && (Fe === null ? Fe = e : Fe.push.apply(
        Fe,
        e
      ), ct = null), e;
    }
    function No(e) {
      ct === null ? ct = [e] : ct.push(e);
    }
    var gi = va(null), Qt = null, Pa = null;
    function tt(e, a, t) {
      Q(gi, a._currentValue), a._currentValue = t;
    }
    function Ga(e) {
      e._currentValue = gi.current, Ce(gi);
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
        } else if (o === ls.current) {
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
    function ns(e) {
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
    function Me(e) {
      return lp(Qt, e);
    }
    function Ru(e, a) {
      return Qt === null && _t(e), lp(e, a);
    }
    function lp(e, a) {
      var t = a._currentValue;
      if (a = { context: a, memoizedValue: t, next: null }, Pa === null) {
        if (e === null) throw Error(S(308));
        Pa = a, e.dependencies = { lanes: 0, firstContext: a }, e.flags |= 524288;
      } else Pa = Pa.next = a;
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
      $$typeof: za,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0
    };
    function dr() {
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
    var vo = null, xi = 0, El = 0, Al = null;
    function Z0(e, a) {
      if (vo === null) {
        var t = vo = [];
        xi = 0, El = Hr(), Al = {
          status: "pending",
          value: void 0,
          then: function(l) {
            t.push(l);
          }
        };
      }
      return xi++, a.then(pn, pn), a;
    }
    function pn() {
      if (--xi === 0 && vo !== null) {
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
    var mn = R.S;
    R.S = function(e, a) {
      Lm = Ye(), typeof a == "object" && a !== null && typeof a.then == "function" && Z0(e, a), mn !== null && mn(e, a);
    };
    var Nt = va(null);
    function nr() {
      var e = Nt.current;
      return e !== null ? e : Z.pooledCache;
    }
    function Ku(e, a) {
      a === null ? Q(Nt, Nt.current) : Q(Nt, a.pool);
    }
    function op() {
      var e = nr();
      return e === null ? null : { parent: pe._currentValue, pool: e };
    }
    var Vl = Error(S(460)), cr = Error(S(474)), zs = Error(S(542)), cs = { then: function() {
    } };
    function hn(e) {
      return e = e.status, e === "fulfilled" || e === "rejected";
    }
    function up(e, a, t) {
      switch (t = e[t], t === void 0 ? e.push(a) : t !== a && (a.then(Na, Na), a = t), a.status) {
        case "fulfilled":
          return a.value;
        case "rejected":
          throw e = a.reason, Ln(e), e;
        default:
          if (typeof a.status == "string") a.then(Na, Na);
          else {
            if (e = Z, e !== null && 100 < e.shellSuspendCounter)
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
              throw e = a.reason, Ln(e), e;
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
    function gn() {
      if (Pt === null) throw Error(S(459));
      var e = Pt;
      return Pt = null, e;
    }
    function Ln(e) {
      if (e === Vl || e === zs)
        throw Error(S(483));
    }
    var Ml = null, Po = 0;
    function Ou(e) {
      var a = Po;
      return Po += 1, Ml === null && (Ml = []), up(Ml, e, a);
    }
    function no(e, a) {
      a = a.props.ref, e.ref = a !== void 0 ? a : null;
    }
    function Eu(e, a) {
      throw a.$$typeof === q1 ? Error(S(525)) : (e = Object.prototype.toString.call(a), Error(
        S(
          31,
          e === "[object Object]" ? "object with keys {" + Object.keys(a).join(", ") + "}" : e
        )
      ));
    }
    function sp(e) {
      function a(p, n) {
        if (e) {
          var h = p.deletions;
          h === null ? (p.deletions = [n], p.flags |= 16) : h.push(n);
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
        return p = Fa(p, n), p.index = 0, p.sibling = null, p;
      }
      function u(p, n, h) {
        return p.index = h, e ? (h = p.alternate, h !== null ? (h = h.index, h < n ? (p.flags |= 67108866, n) : h) : (p.flags |= 67108866, n)) : (p.flags |= 1048576, n);
      }
      function s(p) {
        return e && p.alternate === null && (p.flags |= 67108866), p;
      }
      function f(p, n, h, x) {
        return n === null || n.tag !== 6 ? (n = Bf(h, p.mode, x), n.return = p, n) : (n = o(n, h), n.return = p, n);
      }
      function i(p, n, h, x) {
        var k = h.type;
        return k === cl ? g(
          p,
          n,
          h.props.children,
          x,
          h.key
        ) : n !== null && (n.elementType === k || typeof k == "object" && k !== null && k.$$typeof === et && Ht(k) === n.type) ? (n = o(n, h.props), no(n, h), n.return = p, n) : (n = Wu(
          h.type,
          h.key,
          h.props,
          null,
          p.mode,
          x
        ), no(n, h), n.return = p, n);
      }
      function r(p, n, h, x) {
        return n === null || n.tag !== 4 || n.stateNode.containerInfo !== h.containerInfo || n.stateNode.implementation !== h.implementation ? (n = Df(h, p.mode, x), n.return = p, n) : (n = o(n, h.children || []), n.return = p, n);
      }
      function g(p, n, h, x, k) {
        return n === null || n.tag !== 7 ? (n = zt(
          h,
          p.mode,
          x,
          k
        ), n.return = p, n) : (n = o(n, h), n.return = p, n);
      }
      function y(p, n, h) {
        if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint")
          return n = Bf(
            "" + n,
            p.mode,
            h
          ), n.return = p, n;
        if (typeof n == "object" && n !== null) {
          switch (n.$$typeof) {
            case vu:
              return h = Wu(
                n.type,
                n.key,
                n.props,
                null,
                p.mode,
                h
              ), no(h, n), h.return = p, h;
            case go:
              return n = Df(
                n,
                p.mode,
                h
              ), n.return = p, n;
            case et:
              return n = Ht(n), y(p, n, h);
          }
          if (Lo(n) || io(n))
            return n = zt(
              n,
              p.mode,
              h,
              null
            ), n.return = p, n;
          if (typeof n.then == "function")
            return y(p, Ou(n), h);
          if (n.$$typeof === za)
            return y(
              p,
              Ru(p, n),
              h
            );
          Eu(p, n);
        }
        return null;
      }
      function d(p, n, h, x) {
        var k = n !== null ? n.key : null;
        if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
          return k !== null ? null : f(p, n, "" + h, x);
        if (typeof h == "object" && h !== null) {
          switch (h.$$typeof) {
            case vu:
              return h.key === k ? i(p, n, h, x) : null;
            case go:
              return h.key === k ? r(p, n, h, x) : null;
            case et:
              return h = Ht(h), d(p, n, h, x);
          }
          if (Lo(h) || io(h))
            return k !== null ? null : g(p, n, h, x, null);
          if (typeof h.then == "function")
            return d(
              p,
              n,
              Ou(h),
              x
            );
          if (h.$$typeof === za)
            return d(
              p,
              n,
              Ru(p, h),
              x
            );
          Eu(p, h);
        }
        return null;
      }
      function m(p, n, h, x, k) {
        if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
          return p = p.get(h) || null, f(n, p, "" + x, k);
        if (typeof x == "object" && x !== null) {
          switch (x.$$typeof) {
            case vu:
              return p = p.get(
                x.key === null ? h : x.key
              ) || null, i(n, p, x, k);
            case go:
              return p = p.get(
                x.key === null ? h : x.key
              ) || null, r(n, p, x, k);
            case et:
              return x = Ht(x), m(
                p,
                n,
                h,
                x,
                k
              );
          }
          if (Lo(x) || io(x))
            return p = p.get(h) || null, g(n, p, x, k, null);
          if (typeof x.then == "function")
            return m(
              p,
              n,
              h,
              Ou(x),
              k
            );
          if (x.$$typeof === za)
            return m(
              p,
              n,
              h,
              Ru(n, x),
              k
            );
          Eu(n, x);
        }
        return null;
      }
      function b(p, n, h, x) {
        for (var k = null, T = null, v = n, M = n = 0, B = null; v !== null && M < h.length; M++) {
          v.index > M ? (B = v, v = null) : B = v.sibling;
          var D = d(
            p,
            v,
            h[M],
            x
          );
          if (D === null) {
            v === null && (v = B);
            break;
          }
          e && v && D.alternate === null && a(p, v), n = u(D, n, M), T === null ? k = D : T.sibling = D, T = D, v = B;
        }
        if (M === h.length)
          return t(p, v), G && Ua(p, M), k;
        if (v === null) {
          for (; M < h.length; M++)
            v = y(p, h[M], x), v !== null && (n = u(
              v,
              n,
              M
            ), T === null ? k = v : T.sibling = v, T = v);
          return G && Ua(p, M), k;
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
          ), n = u(
            B,
            n,
            M
          ), T === null ? k = B : T.sibling = B, T = B);
        return e && v.forEach(function(U) {
          return a(p, U);
        }), G && Ua(p, M), k;
      }
      function C(p, n, h, x) {
        if (h == null) throw Error(S(151));
        for (var k = null, T = null, v = n, M = n = 0, B = null, D = h.next(); v !== null && !D.done; M++, D = h.next()) {
          v.index > M ? (B = v, v = null) : B = v.sibling;
          var U = d(p, v, D.value, x);
          if (U === null) {
            v === null && (v = B);
            break;
          }
          e && v && U.alternate === null && a(p, v), n = u(U, n, M), T === null ? k = U : T.sibling = U, T = U, v = B;
        }
        if (D.done)
          return t(p, v), G && Ua(p, M), k;
        if (v === null) {
          for (; !D.done; M++, D = h.next())
            D = y(p, D.value, x), D !== null && (n = u(D, n, M), T === null ? k = D : T.sibling = D, T = D);
          return G && Ua(p, M), k;
        }
        for (v = l(v); !D.done; M++, D = h.next())
          D = m(v, p, M, D.value, x), D !== null && (e && D.alternate !== null && v.delete(D.key === null ? M : D.key), n = u(D, n, M), T === null ? k = D : T.sibling = D, T = D);
        return e && v.forEach(function(ve) {
          return a(p, ve);
        }), G && Ua(p, M), k;
      }
      function I(p, n, h, x) {
        if (typeof h == "object" && h !== null && h.type === cl && h.key === null && (h = h.props.children), typeof h == "object" && h !== null) {
          switch (h.$$typeof) {
            case vu:
              e: {
                for (var k = h.key; n !== null; ) {
                  if (n.key === k) {
                    if (k = h.type, k === cl) {
                      if (n.tag === 7) {
                        t(
                          p,
                          n.sibling
                        ), x = o(
                          n,
                          h.props.children
                        ), x.return = p, p = x;
                        break e;
                      }
                    } else if (n.elementType === k || typeof k == "object" && k !== null && k.$$typeof === et && Ht(k) === n.type) {
                      t(
                        p,
                        n.sibling
                      ), x = o(n, h.props), no(x, h), x.return = p, p = x;
                      break e;
                    }
                    t(p, n);
                    break;
                  } else a(p, n);
                  n = n.sibling;
                }
                h.type === cl ? (x = zt(
                  h.props.children,
                  p.mode,
                  x,
                  h.key
                ), x.return = p, p = x) : (x = Wu(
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
                for (k = h.key; n !== null; ) {
                  if (n.key === k)
                    if (n.tag === 4 && n.stateNode.containerInfo === h.containerInfo && n.stateNode.implementation === h.implementation) {
                      t(
                        p,
                        n.sibling
                      ), x = o(n, h.children || []), x.return = p, p = x;
                      break e;
                    } else {
                      t(p, n);
                      break;
                    }
                  else a(p, n);
                  n = n.sibling;
                }
                x = Df(h, p.mode, x), x.return = p, p = x;
              }
              return s(p);
            case et:
              return h = Ht(h), I(
                p,
                n,
                h,
                x
              );
          }
          if (Lo(h))
            return b(
              p,
              n,
              h,
              x
            );
          if (io(h)) {
            if (k = io(h), typeof k != "function") throw Error(S(150));
            return h = k.call(h), C(
              p,
              n,
              h,
              x
            );
          }
          if (typeof h.then == "function")
            return I(
              p,
              n,
              Ou(h),
              x
            );
          if (h.$$typeof === za)
            return I(
              p,
              n,
              Ru(p, h),
              x
            );
          Eu(p, h);
        }
        return typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint" ? (h = "" + h, n !== null && n.tag === 6 ? (t(p, n.sibling), x = o(n, h), x.return = p, p = x) : (t(p, n), x = Bf(h, p.mode, x), x.return = p, p = x), s(p)) : t(p, n);
      }
      return function(p, n, h, x) {
        try {
          Po = 0;
          var k = I(
            p,
            n,
            h,
            x
          );
          return Ml = null, k;
        } catch (v) {
          if (v === Vl || v === zs) throw v;
          var T = Ke(29, v, null, p.mode);
          return T.lanes = x, T.return = p, T;
        }
      };
    }
    var Xt = sp(!0), fp = sp(!1), at = !1;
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
    function pt(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function mt(e, a, t) {
      var l = e.updateQueue;
      if (l === null) return null;
      if (l = l.shared, (_ & 2) !== 0) {
        var o = l.pending;
        return o === null ? a.next = a : (a.next = o.next, o.next = a), l.pending = a, a = rs(e), Jc(e, null, t), a;
      }
      return qs(e, l, a, t), rs(e);
    }
    function Io(e, a, t) {
      if (a = a.updateQueue, a !== null && (a = a.shared, (t & 4194048) !== 0)) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, Ic(e, t);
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
        var e = Al;
        if (e !== null) throw e;
      }
    }
    function Ao(e, a, t, l) {
      bi = !1;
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
          var d = f.lane & -536870913, m = d !== f.lane;
          if (m ? (F & d) === d : (l & d) === d) {
            d !== 0 && d === El && (bi = !0), g !== null && (g = g.next = {
              lane: 0,
              tag: f.tag,
              payload: f.payload,
              callback: null,
              next: null
            });
            e: {
              var b = e, C = f;
              d = a;
              var I = t;
              switch (C.tag) {
                case 1:
                  if (b = C.payload, typeof b == "function") {
                    y = b.call(I, y, d);
                    break e;
                  }
                  y = b;
                  break e;
                case 3:
                  b.flags = b.flags & -65537 | 128;
                case 0:
                  if (b = C.payload, d = typeof b == "function" ? b.call(I, y, d) : b, d == null) break e;
                  y = ae({}, y, d);
                  break e;
                case 2:
                  at = !0;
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
            }, g === null ? (r = g = m, i = y) : g = g.next = m, s |= d;
          if (f = f.next, f === null) {
            if (f = o.shared.pending, f === null)
              break;
            m = f, f = m.next, m.next = null, o.lastBaseUpdate = m, o.shared.pending = null;
          }
        } while (!0);
        g === null && (i = y), o.baseState = i, o.firstBaseUpdate = r, o.lastBaseUpdate = g, u === null && (o.shared.lanes = 0), Ct |= s, e.lanes = s, e.memoizedState = y;
      }
    }
    function ip(e, a) {
      if (typeof e != "function")
        throw Error(S(191, e));
      e.call(a);
    }
    function rp(e, a) {
      var t = e.callbacks;
      if (t !== null)
        for (e.callbacks = null, e = 0; e < t.length; e++)
          ip(t[e], a);
    }
    var Hl = va(null), ps = va(0);
    function yn(e, a) {
      e = ja, Q(ps, e), Q(Hl, a), ja = e | a.baseLanes;
    }
    function Si() {
      Q(ps, ja), Q(Hl, Hl.current);
    }
    function mr() {
      ja = ps.current, Ce(Hl), Ce(ps);
    }
    var ea = va(null), ra = null;
    function lt(e) {
      var a = e.alternate;
      Q(ie, ie.current & 1), Q(ea, e), ra === null && (a === null || Hl.current !== null || a.memoizedState !== null) && (ra = e);
    }
    function Ci(e) {
      Q(ie, ie.current), Q(ea, e), ra === null && (ra = e);
    }
    function dp(e) {
      e.tag === 22 ? (Q(ie, ie.current), Q(ea, e), ra === null && (ra = e)) : ot(e);
    }
    function ot() {
      Q(ie, ie.current), Q(ea, ea.current);
    }
    function We(e) {
      Ce(ea), ra === e && (ra = null), Ce(ie);
    }
    var ie = va(0);
    function ms(e) {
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
    var Va = 0, E = null, Y = null, ne = null, hs = !1, Tl = !1, Vt = !1, gs = 0, Fo = 0, Bl = null, J0 = 0;
    function se() {
      throw Error(S(321));
    }
    function hr(e, a) {
      if (a === null) return !1;
      for (var t = 0; t < a.length && t < e.length; t++)
        if (!$e(e[t], a[t])) return !1;
      return !0;
    }
    function gr(e, a, t, l, o, u) {
      return Va = u, E = a, a.memoizedState = null, a.updateQueue = null, a.lanes = 0, R.H = e === null || e.memoizedState === null ? Fp : Ar, Vt = !1, u = t(l, o), Vt = !1, Tl && (u = cp(
        a,
        t,
        l,
        o
      )), np(e), u;
    }
    function np(e) {
      R.H = Go;
      var a = Y !== null && Y.next !== null;
      if (Va = 0, ne = Y = E = null, hs = !1, Fo = 0, Bl = null, a) throw Error(S(300));
      e === null || me || (e = e.dependencies, e !== null && ns(e) && (me = !0));
    }
    function cp(e, a, t, l) {
      E = e;
      var o = 0;
      do {
        if (Tl && (Bl = null), Fo = 0, Tl = !1, 25 <= o) throw Error(S(301));
        if (o += 1, ne = Y = null, e.updateQueue != null) {
          var u = e.updateQueue;
          u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
        }
        R.H = Gp, u = a(t, l);
      } while (Tl);
      return u;
    }
    function $0() {
      var e = R.H, a = e.useState()[0];
      return a = typeof a.then == "function" ? au(a) : a, e = e.useState()[0], (Y !== null ? Y.memoizedState : null) !== e && (E.flags |= 1024), a;
    }
    function Lr() {
      var e = gs !== 0;
      return gs = 0, e;
    }
    function yr(e, a, t) {
      a.updateQueue = e.updateQueue, a.flags &= -2053, e.lanes &= ~t;
    }
    function xr(e) {
      if (hs) {
        for (e = e.memoizedState; e !== null; ) {
          var a = e.queue;
          a !== null && (a.pending = null), e = e.next;
        }
        hs = !1;
      }
      Va = 0, ne = Y = E = null, Tl = !1, Fo = gs = 0, Bl = null;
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
      if (Y === null) {
        var e = E.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = Y.next;
      var a = ne === null ? E.memoizedState : ne.next;
      if (a !== null)
        ne = a, Y = e;
      else {
        if (e === null)
          throw E.alternate === null ? Error(S(467)) : Error(S(310));
        Y = e, e = {
          memoizedState: Y.memoizedState,
          baseState: Y.baseState,
          baseQueue: Y.baseQueue,
          queue: Y.queue,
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
      return Fo += 1, Bl === null && (Bl = []), e = up(Bl, e, a), a = E, (ne === null ? a.memoizedState : ne.next) === null && (a = a.alternate, R.H = a === null || a.memoizedState === null ? Fp : Ar), e;
    }
    function Ps(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return au(e);
        if (e.$$typeof === za) return Me(e);
      }
      throw Error(S(438, String(e)));
    }
    function wr(e) {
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
    function Wa(e, a) {
      return typeof a == "function" ? a(e) : a;
    }
    function ju(e) {
      var a = re();
      return br(a, Y, e);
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
          var y = r.lane & -536870913;
          if (y !== r.lane ? (F & y) === y : (Va & y) === y) {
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
              }), y === El && (g = !0);
            else if ((Va & d) === d) {
              r = r.next, d === El && (g = !0);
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
              }, i === null ? (f = i = y, s = u) : i = i.next = y, E.lanes |= d, Ct |= d;
            y = r.action, Vt && t(u, y), u = r.hasEagerState ? r.eagerState : t(u, y);
          } else
            d = {
              lane: y,
              revertLane: r.revertLane,
              gesture: r.gesture,
              action: r.action,
              hasEagerState: r.hasEagerState,
              eagerState: r.eagerState,
              next: null
            }, i === null ? (f = i = d, s = u) : i = i.next = d, E.lanes |= y, Ct |= y;
          r = r.next;
        } while (r !== null && r !== a);
        if (i === null ? s = u : i.next = f, !$e(u, e.memoizedState) && (me = !0, g && (t = Al, t !== null)))
          throw t;
        e.memoizedState = u, e.baseState = s, e.baseQueue = i, l.lastRenderedState = u;
      }
      return o === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
    }
    function Ef(e) {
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
    function pp(e, a, t) {
      var l = E, o = re(), u = G;
      if (u) {
        if (t === void 0) throw Error(S(407));
        t = t();
      } else t = a();
      var s = !$e(
        (Y || o).memoizedState,
        t
      );
      if (s && (o.memoizedState = t, me = !0), o = o.queue, Sr(gp.bind(null, l, o, e), [
        e
      ]), o.getSnapshot !== a || s || ne !== null && ne.memoizedState.tag & 1) {
        if (l.flags |= 2048, Ul(
          9,
          { destroy: void 0 },
          hp.bind(
            null,
            l,
            o,
            t,
            a
          ),
          null
        ), Z === null) throw Error(S(349));
        u || (Va & 127) !== 0 || mp(l, a, t);
      }
      return t;
    }
    function mp(e, a, t) {
      e.flags |= 16384, e = { getSnapshot: a, value: t }, a = E.updateQueue, a === null ? (a = Ns(), E.updateQueue = a, a.stores = [e]) : (t = a.stores, t === null ? a.stores = [e] : t.push(e));
    }
    function hp(e, a, t, l) {
      a.value = t, a.getSnapshot = l, Lp(a) && yp(e);
    }
    function gp(e, a, t) {
      return t(function() {
        Lp(a) && yp(e);
      });
    }
    function Lp(e) {
      var a = e.getSnapshot;
      e = e.value;
      try {
        var t = a();
        return !$e(e, t);
      } catch {
        return !0;
      }
    }
    function yp(e) {
      var a = Zt(e, 2);
      a !== null && Ge(a, e, 2);
    }
    function vi(e) {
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
    function xp(e, a, t, l) {
      return e.baseState = t, br(
        e,
        Y,
        typeof l == "function" ? l : Wa
      );
    }
    function eg(e, a, t, l, o) {
      if (Gs(e)) throw Error(S(485));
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
        R.T !== null ? t(!0) : u.isTransition = !1, l(u), t = a.pending, t === null ? (u.next = a.pending = u, wp(a, u)) : (u.next = t.next, a.pending = t.next = u);
      }
    }
    function wp(e, a) {
      var t = a.action, l = a.payload, o = e.state;
      if (a.isTransition) {
        var u = R.T, s = {};
        R.T = s;
        try {
          var f = t(o, l), i = R.S;
          i !== null && i(s, f), xn(e, a, f);
        } catch (r) {
          Ii(e, a, r);
        } finally {
          u !== null && s.types !== null && (u.types = s.types), R.T = u;
        }
      } else
        try {
          u = t(o, l), xn(e, a, u);
        } catch (r) {
          Ii(e, a, r);
        }
    }
    function xn(e, a, t) {
      t !== null && typeof t == "object" && typeof t.then == "function" ? t.then(
        function(l) {
          wn(e, a, l);
        },
        function(l) {
          return Ii(e, a, l);
        }
      ) : wn(e, a, t);
    }
    function wn(e, a, t) {
      a.status = "fulfilled", a.value = t, bp(a), e.state = t, a = e.pending, a !== null && (t = a.next, t === a ? e.pending = null : (t = t.next, a.next = t, wp(e, t)));
    }
    function Ii(e, a, t) {
      var l = e.pending;
      if (e.pending = null, l !== null) {
        l = l.next;
        do
          a.status = "rejected", a.reason = t, bp(a), a = a.next;
        while (a !== l);
      }
      e.action = null;
    }
    function bp(e) {
      e = e.listeners;
      for (var a = 0; a < e.length; a++) (0, e[a])();
    }
    function Sp(e, a) {
      return a;
    }
    function bn(e, a) {
      if (G) {
        var t = Z.formState;
        if (t !== null) {
          e: {
            var l = E;
            if (G) {
              if (ee) {
                a: {
                  for (var o = ee, u = ia; o.nodeType !== 8; ) {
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
                  ee = da(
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
        lastRenderedReducer: Sp,
        lastRenderedState: a
      }, t.queue = l, t = zp.bind(
        null,
        E,
        l
      ), l.dispatch = t, l = vi(!1), u = kr.bind(
        null,
        E,
        !1,
        l.queue
      ), l = qe(), o = {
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
    function Sn(e) {
      var a = re();
      return Cp(a, Y, e);
    }
    function Cp(e, a, t) {
      if (a = br(
        e,
        a,
        Sp
      )[0], e = ju(Wa)[0], typeof a == "object" && a !== null && typeof a.then == "function")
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
    function Cn(e) {
      var a = re(), t = Y;
      if (t !== null)
        return Cp(a, t, e);
      re(), a = a.memoizedState, t = re();
      var l = t.queue.dispatch;
      return t.memoizedState = e, [a, l, !1];
    }
    function Ul(e, a, t, l) {
      return e = { tag: e, create: t, deps: l, inst: a, next: null }, a = E.updateQueue, a === null && (a = Ns(), E.updateQueue = a), t = a.lastEffect, t === null ? a.lastEffect = e.next = e : (l = t.next, t.next = e, e.next = l, a.lastEffect = e), e;
    }
    function vp() {
      return re().memoizedState;
    }
    function Yu(e, a, t, l) {
      var o = qe();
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
      Y !== null && l !== null && hr(l, Y.memoizedState.deps) ? o.memoizedState = Ul(a, u, t, l) : (E.flags |= e, o.memoizedState = Ul(
        1 | a,
        u,
        t,
        l
      ));
    }
    function vn(e, a) {
      Yu(8390656, 8, e, a);
    }
    function Sr(e, a) {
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
    function Ip(e) {
      var a = re().memoizedState;
      return tg({ ref: a, nextImpl: e }), function() {
        if ((_ & 2) !== 0) throw Error(S(440));
        return a.impl.apply(void 0, arguments);
      };
    }
    function kp(e, a) {
      return Fs(4, 2, e, a);
    }
    function Ap(e, a) {
      return Fs(4, 4, e, a);
    }
    function Mp(e, a) {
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
    function Tp(e, a, t) {
      t = t != null ? t.concat([e]) : null, Fs(4, 4, Mp.bind(null, a, e), t);
    }
    function Cr() {
    }
    function Bp(e, a) {
      var t = re();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      return a !== null && hr(a, l[1]) ? l[0] : (t.memoizedState = [e, a], e);
    }
    function Dp(e, a) {
      var t = re();
      a = a === void 0 ? null : a;
      var l = t.memoizedState;
      if (a !== null && hr(a, l[1]))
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
    function vr(e, a, t) {
      return t === void 0 || (Va & 1073741824) !== 0 && (F & 261930) === 0 ? e.memoizedState = a : (e.memoizedState = t, e = xm(), E.lanes |= e, Ct |= e, t);
    }
    function Rp(e, a, t, l) {
      return $e(t, a) ? t : Hl.current !== null ? (e = vr(e, t, l), $e(e, a) || (me = !0), e) : (Va & 42) === 0 || (Va & 1073741824) !== 0 && (F & 261930) === 0 ? (me = !0, e.memoizedState = t) : (e = xm(), E.lanes |= e, Ct |= e, a);
    }
    function Op(e, a, t, l, o) {
      var u = X.p;
      X.p = u !== 0 && 8 > u ? u : 8;
      var s = R.T, f = {};
      R.T = f, kr(e, !1, a, t);
      try {
        var i = o(), r = R.S;
        if (r !== null && r(f, i), i !== null && typeof i == "object" && typeof i.then == "function") {
          var g = Q0(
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
    function lg() {
    }
    function ki(e, a, t, l) {
      if (e.tag !== 5) throw Error(S(476));
      var o = Ep(e).queue;
      Op(
        e,
        o,
        a,
        qt,
        t === null ? lg : function() {
          return Hp(e), t(l);
        }
      );
    }
    function Ep(e) {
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
    function Hp(e) {
      var a = Ep(e);
      a.next === null && (a = e.alternate.memoizedState), Mo(
        e,
        a.next.queue,
        {},
        Je()
      );
    }
    function Ir() {
      return Me(Vo);
    }
    function Up() {
      return re().memoizedState;
    }
    function qp() {
      return re().memoizedState;
    }
    function og(e) {
      for (var a = e.return; a !== null; ) {
        switch (a.tag) {
          case 24:
          case 3:
            var t = Je();
            e = pt(t);
            var l = mt(a, e, t);
            l !== null && (Ge(l, a, t), Io(l, a, t)), a = { cache: dr() }, e.payload = a;
            return;
        }
        a = a.return;
      }
    }
    function ug(e, a, t) {
      var l = Je();
      t = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Gs(e) ? Np(a, t) : (t = sr(e, a, t, l), t !== null && (Ge(t, e, l), Pp(t, a, l)));
    }
    function zp(e, a, t) {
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
      if (Gs(e)) Np(a, o);
      else {
        var u = e.alternate;
        if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = a.lastRenderedReducer, u !== null))
          try {
            var s = a.lastRenderedState, f = u(s, t);
            if (o.hasEagerState = !0, o.eagerState = f, $e(f, s))
              return qs(e, a, o, 0), Z === null && Us(), !1;
          } catch {
          }
        if (t = sr(e, a, o, l), t !== null)
          return Ge(t, e, l), Pp(t, a, l), !0;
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
      }, Gs(e)) {
        if (a) throw Error(S(479));
      } else
        a = sr(
          e,
          t,
          l,
          2
        ), a !== null && Ge(a, e, 2);
    }
    function Gs(e) {
      var a = e.alternate;
      return e === E || a !== null && a === E;
    }
    function Np(e, a) {
      Tl = hs = !0;
      var t = e.pending;
      t === null ? a.next = a : (a.next = t.next, t.next = a), e.pending = a;
    }
    function Pp(e, a, t) {
      if ((t & 4194048) !== 0) {
        var l = a.lanes;
        l &= e.pendingLanes, t |= l, a.lanes = t, Ic(e, t);
      }
    }
    var Go = {
      readContext: Me,
      use: Ps,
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
    var Fp = {
      readContext: Me,
      use: Ps,
      useCallback: function(e, a) {
        return qe().memoizedState = [
          e,
          a === void 0 ? null : a
        ], e;
      },
      useContext: Me,
      useEffect: vn,
      useImperativeHandle: function(e, a, t) {
        t = t != null ? t.concat([e]) : null, Yu(
          4194308,
          4,
          Mp.bind(null, a, e),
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
        }, l.queue = e, e = e.dispatch = ug.bind(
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
        e = vi(e);
        var a = e.queue, t = zp.bind(null, E, a);
        return a.dispatch = t, [e.memoizedState, t];
      },
      useDebugValue: Cr,
      useDeferredValue: function(e, a) {
        var t = qe();
        return vr(t, e, a);
      },
      useTransition: function() {
        var e = vi(!1);
        return e = Op.bind(
          null,
          E,
          e.queue,
          !0,
          !1
        ), qe().memoizedState = e, [!1, e];
      },
      useSyncExternalStore: function(e, a, t) {
        var l = E, o = qe();
        if (G) {
          if (t === void 0)
            throw Error(S(407));
          t = t();
        } else {
          if (t = a(), Z === null)
            throw Error(S(349));
          (F & 127) !== 0 || mp(l, a, t);
        }
        o.memoizedState = t;
        var u = { value: t, getSnapshot: a };
        return o.queue = u, vn(gp.bind(null, l, u, e), [
          e
        ]), l.flags |= 2048, Ul(
          9,
          { destroy: void 0 },
          hp.bind(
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
        var e = qe(), a = Z.identifierPrefix;
        if (G) {
          var t = ba, l = wa;
          t = (l & ~(1 << 32 - Qe(l) - 1)).toString(32) + t, a = "_" + a + "R_" + t, t = gs++, 0 < t && (a += "H" + t.toString(32)), a += "_";
        } else
          t = J0++, a = "_" + a + "r_" + t.toString(32) + "_";
        return e.memoizedState = a;
      },
      useHostTransitionStatus: Ir,
      useFormState: bn,
      useActionState: bn,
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
        return a.queue = t, a = kr.bind(
          null,
          E,
          !0,
          t
        ), t.dispatch = a, [e, a];
      },
      useMemoCache: wr,
      useCacheRefresh: function() {
        return qe().memoizedState = og.bind(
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
    }, Ar = {
      readContext: Me,
      use: Ps,
      useCallback: Bp,
      useContext: Me,
      useEffect: Sr,
      useImperativeHandle: Tp,
      useInsertionEffect: kp,
      useLayoutEffect: Ap,
      useMemo: Dp,
      useReducer: ju,
      useRef: vp,
      useState: function() {
        return ju(Wa);
      },
      useDebugValue: Cr,
      useDeferredValue: function(e, a) {
        var t = re();
        return Rp(
          t,
          Y.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = ju(Wa)[0], a = re().memoizedState;
        return [
          typeof e == "boolean" ? e : au(e),
          a
        ];
      },
      useSyncExternalStore: pp,
      useId: Up,
      useHostTransitionStatus: Ir,
      useFormState: Sn,
      useActionState: Sn,
      useOptimistic: function(e, a) {
        var t = re();
        return xp(t, Y, e, a);
      },
      useMemoCache: wr,
      useCacheRefresh: qp
    };
    Ar.useEffectEvent = Ip;
    var Gp = {
      readContext: Me,
      use: Ps,
      useCallback: Bp,
      useContext: Me,
      useEffect: Sr,
      useImperativeHandle: Tp,
      useInsertionEffect: kp,
      useLayoutEffect: Ap,
      useMemo: Dp,
      useReducer: Ef,
      useRef: vp,
      useState: function() {
        return Ef(Wa);
      },
      useDebugValue: Cr,
      useDeferredValue: function(e, a) {
        var t = re();
        return Y === null ? vr(t, e, a) : Rp(
          t,
          Y.memoizedState,
          e,
          a
        );
      },
      useTransition: function() {
        var e = Ef(Wa)[0], a = re().memoizedState;
        return [
          typeof e == "boolean" ? e : au(e),
          a
        ];
      },
      useSyncExternalStore: pp,
      useId: Up,
      useHostTransitionStatus: Ir,
      useFormState: Cn,
      useActionState: Cn,
      useOptimistic: function(e, a) {
        var t = re();
        return Y !== null ? xp(t, Y, e, a) : (t.baseState = e, [e, t.queue.dispatch]);
      },
      useMemoCache: wr,
      useCacheRefresh: qp
    };
    Gp.useEffectEvent = Ip;
    function Hf(e, a, t, l) {
      a = e.memoizedState, t = t(l, a), t = t == null ? a : ae({}, a, t), e.memoizedState = t, e.lanes === 0 && (e.updateQueue.baseState = t);
    }
    var Ai = {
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
    function In(e, a, t, l, o, u, s) {
      return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, s) : a.prototype && a.prototype.isPureReactComponent ? !qo(t, l) || !qo(o, u) : !0;
    }
    function kn(e, a, t, l) {
      e = a.state, typeof a.componentWillReceiveProps == "function" && a.componentWillReceiveProps(t, l), typeof a.UNSAFE_componentWillReceiveProps == "function" && a.UNSAFE_componentWillReceiveProps(t, l), a.state !== e && Ai.enqueueReplaceState(a, a.state, null);
    }
    function Wt(e, a) {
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
    function _p(e) {
      is(e);
    }
    function Xp(e) {
      console.error(e);
    }
    function Vp(e) {
      is(e);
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
    function An(e, a, t) {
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
      return t = pt(t), t.tag = 3, t.payload = { element: null }, t.callback = function() {
        Ls(e, a);
      }, t;
    }
    function Wp(e) {
      return e = pt(e), e.tag = 3, e;
    }
    function Kp(e, a, t, l) {
      var o = t.type.getDerivedStateFromError;
      if (typeof o == "function") {
        var u = l.value;
        e.payload = function() {
          return o(u);
        }, e.callback = function() {
          An(a, t, l);
        };
      }
      var s = t.stateNode;
      s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
        An(a, t, l), typeof o != "function" && (ht === null ? ht = /* @__PURE__ */ new Set([this]) : ht.add(this));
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
        ), t = ea.current, t !== null) {
          switch (t.tag) {
            case 31:
            case 13:
              return ra === null ? Ss() : t.alternate === null && fe === 0 && (fe = 3), t.flags &= -257, t.flags |= 65536, t.lanes = o, l === cs ? t.flags |= 16384 : (a = t.updateQueue, a === null ? t.updateQueue = /* @__PURE__ */ new Set([l]) : a.add(l), Wf(e, l, o)), !1;
            case 22:
              return t.flags |= 65536, l === cs ? t.flags |= 16384 : (a = t.updateQueue, a === null ? (a = {
                transitions: null,
                markerInstances: null,
                retryQueue: /* @__PURE__ */ new Set([l])
              }, t.updateQueue = a) : (t = a.retryQueue, t === null ? a.retryQueue = /* @__PURE__ */ new Set([l]) : t.add(l)), Wf(e, l, o)), !1;
          }
          throw Error(S(435, t.tag));
        }
        return Wf(e, l, o), Ss(), !1;
      }
      if (G)
        return a = ea.current, a !== null ? ((a.flags & 65536) === 0 && (a.flags |= 256), a.flags |= 65536, a.lanes = o, l !== hi && (e = Error(S(422), { cause: l }), No(fa(e, t)))) : (l !== hi && (a = Error(S(423), {
          cause: l
        }), No(
          fa(a, t)
        )), e = e.current.alternate, e.flags |= 65536, o &= -o, e.lanes |= o, l = fa(l, t), o = Mi(
          e.stateNode,
          l,
          o
        ), Of(e, o), fe !== 4 && (fe = 2)), !1;
      var u = Error(S(520), { cause: l });
      if (u = fa(u, t), Do === null ? Do = [u] : Do.push(u), fe !== 4 && (fe = 2), a === null) return !0;
      l = fa(l, t), t = a;
      do {
        switch (t.tag) {
          case 3:
            return t.flags |= 65536, e = o & -o, t.lanes |= e, e = Mi(t.stateNode, l, e), Of(t, e), !1;
          case 1:
            if (a = t.type, u = t.stateNode, (t.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (ht === null || !ht.has(u))))
              return t.flags |= 65536, o &= -o, t.lanes |= o, o = Wp(o), Kp(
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
    var Mr = Error(S(461)), me = !1;
    function Ie(e, a, t, l) {
      a.child = e === null ? fp(a, null, t, l) : Xt(
        a,
        e.child,
        t,
        l
      );
    }
    function Mn(e, a, t, l, o) {
      t = t.render;
      var u = a.ref;
      if ("ref" in l) {
        var s = {};
        for (var f in l)
          f !== "ref" && (s[f] = l[f]);
      } else s = l;
      return _t(a), l = gr(
        e,
        a,
        t,
        s,
        u,
        o
      ), f = Lr(), e !== null && !me ? (yr(e, a, o), Ka(e, a, o)) : (G && f && ir(a), a.flags |= 1, Ie(e, a, l, o), a.child);
    }
    function Tn(e, a, t, l, o) {
      if (e === null) {
        var u = t.type;
        return typeof u == "function" && !fr(u) && u.defaultProps === void 0 && t.compare === null ? (a.tag = 15, a.type = u, jp(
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
      if (u = e.child, !Tr(e, o)) {
        var s = u.memoizedProps;
        if (t = t.compare, t = t !== null ? t : qo, t(s, l) && e.ref === a.ref)
          return Ka(e, a, o);
      }
      return a.flags |= 1, e = Fa(u, l), e.ref = a.ref, e.return = a, a.child = e;
    }
    function jp(e, a, t, l, o) {
      if (e !== null) {
        var u = e.memoizedProps;
        if (qo(u, l) && e.ref === a.ref)
          if (me = !1, a.pendingProps = l = u, Tr(e, o))
            (e.flags & 131072) !== 0 && (me = !0);
          else
            return a.lanes = e.lanes, Ka(e, a, o);
      }
      return Ti(
        e,
        a,
        t,
        l,
        o
      );
    }
    function Yp(e, a, t, l) {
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
          return Bn(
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
          ), u !== null ? yn(a, u) : Si(), dp(a);
        else
          return l = a.lanes = 536870912, Bn(
            e,
            a,
            u !== null ? u.baseLanes | t : t,
            t,
            l
          );
      } else
        u !== null ? (Ku(a, u.cachePool), yn(a, u), ot(a), a.memoizedState = null) : (e !== null && Ku(a, null), Si(), ot(a));
      return Ie(e, a, o, t), a.child;
    }
    function xo(e, a) {
      return e !== null && e.tag === 22 || a.stateNode !== null || (a.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), a.sibling;
    }
    function Bn(e, a, t, l, o) {
      var u = nr();
      return u = u === null ? null : { parent: pe._currentValue, pool: u }, a.memoizedState = {
        baseLanes: t,
        cachePool: u
      }, e !== null && Ku(a, null), Si(), dp(a), e !== null && Xl(e, a, l, !0), a.childLanes = o, null;
    }
    function Zu(e, a) {
      return a = ys(
        { mode: a.mode, children: a.children },
        e.mode
      ), a.ref = e.ref, e.child = a, a.return = e, a;
    }
    function Dn(e, a, t) {
      return Xt(a, e.child, null, t), e = Zu(a, a.pendingProps), e.flags |= 2, We(a), a.memoizedState = null, e;
    }
    function fg(e, a, t) {
      var l = a.pendingProps, o = (a.flags & 128) !== 0;
      if (a.flags &= -129, e === null) {
        if (G) {
          if (l.mode === "hidden")
            return e = Zu(a, l), a.lanes = 536870912, xo(null, e);
          if (Ci(a), (e = ee) ? (e = Fm(
            e,
            ia
          ), e = e !== null && e.data === "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: wt !== null ? { id: wa, overflow: ba } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = ep(e), t.return = a, a.child = t, Ae = a, ee = null)) : e = null, e === null) throw bt(a);
          return a.lanes = 536870912, null;
        }
        return Zu(a, l);
      }
      var u = e.memoizedState;
      if (u !== null) {
        var s = u.dehydrated;
        if (Ci(a), o)
          if (a.flags & 256)
            a.flags &= -257, a = Dn(
              e,
              a,
              t
            );
          else if (a.memoizedState !== null)
            a.child = e.child, a.flags |= 128, a = null;
          else throw Error(S(558));
        else if (me || Xl(e, a, t, !1), o = (t & e.childLanes) !== 0, me || o) {
          if (l = Z, l !== null && (s = kc(l, t), s !== 0 && s !== u.retryLane))
            throw u.retryLane = s, Zt(e, s), Ge(l, e, s), Mr;
          Ss(), a = Dn(
            e,
            a,
            t
          );
        } else
          e = u.treeContext, ee = da(s.nextSibling), Ae = a, G = !0, ct = null, ia = !1, e !== null && tp(a, e), a = Zu(a, l), a.flags |= 4096;
        return a;
      }
      return e = Fa(e.child, {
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
          throw Error(S(284));
        (e === null || e.ref !== t) && (a.flags |= 4194816);
      }
    }
    function Ti(e, a, t, l, o) {
      return _t(a), t = gr(
        e,
        a,
        t,
        l,
        void 0,
        o
      ), l = Lr(), e !== null && !me ? (yr(e, a, o), Ka(e, a, o)) : (G && l && ir(a), a.flags |= 1, Ie(e, a, t, o), a.child);
    }
    function Rn(e, a, t, l, o, u) {
      return _t(a), a.updateQueue = null, t = cp(
        a,
        l,
        t,
        o
      ), np(e), l = Lr(), e !== null && !me ? (yr(e, a, u), Ka(e, a, u)) : (G && l && ir(a), a.flags |= 1, Ie(e, a, t, u), a.child);
    }
    function On(e, a, t, l, o) {
      if (_t(a), a.stateNode === null) {
        var u = wl, s = t.contextType;
        typeof s == "object" && s !== null && (u = Me(s)), u = new t(l, u), a.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Ai, a.stateNode = u, u._reactInternals = a, u = a.stateNode, u.props = l, u.state = a.memoizedState, u.refs = {}, pr(a), s = t.contextType, u.context = typeof s == "object" && s !== null ? Me(s) : wl, u.state = a.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (Hf(
          a,
          t,
          s,
          l
        ), u.state = a.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (s = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), s !== u.state && Ai.enqueueReplaceState(u, u.state, null), Ao(a, l, u, o), ko(), u.state = a.memoizedState), typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !0;
      } else if (e === null) {
        u = a.stateNode;
        var f = a.memoizedProps, i = Wt(t, f);
        u.props = i;
        var r = u.context, g = t.contextType;
        s = wl, typeof g == "object" && g !== null && (s = Me(g));
        var y = t.getDerivedStateFromProps;
        g = typeof y == "function" || typeof u.getSnapshotBeforeUpdate == "function", f = a.pendingProps !== f, g || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f || r !== s) && kn(
          a,
          u,
          l,
          s
        ), at = !1;
        var d = a.memoizedState;
        u.state = d, Ao(a, l, u, o), ko(), r = a.memoizedState, f || d !== r || at ? (typeof y == "function" && (Hf(
          a,
          t,
          y,
          l
        ), r = a.memoizedState), (i = at || In(
          a,
          t,
          i,
          l,
          d,
          r,
          s
        )) ? (g || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (a.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), a.memoizedProps = l, a.memoizedState = r), u.props = l, u.state = r, u.context = s, l = i) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !1);
      } else {
        u = a.stateNode, wi(e, a), s = a.memoizedProps, g = Wt(t, s), u.props = g, y = a.pendingProps, d = u.context, r = t.contextType, i = wl, typeof r == "object" && r !== null && (i = Me(r)), f = t.getDerivedStateFromProps, (r = typeof f == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s !== y || d !== i) && kn(
          a,
          u,
          l,
          i
        ), at = !1, d = a.memoizedState, u.state = d, Ao(a, l, u, o), ko();
        var m = a.memoizedState;
        s !== y || d !== m || at || e !== null && e.dependencies !== null && ns(e.dependencies) ? (typeof f == "function" && (Hf(
          a,
          t,
          f,
          l
        ), m = a.memoizedState), (g = at || In(
          a,
          t,
          g,
          l,
          d,
          m,
          i
        ) || e !== null && e.dependencies !== null && ns(e.dependencies)) ? (r || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, m, i), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
          l,
          m,
          i
        )), typeof u.componentDidUpdate == "function" && (a.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (a.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && d === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && d === e.memoizedState || (a.flags |= 1024), a.memoizedProps = l, a.memoizedState = m), u.props = l, u.state = m, u.context = i, l = g) : (typeof u.componentDidUpdate != "function" || s === e.memoizedProps && d === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && d === e.memoizedState || (a.flags |= 1024), l = !1);
      }
      return u = l, Qu(e, a), l = (a.flags & 128) !== 0, u || l ? (u = a.stateNode, t = l && typeof t.getDerivedStateFromError != "function" ? null : u.render(), a.flags |= 1, e !== null && l ? (a.child = Xt(
        a,
        e.child,
        null,
        o
      ), a.child = Xt(
        a,
        null,
        t,
        o
      )) : Ie(e, a, t, o), a.memoizedState = u.state, e = a.child) : e = Ka(
        e,
        a,
        o
      ), e;
    }
    function En(e, a, t, l) {
      return Gt(), a.flags |= 256, Ie(e, a, t, l), a.child;
    }
    var Uf = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    };
    function qf(e) {
      return { baseLanes: e, cachePool: op() };
    }
    function zf(e, a, t) {
      return e = e !== null ? e.childLanes & ~t : 0, a && (e |= je), e;
    }
    function Zp(e, a, t) {
      var l = a.pendingProps, o = !1, u = (a.flags & 128) !== 0, s;
      if ((s = u) || (s = e !== null && e.memoizedState === null ? !1 : (ie.current & 2) !== 0), s && (o = !0, a.flags &= -129), s = (a.flags & 32) !== 0, a.flags &= -33, e === null) {
        if (G) {
          if (o ? lt(a) : ot(a), (e = ee) ? (e = Fm(
            e,
            ia
          ), e = e !== null && e.data !== "&" ? e : null, e !== null && (a.memoizedState = {
            dehydrated: e,
            treeContext: wt !== null ? { id: wa, overflow: ba } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, t = ep(e), t.return = a, a.child = t, Ae = a, ee = null)) : e = null, e === null) throw bt(a);
          return _i(e) ? a.lanes = 32 : a.lanes = 536870912, null;
        }
        var f = l.children;
        return l = l.fallback, o ? (ot(a), o = a.mode, f = ys(
          { mode: "hidden", children: f },
          o
        ), l = zt(
          l,
          o,
          t,
          null
        ), f.return = a, l.return = a, f.sibling = l, a.child = f, l = a.child, l.memoizedState = qf(t), l.childLanes = zf(
          e,
          s,
          t
        ), a.memoizedState = Uf, xo(null, l)) : (lt(a), Bi(a, f));
      }
      var i = e.memoizedState;
      if (i !== null && (f = i.dehydrated, f !== null)) {
        if (u)
          a.flags & 256 ? (lt(a), a.flags &= -257, a = Nf(
            e,
            a,
            t
          )) : a.memoizedState !== null ? (ot(a), a.child = e.child, a.flags |= 128, a = null) : (ot(a), f = l.fallback, o = a.mode, l = ys(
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
          ), l = a.child, l.memoizedState = qf(t), l.childLanes = zf(
            e,
            s,
            t
          ), a.memoizedState = Uf, a = xo(null, l));
        else if (lt(a), _i(f)) {
          if (s = f.nextSibling && f.nextSibling.dataset, s) var r = s.dgst;
          s = r, l = Error(S(419)), l.stack = "", l.digest = s, No({ value: l, source: null, stack: null }), a = Nf(
            e,
            a,
            t
          );
        } else if (me || Xl(e, a, t, !1), s = (t & e.childLanes) !== 0, me || s) {
          if (s = Z, s !== null && (l = kc(s, t), l !== 0 && l !== i.retryLane))
            throw i.retryLane = l, Zt(e, l), Ge(s, e, l), Mr;
          Gi(f) || Ss(), a = Nf(
            e,
            a,
            t
          );
        } else
          Gi(f) ? (a.flags |= 192, a.child = e.child, a = null) : (e = i.treeContext, ee = da(
            f.nextSibling
          ), Ae = a, G = !0, ct = null, ia = !1, e !== null && tp(a, e), a = Bi(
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
      ), f.flags |= 2), f.return = a, l.return = a, l.sibling = f, a.child = l, xo(null, l), l = a.child, f = e.child.memoizedState, f === null ? f = qf(t) : (o = f.cachePool, o !== null ? (i = pe._currentValue, o = o.parent !== i ? { parent: i, pool: i } : o) : o = op(), f = {
        baseLanes: f.baseLanes | t,
        cachePool: o
      }), l.memoizedState = f, l.childLanes = zf(
        e,
        s,
        t
      ), a.memoizedState = Uf, xo(e.child, l)) : (lt(a), t = e.child, e = t.sibling, t = Fa(t, {
        mode: "visible",
        children: l.children
      }), t.return = a, t.sibling = null, e !== null && (s = a.deletions, s === null ? (a.deletions = [e], a.flags |= 16) : s.push(e)), a.child = t, a.memoizedState = null, t);
    }
    function Bi(e, a) {
      return a = ys(
        { mode: "visible", children: a },
        e.mode
      ), a.return = e, e.child = a;
    }
    function ys(e, a) {
      return e = Ke(22, e, null, a), e.lanes = 0, e;
    }
    function Nf(e, a, t) {
      return Xt(a, e.child, null, t), e = Bi(
        a,
        a.pendingProps.children
      ), e.flags |= 2, a.memoizedState = null, e;
    }
    function Hn(e, a, t) {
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
    function Qp(e, a, t) {
      var l = a.pendingProps, o = l.revealOrder, u = l.tail;
      l = l.children;
      var s = ie.current, f = (s & 2) !== 0;
      if (f ? (s = s & 1 | 2, a.flags |= 128) : s &= 1, Q(ie, s), Ie(e, a, l, t), l = G ? zo : 0, !f && e !== null && (e.flags & 128) !== 0)
        e: for (e = a.child; e !== null; ) {
          if (e.tag === 13)
            e.memoizedState !== null && Hn(e, t, a);
          else if (e.tag === 19)
            Hn(e, t, a);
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
    function Tr(e, a) {
      return (e.lanes & a) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && ns(e)));
    }
    function ig(e, a, t) {
      switch (a.tag) {
        case 3:
          os(a, a.stateNode.containerInfo), tt(a, pe, e.memoizedState.cache), Gt();
          break;
        case 27:
        case 5:
          oi(a);
          break;
        case 4:
          os(a, a.stateNode.containerInfo);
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
            return a.flags |= 128, Ci(a), null;
          break;
        case 13:
          var l = a.memoizedState;
          if (l !== null)
            return l.dehydrated !== null ? (lt(a), a.flags |= 128, null) : (t & a.child.childLanes) !== 0 ? Zp(e, a, t) : (lt(a), e = Ka(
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
              return Qp(
                e,
                a,
                t
              );
            a.flags |= 128;
          }
          if (o = a.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), Q(ie, ie.current), l) break;
          return null;
        case 22:
          return a.lanes = 0, Yp(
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
    function Jp(e, a, t) {
      if (e !== null)
        if (e.memoizedProps !== a.pendingProps)
          me = !0;
        else {
          if (!Tr(e, t) && (a.flags & 128) === 0)
            return me = !1, ig(
              e,
              a,
              t
            );
          me = (e.flags & 131072) !== 0;
        }
      else
        me = !1, G && (a.flags & 1048576) !== 0 && ap(a, zo, a.index);
      switch (a.lanes = 0, a.tag) {
        case 16:
          e: {
            var l = a.pendingProps;
            if (e = Ht(a.elementType), a.type = e, typeof e == "function")
              fr(e) ? (l = Wt(e, l), a.tag = 1, a = On(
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
                  a.tag = 11, a = Mn(
                    null,
                    a,
                    e,
                    l,
                    t
                  );
                  break e;
                } else if (o === ji) {
                  a.tag = 14, a = Tn(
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
          return l = a.type, o = Wt(
            l,
            a.pendingProps
          ), On(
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
            ), e === null) throw Error(S(387));
            l = a.pendingProps;
            var u = a.memoizedState;
            o = u.element, wi(e, a), Ao(a, l, null, t);
            var s = a.memoizedState;
            if (l = s.cache, tt(a, pe, l), l !== u.cache && yi(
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
                a = En(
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
                ), No(o), a = En(
                  e,
                  a,
                  l,
                  t
                );
                break e;
              } else
                for (e = a.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, ee = da(e.firstChild), Ae = a, G = !0, ct = null, ia = !0, t = fp(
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
              Ie(e, a, l, t);
            }
            a = a.child;
          }
          return a;
        case 26:
          return Qu(e, a), e === null ? (t = lc(
            a.type,
            null,
            a.pendingProps,
            null
          )) ? a.memoizedState = t : G || (t = a.type, e = a.pendingProps, l = ks(
            nt.current
          ).createElement(t), l[ke] = a, l[_e] = e, Te(l, t, e), Se(l), a.stateNode = l) : a.memoizedState = lc(
            a.type,
            e.memoizedProps,
            a.pendingProps,
            e.memoizedState
          ), null;
        case 27:
          return oi(a), e === null && G && (l = a.stateNode = Gm(
            a.type,
            a.pendingProps,
            nt.current
          ), Ae = a, ia = !0, o = ee, It(a.type) ? (Xi = o, ee = da(l.firstChild)) : ee = o), Ie(
            e,
            a,
            a.pendingProps.children,
            t
          ), Qu(e, a), e === null && (a.flags |= 4194304), a.child;
        case 5:
          return e === null && G && ((o = l = ee) && (l = Ug(
            l,
            a.type,
            a.pendingProps,
            ia
          ), l !== null ? (a.stateNode = l, Ae = a, ee = da(l.firstChild), ia = !1, o = !0) : o = !1), o || bt(a)), oi(a), o = a.type, u = a.pendingProps, s = e !== null ? e.memoizedProps : null, l = u.children, Pi(o, u) ? l = null : s !== null && Pi(o, s) && (a.flags |= 32), a.memoizedState !== null && (o = gr(
            e,
            a,
            $0,
            null,
            null,
            t
          ), Vo._currentValue = o), Qu(e, a), Ie(e, a, l, t), a.child;
        case 6:
          return e === null && G && ((e = t = ee) && (t = qg(
            t,
            a.pendingProps,
            ia
          ), t !== null ? (a.stateNode = t, Ae = a, ee = null, e = !0) : e = !1), e || bt(a)), null;
        case 13:
          return Zp(e, a, t);
        case 4:
          return os(
            a,
            a.stateNode.containerInfo
          ), l = a.pendingProps, e === null ? a.child = Xt(
            a,
            null,
            l,
            t
          ) : Ie(e, a, l, t), a.child;
        case 11:
          return Mn(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 7:
          return Ie(
            e,
            a,
            a.pendingProps,
            t
          ), a.child;
        case 8:
          return Ie(
            e,
            a,
            a.pendingProps.children,
            t
          ), a.child;
        case 12:
          return Ie(
            e,
            a,
            a.pendingProps.children,
            t
          ), a.child;
        case 10:
          return l = a.pendingProps, tt(a, a.type, l.value), Ie(e, a, l.children, t), a.child;
        case 9:
          return o = a.type._context, l = a.pendingProps.children, _t(a), o = Me(o), l = l(o), a.flags |= 1, Ie(e, a, l, t), a.child;
        case 14:
          return Tn(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 15:
          return jp(
            e,
            a,
            a.type,
            a.pendingProps,
            t
          );
        case 19:
          return Qp(e, a, t);
        case 31:
          return fg(e, a, t);
        case 22:
          return Yp(
            e,
            a,
            t,
            a.pendingProps
          );
        case 24:
          return _t(a), l = Me(pe), e === null ? (o = nr(), o === null && (o = Z, u = dr(), o.pooledCache = u, u.refCount++, u !== null && (o.pooledCacheLanes |= t), o = u), a.memoizedState = { parent: l, cache: o }, pr(a), tt(a, pe, o)) : ((e.lanes & t) !== 0 && (wi(e, a), Ao(a, null, null, t), ko()), o = e.memoizedState, u = a.memoizedState, o.parent !== l ? (o = { parent: l, cache: l }, a.memoizedState = o, a.lanes === 0 && (a.memoizedState = a.updateQueue.baseState = o), tt(a, pe, l)) : (l = u.cache, tt(a, pe, l), l !== o.cache && yi(
            a,
            [pe],
            t,
            !0
          ))), Ie(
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
    function Ff(e, a, t, l, o) {
      if ((a = (e.mode & 32) !== 0) && (a = !1), a) {
        if (e.flags |= 16777216, (o & 335544128) === o)
          if (e.stateNode.complete) e.flags |= 8192;
          else if (Sm()) e.flags |= 8192;
          else
            throw Pt = cs, cr;
      } else e.flags &= -16777217;
    }
    function Un(e, a) {
      if (a.type !== "stylesheet" || (a.state.loading & 4) !== 0)
        e.flags &= -16777217;
      else if (e.flags |= 16777216, !Vm(a))
        if (Sm()) e.flags |= 8192;
        else
          throw Pt = cs, cr;
    }
    function Hu(e, a) {
      a !== null && (e.flags |= 4), e.flags & 16384 && (a = e.tag !== 22 ? Cc() : 536870912, e.lanes |= a, ql |= a);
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
    function rg(e, a, t) {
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
          return $(a), null;
        case 1:
          return $(a), null;
        case 3:
          return t = a.stateNode, l = null, e !== null && (l = e.memoizedState.cache), a.memoizedState.cache !== l && (a.flags |= 2048), Ga(pe), Dl(), t.pendingContext && (t.context = t.pendingContext, t.pendingContext = null), (e === null || e.child === null) && (il(a) ? Ra(a) : e === null || e.memoizedState.isDehydrated && (a.flags & 256) === 0 || (a.flags |= 1024, Rf())), $(a), null;
        case 26:
          var o = a.type, u = a.memoizedState;
          return e === null ? (Ra(a), u !== null ? ($(a), Un(a, u)) : ($(a), Ff(
            a,
            o,
            null,
            l,
            t
          ))) : u ? u !== e.memoizedState ? (Ra(a), $(a), Un(a, u)) : ($(a), a.flags &= -16777217) : (e = e.memoizedProps, e !== l && Ra(a), $(a), Ff(
            a,
            o,
            e,
            l,
            t
          )), null;
        case 27:
          if (us(a), t = nt.current, o = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && Ra(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(S(166));
              return $(a), null;
            }
            e = Ca.current, il(a) ? nn(a, e) : (e = Gm(o, l, t), a.stateNode = e, Ra(a));
          }
          return $(a), null;
        case 5:
          if (us(a), o = a.type, e !== null && a.stateNode != null)
            e.memoizedProps !== l && Ra(a);
          else {
            if (!l) {
              if (a.stateNode === null)
                throw Error(S(166));
              return $(a), null;
            }
            if (u = Ca.current, il(a))
              nn(a, u);
            else {
              var s = ks(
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
              u[ke] = a, u[_e] = l;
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
              e: switch (Te(u, o, l), o) {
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
          return $(a), Ff(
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
              if (e = a.stateNode, t = a.memoizedProps, l = null, o = Ae, o !== null)
                switch (o.tag) {
                  case 27:
                  case 5:
                    l = o.memoizedProps;
                }
              e[ke] = a, e = !!(e.nodeValue === t || l !== null && l.suppressHydrationWarning === !0 || zm(e.nodeValue, t)), e || bt(a, !0);
            } else
              e = ks(e).createTextNode(
                l
              ), e[ke] = a, a.stateNode = e;
          }
          return $(a), null;
        case 31:
          if (t = a.memoizedState, e === null || e.memoizedState !== null) {
            if (l = il(a), t !== null) {
              if (e === null) {
                if (!l) throw Error(S(318));
                if (e = a.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(S(557));
                e[ke] = a;
              } else
                Gt(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              $(a), e = !1;
            } else
              t = Rf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = t), e = !0;
            if (!e)
              return a.flags & 256 ? (We(a), a) : (We(a), null);
            if ((a.flags & 128) !== 0)
              throw Error(S(558));
          }
          return $(a), null;
        case 13:
          if (l = a.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (o = il(a), l !== null && l.dehydrated !== null) {
              if (e === null) {
                if (!o) throw Error(S(318));
                if (o = a.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(S(317));
                o[ke] = a;
              } else
                Gt(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
              $(a), o = !1;
            } else
              o = Rf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), o = !0;
            if (!o)
              return a.flags & 256 ? (We(a), a) : (We(a), null);
          }
          return We(a), (a.flags & 128) !== 0 ? (a.lanes = t, a) : (t = l !== null, e = e !== null && e.memoizedState !== null, t && (l = a.child, o = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (o = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== o && (l.flags |= 2048)), t !== e && t && (a.child.flags |= 8192), Hu(a, a.updateQueue), $(a), null);
        case 4:
          return Dl(), e === null && Ur(a.stateNode.containerInfo), $(a), null;
        case 10:
          return Ga(a.type), $(a), null;
        case 19:
          if (Ce(ie), l = a.memoizedState, l === null) return $(a), null;
          if (o = (a.flags & 128) !== 0, u = l.rendering, u === null)
            if (o) co(l, !1);
            else {
              if (fe !== 0 || e !== null && (e.flags & 128) !== 0)
                for (e = a.child; e !== null; ) {
                  if (u = ms(e), u !== null) {
                    for (a.flags |= 128, co(l, !1), e = u.updateQueue, a.updateQueue = e, Hu(a, e), a.subtreeFlags = 0, e = t, t = a.child; t !== null; )
                      $c(t, e), t = t.sibling;
                    return Q(
                      ie,
                      ie.current & 1 | 2
                    ), G && Ua(a, l.treeForkCount), a.child;
                  }
                  e = e.sibling;
                }
              l.tail !== null && Ye() > ws && (a.flags |= 128, o = !0, co(l, !1), a.lanes = 4194304);
            }
          else {
            if (!o)
              if (e = ms(u), e !== null) {
                if (a.flags |= 128, o = !0, e = e.updateQueue, a.updateQueue = e, Hu(a, e), co(l, !0), l.tail === null && l.tailMode === "hidden" && !u.alternate && !G)
                  return $(a), null;
              } else
                2 * Ye() - l.renderingStartTime > ws && t !== 536870912 && (a.flags |= 128, o = !0, co(l, !1), a.lanes = 4194304);
            l.isBackwards ? (u.sibling = a.child, a.child = u) : (e = l.last, e !== null ? e.sibling = u : a.child = u, l.last = u);
          }
          return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = Ye(), e.sibling = null, t = ie.current, Q(
            ie,
            o ? t & 1 | 2 : t & 1
          ), G && Ua(a, l.treeForkCount), e) : ($(a), null);
        case 22:
        case 23:
          return We(a), mr(), l = a.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (a.flags |= 8192) : l && (a.flags |= 8192), l ? (t & 536870912) !== 0 && (a.flags & 128) === 0 && ($(a), a.subtreeFlags & 6 && (a.flags |= 8192)) : $(a), t = a.updateQueue, t !== null && Hu(a, t.retryQueue), t = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), l = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (l = a.memoizedState.cachePool.pool), l !== t && (a.flags |= 2048), e !== null && Ce(Nt), null;
        case 24:
          return t = null, e !== null && (t = e.memoizedState.cache), a.memoizedState.cache !== t && (a.flags |= 2048), Ga(pe), $(a), null;
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(S(156, a.tag));
    }
    function dg(e, a) {
      switch (rr(a), a.tag) {
        case 1:
          return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 3:
          return Ga(pe), Dl(), e = a.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (a.flags = e & -65537 | 128, a) : null;
        case 26:
        case 27:
        case 5:
          return us(a), null;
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
          return Ce(ie), null;
        case 4:
          return Dl(), null;
        case 10:
          return Ga(a.type), null;
        case 22:
        case 23:
          return We(a), mr(), e !== null && Ce(Nt), e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
        case 24:
          return Ga(pe), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function $p(e, a) {
      switch (rr(a), a.tag) {
        case 3:
          Ga(pe), Dl();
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
          a.memoizedState !== null && We(a);
          break;
        case 13:
          We(a);
          break;
        case 19:
          Ce(ie);
          break;
        case 10:
          Ga(a.type);
          break;
        case 22:
        case 23:
          We(a), mr(), e !== null && Ce(Nt);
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
        K(a, a.return, f);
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
                  K(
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
        K(a, a.return, g);
      }
    }
    function em(e) {
      var a = e.updateQueue;
      if (a !== null) {
        var t = e.stateNode;
        try {
          rp(a, t);
        } catch (l) {
          K(e, e.return, l);
        }
      }
    }
    function am(e, a, t) {
      t.props = Wt(
        e.type,
        e.memoizedProps
      ), t.state = e.memoizedState;
      try {
        t.componentWillUnmount();
      } catch (l) {
        K(e, a, l);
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
        K(e, a, o);
      }
    }
    function Sa(e, a) {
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
    function tm(e) {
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
    function Gf(e, a, t) {
      try {
        var l = e.stateNode;
        Bg(l, e.type, t, a), l[_e] = a;
      } catch (o) {
        K(e, e.return, o);
      }
    }
    function lm(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && It(e.type) || e.tag === 4;
    }
    function _f(e) {
      e: for (; ; ) {
        for (; e.sibling === null; ) {
          if (e.return === null || lm(e.return)) return null;
          e = e.return;
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
          if (e.tag === 27 && It(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
          e.child.return = e, e = e.child;
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function Di(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? (t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t).insertBefore(e, a) : (a = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.appendChild(e), t = t._reactRootContainer, t != null || a.onclick !== null || (a.onclick = Na));
      else if (l !== 4 && (l === 27 && It(e.type) && (t = e.stateNode, a = null), e = e.child, e !== null))
        for (Di(e, a, t), e = e.sibling; e !== null; )
          Di(e, a, t), e = e.sibling;
    }
    function xs(e, a, t) {
      var l = e.tag;
      if (l === 5 || l === 6)
        e = e.stateNode, a ? t.insertBefore(e, a) : t.appendChild(e);
      else if (l !== 4 && (l === 27 && It(e.type) && (t = e.stateNode), e = e.child, e !== null))
        for (xs(e, a, t), e = e.sibling; e !== null; )
          xs(e, a, t), e = e.sibling;
    }
    function om(e) {
      var a = e.stateNode, t = e.memoizedProps;
      try {
        for (var l = e.type, o = a.attributes; o.length; )
          a.removeAttributeNode(o[0]);
        Te(a, l, t), a[ke] = e, a[_e] = t;
      } catch (u) {
        K(e, e.return, u);
      }
    }
    var qa = !1, ce = !1, Xf = !1, qn = typeof WeakSet == "function" ? WeakSet : Set, be = null;
    function ng(e, a) {
      if (e = e.containerInfo, zi = Bs, e = Vc(e), or(e)) {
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
              var s = 0, f = -1, i = -1, r = 0, g = 0, y = e, d = null;
              a: for (; ; ) {
                for (var m; y !== t || o !== 0 && y.nodeType !== 3 || (f = s + o), y !== u || l !== 0 && y.nodeType !== 3 || (i = s + l), y.nodeType === 3 && (s += y.nodeValue.length), (m = y.firstChild) !== null; )
                  d = y, y = m;
                for (; ; ) {
                  if (y === e) break a;
                  if (d === t && ++r === o && (f = s), d === u && ++g === l && (i = s), (m = y.nextSibling) !== null) break;
                  y = d, d = y.parentNode;
                }
                y = m;
              }
              t = f === -1 || i === -1 ? null : { start: f, end: i };
            } else t = null;
          }
        t = t || { start: 0, end: 0 };
      } else t = null;
      for (Ni = { focusedElem: e, selectionRange: t }, Bs = !1, be = a; be !== null; )
        if (a = be, e = a.child, (a.subtreeFlags & 1028) !== 0 && e !== null)
          e.return = a, be = e;
        else
          for (; be !== null; ) {
            switch (a = be, u = a.alternate, e = a.flags, a.tag) {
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
                    K(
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
              e.return = a.return, be = e;
              break;
            }
            be = a.return;
          }
    }
    function um(e, a, t) {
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
                K(t, t.return, s);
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
                K(
                  t,
                  t.return,
                  s
                );
              }
            }
          l & 64 && em(t), l & 512 && To(t, t.return);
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
              rp(e, a);
            } catch (s) {
              K(t, t.return, s);
            }
          }
          break;
        case 27:
          a === null && l & 4 && om(t);
        case 26:
        case 5:
          Ea(e, t), a === null && l & 4 && tm(t), l & 512 && To(t, t.return);
          break;
        case 12:
          Ea(e, t);
          break;
        case 31:
          Ea(e, t), l & 4 && im(e, t);
          break;
        case 13:
          Ea(e, t), l & 4 && rm(e, t), l & 64 && (e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null && (t = wg.bind(
            null,
            t
          ), zg(e, t))));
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
    function sm(e) {
      var a = e.alternate;
      a !== null && (e.alternate = null, sm(a)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (a = e.stateNode, a !== null && Ji(a)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
    }
    var oe = null, Pe = !1;
    function Oa(e, a, t) {
      for (t = t.child; t !== null; )
        fm(e, a, t), t = t.sibling;
    }
    function fm(e, a, t) {
      if (Ze && typeof Ze.onCommitFiberUnmount == "function")
        try {
          Ze.onCommitFiberUnmount(Yo, t);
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
                K(
                  t,
                  a,
                  u
                );
              }
            else
              try {
                oe.removeChild(t.stateNode);
              } catch (u) {
                K(
                  t,
                  a,
                  u
                );
              }
          break;
        case 18:
          oe !== null && (Pe ? (e = oe, Jn(
            e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
            t.stateNode
          ), Fl(e)) : Jn(oe, t.stateNode));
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
          ce || (Sa(t, a), l = t.stateNode, typeof l.componentWillUnmount == "function" && am(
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
    function im(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null))) {
        e = e.dehydrated;
        try {
          Fl(e);
        } catch (t) {
          K(a, a.return, t);
        }
      }
    }
    function rm(e, a) {
      if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
        try {
          Fl(e);
        } catch (t) {
          K(a, a.return, t);
        }
    }
    function cg(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var a = e.stateNode;
          return a === null && (a = e.stateNode = new qn()), a;
        case 22:
          return e = e.stateNode, a = e._retryCache, a === null && (a = e._retryCache = new qn()), a;
        default:
          throw Error(S(435, e.tag));
      }
    }
    function Uu(e, a) {
      var t = cg(e);
      a.forEach(function(l) {
        if (!t.has(l)) {
          t.add(l);
          var o = bg.bind(null, e, l);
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
          fm(u, s, o), oe = null, Pe = !1, u = o.alternate, u !== null && (u.return = null), o.return = null;
        }
      if (a.subtreeFlags & 13886)
        for (a = a.child; a !== null; )
          dm(a, e), a = a.sibling;
    }
    var pa = null;
    function dm(e, a) {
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
                        u = o.getElementsByTagName("title")[0], (!u || u[Jo] || u[ke] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = o.createElement(l), o.head.insertBefore(
                          u,
                          o.querySelector("head > title")
                        )), Te(u, l, t), u[ke] = e, Se(u), l = u;
                        break e;
                      case "link":
                        var s = uc(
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
                        u = o.createElement(l), Te(u, l, t), o.head.appendChild(u);
                        break;
                      case "meta":
                        if (s = uc(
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
                        u = o.createElement(l), Te(u, l, t), o.head.appendChild(u);
                        break;
                      default:
                        throw Error(S(468, l));
                    }
                    u[ke] = e, Se(u), l = u;
                  }
                  e.stateNode = l;
                } else
                  sc(
                    o,
                    e.type,
                    e.stateNode
                  );
              else
                e.stateNode = oc(
                  o,
                  l,
                  e.memoizedProps
                );
            else
              u !== l ? (u === null ? t.stateNode !== null && (t = t.stateNode, t.parentNode.removeChild(t)) : u.count--, l === null ? sc(
                o,
                e.type,
                e.stateNode
              ) : oc(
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
          ze(a, e), Ne(e), l & 512 && (ce || t === null || Sa(t, t.return)), t !== null && l & 4 && Gf(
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
              K(e, e.return, b);
            }
          }
          l & 4 && e.stateNode != null && (o = e.memoizedProps, Gf(
            e,
            o,
            t !== null ? t.memoizedProps : o
          )), l & 1024 && (Xf = !0);
          break;
        case 6:
          if (ze(a, e), Ne(e), l & 4) {
            if (e.stateNode === null)
              throw Error(S(162));
            l = e.memoizedProps, t = e.stateNode;
            try {
              t.nodeValue = l;
            } catch (b) {
              K(e, e.return, b);
            }
          }
          break;
        case 3:
          if (es = null, o = pa, pa = As(a.containerInfo), ze(a, e), pa = o, Ne(e), l & 4 && t !== null && t.memoizedState.isDehydrated)
            try {
              Fl(a.containerInfo);
            } catch (b) {
              K(e, e.return, b);
            }
          Xf && (Xf = !1, nm(e));
          break;
        case 4:
          l = pa, pa = As(
            e.stateNode.containerInfo
          ), ze(a, e), Ne(e), pa = l;
          break;
        case 12:
          ze(a, e), Ne(e);
          break;
        case 31:
          ze(a, e), Ne(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Uu(e, l)));
          break;
        case 13:
          ze(a, e), Ne(e), e.child.flags & 8192 && e.memoizedState !== null != (t !== null && t.memoizedState !== null) && (_s = Ye()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Uu(e, l)));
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
                      var y = i.memoizedProps.style, d = y != null && y.hasOwnProperty("display") ? y.display : null;
                      f.style.display = d == null || typeof d == "boolean" ? "" : ("" + d).trim();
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
                    o ? $n(m, !0) : $n(i.stateNode, !1);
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
          l & 4 && (l = e.updateQueue, l !== null && (t = l.retryQueue, t !== null && (l.retryQueue = null, Uu(e, t))));
          break;
        case 19:
          ze(a, e), Ne(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Uu(e, l)));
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
            if (lm(l)) {
              t = l;
              break;
            }
            l = l.return;
          }
          if (t == null) throw Error(S(160));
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
          K(e, e.return, g);
        }
        e.flags &= -3;
      }
      a & 4096 && (e.flags &= -4097);
    }
    function nm(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var a = e;
          nm(a), a.tag === 5 && a.flags & 1024 && a.stateNode.reset(), e = e.sibling;
        }
    }
    function Ea(e, a) {
      if (a.subtreeFlags & 8772)
        for (a = a.child; a !== null; )
          um(e, a.alternate, a), a = a.sibling;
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
            typeof t.componentWillUnmount == "function" && am(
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
                K(l, l.return, r);
              }
            if (l = u, o = l.updateQueue, o !== null) {
              var f = l.stateNode;
              try {
                var i = o.shared.hiddenCallbacks;
                if (i !== null)
                  for (o.shared.hiddenCallbacks = null, o = 0; o < i.length; o++)
                    ip(i[o], f);
              } catch (r) {
                K(l, l.return, r);
              }
            }
            t && s & 64 && em(u), To(u, u.return);
            break;
          case 27:
            om(u);
          case 26:
          case 5:
            Ha(
              o,
              u,
              t
            ), t && l === null && s & 4 && tm(u), To(u, u.return);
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
            ), t && s & 4 && im(o, u);
            break;
          case 13:
            Ha(
              o,
              u,
              t
            ), t && s & 4 && rm(o, u);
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
    function Br(e, a) {
      var t = null;
      e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), e = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (e = a.memoizedState.cachePool.pool), e !== t && (e != null && e.refCount++, t != null && eu(t));
    }
    function Dr(e, a) {
      e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && eu(e));
    }
    function ca(e, a, t, l) {
      if (a.subtreeFlags & 10256)
        for (a = a.child; a !== null; )
          cm(
            e,
            a,
            t,
            l
          ), a = a.sibling;
    }
    function cm(e, a, t, l) {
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
              K(a, a.return, i);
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
          )), o & 2048 && Br(s, a);
          break;
        case 24:
          ca(
            e,
            a,
            t,
            l
          ), o & 2048 && Dr(a.alternate, a);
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
            )), o && r & 2048 && Br(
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
            ), o && r & 2048 && Dr(s.alternate, s);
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
    function rl(e, a, t) {
      if (e.subtreeFlags & wo)
        for (e = e.child; e !== null; )
          pm(
            e,
            a,
            t
          ), e = e.sibling;
    }
    function pm(e, a, t) {
      switch (e.tag) {
        case 26:
          rl(
            e,
            a,
            t
          ), e.flags & wo && e.memoizedState !== null && Zg(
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
          pa = As(e.stateNode.containerInfo), rl(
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
    function mm(e) {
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
            be = l, gm(
              l,
              e
            );
          }
        mm(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; )
          hm(e), e = e.sibling;
    }
    function hm(e) {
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
            be = l, gm(
              l,
              e
            );
          }
        mm(e);
      }
      for (e = e.child; e !== null; ) {
        switch (a = e, a.tag) {
          case 0:
          case 11:
          case 15:
            St(8, a, a.return), Ju(a);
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
    function gm(e, a) {
      for (; be !== null; ) {
        var t = be;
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
        if (l = t.child, l !== null) l.return = t, be = l;
        else
          e: for (t = e; be !== null; ) {
            l = be;
            var o = l.sibling, u = l.return;
            if (sm(l), l === t) {
              be = null;
              break e;
            }
            if (o !== null) {
              o.return = u, be = o;
              break e;
            }
            be = u;
          }
      }
    }
    var pg = {
      getCacheForType: function(e) {
        var a = Me(pe), t = a.data.get(e);
        return t === void 0 && (t = e(), a.data.set(e, t)), t;
      },
      cacheSignal: function() {
        return Me(pe).controller.signal;
      }
    }, mg = typeof WeakMap == "function" ? WeakMap : Map, _ = 0, Z = null, P = null, F = 0, W = 0, Ve = null, it = !1, Wl = !1, Rr = !1, ja = 0, fe = 0, Ct = 0, Ft = 0, Or = 0, je = 0, ql = 0, Do = null, Fe = null, Ri = !1, _s = 0, Lm = 0, ws = 1 / 0, bs = null, ht = null, ge = 0, gt = null, zl = null, _a = 0, Oi = 0, Ei = null, ym = null, Ro = 0, Hi = null;
    function Je() {
      return (_ & 2) !== 0 && F !== 0 ? F & -F : R.T !== null ? Hr() : Ac();
    }
    function xm() {
      if (je === 0)
        if ((F & 536870912) === 0 || G) {
          var e = ku;
          ku <<= 1, (ku & 3932160) === 0 && (ku = 262144), je = e;
        } else je = 536870912;
      return e = ea.current, e !== null && (e.flags |= 32), je;
    }
    function Ge(e, a, t) {
      (e === Z && (W === 2 || W === 9) || e.cancelPendingCommit !== null) && (Nl(e, 0), rt(
        e,
        F,
        je,
        !1
      )), Qo(e, t), ((_ & 2) === 0 || e !== Z) && (e === Z && ((_ & 2) === 0 && (Ft |= t), fe === 4 && rt(
        e,
        F,
        je,
        !1
      )), Ia(e));
    }
    function wm(e, a, t) {
      if ((_ & 6) !== 0) throw Error(S(327));
      var l = !t && (a & 127) === 0 && (a & e.expiredLanes) === 0 || Zo(e, a), o = l ? Lg(e, a) : Vf(e, a, !0), u = l;
      do {
        if (o === 0) {
          Wl && !l && rt(e, a, 0, !1);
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
                var i = f.current.memoizedState.isDehydrated;
                if (i && (Nl(f, s).flags |= 256), s = Vf(
                  f,
                  s,
                  !1
                ), s !== 2) {
                  if (Rr && !i) {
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
                  je,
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
            if ((a & 62914560) === a && (o = _s + 300 - Ye(), 10 < o)) {
              if (rt(
                l,
                a,
                je,
                !it
              ), Rs(l, 0, !0) !== 0) break e;
              _a = a, l.timeoutHandle = Pm(
                zn.bind(
                  null,
                  l,
                  t,
                  Fe,
                  bs,
                  Ri,
                  a,
                  je,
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
            zn(
              l,
              t,
              Fe,
              bs,
              Ri,
              a,
              je,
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
    function zn(e, a, t, l, o, u, s, f, i, r, g, y, d, m) {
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
        }, pm(
          a,
          u,
          y
        );
        var b = (u & 62914560) === u ? _s - Ye() : (u & 4194048) === u ? Lm - Ye() : 0;
        if (b = Qg(
          y,
          b
        ), b !== null) {
          _a = u, e.cancelPendingCommit = b(
            Pn.bind(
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
              d,
              m
            )
          ), rt(e, u, s, !r);
          return;
        }
      }
      Pn(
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
    function hg(e) {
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
      a &= ~Or, a &= ~Ft, e.suspendedLanes |= a, e.pingedLanes &= ~a, l && (e.warmLanes |= a), l = e.expirationTimes;
      for (var o = a; 0 < o; ) {
        var u = 31 - Qe(o), s = 1 << u;
        l[u] = -1, o &= ~s;
      }
      t !== 0 && vc(e, t, a);
    }
    function Xs() {
      return (_ & 6) === 0 ? (lu(0, !1), !1) : !0;
    }
    function Er() {
      if (P !== null) {
        if (W === 0)
          var e = P.return;
        else
          e = P, Pa = Qt = null, xr(e), Ml = null, Po = 0, e = P;
        for (; e !== null; )
          $p(e.alternate, e), e = e.return;
        P = null;
      }
    }
    function Nl(e, a) {
      var t = e.timeoutHandle;
      t !== -1 && (e.timeoutHandle = -1, Og(t)), t = e.cancelPendingCommit, t !== null && (e.cancelPendingCommit = null, t()), _a = 0, Er(), Z = e, P = t = Fa(e.current, null), F = a, W = 0, Ve = null, it = !1, Wl = Zo(e, a), Rr = !1, ql = je = Or = Ft = Ct = fe = 0, Fe = Do = null, Ri = !1, (a & 8) !== 0 && (a |= a & 32);
      var l = e.entangledLanes;
      if (l !== 0)
        for (e = e.entanglements, l &= a; 0 < l; ) {
          var o = 31 - Qe(l), u = 1 << o;
          a |= e[o], l &= ~u;
        }
      return ja = a, Us(), t;
    }
    function bm(e, a) {
      E = null, R.H = Go, a === Vl || a === zs ? (a = gn(), W = 3) : a === cr ? (a = gn(), W = 4) : W = a === Mr ? 8 : a !== null && typeof a == "object" && typeof a.then == "function" ? 6 : 1, Ve = a, P === null && (fe = 1, Ls(
        e,
        fa(a, e.current)
      ));
    }
    function Sm() {
      var e = ea.current;
      return e === null ? !0 : (F & 4194048) === F ? ra === null : (F & 62914560) === F || (F & 536870912) !== 0 ? e === ra : !1;
    }
    function Cm() {
      var e = R.H;
      return R.H = Go, e === null ? Go : e;
    }
    function vm() {
      var e = R.A;
      return R.A = pg, e;
    }
    function Ss() {
      fe = 4, it || (F & 4194048) !== F && ea.current !== null || (Wl = !0), (Ct & 134217727) === 0 && (Ft & 134217727) === 0 || Z === null || rt(
        Z,
        F,
        je,
        !1
      );
    }
    function Vf(e, a, t) {
      var l = _;
      _ |= 2;
      var o = Cm(), u = vm();
      (Z !== e || F !== a) && (bs = null, Nl(e, a)), a = !1;
      var s = fe;
      e: do
        try {
          if (W !== 0 && P !== null) {
            var f = P, i = Ve;
            switch (W) {
              case 8:
                Er(), s = 6;
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                ea.current === null && (a = !0);
                var r = W;
                if (W = 0, Ve = null, Cl(e, f, i, r), t && Wl) {
                  s = 0;
                  break e;
                }
                break;
              default:
                r = W, W = 0, Ve = null, Cl(e, f, i, r);
            }
          }
          gg(), s = fe;
          break;
        } catch (g) {
          bm(e, g);
        }
      while (!0);
      return a && e.shellSuspendCounter++, Pa = Qt = null, _ = l, R.H = o, R.A = u, P === null && (Z = null, F = 0, Us()), s;
    }
    function gg() {
      for (; P !== null; ) Im(P);
    }
    function Lg(e, a) {
      var t = _;
      _ |= 2;
      var l = Cm(), o = vm();
      Z !== e || F !== a ? (bs = null, ws = Ye() + 500, Nl(e, a)) : Wl = Zo(
        e,
        a
      );
      e: do
        try {
          if (W !== 0 && P !== null) {
            a = P;
            var u = Ve;
            a: switch (W) {
              case 1:
                W = 0, Ve = null, Cl(e, a, u, 1);
                break;
              case 2:
              case 9:
                if (hn(u)) {
                  W = 0, Ve = null, Nn(a);
                  break;
                }
                a = function() {
                  W !== 2 && W !== 9 || Z !== e || (W = 7), Ia(e);
                }, u.then(a, a);
                break e;
              case 3:
                W = 7;
                break e;
              case 4:
                W = 5;
                break e;
              case 7:
                hn(u) ? (W = 0, Ve = null, Nn(a)) : (W = 0, Ve = null, Cl(e, a, u, 7));
                break;
              case 5:
                var s = null;
                switch (P.tag) {
                  case 26:
                    s = P.memoizedState;
                  case 5:
                  case 27:
                    var f = P;
                    if (s ? Vm(s) : f.stateNode.complete) {
                      W = 0, Ve = null;
                      var i = f.sibling;
                      if (i !== null) P = i;
                      else {
                        var r = f.return;
                        r !== null ? (P = r, Vs(r)) : P = null;
                      }
                      break a;
                    }
                }
                W = 0, Ve = null, Cl(e, a, u, 5);
                break;
              case 6:
                W = 0, Ve = null, Cl(e, a, u, 6);
                break;
              case 8:
                Er(), fe = 6;
                break e;
              default:
                throw Error(S(462));
            }
          }
          yg();
          break;
        } catch (g) {
          bm(e, g);
        }
      while (!0);
      return Pa = Qt = null, R.H = l, R.A = o, _ = t, P !== null ? 0 : (Z = null, F = 0, Us(), fe);
    }
    function yg() {
      for (; P !== null && !F1(); )
        Im(P);
    }
    function Im(e) {
      var a = Jp(e.alternate, e, ja);
      e.memoizedProps = e.pendingProps, a === null ? Vs(e) : P = a;
    }
    function Nn(e) {
      var a = e, t = a.alternate;
      switch (a.tag) {
        case 15:
        case 0:
          a = Rn(
            t,
            a,
            a.pendingProps,
            a.type,
            void 0,
            F
          );
          break;
        case 11:
          a = Rn(
            t,
            a,
            a.pendingProps,
            a.type.render,
            a.ref,
            F
          );
          break;
        case 5:
          xr(a);
        default:
          $p(t, a), a = P = $c(a, ja), a = Jp(t, a, ja);
      }
      e.memoizedProps = e.pendingProps, a === null ? Vs(e) : P = a;
    }
    function Cl(e, a, t, l) {
      Pa = Qt = null, xr(a), Ml = null, Po = 0;
      var o = a.return;
      try {
        if (sg(
          e,
          o,
          a,
          t,
          F
        )) {
          fe = 1, Ls(
            e,
            fa(t, e.current)
          ), P = null;
          return;
        }
      } catch (u) {
        if (o !== null) throw P = o, u;
        fe = 1, Ls(
          e,
          fa(t, e.current)
        ), P = null;
        return;
      }
      a.flags & 32768 ? (G || l === 1 ? e = !0 : Wl || (F & 536870912) !== 0 ? e = !1 : (it = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = ea.current, l !== null && l.tag === 13 && (l.flags |= 16384))), km(a, e)) : Vs(a);
    }
    function Vs(e) {
      var a = e;
      do {
        if ((a.flags & 32768) !== 0) {
          km(
            a,
            it
          );
          return;
        }
        e = a.return;
        var t = rg(
          a.alternate,
          a,
          ja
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
      fe === 0 && (fe = 5);
    }
    function km(e, a) {
      do {
        var t = dg(e.alternate, e);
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
      fe = 6, P = null;
    }
    function Pn(e, a, t, l, o, u, s, f, i) {
      e.cancelPendingCommit = null;
      do
        Ws();
      while (ge !== 0);
      if ((_ & 6) !== 0) throw Error(S(327));
      if (a !== null) {
        if (a === e.current) throw Error(S(177));
        if (u = a.lanes | a.childLanes, u |= ur, Q1(
          e,
          t,
          u,
          s,
          f,
          i
        ), e === Z && (P = Z = null, F = 0), zl = a, gt = e, _a = t, Oi = u, Ei = o, ym = l, (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Sg(ss, function() {
          return Dm(), null;
        })) : (e.callbackNode = null, e.callbackPriority = 0), l = (a.flags & 13878) !== 0, (a.subtreeFlags & 13878) !== 0 || l) {
          l = R.T, R.T = null, o = X.p, X.p = 2, s = _, _ |= 4;
          try {
            ng(e, a, t);
          } finally {
            _ = s, X.p = o, R.T = l;
          }
        }
        ge = 1, Am(), Mm(), Tm();
      }
    }
    function Am() {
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
            dm(a, e);
            var u = Ni, s = Vc(e.containerInfo), f = u.focusedElem, i = u.selectionRange;
            if (s !== f && f && f.ownerDocument && Xc(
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
                  var y = f.ownerDocument || document, d = y && y.defaultView || window;
                  if (d.getSelection) {
                    var m = d.getSelection(), b = f.textContent.length, C = Math.min(i.start, b), I = i.end === void 0 ? C : Math.min(i.end, b);
                    !m.extend && C > I && (s = I, I = C, C = s);
                    var p = fn(
                      f,
                      C
                    ), n = fn(
                      f,
                      I
                    );
                    if (p && n && (m.rangeCount !== 1 || m.anchorNode !== p.node || m.anchorOffset !== p.offset || m.focusNode !== n.node || m.focusOffset !== n.offset)) {
                      var h = y.createRange();
                      h.setStart(p.node, p.offset), m.removeAllRanges(), C > I ? (m.addRange(h), m.extend(n.node, n.offset)) : (h.setEnd(n.node, n.offset), m.addRange(h));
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
            Bs = !!zi, Ni = zi = null;
          } finally {
            _ = o, X.p = l, R.T = t;
          }
        }
        e.current = a, ge = 2;
      }
    }
    function Mm() {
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
            um(e, a.alternate, a);
          } finally {
            _ = o, X.p = l, R.T = t;
          }
        }
        ge = 3;
      }
    }
    function Tm() {
      if (ge === 4 || ge === 3) {
        ge = 0, G1();
        var e = gt, a = zl, t = _a, l = ym;
        (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? ge = 5 : (ge = 0, zl = gt = null, Bm(e, e.pendingLanes));
        var o = e.pendingLanes;
        if (o === 0 && (ht = null), Qi(t), a = a.stateNode, Ze && typeof Ze.onCommitFiberRoot == "function")
          try {
            Ze.onCommitFiberRoot(
              Yo,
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
        (_a & 3) !== 0 && Ws(), Ia(e), o = e.pendingLanes, (t & 261930) !== 0 && (o & 42) !== 0 ? e === Hi ? Ro++ : (Ro = 0, Hi = e) : Ro = 0, lu(0, !1);
      }
    }
    function Bm(e, a) {
      (e.pooledCacheLanes &= a) === 0 && (a = e.pooledCache, a != null && (e.pooledCache = null, eu(a)));
    }
    function Ws() {
      return Am(), Mm(), Tm(), Dm();
    }
    function Dm() {
      if (ge !== 5) return !1;
      var e = gt, a = Oi;
      Oi = 0;
      var t = Qi(_a), l = R.T, o = X.p;
      try {
        X.p = 32 > t ? 32 : t, R.T = null, t = Ei, Ei = null;
        var u = gt, s = _a;
        if (ge = 0, zl = gt = null, _a = 0, (_ & 6) !== 0) throw Error(S(331));
        var f = _;
        if (_ |= 4, hm(u.current), cm(
          u,
          u.current,
          s,
          t
        ), _ = f, lu(0, !1), Ze && typeof Ze.onPostCommitFiberRoot == "function")
          try {
            Ze.onPostCommitFiberRoot(Yo, u);
          } catch {
          }
        return !0;
      } finally {
        X.p = o, R.T = l, Bm(e, a);
      }
    }
    function Fn(e, a, t) {
      a = fa(t, a), a = Mi(e.stateNode, a, 2), e = mt(e, a, 2), e !== null && (Qo(e, 2), Ia(e));
    }
    function K(e, a, t) {
      if (e.tag === 3)
        Fn(e, e, t);
      else
        for (; a !== null; ) {
          if (a.tag === 3) {
            Fn(
              a,
              e,
              t
            );
            break;
          } else if (a.tag === 1) {
            var l = a.stateNode;
            if (typeof a.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (ht === null || !ht.has(l))) {
              e = fa(t, e), t = Wp(2), l = mt(a, t, 2), l !== null && (Kp(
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
      o.has(t) || (Rr = !0, o.add(t), e = xg.bind(null, e, a, t), a.then(e, e));
    }
    function xg(e, a, t) {
      var l = e.pingCache;
      l !== null && l.delete(a), e.pingedLanes |= e.suspendedLanes & t, e.warmLanes &= ~t, Z === e && (F & t) === t && (fe === 4 || fe === 3 && (F & 62914560) === F && 300 > Ye() - _s ? (_ & 2) === 0 && Nl(e, 0) : Or |= t, ql === F && (ql = 0)), Ia(e);
    }
    function Rm(e, a) {
      a === 0 && (a = Cc()), e = Zt(e, a), e !== null && (Qo(e, a), Ia(e));
    }
    function wg(e) {
      var a = e.memoizedState, t = 0;
      a !== null && (t = a.retryLane), Rm(e, t);
    }
    function bg(e, a) {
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
      l !== null && l.delete(a), Rm(e, t);
    }
    function Sg(e, a) {
      return Yi(e, a);
    }
    var Cs = null, nl = null, Ui = !1, vs = !1, Kf = !1, dt = 0;
    function Ia(e) {
      e !== nl && e.next === null && (nl === null ? Cs = nl = e : nl = nl.next = e), vs = !0, Ui || (Ui = !0, vg());
    }
    function lu(e, a) {
      if (!Kf && vs) {
        Kf = !0;
        do
          for (var t = !1, l = Cs; l !== null; ) {
            if (!a)
              if (e !== 0) {
                var o = l.pendingLanes;
                if (o === 0) var u = 0;
                else {
                  var s = l.suspendedLanes, f = l.pingedLanes;
                  u = (1 << 31 - Qe(42 | e) + 1) - 1, u &= o & ~(s & ~f), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
                }
                u !== 0 && (t = !0, Gn(l, u));
              } else
                u = F, u = Rs(
                  l,
                  l === Z ? u : 0,
                  l.cancelPendingCommit !== null || l.timeoutHandle !== -1
                ), (u & 3) === 0 || Zo(l, u) || (t = !0, Gn(l, u));
            l = l.next;
          }
        while (t);
        Kf = !1;
      }
    }
    function Cg() {
      Om();
    }
    function Om() {
      vs = Ui = !1;
      var e = 0;
      dt !== 0 && Rg() && (e = dt);
      for (var a = Ye(), t = null, l = Cs; l !== null; ) {
        var o = l.next, u = Em(l, a);
        u === 0 ? (l.next = null, t === null ? Cs = o : t.next = o, o === null && (nl = t)) : (t = l, (e !== 0 || (u & 3) !== 0) && (vs = !0)), l = o;
      }
      ge !== 0 && ge !== 5 || lu(e, !1), dt !== 0 && (dt = 0);
    }
    function Em(e, a) {
      for (var t = e.suspendedLanes, l = e.pingedLanes, o = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
        var s = 31 - Qe(u), f = 1 << s, i = o[s];
        i === -1 ? ((f & t) === 0 || (f & l) !== 0) && (o[s] = Z1(f, a)) : i <= a && (e.expiredLanes |= f), u &= ~f;
      }
      if (a = Z, t = F, t = Rs(
        e,
        e === a ? t : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l = e.callbackNode, t === 0 || e === a && (W === 2 || W === 9) || e.cancelPendingCommit !== null)
        return l !== null && l !== null && Sf(l), e.callbackNode = null, e.callbackPriority = 0;
      if ((t & 3) === 0 || Zo(e, t)) {
        if (a = t & -t, a === e.callbackPriority) return a;
        switch (l !== null && Sf(l), Qi(t)) {
          case 2:
          case 8:
            t = bc;
            break;
          case 32:
            t = ss;
            break;
          case 268435456:
            t = Sc;
            break;
          default:
            t = ss;
        }
        return l = Hm.bind(null, e), t = Yi(t, l), e.callbackPriority = a, e.callbackNode = t, a;
      }
      return l !== null && l !== null && Sf(l), e.callbackPriority = 2, e.callbackNode = null, 2;
    }
    function Hm(e, a) {
      if (ge !== 0 && ge !== 5)
        return e.callbackNode = null, e.callbackPriority = 0, null;
      var t = e.callbackNode;
      if (Ws() && e.callbackNode !== t)
        return null;
      var l = F;
      return l = Rs(
        e,
        e === Z ? l : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      ), l === 0 ? null : (wm(e, l, a), Em(e, Ye()), e.callbackNode != null && e.callbackNode === t ? Hm.bind(null, e) : null);
    }
    function Gn(e, a) {
      if (Ws()) return null;
      wm(e, a, !0);
    }
    function vg() {
      Eg(function() {
        (_ & 6) !== 0 ? Yi(
          wc,
          Cg
        ) : Om();
      });
    }
    function Hr() {
      if (dt === 0) {
        var e = El;
        e === 0 && (e = Iu, Iu <<= 1, (Iu & 261888) === 0 && (Iu = 256)), dt = e;
      }
      return dt;
    }
    function _n(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : _u("" + e);
    }
    function Xn(e, a) {
      var t = a.ownerDocument.createElement("input");
      return t.name = a.name, t.value = a.value, e.id && t.setAttribute("form", e.id), a.parentNode.insertBefore(t, a), e = new FormData(e), t.parentNode.removeChild(t), e;
    }
    function Ig(e, a, t, l, o) {
      if (a === "submit" && t && t.stateNode === o) {
        var u = _n(
          (o[_e] || null).action
        ), s = l.submitter;
        s && (a = (a = s[_e] || null) ? _n(a.formAction) : s.getAttribute("formAction"), a !== null && (u = a, s = null));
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
                  if (dt !== 0) {
                    var i = s ? Xn(o, s) : new FormData(o);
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
                  typeof u == "function" && (f.preventDefault(), i = s ? Xn(o, s) : new FormData(o), ki(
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
    for (qu = 0; qu < mi.length; qu++)
      zu = mi[qu], Vn = zu.toLowerCase(), Wn = zu[0].toUpperCase() + zu.slice(1), ma(
        Vn,
        "on" + Wn
      );
    var zu, Vn, Wn, qu;
    ma(Kc, "onAnimationEnd");
    ma(jc, "onAnimationIteration");
    ma(Yc, "onAnimationStart");
    ma("dblclick", "onDoubleClick");
    ma("focusin", "onFocus");
    ma("focusout", "onBlur");
    ma(_0, "onTransitionRun");
    ma(X0, "onTransitionStart");
    ma(V0, "onTransitionCancel");
    ma(Zc, "onTransitionEnd");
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
    ), kg = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_o)
    );
    function Um(e, a) {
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
                is(g);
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
                is(g);
              }
              o.currentTarget = null, u = i;
            }
        }
      }
    }
    function N(e, a) {
      var t = a[si];
      t === void 0 && (t = a[si] = /* @__PURE__ */ new Set());
      var l = e + "__bubble";
      t.has(l) || (qm(a, e, 2, !1), t.add(l));
    }
    function jf(e, a, t) {
      var l = 0;
      a && (l |= 4), qm(
        t,
        e,
        l,
        a
      );
    }
    var Nu = "_reactListening" + Math.random().toString(36).slice(2);
    function Ur(e) {
      if (!e[Nu]) {
        e[Nu] = !0, Mc.forEach(function(t) {
          t !== "selectionchange" && (kg.has(t) || jf(t, !1, e), jf(t, !0, e));
        });
        var a = e.nodeType === 9 ? e : e.ownerDocument;
        a === null || a[Nu] || (a[Nu] = !0, jf("selectionchange", !1, a));
      }
    }
    function qm(e, a, t, l) {
      switch (Zm(a)) {
        case 2:
          var o = eL;
          break;
        case 8:
          o = aL;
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
      Uc(function() {
        var r = u, g = er(t), y = [];
        e: {
          var d = Qc.get(e);
          if (d !== void 0) {
            var m = Os, b = e;
            switch (e) {
              case "keypress":
                if (Vu(t) === 0) break e;
              case "keydown":
              case "keyup":
                m = b0;
                break;
              case "focusin":
                b = "focus", m = Af;
                break;
              case "focusout":
                b = "blur", m = Af;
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
                m = Jd;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                m = r0;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                m = v0;
                break;
              case Kc:
              case jc:
              case Yc:
                m = c0;
                break;
              case Zc:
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
                m = en;
                break;
              case "toggle":
              case "beforetoggle":
                m = B0;
            }
            var C = (a & 4) !== 0, I = !C && (e === "scroll" || e === "scrollend"), p = C ? d !== null ? d + "Capture" : null : d;
            C = [];
            for (var n = r, h; n !== null; ) {
              var x = n;
              if (h = x.stateNode, x = x.tag, x !== 5 && x !== 26 && x !== 27 || h === null || p === null || (x = Ho(n, p), x != null && C.push(
                Xo(n, x, h)
              )), I) break;
              n = n.return;
            }
            0 < C.length && (d = new m(
              d,
              b,
              null,
              t,
              g
            ), y.push({ event: d, listeners: C }));
          }
        }
        if ((a & 7) === 0) {
          e: {
            if (d = e === "mouseover" || e === "pointerover", m = e === "mouseout" || e === "pointerout", d && t !== di && (b = t.relatedTarget || t.fromElement) && (ml(b) || b[Gl]))
              break e;
            if ((m || d) && (d = g.window === g ? g : (d = g.ownerDocument) ? d.defaultView || d.parentWindow : window, m ? (b = t.relatedTarget || t.toElement, m = r, b = b ? ml(b) : null, b !== null && (I = jo(b), C = b.tag, b !== I || C !== 5 && C !== 27 && C !== 6) && (b = null)) : (m = null, b = r), m !== b)) {
              if (C = Jd, x = "onMouseLeave", p = "onMouseEnter", n = "mouse", (e === "pointerout" || e === "pointerover") && (C = en, x = "onPointerLeave", p = "onPointerEnter", n = "pointer"), I = m == null ? d : yo(m), h = b == null ? d : yo(b), d = new C(
                x,
                n + "leave",
                m,
                t,
                g
              ), d.target = I, d.relatedTarget = h, x = null, ml(g) === r && (C = new C(
                p,
                n + "enter",
                b,
                t,
                g
              ), C.target = h, C.relatedTarget = I, x = C), I = x, m && b)
                a: {
                  for (C = Ag, p = m, n = b, h = 0, x = p; x; x = C(x))
                    h++;
                  x = 0;
                  for (var k = n; k; k = C(k))
                    x++;
                  for (; 0 < h - x; )
                    p = C(p), h--;
                  for (; 0 < x - h; )
                    n = C(n), x--;
                  for (; h--; ) {
                    if (p === n || n !== null && p === n.alternate) {
                      C = p;
                      break a;
                    }
                    p = C(p), n = C(n);
                  }
                  C = null;
                }
              else C = null;
              m !== null && Kn(
                y,
                d,
                m,
                C,
                !1
              ), b !== null && I !== null && Kn(
                y,
                I,
                b,
                C,
                !0
              );
            }
          }
          e: {
            if (d = r ? yo(r) : window, m = d.nodeName && d.nodeName.toLowerCase(), m === "select" || m === "input" && d.type === "file")
              var T = on;
            else if (ln(d))
              if (Gc)
                T = P0;
              else {
                T = z0;
                var v = q0;
              }
            else
              m = d.nodeName, !m || m.toLowerCase() !== "input" || d.type !== "checkbox" && d.type !== "radio" ? r && $i(r.elementType) && (T = on) : T = N0;
            if (T && (T = T(e, r))) {
              Fc(
                y,
                T,
                t,
                g
              );
              break e;
            }
            v && v(e, d, r), e === "focusout" && r && d.type === "number" && r.memoizedProps.value != null && ri(d, "number", d.value);
          }
          switch (v = r ? yo(r) : window, e) {
            case "focusin":
              (ln(v) || v.contentEditable === "true") && (Ll = v, ci = r, Co = null);
              break;
            case "focusout":
              Co = ci = Ll = null;
              break;
            case "mousedown":
              pi = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              pi = !1, rn(y, t, g);
              break;
            case "selectionchange":
              if (G0) break;
            case "keydown":
            case "keyup":
              rn(y, t, g);
          }
          var M;
          if (lr)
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
            gl ? Nc(e, t) && (B = "onCompositionEnd") : e === "keydown" && t.keyCode === 229 && (B = "onCompositionStart");
          B && (zc && t.locale !== "ko" && (gl || B !== "onCompositionStart" ? B === "onCompositionEnd" && gl && (M = qc()) : (ft = g, ar = "value" in ft ? ft.value : ft.textContent, gl = !0)), v = Is(r, B), 0 < v.length && (B = new $d(
            B,
            e,
            null,
            t,
            g
          ), y.push({ event: B, listeners: v }), M ? B.data = M : (M = Pc(t), M !== null && (B.data = M)))), (M = R0 ? O0(e, t) : E0(e, t)) && (B = Is(r, "onBeforeInput"), 0 < B.length && (v = new $d(
            "onBeforeInput",
            "beforeinput",
            null,
            t,
            g
          ), y.push({
            event: v,
            listeners: B
          }), v.data = M)), Ig(
            y,
            e,
            r,
            t,
            g
          );
        }
        Um(y, a);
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
    function Kn(e, a, t, l, o) {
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
    var Mg = /\r\n?/g, Tg = /\u0000|\uFFFD/g;
    function jn(e) {
      return (typeof e == "string" ? e : "" + e).replace(Mg, `
`).replace(Tg, "");
    }
    function zm(e, a) {
      return a = jn(a), jn(e) === a;
    }
    function j(e, a, t, l, o, u) {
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
          Hc(e, l, u);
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
          l = _u("" + l), e.setAttribute(t, l);
          break;
        case "onClick":
          l != null && (e.onclick = Na);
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
          N("beforetoggle", e), N("toggle", e), Gu(e, "popover", l);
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
          Gu(e, "is", l);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (t = u0.get(t) || t, Gu(e, t, l));
      }
    }
    function qi(e, a, t, l, o, u) {
      switch (t) {
        case "style":
          Hc(e, l, u);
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
          l != null && N("scroll", e);
          break;
        case "onScrollEnd":
          l != null && N("scrollend", e);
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
          if (!Tc.hasOwnProperty(t))
            e: {
              if (t[0] === "o" && t[1] === "n" && (o = t.endsWith("Capture"), a = t.slice(2, o ? t.length - 7 : void 0), u = e[_e] || null, u = u != null ? u[t] : null, typeof u == "function" && e.removeEventListener(a, u, o), typeof l == "function")) {
                typeof u != "function" && u !== null && (t in e ? e[t] = null : e.hasAttribute(t) && e.removeAttribute(t)), e.addEventListener(a, l, o);
                break e;
              }
              t in e ? e[t] = l : l === !0 ? e.setAttribute(t, "") : Gu(e, t, l);
            }
      }
    }
    function Te(e, a, t) {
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
                    throw Error(S(137, a));
                  default:
                    j(e, a, u, s, t, null);
                }
            }
          o && j(e, a, "srcSet", t.srcSet, t, null), l && j(e, a, "src", t.src, t, null);
          return;
        case "input":
          N("invalid", e);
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
          Rc(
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
          a = u, t = s, e.multiple = !!l, a != null ? Il(e, !!l, a, !1) : t != null && Il(e, !!l, t, !0);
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
                  if (f != null) throw Error(S(91));
                  break;
                default:
                  j(e, a, s, f, t, null);
              }
          Ec(e, l, o, u);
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
          for (l = 0; l < _o.length; l++)
            N(_o[l], e);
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
          if ($i(a)) {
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
        t.hasOwnProperty(f) && (l = t[f], l != null && j(e, a, f, l, t, null));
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
          for (var d in l) {
            var m = l[d];
            if (y = t[d], l.hasOwnProperty(d) && (m != null || y != null))
              switch (d) {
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
                    d,
                    m,
                    l,
                    y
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
          m = s = f = d = null;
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
                  d = u;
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
          a = f, t = s, l = m, d != null ? Il(e, !!t, d, !1) : !!l != !!t && (a != null ? Il(e, !!t, a, !0) : Il(e, !!t, t ? [] : "", !1));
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
                  j(e, a, f, null, l, o);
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
                  if (o != null) throw Error(S(91));
                  break;
                default:
                  o !== u && j(e, a, s, o, l, u);
              }
          Oc(e, d, m);
          return;
        case "option":
          for (var b in t)
            d = t[b], t.hasOwnProperty(b) && d != null && !l.hasOwnProperty(b) && (b === "selected" ? e.selected = !1 : j(
              e,
              a,
              b,
              null,
              l,
              d
            ));
          for (i in l)
            d = l[i], m = t[i], l.hasOwnProperty(i) && d !== m && (d != null || m != null) && (i === "selected" ? e.selected = d && typeof d != "function" && typeof d != "symbol" : j(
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
          for (var C in t)
            d = t[C], t.hasOwnProperty(C) && d != null && !l.hasOwnProperty(C) && j(e, a, C, null, l, d);
          for (r in l)
            if (d = l[r], m = t[r], l.hasOwnProperty(r) && d !== m && (d != null || m != null))
              switch (r) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (d != null)
                    throw Error(S(137, a));
                  break;
                default:
                  j(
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
          if ($i(a)) {
            for (var I in t)
              d = t[I], t.hasOwnProperty(I) && d !== void 0 && !l.hasOwnProperty(I) && qi(
                e,
                a,
                I,
                void 0,
                l,
                d
              );
            for (g in l)
              d = l[g], m = t[g], !l.hasOwnProperty(g) || d === m || d === void 0 && m === void 0 || qi(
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
        d = t[p], t.hasOwnProperty(p) && d != null && !l.hasOwnProperty(p) && j(e, a, p, null, l, d);
      for (y in l)
        d = l[y], m = t[y], !l.hasOwnProperty(y) || d === m || d == null && m == null || j(e, a, y, d, l, m);
    }
    function Yn(e) {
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
          if (u && f && Yn(s)) {
            for (s = 0, f = o.responseEnd, l += 1; l < t.length; l++) {
              var i = t[l], r = i.startTime;
              if (r > f) break;
              var g = i.transferSize, y = i.initiatorType;
              g && Yn(y) && (i = i.responseEnd, s += g * (i < f ? 1 : (f - r) / (i - r)));
            }
            if (--l, a += 8 * (u + s) / (o.duration / 1e3), e++, 10 < e) break;
          }
        }
        if (0 < e) return a / e / 1e6;
      }
      return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
    }
    var zi = null, Ni = null;
    function ks(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function Zn(e) {
      switch (e) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function Nm(e, a) {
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
    function Rg() {
      var e = window.event;
      return e && e.type === "popstate" ? e === Zf ? !1 : (Zf = e, !0) : (Zf = null, !1);
    }
    var Pm = typeof setTimeout == "function" ? setTimeout : void 0, Og = typeof clearTimeout == "function" ? clearTimeout : void 0, Qn = typeof Promise == "function" ? Promise : void 0, Eg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Qn < "u" ? function(e) {
      return Qn.resolve(null).then(e).catch(Hg);
    } : Pm;
    function Hg(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function It(e) {
      return e === "head";
    }
    function Jn(e, a) {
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
    function $n(e, a) {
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
        if (e = da(e.nextSibling), e === null) break;
      }
      return null;
    }
    function qg(e, a, t) {
      if (a === "") return null;
      for (; e.nodeType !== 3; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = da(e.nextSibling), e === null)) return null;
      return e;
    }
    function Fm(e, a) {
      for (; e.nodeType !== 8; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = da(e.nextSibling), e === null)) return null;
      return e;
    }
    function Gi(e) {
      return e.data === "$?" || e.data === "$~";
    }
    function _i(e) {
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
    var Xi = null;
    function ec(e) {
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
    function ac(e) {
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
    function Gm(e, a, t) {
      switch (a = ks(t), e) {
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
    var na = /* @__PURE__ */ new Map(), tc = /* @__PURE__ */ new Set();
    function As(e) {
      return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
    }
    var Ya = X.d;
    X.d = {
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
      var e = Ya.f(), a = Xs();
      return e || a;
    }
    function Pg(e) {
      var a = _l(e);
      a !== null && a.tag === 5 && a.type === "form" ? Hp(a) : Ya.r(e);
    }
    var Kl = typeof document > "u" ? null : document;
    function _m(e, a, t) {
      var l = Kl;
      if (l && typeof a == "string" && a) {
        var o = sa(a);
        o = 'link[rel="' + e + '"][href="' + o + '"]', typeof t == "string" && (o += '[crossorigin="' + t + '"]'), tc.has(o) || (tc.add(o), e = { rel: e, crossOrigin: t, href: a }, l.querySelector(o) === null && (a = l.createElement("link"), Te(a, "link", e), Se(a), l.head.appendChild(a)));
      }
    }
    function Fg(e) {
      Ya.D(e), _m("dns-prefetch", e, null);
    }
    function Gg(e, a) {
      Ya.C(e, a), _m("preconnect", e, a);
    }
    function _g(e, a, t) {
      Ya.L(e, a, t);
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
            u = jl(e);
        }
        na.has(u) || (e = ae(
          {
            rel: "preload",
            href: a === "image" && t && t.imageSrcSet ? void 0 : e,
            as: a
          },
          t
        ), na.set(u, e), l.querySelector(o) !== null || a === "style" && l.querySelector(ou(u)) || a === "script" && l.querySelector(uu(u)) || (a = l.createElement("link"), Te(a, "link", e), Se(a), l.head.appendChild(a)));
      }
    }
    function Xg(e, a) {
      Ya.m(e, a);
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
            u = jl(e);
        }
        if (!na.has(u) && (e = ae({ rel: "modulepreload", href: e }, a), na.set(u, e), t.querySelector(o) === null)) {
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
          l = t.createElement("link"), Te(l, "link", e), Se(l), t.head.appendChild(l);
        }
      }
    }
    function Vg(e, a, t) {
      Ya.S(e, a, t);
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
            ), (t = na.get(u)) && qr(e, t);
            var i = s = l.createElement("link");
            Se(i), Te(i, "link", e), i._p = new Promise(function(r, g) {
              i.onload = r, i.onerror = g;
            }), i.addEventListener("load", function() {
              f.loading |= 1;
            }), i.addEventListener("error", function() {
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
      Ya.X(e, a);
      var t = Kl;
      if (t && e) {
        var l = vl(t).hoistableScripts, o = jl(e), u = l.get(o);
        u || (u = t.querySelector(uu(o)), u || (e = ae({ src: e, async: !0 }, a), (a = na.get(o)) && zr(e, a), u = t.createElement("script"), Se(u), Te(u, "link", e), t.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, l.set(o, u));
      }
    }
    function Kg(e, a) {
      Ya.M(e, a);
      var t = Kl;
      if (t && e) {
        var l = vl(t).hoistableScripts, o = jl(e), u = l.get(o);
        u || (u = t.querySelector(uu(o)), u || (e = ae({ src: e, async: !0, type: "module" }, a), (a = na.get(o)) && zr(e, a), u = t.createElement("script"), Se(u), Te(u, "link", e), t.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, l.set(o, u));
      }
    }
    function lc(e, a, t, l) {
      var o = (o = nt.current) ? As(o) : null;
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
            }, na.set(e, t), u || jg(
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
          return a = t.async, t = t.src, typeof t == "string" && a && typeof a != "function" && typeof a != "symbol" ? (a = jl(t), t = vl(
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
    function Xm(e) {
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
      }), Te(a, "link", t), Se(a), e.head.appendChild(a));
    }
    function jl(e) {
      return '[src="' + sa(e) + '"]';
    }
    function uu(e) {
      return "script[async]" + e;
    }
    function oc(e, a, t) {
      if (a.count++, a.instance === null)
        switch (a.type) {
          case "style":
            var l = e.querySelector(
              'style[data-href~="' + sa(t.href) + '"]'
            );
            if (l)
              return a.instance = l, Se(l), l;
            var o = ae({}, t, {
              "data-href": t.href,
              "data-precedence": t.precedence,
              href: null,
              precedence: null
            });
            return l = (e.ownerDocument || e).createElement(
              "style"
            ), Se(l), Te(l, "style", o), $u(l, t.precedence, e), a.instance = l;
          case "stylesheet":
            o = Pl(t.href);
            var u = e.querySelector(
              ou(o)
            );
            if (u)
              return a.state.loading |= 4, a.instance = u, Se(u), u;
            l = Xm(t), (o = na.get(o)) && qr(l, o), u = (e.ownerDocument || e).createElement("link"), Se(u);
            var s = u;
            return s._p = new Promise(function(f, i) {
              s.onload = f, s.onerror = i;
            }), Te(u, "link", l), a.state.loading |= 4, $u(u, t.precedence, e), a.instance = u;
          case "script":
            return u = jl(t.src), (o = e.querySelector(
              uu(u)
            )) ? (a.instance = o, Se(o), o) : (l = t, (o = na.get(u)) && (l = ae({}, t), zr(l, o)), e = e.ownerDocument || e, o = e.createElement("script"), Se(o), Te(o, "link", l), e.head.appendChild(o), a.instance = o);
          case "void":
            return null;
          default:
            throw Error(S(443, a.type));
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
    function qr(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.title == null && (e.title = a.title);
    }
    function zr(e, a) {
      e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.integrity == null && (e.integrity = a.integrity);
    }
    var es = null;
    function uc(e, a, t) {
      if (es === null) {
        var l = /* @__PURE__ */ new Map(), o = es = /* @__PURE__ */ new Map();
        o.set(t, l);
      } else
        o = es, l = o.get(t), l || (l = /* @__PURE__ */ new Map(), o.set(t, l));
      if (l.has(e)) return l;
      for (l.set(e, null), t = t.getElementsByTagName(e), o = 0; o < t.length; o++) {
        var u = t[o];
        if (!(u[Jo] || u[ke] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
          var s = u.getAttribute(a) || "";
          s = e + s;
          var f = l.get(s);
          f ? f.push(u) : l.set(s, [u]);
        }
      }
      return l;
    }
    function sc(e, a, t) {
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
    function Vm(e) {
      return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
    }
    function Zg(e, a, t, l) {
      if (t.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (t.state.loading & 4) === 0) {
        if (t.instance === null) {
          var o = Pl(l.href), u = a.querySelector(
            ou(o)
          );
          if (u) {
            a = u._p, a !== null && typeof a == "object" && typeof a.then == "function" && (e.count++, e = Ms.bind(e), a.then(e, e)), t.state.loading |= 4, t.instance = u, Se(u);
            return;
          }
          u = a.ownerDocument || a, l = Xm(l), (o = na.get(o)) && qr(l, o), u = u.createElement("link"), Se(u);
          var s = u;
          s._p = new Promise(function(f, i) {
            s.onload = f, s.onerror = i;
          }), Te(u, "link", l), t.instance = u;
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
      $$typeof: za,
      Provider: null,
      Consumer: null,
      _currentValue: qt,
      _currentValue2: qt,
      _threadCount: 0
    };
    function $g(e, a, t, l, o, u, s, f, i) {
      this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Cf(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Cf(0), this.hiddenUpdates = Cf(null), this.identifierPrefix = l, this.onUncaughtError = o, this.onCaughtError = u, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = i, this.incompleteTransitions = /* @__PURE__ */ new Map();
    }
    function Wm(e, a, t, l, o, u, s, f, i, r, g, y) {
      return e = new $g(
        e,
        a,
        t,
        s,
        i,
        r,
        g,
        y,
        f
      ), a = 1, u === !0 && (a |= 24), u = Ke(3, null, null, a), e.current = u, u.stateNode = e, a = dr(), a.refCount++, e.pooledCache = a, a.refCount++, u.memoizedState = {
        element: l,
        isDehydrated: t,
        cache: a
      }, pr(u), e;
    }
    function Km(e) {
      return e ? (e = wl, e) : wl;
    }
    function jm(e, a, t, l, o, u) {
      o = Km(o), l.context === null ? l.context = o : l.pendingContext = o, l = pt(a), l.payload = { element: t }, u = u === void 0 ? null : u, u !== null && (l.callback = u), t = mt(e, l, a), t !== null && (Ge(t, e, a), Io(t, e, a));
    }
    function fc(e, a) {
      if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var t = e.retryLane;
        e.retryLane = t !== 0 && t < a ? t : a;
      }
    }
    function Nr(e, a) {
      fc(e, a), (e = e.alternate) && fc(e, a);
    }
    function Ym(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = Zt(e, 67108864);
        a !== null && Ge(a, e, 67108864), Nr(e, 67108864);
      }
    }
    function ic(e) {
      if (e.tag === 13 || e.tag === 31) {
        var a = Je();
        a = Zi(a);
        var t = Zt(e, a);
        t !== null && Ge(t, e, a), Nr(e, a);
      }
    }
    var Bs = !0;
    function eL(e, a, t, l) {
      var o = R.T;
      R.T = null;
      var u = X.p;
      try {
        X.p = 2, Pr(e, a, t, l);
      } finally {
        X.p = u, R.T = o;
      }
    }
    function aL(e, a, t, l) {
      var o = R.T;
      R.T = null;
      var u = X.p;
      try {
        X.p = 8, Pr(e, a, t, l);
      } finally {
        X.p = u, R.T = o;
      }
    }
    function Pr(e, a, t, l) {
      if (Bs) {
        var o = Vi(l);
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
                    var s = Et(u.pendingLanes);
                    if (s !== 0) {
                      var f = u;
                      for (f.pendingLanes |= 2, f.entangledLanes |= 2; s; ) {
                        var i = 1 << 31 - Qe(s);
                        f.entanglements[1] |= i, s &= ~i;
                      }
                      Ia(u), (_ & 6) === 0 && (ws = Ye() + 500, lu(0, !1));
                    }
                  }
                  break;
                case 31:
                case 13:
                  f = Zt(u, 2), f !== null && Ge(f, u, 2), Xs(), Nr(u, 2);
              }
            if (u = Vi(l), u === null && Yf(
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
    function Vi(e) {
      return e = er(e), Fr(e);
    }
    var Ds = null;
    function Fr(e) {
      if (Ds = null, e = ml(e), e !== null) {
        var a = jo(e);
        if (a === null) e = null;
        else {
          var t = a.tag;
          if (t === 13) {
            if (e = hc(a), e !== null) return e;
            e = null;
          } else if (t === 31) {
            if (e = gc(a), e !== null) return e;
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
    function Zm(e) {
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
            case wc:
              return 2;
            case bc:
              return 8;
            case ss:
            case X1:
              return 32;
            case Sc:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Wi = !1, Lt = null, yt = null, xt = null, Wo = /* @__PURE__ */ new Map(), Ko = /* @__PURE__ */ new Map(), ut = [], tL = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
      " "
    );
    function rc(e, a) {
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
      }, a !== null && (a = _l(a), a !== null && Ym(a)), e) : (e.eventSystemFlags |= l, a = e.targetContainers, o !== null && a.indexOf(o) === -1 && a.push(o), e);
    }
    function lL(e, a, t, l, o) {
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
    function Qm(e) {
      var a = ml(e.target);
      if (a !== null) {
        var t = jo(a);
        if (t !== null) {
          if (a = t.tag, a === 13) {
            if (a = hc(t), a !== null) {
              e.blockedOn = a, Vd(e.priority, function() {
                ic(t);
              });
              return;
            }
          } else if (a === 31) {
            if (a = gc(t), a !== null) {
              e.blockedOn = a, Vd(e.priority, function() {
                ic(t);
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
        var t = Vi(e.nativeEvent);
        if (t === null) {
          t = e.nativeEvent;
          var l = new t.constructor(
            t.type,
            t
          );
          di = l, t.target.dispatchEvent(l), di = null;
        } else
          return a = _l(t), a !== null && Ym(a), e.blockedOn = t, !1;
        a.shift();
      }
      return !0;
    }
    function dc(e, a, t) {
      ts(e) && t.delete(a);
    }
    function oL() {
      Wi = !1, Lt !== null && ts(Lt) && (Lt = null), yt !== null && ts(yt) && (yt = null), xt !== null && ts(xt) && (xt = null), Wo.forEach(dc), Ko.forEach(dc);
    }
    function Pu(e, a) {
      e.blockedOn === a && (e.blockedOn = null, Wi || (Wi = !0, Le.unstable_scheduleCallback(
        Le.unstable_NormalPriority,
        oL
      )));
    }
    var Fu = null;
    function nc(e) {
      Fu !== e && (Fu = e, Le.unstable_scheduleCallback(
        Le.unstable_NormalPriority,
        function() {
          Fu === e && (Fu = null);
          for (var a = 0; a < e.length; a += 3) {
            var t = e[a], l = e[a + 1], o = e[a + 2];
            if (typeof l != "function") {
              if (Fr(l || t) === null)
                continue;
              break;
            }
            var u = _l(t);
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
    function Fl(e) {
      function a(i) {
        return Pu(i, e);
      }
      Lt !== null && Pu(Lt, e), yt !== null && Pu(yt, e), xt !== null && Pu(xt, e), Wo.forEach(a), Ko.forEach(a);
      for (var t = 0; t < ut.length; t++) {
        var l = ut[t];
        l.blockedOn === e && (l.blockedOn = null);
      }
      for (; 0 < ut.length && (t = ut[0], t.blockedOn === null); )
        Qm(t), t.blockedOn === null && ut.shift();
      if (t = (e.ownerDocument || e).$$reactFormReplay, t != null)
        for (l = 0; l < t.length; l += 3) {
          var o = t[l], u = t[l + 1], s = o[_e] || null;
          if (typeof u == "function")
            s || nc(t);
          else if (s) {
            var f = null;
            if (u && u.hasAttribute("formAction")) {
              if (o = u, s = u[_e] || null)
                f = s.formAction;
              else if (Fr(o) !== null) continue;
            } else f = s.action;
            typeof f == "function" ? t[l + 1] = f : (t.splice(l, 3), l -= 3), nc(t);
          }
        }
    }
    function Jm() {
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
    Ks.prototype.render = Gr.prototype.render = function(e) {
      var a = this._internalRoot;
      if (a === null) throw Error(S(409));
      var t = a.current, l = Je();
      jm(t, l, e, a, null, null);
    };
    Ks.prototype.unmount = Gr.prototype.unmount = function() {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var a = e.containerInfo;
        jm(e.current, 2, null, e, null, null), Xs(), a[Gl] = null;
      }
    };
    function Ks(e) {
      this._internalRoot = e;
    }
    Ks.prototype.unstable_scheduleHydration = function(e) {
      if (e) {
        var a = Ac();
        e = { blockedOn: null, target: e, priority: a };
        for (var t = 0; t < ut.length && a !== 0 && a < ut[t].priority; t++) ;
        ut.splice(t, 0, e), t === 0 && Qm(e);
      }
    };
    var cc = pc.version;
    if (cc !== "19.2.8")
      throw Error(
        S(
          527,
          cc,
          "19.2.8"
        )
      );
    X.findDOMNode = function(e) {
      var a = e._reactInternals;
      if (a === void 0)
        throw typeof e.render == "function" ? Error(S(188)) : (e = Object.keys(e).join(","), Error(S(268, e)));
      return e = U1(a), e = e !== null ? Lc(e) : null, e = e === null ? null : e.stateNode, e;
    };
    var uL = {
      bundleType: 0,
      version: "19.2.8",
      rendererPackageName: "react-dom",
      currentDispatcherRef: R,
      reconcilerVersion: "19.2.8"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (ho = __REACT_DEVTOOLS_GLOBAL_HOOK__, !ho.isDisabled && ho.supportsFiber))
      try {
        Yo = ho.inject(
          uL
        ), Ze = ho;
      } catch {
      }
    var ho;
    js.createRoot = function(e, a) {
      if (!mc(e)) throw Error(S(299));
      var t = !1, l = "", o = _p, u = Xp, s = Vp;
      return a != null && (a.unstable_strictMode === !0 && (t = !0), a.identifierPrefix !== void 0 && (l = a.identifierPrefix), a.onUncaughtError !== void 0 && (o = a.onUncaughtError), a.onCaughtError !== void 0 && (u = a.onCaughtError), a.onRecoverableError !== void 0 && (s = a.onRecoverableError)), a = Wm(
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
        Jm
      ), e[Gl] = a.current, Ur(e), new Gr(a);
    };
    js.hydrateRoot = function(e, a, t) {
      if (!mc(e)) throw Error(S(299));
      var l = !1, o = "", u = _p, s = Xp, f = Vp, i = null;
      return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (o = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError), t.formState !== void 0 && (i = t.formState)), a = Wm(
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
        Jm
      ), a.context = Km(null), t = a.current, l = Je(), l = Zi(l), o = pt(l), o.callback = null, mt(t, o, l), t = l, a.current.lanes = t, Qo(a, t), Ia(a), e[Gl] = a.current, Ur(e), new Ks(a);
    };
    js.version = "19.2.8";
  });

  // node_modules/react-dom/client.js
  var th = ya((HL, ah) => {
    "use strict";
    function eh() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(eh);
        } catch (e) {
          console.error(e);
        }
    }
    eh(), ah.exports = $m();
  });

  // node_modules/react/cjs/react-jsx-runtime.production.js
  var ih = ya((Zs) => {
    "use strict";
    var nL = /* @__PURE__ */ Symbol.for("react.transitional.element"), cL = /* @__PURE__ */ Symbol.for("react.fragment");
    function fh(e, a, t) {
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
    Zs.jsx = fh;
    Zs.jsxs = fh;
  });

  // node_modules/react/jsx-runtime.js
  var dh = ya((jL, rh) => {
    "use strict";
    rh.exports = ih();
  });

  // shopify/runtime/client.tsx
  var Tt = he(de()), i1 = he(th());

  // src/components/storefront/Storefront.tsx
  var we = he(de());

  // shopify/runtime/router.tsx
  var fu = he(de());

  // src/components/storefront/launch-styles.ts
  var lh = [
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
  var oh = {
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
  var uh = {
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
  var sh = [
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
  var Be = (e) => `/storefront/shoot/${e}.webp`, _r = {
    "M02-BLACK": [
      { src: Be("m02-black-front-retouched"), label: "On model \xB7 front", status: "retouched", view: "front" },
      { src: Be("m02-black-outfit-retouched"), label: "On model \xB7 outfit", status: "retouched", view: "outfit" }
    ],
    "U01-BLACK": [
      { src: Be("boxy-black-wo1-front"), label: "On model \xB7 front", status: "photo", view: "front" },
      { src: Be("boxy-black-wo1-back"), label: "On model \xB7 back", status: "photo", view: "back" },
      { src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-front.webp?v=1796001112", label: "On her \xB7 front", status: "generated", view: "outfit" },
      { src: "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-back.webp?v=1796001112", label: "On her \xB7 back", status: "generated", view: "outfit" }
    ],
    "U02-BLACK": [
      { src: Be("boxy-black-wordmark-front"), label: "On model \xB7 front", status: "photo", view: "front" },
      { src: Be("boxy-black-wordmark-back"), label: "On model \xB7 back", status: "photo", view: "back" }
    ],
    "M01-BLACK": [
      { src: Be("m01-black-front"), label: "On model \xB7 front", status: "photo" },
      { src: Be("m01-black-back"), label: "On model \xB7 back", status: "photo", view: "back" },
      { src: Be("m01-black-detail"), label: "Logo detail", status: "photo" },
      { src: Be("m01-black-action"), label: "In motion", status: "photo", view: "outfit" }
    ],
    "M01-NAVY-BLUE": [
      { src: Be("m01-navy-blue-front"), label: "On model \xB7 front", status: "photo" },
      { src: Be("m01-navy-blue-back"), label: "On model \xB7 back", status: "photo", view: "back" },
      { src: Be("m01-navy-blue-full-body"), label: "Full outfit", status: "photo", view: "outfit" }
    ],
    "M01-WHITE": [
      { src: Be("m01-white-front-colour-preview"), label: "On model \xB7 front", status: "preview" }
    ],
    "M01-LIGHT-GRAY": [
      { src: Be("m01-light-gray-front-colour-preview"), label: "On model \xB7 front", status: "preview" }
    ],
    "M03-BLACK": [
      { src: Be("m03-black-front"), label: "On model \xB7 front", status: "photo", view: "front" },
      { src: Be("m03-black-back-outfit"), label: "On model \xB7 back", status: "photo", view: "back" }
    ]
  };
  for (let { sku: e, front: a, back: t } of sh)
    _r[e] = [
      { src: a, label: "On model \xB7 front", status: "generated", view: "front" },
      { src: t, label: "On model \xB7 back", status: "generated", view: "back" }
    ];

  // src/components/storefront/catalog.ts
  var su = ["men", "women", "unisex"], iL = {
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
  }, rL = {
    m02: { mark: "WON OF ONE wordmark", detail: "Full WON OF ONE wordmark on the front hem" },
    m03: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    w03: { mark: "WON OF ONE wordmark", detail: "WON OF ONE wordmark treatment" },
    w04: { mark: "WO1 logo", detail: "WO1 logo treatment" },
    u01: { mark: "WO1 chest logo", detail: "WO1 chest logo" },
    u02: { mark: "WON OF ONE wordmark", detail: "WON OF ONE chest wordmark" }
  }, De = lh.map((e) => ({
    styleId: e.id,
    id: e.slug,
    ...oh[e.id],
    category: iL[e.id],
    audience: e.group,
    price: e.priceMinor,
    treatment: rL[e.id],
    variants: e.colours.map((a) => {
      let t = "backImage" in a ? a.backImage : void 0, l = t ? "photo" : a.image.includes("colour-preview") ? "preview" : "placeholder", o = _r[a.sku], u = uh[a.sku], s = e.id === "m01" ? `/storefront/shoot/m01-${a.name.toLowerCase().replaceAll(" ", "-")}-product-` : void 0, f = [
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
  function Wr(e) {
    return su.some((a) => a === e);
  }
  function dL(e, a) {
    return Wr(a) && (e.audience === "Unisex" || e.audience.toLowerCase() === a);
  }
  function Kr(e) {
    return De.filter((a) => dL(a, e));
  }
  function Ys(e) {
    return [...new Set(Kr(e).map((a) => a.category))];
  }
  var jr = (e) => new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    currencyDisplay: "code"
  }).format(e / 100), Xr = { "/storefront/court.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-court.jpg?v=1796001113", "/storefront/hanger-rotations/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-black-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-black-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-light-gray-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-light-gray-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-navy-blue-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-navy-blue-side.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-back.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-white-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hanger-rotations-m01-white-side.webp?v=1796001112", "/storefront/hero/studio-intro-end.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112", "/storefront/hero/studio-intro-start.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", "/storefront/instagram/DcCNBKaylHX.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DcCNBKaylHX.jpg?v=1796001112", "/storefront/instagram/Dd1zvRQKQM9.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd1zvRQKQM9.jpg?v=1796001112", "/storefront/instagram/Dd624wVix7l.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Dd624wVix7l.jpg?v=1796001112", "/storefront/instagram/DdmOLtmI7Hz.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-DdmOLtmI7Hz.jpg?v=1796001112", "/storefront/instagram/Ddr0TtNyjuC.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddr0TtNyjuC.jpg?v=1796001112", "/storefront/instagram/Ddz5Hofifcu.jpg": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-instagram-Ddz5Hofifcu.jpg?v=1796001112", "/storefront/logo.png": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-logo.png?v=1796001112", "/storefront/products/m03-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-blue.webp?v=1796001112", "/storefront/products/m03-light-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m03-light-gray.webp?v=1796001112", "/storefront/products/m04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-black.webp?v=1796001112", "/storefront/products/m04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m04-white.webp?v=1796001112", "/storefront/products/m05-beige.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-beige.webp?v=1796001112", "/storefront/products/m05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-black.webp?v=1796001112", "/storefront/products/m05-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-m05-white.webp?v=1796001112", "/storefront/products/u01-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-charcoal.webp?v=1796001112", "/storefront/products/u01-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-dark-blue.webp?v=1796001112", "/storefront/products/u01-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u01-white.webp?v=1796001112", "/storefront/products/u02-charcoal.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-charcoal.webp?v=1796001112", "/storefront/products/u02-dark-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-dark-blue.webp?v=1796001112", "/storefront/products/u02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-u02-white.webp?v=1796001112", "/storefront/products/w01-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-coffee-brown.webp?v=1796001112", "/storefront/products/w01-royal-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-royal-blue.webp?v=1796001112", "/storefront/products/w01-wine-red.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w01-wine-red.webp?v=1796001112", "/storefront/products/w02-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-black.webp?v=1796001112", "/storefront/products/w02-coffee-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-coffee-brown.webp?v=1796001112", "/storefront/products/w02-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-navy-blue.webp?v=1796001112", "/storefront/products/w02-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w02-white.webp?v=1796001112", "/storefront/products/w03-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-black.webp?v=1796001112", "/storefront/products/w03-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-brown.webp?v=1796001112", "/storefront/products/w03-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-dark-purple.webp?v=1796001112", "/storefront/products/w03-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-navy-blue.webp?v=1796001112", "/storefront/products/w03-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-pink.webp?v=1796001112", "/storefront/products/w03-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w03-white.webp?v=1796001112", "/storefront/products/w04-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-black.webp?v=1796001112", "/storefront/products/w04-dark-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-brown.webp?v=1796001112", "/storefront/products/w04-dark-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-dark-purple.webp?v=1796001112", "/storefront/products/w04-navy-blue.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-navy-blue.webp?v=1796001112", "/storefront/products/w04-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-pink.webp?v=1796001112", "/storefront/products/w04-white.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w04-white.webp?v=1796001113", "/storefront/products/w05-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-black.webp?v=1796001112", "/storefront/products/w05-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-brown.webp?v=1796001112", "/storefront/products/w05-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-heather-gray.webp?v=1796001112", "/storefront/products/w05-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w05-pink.webp?v=1796001112", "/storefront/products/w06-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-black.webp?v=1796001112", "/storefront/products/w06-brown.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-brown.webp?v=1796001112", "/storefront/products/w06-heather-gray.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-heather-gray.webp?v=1796001112", "/storefront/products/w06-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w06-pink.webp?v=1796001112", "/storefront/products/w07-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-black.webp?v=1796001112", "/storefront/products/w07-caramel.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-caramel.webp?v=1796001112", "/storefront/products/w07-khaki.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-khaki.webp?v=1796001112", "/storefront/products/w07-light-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-light-purple.webp?v=1796001112", "/storefront/products/w07-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w07-pink.webp?v=1796001112", "/storefront/products/w08-black.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-black.webp?v=1796001112", "/storefront/products/w08-caramel.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-caramel.webp?v=1796001112", "/storefront/products/w08-khaki.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-khaki.webp?v=1796001112", "/storefront/products/w08-light-purple.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-light-purple.webp?v=1796001112", "/storefront/products/w08-pink.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-products-w08-pink.webp?v=1796001112", "/storefront/shoot/boxy-black-wo1-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-boxy-black-wo1-back-studio-v2.webp?v=1796020925", "/storefront/shoot/boxy-black-wo1-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wo1-front.webp?v=1796001112", "/storefront/shoot/boxy-black-wordmark-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-boxy-black-wordmark-back-studio-v2.webp?v=1796020931", "/storefront/shoot/boxy-black-wordmark-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-boxy-black-wordmark-front.webp?v=1796001112", "/storefront/shoot/m01-black-action.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-m01-black-action-studio-v2.webp?v=1796020914", "/storefront/shoot/m01-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-back.webp?v=1796001112", "/storefront/shoot/m01-black-detail.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-detail.webp?v=1796001112", "/storefront/shoot/m01-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-front.webp?v=1796001112", "/storefront/shoot/m01-black-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-back.webp?v=1796001112", "/storefront/shoot/m01-black-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-black-product-front.webp?v=1796001112", "/storefront/shoot/m01-light-gray-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-back.webp?v=1796001112", "/storefront/shoot/m01-light-gray-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-light-gray-product-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-front.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-full-body.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-navy-full-body-studio-v2.webp?v=1796020899", "/storefront/shoot/m01-navy-blue-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-back.webp?v=1796001112", "/storefront/shoot/m01-navy-blue-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-navy-blue-product-front.webp?v=1796001112", "/storefront/shoot/m01-white-front-colour-preview.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-front-colour-preview.webp?v=1796001112", "/storefront/shoot/m01-white-product-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-back.webp?v=1796001112", "/storefront/shoot/m01-white-product-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m01-white-product-front.webp?v=1796001112", "/storefront/shoot/m02-black-front-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-front-retouched.webp?v=1796001112", "/storefront/shoot/m02-black-outfit-retouched.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m02-black-outfit-retouched.webp?v=1796001112", "/storefront/shoot/m03-black-back-outfit.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-m03-black-back-outfit-studio-v2.webp?v=1796020920", "/storefront/shoot/m03-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-shoot-m03-black-front.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-back.webp?v=1796001112", "/storefront/womens/boxy-wo1-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-boxy-wo1-black-front.webp?v=1796001112", "/storefront/womens/w01-royal-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-back.webp?v=1796001112", "/storefront/womens/w01-royal-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w01-royal-blue-front.webp?v=1796001112", "/storefront/womens/w04-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-back.webp?v=1796001112", "/storefront/womens/w04-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w04-black-front.webp?v=1796001112", "/storefront/womens/w06-black-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-back.webp?v=1796001112", "/storefront/womens/w06-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-womens-w06-black-front.webp?v=1796001112", "/storefront/hanger-rotations/m01-black.mp4": "https://cdn.shopify.com/videos/c/vp/722b63f4d406424399a7c09ab56c403c/722b63f4d406424399a7c09ab56c403c.SD-480p-0.9Mbps-103236560.mp4", "/storefront/hanger-rotations/m01-light-gray.mp4": "https://cdn.shopify.com/videos/c/vp/5f87699f9bd74b178baeaf0482e11839/5f87699f9bd74b178baeaf0482e11839.SD-480p-0.9Mbps-103236561.mp4", "/storefront/hanger-rotations/m01-navy-blue.mp4": "https://cdn.shopify.com/videos/c/vp/47509e8995f34232a34ea08cf6e53a47/47509e8995f34232a34ea08cf6e53a47.SD-480p-0.9Mbps-103236562.mp4", "/storefront/hanger-rotations/m01-white.mp4": "https://cdn.shopify.com/videos/c/vp/da528d23332c41478e8dee2953b8b36a/da528d23332c41478e8dee2953b8b36a.SD-480p-0.9Mbps-103236565.mp4", "/storefront/hero/studio-intro.mp4": "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4", "/storefront/hanger-rotations/rail/m01-navy-blue-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-back.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-navy-blue.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-navy-blue.mp4?v=1796066226", "/storefront/hanger-rotations/rail/m01-white-back.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-back.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/m01-white.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m01-white.mp4?v=1796066226", "/storefront/hanger-rotations/rail/m05-beige-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/m05-beige-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/m05-beige.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-m05-beige.mp4?v=1796066226", "/storefront/hanger-rotations/rail/u01-charcoal-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/u01-charcoal-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/u01-charcoal.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-u01-charcoal.mp4?v=1796066226", "/storefront/hanger-rotations/rail/w03-pink-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w03-pink-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w03-pink.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w03-pink.mp4?v=1796066226", "/storefront/hanger-rotations/rail/w05-heather-gray-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w05-heather-gray-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w05-heather-gray.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w05-heather-gray.mp4?v=1796066226", "/storefront/hanger-rotations/rail/w06-brown-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w06-brown-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w06-brown.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w06-brown.mp4?v=1796066227", "/storefront/hanger-rotations/rail/w07-black-front.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-front.webp?v=1796066200", "/storefront/hanger-rotations/rail/w07-black-side.webp": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black-side.webp?v=1796066200", "/storefront/hanger-rotations/rail/w07-black.mp4": "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-rail-w07-black.mp4?v=1796066210" };
  for (let e of De) for (let a of e.variants) {
    a.image = Xr[a.image] || a.image, a.backImage && (a.backImage = Xr[a.backImage] || a.backImage);
    for (let t of a.photos) t.src = Xr[t.src] || t.src;
  }

  // shopify/runtime/jsx-runtime.ts
  var ue = he(dh());

  // shopify/media-dimensions.json
  var nh = {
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
  var ch = nh;
  function ph(e, a) {
    let t = a;
    return e === "img" && t && typeof t.src == "string" && ch[t.src] ? { ...ch[t.src], ...t } : t;
  }
  var c = (e, a, t) => (0, ue.jsx)(e, ph(e, a), t), w = (e, a, t) => (0, ue.jsxs)(e, ph(e, a), t);

  // shopify/runtime/router.tsx
  function Yr(e) {
    if (!e.startsWith("/") || e.startsWith("//")) return e;
    let a = new URL(e, "https://wonof1.com"), t = a.pathname.split("/").filter(Boolean);
    return t[0] === "product" && t[2] ? (a.pathname = "/products/" + t[2], a.searchParams.set("department", t[1])) : ["men", "women", "unisex"].includes(t[0]) && (a.pathname = "/pages/" + t[0], t[1] && a.searchParams.set("category", decodeURIComponent(t[1]))), a.pathname + a.search + a.hash;
  }
  function Zr(e) {
    let a = /^\/pages\/(men|women|unisex)$/.exec(e.pathname);
    if (a) return "/" + a[1] + (e.searchParams.get("category") ? "/" + encodeURIComponent(e.searchParams.get("category")) : "");
    let t = /^\/(?:pages\/shop-|products\/)([^/]+)$/.exec(e.pathname);
    if (t) {
      let l = De.find((s) => s.id === t[1]), o = e.searchParams.get("department"), u = l?.audience === "Unisex" && ["men", "women", "unisex"].includes(o ?? "") ? o : l?.audience.toLowerCase();
      return l ? `/product/${u}/${l.id}` : "/";
    }
    return "/";
  }
  var Qr = (0, fu.createContext)({ path: "/", router: { push() {
  } } });
  function mh({ path: e, router: a, children: t }) {
    return /* @__PURE__ */ c(Qr.Provider, { value: { path: e, router: a }, children: t });
  }
  var hh = () => (0, fu.useContext)(Qr).path, Jr = () => (0, fu.useContext)(Qr).router;
  function V({ href: e, children: a, onClick: t, prefetch: l, scroll: o, replace: u, ...s }) {
    let f = Jr();
    return /* @__PURE__ */ c("a", { ...s, href: Yr(e), "data-store-route": e, onClick: (i) => {
      t?.(i), !(i.defaultPrevented || i.button !== 0 || i.metaKey || i.ctrlKey || i.shiftKey || i.altKey || s.target === "_blank" || !e.startsWith("/") || e.startsWith("//")) && /^\/(?:$|#|men(?:\/|$)|women(?:\/|$)|unisex(?:\/|$)|product\/)/.test(e) && (i.preventDefault(), f.push(e, { scroll: o }));
    }, children: a });
  }

  // src/components/storefront/useProductTransitions.ts
  var ad = he(de());

  // src/components/storefront/motion.ts
  var Yl = "cubic-bezier(.22,.8,.2,1)";
  function Za() {
    return typeof window > "u" ? !1 : matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("reduced") || new URLSearchParams(location.search).get("motion") === "reduce";
  }
  var kt = () => Za() ? "instant" : "smooth";

  // src/components/storefront/useProductTransitions.ts
  var ye, iu = /* @__PURE__ */ new Map();
  function xh(e, a) {
    return iu.get(e)?.pathname || a;
  }
  var Qs = Za, At = 0.6, wh = `inset(${At}% ${At}% ${At}% ${At}%)`;
  function gh(e, a) {
    let t = e.split("/").filter(Boolean), l = a.split("/").filter(Boolean);
    return e !== a && ["men", "women"].includes(t[0]) && t[0] === l[0] && t.length <= 2 && l.length <= 2;
  }
  function Zl(e) {
    let a = e.getBoundingClientRect(), t = Math.min(a.width / e.naturalWidth, a.height / e.naturalHeight), l = e.naturalWidth * t, o = e.naturalHeight * t;
    return { x: a.x + (a.width - l) / 2, y: a.y + (a.height - o) / 2, width: l, height: o };
  }
  function $r() {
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
    if (!t) return wh;
    let l = Math.max(At, Math.max(0, t.top - a.y) / a.height * 100), o = Math.max(At, Math.max(0, a.x + a.width - t.right) / a.width * 100), u = Math.max(At, Math.max(0, a.y + a.height - t.bottom) / a.height * 100), s = Math.max(At, Math.max(0, t.left - a.x) / a.width * 100);
    return e.closest(".rail-face") && (e.style.clipPath === "inset(0px 50% 0px 0px)" && (o = Math.max(o, 50)), e.style.clipPath === "inset(0px 0px 0px 50%)" && (s = Math.max(s, 50))), `inset(${l}% ${o}% ${u}% ${s}%)`;
  }
  var Lh = null, Jt;
  function mL(e, a) {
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
    let s = [], f = null, i = null, r = "", g = !1, y = !1, d = () => {
      if (!g) {
        g = !0, s.forEach((b) => b.cancel()), l.remove(), o.remove(), i?.remove(), f && (f.style.visibility = r), clearTimeout(m), ye?.cancel === d && (ye = void 0);
        for (let b of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(b, d);
      }
    }, m = window.setTimeout(d, 2500);
    for (let b of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(b, d, { passive: !0, once: !0 });
    ye = { href: a, cancel: d, arrive: async () => {
      if (y || g) return;
      if (y = !0, window.scrollTo({ top: 0, behavior: "instant" }), f = document.querySelector(".gallery img"), !f) {
        d();
        return;
      }
      if (r = f.style.visibility, f.style.visibility = "hidden", await f.decode().catch(() => {
      }), g || !f.naturalWidth) {
        d();
        return;
      }
      let b = Zl(f), C = Math.min(b.width / (t.width * 0.5), b.height / (t.height * 0.4)), I = b.x + b.width / 2 - t.width * 0.5 * C - t.x, p = b.y + b.height / 2 - t.height * 0.36 * C - t.y, n = `translate(${I}px,${p}px) scale(${C})`;
      s.push(l.animate([
        { transform: "none", clipPath: "inset(0% 0% 0% 0%)" },
        { transform: n, clipPath: "inset(16% 25% 44% 25%)" }
      ], { duration: 850, easing: "cubic-bezier(.4,0,.16,1)", fill: "forwards" })), s.push(l.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 590, duration: 140, fill: "forwards" })), i = document.createElement("img"), i.src = f.currentSrc, i.alt = "", i.dataset.productTransition = "incoming", Object.assign(i.style, { position: "fixed", left: `${b.x}px`, top: `${b.y}px`, width: `${b.width}px`, height: `${b.height}px`, objectFit: "contain", zIndex: "91", pointerEvents: "none" }), document.body.append(i), s.push(o.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 80, duration: 460, easing: "ease-in-out", fill: "forwards" }));
      let h = i.animate([{ clipPath: "inset(0 0 100% 0)", transform: "scale(.98)" }, { clipPath: "inset(0 0 0% 0)", transform: "scale(1)" }], { delay: 460, duration: 440, easing: Yl, fill: "both" });
      s.push(h), h.finished.then(d, d);
    } };
  }
  function hL() {
    ye?.cancel(), Jt = void 0;
  }
  function bh(e) {
    Sh("/", e);
  }
  function Sh(e, a) {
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
    let i = t.cloneNode(!0);
    i.removeAttribute("id"), i.querySelectorAll("[id]").forEach((m) => m.removeAttribute("id")), Object.assign(i.style, { position: "absolute", width: "100%", top: t.getBoundingClientRect().top + "px", left: "0", margin: "0" }), f.append(i), document.body.append(f);
    let r = !1, g = [], y = () => {
      r || (r = !0, f.remove(), g.forEach((m) => m.cancel()), clearTimeout(d), ye?.cancel === y && (ye = void 0), window.removeEventListener("wheel", y), window.removeEventListener("touchstart", y));
    }, d = window.setTimeout(y, 1800);
    window.addEventListener("wheel", y, { passive: !0, once: !0 }), window.addEventListener("touchstart", y, { passive: !0, once: !0 }), ye = { href: e, cancel: y, arrive: () => {
      window.scrollTo({ top: 0, behavior: "instant" }), requestAnimationFrame(() => {
        if (r) return;
        let m = document.querySelector("#main .hero") || document.getElementById("main"), b = u === "curtain" ? 760 : u === "home" ? 700 : 540, C = Yl, I = u === "home" ? [{ transform: "scale(1.09)", opacity: 0.55 }, { transform: "none", opacity: 1 }] : u === "curtain" ? [{ transform: "translateY(65px) scale(.97)" }, { transform: "none" }] : u === "rise" ? [{ transform: "translateY(80px)", opacity: 0.4 }, { transform: "none", opacity: 1 }] : [{ transform: `translateX(${s * 70}px)`, opacity: 0.5 }, { transform: "none", opacity: 1 }], p = u === "curtain" ? [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }] : u === "home" ? [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.94) translateY(30px)" }] : u === "rise" ? [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-65px)" }] : [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-s * 100}px)` }];
        m && g.push(m.animate(I, { duration: b, easing: C }));
        let n = f.animate(p, { duration: b, easing: C, fill: "forwards" });
        g.push(n), n.finished.then(y, y);
      });
    } }, a();
  }
  function yh(e, a, t, l, o) {
    if (ye?.cancel(), !e.naturalWidth || Qs()) return;
    let u = o || Zl(e), s = o ? wh : ed(e, u), f = document.createElement("img");
    f.src = e.currentSrc, f.alt = "", f.dataset.productTransition = l ? "return" : "image", f.setAttribute("aria-hidden", "true"), Object.assign(f.style, { position: "fixed", left: u.x + "px", top: u.y + "px", width: u.width + "px", height: u.height + "px", objectFit: "contain", clipPath: s, mixBlendMode: "multiply", zIndex: "90", pointerEvents: "none", transformOrigin: "top left", willChange: "transform,opacity,clip-path" });
    let i = document.createElement("div");
    i.dataset.productTransition = "veil", i.setAttribute("aria-hidden", "true"), Object.assign(i.style, { position: "fixed", inset: "0", background: "white", zIndex: "80", pointerEvents: "none" }), document.body.append(i, f), i.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 140, fill: "forwards" });
    let r = null, g = null, y = "", d = null, m = [], b = !1, C = !1, I = () => {
      if (!b) {
        b = !0, m.forEach((n) => n.cancel()), i.getAnimations().forEach((n) => n.cancel()), i.remove(), f.remove(), d?.remove(), g && (g.style.visibility = y), ye?.cancel === I && (ye = void 0), clearTimeout(p);
        for (let n of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.removeEventListener(n, I);
      }
    }, p = window.setTimeout(I, 1800);
    for (let n of ["wheel", "touchstart", "keydown", "pagehide", "resize"]) window.addEventListener(n, I, { passive: !0, once: !0 });
    ye = {
      href: a,
      cancel: I,
      arrive: async () => {
        if (C || b) return;
        C = !0;
        let n = iu.get(t);
        l ? n?.pathname === a && window.scrollTo({ top: n.scroll, behavior: "instant" }) : window.scrollTo({ top: 0, behavior: "instant" });
        let h = l ? Array.from(document.querySelectorAll("main a[href]")).find((x) => x.getAttribute("data-store-route") === t && (x.querySelector("img") || x.hasAttribute("data-rail-product"))) : null;
        r = l ? h ? td(h) : null : document.querySelector(".gallery img"), r && (g = r, y = g.style.visibility, g.style.visibility = "hidden", await r.decode().catch(() => {
        })), requestAnimationFrame(() => requestAnimationFrame(() => {
          if (b) return;
          let x = r?.naturalWidth ? Zl(r) : null, k = x && x.y < innerHeight && x.y + x.height > 0;
          if (i.getAnimations().forEach((v) => v.cancel()), m.push(i.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: "ease-out", fill: "forwards" })), k && r && r.currentSrc !== f.src) {
            d = document.createElement("img"), d.src = r.currentSrc, d.alt = "", d.dataset.productTransition = "incoming", d.setAttribute("aria-hidden", "true"), Object.assign(d.style, { position: "fixed", left: x.x + "px", top: x.y + "px", width: x.width + "px", height: x.height + "px", objectFit: "contain", clipPath: ed(r, x), mixBlendMode: "multiply", zIndex: "91", pointerEvents: "none", willChange: "transform,opacity" }), document.body.append(d), m.push(f.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-8px) scale(.985)" }], { duration: 260, easing: "ease-out", fill: "forwards" }));
            let v = d.animate([{ opacity: 0, transform: "translateY(12px) scale(.985)" }, { opacity: 1, transform: "none" }], { delay: 90, duration: 450, easing: Yl, fill: "both" });
            m.push(v), v.finished.then(I, I);
            return;
          }
          let T = f.animate([
            { transform: "translate(0,0) scale(1)", opacity: 1, clipPath: s },
            k && r ? { transform: "translate(" + (x.x - u.x) + "px," + (x.y - u.y) + "px) scale(" + x.width / u.width + ")", opacity: 1, clipPath: ed(r, x) } : { transform: "translateY(24px) scale(.94)", opacity: 0 }
          ], { duration: l ? 620 : 580, easing: Yl, fill: "forwards" });
          m.push(T), T.finished.then(I, I);
        }));
      }
    };
  }
  function Ch(e, a) {
    return (0, ad.useLayoutEffect)(() => {
      let t = Lh ?? e, l = gh(t, e);
      if (Lh = e, l && !Qs() && document.querySelectorAll(".products .product-card").forEach((o, u) => {
        o.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], {
          duration: 380,
          delay: Math.min(u, 5) * 35,
          easing: Yl,
          fill: "backwards"
        });
      }), ye && e !== ye.href && ye.cancel(), !ye && Jt && !e.startsWith("/product/") && yh(Jt.image, e, Jt.path, !0, Jt.rect), ye) ye.arrive();
      else if (t.startsWith("/product/") && !e.startsWith("/product/")) {
        let o = iu.get(t);
        o?.pathname === e && window.scrollTo({ top: o.scroll, behavior: "instant" });
      } else t !== e && e.startsWith("/product/") && window.scrollTo({ top: 0, behavior: "instant" });
      if (!e.startsWith("/product/")) {
        Jt = void 0;
        return;
      }
    }, [e]), (0, ad.useLayoutEffect)(() => {
      if (!e.startsWith("/product/")) return;
      let t = () => {
        let s = $r();
        s?.naturalWidth && (Jt = { path: e, image: s, rect: Zl(s) });
      };
      t();
      let l = $r(), o = !0;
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
      u.startsWith("/product/") && !e.startsWith("/product/") && iu.set(u, { pathname: e, scroll: window.scrollY });
      let s = e.startsWith("/product/") && !u.startsWith("/product/");
      if (Qs()) {
        (s && iu.get(e)?.pathname === u || u.startsWith("/product/")) && (t.preventDefault(), a.push(o, { scroll: !1 }));
        return;
      }
      if (l.hasAttribute("data-quarterzip-product")) {
        let i = td(l);
        if (i?.naturalWidth) {
          t.preventDefault(), mL(i, u), a.push(o, { scroll: !1 });
          return;
        }
      }
      if (gh(e, u)) {
        t.preventDefault(), a.push(o, { scroll: !1 });
        return;
      }
      let f = s ? $r() : td(l);
      if (t.preventDefault(), l.classList.contains("brand") || !f?.naturalWidth || !s && !u.startsWith("/product/")) {
        Sh(u, () => a.push(o, { scroll: !1 }));
        return;
      }
      yh(f, u, s ? e : u, s), a.push(o, { scroll: !1 });
    };
  }

  // src/components/storefront/MobileMenu.tsx
  var Js = he(de());
  function vh({ open: e, close: a, groups: t }) {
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
  var $s = he(de(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
  var Ih = (e) => e?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

  // node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
  function kh(e, a, t = []) {
    if (a == null)
      throw new Error("[lucide]: iconNode is required when icon name is used");
    return {
      name: Ih(e),
      size: 24,
      node: a,
      ...t.length > 0 ? { aliases: t } : {}
    };
  }

  // node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
  var Ah = (e) => {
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
  var Mh = (e) => {
    let a = Ah(e);
    return a.charAt(0).toUpperCase() + a.slice(1);
  };

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var du = he(de(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
  var ru = (...e) => e.filter((a, t, l) => !!a && a.trim() !== "" && l.indexOf(a) === t).join(" ").trim();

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
  function ld(e) {
    return e != null;
  }
  function Th(e, a = {}) {
    let t = a.attributeNames ?? {}, l = (d) => t[d] ?? d, o = e.size ?? e.width ?? Mt.width, u = e.size ?? e.height ?? Mt.height, s = e.aliases?.filter((d) => typeof d == "string" && d.trim() !== "").map((d) => `lucide-${d}`) ?? [], f = [...e.name ? [`lucide-${e.name}`] : [], ...s], i = a.className?.split(" ").filter(Boolean) ?? [], r = a.includeDefaultClasses === !1 ? ru(...i) : ru("lucide", ...f, ...i), g = a.absoluteStrokeWidth ? Number(a.strokeWidth ?? Mt["stroke-width"]) * Number(e.size ?? e.width ?? Mt.width) / Number(a.size ?? a.width ?? Mt.width) : a.strokeWidth ?? Mt["stroke-width"];
    return [
      "svg",
      {
        ...Object.entries(Mt).reduce((d, [m, b]) => (d[l(m)] = b, d), {}),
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
      e.node.map((d) => {
        let [m, b, C] = d, I = a.nonScalingStroke ? { [l("vector-effect")]: "non-scaling-stroke", ...b } : b;
        return C ? [m, I, C] : [m, I];
      })
    ];
  }

  // node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
  function Bh(e, a = {}) {
    return Th(e, {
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
  var Dh = (e) => {
    for (let a in e)
      if (a.startsWith("aria-") || a === "role" || a === "title")
        return !0;
    return !1;
  };

  // node_modules/lucide-react/dist/esm/context.mjs
  var Ql = he(de(), 1);
  var gL = (0, Ql.createContext)({});
  var Rh = () => (0, Ql.useContext)(gL);

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var Oh = (0, du.forwardRef)(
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
    }, d) => {
      let {
        size: m = 24,
        strokeWidth: b = 2,
        absoluteStrokeWidth: C = !1,
        nonScalingStroke: I = !1,
        color: p = "currentColor",
        className: n = ""
      } = Rh() ?? {}, h = !!i || Dh(y), [x, k, T = []] = Bh(g, {
        color: e ?? p,
        width: t ?? a ?? m,
        height: l ?? a ?? m,
        strokeWidth: o ?? b,
        absoluteStrokeWidth: u ?? C,
        nonScalingStroke: s ?? I,
        className: ru(n, f),
        hasA11yProp: h,
        attributes: y
      });
      return (0, du.createElement)(
        x,
        {
          ref: d,
          ...k
        },
        [
          ...T.map(([v, M]) => (0, du.createElement)(v, M)),
          ...Array.isArray(i) ? i : [i]
        ]
      );
    }
  );

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  function ka(e, a = [], t = []) {
    let l = typeof e == "string" ? kh(e, a, t) : e, o = (0, $s.forwardRef)(
      ({ className: u, ...s }, f) => (0, $s.createElement)(Oh, {
        ref: f,
        icon: l,
        className: u,
        ...s
      })
    );
    return l.name && (o.displayName = Mh(l.name)), o;
  }

  // node_modules/lucide-react/dist/esm/icons/check.mjs
  var Eh = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  Eh.node;
  var Jl = ka(Eh);

  // node_modules/lucide-react/dist/esm/icons/pause.mjs
  var Hh = {
    name: "pause",
    size: 24,
    node: [
      ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
      ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
    ]
  };
  Hh.node;
  var nu = ka(Hh);

  // node_modules/lucide-react/dist/esm/icons/play.mjs
  var Uh = {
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
  Uh.node;
  var cu = ka(Uh);

  // node_modules/lucide-react/dist/esm/icons/ruler.mjs
  var qh = {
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
  qh.node;
  var $l = ka(qh);

  // node_modules/lucide-react/dist/esm/icons/x.mjs
  var zh = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  zh.node;
  var pu = ka(zh);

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
  function Nh() {
    let e = (0, Aa.useRef)(null), a = (0, Aa.useRef)(null), t = (0, Aa.useRef)(!1), l = (0, Aa.useRef)(!1), o = (0, Aa.useRef)(!1), [u, s] = (0, Aa.useState)(!1), f = (i) => {
      let r = e.current;
      if (!r) return;
      let g = (r.firstElementChild?.getBoundingClientRect().width || 280) + 6, y = r.scrollWidth - r.clientWidth, d = i > 0 && r.scrollLeft >= y - 3 ? 0 : i < 0 && r.scrollLeft <= 3 ? y : Math.min(y, Math.max(0, r.scrollLeft + i * g));
      r.scrollTo({ left: d, behavior: kt() });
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
      let g = 0, y = r.scrollLeft, d = 0, m = 0, b = () => {
        let p = r.children[0];
        g = r.children[eo.length].offsetLeft - p.offsetLeft, y = r.scrollLeft;
      }, C = new ResizeObserver(b);
      C.observe(r), b();
      let I = (p) => {
        let n = d ? Math.min(p - d, 64) : 0;
        d = p, !u && o.current && !t.current && !l.current && !document.hidden && !Za() && g > 0 ? (y = (y + n * 0.025) % g, r.scrollLeft = y) : y = r.scrollLeft, m = requestAnimationFrame(I);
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
  var Ph = (e, a) => a === "in" ? e * 2.54 : e, od = (e, a) => a === "in" ? e / 2.54 : e;
  function Fh(e, a, t) {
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
  var yL = {
    Chest: "Measure straight across, just below the armholes.",
    Bust: "Measure straight across the fullest part of the top.",
    Underbust: "Measure straight across the band below the bust.",
    Waist: "Measure across the waistband, without stretching it.",
    Hip: "Measure straight across the widest part of the hips.",
    Length: "Measure from the highest shoulder point to the hem.",
    Shoulder: "Measure across the back, from one shoulder seam to the other.",
    "Sleeve length": "Measure from the sleeve\u2019s shoulder seam to the cuff."
  }, Gh = { closer: "A little closer", same: "Just like this", roomier: "A little roomier" };
  function _h({ shape: e }) {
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
  function Xh({ styleId: e, productName: a, availableSizes: t, onSelect: l }) {
    let o = ef[e], u = (0, xe.useId)(), s = (0, xe.useRef)(null), f = (0, xe.useRef)(null), [i, r] = (0, xe.useState)(!1), [g, y] = (0, xe.useState)("finder"), [d, m] = (0, xe.useState)(0), [b, C] = (0, xe.useState)("cm"), [I, p] = (0, xe.useState)({}), [n, h] = (0, xe.useState)({}), [x, k] = (0, xe.useState)("same"), [T, v] = (0, xe.useState)(!1), [M, B] = (0, xe.useState)(""), D = `wo1-fit-v1-${e}`;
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
    }, [i, d, g]), !o) return null;
    let U = Fh(o, I, x), La = d === 2 ? U?.size : void 0, Bt = !!La && t.some((L) => L.toUpperCase() === La.toUpperCase()), Ta = (L) => Number(od(L, b).toFixed(1)), tf = (L) => {
      L !== b && (h(Object.fromEntries(Object.entries(I).map(([A, q]) => [A, q === void 0 ? "" : String(Number(od(q, L).toFixed(2)))]))), C(L));
    }, gu = (L) => L === "Length" && o.shape === "bottom" ? "Measure from the top of the waistband to the hem. This is the full length, not the inseam." : yL[L], Lu = (L) => {
      y(L), r(!0);
    }, al = () => {
      try {
        T ? localStorage.setItem(D, JSON.stringify({ measurements: I, fit: x })) : localStorage.removeItem(D);
      } catch {
      }
    };
    return /* @__PURE__ */ w(ue.Fragment, { children: [
      /* @__PURE__ */ w("div", { className: "fit-entry", children: [
        /* @__PURE__ */ w("button", { type: "button", className: "fit-launch", onClick: () => Lu("finder"), "aria-haspopup": "dialog", children: [
          /* @__PURE__ */ c($l, { size: 19, strokeWidth: 1.4 }),
          /* @__PURE__ */ w("span", { children: [
            "Find your fit",
            /* @__PURE__ */ c("small", { children: "A few measurements. A closer match." })
          ] })
        ] }),
        /* @__PURE__ */ c("button", { type: "button", className: "fit-chart-link", onClick: () => Lu("chart"), "aria-haspopup": "dialog", children: "Size chart" })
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
          /* @__PURE__ */ c("button", { type: "button", "aria-label": "Close size guide", onClick: () => r(!1), children: /* @__PURE__ */ c(pu, { size: 21, strokeWidth: 1.4 }) })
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
            /* @__PURE__ */ c("span", { children: g === "chart" ? "GARMENT MEASUREMENTS" : `0${d + 1} / 03` }),
            /* @__PURE__ */ c("div", { className: "fit-units", role: "group", "aria-label": "Measurement units", children: ["cm", "in"].map((L) => /* @__PURE__ */ c("button", { type: "button", "aria-pressed": b === L, onClick: () => tf(L), children: L }, L)) })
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
              /* @__PURE__ */ c(_h, { shape: o.shape }),
              /* @__PURE__ */ c("p", { className: "fit-note", children: "Lay a similar garment flat, smooth it gently and measure without stretching. Widths are edge to edge, not around the body." }),
              /* @__PURE__ */ c("ol", { children: o.compare.map((L, A) => /* @__PURE__ */ w("li", { children: [
                /* @__PURE__ */ c("span", { children: String.fromCharCode(65 + A) }),
                /* @__PURE__ */ w("div", { children: [
                  /* @__PURE__ */ c("strong", { children: L }),
                  /* @__PURE__ */ c("p", { children: gu(L) })
                ] })
              ] }, L)) })
            ] }),
            /* @__PURE__ */ c("button", { type: "button", className: "fit-primary", onClick: () => {
              m(0), y("finder");
            }, children: "Find my closest size " })
          ] }) : d === 0 ? /* @__PURE__ */ w("form", { onSubmit: (L) => {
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
              /* @__PURE__ */ c(_h, { shape: o.shape }),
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
                /* @__PURE__ */ c("input", { id: `${u}-${L}`, type: "number", inputMode: "decimal", min: "0.1", max: b === "cm" ? 300 : 118.1, step: "any", required: !0, "aria-describedby": `${u}-${L}-help`, value: n[L] ?? "", onChange: (q) => {
                  let H = q.target.value;
                  h((te) => ({ ...te, [L]: H })), p((te) => ({ ...te, [L]: H === "" ? void 0 : Ph(Number(H), b) }));
                } }),
                /* @__PURE__ */ c("span", { children: b })
              ] }),
              /* @__PURE__ */ c("small", { id: `${u}-${L}-help`, children: gu(L) })
            ] }, L)) }),
            M && /* @__PURE__ */ c("p", { className: "fit-error", role: "alert", children: M }),
            /* @__PURE__ */ c("button", { className: "fit-primary", type: "submit", children: "Next: your fit " }),
            /* @__PURE__ */ c("p", { className: "fit-note fit-private", children: "Your measurements stay in this browser." })
          ] }) : d === 1 ? /* @__PURE__ */ w(ue.Fragment, { children: [
            /* @__PURE__ */ c("h2", { id: `${u}-title`, ref: f, tabIndex: -1, children: "How do you like it?" }),
            /* @__PURE__ */ c("p", { className: "fit-intro", children: "Compared with the garment you just measured." }),
            /* @__PURE__ */ c("div", { className: "fit-choices", role: "group", "aria-label": "Preferred fit", children: ["closer", "same", "roomier"].map((L) => /* @__PURE__ */ w("button", { type: "button", "aria-pressed": x === L, onClick: () => k(L), children: [
              /* @__PURE__ */ c("span", { className: `fit-outline fit-outline-${L}`, "aria-hidden": "true" }),
              /* @__PURE__ */ w("span", { children: [
                /* @__PURE__ */ c("strong", { children: Gh[L] }),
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
                /* @__PURE__ */ c("p", { children: Gh[x] })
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
  function Vh({ options: e, styleId: a, productName: t }) {
    let [l, o] = (0, ao.useState)(""), [u, s] = (0, ao.useState)("idle"), [f, i] = (0, ao.useState)(""), r = (0, ao.useRef)(!1), g = e.find((d) => d.href === l);
    async function y(d) {
      if (d.preventDefault(), !(!g?.variantId || r.current)) {
        r.current = !0, s("adding"), i("");
        try {
          let m = await fetch("/cart/add.js", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ items: [{ id: g.variantId, quantity: 1 }] })
          }), b = await m.json();
          if (!m.ok) throw new Error(b.description || "This size couldn't be added. Please try again.");
          s("added"), window.dispatchEvent(new Event("wo1:cart-updated"));
        } catch (m) {
          i(m instanceof Error ? m.message : "Couldn't add this item. Please try again."), s("error");
        } finally {
          r.current = !1;
        }
      }
    }
    return /* @__PURE__ */ w(ue.Fragment, { children: [
      /* @__PURE__ */ c(Xh, { styleId: a, productName: t, availableSizes: e.map((d) => d.size), onSelect: (d) => {
        let m = e.find((b) => b.size.toUpperCase() === d.toUpperCase());
        m && (o(m.href), s("idle"));
      } }),
      e.length ? /* @__PURE__ */ w("div", { className: "launch-purchase", children: [
        /* @__PURE__ */ w("label", { children: [
          "Size",
          /* @__PURE__ */ w("select", { disabled: u === "adding", value: g?.href ?? "", onChange: (d) => {
            o(d.target.value), s("idle");
          }, children: [
            /* @__PURE__ */ c("option", { value: "", children: "Select a size" }),
            e.map((d) => /* @__PURE__ */ c("option", { value: d.href, children: d.size }, d.href))
          ] })
        ] }),
        g?.variantId ? /* @__PURE__ */ w("form", { action: "/cart/add", method: "post", onSubmit: y, children: [
          /* @__PURE__ */ c("input", { type: "hidden", name: "id", value: g.variantId }),
          /* @__PURE__ */ c("input", { type: "hidden", name: "quantity", value: "1" }),
          /* @__PURE__ */ c("button", { className: "buy-link", type: "submit", disabled: u === "adding", children: u === "adding" ? "Adding\u2026" : "Add to cart" })
        ] }) : g ? /* @__PURE__ */ c("a", { className: "buy-link", href: g.href, children: "Buy now" }) : /* @__PURE__ */ c("button", { disabled: !0, children: "Add to cart" }),
        /* @__PURE__ */ w("div", { "aria-live": "polite", children: [
          u === "added" && /* @__PURE__ */ w("p", { children: [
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
  function Wh() {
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
    }, []), t ? /* @__PURE__ */ w("a", { href: "/cart", "aria-label": `Cart, ${e} ${e === 1 ? "item" : "items"}`, children: [
      "Cart",
      e > 0 ? ` (${e})` : ""
    ] }) : null;
  }

  // src/components/storefront/ClothingRail.tsx
  var Qa = he(de());
  var ud = 0;
  function Kh({ children: e, title: a, summary: t, count: l }) {
    let o = (0, Qa.useRef)(null), u = (0, Qa.useRef)(null), [s, f] = (0, Qa.useState)({ first: 1, last: 1, start: !0, end: !1 });
    (0, Qa.useLayoutEffect)(() => {
      let r = o.current;
      r && ud && (r.scrollLeft = ud);
    }, []), (0, Qa.useEffect)(() => {
      let r = o.current;
      if (!r) return;
      let g = 0, y = () => {
        cancelAnimationFrame(g), g = requestAnimationFrame(() => {
          let m = r.getBoundingClientRect(), C = Array.from(r.children).map((n, h) => ({ rect: n.getBoundingClientRect(), index: h })).filter(({ rect: n }) => n.left >= m.left - 2 && n.right <= m.right + 2), I = r.scrollWidth - r.clientWidth, p = {
            first: (C[0]?.index ?? 0) + 1,
            last: (C.at(-1)?.index ?? 0) + 1,
            start: r.scrollLeft <= 2,
            end: r.scrollLeft >= I - 2
          };
          u.current?.style.setProperty("--rail-progress", String(I > 0 ? r.scrollLeft / I : 1)), u.current?.style.setProperty("--rail-window", String(Math.min(1, r.clientWidth / r.scrollWidth))), ud = r.scrollLeft, f((n) => n.first === p.first && n.last === p.last && n.start === p.start && n.end === p.end ? n : p);
        });
      };
      y(), r.addEventListener("scroll", y, { passive: !0 });
      let d = new ResizeObserver(y);
      return d.observe(r), () => {
        cancelAnimationFrame(g), r.removeEventListener("scroll", y), d.disconnect();
      };
    }, []);
    function i(r) {
      let g = o.current;
      if (!g) return;
      let y = Array.from(g.children), d = parseFloat(getComputedStyle(g).paddingLeft) || 0, m = Math.max(1, s.last - s.first + 1), b = r > 0 ? Math.min(y.length - 1, s.last) : Math.max(0, s.first - 1 - m), C = y[b];
      C && g.scrollTo({ left: C.offsetLeft - d, behavior: kt() });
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
  var xL = [
    "M01-WHITE",
    "W05-HEATHER-GRAY",
    "W03-PINK",
    "M05-BEIGE",
    "M01-NAVY-BLUE",
    "W06-BROWN",
    "W07-BLACK",
    "U01-CHARCOAL"
  ], $t = xL.map((e) => {
    let a = De.find((f) => f.variants.some((i) => i.sku === e));
    if (!a) throw new Error(`Rail product missing: ${e}`);
    let t = a.variants.findIndex((f) => f.sku === e), l = a.variants[t], o = l.photos.filter((f) => f.label.startsWith("Product") || f.label === "Front" || f.label === "Back"), u = o.find((f) => f.view !== "back" && !f.label.endsWith("back") && f.label !== "Back");
    if (!u) throw new Error(`Rail front image missing: ${e}`);
    let s = o.find((f) => f.view === "back" || f.label.endsWith("back") || f.label === "Back");
    return { product: a, variant: l, variantIndex: t, front: u, back: s, department: a.audience.toLowerCase() };
  });

  // src/components/storefront/StorePreferences.tsx
  var to = he(de());
  var jh = (0, to.createContext)(null);
  function Yh({ children: e }) {
    let a = (0, to.useState)({});
    return /* @__PURE__ */ c(jh.Provider, { value: a, children: e });
  }
  function af() {
    let e = (0, to.useContext)(jh);
    if (!e) throw new Error("StorePreferences provider is missing");
    return e;
  }

  // src/components/storefront/GarmentRotation.tsx
  var ha = he(de());
  function Zh({ clip: e, view: a, moving: t }) {
    let l = (0, ha.useRef)(null), o = (0, ha.useRef)(null), [u, s] = (0, ha.useState)(!1), [f, i] = (0, ha.useState)(!1), [r, g] = (0, ha.useState)(!1), [y, d] = (0, ha.useState)(!0);
    (0, ha.useEffect)(() => {
      let C = matchMedia("(prefers-reduced-motion: reduce)"), I = () => d(Za());
      I(), C.addEventListener("change", I);
      let p = new IntersectionObserver(([n]) => {
        s(n.isIntersecting);
      }, { rootMargin: "250px" });
      return l.current && p.observe(l.current), () => {
        C.removeEventListener("change", I), p.disconnect();
      };
    }, []), (0, ha.useEffect)(() => {
      let C = o.current;
      if (!C || !f || r || !u || y || !t) return;
      let I = C.currentTime, p = Math.min(e.times[a], Math.max(0, C.duration - 0.04)), n = 0, h = null, x = Math.max(350, Math.min(1100, Math.abs(p - I) * 400)), k = (T) => {
        if (document.hidden) {
          C.currentTime = p;
          return;
        }
        h ?? (h = T);
        let v = Math.min(1, (T - h) / x), M = 1 - Math.pow(1 - v, 3);
        (!C.seeking || v === 1) && (C.currentTime = I + (p - I) * M), v < 1 && (n = requestAnimationFrame(k));
      };
      return n = requestAnimationFrame(k), () => cancelAnimationFrame(n);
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
  function wL({ bottoms: e = !1 }) {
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
  var bL = [0, 22, 13, 7, 3];
  function SL(e) {
    return Math.sign(e) * (bL[Math.abs(e)] ?? 0);
  }
  function Qh() {
    let [e, a] = af(), t = Math.min(Math.max(e.homeHangerRail ?? 0, 0), $t.length - 1), [l, o] = (0, Ma.useState)(!1), [u, s] = (0, Ma.useState)(!0), f = (0, Ma.useRef)(null), i = (0, Ma.useRef)([]), { product: r, variant: g, variantIndex: y, department: d, back: m } = $t[t], b = sd[g.sku], C = b ? b.backAvailable !== !1 : !!m, I = (0, Ma.useRef)(t), p = (0, Ma.useRef)(null);
    (0, Ma.useLayoutEffect)(() => {
      let h = i.current[I.current], x = f.current;
      if (!h || !x) return;
      let k = h.getBoundingClientRect(), T = x.getBoundingClientRect();
      x.scrollLeft += k.left - T.left - (T.width - k.width) / 2;
    }, []);
    function n(h, x = !1, k = !0) {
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
          let M = t === v, B = sd[x.sku], D = [k, ...T ? [T] : []];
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
              onClick: () => n(v),
              onPointerMove: (U) => {
                let ve = p.current;
                U.pointerType !== "mouse" || M || ve && ve.x === U.clientX && ve.y === U.clientY || n(v, !1, !1);
              },
              onKeyDown: (U) => {
                ["ArrowLeft", "ArrowRight", "Home", "End"].includes(U.key) && (U.preventDefault(), n(U.key === "Home" ? 0 : U.key === "End" ? $t.length - 1 : v + (U.key === "ArrowRight" ? 1 : -1), !0));
              },
              style: { "--hanger-angle": `${M ? l ? 180 : 0 : 38}deg`, "--sway-delay": `${v * -0.9}s`, "--rail-part": `${SL(v - t)}%` },
              children: B ? /* @__PURE__ */ c(Zh, { clip: B, view: M ? l ? "back" : "front" : "side", moving: u }) : /* @__PURE__ */ c("span", { className: "shoot-rail-sway", children: /* @__PURE__ */ w("span", { className: "shoot-rail-turn", children: [
                /* @__PURE__ */ c(wL, { bottoms: h.category === "Sweatpants" || h.category === "Leggings" }),
                D.map((U, ve) => /* @__PURE__ */ c("span", { className: `shoot-rail-face${ve ? " shoot-rail-back" : ""}`, children: /* @__PURE__ */ c("img", { src: U.src, alt: "", loading: "lazy", decoding: "async", draggable: !1 }) }, U.src))
              ] }) })
            },
            x.sku
          );
        })
      ] }) }),
      /* @__PURE__ */ w("div", { className: "rail-caption", children: [
        /* @__PURE__ */ c("button", { className: "rail-text-control", "aria-label": "Previous hanger", onClick: () => n(t - 1), children: "Previous" }),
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
            /* @__PURE__ */ c(V, { href: `/product/${d}/${r.id}`, onClick: () => a((h) => ({ ...h, [r.id]: y })), children: "View product" })
          ] })
        ] }),
        /* @__PURE__ */ c("button", { className: "rail-text-control", "aria-label": "Next hanger", onClick: () => n(t + 1), children: "Next" })
      ] }),
      /* @__PURE__ */ c("button", { className: "rail-motion", "aria-label": u ? "Pause hanger movement" : "Resume hanger movement", "aria-pressed": !u, onClick: () => s((h) => !h), children: u ? "\u2161" : "\u25B7" })
    ] });
  }

  // src/components/storefront/HeroIntro.tsx
  var Re = he(de());
  var Jh = "wo1-studio-hero-v1", CL = "https://cdn.shopify.com/videos/c/vp/cce6da1b305c40a8a199f3b33cd2c99c/cce6da1b305c40a8a199f3b33cd2c99c.HD-720p-1.6Mbps-103236566.mp4", $h = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-start.webp?v=1796001112", e1 = "https://cdn.shopify.com/s/files/1/1050/9038/4194/files/wo1-store-hero-studio-intro-end.webp?v=1796001112";
  function a1() {
    let e = (0, Re.useRef)(null), a = (0, Re.useRef)(null), [t, l] = (0, Re.useState)(!1), [o, u] = (0, Re.useState)(!1), [s, f] = (0, Re.useState)(!1), [i, r] = (0, Re.useState)(!1), [g, y] = (0, Re.useState)(!1), [d, m] = (0, Re.useState)(!0), [b, C] = (0, Re.useState)(!1), [I, p] = (0, Re.useState)(!1), [n, h] = (0, Re.useState)(!0), [x, k] = (0, Re.useState)(!1);
    (0, Re.useEffect)(() => {
      let v = matchMedia("(prefers-reduced-motion: reduce)"), M = !1;
      try {
        M = sessionStorage.getItem(Jh) === "seen";
      } catch {
      }
      new URLSearchParams(location.search).get("intro") === "replay" && (M = !1), f(M), u(!M);
      let B = () => l(!Za()), D = () => h(!document.hidden), U = () => k(!document.documentElement.hasAttribute("data-arrival"));
      B(), D(), U();
      let ve = new Image();
      ve.src = e1, v.addEventListener("change", B), document.addEventListener("visibilitychange", D);
      let La = new MutationObserver(U);
      La.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-arrival"] });
      let Bt = new IntersectionObserver(([Ta]) => p(Ta.isIntersecting), { threshold: 0.15 });
      return e.current && Bt.observe(e.current), () => {
        v.removeEventListener("change", B), document.removeEventListener("visibilitychange", D), La.disconnect(), Bt.disconnect();
      };
    }, []), (0, Re.useEffect)(() => {
      let v = a.current;
      if (!(!v || !g)) {
        if (t && d && I && n && x) {
          let M = !1;
          return v.play().catch(() => {
            M || m(!1);
          }), () => {
            M = !0, v.pause();
          };
        }
        v.pause();
      }
    }, [t, d, I, n, x, g]);
    function T() {
      f(!1), r(!1), y(!1), u(!0), m(!0);
    }
    return /* @__PURE__ */ w("div", { className: "hero-intro", ref: e, children: [
      /* @__PURE__ */ c("img", { className: "hero-intro-still", src: s ? e1 : $h, alt: "", "aria-hidden": "true", fetchPriority: "high" }),
      o && t && !i && /* @__PURE__ */ c(
        "video",
        {
          ref: a,
          className: "hero-intro-video",
          src: CL,
          muted: !0,
          playsInline: !0,
          preload: "auto",
          poster: $h,
          "aria-hidden": "true",
          tabIndex: -1,
          onCanPlay: () => y(!0),
          onPlaying: () => {
            C(!0);
            try {
              sessionStorage.setItem(Jh, "seen");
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
    return /* @__PURE__ */ w("nav", { className: "breadcrumb", "aria-label": "Breadcrumb", children: [
      /* @__PURE__ */ c(V, { href: "/", children: "Home" }),
      /* @__PURE__ */ c("span", { "aria-hidden": "true", children: "/" }),
      e
    ] });
  }
  function u1(e, a, t) {
    return `${e.name}, ${a.name}${t ? `, ${t}` : ""}`;
  }
  var s1 = null, f1 = De.length, IL = De.reduce((e, a) => e + a.variants.length, 0);
  function fd({ buyOptions: e = [] }) {
    let a = hh(), t = Jr(), l = Ch(a, t), o = a.split("/").filter(Boolean).map((L) => {
      try {
        return decodeURIComponent(L);
      } catch {
        return L;
      }
    }), u = o[0] || "home", [s, f] = af(), i = s.tankLogo === 1 ? "w04" : "w03", [r, g] = (0, we.useState)(null), [y, d] = (0, we.useState)(null), m = (0, we.useCallback)(() => d(null), []), [b, C] = (0, we.useState)(!1), [I, p] = (0, we.useState)(null), [n, h] = (0, we.useState)(!1);
    (0, we.useEffect)(() => {
      let L = () => h(window.scrollY > 24);
      return L(), window.addEventListener("scroll", L, { passive: !0 }), () => window.removeEventListener("scroll", L);
    }, [a]);
    let x = (0, we.useRef)(null), k = (0, we.useRef)(null), T = (0, we.useRef)(null), v = (0, we.useRef)(null), M = (0, we.useRef)(!1), B = (L) => u === "product" && L.id === o[2] && r?.path === a ? r.index : s[L.id] ?? 0, D = (L) => L.variants[B(L)], U = (L, A) => {
      u === "product" ? g({ path: a, index: A }) : f((q) => ({ ...q, [L.id]: A })), p(null), C(!1);
    };
    (0, we.useEffect)(() => {
      d(null), C(!1), g(null), p(null);
      let L = s1;
      if (s1 = a, L && L !== a) {
        let A = L.startsWith("/product/") ? Array.from(x.current?.querySelectorAll("a[href]") ?? []).filter((H) => H.getAttribute("data-store-route") === L) : [];
        (A.find((H) => H.closest("h2")) ?? A[0] ?? x.current)?.focus({ preventScroll: !0 });
      }
    }, [a]);
    let ve = u === "product" ? De.find((L) => L.id === o[2]) : void 0, La = ve ? D(ve).sku : void 0;
    (0, we.useEffect)(() => {
      if (!ve) return;
      let L = ve.variants.find((H) => H.sku === La), A = [L && Vr(L), ...ve.variants.filter((H) => H !== L).map((H) => H.image)].flatMap((H) => typeof H == "string" ? [H] : []), q = window.setTimeout(() => A.forEach((H) => {
        let te = new Image();
        te.decoding = "async", te.src = H;
      }), 250);
      return () => clearTimeout(q);
    }, [ve, La]), (0, we.useEffect)(() => {
      let L = (q) => {
        k.current?.contains(q.target) || d(null);
      }, A = (q) => {
        q.key === "Escape" && (d(null), C(!1), k.current?.contains(document.activeElement) && (M.current = !0, v.current?.focus(), M.current = !1));
      };
      return document.addEventListener("pointerdown", L), document.addEventListener("focusin", L), document.addEventListener("keydown", A), new URLSearchParams(location.search).get("motion") === "reduce" && document.documentElement.classList.add("reduced"), () => {
        document.removeEventListener("pointerdown", L), document.removeEventListener("focusin", L), document.removeEventListener("keydown", A), document.documentElement.classList.remove("reduced");
      };
    }, []);
    function Bt(L) {
      return /* @__PURE__ */ c("div", { className: "swatches", role: "group", "aria-label": `${L.name} colours`, children: L.variants.map((A, q) => /* @__PURE__ */ c("button", { className: "swatch", "aria-label": A.name, title: A.name, "aria-pressed": B(L) === q, style: { "--colour": A.hex }, onClick: () => U(L, q), children: /* @__PURE__ */ c("i", {}) }, A.name)) });
    }
    function Ta(L, A) {
      let q = L.styleId === "w03", H = q ? De.find((z) => z.styleId === i) : L, te = D(H), Ee = Vr(te);
      return /* @__PURE__ */ w("article", { className: "product-card", children: [
        /* @__PURE__ */ w(V, { className: `picture${Ee ? " has-back" : ""}`, href: l1(H, A), children: [
          /* @__PURE__ */ c(hu, { src: te.image, alt: u1(H, te, Ee ? "front" : void 0) }),
          Ee && /* @__PURE__ */ c(hu, { className: "card-back", src: Ee, alt: "" })
        ] }),
        /* @__PURE__ */ c("h2", { children: /* @__PURE__ */ c(V, { href: l1(H, A), children: H.name }) }),
        /* @__PURE__ */ c("p", { className: "card-category", children: H.categoryLabel }),
        /* @__PURE__ */ c("p", { className: "card-price", children: jr(H.price) }),
        /* @__PURE__ */ w("p", { className: "card-colour", children: [
          te.name,
          /* @__PURE__ */ c("span", { "aria-hidden": "true", children: " \xB7 " }),
          H.variants.length,
          " colours"
        ] }),
        q ? /* @__PURE__ */ c("div", { className: "treatment-options", role: "group", "aria-label": "Tank logo", children: ["w03", "w04"].map((z) => /* @__PURE__ */ c("button", { "aria-pressed": i === z, onClick: () => {
          let Dt = De.find((tl) => tl.styleId === z);
          f((tl) => ({ ...tl, tankLogo: z === "w04" ? 1 : 0, [Dt.id]: Math.max(0, Dt.variants.findIndex((yu) => yu.name === te.name)) }));
        }, children: z === "w03" ? "Wordmark" : "Logo" }, z)) }) : null,
        Bt(H)
      ] }, L.id);
    }
    function tf() {
      return /* @__PURE__ */ w(ue.Fragment, { children: [
        /* @__PURE__ */ w("section", { id: "top", className: "hero", children: [
          /* @__PURE__ */ c(a1, {}),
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
        /* @__PURE__ */ c(Qh, {}),
        /* @__PURE__ */ c(Kh, { title: "Shop Collection 001", count: f1 - 1, summary: /* @__PURE__ */ w(ue.Fragment, { children: [
          f1,
          " styles \xB7 ",
          IL,
          " colourways"
        ] }), children: De.filter((L) => L.styleId !== "w04").map((L) => Ta(L, L.audience.toLowerCase())) }),
        /* @__PURE__ */ c("section", { className: "category-stories", "aria-label": "Shop by category", children: [["men-s-athletic-shorts-won-of-one", "Khaki"], ["women-s-cross-back-tank-won-of-one", "Black"]].map(([L, A]) => {
          let q = De.find((Ee) => Ee.id === L);
          if (!q) return null;
          let H = el(q.audience.toLowerCase(), q.category), te = q.variants.find((Ee) => Ee.name === A) ?? q.variants[0];
          return /* @__PURE__ */ w("article", { className: "category-story", children: [
            /* @__PURE__ */ c(V, { className: "story-image", href: H, tabIndex: -1, "aria-hidden": "true", children: /* @__PURE__ */ c(hu, { src: te.image, alt: "" }) }),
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
    function gu({ dept: L, category: A }) {
      let q = Ys(L), H = Kr(L).filter((z) => !A || z.category === A), te = H.filter((z) => z.audience !== "Unisex"), Ee = H.filter((z) => z.audience === "Unisex");
      return /* @__PURE__ */ w("section", { className: "collection", children: [
        /* @__PURE__ */ c(o1, { children: A ? /* @__PURE__ */ w(ue.Fragment, { children: [
          /* @__PURE__ */ c(V, { href: `/${L}`, children: ga(L) }),
          /* @__PURE__ */ c("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ c("span", { "aria-current": "page", children: A })
        ] }) : /* @__PURE__ */ c("span", { "aria-current": "page", children: ga(L) }) }),
        /* @__PURE__ */ w("div", { className: "collection-heading", children: [
          /* @__PURE__ */ c("h1", { children: A || ga(L) }),
          /* @__PURE__ */ c("p", { children: A === "Tanks" ? "1 style \xB7 2 logo options" : te.length && Ee.length ? `${te.length} styles \xB7 ${Ee.length} unisex` : `${H.length} ${H.length === 1 ? "style" : "styles"}` })
        ] }),
        /* @__PURE__ */ w("nav", { className: "categories", "aria-label": `${ga(L)} categories`, children: [
          /* @__PURE__ */ w(V, { href: `/${L}`, "aria-current": A ? void 0 : "page", children: [
            "All ",
            L
          ] }),
          q.map((z) => /* @__PURE__ */ c(V, { href: el(L, z), "aria-current": z === A ? "page" : void 0, children: z }, z))
        ] }),
        /* @__PURE__ */ c("label", { className: "mobile-filter", children: /* @__PURE__ */ w("select", { "aria-label": `${ga(L)} category`, value: el(L, A), onChange: (z) => {
          t.push(z.target.value, { scroll: !1 });
        }, children: [
          /* @__PURE__ */ w("option", { value: `/${L}`, children: [
            "All ",
            L
          ] }),
          q.map((z) => /* @__PURE__ */ c("option", { value: el(L, z), children: z }, z))
        ] }) }),
        te.length > 0 && /* @__PURE__ */ c("div", { className: "products", children: te.filter((z) => z.styleId !== "w04").map((z) => Ta(z, L)) }),
        Ee.length > 0 && /* @__PURE__ */ w("section", { className: `boxy-collection${te.length ? " has-preceding-styles" : ""}`, "aria-labelledby": "boxy-collection-title", children: [
          /* @__PURE__ */ w("div", { className: "boxy-collection-heading", children: [
            /* @__PURE__ */ w("div", { children: [
              /* @__PURE__ */ c("p", { className: "hero-eyebrow", children: "Unisex" }),
              /* @__PURE__ */ c("h2", { id: "boxy-collection-title", children: "Boxy tees" })
            ] }),
            /* @__PURE__ */ c("p", { children: "Two styles. Made for everyone." })
          ] }),
          /* @__PURE__ */ c("div", { className: "products boxy-products", children: Ee.map((z) => Ta(z, L)) })
        ] })
      ] });
    }
    function Lu({ p: L, dept: A }) {
      let q = `/${A}`, H = el(A, L.category), te = xh(a, q), Ee = te === "/" ? "Home" : decodeURIComponent(te.split("/").filter(Boolean).map(ga).join(" / ")), z = D(L), Dt = z.photos, tl = I?.sku === z.sku ? I.index : 0, yu = Dt[tl] ?? Dt[0], rd = yu.src;
      return /* @__PURE__ */ w("section", { className: "product-page", children: [
        /* @__PURE__ */ w(o1, { children: [
          /* @__PURE__ */ c(V, { href: q, children: ga(A) }),
          /* @__PURE__ */ c("span", { "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ c(V, { href: H, children: L.category })
        ] }),
        /* @__PURE__ */ w("div", { className: `product-layout${b ? " is-enlarged" : ""}`, children: [
          /* @__PURE__ */ w("div", { className: "product-title", children: [
            /* @__PURE__ */ c(V, { className: "product-back", href: te, children: Ee }),
            /* @__PURE__ */ c("h1", { children: L.name }),
            /* @__PURE__ */ c("p", { className: "product-category", children: L.categoryLabel })
          ] }),
          /* @__PURE__ */ w("div", { className: "gallery-stage", children: [
            /* @__PURE__ */ c("button", { className: `gallery${b ? " enlarged" : ""}`, onClick: () => C(!b), "aria-label": `${b ? "Reduce" : "Enlarge"} ${L.name}`, "aria-pressed": b, children: /* @__PURE__ */ c(hu, { src: rd, alt: u1(L, z, yu.label), eager: !0 }, rd) }),
            Dt.length > 1 && /* @__PURE__ */ c("div", { className: "gallery-thumbs", role: "group", "aria-label": `${z.name} views`, children: Dt.map((lo, dd) => /* @__PURE__ */ w("button", { "aria-pressed": dd === tl, onClick: () => {
              p({ sku: z.sku, index: dd }), C(!1);
            }, children: [
              /* @__PURE__ */ c("span", { className: "thumb-frame", children: /* @__PURE__ */ c("img", { src: lo.src, alt: "", decoding: "async" }) }),
              /* @__PURE__ */ c("span", { children: lo.label })
            ] }, lo.src)) })
          ] }),
          /* @__PURE__ */ w("div", { className: "product-info", children: [
            /* @__PURE__ */ c("p", { className: "detail-price", children: jr(L.price) }),
            /* @__PURE__ */ w("p", { className: "chosen", children: [
              /* @__PURE__ */ c("span", { children: "Colour" }),
              " ",
              z.name
            ] }),
            Bt(L),
            /* @__PURE__ */ c(Vh, { styleId: L.styleId, productName: L.name, options: e.filter((lo) => lo.colour.toLowerCase() === z.name.toLowerCase()) }, z.sku),
            /* @__PURE__ */ c("div", { className: "product-controls", children: /* @__PURE__ */ c("button", { onClick: () => C(!b), children: b ? "Reduce image" : "Enlarge image" }) }),
            /* @__PURE__ */ w(V, { className: "category-link", href: H, children: [
              "All ",
              L.category.toLowerCase()
            ] })
          ] })
        ] })
      ] });
    }
    let al;
    if (Wr(u)) al = gu({ dept: u, category: o[1] });
    else if (u === "product") {
      let L = De.find((A) => A.id === o[2]);
      L && (al = Lu({ p: L, dept: o[1] }));
    } else u === "home" && (al = tf());
    return /* @__PURE__ */ w(ue.Fragment, { children: [
      /* @__PURE__ */ c("a", { className: "skip", href: "#main", children: "Skip to content" }),
      u !== "home" && /* @__PURE__ */ c("div", { className: "strip" }),
      /* @__PURE__ */ w("div", { ref: k, onClickCapture: l, className: `site-navigation${u === "home" ? " home-navigation" : ""}${n ? " is-scrolled" : ""}`, onPointerLeave: () => {
        window.innerWidth > 650 && d(null);
      }, children: [
        /* @__PURE__ */ w("header", { className: "header", children: [
          /* @__PURE__ */ c("svg", { width: "0", height: "0", "aria-hidden": "true", style: { position: "absolute" }, children: /* @__PURE__ */ c("defs", { children: /* @__PURE__ */ w("filter", { id: "header-white-mark", colorInterpolationFilters: "sRGB", children: [
            /* @__PURE__ */ c("feColorMatrix", { type: "matrix", values: "0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.2126 -0.7152 -0.0722 0 1" }),
            /* @__PURE__ */ c("feComposite", { in2: "SourceGraphic", operator: "in" })
          ] }) }) }),
          /* @__PURE__ */ c("button", { className: "menu-button", "aria-expanded": y === "all", "aria-haspopup": "dialog", onClick: (L) => {
            v.current = L.currentTarget, d(y ? null : "all");
          }, children: "Menu" }),
          /* @__PURE__ */ c("nav", { className: "main-nav", "aria-label": "Shop", children: su.filter((L) => L !== "unisex").map((L) => /* @__PURE__ */ c(V, { href: `/${L}`, "aria-expanded": y === L, "aria-controls": "menu", onPointerEnter: (A) => {
            A.pointerType === "mouse" && (v.current = A.currentTarget, d(L));
          }, onFocus: (A) => {
            !M.current && window.innerWidth > 650 && (v.current = A.currentTarget, d(L));
          }, onKeyDown: (A) => {
            A.key === "ArrowDown" && (A.preventDefault(), v.current = A.currentTarget, d(L), requestAnimationFrame(() => T.current?.querySelector("a")?.focus()));
          }, onClick: () => d(null), children: ga(L) }, L)) }),
          /* @__PURE__ */ c(V, { className: "brand", href: "/#top", "aria-label": "WON OF ONE home", onPointerEnter: () => d(null), onClick: (L) => {
            L.defaultPrevented || L.metaKey || L.ctrlKey || L.shiftKey || L.altKey || (d(null), u === "home" ? (L.preventDefault(), window.scrollTo({ top: 0, behavior: kt() })) : (L.preventDefault(), bh(() => t.push("/#top", { scroll: !1 }))));
          }, children: /* @__PURE__ */ c(hu, { src: t1.logo, alt: "WON OF ONE", eager: !0 }) }),
          /* @__PURE__ */ w("nav", { className: "edition-nav", onPointerEnter: () => d(null), children: [
            /* @__PURE__ */ c(V, { href: "/unisex", children: "Unisex" }),
            /* @__PURE__ */ c(Wh, {})
          ] })
        ] }),
        /* @__PURE__ */ c("div", { ref: T, id: "menu", className: "menu", hidden: !y || y === "all", onClick: () => d(null), children: (y === "all" ? su : y ? [y] : []).map((L) => /* @__PURE__ */ w("nav", { "aria-label": `${ga(L)} categories`, children: [
          y === "all" && /* @__PURE__ */ c("strong", { children: /* @__PURE__ */ c(V, { href: `/${L}`, children: ga(L) }) }),
          /* @__PURE__ */ w(V, { href: `/${L}`, children: [
            "Shop all ",
            L
          ] }),
          Ys(L).map((A) => /* @__PURE__ */ c(V, { href: el(L, A), children: A }, A))
        ] }, L)) }),
        /* @__PURE__ */ c(vh, { open: y === "all", close: m, groups: su.map((L) => ({ label: ga(L), href: `/${L}`, links: Ys(L).map((A) => ({ label: A, href: el(L, A) })) })) })
      ] }),
      /* @__PURE__ */ c("main", { id: "main", ref: x, tabIndex: -1, onClickCapture: l, children: al }),
      u === "home" && /* @__PURE__ */ c(Nh, {}),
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
  var id = document.getElementById("wo1-storefront");
  function kL() {
    let [e, a] = (0, Tt.useState)(id?.dataset.path || "/"), [t, l] = (0, Tt.useState)({ path: "", options: [] }), o = (0, Tt.useMemo)(() => ({ push(u, s) {
      let f = new URL(Yr(u), location.origin);
      history.pushState(null, "", f);
      let i = Zr(f);
      a(i), s?.scroll !== !1 && window.scrollTo({ top: 0, behavior: "instant" }), f.hash && requestAnimationFrame(() => document.getElementById(f.hash.slice(1))?.scrollIntoView());
    } }), []);
    return (0, Tt.useEffect)(() => {
      let u = () => a(Zr(new URL(location.href)));
      return u(), window.addEventListener("popstate", u), () => window.removeEventListener("popstate", u);
    }, []), (0, Tt.useEffect)(() => {
      let u = De.find((f) => f.id === e.split("/")[3]);
      if (document.title = u ? `${u.name} | WON OF ONE` : `${e === "/" ? "WON OF ONE" : e.split("/")[1].replace(/^./, (f) => f.toUpperCase()) + " | WON OF ONE"}`, !u) return;
      let s = new AbortController();
      return fetch(`/products/${encodeURIComponent(u.id)}.js`, { signal: s.signal, headers: { Accept: "application/json" } }).then(async (f) => {
        if (!f.ok) return [];
        let i = await f.json(), r = i.options.map((d) => typeof d == "string" ? d : d.name), g = r.findIndex((d) => /^(color|colour)$/i.test(d)), y = r.findIndex((d) => /^size$/i.test(d));
        return g < 0 || y < 0 || window.Shopify?.currency?.active !== "CAD" ? [] : i.variants.filter((d) => d.available && d.price === u.price).map((d) => ({ colour: d.options[g], size: d.options[y], href: `/cart/${d.id}:1`, variantId: d.id }));
      }).then((f) => l({ path: e, options: f })).catch((f) => {
        f.name !== "AbortError" && l({ path: e, options: [] });
      }), () => s.abort();
    }, [e]), /* @__PURE__ */ c(mh, { path: e, router: o, children: /* @__PURE__ */ c(Yh, { children: /* @__PURE__ */ c(fd, { buyOptions: t.path === e ? t.options : [] }) }) });
  }
  id && (0, i1.hydrateRoot)(id, /* @__PURE__ */ c(kL, {}));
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
