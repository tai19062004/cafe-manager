function mv(e, t) {
  for (var n = 0; n < t.length; n++) {
    const r = t[n];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const l in r)
        if (l !== "default" && !(l in e)) {
          const s = Object.getOwnPropertyDescriptor(r, l);
          s &&
            Object.defineProperty(
              e,
              l,
              s.get ? s : { enumerable: !0, get: () => r[l] }
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" })
  );
}
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const l of document.querySelectorAll('link[rel="modulepreload"]')) r(l);
  new MutationObserver((l) => {
    for (const s of l)
      if (s.type === "childList")
        for (const i of s.addedNodes)
          i.tagName === "LINK" && i.rel === "modulepreload" && r(i);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(l) {
    const s = {};
    return (
      l.integrity && (s.integrity = l.integrity),
      l.referrerPolicy && (s.referrerPolicy = l.referrerPolicy),
      l.crossOrigin === "use-credentials"
        ? (s.credentials = "include")
        : l.crossOrigin === "anonymous"
        ? (s.credentials = "omit")
        : (s.credentials = "same-origin"),
      s
    );
  }
  function r(l) {
    if (l.ep) return;
    l.ep = !0;
    const s = n(l);
    fetch(l.href, s);
  }
})();
function gv(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var Ch = { exports: {} },
  Uo = {},
  wh = { exports: {} },
  G = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Gl = Symbol.for("react.element"),
  yv = Symbol.for("react.portal"),
  vv = Symbol.for("react.fragment"),
  xv = Symbol.for("react.strict_mode"),
  Sv = Symbol.for("react.profiler"),
  Ev = Symbol.for("react.provider"),
  jv = Symbol.for("react.context"),
  Cv = Symbol.for("react.forward_ref"),
  wv = Symbol.for("react.suspense"),
  bv = Symbol.for("react.memo"),
  kv = Symbol.for("react.lazy"),
  pd = Symbol.iterator;
function _v(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (pd && e[pd]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var bh = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  kh = Object.assign,
  _h = {};
function Fr(e, t, n) {
  (this.props = e),
    (this.context = t),
    (this.refs = _h),
    (this.updater = n || bh);
}
Fr.prototype.isReactComponent = {};
Fr.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables."
    );
  this.updater.enqueueSetState(this, e, t, "setState");
};
Fr.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Nh() {}
Nh.prototype = Fr.prototype;
function Bu(e, t, n) {
  (this.props = e),
    (this.context = t),
    (this.refs = _h),
    (this.updater = n || bh);
}
var Uu = (Bu.prototype = new Nh());
Uu.constructor = Bu;
kh(Uu, Fr.prototype);
Uu.isPureReactComponent = !0;
var md = Array.isArray,
  Rh = Object.prototype.hasOwnProperty,
  $u = { current: null },
  Th = { key: !0, ref: !0, __self: !0, __source: !0 };
function Ph(e, t, n) {
  var r,
    l = {},
    s = null,
    i = null;
  if (t != null)
    for (r in (t.ref !== void 0 && (i = t.ref),
    t.key !== void 0 && (s = "" + t.key),
    t))
      Rh.call(t, r) && !Th.hasOwnProperty(r) && (l[r] = t[r]);
  var a = arguments.length - 2;
  if (a === 1) l.children = n;
  else if (1 < a) {
    for (var u = Array(a), d = 0; d < a; d++) u[d] = arguments[d + 2];
    l.children = u;
  }
  if (e && e.defaultProps)
    for (r in ((a = e.defaultProps), a)) l[r] === void 0 && (l[r] = a[r]);
  return {
    $$typeof: Gl,
    type: e,
    key: s,
    ref: i,
    props: l,
    _owner: $u.current,
  };
}
function Nv(e, t) {
  return {
    $$typeof: Gl,
    type: e.type,
    key: t,
    ref: e.ref,
    props: e.props,
    _owner: e._owner,
  };
}
function Vu(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Gl;
}
function Rv(e) {
  var t = { "=": "=0", ":": "=2" };
  return (
    "$" +
    e.replace(/[=:]/g, function (n) {
      return t[n];
    })
  );
}
var gd = /\/+/g;
function Ii(e, t) {
  return typeof e == "object" && e !== null && e.key != null
    ? Rv("" + e.key)
    : t.toString(36);
}
function Os(e, t, n, r, l) {
  var s = typeof e;
  (s === "undefined" || s === "boolean") && (e = null);
  var i = !1;
  if (e === null) i = !0;
  else
    switch (s) {
      case "string":
      case "number":
        i = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case Gl:
          case yv:
            i = !0;
        }
    }
  if (i)
    return (
      (i = e),
      (l = l(i)),
      (e = r === "" ? "." + Ii(i, 0) : r),
      md(l)
        ? ((n = ""),
          e != null && (n = e.replace(gd, "$&/") + "/"),
          Os(l, t, n, "", function (d) {
            return d;
          }))
        : l != null &&
          (Vu(l) &&
            (l = Nv(
              l,
              n +
                (!l.key || (i && i.key === l.key)
                  ? ""
                  : ("" + l.key).replace(gd, "$&/") + "/") +
                e
            )),
          t.push(l)),
      1
    );
  if (((i = 0), (r = r === "" ? "." : r + ":"), md(e)))
    for (var a = 0; a < e.length; a++) {
      s = e[a];
      var u = r + Ii(s, a);
      i += Os(s, t, n, u, l);
    }
  else if (((u = _v(e)), typeof u == "function"))
    for (e = u.call(e), a = 0; !(s = e.next()).done; )
      (s = s.value), (u = r + Ii(s, a++)), (i += Os(s, t, n, u, l));
  else if (s === "object")
    throw (
      ((t = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t) +
          "). If you meant to render a collection of children, use an array instead."
      ))
    );
  return i;
}
function fs(e, t, n) {
  if (e == null) return e;
  var r = [],
    l = 0;
  return (
    Os(e, r, "", "", function (s) {
      return t.call(n, s, l++);
    }),
    r
  );
}
function Tv(e) {
  if (e._status === -1) {
    var t = e._result;
    (t = t()),
      t.then(
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 1), (e._result = n));
        },
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 2), (e._result = n));
        }
      ),
      e._status === -1 && ((e._status = 0), (e._result = t));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var Ve = { current: null },
  Is = { transition: null },
  Pv = {
    ReactCurrentDispatcher: Ve,
    ReactCurrentBatchConfig: Is,
    ReactCurrentOwner: $u,
  };
function Ah() {
  throw Error("act(...) is not supported in production builds of React.");
}
G.Children = {
  map: fs,
  forEach: function (e, t, n) {
    fs(
      e,
      function () {
        t.apply(this, arguments);
      },
      n
    );
  },
  count: function (e) {
    var t = 0;
    return (
      fs(e, function () {
        t++;
      }),
      t
    );
  },
  toArray: function (e) {
    return (
      fs(e, function (t) {
        return t;
      }) || []
    );
  },
  only: function (e) {
    if (!Vu(e))
      throw Error(
        "React.Children.only expected to receive a single React element child."
      );
    return e;
  },
};
G.Component = Fr;
G.Fragment = vv;
G.Profiler = Sv;
G.PureComponent = Bu;
G.StrictMode = xv;
G.Suspense = wv;
G.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Pv;
G.act = Ah;
G.cloneElement = function (e, t, n) {
  if (e == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        e +
        "."
    );
  var r = kh({}, e.props),
    l = e.key,
    s = e.ref,
    i = e._owner;
  if (t != null) {
    if (
      (t.ref !== void 0 && ((s = t.ref), (i = $u.current)),
      t.key !== void 0 && (l = "" + t.key),
      e.type && e.type.defaultProps)
    )
      var a = e.type.defaultProps;
    for (u in t)
      Rh.call(t, u) &&
        !Th.hasOwnProperty(u) &&
        (r[u] = t[u] === void 0 && a !== void 0 ? a[u] : t[u]);
  }
  var u = arguments.length - 2;
  if (u === 1) r.children = n;
  else if (1 < u) {
    a = Array(u);
    for (var d = 0; d < u; d++) a[d] = arguments[d + 2];
    r.children = a;
  }
  return { $$typeof: Gl, type: e.type, key: l, ref: s, props: r, _owner: i };
};
G.createContext = function (e) {
  return (
    (e = {
      $$typeof: jv,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (e.Provider = { $$typeof: Ev, _context: e }),
    (e.Consumer = e)
  );
};
G.createElement = Ph;
G.createFactory = function (e) {
  var t = Ph.bind(null, e);
  return (t.type = e), t;
};
G.createRef = function () {
  return { current: null };
};
G.forwardRef = function (e) {
  return { $$typeof: Cv, render: e };
};
G.isValidElement = Vu;
G.lazy = function (e) {
  return { $$typeof: kv, _payload: { _status: -1, _result: e }, _init: Tv };
};
G.memo = function (e, t) {
  return { $$typeof: bv, type: e, compare: t === void 0 ? null : t };
};
G.startTransition = function (e) {
  var t = Is.transition;
  Is.transition = {};
  try {
    e();
  } finally {
    Is.transition = t;
  }
};
G.unstable_act = Ah;
G.useCallback = function (e, t) {
  return Ve.current.useCallback(e, t);
};
G.useContext = function (e) {
  return Ve.current.useContext(e);
};
G.useDebugValue = function () {};
G.useDeferredValue = function (e) {
  return Ve.current.useDeferredValue(e);
};
G.useEffect = function (e, t) {
  return Ve.current.useEffect(e, t);
};
G.useId = function () {
  return Ve.current.useId();
};
G.useImperativeHandle = function (e, t, n) {
  return Ve.current.useImperativeHandle(e, t, n);
};
G.useInsertionEffect = function (e, t) {
  return Ve.current.useInsertionEffect(e, t);
};
G.useLayoutEffect = function (e, t) {
  return Ve.current.useLayoutEffect(e, t);
};
G.useMemo = function (e, t) {
  return Ve.current.useMemo(e, t);
};
G.useReducer = function (e, t, n) {
  return Ve.current.useReducer(e, t, n);
};
G.useRef = function (e) {
  return Ve.current.useRef(e);
};
G.useState = function (e) {
  return Ve.current.useState(e);
};
G.useSyncExternalStore = function (e, t, n) {
  return Ve.current.useSyncExternalStore(e, t, n);
};
G.useTransition = function () {
  return Ve.current.useTransition();
};
G.version = "18.3.1";
wh.exports = G;
var S = wh.exports;
const Oh = gv(S),
  Av = mv({ __proto__: null, default: Oh }, [S]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Ov = S,
  Iv = Symbol.for("react.element"),
  Lv = Symbol.for("react.fragment"),
  Mv = Object.prototype.hasOwnProperty,
  Dv = Ov.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  zv = { key: !0, ref: !0, __self: !0, __source: !0 };
function Ih(e, t, n) {
  var r,
    l = {},
    s = null,
    i = null;
  n !== void 0 && (s = "" + n),
    t.key !== void 0 && (s = "" + t.key),
    t.ref !== void 0 && (i = t.ref);
  for (r in t) Mv.call(t, r) && !zv.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps)
    for (r in ((t = e.defaultProps), t)) l[r] === void 0 && (l[r] = t[r]);
  return {
    $$typeof: Iv,
    type: e,
    key: s,
    ref: i,
    props: l,
    _owner: Dv.current,
  };
}
Uo.Fragment = Lv;
Uo.jsx = Ih;
Uo.jsxs = Ih;
Ch.exports = Uo;
var o = Ch.exports,
  wa = {},
  Lh = { exports: {} },
  rt = {},
  Mh = { exports: {} },
  Dh = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (e) {
  function t(L, V) {
    var R = L.length;
    L.push(V);
    e: for (; 0 < R; ) {
      var $ = (R - 1) >>> 1,
        B = L[$];
      if (0 < l(B, V)) (L[$] = V), (L[R] = B), (R = $);
      else break e;
    }
  }
  function n(L) {
    return L.length === 0 ? null : L[0];
  }
  function r(L) {
    if (L.length === 0) return null;
    var V = L[0],
      R = L.pop();
    if (R !== V) {
      L[0] = R;
      e: for (var $ = 0, B = L.length, ae = B >>> 1; $ < ae; ) {
        var U = 2 * ($ + 1) - 1,
          Ce = L[U],
          Fe = U + 1,
          Y = L[Fe];
        if (0 > l(Ce, R))
          Fe < B && 0 > l(Y, Ce)
            ? ((L[$] = Y), (L[Fe] = R), ($ = Fe))
            : ((L[$] = Ce), (L[U] = R), ($ = U));
        else if (Fe < B && 0 > l(Y, R)) (L[$] = Y), (L[Fe] = R), ($ = Fe);
        else break e;
      }
    }
    return V;
  }
  function l(L, V) {
    var R = L.sortIndex - V.sortIndex;
    return R !== 0 ? R : L.id - V.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var s = performance;
    e.unstable_now = function () {
      return s.now();
    };
  } else {
    var i = Date,
      a = i.now();
    e.unstable_now = function () {
      return i.now() - a;
    };
  }
  var u = [],
    d = [],
    c = 1,
    f = null,
    m = 3,
    y = !1,
    v = !1,
    j = !1,
    C = typeof setTimeout == "function" ? setTimeout : null,
    p = typeof clearTimeout == "function" ? clearTimeout : null,
    h = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function g(L) {
    for (var V = n(d); V !== null; ) {
      if (V.callback === null) r(d);
      else if (V.startTime <= L)
        r(d), (V.sortIndex = V.expirationTime), t(u, V);
      else break;
      V = n(d);
    }
  }
  function x(L) {
    if (((j = !1), g(L), !v))
      if (n(u) !== null) (v = !0), I(b);
      else {
        var V = n(d);
        V !== null && oe(x, V.startTime - L);
      }
  }
  function b(L, V) {
    (v = !1), j && ((j = !1), p(T), (T = -1)), (y = !0);
    var R = m;
    try {
      for (
        g(V), f = n(u);
        f !== null && (!(f.expirationTime > V) || (L && !q()));

      ) {
        var $ = f.callback;
        if (typeof $ == "function") {
          (f.callback = null), (m = f.priorityLevel);
          var B = $(f.expirationTime <= V);
          (V = e.unstable_now()),
            typeof B == "function" ? (f.callback = B) : f === n(u) && r(u),
            g(V);
        } else r(u);
        f = n(u);
      }
      if (f !== null) var ae = !0;
      else {
        var U = n(d);
        U !== null && oe(x, U.startTime - V), (ae = !1);
      }
      return ae;
    } finally {
      (f = null), (m = R), (y = !1);
    }
  }
  var w = !1,
    k = null,
    T = -1,
    N = 5,
    O = -1;
  function q() {
    return !(e.unstable_now() - O < N);
  }
  function _() {
    if (k !== null) {
      var L = e.unstable_now();
      O = L;
      var V = !0;
      try {
        V = k(!0, L);
      } finally {
        V ? P() : ((w = !1), (k = null));
      }
    } else w = !1;
  }
  var P;
  if (typeof h == "function")
    P = function () {
      h(_);
    };
  else if (typeof MessageChannel < "u") {
    var X = new MessageChannel(),
      te = X.port2;
    (X.port1.onmessage = _),
      (P = function () {
        te.postMessage(null);
      });
  } else
    P = function () {
      C(_, 0);
    };
  function I(L) {
    (k = L), w || ((w = !0), P());
  }
  function oe(L, V) {
    T = C(function () {
      L(e.unstable_now());
    }, V);
  }
  (e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (L) {
      L.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      v || y || ((v = !0), I(b));
    }),
    (e.unstable_forceFrameRate = function (L) {
      0 > L || 125 < L
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
          )
        : (N = 0 < L ? Math.floor(1e3 / L) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return m;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return n(u);
    }),
    (e.unstable_next = function (L) {
      switch (m) {
        case 1:
        case 2:
        case 3:
          var V = 3;
          break;
        default:
          V = m;
      }
      var R = m;
      m = V;
      try {
        return L();
      } finally {
        m = R;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (L, V) {
      switch (L) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          L = 3;
      }
      var R = m;
      m = L;
      try {
        return V();
      } finally {
        m = R;
      }
    }),
    (e.unstable_scheduleCallback = function (L, V, R) {
      var $ = e.unstable_now();
      switch (
        (typeof R == "object" && R !== null
          ? ((R = R.delay), (R = typeof R == "number" && 0 < R ? $ + R : $))
          : (R = $),
        L)
      ) {
        case 1:
          var B = -1;
          break;
        case 2:
          B = 250;
          break;
        case 5:
          B = 1073741823;
          break;
        case 4:
          B = 1e4;
          break;
        default:
          B = 5e3;
      }
      return (
        (B = R + B),
        (L = {
          id: c++,
          callback: V,
          priorityLevel: L,
          startTime: R,
          expirationTime: B,
          sortIndex: -1,
        }),
        R > $
          ? ((L.sortIndex = R),
            t(d, L),
            n(u) === null &&
              L === n(d) &&
              (j ? (p(T), (T = -1)) : (j = !0), oe(x, R - $)))
          : ((L.sortIndex = B), t(u, L), v || y || ((v = !0), I(b))),
        L
      );
    }),
    (e.unstable_shouldYield = q),
    (e.unstable_wrapCallback = function (L) {
      var V = m;
      return function () {
        var R = m;
        m = V;
        try {
          return L.apply(this, arguments);
        } finally {
          m = R;
        }
      };
    });
})(Dh);
Mh.exports = Dh;
var Fv = Mh.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Bv = S,
  nt = Fv;
function A(e) {
  for (
    var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1;
    n < arguments.length;
    n++
  )
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var zh = new Set(),
  Cl = {};
function lr(e, t) {
  Tr(e, t), Tr(e + "Capture", t);
}
function Tr(e, t) {
  for (Cl[e] = t, e = 0; e < t.length; e++) zh.add(t[e]);
}
var qt = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  ba = Object.prototype.hasOwnProperty,
  Uv =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  yd = {},
  vd = {};
function $v(e) {
  return ba.call(vd, e)
    ? !0
    : ba.call(yd, e)
    ? !1
    : Uv.test(e)
    ? (vd[e] = !0)
    : ((yd[e] = !0), !1);
}
function Vv(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r
        ? !1
        : n !== null
        ? !n.acceptsBooleans
        : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function Wv(e, t, n, r) {
  if (t === null || typeof t > "u" || Vv(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function We(e, t, n, r, l, s, i) {
  (this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = r),
    (this.attributeNamespace = l),
    (this.mustUseProperty = n),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = s),
    (this.removeEmptyString = i);
}
var Ne = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (e) {
    Ne[e] = new We(e, 0, !1, e, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (e) {
  var t = e[0];
  Ne[t] = new We(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  Ne[e] = new We(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha",
].forEach(function (e) {
  Ne[e] = new We(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (e) {
    Ne[e] = new We(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  Ne[e] = new We(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function (e) {
  Ne[e] = new We(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (e) {
  Ne[e] = new We(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function (e) {
  Ne[e] = new We(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Wu = /[\-:]([a-z])/g;
function Hu(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Wu, Hu);
    Ne[t] = new We(t, 1, !1, e, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Wu, Hu);
    Ne[t] = new We(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var t = e.replace(Wu, Hu);
  Ne[t] = new We(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  Ne[e] = new We(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
Ne.xlinkHref = new We(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1
);
["src", "href", "action", "formAction"].forEach(function (e) {
  Ne[e] = new We(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function qu(e, t, n, r) {
  var l = Ne.hasOwnProperty(t) ? Ne[t] : null;
  (l !== null
    ? l.type !== 0
    : r ||
      !(2 < t.length) ||
      (t[0] !== "o" && t[0] !== "O") ||
      (t[1] !== "n" && t[1] !== "N")) &&
    (Wv(t, n, l, r) && (n = null),
    r || l === null
      ? $v(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
      : l.mustUseProperty
      ? (e[l.propertyName] = n === null ? (l.type === 3 ? !1 : "") : n)
      : ((t = l.attributeName),
        (r = l.attributeNamespace),
        n === null
          ? e.removeAttribute(t)
          : ((l = l.type),
            (n = l === 3 || (l === 4 && n === !0) ? "" : "" + n),
            r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Jt = Bv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  hs = Symbol.for("react.element"),
  dr = Symbol.for("react.portal"),
  fr = Symbol.for("react.fragment"),
  Ku = Symbol.for("react.strict_mode"),
  ka = Symbol.for("react.profiler"),
  Fh = Symbol.for("react.provider"),
  Bh = Symbol.for("react.context"),
  Gu = Symbol.for("react.forward_ref"),
  _a = Symbol.for("react.suspense"),
  Na = Symbol.for("react.suspense_list"),
  Qu = Symbol.for("react.memo"),
  on = Symbol.for("react.lazy"),
  Uh = Symbol.for("react.offscreen"),
  xd = Symbol.iterator;
function Gr(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (xd && e[xd]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var fe = Object.assign,
  Li;
function sl(e) {
  if (Li === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      Li = (t && t[1]) || "";
    }
  return (
    `
` +
    Li +
    e
  );
}
var Mi = !1;
function Di(e, t) {
  if (!e || Mi) return "";
  Mi = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(t, []);
        } catch (d) {
          var r = d;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (d) {
          r = d;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (d) {
        r = d;
      }
      e();
    }
  } catch (d) {
    if (d && r && typeof d.stack == "string") {
      for (
        var l = d.stack.split(`
`),
          s = r.stack.split(`
`),
          i = l.length - 1,
          a = s.length - 1;
        1 <= i && 0 <= a && l[i] !== s[a];

      )
        a--;
      for (; 1 <= i && 0 <= a; i--, a--)
        if (l[i] !== s[a]) {
          if (i !== 1 || a !== 1)
            do
              if ((i--, a--, 0 > a || l[i] !== s[a])) {
                var u =
                  `
` + l[i].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    u.includes("<anonymous>") &&
                    (u = u.replace("<anonymous>", e.displayName)),
                  u
                );
              }
            while (1 <= i && 0 <= a);
          break;
        }
    }
  } finally {
    (Mi = !1), (Error.prepareStackTrace = n);
  }
  return (e = e ? e.displayName || e.name : "") ? sl(e) : "";
}
function Hv(e) {
  switch (e.tag) {
    case 5:
      return sl(e.type);
    case 16:
      return sl("Lazy");
    case 13:
      return sl("Suspense");
    case 19:
      return sl("SuspenseList");
    case 0:
    case 2:
    case 15:
      return (e = Di(e.type, !1)), e;
    case 11:
      return (e = Di(e.type.render, !1)), e;
    case 1:
      return (e = Di(e.type, !0)), e;
    default:
      return "";
  }
}
function Ra(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case fr:
      return "Fragment";
    case dr:
      return "Portal";
    case ka:
      return "Profiler";
    case Ku:
      return "StrictMode";
    case _a:
      return "Suspense";
    case Na:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case Bh:
        return (e.displayName || "Context") + ".Consumer";
      case Fh:
        return (e._context.displayName || "Context") + ".Provider";
      case Gu:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case Qu:
        return (
          (t = e.displayName || null), t !== null ? t : Ra(e.type) || "Memo"
        );
      case on:
        (t = e._payload), (e = e._init);
        try {
          return Ra(e(t));
        } catch {}
    }
  return null;
}
function qv(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (e = t.render),
        (e = e.displayName || e.name || ""),
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Ra(t);
    case 8:
      return t === Ku ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function wn(e) {
  switch (typeof e) {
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
function $h(e) {
  var t = e.type;
  return (
    (e = e.nodeName) &&
    e.toLowerCase() === "input" &&
    (t === "checkbox" || t === "radio")
  );
}
function Kv(e) {
  var t = $h(e) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    r = "" + e[t];
  if (
    !e.hasOwnProperty(t) &&
    typeof n < "u" &&
    typeof n.get == "function" &&
    typeof n.set == "function"
  ) {
    var l = n.get,
      s = n.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return l.call(this);
        },
        set: function (i) {
          (r = "" + i), s.call(this, i);
        },
      }),
      Object.defineProperty(e, t, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return r;
        },
        setValue: function (i) {
          r = "" + i;
        },
        stopTracking: function () {
          (e._valueTracker = null), delete e[t];
        },
      }
    );
  }
}
function ps(e) {
  e._valueTracker || (e._valueTracker = Kv(e));
}
function Vh(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(),
    r = "";
  return (
    e && (r = $h(e) ? (e.checked ? "true" : "false") : e.value),
    (e = r),
    e !== n ? (t.setValue(e), !0) : !1
  );
}
function eo(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u"))
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Ta(e, t) {
  var n = t.checked;
  return fe({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked,
  });
}
function Sd(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue,
    r = t.checked != null ? t.checked : t.defaultChecked;
  (n = wn(t.value != null ? t.value : n)),
    (e._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled:
        t.type === "checkbox" || t.type === "radio"
          ? t.checked != null
          : t.value != null,
    });
}
function Wh(e, t) {
  (t = t.checked), t != null && qu(e, "checked", t, !1);
}
function Pa(e, t) {
  Wh(e, t);
  var n = wn(t.value),
    r = t.type;
  if (n != null)
    r === "number"
      ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
      : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value")
    ? Aa(e, t.type, n)
    : t.hasOwnProperty("defaultValue") && Aa(e, t.type, wn(t.defaultValue)),
    t.checked == null &&
      t.defaultChecked != null &&
      (e.defaultChecked = !!t.defaultChecked);
}
function Ed(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (
      !(
        (r !== "submit" && r !== "reset") ||
        (t.value !== void 0 && t.value !== null)
      )
    )
      return;
    (t = "" + e._wrapperState.initialValue),
      n || t === e.value || (e.value = t),
      (e.defaultValue = t);
  }
  (n = e.name),
    n !== "" && (e.name = ""),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    n !== "" && (e.name = n);
}
function Aa(e, t, n) {
  (t !== "number" || eo(e.ownerDocument) !== e) &&
    (n == null
      ? (e.defaultValue = "" + e._wrapperState.initialValue)
      : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var ol = Array.isArray;
function Cr(e, t, n, r) {
  if (((e = e.options), t)) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++)
      (l = t.hasOwnProperty("$" + e[n].value)),
        e[n].selected !== l && (e[n].selected = l),
        l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + wn(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        (e[l].selected = !0), r && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function Oa(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(A(91));
  return fe({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue,
  });
}
function jd(e, t) {
  var n = t.value;
  if (n == null) {
    if (((n = t.children), (t = t.defaultValue), n != null)) {
      if (t != null) throw Error(A(92));
      if (ol(n)) {
        if (1 < n.length) throw Error(A(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), (n = t);
  }
  e._wrapperState = { initialValue: wn(n) };
}
function Hh(e, t) {
  var n = wn(t.value),
    r = wn(t.defaultValue);
  n != null &&
    ((n = "" + n),
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r);
}
function Cd(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function qh(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Ia(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml"
    ? qh(t)
    : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
    ? "http://www.w3.org/1999/xhtml"
    : e;
}
var ms,
  Kh = (function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (t, n, r, l) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(t, n, r, l);
          });
        }
      : e;
  })(function (e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
      e.innerHTML = t;
    else {
      for (
        ms = ms || document.createElement("div"),
          ms.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
          t = ms.firstChild;
        e.firstChild;

      )
        e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
function wl(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var dl = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  Gv = ["Webkit", "ms", "Moz", "O"];
Object.keys(dl).forEach(function (e) {
  Gv.forEach(function (t) {
    (t = t + e.charAt(0).toUpperCase() + e.substring(1)), (dl[t] = dl[e]);
  });
});
function Gh(e, t, n) {
  return t == null || typeof t == "boolean" || t === ""
    ? ""
    : n || typeof t != "number" || t === 0 || (dl.hasOwnProperty(e) && dl[e])
    ? ("" + t).trim()
    : t + "px";
}
function Qh(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0,
        l = Gh(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : (e[n] = l);
    }
}
var Qv = fe(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  }
);
function La(e, t) {
  if (t) {
    if (Qv[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(A(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(A(60));
      if (
        typeof t.dangerouslySetInnerHTML != "object" ||
        !("__html" in t.dangerouslySetInnerHTML)
      )
        throw Error(A(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(A(62));
  }
}
function Ma(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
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
var Da = null;
function Xu(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var za = null,
  wr = null,
  br = null;
function wd(e) {
  if ((e = Yl(e))) {
    if (typeof za != "function") throw Error(A(280));
    var t = e.stateNode;
    t && ((t = qo(t)), za(e.stateNode, e.type, t));
  }
}
function Xh(e) {
  wr ? (br ? br.push(e) : (br = [e])) : (wr = e);
}
function Yh() {
  if (wr) {
    var e = wr,
      t = br;
    if (((br = wr = null), wd(e), t)) for (e = 0; e < t.length; e++) wd(t[e]);
  }
}
function Jh(e, t) {
  return e(t);
}
function Zh() {}
var zi = !1;
function ep(e, t, n) {
  if (zi) return e(t, n);
  zi = !0;
  try {
    return Jh(e, t, n);
  } finally {
    (zi = !1), (wr !== null || br !== null) && (Zh(), Yh());
  }
}
function bl(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = qo(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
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
      (r = !r.disabled) ||
        ((e = e.type),
        (r = !(
          e === "button" ||
          e === "input" ||
          e === "select" ||
          e === "textarea"
        ))),
        (e = !r);
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(A(231, t, typeof n));
  return n;
}
var Fa = !1;
if (qt)
  try {
    var Qr = {};
    Object.defineProperty(Qr, "passive", {
      get: function () {
        Fa = !0;
      },
    }),
      window.addEventListener("test", Qr, Qr),
      window.removeEventListener("test", Qr, Qr);
  } catch {
    Fa = !1;
  }
function Xv(e, t, n, r, l, s, i, a, u) {
  var d = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, d);
  } catch (c) {
    this.onError(c);
  }
}
var fl = !1,
  to = null,
  no = !1,
  Ba = null,
  Yv = {
    onError: function (e) {
      (fl = !0), (to = e);
    },
  };
function Jv(e, t, n, r, l, s, i, a, u) {
  (fl = !1), (to = null), Xv.apply(Yv, arguments);
}
function Zv(e, t, n, r, l, s, i, a, u) {
  if ((Jv.apply(this, arguments), fl)) {
    if (fl) {
      var d = to;
      (fl = !1), (to = null);
    } else throw Error(A(198));
    no || ((no = !0), (Ba = d));
  }
}
function sr(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do (t = e), t.flags & 4098 && (n = t.return), (e = t.return);
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function tp(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (
      (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
      t !== null)
    )
      return t.dehydrated;
  }
  return null;
}
function bd(e) {
  if (sr(e) !== e) throw Error(A(188));
}
function e0(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = sr(e)), t === null)) throw Error(A(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var l = n.return;
    if (l === null) break;
    var s = l.alternate;
    if (s === null) {
      if (((r = l.return), r !== null)) {
        n = r;
        continue;
      }
      break;
    }
    if (l.child === s.child) {
      for (s = l.child; s; ) {
        if (s === n) return bd(l), e;
        if (s === r) return bd(l), t;
        s = s.sibling;
      }
      throw Error(A(188));
    }
    if (n.return !== r.return) (n = l), (r = s);
    else {
      for (var i = !1, a = l.child; a; ) {
        if (a === n) {
          (i = !0), (n = l), (r = s);
          break;
        }
        if (a === r) {
          (i = !0), (r = l), (n = s);
          break;
        }
        a = a.sibling;
      }
      if (!i) {
        for (a = s.child; a; ) {
          if (a === n) {
            (i = !0), (n = s), (r = l);
            break;
          }
          if (a === r) {
            (i = !0), (r = s), (n = l);
            break;
          }
          a = a.sibling;
        }
        if (!i) throw Error(A(189));
      }
    }
    if (n.alternate !== r) throw Error(A(190));
  }
  if (n.tag !== 3) throw Error(A(188));
  return n.stateNode.current === n ? e : t;
}
function np(e) {
  return (e = e0(e)), e !== null ? rp(e) : null;
}
function rp(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = rp(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var lp = nt.unstable_scheduleCallback,
  kd = nt.unstable_cancelCallback,
  t0 = nt.unstable_shouldYield,
  n0 = nt.unstable_requestPaint,
  pe = nt.unstable_now,
  r0 = nt.unstable_getCurrentPriorityLevel,
  Yu = nt.unstable_ImmediatePriority,
  sp = nt.unstable_UserBlockingPriority,
  ro = nt.unstable_NormalPriority,
  l0 = nt.unstable_LowPriority,
  op = nt.unstable_IdlePriority,
  $o = null,
  Pt = null;
function s0(e) {
  if (Pt && typeof Pt.onCommitFiberRoot == "function")
    try {
      Pt.onCommitFiberRoot($o, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var Ct = Math.clz32 ? Math.clz32 : a0,
  o0 = Math.log,
  i0 = Math.LN2;
function a0(e) {
  return (e >>>= 0), e === 0 ? 32 : (31 - ((o0(e) / i0) | 0)) | 0;
}
var gs = 64,
  ys = 4194304;
function il(e) {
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
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function lo(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0,
    l = e.suspendedLanes,
    s = e.pingedLanes,
    i = n & 268435455;
  if (i !== 0) {
    var a = i & ~l;
    a !== 0 ? (r = il(a)) : ((s &= i), s !== 0 && (r = il(s)));
  } else (i = n & ~l), i !== 0 ? (r = il(i)) : s !== 0 && (r = il(s));
  if (r === 0) return 0;
  if (
    t !== 0 &&
    t !== r &&
    !(t & l) &&
    ((l = r & -r), (s = t & -t), l >= s || (l === 16 && (s & 4194240) !== 0))
  )
    return t;
  if ((r & 4 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= r; 0 < t; )
      (n = 31 - Ct(t)), (l = 1 << n), (r |= e[n]), (t &= ~l);
  return r;
}
function u0(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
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
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function c0(e, t) {
  for (
    var n = e.suspendedLanes,
      r = e.pingedLanes,
      l = e.expirationTimes,
      s = e.pendingLanes;
    0 < s;

  ) {
    var i = 31 - Ct(s),
      a = 1 << i,
      u = l[i];
    u === -1
      ? (!(a & n) || a & r) && (l[i] = u0(a, t))
      : u <= t && (e.expiredLanes |= a),
      (s &= ~a);
  }
}
function Ua(e) {
  return (
    (e = e.pendingLanes & -1073741825),
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
  );
}
function ip() {
  var e = gs;
  return (gs <<= 1), !(gs & 4194240) && (gs = 64), e;
}
function Fi(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Ql(e, t, n) {
  (e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - Ct(t)),
    (e[t] = n);
}
function d0(e, t) {
  var n = e.pendingLanes & ~t;
  (e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements);
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - Ct(n),
      s = 1 << l;
    (t[l] = 0), (r[l] = -1), (e[l] = -1), (n &= ~s);
  }
}
function Ju(e, t) {
  var n = (e.entangledLanes |= t);
  for (e = e.entanglements; n; ) {
    var r = 31 - Ct(n),
      l = 1 << r;
    (l & t) | (e[r] & t) && (e[r] |= t), (n &= ~l);
  }
}
var ne = 0;
function ap(e) {
  return (e &= -e), 1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1;
}
var up,
  Zu,
  cp,
  dp,
  fp,
  $a = !1,
  vs = [],
  pn = null,
  mn = null,
  gn = null,
  kl = new Map(),
  _l = new Map(),
  un = [],
  f0 =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " "
    );
function _d(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      pn = null;
      break;
    case "dragenter":
    case "dragleave":
      mn = null;
      break;
    case "mouseover":
    case "mouseout":
      gn = null;
      break;
    case "pointerover":
    case "pointerout":
      kl.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      _l.delete(t.pointerId);
  }
}
function Xr(e, t, n, r, l, s) {
  return e === null || e.nativeEvent !== s
    ? ((e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: s,
        targetContainers: [l],
      }),
      t !== null && ((t = Yl(t)), t !== null && Zu(t)),
      e)
    : ((e.eventSystemFlags |= r),
      (t = e.targetContainers),
      l !== null && t.indexOf(l) === -1 && t.push(l),
      e);
}
function h0(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return (pn = Xr(pn, e, t, n, r, l)), !0;
    case "dragenter":
      return (mn = Xr(mn, e, t, n, r, l)), !0;
    case "mouseover":
      return (gn = Xr(gn, e, t, n, r, l)), !0;
    case "pointerover":
      var s = l.pointerId;
      return kl.set(s, Xr(kl.get(s) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return (
        (s = l.pointerId), _l.set(s, Xr(_l.get(s) || null, e, t, n, r, l)), !0
      );
  }
  return !1;
}
function hp(e) {
  var t = Fn(e.target);
  if (t !== null) {
    var n = sr(t);
    if (n !== null) {
      if (((t = n.tag), t === 13)) {
        if (((t = tp(n)), t !== null)) {
          (e.blockedOn = t),
            fp(e.priority, function () {
              cp(n);
            });
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Ls(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Va(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      (Da = r), n.target.dispatchEvent(r), (Da = null);
    } else return (t = Yl(n)), t !== null && Zu(t), (e.blockedOn = n), !1;
    t.shift();
  }
  return !0;
}
function Nd(e, t, n) {
  Ls(e) && n.delete(t);
}
function p0() {
  ($a = !1),
    pn !== null && Ls(pn) && (pn = null),
    mn !== null && Ls(mn) && (mn = null),
    gn !== null && Ls(gn) && (gn = null),
    kl.forEach(Nd),
    _l.forEach(Nd);
}
function Yr(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    $a ||
      (($a = !0),
      nt.unstable_scheduleCallback(nt.unstable_NormalPriority, p0)));
}
function Nl(e) {
  function t(l) {
    return Yr(l, e);
  }
  if (0 < vs.length) {
    Yr(vs[0], e);
    for (var n = 1; n < vs.length; n++) {
      var r = vs[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (
    pn !== null && Yr(pn, e),
      mn !== null && Yr(mn, e),
      gn !== null && Yr(gn, e),
      kl.forEach(t),
      _l.forEach(t),
      n = 0;
    n < un.length;
    n++
  )
    (r = un[n]), r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < un.length && ((n = un[0]), n.blockedOn === null); )
    hp(n), n.blockedOn === null && un.shift();
}
var kr = Jt.ReactCurrentBatchConfig,
  so = !0;
function m0(e, t, n, r) {
  var l = ne,
    s = kr.transition;
  kr.transition = null;
  try {
    (ne = 1), ec(e, t, n, r);
  } finally {
    (ne = l), (kr.transition = s);
  }
}
function g0(e, t, n, r) {
  var l = ne,
    s = kr.transition;
  kr.transition = null;
  try {
    (ne = 4), ec(e, t, n, r);
  } finally {
    (ne = l), (kr.transition = s);
  }
}
function ec(e, t, n, r) {
  if (so) {
    var l = Va(e, t, n, r);
    if (l === null) Qi(e, t, r, oo, n), _d(e, r);
    else if (h0(l, e, t, n, r)) r.stopPropagation();
    else if ((_d(e, r), t & 4 && -1 < f0.indexOf(e))) {
      for (; l !== null; ) {
        var s = Yl(l);
        if (
          (s !== null && up(s),
          (s = Va(e, t, n, r)),
          s === null && Qi(e, t, r, oo, n),
          s === l)
        )
          break;
        l = s;
      }
      l !== null && r.stopPropagation();
    } else Qi(e, t, r, null, n);
  }
}
var oo = null;
function Va(e, t, n, r) {
  if (((oo = null), (e = Xu(r)), (e = Fn(e)), e !== null))
    if (((t = sr(e)), t === null)) e = null;
    else if (((n = t.tag), n === 13)) {
      if (((e = tp(t)), e !== null)) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  return (oo = e), null;
}
function pp(e) {
  switch (e) {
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
      return 1;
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
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (r0()) {
        case Yu:
          return 1;
        case sp:
          return 4;
        case ro:
        case l0:
          return 16;
        case op:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var dn = null,
  tc = null,
  Ms = null;
function mp() {
  if (Ms) return Ms;
  var e,
    t = tc,
    n = t.length,
    r,
    l = "value" in dn ? dn.value : dn.textContent,
    s = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++);
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === l[s - r]; r++);
  return (Ms = l.slice(e, 1 < r ? 1 - r : void 0));
}
function Ds(e) {
  var t = e.keyCode;
  return (
    "charCode" in e
      ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
      : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function xs() {
  return !0;
}
function Rd() {
  return !1;
}
function lt(e) {
  function t(n, r, l, s, i) {
    (this._reactName = n),
      (this._targetInst = l),
      (this.type = r),
      (this.nativeEvent = s),
      (this.target = i),
      (this.currentTarget = null);
    for (var a in e)
      e.hasOwnProperty(a) && ((n = e[a]), (this[a] = n ? n(s) : s[a]));
    return (
      (this.isDefaultPrevented = (
        s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1
      )
        ? xs
        : Rd),
      (this.isPropagationStopped = Rd),
      this
    );
  }
  return (
    fe(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue != "unknown" && (n.returnValue = !1),
          (this.isDefaultPrevented = xs));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
          (this.isPropagationStopped = xs));
      },
      persist: function () {},
      isPersistent: xs,
    }),
    t
  );
}
var Br = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  nc = lt(Br),
  Xl = fe({}, Br, { view: 0, detail: 0 }),
  y0 = lt(Xl),
  Bi,
  Ui,
  Jr,
  Vo = fe({}, Xl, {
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
    getModifierState: rc,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return "movementX" in e
        ? e.movementX
        : (e !== Jr &&
            (Jr && e.type === "mousemove"
              ? ((Bi = e.screenX - Jr.screenX), (Ui = e.screenY - Jr.screenY))
              : (Ui = Bi = 0),
            (Jr = e)),
          Bi);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : Ui;
    },
  }),
  Td = lt(Vo),
  v0 = fe({}, Vo, { dataTransfer: 0 }),
  x0 = lt(v0),
  S0 = fe({}, Xl, { relatedTarget: 0 }),
  $i = lt(S0),
  E0 = fe({}, Br, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  j0 = lt(E0),
  C0 = fe({}, Br, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    },
  }),
  w0 = lt(C0),
  b0 = fe({}, Br, { data: 0 }),
  Pd = lt(b0),
  k0 = {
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
    MozPrintableKey: "Unidentified",
  },
  _0 = {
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
    224: "Meta",
  },
  N0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function R0(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = N0[e]) ? !!t[e] : !1;
}
function rc() {
  return R0;
}
var T0 = fe({}, Xl, {
    key: function (e) {
      if (e.key) {
        var t = k0[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = Ds(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
        ? _0[e.keyCode] || "Unidentified"
        : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: rc,
    charCode: function (e) {
      return e.type === "keypress" ? Ds(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? Ds(e)
        : e.type === "keydown" || e.type === "keyup"
        ? e.keyCode
        : 0;
    },
  }),
  P0 = lt(T0),
  A0 = fe({}, Vo, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  Ad = lt(A0),
  O0 = fe({}, Xl, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: rc,
  }),
  I0 = lt(O0),
  L0 = fe({}, Br, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  M0 = lt(L0),
  D0 = fe({}, Vo, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return "deltaY" in e
        ? e.deltaY
        : "wheelDeltaY" in e
        ? -e.wheelDeltaY
        : "wheelDelta" in e
        ? -e.wheelDelta
        : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  z0 = lt(D0),
  F0 = [9, 13, 27, 32],
  lc = qt && "CompositionEvent" in window,
  hl = null;
qt && "documentMode" in document && (hl = document.documentMode);
var B0 = qt && "TextEvent" in window && !hl,
  gp = qt && (!lc || (hl && 8 < hl && 11 >= hl)),
  Od = " ",
  Id = !1;
function yp(e, t) {
  switch (e) {
    case "keyup":
      return F0.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function vp(e) {
  return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
}
var hr = !1;
function U0(e, t) {
  switch (e) {
    case "compositionend":
      return vp(t);
    case "keypress":
      return t.which !== 32 ? null : ((Id = !0), Od);
    case "textInput":
      return (e = t.data), e === Od && Id ? null : e;
    default:
      return null;
  }
}
function $0(e, t) {
  if (hr)
    return e === "compositionend" || (!lc && yp(e, t))
      ? ((e = mp()), (Ms = tc = dn = null), (hr = !1), e)
      : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return gp && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var V0 = {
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
  week: !0,
};
function Ld(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!V0[e.type] : t === "textarea";
}
function xp(e, t, n, r) {
  Xh(r),
    (t = io(t, "onChange")),
    0 < t.length &&
      ((n = new nc("onChange", "change", null, n, r)),
      e.push({ event: n, listeners: t }));
}
var pl = null,
  Rl = null;
function W0(e) {
  Tp(e, 0);
}
function Wo(e) {
  var t = gr(e);
  if (Vh(t)) return e;
}
function H0(e, t) {
  if (e === "change") return t;
}
var Sp = !1;
if (qt) {
  var Vi;
  if (qt) {
    var Wi = "oninput" in document;
    if (!Wi) {
      var Md = document.createElement("div");
      Md.setAttribute("oninput", "return;"),
        (Wi = typeof Md.oninput == "function");
    }
    Vi = Wi;
  } else Vi = !1;
  Sp = Vi && (!document.documentMode || 9 < document.documentMode);
}
function Dd() {
  pl && (pl.detachEvent("onpropertychange", Ep), (Rl = pl = null));
}
function Ep(e) {
  if (e.propertyName === "value" && Wo(Rl)) {
    var t = [];
    xp(t, Rl, e, Xu(e)), ep(W0, t);
  }
}
function q0(e, t, n) {
  e === "focusin"
    ? (Dd(), (pl = t), (Rl = n), pl.attachEvent("onpropertychange", Ep))
    : e === "focusout" && Dd();
}
function K0(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return Wo(Rl);
}
function G0(e, t) {
  if (e === "click") return Wo(t);
}
function Q0(e, t) {
  if (e === "input" || e === "change") return Wo(t);
}
function X0(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var bt = typeof Object.is == "function" ? Object.is : X0;
function Tl(e, t) {
  if (bt(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!ba.call(t, l) || !bt(e[l], t[l])) return !1;
  }
  return !0;
}
function zd(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Fd(e, t) {
  var n = zd(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (((r = e + n.textContent.length), e <= t && r >= t))
        return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = zd(n);
  }
}
function jp(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
      ? !1
      : t && t.nodeType === 3
      ? jp(e, t.parentNode)
      : "contains" in e
      ? e.contains(t)
      : e.compareDocumentPosition
      ? !!(e.compareDocumentPosition(t) & 16)
      : !1
    : !1;
}
function Cp() {
  for (var e = window, t = eo(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = eo(e.document);
  }
  return t;
}
function sc(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === "input" &&
      (e.type === "text" ||
        e.type === "search" ||
        e.type === "tel" ||
        e.type === "url" ||
        e.type === "password")) ||
      t === "textarea" ||
      e.contentEditable === "true")
  );
}
function Y0(e) {
  var t = Cp(),
    n = e.focusedElem,
    r = e.selectionRange;
  if (
    t !== n &&
    n &&
    n.ownerDocument &&
    jp(n.ownerDocument.documentElement, n)
  ) {
    if (r !== null && sc(n)) {
      if (
        ((t = r.start),
        (e = r.end),
        e === void 0 && (e = t),
        "selectionStart" in n)
      )
        (n.selectionStart = t), (n.selectionEnd = Math.min(e, n.value.length));
      else if (
        ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
        e.getSelection)
      ) {
        e = e.getSelection();
        var l = n.textContent.length,
          s = Math.min(r.start, l);
        (r = r.end === void 0 ? s : Math.min(r.end, l)),
          !e.extend && s > r && ((l = r), (r = s), (s = l)),
          (l = Fd(n, s));
        var i = Fd(n, r);
        l &&
          i &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== l.node ||
            e.anchorOffset !== l.offset ||
            e.focusNode !== i.node ||
            e.focusOffset !== i.offset) &&
          ((t = t.createRange()),
          t.setStart(l.node, l.offset),
          e.removeAllRanges(),
          s > r
            ? (e.addRange(t), e.extend(i.node, i.offset))
            : (t.setEnd(i.node, i.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; (e = e.parentNode); )
      e.nodeType === 1 &&
        t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      (e = t[n]),
        (e.element.scrollLeft = e.left),
        (e.element.scrollTop = e.top);
  }
}
var J0 = qt && "documentMode" in document && 11 >= document.documentMode,
  pr = null,
  Wa = null,
  ml = null,
  Ha = !1;
function Bd(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Ha ||
    pr == null ||
    pr !== eo(r) ||
    ((r = pr),
    "selectionStart" in r && sc(r)
      ? (r = { start: r.selectionStart, end: r.selectionEnd })
      : ((r = (
          (r.ownerDocument && r.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (r = {
          anchorNode: r.anchorNode,
          anchorOffset: r.anchorOffset,
          focusNode: r.focusNode,
          focusOffset: r.focusOffset,
        })),
    (ml && Tl(ml, r)) ||
      ((ml = r),
      (r = io(Wa, "onSelect")),
      0 < r.length &&
        ((t = new nc("onSelect", "select", null, t, n)),
        e.push({ event: t, listeners: r }),
        (t.target = pr))));
}
function Ss(e, t) {
  var n = {};
  return (
    (n[e.toLowerCase()] = t.toLowerCase()),
    (n["Webkit" + e] = "webkit" + t),
    (n["Moz" + e] = "moz" + t),
    n
  );
}
var mr = {
    animationend: Ss("Animation", "AnimationEnd"),
    animationiteration: Ss("Animation", "AnimationIteration"),
    animationstart: Ss("Animation", "AnimationStart"),
    transitionend: Ss("Transition", "TransitionEnd"),
  },
  Hi = {},
  wp = {};
qt &&
  ((wp = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete mr.animationend.animation,
    delete mr.animationiteration.animation,
    delete mr.animationstart.animation),
  "TransitionEvent" in window || delete mr.transitionend.transition);
function Ho(e) {
  if (Hi[e]) return Hi[e];
  if (!mr[e]) return e;
  var t = mr[e],
    n;
  for (n in t) if (t.hasOwnProperty(n) && n in wp) return (Hi[e] = t[n]);
  return e;
}
var bp = Ho("animationend"),
  kp = Ho("animationiteration"),
  _p = Ho("animationstart"),
  Np = Ho("transitionend"),
  Rp = new Map(),
  Ud =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
function Nn(e, t) {
  Rp.set(e, t), lr(t, [e]);
}
for (var qi = 0; qi < Ud.length; qi++) {
  var Ki = Ud[qi],
    Z0 = Ki.toLowerCase(),
    ex = Ki[0].toUpperCase() + Ki.slice(1);
  Nn(Z0, "on" + ex);
}
Nn(bp, "onAnimationEnd");
Nn(kp, "onAnimationIteration");
Nn(_p, "onAnimationStart");
Nn("dblclick", "onDoubleClick");
Nn("focusin", "onFocus");
Nn("focusout", "onBlur");
Nn(Np, "onTransitionEnd");
Tr("onMouseEnter", ["mouseout", "mouseover"]);
Tr("onMouseLeave", ["mouseout", "mouseover"]);
Tr("onPointerEnter", ["pointerout", "pointerover"]);
Tr("onPointerLeave", ["pointerout", "pointerover"]);
lr(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(" ")
);
lr(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " "
  )
);
lr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
lr(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" ")
);
lr(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" ")
);
lr(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
);
var al =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ),
  tx = new Set("cancel close invalid load scroll toggle".split(" ").concat(al));
function $d(e, t, n) {
  var r = e.type || "unknown-event";
  (e.currentTarget = n), Zv(r, t, void 0, e), (e.currentTarget = null);
}
function Tp(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      l = r.event;
    r = r.listeners;
    e: {
      var s = void 0;
      if (t)
        for (var i = r.length - 1; 0 <= i; i--) {
          var a = r[i],
            u = a.instance,
            d = a.currentTarget;
          if (((a = a.listener), u !== s && l.isPropagationStopped())) break e;
          $d(l, a, d), (s = u);
        }
      else
        for (i = 0; i < r.length; i++) {
          if (
            ((a = r[i]),
            (u = a.instance),
            (d = a.currentTarget),
            (a = a.listener),
            u !== s && l.isPropagationStopped())
          )
            break e;
          $d(l, a, d), (s = u);
        }
    }
  }
  if (no) throw ((e = Ba), (no = !1), (Ba = null), e);
}
function le(e, t) {
  var n = t[Xa];
  n === void 0 && (n = t[Xa] = new Set());
  var r = e + "__bubble";
  n.has(r) || (Pp(t, e, 2, !1), n.add(r));
}
function Gi(e, t, n) {
  var r = 0;
  t && (r |= 4), Pp(n, e, r, t);
}
var Es = "_reactListening" + Math.random().toString(36).slice(2);
function Pl(e) {
  if (!e[Es]) {
    (e[Es] = !0),
      zh.forEach(function (n) {
        n !== "selectionchange" && (tx.has(n) || Gi(n, !1, e), Gi(n, !0, e));
      });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Es] || ((t[Es] = !0), Gi("selectionchange", !1, t));
  }
}
function Pp(e, t, n, r) {
  switch (pp(t)) {
    case 1:
      var l = m0;
      break;
    case 4:
      l = g0;
      break;
    default:
      l = ec;
  }
  (n = l.bind(null, t, n, e)),
    (l = void 0),
    !Fa ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (l = !0),
    r
      ? l !== void 0
        ? e.addEventListener(t, n, { capture: !0, passive: l })
        : e.addEventListener(t, n, !0)
      : l !== void 0
      ? e.addEventListener(t, n, { passive: l })
      : e.addEventListener(t, n, !1);
}
function Qi(e, t, n, r, l) {
  var s = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e: for (;;) {
      if (r === null) return;
      var i = r.tag;
      if (i === 3 || i === 4) {
        var a = r.stateNode.containerInfo;
        if (a === l || (a.nodeType === 8 && a.parentNode === l)) break;
        if (i === 4)
          for (i = r.return; i !== null; ) {
            var u = i.tag;
            if (
              (u === 3 || u === 4) &&
              ((u = i.stateNode.containerInfo),
              u === l || (u.nodeType === 8 && u.parentNode === l))
            )
              return;
            i = i.return;
          }
        for (; a !== null; ) {
          if (((i = Fn(a)), i === null)) return;
          if (((u = i.tag), u === 5 || u === 6)) {
            r = s = i;
            continue e;
          }
          a = a.parentNode;
        }
      }
      r = r.return;
    }
  ep(function () {
    var d = s,
      c = Xu(n),
      f = [];
    e: {
      var m = Rp.get(e);
      if (m !== void 0) {
        var y = nc,
          v = e;
        switch (e) {
          case "keypress":
            if (Ds(n) === 0) break e;
          case "keydown":
          case "keyup":
            y = P0;
            break;
          case "focusin":
            (v = "focus"), (y = $i);
            break;
          case "focusout":
            (v = "blur"), (y = $i);
            break;
          case "beforeblur":
          case "afterblur":
            y = $i;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            y = Td;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            y = x0;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            y = I0;
            break;
          case bp:
          case kp:
          case _p:
            y = j0;
            break;
          case Np:
            y = M0;
            break;
          case "scroll":
            y = y0;
            break;
          case "wheel":
            y = z0;
            break;
          case "copy":
          case "cut":
          case "paste":
            y = w0;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            y = Ad;
        }
        var j = (t & 4) !== 0,
          C = !j && e === "scroll",
          p = j ? (m !== null ? m + "Capture" : null) : m;
        j = [];
        for (var h = d, g; h !== null; ) {
          g = h;
          var x = g.stateNode;
          if (
            (g.tag === 5 &&
              x !== null &&
              ((g = x),
              p !== null && ((x = bl(h, p)), x != null && j.push(Al(h, x, g)))),
            C)
          )
            break;
          h = h.return;
        }
        0 < j.length &&
          ((m = new y(m, v, null, n, c)), f.push({ event: m, listeners: j }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((m = e === "mouseover" || e === "pointerover"),
          (y = e === "mouseout" || e === "pointerout"),
          m &&
            n !== Da &&
            (v = n.relatedTarget || n.fromElement) &&
            (Fn(v) || v[Kt]))
        )
          break e;
        if (
          (y || m) &&
          ((m =
            c.window === c
              ? c
              : (m = c.ownerDocument)
              ? m.defaultView || m.parentWindow
              : window),
          y
            ? ((v = n.relatedTarget || n.toElement),
              (y = d),
              (v = v ? Fn(v) : null),
              v !== null &&
                ((C = sr(v)), v !== C || (v.tag !== 5 && v.tag !== 6)) &&
                (v = null))
            : ((y = null), (v = d)),
          y !== v)
        ) {
          if (
            ((j = Td),
            (x = "onMouseLeave"),
            (p = "onMouseEnter"),
            (h = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((j = Ad),
              (x = "onPointerLeave"),
              (p = "onPointerEnter"),
              (h = "pointer")),
            (C = y == null ? m : gr(y)),
            (g = v == null ? m : gr(v)),
            (m = new j(x, h + "leave", y, n, c)),
            (m.target = C),
            (m.relatedTarget = g),
            (x = null),
            Fn(c) === d &&
              ((j = new j(p, h + "enter", v, n, c)),
              (j.target = g),
              (j.relatedTarget = C),
              (x = j)),
            (C = x),
            y && v)
          )
            t: {
              for (j = y, p = v, h = 0, g = j; g; g = ir(g)) h++;
              for (g = 0, x = p; x; x = ir(x)) g++;
              for (; 0 < h - g; ) (j = ir(j)), h--;
              for (; 0 < g - h; ) (p = ir(p)), g--;
              for (; h--; ) {
                if (j === p || (p !== null && j === p.alternate)) break t;
                (j = ir(j)), (p = ir(p));
              }
              j = null;
            }
          else j = null;
          y !== null && Vd(f, m, y, j, !1),
            v !== null && C !== null && Vd(f, C, v, j, !0);
        }
      }
      e: {
        if (
          ((m = d ? gr(d) : window),
          (y = m.nodeName && m.nodeName.toLowerCase()),
          y === "select" || (y === "input" && m.type === "file"))
        )
          var b = H0;
        else if (Ld(m))
          if (Sp) b = Q0;
          else {
            b = K0;
            var w = q0;
          }
        else
          (y = m.nodeName) &&
            y.toLowerCase() === "input" &&
            (m.type === "checkbox" || m.type === "radio") &&
            (b = G0);
        if (b && (b = b(e, d))) {
          xp(f, b, n, c);
          break e;
        }
        w && w(e, m, d),
          e === "focusout" &&
            (w = m._wrapperState) &&
            w.controlled &&
            m.type === "number" &&
            Aa(m, "number", m.value);
      }
      switch (((w = d ? gr(d) : window), e)) {
        case "focusin":
          (Ld(w) || w.contentEditable === "true") &&
            ((pr = w), (Wa = d), (ml = null));
          break;
        case "focusout":
          ml = Wa = pr = null;
          break;
        case "mousedown":
          Ha = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          (Ha = !1), Bd(f, n, c);
          break;
        case "selectionchange":
          if (J0) break;
        case "keydown":
        case "keyup":
          Bd(f, n, c);
      }
      var k;
      if (lc)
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
        hr
          ? yp(e, n) && (T = "onCompositionEnd")
          : e === "keydown" && n.keyCode === 229 && (T = "onCompositionStart");
      T &&
        (gp &&
          n.locale !== "ko" &&
          (hr || T !== "onCompositionStart"
            ? T === "onCompositionEnd" && hr && (k = mp())
            : ((dn = c),
              (tc = "value" in dn ? dn.value : dn.textContent),
              (hr = !0))),
        (w = io(d, T)),
        0 < w.length &&
          ((T = new Pd(T, e, null, n, c)),
          f.push({ event: T, listeners: w }),
          k ? (T.data = k) : ((k = vp(n)), k !== null && (T.data = k)))),
        (k = B0 ? U0(e, n) : $0(e, n)) &&
          ((d = io(d, "onBeforeInput")),
          0 < d.length &&
            ((c = new Pd("onBeforeInput", "beforeinput", null, n, c)),
            f.push({ event: c, listeners: d }),
            (c.data = k)));
    }
    Tp(f, t);
  });
}
function Al(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function io(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e,
      s = l.stateNode;
    l.tag === 5 &&
      s !== null &&
      ((l = s),
      (s = bl(e, n)),
      s != null && r.unshift(Al(e, s, l)),
      (s = bl(e, t)),
      s != null && r.push(Al(e, s, l))),
      (e = e.return);
  }
  return r;
}
function ir(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Vd(e, t, n, r, l) {
  for (var s = t._reactName, i = []; n !== null && n !== r; ) {
    var a = n,
      u = a.alternate,
      d = a.stateNode;
    if (u !== null && u === r) break;
    a.tag === 5 &&
      d !== null &&
      ((a = d),
      l
        ? ((u = bl(n, s)), u != null && i.unshift(Al(n, u, a)))
        : l || ((u = bl(n, s)), u != null && i.push(Al(n, u, a)))),
      (n = n.return);
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var nx = /\r\n?/g,
  rx = /\u0000|\uFFFD/g;
function Wd(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      nx,
      `
`
    )
    .replace(rx, "");
}
function js(e, t, n) {
  if (((t = Wd(t)), Wd(e) !== t && n)) throw Error(A(425));
}
function ao() {}
var qa = null,
  Ka = null;
function Ga(e, t) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof t.children == "string" ||
    typeof t.children == "number" ||
    (typeof t.dangerouslySetInnerHTML == "object" &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var Qa = typeof setTimeout == "function" ? setTimeout : void 0,
  lx = typeof clearTimeout == "function" ? clearTimeout : void 0,
  Hd = typeof Promise == "function" ? Promise : void 0,
  sx =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof Hd < "u"
      ? function (e) {
          return Hd.resolve(null).then(e).catch(ox);
        }
      : Qa;
function ox(e) {
  setTimeout(function () {
    throw e;
  });
}
function Xi(e, t) {
  var n = t,
    r = 0;
  do {
    var l = n.nextSibling;
    if ((e.removeChild(n), l && l.nodeType === 8))
      if (((n = l.data), n === "/$")) {
        if (r === 0) {
          e.removeChild(l), Nl(t);
          return;
        }
        r--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
    n = l;
  } while (n);
  Nl(t);
}
function yn(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function qd(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var Ur = Math.random().toString(36).slice(2),
  Rt = "__reactFiber$" + Ur,
  Ol = "__reactProps$" + Ur,
  Kt = "__reactContainer$" + Ur,
  Xa = "__reactEvents$" + Ur,
  ix = "__reactListeners$" + Ur,
  ax = "__reactHandles$" + Ur;
function Fn(e) {
  var t = e[Rt];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if ((t = n[Kt] || n[Rt])) {
      if (
        ((n = t.alternate),
        t.child !== null || (n !== null && n.child !== null))
      )
        for (e = qd(e); e !== null; ) {
          if ((n = e[Rt])) return n;
          e = qd(e);
        }
      return t;
    }
    (e = n), (n = e.parentNode);
  }
  return null;
}
function Yl(e) {
  return (
    (e = e[Rt] || e[Kt]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function gr(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(A(33));
}
function qo(e) {
  return e[Ol] || null;
}
var Ya = [],
  yr = -1;
function Rn(e) {
  return { current: e };
}
function se(e) {
  0 > yr || ((e.current = Ya[yr]), (Ya[yr] = null), yr--);
}
function re(e, t) {
  yr++, (Ya[yr] = e.current), (e.current = t);
}
var bn = {},
  Me = Rn(bn),
  Ke = Rn(!1),
  Gn = bn;
function Pr(e, t) {
  var n = e.type.contextTypes;
  if (!n) return bn;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var l = {},
    s;
  for (s in n) l[s] = t[s];
  return (
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = l)),
    l
  );
}
function Ge(e) {
  return (e = e.childContextTypes), e != null;
}
function uo() {
  se(Ke), se(Me);
}
function Kd(e, t, n) {
  if (Me.current !== bn) throw Error(A(168));
  re(Me, t), re(Ke, n);
}
function Ap(e, t, n) {
  var r = e.stateNode;
  if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
    return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(A(108, qv(e) || "Unknown", l));
  return fe({}, n, r);
}
function co(e) {
  return (
    (e =
      ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || bn),
    (Gn = Me.current),
    re(Me, e),
    re(Ke, Ke.current),
    !0
  );
}
function Gd(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(A(169));
  n
    ? ((e = Ap(e, t, Gn)),
      (r.__reactInternalMemoizedMergedChildContext = e),
      se(Ke),
      se(Me),
      re(Me, e))
    : se(Ke),
    re(Ke, n);
}
var Bt = null,
  Ko = !1,
  Yi = !1;
function Op(e) {
  Bt === null ? (Bt = [e]) : Bt.push(e);
}
function ux(e) {
  (Ko = !0), Op(e);
}
function Tn() {
  if (!Yi && Bt !== null) {
    Yi = !0;
    var e = 0,
      t = ne;
    try {
      var n = Bt;
      for (ne = 1; e < n.length; e++) {
        var r = n[e];
        do r = r(!0);
        while (r !== null);
      }
      (Bt = null), (Ko = !1);
    } catch (l) {
      throw (Bt !== null && (Bt = Bt.slice(e + 1)), lp(Yu, Tn), l);
    } finally {
      (ne = t), (Yi = !1);
    }
  }
  return null;
}
var vr = [],
  xr = 0,
  fo = null,
  ho = 0,
  ut = [],
  ct = 0,
  Qn = null,
  $t = 1,
  Vt = "";
function Mn(e, t) {
  (vr[xr++] = ho), (vr[xr++] = fo), (fo = e), (ho = t);
}
function Ip(e, t, n) {
  (ut[ct++] = $t), (ut[ct++] = Vt), (ut[ct++] = Qn), (Qn = e);
  var r = $t;
  e = Vt;
  var l = 32 - Ct(r) - 1;
  (r &= ~(1 << l)), (n += 1);
  var s = 32 - Ct(t) + l;
  if (30 < s) {
    var i = l - (l % 5);
    (s = (r & ((1 << i) - 1)).toString(32)),
      (r >>= i),
      (l -= i),
      ($t = (1 << (32 - Ct(t) + l)) | (n << l) | r),
      (Vt = s + e);
  } else ($t = (1 << s) | (n << l) | r), (Vt = e);
}
function oc(e) {
  e.return !== null && (Mn(e, 1), Ip(e, 1, 0));
}
function ic(e) {
  for (; e === fo; )
    (fo = vr[--xr]), (vr[xr] = null), (ho = vr[--xr]), (vr[xr] = null);
  for (; e === Qn; )
    (Qn = ut[--ct]),
      (ut[ct] = null),
      (Vt = ut[--ct]),
      (ut[ct] = null),
      ($t = ut[--ct]),
      (ut[ct] = null);
}
var tt = null,
  Ze = null,
  ie = !1,
  Et = null;
function Lp(e, t) {
  var n = dt(5, null, null, 0);
  (n.elementType = "DELETED"),
    (n.stateNode = t),
    (n.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n);
}
function Qd(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return (
        (t =
          t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
            ? null
            : t),
        t !== null
          ? ((e.stateNode = t), (tt = e), (Ze = yn(t.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
        t !== null ? ((e.stateNode = t), (tt = e), (Ze = null), !0) : !1
      );
    case 13:
      return (
        (t = t.nodeType !== 8 ? null : t),
        t !== null
          ? ((n = Qn !== null ? { id: $t, overflow: Vt } : null),
            (e.memoizedState = {
              dehydrated: t,
              treeContext: n,
              retryLane: 1073741824,
            }),
            (n = dt(18, null, null, 0)),
            (n.stateNode = t),
            (n.return = e),
            (e.child = n),
            (tt = e),
            (Ze = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function Ja(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Za(e) {
  if (ie) {
    var t = Ze;
    if (t) {
      var n = t;
      if (!Qd(e, t)) {
        if (Ja(e)) throw Error(A(418));
        t = yn(n.nextSibling);
        var r = tt;
        t && Qd(e, t)
          ? Lp(r, n)
          : ((e.flags = (e.flags & -4097) | 2), (ie = !1), (tt = e));
      }
    } else {
      if (Ja(e)) throw Error(A(418));
      (e.flags = (e.flags & -4097) | 2), (ie = !1), (tt = e);
    }
  }
}
function Xd(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
    e = e.return;
  tt = e;
}
function Cs(e) {
  if (e !== tt) return !1;
  if (!ie) return Xd(e), (ie = !0), !1;
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type),
      (t = t !== "head" && t !== "body" && !Ga(e.type, e.memoizedProps))),
    t && (t = Ze))
  ) {
    if (Ja(e)) throw (Mp(), Error(A(418)));
    for (; t; ) Lp(e, t), (t = yn(t.nextSibling));
  }
  if ((Xd(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(A(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Ze = yn(e.nextSibling);
              break e;
            }
            t--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
        }
        e = e.nextSibling;
      }
      Ze = null;
    }
  } else Ze = tt ? yn(e.stateNode.nextSibling) : null;
  return !0;
}
function Mp() {
  for (var e = Ze; e; ) e = yn(e.nextSibling);
}
function Ar() {
  (Ze = tt = null), (ie = !1);
}
function ac(e) {
  Et === null ? (Et = [e]) : Et.push(e);
}
var cx = Jt.ReactCurrentBatchConfig;
function Zr(e, t, n) {
  if (
    ((e = n.ref), e !== null && typeof e != "function" && typeof e != "object")
  ) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(A(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(A(147, e));
      var l = r,
        s = "" + e;
      return t !== null &&
        t.ref !== null &&
        typeof t.ref == "function" &&
        t.ref._stringRef === s
        ? t.ref
        : ((t = function (i) {
            var a = l.refs;
            i === null ? delete a[s] : (a[s] = i);
          }),
          (t._stringRef = s),
          t);
    }
    if (typeof e != "string") throw Error(A(284));
    if (!n._owner) throw Error(A(290, e));
  }
  return e;
}
function ws(e, t) {
  throw (
    ((e = Object.prototype.toString.call(t)),
    Error(
      A(
        31,
        e === "[object Object]"
          ? "object with keys {" + Object.keys(t).join(", ") + "}"
          : e
      )
    ))
  );
}
function Yd(e) {
  var t = e._init;
  return t(e._payload);
}
function Dp(e) {
  function t(p, h) {
    if (e) {
      var g = p.deletions;
      g === null ? ((p.deletions = [h]), (p.flags |= 16)) : g.push(h);
    }
  }
  function n(p, h) {
    if (!e) return null;
    for (; h !== null; ) t(p, h), (h = h.sibling);
    return null;
  }
  function r(p, h) {
    for (p = new Map(); h !== null; )
      h.key !== null ? p.set(h.key, h) : p.set(h.index, h), (h = h.sibling);
    return p;
  }
  function l(p, h) {
    return (p = En(p, h)), (p.index = 0), (p.sibling = null), p;
  }
  function s(p, h, g) {
    return (
      (p.index = g),
      e
        ? ((g = p.alternate),
          g !== null
            ? ((g = g.index), g < h ? ((p.flags |= 2), h) : g)
            : ((p.flags |= 2), h))
        : ((p.flags |= 1048576), h)
    );
  }
  function i(p) {
    return e && p.alternate === null && (p.flags |= 2), p;
  }
  function a(p, h, g, x) {
    return h === null || h.tag !== 6
      ? ((h = la(g, p.mode, x)), (h.return = p), h)
      : ((h = l(h, g)), (h.return = p), h);
  }
  function u(p, h, g, x) {
    var b = g.type;
    return b === fr
      ? c(p, h, g.props.children, x, g.key)
      : h !== null &&
        (h.elementType === b ||
          (typeof b == "object" &&
            b !== null &&
            b.$$typeof === on &&
            Yd(b) === h.type))
      ? ((x = l(h, g.props)), (x.ref = Zr(p, h, g)), (x.return = p), x)
      : ((x = Ws(g.type, g.key, g.props, null, p.mode, x)),
        (x.ref = Zr(p, h, g)),
        (x.return = p),
        x);
  }
  function d(p, h, g, x) {
    return h === null ||
      h.tag !== 4 ||
      h.stateNode.containerInfo !== g.containerInfo ||
      h.stateNode.implementation !== g.implementation
      ? ((h = sa(g, p.mode, x)), (h.return = p), h)
      : ((h = l(h, g.children || [])), (h.return = p), h);
  }
  function c(p, h, g, x, b) {
    return h === null || h.tag !== 7
      ? ((h = Wn(g, p.mode, x, b)), (h.return = p), h)
      : ((h = l(h, g)), (h.return = p), h);
  }
  function f(p, h, g) {
    if ((typeof h == "string" && h !== "") || typeof h == "number")
      return (h = la("" + h, p.mode, g)), (h.return = p), h;
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case hs:
          return (
            (g = Ws(h.type, h.key, h.props, null, p.mode, g)),
            (g.ref = Zr(p, null, h)),
            (g.return = p),
            g
          );
        case dr:
          return (h = sa(h, p.mode, g)), (h.return = p), h;
        case on:
          var x = h._init;
          return f(p, x(h._payload), g);
      }
      if (ol(h) || Gr(h))
        return (h = Wn(h, p.mode, g, null)), (h.return = p), h;
      ws(p, h);
    }
    return null;
  }
  function m(p, h, g, x) {
    var b = h !== null ? h.key : null;
    if ((typeof g == "string" && g !== "") || typeof g == "number")
      return b !== null ? null : a(p, h, "" + g, x);
    if (typeof g == "object" && g !== null) {
      switch (g.$$typeof) {
        case hs:
          return g.key === b ? u(p, h, g, x) : null;
        case dr:
          return g.key === b ? d(p, h, g, x) : null;
        case on:
          return (b = g._init), m(p, h, b(g._payload), x);
      }
      if (ol(g) || Gr(g)) return b !== null ? null : c(p, h, g, x, null);
      ws(p, g);
    }
    return null;
  }
  function y(p, h, g, x, b) {
    if ((typeof x == "string" && x !== "") || typeof x == "number")
      return (p = p.get(g) || null), a(h, p, "" + x, b);
    if (typeof x == "object" && x !== null) {
      switch (x.$$typeof) {
        case hs:
          return (p = p.get(x.key === null ? g : x.key) || null), u(h, p, x, b);
        case dr:
          return (p = p.get(x.key === null ? g : x.key) || null), d(h, p, x, b);
        case on:
          var w = x._init;
          return y(p, h, g, w(x._payload), b);
      }
      if (ol(x) || Gr(x)) return (p = p.get(g) || null), c(h, p, x, b, null);
      ws(h, x);
    }
    return null;
  }
  function v(p, h, g, x) {
    for (
      var b = null, w = null, k = h, T = (h = 0), N = null;
      k !== null && T < g.length;
      T++
    ) {
      k.index > T ? ((N = k), (k = null)) : (N = k.sibling);
      var O = m(p, k, g[T], x);
      if (O === null) {
        k === null && (k = N);
        break;
      }
      e && k && O.alternate === null && t(p, k),
        (h = s(O, h, T)),
        w === null ? (b = O) : (w.sibling = O),
        (w = O),
        (k = N);
    }
    if (T === g.length) return n(p, k), ie && Mn(p, T), b;
    if (k === null) {
      for (; T < g.length; T++)
        (k = f(p, g[T], x)),
          k !== null &&
            ((h = s(k, h, T)), w === null ? (b = k) : (w.sibling = k), (w = k));
      return ie && Mn(p, T), b;
    }
    for (k = r(p, k); T < g.length; T++)
      (N = y(k, p, T, g[T], x)),
        N !== null &&
          (e && N.alternate !== null && k.delete(N.key === null ? T : N.key),
          (h = s(N, h, T)),
          w === null ? (b = N) : (w.sibling = N),
          (w = N));
    return (
      e &&
        k.forEach(function (q) {
          return t(p, q);
        }),
      ie && Mn(p, T),
      b
    );
  }
  function j(p, h, g, x) {
    var b = Gr(g);
    if (typeof b != "function") throw Error(A(150));
    if (((g = b.call(g)), g == null)) throw Error(A(151));
    for (
      var w = (b = null), k = h, T = (h = 0), N = null, O = g.next();
      k !== null && !O.done;
      T++, O = g.next()
    ) {
      k.index > T ? ((N = k), (k = null)) : (N = k.sibling);
      var q = m(p, k, O.value, x);
      if (q === null) {
        k === null && (k = N);
        break;
      }
      e && k && q.alternate === null && t(p, k),
        (h = s(q, h, T)),
        w === null ? (b = q) : (w.sibling = q),
        (w = q),
        (k = N);
    }
    if (O.done) return n(p, k), ie && Mn(p, T), b;
    if (k === null) {
      for (; !O.done; T++, O = g.next())
        (O = f(p, O.value, x)),
          O !== null &&
            ((h = s(O, h, T)), w === null ? (b = O) : (w.sibling = O), (w = O));
      return ie && Mn(p, T), b;
    }
    for (k = r(p, k); !O.done; T++, O = g.next())
      (O = y(k, p, T, O.value, x)),
        O !== null &&
          (e && O.alternate !== null && k.delete(O.key === null ? T : O.key),
          (h = s(O, h, T)),
          w === null ? (b = O) : (w.sibling = O),
          (w = O));
    return (
      e &&
        k.forEach(function (_) {
          return t(p, _);
        }),
      ie && Mn(p, T),
      b
    );
  }
  function C(p, h, g, x) {
    if (
      (typeof g == "object" &&
        g !== null &&
        g.type === fr &&
        g.key === null &&
        (g = g.props.children),
      typeof g == "object" && g !== null)
    ) {
      switch (g.$$typeof) {
        case hs:
          e: {
            for (var b = g.key, w = h; w !== null; ) {
              if (w.key === b) {
                if (((b = g.type), b === fr)) {
                  if (w.tag === 7) {
                    n(p, w.sibling),
                      (h = l(w, g.props.children)),
                      (h.return = p),
                      (p = h);
                    break e;
                  }
                } else if (
                  w.elementType === b ||
                  (typeof b == "object" &&
                    b !== null &&
                    b.$$typeof === on &&
                    Yd(b) === w.type)
                ) {
                  n(p, w.sibling),
                    (h = l(w, g.props)),
                    (h.ref = Zr(p, w, g)),
                    (h.return = p),
                    (p = h);
                  break e;
                }
                n(p, w);
                break;
              } else t(p, w);
              w = w.sibling;
            }
            g.type === fr
              ? ((h = Wn(g.props.children, p.mode, x, g.key)),
                (h.return = p),
                (p = h))
              : ((x = Ws(g.type, g.key, g.props, null, p.mode, x)),
                (x.ref = Zr(p, h, g)),
                (x.return = p),
                (p = x));
          }
          return i(p);
        case dr:
          e: {
            for (w = g.key; h !== null; ) {
              if (h.key === w)
                if (
                  h.tag === 4 &&
                  h.stateNode.containerInfo === g.containerInfo &&
                  h.stateNode.implementation === g.implementation
                ) {
                  n(p, h.sibling),
                    (h = l(h, g.children || [])),
                    (h.return = p),
                    (p = h);
                  break e;
                } else {
                  n(p, h);
                  break;
                }
              else t(p, h);
              h = h.sibling;
            }
            (h = sa(g, p.mode, x)), (h.return = p), (p = h);
          }
          return i(p);
        case on:
          return (w = g._init), C(p, h, w(g._payload), x);
      }
      if (ol(g)) return v(p, h, g, x);
      if (Gr(g)) return j(p, h, g, x);
      ws(p, g);
    }
    return (typeof g == "string" && g !== "") || typeof g == "number"
      ? ((g = "" + g),
        h !== null && h.tag === 6
          ? (n(p, h.sibling), (h = l(h, g)), (h.return = p), (p = h))
          : (n(p, h), (h = la(g, p.mode, x)), (h.return = p), (p = h)),
        i(p))
      : n(p, h);
  }
  return C;
}
var Or = Dp(!0),
  zp = Dp(!1),
  po = Rn(null),
  mo = null,
  Sr = null,
  uc = null;
function cc() {
  uc = Sr = mo = null;
}
function dc(e) {
  var t = po.current;
  se(po), (e._currentValue = t);
}
function eu(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
        : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
      e === n)
    )
      break;
    e = e.return;
  }
}
function _r(e, t) {
  (mo = e),
    (uc = Sr = null),
    (e = e.dependencies),
    e !== null &&
      e.firstContext !== null &&
      (e.lanes & t && (qe = !0), (e.firstContext = null));
}
function ht(e) {
  var t = e._currentValue;
  if (uc !== e)
    if (((e = { context: e, memoizedValue: t, next: null }), Sr === null)) {
      if (mo === null) throw Error(A(308));
      (Sr = e), (mo.dependencies = { lanes: 0, firstContext: e });
    } else Sr = Sr.next = e;
  return t;
}
var Bn = null;
function fc(e) {
  Bn === null ? (Bn = [e]) : Bn.push(e);
}
function Fp(e, t, n, r) {
  var l = t.interleaved;
  return (
    l === null ? ((n.next = n), fc(t)) : ((n.next = l.next), (l.next = n)),
    (t.interleaved = n),
    Gt(e, r)
  );
}
function Gt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
    (e.childLanes |= t),
      (n = e.alternate),
      n !== null && (n.childLanes |= t),
      (n = e),
      (e = e.return);
  return n.tag === 3 ? n.stateNode : null;
}
var an = !1;
function hc(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function Bp(e, t) {
  (e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      });
}
function Ht(e, t) {
  return {
    eventTime: e,
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function vn(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (((r = r.shared), Z & 2)) {
    var l = r.pending;
    return (
      l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
      (r.pending = t),
      Gt(e, n)
    );
  }
  return (
    (l = r.interleaved),
    l === null ? ((t.next = t), fc(r)) : ((t.next = l.next), (l.next = t)),
    (r.interleaved = t),
    Gt(e, n)
  );
}
function zs(e, t, n) {
  if (
    ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
  ) {
    var r = t.lanes;
    (r &= e.pendingLanes), (n |= r), (t.lanes = n), Ju(e, n);
  }
}
function Jd(e, t) {
  var n = e.updateQueue,
    r = e.alternate;
  if (r !== null && ((r = r.updateQueue), n === r)) {
    var l = null,
      s = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var i = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        s === null ? (l = s = i) : (s = s.next = i), (n = n.next);
      } while (n !== null);
      s === null ? (l = s = t) : (s = s.next = t);
    } else l = s = t;
    (n = {
      baseState: r.baseState,
      firstBaseUpdate: l,
      lastBaseUpdate: s,
      shared: r.shared,
      effects: r.effects,
    }),
      (e.updateQueue = n);
    return;
  }
  (e = n.lastBaseUpdate),
    e === null ? (n.firstBaseUpdate = t) : (e.next = t),
    (n.lastBaseUpdate = t);
}
function go(e, t, n, r) {
  var l = e.updateQueue;
  an = !1;
  var s = l.firstBaseUpdate,
    i = l.lastBaseUpdate,
    a = l.shared.pending;
  if (a !== null) {
    l.shared.pending = null;
    var u = a,
      d = u.next;
    (u.next = null), i === null ? (s = d) : (i.next = d), (i = u);
    var c = e.alternate;
    c !== null &&
      ((c = c.updateQueue),
      (a = c.lastBaseUpdate),
      a !== i &&
        (a === null ? (c.firstBaseUpdate = d) : (a.next = d),
        (c.lastBaseUpdate = u)));
  }
  if (s !== null) {
    var f = l.baseState;
    (i = 0), (c = d = u = null), (a = s);
    do {
      var m = a.lane,
        y = a.eventTime;
      if ((r & m) === m) {
        c !== null &&
          (c = c.next =
            {
              eventTime: y,
              lane: 0,
              tag: a.tag,
              payload: a.payload,
              callback: a.callback,
              next: null,
            });
        e: {
          var v = e,
            j = a;
          switch (((m = t), (y = n), j.tag)) {
            case 1:
              if (((v = j.payload), typeof v == "function")) {
                f = v.call(y, f, m);
                break e;
              }
              f = v;
              break e;
            case 3:
              v.flags = (v.flags & -65537) | 128;
            case 0:
              if (
                ((v = j.payload),
                (m = typeof v == "function" ? v.call(y, f, m) : v),
                m == null)
              )
                break e;
              f = fe({}, f, m);
              break e;
            case 2:
              an = !0;
          }
        }
        a.callback !== null &&
          a.lane !== 0 &&
          ((e.flags |= 64),
          (m = l.effects),
          m === null ? (l.effects = [a]) : m.push(a));
      } else
        (y = {
          eventTime: y,
          lane: m,
          tag: a.tag,
          payload: a.payload,
          callback: a.callback,
          next: null,
        }),
          c === null ? ((d = c = y), (u = f)) : (c = c.next = y),
          (i |= m);
      if (((a = a.next), a === null)) {
        if (((a = l.shared.pending), a === null)) break;
        (m = a),
          (a = m.next),
          (m.next = null),
          (l.lastBaseUpdate = m),
          (l.shared.pending = null);
      }
    } while (!0);
    if (
      (c === null && (u = f),
      (l.baseState = u),
      (l.firstBaseUpdate = d),
      (l.lastBaseUpdate = c),
      (t = l.shared.interleaved),
      t !== null)
    ) {
      l = t;
      do (i |= l.lane), (l = l.next);
      while (l !== t);
    } else s === null && (l.shared.lanes = 0);
    (Yn |= i), (e.lanes = i), (e.memoizedState = f);
  }
}
function Zd(e, t, n) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var r = e[t],
        l = r.callback;
      if (l !== null) {
        if (((r.callback = null), (r = n), typeof l != "function"))
          throw Error(A(191, l));
        l.call(r);
      }
    }
}
var Jl = {},
  At = Rn(Jl),
  Il = Rn(Jl),
  Ll = Rn(Jl);
function Un(e) {
  if (e === Jl) throw Error(A(174));
  return e;
}
function pc(e, t) {
  switch ((re(Ll, t), re(Il, e), re(At, Jl), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Ia(null, "");
      break;
    default:
      (e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = Ia(t, e));
  }
  se(At), re(At, t);
}
function Ir() {
  se(At), se(Il), se(Ll);
}
function Up(e) {
  Un(Ll.current);
  var t = Un(At.current),
    n = Ia(t, e.type);
  t !== n && (re(Il, e), re(At, n));
}
function mc(e) {
  Il.current === e && (se(At), se(Il));
}
var ue = Rn(0);
function yo(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (
        n !== null &&
        ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
      )
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      (t.child.return = t), (t = t.child);
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    (t.sibling.return = t.return), (t = t.sibling);
  }
  return null;
}
var Ji = [];
function gc() {
  for (var e = 0; e < Ji.length; e++)
    Ji[e]._workInProgressVersionPrimary = null;
  Ji.length = 0;
}
var Fs = Jt.ReactCurrentDispatcher,
  Zi = Jt.ReactCurrentBatchConfig,
  Xn = 0,
  ce = null,
  ye = null,
  Se = null,
  vo = !1,
  gl = !1,
  Ml = 0,
  dx = 0;
function Te() {
  throw Error(A(321));
}
function yc(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!bt(e[n], t[n])) return !1;
  return !0;
}
function vc(e, t, n, r, l, s) {
  if (
    ((Xn = s),
    (ce = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    (Fs.current = e === null || e.memoizedState === null ? mx : gx),
    (e = n(r, l)),
    gl)
  ) {
    s = 0;
    do {
      if (((gl = !1), (Ml = 0), 25 <= s)) throw Error(A(301));
      (s += 1),
        (Se = ye = null),
        (t.updateQueue = null),
        (Fs.current = yx),
        (e = n(r, l));
    } while (gl);
  }
  if (
    ((Fs.current = xo),
    (t = ye !== null && ye.next !== null),
    (Xn = 0),
    (Se = ye = ce = null),
    (vo = !1),
    t)
  )
    throw Error(A(300));
  return e;
}
function xc() {
  var e = Ml !== 0;
  return (Ml = 0), e;
}
function Nt() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return Se === null ? (ce.memoizedState = Se = e) : (Se = Se.next = e), Se;
}
function pt() {
  if (ye === null) {
    var e = ce.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = ye.next;
  var t = Se === null ? ce.memoizedState : Se.next;
  if (t !== null) (Se = t), (ye = e);
  else {
    if (e === null) throw Error(A(310));
    (ye = e),
      (e = {
        memoizedState: ye.memoizedState,
        baseState: ye.baseState,
        baseQueue: ye.baseQueue,
        queue: ye.queue,
        next: null,
      }),
      Se === null ? (ce.memoizedState = Se = e) : (Se = Se.next = e);
  }
  return Se;
}
function Dl(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function ea(e) {
  var t = pt(),
    n = t.queue;
  if (n === null) throw Error(A(311));
  n.lastRenderedReducer = e;
  var r = ye,
    l = r.baseQueue,
    s = n.pending;
  if (s !== null) {
    if (l !== null) {
      var i = l.next;
      (l.next = s.next), (s.next = i);
    }
    (r.baseQueue = l = s), (n.pending = null);
  }
  if (l !== null) {
    (s = l.next), (r = r.baseState);
    var a = (i = null),
      u = null,
      d = s;
    do {
      var c = d.lane;
      if ((Xn & c) === c)
        u !== null &&
          (u = u.next =
            {
              lane: 0,
              action: d.action,
              hasEagerState: d.hasEagerState,
              eagerState: d.eagerState,
              next: null,
            }),
          (r = d.hasEagerState ? d.eagerState : e(r, d.action));
      else {
        var f = {
          lane: c,
          action: d.action,
          hasEagerState: d.hasEagerState,
          eagerState: d.eagerState,
          next: null,
        };
        u === null ? ((a = u = f), (i = r)) : (u = u.next = f),
          (ce.lanes |= c),
          (Yn |= c);
      }
      d = d.next;
    } while (d !== null && d !== s);
    u === null ? (i = r) : (u.next = a),
      bt(r, t.memoizedState) || (qe = !0),
      (t.memoizedState = r),
      (t.baseState = i),
      (t.baseQueue = u),
      (n.lastRenderedState = r);
  }
  if (((e = n.interleaved), e !== null)) {
    l = e;
    do (s = l.lane), (ce.lanes |= s), (Yn |= s), (l = l.next);
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function ta(e) {
  var t = pt(),
    n = t.queue;
  if (n === null) throw Error(A(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch,
    l = n.pending,
    s = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var i = (l = l.next);
    do (s = e(s, i.action)), (i = i.next);
    while (i !== l);
    bt(s, t.memoizedState) || (qe = !0),
      (t.memoizedState = s),
      t.baseQueue === null && (t.baseState = s),
      (n.lastRenderedState = s);
  }
  return [s, r];
}
function $p() {}
function Vp(e, t) {
  var n = ce,
    r = pt(),
    l = t(),
    s = !bt(r.memoizedState, l);
  if (
    (s && ((r.memoizedState = l), (qe = !0)),
    (r = r.queue),
    Sc(qp.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || s || (Se !== null && Se.memoizedState.tag & 1))
  ) {
    if (
      ((n.flags |= 2048),
      zl(9, Hp.bind(null, n, r, l, t), void 0, null),
      je === null)
    )
      throw Error(A(349));
    Xn & 30 || Wp(n, t, l);
  }
  return l;
}
function Wp(e, t, n) {
  (e.flags |= 16384),
    (e = { getSnapshot: t, value: n }),
    (t = ce.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (ce.updateQueue = t),
        (t.stores = [e]))
      : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e));
}
function Hp(e, t, n, r) {
  (t.value = n), (t.getSnapshot = r), Kp(t) && Gp(e);
}
function qp(e, t, n) {
  return n(function () {
    Kp(t) && Gp(e);
  });
}
function Kp(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !bt(e, n);
  } catch {
    return !0;
  }
}
function Gp(e) {
  var t = Gt(e, 1);
  t !== null && wt(t, e, 1, -1);
}
function ef(e) {
  var t = Nt();
  return (
    typeof e == "function" && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Dl,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = px.bind(null, ce, e)),
    [t.memoizedState, e]
  );
}
function zl(e, t, n, r) {
  return (
    (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
    (t = ce.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (ce.updateQueue = t),
        (t.lastEffect = e.next = e))
      : ((n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
    e
  );
}
function Qp() {
  return pt().memoizedState;
}
function Bs(e, t, n, r) {
  var l = Nt();
  (ce.flags |= e),
    (l.memoizedState = zl(1 | t, n, void 0, r === void 0 ? null : r));
}
function Go(e, t, n, r) {
  var l = pt();
  r = r === void 0 ? null : r;
  var s = void 0;
  if (ye !== null) {
    var i = ye.memoizedState;
    if (((s = i.destroy), r !== null && yc(r, i.deps))) {
      l.memoizedState = zl(t, n, s, r);
      return;
    }
  }
  (ce.flags |= e), (l.memoizedState = zl(1 | t, n, s, r));
}
function tf(e, t) {
  return Bs(8390656, 8, e, t);
}
function Sc(e, t) {
  return Go(2048, 8, e, t);
}
function Xp(e, t) {
  return Go(4, 2, e, t);
}
function Yp(e, t) {
  return Go(4, 4, e, t);
}
function Jp(e, t) {
  if (typeof t == "function")
    return (
      (e = e()),
      t(e),
      function () {
        t(null);
      }
    );
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function Zp(e, t, n) {
  return (
    (n = n != null ? n.concat([e]) : null), Go(4, 4, Jp.bind(null, t, e), n)
  );
}
function Ec() {}
function em(e, t) {
  var n = pt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && yc(t, r[1])
    ? r[0]
    : ((n.memoizedState = [e, t]), e);
}
function tm(e, t) {
  var n = pt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && yc(t, r[1])
    ? r[0]
    : ((e = e()), (n.memoizedState = [e, t]), e);
}
function nm(e, t, n) {
  return Xn & 21
    ? (bt(n, t) || ((n = ip()), (ce.lanes |= n), (Yn |= n), (e.baseState = !0)),
      t)
    : (e.baseState && ((e.baseState = !1), (qe = !0)), (e.memoizedState = n));
}
function fx(e, t) {
  var n = ne;
  (ne = n !== 0 && 4 > n ? n : 4), e(!0);
  var r = Zi.transition;
  Zi.transition = {};
  try {
    e(!1), t();
  } finally {
    (ne = n), (Zi.transition = r);
  }
}
function rm() {
  return pt().memoizedState;
}
function hx(e, t, n) {
  var r = Sn(e);
  if (
    ((n = {
      lane: r,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    lm(e))
  )
    sm(t, n);
  else if (((n = Fp(e, t, n, r)), n !== null)) {
    var l = $e();
    wt(n, e, r, l), om(n, t, r);
  }
}
function px(e, t, n) {
  var r = Sn(e),
    l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (lm(e)) sm(t, l);
  else {
    var s = e.alternate;
    if (
      e.lanes === 0 &&
      (s === null || s.lanes === 0) &&
      ((s = t.lastRenderedReducer), s !== null)
    )
      try {
        var i = t.lastRenderedState,
          a = s(i, n);
        if (((l.hasEagerState = !0), (l.eagerState = a), bt(a, i))) {
          var u = t.interleaved;
          u === null
            ? ((l.next = l), fc(t))
            : ((l.next = u.next), (u.next = l)),
            (t.interleaved = l);
          return;
        }
      } catch {
      } finally {
      }
    (n = Fp(e, t, l, r)),
      n !== null && ((l = $e()), wt(n, e, r, l), om(n, t, r));
  }
}
function lm(e) {
  var t = e.alternate;
  return e === ce || (t !== null && t === ce);
}
function sm(e, t) {
  gl = vo = !0;
  var n = e.pending;
  n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
    (e.pending = t);
}
function om(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    (r &= e.pendingLanes), (n |= r), (t.lanes = n), Ju(e, n);
  }
}
var xo = {
    readContext: ht,
    useCallback: Te,
    useContext: Te,
    useEffect: Te,
    useImperativeHandle: Te,
    useInsertionEffect: Te,
    useLayoutEffect: Te,
    useMemo: Te,
    useReducer: Te,
    useRef: Te,
    useState: Te,
    useDebugValue: Te,
    useDeferredValue: Te,
    useTransition: Te,
    useMutableSource: Te,
    useSyncExternalStore: Te,
    useId: Te,
    unstable_isNewReconciler: !1,
  },
  mx = {
    readContext: ht,
    useCallback: function (e, t) {
      return (Nt().memoizedState = [e, t === void 0 ? null : t]), e;
    },
    useContext: ht,
    useEffect: tf,
    useImperativeHandle: function (e, t, n) {
      return (
        (n = n != null ? n.concat([e]) : null),
        Bs(4194308, 4, Jp.bind(null, t, e), n)
      );
    },
    useLayoutEffect: function (e, t) {
      return Bs(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return Bs(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = Nt();
      return (
        (t = t === void 0 ? null : t), (e = e()), (n.memoizedState = [e, t]), e
      );
    },
    useReducer: function (e, t, n) {
      var r = Nt();
      return (
        (t = n !== void 0 ? n(t) : t),
        (r.memoizedState = r.baseState = t),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t,
        }),
        (r.queue = e),
        (e = e.dispatch = hx.bind(null, ce, e)),
        [r.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = Nt();
      return (e = { current: e }), (t.memoizedState = e);
    },
    useState: ef,
    useDebugValue: Ec,
    useDeferredValue: function (e) {
      return (Nt().memoizedState = e);
    },
    useTransition: function () {
      var e = ef(!1),
        t = e[0];
      return (e = fx.bind(null, e[1])), (Nt().memoizedState = e), [t, e];
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, n) {
      var r = ce,
        l = Nt();
      if (ie) {
        if (n === void 0) throw Error(A(407));
        n = n();
      } else {
        if (((n = t()), je === null)) throw Error(A(349));
        Xn & 30 || Wp(r, t, n);
      }
      l.memoizedState = n;
      var s = { value: n, getSnapshot: t };
      return (
        (l.queue = s),
        tf(qp.bind(null, r, s, e), [e]),
        (r.flags |= 2048),
        zl(9, Hp.bind(null, r, s, n, t), void 0, null),
        n
      );
    },
    useId: function () {
      var e = Nt(),
        t = je.identifierPrefix;
      if (ie) {
        var n = Vt,
          r = $t;
        (n = (r & ~(1 << (32 - Ct(r) - 1))).toString(32) + n),
          (t = ":" + t + "R" + n),
          (n = Ml++),
          0 < n && (t += "H" + n.toString(32)),
          (t += ":");
      } else (n = dx++), (t = ":" + t + "r" + n.toString(32) + ":");
      return (e.memoizedState = t);
    },
    unstable_isNewReconciler: !1,
  },
  gx = {
    readContext: ht,
    useCallback: em,
    useContext: ht,
    useEffect: Sc,
    useImperativeHandle: Zp,
    useInsertionEffect: Xp,
    useLayoutEffect: Yp,
    useMemo: tm,
    useReducer: ea,
    useRef: Qp,
    useState: function () {
      return ea(Dl);
    },
    useDebugValue: Ec,
    useDeferredValue: function (e) {
      var t = pt();
      return nm(t, ye.memoizedState, e);
    },
    useTransition: function () {
      var e = ea(Dl)[0],
        t = pt().memoizedState;
      return [e, t];
    },
    useMutableSource: $p,
    useSyncExternalStore: Vp,
    useId: rm,
    unstable_isNewReconciler: !1,
  },
  yx = {
    readContext: ht,
    useCallback: em,
    useContext: ht,
    useEffect: Sc,
    useImperativeHandle: Zp,
    useInsertionEffect: Xp,
    useLayoutEffect: Yp,
    useMemo: tm,
    useReducer: ta,
    useRef: Qp,
    useState: function () {
      return ta(Dl);
    },
    useDebugValue: Ec,
    useDeferredValue: function (e) {
      var t = pt();
      return ye === null ? (t.memoizedState = e) : nm(t, ye.memoizedState, e);
    },
    useTransition: function () {
      var e = ta(Dl)[0],
        t = pt().memoizedState;
      return [e, t];
    },
    useMutableSource: $p,
    useSyncExternalStore: Vp,
    useId: rm,
    unstable_isNewReconciler: !1,
  };
function xt(e, t) {
  if (e && e.defaultProps) {
    (t = fe({}, t)), (e = e.defaultProps);
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function tu(e, t, n, r) {
  (t = e.memoizedState),
    (n = n(r, t)),
    (n = n == null ? t : fe({}, t, n)),
    (e.memoizedState = n),
    e.lanes === 0 && (e.updateQueue.baseState = n);
}
var Qo = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? sr(e) === e : !1;
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternals;
    var r = $e(),
      l = Sn(e),
      s = Ht(r, l);
    (s.payload = t),
      n != null && (s.callback = n),
      (t = vn(e, s, l)),
      t !== null && (wt(t, e, l, r), zs(t, e, l));
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternals;
    var r = $e(),
      l = Sn(e),
      s = Ht(r, l);
    (s.tag = 1),
      (s.payload = t),
      n != null && (s.callback = n),
      (t = vn(e, s, l)),
      t !== null && (wt(t, e, l, r), zs(t, e, l));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var n = $e(),
      r = Sn(e),
      l = Ht(n, r);
    (l.tag = 2),
      t != null && (l.callback = t),
      (t = vn(e, l, r)),
      t !== null && (wt(t, e, r, n), zs(t, e, r));
  },
};
function nf(e, t, n, r, l, s, i) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(r, s, i)
      : t.prototype && t.prototype.isPureReactComponent
      ? !Tl(n, r) || !Tl(l, s)
      : !0
  );
}
function im(e, t, n) {
  var r = !1,
    l = bn,
    s = t.contextType;
  return (
    typeof s == "object" && s !== null
      ? (s = ht(s))
      : ((l = Ge(t) ? Gn : Me.current),
        (r = t.contextTypes),
        (s = (r = r != null) ? Pr(e, l) : bn)),
    (t = new t(n, s)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = Qo),
    (e.stateNode = t),
    (t._reactInternals = e),
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = l),
      (e.__reactInternalMemoizedMaskedChildContext = s)),
    t
  );
}
function rf(e, t, n, r) {
  (e = t.state),
    typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && Qo.enqueueReplaceState(t, t.state, null);
}
function nu(e, t, n, r) {
  var l = e.stateNode;
  (l.props = n), (l.state = e.memoizedState), (l.refs = {}), hc(e);
  var s = t.contextType;
  typeof s == "object" && s !== null
    ? (l.context = ht(s))
    : ((s = Ge(t) ? Gn : Me.current), (l.context = Pr(e, s))),
    (l.state = e.memoizedState),
    (s = t.getDerivedStateFromProps),
    typeof s == "function" && (tu(e, t, s, n), (l.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == "function" ||
      typeof l.getSnapshotBeforeUpdate == "function" ||
      (typeof l.UNSAFE_componentWillMount != "function" &&
        typeof l.componentWillMount != "function") ||
      ((t = l.state),
      typeof l.componentWillMount == "function" && l.componentWillMount(),
      typeof l.UNSAFE_componentWillMount == "function" &&
        l.UNSAFE_componentWillMount(),
      t !== l.state && Qo.enqueueReplaceState(l, l.state, null),
      go(e, n, l, r),
      (l.state = e.memoizedState)),
    typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function Lr(e, t) {
  try {
    var n = "",
      r = t;
    do (n += Hv(r)), (r = r.return);
    while (r);
    var l = n;
  } catch (s) {
    l =
      `
Error generating stack: ` +
      s.message +
      `
` +
      s.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function na(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function ru(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
var vx = typeof WeakMap == "function" ? WeakMap : Map;
function am(e, t, n) {
  (n = Ht(-1, n)), (n.tag = 3), (n.payload = { element: null });
  var r = t.value;
  return (
    (n.callback = function () {
      Eo || ((Eo = !0), (hu = r)), ru(e, t);
    }),
    n
  );
}
function um(e, t, n) {
  (n = Ht(-1, n)), (n.tag = 3);
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    (n.payload = function () {
      return r(l);
    }),
      (n.callback = function () {
        ru(e, t);
      });
  }
  var s = e.stateNode;
  return (
    s !== null &&
      typeof s.componentDidCatch == "function" &&
      (n.callback = function () {
        ru(e, t),
          typeof r != "function" &&
            (xn === null ? (xn = new Set([this])) : xn.add(this));
        var i = t.stack;
        this.componentDidCatch(t.value, {
          componentStack: i !== null ? i : "",
        });
      }),
    n
  );
}
function lf(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new vx();
    var l = new Set();
    r.set(t, l);
  } else (l = r.get(t)), l === void 0 && ((l = new Set()), r.set(t, l));
  l.has(n) || (l.add(n), (e = Ax.bind(null, e, t, n)), t.then(e, e));
}
function sf(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) &&
        ((t = e.memoizedState), (t = t !== null ? t.dehydrated !== null : !0)),
      t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function of(e, t, n, r, l) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = l), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null
              ? (n.tag = 17)
              : ((t = Ht(-1, 1)), (t.tag = 2), vn(n, t, 1))),
          (n.lanes |= 1)),
      e);
}
var xx = Jt.ReactCurrentOwner,
  qe = !1;
function Be(e, t, n, r) {
  t.child = e === null ? zp(t, null, n, r) : Or(t, e.child, n, r);
}
function af(e, t, n, r, l) {
  n = n.render;
  var s = t.ref;
  return (
    _r(t, l),
    (r = vc(e, t, n, r, s, l)),
    (n = xc()),
    e !== null && !qe
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~l),
        Qt(e, t, l))
      : (ie && n && oc(t), (t.flags |= 1), Be(e, t, r, l), t.child)
  );
}
function uf(e, t, n, r, l) {
  if (e === null) {
    var s = n.type;
    return typeof s == "function" &&
      !Rc(s) &&
      s.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((t.tag = 15), (t.type = s), cm(e, t, s, r, l))
      : ((e = Ws(n.type, null, r, t, t.mode, l)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e));
  }
  if (((s = e.child), !(e.lanes & l))) {
    var i = s.memoizedProps;
    if (
      ((n = n.compare), (n = n !== null ? n : Tl), n(i, r) && e.ref === t.ref)
    )
      return Qt(e, t, l);
  }
  return (
    (t.flags |= 1),
    (e = En(s, r)),
    (e.ref = t.ref),
    (e.return = t),
    (t.child = e)
  );
}
function cm(e, t, n, r, l) {
  if (e !== null) {
    var s = e.memoizedProps;
    if (Tl(s, r) && e.ref === t.ref)
      if (((qe = !1), (t.pendingProps = r = s), (e.lanes & l) !== 0))
        e.flags & 131072 && (qe = !0);
      else return (t.lanes = e.lanes), Qt(e, t, l);
  }
  return lu(e, t, n, r, l);
}
function dm(e, t, n) {
  var r = t.pendingProps,
    l = r.children,
    s = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(t.mode & 1))
      (t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        re(jr, Je),
        (Je |= n);
    else {
      if (!(n & 1073741824))
        return (
          (e = s !== null ? s.baseLanes | n : n),
          (t.lanes = t.childLanes = 1073741824),
          (t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null,
          }),
          (t.updateQueue = null),
          re(jr, Je),
          (Je |= e),
          null
        );
      (t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (r = s !== null ? s.baseLanes : n),
        re(jr, Je),
        (Je |= r);
    }
  else
    s !== null ? ((r = s.baseLanes | n), (t.memoizedState = null)) : (r = n),
      re(jr, Je),
      (Je |= r);
  return Be(e, t, l, n), t.child;
}
function fm(e, t) {
  var n = t.ref;
  ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function lu(e, t, n, r, l) {
  var s = Ge(n) ? Gn : Me.current;
  return (
    (s = Pr(t, s)),
    _r(t, l),
    (n = vc(e, t, n, r, s, l)),
    (r = xc()),
    e !== null && !qe
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~l),
        Qt(e, t, l))
      : (ie && r && oc(t), (t.flags |= 1), Be(e, t, n, l), t.child)
  );
}
function cf(e, t, n, r, l) {
  if (Ge(n)) {
    var s = !0;
    co(t);
  } else s = !1;
  if ((_r(t, l), t.stateNode === null))
    Us(e, t), im(t, n, r), nu(t, n, r, l), (r = !0);
  else if (e === null) {
    var i = t.stateNode,
      a = t.memoizedProps;
    i.props = a;
    var u = i.context,
      d = n.contextType;
    typeof d == "object" && d !== null
      ? (d = ht(d))
      : ((d = Ge(n) ? Gn : Me.current), (d = Pr(t, d)));
    var c = n.getDerivedStateFromProps,
      f =
        typeof c == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function";
    f ||
      (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
        typeof i.componentWillReceiveProps != "function") ||
      ((a !== r || u !== d) && rf(t, i, r, d)),
      (an = !1);
    var m = t.memoizedState;
    (i.state = m),
      go(t, r, i, l),
      (u = t.memoizedState),
      a !== r || m !== u || Ke.current || an
        ? (typeof c == "function" && (tu(t, n, c, r), (u = t.memoizedState)),
          (a = an || nf(t, n, a, r, m, u, d))
            ? (f ||
                (typeof i.UNSAFE_componentWillMount != "function" &&
                  typeof i.componentWillMount != "function") ||
                (typeof i.componentWillMount == "function" &&
                  i.componentWillMount(),
                typeof i.UNSAFE_componentWillMount == "function" &&
                  i.UNSAFE_componentWillMount()),
              typeof i.componentDidMount == "function" && (t.flags |= 4194308))
            : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
              (t.memoizedProps = r),
              (t.memoizedState = u)),
          (i.props = r),
          (i.state = u),
          (i.context = d),
          (r = a))
        : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
          (r = !1));
  } else {
    (i = t.stateNode),
      Bp(e, t),
      (a = t.memoizedProps),
      (d = t.type === t.elementType ? a : xt(t.type, a)),
      (i.props = d),
      (f = t.pendingProps),
      (m = i.context),
      (u = n.contextType),
      typeof u == "object" && u !== null
        ? (u = ht(u))
        : ((u = Ge(n) ? Gn : Me.current), (u = Pr(t, u)));
    var y = n.getDerivedStateFromProps;
    (c =
      typeof y == "function" ||
      typeof i.getSnapshotBeforeUpdate == "function") ||
      (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
        typeof i.componentWillReceiveProps != "function") ||
      ((a !== f || m !== u) && rf(t, i, r, u)),
      (an = !1),
      (m = t.memoizedState),
      (i.state = m),
      go(t, r, i, l);
    var v = t.memoizedState;
    a !== f || m !== v || Ke.current || an
      ? (typeof y == "function" && (tu(t, n, y, r), (v = t.memoizedState)),
        (d = an || nf(t, n, d, r, m, v, u) || !1)
          ? (c ||
              (typeof i.UNSAFE_componentWillUpdate != "function" &&
                typeof i.componentWillUpdate != "function") ||
              (typeof i.componentWillUpdate == "function" &&
                i.componentWillUpdate(r, v, u),
              typeof i.UNSAFE_componentWillUpdate == "function" &&
                i.UNSAFE_componentWillUpdate(r, v, u)),
            typeof i.componentDidUpdate == "function" && (t.flags |= 4),
            typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
          : (typeof i.componentDidUpdate != "function" ||
              (a === e.memoizedProps && m === e.memoizedState) ||
              (t.flags |= 4),
            typeof i.getSnapshotBeforeUpdate != "function" ||
              (a === e.memoizedProps && m === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = r),
            (t.memoizedState = v)),
        (i.props = r),
        (i.state = v),
        (i.context = u),
        (r = d))
      : (typeof i.componentDidUpdate != "function" ||
          (a === e.memoizedProps && m === e.memoizedState) ||
          (t.flags |= 4),
        typeof i.getSnapshotBeforeUpdate != "function" ||
          (a === e.memoizedProps && m === e.memoizedState) ||
          (t.flags |= 1024),
        (r = !1));
  }
  return su(e, t, n, r, s, l);
}
function su(e, t, n, r, l, s) {
  fm(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return l && Gd(t, n, !1), Qt(e, t, s);
  (r = t.stateNode), (xx.current = t);
  var a =
    i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return (
    (t.flags |= 1),
    e !== null && i
      ? ((t.child = Or(t, e.child, null, s)), (t.child = Or(t, null, a, s)))
      : Be(e, t, a, s),
    (t.memoizedState = r.state),
    l && Gd(t, n, !0),
    t.child
  );
}
function hm(e) {
  var t = e.stateNode;
  t.pendingContext
    ? Kd(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && Kd(e, t.context, !1),
    pc(e, t.containerInfo);
}
function df(e, t, n, r, l) {
  return Ar(), ac(l), (t.flags |= 256), Be(e, t, n, r), t.child;
}
var ou = { dehydrated: null, treeContext: null, retryLane: 0 };
function iu(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function pm(e, t, n) {
  var r = t.pendingProps,
    l = ue.current,
    s = !1,
    i = (t.flags & 128) !== 0,
    a;
  if (
    ((a = i) ||
      (a = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0),
    a
      ? ((s = !0), (t.flags &= -129))
      : (e === null || e.memoizedState !== null) && (l |= 1),
    re(ue, l & 1),
    e === null)
  )
    return (
      Za(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (t.mode & 1
            ? e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824)
            : (t.lanes = 1),
          null)
        : ((i = r.children),
          (e = r.fallback),
          s
            ? ((r = t.mode),
              (s = t.child),
              (i = { mode: "hidden", children: i }),
              !(r & 1) && s !== null
                ? ((s.childLanes = 0), (s.pendingProps = i))
                : (s = Jo(i, r, 0, null)),
              (e = Wn(e, r, n, null)),
              (s.return = t),
              (e.return = t),
              (s.sibling = e),
              (t.child = s),
              (t.child.memoizedState = iu(n)),
              (t.memoizedState = ou),
              e)
            : jc(t, i))
    );
  if (((l = e.memoizedState), l !== null && ((a = l.dehydrated), a !== null)))
    return Sx(e, t, i, r, a, l, n);
  if (s) {
    (s = r.fallback), (i = t.mode), (l = e.child), (a = l.sibling);
    var u = { mode: "hidden", children: r.children };
    return (
      !(i & 1) && t.child !== l
        ? ((r = t.child),
          (r.childLanes = 0),
          (r.pendingProps = u),
          (t.deletions = null))
        : ((r = En(l, u)), (r.subtreeFlags = l.subtreeFlags & 14680064)),
      a !== null ? (s = En(a, s)) : ((s = Wn(s, i, n, null)), (s.flags |= 2)),
      (s.return = t),
      (r.return = t),
      (r.sibling = s),
      (t.child = r),
      (r = s),
      (s = t.child),
      (i = e.child.memoizedState),
      (i =
        i === null
          ? iu(n)
          : {
              baseLanes: i.baseLanes | n,
              cachePool: null,
              transitions: i.transitions,
            }),
      (s.memoizedState = i),
      (s.childLanes = e.childLanes & ~n),
      (t.memoizedState = ou),
      r
    );
  }
  return (
    (s = e.child),
    (e = s.sibling),
    (r = En(s, { mode: "visible", children: r.children })),
    !(t.mode & 1) && (r.lanes = n),
    (r.return = t),
    (r.sibling = null),
    e !== null &&
      ((n = t.deletions),
      n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
    (t.child = r),
    (t.memoizedState = null),
    r
  );
}
function jc(e, t) {
  return (
    (t = Jo({ mode: "visible", children: t }, e.mode, 0, null)),
    (t.return = e),
    (e.child = t)
  );
}
function bs(e, t, n, r) {
  return (
    r !== null && ac(r),
    Or(t, e.child, null, n),
    (e = jc(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function Sx(e, t, n, r, l, s, i) {
  if (n)
    return t.flags & 256
      ? ((t.flags &= -257), (r = na(Error(A(422)))), bs(e, t, i, r))
      : t.memoizedState !== null
      ? ((t.child = e.child), (t.flags |= 128), null)
      : ((s = r.fallback),
        (l = t.mode),
        (r = Jo({ mode: "visible", children: r.children }, l, 0, null)),
        (s = Wn(s, l, i, null)),
        (s.flags |= 2),
        (r.return = t),
        (s.return = t),
        (r.sibling = s),
        (t.child = r),
        t.mode & 1 && Or(t, e.child, null, i),
        (t.child.memoizedState = iu(i)),
        (t.memoizedState = ou),
        s);
  if (!(t.mode & 1)) return bs(e, t, i, null);
  if (l.data === "$!") {
    if (((r = l.nextSibling && l.nextSibling.dataset), r)) var a = r.dgst;
    return (r = a), (s = Error(A(419))), (r = na(s, r, void 0)), bs(e, t, i, r);
  }
  if (((a = (i & e.childLanes) !== 0), qe || a)) {
    if (((r = je), r !== null)) {
      switch (i & -i) {
        case 4:
          l = 2;
          break;
        case 16:
          l = 8;
          break;
        case 64:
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
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          l = 32;
          break;
        case 536870912:
          l = 268435456;
          break;
        default:
          l = 0;
      }
      (l = l & (r.suspendedLanes | i) ? 0 : l),
        l !== 0 &&
          l !== s.retryLane &&
          ((s.retryLane = l), Gt(e, l), wt(r, e, l, -1));
    }
    return Nc(), (r = na(Error(A(421)))), bs(e, t, i, r);
  }
  return l.data === "$?"
    ? ((t.flags |= 128),
      (t.child = e.child),
      (t = Ox.bind(null, e)),
      (l._reactRetry = t),
      null)
    : ((e = s.treeContext),
      (Ze = yn(l.nextSibling)),
      (tt = t),
      (ie = !0),
      (Et = null),
      e !== null &&
        ((ut[ct++] = $t),
        (ut[ct++] = Vt),
        (ut[ct++] = Qn),
        ($t = e.id),
        (Vt = e.overflow),
        (Qn = t)),
      (t = jc(t, r.children)),
      (t.flags |= 4096),
      t);
}
function ff(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), eu(e.return, t, n);
}
function ra(e, t, n, r, l) {
  var s = e.memoizedState;
  s === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: l,
      })
    : ((s.isBackwards = t),
      (s.rendering = null),
      (s.renderingStartTime = 0),
      (s.last = r),
      (s.tail = n),
      (s.tailMode = l));
}
function mm(e, t, n) {
  var r = t.pendingProps,
    l = r.revealOrder,
    s = r.tail;
  if ((Be(e, t, r.children, n), (r = ue.current), r & 2))
    (r = (r & 1) | 2), (t.flags |= 128);
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && ff(e, n, t);
        else if (e.tag === 19) ff(e, n, t);
        else if (e.child !== null) {
          (e.child.return = e), (e = e.child);
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        (e.sibling.return = e.return), (e = e.sibling);
      }
    r &= 1;
  }
  if ((re(ue, r), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; )
          (e = n.alternate),
            e !== null && yo(e) === null && (l = n),
            (n = n.sibling);
        (n = l),
          n === null
            ? ((l = t.child), (t.child = null))
            : ((l = n.sibling), (n.sibling = null)),
          ra(t, !1, l, n, s);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (((e = l.alternate), e !== null && yo(e) === null)) {
            t.child = l;
            break;
          }
          (e = l.sibling), (l.sibling = n), (n = l), (l = e);
        }
        ra(t, !0, n, null, s);
        break;
      case "together":
        ra(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function Us(e, t) {
  !(t.mode & 1) &&
    e !== null &&
    ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function Qt(e, t, n) {
  if (
    (e !== null && (t.dependencies = e.dependencies),
    (Yn |= t.lanes),
    !(n & t.childLanes))
  )
    return null;
  if (e !== null && t.child !== e.child) throw Error(A(153));
  if (t.child !== null) {
    for (
      e = t.child, n = En(e, e.pendingProps), t.child = n, n.return = t;
      e.sibling !== null;

    )
      (e = e.sibling), (n = n.sibling = En(e, e.pendingProps)), (n.return = t);
    n.sibling = null;
  }
  return t.child;
}
function Ex(e, t, n) {
  switch (t.tag) {
    case 3:
      hm(t), Ar();
      break;
    case 5:
      Up(t);
      break;
    case 1:
      Ge(t.type) && co(t);
      break;
    case 4:
      pc(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context,
        l = t.memoizedProps.value;
      re(po, r._currentValue), (r._currentValue = l);
      break;
    case 13:
      if (((r = t.memoizedState), r !== null))
        return r.dehydrated !== null
          ? (re(ue, ue.current & 1), (t.flags |= 128), null)
          : n & t.child.childLanes
          ? pm(e, t, n)
          : (re(ue, ue.current & 1),
            (e = Qt(e, t, n)),
            e !== null ? e.sibling : null);
      re(ue, ue.current & 1);
      break;
    case 19:
      if (((r = (n & t.childLanes) !== 0), e.flags & 128)) {
        if (r) return mm(e, t, n);
        t.flags |= 128;
      }
      if (
        ((l = t.memoizedState),
        l !== null &&
          ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
        re(ue, ue.current),
        r)
      )
        break;
      return null;
    case 22:
    case 23:
      return (t.lanes = 0), dm(e, t, n);
  }
  return Qt(e, t, n);
}
var gm, au, ym, vm;
gm = function (e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      (n.child.return = n), (n = n.child);
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    (n.sibling.return = n.return), (n = n.sibling);
  }
};
au = function () {};
ym = function (e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    (e = t.stateNode), Un(At.current);
    var s = null;
    switch (n) {
      case "input":
        (l = Ta(e, l)), (r = Ta(e, r)), (s = []);
        break;
      case "select":
        (l = fe({}, l, { value: void 0 })),
          (r = fe({}, r, { value: void 0 })),
          (s = []);
        break;
      case "textarea":
        (l = Oa(e, l)), (r = Oa(e, r)), (s = []);
        break;
      default:
        typeof l.onClick != "function" &&
          typeof r.onClick == "function" &&
          (e.onclick = ao);
    }
    La(n, r);
    var i;
    n = null;
    for (d in l)
      if (!r.hasOwnProperty(d) && l.hasOwnProperty(d) && l[d] != null)
        if (d === "style") {
          var a = l[d];
          for (i in a) a.hasOwnProperty(i) && (n || (n = {}), (n[i] = ""));
        } else
          d !== "dangerouslySetInnerHTML" &&
            d !== "children" &&
            d !== "suppressContentEditableWarning" &&
            d !== "suppressHydrationWarning" &&
            d !== "autoFocus" &&
            (Cl.hasOwnProperty(d)
              ? s || (s = [])
              : (s = s || []).push(d, null));
    for (d in r) {
      var u = r[d];
      if (
        ((a = l != null ? l[d] : void 0),
        r.hasOwnProperty(d) && u !== a && (u != null || a != null))
      )
        if (d === "style")
          if (a) {
            for (i in a)
              !a.hasOwnProperty(i) ||
                (u && u.hasOwnProperty(i)) ||
                (n || (n = {}), (n[i] = ""));
            for (i in u)
              u.hasOwnProperty(i) &&
                a[i] !== u[i] &&
                (n || (n = {}), (n[i] = u[i]));
          } else n || (s || (s = []), s.push(d, n)), (n = u);
        else
          d === "dangerouslySetInnerHTML"
            ? ((u = u ? u.__html : void 0),
              (a = a ? a.__html : void 0),
              u != null && a !== u && (s = s || []).push(d, u))
            : d === "children"
            ? (typeof u != "string" && typeof u != "number") ||
              (s = s || []).push(d, "" + u)
            : d !== "suppressContentEditableWarning" &&
              d !== "suppressHydrationWarning" &&
              (Cl.hasOwnProperty(d)
                ? (u != null && d === "onScroll" && le("scroll", e),
                  s || a === u || (s = []))
                : (s = s || []).push(d, u));
    }
    n && (s = s || []).push("style", n);
    var d = s;
    (t.updateQueue = d) && (t.flags |= 4);
  }
};
vm = function (e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function el(e, t) {
  if (!ie)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; )
          t.alternate !== null && (n = t), (t = t.sibling);
        n === null ? (e.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; )
          n.alternate !== null && (r = n), (n = n.sibling);
        r === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (r.sibling = null);
    }
}
function Pe(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    n = 0,
    r = 0;
  if (t)
    for (var l = e.child; l !== null; )
      (n |= l.lanes | l.childLanes),
        (r |= l.subtreeFlags & 14680064),
        (r |= l.flags & 14680064),
        (l.return = e),
        (l = l.sibling);
  else
    for (l = e.child; l !== null; )
      (n |= l.lanes | l.childLanes),
        (r |= l.subtreeFlags),
        (r |= l.flags),
        (l.return = e),
        (l = l.sibling);
  return (e.subtreeFlags |= r), (e.childLanes = n), t;
}
function jx(e, t, n) {
  var r = t.pendingProps;
  switch ((ic(t), t.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return Pe(t), null;
    case 1:
      return Ge(t.type) && uo(), Pe(t), null;
    case 3:
      return (
        (r = t.stateNode),
        Ir(),
        se(Ke),
        se(Me),
        gc(),
        r.pendingContext &&
          ((r.context = r.pendingContext), (r.pendingContext = null)),
        (e === null || e.child === null) &&
          (Cs(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), Et !== null && (gu(Et), (Et = null)))),
        au(e, t),
        Pe(t),
        null
      );
    case 5:
      mc(t);
      var l = Un(Ll.current);
      if (((n = t.type), e !== null && t.stateNode != null))
        ym(e, t, n, r, l),
          e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152));
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(A(166));
          return Pe(t), null;
        }
        if (((e = Un(At.current)), Cs(t))) {
          (r = t.stateNode), (n = t.type);
          var s = t.memoizedProps;
          switch (((r[Rt] = t), (r[Ol] = s), (e = (t.mode & 1) !== 0), n)) {
            case "dialog":
              le("cancel", r), le("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              le("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < al.length; l++) le(al[l], r);
              break;
            case "source":
              le("error", r);
              break;
            case "img":
            case "image":
            case "link":
              le("error", r), le("load", r);
              break;
            case "details":
              le("toggle", r);
              break;
            case "input":
              Sd(r, s), le("invalid", r);
              break;
            case "select":
              (r._wrapperState = { wasMultiple: !!s.multiple }),
                le("invalid", r);
              break;
            case "textarea":
              jd(r, s), le("invalid", r);
          }
          La(n, s), (l = null);
          for (var i in s)
            if (s.hasOwnProperty(i)) {
              var a = s[i];
              i === "children"
                ? typeof a == "string"
                  ? r.textContent !== a &&
                    (s.suppressHydrationWarning !== !0 &&
                      js(r.textContent, a, e),
                    (l = ["children", a]))
                  : typeof a == "number" &&
                    r.textContent !== "" + a &&
                    (s.suppressHydrationWarning !== !0 &&
                      js(r.textContent, a, e),
                    (l = ["children", "" + a]))
                : Cl.hasOwnProperty(i) &&
                  a != null &&
                  i === "onScroll" &&
                  le("scroll", r);
            }
          switch (n) {
            case "input":
              ps(r), Ed(r, s, !0);
              break;
            case "textarea":
              ps(r), Cd(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof s.onClick == "function" && (r.onclick = ao);
          }
          (r = l), (t.updateQueue = r), r !== null && (t.flags |= 4);
        } else {
          (i = l.nodeType === 9 ? l : l.ownerDocument),
            e === "http://www.w3.org/1999/xhtml" && (e = qh(n)),
            e === "http://www.w3.org/1999/xhtml"
              ? n === "script"
                ? ((e = i.createElement("div")),
                  (e.innerHTML = "<script></script>"),
                  (e = e.removeChild(e.firstChild)))
                : typeof r.is == "string"
                ? (e = i.createElement(n, { is: r.is }))
                : ((e = i.createElement(n)),
                  n === "select" &&
                    ((i = e),
                    r.multiple
                      ? (i.multiple = !0)
                      : r.size && (i.size = r.size)))
              : (e = i.createElementNS(e, n)),
            (e[Rt] = t),
            (e[Ol] = r),
            gm(e, t, !1, !1),
            (t.stateNode = e);
          e: {
            switch (((i = Ma(n, r)), n)) {
              case "dialog":
                le("cancel", e), le("close", e), (l = r);
                break;
              case "iframe":
              case "object":
              case "embed":
                le("load", e), (l = r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < al.length; l++) le(al[l], e);
                l = r;
                break;
              case "source":
                le("error", e), (l = r);
                break;
              case "img":
              case "image":
              case "link":
                le("error", e), le("load", e), (l = r);
                break;
              case "details":
                le("toggle", e), (l = r);
                break;
              case "input":
                Sd(e, r), (l = Ta(e, r)), le("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                (e._wrapperState = { wasMultiple: !!r.multiple }),
                  (l = fe({}, r, { value: void 0 })),
                  le("invalid", e);
                break;
              case "textarea":
                jd(e, r), (l = Oa(e, r)), le("invalid", e);
                break;
              default:
                l = r;
            }
            La(n, l), (a = l);
            for (s in a)
              if (a.hasOwnProperty(s)) {
                var u = a[s];
                s === "style"
                  ? Qh(e, u)
                  : s === "dangerouslySetInnerHTML"
                  ? ((u = u ? u.__html : void 0), u != null && Kh(e, u))
                  : s === "children"
                  ? typeof u == "string"
                    ? (n !== "textarea" || u !== "") && wl(e, u)
                    : typeof u == "number" && wl(e, "" + u)
                  : s !== "suppressContentEditableWarning" &&
                    s !== "suppressHydrationWarning" &&
                    s !== "autoFocus" &&
                    (Cl.hasOwnProperty(s)
                      ? u != null && s === "onScroll" && le("scroll", e)
                      : u != null && qu(e, s, u, i));
              }
            switch (n) {
              case "input":
                ps(e), Ed(e, r, !1);
                break;
              case "textarea":
                ps(e), Cd(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + wn(r.value));
                break;
              case "select":
                (e.multiple = !!r.multiple),
                  (s = r.value),
                  s != null
                    ? Cr(e, !!r.multiple, s, !1)
                    : r.defaultValue != null &&
                      Cr(e, !!r.multiple, r.defaultValue, !0);
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = ao);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return Pe(t), null;
    case 6:
      if (e && t.stateNode != null) vm(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(A(166));
        if (((n = Un(Ll.current)), Un(At.current), Cs(t))) {
          if (
            ((r = t.stateNode),
            (n = t.memoizedProps),
            (r[Rt] = t),
            (s = r.nodeValue !== n) && ((e = tt), e !== null))
          )
            switch (e.tag) {
              case 3:
                js(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  js(r.nodeValue, n, (e.mode & 1) !== 0);
            }
          s && (t.flags |= 4);
        } else
          (r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
            (r[Rt] = t),
            (t.stateNode = r);
      }
      return Pe(t), null;
    case 13:
      if (
        (se(ue),
        (r = t.memoizedState),
        e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (ie && Ze !== null && t.mode & 1 && !(t.flags & 128))
          Mp(), Ar(), (t.flags |= 98560), (s = !1);
        else if (((s = Cs(t)), r !== null && r.dehydrated !== null)) {
          if (e === null) {
            if (!s) throw Error(A(318));
            if (
              ((s = t.memoizedState),
              (s = s !== null ? s.dehydrated : null),
              !s)
            )
              throw Error(A(317));
            s[Rt] = t;
          } else
            Ar(), !(t.flags & 128) && (t.memoizedState = null), (t.flags |= 4);
          Pe(t), (s = !1);
        } else Et !== null && (gu(Et), (Et = null)), (s = !0);
        if (!s) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = n), t)
        : ((r = r !== null),
          r !== (e !== null && e.memoizedState !== null) &&
            r &&
            ((t.child.flags |= 8192),
            t.mode & 1 &&
              (e === null || ue.current & 1 ? ve === 0 && (ve = 3) : Nc())),
          t.updateQueue !== null && (t.flags |= 4),
          Pe(t),
          null);
    case 4:
      return (
        Ir(), au(e, t), e === null && Pl(t.stateNode.containerInfo), Pe(t), null
      );
    case 10:
      return dc(t.type._context), Pe(t), null;
    case 17:
      return Ge(t.type) && uo(), Pe(t), null;
    case 19:
      if ((se(ue), (s = t.memoizedState), s === null)) return Pe(t), null;
      if (((r = (t.flags & 128) !== 0), (i = s.rendering), i === null))
        if (r) el(s, !1);
        else {
          if (ve !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null; ) {
              if (((i = yo(e)), i !== null)) {
                for (
                  t.flags |= 128,
                    el(s, !1),
                    r = i.updateQueue,
                    r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    r = n,
                    n = t.child;
                  n !== null;

                )
                  (s = n),
                    (e = r),
                    (s.flags &= 14680066),
                    (i = s.alternate),
                    i === null
                      ? ((s.childLanes = 0),
                        (s.lanes = e),
                        (s.child = null),
                        (s.subtreeFlags = 0),
                        (s.memoizedProps = null),
                        (s.memoizedState = null),
                        (s.updateQueue = null),
                        (s.dependencies = null),
                        (s.stateNode = null))
                      : ((s.childLanes = i.childLanes),
                        (s.lanes = i.lanes),
                        (s.child = i.child),
                        (s.subtreeFlags = 0),
                        (s.deletions = null),
                        (s.memoizedProps = i.memoizedProps),
                        (s.memoizedState = i.memoizedState),
                        (s.updateQueue = i.updateQueue),
                        (s.type = i.type),
                        (e = i.dependencies),
                        (s.dependencies =
                          e === null
                            ? null
                            : {
                                lanes: e.lanes,
                                firstContext: e.firstContext,
                              })),
                    (n = n.sibling);
                return re(ue, (ue.current & 1) | 2), t.child;
              }
              e = e.sibling;
            }
          s.tail !== null &&
            pe() > Mr &&
            ((t.flags |= 128), (r = !0), el(s, !1), (t.lanes = 4194304));
        }
      else {
        if (!r)
          if (((e = yo(i)), e !== null)) {
            if (
              ((t.flags |= 128),
              (r = !0),
              (n = e.updateQueue),
              n !== null && ((t.updateQueue = n), (t.flags |= 4)),
              el(s, !0),
              s.tail === null && s.tailMode === "hidden" && !i.alternate && !ie)
            )
              return Pe(t), null;
          } else
            2 * pe() - s.renderingStartTime > Mr &&
              n !== 1073741824 &&
              ((t.flags |= 128), (r = !0), el(s, !1), (t.lanes = 4194304));
        s.isBackwards
          ? ((i.sibling = t.child), (t.child = i))
          : ((n = s.last),
            n !== null ? (n.sibling = i) : (t.child = i),
            (s.last = i));
      }
      return s.tail !== null
        ? ((t = s.tail),
          (s.rendering = t),
          (s.tail = t.sibling),
          (s.renderingStartTime = pe()),
          (t.sibling = null),
          (n = ue.current),
          re(ue, r ? (n & 1) | 2 : n & 1),
          t)
        : (Pe(t), null);
    case 22:
    case 23:
      return (
        _c(),
        (r = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
        r && t.mode & 1
          ? Je & 1073741824 && (Pe(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : Pe(t),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(A(156, t.tag));
}
function Cx(e, t) {
  switch ((ic(t), t.tag)) {
    case 1:
      return (
        Ge(t.type) && uo(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        Ir(),
        se(Ke),
        se(Me),
        gc(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return mc(t), null;
    case 13:
      if (
        (se(ue), (e = t.memoizedState), e !== null && e.dehydrated !== null)
      ) {
        if (t.alternate === null) throw Error(A(340));
        Ar();
      }
      return (
        (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 19:
      return se(ue), null;
    case 4:
      return Ir(), null;
    case 10:
      return dc(t.type._context), null;
    case 22:
    case 23:
      return _c(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var ks = !1,
  Ie = !1,
  wx = typeof WeakSet == "function" ? WeakSet : Set,
  z = null;
function Er(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (r) {
        he(e, t, r);
      }
    else n.current = null;
}
function uu(e, t, n) {
  try {
    n();
  } catch (r) {
    he(e, t, r);
  }
}
var hf = !1;
function bx(e, t) {
  if (((qa = so), (e = Cp()), sc(e))) {
    if ("selectionStart" in e)
      var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = ((n = e.ownerDocument) && n.defaultView) || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset,
            s = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, s.nodeType;
          } catch {
            n = null;
            break e;
          }
          var i = 0,
            a = -1,
            u = -1,
            d = 0,
            c = 0,
            f = e,
            m = null;
          t: for (;;) {
            for (
              var y;
              f !== n || (l !== 0 && f.nodeType !== 3) || (a = i + l),
                f !== s || (r !== 0 && f.nodeType !== 3) || (u = i + r),
                f.nodeType === 3 && (i += f.nodeValue.length),
                (y = f.firstChild) !== null;

            )
              (m = f), (f = y);
            for (;;) {
              if (f === e) break t;
              if (
                (m === n && ++d === l && (a = i),
                m === s && ++c === r && (u = i),
                (y = f.nextSibling) !== null)
              )
                break;
              (f = m), (m = f.parentNode);
            }
            f = y;
          }
          n = a === -1 || u === -1 ? null : { start: a, end: u };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Ka = { focusedElem: e, selectionRange: n }, so = !1, z = t; z !== null; )
    if (((t = z), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      (e.return = t), (z = e);
    else
      for (; z !== null; ) {
        t = z;
        try {
          var v = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (v !== null) {
                  var j = v.memoizedProps,
                    C = v.memoizedState,
                    p = t.stateNode,
                    h = p.getSnapshotBeforeUpdate(
                      t.elementType === t.type ? j : xt(t.type, j),
                      C
                    );
                  p.__reactInternalSnapshotBeforeUpdate = h;
                }
                break;
              case 3:
                var g = t.stateNode.containerInfo;
                g.nodeType === 1
                  ? (g.textContent = "")
                  : g.nodeType === 9 &&
                    g.documentElement &&
                    g.removeChild(g.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(A(163));
            }
        } catch (x) {
          he(t, t.return, x);
        }
        if (((e = t.sibling), e !== null)) {
          (e.return = t.return), (z = e);
          break;
        }
        z = t.return;
      }
  return (v = hf), (hf = !1), v;
}
function yl(e, t, n) {
  var r = t.updateQueue;
  if (((r = r !== null ? r.lastEffect : null), r !== null)) {
    var l = (r = r.next);
    do {
      if ((l.tag & e) === e) {
        var s = l.destroy;
        (l.destroy = void 0), s !== void 0 && uu(t, n, s);
      }
      l = l.next;
    } while (l !== r);
  }
}
function Xo(e, t) {
  if (
    ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
  ) {
    var n = (t = t.next);
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function cu(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : (t.current = e);
  }
}
function xm(e) {
  var t = e.alternate;
  t !== null && ((e.alternate = null), xm(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null &&
        (delete t[Rt], delete t[Ol], delete t[Xa], delete t[ix], delete t[ax])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null);
}
function Sm(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function pf(e) {
  e: for (;;) {
    for (; e.sibling === null; ) {
      if (e.return === null || Sm(e.return)) return null;
      e = e.return;
    }
    for (
      e.sibling.return = e.return, e = e.sibling;
      e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

    ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      (e.child.return = e), (e = e.child);
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function du(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    (e = e.stateNode),
      t
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(e, t)
          : n.insertBefore(e, t)
        : (n.nodeType === 8
            ? ((t = n.parentNode), t.insertBefore(e, n))
            : ((t = n), t.appendChild(e)),
          (n = n._reactRootContainer),
          n != null || t.onclick !== null || (t.onclick = ao));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (du(e, t, n), e = e.sibling; e !== null; ) du(e, t, n), (e = e.sibling);
}
function fu(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    (e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && ((e = e.child), e !== null))
    for (fu(e, t, n), e = e.sibling; e !== null; ) fu(e, t, n), (e = e.sibling);
}
var ke = null,
  St = !1;
function sn(e, t, n) {
  for (n = n.child; n !== null; ) Em(e, t, n), (n = n.sibling);
}
function Em(e, t, n) {
  if (Pt && typeof Pt.onCommitFiberUnmount == "function")
    try {
      Pt.onCommitFiberUnmount($o, n);
    } catch {}
  switch (n.tag) {
    case 5:
      Ie || Er(n, t);
    case 6:
      var r = ke,
        l = St;
      (ke = null),
        sn(e, t, n),
        (ke = r),
        (St = l),
        ke !== null &&
          (St
            ? ((e = ke),
              (n = n.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n))
            : ke.removeChild(n.stateNode));
      break;
    case 18:
      ke !== null &&
        (St
          ? ((e = ke),
            (n = n.stateNode),
            e.nodeType === 8
              ? Xi(e.parentNode, n)
              : e.nodeType === 1 && Xi(e, n),
            Nl(e))
          : Xi(ke, n.stateNode));
      break;
    case 4:
      (r = ke),
        (l = St),
        (ke = n.stateNode.containerInfo),
        (St = !0),
        sn(e, t, n),
        (ke = r),
        (St = l);
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !Ie &&
        ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
      ) {
        l = r = r.next;
        do {
          var s = l,
            i = s.destroy;
          (s = s.tag),
            i !== void 0 && (s & 2 || s & 4) && uu(n, t, i),
            (l = l.next);
        } while (l !== r);
      }
      sn(e, t, n);
      break;
    case 1:
      if (
        !Ie &&
        (Er(n, t),
        (r = n.stateNode),
        typeof r.componentWillUnmount == "function")
      )
        try {
          (r.props = n.memoizedProps),
            (r.state = n.memoizedState),
            r.componentWillUnmount();
        } catch (a) {
          he(n, t, a);
        }
      sn(e, t, n);
      break;
    case 21:
      sn(e, t, n);
      break;
    case 22:
      n.mode & 1
        ? ((Ie = (r = Ie) || n.memoizedState !== null), sn(e, t, n), (Ie = r))
        : sn(e, t, n);
      break;
    default:
      sn(e, t, n);
  }
}
function mf(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new wx()),
      t.forEach(function (r) {
        var l = Ix.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
  }
}
function vt(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var s = e,
          i = t,
          a = i;
        e: for (; a !== null; ) {
          switch (a.tag) {
            case 5:
              (ke = a.stateNode), (St = !1);
              break e;
            case 3:
              (ke = a.stateNode.containerInfo), (St = !0);
              break e;
            case 4:
              (ke = a.stateNode.containerInfo), (St = !0);
              break e;
          }
          a = a.return;
        }
        if (ke === null) throw Error(A(160));
        Em(s, i, l), (ke = null), (St = !1);
        var u = l.alternate;
        u !== null && (u.return = null), (l.return = null);
      } catch (d) {
        he(l, t, d);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null; ) jm(t, e), (t = t.sibling);
}
function jm(e, t) {
  var n = e.alternate,
    r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((vt(t, e), _t(e), r & 4)) {
        try {
          yl(3, e, e.return), Xo(3, e);
        } catch (j) {
          he(e, e.return, j);
        }
        try {
          yl(5, e, e.return);
        } catch (j) {
          he(e, e.return, j);
        }
      }
      break;
    case 1:
      vt(t, e), _t(e), r & 512 && n !== null && Er(n, n.return);
      break;
    case 5:
      if (
        (vt(t, e),
        _t(e),
        r & 512 && n !== null && Er(n, n.return),
        e.flags & 32)
      ) {
        var l = e.stateNode;
        try {
          wl(l, "");
        } catch (j) {
          he(e, e.return, j);
        }
      }
      if (r & 4 && ((l = e.stateNode), l != null)) {
        var s = e.memoizedProps,
          i = n !== null ? n.memoizedProps : s,
          a = e.type,
          u = e.updateQueue;
        if (((e.updateQueue = null), u !== null))
          try {
            a === "input" && s.type === "radio" && s.name != null && Wh(l, s),
              Ma(a, i);
            var d = Ma(a, s);
            for (i = 0; i < u.length; i += 2) {
              var c = u[i],
                f = u[i + 1];
              c === "style"
                ? Qh(l, f)
                : c === "dangerouslySetInnerHTML"
                ? Kh(l, f)
                : c === "children"
                ? wl(l, f)
                : qu(l, c, f, d);
            }
            switch (a) {
              case "input":
                Pa(l, s);
                break;
              case "textarea":
                Hh(l, s);
                break;
              case "select":
                var m = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!s.multiple;
                var y = s.value;
                y != null
                  ? Cr(l, !!s.multiple, y, !1)
                  : m !== !!s.multiple &&
                    (s.defaultValue != null
                      ? Cr(l, !!s.multiple, s.defaultValue, !0)
                      : Cr(l, !!s.multiple, s.multiple ? [] : "", !1));
            }
            l[Ol] = s;
          } catch (j) {
            he(e, e.return, j);
          }
      }
      break;
    case 6:
      if ((vt(t, e), _t(e), r & 4)) {
        if (e.stateNode === null) throw Error(A(162));
        (l = e.stateNode), (s = e.memoizedProps);
        try {
          l.nodeValue = s;
        } catch (j) {
          he(e, e.return, j);
        }
      }
      break;
    case 3:
      if (
        (vt(t, e), _t(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
      )
        try {
          Nl(t.containerInfo);
        } catch (j) {
          he(e, e.return, j);
        }
      break;
    case 4:
      vt(t, e), _t(e);
      break;
    case 13:
      vt(t, e),
        _t(e),
        (l = e.child),
        l.flags & 8192 &&
          ((s = l.memoizedState !== null),
          (l.stateNode.isHidden = s),
          !s ||
            (l.alternate !== null && l.alternate.memoizedState !== null) ||
            (bc = pe())),
        r & 4 && mf(e);
      break;
    case 22:
      if (
        ((c = n !== null && n.memoizedState !== null),
        e.mode & 1 ? ((Ie = (d = Ie) || c), vt(t, e), (Ie = d)) : vt(t, e),
        _t(e),
        r & 8192)
      ) {
        if (
          ((d = e.memoizedState !== null),
          (e.stateNode.isHidden = d) && !c && e.mode & 1)
        )
          for (z = e, c = e.child; c !== null; ) {
            for (f = z = c; z !== null; ) {
              switch (((m = z), (y = m.child), m.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  yl(4, m, m.return);
                  break;
                case 1:
                  Er(m, m.return);
                  var v = m.stateNode;
                  if (typeof v.componentWillUnmount == "function") {
                    (r = m), (n = m.return);
                    try {
                      (t = r),
                        (v.props = t.memoizedProps),
                        (v.state = t.memoizedState),
                        v.componentWillUnmount();
                    } catch (j) {
                      he(r, n, j);
                    }
                  }
                  break;
                case 5:
                  Er(m, m.return);
                  break;
                case 22:
                  if (m.memoizedState !== null) {
                    yf(f);
                    continue;
                  }
              }
              y !== null ? ((y.return = m), (z = y)) : yf(f);
            }
            c = c.sibling;
          }
        e: for (c = null, f = e; ; ) {
          if (f.tag === 5) {
            if (c === null) {
              c = f;
              try {
                (l = f.stateNode),
                  d
                    ? ((s = l.style),
                      typeof s.setProperty == "function"
                        ? s.setProperty("display", "none", "important")
                        : (s.display = "none"))
                    : ((a = f.stateNode),
                      (u = f.memoizedProps.style),
                      (i =
                        u != null && u.hasOwnProperty("display")
                          ? u.display
                          : null),
                      (a.style.display = Gh("display", i)));
              } catch (j) {
                he(e, e.return, j);
              }
            }
          } else if (f.tag === 6) {
            if (c === null)
              try {
                f.stateNode.nodeValue = d ? "" : f.memoizedProps;
              } catch (j) {
                he(e, e.return, j);
              }
          } else if (
            ((f.tag !== 22 && f.tag !== 23) ||
              f.memoizedState === null ||
              f === e) &&
            f.child !== null
          ) {
            (f.child.return = f), (f = f.child);
            continue;
          }
          if (f === e) break e;
          for (; f.sibling === null; ) {
            if (f.return === null || f.return === e) break e;
            c === f && (c = null), (f = f.return);
          }
          c === f && (c = null), (f.sibling.return = f.return), (f = f.sibling);
        }
      }
      break;
    case 19:
      vt(t, e), _t(e), r & 4 && mf(e);
      break;
    case 21:
      break;
    default:
      vt(t, e), _t(e);
  }
}
function _t(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Sm(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(A(160));
      }
      switch (r.tag) {
        case 5:
          var l = r.stateNode;
          r.flags & 32 && (wl(l, ""), (r.flags &= -33));
          var s = pf(e);
          fu(e, s, l);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo,
            a = pf(e);
          du(e, a, i);
          break;
        default:
          throw Error(A(161));
      }
    } catch (u) {
      he(e, e.return, u);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function kx(e, t, n) {
  (z = e), Cm(e);
}
function Cm(e, t, n) {
  for (var r = (e.mode & 1) !== 0; z !== null; ) {
    var l = z,
      s = l.child;
    if (l.tag === 22 && r) {
      var i = l.memoizedState !== null || ks;
      if (!i) {
        var a = l.alternate,
          u = (a !== null && a.memoizedState !== null) || Ie;
        a = ks;
        var d = Ie;
        if (((ks = i), (Ie = u) && !d))
          for (z = l; z !== null; )
            (i = z),
              (u = i.child),
              i.tag === 22 && i.memoizedState !== null
                ? vf(l)
                : u !== null
                ? ((u.return = i), (z = u))
                : vf(l);
        for (; s !== null; ) (z = s), Cm(s), (s = s.sibling);
        (z = l), (ks = a), (Ie = d);
      }
      gf(e);
    } else
      l.subtreeFlags & 8772 && s !== null ? ((s.return = l), (z = s)) : gf(e);
  }
}
function gf(e) {
  for (; z !== null; ) {
    var t = z;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Ie || Xo(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !Ie)
                if (n === null) r.componentDidMount();
                else {
                  var l =
                    t.elementType === t.type
                      ? n.memoizedProps
                      : xt(t.type, n.memoizedProps);
                  r.componentDidUpdate(
                    l,
                    n.memoizedState,
                    r.__reactInternalSnapshotBeforeUpdate
                  );
                }
              var s = t.updateQueue;
              s !== null && Zd(t, s, r);
              break;
            case 3:
              var i = t.updateQueue;
              if (i !== null) {
                if (((n = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                Zd(t, i, n);
              }
              break;
            case 5:
              var a = t.stateNode;
              if (n === null && t.flags & 4) {
                n = a;
                var u = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    u.autoFocus && n.focus();
                    break;
                  case "img":
                    u.src && (n.src = u.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var d = t.alternate;
                if (d !== null) {
                  var c = d.memoizedState;
                  if (c !== null) {
                    var f = c.dehydrated;
                    f !== null && Nl(f);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(A(163));
          }
        Ie || (t.flags & 512 && cu(t));
      } catch (m) {
        he(t, t.return, m);
      }
    }
    if (t === e) {
      z = null;
      break;
    }
    if (((n = t.sibling), n !== null)) {
      (n.return = t.return), (z = n);
      break;
    }
    z = t.return;
  }
}
function yf(e) {
  for (; z !== null; ) {
    var t = z;
    if (t === e) {
      z = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      (n.return = t.return), (z = n);
      break;
    }
    z = t.return;
  }
}
function vf(e) {
  for (; z !== null; ) {
    var t = z;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Xo(4, t);
          } catch (u) {
            he(t, n, u);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (u) {
              he(t, l, u);
            }
          }
          var s = t.return;
          try {
            cu(t);
          } catch (u) {
            he(t, s, u);
          }
          break;
        case 5:
          var i = t.return;
          try {
            cu(t);
          } catch (u) {
            he(t, i, u);
          }
      }
    } catch (u) {
      he(t, t.return, u);
    }
    if (t === e) {
      z = null;
      break;
    }
    var a = t.sibling;
    if (a !== null) {
      (a.return = t.return), (z = a);
      break;
    }
    z = t.return;
  }
}
var _x = Math.ceil,
  So = Jt.ReactCurrentDispatcher,
  Cc = Jt.ReactCurrentOwner,
  ft = Jt.ReactCurrentBatchConfig,
  Z = 0,
  je = null,
  ge = null,
  _e = 0,
  Je = 0,
  jr = Rn(0),
  ve = 0,
  Fl = null,
  Yn = 0,
  Yo = 0,
  wc = 0,
  vl = null,
  He = null,
  bc = 0,
  Mr = 1 / 0,
  Ft = null,
  Eo = !1,
  hu = null,
  xn = null,
  _s = !1,
  fn = null,
  jo = 0,
  xl = 0,
  pu = null,
  $s = -1,
  Vs = 0;
function $e() {
  return Z & 6 ? pe() : $s !== -1 ? $s : ($s = pe());
}
function Sn(e) {
  return e.mode & 1
    ? Z & 2 && _e !== 0
      ? _e & -_e
      : cx.transition !== null
      ? (Vs === 0 && (Vs = ip()), Vs)
      : ((e = ne),
        e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : pp(e.type))),
        e)
    : 1;
}
function wt(e, t, n, r) {
  if (50 < xl) throw ((xl = 0), (pu = null), Error(A(185)));
  Ql(e, n, r),
    (!(Z & 2) || e !== je) &&
      (e === je && (!(Z & 2) && (Yo |= n), ve === 4 && cn(e, _e)),
      Qe(e, r),
      n === 1 && Z === 0 && !(t.mode & 1) && ((Mr = pe() + 500), Ko && Tn()));
}
function Qe(e, t) {
  var n = e.callbackNode;
  c0(e, t);
  var r = lo(e, e === je ? _e : 0);
  if (r === 0)
    n !== null && kd(n), (e.callbackNode = null), (e.callbackPriority = 0);
  else if (((t = r & -r), e.callbackPriority !== t)) {
    if ((n != null && kd(n), t === 1))
      e.tag === 0 ? ux(xf.bind(null, e)) : Op(xf.bind(null, e)),
        sx(function () {
          !(Z & 6) && Tn();
        }),
        (n = null);
    else {
      switch (ap(r)) {
        case 1:
          n = Yu;
          break;
        case 4:
          n = sp;
          break;
        case 16:
          n = ro;
          break;
        case 536870912:
          n = op;
          break;
        default:
          n = ro;
      }
      n = Pm(n, wm.bind(null, e));
    }
    (e.callbackPriority = t), (e.callbackNode = n);
  }
}
function wm(e, t) {
  if ((($s = -1), (Vs = 0), Z & 6)) throw Error(A(327));
  var n = e.callbackNode;
  if (Nr() && e.callbackNode !== n) return null;
  var r = lo(e, e === je ? _e : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Co(e, r);
  else {
    t = r;
    var l = Z;
    Z |= 2;
    var s = km();
    (je !== e || _e !== t) && ((Ft = null), (Mr = pe() + 500), Vn(e, t));
    do
      try {
        Tx();
        break;
      } catch (a) {
        bm(e, a);
      }
    while (!0);
    cc(),
      (So.current = s),
      (Z = l),
      ge !== null ? (t = 0) : ((je = null), (_e = 0), (t = ve));
  }
  if (t !== 0) {
    if (
      (t === 2 && ((l = Ua(e)), l !== 0 && ((r = l), (t = mu(e, l)))), t === 1)
    )
      throw ((n = Fl), Vn(e, 0), cn(e, r), Qe(e, pe()), n);
    if (t === 6) cn(e, r);
    else {
      if (
        ((l = e.current.alternate),
        !(r & 30) &&
          !Nx(l) &&
          ((t = Co(e, r)),
          t === 2 && ((s = Ua(e)), s !== 0 && ((r = s), (t = mu(e, s)))),
          t === 1))
      )
        throw ((n = Fl), Vn(e, 0), cn(e, r), Qe(e, pe()), n);
      switch (((e.finishedWork = l), (e.finishedLanes = r), t)) {
        case 0:
        case 1:
          throw Error(A(345));
        case 2:
          Dn(e, He, Ft);
          break;
        case 3:
          if (
            (cn(e, r), (r & 130023424) === r && ((t = bc + 500 - pe()), 10 < t))
          ) {
            if (lo(e, 0) !== 0) break;
            if (((l = e.suspendedLanes), (l & r) !== r)) {
              $e(), (e.pingedLanes |= e.suspendedLanes & l);
              break;
            }
            e.timeoutHandle = Qa(Dn.bind(null, e, He, Ft), t);
            break;
          }
          Dn(e, He, Ft);
          break;
        case 4:
          if ((cn(e, r), (r & 4194240) === r)) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var i = 31 - Ct(r);
            (s = 1 << i), (i = t[i]), i > l && (l = i), (r &= ~s);
          }
          if (
            ((r = l),
            (r = pe() - r),
            (r =
              (120 > r
                ? 120
                : 480 > r
                ? 480
                : 1080 > r
                ? 1080
                : 1920 > r
                ? 1920
                : 3e3 > r
                ? 3e3
                : 4320 > r
                ? 4320
                : 1960 * _x(r / 1960)) - r),
            10 < r)
          ) {
            e.timeoutHandle = Qa(Dn.bind(null, e, He, Ft), r);
            break;
          }
          Dn(e, He, Ft);
          break;
        case 5:
          Dn(e, He, Ft);
          break;
        default:
          throw Error(A(329));
      }
    }
  }
  return Qe(e, pe()), e.callbackNode === n ? wm.bind(null, e) : null;
}
function mu(e, t) {
  var n = vl;
  return (
    e.current.memoizedState.isDehydrated && (Vn(e, t).flags |= 256),
    (e = Co(e, t)),
    e !== 2 && ((t = He), (He = n), t !== null && gu(t)),
    e
  );
}
function gu(e) {
  He === null ? (He = e) : He.push.apply(He, e);
}
function Nx(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var r = 0; r < n.length; r++) {
          var l = n[r],
            s = l.getSnapshot;
          l = l.value;
          try {
            if (!bt(s(), l)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
      (n.return = t), (t = n);
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      (t.sibling.return = t.return), (t = t.sibling);
    }
  }
  return !0;
}
function cn(e, t) {
  for (
    t &= ~wc,
      t &= ~Yo,
      e.suspendedLanes |= t,
      e.pingedLanes &= ~t,
      e = e.expirationTimes;
    0 < t;

  ) {
    var n = 31 - Ct(t),
      r = 1 << n;
    (e[n] = -1), (t &= ~r);
  }
}
function xf(e) {
  if (Z & 6) throw Error(A(327));
  Nr();
  var t = lo(e, 0);
  if (!(t & 1)) return Qe(e, pe()), null;
  var n = Co(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Ua(e);
    r !== 0 && ((t = r), (n = mu(e, r)));
  }
  if (n === 1) throw ((n = Fl), Vn(e, 0), cn(e, t), Qe(e, pe()), n);
  if (n === 6) throw Error(A(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    Dn(e, He, Ft),
    Qe(e, pe()),
    null
  );
}
function kc(e, t) {
  var n = Z;
  Z |= 1;
  try {
    return e(t);
  } finally {
    (Z = n), Z === 0 && ((Mr = pe() + 500), Ko && Tn());
  }
}
function Jn(e) {
  fn !== null && fn.tag === 0 && !(Z & 6) && Nr();
  var t = Z;
  Z |= 1;
  var n = ft.transition,
    r = ne;
  try {
    if (((ft.transition = null), (ne = 1), e)) return e();
  } finally {
    (ne = r), (ft.transition = n), (Z = t), !(Z & 6) && Tn();
  }
}
function _c() {
  (Je = jr.current), se(jr);
}
function Vn(e, t) {
  (e.finishedWork = null), (e.finishedLanes = 0);
  var n = e.timeoutHandle;
  if ((n !== -1 && ((e.timeoutHandle = -1), lx(n)), ge !== null))
    for (n = ge.return; n !== null; ) {
      var r = n;
      switch ((ic(r), r.tag)) {
        case 1:
          (r = r.type.childContextTypes), r != null && uo();
          break;
        case 3:
          Ir(), se(Ke), se(Me), gc();
          break;
        case 5:
          mc(r);
          break;
        case 4:
          Ir();
          break;
        case 13:
          se(ue);
          break;
        case 19:
          se(ue);
          break;
        case 10:
          dc(r.type._context);
          break;
        case 22:
        case 23:
          _c();
      }
      n = n.return;
    }
  if (
    ((je = e),
    (ge = e = En(e.current, null)),
    (_e = Je = t),
    (ve = 0),
    (Fl = null),
    (wc = Yo = Yn = 0),
    (He = vl = null),
    Bn !== null)
  ) {
    for (t = 0; t < Bn.length; t++)
      if (((n = Bn[t]), (r = n.interleaved), r !== null)) {
        n.interleaved = null;
        var l = r.next,
          s = n.pending;
        if (s !== null) {
          var i = s.next;
          (s.next = l), (r.next = i);
        }
        n.pending = r;
      }
    Bn = null;
  }
  return e;
}
function bm(e, t) {
  do {
    var n = ge;
    try {
      if ((cc(), (Fs.current = xo), vo)) {
        for (var r = ce.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), (r = r.next);
        }
        vo = !1;
      }
      if (
        ((Xn = 0),
        (Se = ye = ce = null),
        (gl = !1),
        (Ml = 0),
        (Cc.current = null),
        n === null || n.return === null)
      ) {
        (ve = 1), (Fl = t), (ge = null);
        break;
      }
      e: {
        var s = e,
          i = n.return,
          a = n,
          u = t;
        if (
          ((t = _e),
          (a.flags |= 32768),
          u !== null && typeof u == "object" && typeof u.then == "function")
        ) {
          var d = u,
            c = a,
            f = c.tag;
          if (!(c.mode & 1) && (f === 0 || f === 11 || f === 15)) {
            var m = c.alternate;
            m
              ? ((c.updateQueue = m.updateQueue),
                (c.memoizedState = m.memoizedState),
                (c.lanes = m.lanes))
              : ((c.updateQueue = null), (c.memoizedState = null));
          }
          var y = sf(i);
          if (y !== null) {
            (y.flags &= -257),
              of(y, i, a, s, t),
              y.mode & 1 && lf(s, d, t),
              (t = y),
              (u = d);
            var v = t.updateQueue;
            if (v === null) {
              var j = new Set();
              j.add(u), (t.updateQueue = j);
            } else v.add(u);
            break e;
          } else {
            if (!(t & 1)) {
              lf(s, d, t), Nc();
              break e;
            }
            u = Error(A(426));
          }
        } else if (ie && a.mode & 1) {
          var C = sf(i);
          if (C !== null) {
            !(C.flags & 65536) && (C.flags |= 256),
              of(C, i, a, s, t),
              ac(Lr(u, a));
            break e;
          }
        }
        (s = u = Lr(u, a)),
          ve !== 4 && (ve = 2),
          vl === null ? (vl = [s]) : vl.push(s),
          (s = i);
        do {
          switch (s.tag) {
            case 3:
              (s.flags |= 65536), (t &= -t), (s.lanes |= t);
              var p = am(s, u, t);
              Jd(s, p);
              break e;
            case 1:
              a = u;
              var h = s.type,
                g = s.stateNode;
              if (
                !(s.flags & 128) &&
                (typeof h.getDerivedStateFromError == "function" ||
                  (g !== null &&
                    typeof g.componentDidCatch == "function" &&
                    (xn === null || !xn.has(g))))
              ) {
                (s.flags |= 65536), (t &= -t), (s.lanes |= t);
                var x = um(s, a, t);
                Jd(s, x);
                break e;
              }
          }
          s = s.return;
        } while (s !== null);
      }
      Nm(n);
    } catch (b) {
      (t = b), ge === n && n !== null && (ge = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function km() {
  var e = So.current;
  return (So.current = xo), e === null ? xo : e;
}
function Nc() {
  (ve === 0 || ve === 3 || ve === 2) && (ve = 4),
    je === null || (!(Yn & 268435455) && !(Yo & 268435455)) || cn(je, _e);
}
function Co(e, t) {
  var n = Z;
  Z |= 2;
  var r = km();
  (je !== e || _e !== t) && ((Ft = null), Vn(e, t));
  do
    try {
      Rx();
      break;
    } catch (l) {
      bm(e, l);
    }
  while (!0);
  if ((cc(), (Z = n), (So.current = r), ge !== null)) throw Error(A(261));
  return (je = null), (_e = 0), ve;
}
function Rx() {
  for (; ge !== null; ) _m(ge);
}
function Tx() {
  for (; ge !== null && !t0(); ) _m(ge);
}
function _m(e) {
  var t = Tm(e.alternate, e, Je);
  (e.memoizedProps = e.pendingProps),
    t === null ? Nm(e) : (ge = t),
    (Cc.current = null);
}
function Nm(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((n = Cx(n, t)), n !== null)) {
        (n.flags &= 32767), (ge = n);
        return;
      }
      if (e !== null)
        (e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null);
      else {
        (ve = 6), (ge = null);
        return;
      }
    } else if (((n = jx(n, t, Je)), n !== null)) {
      ge = n;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      ge = t;
      return;
    }
    ge = t = e;
  } while (t !== null);
  ve === 0 && (ve = 5);
}
function Dn(e, t, n) {
  var r = ne,
    l = ft.transition;
  try {
    (ft.transition = null), (ne = 1), Px(e, t, n, r);
  } finally {
    (ft.transition = l), (ne = r);
  }
  return null;
}
function Px(e, t, n, r) {
  do Nr();
  while (fn !== null);
  if (Z & 6) throw Error(A(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
    throw Error(A(177));
  (e.callbackNode = null), (e.callbackPriority = 0);
  var s = n.lanes | n.childLanes;
  if (
    (d0(e, s),
    e === je && ((ge = je = null), (_e = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      _s ||
      ((_s = !0),
      Pm(ro, function () {
        return Nr(), null;
      })),
    (s = (n.flags & 15990) !== 0),
    n.subtreeFlags & 15990 || s)
  ) {
    (s = ft.transition), (ft.transition = null);
    var i = ne;
    ne = 1;
    var a = Z;
    (Z |= 4),
      (Cc.current = null),
      bx(e, n),
      jm(n, e),
      Y0(Ka),
      (so = !!qa),
      (Ka = qa = null),
      (e.current = n),
      kx(n),
      n0(),
      (Z = a),
      (ne = i),
      (ft.transition = s);
  } else e.current = n;
  if (
    (_s && ((_s = !1), (fn = e), (jo = l)),
    (s = e.pendingLanes),
    s === 0 && (xn = null),
    s0(n.stateNode),
    Qe(e, pe()),
    t !== null)
  )
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      (l = t[n]), r(l.value, { componentStack: l.stack, digest: l.digest });
  if (Eo) throw ((Eo = !1), (e = hu), (hu = null), e);
  return (
    jo & 1 && e.tag !== 0 && Nr(),
    (s = e.pendingLanes),
    s & 1 ? (e === pu ? xl++ : ((xl = 0), (pu = e))) : (xl = 0),
    Tn(),
    null
  );
}
function Nr() {
  if (fn !== null) {
    var e = ap(jo),
      t = ft.transition,
      n = ne;
    try {
      if (((ft.transition = null), (ne = 16 > e ? 16 : e), fn === null))
        var r = !1;
      else {
        if (((e = fn), (fn = null), (jo = 0), Z & 6)) throw Error(A(331));
        var l = Z;
        for (Z |= 4, z = e.current; z !== null; ) {
          var s = z,
            i = s.child;
          if (z.flags & 16) {
            var a = s.deletions;
            if (a !== null) {
              for (var u = 0; u < a.length; u++) {
                var d = a[u];
                for (z = d; z !== null; ) {
                  var c = z;
                  switch (c.tag) {
                    case 0:
                    case 11:
                    case 15:
                      yl(8, c, s);
                  }
                  var f = c.child;
                  if (f !== null) (f.return = c), (z = f);
                  else
                    for (; z !== null; ) {
                      c = z;
                      var m = c.sibling,
                        y = c.return;
                      if ((xm(c), c === d)) {
                        z = null;
                        break;
                      }
                      if (m !== null) {
                        (m.return = y), (z = m);
                        break;
                      }
                      z = y;
                    }
                }
              }
              var v = s.alternate;
              if (v !== null) {
                var j = v.child;
                if (j !== null) {
                  v.child = null;
                  do {
                    var C = j.sibling;
                    (j.sibling = null), (j = C);
                  } while (j !== null);
                }
              }
              z = s;
            }
          }
          if (s.subtreeFlags & 2064 && i !== null) (i.return = s), (z = i);
          else
            e: for (; z !== null; ) {
              if (((s = z), s.flags & 2048))
                switch (s.tag) {
                  case 0:
                  case 11:
                  case 15:
                    yl(9, s, s.return);
                }
              var p = s.sibling;
              if (p !== null) {
                (p.return = s.return), (z = p);
                break e;
              }
              z = s.return;
            }
        }
        var h = e.current;
        for (z = h; z !== null; ) {
          i = z;
          var g = i.child;
          if (i.subtreeFlags & 2064 && g !== null) (g.return = i), (z = g);
          else
            e: for (i = h; z !== null; ) {
              if (((a = z), a.flags & 2048))
                try {
                  switch (a.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Xo(9, a);
                  }
                } catch (b) {
                  he(a, a.return, b);
                }
              if (a === i) {
                z = null;
                break e;
              }
              var x = a.sibling;
              if (x !== null) {
                (x.return = a.return), (z = x);
                break e;
              }
              z = a.return;
            }
        }
        if (
          ((Z = l), Tn(), Pt && typeof Pt.onPostCommitFiberRoot == "function")
        )
          try {
            Pt.onPostCommitFiberRoot($o, e);
          } catch {}
        r = !0;
      }
      return r;
    } finally {
      (ne = n), (ft.transition = t);
    }
  }
  return !1;
}
function Sf(e, t, n) {
  (t = Lr(n, t)),
    (t = am(e, t, 1)),
    (e = vn(e, t, 1)),
    (t = $e()),
    e !== null && (Ql(e, 1, t), Qe(e, t));
}
function he(e, t, n) {
  if (e.tag === 3) Sf(e, e, n);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        Sf(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == "function" ||
          (typeof r.componentDidCatch == "function" &&
            (xn === null || !xn.has(r)))
        ) {
          (e = Lr(n, e)),
            (e = um(t, e, 1)),
            (t = vn(t, e, 1)),
            (e = $e()),
            t !== null && (Ql(t, 1, e), Qe(t, e));
          break;
        }
      }
      t = t.return;
    }
}
function Ax(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t),
    (t = $e()),
    (e.pingedLanes |= e.suspendedLanes & n),
    je === e &&
      (_e & n) === n &&
      (ve === 4 || (ve === 3 && (_e & 130023424) === _e && 500 > pe() - bc)
        ? Vn(e, 0)
        : (wc |= n)),
    Qe(e, t);
}
function Rm(e, t) {
  t === 0 &&
    (e.mode & 1
      ? ((t = ys), (ys <<= 1), !(ys & 130023424) && (ys = 4194304))
      : (t = 1));
  var n = $e();
  (e = Gt(e, t)), e !== null && (Ql(e, t, n), Qe(e, n));
}
function Ox(e) {
  var t = e.memoizedState,
    n = 0;
  t !== null && (n = t.retryLane), Rm(e, n);
}
function Ix(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode,
        l = e.memoizedState;
      l !== null && (n = l.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(A(314));
  }
  r !== null && r.delete(t), Rm(e, n);
}
var Tm;
Tm = function (e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || Ke.current) qe = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128)) return (qe = !1), Ex(e, t, n);
      qe = !!(e.flags & 131072);
    }
  else (qe = !1), ie && t.flags & 1048576 && Ip(t, ho, t.index);
  switch (((t.lanes = 0), t.tag)) {
    case 2:
      var r = t.type;
      Us(e, t), (e = t.pendingProps);
      var l = Pr(t, Me.current);
      _r(t, n), (l = vc(null, t, r, e, l, n));
      var s = xc();
      return (
        (t.flags |= 1),
        typeof l == "object" &&
        l !== null &&
        typeof l.render == "function" &&
        l.$$typeof === void 0
          ? ((t.tag = 1),
            (t.memoizedState = null),
            (t.updateQueue = null),
            Ge(r) ? ((s = !0), co(t)) : (s = !1),
            (t.memoizedState =
              l.state !== null && l.state !== void 0 ? l.state : null),
            hc(t),
            (l.updater = Qo),
            (t.stateNode = l),
            (l._reactInternals = t),
            nu(t, r, e, n),
            (t = su(null, t, r, !0, s, n)))
          : ((t.tag = 0), ie && s && oc(t), Be(null, t, l, n), (t = t.child)),
        t
      );
    case 16:
      r = t.elementType;
      e: {
        switch (
          (Us(e, t),
          (e = t.pendingProps),
          (l = r._init),
          (r = l(r._payload)),
          (t.type = r),
          (l = t.tag = Mx(r)),
          (e = xt(r, e)),
          l)
        ) {
          case 0:
            t = lu(null, t, r, e, n);
            break e;
          case 1:
            t = cf(null, t, r, e, n);
            break e;
          case 11:
            t = af(null, t, r, e, n);
            break e;
          case 14:
            t = uf(null, t, r, xt(r.type, e), n);
            break e;
        }
        throw Error(A(306, r, ""));
      }
      return t;
    case 0:
      return (
        (r = t.type),
        (l = t.pendingProps),
        (l = t.elementType === r ? l : xt(r, l)),
        lu(e, t, r, l, n)
      );
    case 1:
      return (
        (r = t.type),
        (l = t.pendingProps),
        (l = t.elementType === r ? l : xt(r, l)),
        cf(e, t, r, l, n)
      );
    case 3:
      e: {
        if ((hm(t), e === null)) throw Error(A(387));
        (r = t.pendingProps),
          (s = t.memoizedState),
          (l = s.element),
          Bp(e, t),
          go(t, r, null, n);
        var i = t.memoizedState;
        if (((r = i.element), s.isDehydrated))
          if (
            ((s = {
              element: r,
              isDehydrated: !1,
              cache: i.cache,
              pendingSuspenseBoundaries: i.pendingSuspenseBoundaries,
              transitions: i.transitions,
            }),
            (t.updateQueue.baseState = s),
            (t.memoizedState = s),
            t.flags & 256)
          ) {
            (l = Lr(Error(A(423)), t)), (t = df(e, t, r, n, l));
            break e;
          } else if (r !== l) {
            (l = Lr(Error(A(424)), t)), (t = df(e, t, r, n, l));
            break e;
          } else
            for (
              Ze = yn(t.stateNode.containerInfo.firstChild),
                tt = t,
                ie = !0,
                Et = null,
                n = zp(t, null, r, n),
                t.child = n;
              n;

            )
              (n.flags = (n.flags & -3) | 4096), (n = n.sibling);
        else {
          if ((Ar(), r === l)) {
            t = Qt(e, t, n);
            break e;
          }
          Be(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return (
        Up(t),
        e === null && Za(t),
        (r = t.type),
        (l = t.pendingProps),
        (s = e !== null ? e.memoizedProps : null),
        (i = l.children),
        Ga(r, l) ? (i = null) : s !== null && Ga(r, s) && (t.flags |= 32),
        fm(e, t),
        Be(e, t, i, n),
        t.child
      );
    case 6:
      return e === null && Za(t), null;
    case 13:
      return pm(e, t, n);
    case 4:
      return (
        pc(t, t.stateNode.containerInfo),
        (r = t.pendingProps),
        e === null ? (t.child = Or(t, null, r, n)) : Be(e, t, r, n),
        t.child
      );
    case 11:
      return (
        (r = t.type),
        (l = t.pendingProps),
        (l = t.elementType === r ? l : xt(r, l)),
        af(e, t, r, l, n)
      );
    case 7:
      return Be(e, t, t.pendingProps, n), t.child;
    case 8:
      return Be(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return Be(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (
          ((r = t.type._context),
          (l = t.pendingProps),
          (s = t.memoizedProps),
          (i = l.value),
          re(po, r._currentValue),
          (r._currentValue = i),
          s !== null)
        )
          if (bt(s.value, i)) {
            if (s.children === l.children && !Ke.current) {
              t = Qt(e, t, n);
              break e;
            }
          } else
            for (s = t.child, s !== null && (s.return = t); s !== null; ) {
              var a = s.dependencies;
              if (a !== null) {
                i = s.child;
                for (var u = a.firstContext; u !== null; ) {
                  if (u.context === r) {
                    if (s.tag === 1) {
                      (u = Ht(-1, n & -n)), (u.tag = 2);
                      var d = s.updateQueue;
                      if (d !== null) {
                        d = d.shared;
                        var c = d.pending;
                        c === null
                          ? (u.next = u)
                          : ((u.next = c.next), (c.next = u)),
                          (d.pending = u);
                      }
                    }
                    (s.lanes |= n),
                      (u = s.alternate),
                      u !== null && (u.lanes |= n),
                      eu(s.return, n, t),
                      (a.lanes |= n);
                    break;
                  }
                  u = u.next;
                }
              } else if (s.tag === 10) i = s.type === t.type ? null : s.child;
              else if (s.tag === 18) {
                if (((i = s.return), i === null)) throw Error(A(341));
                (i.lanes |= n),
                  (a = i.alternate),
                  a !== null && (a.lanes |= n),
                  eu(i, n, t),
                  (i = s.sibling);
              } else i = s.child;
              if (i !== null) i.return = s;
              else
                for (i = s; i !== null; ) {
                  if (i === t) {
                    i = null;
                    break;
                  }
                  if (((s = i.sibling), s !== null)) {
                    (s.return = i.return), (i = s);
                    break;
                  }
                  i = i.return;
                }
              s = i;
            }
        Be(e, t, l.children, n), (t = t.child);
      }
      return t;
    case 9:
      return (
        (l = t.type),
        (r = t.pendingProps.children),
        _r(t, n),
        (l = ht(l)),
        (r = r(l)),
        (t.flags |= 1),
        Be(e, t, r, n),
        t.child
      );
    case 14:
      return (
        (r = t.type),
        (l = xt(r, t.pendingProps)),
        (l = xt(r.type, l)),
        uf(e, t, r, l, n)
      );
    case 15:
      return cm(e, t, t.type, t.pendingProps, n);
    case 17:
      return (
        (r = t.type),
        (l = t.pendingProps),
        (l = t.elementType === r ? l : xt(r, l)),
        Us(e, t),
        (t.tag = 1),
        Ge(r) ? ((e = !0), co(t)) : (e = !1),
        _r(t, n),
        im(t, r, l),
        nu(t, r, l, n),
        su(null, t, r, !0, e, n)
      );
    case 19:
      return mm(e, t, n);
    case 22:
      return dm(e, t, n);
  }
  throw Error(A(156, t.tag));
};
function Pm(e, t) {
  return lp(e, t);
}
function Lx(e, t, n, r) {
  (this.tag = e),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = t),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = r),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null);
}
function dt(e, t, n, r) {
  return new Lx(e, t, n, r);
}
function Rc(e) {
  return (e = e.prototype), !(!e || !e.isReactComponent);
}
function Mx(e) {
  if (typeof e == "function") return Rc(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === Gu)) return 11;
    if (e === Qu) return 14;
  }
  return 2;
}
function En(e, t) {
  var n = e.alternate;
  return (
    n === null
      ? ((n = dt(e.tag, t, e.key, e.mode)),
        (n.elementType = e.elementType),
        (n.type = e.type),
        (n.stateNode = e.stateNode),
        (n.alternate = e),
        (e.alternate = n))
      : ((n.pendingProps = t),
        (n.type = e.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = e.flags & 14680064),
    (n.childLanes = e.childLanes),
    (n.lanes = e.lanes),
    (n.child = e.child),
    (n.memoizedProps = e.memoizedProps),
    (n.memoizedState = e.memoizedState),
    (n.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (n.dependencies =
      t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
    (n.sibling = e.sibling),
    (n.index = e.index),
    (n.ref = e.ref),
    n
  );
}
function Ws(e, t, n, r, l, s) {
  var i = 2;
  if (((r = e), typeof e == "function")) Rc(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else
    e: switch (e) {
      case fr:
        return Wn(n.children, l, s, t);
      case Ku:
        (i = 8), (l |= 8);
        break;
      case ka:
        return (
          (e = dt(12, n, t, l | 2)), (e.elementType = ka), (e.lanes = s), e
        );
      case _a:
        return (e = dt(13, n, t, l)), (e.elementType = _a), (e.lanes = s), e;
      case Na:
        return (e = dt(19, n, t, l)), (e.elementType = Na), (e.lanes = s), e;
      case Uh:
        return Jo(n, l, s, t);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case Fh:
              i = 10;
              break e;
            case Bh:
              i = 9;
              break e;
            case Gu:
              i = 11;
              break e;
            case Qu:
              i = 14;
              break e;
            case on:
              (i = 16), (r = null);
              break e;
          }
        throw Error(A(130, e == null ? e : typeof e, ""));
    }
  return (
    (t = dt(i, n, t, l)), (t.elementType = e), (t.type = r), (t.lanes = s), t
  );
}
function Wn(e, t, n, r) {
  return (e = dt(7, e, r, t)), (e.lanes = n), e;
}
function Jo(e, t, n, r) {
  return (
    (e = dt(22, e, r, t)),
    (e.elementType = Uh),
    (e.lanes = n),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function la(e, t, n) {
  return (e = dt(6, e, null, t)), (e.lanes = n), e;
}
function sa(e, t, n) {
  return (
    (t = dt(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = n),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function Dx(e, t, n, r, l) {
  (this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = Fi(0)),
    (this.expirationTimes = Fi(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = Fi(0)),
    (this.identifierPrefix = r),
    (this.onRecoverableError = l),
    (this.mutableSourceEagerHydrationData = null);
}
function Tc(e, t, n, r, l, s, i, a, u) {
  return (
    (e = new Dx(e, t, n, a, u)),
    t === 1 ? ((t = 1), s === !0 && (t |= 8)) : (t = 0),
    (s = dt(3, null, null, t)),
    (e.current = s),
    (s.stateNode = e),
    (s.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    hc(s),
    e
  );
}
function zx(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: dr,
    key: r == null ? null : "" + r,
    children: e,
    containerInfo: t,
    implementation: n,
  };
}
function Am(e) {
  if (!e) return bn;
  e = e._reactInternals;
  e: {
    if (sr(e) !== e || e.tag !== 1) throw Error(A(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Ge(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(A(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Ge(n)) return Ap(e, n, t);
  }
  return t;
}
function Om(e, t, n, r, l, s, i, a, u) {
  return (
    (e = Tc(n, r, !0, e, l, s, i, a, u)),
    (e.context = Am(null)),
    (n = e.current),
    (r = $e()),
    (l = Sn(n)),
    (s = Ht(r, l)),
    (s.callback = t ?? null),
    vn(n, s, l),
    (e.current.lanes = l),
    Ql(e, l, r),
    Qe(e, r),
    e
  );
}
function Zo(e, t, n, r) {
  var l = t.current,
    s = $e(),
    i = Sn(l);
  return (
    (n = Am(n)),
    t.context === null ? (t.context = n) : (t.pendingContext = n),
    (t = Ht(s, i)),
    (t.payload = { element: e }),
    (r = r === void 0 ? null : r),
    r !== null && (t.callback = r),
    (e = vn(l, t, i)),
    e !== null && (wt(e, l, i, s), zs(e, l, i)),
    i
  );
}
function wo(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Ef(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Pc(e, t) {
  Ef(e, t), (e = e.alternate) && Ef(e, t);
}
function Fx() {
  return null;
}
var Im =
  typeof reportError == "function"
    ? reportError
    : function (e) {
        console.error(e);
      };
function Ac(e) {
  this._internalRoot = e;
}
ei.prototype.render = Ac.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(A(409));
  Zo(e, t, null, null);
};
ei.prototype.unmount = Ac.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Jn(function () {
      Zo(null, e, null, null);
    }),
      (t[Kt] = null);
  }
};
function ei(e) {
  this._internalRoot = e;
}
ei.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = dp();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < un.length && t !== 0 && t < un[n].priority; n++);
    un.splice(n, 0, e), n === 0 && hp(e);
  }
};
function Oc(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function ti(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
  );
}
function jf() {}
function Bx(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var s = r;
      r = function () {
        var d = wo(i);
        s.call(d);
      };
    }
    var i = Om(t, r, e, 0, null, !1, !1, "", jf);
    return (
      (e._reactRootContainer = i),
      (e[Kt] = i.current),
      Pl(e.nodeType === 8 ? e.parentNode : e),
      Jn(),
      i
    );
  }
  for (; (l = e.lastChild); ) e.removeChild(l);
  if (typeof r == "function") {
    var a = r;
    r = function () {
      var d = wo(u);
      a.call(d);
    };
  }
  var u = Tc(e, 0, !1, null, null, !1, !1, "", jf);
  return (
    (e._reactRootContainer = u),
    (e[Kt] = u.current),
    Pl(e.nodeType === 8 ? e.parentNode : e),
    Jn(function () {
      Zo(t, u, n, r);
    }),
    u
  );
}
function ni(e, t, n, r, l) {
  var s = n._reactRootContainer;
  if (s) {
    var i = s;
    if (typeof l == "function") {
      var a = l;
      l = function () {
        var u = wo(i);
        a.call(u);
      };
    }
    Zo(t, i, e, l);
  } else i = Bx(n, t, e, l, r);
  return wo(i);
}
up = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = il(t.pendingLanes);
        n !== 0 &&
          (Ju(t, n | 1), Qe(t, pe()), !(Z & 6) && ((Mr = pe() + 500), Tn()));
      }
      break;
    case 13:
      Jn(function () {
        var r = Gt(e, 1);
        if (r !== null) {
          var l = $e();
          wt(r, e, 1, l);
        }
      }),
        Pc(e, 1);
  }
};
Zu = function (e) {
  if (e.tag === 13) {
    var t = Gt(e, 134217728);
    if (t !== null) {
      var n = $e();
      wt(t, e, 134217728, n);
    }
    Pc(e, 134217728);
  }
};
cp = function (e) {
  if (e.tag === 13) {
    var t = Sn(e),
      n = Gt(e, t);
    if (n !== null) {
      var r = $e();
      wt(n, e, t, r);
    }
    Pc(e, t);
  }
};
dp = function () {
  return ne;
};
fp = function (e, t) {
  var n = ne;
  try {
    return (ne = e), t();
  } finally {
    ne = n;
  }
};
za = function (e, t, n) {
  switch (t) {
    case "input":
      if ((Pa(e, n), (t = n.name), n.type === "radio" && t != null)) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (
          n = n.querySelectorAll(
            "input[name=" + JSON.stringify("" + t) + '][type="radio"]'
          ),
            t = 0;
          t < n.length;
          t++
        ) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = qo(r);
            if (!l) throw Error(A(90));
            Vh(r), Pa(r, l);
          }
        }
      }
      break;
    case "textarea":
      Hh(e, n);
      break;
    case "select":
      (t = n.value), t != null && Cr(e, !!n.multiple, t, !1);
  }
};
Jh = kc;
Zh = Jn;
var Ux = { usingClientEntryPoint: !1, Events: [Yl, gr, qo, Xh, Yh, kc] },
  tl = {
    findFiberByHostInstance: Fn,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom",
  },
  $x = {
    bundleType: tl.bundleType,
    version: tl.version,
    rendererPackageName: tl.rendererPackageName,
    rendererConfig: tl.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: Jt.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return (e = np(e)), e === null ? null : e.stateNode;
    },
    findFiberByHostInstance: tl.findFiberByHostInstance || Fx,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Ns = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Ns.isDisabled && Ns.supportsFiber)
    try {
      ($o = Ns.inject($x)), (Pt = Ns);
    } catch {}
}
rt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Ux;
rt.createPortal = function (e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Oc(t)) throw Error(A(200));
  return zx(e, t, null, n);
};
rt.createRoot = function (e, t) {
  if (!Oc(e)) throw Error(A(299));
  var n = !1,
    r = "",
    l = Im;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (n = !0),
      t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (l = t.onRecoverableError)),
    (t = Tc(e, 1, !1, null, null, n, !1, r, l)),
    (e[Kt] = t.current),
    Pl(e.nodeType === 8 ? e.parentNode : e),
    new Ac(t)
  );
};
rt.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function"
      ? Error(A(188))
      : ((e = Object.keys(e).join(",")), Error(A(268, e)));
  return (e = np(t)), (e = e === null ? null : e.stateNode), e;
};
rt.flushSync = function (e) {
  return Jn(e);
};
rt.hydrate = function (e, t, n) {
  if (!ti(t)) throw Error(A(200));
  return ni(null, e, t, !0, n);
};
rt.hydrateRoot = function (e, t, n) {
  if (!Oc(e)) throw Error(A(405));
  var r = (n != null && n.hydratedSources) || null,
    l = !1,
    s = "",
    i = Im;
  if (
    (n != null &&
      (n.unstable_strictMode === !0 && (l = !0),
      n.identifierPrefix !== void 0 && (s = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (i = n.onRecoverableError)),
    (t = Om(t, null, e, 1, n ?? null, l, !1, s, i)),
    (e[Kt] = t.current),
    Pl(e),
    r)
  )
    for (e = 0; e < r.length; e++)
      (n = r[e]),
        (l = n._getVersion),
        (l = l(n._source)),
        t.mutableSourceEagerHydrationData == null
          ? (t.mutableSourceEagerHydrationData = [n, l])
          : t.mutableSourceEagerHydrationData.push(n, l);
  return new ei(t);
};
rt.render = function (e, t, n) {
  if (!ti(t)) throw Error(A(200));
  return ni(null, e, t, !1, n);
};
rt.unmountComponentAtNode = function (e) {
  if (!ti(e)) throw Error(A(40));
  return e._reactRootContainer
    ? (Jn(function () {
        ni(null, null, e, !1, function () {
          (e._reactRootContainer = null), (e[Kt] = null);
        });
      }),
      !0)
    : !1;
};
rt.unstable_batchedUpdates = kc;
rt.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
  if (!ti(n)) throw Error(A(200));
  if (e == null || e._reactInternals === void 0) throw Error(A(38));
  return ni(e, t, n, !1, r);
};
rt.version = "18.3.1-next-f1338f8080-20240426";
function Lm() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Lm);
    } catch (e) {
      console.error(e);
    }
}
Lm(), (Lh.exports = rt);
var Vx = Lh.exports,
  Cf = Vx;
(wa.createRoot = Cf.createRoot), (wa.hydrateRoot = Cf.hydrateRoot);
var Mm = { exports: {} },
  Dm = {};
/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Zl = S;
function Wx(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var Hx = typeof Object.is == "function" ? Object.is : Wx,
  qx = Zl.useSyncExternalStore,
  Kx = Zl.useRef,
  Gx = Zl.useEffect,
  Qx = Zl.useMemo,
  Xx = Zl.useDebugValue;
Dm.useSyncExternalStoreWithSelector = function (e, t, n, r, l) {
  var s = Kx(null);
  if (s.current === null) {
    var i = { hasValue: !1, value: null };
    s.current = i;
  } else i = s.current;
  s = Qx(
    function () {
      function u(y) {
        if (!d) {
          if (((d = !0), (c = y), (y = r(y)), l !== void 0 && i.hasValue)) {
            var v = i.value;
            if (l(v, y)) return (f = v);
          }
          return (f = y);
        }
        if (((v = f), Hx(c, y))) return v;
        var j = r(y);
        return l !== void 0 && l(v, j) ? ((c = y), v) : ((c = y), (f = j));
      }
      var d = !1,
        c,
        f,
        m = n === void 0 ? null : n;
      return [
        function () {
          return u(t());
        },
        m === null
          ? void 0
          : function () {
              return u(m());
            },
      ];
    },
    [t, n, r, l]
  );
  var a = qx(e, s[0], s[1]);
  return (
    Gx(
      function () {
        (i.hasValue = !0), (i.value = a);
      },
      [a]
    ),
    Xx(a),
    a
  );
};
Mm.exports = Dm;
var Yx = Mm.exports;
function Jx(e) {
  e();
}
function Zx() {
  let e = null,
    t = null;
  return {
    clear() {
      (e = null), (t = null);
    },
    notify() {
      Jx(() => {
        let n = e;
        for (; n; ) n.callback(), (n = n.next);
      });
    },
    get() {
      const n = [];
      let r = e;
      for (; r; ) n.push(r), (r = r.next);
      return n;
    },
    subscribe(n) {
      let r = !0;
      const l = (t = { callback: n, next: null, prev: t });
      return (
        l.prev ? (l.prev.next = l) : (e = l),
        function () {
          !r ||
            e === null ||
            ((r = !1),
            l.next ? (l.next.prev = l.prev) : (t = l.prev),
            l.prev ? (l.prev.next = l.next) : (e = l.next));
        }
      );
    },
  };
}
var wf = { notify() {}, get: () => [] };
function e1(e, t) {
  let n,
    r = wf,
    l = 0,
    s = !1;
  function i(j) {
    c();
    const C = r.subscribe(j);
    let p = !1;
    return () => {
      p || ((p = !0), C(), f());
    };
  }
  function a() {
    r.notify();
  }
  function u() {
    v.onStateChange && v.onStateChange();
  }
  function d() {
    return s;
  }
  function c() {
    l++, n || ((n = e.subscribe(u)), (r = Zx()));
  }
  function f() {
    l--, n && l === 0 && (n(), (n = void 0), r.clear(), (r = wf));
  }
  function m() {
    s || ((s = !0), c());
  }
  function y() {
    s && ((s = !1), f());
  }
  const v = {
    addNestedSub: i,
    notifyNestedSubs: a,
    handleChangeWrapper: u,
    isSubscribed: d,
    trySubscribe: m,
    tryUnsubscribe: y,
    getListeners: () => r,
  };
  return v;
}
var t1 = () =>
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u",
  n1 = t1(),
  r1 = () => typeof navigator < "u" && navigator.product === "ReactNative",
  l1 = r1(),
  s1 = () => (n1 || l1 ? S.useLayoutEffect : S.useEffect),
  o1 = s1(),
  oa = Symbol.for("react-redux-context"),
  ia = typeof globalThis < "u" ? globalThis : {};
function i1() {
  if (!S.createContext) return {};
  const e = ia[oa] ?? (ia[oa] = new Map());
  let t = e.get(S.createContext);
  return t || ((t = S.createContext(null)), e.set(S.createContext, t)), t;
}
var kn = i1();
function a1(e) {
  const { children: t, context: n, serverState: r, store: l } = e,
    s = S.useMemo(() => {
      const u = e1(l);
      return {
        store: l,
        subscription: u,
        getServerState: r ? () => r : void 0,
      };
    }, [l, r]),
    i = S.useMemo(() => l.getState(), [l]);
  o1(() => {
    const { subscription: u } = s;
    return (
      (u.onStateChange = u.notifyNestedSubs),
      u.trySubscribe(),
      i !== l.getState() && u.notifyNestedSubs(),
      () => {
        u.tryUnsubscribe(), (u.onStateChange = void 0);
      }
    );
  }, [s, i]);
  const a = n || kn;
  return S.createElement(a.Provider, { value: s }, t);
}
var u1 = a1;
function Ic(e = kn) {
  return function () {
    return S.useContext(e);
  };
}
var zm = Ic();
function Fm(e = kn) {
  const t = e === kn ? zm : Ic(e),
    n = () => {
      const { store: r } = t();
      return r;
    };
  return Object.assign(n, { withTypes: () => n }), n;
}
var c1 = Fm();
function d1(e = kn) {
  const t = e === kn ? c1 : Fm(e),
    n = () => t().dispatch;
  return Object.assign(n, { withTypes: () => n }), n;
}
var xe = d1(),
  f1 = (e, t) => e === t;
function h1(e = kn) {
  const t = e === kn ? zm : Ic(e),
    n = (r, l = {}) => {
      const { equalityFn: s = f1 } =
          typeof l == "function" ? { equalityFn: l } : l,
        i = t(),
        { store: a, subscription: u, getServerState: d } = i;
      S.useRef(!0);
      const c = S.useCallback(
          {
            [r.name](m) {
              return r(m);
            },
          }[r.name],
          [r]
        ),
        f = Yx.useSyncExternalStoreWithSelector(
          u.addNestedSub,
          a.getState,
          d || a.getState,
          c,
          s
        );
      return S.useDebugValue(f), f;
    };
  return Object.assign(n, { withTypes: () => n }), n;
}
var Q = h1();
function be(e) {
  return `Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var p1 = (typeof Symbol == "function" && Symbol.observable) || "@@observable",
  bf = p1,
  aa = () => Math.random().toString(36).substring(7).split("").join("."),
  m1 = {
    INIT: `@@redux/INIT${aa()}`,
    REPLACE: `@@redux/REPLACE${aa()}`,
    PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${aa()}`,
  },
  bo = m1;
function Lc(e) {
  if (typeof e != "object" || e === null) return !1;
  let t = e;
  for (; Object.getPrototypeOf(t) !== null; ) t = Object.getPrototypeOf(t);
  return Object.getPrototypeOf(e) === t || Object.getPrototypeOf(e) === null;
}
function Bm(e, t, n) {
  if (typeof e != "function") throw new Error(be(2));
  if (
    (typeof t == "function" && typeof n == "function") ||
    (typeof n == "function" && typeof arguments[3] == "function")
  )
    throw new Error(be(0));
  if (
    (typeof t == "function" && typeof n > "u" && ((n = t), (t = void 0)),
    typeof n < "u")
  ) {
    if (typeof n != "function") throw new Error(be(1));
    return n(Bm)(e, t);
  }
  let r = e,
    l = t,
    s = new Map(),
    i = s,
    a = 0,
    u = !1;
  function d() {
    i === s &&
      ((i = new Map()),
      s.forEach((C, p) => {
        i.set(p, C);
      }));
  }
  function c() {
    if (u) throw new Error(be(3));
    return l;
  }
  function f(C) {
    if (typeof C != "function") throw new Error(be(4));
    if (u) throw new Error(be(5));
    let p = !0;
    d();
    const h = a++;
    return (
      i.set(h, C),
      function () {
        if (p) {
          if (u) throw new Error(be(6));
          (p = !1), d(), i.delete(h), (s = null);
        }
      }
    );
  }
  function m(C) {
    if (!Lc(C)) throw new Error(be(7));
    if (typeof C.type > "u") throw new Error(be(8));
    if (typeof C.type != "string") throw new Error(be(17));
    if (u) throw new Error(be(9));
    try {
      (u = !0), (l = r(l, C));
    } finally {
      u = !1;
    }
    return (
      (s = i).forEach((h) => {
        h();
      }),
      C
    );
  }
  function y(C) {
    if (typeof C != "function") throw new Error(be(10));
    (r = C), m({ type: bo.REPLACE });
  }
  function v() {
    const C = f;
    return {
      subscribe(p) {
        if (typeof p != "object" || p === null) throw new Error(be(11));
        function h() {
          const x = p;
          x.next && x.next(c());
        }
        return h(), { unsubscribe: C(h) };
      },
      [bf]() {
        return this;
      },
    };
  }
  return (
    m({ type: bo.INIT }),
    { dispatch: m, subscribe: f, getState: c, replaceReducer: y, [bf]: v }
  );
}
function g1(e) {
  Object.keys(e).forEach((t) => {
    const n = e[t];
    if (typeof n(void 0, { type: bo.INIT }) > "u") throw new Error(be(12));
    if (typeof n(void 0, { type: bo.PROBE_UNKNOWN_ACTION() }) > "u")
      throw new Error(be(13));
  });
}
function Um(e) {
  const t = Object.keys(e),
    n = {};
  for (let s = 0; s < t.length; s++) {
    const i = t[s];
    typeof e[i] == "function" && (n[i] = e[i]);
  }
  const r = Object.keys(n);
  let l;
  try {
    g1(n);
  } catch (s) {
    l = s;
  }
  return function (i = {}, a) {
    if (l) throw l;
    let u = !1;
    const d = {};
    for (let c = 0; c < r.length; c++) {
      const f = r[c],
        m = n[f],
        y = i[f],
        v = m(y, a);
      if (typeof v > "u") throw (a && a.type, new Error(be(14)));
      (d[f] = v), (u = u || v !== y);
    }
    return (u = u || r.length !== Object.keys(i).length), u ? d : i;
  };
}
function ko(...e) {
  return e.length === 0
    ? (t) => t
    : e.length === 1
    ? e[0]
    : e.reduce(
        (t, n) =>
          (...r) =>
            t(n(...r))
      );
}
function y1(...e) {
  return (t) => (n, r) => {
    const l = t(n, r);
    let s = () => {
      throw new Error(be(15));
    };
    const i = { getState: l.getState, dispatch: (u, ...d) => s(u, ...d) },
      a = e.map((u) => u(i));
    return (s = ko(...a)(l.dispatch)), { ...l, dispatch: s };
  };
}
function v1(e) {
  return Lc(e) && "type" in e && typeof e.type == "string";
}
var $m = Symbol.for("immer-nothing"),
  kf = Symbol.for("immer-draftable"),
  De = Symbol.for("immer-state");
function jt(e, ...t) {
  throw new Error(
    `[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`
  );
}
var et = Object,
  Dr = et.getPrototypeOf,
  _o = "constructor",
  ri = "prototype",
  yu = "configurable",
  No = "enumerable",
  Hs = "writable",
  Bl = "value",
  Xt = (e) => !!e && !!e[De];
function mt(e) {
  var t;
  return e
    ? Vm(e) ||
        si(e) ||
        !!e[kf] ||
        !!((t = e[_o]) != null && t[kf]) ||
        oi(e) ||
        ii(e)
    : !1;
}
var x1 = et[ri][_o].toString(),
  _f = new WeakMap();
function Vm(e) {
  if (!e || !Mc(e)) return !1;
  const t = Dr(e);
  if (t === null || t === et[ri]) return !0;
  const n = et.hasOwnProperty.call(t, _o) && t[_o];
  if (n === Object) return !0;
  if (!ur(n)) return !1;
  let r = _f.get(n);
  return (
    r === void 0 && ((r = Function.toString.call(n)), _f.set(n, r)), r === x1
  );
}
function li(e, t, n = !0) {
  es(e) === 0
    ? (n ? Reflect.ownKeys(e) : et.keys(e)).forEach((l) => {
        t(l, e[l], e);
      })
    : e.forEach((r, l) => t(l, r, e));
}
function es(e) {
  const t = e[De];
  return t ? t.type_ : si(e) ? 1 : oi(e) ? 2 : ii(e) ? 3 : 0;
}
var ua = (e, t, n = es(e)) =>
    n === 2 ? e.has(t) : et[ri].hasOwnProperty.call(e, t),
  vu = (e, t, n = es(e)) => (n === 2 ? e.get(t) : e[t]),
  Ro = (e, t, n, r = es(e)) => {
    r === 2 ? e.set(t, n) : r === 3 ? e.add(n) : (e[t] = n);
  };
function S1(e, t) {
  return e === t ? e !== 0 || 1 / e === 1 / t : e !== e && t !== t;
}
var si = Array.isArray,
  oi = (e) => e instanceof Map,
  ii = (e) => e instanceof Set,
  Mc = (e) => typeof e == "object",
  ur = (e) => typeof e == "function",
  ca = (e) => typeof e == "boolean";
function E1(e) {
  const t = +e;
  return Number.isInteger(t) && String(t) === e;
}
var Ut = (e) => e.copy_ || e.base_,
  Dc = (e) => (e.modified_ ? e.copy_ : e.base_);
function xu(e, t) {
  if (oi(e)) return new Map(e);
  if (ii(e)) return new Set(e);
  if (si(e)) return Array[ri].slice.call(e);
  const n = Vm(e);
  if (t === !0 || (t === "class_only" && !n)) {
    const r = et.getOwnPropertyDescriptors(e);
    delete r[De];
    let l = Reflect.ownKeys(r);
    for (let s = 0; s < l.length; s++) {
      const i = l[s],
        a = r[i];
      a[Hs] === !1 && ((a[Hs] = !0), (a[yu] = !0)),
        (a.get || a.set) &&
          (r[i] = { [yu]: !0, [Hs]: !0, [No]: a[No], [Bl]: e[i] });
    }
    return et.create(Dr(e), r);
  } else {
    const r = Dr(e);
    if (r !== null && n) return { ...e };
    const l = et.create(r);
    return et.assign(l, e);
  }
}
function zc(e, t = !1) {
  return (
    ai(e) ||
      Xt(e) ||
      !mt(e) ||
      (es(e) > 1 &&
        et.defineProperties(e, { set: Rs, add: Rs, clear: Rs, delete: Rs }),
      et.freeze(e),
      t &&
        li(
          e,
          (n, r) => {
            zc(r, !0);
          },
          !1
        )),
    e
  );
}
function j1() {
  jt(2);
}
var Rs = { [Bl]: j1 };
function ai(e) {
  return e === null || !Mc(e) ? !0 : et.isFrozen(e);
}
var To = "MapSet",
  Su = "Patches",
  Nf = "ArrayMethods",
  Wm = {};
function Zn(e) {
  const t = Wm[e];
  return t || jt(0, e), t;
}
var Rf = (e) => !!Wm[e],
  Ul,
  Hm = () => Ul,
  C1 = (e, t) => ({
    drafts_: [],
    parent_: e,
    immer_: t,
    canAutoFreeze_: !0,
    unfinalizedDrafts_: 0,
    handledSet_: new Set(),
    processedForPatches_: new Set(),
    mapSetPlugin_: Rf(To) ? Zn(To) : void 0,
    arrayMethodsPlugin_: Rf(Nf) ? Zn(Nf) : void 0,
  });
function Tf(e, t) {
  t &&
    ((e.patchPlugin_ = Zn(Su)),
    (e.patches_ = []),
    (e.inversePatches_ = []),
    (e.patchListener_ = t));
}
function Eu(e) {
  ju(e), e.drafts_.forEach(w1), (e.drafts_ = null);
}
function ju(e) {
  e === Ul && (Ul = e.parent_);
}
var Pf = (e) => (Ul = C1(Ul, e));
function w1(e) {
  const t = e[De];
  t.type_ === 0 || t.type_ === 1 ? t.revoke_() : (t.revoked_ = !0);
}
function Af(e, t) {
  t.unfinalizedDrafts_ = t.drafts_.length;
  const n = t.drafts_[0];
  if (e !== void 0 && e !== n) {
    n[De].modified_ && (Eu(t), jt(4)), mt(e) && (e = Of(t, e));
    const { patchPlugin_: l } = t;
    l && l.generateReplacementPatches_(n[De].base_, e, t);
  } else e = Of(t, n);
  return (
    b1(t, e, !0),
    Eu(t),
    t.patches_ && t.patchListener_(t.patches_, t.inversePatches_),
    e !== $m ? e : void 0
  );
}
function Of(e, t) {
  if (ai(t)) return t;
  const n = t[De];
  if (!n) return Po(t, e.handledSet_, e);
  if (!ui(n, e)) return t;
  if (!n.modified_) return n.base_;
  if (!n.finalized_) {
    const { callbacks_: r } = n;
    if (r) for (; r.length > 0; ) r.pop()(e);
    Gm(n, e);
  }
  return n.copy_;
}
function b1(e, t, n = !1) {
  !e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && zc(t, n);
}
function qm(e) {
  (e.finalized_ = !0), e.scope_.unfinalizedDrafts_--;
}
var ui = (e, t) => e.scope_ === t,
  k1 = [];
function Km(e, t, n, r) {
  const l = Ut(e),
    s = e.type_;
  if (r !== void 0 && vu(l, r, s) === t) {
    Ro(l, r, n, s);
    return;
  }
  if (!e.draftLocations_) {
    const a = (e.draftLocations_ = new Map());
    li(l, (u, d) => {
      if (Xt(d)) {
        const c = a.get(d) || [];
        c.push(u), a.set(d, c);
      }
    });
  }
  const i = e.draftLocations_.get(t) ?? k1;
  for (const a of i) Ro(l, a, n, s);
}
function _1(e, t, n) {
  e.callbacks_.push(function (l) {
    var a;
    const s = t;
    if (!s || !ui(s, l)) return;
    (a = l.mapSetPlugin_) == null || a.fixSetContents(s);
    const i = Dc(s);
    Km(e, s.draft_ ?? s, i, n), Gm(s, l);
  });
}
function Gm(e, t) {
  var r;
  if (
    e.modified_ &&
    !e.finalized_ &&
    (e.type_ === 3 ||
      (e.type_ === 1 && e.allIndicesReassigned_) ||
      (((r = e.assigned_) == null ? void 0 : r.size) ?? 0) > 0)
  ) {
    const { patchPlugin_: l } = t;
    if (l) {
      const s = l.getPath(e);
      s && l.generatePatches_(e, s, t);
    }
    qm(e);
  }
}
function N1(e, t, n) {
  const { scope_: r } = e;
  if (Xt(n)) {
    const l = n[De];
    ui(l, r) &&
      l.callbacks_.push(function () {
        qs(e);
        const i = Dc(l);
        Km(e, n, i, t);
      });
  } else
    mt(n) &&
      e.callbacks_.push(function () {
        const s = Ut(e);
        e.type_ === 3
          ? s.has(n) && Po(n, r.handledSet_, r)
          : vu(s, t, e.type_) === n &&
            r.drafts_.length > 1 &&
            (e.assigned_.get(t) ?? !1) === !0 &&
            e.copy_ &&
            Po(vu(e.copy_, t, e.type_), r.handledSet_, r);
      });
}
function Po(e, t, n) {
  return (
    (!n.immer_.autoFreeze_ && n.unfinalizedDrafts_ < 1) ||
      Xt(e) ||
      t.has(e) ||
      !mt(e) ||
      ai(e) ||
      (t.add(e),
      li(e, (r, l) => {
        if (Xt(l)) {
          const s = l[De];
          if (ui(s, n)) {
            const i = Dc(s);
            Ro(e, r, i, e.type_), qm(s);
          }
        } else mt(l) && Po(l, t, n);
      })),
    e
  );
}
function R1(e, t) {
  const n = si(e),
    r = {
      type_: n ? 1 : 0,
      scope_: t ? t.scope_ : Hm(),
      modified_: !1,
      finalized_: !1,
      assigned_: void 0,
      parent_: t,
      base_: e,
      draft_: null,
      copy_: null,
      revoke_: null,
      isManual_: !1,
      callbacks_: void 0,
    };
  let l = r,
    s = Ao;
  n && ((l = [r]), (s = $l));
  const { revoke: i, proxy: a } = Proxy.revocable(l, s);
  return (r.draft_ = a), (r.revoke_ = i), [a, r];
}
var Ao = {
    get(e, t) {
      if (t === De) return e;
      let n = e.scope_.arrayMethodsPlugin_;
      const r = e.type_ === 1 && typeof t == "string";
      if (r && n != null && n.isArrayOperationMethod(t))
        return n.createMethodInterceptor(e, t);
      const l = Ut(e);
      if (!ua(l, t, e.type_)) return P1(e, l, t);
      const s = l[t];
      if (
        e.finalized_ ||
        !mt(s) ||
        (r &&
          e.operationMethod &&
          n != null &&
          n.isMutatingArrayMethod(e.operationMethod) &&
          E1(t))
      )
        return s;
      if (s === da(e.base_, t) || T1(e, t, s)) {
        qs(e);
        const i = e.type_ === 1 ? +t : t,
          a = wu(e.scope_, s, e, i);
        return (e.copy_[i] = a);
      }
      return s;
    },
    has(e, t) {
      return t in Ut(e);
    },
    ownKeys(e) {
      return Reflect.ownKeys(Ut(e));
    },
    set(e, t, n) {
      const r = Qm(Ut(e), t);
      if (r != null && r.set) return r.set.call(e.draft_, n), !0;
      if (!e.modified_) {
        const l = da(Ut(e), t),
          s = l == null ? void 0 : l[De];
        if (s && s.base_ === n)
          return (e.copy_[t] = n), e.assigned_.delete(t), !0;
        if (S1(n, l) && (n !== void 0 || ua(e.base_, t, e.type_))) return !0;
        qs(e), Cu(e);
      }
      return (
        (e.copy_[t] === n && (n !== void 0 || ua(e.copy_, t, e.type_))) ||
          (Number.isNaN(n) && Number.isNaN(e.copy_[t])) ||
          ((e.copy_[t] = n), e.assigned_.set(t, !0), N1(e, t, n)),
        !0
      );
    },
    deleteProperty(e, t) {
      return (
        qs(e),
        da(e.base_, t) !== void 0 || t in e.base_
          ? (e.assigned_.set(t, !1), Cu(e))
          : e.assigned_.delete(t),
        e.copy_ && delete e.copy_[t],
        !0
      );
    },
    getOwnPropertyDescriptor(e, t) {
      const n = Ut(e),
        r = Reflect.getOwnPropertyDescriptor(n, t);
      return (
        r && {
          [Hs]: !0,
          [yu]: e.type_ !== 1 || t !== "length",
          [No]: r[No],
          [Bl]: n[t],
        }
      );
    },
    defineProperty() {
      jt(11);
    },
    getPrototypeOf(e) {
      return Dr(e.base_);
    },
    setPrototypeOf() {
      jt(12);
    },
  },
  $l = {};
for (let e in Ao) {
  let t = Ao[e];
  $l[e] = function () {
    const n = arguments;
    return (n[0] = n[0][0]), t.apply(this, n);
  };
}
$l.deleteProperty = function (e, t) {
  return $l.set.call(this, e, t, void 0);
};
$l.set = function (e, t, n) {
  return Ao.set.call(this, e[0], t, n, e[0]);
};
function da(e, t) {
  const n = e[De];
  return (n ? Ut(n) : e)[t];
}
function T1(e, t, n) {
  var r;
  return e.type_ !== 1 ||
    !e.allIndicesReassigned_ ||
    ((r = e.assigned_) != null && r.get(t)) ||
    !mt(n) ||
    n[De]
    ? !1
    : e.baseRefs_.has(n);
}
function P1(e, t, n) {
  var l;
  const r = Qm(t, n);
  return r
    ? Bl in r
      ? r[Bl]
      : (l = r.get) == null
      ? void 0
      : l.call(e.draft_)
    : void 0;
}
function Qm(e, t) {
  if (!(t in e)) return;
  let n = Dr(e);
  for (; n; ) {
    const r = Object.getOwnPropertyDescriptor(n, t);
    if (r) return r;
    n = Dr(n);
  }
}
function Cu(e) {
  e.modified_ || ((e.modified_ = !0), e.parent_ && Cu(e.parent_));
}
function qs(e) {
  e.copy_ ||
    ((e.assigned_ = new Map()),
    (e.copy_ = xu(e.base_, e.scope_.immer_.useStrictShallowCopy_)));
}
var A1 = class {
  constructor(e) {
    (this.autoFreeze_ = !0),
      (this.useStrictShallowCopy_ = !1),
      (this.useStrictIteration_ = !1),
      (this.produce = (t, n, r) => {
        if (ur(t) && !ur(n)) {
          const s = n;
          n = t;
          const i = this;
          return function (u = s, ...d) {
            return i.produce(u, (c) => n.call(this, c, ...d));
          };
        }
        ur(n) || jt(6), r !== void 0 && !ur(r) && jt(7);
        let l;
        if (mt(t)) {
          const s = Pf(this),
            i = wu(s, t, void 0);
          let a = !0;
          try {
            (l = n(i)), (a = !1);
          } finally {
            a ? Eu(s) : ju(s);
          }
          return Tf(s, r), Af(l, s);
        } else if (!t || !Mc(t)) {
          if (
            ((l = n(t)),
            l === void 0 && (l = t),
            l === $m && (l = void 0),
            this.autoFreeze_ && zc(l, !0),
            r)
          ) {
            const s = [],
              i = [];
            Zn(Su).generateReplacementPatches_(t, l, {
              patches_: s,
              inversePatches_: i,
            }),
              r(s, i);
          }
          return l;
        } else jt(1, t);
      }),
      (this.produceWithPatches = (t, n) => {
        if (ur(t))
          return (i, ...a) => this.produceWithPatches(i, (u) => t(u, ...a));
        let r, l;
        return [
          this.produce(t, n, (i, a) => {
            (r = i), (l = a);
          }),
          r,
          l,
        ];
      }),
      ca(e == null ? void 0 : e.autoFreeze) && this.setAutoFreeze(e.autoFreeze),
      ca(e == null ? void 0 : e.useStrictShallowCopy) &&
        this.setUseStrictShallowCopy(e.useStrictShallowCopy),
      ca(e == null ? void 0 : e.useStrictIteration) &&
        this.setUseStrictIteration(e.useStrictIteration);
  }
  createDraft(e) {
    mt(e) || jt(8), Xt(e) && (e = O1(e));
    const t = Pf(this),
      n = wu(t, e, void 0);
    return (n[De].isManual_ = !0), ju(t), n;
  }
  finishDraft(e, t) {
    const n = e && e[De];
    (!n || !n.isManual_) && jt(9);
    const { scope_: r } = n;
    return Tf(r, t), Af(void 0, r);
  }
  setAutoFreeze(e) {
    this.autoFreeze_ = e;
  }
  setUseStrictShallowCopy(e) {
    this.useStrictShallowCopy_ = e;
  }
  setUseStrictIteration(e) {
    this.useStrictIteration_ = e;
  }
  shouldUseStrictIteration() {
    return this.useStrictIteration_;
  }
  applyPatches(e, t) {
    let n;
    for (n = t.length - 1; n >= 0; n--) {
      const l = t[n];
      if (l.path.length === 0 && l.op === "replace") {
        e = l.value;
        break;
      }
    }
    n > -1 && (t = t.slice(n + 1));
    const r = Zn(Su).applyPatches_;
    return Xt(e) ? r(e, t) : this.produce(e, (l) => r(l, t));
  }
};
function wu(e, t, n, r) {
  const [l, s] = oi(t)
    ? Zn(To).proxyMap_(t, n)
    : ii(t)
    ? Zn(To).proxySet_(t, n)
    : R1(t, n);
  return (
    ((n == null ? void 0 : n.scope_) ?? Hm()).drafts_.push(l),
    (s.callbacks_ = (n == null ? void 0 : n.callbacks_) ?? []),
    (s.key_ = r),
    n && r !== void 0
      ? _1(n, s, r)
      : s.callbacks_.push(function (u) {
          var c;
          (c = u.mapSetPlugin_) == null || c.fixSetContents(s);
          const { patchPlugin_: d } = u;
          s.modified_ && d && d.generatePatches_(s, [], u);
        }),
    l
  );
}
function O1(e) {
  return Xt(e) || jt(10, e), Xm(e);
}
function Xm(e) {
  if (!mt(e) || ai(e)) return e;
  const t = e[De];
  let n,
    r = !0;
  if (t) {
    if (!t.modified_) return t.base_;
    (t.finalized_ = !0),
      (n = xu(e, t.scope_.immer_.useStrictShallowCopy_)),
      (r = t.scope_.immer_.shouldUseStrictIteration());
  } else n = xu(e, !0);
  return (
    li(
      n,
      (l, s) => {
        Ro(n, l, Xm(s));
      },
      r
    ),
    t && (t.finalized_ = !1),
    n
  );
}
var fa = globalThis.Iterator;
fa == null || fa.from;
var I1 = new A1(),
  Ym = I1.produce;
function Jm(e) {
  return ({ dispatch: n, getState: r }) =>
    (l) =>
    (s) =>
      typeof s == "function" ? s(n, r, e) : l(s);
}
var L1 = Jm(),
  M1 = Jm;
const D1 =
  typeof window < "u" && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
    ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
    : function () {
        if (arguments.length !== 0)
          return typeof arguments[0] == "object"
            ? ko
            : ko.apply(null, arguments);
      };
function If(e, t) {
  function n(...r) {
    if (t) {
      let l = t(...r);
      if (!l) throw new Error(Ot(0));
      return {
        type: e,
        payload: l.payload,
        ...("meta" in l && { meta: l.meta }),
        ...("error" in l && { error: l.error }),
      };
    }
    return { type: e, payload: r[0] };
  }
  return (
    (n.toString = () => `${e}`),
    (n.type = e),
    (n.match = (r) => v1(r) && r.type === e),
    n
  );
}
var Zm = class ul extends Array {
  constructor(...t) {
    super(...t), Object.setPrototypeOf(this, ul.prototype);
  }
  static get [Symbol.species]() {
    return ul;
  }
  concat(...t) {
    return super.concat.apply(this, t);
  }
  prepend(...t) {
    return t.length === 1 && Array.isArray(t[0])
      ? new ul(...t[0].concat(this))
      : new ul(...t.concat(this));
  }
};
function Lf(e) {
  return mt(e) ? Ym(e, () => {}) : e;
}
function Ts(e, t, n) {
  return e.has(t) ? e.get(t) : e.set(t, n(t)).get(t);
}
function z1(e) {
  return typeof e == "boolean";
}
const F1 = () =>
    function (t) {
      const {
        thunk: n = !0,
        immutableCheck: r = !0,
        serializableCheck: l = !0,
        actionCreatorCheck: s = !0,
      } = t ?? {};
      let i = new Zm();
      return n && (z1(n) ? i.push(L1) : i.push(M1(n.extraArgument))), i;
    },
  B1 = "RTK_autoBatch",
  Mf = (e) => (t) => {
    setTimeout(t, e);
  },
  U1 = (e, t) => (n) => {
    let r = !1,
      l,
      s;
    const i = () => {
      r || ((r = !0), cancelAnimationFrame(l), clearTimeout(s), n());
    };
    (l = e(i)), (s = setTimeout(i, t));
  },
  $1 =
    (e = { type: "raf" }) =>
    (t) =>
    (...n) => {
      const r = t(...n);
      let l = !0,
        s = !1,
        i = !1;
      const a = new Set(),
        u =
          e.type === "tick"
            ? queueMicrotask
            : e.type === "raf"
            ? typeof window < "u" && window.requestAnimationFrame
              ? U1(window.requestAnimationFrame, 100)
              : Mf(10)
            : e.type === "callback"
            ? e.queueNotification
            : Mf(e.timeout),
        d = () => {
          (i = !1), s && ((s = !1), a.forEach((c) => c()));
        };
      return Object.assign({}, r, {
        subscribe(c) {
          const f = () => l && c(),
            m = r.subscribe(f);
          return (
            a.add(c),
            () => {
              m(), a.delete(c);
            }
          );
        },
        dispatch(c) {
          var f;
          try {
            return (
              (l = !((f = c == null ? void 0 : c.meta) != null && f[B1])),
              (s = !l),
              s && (i || ((i = !0), u(d))),
              r.dispatch(c)
            );
          } finally {
            l = !0;
          }
        },
      });
    },
  V1 = (e) =>
    function (n) {
      const { autoBatch: r = !0 } = n ?? {};
      let l = new Zm(e);
      return r && l.push($1(typeof r == "object" ? r : void 0)), l;
    };
function W1(e) {
  const t = F1(),
    {
      reducer: n = void 0,
      middleware: r,
      devTools: l = !0,
      preloadedState: s = void 0,
      enhancers: i = void 0,
    } = e || {};
  let a;
  if (typeof n == "function") a = n;
  else if (Lc(n)) a = Um(n);
  else throw new Error(Ot(1));
  let u;
  typeof r == "function" ? (u = r(t)) : (u = t());
  let d = ko;
  l && (d = D1({ trace: !1, ...(typeof l == "object" && l) }));
  const c = y1(...u),
    f = V1(c);
  let m = typeof i == "function" ? i(f) : f();
  const y = d(...m);
  return Bm(a, s, y);
}
function eg(e) {
  const t = {},
    n = [];
  let r;
  const l = {
    addCase(s, i) {
      const a = typeof s == "string" ? s : s.type;
      if (!a) throw new Error(Ot(28));
      if (a in t) throw new Error(Ot(29));
      return (t[a] = i), l;
    },
    addAsyncThunk(s, i) {
      return (
        i.pending && (t[s.pending.type] = i.pending),
        i.rejected && (t[s.rejected.type] = i.rejected),
        i.fulfilled && (t[s.fulfilled.type] = i.fulfilled),
        i.settled && n.push({ matcher: s.settled, reducer: i.settled }),
        l
      );
    },
    addMatcher(s, i) {
      return n.push({ matcher: s, reducer: i }), l;
    },
    addDefaultCase(s) {
      return (r = s), l;
    },
  };
  return e(l), [t, n, r];
}
function H1(e) {
  return typeof e == "function";
}
function q1(e, t) {
  let [n, r, l] = eg(t),
    s;
  if (H1(e)) s = () => Lf(e());
  else {
    const a = Lf(e);
    s = () => a;
  }
  function i(a = s(), u) {
    let d = [
      n[u.type],
      ...r.filter(({ matcher: c }) => c(u)).map(({ reducer: c }) => c),
    ];
    return (
      d.filter((c) => !!c).length === 0 && (d = [l]),
      d.reduce((c, f) => {
        if (f)
          if (Xt(c)) {
            const m = f(c, u);
            return m === void 0 ? c : m;
          } else {
            if (mt(c)) return Ym(c, (m) => f(m, u));
            {
              const m = f(c, u);
              if (m === void 0) {
                if (c === null) return c;
                throw new Error(Ot(9));
              }
              return m;
            }
          }
        return c;
      }, a)
    );
  }
  return (i.getInitialState = s), i;
}
const K1 = Symbol.for("rtk-slice-createasyncthunk");
function G1(e, t) {
  return `${e}/${t}`;
}
function Q1({ creators: e } = {}) {
  var n;
  const t = (n = e == null ? void 0 : e.asyncThunk) == null ? void 0 : n[K1];
  return function (l) {
    const { name: s, reducerPath: i = s } = l;
    if (!s) throw new Error(Ot(11));
    const a =
        (typeof l.reducers == "function" ? l.reducers(Y1()) : l.reducers) || {},
      u = Object.keys(a),
      d = {
        sliceCaseReducersByName: {},
        sliceCaseReducersByType: {},
        actionCreators: {},
        sliceMatchers: [],
      },
      c = {
        addCase(x, b) {
          const w = typeof x == "string" ? x : x.type;
          if (!w) throw new Error(Ot(12));
          if (w in d.sliceCaseReducersByType) throw new Error(Ot(13));
          return (d.sliceCaseReducersByType[w] = b), c;
        },
        addMatcher(x, b) {
          return d.sliceMatchers.push({ matcher: x, reducer: b }), c;
        },
        exposeAction(x, b) {
          return (d.actionCreators[x] = b), c;
        },
        exposeCaseReducer(x, b) {
          return (d.sliceCaseReducersByName[x] = b), c;
        },
      };
    u.forEach((x) => {
      const b = a[x],
        w = {
          reducerName: x,
          type: G1(s, x),
          createNotation: typeof l.reducers == "function",
        };
      Z1(b) ? tS(w, b, c, t) : J1(w, b, c);
    });
    function f() {
      const [x = {}, b = [], w = void 0] =
          typeof l.extraReducers == "function"
            ? eg(l.extraReducers)
            : [l.extraReducers],
        k = { ...x, ...d.sliceCaseReducersByType };
      return q1(l.initialState, (T) => {
        for (let N in k) T.addCase(N, k[N]);
        for (let N of d.sliceMatchers) T.addMatcher(N.matcher, N.reducer);
        for (let N of b) T.addMatcher(N.matcher, N.reducer);
        w && T.addDefaultCase(w);
      });
    }
    const m = (x) => x,
      y = new Map(),
      v = new WeakMap();
    let j;
    function C(x, b) {
      return j || (j = f()), j(x, b);
    }
    function p() {
      return j || (j = f()), j.getInitialState();
    }
    function h(x, b = !1) {
      function w(T) {
        let N = T[x];
        return typeof N > "u" && b && (N = Ts(v, w, p)), N;
      }
      function k(T = m) {
        return Ts(
          Ts(y, b, () => new WeakMap()),
          T,
          () => {
            const N = {};
            for (const [O, q] of Object.entries(l.selectors ?? {}))
              N[O] = X1(q, T, () => Ts(v, T, p), b);
            return N;
          }
        );
      }
      return {
        reducerPath: x,
        getSelectors: k,
        get selectors() {
          return k(w);
        },
        selectSlice: w,
      };
    }
    const g = {
      name: s,
      reducer: C,
      actions: d.actionCreators,
      caseReducers: d.sliceCaseReducersByName,
      getInitialState: p,
      ...h(i),
      injectInto(x, { reducerPath: b, ...w } = {}) {
        const k = b ?? i;
        return (
          x.inject({ reducerPath: k, reducer: C }, w), { ...g, ...h(k, !0) }
        );
      },
    };
    return g;
  };
}
function X1(e, t, n, r) {
  function l(s, ...i) {
    let a = t(s);
    return typeof a > "u" && r && (a = n()), e(a, ...i);
  }
  return (l.unwrapped = e), l;
}
const Lt = Q1();
function Y1() {
  function e(t, n) {
    return { _reducerDefinitionType: "asyncThunk", payloadCreator: t, ...n };
  }
  return (
    (e.withTypes = () => e),
    {
      reducer(t) {
        return Object.assign(
          {
            [t.name](...n) {
              return t(...n);
            },
          }[t.name],
          { _reducerDefinitionType: "reducer" }
        );
      },
      preparedReducer(t, n) {
        return {
          _reducerDefinitionType: "reducerWithPrepare",
          prepare: t,
          reducer: n,
        };
      },
      asyncThunk: e,
    }
  );
}
function J1({ type: e, reducerName: t, createNotation: n }, r, l) {
  let s, i;
  if ("reducer" in r) {
    if (n && !eS(r)) throw new Error(Ot(17));
    (s = r.reducer), (i = r.prepare);
  } else s = r;
  l.addCase(e, s)
    .exposeCaseReducer(t, s)
    .exposeAction(t, i ? If(e, i) : If(e));
}
function Z1(e) {
  return e._reducerDefinitionType === "asyncThunk";
}
function eS(e) {
  return e._reducerDefinitionType === "reducerWithPrepare";
}
function tS({ type: e, reducerName: t }, n, r, l) {
  if (!l) throw new Error(Ot(18));
  const {
      payloadCreator: s,
      fulfilled: i,
      pending: a,
      rejected: u,
      settled: d,
      options: c,
    } = n,
    f = l(e, s, c);
  r.exposeAction(t, f),
    i && r.addCase(f.fulfilled, i),
    a && r.addCase(f.pending, a),
    u && r.addCase(f.rejected, u),
    d && r.addMatcher(f.settled, d),
    r.exposeCaseReducer(t, {
      fulfilled: i || Ps,
      pending: a || Ps,
      rejected: u || Ps,
      settled: d || Ps,
    });
}
function Ps() {}
function Ot(e) {
  return `Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var kt = function (t) {
    return "@@redux-saga/" + t;
  },
  nS = kt("CANCEL_PROMISE"),
  tg = kt("CHANNEL_END"),
  ng = kt("IO"),
  Df = kt("MATCH"),
  rg = kt("MULTICAST"),
  lg = kt("SAGA_ACTION"),
  sg = kt("SELF_CANCELLATION"),
  rS = kt("TASK"),
  Rr = kt("TASK_CANCEL"),
  og = kt("TERMINATE"),
  lS = kt("LOCATION");
function Oo() {
  return (
    (Oo = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Oo.apply(null, arguments)
  );
}
function sS(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var ig = function (t) {
    return t == null;
  },
  Ks = function (t) {
    return t != null;
  },
  Ye = function (t) {
    return typeof t == "function";
  },
  Fc = function (t) {
    return typeof t == "string";
  },
  Pn = Array.isArray,
  ci = function (t) {
    return t && Ye(t.then);
  },
  Bc = function (t) {
    return t && Ye(t.next) && Ye(t.throw);
  },
  bu = function (t) {
    return t && (Fc(t) || ug(t) || Ye(t) || (Pn(t) && t.every(bu)));
  },
  Uc = function (t) {
    return t && Ye(t.take) && Ye(t.close);
  },
  ag = function (t) {
    return Ye(t) && t.hasOwnProperty("toString");
  },
  ug = function (t) {
    return (
      !!t &&
      typeof Symbol == "function" &&
      t.constructor === Symbol &&
      t !== Symbol.prototype
    );
  },
  oS = function (t) {
    return Uc(t) && t[rg];
  },
  iS = function (t) {
    return function () {
      return t;
    };
  },
  aS = iS(!0),
  Ue = function () {},
  uS = function (t) {
    return t;
  },
  $c = function (t, n) {
    Oo(t, n),
      Object.getOwnPropertySymbols &&
        Object.getOwnPropertySymbols(n).forEach(function (r) {
          t[r] = n[r];
        });
  },
  cS = function (t, n) {
    var r;
    return (r = []).concat.apply(r, n.map(t));
  };
function di(e, t) {
  var n = e.indexOf(t);
  n >= 0 && e.splice(n, 1);
}
function dS(e) {
  var t = !1;
  return function () {
    t || ((t = !0), e());
  };
}
var fS = function (t) {
    throw t;
  },
  hS = function (t) {
    return { value: t, done: !0 };
  };
function ku(e, t, n) {
  t === void 0 && (t = fS), n === void 0 && (n = "iterator");
  var r = {
    meta: { name: n },
    next: e,
    throw: t,
    return: hS,
    isSagaIterator: !0,
  };
  return (
    typeof Symbol < "u" &&
      (r[Symbol.iterator] = function () {
        return r;
      }),
    r
  );
}
function pS(e, t) {
  var n = t.sagaStack;
  console.error(e), console.error(n);
}
var cg = function (t) {
    return Array.apply(null, new Array(t));
  },
  mS = function (t) {
    return function (n) {
      return t(Object.defineProperty(n, lg, { value: !0 }));
    };
  },
  dg = function (t) {
    return t === og;
  },
  _u = function (t) {
    return t === Rr;
  },
  fg = function (t) {
    return dg(t) || _u(t);
  };
function hg(e, t) {
  var n = Object.keys(e),
    r = n.length,
    l = 0,
    s,
    i = Pn(e) ? cg(r) : {},
    a = {};
  function u() {
    l === r && ((s = !0), t(i));
  }
  return (
    n.forEach(function (d) {
      var c = function (m, y) {
        s || (y || fg(m) ? (t.cancel(), t(m, y)) : ((i[d] = m), l++, u()));
      };
      (c.cancel = Ue), (a[d] = c);
    }),
    (t.cancel = function () {
      s ||
        ((s = !0),
        n.forEach(function (d) {
          return a[d].cancel();
        }));
    }),
    a
  );
}
function Vc(e) {
  return { name: e.name || "anonymous", location: pg(e) };
}
function pg(e) {
  return e[lS];
}
function gS() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
    t[n] = arguments[n];
  return t.length === 0
    ? function (r) {
        return r;
      }
    : t.length === 1
    ? t[0]
    : t.reduce(function (r, l) {
        return function () {
          return r(l.apply(void 0, arguments));
        };
      });
}
var yS = "Channel's Buffer overflow!",
  vS = 1,
  xS = 3,
  mg = 4;
function SS(e, t) {
  e === void 0 && (e = 10);
  var n = new Array(e),
    r = 0,
    l = 0,
    s = 0,
    i = function (c) {
      (n[l] = c), (l = (l + 1) % e), r++;
    },
    a = function () {
      if (r != 0) {
        var c = n[s];
        return (n[s] = null), r--, (s = (s + 1) % e), c;
      }
    },
    u = function () {
      for (var c = []; r; ) c.push(a());
      return c;
    };
  return {
    isEmpty: function () {
      return r == 0;
    },
    put: function (c) {
      if (r < e) i(c);
      else {
        var f;
        switch (t) {
          case vS:
            throw new Error(yS);
          case xS:
            (n[l] = c), (l = (l + 1) % e), (s = l);
            break;
          case mg:
            (f = 2 * e),
              (n = u()),
              (r = n.length),
              (l = n.length),
              (s = 0),
              (n.length = f),
              (e = f),
              i(c);
            break;
        }
      }
    },
    take: a,
    flush: u,
  };
}
var ES = function (t) {
    return SS(t, mg);
  },
  Gs = "TAKE",
  gg = "PUT",
  yg = "ALL",
  jS = "RACE",
  vg = "CALL",
  CS = "CPS",
  xg = "FORK",
  wS = "JOIN",
  Sg = "CANCEL",
  bS = "SELECT",
  kS = "ACTION_CHANNEL",
  _S = "CANCELLED",
  NS = "FLUSH",
  RS = "GET_CONTEXT",
  TS = "SET_CONTEXT",
  jn = function (t, n) {
    var r;
    return (
      (r = {}),
      (r[ng] = !0),
      (r.combinator = !1),
      (r.type = t),
      (r.payload = n),
      r
    );
  };
function PS(e, t) {
  if ((e === void 0 && (e = "*"), bu(e)))
    return (
      Ks(t) &&
        console.warn(
          "take(pattern) takes one argument but two were provided. Consider passing an array for listening to several action types"
        ),
      jn(Gs, { pattern: e })
    );
  if (oS(e) && Ks(t) && bu(t)) return jn(Gs, { channel: e, pattern: t });
  if (Uc(e))
    return (
      Ks(t) &&
        console.warn(
          "take(channel) takes one argument but two were provided. Second argument is ignored."
        ),
      jn(Gs, { channel: e })
    );
}
function D(e, t) {
  return ig(t) && ((t = e), (e = void 0)), jn(gg, { channel: e, action: t });
}
function AS(e) {
  var t = jn(yg, e);
  return (t.combinator = !0), t;
}
function Eg(e, t) {
  var n = null,
    r;
  return (
    Ye(e)
      ? (r = e)
      : (Pn(e) ? ((n = e[0]), (r = e[1])) : ((n = e.context), (r = e.fn)),
        n && Fc(r) && Ye(n[r]) && (r = n[r])),
    { context: n, fn: r, args: t }
  );
}
function ee(e) {
  for (
    var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1;
    r < t;
    r++
  )
    n[r - 1] = arguments[r];
  return jn(vg, Eg(e, n));
}
function at(e) {
  for (
    var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1;
    r < t;
    r++
  )
    n[r - 1] = arguments[r];
  return jn(xg, Eg(e, n));
}
function OS(e) {
  return e === void 0 && (e = sg), jn(Sg, e);
}
function IS() {
  var e = {};
  return (
    (e.promise = new Promise(function (t, n) {
      (e.resolve = t), (e.reject = n);
    })),
    e
  );
}
function LS(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
var jg = [],
  Hn = 0;
function MS(e) {
  try {
    Wc(), e();
  } finally {
    bg();
  }
}
function Cg(e) {
  jg.push(e), Hn || (Wc(), kg());
}
function wg(e) {
  try {
    return Wc(), e();
  } finally {
    kg();
  }
}
function Wc() {
  Hn++;
}
function bg() {
  Hn--;
}
function kg() {
  bg();
  for (var e; !Hn && (e = jg.shift()) !== void 0; ) MS(e);
}
var DS = function (t) {
    return function (n) {
      return t.some(function (r) {
        return Hc(r)(n);
      });
    };
  },
  zS = function (t) {
    return function (n) {
      return t(n);
    };
  },
  zf = function (t) {
    return function (n) {
      return n.type === String(t);
    };
  },
  FS = function (t) {
    return function (n) {
      return n.type === t;
    };
  },
  _g = function () {
    return aS;
  };
function Hc(e) {
  var t =
    e === "*"
      ? _g
      : Fc(e)
      ? zf
      : Pn(e)
      ? DS
      : ag(e)
      ? zf
      : Ye(e)
      ? zS
      : ug(e)
      ? FS
      : null;
  if (t === null) throw new Error("invalid pattern: " + e);
  return t(e);
}
var Sl = { type: tg },
  qc = function (t) {
    return t && t.type === tg;
  };
function BS(e) {
  e === void 0 && (e = ES());
  var t = !1,
    n = [];
  function r(a) {
    if (!t) {
      if (n.length === 0) return e.put(a);
      var u = n.shift();
      u(a);
    }
  }
  function l(a) {
    t && e.isEmpty()
      ? a(Sl)
      : e.isEmpty()
      ? (n.push(a),
        (a.cancel = function () {
          di(n, a);
        }))
      : a(e.take());
  }
  function s(a) {
    if (t && e.isEmpty()) {
      a(Sl);
      return;
    }
    a(e.flush());
  }
  function i() {
    if (!t) {
      t = !0;
      var a = n;
      n = [];
      for (var u = 0, d = a.length; u < d; u++) {
        var c = a[u];
        c(Sl);
      }
    }
  }
  return { take: l, put: r, flush: s, close: i };
}
function US() {
  var e,
    t = !1,
    n = [],
    r = n,
    l = function () {
      r === n && (r = n.slice());
    },
    s = function () {
      t = !0;
      var a = (n = r);
      (r = []),
        a.forEach(function (u) {
          u(Sl);
        });
    };
  return (
    (e = {}),
    (e[rg] = !0),
    (e.put = function (a) {
      if (!t) {
        if (qc(a)) {
          s();
          return;
        }
        for (var u = (n = r), d = 0, c = u.length; d < c; d++) {
          var f = u[d];
          f[Df](a) && (f.cancel(), f(a));
        }
      }
    }),
    (e.take = function (a, u) {
      if ((u === void 0 && (u = _g), t)) {
        a(Sl);
        return;
      }
      (a[Df] = u),
        l(),
        r.push(a),
        (a.cancel = dS(function () {
          l(), di(r, a);
        }));
    }),
    (e.close = s),
    e
  );
}
function Ng() {
  var e = US(),
    t = e.put;
  return (
    (e.put = function (n) {
      if (n[lg]) {
        t(n);
        return;
      }
      Cg(function () {
        t(n);
      });
    }),
    e
  );
}
var zn = 0,
  Tt = 1,
  Qs = 2,
  Rg = 3;
function Kc(e, t) {
  var n = e[nS];
  Ye(n) && (t.cancel = n),
    e.then(t, function (r) {
      t(r, !0);
    });
}
var ts = 0,
  Tg = function () {
    return ++ts;
  },
  we;
function $S(e, t) {
  return e.isSagaIterator ? { name: e.meta.name } : Vc(t);
}
function VS(e) {
  var t = e.context,
    n = e.fn,
    r = e.args;
  try {
    var l = n.apply(t, r);
    if (Bc(l)) return l;
    var s = !1,
      i = function (u) {
        return s
          ? { value: u, done: !0 }
          : ((s = !0), { value: l, done: !ci(l) });
      };
    return ku(i);
  } catch (a) {
    return ku(function () {
      throw a;
    });
  }
}
function WS(e, t, n) {
  var r = t.channel,
    l = t.action,
    s = t.resolve;
  Cg(function () {
    var i;
    try {
      i = (r ? r.put : e.dispatch)(l);
    } catch (a) {
      n(a, !0);
      return;
    }
    s && ci(i) ? Kc(i, n) : n(i);
  });
}
function HS(e, t, n) {
  var r = t.channel,
    l = r === void 0 ? e.channel : r,
    s = t.pattern,
    i = t.maybe,
    a = function (d) {
      if (d instanceof Error) {
        n(d, !0);
        return;
      }
      if (qc(d) && !i) {
        n(og);
        return;
      }
      n(d);
    };
  try {
    l.take(a, Ks(s) ? Hc(s) : null);
  } catch (u) {
    n(u, !0);
    return;
  }
  n.cancel = a.cancel;
}
function qS(e, t, n, r) {
  var l = t.context,
    s = t.fn,
    i = t.args,
    a = r.task;
  try {
    var u = s.apply(l, i);
    if (ci(u)) {
      Kc(u, n);
      return;
    }
    if (Bc(u)) {
      fi(e, u, a.context, ts, Vc(s), !1, n);
      return;
    }
    n(u);
  } catch (d) {
    n(d, !0);
  }
}
function KS(e, t, n) {
  var r = t.context,
    l = t.fn,
    s = t.args;
  try {
    var i = function (u, d) {
      ig(u) ? n(d) : n(u, !0);
    };
    l.apply(r, s.concat(i)), i.cancel && (n.cancel = i.cancel);
  } catch (a) {
    n(a, !0);
  }
}
function GS(e, t, n, r) {
  var l = t.context,
    s = t.fn,
    i = t.args,
    a = t.detached,
    u = r.task,
    d = VS({ context: l, fn: s, args: i }),
    c = $S(d, s);
  wg(function () {
    var f = fi(e, d, u.context, ts, c, a, void 0);
    a
      ? n(f)
      : f.isRunning()
      ? (u.queue.addTask(f), n(f))
      : f.isAborted()
      ? u.queue.abort(f.error())
      : n(f);
  });
}
function QS(e, t, n, r) {
  var l = r.task,
    s = function (u, d) {
      if (u.isRunning()) {
        var c = { task: l, cb: d };
        (d.cancel = function () {
          u.isRunning() && di(u.joiners, c);
        }),
          u.joiners.push(c);
      } else u.isAborted() ? d(u.error(), !0) : d(u.result());
    };
  if (Pn(t)) {
    if (t.length === 0) {
      n([]);
      return;
    }
    var i = hg(t, n);
    t.forEach(function (a, u) {
      s(a, i[u]);
    });
  } else s(t, n);
}
function ha(e) {
  e.isRunning() && e.cancel();
}
function XS(e, t, n, r) {
  var l = r.task;
  t === sg ? ha(l) : Pn(t) ? t.forEach(ha) : ha(t), n();
}
function YS(e, t, n, r) {
  var l = r.digestEffect,
    s = ts,
    i = Object.keys(t);
  if (i.length === 0) {
    n(Pn(t) ? [] : {});
    return;
  }
  var a = hg(t, n);
  i.forEach(function (u) {
    l(t[u], s, a[u], u);
  });
}
function JS(e, t, n, r) {
  var l = r.digestEffect,
    s = ts,
    i = Object.keys(t),
    a = Pn(t) ? cg(i.length) : {},
    u = {},
    d = !1;
  i.forEach(function (c) {
    var f = function (y, v) {
      d ||
        (v || fg(y)
          ? (n.cancel(), n(y, v))
          : (n.cancel(), (d = !0), (a[c] = y), n(a)));
    };
    (f.cancel = Ue), (u[c] = f);
  }),
    (n.cancel = function () {
      d ||
        ((d = !0),
        i.forEach(function (c) {
          return u[c].cancel();
        }));
    }),
    i.forEach(function (c) {
      d || l(t[c], s, u[c], c);
    });
}
function ZS(e, t, n) {
  var r = t.selector,
    l = t.args;
  try {
    var s = r.apply(void 0, [e.getState()].concat(l));
    n(s);
  } catch (i) {
    n(i, !0);
  }
}
function eE(e, t, n) {
  var r = t.pattern,
    l = t.buffer,
    s = BS(l),
    i = Hc(r),
    a = function (c) {
      qc(c) || e.channel.take(a, i), s.put(c);
    },
    u = s.close;
  (s.close = function () {
    a.cancel(), u();
  }),
    e.channel.take(a, i),
    n(s);
}
function tE(e, t, n, r) {
  var l = r.task;
  n(l.isCancelled());
}
function nE(e, t, n) {
  t.flush(n);
}
function rE(e, t, n, r) {
  var l = r.task;
  n(l.context[t]);
}
function lE(e, t, n, r) {
  var l = r.task;
  $c(l.context, t), n();
}
var sE =
  ((we = {}),
  (we[Gs] = HS),
  (we[gg] = WS),
  (we[yg] = YS),
  (we[jS] = JS),
  (we[vg] = qS),
  (we[CS] = KS),
  (we[xg] = GS),
  (we[wS] = QS),
  (we[Sg] = XS),
  (we[bS] = ZS),
  (we[kS] = eE),
  (we[_S] = tE),
  (we[NS] = nE),
  (we[RS] = rE),
  (we[TS] = lE),
  we);
function oE(e, t, n) {
  var r = [],
    l,
    s = !1;
  u(e);
  var i = function () {
    return r;
  };
  function a(c) {
    t(), d(), n(c, !0);
  }
  function u(c) {
    r.push(c),
      (c.cont = function (f, m) {
        s ||
          (di(r, c),
          (c.cont = Ue),
          m ? a(f) : (c === e && (l = f), r.length || ((s = !0), n(l))));
      });
  }
  function d() {
    s ||
      ((s = !0),
      r.forEach(function (c) {
        (c.cont = Ue), c.cancel();
      }),
      (r = []));
  }
  return { addTask: u, cancelAll: d, abort: a, getTasks: i };
}
function Pg(e, t) {
  return e + "?" + t;
}
function iE(e) {
  var t = pg(e);
  if (t) {
    var n = t.code,
      r = t.fileName,
      l = t.lineNumber,
      s = n + "  " + Pg(r, l);
    return s;
  }
  return "";
}
function Ff(e) {
  var t = e.name,
    n = e.location;
  return n ? t + "  " + Pg(n.fileName, n.lineNumber) : t;
}
function aE(e) {
  var t = cS(function (n) {
    return n.cancelledTasks;
  }, e);
  return t.length
    ? ["Tasks cancelled due to error:"].concat(t).join(`
`)
    : "";
}
var Gc = null,
  El = [],
  uE = function (t) {
    (t.crashedEffect = Gc), El.push(t);
  },
  Ag = function () {
    (Gc = null), (El.length = 0);
  },
  cE = function (t) {
    Gc = t;
  },
  dE = function () {
    var t = El[0],
      n = LS(El).slice(1),
      r = t.crashedEffect ? iE(t.crashedEffect) : null,
      l =
        "The above error occurred in task " +
        Ff(t.meta) +
        (r
          ? ` 
 when executing effect ` + r
          : "");
    return [l].concat(
      n.map(function (s) {
        return "    created by " + Ff(s.meta);
      }),
      [aE(El)]
    ).join(`
`);
  };
function fE(e, t, n, r, l, s, i) {
  var a;
  i === void 0 && (i = Ue);
  var u = zn,
    d,
    c,
    f = null,
    m = [],
    y = Object.create(n),
    v = oE(
      t,
      function () {
        m.push.apply(
          m,
          v.getTasks().map(function (b) {
            return b.meta.name;
          })
        );
      },
      C
    );
  function j() {
    u === zn && ((u = Tt), v.cancelAll(), C(Rr, !1));
  }
  function C(x, b) {
    if (!b)
      x === Rr ? (u = Tt) : u !== Tt && (u = Rg), (d = x), f && f.resolve(x);
    else {
      if (((u = Qs), uE({ meta: l, cancelledTasks: m }), g.isRoot)) {
        var w = dE();
        Ag(), e.onError(x, { sagaStack: w });
      }
      (c = x), f && f.reject(x);
    }
    g.cont(x, b),
      g.joiners.forEach(function (k) {
        k.cb(x, b);
      }),
      (g.joiners = null);
  }
  function p(x) {
    $c(y, x);
  }
  function h() {
    return (
      f || ((f = IS()), u === Qs ? f.reject(c) : u !== zn && f.resolve(d)),
      f.promise
    );
  }
  var g =
    ((a = {}),
    (a[rS] = !0),
    (a.id = r),
    (a.meta = l),
    (a.isRoot = s),
    (a.context = y),
    (a.joiners = []),
    (a.queue = v),
    (a.cancel = j),
    (a.cont = i),
    (a.end = C),
    (a.setContext = p),
    (a.toPromise = h),
    (a.isRunning = function () {
      return u === zn;
    }),
    (a.isCancelled = function () {
      return u === Tt || (u === zn && t.status === Tt);
    }),
    (a.isAborted = function () {
      return u === Qs;
    }),
    (a.result = function () {
      return d;
    }),
    (a.error = function () {
      return c;
    }),
    a);
  return g;
}
function fi(e, t, n, r, l, s, i) {
  var a = e.finalizeRunEffect(C);
  j.cancel = Ue;
  var u = { meta: l, cancel: f, status: zn },
    d = fE(e, u, n, r, l, s, i),
    c = { task: d, digestEffect: p };
  function f() {
    u.status === zn && ((u.status = Tt), j(Rr));
  }
  i && (i.cancel = d.cancel);
  var m = !1,
    y = 0,
    v;
  return j(), d;
  function j(h, g) {
    var x = m && (y === Hn || (y > 0 && Hn > y));
    if (x) {
      _u(h) && ((u.status = Tt), j.cancel()), (v = { arg: h, isErr: g });
      return;
    }
    try {
      var b;
      do {
        b = !1;
        var w = void 0;
        if (
          (g
            ? ((w = t.throw(h)), Ag())
            : _u(h)
            ? ((u.status = Tt),
              j.cancel(),
              (w = Ye(t.return) ? t.return(Rr) : { done: !0, value: Rr }))
            : dg(h)
            ? (w = Ye(t.return) ? t.return() : { done: !0 })
            : (w = t.next(h)),
          w.done)
        ) {
          u.status !== Tt && (u.status = Rg), u.cont(w.value);
          return;
        } else {
          v = null;
          var k = m,
            T = y;
          try {
            (m = !0), (y = Hn), p(w.value, r, j);
          } finally {
            (m = k), (y = T);
          }
          if (!v) return;
          (h = v.arg), (g = v.isErr), (v = null), (b = !0);
        }
      } while (b);
    } catch (N) {
      if (u.status === Tt) throw N;
      (u.status = Qs), u.cont(N, !0);
    }
  }
  function C(h, g, x) {
    if (ci(h)) Kc(h, x);
    else if (Bc(h)) fi(e, h, d.context, g, l, !1, x);
    else if (h && h[ng]) {
      var b = sE[h.type];
      b(e, h.payload, x, c);
    } else x(h);
  }
  function p(h, g, x, b) {
    b === void 0 && (b = "");
    var w = Tg();
    e.sagaMonitor &&
      e.sagaMonitor.effectTriggered({
        effectId: w,
        parentEffectId: g,
        label: b,
        effect: h,
      });
    var k;
    function T(N, O) {
      k ||
        ((k = !0),
        (x.cancel = Ue),
        e.sagaMonitor &&
          (O
            ? e.sagaMonitor.effectRejected(w, N)
            : e.sagaMonitor.effectResolved(w, N)),
        O && cE(h),
        x(N, O));
    }
    (T.cancel = Ue),
      (x.cancel = function () {
        k ||
          ((k = !0),
          T.cancel(),
          (T.cancel = Ue),
          e.sagaMonitor && e.sagaMonitor.effectCancelled(w));
      }),
      a(h, w, T);
  }
}
function hE(e, t) {
  for (
    var n = e.channel,
      r = n === void 0 ? Ng() : n,
      l = e.dispatch,
      s = e.getState,
      i = e.context,
      a = i === void 0 ? {} : i,
      u = e.sagaMonitor,
      d = e.effectMiddlewares,
      c = e.onError,
      f = c === void 0 ? pS : c,
      m = arguments.length,
      y = new Array(m > 2 ? m - 2 : 0),
      v = 2;
    v < m;
    v++
  )
    y[v - 2] = arguments[v];
  var j = t.apply(void 0, y),
    C = Tg();
  u &&
    ((u.rootSagaStarted = u.rootSagaStarted || Ue),
    (u.effectTriggered = u.effectTriggered || Ue),
    (u.effectResolved = u.effectResolved || Ue),
    (u.effectRejected = u.effectRejected || Ue),
    (u.effectCancelled = u.effectCancelled || Ue),
    (u.actionDispatched = u.actionDispatched || Ue),
    u.rootSagaStarted({ effectId: C, saga: t, args: y }));
  var p;
  if (d) {
    var h = gS.apply(void 0, d);
    p = function (b) {
      return function (w, k, T) {
        var N = function (q) {
          return b(q, k, T);
        };
        return h(N)(w);
      };
    };
  } else p = uS;
  var g = {
    channel: r,
    dispatch: mS(l),
    getState: s,
    sagaMonitor: u,
    onError: f,
    finalizeRunEffect: p,
  };
  return wg(function () {
    var x = fi(g, j, a, C, Vc(t), !0, void 0);
    return u && u.effectResolved(C, x), x;
  });
}
var pE = ["context", "channel", "sagaMonitor"];
function mE(e) {
  var t = {},
    n = t.context,
    r = n === void 0 ? {} : n,
    l = t.channel,
    s = l === void 0 ? Ng() : l,
    i = t.sagaMonitor,
    a = sS(t, pE),
    u;
  function d(c) {
    var f = c.getState,
      m = c.dispatch;
    return (
      (u = hE.bind(
        null,
        Oo({}, a, {
          context: r,
          channel: s,
          dispatch: m,
          getState: f,
          sagaMonitor: i,
        })
      )),
      function (y) {
        return function (v) {
          i && i.actionDispatched && i.actionDispatched(v);
          var j = y(v);
          return s.put(v), j;
        };
      }
    );
  }
  return (
    (d.run = function () {
      return u.apply(void 0, arguments);
    }),
    (d.setContext = function (c) {
      $c(r, c);
    }),
    d
  );
}
const cl = "cafe_auth_token",
  cr = "cafe_auth_user";
function gE() {
  try {
    const e = localStorage.getItem(cr);
    return e ? JSON.parse(e) : null;
  } catch {
    return null;
  }
}
const yE = {
    token: localStorage.getItem(cl) || null,
    user: gE(),
    loading: !1,
    error: null,
  },
  Og = Lt({
    name: "auth",
    initialState: yE,
    reducers: {
      loginRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      loginSuccess: (e, t) => {
        (e.loading = !1),
          (e.token = t.payload.token),
          (e.user = t.payload.user),
          localStorage.setItem(cl, t.payload.token),
          localStorage.setItem(cr, JSON.stringify(t.payload.user));
      },
      loginFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      registerRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      registerSuccess: (e, t) => {
        (e.loading = !1),
          (e.token = t.payload.token),
          (e.user = t.payload.user),
          localStorage.setItem(cl, t.payload.token),
          localStorage.setItem(cr, JSON.stringify(t.payload.user));
      },
      registerFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      fetchMeRequest: (e) => {
        e.loading = !0;
      },
      fetchMeSuccess: (e, t) => {
        (e.loading = !1),
          (e.user = t.payload),
          localStorage.setItem(cr, JSON.stringify(t.payload));
      },
      fetchMeFailure: (e) => {
        (e.loading = !1),
          (e.token = null),
          (e.user = null),
          localStorage.removeItem(cl),
          localStorage.removeItem(cr);
      },
      changePasswordRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      changePasswordSuccess: (e) => {
        e.loading = !1;
      },
      changePasswordFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      logout: (e) => {
        (e.token = null),
          (e.user = null),
          (e.loading = !1),
          (e.error = null),
          localStorage.removeItem(cl),
          localStorage.removeItem(cr);
      },
    },
  }),
  {
    loginRequest: Ig,
    loginSuccess: vE,
    loginFailure: xE,
    registerRequest: Lg,
    registerSuccess: SE,
    registerFailure: EE,
    fetchMeRequest: Mg,
    fetchMeSuccess: jE,
    fetchMeFailure: CE,
    changePasswordRequest: Dg,
    changePasswordSuccess: wE,
    changePasswordFailure: bE,
    logout: zg,
  } = Og.actions,
  kE = Og.reducer,
  pa = {
    counts: {
      badge_count: 0,
      pending_count: 0,
      preparing_count: 0,
      ready_count: 0,
      unpaid_count: 0,
    },
    items: [],
    seenKeys: [],
    loading: !1,
  },
  Fg = Lt({
    name: "notification",
    initialState: pa,
    reducers: {
      fetchNotificationsRequest: (e) => {
        e.loading = !0;
      },
      fetchNotificationsSuccess: (e, t) => {
        (e.loading = !1),
          (e.counts = t.payload.counts || pa.counts),
          (e.items = t.payload.items || []);
      },
      fetchNotificationsFailure: (e) => {
        e.loading = !1;
      },
      markAllNotificationsSeen: (e) => {
        e.seenKeys = e.items.map((t) => t.event_key);
      },
      clearNotifications: () => pa,
    },
  }),
  {
    fetchNotificationsRequest: $r,
    fetchNotificationsSuccess: _E,
    fetchNotificationsFailure: NE,
    markAllNotificationsSeen: RE,
    clearNotifications: Bg,
  } = Fg.actions,
  TE = Fg.reducer,
  PE = { stats: null, loading: !1, error: null },
  Ug = Lt({
    name: "dashboard",
    initialState: PE,
    reducers: {
      fetchDashboardStatsRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      fetchDashboardStatsSuccess: (e, t) => {
        (e.loading = !1), (e.stats = t.payload);
      },
      fetchDashboardStatsFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
    },
  }),
  {
    fetchDashboardStatsRequest: Qc,
    fetchDashboardStatsSuccess: AE,
    fetchDashboardStatsFailure: OE,
  } = Ug.actions,
  IE = Ug.reducer,
  LE = { categories: [], loading: !1, error: null },
  $g = Lt({
    name: "category",
    initialState: LE,
    reducers: {
      fetchCategoriesRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      fetchCategoriesSuccess: (e, t) => {
        (e.loading = !1), (e.categories = t.payload);
      },
      fetchCategoriesFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      createCategoryRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      createCategorySuccess: (e, t) => {
        (e.loading = !1), e.categories.push(t.payload);
      },
      createCategoryFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      updateCategoryRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      updateCategorySuccess: (e, t) => {
        e.loading = !1;
        const n = e.categories.findIndex(
          (r) => r.category_id === t.payload.category_id
        );
        n !== -1 && (e.categories[n] = t.payload);
      },
      updateCategoryFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      deleteCategoryRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      deleteCategorySuccess: (e, t) => {
        (e.loading = !1),
          (e.categories = e.categories.filter(
            (n) => n.category_id !== t.payload
          ));
      },
      deleteCategoryFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
    },
  }),
  {
    fetchCategoriesRequest: hi,
    fetchCategoriesSuccess: ME,
    fetchCategoriesFailure: DE,
    createCategoryRequest: Vg,
    createCategorySuccess: zE,
    createCategoryFailure: FE,
    updateCategoryRequest: Wg,
    updateCategorySuccess: BE,
    updateCategoryFailure: UE,
    deleteCategoryRequest: Hg,
    deleteCategorySuccess: $E,
    deleteCategoryFailure: VE,
  } = $g.actions,
  WE = $g.reducer,
  HE = { products: [], loading: !1, error: null },
  qg = Lt({
    name: "product",
    initialState: HE,
    reducers: {
      fetchProductsRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      fetchProductsSuccess: (e, t) => {
        (e.loading = !1), (e.products = t.payload);
      },
      fetchProductsFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      createProductRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      createProductSuccess: (e, t) => {
        (e.loading = !1), e.products.push(t.payload);
      },
      createProductFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      updateProductRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      updateProductSuccess: (e, t) => {
        e.loading = !1;
        const n = e.products.findIndex(
          (r) => r.product_id === t.payload.product_id
        );
        n !== -1 && (e.products[n] = t.payload);
      },
      updateProductFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      deleteProductRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      deleteProductSuccess: (e, t) => {
        (e.loading = !1),
          (e.products = e.products.filter((n) => n.product_id !== t.payload));
      },
      deleteProductFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
    },
  }),
  {
    fetchProductsRequest: pi,
    fetchProductsSuccess: qE,
    fetchProductsFailure: KE,
    createProductRequest: Kg,
    createProductSuccess: GE,
    createProductFailure: QE,
    updateProductRequest: Nu,
    updateProductSuccess: XE,
    updateProductFailure: YE,
    deleteProductRequest: Gg,
    deleteProductSuccess: JE,
    deleteProductFailure: ZE,
  } = qg.actions,
  ej = qg.reducer,
  tj = { customers: [], loading: !1, error: null },
  Qg = Lt({
    name: "customer",
    initialState: tj,
    reducers: {
      fetchCustomersRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      fetchCustomersSuccess: (e, t) => {
        (e.loading = !1), (e.customers = t.payload);
      },
      fetchCustomersFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      createCustomerRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      createCustomerSuccess: (e, t) => {
        (e.loading = !1), e.customers.unshift(t.payload);
      },
      createCustomerFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      updateCustomerRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      updateCustomerSuccess: (e, t) => {
        e.loading = !1;
        const n = e.customers.findIndex(
          (r) => r.customer_id === t.payload.customer_id
        );
        n !== -1 && (e.customers[n] = t.payload);
      },
      updateCustomerFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      deleteCustomerRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      deleteCustomerSuccess: (e, t) => {
        (e.loading = !1),
          (e.customers = e.customers.filter(
            (n) => n.customer_id !== t.payload
          ));
      },
      deleteCustomerFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
    },
  }),
  {
    fetchCustomersRequest: Xc,
    fetchCustomersSuccess: nj,
    fetchCustomersFailure: rj,
    createCustomerRequest: Xg,
    createCustomerSuccess: lj,
    createCustomerFailure: sj,
    updateCustomerRequest: Yg,
    updateCustomerSuccess: oj,
    updateCustomerFailure: ij,
    deleteCustomerRequest: Jg,
    deleteCustomerSuccess: aj,
    deleteCustomerFailure: uj,
  } = Qg.actions,
  cj = Qg.reducer,
  dj = { employees: [], loading: !1, error: null },
  Zg = Lt({
    name: "employee",
    initialState: dj,
    reducers: {
      fetchEmployeesRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      fetchEmployeesSuccess: (e, t) => {
        (e.loading = !1), (e.employees = t.payload);
      },
      fetchEmployeesFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      createEmployeeRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      createEmployeeSuccess: (e, t) => {
        (e.loading = !1), e.employees.push(t.payload);
      },
      createEmployeeFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      updateEmployeeRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      updateEmployeeSuccess: (e, t) => {
        e.loading = !1;
        const n = e.employees.findIndex(
          (r) => r.employee_id === t.payload.employee_id
        );
        n !== -1 && (e.employees[n] = t.payload);
      },
      updateEmployeeFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      deleteEmployeeRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      deleteEmployeeSuccess: (e, t) => {
        (e.loading = !1),
          (e.employees = e.employees.filter(
            (n) => n.employee_id !== t.payload
          ));
      },
      deleteEmployeeFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
    },
  }),
  {
    fetchEmployeesRequest: Yc,
    fetchEmployeesSuccess: fj,
    fetchEmployeesFailure: hj,
    createEmployeeRequest: ey,
    createEmployeeSuccess: pj,
    createEmployeeFailure: mj,
    updateEmployeeRequest: ty,
    updateEmployeeSuccess: gj,
    updateEmployeeFailure: yj,
    deleteEmployeeRequest: ny,
    deleteEmployeeSuccess: vj,
    deleteEmployeeFailure: xj,
  } = Zg.actions,
  Sj = Zg.reducer,
  Ej = { tables: [], loading: !1, error: null },
  ry = Lt({
    name: "table",
    initialState: Ej,
    reducers: {
      fetchTablesRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      fetchTablesSuccess: (e, t) => {
        (e.loading = !1), (e.tables = t.payload);
      },
      fetchTablesFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      createTableRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      createTableSuccess: (e, t) => {
        (e.loading = !1), e.tables.push(t.payload);
      },
      createTableFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      updateTableRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      updateTableSuccess: (e, t) => {
        e.loading = !1;
        const n = e.tables.findIndex((r) => r.table_id === t.payload.table_id);
        n !== -1 && (e.tables[n] = t.payload);
      },
      updateTableFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      deleteTableRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      deleteTableSuccess: (e, t) => {
        (e.loading = !1),
          (e.tables = e.tables.filter((n) => n.table_id !== t.payload));
      },
      deleteTableFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
    },
  }),
  {
    fetchTablesRequest: An,
    fetchTablesSuccess: jj,
    fetchTablesFailure: Cj,
    createTableRequest: ly,
    createTableSuccess: wj,
    createTableFailure: bj,
    updateTableRequest: Ru,
    updateTableSuccess: kj,
    updateTableFailure: _j,
    deleteTableRequest: sy,
    deleteTableSuccess: Nj,
    deleteTableFailure: Rj,
  } = ry.actions,
  Tj = ry.reducer,
  Pj = { orders: [], currentOrder: null, loading: !1, error: null },
  oy = Lt({
    name: "order",
    initialState: Pj,
    reducers: {
      fetchOrdersRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      fetchOrdersSuccess: (e, t) => {
        (e.loading = !1), (e.orders = t.payload);
      },
      fetchOrdersFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      fetchOrderByIdRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      fetchOrderByIdSuccess: (e, t) => {
        (e.loading = !1), (e.currentOrder = t.payload);
      },
      fetchOrderByIdFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      createOrderRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      createOrderSuccess: (e, t) => {
        (e.loading = !1), e.orders.unshift(t.payload);
      },
      createOrderFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      markOrderPaidRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      markOrderPaidSuccess: (e, t) => {
        e.loading = !1;
        const n = e.orders.findIndex((r) => r.order_id === t.payload.order_id);
        n !== -1 &&
          ((e.orders[n].payment_status = t.payload.payment_status),
          t.payload.payment_method &&
            (e.orders[n].payment_method = t.payload.payment_method)),
          e.currentOrder &&
            e.currentOrder.order_id === t.payload.order_id &&
            (e.currentOrder.payment_status = t.payload.payment_status);
      },
      markOrderPaidFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      updateOrderStatusRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      updateOrderStatusSuccess: (e, t) => {
        e.loading = !1;
        const n = e.orders.findIndex((r) => r.order_id === t.payload.order_id);
        n !== -1 &&
          ((e.orders[n].status = t.payload.status),
          t.payload.payment_status &&
            (e.orders[n].payment_status = t.payload.payment_status));
      },
      updateOrderStatusFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      deleteOrderRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      deleteOrderSuccess: (e, t) => {
        (e.loading = !1),
          (e.orders = e.orders.filter((n) => n.order_id !== t.payload));
      },
      deleteOrderFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
      clearCurrentOrder: (e) => {
        e.currentOrder = null;
      },
    },
  }),
  {
    fetchOrdersRequest: qn,
    fetchOrdersSuccess: Aj,
    fetchOrdersFailure: Oj,
    fetchOrderByIdRequest: iy,
    fetchOrderByIdSuccess: Ij,
    fetchOrderByIdFailure: Lj,
    createOrderRequest: Jc,
    createOrderSuccess: Mj,
    createOrderFailure: Dj,
    markOrderPaidRequest: ay,
    markOrderPaidSuccess: zj,
    markOrderPaidFailure: Fj,
    updateOrderStatusRequest: Io,
    updateOrderStatusSuccess: Bj,
    updateOrderStatusFailure: Uj,
    deleteOrderRequest: uy,
    deleteOrderSuccess: $j,
    deleteOrderFailure: Vj,
    clearCurrentOrder: Wj,
  } = oy.actions,
  Hj = oy.reducer,
  qj = { payments: [], loading: !1, error: null },
  cy = Lt({
    name: "payment",
    initialState: qj,
    reducers: {
      fetchPaymentsRequest: (e) => {
        (e.loading = !0), (e.error = null);
      },
      fetchPaymentsSuccess: (e, t) => {
        (e.loading = !1), (e.payments = t.payload);
      },
      fetchPaymentsFailure: (e, t) => {
        (e.loading = !1), (e.error = t.payload);
      },
    },
  }),
  {
    fetchPaymentsRequest: dy,
    fetchPaymentsSuccess: Kj,
    fetchPaymentsFailure: Gj,
  } = cy.actions,
  Qj = cy.reducer,
  Xj = Um({
    auth: kE,
    notification: TE,
    dashboard: IE,
    category: WE,
    product: ej,
    customer: cj,
    employee: Sj,
    table: Tj,
    order: Hj,
    payment: Qj,
  });
var Bf = function (t) {
    return { done: !0, value: t };
  },
  ma = {};
function Yj(e) {
  return Uc(e) ? "channel" : ag(e) ? String(e) : Ye(e) ? e.name : String(e);
}
function Jj(e, t, n) {
  var r,
    l,
    s,
    i = t;
  function a(u, d) {
    if (i === ma) return Bf(u);
    if (d && !l) throw ((i = ma), d);
    r && r(u);
    var c = d ? e[l](d) : e[i]();
    return (
      (i = c.nextState),
      (s = c.effect),
      (r = c.stateUpdater),
      (l = c.errorState),
      i === ma ? Bf(u) : s
    );
  }
  return ku(
    a,
    function (u) {
      return a(null, u);
    },
    n
  );
}
function Zj(e, t) {
  for (
    var n = arguments.length, r = new Array(n > 2 ? n - 2 : 0), l = 2;
    l < n;
    l++
  )
    r[l - 2] = arguments[l];
  var s = { done: !1, value: PS(e) },
    i = function (y) {
      return { done: !1, value: at.apply(void 0, [t].concat(r, [y])) };
    },
    a = function (y) {
      return { done: !1, value: OS(y) };
    },
    u,
    d,
    c = function (y) {
      return (u = y);
    },
    f = function (y) {
      return (d = y);
    };
  return Jj(
    {
      q1: function () {
        return { nextState: "q2", effect: s, stateUpdater: f };
      },
      q2: function () {
        return u
          ? { nextState: "q3", effect: a(u) }
          : { nextState: "q1", effect: i(d), stateUpdater: c };
      },
      q3: function () {
        return { nextState: "q1", effect: i(d), stateUpdater: c };
      },
    },
    "q1",
    "takeLatest(" + Yj(e) + ", " + t.name + ")"
  );
}
function J(e, t) {
  for (
    var n = arguments.length, r = new Array(n > 2 ? n - 2 : 0), l = 2;
    l < n;
    l++
  )
    r[l - 2] = arguments[l];
  return at.apply(void 0, [Zj, e, t].concat(r));
}
function fy(e, t) {
  return function () {
    return e.apply(t, arguments);
  };
}
const { toString: eC } = Object.prototype,
  { getPrototypeOf: _n } = Object,
  { iterator: ns, toStringTag: hy } = Symbol,
  Vl = (
    ({ hasOwnProperty: e }) =>
    (t, n) =>
      e.call(t, n)
  )(Object.prototype),
  py = (e) =>
    typeof e == "string" &&
    (e === "__proto__" || e === "constructor" || e === "prototype"),
  my = (e, t, n) => e === Object.prototype || (!n && t === null),
  tC = (e) => {
    if (!Object.isExtensible(e)) return !1;
    const t = Object.getOwnPropertyNames(e);
    return (
      Object.getOwnPropertySymbols &&
        t.push(...Object.getOwnPropertySymbols(e)),
      t.every((n) => {
        if (py(n)) return !1;
        const r = Object.getOwnPropertyDescriptor(e, n);
        return !!r && r.configurable && r.writable === !0;
      })
    );
  },
  Wl = (e, t) => {
    let n = e;
    const r = [];
    for (; n != null; ) {
      if (r.indexOf(n) !== -1) return !1;
      r.push(n);
      const l = _n(n);
      if (my(n, l, n === e)) return !1;
      if (Vl(n, t)) return !0;
      n = l;
    }
    return !1;
  },
  nC = (e, t) => (e != null && Wl(e, t) ? e[t] : void 0),
  rC = (e) => {
    if (e == null || (typeof e != "object" && typeof e != "function")) return e;
    const t = _n(e);
    if (t === null && tC(e)) return e;
    const n = Object.create(null),
      r = Object.create(null),
      l = [];
    let s = e;
    for (; s != null && l.indexOf(s) === -1; ) {
      l.push(s);
      const i = s === e ? t : _n(s);
      if (my(s, i, s === e)) break;
      const a = Object.getOwnPropertyNames(s);
      Object.getOwnPropertySymbols &&
        a.push(...Object.getOwnPropertySymbols(s));
      for (const u of a) py(u) || Vl(r, u) || ((n[u] = e[u]), (r[u] = !0));
      s = i;
    }
    return n;
  },
  Zc = ((e) => (t) => {
    const n = eC.call(t);
    return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
  })(Object.create(null)),
  gt = (e) => ((e = e.toLowerCase()), (t) => Zc(t) === e),
  mi = (e) => (t) => typeof t === e,
  { isArray: er } = Array,
  tr = mi("undefined");
function Vr(e) {
  return (
    e !== null &&
    !tr(e) &&
    e.constructor !== null &&
    !tr(e.constructor) &&
    Xe(e.constructor.isBuffer) &&
    e.constructor.isBuffer(e)
  );
}
const gy = gt("ArrayBuffer");
function lC(e) {
  let t;
  return (
    typeof ArrayBuffer < "u" && ArrayBuffer.isView
      ? (t = ArrayBuffer.isView(e))
      : (t = e && e.buffer && gy(e.buffer)),
    t
  );
}
const sC = mi("string"),
  Xe = mi("function"),
  yy = mi("number"),
  Wr = (e) => e !== null && typeof e == "object",
  oC = (e) => e === !0 || e === !1,
  Xs = (e) => {
    if (!Wr(e)) return !1;
    const t = _n(e);
    return (
      (t === null || t === Object.prototype || _n(t) === null) &&
      !Wl(e, hy) &&
      !Wl(e, ns)
    );
  },
  iC = (e) => {
    if (!Wr(e) || Vr(e)) return !1;
    try {
      return (
        Object.keys(e).length === 0 &&
        Object.getPrototypeOf(e) === Object.prototype
      );
    } catch {
      return !1;
    }
  },
  aC = gt("Date"),
  uC = gt("File"),
  cC = (e) => !!(e && typeof e.uri < "u"),
  dC = (e) => e && typeof e.getParts < "u",
  fC = gt("Blob"),
  hC = gt("FileList"),
  pC = gt("Set"),
  mC = (e) => Wr(e) && Xe(e.pipe);
function gC() {
  return typeof globalThis < "u"
    ? globalThis
    : typeof self < "u"
    ? self
    : typeof window < "u"
    ? window
    : typeof global < "u"
    ? global
    : {};
}
const Uf = gC(),
  $f = typeof Uf.FormData < "u" ? Uf.FormData : void 0,
  yC = (e) => {
    if (!e) return !1;
    if ($f && e instanceof $f) return !0;
    const t = _n(e);
    if (!t || t === Object.prototype || !Xe(e.append)) return !1;
    const n = Zc(e);
    return (
      n === "formdata" ||
      (n === "object" && Xe(e.toString) && e.toString() === "[object FormData]")
    );
  },
  vC = gt("URLSearchParams"),
  [xC, SC, EC, jC] = ["ReadableStream", "Request", "Response", "Headers"].map(
    gt
  ),
  CC = (e) =>
    e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function rs(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u") return;
  let r, l;
  if ((typeof e != "object" && (e = [e]), er(e)))
    for (r = 0, l = e.length; r < l; r++) t.call(null, e[r], r, e);
  else {
    if (Vr(e)) return;
    const s = n ? Object.getOwnPropertyNames(e) : Object.keys(e),
      i = s.length;
    let a;
    for (r = 0; r < i; r++) (a = s[r]), t.call(null, e[a], a, e);
  }
}
function vy(e, t) {
  if (Vr(e)) return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length,
    l;
  for (; r-- > 0; ) if (((l = n[r]), t === l.toLowerCase())) return l;
  return null;
}
const $n =
    typeof globalThis < "u"
      ? globalThis
      : typeof self < "u"
      ? self
      : typeof window < "u"
      ? window
      : global,
  xy = (e) => !tr(e) && e !== $n;
function Tu(...e) {
  const { caseless: t, skipUndefined: n } = (xy(this) && this) || {},
    r = {},
    l = (s, i) => {
      if (i === "__proto__" || i === "constructor" || i === "prototype") return;
      const a = (t && typeof i == "string" && vy(r, i)) || i,
        u = Vl(r, a) ? r[a] : void 0;
      Xs(u) && Xs(s)
        ? (r[a] = Tu(u, s))
        : Xs(s)
        ? (r[a] = Tu({}, s))
        : er(s)
        ? (r[a] = s.slice())
        : (!n || !tr(s)) && (r[a] = s);
    };
  for (let s = 0, i = e.length; s < i; s++) {
    const a = e[s];
    if (!a || Vr(a) || (rs(a, l), typeof a != "object" || er(a))) continue;
    const u = Object.getOwnPropertySymbols(a);
    for (let d = 0; d < u.length; d++) {
      const c = u[d];
      LC.call(a, c) && l(a[c], c);
    }
  }
  return r;
}
const wC = (e, t, n, { allOwnKeys: r } = {}) => (
    rs(
      t,
      (l, s) => {
        n && Xe(l)
          ? Object.defineProperty(e, s, {
              __proto__: null,
              value: fy(l, n),
              writable: !0,
              enumerable: !0,
              configurable: !0,
            })
          : Object.defineProperty(e, s, {
              __proto__: null,
              value: l,
              writable: !0,
              enumerable: !0,
              configurable: !0,
            });
      },
      { allOwnKeys: r }
    ),
    e
  ),
  bC = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e),
  kC = (e, t, n, r) => {
    (e.prototype = Object.create(t.prototype, r)),
      Object.defineProperty(e.prototype, "constructor", {
        __proto__: null,
        value: e,
        writable: !0,
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "super", {
        __proto__: null,
        value: t.prototype,
      }),
      n && Object.assign(e.prototype, n);
  },
  _C = (e, t, n, r) => {
    let l, s, i;
    const a = {};
    if (((t = t || {}), e == null)) return t;
    do {
      for (l = Object.getOwnPropertyNames(e), s = l.length; s-- > 0; )
        (i = l[s]), (!r || r(i, e, t)) && !a[i] && ((t[i] = e[i]), (a[i] = !0));
      e = n !== !1 && _n(e);
    } while (e && (!n || n(e, t)) && e !== Object.prototype);
    return t;
  },
  NC = (e, t, n) => {
    (e = String(e)),
      (n === void 0 || n > e.length) && (n = e.length),
      (n -= t.length);
    const r = e.indexOf(t, n);
    return r !== -1 && r === n;
  },
  RC = (e) => {
    if (!e) return null;
    if (er(e)) return e;
    let t = e.length;
    if (!yy(t)) return null;
    const n = new Array(t);
    for (; t-- > 0; ) n[t] = e[t];
    return n;
  },
  TC = (
    (e) => (t) =>
      e && t instanceof e
  )(typeof Uint8Array < "u" && _n(Uint8Array)),
  PC = (e, t) => {
    const r = (e && e[ns]).call(e);
    let l;
    for (; (l = r.next()) && !l.done; ) {
      const s = l.value;
      t.call(e, s[0], s[1]);
    }
  },
  AC = (e, t) => {
    let n;
    const r = [];
    for (; (n = e.exec(t)) !== null; ) r.push(n);
    return r;
  },
  OC = gt("HTMLFormElement"),
  IC = (e) =>
    e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function (n, r, l) {
      return r.toUpperCase() + l;
    }),
  { propertyIsEnumerable: LC } = Object.prototype,
  MC = gt("RegExp"),
  Sy = (e, t) => {
    const n = Object.getOwnPropertyDescriptors(e),
      r = {};
    rs(n, (l, s) => {
      let i;
      (i = t(l, s, e)) !== !1 && (r[s] = i || l);
    }),
      Object.defineProperties(e, r);
  },
  DC = (e) => {
    Sy(e, (t, n) => {
      if (Xe(e) && ["arguments", "caller", "callee"].includes(n)) return !1;
      const r = e[n];
      if (Xe(r)) {
        if (((t.enumerable = !1), "writable" in t)) {
          t.writable = !1;
          return;
        }
        t.set ||
          (t.set = () => {
            throw Error("Can not rewrite read-only method '" + n + "'");
          });
      }
    });
  },
  zC = (e, t) => {
    const n = {},
      r = (l) => {
        l.forEach((s) => {
          n[s] = !0;
        });
      };
    return er(e) ? r(e) : r(String(e).split(t)), n;
  },
  FC = () => {},
  BC = (e, t) => (e != null && Number.isFinite((e = +e)) ? e : t);
function UC(e) {
  return !!(e && Xe(e.append) && e[hy] === "FormData" && e[ns]);
}
const $C = (e) => {
    const t = new WeakSet(),
      n = (r) => {
        if (Wr(r)) {
          if (t.has(r)) return;
          if (Vr(r)) return r;
          if (!("toJSON" in r)) {
            t.add(r);
            let l;
            if (pC(r)) {
              l = [];
              for (const s of r) {
                const i = n(s);
                !tr(i) && l.push(i);
              }
            } else
              (l = er(r) ? [] : {}),
                rs(r, (s, i) => {
                  const a = n(s);
                  !tr(a) && (l[i] = a);
                });
            return t.delete(r), l;
          }
        }
        return r;
      };
    return n(e);
  },
  VC = gt("AsyncFunction"),
  WC = (e) => e && (Wr(e) || Xe(e)) && Xe(e.then) && Xe(e.catch),
  Ey = ((e, t) =>
    e
      ? setImmediate
      : t
      ? ((n, r) => (
          $n.addEventListener(
            "message",
            ({ source: l, data: s }) => {
              l === $n && s === n && r.length && r.shift()();
            },
            !1
          ),
          (l) => {
            r.push(l), $n.postMessage(n, "*");
          }
        ))(`axios@${Math.random()}`, [])
      : (n) => setTimeout(n))(
    typeof setImmediate == "function",
    Xe($n.postMessage)
  ),
  HC =
    typeof queueMicrotask < "u"
      ? queueMicrotask.bind($n)
      : (typeof process < "u" && process.nextTick) || Ey,
  jy = (e) => e != null && Xe(e[ns]),
  qC = (e) => e != null && Wl(e, ns) && jy(e),
  E = {
    isArray: er,
    isArrayBuffer: gy,
    isBuffer: Vr,
    isFormData: yC,
    isArrayBufferView: lC,
    isString: sC,
    isNumber: yy,
    isBoolean: oC,
    isObject: Wr,
    isPlainObject: Xs,
    isEmptyObject: iC,
    isReadableStream: xC,
    isRequest: SC,
    isResponse: EC,
    isHeaders: jC,
    isUndefined: tr,
    isDate: aC,
    isFile: uC,
    isReactNativeBlob: cC,
    isReactNative: dC,
    isBlob: fC,
    isRegExp: MC,
    isFunction: Xe,
    isStream: mC,
    isURLSearchParams: vC,
    isTypedArray: TC,
    isFileList: hC,
    forEach: rs,
    merge: Tu,
    extend: wC,
    trim: CC,
    stripBOM: bC,
    inherits: kC,
    toFlatObject: _C,
    kindOf: Zc,
    kindOfTest: gt,
    endsWith: NC,
    toArray: RC,
    forEachEntry: PC,
    matchAll: AC,
    isHTMLForm: OC,
    hasOwnProperty: Vl,
    hasOwnProp: Vl,
    hasOwnInPrototypeChain: Wl,
    getSafeProp: nC,
    toSafeFlatObject: rC,
    reduceDescriptors: Sy,
    freezeMethods: DC,
    toObjectSet: zC,
    toCamelCase: IC,
    noop: FC,
    toFiniteNumber: BC,
    findKey: vy,
    global: $n,
    isContextDefined: xy,
    isSpecCompliantForm: UC,
    toJSONObject: $C,
    isAsyncFn: VC,
    isThenable: WC,
    setImmediate: Ey,
    asap: HC,
    isIterable: jy,
    isSafeIterable: qC,
  },
  KC = E.toObjectSet([
    "age",
    "authorization",
    "content-length",
    "content-type",
    "etag",
    "expires",
    "from",
    "host",
    "if-modified-since",
    "if-unmodified-since",
    "last-modified",
    "location",
    "max-forwards",
    "proxy-authorization",
    "referer",
    "retry-after",
    "user-agent",
  ]),
  GC = (e) => {
    const t = {};
    let n, r, l;
    return (
      e &&
        e
          .split(
            `
`
          )
          .forEach(function (i) {
            (l = i.indexOf(":")),
              (n = i.substring(0, l).trim().toLowerCase()),
              (r = i.substring(l + 1).trim());
            const a = E.hasOwnProp(t, n);
            !n ||
              (a && E.hasOwnProp(KC, n)) ||
              (n === "set-cookie"
                ? a
                  ? t[n].push(r)
                  : (t[n] = [r])
                : (t[n] = a ? t[n] + ", " + r : r));
          }),
      t
    );
  };
function QC(e) {
  let t = 0,
    n = e.length;
  for (; t < n; ) {
    const r = e.charCodeAt(t);
    if (r !== 9 && r !== 32) break;
    t += 1;
  }
  for (; n > t; ) {
    const r = e.charCodeAt(n - 1);
    if (r !== 9 && r !== 32) break;
    n -= 1;
  }
  return t === 0 && n === e.length ? e : e.slice(t, n);
}
const XC = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"),
  YC = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function ed(e, t) {
  return E.isArray(e) ? e.map((n) => ed(n, t)) : QC(String(e).replace(t, ""));
}
const JC = (e) => ed(e, XC),
  ZC = (e) => ed(e, YC);
function Cy(e) {
  const t = Object.create(null);
  return (
    E.forEach(e.toJSON(), (n, r) => {
      t[r] = ZC(n);
    }),
    t
  );
}
const Vf = Symbol("internals");
function nl(e) {
  return e && String(e).trim().toLowerCase();
}
function Ys(e) {
  return e === !1 || e == null ? e : E.isArray(e) ? e.map(Ys) : JC(String(e));
}
function ew(e) {
  const t = Object.create(null),
    n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; (r = n.exec(e)); ) t[r[1]] = r[2];
  return t;
}
const tw = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function ga(e) {
  let t = 0,
    n = e.length;
  for (; t < n; ) {
    const r = e.charCodeAt(t);
    if (r !== 9 && r !== 32) break;
    t += 1;
  }
  for (; n > t; ) {
    const r = e.charCodeAt(n - 1);
    if (r !== 9 && r !== 32) break;
    n -= 1;
  }
  return t === 0 && n === e.length ? e : e.slice(t, n);
}
function nw(e) {
  const t = e.length - 1;
  if (t < 1 || e.charCodeAt(0) !== 34 || e.charCodeAt(t) !== 34) return e;
  let n = "";
  for (let r = 1; r < t; r++) {
    const l = e.charCodeAt(r);
    if (l === 34 || (l === 92 && ((r += 1), r >= t))) return e;
    n += e[r];
  }
  return n;
}
function rw(e) {
  const t = Object.create(null),
    n = String(e);
  let r = 0,
    l = !1,
    s = !1;
  function i(a) {
    const u = ga(n.slice(r, a)),
      d = u.indexOf("=");
    if (d < 1) return;
    const c = ga(u.slice(0, d));
    if (!tw.test(c)) return;
    const f = c.toLowerCase();
    if (f === "__proto__" || f === "constructor" || f === "prototype") return;
    const m = ga(u.slice(d + 1));
    t[f] = nw(m);
  }
  for (let a = 0; a < n.length; a++) {
    const u = n.charCodeAt(a);
    l
      ? s
        ? (s = !1)
        : u === 92
        ? (s = !0)
        : u === 34 && (l = !1)
      : u === 34
      ? (l = !0)
      : (u === 44 || u === 59) && (i(a), (r = a + 1));
  }
  return i(n.length), t;
}
const lw = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function ya(e, t, n, r, l) {
  if (E.isFunction(r)) return r.call(this, t, n);
  if ((l && (t = n), !!E.isString(t))) {
    if (E.isString(r)) return t.indexOf(r) !== -1;
    if (E.isRegExp(r)) return r.test(t);
  }
}
function sw(e) {
  return e
    .trim()
    .toLowerCase()
    .replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function ow(e, t) {
  const n = E.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((r) => {
    Object.defineProperty(e, r + n, {
      __proto__: null,
      value: function (l, s, i) {
        return this[r].call(this, t, l, s, i);
      },
      configurable: !0,
    });
  });
}
let Le = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const l = this;
    function s(a, u, d) {
      const c = nl(u);
      if (!c) return;
      const f = E.findKey(l, c);
      (!f || l[f] === void 0 || d === !0 || (d === void 0 && l[f] !== !1)) &&
        (l[f || u] = Ys(a));
    }
    const i = (a, u) => E.forEach(a, (d, c) => s(d, c, u));
    if (E.isPlainObject(t) || t instanceof this.constructor) i(t, n);
    else if (E.isString(t) && (t = t.trim()) && !lw(t)) i(GC(t), n);
    else if (E.isObject(t) && E.isSafeIterable(t)) {
      let a = Object.create(null),
        u,
        d;
      for (const c of t) {
        if (!E.isArray(c))
          throw new TypeError("Object iterator must return a key-value pair");
        (d = c[0]),
          E.hasOwnProp(a, d)
            ? ((u = a[d]), (a[d] = E.isArray(u) ? [...u, c[1]] : [u, c[1]]))
            : (a[d] = c[1]);
      }
      i(a, n);
    } else t != null && s(n, t, r);
    return this;
  }
  get(t, n) {
    if (((t = nl(t)), t)) {
      const r = E.findKey(this, t);
      if (r) {
        const l = this[r];
        if (!n) return l;
        if (n === !0) return ew(l);
        if (E.isFunction(n)) return n.call(this, l, r);
        if (E.isRegExp(n)) return n.exec(l);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (((t = nl(t)), t)) {
      const r = E.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || ya(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let l = !1;
    function s(i) {
      if (((i = nl(i)), i)) {
        const a = E.findKey(r, i);
        a && (!n || ya(r, r[a], a, n)) && (delete r[a], (l = !0));
      }
    }
    return E.isArray(t) ? t.forEach(s) : s(t), l;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length,
      l = !1;
    for (; r--; ) {
      const s = n[r];
      (!t || ya(this, this[s], s, t, !0)) && (delete this[s], (l = !0));
    }
    return l;
  }
  normalize(t) {
    const n = this,
      r = {};
    return (
      E.forEach(this, (l, s) => {
        const i = E.findKey(r, s);
        if (i) {
          (n[i] = Ys(l)), delete n[s];
          return;
        }
        const a = t ? sw(s) : String(s).trim();
        a !== s && delete n[s], (n[a] = Ys(l)), (r[a] = !0);
      }),
      this
    );
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const n = Object.create(null);
    return (
      E.forEach(this, (r, l) => {
        r != null && r !== !1 && (n[l] = t && E.isArray(r) ? r.join(", ") : r);
      }),
      n
    );
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([t, n]) => t + ": " + n).join(`
`);
  }
  getSetCookie() {
    const t = this.get("set-cookie");
    return E.isArray(t) ? t : t == null || t === !1 ? [] : [t];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(t) {
    return t instanceof this ? t : new this(t);
  }
  static parseParameters(t) {
    return rw(t);
  }
  static concat(t, ...n) {
    const r = new this(t);
    return n.forEach((l) => r.set(l)), r;
  }
  static accessor(t) {
    const r = (this[Vf] = this[Vf] = { accessors: {} }).accessors,
      l = this.prototype;
    function s(i) {
      const a = nl(i);
      r[a] || (ow(l, i), (r[a] = !0));
    }
    return E.isArray(t) ? t.forEach(s) : s(t), this;
  }
};
Le.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization",
]);
E.reduceDescriptors(Le.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(r) {
      this[n] = r;
    },
  };
});
E.freezeMethods(Le);
const Lo = "[REDACTED ****]";
function iw(e) {
  if (E.hasOwnProp(e, "toJSON")) return !0;
  let t = Object.getPrototypeOf(e);
  for (; t && t !== Object.prototype; ) {
    if (E.hasOwnProp(t, "toJSON")) return !0;
    t = Object.getPrototypeOf(t);
  }
  return !1;
}
function aw(e, t) {
  const n = new Set(t.map((s) => String(s).toLowerCase())),
    r = [],
    l = (s) => {
      if (s === null || typeof s != "object" || E.isBuffer(s)) return s;
      if (r.indexOf(s) !== -1) return;
      s instanceof Le && (s = s.toJSON()), r.push(s);
      let i;
      if (E.isArray(s))
        (i = []),
          s.forEach((a, u) => {
            const d = l(a);
            E.isUndefined(d) || (i[u] = d);
          });
      else {
        if (!E.isPlainObject(s) && iw(s)) return r.pop(), s;
        i = Object.create(null);
        for (const [a, u] of Object.entries(s)) {
          const d = n.has(a.toLowerCase()) ? Lo : l(u);
          E.isUndefined(d) || (i[a] = d);
        }
      }
      return r.pop(), i;
    };
  return l(e);
}
function Wf(e) {
  try {
    return String(e);
  } catch {
    return "";
  }
}
function uw(e) {
  return (
    e.errors
      .map((n) => {
        try {
          return n && n.message ? Wf(n.message) : Wf(n);
        } catch {
          return "";
        }
      })
      .filter(Boolean)
      .join("; ") ||
    e.name ||
    "AggregateError"
  );
}
let M = class wy extends Error {
  static from(t, n, r, l, s, i) {
    let a = t.message;
    !a && E.isArray(t.errors) && t.errors.length && (a = uw(t));
    const u = new wy(a, n || t.code, r, l, s);
    return (
      Object.defineProperty(u, "cause", {
        __proto__: null,
        value: t,
        writable: !0,
        enumerable: !1,
        configurable: !0,
      }),
      (u.name = t.name),
      t.status != null && u.status == null && (u.status = t.status),
      i && Object.assign(u, i),
      u
    );
  }
  constructor(t, n, r, l, s) {
    super(t),
      Object.defineProperty(this, "message", {
        __proto__: null,
        value: t,
        enumerable: !0,
        writable: !0,
        configurable: !0,
      }),
      (this.name = "AxiosError"),
      (this.isAxiosError = !0),
      n && (this.code = n),
      r && (this.config = r),
      l && (this.request = l),
      s && ((this.response = s), (this.status = s.status));
  }
  toJSON() {
    const t = this.config,
      n = t && E.hasOwnProp(t, "redact") ? t.redact : void 0,
      r = E.isArray(n) && n.length > 0 ? aw(t, n) : E.toJSONObject(t);
    return {
      message: this.message,
      name: this.name,
      description: this.description,
      number: this.number,
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      config: r,
      code: this.code,
      status: this.status,
    };
  }
};
M.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
M.ERR_BAD_OPTION = "ERR_BAD_OPTION";
M.ECONNABORTED = "ECONNABORTED";
M.ETIMEDOUT = "ETIMEDOUT";
M.ECONNREFUSED = "ECONNREFUSED";
M.ERR_NETWORK = "ERR_NETWORK";
M.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
M.ERR_DEPRECATED = "ERR_DEPRECATED";
M.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
M.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
M.ERR_CANCELED = "ERR_CANCELED";
M.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
M.ERR_INVALID_URL = "ERR_INVALID_URL";
M.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const cw = null,
  by = 100;
function Pu(e) {
  return E.isPlainObject(e) || E.isArray(e);
}
function ky(e) {
  return E.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function va(e, t, n) {
  return e
    ? e
        .concat(t)
        .map(function (l, s) {
          return (l = ky(l)), !n && s ? "[" + l + "]" : l;
        })
        .join(n ? "." : "")
    : t;
}
function dw(e) {
  return E.isArray(e) && !e.some(Pu);
}
const fw = E.toFlatObject(E, {}, null, function (t) {
  return /^is[A-Z]/.test(t);
});
function gi(e, t, n) {
  if (!E.isObject(e)) throw new TypeError("target must be an object");
  t = t || new FormData();
  const r = (h, g) => {
      const x = E.getSafeProp(n, h);
      return E.isUndefined(x) ? g : x;
    },
    l = r("metaTokens", !0),
    s = r("visitor") || j,
    i = r("dots", !1),
    a = r("indexes", !1),
    u = r("Blob") || (typeof Blob < "u" && Blob),
    d = r("maxDepth", by),
    c = u && E.isSpecCompliantForm(t),
    f = [];
  if (!E.isFunction(s)) throw new TypeError("visitor must be a function");
  function m(h) {
    if (h === null) return "";
    if (E.isDate(h)) return h.toISOString();
    if (E.isBoolean(h)) return h.toString();
    if (!c && E.isBlob(h))
      throw new M("Blob is not supported. Use a Buffer instead.");
    if (E.isArrayBuffer(h) || E.isTypedArray(h)) {
      if (c && typeof u == "function") return new u([h]);
      throw new M(
        "Blob is not supported. Use a Buffer instead.",
        M.ERR_NOT_SUPPORT
      );
    }
    return h;
  }
  function y(h) {
    if (h > d)
      throw new M(
        "Object is too deeply nested (" + h + " levels). Max depth: " + d,
        M.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function v(h, g) {
    if (d === 1 / 0) return JSON.stringify(h);
    const x = [];
    return JSON.stringify(h, function (w, k) {
      if (!E.isObject(k)) return k;
      for (; x.length && x[x.length - 1] !== this; ) x.pop();
      return x.push(k), y(g + x.length - 1), k;
    });
  }
  function j(h, g, x) {
    let b = h;
    if (E.isReactNative(t) && E.isReactNativeBlob(h))
      return t.append(va(x, g, i), m(h)), !1;
    if (h && !x && typeof h == "object") {
      if (E.endsWith(g, "{}")) (g = l ? g : g.slice(0, -2)), (h = v(h, 1));
      else if (
        (E.isArray(h) && dw(h)) ||
        ((E.isFileList(h) || E.endsWith(g, "[]")) && (b = E.toArray(h)))
      )
        return (
          (g = ky(g)),
          b.forEach(function (k, T) {
            !(E.isUndefined(k) || k === null) &&
              t.append(
                a === !0 ? va([g], T, i) : a === null ? g : g + "[]",
                m(k)
              );
          }),
          !1
        );
    }
    return Pu(h) ? !0 : (t.append(va(x, g, i), m(h)), !1);
  }
  const C = Object.assign(fw, {
    defaultVisitor: j,
    convertValue: m,
    isVisitable: Pu,
  });
  function p(h, g, x = 0) {
    if (!E.isUndefined(h)) {
      if ((y(x), f.indexOf(h) !== -1))
        throw new Error("Circular reference detected in " + g.join("."));
      f.push(h),
        E.forEach(h, function (w, k) {
          (!(E.isUndefined(w) || w === null) &&
            s.call(t, w, E.isString(k) ? k.trim() : k, g, C)) === !0 &&
            p(w, g ? g.concat(k) : [k], x + 1);
        }),
        f.pop();
    }
  }
  if (!E.isObject(e)) throw new TypeError("data must be an object");
  return p(e), t;
}
function Hf(e) {
  const t = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+",
  };
  return encodeURIComponent(e).replace(/[!'()~]|%20/g, function (r) {
    return t[r];
  });
}
function td(e, t) {
  (this._pairs = []), e && gi(e, this, t);
}
const _y = td.prototype;
_y.append = function (t, n) {
  this._pairs.push([t, n]);
};
_y.toString = function (t) {
  const n = t ? (r) => t.call(this, r, Hf) : Hf;
  return this._pairs
    .map(function (l) {
      return n(l[0]) + "=" + n(l[1]);
    }, "")
    .join("&");
};
function hw(e) {
  return encodeURIComponent(e)
    .replace(/%3A/gi, ":")
    .replace(/%24/g, "$")
    .replace(/%2C/gi, ",")
    .replace(/%20/g, "+");
}
function Ny(e, t, n) {
  if (!t) return e;
  e = e || "";
  const r = E.isFunction(n) ? { serialize: n } : n,
    l = E.getSafeProp(r, "encode") || hw,
    s = E.getSafeProp(r, "serialize");
  let i;
  if (
    (s
      ? (i = s(t, r))
      : (i = E.isURLSearchParams(t) ? t.toString() : new td(t, r).toString(l)),
    i)
  ) {
    const a = e.indexOf("#");
    a !== -1 && (e = e.slice(0, a)),
      (e += (e.indexOf("?") === -1 ? "?" : "&") + i);
  }
  return e;
}
const rl = Symbol("internals");
function Ry(e) {
  return e ? e.length : 0;
}
function qf(e) {
  if (e) for (; e.length && e[e.length - 1] === null; ) e.pop();
}
function ll(e, t) {
  const n = e.handlers,
    r = Ry(n);
  n !== t.handlersRef
    ? ((t.handlersRef = n), t.handlerEntries.clear())
    : r !== t.handlersLength &&
      (r
        ? t.handlerEntries.forEach(function (s, i) {
            n[s.index] !== s.handler && t.handlerEntries.delete(i);
          })
        : t.handlerEntries.clear()),
    (t.handlersLength = r);
}
class Kf {
  constructor() {
    (this.handlers = []),
      (this[rl] = {
        handlersRef: this.handlers,
        handlersLength: this.handlers.length,
        handlerEntries: new Map(),
        iterationDepth: 0,
        nextId: 0,
      });
  }
  use(t, n, r) {
    const l = {
        fulfilled: t,
        rejected: n,
        synchronous: r ? r.synchronous : !1,
        runWhen: r ? r.runWhen : null,
      },
      s = this[rl];
    this.handlers == null && (this.handlers = []), ll(this, s);
    const i = s.nextId++;
    return (
      this.handlers.push(l),
      s.handlerEntries.set(i, { handler: l, index: this.handlers.length - 1 }),
      (s.handlersLength = this.handlers.length),
      i
    );
  }
  eject(t) {
    const n = this[rl];
    ll(this, n);
    const r = n.handlerEntries.get(t);
    if (r) {
      if ((n.handlerEntries.delete(t), this.handlers[r.index] !== r.handler))
        return;
      (this.handlers[r.index] = null),
        n.iterationDepth ||
          (qf(this.handlers), (n.handlersLength = this.handlers.length));
    }
  }
  clear() {
    this.handlers && ((this.handlers = []), ll(this, this[rl]));
  }
  forEach(t) {
    const n = this[rl];
    ll(this, n), n.iterationDepth++;
    try {
      E.forEach(this.handlers, function (l) {
        l !== null && t(l);
      });
    } finally {
      --n.iterationDepth ||
        (ll(this, n),
        qf(this.handlers),
        (n.handlersLength = Ry(this.handlers)));
    }
  }
}
const nd = {
    silentJSONParsing: !0,
    forcedJSONParsing: !0,
    clarifyTimeoutError: !1,
    legacyInterceptorReqResOrdering: !0,
    advertiseZstdAcceptEncoding: !1,
    validateStatusUndefinedResolves: !0,
  },
  pw = typeof URLSearchParams < "u" ? URLSearchParams : td,
  mw = typeof FormData < "u" ? FormData : null,
  gw = typeof Blob < "u" ? Blob : null,
  yw = {
    isBrowser: !0,
    classes: { URLSearchParams: pw, FormData: mw, Blob: gw },
    protocols: ["http", "https", "file", "blob", "url", "data"],
  },
  rd = typeof window < "u" && typeof document < "u",
  Au = (typeof navigator == "object" && navigator) || void 0,
  vw =
    rd &&
    (!Au || ["ReactNative", "NativeScript", "NS"].indexOf(Au.product) < 0),
  xw =
    typeof WorkerGlobalScope < "u" &&
    self instanceof WorkerGlobalScope &&
    typeof self.importScripts == "function",
  Sw = (rd && window.location.href) || "http://localhost",
  Ew = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        hasBrowserEnv: rd,
        hasStandardBrowserEnv: vw,
        hasStandardBrowserWebWorkerEnv: xw,
        navigator: Au,
        origin: Sw,
      },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Ee = { ...Ew, ...yw };
function jw(e, t) {
  return gi(e, new Ee.classes.URLSearchParams(), {
    visitor: function (n, r, l, s) {
      return Ee.isNode && E.isBuffer(n)
        ? (this.append(r, n.toString("base64")), !1)
        : s.defaultVisitor.apply(this, arguments);
    },
    ...t,
  });
}
const Gf = by;
function Ty(e) {
  if (e > Gf)
    throw new M(
      "FormData field is too deeply nested (" +
        e +
        " levels). Max depth: " +
        Gf,
      M.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function Cw(e) {
  const t = [],
    n = /[^.[\]]+|\[([^.[\]]*)]/g;
  let r;
  for (; (r = n.exec(e)) !== null; )
    Ty(t.length), t.push(r[0] === "[]" ? "" : r[1] || r[0]);
  return t;
}
function ww(e) {
  const t = {},
    n = Object.keys(e);
  let r;
  const l = n.length;
  let s;
  for (r = 0; r < l; r++) (s = n[r]), (t[s] = e[s]);
  return t;
}
function Py(e) {
  function t(n, r, l, s) {
    Ty(s);
    let i = n[s++];
    if (i === "__proto__") return !0;
    const a = Number.isFinite(+i),
      u = s >= n.length;
    return (
      (i = !i && E.isArray(l) ? l.length : i),
      u
        ? (E.hasOwnProp(l, i)
            ? (l[i] = E.isArray(l[i]) ? l[i].concat(r) : [l[i], r])
            : (l[i] = r),
          !a)
        : ((!E.hasOwnProp(l, i) || !E.isObject(l[i])) && (l[i] = []),
          t(n, r, l[i], s) && E.isArray(l[i]) && (l[i] = ww(l[i])),
          !a)
    );
  }
  if (E.isFormData(e) && E.isFunction(e.entries)) {
    const n = {};
    return (
      E.forEachEntry(e, (r, l) => {
        t(Cw(r), l, n, 0);
      }),
      n
    );
  }
  return null;
}
const Ay = Object.freeze([
    "get",
    "delete",
    "head",
    "options",
    "post",
    "put",
    "patch",
    "purge",
    "link",
    "unlink",
    "query",
  ]),
  ar = (e, t) => (e != null && E.hasOwnProp(e, t) ? e[t] : void 0);
function bw(e, t, n) {
  if (E.isString(e))
    try {
      return (t || JSON.parse)(e), E.trim(e);
    } catch (r) {
      if (r.name !== "SyntaxError") throw r;
    }
  return (n || JSON.stringify)(e);
}
const ls = {
  transitional: nd,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function (t, n) {
      const r = n.getContentType() || "",
        l = r.indexOf("application/json") > -1,
        s = E.isObject(t);
      if ((s && E.isHTMLForm(t) && (t = new FormData(t)), E.isFormData(t)))
        return l ? JSON.stringify(Py(t)) : t;
      if (
        E.isArrayBuffer(t) ||
        E.isBuffer(t) ||
        E.isStream(t) ||
        E.isFile(t) ||
        E.isBlob(t) ||
        E.isReadableStream(t)
      )
        return t;
      if (E.isArrayBufferView(t)) return t.buffer;
      if (E.isURLSearchParams(t))
        return (
          n.setContentType(
            "application/x-www-form-urlencoded;charset=utf-8",
            !1
          ),
          t.toString()
        );
      let a;
      if (s) {
        const u = ar(this, "formSerializer");
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return jw(t, u).toString();
        if ((a = E.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const d = ar(this, "env"),
            c = d && d.FormData;
          return gi(a ? { "files[]": t } : t, c && new c(), u);
        }
      }
      return s || l ? (n.setContentType("application/json", !1), bw(t)) : t;
    },
  ],
  transformResponse: [
    function (t) {
      const n = ar(this, "transitional") || ls.transitional,
        r = n && n.forcedJSONParsing,
        l = ar(this, "responseType"),
        s = l === "json";
      if (E.isResponse(t) || E.isReadableStream(t)) return t;
      if (t && E.isString(t) && ((r && !l) || s)) {
        const a = !(n && n.silentJSONParsing) && s;
        try {
          return JSON.parse(t, ar(this, "parseReviver"));
        } catch (u) {
          if (a)
            throw u.name === "SyntaxError"
              ? M.from(u, M.ERR_BAD_RESPONSE, this, null, ar(this, "response"))
              : u;
        }
      }
      return t;
    },
  ],
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: { FormData: Ee.classes.FormData, Blob: Ee.classes.Blob },
  validateStatus: function (t) {
    return t >= 200 && t < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0,
    },
  },
};
E.forEach(Ay, (e) => {
  ls.headers[e] = {};
});
function xa(e, t) {
  const n = this || ls,
    r = t || n,
    l = Le.from(r.headers);
  let s = r.data;
  return (
    E.forEach(e, function (a) {
      s = a.call(n, s, l.normalize(), t ? t.status : void 0);
    }),
    l.normalize(),
    s
  );
}
function Oy(e) {
  return !!(e && e.__CANCEL__);
}
let ss = class extends M {
  constructor(t, n, r) {
    super(t ?? "canceled", M.ERR_CANCELED, n, r),
      (this.name = "CanceledError"),
      (this.__CANCEL__ = !0);
  }
};
function Iy(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status)
    ? e(n)
    : t(
        new M(
          "Request failed with status code " + n.status,
          n.status >= 400 && n.status < 500
            ? M.ERR_BAD_REQUEST
            : M.ERR_BAD_RESPONSE,
          n.config,
          n.request,
          n
        )
      );
}
const kw = /[\t\n\r]/g;
function Ly(e) {
  if (typeof e != "string") return e;
  let t = 0;
  for (; t < e.length && e.charCodeAt(t) <= 32; ) t++;
  return e.slice(t).replace(kw, "");
}
function Sa(e) {
  const t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return (t && t[1]) || "";
}
function _w(e, t) {
  e = e || 10;
  const n = new Array(e),
    r = new Array(e);
  let l = 0,
    s = 0,
    i;
  return (
    (t = t !== void 0 ? t : 1e3),
    function (u) {
      const d = Date.now(),
        c = r[s];
      i || (i = d), (n[l] = u), (r[l] = d);
      let f = s,
        m = 0;
      for (; f !== l; ) (m += n[f++]), (f = f % e);
      if (((l = (l + 1) % e), l === s && (s = (s + 1) % e), d - i < t)) return;
      const y = c && d - c;
      return y ? Math.round((m * 1e3) / y) : void 0;
    }
  );
}
function Nw(e, t) {
  let n = 0,
    r = 1e3 / t,
    l,
    s;
  const i = (c, f = Date.now()) => {
    (n = f), (l = null), s && (clearTimeout(s), (s = null)), e(...c);
  };
  return [
    (...c) => {
      const f = Date.now(),
        m = f - n;
      m >= r
        ? i(c, f)
        : ((l = c),
          s ||
            (s = setTimeout(() => {
              (s = null), i(l);
            }, r - m)));
    },
    () => l && i(l),
    (...c) => i(c),
  ];
}
const Mo = (e, t, n = 3) => {
    let r = 0;
    const l = _w(50, 250);
    return Nw((s) => {
      if (!s || !E.isNumber(s.loaded)) return;
      const i = s.loaded,
        a = s.lengthComputable ? s.total : void 0,
        u = Math.max(0, a != null ? Math.min(i, a) : i),
        d = Math.max(0, u - r),
        c = l(d);
      r = Math.max(r, u);
      const f = {
        loaded: u,
        total: a,
        progress: a ? u / a : void 0,
        bytes: d,
        rate: c || void 0,
        estimated: c && a ? (a - u) / c : void 0,
        event: s,
        lengthComputable: a != null,
        [t ? "download" : "upload"]: !0,
      };
      e(f);
    }, n);
  },
  Qf = (e, t) => {
    const n = e != null;
    return [(r) => t[0]({ lengthComputable: n, total: e, loaded: r }), t[1]];
  },
  Xf =
    (e, t = E.asap) =>
    (...n) =>
      t(() => e(...n)),
  Rw = Ee.hasStandardBrowserEnv
    ? ((e, t) => (n) => (
        (n = new URL(n, Ee.origin)),
        e.protocol === n.protocol &&
          e.host === n.host &&
          (t || e.port === n.port)
      ))(
        new URL(Ee.origin),
        Ee.navigator && /(msie|trident)/i.test(Ee.navigator.userAgent)
      )
    : () => !0,
  Tw = Ee.hasStandardBrowserEnv
    ? {
        write(e, t, n, r, l, s, i) {
          if (typeof document > "u") return;
          const a = [`${e}=${encodeURIComponent(t)}`];
          E.isNumber(n) && a.push(`expires=${new Date(n).toUTCString()}`),
            E.isString(r) && a.push(`path=${r}`),
            E.isString(l) && a.push(`domain=${l}`),
            s === !0 && a.push("secure"),
            E.isString(i) && a.push(`SameSite=${i}`),
            (document.cookie = a.join("; "));
        },
        read(e) {
          if (typeof document > "u") return null;
          const t = document.cookie.split(";");
          for (let n = 0; n < t.length; n++) {
            const r = t[n].replace(/^\s+/, ""),
              l = r.indexOf("=");
            if (l !== -1 && r.slice(0, l) === e)
              try {
                return decodeURIComponent(r.slice(l + 1));
              } catch {
                return r.slice(l + 1);
              }
          }
          return null;
        },
        remove(e) {
          this.write(e, "", Date.now() - 864e5, "/");
        },
      }
    : {
        write() {},
        read() {
          return null;
        },
        remove() {},
      };
function Pw(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function Aw(e, t) {
  if (!t) return e;
  let n = e.length;
  for (; n > 0 && e.charCodeAt(n - 1) === 47; ) n--;
  return e.slice(0, n) + "/" + t.replace(/^\/+/, "");
}
const Ow = /^https?:(?!\/\/)/i;
function Iw(e) {
  return (
    e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (t, n, r = "") => `${n}${r}${Lo}`)
  );
}
function Lw(e) {
  const t = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${Lo}@`),
    n = t.indexOf("#"),
    l = (n === -1 ? t : t.slice(0, n)).replace(
      /([?&][^=&#]*=)[^&#]*/g,
      `$1${Lo}`
    );
  return n === -1 ? l : `${l}#${Iw(t.slice(n + 1))}`;
}
function Yf(e, t) {
  if (typeof e == "string") {
    const n = Ly(e);
    if (Ow.test(n))
      throw new M(
        `Invalid URL ${JSON.stringify(Lw(n))}: missing "//" after protocol`,
        M.ERR_INVALID_URL,
        t
      );
  }
}
function My(e, t, n, r) {
  Yf(t, r);
  let l = !Pw(t);
  return e && (l || n === !1) ? (Yf(e, r), Aw(e, t)) : t;
}
const Jf = (e) => (e instanceof Le ? { ...e } : e),
  Mw = (e) =>
    Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor
      ? Object.keys(e).concat(
          Object.getOwnPropertySymbols(e).filter(
            (t) => Object.getOwnPropertyDescriptor(e, t).enumerable
          )
        )
      : Object.keys(e);
function nr(e, t) {
  (e = e || {}), (t = t || {});
  const n = Object.create(null);
  Object.defineProperty(n, "hasOwnProperty", {
    __proto__: null,
    value: Object.prototype.hasOwnProperty,
    enumerable: !1,
    writable: !0,
    configurable: !0,
  });
  function r(c, f, m, y) {
    return E.isPlainObject(c) && E.isPlainObject(f)
      ? E.merge.call({ caseless: y }, c, f)
      : E.isPlainObject(f)
      ? E.merge({}, f)
      : E.isArray(f)
      ? f.slice()
      : f;
  }
  function l(c, f, m, y) {
    if (E.isUndefined(f)) {
      if (!E.isUndefined(c)) return r(void 0, c, m, y);
    } else return r(c, f, m, y);
  }
  function s(c, f) {
    if (!E.isUndefined(f)) return r(void 0, f);
  }
  function i(c, f) {
    if (E.isUndefined(f)) {
      if (!E.isUndefined(c)) return r(void 0, c);
    } else return r(void 0, f);
  }
  function a(c) {
    const f = E.hasOwnProp(t, "transitional") ? t.transitional : void 0;
    if (!E.isUndefined(f))
      if (E.isPlainObject(f)) {
        if (E.hasOwnProp(f, c)) return f[c];
      } else return;
    const m = E.hasOwnProp(e, "transitional") ? e.transitional : void 0;
    if (E.isPlainObject(m) && E.hasOwnProp(m, c)) return m[c];
  }
  function u(c, f, m) {
    if (E.hasOwnProp(t, m)) return r(c, f);
    if (E.hasOwnProp(e, m)) return r(void 0, c);
  }
  const d = {
    url: s,
    method: s,
    data: s,
    baseURL: i,
    transformRequest: i,
    transformResponse: i,
    paramsSerializer: i,
    timeout: i,
    timeoutErrorMessage: i,
    withCredentials: i,
    withXSRFToken: i,
    adapter: i,
    responseType: i,
    xsrfCookieName: i,
    xsrfHeaderName: i,
    onUploadProgress: i,
    onDownloadProgress: i,
    decompress: i,
    maxContentLength: i,
    maxBodyLength: i,
    beforeRedirect: i,
    transport: i,
    httpAgent: i,
    httpsAgent: i,
    cancelToken: i,
    socketPath: i,
    allowedSocketPaths: i,
    responseEncoding: i,
    validateStatus: u,
    headers: (c, f, m) => l(Jf(c), Jf(f), m, !0),
  };
  return (
    E.forEach(Mw({ ...e, ...t }), function (f) {
      if (f === "__proto__" || f === "constructor" || f === "prototype") return;
      const m = E.hasOwnProp(d, f) ? d[f] : l,
        y = E.hasOwnProp(e, f) ? e[f] : void 0,
        v = E.hasOwnProp(t, f) ? t[f] : void 0,
        j = m(y, v, f);
      (E.isUndefined(j) && m !== u) || (n[f] = j);
    }),
    E.hasOwnProp(t, "validateStatus") &&
      E.isUndefined(t.validateStatus) &&
      a("validateStatusUndefinedResolves") === !1 &&
      (E.hasOwnProp(e, "validateStatus")
        ? (n.validateStatus = r(void 0, e.validateStatus))
        : delete n.validateStatus),
    n
  );
}
const Dw = ["content-type", "content-length"];
function zw(e, t, n) {
  if (n !== "content-only") {
    e.set(t);
    return;
  }
  Object.entries(t || {}).forEach(([r, l]) => {
    Dw.includes(r.toLowerCase()) && e.set(r, l);
  });
}
const Fw = (e) =>
  encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi, (t, n) =>
    String.fromCharCode(parseInt(n, 16))
  );
function Dy(e) {
  const t = nr({}, e),
    n = (m) => (E.hasOwnProp(t, m) ? t[m] : void 0),
    r = n("data");
  let l = n("withXSRFToken");
  const s = n("xsrfHeaderName"),
    i = n("xsrfCookieName");
  let a = n("headers");
  const u = n("auth"),
    d = n("baseURL"),
    c = n("allowAbsoluteUrls"),
    f = n("url");
  if (
    ((t.headers = a = Le.from(a)),
    (t.url = Ny(My(d, f, c, t), n("params"), n("paramsSerializer"))),
    u)
  ) {
    const m = E.getSafeProp(u, "username") || "",
      y = E.getSafeProp(u, "password") || "";
    try {
      a.set("Authorization", "Basic " + btoa(m + ":" + (y ? Fw(y) : "")));
    } catch (v) {
      throw M.from(v, M.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (E.isFormData(r)) {
    const m = E.getSafeProp(r, "getHeaders");
    Ee.hasStandardBrowserEnv ||
    Ee.hasStandardBrowserWebWorkerEnv ||
    E.isReactNative(r)
      ? a.setContentType(void 0)
      : E.isFunction(m) && zw(a, m.call(r), n("formDataHeaderPolicy"));
  }
  if (
    Ee.hasStandardBrowserEnv &&
    (E.isFunction(l) && (l = l(t)), l === !0 || (l == null && Rw(t.url)))
  ) {
    const y = s && i && Tw.read(i);
    y && a.set(s, y);
  }
  return t;
}
const Bw = typeof XMLHttpRequest < "u",
  Uw =
    Bw &&
    function (e) {
      return new Promise(function (n, r) {
        const l = Dy(e);
        let s = l.data;
        const i = Le.from(l.headers).normalize();
        let { responseType: a, onUploadProgress: u, onDownloadProgress: d } = l,
          c,
          f,
          m,
          y,
          v,
          j;
        function C() {
          y && y(),
            v && v(),
            l.cancelToken && l.cancelToken.unsubscribe(c),
            l.signal && l.signal.removeEventListener("abort", c);
        }
        let p = new XMLHttpRequest();
        p.open(l.method.toUpperCase(), l.url, !0), (p.timeout = l.timeout);
        function h(x) {
          if (!p) return;
          if (
            p.status === 0 &&
            (Sa(Ly(l.url)) || Sa(Ee.origin)) !== "file" &&
            !(p.responseURL && p.responseURL.startsWith("file:"))
          ) {
            r(new M("Request aborted", M.ECONNABORTED, e, p)), C(), (p = null);
            return;
          }
          try {
            x ? j && j(x) : v && v();
          } catch (T) {
            setTimeout(() => {
              throw T;
            });
          }
          if (!p) return;
          const b = Le.from(
              "getAllResponseHeaders" in p && p.getAllResponseHeaders()
            ),
            k = {
              data:
                !a || a === "text" || a === "json"
                  ? p.responseText
                  : p.response,
              status: p.status,
              statusText: p.statusText,
              headers: b,
              config: e,
              request: p,
            };
          Iy(
            function (N) {
              n(N), C();
            },
            function (N) {
              r(N), C();
            },
            k
          ),
            (p = null);
        }
        "onloadend" in p
          ? (p.onloadend = h)
          : (p.onreadystatechange = function () {
              !p ||
                p.readyState !== 4 ||
                (p.status === 0 &&
                  !(p.responseURL && p.responseURL.startsWith("file:"))) ||
                setTimeout(h);
            }),
          (p.onabort = function () {
            p &&
              (r(new M("Request aborted", M.ECONNABORTED, e, p)),
              C(),
              (p = null));
          }),
          (p.onerror = function (b) {
            const w = b && b.message ? b.message : "Network Error",
              k = new M(w, M.ERR_NETWORK, e, p);
            (k.event = b || null), r(k), C(), (p = null);
          }),
          (p.ontimeout = function () {
            let b = l.timeout
              ? "timeout of " + l.timeout + "ms exceeded"
              : "timeout exceeded";
            const w = l.transitional || nd;
            l.timeoutErrorMessage && (b = l.timeoutErrorMessage),
              r(
                new M(
                  b,
                  w.clarifyTimeoutError ? M.ETIMEDOUT : M.ECONNABORTED,
                  e,
                  p
                )
              ),
              C(),
              (p = null);
          }),
          s === void 0 && i.setContentType(null),
          "setRequestHeader" in p &&
            E.forEach(Cy(i), function (b, w) {
              p.setRequestHeader(w, b);
            }),
          E.isUndefined(l.withCredentials) ||
            (p.withCredentials = !!l.withCredentials),
          a && a !== "json" && (p.responseType = l.responseType),
          d && (([m, v, j] = Mo(d, !0)), p.addEventListener("progress", m)),
          u &&
            p.upload &&
            (([f, y] = Mo(u)),
            p.upload.addEventListener("progress", f),
            p.upload.addEventListener("loadend", y)),
          (l.cancelToken || l.signal) &&
            ((c = (x) => {
              p &&
                (r(!x || x.type ? new ss(null, e, p) : x),
                p.abort(),
                C(),
                (p = null));
            }),
            l.cancelToken && l.cancelToken.subscribe(c),
            l.signal &&
              (l.signal.aborted ? c() : l.signal.addEventListener("abort", c)));
        const g = Sa(l.url);
        if (g && !Ee.protocols.includes(g)) {
          r(new M("Unsupported protocol " + g + ":", M.ERR_BAD_REQUEST, e)),
            C();
          return;
        }
        p.send(s || null);
      });
    },
  $w = (e, t) => {
    if (((e = e ? e.filter(Boolean) : []), !t && !e.length)) return;
    const n = new AbortController();
    let r = !1;
    const l = function (u) {
      if (!r) {
        (r = !0), i();
        const d = u instanceof Error ? u : this.reason;
        n.abort(
          d instanceof M ? d : new ss(d instanceof Error ? d.message : d)
        );
      }
    };
    let s =
      t &&
      setTimeout(() => {
        (s = null), l(new M(`timeout of ${t}ms exceeded`, M.ETIMEDOUT));
      }, t);
    const i = () => {
      e &&
        (s && clearTimeout(s),
        (s = null),
        e.forEach((u) => {
          u.unsubscribe ? u.unsubscribe(l) : u.removeEventListener("abort", l);
        }),
        (e = null));
    };
    e.forEach((u) => {
      if (!r) {
        if (u.aborted) {
          l.call(u);
          return;
        }
        u.addEventListener("abort", l, { once: !0 });
      }
    });
    const { signal: a } = n;
    return (a.unsubscribe = () => E.asap(i)), a;
  },
  Vw = function* (e, t) {
    let n = e.byteLength;
    if (n < t) {
      yield e;
      return;
    }
    let r = 0,
      l;
    for (; r < n; ) (l = r + t), yield e.slice(r, l), (r = l);
  },
  Ww = async function* (e, t) {
    for await (const n of Hw(e)) yield* Vw(n, t);
  },
  Hw = async function* (e) {
    if (e[Symbol.asyncIterator]) {
      yield* e;
      return;
    }
    const t = e.getReader();
    try {
      for (;;) {
        const { done: n, value: r } = await t.read();
        if (n) break;
        yield r;
      }
    } finally {
      await t.cancel();
    }
  },
  Zf = (e, t, n, r) => {
    const l = Ww(e, t);
    let s = 0,
      i,
      a = (u) => {
        i || ((i = !0), r && r(u));
      };
    return new ReadableStream(
      {
        async pull(u) {
          try {
            const { done: d, value: c } = await l.next();
            if (d) {
              a(), u.close();
              return;
            }
            let f = c.byteLength;
            if (n) {
              let m = (s += f);
              n(m);
            }
            u.enqueue(new Uint8Array(c));
          } catch (d) {
            throw (a(d), d);
          }
        },
        cancel(u) {
          return a(u), l.return();
        },
      },
      { highWaterMark: 2 }
    );
  },
  eh = (e) =>
    (e >= 48 && e <= 57) || (e >= 65 && e <= 70) || (e >= 97 && e <= 102),
  zy = (e, t, n) =>
    t + 2 < n && eh(e.charCodeAt(t + 1)) && eh(e.charCodeAt(t + 2)),
  th = (e) => (e <= 57 ? e - 48 : (e & 223) - 55),
  qw = (e) =>
    (e >= 65 && e <= 90) ||
    (e >= 97 && e <= 122) ||
    (e >= 48 && e <= 57) ||
    e === 43 ||
    e === 47 ||
    e === 45 ||
    e === 95,
  Kw = (e) => e === 9 || e === 10 || e === 12 || e === 13 || e === 32,
  Gw = (e) => {
    const t = Math.floor(e / 4),
      n = e % 4;
    return t * 3 + (n === 2 ? 1 : n === 3 ? 2 : 0);
  },
  Qw = (e) => {
    const t = e.length;
    let n = 0;
    return (
      t > 0 &&
        e.charCodeAt(t - 1) === 61 &&
        (n++, t > 1 && e.charCodeAt(t - 2) === 61 && n++),
      Math.floor(((t - n) * 3) / 4)
    );
  },
  Xw = (e) => {
    const t = e.length;
    let n = 0,
      r = 0,
      l = !1;
    for (let s = 0; s < t; s++) {
      let i = e.charCodeAt(s);
      if (
        (i === 37 &&
          zy(e, s, t) &&
          ((i = th(e.charCodeAt(s + 1)) * 16 + th(e.charCodeAt(s + 2))),
          (s += 2)),
        !Kw(i))
      ) {
        if (i === 61) {
          r++;
          continue;
        }
        if (!qw(i) || r > 0) {
          l = !0;
          continue;
        }
        n++;
      }
    }
    return l || r > 2 || (r > 0 && (n + r) % 4 !== 0) || n % 4 === 1
      ? Qw(e)
      : Gw(n);
  },
  Yw = (e, t) => {
    if (!e || typeof e != "string" || !e.startsWith("data:")) return 0;
    const n = e.indexOf(",");
    if (n < 0) return 0;
    const r = e.slice(5, n),
      l = e.slice(n + 1);
    if (/;base64/i.test(r)) return t(l);
    let i = 0;
    for (let a = 0, u = l.length; a < u; a++) {
      const d = l.charCodeAt(a);
      if (d === 37 && zy(l, a, u)) (i += 1), (a += 2);
      else if (d < 128) i += 1;
      else if (d < 2048) i += 2;
      else if (d >= 55296 && d <= 56319 && a + 1 < u) {
        const c = l.charCodeAt(a + 1);
        c >= 56320 && c <= 57343 ? ((i += 4), a++) : (i += 3);
      } else i += 3;
    }
    return i;
  };
function Jw(e) {
  const t = typeof e == "string" ? e.indexOf("#") : -1;
  return Yw(t === -1 ? e : e.slice(0, t), Xw);
}
const ld = "1.20.0",
  nh = 64 * 1024,
  Zw = {
    cache: "default",
    redirect: "follow",
    referrer: "about:client",
    referrerPolicy: "",
    mode: "cors",
    integrity: "",
    keepalive: !1,
    priority: "auto",
    window: null,
  },
  { isFunction: As } = E,
  eb = (e) =>
    encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi, (t, n) =>
      String.fromCharCode(parseInt(n, 16))
    ),
  rh = (e) => {
    if (!E.isString(e)) return e;
    try {
      return decodeURIComponent(e);
    } catch {
      return e;
    }
  },
  lh = (e, ...t) => {
    try {
      return !!e(...t);
    } catch {
      return !1;
    }
  },
  tb = (e) => {
    const t = e.indexOf("://");
    let n = e;
    return t !== -1 && (n = n.slice(t + 3)), n.includes("@") || n.includes(":");
  },
  nb = (e) => {
    const t = E.global !== void 0 && E.global !== null ? E.global : globalThis,
      { ReadableStream: n, TextEncoder: r } = t;
    e = E.merge.call(
      { skipUndefined: !0 },
      { Request: t.Request, Response: t.Response },
      e
    );
    const { fetch: l, Request: s, Response: i } = e,
      a = l ? As(l) : typeof fetch == "function",
      u = As(s),
      d = As(i);
    if (!a) return !1;
    const c = a && As(n),
      f =
        a &&
        (typeof r == "function"
          ? (
              (p) => (h) =>
                p.encode(h)
            )(new r())
          : async (p) => new Uint8Array(await new s(p).arrayBuffer())),
      m =
        u &&
        c &&
        lh(() => {
          let p = !1;
          const h = new s(Ee.origin, {
              body: new n(),
              method: "POST",
              get duplex() {
                return (p = !0), "half";
              },
            }),
            g = h.headers.has("Content-Type");
          return h.body != null && h.body.cancel(), p && !g;
        }),
      y = d && c && lh(() => E.isReadableStream(new i("").body)),
      v = { stream: y && ((p) => p.body) };
    a &&
      ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((p) => {
        !v[p] &&
          (v[p] = (h, g) => {
            let x = h && h[p];
            if (x) return x.call(h);
            throw new M(
              `Response type '${p}' is not supported`,
              M.ERR_NOT_SUPPORT,
              g
            );
          });
      });
    const j = async (p) => {
        if (p == null) return 0;
        if (E.isBlob(p)) return p.size;
        if (E.isSpecCompliantForm(p))
          return (
            await new s(Ee.origin, { method: "POST", body: p }).arrayBuffer()
          ).byteLength;
        if (E.isArrayBufferView(p) || E.isArrayBuffer(p)) return p.byteLength;
        if ((E.isURLSearchParams(p) && (p = p + ""), E.isString(p)))
          return (await f(p)).byteLength;
      },
      C = async (p, h) => {
        const g = E.toFiniteNumber(p.getContentLength());
        return g ?? j(h);
      };
    return async (p) => {
      let {
        url: h,
        method: g,
        data: x,
        signal: b,
        cancelToken: w,
        timeout: k,
        onDownloadProgress: T,
        onUploadProgress: N,
        responseType: O,
        headers: q,
        withCredentials: _ = "same-origin",
        fetchOptions: P,
        maxContentLength: X,
        maxBodyLength: te,
        maxRedirects: I,
      } = Dy(p);
      const oe = E.isNumber(X) && X > -1,
        L = E.isNumber(te) && te > -1,
        V = (Y) => (E.hasOwnProp(p, Y) ? p[Y] : void 0);
      let R = l || fetch;
      O = O ? (O + "").toLowerCase() : "text";
      let $ = $w([b, w && w.toAbortSignal()], k),
        B = null;
      const ae =
        $ &&
        $.unsubscribe &&
        (() => {
          $.unsubscribe();
        });
      let U,
        Ce = null;
      const Fe = () =>
        new M(
          "Request body larger than maxBodyLength limit",
          M.ERR_BAD_REQUEST,
          p,
          B
        );
      try {
        let Y;
        const st = V("auth");
        if (st) {
          const K = E.getSafeProp(st, "username") || "",
            Re = E.getSafeProp(st, "password") || "";
          Y = { username: K, password: Re };
        }
        if (tb(h)) {
          const K = new URL(h, Ee.origin);
          if (!Y && (K.username || K.password)) {
            const Re = rh(K.username),
              ln = rh(K.password);
            Y = { username: Re, password: ln };
          }
          (K.username || K.password) &&
            ((K.username = ""), (K.password = ""), (h = K.href));
        }
        if (
          (Y &&
            (q.delete("authorization"),
            q.set(
              "Authorization",
              "Basic " + btoa(eb((Y.username || "") + ":" + (Y.password || "")))
            )),
          oe && typeof h == "string" && h.startsWith("data:") && Jw(h) > X)
        )
          throw new M(
            "maxContentLength size of " + X + " exceeded",
            M.ERR_BAD_RESPONSE,
            p,
            B
          );
        if (L && g !== "get" && g !== "head") {
          const K = await j(x);
          if (typeof K == "number" && isFinite(K) && ((U = K), K > te))
            throw Fe();
        }
        const ds = L && (E.isReadableStream(x) || E.isStream(x)),
          dd = (K, Re, ln) =>
            Zf(
              K,
              nh,
              (Ln) => {
                if (L && Ln > te) throw (Ce = Fe());
                Re && Re(Ln);
              },
              ln
            );
        if (m && g !== "get" && g !== "head" && (N || ds)) {
          if (((U = U ?? (await C(q, x))), U !== 0 || ds)) {
            let K = new s(h, { method: "POST", body: x, duplex: "half" }),
              Re;
            if (
              (E.isFormData(x) &&
                (Re = K.headers.get("content-type")) &&
                q.setContentType(Re),
              K.body)
            ) {
              const [ln, Ln] = (N && Qf(U, Mo(Xf(N)))) || [];
              x = dd(K.body, ln, Ln);
            }
          }
        } else if (ds && !u && c && g !== "get" && g !== "head") x = dd(x);
        else if (ds && u && !m && g !== "get" && g !== "head")
          throw new M(
            "Stream request bodies are not supported by the current fetch implementation",
            M.ERR_NOT_SUPPORT,
            p,
            B
          );
        E.isString(_) || (_ = _ ? "include" : "omit");
        const hv = u && "credentials" in s.prototype;
        if (E.isFormData(x)) {
          const K = q.getContentType();
          K &&
            /^multipart\/form-data/i.test(K) &&
            !/boundary=/i.test(K) &&
            q.delete("content-type");
        }
        q.set("User-Agent", "axios/" + ld, !1);
        const yt = P == null ? P : Object.assign(Object.create(null), P);
        yt &&
          (delete yt.body,
          delete yt.headers,
          delete yt.method,
          delete yt.signal,
          delete yt.duplex,
          delete yt.credentials);
        const Mt = Object.assign(Object.create(null), yt, {
          signal: $,
          method: g.toUpperCase(),
          headers: Cy(q.normalize()),
          body: x,
          duplex: "half",
          credentials: hv ? _ : void 0,
        });
        u &&
          (E.forEach(Zw, (K, Re) => {
            Mt[Re] === void 0 && (Mt[Re] = K);
          }),
          Mt.signal === void 0 && (Mt.signal = null),
          Mt.body === void 0 && (Mt.body = null)),
          I === 0 && ((Mt.redirect = "manual"), yt && (yt.redirect = "manual")),
          (B = u && new s(h, Mt));
        let Dt = await (u ? R(B, yt) : R(h, Mt));
        const fd = Le.from(Dt.headers);
        if (oe) {
          const K = E.toFiniteNumber(fd.getContentLength());
          if (K != null && K > X)
            throw new M(
              "maxContentLength size of " + X + " exceeded",
              M.ERR_BAD_RESPONSE,
              p,
              B
            );
        }
        const Oi = y && (O === "stream" || O === "response");
        if (y && Dt.body && (T || oe || (Oi && ae))) {
          const K = {};
          ["status", "statusText", "headers"].forEach((Kr) => {
            K[Kr] = Dt[Kr];
          });
          const Re = E.toFiniteNumber(fd.getContentLength()),
            [ln, Ln] = (T && Qf(Re, Mo(Xf(T), !0))) || [];
          let hd = 0;
          const pv = (Kr) => {
            if (oe && ((hd = Kr), hd > X))
              throw new M(
                "maxContentLength size of " + X + " exceeded",
                M.ERR_BAD_RESPONSE,
                p,
                B
              );
            ln && ln(Kr);
          };
          Dt = new i(
            Zf(Dt.body, nh, pv, () => {
              Ln && Ln(), ae && ae();
            }),
            K
          );
        }
        O = O || "text";
        let zt = await v[E.findKey(v, O) || "text"](Dt, p);
        if (oe && !y && !Oi) {
          let K;
          if (
            (zt != null &&
              (typeof zt.byteLength == "number"
                ? (K = zt.byteLength)
                : typeof zt.size == "number"
                ? (K = zt.size)
                : typeof zt == "string" &&
                  (K =
                    typeof r == "function"
                      ? new r().encode(zt).byteLength
                      : zt.length)),
            typeof K == "number" && K > X)
          )
            throw new M(
              "maxContentLength size of " + X + " exceeded",
              M.ERR_BAD_RESPONSE,
              p,
              B
            );
        }
        return (
          !Oi && ae && ae(),
          await new Promise((K, Re) => {
            Iy(K, Re, {
              data: zt,
              headers: Le.from(Dt.headers),
              status: Dt.status,
              statusText: Dt.statusText,
              config: p,
              request: B,
            });
          })
        );
      } catch (Y) {
        if ((ae && ae(), $ && $.aborted && $.reason instanceof M)) {
          const st = $.reason;
          throw (
            ((st.config = p),
            B && (st.request = B),
            Y !== st &&
              Object.defineProperty(st, "cause", {
                __proto__: null,
                value: Y,
                writable: !0,
                enumerable: !1,
                configurable: !0,
              }),
            st)
          );
        }
        if (Ce) throw (B && !Ce.request && (Ce.request = B), Ce);
        if (Y instanceof M) throw (B && !Y.request && (Y.request = B), Y);
        if (
          Y &&
          Y.name === "TypeError" &&
          /Load failed|fetch/i.test(Y.message)
        ) {
          const st = new M(
            "Network Error",
            M.ERR_NETWORK,
            p,
            B,
            Y && Y.response
          );
          throw (
            (Object.defineProperty(st, "cause", {
              __proto__: null,
              value: Y.cause || Y,
              writable: !0,
              enumerable: !1,
              configurable: !0,
            }),
            st)
          );
        }
        throw M.from(Y, Y && Y.code, p, B, Y && Y.response);
      }
    };
  },
  rb = new Map(),
  Fy = (e) => {
    let t = (e && e.env) || {};
    const { fetch: n, Request: r, Response: l } = t,
      s = [r, l, n];
    let i = s.length,
      a = i,
      u,
      d,
      c = rb;
    for (; a--; )
      (u = s[a]),
        (d = c.get(u)),
        d === void 0 && c.set(u, (d = a ? new Map() : nb(t))),
        (c = d);
    return d;
  };
Fy();
const sd = { http: cw, xhr: Uw, fetch: { get: Fy } };
E.forEach(sd, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { __proto__: null, value: t });
    } catch {}
    Object.defineProperty(e, "adapterName", { __proto__: null, value: t });
  }
});
const sh = (e) => `- ${e}`,
  lb = (e) => E.isFunction(e) || e === null || e === !1;
function sb(e, t) {
  e = E.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, l;
  const s = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let a;
    if (
      ((l = r),
      !lb(r) && ((l = sd[(a = String(r)).toLowerCase()]), l === void 0))
    )
      throw new M(`Unknown adapter '${a}'`);
    if (l && (E.isFunction(l) || (l = l.get(t)))) break;
    s[a || "#" + i] = l;
  }
  if (!l) {
    const i = Object.entries(s).map(
      ([u, d]) =>
        `adapter ${u} ` +
        (d === !1
          ? "is not supported by the environment"
          : "is not available in the build")
    );
    let a = n
      ? i.length > 1
        ? `since :
` +
          i.map(sh).join(`
`)
        : " " + sh(i[0])
      : "as no adapter specified";
    throw new M(
      "There is no suitable adapter to dispatch the request " + a,
      M.ERR_NOT_SUPPORT
    );
  }
  return l;
}
const By = { getAdapter: sb, adapters: sd };
function Ea(e) {
  if (
    (e.cancelToken && e.cancelToken.throwIfRequested(),
    e.signal && e.signal.aborted)
  )
    throw new ss(null, e);
}
function ja(e) {
  const t = E.toSafeFlatObject(e);
  return (
    Ea(t),
    (t.headers = Le.from(E.getSafeProp(t, "headers"))),
    (t.data = xa.call(t, t.transformRequest)),
    ["post", "put", "patch"].indexOf(t.method) !== -1 &&
      t.headers.setContentType("application/x-www-form-urlencoded", !1),
    By.getAdapter(
      t.adapter || ls.adapter,
      t
    )(t).then(
      function (l) {
        Ea(t), (t.response = l);
        try {
          l.data = xa.call(t, t.transformResponse, l);
        } finally {
          delete t.response;
        }
        return (l.headers = Le.from(l.headers)), l;
      },
      function (l) {
        if (!Oy(l) && (Ea(t), l && l.response)) {
          t.response = l.response;
          try {
            l.response.data = xa.call(t, t.transformResponse, l.response);
          } finally {
            delete t.response;
          }
          l.response.headers = Le.from(l.response.headers);
        }
        return Promise.reject(l);
      }
    )
  );
}
const yi = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach(
  (e, t) => {
    yi[e] = function (r) {
      return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
    };
  }
);
const oh = {};
yi.transitional = function (t, n, r) {
  function l(s, i) {
    return (
      "[Axios v" +
      ld +
      "] Transitional option '" +
      s +
      "'" +
      i +
      (r ? ". " + r : "")
    );
  }
  return (s, i, a) => {
    if (t === !1)
      throw new M(
        l(i, " has been removed" + (n ? " in " + n : "")),
        M.ERR_DEPRECATED
      );
    return (
      n &&
        !oh[i] &&
        ((oh[i] = !0),
        console.warn(
          l(
            i,
            " has been deprecated since v" +
              n +
              " and will be removed in the near future"
          )
        )),
      t ? t(s, i, a) : !0
    );
  };
};
yi.spelling = function (t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function ob(e, t, n) {
  if (typeof e != "object" || e === null)
    throw new M("options must be an object", M.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let l = r.length;
  for (; l-- > 0; ) {
    const s = r[l],
      i = Object.prototype.hasOwnProperty.call(t, s) ? t[s] : void 0;
    if (i) {
      const a = e[s],
        u = a === void 0 || i(a, s, e);
      if (u !== !0)
        throw new M("option " + s + " must be " + u, M.ERR_BAD_OPTION_VALUE);
      continue;
    }
    if (n !== !0) throw new M("Unknown option " + s, M.ERR_BAD_OPTION);
  }
}
const Js = { assertOptions: ob, validators: yi },
  Ae = Js.validators;
let Kn = class {
  constructor(t) {
    (this.defaults = t || {}),
      (this.interceptors = { request: new Kf(), response: new Kf() });
  }
  async request(t, n) {
    try {
      return await this._request(t, n);
    } catch (r) {
      if (r instanceof Error)
        try {
          let l = {};
          Error.captureStackTrace
            ? Error.captureStackTrace(l)
            : (l = new Error());
          const s = l.stack;
          let i = "";
          if (typeof s == "string") {
            const a = s.indexOf(`
`);
            i = a === -1 ? "" : s.slice(a + 1);
          }
          if (!r.stack) r.stack = i;
          else if (i) {
            const a = i.indexOf(`
`),
              u =
                a === -1
                  ? -1
                  : i.indexOf(
                      `
`,
                      a + 1
                    ),
              d = u === -1 ? "" : i.slice(u + 1);
            String(r.stack).endsWith(d) ||
              (r.stack +=
                `
` + i);
          }
        } catch {}
      throw r;
    }
  }
  _request(t, n) {
    typeof t == "string" ? ((n = n || {}), (n.url = t)) : (n = t || {}),
      (n = nr(this.defaults, n));
    const { transitional: r, paramsSerializer: l, headers: s } = n;
    r !== void 0 &&
      Js.assertOptions(
        r,
        {
          silentJSONParsing: Ae.transitional(Ae.boolean),
          forcedJSONParsing: Ae.transitional(Ae.boolean),
          clarifyTimeoutError: Ae.transitional(Ae.boolean),
          legacyInterceptorReqResOrdering: Ae.transitional(Ae.boolean),
          advertiseZstdAcceptEncoding: Ae.transitional(Ae.boolean),
          validateStatusUndefinedResolves: Ae.transitional(Ae.boolean),
        },
        !1
      ),
      l != null &&
        (E.isFunction(l)
          ? (n.paramsSerializer = { serialize: l })
          : Js.assertOptions(
              l,
              { encode: Ae.function, serialize: Ae.function },
              !0
            )),
      n.allowAbsoluteUrls !== void 0 ||
        (this.defaults.allowAbsoluteUrls !== void 0
          ? (n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls)
          : (n.allowAbsoluteUrls = !0)),
      Js.assertOptions(
        n,
        {
          baseUrl: Ae.spelling("baseURL"),
          withXsrfToken: Ae.spelling("withXSRFToken"),
        },
        !0
      ),
      (n.method = (
        E.getSafeProp(n, "method") ||
        E.getSafeProp(this.defaults, "method") ||
        "get"
      ).toLowerCase());
    let i = s && E.merge(s.common, s[n.method]);
    s &&
      E.forEach(Ay.concat("common"), (v) => {
        delete s[v];
      }),
      (n.headers = Le.concat(i, s));
    const a = [];
    let u = !0;
    this.interceptors.request.forEach(function (j) {
      if (typeof j.runWhen == "function" && j.runWhen(n) === !1) return;
      u = u && j.synchronous;
      const C = n.transitional || nd;
      C && C.legacyInterceptorReqResOrdering
        ? a.unshift(j.fulfilled, j.rejected)
        : a.push(j.fulfilled, j.rejected);
    });
    const d = [];
    this.interceptors.response.forEach(function (j) {
      d.push(j.fulfilled, j.rejected);
    });
    let c,
      f = 0,
      m;
    if (!u) {
      const v = [ja.bind(this), void 0];
      for (
        v.unshift(...a), v.push(...d), m = v.length, c = Promise.resolve(n);
        f < m;

      )
        c = c.then(v[f++], v[f++]);
      return c;
    }
    m = a.length;
    let y = n;
    for (; f < m; ) {
      const v = a[f++],
        j = a[f++];
      try {
        y = v ? v(y) : y;
      } catch (C) {
        if (!j) {
          c = Promise.reject(C);
          break;
        }
        try {
          const p = j.call(this, C);
          E.isThenable(p) &&
            (c = Promise.resolve(p).then(() => ja.call(this, y)));
        } catch (p) {
          c = Promise.reject(p);
        }
        break;
      }
    }
    if (!c)
      try {
        c = ja.call(this, y);
      } catch (v) {
        c = Promise.reject(v);
      }
    for (f = 0, m = d.length; f < m; ) c = c.then(d[f++], d[f++]);
    return c;
  }
  getUri(t) {
    t = nr(this.defaults, t);
    const n = My(t.baseURL, t.url, t.allowAbsoluteUrls, t);
    return Ny(n, t.params, t.paramsSerializer);
  }
};
E.forEach(["delete", "get", "head", "options"], function (t) {
  Kn.prototype[t] = function (n, r) {
    return this.request(
      nr(r || {}, {
        method: t,
        url: n,
        data: r && E.hasOwnProp(r, "data") ? r.data : void 0,
      })
    );
  };
});
E.forEach(["post", "put", "patch", "query"], function (t) {
  function n(r) {
    return function (s, i, a) {
      return this.request(
        nr(a || {}, {
          method: t,
          headers: r ? { "Content-Type": "multipart/form-data" } : {},
          url: s,
          data: i,
        })
      );
    };
  }
  (Kn.prototype[t] = n()), t !== "query" && (Kn.prototype[t + "Form"] = n(!0));
});
let ib = class Uy {
  constructor(t) {
    if (typeof t != "function")
      throw new TypeError("executor must be a function.");
    let n;
    this.promise = new Promise(function (s) {
      n = s;
    });
    const r = this;
    this.promise.then((l) => {
      if (!r._listeners) return;
      let s = r._listeners.length;
      for (; s-- > 0; ) r._listeners[s](l);
      r._listeners = null;
    }),
      (this.promise.then = (l) => {
        let s;
        const i = new Promise((a) => {
          r.subscribe(a), (s = a);
        }).then(l);
        return (
          (i.cancel = function () {
            r.unsubscribe(s);
          }),
          i
        );
      }),
      t(function (s, i, a) {
        r.reason || ((r.reason = new ss(s, i, a)), n(r.reason));
      });
  }
  throwIfRequested() {
    if (this.reason) throw this.reason;
  }
  subscribe(t) {
    if (this.reason) {
      t(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(t) : (this._listeners = [t]);
  }
  unsubscribe(t) {
    if (!this._listeners) return;
    const n = this._listeners.indexOf(t);
    n !== -1 && this._listeners.splice(n, 1);
  }
  toAbortSignal() {
    const t = new AbortController(),
      n = (r) => {
        t.abort(r);
      };
    return (
      this.subscribe(n),
      (t.signal.unsubscribe = () => this.unsubscribe(n)),
      t.signal
    );
  }
  static source() {
    let t;
    return {
      token: new Uy(function (l) {
        t = l;
      }),
      cancel: t,
    };
  }
};
function ab(e) {
  return function (n) {
    return e.apply(null, n);
  };
}
function ub(e) {
  return E.isObject(e) && e.isAxiosError === !0;
}
const Zs = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  ContentTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  UnprocessableContent: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerReturnsAnUnknownError: 520,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526,
};
Object.entries(Zs).forEach(([e, t]) => {
  Zs[t] === void 0 && (Zs[t] = e);
});
function $y(e) {
  const t = new Kn(e),
    n = fy(Kn.prototype.request, t);
  return (
    E.extend(n, Kn.prototype, t, { allOwnKeys: !0 }),
    E.extend(n, t, null, { allOwnKeys: !0 }),
    (n.create = function (l) {
      return $y(nr(e, l));
    }),
    n
  );
}
const me = $y(ls);
me.Axios = Kn;
me.CanceledError = ss;
me.CancelToken = ib;
me.isCancel = Oy;
me.VERSION = ld;
me.toFormData = gi;
me.AxiosError = M;
me.Cancel = me.CanceledError;
me.all = function (t) {
  return Promise.all(t);
};
me.spread = ab;
me.isAxiosError = ub;
me.mergeConfig = nr;
me.AxiosHeaders = Le;
me.formToJSON = (e) => Py(E.isHTMLForm(e) ? new FormData(e) : e);
me.getAdapter = By.getAdapter;
me.HttpStatusCode = Zs;
me.default = me;
const {
    Axios: y_,
    AxiosError: v_,
    CanceledError: x_,
    isCancel: S_,
    CancelToken: E_,
    VERSION: j_,
    all: C_,
    Cancel: w_,
    isAxiosError: b_,
    spread: k_,
    toFormData: __,
    AxiosHeaders: N_,
    HttpStatusCode: R_,
    formToJSON: T_,
    getAdapter: P_,
    mergeConfig: A_,
    create: O_,
  } = me,
  H = me.create({
    baseURL: "http://localhost:3000/api",
    headers: { "Content-Type": "application/json" },
    timeout: 1e4,
  });
H.interceptors.request.use(
  (e) => {
    const t = localStorage.getItem("cafe_auth_token");
    return t && (e.headers.Authorization = `Bearer ${t}`), e;
  },
  (e) => Promise.reject(e)
);
H.interceptors.response.use(
  (e) => e.data,
  (e) => {
    var l, s, i, a;
    const t = (l = e.response) == null ? void 0 : l.status,
      n = ((s = e.config) == null ? void 0 : s.url) || "";
    t === 401 &&
      !n.includes("/auth/login") &&
      !n.includes("/auth/register") &&
      (localStorage.removeItem("cafe_auth_token"),
      localStorage.removeItem("cafe_auth_user"),
      window.location.pathname !== "/login" &&
        (window.location.href = "/login"));
    const r =
      ((a = (i = e.response) == null ? void 0 : i.data) == null
        ? void 0
        : a.message) ||
      e.message ||
      "Không thể kết nối đến máy chủ backend.";
    return Promise.reject(new Error(r));
  }
);
const os = {
  login: (e) => H.post("/auth/login", e),
  register: (e) => H.post("/auth/register", e),
  getDemoAccounts: () => H.get("/auth/demo-accounts"),
  getMe: () => H.get("/auth/me"),
  changePassword: (e) => H.put("/auth/change-password", e),
};
function* cb(e) {
  var t;
  try {
    const { data: n, onSuccess: r, onError: l } = e.payload,
      s = yield ee(os.login, n);
    s.success && (yield D(vE(s.data)), r && r(s.data));
  } catch (n) {
    yield D(xE(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* db(e) {
  var t;
  try {
    const { data: n, onSuccess: r, onError: l } = e.payload,
      s = yield ee(os.register, n);
    s.success && (yield D(SE(s.data)), r && r(s.data));
  } catch (n) {
    yield D(EE(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* fb() {
  try {
    const e = yield ee(os.getMe);
    e.success && (yield D(jE(e.data)));
  } catch {
    yield D(CE());
  }
}
function* hb(e) {
  var t;
  try {
    const { data: n, onSuccess: r, onError: l } = e.payload,
      s = yield ee(os.changePassword, n);
    s.success && (yield D(wE()), r && r(s.data));
  } catch (n) {
    yield D(bE(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* pb() {
  yield J(Ig.type, cb),
    yield J(Lg.type, db),
    yield J(Mg.type, fb),
    yield J(Dg.type, hb);
}
const or = {
  getAll: (e) => H.get("/orders", { params: e }),
  getById: (e) => H.get(`/orders/${e}`),
  getNotifications: () => H.get("/orders/notifications"),
  create: (e) => H.post("/orders", e),
  markPaid: (e, t) => H.put(`/orders/${e}/pay`, { payment_method: t }),
  updateStatus: (e, t) => H.put(`/orders/${e}/status`, { status: t }),
  delete: (e) => H.delete(`/orders/${e}`),
};
function* mb(e) {
  var t;
  try {
    const n = yield ee(or.getNotifications);
    n.success &&
      (yield D(_E(n.data)),
      (t = e.payload) != null && t.onSuccess && e.payload.onSuccess(n.data));
  } catch {
    yield D(NE());
  }
}
function* gb() {
  yield J($r.type, mb);
}
const yb = { getStats: () => H.get("/dashboard/stats") };
function* vb(e) {
  var t, n;
  try {
    const r = yield ee(yb.getStats);
    r.success &&
      (yield D(AE(r.data)),
      (t = e.payload) != null && t.onSuccess && e.payload.onSuccess(r.data));
  } catch (r) {
    yield D(OE(r.message)),
      (n = e.payload) != null && n.onError && e.payload.onError(r.message);
  }
}
function* xb() {
  yield J(Qc.type, vb);
}
const vi = {
  getAll: () => H.get("/categories"),
  getById: (e) => H.get(`/categories/${e}`),
  create: (e) => H.post("/categories", e),
  update: (e, t) => H.put(`/categories/${e}`, t),
  delete: (e) => H.delete(`/categories/${e}`),
};
function* Sb(e) {
  var t, n;
  try {
    const r = yield ee(vi.getAll);
    r.success &&
      (yield D(ME(r.data)),
      (t = e.payload) != null && t.onSuccess && e.payload.onSuccess(r.data));
  } catch (r) {
    yield D(DE(r.message)),
      (n = e.payload) != null && n.onError && e.payload.onError(r.message);
  }
}
function* Eb(e) {
  var t;
  try {
    const { data: n, onSuccess: r, onError: l } = e.payload,
      s = yield ee(vi.create, n);
    s.success && (yield D(zE(s.data)), r && r(s.data));
  } catch (n) {
    yield D(FE(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* jb(e) {
  var t;
  try {
    const { id: n, data: r, onSuccess: l, onError: s } = e.payload,
      i = yield ee(vi.update, n, r);
    i.success && (yield D(BE(i.data)), l && l(i.data));
  } catch (n) {
    yield D(UE(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* Cb(e) {
  var t;
  try {
    const { id: n, onSuccess: r, onError: l } = e.payload;
    (yield ee(vi.delete, n)).success && (yield D($E(n)), r && r(n));
  } catch (n) {
    yield D(VE(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* wb() {
  yield J(hi.type, Sb),
    yield J(Vg.type, Eb),
    yield J(Wg.type, jb),
    yield J(Hg.type, Cb);
}
const xi = {
  getAll: (e) => H.get("/products", { params: e }),
  getById: (e) => H.get(`/products/${e}`),
  create: (e) => H.post("/products", e),
  update: (e, t) => H.put(`/products/${e}`, t),
  delete: (e) => H.delete(`/products/${e}`),
};
function* bb(e) {
  var t, n, r;
  try {
    const l = (t = e.payload) == null ? void 0 : t.params,
      s = yield ee(xi.getAll, l);
    s.success &&
      (yield D(qE(s.data)),
      (n = e.payload) != null && n.onSuccess && e.payload.onSuccess(s.data));
  } catch (l) {
    yield D(KE(l.message)),
      (r = e.payload) != null && r.onError && e.payload.onError(l.message);
  }
}
function* kb(e) {
  var t;
  try {
    const { data: n, onSuccess: r, onError: l } = e.payload,
      s = yield ee(xi.create, n);
    s.success && (yield D(GE(s.data)), r && r(s.data));
  } catch (n) {
    yield D(QE(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* _b(e) {
  var t;
  try {
    const { id: n, data: r, onSuccess: l, onError: s } = e.payload,
      i = yield ee(xi.update, n, r);
    i.success && (yield D(XE(i.data)), l && l(i.data));
  } catch (n) {
    yield D(YE(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* Nb(e) {
  var t;
  try {
    const { id: n, onSuccess: r, onError: l } = e.payload;
    (yield ee(xi.delete, n)).success && (yield D(JE(n)), r && r(n));
  } catch (n) {
    yield D(ZE(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* Rb() {
  yield J(pi.type, bb),
    yield J(Kg.type, kb),
    yield J(Nu.type, _b),
    yield J(Gg.type, Nb);
}
const Si = {
  getAll: (e) => H.get("/customers", { params: e }),
  getById: (e) => H.get(`/customers/${e}`),
  create: (e) => H.post("/customers", e),
  update: (e, t) => H.put(`/customers/${e}`, t),
  delete: (e) => H.delete(`/customers/${e}`),
};
function* Tb(e) {
  var t, n, r;
  try {
    const l = (t = e.payload) == null ? void 0 : t.params,
      s = yield ee(Si.getAll, l);
    s.success &&
      (yield D(nj(s.data)),
      (n = e.payload) != null && n.onSuccess && e.payload.onSuccess(s.data));
  } catch (l) {
    yield D(rj(l.message)),
      (r = e.payload) != null && r.onError && e.payload.onError(l.message);
  }
}
function* Pb(e) {
  var t;
  try {
    const { data: n, onSuccess: r, onError: l } = e.payload,
      s = yield ee(Si.create, n);
    s.success && (yield D(lj(s.data)), r && r(s.data));
  } catch (n) {
    yield D(sj(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* Ab(e) {
  var t;
  try {
    const { id: n, data: r, onSuccess: l, onError: s } = e.payload,
      i = yield ee(Si.update, n, r);
    i.success && (yield D(oj(i.data)), l && l(i.data));
  } catch (n) {
    yield D(ij(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* Ob(e) {
  var t;
  try {
    const { id: n, onSuccess: r, onError: l } = e.payload;
    (yield ee(Si.delete, n)).success && (yield D(aj(n)), r && r(n));
  } catch (n) {
    yield D(uj(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* Ib() {
  yield J(Xc.type, Tb),
    yield J(Xg.type, Pb),
    yield J(Yg.type, Ab),
    yield J(Jg.type, Ob);
}
const Ei = {
  getAll: (e) => H.get("/employees", { params: e }),
  getById: (e) => H.get(`/employees/${e}`),
  create: (e) => H.post("/employees", e),
  update: (e, t) => H.put(`/employees/${e}`, t),
  delete: (e) => H.delete(`/employees/${e}`),
};
function* Lb(e) {
  var t, n, r;
  try {
    const l = (t = e.payload) == null ? void 0 : t.params,
      s = yield ee(Ei.getAll, l);
    s.success &&
      (yield D(fj(s.data)),
      (n = e.payload) != null && n.onSuccess && e.payload.onSuccess(s.data));
  } catch (l) {
    yield D(hj(l.message)),
      (r = e.payload) != null && r.onError && e.payload.onError(l.message);
  }
}
function* Mb(e) {
  var t;
  try {
    const { data: n, onSuccess: r, onError: l } = e.payload,
      s = yield ee(Ei.create, n);
    s.success && (yield D(pj(s.data)), r && r(s.data));
  } catch (n) {
    yield D(mj(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* Db(e) {
  var t;
  try {
    const { id: n, data: r, onSuccess: l, onError: s } = e.payload,
      i = yield ee(Ei.update, n, r);
    i.success && (yield D(gj(i.data)), l && l(i.data));
  } catch (n) {
    yield D(yj(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* zb(e) {
  var t;
  try {
    const { id: n, onSuccess: r, onError: l } = e.payload;
    (yield ee(Ei.delete, n)).success && (yield D(vj(n)), r && r(n));
  } catch (n) {
    yield D(xj(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* Fb() {
  yield J(Yc.type, Lb),
    yield J(ey.type, Mb),
    yield J(ty.type, Db),
    yield J(ny.type, zb);
}
const ji = {
  getAll: (e) => H.get("/tables", { params: e }),
  getById: (e) => H.get(`/tables/${e}`),
  create: (e) => H.post("/tables", e),
  update: (e, t) => H.put(`/tables/${e}`, t),
  delete: (e) => H.delete(`/tables/${e}`),
};
function* Bb(e) {
  var t, n, r;
  try {
    const l = (t = e.payload) == null ? void 0 : t.params,
      s = yield ee(ji.getAll, l);
    s.success &&
      (yield D(jj(s.data)),
      (n = e.payload) != null && n.onSuccess && e.payload.onSuccess(s.data));
  } catch (l) {
    yield D(Cj(l.message)),
      (r = e.payload) != null && r.onError && e.payload.onError(l.message);
  }
}
function* Ub(e) {
  var t;
  try {
    const { data: n, onSuccess: r, onError: l } = e.payload,
      s = yield ee(ji.create, n);
    s.success && (yield D(wj(s.data)), r && r(s.data));
  } catch (n) {
    yield D(bj(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* $b(e) {
  var t;
  try {
    const { id: n, data: r, onSuccess: l, onError: s } = e.payload,
      i = yield ee(ji.update, n, r);
    i.success && (yield D(kj(i.data)), l && l(i.data));
  } catch (n) {
    yield D(_j(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* Vb(e) {
  var t;
  try {
    const { id: n, onSuccess: r, onError: l } = e.payload;
    (yield ee(ji.delete, n)).success && (yield D(Nj(n)), r && r(n));
  } catch (n) {
    yield D(Rj(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* Wb() {
  yield J(An.type, Bb),
    yield J(ly.type, Ub),
    yield J(Ru.type, $b),
    yield J(sy.type, Vb);
}
function* Hb(e) {
  var t, n, r;
  try {
    const l = (t = e.payload) == null ? void 0 : t.params,
      s = yield ee(or.getAll, l);
    s.success &&
      (yield D(Aj(s.data)),
      (n = e.payload) != null && n.onSuccess && e.payload.onSuccess(s.data));
  } catch (l) {
    yield D(Oj(l.message)),
      (r = e.payload) != null && r.onError && e.payload.onError(l.message);
  }
}
function* qb(e) {
  var t;
  try {
    const { id: n, onSuccess: r, onError: l } = e.payload,
      s = yield ee(or.getById, n);
    s.success && (yield D(Ij(s.data)), r && r(s.data));
  } catch (n) {
    yield D(Lj(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* Kb(e) {
  var t;
  try {
    const { data: n, onSuccess: r, onError: l } = e.payload,
      s = yield ee(or.create, n);
    s.success &&
      (yield D(Mj(s.data)), yield D(An()), yield D($r()), r && r(s.data));
  } catch (n) {
    yield D(Dj(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* Gb(e) {
  var t;
  try {
    const { id: n, payment_method: r, onSuccess: l, onError: s } = e.payload,
      i = yield ee(or.markPaid, n, r);
    i.success && (yield D(zj(i.data)), yield D($r()), l && l(i.data));
  } catch (n) {
    yield D(Fj(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* Qb(e) {
  var t;
  try {
    const { id: n, status: r, onSuccess: l, onError: s } = e.payload,
      i = yield ee(or.updateStatus, n, r);
    i.success &&
      (yield D(Bj(i.data)), yield D(An()), yield D($r()), l && l(i.data));
  } catch (n) {
    yield D(Uj(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* Xb(e) {
  var t;
  try {
    const { id: n, onSuccess: r, onError: l } = e.payload;
    (yield ee(or.delete, n)).success &&
      (yield D($j(n)), yield D(An()), yield D($r()), r && r(n));
  } catch (n) {
    yield D(Vj(n.message)),
      (t = e.payload) != null && t.onError && e.payload.onError(n.message);
  }
}
function* Yb() {
  yield J(qn.type, Hb),
    yield J(iy.type, qb),
    yield J(Jc.type, Kb),
    yield J(ay.type, Gb),
    yield J(Io.type, Qb),
    yield J(uy.type, Xb);
}
const Jb = {
  getAll: (e) => H.get("/payments", { params: e }),
  getById: (e) => H.get(`/payments/${e}`),
  create: (e) => H.post("/payments", e),
  update: (e, t) => H.put(`/payments/${e}`, t),
  delete: (e) => H.delete(`/payments/${e}`),
};
function* Zb(e) {
  var t, n, r;
  try {
    const l = (t = e.payload) == null ? void 0 : t.params,
      s = yield ee(Jb.getAll, l);
    s.success &&
      (yield D(Kj(s.data)),
      (n = e.payload) != null && n.onSuccess && e.payload.onSuccess(s.data));
  } catch (l) {
    yield D(Gj(l.message)),
      (r = e.payload) != null && r.onError && e.payload.onError(l.message);
  }
}
function* e2() {
  yield J(dy.type, Zb);
}
function* t2() {
  yield AS([
    at(pb),
    at(gb),
    at(xb),
    at(wb),
    at(Rb),
    at(Ib),
    at(Fb),
    at(Wb),
    at(Yb),
    at(e2),
  ]);
}
const Vy = mE(),
  n2 = W1({
    reducer: Xj,
    middleware: (e) => e({ thunk: !1, serializableCheck: !1 }).concat(Vy),
  });
Vy.run(t2);
/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function Hl() {
  return (
    (Hl = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Hl.apply(null, arguments)
  );
}
var hn;
(function (e) {
  (e.Pop = "POP"), (e.Push = "PUSH"), (e.Replace = "REPLACE");
})(hn || (hn = {}));
const ih = "popstate";
function r2(e) {
  e === void 0 && (e = {});
  function t(r, l) {
    let { pathname: s, search: i, hash: a } = r.location;
    return Ou(
      "",
      { pathname: s, search: i, hash: a },
      (l.state && l.state.usr) || null,
      (l.state && l.state.key) || "default"
    );
  }
  function n(r, l) {
    return typeof l == "string" ? l : Do(l);
  }
  return s2(t, n, null, e);
}
function de(e, t) {
  if (e === !1 || e === null || typeof e > "u") throw new Error(t);
}
function Wy(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t);
    } catch {}
  }
}
function l2() {
  return Math.random().toString(36).substr(2, 8);
}
function ah(e, t) {
  return { usr: e.state, key: e.key, idx: t };
}
function Ou(e, t, n, r) {
  return (
    n === void 0 && (n = null),
    Hl(
      { pathname: typeof e == "string" ? e : e.pathname, search: "", hash: "" },
      typeof t == "string" ? Hr(t) : t,
      { state: n, key: (t && t.key) || r || l2() }
    )
  );
}
function Do(e) {
  let { pathname: t = "/", search: n = "", hash: r = "" } = e;
  return (
    n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
  );
}
function Hr(e) {
  let t = {};
  if (e) {
    let n = e.indexOf("#");
    n >= 0 && ((t.hash = e.substr(n)), (e = e.substr(0, n)));
    let r = e.indexOf("?");
    r >= 0 && ((t.search = e.substr(r)), (e = e.substr(0, r))),
      e && (t.pathname = e);
  }
  return t;
}
function s2(e, t, n, r) {
  r === void 0 && (r = {});
  let { window: l = document.defaultView, v5Compat: s = !1 } = r,
    i = l.history,
    a = hn.Pop,
    u = null,
    d = c();
  d == null && ((d = 0), i.replaceState(Hl({}, i.state, { idx: d }), ""));
  function c() {
    return (i.state || { idx: null }).idx;
  }
  function f() {
    a = hn.Pop;
    let C = c(),
      p = C == null ? null : C - d;
    (d = C), u && u({ action: a, location: j.location, delta: p });
  }
  function m(C, p) {
    a = hn.Push;
    let h = Ou(j.location, C, p);
    d = c() + 1;
    let g = ah(h, d),
      x = j.createHref(h);
    try {
      i.pushState(g, "", x);
    } catch (b) {
      if (b instanceof DOMException && b.name === "DataCloneError") throw b;
      l.location.assign(x);
    }
    s && u && u({ action: a, location: j.location, delta: 1 });
  }
  function y(C, p) {
    a = hn.Replace;
    let h = Ou(j.location, C, p);
    d = c();
    let g = ah(h, d),
      x = j.createHref(h);
    i.replaceState(g, "", x),
      s && u && u({ action: a, location: j.location, delta: 0 });
  }
  function v(C) {
    let p = l.location.origin !== "null" ? l.location.origin : l.location.href,
      h = typeof C == "string" ? C : Do(C);
    return (
      (h = h.replace(/ $/, "%20")),
      de(
        p,
        "No window.location.(origin|href) available to create URL for href: " +
          h
      ),
      new URL(h, p)
    );
  }
  let j = {
    get action() {
      return a;
    },
    get location() {
      return e(l, i);
    },
    listen(C) {
      if (u) throw new Error("A history only accepts one active listener");
      return (
        l.addEventListener(ih, f),
        (u = C),
        () => {
          l.removeEventListener(ih, f), (u = null);
        }
      );
    },
    createHref(C) {
      return t(l, C);
    },
    createURL: v,
    encodeLocation(C) {
      let p = v(C);
      return { pathname: p.pathname, search: p.search, hash: p.hash };
    },
    push: m,
    replace: y,
    go(C) {
      return i.go(C);
    },
  };
  return j;
}
var uh;
(function (e) {
  (e.data = "data"),
    (e.deferred = "deferred"),
    (e.redirect = "redirect"),
    (e.error = "error");
})(uh || (uh = {}));
function o2(e, t, n) {
  return n === void 0 && (n = "/"), i2(e, t, n);
}
function i2(e, t, n, r) {
  let l = typeof t == "string" ? Hr(t) : t,
    s = zr(l.pathname || "/", n);
  if (s == null) return null;
  let i = Hy(e);
  a2(i);
  let a = null,
    u = x2(s);
  for (let d = 0; a == null && d < i.length; ++d) a = y2(i[d], u);
  return a;
}
function Hy(e, t, n, r) {
  t === void 0 && (t = []), n === void 0 && (n = []), r === void 0 && (r = "");
  let l = (s, i, a) => {
    let u = {
      relativePath: a === void 0 ? s.path || "" : a,
      caseSensitive: s.caseSensitive === !0,
      childrenIndex: i,
      route: s,
    };
    u.relativePath.startsWith("/") &&
      (de(
        u.relativePath.startsWith(r),
        'Absolute route path "' +
          u.relativePath +
          '" nested under path ' +
          ('"' + r + '" is not valid. An absolute child route path ') +
          "must start with the combined path of all its parent routes."
      ),
      (u.relativePath = u.relativePath.slice(r.length)));
    let d = Cn([r, u.relativePath]),
      c = n.concat(u);
    s.children &&
      s.children.length > 0 &&
      (de(
        s.index !== !0,
        "Index routes must not have child routes. Please remove " +
          ('all child routes from route path "' + d + '".')
      ),
      Hy(s.children, t, c, d)),
      !(s.path == null && !s.index) &&
        t.push({ path: d, score: m2(d, s.index), routesMeta: c });
  };
  return (
    e.forEach((s, i) => {
      var a;
      if (s.path === "" || !((a = s.path) != null && a.includes("?"))) l(s, i);
      else for (let u of qy(s.path)) l(s, i, u);
    }),
    t
  );
}
function qy(e) {
  let t = e.split("/");
  if (t.length === 0) return [];
  let [n, ...r] = t,
    l = n.endsWith("?"),
    s = n.replace(/\?$/, "");
  if (r.length === 0) return l ? [s, ""] : [s];
  let i = qy(r.join("/")),
    a = [];
  return (
    a.push(...i.map((u) => (u === "" ? s : [s, u].join("/")))),
    l && a.push(...i),
    a.map((u) => (e.startsWith("/") && u === "" ? "/" : u))
  );
}
function a2(e) {
  e.sort((t, n) =>
    t.score !== n.score
      ? n.score - t.score
      : g2(
          t.routesMeta.map((r) => r.childrenIndex),
          n.routesMeta.map((r) => r.childrenIndex)
        )
  );
}
const u2 = /^:[\w-]+$/,
  c2 = 3,
  d2 = 2,
  f2 = 1,
  h2 = 10,
  p2 = -2,
  ch = (e) => e === "*";
function m2(e, t) {
  let n = e.split("/"),
    r = n.length;
  return (
    n.some(ch) && (r += p2),
    t && (r += d2),
    n
      .filter((l) => !ch(l))
      .reduce((l, s) => l + (u2.test(s) ? c2 : s === "" ? f2 : h2), r)
  );
}
function g2(e, t) {
  return e.length === t.length && e.slice(0, -1).every((r, l) => r === t[l])
    ? e[e.length - 1] - t[t.length - 1]
    : 0;
}
function y2(e, t, n) {
  let { routesMeta: r } = e,
    l = {},
    s = "/",
    i = [];
  for (let a = 0; a < r.length; ++a) {
    let u = r[a],
      d = a === r.length - 1,
      c = s === "/" ? t : t.slice(s.length) || "/",
      f = Iu(
        { path: u.relativePath, caseSensitive: u.caseSensitive, end: d },
        c
      ),
      m = u.route;
    if (!f) return null;
    Object.assign(l, f.params),
      i.push({
        params: l,
        pathname: Cn([s, f.pathname]),
        pathnameBase: j2(Cn([s, f.pathnameBase])),
        route: m,
      }),
      f.pathnameBase !== "/" && (s = Cn([s, f.pathnameBase]));
  }
  return i;
}
function Iu(e, t) {
  typeof e == "string" && (e = { path: e, caseSensitive: !1, end: !0 });
  let [n, r] = v2(e.path, e.caseSensitive, e.end),
    l = t.match(n);
  if (!l) return null;
  let s = l[0],
    i = s.replace(/(.)\/+$/, "$1"),
    a = l.slice(1);
  return {
    params: r.reduce((d, c, f) => {
      let { paramName: m, isOptional: y } = c;
      if (m === "*") {
        let j = a[f] || "";
        i = s.slice(0, s.length - j.length).replace(/(.)\/+$/, "$1");
      }
      const v = a[f];
      return (
        y && !v ? (d[m] = void 0) : (d[m] = (v || "").replace(/%2F/g, "/")), d
      );
    }, {}),
    pathname: s,
    pathnameBase: i,
    pattern: e,
  };
}
function v2(e, t, n) {
  t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    Wy(
      e === "*" || !e.endsWith("*") || e.endsWith("/*"),
      'Route path "' +
        e +
        '" will be treated as if it were ' +
        ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') +
        "always follow a `/` in the pattern. To get rid of this warning, " +
        ('please change the route path to "' + e.replace(/\*$/, "/*") + '".')
    );
  let r = [],
    l =
      "^" +
      e
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (i, a, u) => (
            r.push({ paramName: a, isOptional: u != null }),
            u ? "/?([^\\/]+)?" : "/([^\\/]+)"
          )
        );
  return (
    e.endsWith("*")
      ? (r.push({ paramName: "*" }),
        (l += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : n
      ? (l += "\\/*$")
      : e !== "" && e !== "/" && (l += "(?:(?=\\/|$))"),
    [new RegExp(l, t ? void 0 : "i"), r]
  );
}
function x2(e) {
  try {
    return e
      .split("/")
      .map((t) => decodeURIComponent(t).replace(/\//g, "%2F"))
      .join("/");
  } catch (t) {
    return (
      Wy(
        !1,
        'The URL path "' +
          e +
          '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' +
          ("encoding (" + t + ").")
      ),
      e
    );
  }
}
function zr(e, t) {
  if (t === "/") return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let n = t.endsWith("/") ? t.length - 1 : t.length,
    r = e.charAt(n);
  return r && r !== "/" ? null : e.slice(n) || "/";
}
function S2(e, t) {
  t === void 0 && (t = "/");
  let {
      pathname: n,
      search: r = "",
      hash: l = "",
    } = typeof e == "string" ? Hr(e) : e,
    s;
  return (
    n
      ? ((n = Ky(n)),
        n.startsWith("/") ? (s = dh(n.substring(1), "/")) : (s = dh(n, t)))
      : (s = t),
    { pathname: s, search: C2(r), hash: w2(l) }
  );
}
function dh(e, t) {
  let n = t.replace(/\/+$/, "").split("/");
  return (
    e.split("/").forEach((l) => {
      l === ".." ? n.length > 1 && n.pop() : l !== "." && n.push(l);
    }),
    n.length > 1 ? n.join("/") : "/"
  );
}
function Ca(e, t, n, r) {
  return (
    "Cannot include a '" +
    e +
    "' character in a manually specified " +
    ("`to." +
      t +
      "` field [" +
      JSON.stringify(r) +
      "].  Please separate it out to the ") +
    ("`to." + n + "` field. Alternatively you may provide the full path as ") +
    'a string in <Link to="..."> and the router will parse it for you.'
  );
}
function E2(e) {
  return e.filter(
    (t, n) => n === 0 || (t.route.path && t.route.path.length > 0)
  );
}
function od(e, t) {
  let n = E2(e);
  return t
    ? n.map((r, l) => (l === n.length - 1 ? r.pathname : r.pathnameBase))
    : n.map((r) => r.pathnameBase);
}
function id(e, t, n, r) {
  r === void 0 && (r = !1);
  let l;
  typeof e == "string"
    ? (l = Hr(e))
    : ((l = Hl({}, e)),
      de(
        !l.pathname || !l.pathname.includes("?"),
        Ca("?", "pathname", "search", l)
      ),
      de(
        !l.pathname || !l.pathname.includes("#"),
        Ca("#", "pathname", "hash", l)
      ),
      de(!l.search || !l.search.includes("#"), Ca("#", "search", "hash", l)));
  let s = e === "" || l.pathname === "",
    i = s ? "/" : l.pathname,
    a;
  if (i == null) a = n;
  else {
    let f = t.length - 1;
    if (!r && i.startsWith("..")) {
      let m = i.split("/");
      for (; m[0] === ".."; ) m.shift(), (f -= 1);
      l.pathname = m.join("/");
    }
    a = f >= 0 ? t[f] : "/";
  }
  let u = S2(l, a),
    d = i && i !== "/" && i.endsWith("/"),
    c = (s || i === ".") && n.endsWith("/");
  return !u.pathname.endsWith("/") && (d || c) && (u.pathname += "/"), u;
}
const Ky = (e) => e.replace(/\/\/+/g, "/"),
  Cn = (e) => Ky(e.join("/")),
  j2 = (e) => e.replace(/\/+$/, "").replace(/^\/*/, "/"),
  C2 = (e) => (!e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e),
  w2 = (e) => (!e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e);
function b2(e) {
  return (
    e != null &&
    typeof e.status == "number" &&
    typeof e.statusText == "string" &&
    typeof e.internal == "boolean" &&
    "data" in e
  );
}
const Gy = ["post", "put", "patch", "delete"];
new Set(Gy);
const k2 = ["get", ...Gy];
new Set(k2);
/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function ql() {
  return (
    (ql = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    ql.apply(null, arguments)
  );
}
const Ci = S.createContext(null),
  Qy = S.createContext(null),
  Zt = S.createContext(null),
  wi = S.createContext(null),
  en = S.createContext({ outlet: null, matches: [], isDataRoute: !1 }),
  Xy = S.createContext(null);
function _2(e, t) {
  let { relative: n } = t === void 0 ? {} : t;
  qr() || de(!1);
  let { basename: r, navigator: l } = S.useContext(Zt),
    { hash: s, pathname: i, search: a } = bi(e, { relative: n }),
    u = i;
  return (
    r !== "/" && (u = i === "/" ? r : Cn([r, i])),
    l.createHref({ pathname: u, search: a, hash: s })
  );
}
function qr() {
  return S.useContext(wi) != null;
}
function tn() {
  return qr() || de(!1), S.useContext(wi).location;
}
function Yy(e) {
  S.useContext(Zt).static || S.useLayoutEffect(e);
}
function nn() {
  let { isDataRoute: e } = S.useContext(en);
  return e ? $2() : N2();
}
function N2() {
  qr() || de(!1);
  let e = S.useContext(Ci),
    { basename: t, future: n, navigator: r } = S.useContext(Zt),
    { matches: l } = S.useContext(en),
    { pathname: s } = tn(),
    i = JSON.stringify(od(l, n.v7_relativeSplatPath)),
    a = S.useRef(!1);
  return (
    Yy(() => {
      a.current = !0;
    }),
    S.useCallback(
      function (d, c) {
        if ((c === void 0 && (c = {}), !a.current)) return;
        if (typeof d == "number") {
          r.go(d);
          return;
        }
        let f = id(d, JSON.parse(i), s, c.relative === "path");
        e == null &&
          t !== "/" &&
          (f.pathname = f.pathname === "/" ? t : Cn([t, f.pathname])),
          (c.replace ? r.replace : r.push)(f, c.state, c);
      },
      [t, r, i, s, e]
    )
  );
}
const R2 = S.createContext(null);
function T2(e) {
  let t = S.useContext(en).outlet;
  return t && S.createElement(R2.Provider, { value: e }, t);
}
function bi(e, t) {
  let { relative: n } = t === void 0 ? {} : t,
    { future: r } = S.useContext(Zt),
    { matches: l } = S.useContext(en),
    { pathname: s } = tn(),
    i = JSON.stringify(od(l, r.v7_relativeSplatPath));
  return S.useMemo(() => id(e, JSON.parse(i), s, n === "path"), [e, i, s, n]);
}
function P2(e, t) {
  return A2(e, t);
}
function A2(e, t, n, r) {
  qr() || de(!1);
  let { navigator: l } = S.useContext(Zt),
    { matches: s } = S.useContext(en),
    i = s[s.length - 1],
    a = i ? i.params : {};
  i && i.pathname;
  let u = i ? i.pathnameBase : "/";
  i && i.route;
  let d = tn(),
    c;
  if (t) {
    var f;
    let C = typeof t == "string" ? Hr(t) : t;
    u === "/" || ((f = C.pathname) != null && f.startsWith(u)) || de(!1),
      (c = C);
  } else c = d;
  let m = c.pathname || "/",
    y = m;
  if (u !== "/") {
    let C = u.replace(/^\//, "").split("/");
    y = "/" + m.replace(/^\//, "").split("/").slice(C.length).join("/");
  }
  let v = o2(e, { pathname: y }),
    j = D2(
      v &&
        v.map((C) =>
          Object.assign({}, C, {
            params: Object.assign({}, a, C.params),
            pathname: Cn([
              u,
              l.encodeLocation
                ? l.encodeLocation(C.pathname).pathname
                : C.pathname,
            ]),
            pathnameBase:
              C.pathnameBase === "/"
                ? u
                : Cn([
                    u,
                    l.encodeLocation
                      ? l.encodeLocation(C.pathnameBase).pathname
                      : C.pathnameBase,
                  ]),
          })
        ),
      s,
      n,
      r
    );
  return t && j
    ? S.createElement(
        wi.Provider,
        {
          value: {
            location: ql(
              {
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default",
              },
              c
            ),
            navigationType: hn.Pop,
          },
        },
        j
      )
    : j;
}
function O2() {
  let e = U2(),
    t = b2(e)
      ? e.status + " " + e.statusText
      : e instanceof Error
      ? e.message
      : JSON.stringify(e),
    n = e instanceof Error ? e.stack : null,
    l = { padding: "0.5rem", backgroundColor: "rgba(200,200,200, 0.5)" };
  return S.createElement(
    S.Fragment,
    null,
    S.createElement("h2", null, "Unexpected Application Error!"),
    S.createElement("h3", { style: { fontStyle: "italic" } }, t),
    n ? S.createElement("pre", { style: l }, n) : null,
    null
  );
}
const I2 = S.createElement(O2, null);
class L2 extends S.Component {
  constructor(t) {
    super(t),
      (this.state = {
        location: t.location,
        revalidation: t.revalidation,
        error: t.error,
      });
  }
  static getDerivedStateFromError(t) {
    return { error: t };
  }
  static getDerivedStateFromProps(t, n) {
    return n.location !== t.location ||
      (n.revalidation !== "idle" && t.revalidation === "idle")
      ? { error: t.error, location: t.location, revalidation: t.revalidation }
      : {
          error: t.error !== void 0 ? t.error : n.error,
          location: n.location,
          revalidation: t.revalidation || n.revalidation,
        };
  }
  componentDidCatch(t, n) {
    console.error(
      "React Router caught the following error during render",
      t,
      n
    );
  }
  render() {
    return this.state.error !== void 0
      ? S.createElement(
          en.Provider,
          { value: this.props.routeContext },
          S.createElement(Xy.Provider, {
            value: this.state.error,
            children: this.props.component,
          })
        )
      : this.props.children;
  }
}
function M2(e) {
  let { routeContext: t, match: n, children: r } = e,
    l = S.useContext(Ci);
  return (
    l &&
      l.static &&
      l.staticContext &&
      (n.route.errorElement || n.route.ErrorBoundary) &&
      (l.staticContext._deepestRenderedBoundaryId = n.route.id),
    S.createElement(en.Provider, { value: t }, r)
  );
}
function D2(e, t, n, r) {
  var l;
  if (
    (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null)
  ) {
    var s;
    if (!n) return null;
    if (n.errors) e = n.matches;
    else if (
      (s = r) != null &&
      s.v7_partialHydration &&
      t.length === 0 &&
      !n.initialized &&
      n.matches.length > 0
    )
      e = n.matches;
    else return null;
  }
  let i = e,
    a = (l = n) == null ? void 0 : l.errors;
  if (a != null) {
    let c = i.findIndex(
      (f) => f.route.id && (a == null ? void 0 : a[f.route.id]) !== void 0
    );
    c >= 0 || de(!1), (i = i.slice(0, Math.min(i.length, c + 1)));
  }
  let u = !1,
    d = -1;
  if (n && r && r.v7_partialHydration)
    for (let c = 0; c < i.length; c++) {
      let f = i[c];
      if (
        ((f.route.HydrateFallback || f.route.hydrateFallbackElement) && (d = c),
        f.route.id)
      ) {
        let { loaderData: m, errors: y } = n,
          v =
            f.route.loader &&
            m[f.route.id] === void 0 &&
            (!y || y[f.route.id] === void 0);
        if (f.route.lazy || v) {
          (u = !0), d >= 0 ? (i = i.slice(0, d + 1)) : (i = [i[0]]);
          break;
        }
      }
    }
  return i.reduceRight((c, f, m) => {
    let y,
      v = !1,
      j = null,
      C = null;
    n &&
      ((y = a && f.route.id ? a[f.route.id] : void 0),
      (j = f.route.errorElement || I2),
      u &&
        (d < 0 && m === 0
          ? (V2("route-fallback"), (v = !0), (C = null))
          : d === m &&
            ((v = !0), (C = f.route.hydrateFallbackElement || null))));
    let p = t.concat(i.slice(0, m + 1)),
      h = () => {
        let g;
        return (
          y
            ? (g = j)
            : v
            ? (g = C)
            : f.route.Component
            ? (g = S.createElement(f.route.Component, null))
            : f.route.element
            ? (g = f.route.element)
            : (g = c),
          S.createElement(M2, {
            match: f,
            routeContext: { outlet: c, matches: p, isDataRoute: n != null },
            children: g,
          })
        );
      };
    return n && (f.route.ErrorBoundary || f.route.errorElement || m === 0)
      ? S.createElement(L2, {
          location: n.location,
          revalidation: n.revalidation,
          component: j,
          error: y,
          children: h(),
          routeContext: { outlet: null, matches: p, isDataRoute: !0 },
        })
      : h();
  }, null);
}
var Jy = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      e
    );
  })(Jy || {}),
  Zy = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseLoaderData = "useLoaderData"),
      (e.UseActionData = "useActionData"),
      (e.UseRouteError = "useRouteError"),
      (e.UseNavigation = "useNavigation"),
      (e.UseRouteLoaderData = "useRouteLoaderData"),
      (e.UseMatches = "useMatches"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      (e.UseRouteId = "useRouteId"),
      e
    );
  })(Zy || {});
function z2(e) {
  let t = S.useContext(Ci);
  return t || de(!1), t;
}
function F2(e) {
  let t = S.useContext(Qy);
  return t || de(!1), t;
}
function B2(e) {
  let t = S.useContext(en);
  return t || de(!1), t;
}
function ev(e) {
  let t = B2(),
    n = t.matches[t.matches.length - 1];
  return n.route.id || de(!1), n.route.id;
}
function U2() {
  var e;
  let t = S.useContext(Xy),
    n = F2(),
    r = ev();
  return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r];
}
function $2() {
  let { router: e } = z2(Jy.UseNavigateStable),
    t = ev(Zy.UseNavigateStable),
    n = S.useRef(!1);
  return (
    Yy(() => {
      n.current = !0;
    }),
    S.useCallback(
      function (l, s) {
        s === void 0 && (s = {}),
          n.current &&
            (typeof l == "number"
              ? e.navigate(l)
              : e.navigate(l, ql({ fromRouteId: t }, s)));
      },
      [e, t]
    )
  );
}
const fh = {};
function V2(e, t, n) {
  fh[e] || (fh[e] = !0);
}
function W2(e, t) {
  e == null || e.v7_startTransition, e == null || e.v7_relativeSplatPath;
}
function Lu(e) {
  let { to: t, replace: n, state: r, relative: l } = e;
  qr() || de(!1);
  let { future: s, static: i } = S.useContext(Zt),
    { matches: a } = S.useContext(en),
    { pathname: u } = tn(),
    d = nn(),
    c = id(t, od(a, s.v7_relativeSplatPath), u, l === "path"),
    f = JSON.stringify(c);
  return (
    S.useEffect(
      () => d(JSON.parse(f), { replace: n, state: r, relative: l }),
      [d, f, l, n, r]
    ),
    null
  );
}
function H2(e) {
  return T2(e.context);
}
function Oe(e) {
  de(!1);
}
function q2(e) {
  let {
    basename: t = "/",
    children: n = null,
    location: r,
    navigationType: l = hn.Pop,
    navigator: s,
    static: i = !1,
    future: a,
  } = e;
  qr() && de(!1);
  let u = t.replace(/^\/*/, "/"),
    d = S.useMemo(
      () => ({
        basename: u,
        navigator: s,
        static: i,
        future: ql({ v7_relativeSplatPath: !1 }, a),
      }),
      [u, a, s, i]
    );
  typeof r == "string" && (r = Hr(r));
  let {
      pathname: c = "/",
      search: f = "",
      hash: m = "",
      state: y = null,
      key: v = "default",
    } = r,
    j = S.useMemo(() => {
      let C = zr(c, u);
      return C == null
        ? null
        : {
            location: { pathname: C, search: f, hash: m, state: y, key: v },
            navigationType: l,
          };
    }, [u, c, f, m, y, v, l]);
  return j == null
    ? null
    : S.createElement(
        Zt.Provider,
        { value: d },
        S.createElement(wi.Provider, { children: n, value: j })
      );
}
function K2(e) {
  let { children: t, location: n } = e;
  return P2(Mu(t), n);
}
new Promise(() => {});
function Mu(e, t) {
  t === void 0 && (t = []);
  let n = [];
  return (
    S.Children.forEach(e, (r, l) => {
      if (!S.isValidElement(r)) return;
      let s = [...t, l];
      if (r.type === S.Fragment) {
        n.push.apply(n, Mu(r.props.children, s));
        return;
      }
      r.type !== Oe && de(!1), !r.props.index || !r.props.children || de(!1);
      let i = {
        id: r.props.id || s.join("-"),
        caseSensitive: r.props.caseSensitive,
        element: r.props.element,
        Component: r.props.Component,
        index: r.props.index,
        path: r.props.path,
        loader: r.props.loader,
        action: r.props.action,
        errorElement: r.props.errorElement,
        ErrorBoundary: r.props.ErrorBoundary,
        hasErrorBoundary:
          r.props.ErrorBoundary != null || r.props.errorElement != null,
        shouldRevalidate: r.props.shouldRevalidate,
        handle: r.props.handle,
        lazy: r.props.lazy,
      };
      r.props.children && (i.children = Mu(r.props.children, s)), n.push(i);
    }),
    n
  );
}
/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function zo() {
  return (
    (zo = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    zo.apply(null, arguments)
  );
}
function tv(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function G2(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function Q2(e, t) {
  return e.button === 0 && (!t || t === "_self") && !G2(e);
}
function Du(e) {
  return (
    e === void 0 && (e = ""),
    new URLSearchParams(
      typeof e == "string" || Array.isArray(e) || e instanceof URLSearchParams
        ? e
        : Object.keys(e).reduce((t, n) => {
            let r = e[n];
            return t.concat(Array.isArray(r) ? r.map((l) => [n, l]) : [[n, r]]);
          }, [])
    )
  );
}
function X2(e, t) {
  let n = Du(e);
  return (
    t &&
      t.forEach((r, l) => {
        n.has(l) ||
          t.getAll(l).forEach((s) => {
            n.append(l, s);
          });
      }),
    n
  );
}
const Y2 = [
    "onClick",
    "relative",
    "reloadDocument",
    "replace",
    "state",
    "target",
    "to",
    "preventScrollReset",
    "viewTransition",
  ],
  J2 = [
    "aria-current",
    "caseSensitive",
    "className",
    "end",
    "style",
    "to",
    "viewTransition",
    "children",
  ],
  Z2 = "6";
try {
  window.__reactRouterVersion = Z2;
} catch {}
const ek = S.createContext({ isTransitioning: !1 }),
  tk = "startTransition",
  hh = Av[tk];
function nk(e) {
  let { basename: t, children: n, future: r, window: l } = e,
    s = S.useRef();
  s.current == null && (s.current = r2({ window: l, v5Compat: !0 }));
  let i = s.current,
    [a, u] = S.useState({ action: i.action, location: i.location }),
    { v7_startTransition: d } = r || {},
    c = S.useCallback(
      (f) => {
        d && hh ? hh(() => u(f)) : u(f);
      },
      [u, d]
    );
  return (
    S.useLayoutEffect(() => i.listen(c), [i, c]),
    S.useEffect(() => W2(r), [r]),
    S.createElement(q2, {
      basename: t,
      children: n,
      location: a.location,
      navigationType: a.action,
      navigator: i,
      future: r,
    })
  );
}
const rk =
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u",
  lk = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  zu = S.forwardRef(function (t, n) {
    let {
        onClick: r,
        relative: l,
        reloadDocument: s,
        replace: i,
        state: a,
        target: u,
        to: d,
        preventScrollReset: c,
        viewTransition: f,
      } = t,
      m = tv(t, Y2),
      { basename: y } = S.useContext(Zt),
      v,
      j = !1;
    if (typeof d == "string" && lk.test(d) && ((v = d), rk))
      try {
        let g = new URL(window.location.href),
          x = d.startsWith("//") ? new URL(g.protocol + d) : new URL(d),
          b = zr(x.pathname, y);
        x.origin === g.origin && b != null
          ? (d = b + x.search + x.hash)
          : (j = !0);
      } catch {}
    let C = _2(d, { relative: l }),
      p = ik(d, {
        replace: i,
        state: a,
        target: u,
        preventScrollReset: c,
        relative: l,
        viewTransition: f,
      });
    function h(g) {
      r && r(g), g.defaultPrevented || p(g);
    }
    return S.createElement(
      "a",
      zo({}, m, { href: v || C, onClick: j || s ? r : h, ref: n, target: u })
    );
  }),
  sk = S.forwardRef(function (t, n) {
    let {
        "aria-current": r = "page",
        caseSensitive: l = !1,
        className: s = "",
        end: i = !1,
        style: a,
        to: u,
        viewTransition: d,
        children: c,
      } = t,
      f = tv(t, J2),
      m = bi(u, { relative: f.relative }),
      y = tn(),
      v = S.useContext(Qy),
      { navigator: j, basename: C } = S.useContext(Zt),
      p = v != null && uk(m) && d === !0,
      h = j.encodeLocation ? j.encodeLocation(m).pathname : m.pathname,
      g = y.pathname,
      x =
        v && v.navigation && v.navigation.location
          ? v.navigation.location.pathname
          : null;
    l ||
      ((g = g.toLowerCase()),
      (x = x ? x.toLowerCase() : null),
      (h = h.toLowerCase())),
      x && C && (x = zr(x, C) || x);
    const b = h !== "/" && h.endsWith("/") ? h.length - 1 : h.length;
    let w = g === h || (!i && g.startsWith(h) && g.charAt(b) === "/"),
      k =
        x != null &&
        (x === h || (!i && x.startsWith(h) && x.charAt(h.length) === "/")),
      T = { isActive: w, isPending: k, isTransitioning: p },
      N = w ? r : void 0,
      O;
    typeof s == "function"
      ? (O = s(T))
      : (O = [
          s,
          w ? "active" : null,
          k ? "pending" : null,
          p ? "transitioning" : null,
        ]
          .filter(Boolean)
          .join(" "));
    let q = typeof a == "function" ? a(T) : a;
    return S.createElement(
      zu,
      zo({}, f, {
        "aria-current": N,
        className: O,
        ref: n,
        style: q,
        to: u,
        viewTransition: d,
      }),
      typeof c == "function" ? c(T) : c
    );
  });
var Fu;
(function (e) {
  (e.UseScrollRestoration = "useScrollRestoration"),
    (e.UseSubmit = "useSubmit"),
    (e.UseSubmitFetcher = "useSubmitFetcher"),
    (e.UseFetcher = "useFetcher"),
    (e.useViewTransitionState = "useViewTransitionState");
})(Fu || (Fu = {}));
var ph;
(function (e) {
  (e.UseFetcher = "useFetcher"),
    (e.UseFetchers = "useFetchers"),
    (e.UseScrollRestoration = "useScrollRestoration");
})(ph || (ph = {}));
function ok(e) {
  let t = S.useContext(Ci);
  return t || de(!1), t;
}
function ik(e, t) {
  let {
      target: n,
      replace: r,
      state: l,
      preventScrollReset: s,
      relative: i,
      viewTransition: a,
    } = t === void 0 ? {} : t,
    u = nn(),
    d = tn(),
    c = bi(e, { relative: i });
  return S.useCallback(
    (f) => {
      if (Q2(f, n)) {
        f.preventDefault();
        let m = r !== void 0 ? r : Do(d) === Do(c);
        u(e, {
          replace: m,
          state: l,
          preventScrollReset: s,
          relative: i,
          viewTransition: a,
        });
      }
    },
    [d, u, c, r, l, n, e, s, i, a]
  );
}
function ak(e) {
  let t = S.useRef(Du(e)),
    n = S.useRef(!1),
    r = tn(),
    l = S.useMemo(() => X2(r.search, n.current ? null : t.current), [r.search]),
    s = nn(),
    i = S.useCallback(
      (a, u) => {
        const d = Du(typeof a == "function" ? a(l) : a);
        (n.current = !0), s("?" + d, u);
      },
      [s, l]
    );
  return [l, i];
}
function uk(e, t) {
  t === void 0 && (t = {});
  let n = S.useContext(ek);
  n == null && de(!1);
  let { basename: r } = ok(Fu.useViewTransitionState),
    l = bi(e, { relative: t.relative });
  if (!n.isTransitioning) return !1;
  let s = zr(n.currentLocation.pathname, r) || n.currentLocation.pathname,
    i = zr(n.nextLocation.pathname, r) || n.nextLocation.pathname;
  return Iu(l.pathname, i) != null || Iu(l.pathname, s) != null;
}
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ck = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  nv = (...e) => e.filter((t, n, r) => !!t && r.indexOf(t) === n).join(" ");
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var dk = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const fk = S.forwardRef(
  (
    {
      color: e = "currentColor",
      size: t = 24,
      strokeWidth: n = 2,
      absoluteStrokeWidth: r,
      className: l = "",
      children: s,
      iconNode: i,
      ...a
    },
    u
  ) =>
    S.createElement(
      "svg",
      {
        ref: u,
        ...dk,
        width: t,
        height: t,
        stroke: e,
        strokeWidth: r ? (Number(n) * 24) / Number(t) : n,
        className: nv("lucide", l),
        ...a,
      },
      [
        ...i.map(([d, c]) => S.createElement(d, c)),
        ...(Array.isArray(s) ? s : [s]),
      ]
    )
);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const W = (e, t) => {
  const n = S.forwardRef(({ className: r, ...l }, s) =>
    S.createElement(fk, {
      ref: s,
      iconNode: t,
      className: nv(`lucide-${ck(e)}`, r),
      ...l,
    })
  );
  return (n.displayName = `${e}`), n;
};
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const hk = W("Bell", [
  ["path", { d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9", key: "1qo2s2" }],
  ["path", { d: "M10.3 21a1.94 1.94 0 0 0 3.4 0", key: "qgo35s" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const pk = W("Briefcase", [
  ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
  [
    "rect",
    { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" },
  ],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const mk = W("Calendar", [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  [
    "rect",
    { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" },
  ],
  ["path", { d: "M3 10h18", key: "8toen8" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const gk = W("CircleAlert", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const yk = W("CircleCheckBig", [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ki = W("CircleCheck", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const vk = W("CircleX", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const xk = W("ClipboardList", [
  [
    "rect",
    {
      width: "8",
      height: "4",
      x: "8",
      y: "2",
      rx: "1",
      ry: "1",
      key: "tgr4d6",
    },
  ],
  [
    "path",
    {
      d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
      key: "116196",
    },
  ],
  ["path", { d: "M12 11h4", key: "1jrz19" }],
  ["path", { d: "M12 16h4", key: "n85exb" }],
  ["path", { d: "M8 11h.01", key: "1dfujw" }],
  ["path", { d: "M8 16h.01", key: "18s6g9" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const _i = W("Clock", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const On = W("Coffee", [
  ["path", { d: "M10 2v2", key: "7u0qdc" }],
  ["path", { d: "M14 2v2", key: "6buw04" }],
  [
    "path",
    {
      d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",
      key: "pwadti",
    },
  ],
  ["path", { d: "M6 2v2", key: "colzsn" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const rv = W("CreditCard", [
  [
    "rect",
    { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" },
  ],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const lv = W("Database", [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const sv = W("DollarSign", [
  ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
  [
    "path",
    { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" },
  ],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ov = W("Eye", [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0",
    },
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const iv = W("Filter", [
  [
    "polygon",
    { points: "22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3", key: "1yg77f" },
  ],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ad = W("Flame", [
  [
    "path",
    {
      d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
      key: "96xj49",
    },
  ],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Sk = W("KeyRound", [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t",
    },
  ],
  [
    "circle",
    { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" },
  ],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const av = W("Layers", [
  [
    "path",
    {
      d: "m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",
      key: "8b97xw",
    },
  ],
  [
    "path",
    { d: "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65", key: "dd6zsq" },
  ],
  [
    "path",
    { d: "m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65", key: "ep9fru" },
  ],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ek = W("LayoutDashboard", [
  ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
  [
    "rect",
    { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" },
  ],
  [
    "rect",
    { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" },
  ],
  [
    "rect",
    { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" },
  ],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const jk = W("LogIn", [
  ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }],
  ["polyline", { points: "10 17 15 12 10 7", key: "1ail0h" }],
  ["line", { x1: "15", x2: "3", y1: "12", y2: "12", key: "v6grx8" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const uv = W("LogOut", [
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }],
  ["polyline", { points: "16 17 21 12 16 7", key: "1gabdz" }],
  ["line", { x1: "21", x2: "9", y1: "12", y2: "12", key: "1uyos4" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ck = W("Mail", [
  [
    "rect",
    { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" },
  ],
  ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const cv = W("MapPin", [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z",
    },
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const wk = W("Menu", [
  ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }],
  ["line", { x1: "4", x2: "20", y1: "6", y2: "6", key: "1owob3" }],
  ["line", { x1: "4", x2: "20", y1: "18", y2: "18", key: "yk5zj1" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const bk = W("Minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const is = W("Pen", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu",
    },
  ],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const kk = W("Phone", [
  [
    "path",
    {
      d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
      key: "foiqr5",
    },
  ],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Yt = W("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const _k = W("Power", [
  ["path", { d: "M12 2v10", key: "mnfbl" }],
  ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Nk = W("Printer", [
  [
    "path",
    {
      d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
      key: "143wyd",
    },
  ],
  ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6", key: "1itne7" }],
  [
    "rect",
    { x: "6", y: "14", width: "12", height: "8", rx: "1", key: "1ue0tg" },
  ],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const as = W("Receipt", [
  [
    "path",
    {
      d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z",
      key: "q3az6g",
    },
  ],
  ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", key: "1h4pet" }],
  ["path", { d: "M12 17.5v-11", key: "1jc1ny" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ni = W("RefreshCw", [
  [
    "path",
    { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" },
  ],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  [
    "path",
    { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" },
  ],
  ["path", { d: "M8 16H3v5", key: "1cv678" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Rk = W("RotateCcw", [
  [
    "path",
    { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" },
  ],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ri = W("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Tk = W("ShieldAlert", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y",
    },
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Pk = W("ShieldCheck", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y",
    },
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ak = W("ShoppingBag", [
  [
    "path",
    { d: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z", key: "hou9p0" },
  ],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ok = W("ShoppingCart", [
  ["circle", { cx: "8", cy: "21", r: "1", key: "jimo8o" }],
  ["circle", { cx: "19", cy: "21", r: "1", key: "13723u" }],
  [
    "path",
    {
      d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
      key: "9zh506",
    },
  ],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const In = W("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ik = W("TrendingUp", [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Lk = W("TriangleAlert", [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq",
    },
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ud = W("UserCheck", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["polyline", { points: "16 11 18 13 22 9", key: "1pwet4" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Mk = W("UserPlus", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ti = W("Users", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75", key: "1da9ce" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Pi = W("UtensilsCrossed", [
  [
    "path",
    {
      d: "m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8",
      key: "n7qcjb",
    },
  ],
  [
    "path",
    {
      d: "M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7",
      key: "d0u48b",
    },
  ],
  ["path", { d: "m2.1 21.8 6.4-6.3", key: "yn04lh" }],
  ["path", { d: "m19 5-7 7", key: "194lzd" }],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Dk = W("Wrench", [
  [
    "path",
    {
      d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
      key: "cbrjhi",
    },
  ],
]);
/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ai = W("X", [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ]),
  dv = S.createContext(null),
  zk = ({ children: e }) => {
    const [t, n] = S.useState([]),
      r = S.useCallback((s, i = "success") => {
        const a = Date.now() + Math.random();
        n((u) => [...u, { id: a, message: s, type: i }]),
          setTimeout(() => {
            n((u) => u.filter((d) => d.id !== a));
          }, 3500);
      }, []),
      l = (s) => {
        n((i) => i.filter((a) => a.id !== s));
      };
    return o.jsxs(dv.Provider, {
      value: { showToast: r },
      children: [
        e,
        o.jsx("div", {
          style: {
            position: "fixed",
            top: 20,
            right: 20,
            zIndex: 9999,
            display: "flex",
            flexDirection: "column",
            gap: 10,
            pointerEvents: "none",
          },
          children: t.map((s) =>
            o.jsxs(
              "div",
              {
                style: {
                  pointerEvents: "auto",
                  minWidth: 300,
                  maxWidth: 420,
                  padding: "12px 16px",
                  borderRadius: 8,
                  boxShadow:
                    "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  color: "#fff",
                  backgroundColor: s.type === "success" ? "#15803d" : "#b91c1c",
                  animation: "slideIn 0.25s ease-out",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                },
                children: [
                  o.jsxs("div", {
                    style: { display: "flex", alignItems: "center", gap: 10 },
                    children: [
                      s.type === "success"
                        ? o.jsx(ki, { size: 18 })
                        : o.jsx(gk, { size: 18 }),
                      o.jsx("span", { children: s.message }),
                    ],
                  }),
                  o.jsx("button", {
                    onClick: () => l(s.id),
                    style: {
                      background: "transparent",
                      border: "none",
                      color: "#fff",
                      cursor: "pointer",
                      opacity: 0.8,
                      padding: 2,
                    },
                    children: o.jsx(Ai, { size: 16 }),
                  }),
                ],
              },
              s.id
            )
          ),
        }),
      ],
    });
  },
  ze = () => {
    const e = S.useContext(dv);
    if (!e) throw new Error("useToast must be used within ToastProvider");
    return e;
  },
  F = {
    MANAGER: "MANAGER",
    CASHIER: "CASHIER",
    WAITER: "WAITER",
    BARISTA: "BARISTA",
    CUSTOMER: "CUSTOMER",
  },
  rr = {
    MANAGER: "Quản lý",
    CASHIER: "Thu ngân",
    WAITER: "Phục vụ",
    BARISTA: "Pha chế",
    CUSTOMER: "Khách hàng",
  },
  cd = {
    MANAGER: { bg: "#fef3c7", color: "#92400e" },
    CASHIER: { bg: "#e0f2fe", color: "#0369a1" },
    WAITER: { bg: "#dcfce7", color: "#15803d" },
    BARISTA: { bg: "#ede9fe", color: "#6d28d9" },
    CUSTOMER: { bg: "#fce7f3", color: "#be185d" },
  },
  it = {
    "/dashboard": [F.MANAGER, F.CASHIER],
    "/barista": [F.MANAGER, F.BARISTA],
    "/menu": [F.CUSTOMER, F.MANAGER, F.WAITER, F.CASHIER],
    "/my-orders": [F.CUSTOMER],
    "/products": [F.MANAGER, F.CASHIER, F.WAITER, F.BARISTA],
    "/categories": [F.MANAGER, F.CASHIER],
    "/customers": [F.MANAGER, F.CASHIER, F.WAITER],
    "/employees": [F.MANAGER],
    "/tables": [F.MANAGER, F.CASHIER, F.WAITER],
    "/orders": [F.MANAGER, F.CASHIER, F.WAITER],
    "/payments": [F.MANAGER, F.CASHIER],
  };
function jl(e) {
  switch (e) {
    case F.MANAGER:
    case F.CASHIER:
      return "/dashboard";
    case F.WAITER:
      return "/tables";
    case F.BARISTA:
      return "/barista";
    case F.CUSTOMER:
      return "/menu";
    default:
      return "/login";
  }
}
function Fk(e, t) {
  const n = it[t];
  return n ? n.includes(e) : !1;
}
const Bk = {
  MANAGE_CATEGORIES: [F.MANAGER],
  MANAGE_PRODUCTS: [F.MANAGER],
  TOGGLE_PRODUCT_STATUS: [F.MANAGER, F.BARISTA],
  MANAGE_CUSTOMERS: [F.MANAGER, F.CASHIER, F.WAITER],
  DELETE_CUSTOMER: [F.MANAGER],
  MANAGE_EMPLOYEES: [F.MANAGER],
  CREATE_DELETE_TABLE: [F.MANAGER],
  UPDATE_TABLE_STATUS: [F.MANAGER, F.CASHIER, F.WAITER],
  CREATE_ORDER: [F.MANAGER, F.CASHIER, F.WAITER, F.CUSTOMER],
  COMPLETE_OR_CANCEL_ORDER: [F.MANAGER, F.CASHIER],
  BARISTA_PROCESS_ORDER: [F.MANAGER, F.BARISTA],
  DELETE_ORDER: [F.MANAGER],
  VIEW_PAYMENTS: [F.MANAGER, F.CASHIER],
};
function It(e, t) {
  const n = Bk[t];
  return n ? n.includes(e) : !1;
}
const Uk = [
  { path: "/dashboard", label: "Dashboard", icon: Ek },
  { path: "/barista", label: "Quầy Pha Chế", icon: ad },
  { path: "/menu", label: "Thực Đơn & Đặt Món", icon: Ak },
  { path: "/my-orders", label: "Đơn Hàng Của Tôi", icon: xk },
  { path: "/tables", label: "Bàn café", icon: Pi },
  { path: "/orders", label: "Quản Lý Đơn Hàng", icon: as },
  { path: "/products", label: "Sản phẩm", icon: On },
  { path: "/categories", label: "Danh mục món", icon: av },
  { path: "/customers", label: "Khách hàng", icon: Ti },
  { path: "/employees", label: "Nhân viên", icon: ud },
  { path: "/payments", label: "Thanh toán", icon: rv },
];
function $k({ isOpen: e, onClose: t }) {
  const n = xe(),
    r = nn(),
    { user: l } = Q((c) => c.auth),
    { counts: s } = Q((c) => c.notification),
    i = Uk.filter((c) => (l != null && l.role ? Fk(l.role, c.path) : !1)),
    a = (c) =>
      s
        ? c === "/barista"
          ? (s.pending_count || 0) + (s.preparing_count || 0)
          : c === "/orders"
          ? (l == null ? void 0 : l.role) === F.WAITER
            ? s.ready_count || 0
            : (l == null ? void 0 : l.role) === F.CASHIER
            ? (s.ready_count || 0) + (s.unpaid_count || 0)
            : (s.ready_count || 0) + (s.pending_count || 0)
          : c === "/my-orders"
          ? (s.pending_count || 0) +
            (s.preparing_count || 0) +
            (s.ready_count || 0)
          : 0
        : 0,
    u = () => {
      n(Bg()), n(zg()), r("/login", { replace: !0 });
    },
    d = cd[l == null ? void 0 : l.role] || { bg: "#fef3c7", color: "#92400e" };
  return o.jsxs(o.Fragment, {
    children: [
      e && o.jsx("div", { className: "sidebar-backdrop", onClick: t }),
      o.jsxs("aside", {
        className: `sidebar ${e ? "open" : ""}`,
        children: [
          o.jsxs("div", {
            style: {
              padding: "20px",
              borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
            },
            children: [
              o.jsxs("div", {
                style: { display: "flex", alignItems: "center", gap: 12 },
                children: [
                  o.jsx("div", {
                    style: {
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      backgroundColor: "#b45309",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      fontWeight: "bold",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.2)",
                    },
                    children: o.jsx(On, { size: 24 }),
                  }),
                  o.jsxs("div", {
                    children: [
                      o.jsx("h2", {
                        style: {
                          fontSize: "1.05rem",
                          fontWeight: 700,
                          color: "#fff",
                          letterSpacing: "-0.02em",
                        },
                        children: "Café Manager",
                      }),
                      o.jsxs("div", {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                          marginTop: 2,
                        },
                        children: [
                          o.jsx("span", {
                            style: {
                              width: 8,
                              height: 8,
                              borderRadius: "50%",
                              backgroundColor: "#22c55e",
                            },
                          }),
                          o.jsx("span", {
                            style: { fontSize: "0.725rem", color: "#a8a29e" },
                            children: "Đã kết nối Oracle 26ai",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              o.jsx("button", {
                type: "button",
                onClick: t,
                className: "mobile-close-btn",
                "aria-label": "Đóng menu",
                children: o.jsx(Ai, { size: 20 }),
              }),
            ],
          }),
          l &&
            o.jsxs("div", {
              style: {
                margin: "12px 12px 4px",
                padding: "12px 14px",
                borderRadius: 10,
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
              },
              children: [
                o.jsx("div", {
                  style: {
                    fontSize: "0.875rem",
                    fontWeight: 700,
                    color: "#fff",
                    marginBottom: 4,
                  },
                  children: l.name,
                }),
                o.jsxs("div", {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 6,
                  },
                  children: [
                    o.jsx("span", {
                      style: {
                        padding: "2px 8px",
                        borderRadius: 999,
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        backgroundColor: d.bg,
                        color: d.color,
                      },
                      children: rr[l.role] || l.role,
                    }),
                    o.jsxs("span", {
                      style: { fontSize: "0.7rem", color: "#a8a29e" },
                      children: ["Mã #", l.id],
                    }),
                  ],
                }),
              ],
            }),
          o.jsxs("nav", {
            style: { flex: 1, padding: "12px", overflowY: "auto" },
            children: [
              o.jsx("p", {
                style: {
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "#78716c",
                  padding: "0 12px 8px",
                },
                children: "Chức năng theo quyền",
              }),
              o.jsx("ul", {
                style: {
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                },
                children: i.map((c) => {
                  const f = c.icon,
                    m = a(c.path);
                  return o.jsx(
                    "li",
                    {
                      children: o.jsxs(sk, {
                        to: c.path,
                        onClick: t,
                        style: ({ isActive: y }) => ({
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 10,
                          padding: "10px 14px",
                          borderRadius: 8,
                          fontSize: "0.875rem",
                          fontWeight: 500,
                          color: y ? "#fff" : "#d6d3d1",
                          backgroundColor: y
                            ? "var(--sidebar-active)"
                            : "transparent",
                          transition: "all 0.15s ease",
                        }),
                        children: [
                          o.jsxs("span", {
                            style: {
                              display: "flex",
                              alignItems: "center",
                              gap: 12,
                            },
                            children: [
                              o.jsx(f, { size: 19 }),
                              o.jsx("span", { children: c.label }),
                            ],
                          }),
                          m > 0 &&
                            o.jsx("span", {
                              style: {
                                minWidth: 20,
                                height: 20,
                                padding: "0 6px",
                                borderRadius: 999,
                                backgroundColor: "#dc2626",
                                color: "#fff",
                                fontSize: "0.7rem",
                                fontWeight: 800,
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                              },
                              children: m,
                            }),
                        ],
                      }),
                    },
                    c.path
                  );
                }),
              }),
            ],
          }),
          o.jsxs("div", {
            style: {
              padding: "14px 16px",
              borderTop: "1px solid rgba(255, 255, 255, 0.08)",
              backgroundColor: "#141210",
              fontSize: "0.775rem",
              color: "#a8a29e",
            },
            children: [
              o.jsxs("button", {
                type: "button",
                onClick: u,
                style: {
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  padding: "8px 12px",
                  borderRadius: 8,
                  border: "1px solid rgba(239, 68, 68, 0.35)",
                  backgroundColor: "rgba(239, 68, 68, 0.12)",
                  color: "#fca5a5",
                  fontSize: "0.825rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  marginBottom: 12,
                },
                children: [
                  o.jsx(uv, { size: 15 }),
                  o.jsx("span", { children: "Đăng xuất" }),
                ],
              }),
              o.jsxs("div", {
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 2,
                },
                children: [
                  o.jsx(lv, { size: 14, color: "#d97706" }),
                  o.jsx("span", {
                    style: { fontWeight: 600, color: "#f5f5f4" },
                    children: "Schema: CAFE • FREEPDB1",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function rn({
  isOpen: e,
  onClose: t,
  title: n,
  children: r,
  maxWidth: l = 550,
}) {
  return (
    S.useEffect(() => {
      const s = (i) => {
        i.key === "Escape" && t();
      };
      return (
        e &&
          ((document.body.style.overflow = "hidden"),
          window.addEventListener("keydown", s)),
        () => {
          (document.body.style.overflow = "unset"),
            window.removeEventListener("keydown", s);
        }
      );
    }, [e, t]),
    e
      ? o.jsx("div", {
          style: {
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(15, 23, 42, 0.6)",
            backdropFilter: "blur(3px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1e3,
            padding: 20,
          },
          onClick: t,
          children: o.jsxs("div", {
            style: {
              backgroundColor: "#fff",
              borderRadius: 12,
              width: "100%",
              maxWidth: l,
              boxShadow:
                "0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 8px 10px -6px rgba(0, 0, 0, 0.2)",
              display: "flex",
              flexDirection: "column",
              maxHeight: "90vh",
              overflow: "hidden",
            },
            onClick: (s) => s.stopPropagation(),
            children: [
              o.jsxs("div", {
                style: {
                  padding: "16px 22px",
                  borderBottom: "1px solid var(--border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                },
                children: [
                  o.jsx("h3", {
                    style: {
                      fontSize: "1.15rem",
                      fontWeight: 700,
                      color: "var(--text-main)",
                    },
                    children: n,
                  }),
                  o.jsx("button", {
                    onClick: t,
                    className: "btn-icon",
                    style: { border: "none", background: "transparent" },
                    children: o.jsx(Ai, { size: 20 }),
                  }),
                ],
              }),
              o.jsx("div", {
                style: { padding: "20px 22px", overflowY: "auto", flex: 1 },
                children: r,
              }),
            ],
          }),
        })
      : null
  );
}
function Vk({ isOpen: e, onClose: t }) {
  const n = xe(),
    { showToast: r } = ze(),
    [l, s] = S.useState(""),
    [i, a] = S.useState(""),
    [u, d] = S.useState(""),
    [c, f] = S.useState(!1),
    m = (y) => {
      if ((y.preventDefault(), !l || !i)) {
        r("Vui lòng nhập đầy đủ mật khẩu.", "error");
        return;
      }
      if (i.length < 6) {
        r("Mật khẩu mới phải có ít nhất 6 ký tự.", "error");
        return;
      }
      if (i !== u) {
        r("Xác nhận mật khẩu mới không khớp.", "error");
        return;
      }
      f(!0),
        n(
          Dg({
            data: { current_password: l, new_password: i },
            onSuccess: () => {
              f(!1), s(""), a(""), d(""), r("Đổi mật khẩu thành công!"), t();
            },
            onError: (v) => {
              f(!1), r(v, "error");
            },
          })
        );
    };
  return o.jsx(rn, {
    isOpen: e,
    onClose: t,
    title: "Đổi mật khẩu tài khoản",
    maxWidth: 440,
    children: o.jsxs("form", {
      onSubmit: m,
      children: [
        o.jsxs("div", {
          className: "form-group",
          children: [
            o.jsx("label", {
              className: "form-label",
              children: "Mật khẩu hiện tại *",
            }),
            o.jsx("input", {
              type: "password",
              className: "form-input",
              value: l,
              onChange: (y) => s(y.target.value),
              required: !0,
            }),
          ],
        }),
        o.jsxs("div", {
          className: "form-group",
          children: [
            o.jsx("label", {
              className: "form-label",
              children: "Mật khẩu mới (tối thiểu 6 ký tự) *",
            }),
            o.jsx("input", {
              type: "password",
              className: "form-input",
              value: i,
              onChange: (y) => a(y.target.value),
              required: !0,
            }),
          ],
        }),
        o.jsxs("div", {
          className: "form-group",
          children: [
            o.jsx("label", {
              className: "form-label",
              children: "Nhập lại mật khẩu mới *",
            }),
            o.jsx("input", {
              type: "password",
              className: "form-input",
              value: u,
              onChange: (y) => d(y.target.value),
              required: !0,
            }),
          ],
        }),
        o.jsxs("div", {
          style: {
            display: "flex",
            justifyContent: "flex-end",
            gap: 10,
            marginTop: 18,
          },
          children: [
            o.jsx("button", {
              type: "button",
              onClick: t,
              className: "btn btn-secondary",
              disabled: c,
              children: "Hủy",
            }),
            o.jsx("button", {
              type: "submit",
              className: "btn btn-primary",
              disabled: c,
              children: c ? "Đang cập nhật..." : "Lưu mật khẩu mới",
            }),
          ],
        }),
      ],
    }),
  });
}
function Wk({ onMenuToggle: e }) {
  const [t, n] = S.useState(new Date()),
    [r, l] = S.useState(!1),
    [s, i] = S.useState(!1),
    a = S.useRef(null),
    u = xe(),
    d = nn(),
    { user: c } = Q((w) => w.auth),
    { counts: f, items: m, seenKeys: y } = Q((w) => w.notification);
  S.useEffect(() => {
    const w = setInterval(() => n(new Date()), 1e3);
    return () => clearInterval(w);
  }, []),
    S.useEffect(() => {
      const w = (k) => {
        a.current && !a.current.contains(k.target) && i(!1);
      };
      return (
        document.addEventListener("mousedown", w),
        () => document.removeEventListener("mousedown", w)
      );
    }, []);
  const v = m.filter((w) => !y.includes(w.event_key)).length,
    j = v > 0 ? v : f.badge_count,
    C = (w) =>
      w.toLocaleDateString("vi-VN", {
        weekday: "short",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }),
    p = (w) =>
      w.toLocaleTimeString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }),
    h = () => {
      const w = !s;
      i(w), w && u(RE());
    },
    g = (w) => {
      i(!1), w.target_path && d(w.target_path);
    },
    x = () => {
      u(Bg()), u(zg()), d("/login", { replace: !0 });
    },
    b = cd[c == null ? void 0 : c.role] || { bg: "#fef3c7", color: "#92400e" };
  return o.jsxs(o.Fragment, {
    children: [
      o.jsxs("header", {
        className: "top-header",
        children: [
          o.jsxs("div", {
            style: { display: "flex", alignItems: "center", gap: 12 },
            children: [
              o.jsx("button", {
                type: "button",
                onClick: e,
                className: "mobile-menu-btn",
                "aria-label": "Mở menu",
                children: o.jsx(wk, { size: 20 }),
              }),
              c &&
                o.jsxs("div", {
                  style: { display: "flex", alignItems: "center", gap: 8 },
                  children: [
                    o.jsx("span", {
                      style: {
                        fontSize: "0.875rem",
                        fontWeight: 700,
                        color: "var(--text-main)",
                      },
                      children: c.name,
                    }),
                    o.jsx("span", {
                      style: {
                        padding: "3px 10px",
                        borderRadius: 999,
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        backgroundColor: b.bg,
                        color: b.color,
                      },
                      children: rr[c.role] || c.role,
                    }),
                  ],
                }),
            ],
          }),
          o.jsxs("div", {
            style: { display: "flex", alignItems: "center", gap: 10 },
            children: [
              o.jsxs("div", {
                className: "header-date",
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  color: "var(--text-muted)",
                  fontSize: "0.825rem",
                },
                children: [
                  o.jsx(mk, { size: 15 }),
                  o.jsx("span", { children: C(t) }),
                ],
              }),
              o.jsxs("div", {
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  color: "var(--primary)",
                  background: "#f8fafc",
                  border: "1px solid var(--border)",
                  padding: "4px 10px",
                  borderRadius: 6,
                  fontSize: "0.825rem",
                  fontWeight: 600,
                },
                children: [
                  o.jsx(_i, { size: 15 }),
                  o.jsx("span", { children: p(t) }),
                ],
              }),
              o.jsxs("div", {
                ref: a,
                style: { position: "relative" },
                children: [
                  o.jsxs("button", {
                    type: "button",
                    onClick: h,
                    className: "btn btn-secondary btn-sm",
                    style: { position: "relative", padding: "6px 10px" },
                    title: "Thông báo công việc theo chức vụ",
                    children: [
                      o.jsx(hk, {
                        size: 16,
                        color: j > 0 ? "#b45309" : "var(--text-muted)",
                      }),
                      j > 0 &&
                        o.jsx("span", {
                          style: {
                            position: "absolute",
                            top: -6,
                            right: -6,
                            minWidth: 18,
                            height: 18,
                            padding: "0 5px",
                            borderRadius: 999,
                            backgroundColor: "#dc2626",
                            color: "#fff",
                            fontSize: "0.7rem",
                            fontWeight: 800,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                          },
                          children: j,
                        }),
                    ],
                  }),
                  s &&
                    o.jsxs("div", {
                      style: {
                        position: "absolute",
                        top: "115%",
                        right: 0,
                        width: 340,
                        maxWidth: "90vw",
                        backgroundColor: "#fff",
                        borderRadius: 12,
                        border: "1px solid var(--border)",
                        boxShadow: "0 15px 30px -5px rgba(0,0,0,0.2)",
                        zIndex: 100,
                        overflow: "hidden",
                      },
                      children: [
                        o.jsxs("div", {
                          style: {
                            padding: "12px 16px",
                            borderBottom: "1px solid var(--border)",
                            backgroundColor: "#fafaf9",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          },
                          children: [
                            o.jsxs("span", {
                              style: { fontWeight: 700, fontSize: "0.9rem" },
                              children: [
                                "Thông báo (",
                                rr[c == null ? void 0 : c.role] ||
                                  (c == null ? void 0 : c.role),
                                ")",
                              ],
                            }),
                            o.jsx("span", {
                              style: {
                                fontSize: "0.72rem",
                                color: "var(--text-muted)",
                              },
                              children: "Tự động cập nhật mỗi 5 giây",
                            }),
                          ],
                        }),
                        o.jsx("div", {
                          style: { maxHeight: 320, overflowY: "auto" },
                          children:
                            m.length === 0
                              ? o.jsx("p", {
                                  style: {
                                    padding: "24px 16px",
                                    textAlign: "center",
                                    color: "var(--text-muted)",
                                    fontSize: "0.85rem",
                                  },
                                  children: "Hiện chưa có thông báo mới nào.",
                                })
                              : m.map((w) => {
                                  var k;
                                  return o.jsxs(
                                    "button",
                                    {
                                      type: "button",
                                      onClick: () => g(w),
                                      style: {
                                        width: "100%",
                                        textAlign: "left",
                                        padding: "11px 16px",
                                        border: "none",
                                        borderBottom: "1px solid var(--border)",
                                        backgroundColor: w.is_urgent
                                          ? "#fffbeb"
                                          : "#fff",
                                        cursor: "pointer",
                                        display: "block",
                                      },
                                      children: [
                                        o.jsxs("div", {
                                          style: {
                                            display: "flex",
                                            justifyContent: "space-between",
                                            marginBottom: 3,
                                          },
                                          children: [
                                            o.jsx("span", {
                                              style: {
                                                fontWeight: 700,
                                                fontSize: "0.82rem",
                                                color: "var(--primary)",
                                              },
                                              children: w.title,
                                            }),
                                            o.jsx("span", {
                                              style: {
                                                fontSize: "0.72rem",
                                                color: "var(--text-muted)",
                                              },
                                              children:
                                                ((k = w.order_date) == null
                                                  ? void 0
                                                  : k.slice(11, 16)) || "",
                                            }),
                                          ],
                                        }),
                                        o.jsx("p", {
                                          style: {
                                            fontSize: "0.82rem",
                                            color: "var(--text-main)",
                                            margin: 0,
                                          },
                                          children: w.message,
                                        }),
                                      ],
                                    },
                                    w.event_key
                                  );
                                }),
                        }),
                      ],
                    }),
                ],
              }),
              o.jsxs("button", {
                type: "button",
                onClick: () => l(!0),
                className: "btn btn-secondary btn-sm",
                title: "Đổi mật khẩu",
                children: [
                  o.jsx(Sk, { size: 14 }),
                  o.jsx("span", { className: "hide-sm", children: "Đổi MK" }),
                ],
              }),
              o.jsx("button", {
                type: "button",
                onClick: x,
                className: "btn btn-secondary btn-sm",
                style: { color: "var(--danger)" },
                title: "Đăng xuất",
                children: o.jsx(uv, { size: 14 }),
              }),
            ],
          }),
        ],
      }),
      o.jsx(Vk, { isOpen: r, onClose: () => l(!1) }),
    ],
  });
}
function Hk() {
  const [e, t] = S.useState(!1),
    n = xe(),
    r = tn(),
    { token: l, user: s } = Q((d) => d.auth),
    { showToast: i } = ze(),
    a = S.useRef(null),
    u = S.useRef(r.pathname);
  return (
    S.useEffect(() => {
      u.current = r.pathname;
    }, [r.pathname]),
    S.useEffect(() => {
      a.current = null;
    }, [s == null ? void 0 : s.id, s == null ? void 0 : s.role]),
    S.useEffect(() => {
      if (!l || !s) return;
      const d = () => {
        n(
          $r({
            onSuccess: (f) => {
              const m = (f == null ? void 0 : f.items) || [],
                y = new Set(m.map((C) => C.event_key));
              if (a.current === null) {
                a.current = y;
                return;
              }
              const v = m.filter((C) => !a.current.has(C.event_key)),
                j = v.length > 0 || y.size !== a.current.size;
              if (((a.current = y), v.length > 0)) {
                const C =
                  v.find((p) => p.is_urgent) ||
                  (s.role === F.CUSTOMER ? v[0] : null);
                C && i(C.message, "success");
              }
              if (j) {
                const C = u.current;
                C === "/barista"
                  ? n(
                      qn({
                        params: { active_only: "true", include_items: "true" },
                      })
                    )
                  : C === "/orders"
                  ? n(qn({ params: {} }))
                  : C === "/my-orders"
                  ? n(qn({ params: { include_items: "true" } }))
                  : C === "/tables"
                  ? n(An())
                  : C === "/dashboard" && n(Qc());
              }
            },
          })
        );
      };
      d();
      const c = setInterval(d, 5e3);
      return () => clearInterval(c);
    }, [n, l, s, i]),
    o.jsxs("div", {
      className: "app-layout",
      children: [
        o.jsx($k, { isOpen: e, onClose: () => t(!1) }),
        o.jsxs("div", {
          className: "main-content",
          children: [
            o.jsx(Wk, { onMenuToggle: () => t((d) => !d) }),
            o.jsx("main", { className: "page-body", children: o.jsx(H2, {}) }),
          ],
        }),
      ],
    })
  );
}
function ot({ allowedRoles: e, children: t }) {
  const { token: n, user: r } = Q((s) => s.auth),
    l = tn();
  if (!n || !r)
    return o.jsx(Lu, { to: "/login", state: { from: l }, replace: !0 });
  if (e && !e.includes(r.role)) {
    const s = jl(r.role);
    return o.jsxs("div", {
      className: "state-container",
      style: {
        background: "#fff",
        borderRadius: 12,
        border: "1px solid var(--border)",
        marginTop: 20,
      },
      children: [
        o.jsx("div", {
          style: {
            width: 56,
            height: 56,
            borderRadius: "50%",
            backgroundColor: "var(--danger-bg)",
            color: "var(--danger)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 14,
          },
          children: o.jsx(Tk, { size: 28 }),
        }),
        o.jsx("h2", {
          style: {
            fontSize: "1.2rem",
            fontWeight: 700,
            color: "var(--text-main)",
            marginBottom: 6,
          },
          children: "Không có quyền truy cập (403)",
        }),
        o.jsxs("p", {
          style: {
            fontSize: "0.9rem",
            color: "var(--text-muted)",
            maxWidth: 420,
            marginBottom: 18,
          },
          children: [
            "Tài khoản với vai trò ",
            o.jsx("b", { children: rr[r.role] || r.role }),
            " không được phép truy cập chức năng này.",
          ],
        }),
        o.jsx("a", {
          href: s,
          className: "btn btn-primary",
          children: "Quay về trang chính của bạn",
        }),
      ],
    });
  }
  return t;
}
function qk() {
  const e = xe(),
    t = nn(),
    { token: n, user: r, loading: l } = Q((g) => g.auth),
    { showToast: s } = ze(),
    [i, a] = S.useState("login"),
    [u, d] = S.useState(""),
    [c, f] = S.useState(""),
    [m, y] = S.useState([]),
    [v, j] = S.useState({
      customer_name: "",
      phone: "",
      email: "",
      address: "",
      password: "",
    });
  S.useEffect(() => {
    n && r && t(jl(r.role), { replace: !0 });
  }, [n, r, t]),
    S.useEffect(() => {
      let g = !0;
      return (
        os
          .getDemoAccounts()
          .then((x) => {
            g && x.success && Array.isArray(x.data) && y(x.data);
          })
          .catch(() => {}),
        () => {
          g = !1;
        }
      );
    }, []);
  const C = (g) => {
      if ((g.preventDefault(), !u.trim() || !c)) {
        s("Vui lòng nhập đầy đủ tài khoản và mật khẩu.", "error");
        return;
      }
      e(
        Ig({
          data: { identifier: u.trim(), password: c },
          onSuccess: (x) => {
            const b = rr[x.user.role] || x.user.position;
            s(`Xin chào ${x.user.name} (${b})!`),
              t(jl(x.user.role), { replace: !0 });
          },
          onError: (x) => s(x, "error"),
        })
      );
    },
    p = (g) => {
      if ((g.preventDefault(), !v.customer_name.trim())) {
        s("Vui lòng nhập họ và tên.", "error");
        return;
      }
      if (!v.phone.trim() && !v.email.trim()) {
        s("Vui lòng nhập Số điện thoại hoặc Email.", "error");
        return;
      }
      if (!v.password || v.password.length < 6) {
        s("Mật khẩu phải từ 6 ký tự trở lên.", "error");
        return;
      }
      e(
        Lg({
          data: v,
          onSuccess: (x) => {
            s(`Đăng ký thành công! Chào mừng ${x.user.name}.`),
              t(jl(x.user.role), { replace: !0 });
          },
          onError: (x) => s(x, "error"),
        })
      );
    },
    h = (g) => {
      a("login"), d(g.identifier), f("123456");
    };
  return o.jsx("div", {
    style: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 20,
      background:
        "linear-gradient(135deg, #1c1917 0%, #451a03 55%, #78350f 100%)",
    },
    children: o.jsxs("div", {
      style: {
        width: "100%",
        maxWidth: 460,
        backgroundColor: "#fff",
        borderRadius: 16,
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.45)",
        overflow: "hidden",
      },
      children: [
        o.jsxs("div", {
          style: {
            padding: "28px 28px 20px",
            backgroundColor: "#fafaf9",
            borderBottom: "1px solid var(--border)",
            textAlign: "center",
          },
          children: [
            o.jsx("div", {
              style: {
                width: 56,
                height: 56,
                borderRadius: 14,
                backgroundColor: "var(--primary)",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 12px",
                boxShadow: "0 8px 16px -4px rgba(120, 53, 15, 0.4)",
              },
              children: o.jsx(On, { size: 30 }),
            }),
            o.jsx("h1", {
              style: {
                fontSize: "1.35rem",
                fontWeight: 800,
                color: "var(--text-main)",
              },
              children: "Hệ Thống Quản Lý Quán Café",
            }),
            o.jsxs("div", {
              style: {
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                marginTop: 6,
                padding: "4px 10px",
                borderRadius: 999,
                backgroundColor: "#fef3c7",
                color: "#92400e",
                fontSize: "0.75rem",
                fontWeight: 600,
              },
              children: [
                o.jsx(lv, { size: 13 }),
                o.jsx("span", { children: "Oracle 26ai • RBAC & Redux Saga" }),
              ],
            }),
          ],
        }),
        o.jsxs("div", {
          style: { display: "flex", borderBottom: "1px solid var(--border)" },
          children: [
            o.jsxs("button", {
              type: "button",
              onClick: () => a("login"),
              style: {
                flex: 1,
                padding: "12px 16px",
                border: "none",
                background: i === "login" ? "#fff" : "#f8fafc",
                borderBottom:
                  i === "login"
                    ? "2px solid var(--primary)"
                    : "2px solid transparent",
                fontWeight: 700,
                fontSize: "0.9rem",
                color: i === "login" ? "var(--primary)" : "var(--text-muted)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
              },
              children: [o.jsx(jk, { size: 16 }), "Đăng nhập"],
            }),
            o.jsxs("button", {
              type: "button",
              onClick: () => a("register"),
              style: {
                flex: 1,
                padding: "12px 16px",
                border: "none",
                background: i === "register" ? "#fff" : "#f8fafc",
                borderBottom:
                  i === "register"
                    ? "2px solid var(--primary)"
                    : "2px solid transparent",
                fontWeight: 700,
                fontSize: "0.9rem",
                color:
                  i === "register" ? "var(--primary)" : "var(--text-muted)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
              },
              children: [o.jsx(Mk, { size: 16 }), "Đăng ký Khách hàng"],
            }),
          ],
        }),
        o.jsx("div", {
          style: { padding: 26 },
          children:
            i === "login"
              ? o.jsxs(o.Fragment, {
                  children: [
                    o.jsxs("form", {
                      onSubmit: C,
                      children: [
                        o.jsxs("div", {
                          className: "form-group",
                          children: [
                            o.jsx("label", {
                              className: "form-label",
                              children: "Email hoặc Số điện thoại *",
                            }),
                            o.jsx("input", {
                              type: "text",
                              className: "form-input",
                              placeholder: "VD: tuan@cafe.com hoặc 0901234567",
                              value: u,
                              onChange: (g) => d(g.target.value),
                              required: !0,
                            }),
                          ],
                        }),
                        o.jsxs("div", {
                          className: "form-group",
                          children: [
                            o.jsx("label", {
                              className: "form-label",
                              children: "Mật khẩu *",
                            }),
                            o.jsx("input", {
                              type: "password",
                              className: "form-input",
                              placeholder: "Mật khẩu mặc định: 123456",
                              value: c,
                              onChange: (g) => f(g.target.value),
                              required: !0,
                            }),
                          ],
                        }),
                        o.jsx("button", {
                          type: "submit",
                          className: "btn btn-primary",
                          style: {
                            width: "100%",
                            padding: "11px 16px",
                            marginTop: 4,
                          },
                          disabled: l,
                          children: l
                            ? "Đang xác thực với Oracle..."
                            : "Đăng nhập hệ thống",
                        }),
                      ],
                    }),
                    o.jsxs("div", {
                      style: {
                        marginTop: 22,
                        paddingTop: 18,
                        borderTop: "1px dashed var(--border)",
                      },
                      children: [
                        o.jsxs("p", {
                          style: {
                            fontSize: "0.775rem",
                            fontWeight: 700,
                            color: "var(--text-muted)",
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                            marginBottom: 10,
                          },
                          children: [
                            o.jsx(Pk, { size: 14, color: "var(--primary)" }),
                            "Chọn nhanh tài khoản theo phân quyền (Mật khẩu: 123456):",
                          ],
                        }),
                        o.jsx("div", {
                          style: { display: "flex", flexWrap: "wrap", gap: 6 },
                          children:
                            m.length > 0
                              ? m.map((g) => {
                                  const x = cd[g.role] || {
                                    bg: "#fef3c7",
                                    color: "#92400e",
                                  };
                                  return o.jsx(
                                    "button",
                                    {
                                      type: "button",
                                      onClick: () => h(g),
                                      title: `${g.name} (${g.identifier})`,
                                      style: {
                                        padding: "5px 10px",
                                        borderRadius: 999,
                                        border: "1px solid var(--border)",
                                        backgroundColor: x.bg,
                                        color: x.color,
                                        fontSize: "0.75rem",
                                        fontWeight: 700,
                                        cursor: "pointer",
                                      },
                                      children: rr[g.role] || g.label,
                                    },
                                    `${g.role}-${g.identifier}`
                                  );
                                })
                              : o.jsx("span", {
                                  style: {
                                    fontSize: "0.75rem",
                                    color: "var(--text-muted)",
                                  },
                                  children:
                                    "Đang tải danh sách tài khoản từ Oracle...",
                                }),
                        }),
                        o.jsxs("p", {
                          style: {
                            fontSize: "0.72rem",
                            color: "var(--text-muted)",
                            marginTop: 8,
                          },
                          children: [
                            "* Dữ liệu tài khoản được đối chiếu trực tiếp từ bảng ",
                            o.jsx("code", { children: "EMPLOYEE" }),
                            " và ",
                            o.jsx("code", { children: "CUSTOMER" }),
                            " trong Oracle.",
                          ],
                        }),
                      ],
                    }),
                  ],
                })
              : o.jsxs("form", {
                  onSubmit: p,
                  children: [
                    o.jsxs("div", {
                      className: "form-group",
                      children: [
                        o.jsx("label", {
                          className: "form-label",
                          children: "Họ và tên *",
                        }),
                        o.jsx("input", {
                          type: "text",
                          className: "form-input",
                          placeholder: "VD: Nguyễn Minh Khang",
                          value: v.customer_name,
                          onChange: (g) =>
                            j({ ...v, customer_name: g.target.value }),
                          required: !0,
                        }),
                      ],
                    }),
                    o.jsxs("div", {
                      style: {
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 12,
                      },
                      children: [
                        o.jsxs("div", {
                          className: "form-group",
                          children: [
                            o.jsx("label", {
                              className: "form-label",
                              children: "Số điện thoại *",
                            }),
                            o.jsx("input", {
                              type: "text",
                              className: "form-input",
                              placeholder: "VD: 0909123456",
                              value: v.phone,
                              onChange: (g) =>
                                j({ ...v, phone: g.target.value }),
                            }),
                          ],
                        }),
                        o.jsxs("div", {
                          className: "form-group",
                          children: [
                            o.jsx("label", {
                              className: "form-label",
                              children: "Email",
                            }),
                            o.jsx("input", {
                              type: "email",
                              className: "form-input",
                              placeholder: "email@gmail.com",
                              value: v.email,
                              onChange: (g) =>
                                j({ ...v, email: g.target.value }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    o.jsxs("div", {
                      className: "form-group",
                      children: [
                        o.jsx("label", {
                          className: "form-label",
                          children: "Địa chỉ",
                        }),
                        o.jsx("input", {
                          type: "text",
                          className: "form-input",
                          placeholder: "Địa chỉ liên hệ...",
                          value: v.address,
                          onChange: (g) => j({ ...v, address: g.target.value }),
                        }),
                      ],
                    }),
                    o.jsxs("div", {
                      className: "form-group",
                      children: [
                        o.jsx("label", {
                          className: "form-label",
                          children: "Mật khẩu (tối thiểu 6 ký tự) *",
                        }),
                        o.jsx("input", {
                          type: "password",
                          className: "form-input",
                          placeholder: "Nhập mật khẩu...",
                          value: v.password,
                          onChange: (g) =>
                            j({ ...v, password: g.target.value }),
                          required: !0,
                        }),
                      ],
                    }),
                    o.jsx("button", {
                      type: "submit",
                      className: "btn btn-primary",
                      style: {
                        width: "100%",
                        padding: "11px 16px",
                        marginTop: 4,
                      },
                      disabled: l,
                      children: l
                        ? "Đang tạo tài khoản..."
                        : "Đăng ký & Vào đặt món",
                    }),
                  ],
                }),
        }),
      ],
    }),
  });
}
const Kk = {
    PENDING: { label: "Chờ pha chế", badge: "badge-warning" },
    PREPARING: { label: "Đang pha chế", badge: "badge-info" },
    READY: { label: "Đã xong món", badge: "badge-success" },
    COMPLETED: { label: "Hoàn tất", badge: "badge-success" },
    CANCELLED: { label: "Đã hủy", badge: "badge-danger" },
  },
  Gk = {
    PAID: { label: "Đã thanh toán", badge: "badge-success" },
    COMPLETED: { label: "Đã thanh toán", badge: "badge-success" },
    PENDING: { label: "Chưa thanh toán", badge: "badge-warning" },
    CANCELLED: { label: "Đã hủy", badge: "badge-danger" },
  },
  Qk = { CASH: "Tiền mặt", TRANSFER: "Chuyển khoản", CARD: "Thẻ ngân hàng" },
  Xk = {
    AVAILABLE: { label: "Bàn trống", badge: "badge-success" },
    OCCUPIED: { label: "Đang có khách", badge: "badge-warning" },
    MAINTENANCE: { label: "Đang bảo trì", badge: "badge-danger" },
  },
  Yk = {
    ACTIVE: { label: "Đang bán", badge: "badge-success" },
    INACTIVE: { label: "Tạm ngưng", badge: "badge-danger" },
  },
  Jk = {
    ACTIVE: { label: "Hoạt động", badge: "badge-success" },
    INACTIVE: { label: "Tạm ngưng", badge: "badge-danger" },
  },
  Zk = {
    ACTIVE: { label: "Đang làm việc", badge: "badge-success" },
    INACTIVE: { label: "Đã nghỉ việc", badge: "badge-danger" },
  };
function us(e) {
  const t = String(e || "").toUpperCase();
  return Kk[t] || { label: e || "Không rõ", badge: "badge-info" };
}
function Kl(e) {
  const t = String(e || "").toUpperCase();
  return Gk[t] || { label: e || "Không rõ", badge: "badge-info" };
}
function cs(e) {
  const t = String(e || "").toUpperCase();
  return Qk[t] || e || "Tiền mặt";
}
function e_(e) {
  const t = String(e || "").toUpperCase();
  return Xk[t] || { label: e || "Không rõ", badge: "badge-info" };
}
function mh(e) {
  const t = String(e || "").toUpperCase();
  return Yk[t] || { label: e || "Không rõ", badge: "badge-info" };
}
function Fo(e) {
  const t = String(e || "").toUpperCase();
  return Jk[t] || { label: e || "Không rõ", badge: "badge-info" };
}
function gh(e) {
  const t = String(e || "").toUpperCase();
  return Zk[t] || { label: e || "Không rõ", badge: "badge-info" };
}
function Bo(e) {
  if (!e) return "Phục vụ";
  const t = String(e).trim().toLowerCase();
  return t.includes("manager") ||
    t.includes("quản lý") ||
    t.includes("quan ly") ||
    t.includes("admin")
    ? "Quản lý"
    : t.includes("cashier") || t.includes("thu ngân") || t.includes("thu ngan")
    ? "Thu ngân"
    : t.includes("barista") || t.includes("pha chế") || t.includes("pha che")
    ? "Pha chế"
    : t.includes("waiter") ||
      t.includes("phục vụ") ||
      t.includes("phuc vu") ||
      t.includes("staff")
    ? "Phục vụ"
    : t.includes("khách") || t.includes("customer")
    ? "Khách hàng"
    : e;
}
function t_() {
  var u, d, c, f, m;
  const e = xe(),
    { user: t } = Q((y) => y.auth),
    { stats: n, loading: r } = Q((y) => y.dashboard),
    { showToast: l } = ze(),
    s = () => {
      e(Qc({ onError: (y) => l(y, "error") }));
    };
  S.useEffect(() => {
    s();
  }, [e]);
  const i = (y) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(y || 0);
  if (r && !n)
    return o.jsxs("div", {
      className: "state-container",
      children: [
        o.jsx("div", { className: "spinner" }),
        o.jsx("p", {
          children:
            "Đang tải dữ liệu thống kê từ Oracle Database qua Redux Saga...",
        }),
      ],
    });
  const a = [
    {
      title: "Tổng sản phẩm",
      value: (n == null ? void 0 : n.total_products) || 0,
      icon: On,
      color: "#b45309",
      bgColor: "#fef3c7",
    },
    {
      title: "Tổng khách hàng",
      value: (n == null ? void 0 : n.total_customers) || 0,
      icon: Ti,
      color: "#0284c7",
      bgColor: "#e0f2fe",
    },
    ...((t == null ? void 0 : t.role) === F.MANAGER
      ? [
          {
            title: "Tổng nhân viên",
            value: (n == null ? void 0 : n.total_employees) || 0,
            icon: ud,
            color: "#7c3aed",
            bgColor: "#ede9fe",
          },
        ]
      : []),
    {
      title: "Đơn đang chờ / Tổng đơn",
      value: `${(n == null ? void 0 : n.active_orders) || 0} / ${
        (n == null ? void 0 : n.total_orders) || 0
      }`,
      icon: ad,
      color: "#ea580c",
      bgColor: "#ffedd5",
    },
    {
      title: "Bàn đang phục vụ",
      value: `${(n == null ? void 0 : n.occupied_tables) || 0} / ${
        (n == null ? void 0 : n.total_tables) || 0
      }`,
      icon: Pi,
      color: "#0f766e",
      bgColor: "#ccfbf1",
    },
    {
      title: "Tổng doanh thu thực tế",
      value: i(n == null ? void 0 : n.total_revenue),
      icon: sv,
      color: "#16a34a",
      bgColor: "#dcfce7",
      isCurrency: !0,
    },
  ];
  return o.jsxs("div", {
    children: [
      o.jsxs("div", {
        className: "page-header",
        children: [
          o.jsxs("div", {
            children: [
              o.jsx("h1", {
                className: "page-title",
                children: "Dashboard Tổng Quan",
              }),
              o.jsx("p", {
                className: "page-subtitle",
                children:
                  "Thống kê doanh thu chính xác (đã loại trừ đơn hủy)",
              }),
            ],
          }),
          o.jsxs("button", {
            onClick: s,
            className: "btn btn-secondary",
            disabled: r,
            children: [
              o.jsx(Ni, { size: 16 }),
              o.jsx("span", { children: "Làm mới dữ liệu" }),
            ],
          }),
        ],
      }),
      o.jsx("div", {
        style: {
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
          gap: 18,
          marginBottom: 28,
        },
        children: a.map((y, v) => {
          const j = y.icon;
          return o.jsxs(
            "div",
            {
              style: {
                backgroundColor: "var(--bg-card)",
                padding: "20px",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border)",
                boxShadow: "var(--shadow-sm)",
                display: "flex",
                alignItems: "center",
                gap: 16,
              },
              children: [
                o.jsx("div", {
                  style: {
                    width: 52,
                    height: 52,
                    borderRadius: 12,
                    backgroundColor: y.bgColor,
                    color: y.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  },
                  children: o.jsx(j, { size: 26 }),
                }),
                o.jsxs("div", {
                  children: [
                    o.jsx("p", {
                      style: {
                        fontSize: "0.825rem",
                        color: "var(--text-muted)",
                        fontWeight: 600,
                      },
                      children: y.title,
                    }),
                    o.jsx("h3", {
                      style: {
                        fontSize: y.isCurrency ? "1.2rem" : "1.45rem",
                        fontWeight: 700,
                        color: "var(--text-main)",
                        marginTop: 4,
                      },
                      children: y.value,
                    }),
                  ],
                }),
              ],
            },
            v
          );
        }),
      }),
      o.jsxs("div", {
        className: "dashboard-split-grid",
        children: [
          o.jsxs("div", {
            style: {
              backgroundColor: "var(--bg-card)",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--border)",
              padding: 20,
              boxShadow: "var(--shadow-sm)",
            },
            children: [
              o.jsxs("div", {
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 16,
                },
                children: [
                  o.jsxs("h3", {
                    style: {
                      fontSize: "1.05rem",
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    },
                    children: [
                      o.jsx(_i, { size: 18, color: "var(--primary)" }),
                      "Đơn hàng gần đây",
                    ],
                  }),
                  o.jsx("span", {
                    style: { fontSize: "0.75rem", color: "var(--text-muted)" },
                    children: "Top 5 mới nhất",
                  }),
                ],
              }),
              ((u = n == null ? void 0 : n.recent_orders) == null
                ? void 0
                : u.length) === 0
                ? o.jsx("p", {
                    style: {
                      color: "var(--text-muted)",
                      textAlign: "center",
                      padding: "30px 0",
                    },
                    children: "Chưa có đơn hàng nào được tạo.",
                  })
                : o.jsx("div", {
                    className: "table-container",
                    style: { border: "none", boxShadow: "none" },
                    children: o.jsxs("table", {
                      className: "data-table",
                      children: [
                        o.jsx("thead", {
                          children: o.jsxs("tr", {
                            children: [
                              o.jsx("th", { children: "Mã Đơn" }),
                              o.jsx("th", { children: "Khách hàng" }),
                              o.jsx("th", { children: "Bàn" }),
                              o.jsx("th", { children: "Nhân viên" }),
                              o.jsx("th", { children: "Tổng tiền" }),
                              o.jsx("th", { children: "Trạng thái" }),
                            ],
                          }),
                        }),
                        o.jsx("tbody", {
                          children:
                            (d = n == null ? void 0 : n.recent_orders) == null
                              ? void 0
                              : d.map((y) => {
                                  const v = us(y.status);
                                  return o.jsxs(
                                    "tr",
                                    {
                                      children: [
                                        o.jsxs("td", {
                                          style: { fontWeight: 600 },
                                          children: ["#", y.order_id],
                                        }),
                                        o.jsx("td", {
                                          children: y.customer_name,
                                        }),
                                        o.jsx("td", {
                                          children: o.jsx("span", {
                                            className: "badge badge-info",
                                            children: y.table_name,
                                          }),
                                        }),
                                        o.jsx("td", {
                                          children: y.employee_name,
                                        }),
                                        o.jsx("td", {
                                          style: {
                                            fontWeight: 600,
                                            color: "var(--primary)",
                                          },
                                          children: i(y.total_amount),
                                        }),
                                        o.jsx("td", {
                                          children: o.jsx("span", {
                                            className: `badge ${v.badge}`,
                                            children: v.label,
                                          }),
                                        }),
                                      ],
                                    },
                                    y.order_id
                                  );
                                }),
                        }),
                      ],
                    }),
                  }),
            ],
          }),
          o.jsxs("div", {
            style: {
              backgroundColor: "var(--bg-card)",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--border)",
              padding: 20,
              boxShadow: "var(--shadow-sm)",
            },
            children: [
              o.jsx("div", {
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 16,
                },
                children: o.jsxs("h3", {
                  style: {
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  },
                  children: [
                    o.jsx(Ik, { size: 18, color: "#16a34a" }),
                    "Món bán chạy nhất",
                  ],
                }),
              }),
              ((c = n == null ? void 0 : n.top_products) == null
                ? void 0
                : c.length) === 0
                ? o.jsx("p", {
                    style: {
                      color: "var(--text-muted)",
                      textAlign: "center",
                      padding: "30px 0",
                    },
                    children: "Chưa có dữ liệu bán hàng.",
                  })
                : o.jsx("div", {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      gap: 12,
                    },
                    children:
                      (f = n == null ? void 0 : n.top_products) == null
                        ? void 0
                        : f.map((y, v) =>
                            o.jsxs(
                              "div",
                              {
                                style: {
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  padding: "10px 14px",
                                  borderRadius: 8,
                                  backgroundColor: "#fafaf9",
                                  border: "1px solid var(--border)",
                                },
                                children: [
                                  o.jsxs("div", {
                                    style: {
                                      display: "flex",
                                      alignItems: "center",
                                      gap: 12,
                                    },
                                    children: [
                                      o.jsx("span", {
                                        style: {
                                          width: 24,
                                          height: 24,
                                          borderRadius: "50%",
                                          backgroundColor:
                                            v === 0 ? "#fef3c7" : "#f1f5f9",
                                          color:
                                            v === 0 ? "#b45309" : "#64748b",
                                          fontSize: "0.75rem",
                                          fontWeight: 700,
                                          display: "flex",
                                          alignItems: "center",
                                          justifyContent: "center",
                                        },
                                        children: v + 1,
                                      }),
                                      o.jsxs("div", {
                                        children: [
                                          o.jsx("h4", {
                                            style: {
                                              fontSize: "0.875rem",
                                              fontWeight: 600,
                                            },
                                            children: y.product_name,
                                          }),
                                          o.jsxs("span", {
                                            style: {
                                              fontSize: "0.75rem",
                                              color: "var(--text-muted)",
                                            },
                                            children: [
                                              "Đã bán: ",
                                              o.jsx("b", {
                                                children: y.total_sold,
                                              }),
                                              " ly/phần",
                                            ],
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  o.jsx("div", {
                                    style: { textAlign: "right" },
                                    children: o.jsx("span", {
                                      style: {
                                        fontSize: "0.875rem",
                                        fontWeight: 700,
                                        color: "var(--primary)",
                                      },
                                      children: i(y.total_revenue),
                                    }),
                                  }),
                                ],
                              },
                              y.product_id
                            )
                          ),
                  }),
            ],
          }),
        ],
      }),
      ((m = n == null ? void 0 : n.payment_methods) == null
        ? void 0
        : m.length) > 0 &&
        o.jsxs("div", {
          style: {
            backgroundColor: "var(--bg-card)",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border)",
            padding: 20,
            boxShadow: "var(--shadow-sm)",
          },
          children: [
            o.jsx("h3", {
              style: { fontSize: "1rem", fontWeight: 700, marginBottom: 14 },
              children: "Phương thức thanh toán đã thu",
            }),
            o.jsx("div", {
              style: { display: "flex", gap: 16, flexWrap: "wrap" },
              children: n.payment_methods.map((y, v) =>
                o.jsxs(
                  "div",
                  {
                    style: {
                      flex: 1,
                      minWidth: 200,
                      padding: 14,
                      borderRadius: 8,
                      border: "1px solid var(--border)",
                      backgroundColor: "#f8fafc",
                    },
                    children: [
                      o.jsx("p", {
                        style: {
                          fontSize: "0.8rem",
                          color: "var(--text-muted)",
                          fontWeight: 600,
                        },
                        children: cs(y.payment_method),
                      }),
                      o.jsxs("div", {
                        style: {
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          marginTop: 4,
                        },
                        children: [
                          o.jsx("span", {
                            style: { fontSize: "1.15rem", fontWeight: 700 },
                            children: i(y.total_amount),
                          }),
                          o.jsxs("span", {
                            style: {
                              fontSize: "0.75rem",
                              color: "var(--text-muted)",
                            },
                            children: ["(", y.count, " giao dịch)"],
                          }),
                        ],
                      }),
                    ],
                  },
                  v
                )
              ),
            }),
          ],
        }),
    ],
  });
}
function n_() {
  const e = xe(),
    { orders: t, loading: n } = Q((f) => f.order),
    { showToast: r } = ze(),
    [l, s] = S.useState("ACTIVE"),
    [i, a] = S.useState(null),
    u = () => {
      const f = { include_items: "true" };
      l === "ACTIVE" ? (f.active_only = "true") : (f.status = l),
        e(qn({ params: f, onError: (m) => r(m, "error") }));
    };
  S.useEffect(() => {
    u();
  }, [e, l]);
  const d = (f, m, y) => {
      a(f),
        e(
          Io({
            id: f,
            status: m,
            onSuccess: () => {
              a(null), r(`Đơn #${f}: ${y}`), u();
            },
            onError: (v) => {
              a(null), r(v, "error");
            },
          })
        );
    },
    c = (f) => {
      const m = us(f);
      switch (f) {
        case "PENDING":
          return { ...m, border: "#f59e0b" };
        case "PREPARING":
          return { ...m, border: "#0284c7" };
        case "READY":
          return { ...m, border: "#16a34a" };
        default:
          return { ...m, border: "var(--border)" };
      }
    };
  return o.jsxs("div", {
    children: [
      o.jsxs("div", {
        className: "page-header",
        children: [
          o.jsxs("div", {
            children: [
              o.jsx("h1", {
                className: "page-title",
                children: "Màn Hình Pha Chế (Barista Queue)",
              }),
              o.jsx("p", {
                className: "page-subtitle",
                children:
                  "Theo dõi các đơn đồ uống đang chờ làm và cập nhật tiến độ phục vụ theo thời gian thực",
              }),
            ],
          }),
          o.jsxs("button", {
            onClick: u,
            className: "btn btn-secondary",
            disabled: n,
            children: [
              o.jsx(Ni, { size: 16 }),
              o.jsx("span", { children: "Làm mới hàng chờ" }),
            ],
          }),
        ],
      }),
      o.jsxs("div", {
        style: { display: "flex", gap: 10, marginBottom: 22, flexWrap: "wrap" },
        children: [
          o.jsxs("button", {
            onClick: () => s("ACTIVE"),
            className: `btn ${
              l === "ACTIVE" ? "btn-primary" : "btn-secondary"
            } btn-sm`,
            children: ["Tất cả cần xử lý (", t.length, ")"],
          }),
          o.jsx("button", {
            onClick: () => s("PENDING"),
            className: `btn ${
              l === "PENDING" ? "btn-primary" : "btn-secondary"
            } btn-sm`,
            children: "Chờ pha chế",
          }),
          o.jsx("button", {
            onClick: () => s("PREPARING"),
            className: `btn ${
              l === "PREPARING" ? "btn-primary" : "btn-secondary"
            } btn-sm`,
            children: "Đang pha chế",
          }),
          o.jsx("button", {
            onClick: () => s("READY"),
            className: `btn ${
              l === "READY" ? "btn-primary" : "btn-secondary"
            } btn-sm`,
            children: "Đã xong món",
          }),
        ],
      }),
      n && t.length === 0
        ? o.jsxs("div", {
            className: "state-container",
            children: [
              o.jsx("div", { className: "spinner" }),
              o.jsx("p", {
                children: "Đang tải hàng chờ pha chế từ Oracle...",
              }),
            ],
          })
        : t.length === 0
        ? o.jsxs("div", {
            className: "state-container",
            style: {
              background: "#fff",
              borderRadius: 12,
              border: "1px solid var(--border)",
            },
            children: [
              o.jsx(On, {
                size: 42,
                color: "var(--text-muted)",
                style: { marginBottom: 12 },
              }),
              o.jsx("p", {
                style: { fontWeight: 700, fontSize: "1.05rem" },
                children: "Hiện không có đơn nào cần pha chế",
              }),
              o.jsx("p", {
                style: { fontSize: "0.85rem" },
                children:
                  "Khi nhân viên hoặc khách hàng đặt đơn mới, phiếu món sẽ xuất hiện tại đây.",
              }),
            ],
          })
        : o.jsx("div", {
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: 18,
            },
            children: t.map((f) => {
              var y;
              const m = c(f.status);
              return o.jsxs(
                "div",
                {
                  style: {
                    backgroundColor: "#fff",
                    borderRadius: 12,
                    border: `2px solid ${m.border}`,
                    boxShadow: "var(--shadow-sm)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    overflow: "hidden",
                  },
                  children: [
                    o.jsxs("div", {
                      children: [
                        o.jsxs("div", {
                          style: {
                            padding: "14px 18px",
                            backgroundColor: "#fafaf9",
                            borderBottom: "1px solid var(--border)",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          },
                          children: [
                            o.jsxs("div", {
                              children: [
                                o.jsxs("span", {
                                  style: {
                                    fontSize: "1.05rem",
                                    fontWeight: 800,
                                    color: "var(--text-main)",
                                  },
                                  children: ["Đơn #", f.order_id],
                                }),
                                o.jsxs("div", {
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 6,
                                    marginTop: 2,
                                    fontSize: "0.8rem",
                                    color: "var(--text-muted)",
                                  },
                                  children: [
                                    o.jsx(Pi, { size: 13 }),
                                    o.jsx("b", { children: f.table_name }),
                                    o.jsx("span", { children: "•" }),
                                    o.jsx(_i, { size: 13 }),
                                    o.jsx("span", {
                                      children:
                                        ((y = f.order_date) == null
                                          ? void 0
                                          : y.slice(11, 16)) || f.order_date,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            o.jsx("span", {
                              className: `badge ${m.badge}`,
                              children: m.label,
                            }),
                          ],
                        }),
                        o.jsxs("div", {
                          style: { padding: "14px 18px" },
                          children: [
                            o.jsxs("p", {
                              style: {
                                fontSize: "0.78rem",
                                color: "var(--text-muted)",
                                marginBottom: 8,
                              },
                              children: [
                                "Khách: ",
                                o.jsx("b", {
                                  children: f.customer_name || "Khách vãng lai",
                                }),
                              ],
                            }),
                            o.jsx("ul", {
                              style: {
                                listStyle: "none",
                                display: "flex",
                                flexDirection: "column",
                                gap: 8,
                              },
                              children: (f.items || []).map((v, j) =>
                                o.jsxs(
                                  "li",
                                  {
                                    style: {
                                      display: "flex",
                                      justifyContent: "space-between",
                                      alignItems: "center",
                                      padding: "8px 10px",
                                      borderRadius: 8,
                                      backgroundColor: "#f8fafc",
                                      border: "1px solid var(--border)",
                                      fontSize: "0.88rem",
                                    },
                                    children: [
                                      o.jsx("span", {
                                        style: { fontWeight: 600 },
                                        children: v.product_name,
                                      }),
                                      o.jsxs("span", {
                                        style: {
                                          padding: "2px 10px",
                                          borderRadius: 999,
                                          backgroundColor:
                                            "var(--primary-light)",
                                          color: "var(--primary)",
                                          fontWeight: 800,
                                          fontSize: "0.82rem",
                                        },
                                        children: [
                                          "x",
                                          v.quantity,
                                          " ",
                                          v.unit || "ly",
                                        ],
                                      }),
                                    ],
                                  },
                                  j
                                )
                              ),
                            }),
                          ],
                        }),
                      ],
                    }),
                    o.jsxs("div", {
                      style: {
                        padding: "12px 18px",
                        borderTop: "1px solid var(--border)",
                        backgroundColor: "#fafaf9",
                        display: "flex",
                        gap: 8,
                        justifyContent: "flex-end",
                      },
                      children: [
                        f.status === "PENDING" &&
                          o.jsxs("button", {
                            onClick: () =>
                              d(f.order_id, "PREPARING", "Đã nhận làm món"),
                            className: "btn btn-primary",
                            style: { width: "100%" },
                            disabled: i === f.order_id,
                            children: [
                              o.jsx(ad, { size: 16 }),
                              o.jsx("span", {
                                children:
                                  i === f.order_id
                                    ? "Đang cập nhật..."
                                    : "Bắt đầu pha chế",
                              }),
                            ],
                          }),
                        f.status === "PREPARING" &&
                          o.jsxs("button", {
                            onClick: () =>
                              d(f.order_id, "READY", "Đã pha chế xong"),
                            className: "btn btn-primary",
                            style: {
                              width: "100%",
                              backgroundColor: "#16a34a",
                            },
                            disabled: i === f.order_id,
                            children: [
                              o.jsx(ki, { size: 16 }),
                              o.jsx("span", {
                                children:
                                  i === f.order_id
                                    ? "Đang cập nhật..."
                                    : "Hoàn thành món",
                              }),
                            ],
                          }),
                        f.status === "READY" &&
                          o.jsx("span", {
                            style: {
                              fontSize: "0.82rem",
                              color: "#16a34a",
                              fontWeight: 700,
                              width: "100%",
                              textAlign: "center",
                            },
                            children:
                              "✓ Sẵn sàng mang ra bàn / chờ thu ngân hoàn tất",
                          }),
                      ],
                    }),
                  ],
                },
                f.order_id
              );
            }),
          }),
    ],
  });
}
function r_() {
  const e = xe(),
    t = nn(),
    { user: n } = Q((_) => _.auth),
    { products: r, loading: l } = Q((_) => _.product),
    { categories: s } = Q((_) => _.category),
    { tables: i } = Q((_) => _.table),
    { showToast: a } = ze(),
    [u, d] = S.useState(""),
    [c, f] = S.useState(""),
    [m, y] = S.useState([]),
    [v, j] = S.useState(""),
    [C, p] = S.useState("CASH"),
    [h, g] = S.useState(!1);
  S.useEffect(() => {
    e(hi()), e(An()), e(pi({ params: { status: "ACTIVE" } }));
  }, [e]),
    S.useEffect(() => {
      if (i.length > 0 && !v) {
        const _ =
          i.find((P) => P.status === "AVAILABLE") ||
          i.find((P) => P.status !== "MAINTENANCE");
        _ && j(_.table_id);
      }
    }, [i, v]);
  const x = r.filter((_) => {
      if (_.status !== "ACTIVE" || (u && Number(_.category_id) !== Number(u)))
        return !1;
      if (c.trim()) {
        const P = c.trim().toLowerCase();
        return (
          _.product_name.toLowerCase().includes(P) ||
          (_.category_name && _.category_name.toLowerCase().includes(P))
        );
      }
      return !0;
    }),
    b = (_) => {
      y((P) =>
        P.find((te) => te.product_id === _.product_id)
          ? P.map((te) =>
              te.product_id === _.product_id
                ? { ...te, quantity: te.quantity + 1 }
                : te
            )
          : [
              ...P,
              {
                product_id: _.product_id,
                product_name: _.product_name,
                price: Number(_.price),
                unit: _.unit || "Ly",
                quantity: 1,
              },
            ]
      );
    },
    w = (_, P) => {
      y((X) =>
        X.map((te) =>
          te.product_id === _ ? { ...te, quantity: te.quantity + P } : te
        ).filter((te) => te.quantity > 0)
      );
    },
    k = (_) => {
      y((P) => P.filter((X) => X.product_id !== _));
    },
    T = m.reduce((_, P) => _ + P.price * P.quantity, 0),
    N = () => {
      if (m.length === 0) {
        a("Giỏ hàng đang trống. Vui lòng chọn món.", "error");
        return;
      }
      if (!v) {
        a("Vui lòng chọn bàn ngồi hoặc quầy nhận món.", "error");
        return;
      }
      g(!0);
      const _ = {
        table_id: Number(v),
        items: m.map((P) => ({
          product_id: P.product_id,
          quantity: P.quantity,
        })),
        payment_method: C,
        order_status: "PENDING",
        payment_status: C === "TRANSFER" || C === "CARD" ? "PAID" : "PENDING",
      };
      e(
        Jc({
          data: _,
          onSuccess: (P) => {
            g(!1),
              y([]),
              a(
                `Đặt món thành công! Mã đơn #${P.order_id} đã được gửi tới quầy pha chế.`
              ),
              (n == null ? void 0 : n.role) === F.CUSTOMER && t("/my-orders");
          },
          onError: (P) => {
            g(!1), a(P, "error");
          },
        })
      );
    },
    O = (_) =>
      new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(_ || 0),
    q = i.filter((_) => _.status !== "MAINTENANCE");
  return o.jsxs("div", {
    children: [
      o.jsx("div", {
        className: "page-header",
        children: o.jsxs("div", {
          children: [
            o.jsx("h1", {
              className: "page-title",
              children: "Thực Đơn & Đặt Món",
            }),
            o.jsx("p", {
              className: "page-subtitle",
              children:
                "Chọn đồ uống yêu thích, chọn bàn và gửi đơn trực tiếp tới quầy pha chế",
            }),
          ],
        }),
      }),
      o.jsxs("div", {
        className: "menu-order-grid",
        children: [
          o.jsxs("div", {
            children: [
              o.jsxs("div", {
                className: "filter-bar",
                children: [
                  o.jsxs("div", {
                    className: "search-box",
                    style: { flex: 1, minWidth: 220 },
                    children: [
                      o.jsx(Ri, { size: 16, className: "search-icon" }),
                      o.jsx("input", {
                        type: "text",
                        placeholder: "Tìm món đồ uống, bánh ngọt...",
                        value: c,
                        onChange: (_) => f(_.target.value),
                      }),
                    ],
                  }),
                  o.jsxs("div", {
                    style: { display: "flex", gap: 6, flexWrap: "wrap" },
                    children: [
                      o.jsx("button", {
                        onClick: () => d(""),
                        className: `btn btn-sm ${
                          u === "" ? "btn-primary" : "btn-secondary"
                        }`,
                        children: "Tất cả",
                      }),
                      s
                        .filter((_) => _.status === "ACTIVE")
                        .map((_) =>
                          o.jsx(
                            "button",
                            {
                              onClick: () => d(_.category_id),
                              className: `btn btn-sm ${
                                Number(u) === Number(_.category_id)
                                  ? "btn-primary"
                                  : "btn-secondary"
                              }`,
                              children: _.category_name,
                            },
                            _.category_id
                          )
                        ),
                    ],
                  }),
                ],
              }),
              l && r.length === 0
                ? o.jsxs("div", {
                    className: "state-container",
                    children: [
                      o.jsx("div", { className: "spinner" }),
                      o.jsx("p", { children: "Đang tải thực đơn..." }),
                    ],
                  })
                : x.length === 0
                ? o.jsxs("div", {
                    className: "state-container",
                    style: {
                      background: "#fff",
                      borderRadius: 12,
                      border: "1px solid var(--border)",
                    },
                    children: [
                      o.jsx(On, {
                        size: 40,
                        color: "var(--text-muted)",
                        style: { marginBottom: 10 },
                      }),
                      o.jsx("p", {
                        style: { fontWeight: 600 },
                        children: "Không tìm thấy món phù hợp",
                      }),
                    ],
                  })
                : o.jsx("div", {
                    style: {
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fill, minmax(220px, 1fr))",
                      gap: 16,
                    },
                    children: x.map((_) =>
                      o.jsxs(
                        "div",
                        {
                          style: {
                            backgroundColor: "#fff",
                            borderRadius: 12,
                            border: "1px solid var(--border)",
                            padding: 16,
                            boxShadow: "var(--shadow-sm)",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            gap: 12,
                          },
                          children: [
                            o.jsxs("div", {
                              children: [
                                o.jsxs("div", {
                                  style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "flex-start",
                                    gap: 8,
                                    marginBottom: 8,
                                  },
                                  children: [
                                    o.jsx("span", {
                                      className: "badge badge-warning",
                                      children: _.category_name || "Đồ uống",
                                    }),
                                    o.jsxs("span", {
                                      style: {
                                        fontSize: "0.75rem",
                                        color: "var(--text-muted)",
                                      },
                                      children: ["ĐVT: ", _.unit || "Ly"],
                                    }),
                                  ],
                                }),
                                o.jsx("h3", {
                                  style: {
                                    fontSize: "1rem",
                                    fontWeight: 700,
                                    marginBottom: 4,
                                  },
                                  children: _.product_name,
                                }),
                                o.jsx("p", {
                                  style: {
                                    fontSize: "0.8rem",
                                    color: "var(--text-muted)",
                                    minHeight: 36,
                                  },
                                  children:
                                    _.description ||
                                    "Hương vị thơm ngon đặc trưng của quán.",
                                }),
                              ],
                            }),
                            o.jsxs("div", {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                paddingTop: 10,
                                borderTop: "1px solid var(--border)",
                              },
                              children: [
                                o.jsx("span", {
                                  style: {
                                    fontSize: "1.05rem",
                                    fontWeight: 800,
                                    color: "var(--primary)",
                                  },
                                  children: O(_.price),
                                }),
                                o.jsxs("button", {
                                  onClick: () => b(_),
                                  className: "btn btn-primary btn-sm",
                                  children: [o.jsx(Yt, { size: 14 }), " Thêm"],
                                }),
                              ],
                            }),
                          ],
                        },
                        _.product_id
                      )
                    ),
                  }),
            ],
          }),
          o.jsxs("div", {
            style: {
              backgroundColor: "#fff",
              borderRadius: 12,
              border: "1px solid var(--border)",
              padding: 20,
              boxShadow: "var(--shadow-sm)",
              height: "fit-content",
              position: "sticky",
              top: 84,
            },
            children: [
              o.jsxs("h3", {
                style: {
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  paddingBottom: 12,
                  borderBottom: "1px solid var(--border)",
                  marginBottom: 14,
                },
                children: [
                  o.jsx(Ok, { size: 18, color: "var(--primary)" }),
                  "Giỏ hàng của bạn (",
                  m.reduce((_, P) => _ + P.quantity, 0),
                  " món)",
                ],
              }),
              o.jsxs("div", {
                className: "form-group",
                children: [
                  o.jsx("label", {
                    className: "form-label",
                    children: "Chọn bàn ngồi *",
                  }),
                  o.jsx("select", {
                    className: "form-select",
                    value: v,
                    onChange: (_) => j(_.target.value),
                    children: q.map((_) =>
                      o.jsxs(
                        "option",
                        {
                          value: _.table_id,
                          children: [
                            _.table_name,
                            " - ",
                            _.location || "",
                            " (",
                            _.status === "AVAILABLE"
                              ? "Trống"
                              : "Đang có khách",
                            ")",
                          ],
                        },
                        _.table_id
                      )
                    ),
                  }),
                ],
              }),
              o.jsxs("div", {
                className: "form-group",
                children: [
                  o.jsx("label", {
                    className: "form-label",
                    children: "Hình thức thanh toán",
                  }),
                  o.jsxs("select", {
                    className: "form-select",
                    value: C,
                    onChange: (_) => p(_.target.value),
                    children: [
                      o.jsx("option", {
                        value: "CASH",
                        children: "Tiền mặt tại quầy",
                      }),
                      o.jsx("option", {
                        value: "TRANSFER",
                        children: "Chuyển khoản QR",
                      }),
                      o.jsx("option", {
                        value: "CARD",
                        children: "Thẻ ngân hàng",
                      }),
                    ],
                  }),
                ],
              }),
              m.length === 0
                ? o.jsx("p", {
                    style: {
                      textAlign: "center",
                      color: "var(--text-muted)",
                      padding: "24px 0",
                      fontSize: "0.875rem",
                    },
                    children:
                      'Chưa có món nào trong giỏ hàng. Hãy bấm "+ Thêm" ở thực đơn bên trái.',
                  })
                : o.jsx("div", {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                      marginBottom: 16,
                      maxHeight: 280,
                      overflowY: "auto",
                    },
                    children: m.map((_) =>
                      o.jsxs(
                        "div",
                        {
                          style: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 8,
                            padding: "8px 10px",
                            borderRadius: 8,
                            backgroundColor: "#f8fafc",
                            border: "1px solid var(--border)",
                          },
                          children: [
                            o.jsxs("div", {
                              style: { flex: 1, minWidth: 0 },
                              children: [
                                o.jsx("div", {
                                  style: {
                                    fontWeight: 600,
                                    fontSize: "0.85rem",
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                  },
                                  children: _.product_name,
                                }),
                                o.jsx("div", {
                                  style: {
                                    fontSize: "0.78rem",
                                    color: "var(--primary)",
                                    fontWeight: 700,
                                  },
                                  children: O(_.price * _.quantity),
                                }),
                              ],
                            }),
                            o.jsxs("div", {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 4,
                              },
                              children: [
                                o.jsx("button", {
                                  onClick: () => w(_.product_id, -1),
                                  className: "btn-icon",
                                  style: { padding: 4 },
                                  children: o.jsx(bk, { size: 13 }),
                                }),
                                o.jsx("span", {
                                  style: {
                                    minWidth: 22,
                                    textAlign: "center",
                                    fontWeight: 700,
                                    fontSize: "0.85rem",
                                  },
                                  children: _.quantity,
                                }),
                                o.jsx("button", {
                                  onClick: () => w(_.product_id, 1),
                                  className: "btn-icon",
                                  style: { padding: 4 },
                                  children: o.jsx(Yt, { size: 13 }),
                                }),
                                o.jsx("button", {
                                  onClick: () => k(_.product_id),
                                  className: "btn-icon delete",
                                  style: { padding: 4, marginLeft: 2 },
                                  children: o.jsx(In, { size: 13 }),
                                }),
                              ],
                            }),
                          ],
                        },
                        _.product_id
                      )
                    ),
                  }),
              o.jsxs("div", {
                style: {
                  padding: "12px 14px",
                  borderRadius: 8,
                  backgroundColor: "var(--primary-light)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                },
                children: [
                  o.jsx("span", {
                    style: { fontWeight: 700, color: "var(--primary)" },
                    children: "Tổng cộng:",
                  }),
                  o.jsx("span", {
                    style: {
                      fontSize: "1.2rem",
                      fontWeight: 800,
                      color: "var(--primary)",
                    },
                    children: O(T),
                  }),
                ],
              }),
              o.jsxs("button", {
                onClick: N,
                className: "btn btn-primary",
                style: { width: "100%", padding: "11px 16px" },
                disabled: h || m.length === 0,
                children: [
                  o.jsx(ki, { size: 18 }),
                  o.jsx("span", {
                    children: h ? "Đang gửi đơn..." : "Đặt món ngay",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function fv({ isOpen: e, onClose: t, orderId: n }) {
  var c, f;
  const r = xe(),
    { currentOrder: l, loading: s } = Q((m) => m.order),
    { showToast: i } = ze();
  S.useEffect(() => {
    r(e && n ? iy({ id: n, onError: (m) => i(m, "error") }) : Wj());
  }, [r, e, n]);
  const a = (m) =>
      new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(m || 0),
    u = us(l == null ? void 0 : l.status),
    d = Kl((l == null ? void 0 : l.payment_status) || "PENDING");
  return o.jsx(rn, {
    isOpen: e,
    onClose: t,
    title: `Chi tiết đơn hàng #${n}`,
    maxWidth: 650,
    children: s
      ? o.jsxs("div", {
          className: "state-container",
          children: [
            o.jsx("div", { className: "spinner" }),
            o.jsx("p", { children: "Đang tải chi tiết đơn hàng..." }),
          ],
        })
      : l
      ? o.jsxs("div", {
          children: [
            o.jsxs("div", {
              style: {
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
                padding: 16,
                borderRadius: 8,
                backgroundColor: "#f8fafc",
                border: "1px solid var(--border)",
                marginBottom: 20,
              },
              children: [
                o.jsxs("div", {
                  children: [
                    o.jsx("p", {
                      style: {
                        fontSize: "0.8rem",
                        color: "var(--text-muted)",
                        marginBottom: 2,
                      },
                      children: "Thời gian đặt:",
                    }),
                    o.jsx("p", {
                      style: { fontWeight: 600, fontSize: "0.875rem" },
                      children: l.order_date,
                    }),
                  ],
                }),
                o.jsxs("div", {
                  children: [
                    o.jsx("p", {
                      style: {
                        fontSize: "0.8rem",
                        color: "var(--text-muted)",
                        marginBottom: 2,
                      },
                      children: "Trạng thái đơn:",
                    }),
                    o.jsx("span", {
                      className: `badge ${u.badge}`,
                      children: u.label,
                    }),
                  ],
                }),
                o.jsxs("div", {
                  children: [
                    o.jsx("p", {
                      style: {
                        fontSize: "0.8rem",
                        color: "var(--text-muted)",
                        marginBottom: 2,
                      },
                      children: "Khách hàng:",
                    }),
                    o.jsx("p", {
                      style: { fontWeight: 600, fontSize: "0.875rem" },
                      children: l.customer_name || "Khách vãng lai",
                    }),
                  ],
                }),
                o.jsxs("div", {
                  children: [
                    o.jsx("p", {
                      style: {
                        fontSize: "0.8rem",
                        color: "var(--text-muted)",
                        marginBottom: 2,
                      },
                      children: "Bàn phục vụ:",
                    }),
                    o.jsx("p", {
                      style: { fontWeight: 600, fontSize: "0.875rem" },
                      children: l.table_name || `Bàn #${l.table_id}`,
                    }),
                  ],
                }),
                o.jsxs("div", {
                  children: [
                    o.jsx("p", {
                      style: {
                        fontSize: "0.8rem",
                        color: "var(--text-muted)",
                        marginBottom: 2,
                      },
                      children: "Nhân viên phụ trách:",
                    }),
                    o.jsx("p", {
                      style: { fontWeight: 600, fontSize: "0.875rem" },
                      children: l.employee_name || `NV #${l.employee_id}`,
                    }),
                  ],
                }),
                o.jsxs("div", {
                  children: [
                    o.jsx("p", {
                      style: {
                        fontSize: "0.8rem",
                        color: "var(--text-muted)",
                        marginBottom: 2,
                      },
                      children: "Thanh toán:",
                    }),
                    o.jsxs("span", {
                      className: `badge ${d.badge}`,
                      children: [cs(l.payment_method), " • ", d.label],
                    }),
                  ],
                }),
              ],
            }),
            o.jsxs("h4", {
              style: { fontSize: "0.95rem", fontWeight: 700, marginBottom: 10 },
              children: [
                "Danh sách món đã gọi (",
                ((c = l.items) == null ? void 0 : c.length) || 0,
                " món)",
              ],
            }),
            o.jsx("div", {
              className: "table-container",
              style: { marginBottom: 16 },
              children: o.jsxs("table", {
                className: "data-table",
                children: [
                  o.jsx("thead", {
                    children: o.jsxs("tr", {
                      children: [
                        o.jsx("th", { children: "Tên món" }),
                        o.jsx("th", {
                          style: { textAlign: "center" },
                          children: "Số lượng",
                        }),
                        o.jsx("th", {
                          style: { textAlign: "right" },
                          children: "Đơn giá",
                        }),
                        o.jsx("th", {
                          style: { textAlign: "right" },
                          children: "Thành tiền",
                        }),
                      ],
                    }),
                  }),
                  o.jsx("tbody", {
                    children:
                      (f = l.items) == null
                        ? void 0
                        : f.map((m, y) =>
                            o.jsxs(
                              "tr",
                              {
                                children: [
                                  o.jsx("td", {
                                    style: { fontWeight: 600 },
                                    children: m.product_name,
                                  }),
                                  o.jsxs("td", {
                                    style: { textAlign: "center" },
                                    children: [
                                      o.jsx("b", { children: m.quantity }),
                                      " ",
                                      m.unit || "ly",
                                    ],
                                  }),
                                  o.jsx("td", {
                                    style: {
                                      textAlign: "right",
                                      color: "var(--text-muted)",
                                    },
                                    children: a(m.unit_price),
                                  }),
                                  o.jsx("td", {
                                    style: {
                                      textAlign: "right",
                                      fontWeight: 600,
                                      color: "var(--primary)",
                                    },
                                    children: a(m.subtotal),
                                  }),
                                ],
                              },
                              y
                            )
                          ),
                  }),
                ],
              }),
            }),
            o.jsxs("div", {
              style: {
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "14px 18px",
                backgroundColor: "var(--primary-light)",
                borderRadius: 8,
                border: "1px solid #fde68a",
              },
              children: [
                o.jsx("span", {
                  style: {
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "var(--primary)",
                  },
                  children: "Tổng cộng thanh toán:",
                }),
                o.jsx("span", {
                  style: {
                    fontSize: "1.25rem",
                    fontWeight: 800,
                    color: "var(--primary)",
                  },
                  children: a(l.total_amount),
                }),
              ],
            }),
            o.jsxs("div", {
              className: "no-print",
              style: {
                display: "flex",
                justifyContent: "flex-end",
                gap: 10,
                marginTop: 20,
              },
              children: [
                o.jsxs("button", {
                  onClick: () => window.print(),
                  className: "btn btn-secondary",
                  children: [
                    o.jsx(Nk, { size: 16 }),
                    o.jsx("span", { children: "In hóa đơn" }),
                  ],
                }),
                o.jsx("button", {
                  onClick: t,
                  className: "btn btn-primary",
                  children: "Đóng cửa sổ",
                }),
              ],
            }),
          ],
        })
      : o.jsx("p", {
          style: {
            textAlign: "center",
            padding: 20,
            color: "var(--text-muted)",
          },
          children: "Không tìm thấy thông tin đơn hàng.",
        }),
  });
}
function l_() {
  const e = xe(),
    { orders: t, loading: n } = Q((u) => u.order),
    { showToast: r } = ze(),
    [l, s] = S.useState(null),
    i = () => {
      e(
        qn({ params: { include_items: "true" }, onError: (u) => r(u, "error") })
      );
    };
  S.useEffect(() => {
    i();
  }, [e]);
  const a = (u) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(u || 0);
  return o.jsxs("div", {
    children: [
      o.jsxs("div", {
        className: "page-header",
        children: [
          o.jsxs("div", {
            children: [
              o.jsx("h1", {
                className: "page-title",
                children: "Đơn Hàng Của Tôi",
              }),
              o.jsx("p", {
                className: "page-subtitle",
                children:
                  "Theo dõi trạng thái pha chế và lịch sử gọi món của bạn",
              }),
            ],
          }),
          o.jsxs("div", {
            style: { display: "flex", gap: 10 },
            children: [
              o.jsxs("button", {
                onClick: i,
                className: "btn btn-secondary",
                disabled: n,
                children: [
                  o.jsx(Ni, { size: 16 }),
                  o.jsx("span", { children: "Cập nhật trạng thái" }),
                ],
              }),
              o.jsxs(zu, {
                to: "/menu",
                className: "btn btn-primary",
                children: [
                  o.jsx(On, { size: 16 }),
                  o.jsx("span", { children: "Đặt thêm món" }),
                ],
              }),
            ],
          }),
        ],
      }),
      n && t.length === 0
        ? o.jsxs("div", {
            className: "state-container",
            children: [
              o.jsx("div", { className: "spinner" }),
              o.jsx("p", {
                children: "Đang tải danh sách đơn hàng của bạn...",
              }),
            ],
          })
        : t.length === 0
        ? o.jsxs("div", {
            className: "state-container",
            style: {
              background: "#fff",
              borderRadius: 12,
              border: "1px solid var(--border)",
            },
            children: [
              o.jsx(as, {
                size: 42,
                color: "var(--text-muted)",
                style: { marginBottom: 12 },
              }),
              o.jsx("p", {
                style: { fontWeight: 700 },
                children: "Bạn chưa có đơn hàng nào",
              }),
              o.jsx(zu, {
                to: "/menu",
                className: "btn btn-primary",
                style: { marginTop: 12 },
                children: "Xem Thực đơn & Đặt món ngay",
              }),
            ],
          })
        : o.jsx("div", {
            className: "table-container",
            children: o.jsxs("table", {
              className: "data-table",
              children: [
                o.jsx("thead", {
                  children: o.jsxs("tr", {
                    children: [
                      o.jsx("th", { children: "Mã Đơn" }),
                      o.jsx("th", { children: "Bàn" }),
                      o.jsx("th", { children: "Thời Gian Đặt" }),
                      o.jsx("th", { children: "Món Đã Gọi" }),
                      o.jsx("th", { children: "Tổng Tiền" }),
                      o.jsx("th", { children: "Thanh Toán" }),
                      o.jsx("th", { children: "Trạng Thái Đơn" }),
                      o.jsx("th", {
                        style: { textAlign: "center" },
                        children: "Chi Tiết",
                      }),
                    ],
                  }),
                }),
                o.jsx("tbody", {
                  children: t.map((u) => {
                    const d = us(u.status),
                      c = Kl(u.payment_status || "PENDING");
                    return o.jsxs(
                      "tr",
                      {
                        children: [
                          o.jsxs("td", {
                            style: { fontWeight: 700 },
                            children: ["#", u.order_id],
                          }),
                          o.jsx("td", {
                            children: o.jsx("span", {
                              className: "badge badge-info",
                              children: u.table_name,
                            }),
                          }),
                          o.jsx("td", {
                            style: {
                              fontSize: "0.825rem",
                              color: "var(--text-muted)",
                            },
                            children: u.order_date,
                          }),
                          o.jsx("td", {
                            style: { fontSize: "0.85rem" },
                            children:
                              (u.items || []).length > 0
                                ? u.items
                                    .map(
                                      (f) =>
                                        `${f.product_name} (x${f.quantity})`
                                    )
                                    .join(", ")
                                : "Bấm xem chi tiết",
                          }),
                          o.jsx("td", {
                            style: { fontWeight: 700, color: "var(--primary)" },
                            children: a(u.total_amount),
                          }),
                          o.jsx("td", {
                            children: o.jsxs("span", {
                              className: `badge ${c.badge}`,
                              children: [cs(u.payment_method), " • ", c.label],
                            }),
                          }),
                          o.jsx("td", {
                            children: o.jsx("span", {
                              className: `badge ${d.badge}`,
                              children: d.label,
                            }),
                          }),
                          o.jsx("td", {
                            style: { textAlign: "center" },
                            children: o.jsx("button", {
                              onClick: () => s(u.order_id),
                              className: "btn-icon",
                              title: "Xem hóa đơn chi tiết",
                              children: o.jsx(ov, { size: 15 }),
                            }),
                          }),
                        ],
                      },
                      u.order_id
                    );
                  }),
                }),
              ],
            }),
          }),
      o.jsx(fv, { isOpen: !!l, onClose: () => s(null), orderId: l }),
    ],
  });
}
function Wt({
  isOpen: e,
  onClose: t,
  onConfirm: n,
  title: r = "Xác nhận xóa",
  message:
    l = "Bạn có chắc chắn muốn thực hiện thao tác này? Dữ liệu đã xóa không thể khôi phục.",
  confirmText: s = "Xác nhận xóa",
  loading: i = !1,
}) {
  return o.jsxs(rn, {
    isOpen: e,
    onClose: t,
    title: r,
    maxWidth: 440,
    children: [
      o.jsxs("div", {
        style: { textAlign: "center", padding: "10px 0 20px" },
        children: [
          o.jsx("div", {
            style: {
              width: 48,
              height: 48,
              borderRadius: "50%",
              backgroundColor: "var(--danger-bg)",
              color: "var(--danger)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px",
            },
            children: o.jsx(Lk, { size: 24 }),
          }),
          o.jsx("p", {
            style: {
              color: "var(--text-muted)",
              fontSize: "0.925rem",
              lineHeight: 1.5,
            },
            children: l,
          }),
        ],
      }),
      o.jsxs("div", {
        style: {
          display: "flex",
          gap: 10,
          justifyContent: "flex-end",
          marginTop: 10,
        },
        children: [
          o.jsx("button", {
            type: "button",
            onClick: t,
            className: "btn btn-secondary",
            disabled: i,
            children: "Hủy bỏ",
          }),
          o.jsx("button", {
            type: "button",
            onClick: n,
            className: "btn btn-danger",
            disabled: i,
            children: i ? "Đang xử lý..." : s,
          }),
        ],
      }),
    ],
  });
}
const yh = {
  product_name: "",
  category_id: "",
  price: "",
  unit: "Ly",
  description: "",
  status: "ACTIVE",
};
function s_() {
  const e = xe(),
    { user: t } = Q((I) => I.auth),
    { products: n, loading: r } = Q((I) => I.product),
    { categories: l } = Q((I) => I.category),
    { showToast: s } = ze(),
    i = It(t == null ? void 0 : t.role, "MANAGE_PRODUCTS"),
    a = It(t == null ? void 0 : t.role, "TOGGLE_PRODUCT_STATUS"),
    [u, d] = S.useState(""),
    [c, f] = S.useState(""),
    [m, y] = S.useState(!1),
    [v, j] = S.useState(null),
    [C, p] = S.useState(yh),
    [h, g] = S.useState(!1),
    [x, b] = S.useState(null),
    [w, k] = S.useState(!1),
    T = () => {
      const I = {};
      u.trim() && (I.search = u.trim()),
        c && (I.category_id = c),
        e(pi({ params: I, onError: (oe) => s(oe, "error") }));
    };
  S.useEffect(() => {
    e(hi());
  }, [e]),
    S.useEffect(() => {
      T();
    }, [e, c]);
  const N = (I) => {
      I.preventDefault(), T();
    },
    O = () => {
      j(null),
        p({ ...yh, category_id: l.length > 0 ? l[0].category_id : "" }),
        y(!0);
    },
    q = (I) => {
      j(I),
        p({
          product_name: I.product_name,
          category_id: I.category_id,
          price: I.price,
          unit: I.unit || "Ly",
          description: I.description || "",
          status: I.status || "ACTIVE",
        }),
        y(!0);
    },
    _ = (I) => {
      const oe = I.status === "ACTIVE" ? "INACTIVE" : "ACTIVE";
      e(
        Nu({
          id: I.product_id,
          data: { ...I, status: oe },
          onSuccess: () => {
            s(
              oe === "ACTIVE"
                ? `Đã mở bán lại món "${I.product_name}".`
                : `Đã tạm ngưng món "${I.product_name}".`
            );
          },
          onError: (L) => s(L, "error"),
        })
      );
    },
    P = (I) => {
      if ((I.preventDefault(), !C.product_name.trim())) {
        s("Vui lòng nhập tên món/sản phẩm.", "error");
        return;
      }
      if (!C.category_id) {
        s("Vui lòng chọn danh mục.", "error");
        return;
      }
      if (C.price === "" || Number(C.price) < 0) {
        s("Giá sản phẩm phải lớn hơn hoặc bằng 0.", "error");
        return;
      }
      g(!0),
        e(
          v
            ? Nu({
                id: v.product_id,
                data: C,
                onSuccess: () => {
                  g(!1), y(!1), s("Cập nhật thông tin món thành công!");
                },
                onError: (oe) => {
                  g(!1), s(oe, "error");
                },
              })
            : Kg({
                data: C,
                onSuccess: () => {
                  g(!1), y(!1), s("Thêm món mới thành công!");
                },
                onError: (oe) => {
                  g(!1), s(oe, "error");
                },
              })
        );
    },
    X = () => {
      x &&
        (k(!0),
        e(
          Gg({
            id: x,
            onSuccess: () => {
              k(!1), b(null), s("Đã xóa sản phẩm thành công.");
            },
            onError: (I) => {
              k(!1), s(I, "error");
            },
          })
        ));
    },
    te = (I) =>
      new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(I || 0);
  return o.jsxs("div", {
    children: [
      o.jsxs("div", {
        className: "page-header",
        children: [
          o.jsxs("div", {
            children: [
              o.jsx("h1", {
                className: "page-title",
                children: "Quản lý Sản phẩm (Đồ uống & Món)",
              }),
              o.jsx("p", {
                className: "page-subtitle",
                children: i
                  ? "Quản lý danh sách món, giá bán và danh mục liên kết"
                  : "Xem thực đơn và giá bán hiện hành của quán",
              }),
            ],
          }),
          i &&
            o.jsxs("button", {
              onClick: O,
              className: "btn btn-primary",
              children: [
                o.jsx(Yt, { size: 18 }),
                o.jsx("span", { children: "Thêm món mới" }),
              ],
            }),
        ],
      }),
      o.jsxs("div", {
        className: "filter-bar",
        children: [
          o.jsxs("form", {
            onSubmit: N,
            className: "search-box",
            children: [
              o.jsx(Ri, { size: 16, className: "search-icon" }),
              o.jsx("input", {
                type: "text",
                placeholder: "Tìm theo tên món hoặc danh mục...",
                value: u,
                onChange: (I) => d(I.target.value),
              }),
            ],
          }),
          o.jsxs("div", {
            style: { display: "flex", alignItems: "center", gap: 8 },
            children: [
              o.jsx(iv, { size: 16, color: "var(--text-muted)" }),
              o.jsxs("select", {
                className: "form-select",
                style: { width: "auto", minWidth: 180 },
                value: c,
                onChange: (I) => f(I.target.value),
                children: [
                  o.jsx("option", {
                    value: "",
                    children: "-- Tất cả danh mục --",
                  }),
                  l.map((I) =>
                    o.jsx(
                      "option",
                      { value: I.category_id, children: I.category_name },
                      I.category_id
                    )
                  ),
                ],
              }),
            ],
          }),
          o.jsx("button", {
            type: "button",
            onClick: T,
            className: "btn btn-secondary btn-sm",
            children: "Lọc dữ liệu",
          }),
        ],
      }),
      r && n.length === 0
        ? o.jsxs("div", {
            className: "state-container",
            children: [
              o.jsx("div", { className: "spinner" }),
              o.jsx("p", {
                children: "Đang tải dữ liệu sản phẩm qua Redux Saga...",
              }),
            ],
          })
        : n.length === 0
        ? o.jsxs("div", {
            className: "state-container",
            style: {
              background: "#fff",
              borderRadius: 12,
              border: "1px solid var(--border)",
            },
            children: [
              o.jsx(On, {
                size: 40,
                color: "var(--text-muted)",
                style: { marginBottom: 12 },
              }),
              o.jsx("p", {
                style: { fontWeight: 600 },
                children: "Không tìm thấy sản phẩm nào",
              }),
            ],
          })
        : o.jsx("div", {
            className: "table-container",
            children: o.jsxs("table", {
              className: "data-table",
              children: [
                o.jsx("thead", {
                  children: o.jsxs("tr", {
                    children: [
                      o.jsx("th", { style: { width: 60 }, children: "ID" }),
                      o.jsx("th", { children: "Tên món / Sản phẩm" }),
                      o.jsx("th", { children: "Danh mục" }),
                      o.jsx("th", { children: "Giá bán" }),
                      o.jsx("th", { children: "Đơn vị tính" }),
                      o.jsx("th", { children: "Mô tả" }),
                      o.jsx("th", { children: "Trạng thái" }),
                      (i || a) &&
                        o.jsx("th", {
                          style: { textAlign: "center", width: 130 },
                          children: "Thao tác",
                        }),
                    ],
                  }),
                }),
                o.jsx("tbody", {
                  children: n.map((I) =>
                    o.jsxs(
                      "tr",
                      {
                        children: [
                          o.jsxs("td", {
                            style: { fontWeight: 600 },
                            children: ["#", I.product_id],
                          }),
                          o.jsx("td", {
                            children: o.jsx("span", {
                              style: {
                                fontWeight: 600,
                                color: "var(--text-main)",
                              },
                              children: I.product_name,
                            }),
                          }),
                          o.jsx("td", {
                            children: o.jsx("span", {
                              className: "badge badge-warning",
                              children:
                                I.category_name || `Mã DM: ${I.category_id}`,
                            }),
                          }),
                          o.jsx("td", {
                            style: { fontWeight: 700, color: "var(--primary)" },
                            children: te(I.price),
                          }),
                          o.jsx("td", { children: I.unit || "Ly" }),
                          o.jsx("td", {
                            style: {
                              color: "var(--text-muted)",
                              fontSize: "0.825rem",
                              maxWidth: 220,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            },
                            children: I.description || "-",
                          }),
                          o.jsx("td", {
                            children: o.jsx("span", {
                              className: `badge ${mh(I.status).badge}`,
                              children: mh(I.status).label,
                            }),
                          }),
                          (i || a) &&
                            o.jsx("td", {
                              style: { textAlign: "center" },
                              children: o.jsxs("div", {
                                style: {
                                  display: "flex",
                                  gap: 6,
                                  justifyContent: "center",
                                },
                                children: [
                                  a &&
                                    o.jsx("button", {
                                      onClick: () => _(I),
                                      className: "btn-icon",
                                      title:
                                        I.status === "ACTIVE"
                                          ? "Tạm ngưng (Hết món)"
                                          : "Mở bán lại",
                                      style: {
                                        color:
                                          I.status === "ACTIVE"
                                            ? "#16a34a"
                                            : "#dc2626",
                                      },
                                      children: o.jsx(_k, { size: 15 }),
                                    }),
                                  i &&
                                    o.jsxs(o.Fragment, {
                                      children: [
                                        o.jsx("button", {
                                          onClick: () => q(I),
                                          className: "btn-icon",
                                          title: "Chỉnh sửa",
                                          children: o.jsx(is, { size: 15 }),
                                        }),
                                        o.jsx("button", {
                                          onClick: () => b(I.product_id),
                                          className: "btn-icon delete",
                                          title: "Xóa món",
                                          children: o.jsx(In, { size: 15 }),
                                        }),
                                      ],
                                    }),
                                ],
                              }),
                            }),
                        ],
                      },
                      I.product_id
                    )
                  ),
                }),
              ],
            }),
          }),
      o.jsx(rn, {
        isOpen: m,
        onClose: () => y(!1),
        title: v ? "Chỉnh sửa Món" : "Thêm Món Mới",
        children: o.jsxs("form", {
          onSubmit: P,
          children: [
            o.jsxs("div", {
              className: "form-group",
              children: [
                o.jsx("label", {
                  className: "form-label",
                  children: "Tên sản phẩm / đồ uống *",
                }),
                o.jsx("input", {
                  type: "text",
                  className: "form-input",
                  placeholder: "VD: Cà phê sữa đá, Trà đào...",
                  value: C.product_name,
                  onChange: (I) => p({ ...C, product_name: I.target.value }),
                  required: !0,
                }),
              ],
            }),
            o.jsxs("div", {
              style: {
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
              },
              children: [
                o.jsxs("div", {
                  className: "form-group",
                  children: [
                    o.jsx("label", {
                      className: "form-label",
                      children: "Danh mục *",
                    }),
                    o.jsxs("select", {
                      className: "form-select",
                      value: C.category_id,
                      onChange: (I) => p({ ...C, category_id: I.target.value }),
                      required: !0,
                      children: [
                        o.jsx("option", {
                          value: "",
                          children: "-- Chọn danh mục --",
                        }),
                        l.map((I) =>
                          o.jsx(
                            "option",
                            { value: I.category_id, children: I.category_name },
                            I.category_id
                          )
                        ),
                      ],
                    }),
                  ],
                }),
                o.jsxs("div", {
                  className: "form-group",
                  children: [
                    o.jsx("label", {
                      className: "form-label",
                      children: "Đơn vị tính *",
                    }),
                    o.jsx("input", {
                      type: "text",
                      className: "form-input",
                      placeholder: "VD: Ly, Tách, Phần, Chai",
                      value: C.unit,
                      onChange: (I) => p({ ...C, unit: I.target.value }),
                      required: !0,
                    }),
                  ],
                }),
              ],
            }),
            o.jsxs("div", {
              style: {
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
              },
              children: [
                o.jsxs("div", {
                  className: "form-group",
                  children: [
                    o.jsx("label", {
                      className: "form-label",
                      children: "Giá bán (VNĐ) *",
                    }),
                    o.jsx("input", {
                      type: "number",
                      min: "0",
                      step: "500",
                      className: "form-input",
                      placeholder: "VD: 30000",
                      value: C.price,
                      onChange: (I) => p({ ...C, price: I.target.value }),
                      required: !0,
                    }),
                  ],
                }),
                o.jsxs("div", {
                  className: "form-group",
                  children: [
                    o.jsx("label", {
                      className: "form-label",
                      children: "Trạng thái kinh doanh",
                    }),
                    o.jsxs("select", {
                      className: "form-select",
                      value: C.status,
                      onChange: (I) => p({ ...C, status: I.target.value }),
                      children: [
                        o.jsx("option", {
                          value: "ACTIVE",
                          children: "Đang bán",
                        }),
                        o.jsx("option", {
                          value: "INACTIVE",
                          children: "Tạm ngưng",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            o.jsxs("div", {
              className: "form-group",
              children: [
                o.jsx("label", {
                  className: "form-label",
                  children: "Mô tả món",
                }),
                o.jsx("textarea", {
                  className: "form-textarea",
                  placeholder: "Thành phần, hương vị, lưu ý đặc biệt...",
                  value: C.description,
                  onChange: (I) => p({ ...C, description: I.target.value }),
                }),
              ],
            }),
            o.jsxs("div", {
              style: {
                display: "flex",
                gap: 10,
                justifyContent: "flex-end",
                marginTop: 20,
              },
              children: [
                o.jsx("button", {
                  type: "button",
                  onClick: () => y(!1),
                  className: "btn btn-secondary",
                  disabled: h,
                  children: "Hủy",
                }),
                o.jsx("button", {
                  type: "submit",
                  className: "btn btn-primary",
                  disabled: h,
                  children: h
                    ? "Đang lưu vào Oracle..."
                    : v
                    ? "Cập nhật"
                    : "Thêm mới",
                }),
              ],
            }),
          ],
        }),
      }),
      o.jsx(Wt, {
        isOpen: !!x,
        onClose: () => b(null),
        onConfirm: X,
        title: "Xác nhận xóa món",
        message:
          "Bạn có chắc chắn muốn xóa món này khỏi hệ thống? Nếu món đã từng có trong đơn hàng, Oracle sẽ từ chối để bảo toàn lịch sử giao dịch.",
        loading: w,
      }),
    ],
  });
}
const vh = { category_name: "", description: "", status: "ACTIVE" };
function o_() {
  const e = xe(),
    { user: t } = Q((k) => k.auth),
    { categories: n, loading: r } = Q((k) => k.category),
    { showToast: l } = ze(),
    s = It(t == null ? void 0 : t.role, "MANAGE_CATEGORIES"),
    [i, a] = S.useState(!1),
    [u, d] = S.useState(null),
    [c, f] = S.useState(vh),
    [m, y] = S.useState(!1),
    [v, j] = S.useState(null),
    [C, p] = S.useState(!1),
    h = () => {
      e(hi({ onError: (k) => l(k, "error") }));
    };
  S.useEffect(() => {
    h();
  }, [e]);
  const g = () => {
      d(null), f(vh), a(!0);
    },
    x = (k) => {
      d(k),
        f({
          category_name: k.category_name,
          description: k.description || "",
          status: k.status || "ACTIVE",
        }),
        a(!0);
    },
    b = (k) => {
      if ((k.preventDefault(), !c.category_name.trim())) {
        l("Tên danh mục không được để trống.", "error");
        return;
      }
      y(!0),
        e(
          u
            ? Wg({
                id: u.category_id,
                data: c,
                onSuccess: () => {
                  y(!1), a(!1), l("Cập nhật danh mục thành công!");
                },
                onError: (T) => {
                  y(!1), l(T, "error");
                },
              })
            : Vg({
                data: c,
                onSuccess: () => {
                  y(!1), a(!1), l("Thêm danh mục mới thành công!");
                },
                onError: (T) => {
                  y(!1), l(T, "error");
                },
              })
        );
    },
    w = () => {
      v &&
        (p(!0),
        e(
          Hg({
            id: v,
            onSuccess: () => {
              p(!1), j(null), l("Đã xóa danh mục.");
            },
            onError: (k) => {
              p(!1), l(k, "error");
            },
          })
        ));
    };
  return o.jsxs("div", {
    children: [
      o.jsxs("div", {
        className: "page-header",
        children: [
          o.jsxs("div", {
            children: [
              o.jsx("h1", {
                className: "page-title",
                children: "Quản lý Danh mục Món",
              }),
              o.jsx("p", {
                className: "page-subtitle",
                children: s
                  ? "Phân loại các dòng sản phẩm của quán (Thêm / Sửa / Xóa)"
                  : "Xem danh sách các nhóm sản phẩm đang kinh doanh",
              }),
            ],
          }),
          s &&
            o.jsxs("button", {
              onClick: g,
              className: "btn btn-primary",
              children: [
                o.jsx(Yt, { size: 18 }),
                o.jsx("span", { children: "Thêm danh mục" }),
              ],
            }),
        ],
      }),
      r && n.length === 0
        ? o.jsxs("div", {
            className: "state-container",
            children: [
              o.jsx("div", { className: "spinner" }),
              o.jsx("p", {
                children: "Đang tải danh mục từ Oracle qua Redux Saga...",
              }),
            ],
          })
        : n.length === 0
        ? o.jsxs("div", {
            className: "state-container",
            style: {
              background: "#fff",
              borderRadius: 12,
              border: "1px solid var(--border)",
            },
            children: [
              o.jsx(av, {
                size: 40,
                color: "var(--text-muted)",
                style: { marginBottom: 12 },
              }),
              o.jsx("p", {
                style: { fontWeight: 600 },
                children: "Chưa có danh mục nào",
              }),
            ],
          })
        : o.jsx("div", {
            className: "table-container",
            children: o.jsxs("table", {
              className: "data-table",
              children: [
                o.jsx("thead", {
                  children: o.jsxs("tr", {
                    children: [
                      o.jsx("th", { style: { width: 80 }, children: "Mã DM" }),
                      o.jsx("th", { children: "Tên Danh Mục" }),
                      o.jsx("th", { children: "Mô tả" }),
                      o.jsx("th", { children: "Trạng thái" }),
                      s &&
                        o.jsx("th", {
                          style: { textAlign: "center", width: 100 },
                          children: "Thao tác",
                        }),
                    ],
                  }),
                }),
                o.jsx("tbody", {
                  children: n.map((k) =>
                    o.jsxs(
                      "tr",
                      {
                        children: [
                          o.jsxs("td", {
                            style: { fontWeight: 600 },
                            children: ["#", k.category_id],
                          }),
                          o.jsx("td", {
                            style: {
                              fontWeight: 600,
                              color: "var(--text-main)",
                            },
                            children: k.category_name,
                          }),
                          o.jsx("td", {
                            style: { color: "var(--text-muted)" },
                            children: k.description || "Chưa có mô tả",
                          }),
                          o.jsx("td", {
                            children: o.jsx("span", {
                              className: `badge ${Fo(k.status).badge}`,
                              children: Fo(k.status).label,
                            }),
                          }),
                          s &&
                            o.jsx("td", {
                              style: { textAlign: "center" },
                              children: o.jsxs("div", {
                                style: {
                                  display: "flex",
                                  gap: 6,
                                  justifyContent: "center",
                                },
                                children: [
                                  o.jsx("button", {
                                    onClick: () => x(k),
                                    className: "btn-icon",
                                    title: "Chỉnh sửa",
                                    children: o.jsx(is, { size: 15 }),
                                  }),
                                  o.jsx("button", {
                                    onClick: () => j(k.category_id),
                                    className: "btn-icon delete",
                                    title: "Xóa danh mục",
                                    children: o.jsx(In, { size: 15 }),
                                  }),
                                ],
                              }),
                            }),
                        ],
                      },
                      k.category_id
                    )
                  ),
                }),
              ],
            }),
          }),
      o.jsx(rn, {
        isOpen: i,
        onClose: () => a(!1),
        title: u ? "Chỉnh sửa Danh mục" : "Thêm Danh mục Mới",
        children: o.jsxs("form", {
          onSubmit: b,
          children: [
            o.jsxs("div", {
              className: "form-group",
              children: [
                o.jsx("label", {
                  className: "form-label",
                  children: "Tên danh mục *",
                }),
                o.jsx("input", {
                  type: "text",
                  className: "form-input",
                  placeholder: "VD: Cà phê phin, Trà trái cây...",
                  value: c.category_name,
                  onChange: (k) => f({ ...c, category_name: k.target.value }),
                  required: !0,
                }),
              ],
            }),
            o.jsxs("div", {
              className: "form-group",
              children: [
                o.jsx("label", {
                  className: "form-label",
                  children: "Trạng thái",
                }),
                o.jsxs("select", {
                  className: "form-select",
                  value: c.status,
                  onChange: (k) => f({ ...c, status: k.target.value }),
                  children: [
                    o.jsx("option", { value: "ACTIVE", children: "Hoạt động" }),
                    o.jsx("option", {
                      value: "INACTIVE",
                      children: "Tạm ngưng",
                    }),
                  ],
                }),
              ],
            }),
            o.jsxs("div", {
              className: "form-group",
              children: [
                o.jsx("label", { className: "form-label", children: "Mô tả" }),
                o.jsx("textarea", {
                  className: "form-textarea",
                  placeholder: "Mô tả chi tiết về nhóm đồ uống này...",
                  value: c.description,
                  onChange: (k) => f({ ...c, description: k.target.value }),
                }),
              ],
            }),
            o.jsxs("div", {
              style: {
                display: "flex",
                gap: 10,
                justifyContent: "flex-end",
                marginTop: 20,
              },
              children: [
                o.jsx("button", {
                  type: "button",
                  onClick: () => a(!1),
                  className: "btn btn-secondary",
                  disabled: m,
                  children: "Hủy",
                }),
                o.jsx("button", {
                  type: "submit",
                  className: "btn btn-primary",
                  disabled: m,
                  children: m ? "Đang lưu..." : u ? "Cập nhật" : "Thêm mới",
                }),
              ],
            }),
          ],
        }),
      }),
      o.jsx(Wt, {
        isOpen: !!v,
        onClose: () => j(null),
        onConfirm: w,
        title: "Xác nhận xóa danh mục",
        message:
          "Nếu danh mục này đang có sản phẩm liên kết, Oracle sẽ chặn xóa để bảo toàn ràng buộc khóa ngoại (Foreign Key).",
        loading: C,
      }),
    ],
  });
}
const xh = {
  customer_name: "",
  phone: "",
  email: "",
  address: "",
  status: "ACTIVE",
};
function i_() {
  const e = xe(),
    t = nn(),
    { user: n } = Q((_) => _.auth),
    { customers: r, loading: l } = Q((_) => _.customer),
    { showToast: s } = ze(),
    i = It(n == null ? void 0 : n.role, "MANAGE_CUSTOMERS"),
    a = It(n == null ? void 0 : n.role, "DELETE_CUSTOMER"),
    [u, d] = S.useState(""),
    [c, f] = S.useState(!1),
    [m, y] = S.useState(null),
    [v, j] = S.useState(xh),
    [C, p] = S.useState(!1),
    [h, g] = S.useState(null),
    [x, b] = S.useState(!1),
    w = () => {
      const _ = {};
      u.trim() && (_.search = u.trim()),
        e(Xc({ params: _, onError: (P) => s(P, "error") }));
    };
  S.useEffect(() => {
    w();
  }, [e]);
  const k = (_) => {
      _.preventDefault(), w();
    },
    T = () => {
      y(null), j(xh), f(!0);
    },
    N = (_) => {
      y(_),
        j({
          customer_name: _.customer_name,
          phone: _.phone || "",
          email: _.email || "",
          address: _.address || "",
          status: _.status || "ACTIVE",
        }),
        f(!0);
    },
    O = (_) => {
      if ((_.preventDefault(), !v.customer_name.trim())) {
        s("Tên khách hàng không được để trống.", "error");
        return;
      }
      if (v.phone && v.phone.trim()) {
        const P = v.phone.replace(/[\s.-]/g, "");
        if (!/^(\+84|0)[0-9]{8,10}$/.test(P)) {
          s("Số điện thoại không hợp lệ (VD: 0901234567).", "error");
          return;
        }
      }
      if (
        v.email &&
        v.email.trim() &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())
      ) {
        s("Định dạng email không hợp lệ.", "error");
        return;
      }
      p(!0),
        e(
          m
            ? Yg({
                id: m.customer_id,
                data: v,
                onSuccess: () => {
                  p(!1), f(!1), s("Cập nhật khách hàng thành công!");
                },
                onError: (P) => {
                  p(!1), s(P, "error");
                },
              })
            : Xg({
                data: v,
                onSuccess: () => {
                  p(!1), f(!1), s("Thêm khách hàng mới thành công!");
                },
                onError: (P) => {
                  p(!1), s(P, "error");
                },
              })
        );
    },
    q = () => {
      h &&
        (b(!0),
        e(
          Jg({
            id: h,
            onSuccess: () => {
              b(!1), g(null), s("Đã xóa khách hàng.");
            },
            onError: (_) => {
              b(!1), s(_, "error");
            },
          })
        ));
    };
  return o.jsxs("div", {
    children: [
      o.jsxs("div", {
        className: "page-header",
        children: [
          o.jsxs("div", {
            children: [
              o.jsx("h1", {
                className: "page-title",
                children: "Quản lý Khách hàng",
              }),
              o.jsx("p", {
                className: "page-subtitle",
                children:
                  "Thông tin khách hàng, liên hệ và tra cứu lịch sử đơn đã đặt",
              }),
            ],
          }),
          i &&
            o.jsxs("button", {
              onClick: T,
              className: "btn btn-primary",
              children: [
                o.jsx(Yt, { size: 18 }),
                o.jsx("span", { children: "Thêm khách hàng" }),
              ],
            }),
        ],
      }),
      o.jsxs("div", {
        className: "filter-bar",
        children: [
          o.jsxs("form", {
            onSubmit: k,
            className: "search-box",
            children: [
              o.jsx(Ri, { size: 16, className: "search-icon" }),
              o.jsx("input", {
                type: "text",
                placeholder: "Tìm theo tên, số điện thoại hoặc email...",
                value: u,
                onChange: (_) => d(_.target.value),
              }),
            ],
          }),
          o.jsx("button", {
            type: "submit",
            onClick: k,
            className: "btn btn-secondary btn-sm",
            children: "Tìm kiếm",
          }),
        ],
      }),
      l && r.length === 0
        ? o.jsxs("div", {
            className: "state-container",
            children: [
              o.jsx("div", { className: "spinner" }),
              o.jsx("p", {
                children: "Đang tải danh sách khách hàng qua Redux Saga...",
              }),
            ],
          })
        : r.length === 0
        ? o.jsxs("div", {
            className: "state-container",
            style: {
              background: "#fff",
              borderRadius: 12,
              border: "1px solid var(--border)",
            },
            children: [
              o.jsx(Ti, {
                size: 40,
                color: "var(--text-muted)",
                style: { marginBottom: 12 },
              }),
              o.jsx("p", {
                style: { fontWeight: 600 },
                children: "Không tìm thấy khách hàng nào",
              }),
            ],
          })
        : o.jsx("div", {
            className: "table-container",
            children: o.jsxs("table", {
              className: "data-table",
              children: [
                o.jsx("thead", {
                  children: o.jsxs("tr", {
                    children: [
                      o.jsx("th", { style: { width: 70 }, children: "Mã KH" }),
                      o.jsx("th", { children: "Tên Khách Hàng" }),
                      o.jsx("th", { children: "Số Điện Thoại" }),
                      o.jsx("th", { children: "Email" }),
                      o.jsx("th", { children: "Địa Chỉ" }),
                      o.jsx("th", { children: "Trạng Thái" }),
                      o.jsx("th", {
                        style: { textAlign: "center", width: 130 },
                        children: "Thao tác",
                      }),
                    ],
                  }),
                }),
                o.jsx("tbody", {
                  children: r.map((_) =>
                    o.jsxs(
                      "tr",
                      {
                        children: [
                          o.jsxs("td", {
                            style: { fontWeight: 600 },
                            children: ["#", _.customer_id],
                          }),
                          o.jsx("td", {
                            style: { fontWeight: 600 },
                            children: _.customer_name,
                          }),
                          o.jsx("td", {
                            children: _.phone
                              ? o.jsxs("span", {
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 6,
                                  },
                                  children: [
                                    o.jsx(kk, {
                                      size: 14,
                                      color: "var(--text-muted)",
                                    }),
                                    _.phone,
                                  ],
                                })
                              : "-",
                          }),
                          o.jsx("td", {
                            children: _.email
                              ? o.jsxs("span", {
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 6,
                                  },
                                  children: [
                                    o.jsx(Ck, {
                                      size: 14,
                                      color: "var(--text-muted)",
                                    }),
                                    _.email,
                                  ],
                                })
                              : "-",
                          }),
                          o.jsx("td", {
                            children: _.address
                              ? o.jsxs("span", {
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 6,
                                    color: "var(--text-muted)",
                                  },
                                  children: [
                                    o.jsx(cv, { size: 14 }),
                                    _.address,
                                  ],
                                })
                              : "-",
                          }),
                          o.jsx("td", {
                            children: o.jsx("span", {
                              className: `badge ${Fo(_.status).badge}`,
                              children: Fo(_.status).label,
                            }),
                          }),
                          o.jsx("td", {
                            style: { textAlign: "center" },
                            children: o.jsxs("div", {
                              style: {
                                display: "flex",
                                gap: 6,
                                justifyContent: "center",
                              },
                              children: [
                                o.jsx("button", {
                                  onClick: () =>
                                    t(`/orders?customer_id=${_.customer_id}`),
                                  className: "btn-icon",
                                  title: "Xem lịch sử đơn hàng của khách này",
                                  style: { color: "var(--primary)" },
                                  children: o.jsx(as, { size: 15 }),
                                }),
                                i &&
                                  o.jsx("button", {
                                    onClick: () => N(_),
                                    className: "btn-icon",
                                    title: "Chỉnh sửa",
                                    children: o.jsx(is, { size: 15 }),
                                  }),
                                a &&
                                  o.jsx("button", {
                                    onClick: () => g(_.customer_id),
                                    className: "btn-icon delete",
                                    title: "Xóa khách hàng",
                                    children: o.jsx(In, { size: 15 }),
                                  }),
                              ],
                            }),
                          }),
                        ],
                      },
                      _.customer_id
                    )
                  ),
                }),
              ],
            }),
          }),
      o.jsx(rn, {
        isOpen: c,
        onClose: () => f(!1),
        title: m ? "Chỉnh sửa Khách Hàng" : "Thêm Khách Hàng Mới",
        children: o.jsxs("form", {
          onSubmit: O,
          children: [
            o.jsxs("div", {
              className: "form-group",
              children: [
                o.jsx("label", {
                  className: "form-label",
                  children: "Tên khách hàng *",
                }),
                o.jsx("input", {
                  type: "text",
                  className: "form-input",
                  placeholder: "VD: Nguyễn Văn A...",
                  value: v.customer_name,
                  onChange: (_) => j({ ...v, customer_name: _.target.value }),
                  required: !0,
                }),
              ],
            }),
            o.jsxs("div", {
              style: {
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
              },
              children: [
                o.jsxs("div", {
                  className: "form-group",
                  children: [
                    o.jsx("label", {
                      className: "form-label",
                      children: "Số điện thoại",
                    }),
                    o.jsx("input", {
                      type: "text",
                      className: "form-input",
                      placeholder: "VD: 0901234567",
                      value: v.phone,
                      onChange: (_) => j({ ...v, phone: _.target.value }),
                    }),
                  ],
                }),
                o.jsxs("div", {
                  className: "form-group",
                  children: [
                    o.jsx("label", {
                      className: "form-label",
                      children: "Email",
                    }),
                    o.jsx("input", {
                      type: "email",
                      className: "form-input",
                      placeholder: "VD: khachhang@gmail.com",
                      value: v.email,
                      onChange: (_) => j({ ...v, email: _.target.value }),
                    }),
                  ],
                }),
              ],
            }),
            o.jsxs("div", {
              className: "form-group",
              children: [
                o.jsx("label", {
                  className: "form-label",
                  children: "Địa chỉ",
                }),
                o.jsx("input", {
                  type: "text",
                  className: "form-input",
                  placeholder: "VD: 123 Lê Lợi, Quận 1...",
                  value: v.address,
                  onChange: (_) => j({ ...v, address: _.target.value }),
                }),
              ],
            }),
            o.jsxs("div", {
              className: "form-group",
              children: [
                o.jsx("label", {
                  className: "form-label",
                  children: "Trạng thái",
                }),
                o.jsxs("select", {
                  className: "form-select",
                  value: v.status,
                  onChange: (_) => j({ ...v, status: _.target.value }),
                  children: [
                    o.jsx("option", { value: "ACTIVE", children: "Hoạt động" }),
                    o.jsx("option", {
                      value: "INACTIVE",
                      children: "Tạm ngưng",
                    }),
                  ],
                }),
              ],
            }),
            o.jsxs("div", {
              style: {
                display: "flex",
                gap: 10,
                justifyContent: "flex-end",
                marginTop: 20,
              },
              children: [
                o.jsx("button", {
                  type: "button",
                  onClick: () => f(!1),
                  className: "btn btn-secondary",
                  disabled: C,
                  children: "Hủy",
                }),
                o.jsx("button", {
                  type: "submit",
                  className: "btn btn-primary",
                  disabled: C,
                  children: C ? "Đang lưu..." : m ? "Cập nhật" : "Thêm mới",
                }),
              ],
            }),
          ],
        }),
      }),
      o.jsx(Wt, {
        isOpen: !!h,
        onClose: () => g(null),
        onConfirm: q,
        title: "Xác nhận xóa khách hàng",
        message:
          "Khách hàng đã có đơn đặt trong quá khứ sẽ được bảo vệ bởi ràng buộc Oracle.",
        loading: x,
      }),
    ],
  });
}
const Sh = {
  employee_name: "",
  phone: "",
  email: "",
  position: "Nhân viên phục vụ",
  salary: "",
  status: "ACTIVE",
};
function a_() {
  const e = xe(),
    { employees: t, loading: n } = Q((N) => N.employee),
    { showToast: r } = ze(),
    [l, s] = S.useState(""),
    [i, a] = S.useState(!1),
    [u, d] = S.useState(null),
    [c, f] = S.useState(Sh),
    [m, y] = S.useState(!1),
    [v, j] = S.useState(null),
    [C, p] = S.useState(!1),
    h = () => {
      const N = {};
      l.trim() && (N.search = l.trim()),
        e(Yc({ params: N, onError: (O) => r(O, "error") }));
    };
  S.useEffect(() => {
    h();
  }, [e]);
  const g = (N) => {
      N.preventDefault(), h();
    },
    x = () => {
      d(null), f(Sh), a(!0);
    },
    b = (N) => {
      d(N);
      const O = Bo(N.position);
      f({
        employee_name: N.employee_name,
        phone: N.phone || "",
        email: N.email || "",
        position: O === "Phục vụ" ? "Nhân viên phục vụ" : O,
        salary: N.salary || 0,
        status: N.status || "ACTIVE",
      }),
        a(!0);
    },
    w = (N) => {
      if ((N.preventDefault(), !c.employee_name.trim())) {
        r("Tên nhân viên không được để trống.", "error");
        return;
      }
      if (c.salary !== "" && Number(c.salary) < 0) {
        r("Lương nhân viên không được nhỏ hơn 0.", "error");
        return;
      }
      if (c.phone && c.phone.trim()) {
        const O = c.phone.replace(/[\s.-]/g, "");
        if (!/^(\+84|0)[0-9]{8,10}$/.test(O)) {
          r("Số điện thoại không hợp lệ (VD: 0987654321).", "error");
          return;
        }
      }
      if (
        c.email &&
        c.email.trim() &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email.trim())
      ) {
        r("Định dạng email không hợp lệ.", "error");
        return;
      }
      y(!0),
        e(
          u
            ? ty({
                id: u.employee_id,
                data: c,
                onSuccess: () => {
                  y(!1), a(!1), r("Cập nhật nhân viên thành công!");
                },
                onError: (O) => {
                  y(!1), r(O, "error");
                },
              })
            : ey({
                data: c,
                onSuccess: () => {
                  y(!1), a(!1), r("Thêm nhân viên mới thành công!");
                },
                onError: (O) => {
                  y(!1), r(O, "error");
                },
              })
        );
    },
    k = () => {
      v &&
        (p(!0),
        e(
          ny({
            id: v,
            onSuccess: () => {
              p(!1), j(null), r("Đã xóa nhân viên.");
            },
            onError: (N) => {
              p(!1), r(N, "error");
            },
          })
        ));
    },
    T = (N) =>
      new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(N || 0);
  return o.jsxs("div", {
    children: [
      o.jsxs("div", {
        className: "page-header",
        children: [
          o.jsxs("div", {
            children: [
              o.jsx("h1", {
                className: "page-title",
                children: "Quản lý Nhân sự Quán",
              }),
              o.jsx("p", {
                className: "page-subtitle",
                children:
                  "Danh sách nhân viên quản lý",
              }),
            ],
          }),
          o.jsxs("button", {
            onClick: x,
            className: "btn btn-primary",
            children: [
              o.jsx(Yt, { size: 18 }),
              o.jsx("span", { children: "Thêm nhân viên" }),
            ],
          }),
        ],
      }),
      o.jsxs("div", {
        className: "filter-bar",
        children: [
          o.jsxs("form", {
            onSubmit: g,
            className: "search-box",
            children: [
              o.jsx(Ri, { size: 16, className: "search-icon" }),
              o.jsx("input", {
                type: "text",
                placeholder: "Tìm theo tên, điện thoại, chức vụ...",
                value: l,
                onChange: (N) => s(N.target.value),
              }),
            ],
          }),
          o.jsx("button", {
            type: "submit",
            onClick: g,
            className: "btn btn-secondary btn-sm",
            children: "Tìm kiếm",
          }),
        ],
      }),
      n && t.length === 0
        ? o.jsxs("div", {
            className: "state-container",
            children: [
              o.jsx("div", { className: "spinner" }),
              o.jsx("p", {
                children: "Đang tải danh sách nhân viên qua Redux Saga...",
              }),
            ],
          })
        : t.length === 0
        ? o.jsxs("div", {
            className: "state-container",
            style: {
              background: "#fff",
              borderRadius: 12,
              border: "1px solid var(--border)",
            },
            children: [
              o.jsx(ud, {
                size: 40,
                color: "var(--text-muted)",
                style: { marginBottom: 12 },
              }),
              o.jsx("p", {
                style: { fontWeight: 600 },
                children: "Không tìm thấy nhân viên nào",
              }),
            ],
          })
        : o.jsx("div", {
            className: "table-container",
            children: o.jsxs("table", {
              className: "data-table",
              children: [
                o.jsx("thead", {
                  children: o.jsxs("tr", {
                    children: [
                      o.jsx("th", { style: { width: 70 }, children: "Mã NV" }),
                      o.jsx("th", { children: "Tên Nhân Viên" }),
                      o.jsx("th", { children: "Vị trí / Chức vụ" }),
                      o.jsx("th", { children: "Mức Lương" }),
                      o.jsx("th", { children: "Số Điện Thoại" }),
                      o.jsx("th", { children: "Email" }),
                      o.jsx("th", { children: "Trạng Thái" }),
                      o.jsx("th", {
                        style: { textAlign: "center", width: 100 },
                        children: "Thao tác",
                      }),
                    ],
                  }),
                }),
                o.jsx("tbody", {
                  children: t.map((N) =>
                    o.jsxs(
                      "tr",
                      {
                        children: [
                          o.jsxs("td", {
                            style: { fontWeight: 600 },
                            children: ["#", N.employee_id],
                          }),
                          o.jsx("td", {
                            style: { fontWeight: 600 },
                            children: N.employee_name,
                          }),
                          o.jsx("td", {
                            children: o.jsxs("span", {
                              className: "badge badge-info",
                              style: {
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 4,
                              },
                              children: [
                                o.jsx(pk, { size: 12 }),
                                Bo(N.position),
                              ],
                            }),
                          }),
                          o.jsx("td", {
                            style: { fontWeight: 600, color: "var(--primary)" },
                            children: T(N.salary),
                          }),
                          o.jsx("td", { children: N.phone || "-" }),
                          o.jsx("td", { children: N.email || "-" }),
                          o.jsx("td", {
                            children: o.jsx("span", {
                              className: `badge ${gh(N.status).badge}`,
                              children: gh(N.status).label,
                            }),
                          }),
                          o.jsx("td", {
                            style: { textAlign: "center" },
                            children: o.jsxs("div", {
                              style: {
                                display: "flex",
                                gap: 6,
                                justifyContent: "center",
                              },
                              children: [
                                o.jsx("button", {
                                  onClick: () => b(N),
                                  className: "btn-icon",
                                  title: "Chỉnh sửa",
                                  children: o.jsx(is, { size: 15 }),
                                }),
                                o.jsx("button", {
                                  onClick: () => j(N.employee_id),
                                  className: "btn-icon delete",
                                  title: "Xóa nhân viên",
                                  children: o.jsx(In, { size: 15 }),
                                }),
                              ],
                            }),
                          }),
                        ],
                      },
                      N.employee_id
                    )
                  ),
                }),
              ],
            }),
          }),
      o.jsx(rn, {
        isOpen: i,
        onClose: () => a(!1),
        title: u ? "Chỉnh sửa Nhân Viên" : "Thêm Nhân Viên Mới",
        children: o.jsxs("form", {
          onSubmit: w,
          children: [
            o.jsxs("div", {
              className: "form-group",
              children: [
                o.jsx("label", {
                  className: "form-label",
                  children: "Tên nhân viên *",
                }),
                o.jsx("input", {
                  type: "text",
                  className: "form-input",
                  placeholder: "VD: Lê Hoàng Long...",
                  value: c.employee_name,
                  onChange: (N) => f({ ...c, employee_name: N.target.value }),
                  required: !0,
                }),
              ],
            }),
            o.jsxs("div", {
              style: {
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
              },
              children: [
                o.jsxs("div", {
                  className: "form-group",
                  children: [
                    o.jsx("label", {
                      className: "form-label",
                      children: "Vị trí / Chức vụ",
                    }),
                    o.jsxs("select", {
                      className: "form-select",
                      value: c.position,
                      onChange: (N) => f({ ...c, position: N.target.value }),
                      children: [
                        o.jsx("option", {
                          value: "Quản lý",
                          children: "Quản lý",
                        }),
                        o.jsx("option", {
                          value: "Thu ngân",
                          children: "Thu ngân",
                        }),
                        o.jsx("option", {
                          value: "Pha chế",
                          children: "Pha chế",
                        }),
                        o.jsx("option", {
                          value: "Nhân viên phục vụ",
                          children: "Nhân viên phục vụ",
                        }),
                        o.jsx("option", {
                          value: "Bảo vệ",
                          children: "Bảo vệ",
                        }),
                      ],
                    }),
                  ],
                }),
                o.jsxs("div", {
                  className: "form-group",
                  children: [
                    o.jsx("label", {
                      className: "form-label",
                      children: "Mức lương cơ bản (VNĐ)",
                    }),
                    o.jsx("input", {
                      type: "number",
                      min: "0",
                      step: "500000",
                      className: "form-input",
                      placeholder: "VD: 8000000",
                      value: c.salary,
                      onChange: (N) => f({ ...c, salary: N.target.value }),
                    }),
                  ],
                }),
              ],
            }),
            o.jsxs("div", {
              style: {
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
              },
              children: [
                o.jsxs("div", {
                  className: "form-group",
                  children: [
                    o.jsx("label", {
                      className: "form-label",
                      children: "Số điện thoại",
                    }),
                    o.jsx("input", {
                      type: "text",
                      className: "form-input",
                      placeholder: "VD: 0987654321",
                      value: c.phone,
                      onChange: (N) => f({ ...c, phone: N.target.value }),
                    }),
                  ],
                }),
                o.jsxs("div", {
                  className: "form-group",
                  children: [
                    o.jsx("label", {
                      className: "form-label",
                      children: "Email",
                    }),
                    o.jsx("input", {
                      type: "email",
                      className: "form-input",
                      placeholder: "VD: long.le@cafe.com",
                      value: c.email,
                      onChange: (N) => f({ ...c, email: N.target.value }),
                    }),
                  ],
                }),
              ],
            }),
            o.jsxs("div", {
              className: "form-group",
              children: [
                o.jsx("label", {
                  className: "form-label",
                  children: "Trạng thái làm việc",
                }),
                o.jsxs("select", {
                  className: "form-select",
                  value: c.status,
                  onChange: (N) => f({ ...c, status: N.target.value }),
                  children: [
                    o.jsx("option", {
                      value: "ACTIVE",
                      children: "Đang làm việc",
                    }),
                    o.jsx("option", {
                      value: "INACTIVE",
                      children: "Đã nghỉ việc",
                    }),
                  ],
                }),
              ],
            }),
            o.jsxs("div", {
              style: {
                display: "flex",
                gap: 10,
                justifyContent: "flex-end",
                marginTop: 20,
              },
              children: [
                o.jsx("button", {
                  type: "button",
                  onClick: () => a(!1),
                  className: "btn btn-secondary",
                  disabled: m,
                  children: "Hủy",
                }),
                o.jsx("button", {
                  type: "submit",
                  className: "btn btn-primary",
                  disabled: m,
                  children: m ? "Đang lưu..." : u ? "Cập nhật" : "Thêm mới",
                }),
              ],
            }),
          ],
        }),
      }),
      o.jsx(Wt, {
        isOpen: !!v,
        onClose: () => j(null),
        onConfirm: k,
        title: "Xác nhận xóa nhân viên",
        message:
          "Nhân viên đã từng tạo đơn hàng trong quá khứ sẽ được bảo vệ toàn vẹn bởi Oracle Database.",
        loading: C,
      }),
    ],
  });
}
const Eh = {
  table_name: "",
  capacity: 4,
  location: "Tầng trệt",
  status: "AVAILABLE",
};
function u_() {
  const e = xe(),
    t = nn(),
    { user: n } = Q((P) => P.auth),
    { tables: r, loading: l } = Q((P) => P.table),
    { showToast: s } = ze(),
    i = It(n == null ? void 0 : n.role, "CREATE_DELETE_TABLE"),
    a = It(n == null ? void 0 : n.role, "UPDATE_TABLE_STATUS"),
    [u, d] = S.useState(""),
    [c, f] = S.useState(!1),
    [m, y] = S.useState(null),
    [v, j] = S.useState(Eh),
    [C, p] = S.useState(!1),
    [h, g] = S.useState(null),
    [x, b] = S.useState(!1),
    w = () => {
      const P = {};
      u && (P.status = u), e(An({ params: P, onError: (X) => s(X, "error") }));
    };
  S.useEffect(() => {
    w();
  }, [e, u]);
  const k = () => {
      y(null), j(Eh), f(!0);
    },
    T = (P) => {
      y(P),
        j({
          table_name: P.table_name,
          capacity: P.capacity,
          location: P.location || "",
          status: P.status || "AVAILABLE",
        }),
        f(!0);
    },
    N = (P, X) => {
      e(
        Ru({
          id: P.table_id,
          data: { ...P, status: X },
          onSuccess: () => {
            s(`${P.table_name} đã chuyển sang trạng thái Bàn trống.`);
          },
          onError: (te) => s(te, "error"),
        })
      );
    },
    O = (P) => {
      if ((P.preventDefault(), !v.table_name.trim())) {
        s("Tên bàn không được để trống.", "error");
        return;
      }
      if (!v.capacity || Number(v.capacity) <= 0) {
        s("Sức chứa của bàn phải lớn hơn 0.", "error");
        return;
      }
      p(!0),
        e(
          m
            ? Ru({
                id: m.table_id,
                data: v,
                onSuccess: () => {
                  p(!1), f(!1), s("Cập nhật bàn thành công!");
                },
                onError: (X) => {
                  p(!1), s(X, "error");
                },
              })
            : ly({
                data: v,
                onSuccess: () => {
                  p(!1), f(!1), s("Thêm bàn mới thành công!");
                },
                onError: (X) => {
                  p(!1), s(X, "error");
                },
              })
        );
    },
    q = () => {
      h &&
        (b(!0),
        e(
          sy({
            id: h,
            onSuccess: () => {
              b(!1), g(null), s("Đã xóa bàn.");
            },
            onError: (P) => {
              b(!1), s(P, "error");
            },
          })
        ));
    },
    _ = (P) => {
      switch (P) {
        case "AVAILABLE":
          return o.jsxs("span", {
            className: "badge badge-success",
            style: { display: "inline-flex", alignItems: "center", gap: 4 },
            children: [o.jsx(yk, { size: 12 }), " Bàn trống"],
          });
        case "OCCUPIED":
          return o.jsxs("span", {
            className: "badge badge-warning",
            style: { display: "inline-flex", alignItems: "center", gap: 4 },
            children: [o.jsx(_i, { size: 12 }), " Đang có khách"],
          });
        case "MAINTENANCE":
          return o.jsxs("span", {
            className: "badge badge-danger",
            style: { display: "inline-flex", alignItems: "center", gap: 4 },
            children: [o.jsx(Dk, { size: 12 }), " Đang bảo trì"],
          });
        default:
          return o.jsx("span", { className: "badge badge-info", children: P });
      }
    };
  return o.jsxs("div", {
    children: [
      o.jsxs("div", {
        className: "page-header",
        children: [
          o.jsxs("div", {
            children: [
              o.jsx("h1", {
                className: "page-title",
                children: "Sơ đồ & Danh sách Bàn Café",
              }),
              o.jsx("p", {
                className: "page-subtitle",
                children:
                  "Theo dõi trạng thái bàn trống, xem đơn tại bàn và giải phóng bàn",
              }),
            ],
          }),
          i &&
            o.jsxs("button", {
              onClick: k,
              className: "btn btn-primary",
              children: [
                o.jsx(Yt, { size: 18 }),
                o.jsx("span", { children: "Thêm bàn mới" }),
              ],
            }),
        ],
      }),
      o.jsxs("div", {
        style: { display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" },
        children: [
          o.jsxs("button", {
            onClick: () => d(""),
            className: `btn ${
              u === "" ? "btn-primary" : "btn-secondary"
            } btn-sm`,
            children: ["Tất cả (", r.length, ")"],
          }),
          o.jsx("button", {
            onClick: () => d("AVAILABLE"),
            className: `btn ${
              u === "AVAILABLE" ? "btn-primary" : "btn-secondary"
            } btn-sm`,
            children: "Bàn trống",
          }),
          o.jsx("button", {
            onClick: () => d("OCCUPIED"),
            className: `btn ${
              u === "OCCUPIED" ? "btn-primary" : "btn-secondary"
            } btn-sm`,
            children: "Đang phục vụ",
          }),
          o.jsx("button", {
            onClick: () => d("MAINTENANCE"),
            className: `btn ${
              u === "MAINTENANCE" ? "btn-primary" : "btn-secondary"
            } btn-sm`,
            children: "Đang bảo trì",
          }),
        ],
      }),
      l && r.length === 0
        ? o.jsxs("div", {
            className: "state-container",
            children: [
              o.jsx("div", { className: "spinner" }),
              o.jsx("p", { children: "Đang tải sơ đồ bàn qua Redux Saga..." }),
            ],
          })
        : r.length === 0
        ? o.jsxs("div", {
            className: "state-container",
            style: {
              background: "#fff",
              borderRadius: 12,
              border: "1px solid var(--border)",
            },
            children: [
              o.jsx(Pi, {
                size: 40,
                color: "var(--text-muted)",
                style: { marginBottom: 12 },
              }),
              o.jsx("p", {
                style: { fontWeight: 600 },
                children: "Không tìm thấy bàn nào",
              }),
            ],
          })
        : o.jsx("div", {
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(275px, 1fr))",
              gap: 16,
            },
            children: r.map((P) =>
              o.jsxs(
                "div",
                {
                  style: {
                    backgroundColor: "var(--bg-card)",
                    borderRadius: "var(--radius-md)",
                    border: `2px solid ${
                      P.status === "AVAILABLE"
                        ? "#86efac"
                        : P.status === "OCCUPIED"
                        ? "#fde047"
                        : "#fca5a5"
                    }`,
                    padding: "18px 20px",
                    boxShadow: "var(--shadow-sm)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 14,
                  },
                  children: [
                    o.jsxs("div", {
                      children: [
                        o.jsxs("div", {
                          style: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            marginBottom: 10,
                          },
                          children: [
                            o.jsxs("div", {
                              children: [
                                o.jsx("h3", {
                                  style: {
                                    fontSize: "1.15rem",
                                    fontWeight: 700,
                                    color: "var(--text-main)",
                                  },
                                  children: P.table_name,
                                }),
                                o.jsxs("span", {
                                  style: {
                                    fontSize: "0.75rem",
                                    color: "var(--text-muted)",
                                  },
                                  children: ["Mã: #", P.table_id],
                                }),
                              ],
                            }),
                            _(P.status),
                          ],
                        }),
                        o.jsxs("div", {
                          style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 6,
                            fontSize: "0.85rem",
                            color: "var(--text-muted)",
                          },
                          children: [
                            o.jsxs("div", {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 6,
                              },
                              children: [
                                o.jsx(Ti, {
                                  size: 15,
                                  color: "var(--primary)",
                                }),
                                o.jsxs("span", {
                                  children: [
                                    "Sức chứa: ",
                                    o.jsxs("b", {
                                      children: [P.capacity, " chỗ"],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            o.jsxs("div", {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 6,
                              },
                              children: [
                                o.jsx(cv, {
                                  size: 15,
                                  color: "var(--primary)",
                                }),
                                o.jsxs("span", {
                                  children: [
                                    "Vị trí: ",
                                    o.jsx("b", {
                                      children: P.location || "Chưa định vị",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    o.jsxs("div", {
                      style: {
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 6,
                        borderTop: "1px solid var(--border)",
                        paddingTop: 12,
                      },
                      children: [
                        o.jsx("div", {
                          style: { display: "flex", gap: 6 },
                          children:
                            P.status === "OCCUPIED" &&
                            o.jsxs(o.Fragment, {
                              children: [
                                o.jsxs("button", {
                                  onClick: () =>
                                    t(`/orders?table_id=${P.table_id}`),
                                  className: "btn btn-secondary btn-sm",
                                  style: { color: "var(--primary)" },
                                  title: "Xem đơn hàng của bàn này",
                                  children: [
                                    o.jsx(as, { size: 13 }),
                                    " Đơn bàn",
                                  ],
                                }),
                                a &&
                                  o.jsxs("button", {
                                    onClick: () => N(P, "AVAILABLE"),
                                    className: "btn btn-secondary btn-sm",
                                    style: { color: "#16a34a" },
                                    title: "Giải phóng bàn thành Bàn trống",
                                    children: [
                                      o.jsx(Rk, { size: 13 }),
                                      " Trả bàn",
                                    ],
                                  }),
                              ],
                            }),
                        }),
                        o.jsx("div", {
                          style: { display: "flex", gap: 6 },
                          children:
                            i &&
                            o.jsxs(o.Fragment, {
                              children: [
                                o.jsxs("button", {
                                  onClick: () => T(P),
                                  className: "btn btn-secondary btn-sm",
                                  children: [o.jsx(is, { size: 13 }), " Sửa"],
                                }),
                                o.jsxs("button", {
                                  onClick: () => g(P.table_id),
                                  className: "btn btn-secondary btn-sm",
                                  style: { color: "var(--danger)" },
                                  children: [o.jsx(In, { size: 13 }), " Xóa"],
                                }),
                              ],
                            }),
                        }),
                      ],
                    }),
                  ],
                },
                P.table_id
              )
            ),
          }),
      o.jsx(rn, {
        isOpen: c,
        onClose: () => f(!1),
        title: m ? "Chỉnh sửa Bàn Café" : "Thêm Bàn Mới",
        children: o.jsxs("form", {
          onSubmit: O,
          children: [
            o.jsxs("div", {
              className: "form-group",
              children: [
                o.jsx("label", {
                  className: "form-label",
                  children: "Tên bàn *",
                }),
                o.jsx("input", {
                  type: "text",
                  className: "form-input",
                  placeholder: "VD: Bàn 01, Bàn VIP 2...",
                  value: v.table_name,
                  onChange: (P) => j({ ...v, table_name: P.target.value }),
                  required: !0,
                }),
              ],
            }),
            o.jsxs("div", {
              style: {
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
              },
              children: [
                o.jsxs("div", {
                  className: "form-group",
                  children: [
                    o.jsx("label", {
                      className: "form-label",
                      children: "Sức chứa (số ghế) *",
                    }),
                    o.jsx("input", {
                      type: "number",
                      min: "1",
                      className: "form-input",
                      placeholder: "VD: 4",
                      value: v.capacity,
                      onChange: (P) => j({ ...v, capacity: P.target.value }),
                      required: !0,
                    }),
                  ],
                }),
                o.jsxs("div", {
                  className: "form-group",
                  children: [
                    o.jsx("label", {
                      className: "form-label",
                      children: "Trạng thái bàn",
                    }),
                    o.jsxs("select", {
                      className: "form-select",
                      value: v.status,
                      onChange: (P) => j({ ...v, status: P.target.value }),
                      children: [
                        o.jsx("option", {
                          value: "AVAILABLE",
                          children: "Bàn trống",
                        }),
                        o.jsx("option", {
                          value: "OCCUPIED",
                          children: "Đang có khách",
                        }),
                        o.jsx("option", {
                          value: "MAINTENANCE",
                          children: "Đang bảo trì",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            o.jsxs("div", {
              className: "form-group",
              children: [
                o.jsx("label", {
                  className: "form-label",
                  children: "Vị trí trong quán",
                }),
                o.jsx("input", {
                  type: "text",
                  className: "form-input",
                  placeholder: "VD: Tầng trệt - Cửa sổ, Sân vườn ngoài trời...",
                  value: v.location,
                  onChange: (P) => j({ ...v, location: P.target.value }),
                }),
              ],
            }),
            o.jsxs("div", {
              style: {
                display: "flex",
                gap: 10,
                justifyContent: "flex-end",
                marginTop: 20,
              },
              children: [
                o.jsx("button", {
                  type: "button",
                  onClick: () => f(!1),
                  className: "btn btn-secondary",
                  disabled: C,
                  children: "Hủy",
                }),
                o.jsx("button", {
                  type: "submit",
                  className: "btn btn-primary",
                  disabled: C,
                  children: C ? "Đang lưu..." : m ? "Cập nhật" : "Thêm mới",
                }),
              ],
            }),
          ],
        }),
      }),
      o.jsx(Wt, {
        isOpen: !!h,
        onClose: () => g(null),
        onConfirm: q,
        title: "Xác nhận xóa bàn",
        message:
          "Bàn đã có đơn hàng trong quá khứ sẽ được bảo vệ bởi Oracle Foreign Key.",
        loading: x,
      }),
    ],
  });
}
function c_({ isOpen: e, onClose: t, onOrderCreated: n }) {
  const r = xe(),
    { user: l } = Q((R) => R.auth),
    { customers: s } = Q((R) => R.customer),
    { employees: i } = Q((R) => R.employee),
    { tables: a } = Q((R) => R.table),
    { products: u } = Q((R) => R.product),
    d = (l == null ? void 0 : l.role) === F.MANAGER,
    [c, f] = S.useState(""),
    [m, y] = S.useState(""),
    [v, j] = S.useState(""),
    [C, p] = S.useState("CASH"),
    [h, g] = S.useState("PENDING"),
    [x, b] = S.useState("PAID"),
    [w, k] = S.useState([]),
    [T, N] = S.useState(!1),
    { showToast: O } = ze();
  S.useEffect(() => {
    e &&
      (r(Xc({ params: { status: "ACTIVE" } })),
      d && r(Yc({ params: { status: "ACTIVE" } })),
      r(An()),
      r(pi({ params: { status: "ACTIVE" } })));
  }, [r, e, d]),
    S.useEffect(() => {
      if (e) {
        if (
          (!d && (l == null ? void 0 : l.user_type) === "EMPLOYEE"
            ? y(l.id)
            : d && i.length > 0 && !m && y(i[0].employee_id),
          a.length > 0 && !v)
        ) {
          const R =
            a.find(($) => $.status === "AVAILABLE") ||
            a.find(($) => $.status !== "MAINTENANCE");
          R && j(R.table_id);
        }
        if (u.length > 0 && w.length === 0) {
          const R = u.filter(($) => $.status === "ACTIVE");
          if (R.length > 0) {
            const $ = R[0];
            k([
              {
                product_id: $.product_id,
                quantity: 1,
                price: Number($.price),
                subtotal: Number($.price),
              },
            ]);
          }
        }
      }
    }, [e, d, l, i, a, u]);
  const q = u.filter((R) => R.status === "ACTIVE"),
    _ = a.filter((R) => R.status !== "MAINTENANCE"),
    P = (R, $) => {
      const B = q.find((Fe) => Fe.product_id === Number($));
      if (!B) return;
      const ae = [...w],
        U = Number(B.price),
        Ce = ae[R].quantity || 1;
      (ae[R] = {
        product_id: Number($),
        quantity: Ce,
        price: U,
        subtotal: U * Ce,
      }),
        k(ae);
    },
    X = (R, $) => {
      const B = Math.max(1, parseInt($) || 1),
        ae = [...w];
      (ae[R].quantity = B), (ae[R].subtotal = (ae[R].price || 0) * B), k(ae);
    },
    te = () => {
      if (q.length === 0) return;
      const R = q[0];
      k([
        ...w,
        {
          product_id: R.product_id,
          quantity: 1,
          price: Number(R.price),
          subtotal: Number(R.price),
        },
      ]);
    },
    I = (R) => {
      if (w.length <= 1) {
        O("Đơn hàng phải có ít nhất 1 món.", "error");
        return;
      }
      k(w.filter(($, B) => B !== R));
    },
    oe = () => w.reduce((R, $) => R + ($.subtotal || 0), 0),
    L = (R) => {
      if ((R.preventDefault(), !m)) {
        O("Vui lòng chọn nhân viên phục vụ.", "error");
        return;
      }
      if (!v) {
        O("Vui lòng chọn bàn café.", "error");
        return;
      }
      if (w.length === 0) {
        O("Vui lòng thêm ít nhất 1 món vào đơn hàng.", "error");
        return;
      }
      N(!0);
      const $ = {
        customer_id: c ? Number(c) : null,
        employee_id: Number(m),
        table_id: Number(v),
        items: w.map((B) => ({
          product_id: Number(B.product_id),
          quantity: Number(B.quantity),
        })),
        payment_method: C,
        order_status: h,
        payment_status: h === "COMPLETED" ? "PAID" : x,
      };
      r(
        Jc({
          data: $,
          onSuccess: (B) => {
            N(!1), O(`Tạo đơn #${B.order_id} thành công!`), t(), n && n();
          },
          onError: (B) => {
            N(!1), O(B, "error");
          },
        })
      );
    },
    V = (R) =>
      new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(R || 0);
  return o.jsx(rn, {
    isOpen: e,
    onClose: t,
    title: "Tạo Đơn Hàng Mới (Oracle Transaction)",
    maxWidth: 740,
    children: o.jsxs("form", {
      onSubmit: L,
      children: [
        o.jsxs("div", {
          style: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 14,
            marginBottom: 16,
          },
          children: [
            o.jsxs("div", {
              className: "form-group",
              style: { marginBottom: 0 },
              children: [
                o.jsx("label", {
                  className: "form-label",
                  children: "Chọn Bàn *",
                }),
                o.jsx("select", {
                  className: "form-select",
                  value: v,
                  onChange: (R) => j(R.target.value),
                  required: !0,
                  children: _.map((R) =>
                    o.jsxs(
                      "option",
                      {
                        value: R.table_id,
                        children: [R.table_name, " (", e_(R.status).label, ")"],
                      },
                      R.table_id
                    )
                  ),
                }),
              ],
            }),
            o.jsxs("div", {
              className: "form-group",
              style: { marginBottom: 0 },
              children: [
                o.jsx("label", {
                  className: "form-label",
                  children: "Nhân viên tiếp nhận *",
                }),
                d
                  ? o.jsx("select", {
                      className: "form-select",
                      value: m,
                      onChange: (R) => y(R.target.value),
                      required: !0,
                      children: i.map((R) =>
                        o.jsxs(
                          "option",
                          {
                            value: R.employee_id,
                            children: [
                              R.employee_name,
                              " (",
                              Bo(R.position),
                              ")",
                            ],
                          },
                          R.employee_id
                        )
                      ),
                    })
                  : o.jsx("input", {
                      type: "text",
                      className: "form-input",
                      value: `${(l == null ? void 0 : l.name) || ""} (${
                        rr[l == null ? void 0 : l.role] ||
                        Bo(l == null ? void 0 : l.position)
                      })`,
                      disabled: !0,
                    }),
              ],
            }),
            o.jsxs("div", {
              className: "form-group",
              style: { marginBottom: 0 },
              children: [
                o.jsx("label", {
                  className: "form-label",
                  children: "Khách hàng (Tùy chọn)",
                }),
                o.jsxs("select", {
                  className: "form-select",
                  value: c,
                  onChange: (R) => f(R.target.value),
                  children: [
                    o.jsx("option", {
                      value: "",
                      children: "-- Khách vãng lai --",
                    }),
                    s.map((R) =>
                      o.jsxs(
                        "option",
                        {
                          value: R.customer_id,
                          children: [
                            R.customer_name,
                            " (",
                            R.phone || "Không SĐT",
                            ")",
                          ],
                        },
                        R.customer_id
                      )
                    ),
                  ],
                }),
              ],
            }),
          ],
        }),
        o.jsxs("div", {
          style: {
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 14,
            marginBottom: 18,
          },
          children: [
            o.jsxs("div", {
              className: "form-group",
              style: { marginBottom: 0 },
              children: [
                o.jsx("label", {
                  className: "form-label",
                  children: "Quy trình đơn hàng",
                }),
                o.jsxs("select", {
                  className: "form-select",
                  value: h,
                  onChange: (R) => g(R.target.value),
                  children: [
                    o.jsx("option", {
                      value: "PENDING",
                      children: "Gửi quầy pha chế (Chờ pha chế)",
                    }),
                    ((l == null ? void 0 : l.role) === F.MANAGER ||
                      (l == null ? void 0 : l.role) === F.CASHIER) &&
                      o.jsx("option", {
                        value: "COMPLETED",
                        children: "Mua mang đi / Hoàn tất ngay",
                      }),
                  ],
                }),
              ],
            }),
            o.jsxs("div", {
              className: "form-group",
              style: { marginBottom: 0 },
              children: [
                o.jsx("label", {
                  className: "form-label",
                  children: "Trạng thái thu tiền",
                }),
                o.jsxs("select", {
                  className: "form-select",
                  value: h === "COMPLETED" ? "PAID" : x,
                  onChange: (R) => b(R.target.value),
                  disabled: h === "COMPLETED",
                  children: [
                    o.jsx("option", {
                      value: "PAID",
                      children: "Đã thu tiền trước",
                    }),
                    o.jsx("option", {
                      value: "PENDING",
                      children: "Thanh toán sau khi uống xong",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        o.jsxs("div", {
          style: { marginBottom: 20 },
          children: [
            o.jsxs("div", {
              style: {
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 10,
              },
              children: [
                o.jsxs("label", {
                  className: "form-label",
                  style: { marginBottom: 0 },
                  children: ["Danh sách món gọi (", w.length, " món)"],
                }),
                o.jsxs("button", {
                  type: "button",
                  onClick: te,
                  className: "btn btn-secondary btn-sm",
                  style: { display: "flex", alignItems: "center", gap: 4 },
                  children: [o.jsx(Yt, { size: 14 }), " Thêm món"],
                }),
              ],
            }),
            o.jsx("div", {
              style: { display: "flex", flexDirection: "column", gap: 10 },
              children: w.map((R, $) =>
                o.jsxs(
                  "div",
                  {
                    style: {
                      display: "grid",
                      gridTemplateColumns: "3fr 1fr 1.5fr 1.5fr auto",
                      gap: 10,
                      alignItems: "center",
                      padding: "8px 12px",
                      borderRadius: 8,
                      backgroundColor: "#f8fafc",
                      border: "1px solid var(--border)",
                    },
                    children: [
                      o.jsx("div", {
                        children: o.jsx("select", {
                          className: "form-select",
                          value: R.product_id,
                          onChange: (B) => P($, B.target.value),
                          children: q.map((B) =>
                            o.jsxs(
                              "option",
                              {
                                value: B.product_id,
                                children: [B.product_name, " - ", V(B.price)],
                              },
                              B.product_id
                            )
                          ),
                        }),
                      }),
                      o.jsx("div", {
                        children: o.jsx("input", {
                          type: "number",
                          min: "1",
                          className: "form-input",
                          value: R.quantity,
                          onChange: (B) => X($, B.target.value),
                        }),
                      }),
                      o.jsx("div", {
                        style: {
                          fontSize: "0.85rem",
                          color: "var(--text-muted)",
                          textAlign: "right",
                        },
                        children: V(R.price),
                      }),
                      o.jsx("div", {
                        style: {
                          fontSize: "0.875rem",
                          fontWeight: 700,
                          color: "var(--primary)",
                          textAlign: "right",
                        },
                        children: V(R.subtotal),
                      }),
                      o.jsx("div", {
                        children: o.jsx("button", {
                          type: "button",
                          onClick: () => I($),
                          className: "btn-icon delete",
                          title: "Xóa dòng",
                          children: o.jsx(In, { size: 15 }),
                        }),
                      }),
                    ],
                  },
                  $
                )
              ),
            }),
          ],
        }),
        o.jsxs("div", {
          style: {
            display: "grid",
            gridTemplateColumns: "1.2fr 1.5fr",
            gap: 16,
            padding: 16,
            backgroundColor: "var(--primary-light)",
            borderRadius: 8,
            border: "1px solid #fde68a",
            alignItems: "center",
            marginBottom: 20,
          },
          children: [
            o.jsxs("div", {
              children: [
                o.jsx("label", {
                  className: "form-label",
                  style: { color: "var(--primary)", marginBottom: 4 },
                  children: "Phương thức thanh toán:",
                }),
                o.jsxs("select", {
                  className: "form-select",
                  value: C,
                  onChange: (R) => p(R.target.value),
                  style: { borderColor: "#d97706" },
                  children: [
                    o.jsx("option", { value: "CASH", children: "Tiền mặt" }),
                    o.jsx("option", {
                      value: "TRANSFER",
                      children: "Chuyển khoản QR",
                    }),
                    o.jsx("option", {
                      value: "CARD",
                      children: "Quẹt thẻ ngân hàng",
                    }),
                  ],
                }),
              ],
            }),
            o.jsxs("div", {
              style: { textAlign: "right" },
              children: [
                o.jsx("span", {
                  style: {
                    fontSize: "0.875rem",
                    color: "var(--primary)",
                    fontWeight: 600,
                    display: "block",
                  },
                  children: "Tổng thanh toán dự kiến:",
                }),
                o.jsx("span", {
                  style: {
                    fontSize: "1.45rem",
                    fontWeight: 800,
                    color: "var(--primary)",
                  },
                  children: V(oe()),
                }),
              ],
            }),
          ],
        }),
        o.jsxs("div", {
          style: { display: "flex", gap: 10, justifyContent: "flex-end" },
          children: [
            o.jsx("button", {
              type: "button",
              onClick: t,
              className: "btn btn-secondary",
              disabled: T,
              children: "Hủy",
            }),
            o.jsx("button", {
              type: "submit",
              className: "btn btn-primary",
              disabled: T || w.length === 0,
              children: T ? "Đang tạo đơn..." : "Xác nhận tạo đơn",
            }),
          ],
        }),
      ],
    }),
  });
}
function d_() {
  const e = xe(),
    [t, n] = ak(),
    { user: r } = Q((U) => U.auth),
    { orders: l, loading: s } = Q((U) => U.order),
    { showToast: i } = ze(),
    a = It(r == null ? void 0 : r.role, "CREATE_ORDER"),
    u = It(r == null ? void 0 : r.role, "COMPLETE_OR_CANCEL_ORDER"),
    d = It(r == null ? void 0 : r.role, "DELETE_ORDER"),
    c = t.get("table_id") || "",
    f = t.get("customer_id") || "",
    [m, y] = S.useState(""),
    [v, j] = S.useState(!1),
    [C, p] = S.useState(null),
    [h, g] = S.useState(null),
    [x, b] = S.useState(!1),
    [w, k] = S.useState(null),
    [T, N] = S.useState(!1),
    [O, q] = S.useState(null),
    [_, P] = S.useState(!1),
    [X, te] = S.useState(null),
    [I, oe] = S.useState(!1),
    L = () => {
      const U = {};
      m && (U.status = m),
        c && (U.table_id = c),
        f && (U.customer_id = f),
        e(qn({ params: U, onError: (Ce) => i(Ce, "error") }));
    };
  S.useEffect(() => {
    L();
  }, [e, m, c, f]);
  const V = () => {
      h &&
        (b(!0),
        e(
          ay({
            id: h,
            onSuccess: () => {
              b(!1), g(null), i(`Đã xác nhận thu tiền cho đơn #${h}!`), L();
            },
            onError: (U) => {
              b(!1), i(U, "error");
            },
          })
        ));
    },
    R = () => {
      O &&
        (P(!0),
        e(
          Io({
            id: O,
            status: "COMPLETED",
            onSuccess: () => {
              P(!1),
                q(null),
                i("Đã hoàn tất đơn hàng và giải phóng bàn trống!"),
                L();
            },
            onError: (U) => {
              P(!1), i(U, "error");
            },
          })
        ));
    },
    $ = () => {
      w &&
        (N(!0),
        e(
          Io({
            id: w,
            status: "CANCELLED",
            onSuccess: () => {
              N(!1),
                k(null),
                i(
                  "Đã hủy đơn hàng thành công. Thanh toán & bàn đã được đồng bộ."
                ),
                L();
            },
            onError: (U) => {
              N(!1), i(U, "error");
            },
          })
        ));
    },
    B = () => {
      X &&
        (oe(!0),
        e(
          uy({
            id: X,
            onSuccess: () => {
              oe(!1), te(null), i("Đã xóa đơn hàng khỏi cơ sở dữ liệu Oracle.");
            },
            onError: (U) => {
              oe(!1), i(U, "error");
            },
          })
        ));
    },
    ae = (U) =>
      new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(U || 0);
  return o.jsxs("div", {
    children: [
      o.jsxs("div", {
        className: "page-header",
        children: [
          o.jsxs("div", {
            children: [
              o.jsx("h1", {
                className: "page-title",
                children: "Quản lý Đơn hàng",
              }),
              o.jsx("p", {
                className: "page-subtitle",
                children:
                  "Quy trình chuẩn: Chờ pha chế → Đang pha chế → Đã xong món → Hoàn tất & Trả bàn",
              }),
            ],
          }),
          a &&
            o.jsxs("button", {
              onClick: () => j(!0),
              className: "btn btn-primary",
              children: [
                o.jsx(Yt, { size: 18 }),
                o.jsx("span", { children: "Tạo đơn gọi món mới" }),
              ],
            }),
        ],
      }),
      (c || f) &&
        o.jsxs("div", {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 14,
            padding: "8px 14px",
            backgroundColor: "var(--primary-light)",
            borderRadius: 8,
            width: "fit-content",
            fontSize: "0.85rem",
            fontWeight: 600,
            color: "var(--primary)",
          },
          children: [
            o.jsxs("span", {
              children: [
                "Đang lọc: ",
                c ? `Bàn #${c}` : "",
                " ",
                f ? `Khách hàng #${f}` : "",
              ],
            }),
            o.jsx("button", {
              onClick: () => n({}),
              className: "btn-icon",
              style: { border: "none", padding: 2, color: "var(--primary)" },
              title: "Xóa bộ lọc",
              children: o.jsx(Ai, { size: 15 }),
            }),
          ],
        }),
      o.jsx("div", {
        style: { display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" },
        children: [
          { key: "", label: `Tất cả (${l.length})` },
          { key: "PENDING", label: "Chờ pha chế" },
          { key: "PREPARING", label: "Đang pha chế" },
          { key: "READY", label: "Đã xong món" },
          { key: "COMPLETED", label: "Hoàn tất" },
          { key: "CANCELLED", label: "Đã hủy" },
        ].map((U) =>
          o.jsx(
            "button",
            {
              onClick: () => y(U.key),
              className: `btn ${
                m === U.key ? "btn-primary" : "btn-secondary"
              } btn-sm`,
              children: U.label,
            },
            U.key
          )
        ),
      }),
      s && l.length === 0
        ? o.jsxs("div", {
            className: "state-container",
            children: [
              o.jsx("div", { className: "spinner" }),
              o.jsx("p", { children: "Đang tải danh sách đơn hàng..." }),
            ],
          })
        : l.length === 0
        ? o.jsxs("div", {
            className: "state-container",
            style: {
              background: "#fff",
              borderRadius: 12,
              border: "1px solid var(--border)",
            },
            children: [
              o.jsx(as, {
                size: 40,
                color: "var(--text-muted)",
                style: { marginBottom: 12 },
              }),
              o.jsx("p", {
                style: { fontWeight: 600 },
                children: "Chưa có đơn hàng nào",
              }),
            ],
          })
        : o.jsx("div", {
            className: "table-container",
            children: o.jsxs("table", {
              className: "data-table",
              children: [
                o.jsx("thead", {
                  children: o.jsxs("tr", {
                    children: [
                      o.jsx("th", { style: { width: 80 }, children: "Mã Đơn" }),
                      o.jsx("th", { children: "Khách Hàng" }),
                      o.jsx("th", { children: "Bàn Café" }),
                      o.jsx("th", { children: "Nhân Viên" }),
                      o.jsx("th", { children: "Thời Gian Đặt" }),
                      o.jsx("th", { children: "Tổng Tiền" }),
                      o.jsx("th", { children: "Thanh Toán" }),
                      o.jsx("th", { children: "Trạng Thái Đơn" }),
                      o.jsx("th", {
                        style: { textAlign: "center", width: 175 },
                        children: "Thao Tác",
                      }),
                    ],
                  }),
                }),
                o.jsx("tbody", {
                  children: l.map((U) => {
                    const Ce = us(U.status),
                      Fe = Kl(U.payment_status || "PENDING");
                    return o.jsxs(
                      "tr",
                      {
                        children: [
                          o.jsxs("td", {
                            style: { fontWeight: 700 },
                            children: ["#", U.order_id],
                          }),
                          o.jsx("td", {
                            children: o.jsx("span", {
                              style: { fontWeight: 600 },
                              children: U.customer_name || "Khách vãng lai",
                            }),
                          }),
                          o.jsx("td", {
                            children: o.jsx("span", {
                              className: "badge badge-info",
                              children: U.table_name,
                            }),
                          }),
                          o.jsx("td", { children: U.employee_name }),
                          o.jsx("td", {
                            style: {
                              color: "var(--text-muted)",
                              fontSize: "0.825rem",
                            },
                            children: U.order_date,
                          }),
                          o.jsx("td", {
                            style: {
                              fontWeight: 700,
                              color: "var(--primary)",
                              fontSize: "0.925rem",
                            },
                            children: ae(U.total_amount),
                          }),
                          o.jsx("td", {
                            children: o.jsxs("span", {
                              className: `badge ${Fe.badge}`,
                              children: [cs(U.payment_method), " • ", Fe.label],
                            }),
                          }),
                          o.jsx("td", {
                            children: o.jsx("span", {
                              className: `badge ${Ce.badge}`,
                              children: Ce.label,
                            }),
                          }),
                          o.jsx("td", {
                            style: { textAlign: "center" },
                            children: o.jsxs("div", {
                              style: {
                                display: "flex",
                                gap: 6,
                                justifyContent: "center",
                              },
                              children: [
                                o.jsx("button", {
                                  onClick: () => p(U.order_id),
                                  className: "btn-icon",
                                  title: "Xem chi tiết & In hóa đơn",
                                  children: o.jsx(ov, { size: 15 }),
                                }),
                                u &&
                                  U.status !== "CANCELLED" &&
                                  U.payment_status === "PENDING" &&
                                  o.jsx("button", {
                                    onClick: () => g(U.order_id),
                                    className: "btn-icon",
                                    title: "Xác nhận đã thu tiền",
                                    style: {
                                      color: "#0284c7",
                                      borderColor: "#bae6fd",
                                      backgroundColor: "#f0f9ff",
                                    },
                                    children: o.jsx(sv, { size: 15 }),
                                  }),
                                u &&
                                  U.status === "READY" &&
                                  o.jsx("button", {
                                    onClick: () => q(U.order_id),
                                    className: "btn-icon",
                                    title: "Hoàn tất đơn & Trả bàn trống",
                                    style: {
                                      color: "#16a34a",
                                      borderColor: "#bbf7d0",
                                      backgroundColor: "#f0fdf4",
                                    },
                                    children: o.jsx(ki, { size: 15 }),
                                  }),
                                u &&
                                  !["CANCELLED", "COMPLETED"].includes(
                                    U.status
                                  ) &&
                                  o.jsx("button", {
                                    onClick: () => k(U.order_id),
                                    className: "btn-icon",
                                    title: "Hủy đơn hàng",
                                    style: { color: "var(--warning)" },
                                    children: o.jsx(vk, { size: 15 }),
                                  }),
                                d &&
                                  o.jsx("button", {
                                    onClick: () => te(U.order_id),
                                    className: "btn-icon delete",
                                    title: "Xóa đơn hàng",
                                    children: o.jsx(In, { size: 15 }),
                                  }),
                              ],
                            }),
                          }),
                        ],
                      },
                      U.order_id
                    );
                  }),
                }),
              ],
            }),
          }),
      o.jsx(c_, { isOpen: v, onClose: () => j(!1), onOrderCreated: L }),
      o.jsx(fv, { isOpen: !!C, onClose: () => p(null), orderId: C }),
      o.jsx(Wt, {
        isOpen: !!h,
        onClose: () => g(null),
        onConfirm: V,
        title: "Xác nhận đã thu tiền",
        message: `Xác nhận khách đã thanh toán đủ cho đơn #${h}? Quầy pha chế vẫn tiếp tục làm món nếu đơn chưa xong.`,
        confirmText: "Đã thu tiền",
        loading: x,
      }),
      o.jsx(Wt, {
        isOpen: !!O,
        onClose: () => q(null),
        onConfirm: R,
        title: "Hoàn tất đơn & Trả bàn",
        message: `Xác nhận đơn #${O} đã phục vụ xong và thanh toán đầy đủ? Bàn sẽ được giải phóng về trạng thái Bàn trống.`,
        confirmText: "Hoàn tất & Trả bàn",
        loading: _,
      }),
      o.jsx(Wt, {
        isOpen: !!w,
        onClose: () => k(null),
        onConfirm: $,
        title: "Xác nhận hủy đơn hàng",
        message: `Bạn có chắc muốn hủy đơn hàng #${w}? Trạng thái đơn & thanh toán sẽ chuyển sang Đã hủy và bàn sẽ được giải phóng.`,
        confirmText: "Xác nhận hủy đơn",
        loading: T,
      }),
      o.jsx(Wt, {
        isOpen: !!X,
        onClose: () => te(null),
        onConfirm: B,
        title: "Xác nhận xóa đơn hàng",
        message: `Xóa đơn hàng #${X} sẽ xóa toàn bộ dữ liệu chi tiết món và thanh toán liên quan trong Oracle.`,
        confirmText: "Xóa vĩnh viễn",
        loading: I,
      }),
    ],
  });
}
function f_() {
  const e = xe(),
    { payments: t, loading: n } = Q((c) => c.payment),
    { showToast: r } = ze(),
    [l, s] = S.useState(""),
    [i, a] = S.useState(""),
    u = () => {
      const c = {};
      l && (c.payment_method = l),
        i && (c.status = i),
        e(dy({ params: c, onError: (f) => r(f, "error") }));
    };
  S.useEffect(() => {
    u();
  }, [e, l, i]);
  const d = (c) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(c || 0);
  return o.jsxs("div", {
    children: [
      o.jsxs("div", {
        className: "page-header",
        children: [
          o.jsxs("div", {
            children: [
              o.jsx("h1", {
                className: "page-title",
                children: "Quản lý Thanh toán & Doanh thu",
              }),
              o.jsx("p", {
                className: "page-subtitle",
                children:
                  "Sổ cái giao dịch thanh toán quản lý qua",
              }),
            ],
          }),
          o.jsxs("button", {
            onClick: u,
            className: "btn btn-secondary",
            children: [
              o.jsx(Ni, { size: 16 }),
              o.jsx("span", { children: "Làm mới" }),
            ],
          }),
        ],
      }),
      o.jsxs("div", {
        className: "filter-bar",
        children: [
          o.jsxs("div", {
            style: { display: "flex", alignItems: "center", gap: 8 },
            children: [
              o.jsx(iv, { size: 16, color: "var(--text-muted)" }),
              o.jsxs("select", {
                className: "form-select",
                style: { width: "auto", minWidth: 200 },
                value: l,
                onChange: (c) => s(c.target.value),
                children: [
                  o.jsx("option", {
                    value: "",
                    children: "-- Tất cả phương thức --",
                  }),
                  o.jsx("option", { value: "CASH", children: "Tiền mặt" }),
                  o.jsx("option", {
                    value: "TRANSFER",
                    children: "Chuyển khoản",
                  }),
                  o.jsx("option", { value: "CARD", children: "Thẻ ngân hàng" }),
                ],
              }),
            ],
          }),
          o.jsxs("select", {
            className: "form-select",
            style: { width: "auto", minWidth: 160 },
            value: i,
            onChange: (c) => a(c.target.value),
            children: [
              o.jsx("option", {
                value: "",
                children: "-- Tất cả trạng thái --",
              }),
              o.jsx("option", { value: "PAID", children: "Đã thanh toán" }),
              o.jsx("option", {
                value: "PENDING",
                children: "Chưa thanh toán",
              }),
              o.jsx("option", { value: "CANCELLED", children: "Đã hủy" }),
            ],
          }),
        ],
      }),
      n && t.length === 0
        ? o.jsxs("div", {
            className: "state-container",
            children: [
              o.jsx("div", { className: "spinner" }),
              o.jsx("p", {
                children: "Đang tải dữ liệu thanh toán qua Redux Saga...",
              }),
            ],
          })
        : t.length === 0
        ? o.jsxs("div", {
            className: "state-container",
            style: {
              background: "#fff",
              borderRadius: 12,
              border: "1px solid var(--border)",
            },
            children: [
              o.jsx(rv, {
                size: 40,
                color: "var(--text-muted)",
                style: { marginBottom: 12 },
              }),
              o.jsx("p", {
                style: { fontWeight: 600 },
                children: "Không tìm thấy phiếu thanh toán nào",
              }),
            ],
          })
        : o.jsx("div", {
            className: "table-container",
            children: o.jsxs("table", {
              className: "data-table",
              children: [
                o.jsx("thead", {
                  children: o.jsxs("tr", {
                    children: [
                      o.jsx("th", { style: { width: 80 }, children: "Mã GD" }),
                      o.jsx("th", { children: "Mã Đơn Hàng" }),
                      o.jsx("th", { children: "Khách Hàng" }),
                      o.jsx("th", { children: "Bàn Café" }),
                      o.jsx("th", { children: "Thời Gian Thanh Toán" }),
                      o.jsx("th", { children: "Số Tiền" }),
                      o.jsx("th", { children: "Phương Thức" }),
                      o.jsx("th", { children: "Trạng Thái" }),
                    ],
                  }),
                }),
                o.jsx("tbody", {
                  children: t.map((c) =>
                    o.jsxs(
                      "tr",
                      {
                        children: [
                          o.jsxs("td", {
                            style: { fontWeight: 700 },
                            children: ["#", c.payment_id],
                          }),
                          o.jsxs("td", {
                            style: { fontWeight: 600, color: "var(--primary)" },
                            children: ["Đơn #", c.order_id],
                          }),
                          o.jsx("td", {
                            children: c.customer_name || "Khách vãng lai",
                          }),
                          o.jsx("td", {
                            children: o.jsx("span", {
                              className: "badge badge-info",
                              children: c.table_name,
                            }),
                          }),
                          o.jsx("td", {
                            style: {
                              color: "var(--text-muted)",
                              fontSize: "0.825rem",
                            },
                            children: c.payment_date,
                          }),
                          o.jsx("td", {
                            style: {
                              fontWeight: 700,
                              color: "#16a34a",
                              fontSize: "0.95rem",
                            },
                            children: d(c.amount),
                          }),
                          o.jsx("td", {
                            children: o.jsx("span", {
                              className: "badge badge-warning",
                              style: { fontWeight: 600 },
                              children: cs(c.payment_method),
                            }),
                          }),
                          o.jsx("td", {
                            children: o.jsx("span", {
                              className: `badge ${Kl(c.status).badge}`,
                              children: Kl(c.status).label,
                            }),
                          }),
                        ],
                      },
                      c.payment_id
                    )
                  ),
                }),
              ],
            }),
          }),
    ],
  });
}
function jh() {
  const { token: e, user: t } = Q((n) => n.auth);
  return !e || !t
    ? o.jsx(Lu, { to: "/login", replace: !0 })
    : o.jsx(Lu, { to: jl(t.role), replace: !0 });
}
function h_() {
  const e = xe(),
    { token: t } = Q((n) => n.auth);
  return (
    S.useEffect(() => {
      t && e(Mg());
    }, [e, t]),
    o.jsx(zk, {
      children: o.jsx(nk, {
        children: o.jsxs(K2, {
          children: [
            o.jsx(Oe, { path: "/login", element: o.jsx(qk, {}) }),
            o.jsxs(Oe, {
              path: "/",
              element: o.jsx(ot, { children: o.jsx(Hk, {}) }),
              children: [
                o.jsx(Oe, { index: !0, element: o.jsx(jh, {}) }),
                o.jsx(Oe, {
                  path: "dashboard",
                  element: o.jsx(ot, {
                    allowedRoles: it["/dashboard"],
                    children: o.jsx(t_, {}),
                  }),
                }),
                o.jsx(Oe, {
                  path: "barista",
                  element: o.jsx(ot, {
                    allowedRoles: it["/barista"],
                    children: o.jsx(n_, {}),
                  }),
                }),
                o.jsx(Oe, {
                  path: "menu",
                  element: o.jsx(ot, {
                    allowedRoles: it["/menu"],
                    children: o.jsx(r_, {}),
                  }),
                }),
                o.jsx(Oe, {
                  path: "my-orders",
                  element: o.jsx(ot, {
                    allowedRoles: it["/my-orders"],
                    children: o.jsx(l_, {}),
                  }),
                }),
                o.jsx(Oe, {
                  path: "products",
                  element: o.jsx(ot, {
                    allowedRoles: it["/products"],
                    children: o.jsx(s_, {}),
                  }),
                }),
                o.jsx(Oe, {
                  path: "categories",
                  element: o.jsx(ot, {
                    allowedRoles: it["/categories"],
                    children: o.jsx(o_, {}),
                  }),
                }),
                o.jsx(Oe, {
                  path: "customers",
                  element: o.jsx(ot, {
                    allowedRoles: it["/customers"],
                    children: o.jsx(i_, {}),
                  }),
                }),
                o.jsx(Oe, {
                  path: "employees",
                  element: o.jsx(ot, {
                    allowedRoles: it["/employees"],
                    children: o.jsx(a_, {}),
                  }),
                }),
                o.jsx(Oe, {
                  path: "tables",
                  element: o.jsx(ot, {
                    allowedRoles: it["/tables"],
                    children: o.jsx(u_, {}),
                  }),
                }),
                o.jsx(Oe, {
                  path: "orders",
                  element: o.jsx(ot, {
                    allowedRoles: it["/orders"],
                    children: o.jsx(d_, {}),
                  }),
                }),
                o.jsx(Oe, {
                  path: "payments",
                  element: o.jsx(ot, {
                    allowedRoles: it["/payments"],
                    children: o.jsx(f_, {}),
                  }),
                }),
              ],
            }),
            o.jsx(Oe, { path: "*", element: o.jsx(jh, {}) }),
          ],
        }),
      }),
    })
  );
}
wa.createRoot(document.getElementById("root")).render(
  o.jsx(Oh.StrictMode, {
    children: o.jsx(u1, { store: n2, children: o.jsx(h_, {}) }),
  })
);
