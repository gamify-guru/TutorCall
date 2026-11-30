(function() {
    const N = document.createElement("link").relList;
    if (N && N.supports && N.supports("modulepreload")) return;
    for (const x of document.querySelectorAll('link[rel="modulepreload"]')) o(x);
    new MutationObserver(x => {
        for (const D of x)
            if (D.type === "childList")
                for (const X of D.addedNodes) X.tagName === "LINK" && X.rel === "modulepreload" && o(X)
    }).observe(document, {
        childList: !0,
        subtree: !0
    });

    function E(x) {
        const D = {};
        return x.integrity && (D.integrity = x.integrity), x.referrerPolicy && (D.referrerPolicy = x.referrerPolicy), x.crossOrigin === "use-credentials" ? D.credentials = "include" : x.crossOrigin === "anonymous" ? D.credentials = "omit" : D.credentials = "same-origin", D
    }

    function o(x) {
        if (x.ep) return;
        x.ep = !0;
        const D = E(x);
        fetch(x.href, D)
    }
})();
var hf = {
        exports: {}
    },
    Tu = {};
var _d;

function f0() {
    if (_d) return Tu;
    _d = 1;
    var T = Symbol.for("react.transitional.element"),
        N = Symbol.for("react.fragment");

    function E(o, x, D) {
        var X = null;
        if (D !== void 0 && (X = "" + D), x.key !== void 0 && (X = "" + x.key), "key" in x) {
            D = {};
            for (var ol in x) ol !== "key" && (D[ol] = x[ol])
        } else D = x;
        return x = D.ref, {
            $$typeof: T,
            type: o,
            key: X,
            ref: x !== void 0 ? x : null,
            props: D
        }
    }
    return Tu.Fragment = N, Tu.jsx = E, Tu.jsxs = E, Tu
}
var Ed;

function s0() {
    return Ed || (Ed = 1, hf.exports = f0()), hf.exports
}
var f = s0(),
    df = {
        exports: {}
    },
    Q = {};
var xd;

function o0() {
    if (xd) return Q;
    xd = 1;
    var T = Symbol.for("react.transitional.element"),
        N = Symbol.for("react.portal"),
        E = Symbol.for("react.fragment"),
        o = Symbol.for("react.strict_mode"),
        x = Symbol.for("react.profiler"),
        D = Symbol.for("react.consumer"),
        X = Symbol.for("react.context"),
        ol = Symbol.for("react.forward_ref"),
        _ = Symbol.for("react.suspense"),
        b = Symbol.for("react.memo"),
        B = Symbol.for("react.lazy"),
        C = Symbol.for("react.activity"),
        hl = Symbol.iterator;

    function Wl(d) {
        return d === null || typeof d != "object" ? null : (d = hl && d[hl] || d["@@iterator"], typeof d == "function" ? d : null)
    }
    var Bl = {
            isMounted: function() {
                return !1
            },
            enqueueForceUpdate: function() {},
            enqueueReplaceState: function() {},
            enqueueSetState: function() {}
        },
        Cl = Object.assign,
        Ot = {};

    function $l(d, A, O) {
        this.props = d, this.context = A, this.refs = Ot, this.updater = O || Bl
    }
    $l.prototype.isReactComponent = {}, $l.prototype.setState = function(d, A) {
        if (typeof d != "object" && typeof d != "function" && d != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, d, A, "setState")
    }, $l.prototype.forceUpdate = function(d) {
        this.updater.enqueueForceUpdate(this, d, "forceUpdate")
    };

    function Wt() {}
    Wt.prototype = $l.prototype;

    function Ul(d, A, O) {
        this.props = d, this.context = A, this.refs = Ot, this.updater = O || Bl
    }
    var it = Ul.prototype = new Wt;
    it.constructor = Ul, Cl(it, $l.prototype), it.isPureReactComponent = !0;
    var pt = Array.isArray;

    function Yl() {}
    var $ = {
            H: null,
            A: null,
            T: null,
            S: null
        },
        Gl = Object.prototype.hasOwnProperty;

    function jt(d, A, O) {
        var H = O.ref;
        return {
            $$typeof: T,
            type: d,
            key: A,
            ref: H !== void 0 ? H : null,
            props: O
        }
    }

    function Za(d, A) {
        return jt(d.type, A, d.props)
    }

    function At(d) {
        return typeof d == "object" && d !== null && d.$$typeof === T
    }

    function Xl(d) {
        var A = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + d.replace(/[=:]/g, function(O) {
            return A[O]
        })
    }
    var za = /\/+/g;

    function Nt(d, A) {
        return typeof d == "object" && d !== null && d.key != null ? Xl("" + d.key) : A.toString(36)
    }

    function bt(d) {
        switch (d.status) {
            case "fulfilled":
                return d.value;
            case "rejected":
                throw d.reason;
            default:
                switch (typeof d.status == "string" ? d.then(Yl, Yl) : (d.status = "pending", d.then(function(A) {
                        d.status === "pending" && (d.status = "fulfilled", d.value = A)
                    }, function(A) {
                        d.status === "pending" && (d.status = "rejected", d.reason = A)
                    })), d.status) {
                    case "fulfilled":
                        return d.value;
                    case "rejected":
                        throw d.reason
                }
        }
        throw d
    }

    function z(d, A, O, H, Z) {
        var K = typeof d;
        (K === "undefined" || K === "boolean") && (d = null);
        var tl = !1;
        if (d === null) tl = !0;
        else switch (K) {
            case "bigint":
            case "string":
            case "number":
                tl = !0;
                break;
            case "object":
                switch (d.$$typeof) {
                    case T:
                    case N:
                        tl = !0;
                        break;
                    case B:
                        return tl = d._init, z(tl(d._payload), A, O, H, Z)
                }
        }
        if (tl) return Z = Z(d), tl = H === "" ? "." + Nt(d, 0) : H, pt(Z) ? (O = "", tl != null && (O = tl.replace(za, "$&/") + "/"), z(Z, A, O, "", function(xe) {
            return xe
        })) : Z != null && (At(Z) && (Z = Za(Z, O + (Z.key == null || d && d.key === Z.key ? "" : ("" + Z.key).replace(za, "$&/") + "/") + tl)), A.push(Z)), 1;
        tl = 0;
        var Rl = H === "" ? "." : H + ":";
        if (pt(d))
            for (var gl = 0; gl < d.length; gl++) H = d[gl], K = Rl + Nt(H, gl), tl += z(H, A, O, K, Z);
        else if (gl = Wl(d), typeof gl == "function")
            for (d = gl.call(d), gl = 0; !(H = d.next()).done;) H = H.value, K = Rl + Nt(H, gl++), tl += z(H, A, O, K, Z);
        else if (K === "object") {
            if (typeof d.then == "function") return z(bt(d), A, O, H, Z);
            throw A = String(d), Error("Objects are not valid as a React child (found: " + (A === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : A) + "). If you meant to render a collection of children, use an array instead.")
        }
        return tl
    }

    function M(d, A, O) {
        if (d == null) return d;
        var H = [],
            Z = 0;
        return z(d, H, "", "", function(K) {
            return A.call(O, K, Z++)
        }), H
    }

    function G(d) {
        if (d._status === -1) {
            var A = d._result;
            A = A(), A.then(function(O) {
                (d._status === 0 || d._status === -1) && (d._status = 1, d._result = O)
            }, function(O) {
                (d._status === 0 || d._status === -1) && (d._status = 2, d._result = O)
            }), d._status === -1 && (d._status = 0, d._result = A)
        }
        if (d._status === 1) return d._result.default;
        throw d._result
    }
    var ul = typeof reportError == "function" ? reportError : function(d) {
            if (typeof window == "object" && typeof window.ErrorEvent == "function") {
                var A = new window.ErrorEvent("error", {
                    bubbles: !0,
                    cancelable: !0,
                    message: typeof d == "object" && d !== null && typeof d.message == "string" ? String(d.message) : String(d),
                    error: d
                });
                if (!window.dispatchEvent(A)) return
            } else if (typeof process == "object" && typeof process.emit == "function") {
                process.emit("uncaughtException", d);
                return
            }
            console.error(d)
        },
        fl = {
            map: M,
            forEach: function(d, A, O) {
                M(d, function() {
                    A.apply(this, arguments)
                }, O)
            },
            count: function(d) {
                var A = 0;
                return M(d, function() {
                    A++
                }), A
            },
            toArray: function(d) {
                return M(d, function(A) {
                    return A
                }) || []
            },
            only: function(d) {
                if (!At(d)) throw Error("React.Children.only expected to receive a single React element child.");
                return d
            }
        };
    return Q.Activity = C, Q.Children = fl, Q.Component = $l, Q.Fragment = E, Q.Profiler = x, Q.PureComponent = Ul, Q.StrictMode = o, Q.Suspense = _, Q.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = $, Q.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(d) {
            return $.H.useMemoCache(d)
        }
    }, Q.cache = function(d) {
        return function() {
            return d.apply(null, arguments)
        }
    }, Q.cacheSignal = function() {
        return null
    }, Q.cloneElement = function(d, A, O) {
        if (d == null) throw Error("The argument must be a React element, but you passed " + d + ".");
        var H = Cl({}, d.props),
            Z = d.key;
        if (A != null)
            for (K in A.key !== void 0 && (Z = "" + A.key), A) !Gl.call(A, K) || K === "key" || K === "__self" || K === "__source" || K === "ref" && A.ref === void 0 || (H[K] = A[K]);
        var K = arguments.length - 2;
        if (K === 1) H.children = O;
        else if (1 < K) {
            for (var tl = Array(K), Rl = 0; Rl < K; Rl++) tl[Rl] = arguments[Rl + 2];
            H.children = tl
        }
        return jt(d.type, Z, H)
    }, Q.createContext = function(d) {
        return d = {
            $$typeof: X,
            _currentValue: d,
            _currentValue2: d,
            _threadCount: 0,
            Provider: null,
            Consumer: null
        }, d.Provider = d, d.Consumer = {
            $$typeof: D,
            _context: d
        }, d
    }, Q.createElement = function(d, A, O) {
        var H, Z = {},
            K = null;
        if (A != null)
            for (H in A.key !== void 0 && (K = "" + A.key), A) Gl.call(A, H) && H !== "key" && H !== "__self" && H !== "__source" && (Z[H] = A[H]);
        var tl = arguments.length - 2;
        if (tl === 1) Z.children = O;
        else if (1 < tl) {
            for (var Rl = Array(tl), gl = 0; gl < tl; gl++) Rl[gl] = arguments[gl + 2];
            Z.children = Rl
        }
        if (d && d.defaultProps)
            for (H in tl = d.defaultProps, tl) Z[H] === void 0 && (Z[H] = tl[H]);
        return jt(d, K, Z)
    }, Q.createRef = function() {
        return {
            current: null
        }
    }, Q.forwardRef = function(d) {
        return {
            $$typeof: ol,
            render: d
        }
    }, Q.isValidElement = At, Q.lazy = function(d) {
        return {
            $$typeof: B,
            _payload: {
                _status: -1,
                _result: d
            },
            _init: G
        }
    }, Q.memo = function(d, A) {
        return {
            $$typeof: b,
            type: d,
            compare: A === void 0 ? null : A
        }
    }, Q.startTransition = function(d) {
        var A = $.T,
            O = {};
        $.T = O;
        try {
            var H = d(),
                Z = $.S;
            Z !== null && Z(O, H), typeof H == "object" && H !== null && typeof H.then == "function" && H.then(Yl, ul)
        } catch (K) {
            ul(K)
        } finally {
            A !== null && O.types !== null && (A.types = O.types), $.T = A
        }
    }, Q.unstable_useCacheRefresh = function() {
        return $.H.useCacheRefresh()
    }, Q.use = function(d) {
        return $.H.use(d)
    }, Q.useActionState = function(d, A, O) {
        return $.H.useActionState(d, A, O)
    }, Q.useCallback = function(d, A) {
        return $.H.useCallback(d, A)
    }, Q.useContext = function(d) {
        return $.H.useContext(d)
    }, Q.useDebugValue = function() {}, Q.useDeferredValue = function(d, A) {
        return $.H.useDeferredValue(d, A)
    }, Q.useEffect = function(d, A) {
        return $.H.useEffect(d, A)
    }, Q.useEffectEvent = function(d) {
        return $.H.useEffectEvent(d)
    }, Q.useId = function() {
        return $.H.useId()
    }, Q.useImperativeHandle = function(d, A, O) {
        return $.H.useImperativeHandle(d, A, O)
    }, Q.useInsertionEffect = function(d, A) {
        return $.H.useInsertionEffect(d, A)
    }, Q.useLayoutEffect = function(d, A) {
        return $.H.useLayoutEffect(d, A)
    }, Q.useMemo = function(d, A) {
        return $.H.useMemo(d, A)
    }, Q.useOptimistic = function(d, A) {
        return $.H.useOptimistic(d, A)
    }, Q.useReducer = function(d, A, O) {
        return $.H.useReducer(d, A, O)
    }, Q.useRef = function(d) {
        return $.H.useRef(d)
    }, Q.useState = function(d) {
        return $.H.useState(d)
    }, Q.useSyncExternalStore = function(d, A, O) {
        return $.H.useSyncExternalStore(d, A, O)
    }, Q.useTransition = function() {
        return $.H.useTransition()
    }, Q.version = "19.2.6", Q
}
var Md;

function pf() {
    return Md || (Md = 1, df.exports = o0()), df.exports
}
var Qa = pf(),
    mf = {
        exports: {}
    },
    zu = {},
    rf = {
        exports: {}
    },
    vf = {};
var Od;

function h0() {
    return Od || (Od = 1, (function(T) {
        function N(z, M) {
            var G = z.length;
            z.push(M);
            l: for (; 0 < G;) {
                var ul = G - 1 >>> 1,
                    fl = z[ul];
                if (0 < x(fl, M)) z[ul] = M, z[G] = fl, G = ul;
                else break l
            }
        }

        function E(z) {
            return z.length === 0 ? null : z[0]
        }

        function o(z) {
            if (z.length === 0) return null;
            var M = z[0],
                G = z.pop();
            if (G !== M) {
                z[0] = G;
                l: for (var ul = 0, fl = z.length, d = fl >>> 1; ul < d;) {
                    var A = 2 * (ul + 1) - 1,
                        O = z[A],
                        H = A + 1,
                        Z = z[H];
                    if (0 > x(O, G)) H < fl && 0 > x(Z, O) ? (z[ul] = Z, z[H] = G, ul = H) : (z[ul] = O, z[A] = G, ul = A);
                    else if (H < fl && 0 > x(Z, G)) z[ul] = Z, z[H] = G, ul = H;
                    else break l
                }
            }
            return M
        }

        function x(z, M) {
            var G = z.sortIndex - M.sortIndex;
            return G !== 0 ? G : z.id - M.id
        }
        if (T.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
            var D = performance;
            T.unstable_now = function() {
                return D.now()
            }
        } else {
            var X = Date,
                ol = X.now();
            T.unstable_now = function() {
                return X.now() - ol
            }
        }
        var _ = [],
            b = [],
            B = 1,
            C = null,
            hl = 3,
            Wl = !1,
            Bl = !1,
            Cl = !1,
            Ot = !1,
            $l = typeof setTimeout == "function" ? setTimeout : null,
            Wt = typeof clearTimeout == "function" ? clearTimeout : null,
            Ul = typeof setImmediate < "u" ? setImmediate : null;

        function it(z) {
            for (var M = E(b); M !== null;) {
                if (M.callback === null) o(b);
                else if (M.startTime <= z) o(b), M.sortIndex = M.expirationTime, N(_, M);
                else break;
                M = E(b)
            }
        }

        function pt(z) {
            if (Cl = !1, it(z), !Bl)
                if (E(_) !== null) Bl = !0, Yl || (Yl = !0, Xl());
                else {
                    var M = E(b);
                    M !== null && bt(pt, M.startTime - z)
                }
        }
        var Yl = !1,
            $ = -1,
            Gl = 5,
            jt = -1;

        function Za() {
            return Ot ? !0 : !(T.unstable_now() - jt < Gl)
        }

        function At() {
            if (Ot = !1, Yl) {
                var z = T.unstable_now();
                jt = z;
                var M = !0;
                try {
                    l: {
                        Bl = !1,
                        Cl && (Cl = !1, Wt($), $ = -1),
                        Wl = !0;
                        var G = hl;
                        try {
                            t: {
                                for (it(z), C = E(_); C !== null && !(C.expirationTime > z && Za());) {
                                    var ul = C.callback;
                                    if (typeof ul == "function") {
                                        C.callback = null, hl = C.priorityLevel;
                                        var fl = ul(C.expirationTime <= z);
                                        if (z = T.unstable_now(), typeof fl == "function") {
                                            C.callback = fl, it(z), M = !0;
                                            break t
                                        }
                                        C === E(_) && o(_), it(z)
                                    } else o(_);
                                    C = E(_)
                                }
                                if (C !== null) M = !0;
                                else {
                                    var d = E(b);
                                    d !== null && bt(pt, d.startTime - z), M = !1
                                }
                            }
                            break l
                        }
                        finally {
                            C = null, hl = G, Wl = !1
                        }
                        M = void 0
                    }
                }
                finally {
                    M ? Xl() : Yl = !1
                }
            }
        }
        var Xl;
        if (typeof Ul == "function") Xl = function() {
            Ul(At)
        };
        else if (typeof MessageChannel < "u") {
            var za = new MessageChannel,
                Nt = za.port2;
            za.port1.onmessage = At, Xl = function() {
                Nt.postMessage(null)
            }
        } else Xl = function() {
            $l(At, 0)
        };

        function bt(z, M) {
            $ = $l(function() {
                z(T.unstable_now())
            }, M)
        }
        T.unstable_IdlePriority = 5, T.unstable_ImmediatePriority = 1, T.unstable_LowPriority = 4, T.unstable_NormalPriority = 3, T.unstable_Profiling = null, T.unstable_UserBlockingPriority = 2, T.unstable_cancelCallback = function(z) {
            z.callback = null
        }, T.unstable_forceFrameRate = function(z) {
            0 > z || 125 < z ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Gl = 0 < z ? Math.floor(1e3 / z) : 5
        }, T.unstable_getCurrentPriorityLevel = function() {
            return hl
        }, T.unstable_next = function(z) {
            switch (hl) {
                case 1:
                case 2:
                case 3:
                    var M = 3;
                    break;
                default:
                    M = hl
            }
            var G = hl;
            hl = M;
            try {
                return z()
            } finally {
                hl = G
            }
        }, T.unstable_requestPaint = function() {
            Ot = !0
        }, T.unstable_runWithPriority = function(z, M) {
            switch (z) {
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                    break;
                default:
                    z = 3
            }
            var G = hl;
            hl = z;
            try {
                return M()
            } finally {
                hl = G
            }
        }, T.unstable_scheduleCallback = function(z, M, G) {
            var ul = T.unstable_now();
            switch (typeof G == "object" && G !== null ? (G = G.delay, G = typeof G == "number" && 0 < G ? ul + G : ul) : G = ul, z) {
                case 1:
                    var fl = -1;
                    break;
                case 2:
                    fl = 250;
                    break;
                case 5:
                    fl = 1073741823;
                    break;
                case 4:
                    fl = 1e4;
                    break;
                default:
                    fl = 5e3
            }
            return fl = G + fl, z = {
                id: B++,
                callback: M,
                priorityLevel: z,
                startTime: G,
                expirationTime: fl,
                sortIndex: -1
            }, G > ul ? (z.sortIndex = G, N(b, z), E(_) === null && z === E(b) && (Cl ? (Wt($), $ = -1) : Cl = !0, bt(pt, G - ul))) : (z.sortIndex = fl, N(_, z), Bl || Wl || (Bl = !0, Yl || (Yl = !0, Xl()))), z
        }, T.unstable_shouldYield = Za, T.unstable_wrapCallback = function(z) {
            var M = hl;
            return function() {
                var G = hl;
                hl = M;
                try {
                    return z.apply(this, arguments)
                } finally {
                    hl = G
                }
            }
        }
    })(vf)), vf
}
var Nd;

function d0() {
    return Nd || (Nd = 1, rf.exports = h0()), rf.exports
}
var yf = {
        exports: {}
    },
    Hl = {};
var Dd;

function m0() {
    if (Dd) return Hl;
    Dd = 1;
    var T = pf();

    function N(_) {
        var b = "https://react.dev/errors/" + _;
        if (1 < arguments.length) {
            b += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var B = 2; B < arguments.length; B++) b += "&args[]=" + encodeURIComponent(arguments[B])
        }
        return "Minified React error #" + _ + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }

    function E() {}
    var o = {
            d: {
                f: E,
                r: function() {
                    throw Error(N(522))
                },
                D: E,
                C: E,
                L: E,
                m: E,
                X: E,
                S: E,
                M: E
            },
            p: 0,
            findDOMNode: null
        },
        x = Symbol.for("react.portal");

    function D(_, b, B) {
        var C = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: x,
            key: C == null ? null : "" + C,
            children: _,
            containerInfo: b,
            implementation: B
        }
    }
    var X = T.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;

    function ol(_, b) {
        if (_ === "font") return "";
        if (typeof b == "string") return b === "use-credentials" ? b : ""
    }
    return Hl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, Hl.createPortal = function(_, b) {
        var B = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!b || b.nodeType !== 1 && b.nodeType !== 9 && b.nodeType !== 11) throw Error(N(299));
        return D(_, b, null, B)
    }, Hl.flushSync = function(_) {
        var b = X.T,
            B = o.p;
        try {
            if (X.T = null, o.p = 2, _) return _()
        } finally {
            X.T = b, o.p = B, o.d.f()
        }
    }, Hl.preconnect = function(_, b) {
        typeof _ == "string" && (b ? (b = b.crossOrigin, b = typeof b == "string" ? b === "use-credentials" ? b : "" : void 0) : b = null, o.d.C(_, b))
    }, Hl.prefetchDNS = function(_) {
        typeof _ == "string" && o.d.D(_)
    }, Hl.preinit = function(_, b) {
        if (typeof _ == "string" && b && typeof b.as == "string") {
            var B = b.as,
                C = ol(B, b.crossOrigin),
                hl = typeof b.integrity == "string" ? b.integrity : void 0,
                Wl = typeof b.fetchPriority == "string" ? b.fetchPriority : void 0;
            B === "style" ? o.d.S(_, typeof b.precedence == "string" ? b.precedence : void 0, {
                crossOrigin: C,
                integrity: hl,
                fetchPriority: Wl
            }) : B === "script" && o.d.X(_, {
                crossOrigin: C,
                integrity: hl,
                fetchPriority: Wl,
                nonce: typeof b.nonce == "string" ? b.nonce : void 0
            })
        }
    }, Hl.preinitModule = function(_, b) {
        if (typeof _ == "string")
            if (typeof b == "object" && b !== null) {
                if (b.as == null || b.as === "script") {
                    var B = ol(b.as, b.crossOrigin);
                    o.d.M(_, {
                        crossOrigin: B,
                        integrity: typeof b.integrity == "string" ? b.integrity : void 0,
                        nonce: typeof b.nonce == "string" ? b.nonce : void 0
                    })
                }
            } else b == null && o.d.M(_)
    }, Hl.preload = function(_, b) {
        if (typeof _ == "string" && typeof b == "object" && b !== null && typeof b.as == "string") {
            var B = b.as,
                C = ol(B, b.crossOrigin);
            o.d.L(_, B, {
                crossOrigin: C,
                integrity: typeof b.integrity == "string" ? b.integrity : void 0,
                nonce: typeof b.nonce == "string" ? b.nonce : void 0,
                type: typeof b.type == "string" ? b.type : void 0,
                fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0,
                referrerPolicy: typeof b.referrerPolicy == "string" ? b.referrerPolicy : void 0,
                imageSrcSet: typeof b.imageSrcSet == "string" ? b.imageSrcSet : void 0,
                imageSizes: typeof b.imageSizes == "string" ? b.imageSizes : void 0,
                media: typeof b.media == "string" ? b.media : void 0
            })
        }
    }, Hl.preloadModule = function(_, b) {
        if (typeof _ == "string")
            if (b) {
                var B = ol(b.as, b.crossOrigin);
                o.d.m(_, {
                    as: typeof b.as == "string" && b.as !== "script" ? b.as : void 0,
                    crossOrigin: B,
                    integrity: typeof b.integrity == "string" ? b.integrity : void 0
                })
            } else o.d.m(_)
    }, Hl.requestFormReset = function(_) {
        o.d.r(_)
    }, Hl.unstable_batchedUpdates = function(_, b) {
        return _(b)
    }, Hl.useFormState = function(_, b, B) {
        return X.H.useFormState(_, b, B)
    }, Hl.useFormStatus = function() {
        return X.H.useHostTransitionStatus()
    }, Hl.version = "19.2.6", Hl
}
var Ud;

function r0() {
    if (Ud) return yf.exports;
    Ud = 1;

    function T() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(T)
        } catch (N) {
            console.error(N)
        }
    }
    return T(), yf.exports = m0(), yf.exports
}
var Hd;

function v0() {
    if (Hd) return zu;
    Hd = 1;
    var T = d0(),
        N = pf(),
        E = r0();

    function o(l) {
        var t = "https://react.dev/errors/" + l;
        if (1 < arguments.length) {
            t += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var a = 2; a < arguments.length; a++) t += "&args[]=" + encodeURIComponent(arguments[a])
        }
        return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }

    function x(l) {
        return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11)
    }

    function D(l) {
        var t = l,
            a = l;
        if (l.alternate)
            for (; t.return;) t = t.return;
        else {
            l = t;
            do t = l, (t.flags & 4098) !== 0 && (a = t.return), l = t.return; while (l)
        }
        return t.tag === 3 ? a : null
    }

    function X(l) {
        if (l.tag === 13) {
            var t = l.memoizedState;
            if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated
        }
        return null
    }

    function ol(l) {
        if (l.tag === 31) {
            var t = l.memoizedState;
            if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated
        }
        return null
    }

    function _(l) {
        if (D(l) !== l) throw Error(o(188))
    }

    function b(l) {
        var t = l.alternate;
        if (!t) {
            if (t = D(l), t === null) throw Error(o(188));
            return t !== l ? null : l
        }
        for (var a = l, e = t;;) {
            var u = a.return;
            if (u === null) break;
            var n = u.alternate;
            if (n === null) {
                if (e = u.return, e !== null) {
                    a = e;
                    continue
                }
                break
            }
            if (u.child === n.child) {
                for (n = u.child; n;) {
                    if (n === a) return _(u), l;
                    if (n === e) return _(u), t;
                    n = n.sibling
                }
                throw Error(o(188))
            }
            if (a.return !== e.return) a = u, e = n;
            else {
                for (var c = !1, i = u.child; i;) {
                    if (i === a) {
                        c = !0, a = u, e = n;
                        break
                    }
                    if (i === e) {
                        c = !0, e = u, a = n;
                        break
                    }
                    i = i.sibling
                }
                if (!c) {
                    for (i = n.child; i;) {
                        if (i === a) {
                            c = !0, a = n, e = u;
                            break
                        }
                        if (i === e) {
                            c = !0, e = n, a = u;
                            break
                        }
                        i = i.sibling
                    }
                    if (!c) throw Error(o(189))
                }
            }
            if (a.alternate !== e) throw Error(o(190))
        }
        if (a.tag !== 3) throw Error(o(188));
        return a.stateNode.current === a ? l : t
    }

    function B(l) {
        var t = l.tag;
        if (t === 5 || t === 26 || t === 27 || t === 6) return l;
        for (l = l.child; l !== null;) {
            if (t = B(l), t !== null) return t;
            l = l.sibling
        }
        return null
    }
    var C = Object.assign,
        hl = Symbol.for("react.element"),
        Wl = Symbol.for("react.transitional.element"),
        Bl = Symbol.for("react.portal"),
        Cl = Symbol.for("react.fragment"),
        Ot = Symbol.for("react.strict_mode"),
        $l = Symbol.for("react.profiler"),
        Wt = Symbol.for("react.consumer"),
        Ul = Symbol.for("react.context"),
        it = Symbol.for("react.forward_ref"),
        pt = Symbol.for("react.suspense"),
        Yl = Symbol.for("react.suspense_list"),
        $ = Symbol.for("react.memo"),
        Gl = Symbol.for("react.lazy"),
        jt = Symbol.for("react.activity"),
        Za = Symbol.for("react.memo_cache_sentinel"),
        At = Symbol.iterator;

    function Xl(l) {
        return l === null || typeof l != "object" ? null : (l = At && l[At] || l["@@iterator"], typeof l == "function" ? l : null)
    }
    var za = Symbol.for("react.client.reference");

    function Nt(l) {
        if (l == null) return null;
        if (typeof l == "function") return l.$$typeof === za ? null : l.displayName || l.name || null;
        if (typeof l == "string") return l;
        switch (l) {
            case Cl:
                return "Fragment";
            case $l:
                return "Profiler";
            case Ot:
                return "StrictMode";
            case pt:
                return "Suspense";
            case Yl:
                return "SuspenseList";
            case jt:
                return "Activity"
        }
        if (typeof l == "object") switch (l.$$typeof) {
            case Bl:
                return "Portal";
            case Ul:
                return l.displayName || "Context";
            case Wt:
                return (l._context.displayName || "Context") + ".Consumer";
            case it:
                var t = l.render;
                return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
            case $:
                return t = l.displayName || null, t !== null ? t : Nt(l.type) || "Memo";
            case Gl:
                t = l._payload, l = l._init;
                try {
                    return Nt(l(t))
                } catch {}
        }
        return null
    }
    var bt = Array.isArray,
        z = N.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
        M = E.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
        G = {
            pending: !1,
            data: null,
            method: null,
            action: null
        },
        ul = [],
        fl = -1;

    function d(l) {
        return {
            current: l
        }
    }

    function A(l) {
        0 > fl || (l.current = ul[fl], ul[fl] = null, fl--)
    }

    function O(l, t) {
        fl++, ul[fl] = l.current, l.current = t
    }
    var H = d(null),
        Z = d(null),
        K = d(null),
        tl = d(null);

    function Rl(l, t) {
        switch (O(K, t), O(Z, l), O(H, null), t.nodeType) {
            case 9:
            case 11:
                l = (l = t.documentElement) && (l = l.namespaceURI) ? kh(l) : 0;
                break;
            default:
                if (l = t.tagName, t = t.namespaceURI) t = kh(t), l = Wh(t, l);
                else switch (l) {
                    case "svg":
                        l = 1;
                        break;
                    case "math":
                        l = 2;
                        break;
                    default:
                        l = 0
                }
        }
        A(H), O(H, l)
    }

    function gl() {
        A(H), A(Z), A(K)
    }

    function xe(l) {
        l.memoizedState !== null && O(tl, l);
        var t = H.current,
            a = Wh(t, l.type);
        t !== a && (O(Z, l), O(H, a))
    }

    function ju(l) {
        Z.current === l && (A(H), A(Z)), tl.current === l && (A(tl), yu._currentValue = G)
    }
    var Jn, jf;

    function pa(l) {
        if (Jn === void 0) try {
            throw Error()
        } catch (a) {
            var t = a.stack.trim().match(/\n( *(at )?)/);
            Jn = t && t[1] || "", jf = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : ""
        }
        return `
` + Jn + l + jf
    }
    var wn = !1;

    function kn(l, t) {
        if (!l || wn) return "";
        wn = !0;
        var a = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var e = {
                DetermineComponentFrameRoot: function() {
                    try {
                        if (t) {
                            var j = function() {
                                throw Error()
                            };
                            if (Object.defineProperty(j.prototype, "props", {
                                    set: function() {
                                        throw Error()
                                    }
                                }), typeof Reflect == "object" && Reflect.construct) {
                                try {
                                    Reflect.construct(j, [])
                                } catch (g) {
                                    var y = g
                                }
                                Reflect.construct(l, [], j)
                            } else {
                                try {
                                    j.call()
                                } catch (g) {
                                    y = g
                                }
                                l.call(j.prototype)
                            }
                        } else {
                            try {
                                throw Error()
                            } catch (g) {
                                y = g
                            }(j = l()) && typeof j.catch == "function" && j.catch(function() {})
                        }
                    } catch (g) {
                        if (g && y && typeof g.stack == "string") return [g.stack, y.stack]
                    }
                    return [null, null]
                }
            };
            e.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var u = Object.getOwnPropertyDescriptor(e.DetermineComponentFrameRoot, "name");
            u && u.configurable && Object.defineProperty(e.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot"
            });
            var n = e.DetermineComponentFrameRoot(),
                c = n[0],
                i = n[1];
            if (c && i) {
                var s = c.split(`
`),
                    v = i.split(`
`);
                for (u = e = 0; e < s.length && !s[e].includes("DetermineComponentFrameRoot");) e++;
                for (; u < v.length && !v[u].includes("DetermineComponentFrameRoot");) u++;
                if (e === s.length || u === v.length)
                    for (e = s.length - 1, u = v.length - 1; 1 <= e && 0 <= u && s[e] !== v[u];) u--;
                for (; 1 <= e && 0 <= u; e--, u--)
                    if (s[e] !== v[u]) {
                        if (e !== 1 || u !== 1)
                            do
                                if (e--, u--, 0 > u || s[e] !== v[u]) {
                                    var S = `
` + s[e].replace(" at new ", " at ");
                                    return l.displayName && S.includes("<anonymous>") && (S = S.replace("<anonymous>", l.displayName)), S
                                } while (1 <= e && 0 <= u);
                        break
                    }
            }
        } finally {
            wn = !1, Error.prepareStackTrace = a
        }
        return (a = l ? l.displayName || l.name : "") ? pa(a) : ""
    }

    function Gd(l, t) {
        switch (l.tag) {
            case 26:
            case 27:
            case 5:
                return pa(l.type);
            case 16:
                return pa("Lazy");
            case 13:
                return l.child !== t && t !== null ? pa("Suspense Fallback") : pa("Suspense");
            case 19:
                return pa("SuspenseList");
            case 0:
            case 15:
                return kn(l.type, !1);
            case 11:
                return kn(l.type.render, !1);
            case 1:
                return kn(l.type, !0);
            case 31:
                return pa("Activity");
            default:
                return ""
        }
    }

    function Af(l) {
        try {
            var t = "",
                a = null;
            do t += Gd(l, a), a = l, l = l.return; while (l);
            return t
        } catch (e) {
            return `
Error generating stack: ` + e.message + `
` + e.stack
        }
    }
    var Wn = Object.prototype.hasOwnProperty,
        $n = T.unstable_scheduleCallback,
        Fn = T.unstable_cancelCallback,
        Xd = T.unstable_shouldYield,
        Qd = T.unstable_requestPaint,
        Fl = T.unstable_now,
        Zd = T.unstable_getCurrentPriorityLevel,
        _f = T.unstable_ImmediatePriority,
        Ef = T.unstable_UserBlockingPriority,
        Au = T.unstable_NormalPriority,
        Vd = T.unstable_LowPriority,
        xf = T.unstable_IdlePriority,
        Ld = T.log,
        Kd = T.unstable_setDisableYieldValue,
        Me = null,
        Il = null;

    function $t(l) {
        if (typeof Ld == "function" && Kd(l), Il && typeof Il.setStrictMode == "function") try {
            Il.setStrictMode(Me, l)
        } catch {}
    }
    var Pl = Math.clz32 ? Math.clz32 : kd,
        Jd = Math.log,
        wd = Math.LN2;

    function kd(l) {
        return l >>>= 0, l === 0 ? 32 : 31 - (Jd(l) / wd | 0) | 0
    }
    var _u = 256,
        Eu = 262144,
        xu = 4194304;

    function ja(l) {
        var t = l & 42;
        if (t !== 0) return t;
        switch (l & -l) {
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
                return l & 261888;
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
                return l & 3932160;
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
                return l & 62914560;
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
                return l
        }
    }

    function Mu(l, t, a) {
        var e = l.pendingLanes;
        if (e === 0) return 0;
        var u = 0,
            n = l.suspendedLanes,
            c = l.pingedLanes;
        l = l.warmLanes;
        var i = e & 134217727;
        return i !== 0 ? (e = i & ~n, e !== 0 ? u = ja(e) : (c &= i, c !== 0 ? u = ja(c) : a || (a = i & ~l, a !== 0 && (u = ja(a))))) : (i = e & ~n, i !== 0 ? u = ja(i) : c !== 0 ? u = ja(c) : a || (a = e & ~l, a !== 0 && (u = ja(a)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, a = t & -t, n >= a || n === 32 && (a & 4194048) !== 0) ? t : u
    }

    function Oe(l, t) {
        return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0
    }

    function Wd(l, t) {
        switch (l) {
            case 1:
            case 2:
            case 4:
            case 8:
            case 64:
                return t + 250;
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
                return t + 5e3;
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
                return -1
        }
    }

    function Mf() {
        var l = xu;
        return xu <<= 1, (xu & 62914560) === 0 && (xu = 4194304), l
    }

    function In(l) {
        for (var t = [], a = 0; 31 > a; a++) t.push(l);
        return t
    }

    function Ne(l, t) {
        l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0)
    }

    function $d(l, t, a, e, u, n) {
        var c = l.pendingLanes;
        l.pendingLanes = a, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= a, l.entangledLanes &= a, l.errorRecoveryDisabledLanes &= a, l.shellSuspendCounter = 0;
        var i = l.entanglements,
            s = l.expirationTimes,
            v = l.hiddenUpdates;
        for (a = c & ~a; 0 < a;) {
            var S = 31 - Pl(a),
                j = 1 << S;
            i[S] = 0, s[S] = -1;
            var y = v[S];
            if (y !== null)
                for (v[S] = null, S = 0; S < y.length; S++) {
                    var g = y[S];
                    g !== null && (g.lane &= -536870913)
                }
            a &= ~j
        }
        e !== 0 && Of(l, e, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(c & ~t))
    }

    function Of(l, t, a) {
        l.pendingLanes |= t, l.suspendedLanes &= ~t;
        var e = 31 - Pl(t);
        l.entangledLanes |= t, l.entanglements[e] = l.entanglements[e] | 1073741824 | a & 261930
    }

    function Nf(l, t) {
        var a = l.entangledLanes |= t;
        for (l = l.entanglements; a;) {
            var e = 31 - Pl(a),
                u = 1 << e;
            u & t | l[e] & t && (l[e] |= t), a &= ~u
        }
    }

    function Df(l, t) {
        var a = t & -t;
        return a = (a & 42) !== 0 ? 1 : Pn(a), (a & (l.suspendedLanes | t)) !== 0 ? 0 : a
    }

    function Pn(l) {
        switch (l) {
            case 2:
                l = 1;
                break;
            case 8:
                l = 4;
                break;
            case 32:
                l = 16;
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
                l = 128;
                break;
            case 268435456:
                l = 134217728;
                break;
            default:
                l = 0
        }
        return l
    }

    function lc(l) {
        return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
    }

    function Uf() {
        var l = M.p;
        return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : bd(l.type))
    }

    function Hf(l, t) {
        var a = M.p;
        try {
            return M.p = l, t()
        } finally {
            M.p = a
        }
    }
    var Ft = Math.random().toString(36).slice(2),
        xl = "__reactFiber$" + Ft,
        Ql = "__reactProps$" + Ft,
        Va = "__reactContainer$" + Ft,
        tc = "__reactEvents$" + Ft,
        Fd = "__reactListeners$" + Ft,
        Id = "__reactHandles$" + Ft,
        Cf = "__reactResources$" + Ft,
        De = "__reactMarker$" + Ft;

    function ac(l) {
        delete l[xl], delete l[Ql], delete l[tc], delete l[Fd], delete l[Id]
    }

    function La(l) {
        var t = l[xl];
        if (t) return t;
        for (var a = l.parentNode; a;) {
            if (t = a[Va] || a[xl]) {
                if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
                    for (l = ad(l); l !== null;) {
                        if (a = l[xl]) return a;
                        l = ad(l)
                    }
                return t
            }
            l = a, a = l.parentNode
        }
        return null
    }

    function Ka(l) {
        if (l = l[xl] || l[Va]) {
            var t = l.tag;
            if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return l
        }
        return null
    }

    function Ue(l) {
        var t = l.tag;
        if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
        throw Error(o(33))
    }

    function Ja(l) {
        var t = l[Cf];
        return t || (t = l[Cf] = {
            hoistableStyles: new Map,
            hoistableScripts: new Map
        }), t
    }

    function _l(l) {
        l[De] = !0
    }
    var Rf = new Set,
        qf = {};

    function Aa(l, t) {
        wa(l, t), wa(l + "Capture", t)
    }

    function wa(l, t) {
        for (qf[l] = t, l = 0; l < t.length; l++) Rf.add(t[l])
    }
    var Pd = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),
        Bf = {},
        Yf = {};

    function lm(l) {
        return Wn.call(Yf, l) ? !0 : Wn.call(Bf, l) ? !1 : Pd.test(l) ? Yf[l] = !0 : (Bf[l] = !0, !1)
    }

    function Ou(l, t, a) {
        if (lm(t))
            if (a === null) l.removeAttribute(t);
            else {
                switch (typeof a) {
                    case "undefined":
                    case "function":
                    case "symbol":
                        l.removeAttribute(t);
                        return;
                    case "boolean":
                        var e = t.toLowerCase().slice(0, 5);
                        if (e !== "data-" && e !== "aria-") {
                            l.removeAttribute(t);
                            return
                        }
                }
                l.setAttribute(t, "" + a)
            }
    }

    function Nu(l, t, a) {
        if (a === null) l.removeAttribute(t);
        else {
            switch (typeof a) {
                case "undefined":
                case "function":
                case "symbol":
                case "boolean":
                    l.removeAttribute(t);
                    return
            }
            l.setAttribute(t, "" + a)
        }
    }

    function Dt(l, t, a, e) {
        if (e === null) l.removeAttribute(a);
        else {
            switch (typeof e) {
                case "undefined":
                case "function":
                case "symbol":
                case "boolean":
                    l.removeAttribute(a);
                    return
            }
            l.setAttributeNS(t, a, "" + e)
        }
    }

    function ft(l) {
        switch (typeof l) {
            case "bigint":
            case "boolean":
            case "number":
            case "string":
            case "undefined":
                return l;
            case "object":
                return l;
            default:
                return ""
        }
    }

    function Gf(l) {
        var t = l.type;
        return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
    }

    function tm(l, t, a) {
        var e = Object.getOwnPropertyDescriptor(l.constructor.prototype, t);
        if (!l.hasOwnProperty(t) && typeof e < "u" && typeof e.get == "function" && typeof e.set == "function") {
            var u = e.get,
                n = e.set;
            return Object.defineProperty(l, t, {
                configurable: !0,
                get: function() {
                    return u.call(this)
                },
                set: function(c) {
                    a = "" + c, n.call(this, c)
                }
            }), Object.defineProperty(l, t, {
                enumerable: e.enumerable
            }), {
                getValue: function() {
                    return a
                },
                setValue: function(c) {
                    a = "" + c
                },
                stopTracking: function() {
                    l._valueTracker = null, delete l[t]
                }
            }
        }
    }

    function ec(l) {
        if (!l._valueTracker) {
            var t = Gf(l) ? "checked" : "value";
            l._valueTracker = tm(l, t, "" + l[t])
        }
    }

    function Xf(l) {
        if (!l) return !1;
        var t = l._valueTracker;
        if (!t) return !0;
        var a = t.getValue(),
            e = "";
        return l && (e = Gf(l) ? l.checked ? "true" : "false" : l.value), l = e, l !== a ? (t.setValue(l), !0) : !1
    }

    function Du(l) {
        if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
        try {
            return l.activeElement || l.body
        } catch {
            return l.body
        }
    }
    var am = /[\n"\\]/g;

    function st(l) {
        return l.replace(am, function(t) {
            return "\\" + t.charCodeAt(0).toString(16) + " "
        })
    }

    function uc(l, t, a, e, u, n, c, i) {
        l.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.type = c : l.removeAttribute("type"), t != null ? c === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + ft(t)) : l.value !== "" + ft(t) && (l.value = "" + ft(t)) : c !== "submit" && c !== "reset" || l.removeAttribute("value"), t != null ? nc(l, c, ft(t)) : a != null ? nc(l, c, ft(a)) : e != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.name = "" + ft(i) : l.removeAttribute("name")
    }

    function Qf(l, t, a, e, u, n, c, i) {
        if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || a != null) {
            if (!(n !== "submit" && n !== "reset" || t != null)) {
                ec(l);
                return
            }
            a = a != null ? "" + ft(a) : "", t = t != null ? "" + ft(t) : a, i || t === l.value || (l.value = t), l.defaultValue = t
        }
        e = e ?? u, e = typeof e != "function" && typeof e != "symbol" && !!e, l.checked = i ? l.checked : !!e, l.defaultChecked = !!e, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (l.name = c), ec(l)
    }

    function nc(l, t, a) {
        t === "number" && Du(l.ownerDocument) === l || l.defaultValue === "" + a || (l.defaultValue = "" + a)
    }

    function ka(l, t, a, e) {
        if (l = l.options, t) {
            t = {};
            for (var u = 0; u < a.length; u++) t["$" + a[u]] = !0;
            for (a = 0; a < l.length; a++) u = t.hasOwnProperty("$" + l[a].value), l[a].selected !== u && (l[a].selected = u), u && e && (l[a].defaultSelected = !0)
        } else {
            for (a = "" + ft(a), t = null, u = 0; u < l.length; u++) {
                if (l[u].value === a) {
                    l[u].selected = !0, e && (l[u].defaultSelected = !0);
                    return
                }
                t !== null || l[u].disabled || (t = l[u])
            }
            t !== null && (t.selected = !0)
        }
    }

    function Zf(l, t, a) {
        if (t != null && (t = "" + ft(t), t !== l.value && (l.value = t), a == null)) {
            l.defaultValue !== t && (l.defaultValue = t);
            return
        }
        l.defaultValue = a != null ? "" + ft(a) : ""
    }

    function Vf(l, t, a, e) {
        if (t == null) {
            if (e != null) {
                if (a != null) throw Error(o(92));
                if (bt(e)) {
                    if (1 < e.length) throw Error(o(93));
                    e = e[0]
                }
                a = e
            }
            a == null && (a = ""), t = a
        }
        a = ft(t), l.defaultValue = a, e = l.textContent, e === a && e !== "" && e !== null && (l.value = e), ec(l)
    }

    function Wa(l, t) {
        if (t) {
            var a = l.firstChild;
            if (a && a === l.lastChild && a.nodeType === 3) {
                a.nodeValue = t;
                return
            }
        }
        l.textContent = t
    }
    var em = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));

    function Lf(l, t, a) {
        var e = t.indexOf("--") === 0;
        a == null || typeof a == "boolean" || a === "" ? e ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : e ? l.setProperty(t, a) : typeof a != "number" || a === 0 || em.has(t) ? t === "float" ? l.cssFloat = a : l[t] = ("" + a).trim() : l[t] = a + "px"
    }

    function Kf(l, t, a) {
        if (t != null && typeof t != "object") throw Error(o(62));
        if (l = l.style, a != null) {
            for (var e in a) !a.hasOwnProperty(e) || t != null && t.hasOwnProperty(e) || (e.indexOf("--") === 0 ? l.setProperty(e, "") : e === "float" ? l.cssFloat = "" : l[e] = "");
            for (var u in t) e = t[u], t.hasOwnProperty(u) && a[u] !== e && Lf(l, u, e)
        } else
            for (var n in t) t.hasOwnProperty(n) && Lf(l, n, t[n])
    }

    function cc(l) {
        if (l.indexOf("-") === -1) return !1;
        switch (l) {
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
                return !0
        }
    }
    var um = new Map([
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
        ]),
        nm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;

    function Uu(l) {
        return nm.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l
    }

    function Ut() {}
    var ic = null;

    function fc(l) {
        return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l
    }
    var $a = null,
        Fa = null;

    function Jf(l) {
        var t = Ka(l);
        if (t && (l = t.stateNode)) {
            var a = l[Ql] || null;
            l: switch (l = t.stateNode, t.type) {
                case "input":
                    if (uc(l, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name), t = a.name, a.type === "radio" && t != null) {
                        for (a = l; a.parentNode;) a = a.parentNode;
                        for (a = a.querySelectorAll('input[name="' + st("" + t) + '"][type="radio"]'), t = 0; t < a.length; t++) {
                            var e = a[t];
                            if (e !== l && e.form === l.form) {
                                var u = e[Ql] || null;
                                if (!u) throw Error(o(90));
                                uc(e, u.value, u.defaultValue, u.defaultValue, u.checked, u.defaultChecked, u.type, u.name)
                            }
                        }
                        for (t = 0; t < a.length; t++) e = a[t], e.form === l.form && Xf(e)
                    }
                    break l;
                case "textarea":
                    Zf(l, a.value, a.defaultValue);
                    break l;
                case "select":
                    t = a.value, t != null && ka(l, !!a.multiple, t, !1)
            }
        }
    }
    var sc = !1;

    function wf(l, t, a) {
        if (sc) return l(t, a);
        sc = !0;
        try {
            var e = l(t);
            return e
        } finally {
            if (sc = !1, ($a !== null || Fa !== null) && (Tn(), $a && (t = $a, l = Fa, Fa = $a = null, Jf(t), l)))
                for (t = 0; t < l.length; t++) Jf(l[t])
        }
    }

    function He(l, t) {
        var a = l.stateNode;
        if (a === null) return null;
        var e = a[Ql] || null;
        if (e === null) return null;
        a = e[t];
        l: switch (t) {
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
                (e = !e.disabled) || (l = l.type, e = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !e;
                break l;
            default:
                l = !1
        }
        if (l) return null;
        if (a && typeof a != "function") throw Error(o(231, t, typeof a));
        return a
    }
    var Ht = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
        oc = !1;
    if (Ht) try {
        var Ce = {};
        Object.defineProperty(Ce, "passive", {
            get: function() {
                oc = !0
            }
        }), window.addEventListener("test", Ce, Ce), window.removeEventListener("test", Ce, Ce)
    } catch {
        oc = !1
    }
    var It = null,
        hc = null,
        Hu = null;

    function kf() {
        if (Hu) return Hu;
        var l, t = hc,
            a = t.length,
            e, u = "value" in It ? It.value : It.textContent,
            n = u.length;
        for (l = 0; l < a && t[l] === u[l]; l++);
        var c = a - l;
        for (e = 1; e <= c && t[a - e] === u[n - e]; e++);
        return Hu = u.slice(l, 1 < e ? 1 - e : void 0)
    }

    function Cu(l) {
        var t = l.keyCode;
        return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0
    }

    function Ru() {
        return !0
    }

    function Wf() {
        return !1
    }

    function Zl(l) {
        function t(a, e, u, n, c) {
            this._reactName = a, this._targetInst = u, this.type = e, this.nativeEvent = n, this.target = c, this.currentTarget = null;
            for (var i in l) l.hasOwnProperty(i) && (a = l[i], this[i] = a ? a(n) : n[i]);
            return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? Ru : Wf, this.isPropagationStopped = Wf, this
        }
        return C(t.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var a = this.nativeEvent;
                a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Ru)
            },
            stopPropagation: function() {
                var a = this.nativeEvent;
                a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Ru)
            },
            persist: function() {},
            isPersistent: Ru
        }), t
    }
    var _a = {
            eventPhase: 0,
            bubbles: 0,
            cancelable: 0,
            timeStamp: function(l) {
                return l.timeStamp || Date.now()
            },
            defaultPrevented: 0,
            isTrusted: 0
        },
        qu = Zl(_a),
        Re = C({}, _a, {
            view: 0,
            detail: 0
        }),
        cm = Zl(Re),
        dc, mc, qe, Bu = C({}, Re, {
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
            getModifierState: vc,
            button: 0,
            buttons: 0,
            relatedTarget: function(l) {
                return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget
            },
            movementX: function(l) {
                return "movementX" in l ? l.movementX : (l !== qe && (qe && l.type === "mousemove" ? (dc = l.screenX - qe.screenX, mc = l.screenY - qe.screenY) : mc = dc = 0, qe = l), dc)
            },
            movementY: function(l) {
                return "movementY" in l ? l.movementY : mc
            }
        }),
        $f = Zl(Bu),
        im = C({}, Bu, {
            dataTransfer: 0
        }),
        fm = Zl(im),
        sm = C({}, Re, {
            relatedTarget: 0
        }),
        rc = Zl(sm),
        om = C({}, _a, {
            animationName: 0,
            elapsedTime: 0,
            pseudoElement: 0
        }),
        hm = Zl(om),
        dm = C({}, _a, {
            clipboardData: function(l) {
                return "clipboardData" in l ? l.clipboardData : window.clipboardData
            }
        }),
        mm = Zl(dm),
        rm = C({}, _a, {
            data: 0
        }),
        Ff = Zl(rm),
        vm = {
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
        },
        ym = {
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
        },
        gm = {
            Alt: "altKey",
            Control: "ctrlKey",
            Meta: "metaKey",
            Shift: "shiftKey"
        };

    function bm(l) {
        var t = this.nativeEvent;
        return t.getModifierState ? t.getModifierState(l) : (l = gm[l]) ? !!t[l] : !1
    }

    function vc() {
        return bm
    }
    var Sm = C({}, Re, {
            key: function(l) {
                if (l.key) {
                    var t = vm[l.key] || l.key;
                    if (t !== "Unidentified") return t
                }
                return l.type === "keypress" ? (l = Cu(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? ym[l.keyCode] || "Unidentified" : ""
            },
            code: 0,
            location: 0,
            ctrlKey: 0,
            shiftKey: 0,
            altKey: 0,
            metaKey: 0,
            repeat: 0,
            locale: 0,
            getModifierState: vc,
            charCode: function(l) {
                return l.type === "keypress" ? Cu(l) : 0
            },
            keyCode: function(l) {
                return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0
            },
            which: function(l) {
                return l.type === "keypress" ? Cu(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0
            }
        }),
        Tm = Zl(Sm),
        zm = C({}, Bu, {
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
        }),
        If = Zl(zm),
        pm = C({}, Re, {
            touches: 0,
            targetTouches: 0,
            changedTouches: 0,
            altKey: 0,
            metaKey: 0,
            ctrlKey: 0,
            shiftKey: 0,
            getModifierState: vc
        }),
        jm = Zl(pm),
        Am = C({}, _a, {
            propertyName: 0,
            elapsedTime: 0,
            pseudoElement: 0
        }),
        _m = Zl(Am),
        Em = C({}, Bu, {
            deltaX: function(l) {
                return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0
            },
            deltaY: function(l) {
                return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0
            },
            deltaZ: 0,
            deltaMode: 0
        }),
        xm = Zl(Em),
        Mm = C({}, _a, {
            newState: 0,
            oldState: 0
        }),
        Om = Zl(Mm),
        Nm = [9, 13, 27, 32],
        yc = Ht && "CompositionEvent" in window,
        Be = null;
    Ht && "documentMode" in document && (Be = document.documentMode);
    var Dm = Ht && "TextEvent" in window && !Be,
        Pf = Ht && (!yc || Be && 8 < Be && 11 >= Be),
        ls = " ",
        ts = !1;

    function as(l, t) {
        switch (l) {
            case "keyup":
                return Nm.indexOf(t.keyCode) !== -1;
            case "keydown":
                return t.keyCode !== 229;
            case "keypress":
            case "mousedown":
            case "focusout":
                return !0;
            default:
                return !1
        }
    }

    function es(l) {
        return l = l.detail, typeof l == "object" && "data" in l ? l.data : null
    }
    var Ia = !1;

    function Um(l, t) {
        switch (l) {
            case "compositionend":
                return es(t);
            case "keypress":
                return t.which !== 32 ? null : (ts = !0, ls);
            case "textInput":
                return l = t.data, l === ls && ts ? null : l;
            default:
                return null
        }
    }

    function Hm(l, t) {
        if (Ia) return l === "compositionend" || !yc && as(l, t) ? (l = kf(), Hu = hc = It = null, Ia = !1, l) : null;
        switch (l) {
            case "paste":
                return null;
            case "keypress":
                if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                    if (t.char && 1 < t.char.length) return t.char;
                    if (t.which) return String.fromCharCode(t.which)
                }
                return null;
            case "compositionend":
                return Pf && t.locale !== "ko" ? null : t.data;
            default:
                return null
        }
    }
    var Cm = {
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

    function us(l) {
        var t = l && l.nodeName && l.nodeName.toLowerCase();
        return t === "input" ? !!Cm[l.type] : t === "textarea"
    }

    function ns(l, t, a, e) {
        $a ? Fa ? Fa.push(e) : Fa = [e] : $a = e, t = xn(t, "onChange"), 0 < t.length && (a = new qu("onChange", "change", null, a, e), l.push({
            event: a,
            listeners: t
        }))
    }
    var Ye = null,
        Ge = null;

    function Rm(l) {
        Zh(l, 0)
    }

    function Yu(l) {
        var t = Ue(l);
        if (Xf(t)) return l
    }

    function cs(l, t) {
        if (l === "change") return t
    }
    var is = !1;
    if (Ht) {
        var gc;
        if (Ht) {
            var bc = "oninput" in document;
            if (!bc) {
                var fs = document.createElement("div");
                fs.setAttribute("oninput", "return;"), bc = typeof fs.oninput == "function"
            }
            gc = bc
        } else gc = !1;
        is = gc && (!document.documentMode || 9 < document.documentMode)
    }

    function ss() {
        Ye && (Ye.detachEvent("onpropertychange", os), Ge = Ye = null)
    }

    function os(l) {
        if (l.propertyName === "value" && Yu(Ge)) {
            var t = [];
            ns(t, Ge, l, fc(l)), wf(Rm, t)
        }
    }

    function qm(l, t, a) {
        l === "focusin" ? (ss(), Ye = t, Ge = a, Ye.attachEvent("onpropertychange", os)) : l === "focusout" && ss()
    }

    function Bm(l) {
        if (l === "selectionchange" || l === "keyup" || l === "keydown") return Yu(Ge)
    }

    function Ym(l, t) {
        if (l === "click") return Yu(t)
    }

    function Gm(l, t) {
        if (l === "input" || l === "change") return Yu(t)
    }

    function Xm(l, t) {
        return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t
    }
    var lt = typeof Object.is == "function" ? Object.is : Xm;

    function Xe(l, t) {
        if (lt(l, t)) return !0;
        if (typeof l != "object" || l === null || typeof t != "object" || t === null) return !1;
        var a = Object.keys(l),
            e = Object.keys(t);
        if (a.length !== e.length) return !1;
        for (e = 0; e < a.length; e++) {
            var u = a[e];
            if (!Wn.call(t, u) || !lt(l[u], t[u])) return !1
        }
        return !0
    }

    function hs(l) {
        for (; l && l.firstChild;) l = l.firstChild;
        return l
    }

    function ds(l, t) {
        var a = hs(l);
        l = 0;
        for (var e; a;) {
            if (a.nodeType === 3) {
                if (e = l + a.textContent.length, l <= t && e >= t) return {
                    node: a,
                    offset: t - l
                };
                l = e
            }
            l: {
                for (; a;) {
                    if (a.nextSibling) {
                        a = a.nextSibling;
                        break l
                    }
                    a = a.parentNode
                }
                a = void 0
            }
            a = hs(a)
        }
    }

    function ms(l, t) {
        return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ms(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1
    }

    function rs(l) {
        l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
        for (var t = Du(l.document); t instanceof l.HTMLIFrameElement;) {
            try {
                var a = typeof t.contentWindow.location.href == "string"
            } catch {
                a = !1
            }
            if (a) l = t.contentWindow;
            else break;
            t = Du(l.document)
        }
        return t
    }

    function Sc(l) {
        var t = l && l.nodeName && l.nodeName.toLowerCase();
        return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true")
    }
    var Qm = Ht && "documentMode" in document && 11 >= document.documentMode,
        Pa = null,
        Tc = null,
        Qe = null,
        zc = !1;

    function vs(l, t, a) {
        var e = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
        zc || Pa == null || Pa !== Du(e) || (e = Pa, "selectionStart" in e && Sc(e) ? e = {
            start: e.selectionStart,
            end: e.selectionEnd
        } : (e = (e.ownerDocument && e.ownerDocument.defaultView || window).getSelection(), e = {
            anchorNode: e.anchorNode,
            anchorOffset: e.anchorOffset,
            focusNode: e.focusNode,
            focusOffset: e.focusOffset
        }), Qe && Xe(Qe, e) || (Qe = e, e = xn(Tc, "onSelect"), 0 < e.length && (t = new qu("onSelect", "select", null, t, a), l.push({
            event: t,
            listeners: e
        }), t.target = Pa)))
    }

    function Ea(l, t) {
        var a = {};
        return a[l.toLowerCase()] = t.toLowerCase(), a["Webkit" + l] = "webkit" + t, a["Moz" + l] = "moz" + t, a
    }
    var le = {
            animationend: Ea("Animation", "AnimationEnd"),
            animationiteration: Ea("Animation", "AnimationIteration"),
            animationstart: Ea("Animation", "AnimationStart"),
            transitionrun: Ea("Transition", "TransitionRun"),
            transitionstart: Ea("Transition", "TransitionStart"),
            transitioncancel: Ea("Transition", "TransitionCancel"),
            transitionend: Ea("Transition", "TransitionEnd")
        },
        pc = {},
        ys = {};
    Ht && (ys = document.createElement("div").style, "AnimationEvent" in window || (delete le.animationend.animation, delete le.animationiteration.animation, delete le.animationstart.animation), "TransitionEvent" in window || delete le.transitionend.transition);

    function xa(l) {
        if (pc[l]) return pc[l];
        if (!le[l]) return l;
        var t = le[l],
            a;
        for (a in t)
            if (t.hasOwnProperty(a) && a in ys) return pc[l] = t[a];
        return l
    }
    var gs = xa("animationend"),
        bs = xa("animationiteration"),
        Ss = xa("animationstart"),
        Zm = xa("transitionrun"),
        Vm = xa("transitionstart"),
        Lm = xa("transitioncancel"),
        Ts = xa("transitionend"),
        zs = new Map,
        jc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    jc.push("scrollEnd");

    function St(l, t) {
        zs.set(l, t), Aa(t, [l])
    }
    var Gu = typeof reportError == "function" ? reportError : function(l) {
            if (typeof window == "object" && typeof window.ErrorEvent == "function") {
                var t = new window.ErrorEvent("error", {
                    bubbles: !0,
                    cancelable: !0,
                    message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
                    error: l
                });
                if (!window.dispatchEvent(t)) return
            } else if (typeof process == "object" && typeof process.emit == "function") {
                process.emit("uncaughtException", l);
                return
            }
            console.error(l)
        },
        ot = [],
        te = 0,
        Ac = 0;

    function Xu() {
        for (var l = te, t = Ac = te = 0; t < l;) {
            var a = ot[t];
            ot[t++] = null;
            var e = ot[t];
            ot[t++] = null;
            var u = ot[t];
            ot[t++] = null;
            var n = ot[t];
            if (ot[t++] = null, e !== null && u !== null) {
                var c = e.pending;
                c === null ? u.next = u : (u.next = c.next, c.next = u), e.pending = u
            }
            n !== 0 && ps(a, u, n)
        }
    }

    function Qu(l, t, a, e) {
        ot[te++] = l, ot[te++] = t, ot[te++] = a, ot[te++] = e, Ac |= e, l.lanes |= e, l = l.alternate, l !== null && (l.lanes |= e)
    }

    function _c(l, t, a, e) {
        return Qu(l, t, a, e), Zu(l)
    }

    function Ma(l, t) {
        return Qu(l, null, null, t), Zu(l)
    }

    function ps(l, t, a) {
        l.lanes |= a;
        var e = l.alternate;
        e !== null && (e.lanes |= a);
        for (var u = !1, n = l.return; n !== null;) n.childLanes |= a, e = n.alternate, e !== null && (e.childLanes |= a), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
        return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - Pl(a), l = n.hiddenUpdates, e = l[u], e === null ? l[u] = [t] : e.push(t), t.lane = a | 536870912), n) : null
    }

    function Zu(l) {
        if (50 < su) throw su = 0, Ci = null, Error(o(185));
        for (var t = l.return; t !== null;) l = t, t = l.return;
        return l.tag === 3 ? l.stateNode : null
    }
    var ae = {};

    function Km(l, t, a, e) {
        this.tag = l, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = e, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
    }

    function tt(l, t, a, e) {
        return new Km(l, t, a, e)
    }

    function Ec(l) {
        return l = l.prototype, !(!l || !l.isReactComponent)
    }

    function Ct(l, t) {
        var a = l.alternate;
        return a === null ? (a = tt(l.tag, t, l.key, l.mode), a.elementType = l.elementType, a.type = l.type, a.stateNode = l.stateNode, a.alternate = l, l.alternate = a) : (a.pendingProps = t, a.type = l.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = l.flags & 65011712, a.childLanes = l.childLanes, a.lanes = l.lanes, a.child = l.child, a.memoizedProps = l.memoizedProps, a.memoizedState = l.memoizedState, a.updateQueue = l.updateQueue, t = l.dependencies, a.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        }, a.sibling = l.sibling, a.index = l.index, a.ref = l.ref, a.refCleanup = l.refCleanup, a
    }

    function js(l, t) {
        l.flags &= 65011714;
        var a = l.alternate;
        return a === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = a.childLanes, l.lanes = a.lanes, l.child = a.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = a.memoizedProps, l.memoizedState = a.memoizedState, l.updateQueue = a.updateQueue, l.type = a.type, t = a.dependencies, l.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        }), l
    }

    function Vu(l, t, a, e, u, n) {
        var c = 0;
        if (e = l, typeof l == "function") Ec(l) && (c = 1);
        else if (typeof l == "string") c = $r(l, a, H.current) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
        else l: switch (l) {
            case jt:
                return l = tt(31, a, t, u), l.elementType = jt, l.lanes = n, l;
            case Cl:
                return Oa(a.children, u, n, t);
            case Ot:
                c = 8, u |= 24;
                break;
            case $l:
                return l = tt(12, a, t, u | 2), l.elementType = $l, l.lanes = n, l;
            case pt:
                return l = tt(13, a, t, u), l.elementType = pt, l.lanes = n, l;
            case Yl:
                return l = tt(19, a, t, u), l.elementType = Yl, l.lanes = n, l;
            default:
                if (typeof l == "object" && l !== null) switch (l.$$typeof) {
                    case Ul:
                        c = 10;
                        break l;
                    case Wt:
                        c = 9;
                        break l;
                    case it:
                        c = 11;
                        break l;
                    case $:
                        c = 14;
                        break l;
                    case Gl:
                        c = 16, e = null;
                        break l
                }
                c = 29, a = Error(o(130, l === null ? "null" : typeof l, "")), e = null
        }
        return t = tt(c, a, t, u), t.elementType = l, t.type = e, t.lanes = n, t
    }

    function Oa(l, t, a, e) {
        return l = tt(7, l, e, t), l.lanes = a, l
    }

    function xc(l, t, a) {
        return l = tt(6, l, null, t), l.lanes = a, l
    }

    function As(l) {
        var t = tt(18, null, null, 0);
        return t.stateNode = l, t
    }

    function Mc(l, t, a) {
        return t = tt(4, l.children !== null ? l.children : [], l.key, t), t.lanes = a, t.stateNode = {
            containerInfo: l.containerInfo,
            pendingChildren: null,
            implementation: l.implementation
        }, t
    }
    var _s = new WeakMap;

    function ht(l, t) {
        if (typeof l == "object" && l !== null) {
            var a = _s.get(l);
            return a !== void 0 ? a : (t = {
                value: l,
                source: t,
                stack: Af(t)
            }, _s.set(l, t), t)
        }
        return {
            value: l,
            source: t,
            stack: Af(t)
        }
    }
    var ee = [],
        ue = 0,
        Lu = null,
        Ze = 0,
        dt = [],
        mt = 0,
        Pt = null,
        _t = 1,
        Et = "";

    function Rt(l, t) {
        ee[ue++] = Ze, ee[ue++] = Lu, Lu = l, Ze = t
    }

    function Es(l, t, a) {
        dt[mt++] = _t, dt[mt++] = Et, dt[mt++] = Pt, Pt = l;
        var e = _t;
        l = Et;
        var u = 32 - Pl(e) - 1;
        e &= ~(1 << u), a += 1;
        var n = 32 - Pl(t) + u;
        if (30 < n) {
            var c = u - u % 5;
            n = (e & (1 << c) - 1).toString(32), e >>= c, u -= c, _t = 1 << 32 - Pl(t) + u | a << u | e, Et = n + l
        } else _t = 1 << n | a << u | e, Et = l
    }

    function Oc(l) {
        l.return !== null && (Rt(l, 1), Es(l, 1, 0))
    }

    function Nc(l) {
        for (; l === Lu;) Lu = ee[--ue], ee[ue] = null, Ze = ee[--ue], ee[ue] = null;
        for (; l === Pt;) Pt = dt[--mt], dt[mt] = null, Et = dt[--mt], dt[mt] = null, _t = dt[--mt], dt[mt] = null
    }

    function xs(l, t) {
        dt[mt++] = _t, dt[mt++] = Et, dt[mt++] = Pt, _t = t.id, Et = t.overflow, Pt = l
    }
    var Ml = null,
        dl = null,
        F = !1,
        la = null,
        rt = !1,
        Dc = Error(o(519));

    function ta(l) {
        var t = Error(o(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
        throw Ve(ht(t, l)), Dc
    }

    function Ms(l) {
        var t = l.stateNode,
            a = l.type,
            e = l.memoizedProps;
        switch (t[xl] = l, t[Ql] = e, a) {
            case "dialog":
                w("cancel", t), w("close", t);
                break;
            case "iframe":
            case "object":
            case "embed":
                w("load", t);
                break;
            case "video":
            case "audio":
                for (a = 0; a < hu.length; a++) w(hu[a], t);
                break;
            case "source":
                w("error", t);
                break;
            case "img":
            case "image":
            case "link":
                w("error", t), w("load", t);
                break;
            case "details":
                w("toggle", t);
                break;
            case "input":
                w("invalid", t), Qf(t, e.value, e.defaultValue, e.checked, e.defaultChecked, e.type, e.name, !0);
                break;
            case "select":
                w("invalid", t);
                break;
            case "textarea":
                w("invalid", t), Vf(t, e.value, e.defaultValue, e.children)
        }
        a = e.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || e.suppressHydrationWarning === !0 || Jh(t.textContent, a) ? (e.popover != null && (w("beforetoggle", t), w("toggle", t)), e.onScroll != null && w("scroll", t), e.onScrollEnd != null && w("scrollend", t), e.onClick != null && (t.onclick = Ut), t = !0) : t = !1, t || ta(l, !0)
    }

    function Os(l) {
        for (Ml = l.return; Ml;) switch (Ml.tag) {
            case 5:
            case 31:
            case 13:
                rt = !1;
                return;
            case 27:
            case 3:
                rt = !0;
                return;
            default:
                Ml = Ml.return
        }
    }

    function ne(l) {
        if (l !== Ml) return !1;
        if (!F) return Os(l), F = !0, !1;
        var t = l.tag,
            a;
        if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = l.type, a = !(a !== "form" && a !== "button") || Wi(l.type, l.memoizedProps)), a = !a), a && dl && ta(l), Os(l), t === 13) {
            if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(317));
            dl = td(l)
        } else if (t === 31) {
            if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(317));
            dl = td(l)
        } else t === 27 ? (t = dl, va(l.type) ? (l = lf, lf = null, dl = l) : dl = t) : dl = Ml ? yt(l.stateNode.nextSibling) : null;
        return !0
    }

    function Na() {
        dl = Ml = null, F = !1
    }

    function Uc() {
        var l = la;
        return l !== null && (Jl === null ? Jl = l : Jl.push.apply(Jl, l), la = null), l
    }

    function Ve(l) {
        la === null ? la = [l] : la.push(l)
    }
    var Hc = d(null),
        Da = null,
        qt = null;

    function aa(l, t, a) {
        O(Hc, t._currentValue), t._currentValue = a
    }

    function Bt(l) {
        l._currentValue = Hc.current, A(Hc)
    }

    function Cc(l, t, a) {
        for (; l !== null;) {
            var e = l.alternate;
            if ((l.childLanes & t) !== t ? (l.childLanes |= t, e !== null && (e.childLanes |= t)) : e !== null && (e.childLanes & t) !== t && (e.childLanes |= t), l === a) break;
            l = l.return
        }
    }

    function Rc(l, t, a, e) {
        var u = l.child;
        for (u !== null && (u.return = l); u !== null;) {
            var n = u.dependencies;
            if (n !== null) {
                var c = u.child;
                n = n.firstContext;
                l: for (; n !== null;) {
                    var i = n;
                    n = u;
                    for (var s = 0; s < t.length; s++)
                        if (i.context === t[s]) {
                            n.lanes |= a, i = n.alternate, i !== null && (i.lanes |= a), Cc(n.return, a, l), e || (c = null);
                            break l
                        } n = i.next
                }
            } else if (u.tag === 18) {
                if (c = u.return, c === null) throw Error(o(341));
                c.lanes |= a, n = c.alternate, n !== null && (n.lanes |= a), Cc(c, a, l), c = null
            } else c = u.child;
            if (c !== null) c.return = u;
            else
                for (c = u; c !== null;) {
                    if (c === l) {
                        c = null;
                        break
                    }
                    if (u = c.sibling, u !== null) {
                        u.return = c.return, c = u;
                        break
                    }
                    c = c.return
                }
            u = c
        }
    }

    function ce(l, t, a, e) {
        l = null;
        for (var u = t, n = !1; u !== null;) {
            if (!n) {
                if ((u.flags & 524288) !== 0) n = !0;
                else if ((u.flags & 262144) !== 0) break
            }
            if (u.tag === 10) {
                var c = u.alternate;
                if (c === null) throw Error(o(387));
                if (c = c.memoizedProps, c !== null) {
                    var i = u.type;
                    lt(u.pendingProps.value, c.value) || (l !== null ? l.push(i) : l = [i])
                }
            } else if (u === tl.current) {
                if (c = u.alternate, c === null) throw Error(o(387));
                c.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(yu) : l = [yu])
            }
            u = u.return
        }
        l !== null && Rc(t, l, a, e), t.flags |= 262144
    }

    function Ku(l) {
        for (l = l.firstContext; l !== null;) {
            if (!lt(l.context._currentValue, l.memoizedValue)) return !0;
            l = l.next
        }
        return !1
    }

    function Ua(l) {
        Da = l, qt = null, l = l.dependencies, l !== null && (l.firstContext = null)
    }

    function Ol(l) {
        return Ns(Da, l)
    }

    function Ju(l, t) {
        return Da === null && Ua(l), Ns(l, t)
    }

    function Ns(l, t) {
        var a = t._currentValue;
        if (t = {
                context: t,
                memoizedValue: a,
                next: null
            }, qt === null) {
            if (l === null) throw Error(o(308));
            qt = t, l.dependencies = {
                lanes: 0,
                firstContext: t
            }, l.flags |= 524288
        } else qt = qt.next = t;
        return a
    }
    var Jm = typeof AbortController < "u" ? AbortController : function() {
            var l = [],
                t = this.signal = {
                    aborted: !1,
                    addEventListener: function(a, e) {
                        l.push(e)
                    }
                };
            this.abort = function() {
                t.aborted = !0, l.forEach(function(a) {
                    return a()
                })
            }
        },
        wm = T.unstable_scheduleCallback,
        km = T.unstable_NormalPriority,
        Tl = {
            $$typeof: Ul,
            Consumer: null,
            Provider: null,
            _currentValue: null,
            _currentValue2: null,
            _threadCount: 0
        };

    function qc() {
        return {
            controller: new Jm,
            data: new Map,
            refCount: 0
        }
    }

    function Le(l) {
        l.refCount--, l.refCount === 0 && wm(km, function() {
            l.controller.abort()
        })
    }
    var Ke = null,
        Bc = 0,
        ie = 0,
        fe = null;

    function Wm(l, t) {
        if (Ke === null) {
            var a = Ke = [];
            Bc = 0, ie = Xi(), fe = {
                status: "pending",
                value: void 0,
                then: function(e) {
                    a.push(e)
                }
            }
        }
        return Bc++, t.then(Ds, Ds), t
    }

    function Ds() {
        if (--Bc === 0 && Ke !== null) {
            fe !== null && (fe.status = "fulfilled");
            var l = Ke;
            Ke = null, ie = 0, fe = null;
            for (var t = 0; t < l.length; t++)(0, l[t])()
        }
    }

    function $m(l, t) {
        var a = [],
            e = {
                status: "pending",
                value: null,
                reason: null,
                then: function(u) {
                    a.push(u)
                }
            };
        return l.then(function() {
            e.status = "fulfilled", e.value = t;
            for (var u = 0; u < a.length; u++)(0, a[u])(t)
        }, function(u) {
            for (e.status = "rejected", e.reason = u, u = 0; u < a.length; u++)(0, a[u])(void 0)
        }), e
    }
    var Us = z.S;
    z.S = function(l, t) {
        yh = Fl(), typeof t == "object" && t !== null && typeof t.then == "function" && Wm(l, t), Us !== null && Us(l, t)
    };
    var Ha = d(null);

    function Yc() {
        var l = Ha.current;
        return l !== null ? l : sl.pooledCache
    }

    function wu(l, t) {
        t === null ? O(Ha, Ha.current) : O(Ha, t.pool)
    }

    function Hs() {
        var l = Yc();
        return l === null ? null : {
            parent: Tl._currentValue,
            pool: l
        }
    }
    var se = Error(o(460)),
        Gc = Error(o(474)),
        ku = Error(o(542)),
        Wu = {
            then: function() {}
        };

    function Cs(l) {
        return l = l.status, l === "fulfilled" || l === "rejected"
    }

    function Rs(l, t, a) {
        switch (a = l[a], a === void 0 ? l.push(t) : a !== t && (t.then(Ut, Ut), t = a), t.status) {
            case "fulfilled":
                return t.value;
            case "rejected":
                throw l = t.reason, Bs(l), l;
            default:
                if (typeof t.status == "string") t.then(Ut, Ut);
                else {
                    if (l = sl, l !== null && 100 < l.shellSuspendCounter) throw Error(o(482));
                    l = t, l.status = "pending", l.then(function(e) {
                        if (t.status === "pending") {
                            var u = t;
                            u.status = "fulfilled", u.value = e
                        }
                    }, function(e) {
                        if (t.status === "pending") {
                            var u = t;
                            u.status = "rejected", u.reason = e
                        }
                    })
                }
                switch (t.status) {
                    case "fulfilled":
                        return t.value;
                    case "rejected":
                        throw l = t.reason, Bs(l), l
                }
                throw Ra = t, se
        }
    }

    function Ca(l) {
        try {
            var t = l._init;
            return t(l._payload)
        } catch (a) {
            throw a !== null && typeof a == "object" && typeof a.then == "function" ? (Ra = a, se) : a
        }
    }
    var Ra = null;

    function qs() {
        if (Ra === null) throw Error(o(459));
        var l = Ra;
        return Ra = null, l
    }

    function Bs(l) {
        if (l === se || l === ku) throw Error(o(483))
    }
    var oe = null,
        Je = 0;

    function $u(l) {
        var t = Je;
        return Je += 1, oe === null && (oe = []), Rs(oe, l, t)
    }

    function we(l, t) {
        t = t.props.ref, l.ref = t !== void 0 ? t : null
    }

    function Fu(l, t) {
        throw t.$$typeof === hl ? Error(o(525)) : (l = Object.prototype.toString.call(t), Error(o(31, l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l)))
    }

    function Ys(l) {
        function t(m, h) {
            if (l) {
                var r = m.deletions;
                r === null ? (m.deletions = [h], m.flags |= 16) : r.push(h)
            }
        }

        function a(m, h) {
            if (!l) return null;
            for (; h !== null;) t(m, h), h = h.sibling;
            return null
        }

        function e(m) {
            for (var h = new Map; m !== null;) m.key !== null ? h.set(m.key, m) : h.set(m.index, m), m = m.sibling;
            return h
        }

        function u(m, h) {
            return m = Ct(m, h), m.index = 0, m.sibling = null, m
        }

        function n(m, h, r) {
            return m.index = r, l ? (r = m.alternate, r !== null ? (r = r.index, r < h ? (m.flags |= 67108866, h) : r) : (m.flags |= 67108866, h)) : (m.flags |= 1048576, h)
        }

        function c(m) {
            return l && m.alternate === null && (m.flags |= 67108866), m
        }

        function i(m, h, r, p) {
            return h === null || h.tag !== 6 ? (h = xc(r, m.mode, p), h.return = m, h) : (h = u(h, r), h.return = m, h)
        }

        function s(m, h, r, p) {
            var q = r.type;
            return q === Cl ? S(m, h, r.props.children, p, r.key) : h !== null && (h.elementType === q || typeof q == "object" && q !== null && q.$$typeof === Gl && Ca(q) === h.type) ? (h = u(h, r.props), we(h, r), h.return = m, h) : (h = Vu(r.type, r.key, r.props, null, m.mode, p), we(h, r), h.return = m, h)
        }

        function v(m, h, r, p) {
            return h === null || h.tag !== 4 || h.stateNode.containerInfo !== r.containerInfo || h.stateNode.implementation !== r.implementation ? (h = Mc(r, m.mode, p), h.return = m, h) : (h = u(h, r.children || []), h.return = m, h)
        }

        function S(m, h, r, p, q) {
            return h === null || h.tag !== 7 ? (h = Oa(r, m.mode, p, q), h.return = m, h) : (h = u(h, r), h.return = m, h)
        }

        function j(m, h, r) {
            if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint") return h = xc("" + h, m.mode, r), h.return = m, h;
            if (typeof h == "object" && h !== null) {
                switch (h.$$typeof) {
                    case Wl:
                        return r = Vu(h.type, h.key, h.props, null, m.mode, r), we(r, h), r.return = m, r;
                    case Bl:
                        return h = Mc(h, m.mode, r), h.return = m, h;
                    case Gl:
                        return h = Ca(h), j(m, h, r)
                }
                if (bt(h) || Xl(h)) return h = Oa(h, m.mode, r, null), h.return = m, h;
                if (typeof h.then == "function") return j(m, $u(h), r);
                if (h.$$typeof === Ul) return j(m, Ju(m, h), r);
                Fu(m, h)
            }
            return null
        }

        function y(m, h, r, p) {
            var q = h !== null ? h.key : null;
            if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return q !== null ? null : i(m, h, "" + r, p);
            if (typeof r == "object" && r !== null) {
                switch (r.$$typeof) {
                    case Wl:
                        return r.key === q ? s(m, h, r, p) : null;
                    case Bl:
                        return r.key === q ? v(m, h, r, p) : null;
                    case Gl:
                        return r = Ca(r), y(m, h, r, p)
                }
                if (bt(r) || Xl(r)) return q !== null ? null : S(m, h, r, p, null);
                if (typeof r.then == "function") return y(m, h, $u(r), p);
                if (r.$$typeof === Ul) return y(m, h, Ju(m, r), p);
                Fu(m, r)
            }
            return null
        }

        function g(m, h, r, p, q) {
            if (typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint") return m = m.get(r) || null, i(h, m, "" + p, q);
            if (typeof p == "object" && p !== null) {
                switch (p.$$typeof) {
                    case Wl:
                        return m = m.get(p.key === null ? r : p.key) || null, s(h, m, p, q);
                    case Bl:
                        return m = m.get(p.key === null ? r : p.key) || null, v(h, m, p, q);
                    case Gl:
                        return p = Ca(p), g(m, h, r, p, q)
                }
                if (bt(p) || Xl(p)) return m = m.get(r) || null, S(h, m, p, q, null);
                if (typeof p.then == "function") return g(m, h, r, $u(p), q);
                if (p.$$typeof === Ul) return g(m, h, r, Ju(h, p), q);
                Fu(h, p)
            }
            return null
        }

        function U(m, h, r, p) {
            for (var q = null, I = null, R = h, L = h = 0, W = null; R !== null && L < r.length; L++) {
                R.index > L ? (W = R, R = null) : W = R.sibling;
                var P = y(m, R, r[L], p);
                if (P === null) {
                    R === null && (R = W);
                    break
                }
                l && R && P.alternate === null && t(m, R), h = n(P, h, L), I === null ? q = P : I.sibling = P, I = P, R = W
            }
            if (L === r.length) return a(m, R), F && Rt(m, L), q;
            if (R === null) {
                for (; L < r.length; L++) R = j(m, r[L], p), R !== null && (h = n(R, h, L), I === null ? q = R : I.sibling = R, I = R);
                return F && Rt(m, L), q
            }
            for (R = e(R); L < r.length; L++) W = g(R, m, L, r[L], p), W !== null && (l && W.alternate !== null && R.delete(W.key === null ? L : W.key), h = n(W, h, L), I === null ? q = W : I.sibling = W, I = W);
            return l && R.forEach(function(Ta) {
                return t(m, Ta)
            }), F && Rt(m, L), q
        }

        function Y(m, h, r, p) {
            if (r == null) throw Error(o(151));
            for (var q = null, I = null, R = h, L = h = 0, W = null, P = r.next(); R !== null && !P.done; L++, P = r.next()) {
                R.index > L ? (W = R, R = null) : W = R.sibling;
                var Ta = y(m, R, P.value, p);
                if (Ta === null) {
                    R === null && (R = W);
                    break
                }
                l && R && Ta.alternate === null && t(m, R), h = n(Ta, h, L), I === null ? q = Ta : I.sibling = Ta, I = Ta, R = W
            }
            if (P.done) return a(m, R), F && Rt(m, L), q;
            if (R === null) {
                for (; !P.done; L++, P = r.next()) P = j(m, P.value, p), P !== null && (h = n(P, h, L), I === null ? q = P : I.sibling = P, I = P);
                return F && Rt(m, L), q
            }
            for (R = e(R); !P.done; L++, P = r.next()) P = g(R, m, L, P.value, p), P !== null && (l && P.alternate !== null && R.delete(P.key === null ? L : P.key), h = n(P, h, L), I === null ? q = P : I.sibling = P, I = P);
            return l && R.forEach(function(i0) {
                return t(m, i0)
            }), F && Rt(m, L), q
        }

        function il(m, h, r, p) {
            if (typeof r == "object" && r !== null && r.type === Cl && r.key === null && (r = r.props.children), typeof r == "object" && r !== null) {
                switch (r.$$typeof) {
                    case Wl:
                        l: {
                            for (var q = r.key; h !== null;) {
                                if (h.key === q) {
                                    if (q = r.type, q === Cl) {
                                        if (h.tag === 7) {
                                            a(m, h.sibling), p = u(h, r.props.children), p.return = m, m = p;
                                            break l
                                        }
                                    } else if (h.elementType === q || typeof q == "object" && q !== null && q.$$typeof === Gl && Ca(q) === h.type) {
                                        a(m, h.sibling), p = u(h, r.props), we(p, r), p.return = m, m = p;
                                        break l
                                    }
                                    a(m, h);
                                    break
                                } else t(m, h);
                                h = h.sibling
                            }
                            r.type === Cl ? (p = Oa(r.props.children, m.mode, p, r.key), p.return = m, m = p) : (p = Vu(r.type, r.key, r.props, null, m.mode, p), we(p, r), p.return = m, m = p)
                        }
                        return c(m);
                    case Bl:
                        l: {
                            for (q = r.key; h !== null;) {
                                if (h.key === q)
                                    if (h.tag === 4 && h.stateNode.containerInfo === r.containerInfo && h.stateNode.implementation === r.implementation) {
                                        a(m, h.sibling), p = u(h, r.children || []), p.return = m, m = p;
                                        break l
                                    } else {
                                        a(m, h);
                                        break
                                    }
                                else t(m, h);
                                h = h.sibling
                            }
                            p = Mc(r, m.mode, p),
                            p.return = m,
                            m = p
                        }
                        return c(m);
                    case Gl:
                        return r = Ca(r), il(m, h, r, p)
                }
                if (bt(r)) return U(m, h, r, p);
                if (Xl(r)) {
                    if (q = Xl(r), typeof q != "function") throw Error(o(150));
                    return r = q.call(r), Y(m, h, r, p)
                }
                if (typeof r.then == "function") return il(m, h, $u(r), p);
                if (r.$$typeof === Ul) return il(m, h, Ju(m, r), p);
                Fu(m, r)
            }
            return typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint" ? (r = "" + r, h !== null && h.tag === 6 ? (a(m, h.sibling), p = u(h, r), p.return = m, m = p) : (a(m, h), p = xc(r, m.mode, p), p.return = m, m = p), c(m)) : a(m, h)
        }
        return function(m, h, r, p) {
            try {
                Je = 0;
                var q = il(m, h, r, p);
                return oe = null, q
            } catch (R) {
                if (R === se || R === ku) throw R;
                var I = tt(29, R, null, m.mode);
                return I.lanes = p, I.return = m, I
            }
        }
    }
    var qa = Ys(!0),
        Gs = Ys(!1),
        ea = !1;

    function Xc(l) {
        l.updateQueue = {
            baseState: l.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                lanes: 0,
                hiddenCallbacks: null
            },
            callbacks: null
        }
    }

    function Qc(l, t) {
        l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
            baseState: l.baseState,
            firstBaseUpdate: l.firstBaseUpdate,
            lastBaseUpdate: l.lastBaseUpdate,
            shared: l.shared,
            callbacks: null
        })
    }

    function ua(l) {
        return {
            lane: l,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }

    function na(l, t, a) {
        var e = l.updateQueue;
        if (e === null) return null;
        if (e = e.shared, (ll & 2) !== 0) {
            var u = e.pending;
            return u === null ? t.next = t : (t.next = u.next, u.next = t), e.pending = t, t = Zu(l), ps(l, null, a), t
        }
        return Qu(l, e, t, a), Zu(l)
    }

    function ke(l, t, a) {
        if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
            var e = t.lanes;
            e &= l.pendingLanes, a |= e, t.lanes = a, Nf(l, a)
        }
    }

    function Zc(l, t) {
        var a = l.updateQueue,
            e = l.alternate;
        if (e !== null && (e = e.updateQueue, a === e)) {
            var u = null,
                n = null;
            if (a = a.firstBaseUpdate, a !== null) {
                do {
                    var c = {
                        lane: a.lane,
                        tag: a.tag,
                        payload: a.payload,
                        callback: null,
                        next: null
                    };
                    n === null ? u = n = c : n = n.next = c, a = a.next
                } while (a !== null);
                n === null ? u = n = t : n = n.next = t
            } else u = n = t;
            a = {
                baseState: e.baseState,
                firstBaseUpdate: u,
                lastBaseUpdate: n,
                shared: e.shared,
                callbacks: e.callbacks
            }, l.updateQueue = a;
            return
        }
        l = a.lastBaseUpdate, l === null ? a.firstBaseUpdate = t : l.next = t, a.lastBaseUpdate = t
    }
    var Vc = !1;

    function We() {
        if (Vc) {
            var l = fe;
            if (l !== null) throw l
        }
    }

    function $e(l, t, a, e) {
        Vc = !1;
        var u = l.updateQueue;
        ea = !1;
        var n = u.firstBaseUpdate,
            c = u.lastBaseUpdate,
            i = u.shared.pending;
        if (i !== null) {
            u.shared.pending = null;
            var s = i,
                v = s.next;
            s.next = null, c === null ? n = v : c.next = v, c = s;
            var S = l.alternate;
            S !== null && (S = S.updateQueue, i = S.lastBaseUpdate, i !== c && (i === null ? S.firstBaseUpdate = v : i.next = v, S.lastBaseUpdate = s))
        }
        if (n !== null) {
            var j = u.baseState;
            c = 0, S = v = s = null, i = n;
            do {
                var y = i.lane & -536870913,
                    g = y !== i.lane;
                if (g ? (k & y) === y : (e & y) === y) {
                    y !== 0 && y === ie && (Vc = !0), S !== null && (S = S.next = {
                        lane: 0,
                        tag: i.tag,
                        payload: i.payload,
                        callback: null,
                        next: null
                    });
                    l: {
                        var U = l,
                            Y = i;y = t;
                        var il = a;
                        switch (Y.tag) {
                            case 1:
                                if (U = Y.payload, typeof U == "function") {
                                    j = U.call(il, j, y);
                                    break l
                                }
                                j = U;
                                break l;
                            case 3:
                                U.flags = U.flags & -65537 | 128;
                            case 0:
                                if (U = Y.payload, y = typeof U == "function" ? U.call(il, j, y) : U, y == null) break l;
                                j = C({}, j, y);
                                break l;
                            case 2:
                                ea = !0
                        }
                    }
                    y = i.callback, y !== null && (l.flags |= 64, g && (l.flags |= 8192), g = u.callbacks, g === null ? u.callbacks = [y] : g.push(y))
                } else g = {
                    lane: y,
                    tag: i.tag,
                    payload: i.payload,
                    callback: i.callback,
                    next: null
                }, S === null ? (v = S = g, s = j) : S = S.next = g, c |= y;
                if (i = i.next, i === null) {
                    if (i = u.shared.pending, i === null) break;
                    g = i, i = g.next, g.next = null, u.lastBaseUpdate = g, u.shared.pending = null
                }
            } while (!0);
            S === null && (s = j), u.baseState = s, u.firstBaseUpdate = v, u.lastBaseUpdate = S, n === null && (u.shared.lanes = 0), oa |= c, l.lanes = c, l.memoizedState = j
        }
    }

    function Xs(l, t) {
        if (typeof l != "function") throw Error(o(191, l));
        l.call(t)
    }

    function Qs(l, t) {
        var a = l.callbacks;
        if (a !== null)
            for (l.callbacks = null, l = 0; l < a.length; l++) Xs(a[l], t)
    }
    var he = d(null),
        Iu = d(0);

    function Zs(l, t) {
        l = Jt, O(Iu, l), O(he, t), Jt = l | t.baseLanes
    }

    function Lc() {
        O(Iu, Jt), O(he, he.current)
    }

    function Kc() {
        Jt = Iu.current, A(he), A(Iu)
    }
    var at = d(null),
        vt = null;

    function ca(l) {
        var t = l.alternate;
        O(bl, bl.current & 1), O(at, l), vt === null && (t === null || he.current !== null || t.memoizedState !== null) && (vt = l)
    }

    function Jc(l) {
        O(bl, bl.current), O(at, l), vt === null && (vt = l)
    }

    function Vs(l) {
        l.tag === 22 ? (O(bl, bl.current), O(at, l), vt === null && (vt = l)) : ia()
    }

    function ia() {
        O(bl, bl.current), O(at, at.current)
    }

    function et(l) {
        A(at), vt === l && (vt = null), A(bl)
    }
    var bl = d(0);

    function Pu(l) {
        for (var t = l; t !== null;) {
            if (t.tag === 13) {
                var a = t.memoizedState;
                if (a !== null && (a = a.dehydrated, a === null || Ii(a) || Pi(a))) return t
            } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
                if ((t.flags & 128) !== 0) return t
            } else if (t.child !== null) {
                t.child.return = t, t = t.child;
                continue
            }
            if (t === l) break;
            for (; t.sibling === null;) {
                if (t.return === null || t.return === l) return null;
                t = t.return
            }
            t.sibling.return = t.return, t = t.sibling
        }
        return null
    }
    var Yt = 0,
        V = null,
        nl = null,
        zl = null,
        ln = !1,
        de = !1,
        Ba = !1,
        tn = 0,
        Fe = 0,
        me = null,
        Fm = 0;

    function vl() {
        throw Error(o(321))
    }

    function wc(l, t) {
        if (t === null) return !1;
        for (var a = 0; a < t.length && a < l.length; a++)
            if (!lt(l[a], t[a])) return !1;
        return !0
    }

    function kc(l, t, a, e, u, n) {
        return Yt = n, V = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, z.H = l === null || l.memoizedState === null ? xo : si, Ba = !1, n = a(e, u), Ba = !1, de && (n = Ks(t, a, e, u)), Ls(l), n
    }

    function Ls(l) {
        z.H = lu;
        var t = nl !== null && nl.next !== null;
        if (Yt = 0, zl = nl = V = null, ln = !1, Fe = 0, me = null, t) throw Error(o(300));
        l === null || pl || (l = l.dependencies, l !== null && Ku(l) && (pl = !0))
    }

    function Ks(l, t, a, e) {
        V = l;
        var u = 0;
        do {
            if (de && (me = null), Fe = 0, de = !1, 25 <= u) throw Error(o(301));
            if (u += 1, zl = nl = null, l.updateQueue != null) {
                var n = l.updateQueue;
                n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0)
            }
            z.H = Mo, n = t(a, e)
        } while (de);
        return n
    }

    function Im() {
        var l = z.H,
            t = l.useState()[0];
        return t = typeof t.then == "function" ? Ie(t) : t, l = l.useState()[0], (nl !== null ? nl.memoizedState : null) !== l && (V.flags |= 1024), t
    }

    function Wc() {
        var l = tn !== 0;
        return tn = 0, l
    }

    function $c(l, t, a) {
        t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~a
    }

    function Fc(l) {
        if (ln) {
            for (l = l.memoizedState; l !== null;) {
                var t = l.queue;
                t !== null && (t.pending = null), l = l.next
            }
            ln = !1
        }
        Yt = 0, zl = nl = V = null, de = !1, Fe = tn = 0, me = null
    }

    function ql() {
        var l = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return zl === null ? V.memoizedState = zl = l : zl = zl.next = l, zl
    }

    function Sl() {
        if (nl === null) {
            var l = V.alternate;
            l = l !== null ? l.memoizedState : null
        } else l = nl.next;
        var t = zl === null ? V.memoizedState : zl.next;
        if (t !== null) zl = t, nl = l;
        else {
            if (l === null) throw V.alternate === null ? Error(o(467)) : Error(o(310));
            nl = l, l = {
                memoizedState: nl.memoizedState,
                baseState: nl.baseState,
                baseQueue: nl.baseQueue,
                queue: nl.queue,
                next: null
            }, zl === null ? V.memoizedState = zl = l : zl = zl.next = l
        }
        return zl
    }

    function an() {
        return {
            lastEffect: null,
            events: null,
            stores: null,
            memoCache: null
        }
    }

    function Ie(l) {
        var t = Fe;
        return Fe += 1, me === null && (me = []), l = Rs(me, l, t), t = V, (zl === null ? t.memoizedState : zl.next) === null && (t = t.alternate, z.H = t === null || t.memoizedState === null ? xo : si), l
    }

    function en(l) {
        if (l !== null && typeof l == "object") {
            if (typeof l.then == "function") return Ie(l);
            if (l.$$typeof === Ul) return Ol(l)
        }
        throw Error(o(438, String(l)))
    }

    function Ic(l) {
        var t = null,
            a = V.updateQueue;
        if (a !== null && (t = a.memoCache), t == null) {
            var e = V.alternate;
            e !== null && (e = e.updateQueue, e !== null && (e = e.memoCache, e != null && (t = {
                data: e.data.map(function(u) {
                    return u.slice()
                }),
                index: 0
            })))
        }
        if (t == null && (t = {
                data: [],
                index: 0
            }), a === null && (a = an(), V.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
            for (a = t.data[t.index] = Array(l), e = 0; e < l; e++) a[e] = Za;
        return t.index++, a
    }

    function Gt(l, t) {
        return typeof t == "function" ? t(l) : t
    }

    function un(l) {
        var t = Sl();
        return Pc(t, nl, l)
    }

    function Pc(l, t, a) {
        var e = l.queue;
        if (e === null) throw Error(o(311));
        e.lastRenderedReducer = a;
        var u = l.baseQueue,
            n = e.pending;
        if (n !== null) {
            if (u !== null) {
                var c = u.next;
                u.next = n.next, n.next = c
            }
            t.baseQueue = u = n, e.pending = null
        }
        if (n = l.baseState, u === null) l.memoizedState = n;
        else {
            t = u.next;
            var i = c = null,
                s = null,
                v = t,
                S = !1;
            do {
                var j = v.lane & -536870913;
                if (j !== v.lane ? (k & j) === j : (Yt & j) === j) {
                    var y = v.revertLane;
                    if (y === 0) s !== null && (s = s.next = {
                        lane: 0,
                        revertLane: 0,
                        gesture: null,
                        action: v.action,
                        hasEagerState: v.hasEagerState,
                        eagerState: v.eagerState,
                        next: null
                    }), j === ie && (S = !0);
                    else if ((Yt & y) === y) {
                        v = v.next, y === ie && (S = !0);
                        continue
                    } else j = {
                        lane: 0,
                        revertLane: v.revertLane,
                        gesture: null,
                        action: v.action,
                        hasEagerState: v.hasEagerState,
                        eagerState: v.eagerState,
                        next: null
                    }, s === null ? (i = s = j, c = n) : s = s.next = j, V.lanes |= y, oa |= y;
                    j = v.action, Ba && a(n, j), n = v.hasEagerState ? v.eagerState : a(n, j)
                } else y = {
                    lane: j,
                    revertLane: v.revertLane,
                    gesture: v.gesture,
                    action: v.action,
                    hasEagerState: v.hasEagerState,
                    eagerState: v.eagerState,
                    next: null
                }, s === null ? (i = s = y, c = n) : s = s.next = y, V.lanes |= j, oa |= j;
                v = v.next
            } while (v !== null && v !== t);
            if (s === null ? c = n : s.next = i, !lt(n, l.memoizedState) && (pl = !0, S && (a = fe, a !== null))) throw a;
            l.memoizedState = n, l.baseState = c, l.baseQueue = s, e.lastRenderedState = n
        }
        return u === null && (e.lanes = 0), [l.memoizedState, e.dispatch]
    }

    function li(l) {
        var t = Sl(),
            a = t.queue;
        if (a === null) throw Error(o(311));
        a.lastRenderedReducer = l;
        var e = a.dispatch,
            u = a.pending,
            n = t.memoizedState;
        if (u !== null) {
            a.pending = null;
            var c = u = u.next;
            do n = l(n, c.action), c = c.next; while (c !== u);
            lt(n, t.memoizedState) || (pl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), a.lastRenderedState = n
        }
        return [n, e]
    }

    function Js(l, t, a) {
        var e = V,
            u = Sl(),
            n = F;
        if (n) {
            if (a === void 0) throw Error(o(407));
            a = a()
        } else a = t();
        var c = !lt((nl || u).memoizedState, a);
        if (c && (u.memoizedState = a, pl = !0), u = u.queue, ei(Ws.bind(null, e, u, l), [l]), u.getSnapshot !== t || c || zl !== null && zl.memoizedState.tag & 1) {
            if (e.flags |= 2048, re(9, {
                    destroy: void 0
                }, ks.bind(null, e, u, a, t), null), sl === null) throw Error(o(349));
            n || (Yt & 127) !== 0 || ws(e, t, a)
        }
        return a
    }

    function ws(l, t, a) {
        l.flags |= 16384, l = {
            getSnapshot: t,
            value: a
        }, t = V.updateQueue, t === null ? (t = an(), V.updateQueue = t, t.stores = [l]) : (a = t.stores, a === null ? t.stores = [l] : a.push(l))
    }

    function ks(l, t, a, e) {
        t.value = a, t.getSnapshot = e, $s(t) && Fs(l)
    }

    function Ws(l, t, a) {
        return a(function() {
            $s(t) && Fs(l)
        })
    }

    function $s(l) {
        var t = l.getSnapshot;
        l = l.value;
        try {
            var a = t();
            return !lt(l, a)
        } catch {
            return !0
        }
    }

    function Fs(l) {
        var t = Ma(l, 2);
        t !== null && wl(t, l, 2)
    }

    function ti(l) {
        var t = ql();
        if (typeof l == "function") {
            var a = l;
            if (l = a(), Ba) {
                $t(!0);
                try {
                    a()
                } finally {
                    $t(!1)
                }
            }
        }
        return t.memoizedState = t.baseState = l, t.queue = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Gt,
            lastRenderedState: l
        }, t
    }

    function Is(l, t, a, e) {
        return l.baseState = a, Pc(l, nl, typeof e == "function" ? e : Gt)
    }

    function Pm(l, t, a, e, u) {
        if (fn(l)) throw Error(o(485));
        if (l = t.action, l !== null) {
            var n = {
                payload: u,
                action: l,
                next: null,
                isTransition: !0,
                status: "pending",
                value: null,
                reason: null,
                listeners: [],
                then: function(c) {
                    n.listeners.push(c)
                }
            };
            z.T !== null ? a(!0) : n.isTransition = !1, e(n), a = t.pending, a === null ? (n.next = t.pending = n, Ps(t, n)) : (n.next = a.next, t.pending = a.next = n)
        }
    }

    function Ps(l, t) {
        var a = t.action,
            e = t.payload,
            u = l.state;
        if (t.isTransition) {
            var n = z.T,
                c = {};
            z.T = c;
            try {
                var i = a(u, e),
                    s = z.S;
                s !== null && s(c, i), lo(l, t, i)
            } catch (v) {
                ai(l, t, v)
            } finally {
                n !== null && c.types !== null && (n.types = c.types), z.T = n
            }
        } else try {
            n = a(u, e), lo(l, t, n)
        } catch (v) {
            ai(l, t, v)
        }
    }

    function lo(l, t, a) {
        a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(function(e) {
            to(l, t, e)
        }, function(e) {
            return ai(l, t, e)
        }) : to(l, t, a)
    }

    function to(l, t, a) {
        t.status = "fulfilled", t.value = a, ao(t), l.state = a, t = l.pending, t !== null && (a = t.next, a === t ? l.pending = null : (a = a.next, t.next = a, Ps(l, a)))
    }

    function ai(l, t, a) {
        var e = l.pending;
        if (l.pending = null, e !== null) {
            e = e.next;
            do t.status = "rejected", t.reason = a, ao(t), t = t.next; while (t !== e)
        }
        l.action = null
    }

    function ao(l) {
        l = l.listeners;
        for (var t = 0; t < l.length; t++)(0, l[t])()
    }

    function eo(l, t) {
        return t
    }

    function uo(l, t) {
        if (F) {
            var a = sl.formState;
            if (a !== null) {
                l: {
                    var e = V;
                    if (F) {
                        if (dl) {
                            t: {
                                for (var u = dl, n = rt; u.nodeType !== 8;) {
                                    if (!n) {
                                        u = null;
                                        break t
                                    }
                                    if (u = yt(u.nextSibling), u === null) {
                                        u = null;
                                        break t
                                    }
                                }
                                n = u.data,
                                u = n === "F!" || n === "F" ? u : null
                            }
                            if (u) {
                                dl = yt(u.nextSibling), e = u.data === "F!";
                                break l
                            }
                        }
                        ta(e)
                    }
                    e = !1
                }
                e && (t = a[0])
            }
        }
        return a = ql(), a.memoizedState = a.baseState = t, e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: eo,
            lastRenderedState: t
        }, a.queue = e, a = Ao.bind(null, V, e), e.dispatch = a, e = ti(!1), n = fi.bind(null, V, !1, e.queue), e = ql(), u = {
            state: t,
            dispatch: null,
            action: l,
            pending: null
        }, e.queue = u, a = Pm.bind(null, V, u, n, a), u.dispatch = a, e.memoizedState = l, [t, a, !1]
    }

    function no(l) {
        var t = Sl();
        return co(t, nl, l)
    }

    function co(l, t, a) {
        if (t = Pc(l, t, eo)[0], l = un(Gt)[0], typeof t == "object" && t !== null && typeof t.then == "function") try {
            var e = Ie(t)
        } catch (c) {
            throw c === se ? ku : c
        } else e = t;
        t = Sl();
        var u = t.queue,
            n = u.dispatch;
        return a !== t.memoizedState && (V.flags |= 2048, re(9, {
            destroy: void 0
        }, lr.bind(null, u, a), null)), [e, n, l]
    }

    function lr(l, t) {
        l.action = t
    }

    function io(l) {
        var t = Sl(),
            a = nl;
        if (a !== null) return co(t, a, l);
        Sl(), t = t.memoizedState, a = Sl();
        var e = a.queue.dispatch;
        return a.memoizedState = l, [t, e, !1]
    }

    function re(l, t, a, e) {
        return l = {
            tag: l,
            create: a,
            deps: e,
            inst: t,
            next: null
        }, t = V.updateQueue, t === null && (t = an(), V.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = l.next = l : (e = a.next, a.next = l, l.next = e, t.lastEffect = l), l
    }

    function fo() {
        return Sl().memoizedState
    }

    function nn(l, t, a, e) {
        var u = ql();
        V.flags |= l, u.memoizedState = re(1 | t, {
            destroy: void 0
        }, a, e === void 0 ? null : e)
    }

    function cn(l, t, a, e) {
        var u = Sl();
        e = e === void 0 ? null : e;
        var n = u.memoizedState.inst;
        nl !== null && e !== null && wc(e, nl.memoizedState.deps) ? u.memoizedState = re(t, n, a, e) : (V.flags |= l, u.memoizedState = re(1 | t, n, a, e))
    }

    function so(l, t) {
        nn(8390656, 8, l, t)
    }

    function ei(l, t) {
        cn(2048, 8, l, t)
    }

    function tr(l) {
        V.flags |= 4;
        var t = V.updateQueue;
        if (t === null) t = an(), V.updateQueue = t, t.events = [l];
        else {
            var a = t.events;
            a === null ? t.events = [l] : a.push(l)
        }
    }

    function oo(l) {
        var t = Sl().memoizedState;
        return tr({
                ref: t,
                nextImpl: l
            }),
            function() {
                if ((ll & 2) !== 0) throw Error(o(440));
                return t.impl.apply(void 0, arguments)
            }
    }

    function ho(l, t) {
        return cn(4, 2, l, t)
    }

    function mo(l, t) {
        return cn(4, 4, l, t)
    }

    function ro(l, t) {
        if (typeof t == "function") {
            l = l();
            var a = t(l);
            return function() {
                typeof a == "function" ? a() : t(null)
            }
        }
        if (t != null) return l = l(), t.current = l,
            function() {
                t.current = null
            }
    }

    function vo(l, t, a) {
        a = a != null ? a.concat([l]) : null, cn(4, 4, ro.bind(null, t, l), a)
    }

    function ui() {}

    function yo(l, t) {
        var a = Sl();
        t = t === void 0 ? null : t;
        var e = a.memoizedState;
        return t !== null && wc(t, e[1]) ? e[0] : (a.memoizedState = [l, t], l)
    }

    function go(l, t) {
        var a = Sl();
        t = t === void 0 ? null : t;
        var e = a.memoizedState;
        if (t !== null && wc(t, e[1])) return e[0];
        if (e = l(), Ba) {
            $t(!0);
            try {
                l()
            } finally {
                $t(!1)
            }
        }
        return a.memoizedState = [e, t], e
    }

    function ni(l, t, a) {
        return a === void 0 || (Yt & 1073741824) !== 0 && (k & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = a, l = bh(), V.lanes |= l, oa |= l, a)
    }

    function bo(l, t, a, e) {
        return lt(a, t) ? a : he.current !== null ? (l = ni(l, a, e), lt(l, t) || (pl = !0), l) : (Yt & 42) === 0 || (Yt & 1073741824) !== 0 && (k & 261930) === 0 ? (pl = !0, l.memoizedState = a) : (l = bh(), V.lanes |= l, oa |= l, t)
    }

    function So(l, t, a, e, u) {
        var n = M.p;
        M.p = n !== 0 && 8 > n ? n : 8;
        var c = z.T,
            i = {};
        z.T = i, fi(l, !1, t, a);
        try {
            var s = u(),
                v = z.S;
            if (v !== null && v(i, s), s !== null && typeof s == "object" && typeof s.then == "function") {
                var S = $m(s, e);
                Pe(l, t, S, ct(l))
            } else Pe(l, t, e, ct(l))
        } catch (j) {
            Pe(l, t, {
                then: function() {},
                status: "rejected",
                reason: j
            }, ct())
        } finally {
            M.p = n, c !== null && i.types !== null && (c.types = i.types), z.T = c
        }
    }

    function ar() {}

    function ci(l, t, a, e) {
        if (l.tag !== 5) throw Error(o(476));
        var u = To(l).queue;
        So(l, u, t, G, a === null ? ar : function() {
            return zo(l), a(e)
        })
    }

    function To(l) {
        var t = l.memoizedState;
        if (t !== null) return t;
        t = {
            memoizedState: G,
            baseState: G,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: Gt,
                lastRenderedState: G
            },
            next: null
        };
        var a = {};
        return t.next = {
            memoizedState: a,
            baseState: a,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: Gt,
                lastRenderedState: a
            },
            next: null
        }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t
    }

    function zo(l) {
        var t = To(l);
        t.next === null && (t = l.alternate.memoizedState), Pe(l, t.next.queue, {}, ct())
    }

    function ii() {
        return Ol(yu)
    }

    function po() {
        return Sl().memoizedState
    }

    function jo() {
        return Sl().memoizedState
    }

    function er(l) {
        for (var t = l.return; t !== null;) {
            switch (t.tag) {
                case 24:
                case 3:
                    var a = ct();
                    l = ua(a);
                    var e = na(t, l, a);
                    e !== null && (wl(e, t, a), ke(e, t, a)), t = {
                        cache: qc()
                    }, l.payload = t;
                    return
            }
            t = t.return
        }
    }

    function ur(l, t, a) {
        var e = ct();
        a = {
            lane: e,
            revertLane: 0,
            gesture: null,
            action: a,
            hasEagerState: !1,
            eagerState: null,
            next: null
        }, fn(l) ? _o(t, a) : (a = _c(l, t, a, e), a !== null && (wl(a, l, e), Eo(a, t, e)))
    }

    function Ao(l, t, a) {
        var e = ct();
        Pe(l, t, a, e)
    }

    function Pe(l, t, a, e) {
        var u = {
            lane: e,
            revertLane: 0,
            gesture: null,
            action: a,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (fn(l)) _o(t, u);
        else {
            var n = l.alternate;
            if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null)) try {
                var c = t.lastRenderedState,
                    i = n(c, a);
                if (u.hasEagerState = !0, u.eagerState = i, lt(i, c)) return Qu(l, t, u, 0), sl === null && Xu(), !1
            } catch {}
            if (a = _c(l, t, u, e), a !== null) return wl(a, l, e), Eo(a, t, e), !0
        }
        return !1
    }

    function fi(l, t, a, e) {
        if (e = {
                lane: 2,
                revertLane: Xi(),
                gesture: null,
                action: e,
                hasEagerState: !1,
                eagerState: null,
                next: null
            }, fn(l)) {
            if (t) throw Error(o(479))
        } else t = _c(l, a, e, 2), t !== null && wl(t, l, 2)
    }

    function fn(l) {
        var t = l.alternate;
        return l === V || t !== null && t === V
    }

    function _o(l, t) {
        de = ln = !0;
        var a = l.pending;
        a === null ? t.next = t : (t.next = a.next, a.next = t), l.pending = t
    }

    function Eo(l, t, a) {
        if ((a & 4194048) !== 0) {
            var e = t.lanes;
            e &= l.pendingLanes, a |= e, t.lanes = a, Nf(l, a)
        }
    }
    var lu = {
        readContext: Ol,
        use: en,
        useCallback: vl,
        useContext: vl,
        useEffect: vl,
        useImperativeHandle: vl,
        useLayoutEffect: vl,
        useInsertionEffect: vl,
        useMemo: vl,
        useReducer: vl,
        useRef: vl,
        useState: vl,
        useDebugValue: vl,
        useDeferredValue: vl,
        useTransition: vl,
        useSyncExternalStore: vl,
        useId: vl,
        useHostTransitionStatus: vl,
        useFormState: vl,
        useActionState: vl,
        useOptimistic: vl,
        useMemoCache: vl,
        useCacheRefresh: vl
    };
    lu.useEffectEvent = vl;
    var xo = {
            readContext: Ol,
            use: en,
            useCallback: function(l, t) {
                return ql().memoizedState = [l, t === void 0 ? null : t], l
            },
            useContext: Ol,
            useEffect: so,
            useImperativeHandle: function(l, t, a) {
                a = a != null ? a.concat([l]) : null, nn(4194308, 4, ro.bind(null, t, l), a)
            },
            useLayoutEffect: function(l, t) {
                return nn(4194308, 4, l, t)
            },
            useInsertionEffect: function(l, t) {
                nn(4, 2, l, t)
            },
            useMemo: function(l, t) {
                var a = ql();
                t = t === void 0 ? null : t;
                var e = l();
                if (Ba) {
                    $t(!0);
                    try {
                        l()
                    } finally {
                        $t(!1)
                    }
                }
                return a.memoizedState = [e, t], e
            },
            useReducer: function(l, t, a) {
                var e = ql();
                if (a !== void 0) {
                    var u = a(t);
                    if (Ba) {
                        $t(!0);
                        try {
                            a(t)
                        } finally {
                            $t(!1)
                        }
                    }
                } else u = t;
                return e.memoizedState = e.baseState = u, l = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: l,
                    lastRenderedState: u
                }, e.queue = l, l = l.dispatch = ur.bind(null, V, l), [e.memoizedState, l]
            },
            useRef: function(l) {
                var t = ql();
                return l = {
                    current: l
                }, t.memoizedState = l
            },
            useState: function(l) {
                l = ti(l);
                var t = l.queue,
                    a = Ao.bind(null, V, t);
                return t.dispatch = a, [l.memoizedState, a]
            },
            useDebugValue: ui,
            useDeferredValue: function(l, t) {
                var a = ql();
                return ni(a, l, t)
            },
            useTransition: function() {
                var l = ti(!1);
                return l = So.bind(null, V, l.queue, !0, !1), ql().memoizedState = l, [!1, l]
            },
            useSyncExternalStore: function(l, t, a) {
                var e = V,
                    u = ql();
                if (F) {
                    if (a === void 0) throw Error(o(407));
                    a = a()
                } else {
                    if (a = t(), sl === null) throw Error(o(349));
                    (k & 127) !== 0 || ws(e, t, a)
                }
                u.memoizedState = a;
                var n = {
                    value: a,
                    getSnapshot: t
                };
                return u.queue = n, so(Ws.bind(null, e, n, l), [l]), e.flags |= 2048, re(9, {
                    destroy: void 0
                }, ks.bind(null, e, n, a, t), null), a
            },
            useId: function() {
                var l = ql(),
                    t = sl.identifierPrefix;
                if (F) {
                    var a = Et,
                        e = _t;
                    a = (e & ~(1 << 32 - Pl(e) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = tn++, 0 < a && (t += "H" + a.toString(32)), t += "_"
                } else a = Fm++, t = "_" + t + "r_" + a.toString(32) + "_";
                return l.memoizedState = t
            },
            useHostTransitionStatus: ii,
            useFormState: uo,
            useActionState: uo,
            useOptimistic: function(l) {
                var t = ql();
                t.memoizedState = t.baseState = l;
                var a = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: null,
                    lastRenderedState: null
                };
                return t.queue = a, t = fi.bind(null, V, !0, a), a.dispatch = t, [l, t]
            },
            useMemoCache: Ic,
            useCacheRefresh: function() {
                return ql().memoizedState = er.bind(null, V)
            },
            useEffectEvent: function(l) {
                var t = ql(),
                    a = {
                        impl: l
                    };
                return t.memoizedState = a,
                    function() {
                        if ((ll & 2) !== 0) throw Error(o(440));
                        return a.impl.apply(void 0, arguments)
                    }
            }
        },
        si = {
            readContext: Ol,
            use: en,
            useCallback: yo,
            useContext: Ol,
            useEffect: ei,
            useImperativeHandle: vo,
            useInsertionEffect: ho,
            useLayoutEffect: mo,
            useMemo: go,
            useReducer: un,
            useRef: fo,
            useState: function() {
                return un(Gt)
            },
            useDebugValue: ui,
            useDeferredValue: function(l, t) {
                var a = Sl();
                return bo(a, nl.memoizedState, l, t)
            },
            useTransition: function() {
                var l = un(Gt)[0],
                    t = Sl().memoizedState;
                return [typeof l == "boolean" ? l : Ie(l), t]
            },
            useSyncExternalStore: Js,
            useId: po,
            useHostTransitionStatus: ii,
            useFormState: no,
            useActionState: no,
            useOptimistic: function(l, t) {
                var a = Sl();
                return Is(a, nl, l, t)
            },
            useMemoCache: Ic,
            useCacheRefresh: jo
        };
    si.useEffectEvent = oo;
    var Mo = {
        readContext: Ol,
        use: en,
        useCallback: yo,
        useContext: Ol,
        useEffect: ei,
        useImperativeHandle: vo,
        useInsertionEffect: ho,
        useLayoutEffect: mo,
        useMemo: go,
        useReducer: li,
        useRef: fo,
        useState: function() {
            return li(Gt)
        },
        useDebugValue: ui,
        useDeferredValue: function(l, t) {
            var a = Sl();
            return nl === null ? ni(a, l, t) : bo(a, nl.memoizedState, l, t)
        },
        useTransition: function() {
            var l = li(Gt)[0],
                t = Sl().memoizedState;
            return [typeof l == "boolean" ? l : Ie(l), t]
        },
        useSyncExternalStore: Js,
        useId: po,
        useHostTransitionStatus: ii,
        useFormState: io,
        useActionState: io,
        useOptimistic: function(l, t) {
            var a = Sl();
            return nl !== null ? Is(a, nl, l, t) : (a.baseState = l, [l, a.queue.dispatch])
        },
        useMemoCache: Ic,
        useCacheRefresh: jo
    };
    Mo.useEffectEvent = oo;

    function oi(l, t, a, e) {
        t = l.memoizedState, a = a(e, t), a = a == null ? t : C({}, t, a), l.memoizedState = a, l.lanes === 0 && (l.updateQueue.baseState = a)
    }
    var hi = {
        enqueueSetState: function(l, t, a) {
            l = l._reactInternals;
            var e = ct(),
                u = ua(e);
            u.payload = t, a != null && (u.callback = a), t = na(l, u, e), t !== null && (wl(t, l, e), ke(t, l, e))
        },
        enqueueReplaceState: function(l, t, a) {
            l = l._reactInternals;
            var e = ct(),
                u = ua(e);
            u.tag = 1, u.payload = t, a != null && (u.callback = a), t = na(l, u, e), t !== null && (wl(t, l, e), ke(t, l, e))
        },
        enqueueForceUpdate: function(l, t) {
            l = l._reactInternals;
            var a = ct(),
                e = ua(a);
            e.tag = 2, t != null && (e.callback = t), t = na(l, e, a), t !== null && (wl(t, l, a), ke(t, l, a))
        }
    };

    function Oo(l, t, a, e, u, n, c) {
        return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(e, n, c) : t.prototype && t.prototype.isPureReactComponent ? !Xe(a, e) || !Xe(u, n) : !0
    }

    function No(l, t, a, e) {
        l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, e), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, e), t.state !== l && hi.enqueueReplaceState(t, t.state, null)
    }

    function Ya(l, t) {
        var a = t;
        if ("ref" in t) {
            a = {};
            for (var e in t) e !== "ref" && (a[e] = t[e])
        }
        if (l = l.defaultProps) {
            a === t && (a = C({}, a));
            for (var u in l) a[u] === void 0 && (a[u] = l[u])
        }
        return a
    }

    function Do(l) {
        Gu(l)
    }

    function Uo(l) {
        console.error(l)
    }

    function Ho(l) {
        Gu(l)
    }

    function sn(l, t) {
        try {
            var a = l.onUncaughtError;
            a(t.value, {
                componentStack: t.stack
            })
        } catch (e) {
            setTimeout(function() {
                throw e
            })
        }
    }

    function Co(l, t, a) {
        try {
            var e = l.onCaughtError;
            e(a.value, {
                componentStack: a.stack,
                errorBoundary: t.tag === 1 ? t.stateNode : null
            })
        } catch (u) {
            setTimeout(function() {
                throw u
            })
        }
    }

    function di(l, t, a) {
        return a = ua(a), a.tag = 3, a.payload = {
            element: null
        }, a.callback = function() {
            sn(l, t)
        }, a
    }

    function Ro(l) {
        return l = ua(l), l.tag = 3, l
    }

    function qo(l, t, a, e) {
        var u = a.type.getDerivedStateFromError;
        if (typeof u == "function") {
            var n = e.value;
            l.payload = function() {
                return u(n)
            }, l.callback = function() {
                Co(t, a, e)
            }
        }
        var c = a.stateNode;
        c !== null && typeof c.componentDidCatch == "function" && (l.callback = function() {
            Co(t, a, e), typeof u != "function" && (ha === null ? ha = new Set([this]) : ha.add(this));
            var i = e.stack;
            this.componentDidCatch(e.value, {
                componentStack: i !== null ? i : ""
            })
        })
    }

    function nr(l, t, a, e, u) {
        if (a.flags |= 32768, e !== null && typeof e == "object" && typeof e.then == "function") {
            if (t = a.alternate, t !== null && ce(t, a, u, !0), a = at.current, a !== null) {
                switch (a.tag) {
                    case 31:
                    case 13:
                        return vt === null ? zn() : a.alternate === null && yl === 0 && (yl = 3), a.flags &= -257, a.flags |= 65536, a.lanes = u, e === Wu ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = new Set([e]) : t.add(e), Bi(l, e, u)), !1;
                    case 22:
                        return a.flags |= 65536, e === Wu ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
                            transitions: null,
                            markerInstances: null,
                            retryQueue: new Set([e])
                        }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = new Set([e]) : a.add(e)), Bi(l, e, u)), !1
                }
                throw Error(o(435, a.tag))
            }
            return Bi(l, e, u), zn(), !1
        }
        if (F) return t = at.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, e !== Dc && (l = Error(o(422), {
            cause: e
        }), Ve(ht(l, a)))) : (e !== Dc && (t = Error(o(423), {
            cause: e
        }), Ve(ht(t, a))), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, e = ht(e, a), u = di(l.stateNode, e, u), Zc(l, u), yl !== 4 && (yl = 2)), !1;
        var n = Error(o(520), {
            cause: e
        });
        if (n = ht(n, a), fu === null ? fu = [n] : fu.push(n), yl !== 4 && (yl = 2), t === null) return !0;
        e = ht(e, a), a = t;
        do {
            switch (a.tag) {
                case 3:
                    return a.flags |= 65536, l = u & -u, a.lanes |= l, l = di(a.stateNode, e, l), Zc(a, l), !1;
                case 1:
                    if (t = a.type, n = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (ha === null || !ha.has(n)))) return a.flags |= 65536, u &= -u, a.lanes |= u, u = Ro(u), qo(u, l, a, e), Zc(a, u), !1
            }
            a = a.return
        } while (a !== null);
        return !1
    }
    var mi = Error(o(461)),
        pl = !1;

    function Nl(l, t, a, e) {
        t.child = l === null ? Gs(t, null, a, e) : qa(t, l.child, a, e)
    }

    function Bo(l, t, a, e, u) {
        a = a.render;
        var n = t.ref;
        if ("ref" in e) {
            var c = {};
            for (var i in e) i !== "ref" && (c[i] = e[i])
        } else c = e;
        return Ua(t), e = kc(l, t, a, c, n, u), i = Wc(), l !== null && !pl ? ($c(l, t, u), Xt(l, t, u)) : (F && i && Oc(t), t.flags |= 1, Nl(l, t, e, u), t.child)
    }

    function Yo(l, t, a, e, u) {
        if (l === null) {
            var n = a.type;
            return typeof n == "function" && !Ec(n) && n.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = n, Go(l, t, n, e, u)) : (l = Vu(a.type, null, e, t, t.mode, u), l.ref = t.ref, l.return = t, t.child = l)
        }
        if (n = l.child, !zi(l, u)) {
            var c = n.memoizedProps;
            if (a = a.compare, a = a !== null ? a : Xe, a(c, e) && l.ref === t.ref) return Xt(l, t, u)
        }
        return t.flags |= 1, l = Ct(n, e), l.ref = t.ref, l.return = t, t.child = l
    }

    function Go(l, t, a, e, u) {
        if (l !== null) {
            var n = l.memoizedProps;
            if (Xe(n, e) && l.ref === t.ref)
                if (pl = !1, t.pendingProps = e = n, zi(l, u))(l.flags & 131072) !== 0 && (pl = !0);
                else return t.lanes = l.lanes, Xt(l, t, u)
        }
        return ri(l, t, a, e, u)
    }

    function Xo(l, t, a, e) {
        var u = e.children,
            n = l !== null ? l.memoizedState : null;
        if (l === null && t.stateNode === null && (t.stateNode = {
                _visibility: 1,
                _pendingMarkers: null,
                _retryCache: null,
                _transitions: null
            }), e.mode === "hidden") {
            if ((t.flags & 128) !== 0) {
                if (n = n !== null ? n.baseLanes | a : a, l !== null) {
                    for (e = t.child = l.child, u = 0; e !== null;) u = u | e.lanes | e.childLanes, e = e.sibling;
                    e = u & ~n
                } else e = 0, t.child = null;
                return Qo(l, t, n, a, e)
            }
            if ((a & 536870912) !== 0) t.memoizedState = {
                baseLanes: 0,
                cachePool: null
            }, l !== null && wu(t, n !== null ? n.cachePool : null), n !== null ? Zs(t, n) : Lc(), Vs(t);
            else return e = t.lanes = 536870912, Qo(l, t, n !== null ? n.baseLanes | a : a, a, e)
        } else n !== null ? (wu(t, n.cachePool), Zs(t, n), ia(), t.memoizedState = null) : (l !== null && wu(t, null), Lc(), ia());
        return Nl(l, t, u, a), t.child
    }

    function tu(l, t) {
        return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }), t.sibling
    }

    function Qo(l, t, a, e, u) {
        var n = Yc();
        return n = n === null ? null : {
            parent: Tl._currentValue,
            pool: n
        }, t.memoizedState = {
            baseLanes: a,
            cachePool: n
        }, l !== null && wu(t, null), Lc(), Vs(t), l !== null && ce(l, t, e, !0), t.childLanes = u, null
    }

    function on(l, t) {
        return t = dn({
            mode: t.mode,
            children: t.children
        }, l.mode), t.ref = l.ref, l.child = t, t.return = l, t
    }

    function Zo(l, t, a) {
        return qa(t, l.child, null, a), l = on(t, t.pendingProps), l.flags |= 2, et(t), t.memoizedState = null, l
    }

    function cr(l, t, a) {
        var e = t.pendingProps,
            u = (t.flags & 128) !== 0;
        if (t.flags &= -129, l === null) {
            if (F) {
                if (e.mode === "hidden") return l = on(t, e), t.lanes = 536870912, tu(null, l);
                if (Jc(t), (l = dl) ? (l = ld(l, rt), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
                        dehydrated: l,
                        treeContext: Pt !== null ? {
                            id: _t,
                            overflow: Et
                        } : null,
                        retryLane: 536870912,
                        hydrationErrors: null
                    }, a = As(l), a.return = t, t.child = a, Ml = t, dl = null)) : l = null, l === null) throw ta(t);
                return t.lanes = 536870912, null
            }
            return on(t, e)
        }
        var n = l.memoizedState;
        if (n !== null) {
            var c = n.dehydrated;
            if (Jc(t), u)
                if (t.flags & 256) t.flags &= -257, t = Zo(l, t, a);
                else if (t.memoizedState !== null) t.child = l.child, t.flags |= 128, t = null;
            else throw Error(o(558));
            else if (pl || ce(l, t, a, !1), u = (a & l.childLanes) !== 0, pl || u) {
                if (e = sl, e !== null && (c = Df(e, a), c !== 0 && c !== n.retryLane)) throw n.retryLane = c, Ma(l, c), wl(e, l, c), mi;
                zn(), t = Zo(l, t, a)
            } else l = n.treeContext, dl = yt(c.nextSibling), Ml = t, F = !0, la = null, rt = !1, l !== null && xs(t, l), t = on(t, e), t.flags |= 4096;
            return t
        }
        return l = Ct(l.child, {
            mode: e.mode,
            children: e.children
        }), l.ref = t.ref, t.child = l, l.return = t, l
    }

    function hn(l, t) {
        var a = t.ref;
        if (a === null) l !== null && l.ref !== null && (t.flags |= 4194816);
        else {
            if (typeof a != "function" && typeof a != "object") throw Error(o(284));
            (l === null || l.ref !== a) && (t.flags |= 4194816)
        }
    }

    function ri(l, t, a, e, u) {
        return Ua(t), a = kc(l, t, a, e, void 0, u), e = Wc(), l !== null && !pl ? ($c(l, t, u), Xt(l, t, u)) : (F && e && Oc(t), t.flags |= 1, Nl(l, t, a, u), t.child)
    }

    function Vo(l, t, a, e, u, n) {
        return Ua(t), t.updateQueue = null, a = Ks(t, e, a, u), Ls(l), e = Wc(), l !== null && !pl ? ($c(l, t, n), Xt(l, t, n)) : (F && e && Oc(t), t.flags |= 1, Nl(l, t, a, n), t.child)
    }

    function Lo(l, t, a, e, u) {
        if (Ua(t), t.stateNode === null) {
            var n = ae,
                c = a.contextType;
            typeof c == "object" && c !== null && (n = Ol(c)), n = new a(e, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = hi, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = e, n.state = t.memoizedState, n.refs = {}, Xc(t), c = a.contextType, n.context = typeof c == "object" && c !== null ? Ol(c) : ae, n.state = t.memoizedState, c = a.getDerivedStateFromProps, typeof c == "function" && (oi(t, a, c, e), n.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (c = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), c !== n.state && hi.enqueueReplaceState(n, n.state, null), $e(t, e, n, u), We(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), e = !0
        } else if (l === null) {
            n = t.stateNode;
            var i = t.memoizedProps,
                s = Ya(a, i);
            n.props = s;
            var v = n.context,
                S = a.contextType;
            c = ae, typeof S == "object" && S !== null && (c = Ol(S));
            var j = a.getDerivedStateFromProps;
            S = typeof j == "function" || typeof n.getSnapshotBeforeUpdate == "function", i = t.pendingProps !== i, S || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i || v !== c) && No(t, n, e, c), ea = !1;
            var y = t.memoizedState;
            n.state = y, $e(t, e, n, u), We(), v = t.memoizedState, i || y !== v || ea ? (typeof j == "function" && (oi(t, a, j, e), v = t.memoizedState), (s = ea || Oo(t, a, s, e, y, v, c)) ? (S || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = e, t.memoizedState = v), n.props = e, n.state = v, n.context = c, e = s) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), e = !1)
        } else {
            n = t.stateNode, Qc(l, t), c = t.memoizedProps, S = Ya(a, c), n.props = S, j = t.pendingProps, y = n.context, v = a.contextType, s = ae, typeof v == "object" && v !== null && (s = Ol(v)), i = a.getDerivedStateFromProps, (v = typeof i == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c !== j || y !== s) && No(t, n, e, s), ea = !1, y = t.memoizedState, n.state = y, $e(t, e, n, u), We();
            var g = t.memoizedState;
            c !== j || y !== g || ea || l !== null && l.dependencies !== null && Ku(l.dependencies) ? (typeof i == "function" && (oi(t, a, i, e), g = t.memoizedState), (S = ea || Oo(t, a, S, e, y, g, s) || l !== null && l.dependencies !== null && Ku(l.dependencies)) ? (v || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(e, g, s), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(e, g, s)), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || c === l.memoizedProps && y === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === l.memoizedProps && y === l.memoizedState || (t.flags |= 1024), t.memoizedProps = e, t.memoizedState = g), n.props = e, n.state = g, n.context = s, e = S) : (typeof n.componentDidUpdate != "function" || c === l.memoizedProps && y === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === l.memoizedProps && y === l.memoizedState || (t.flags |= 1024), e = !1)
        }
        return n = e, hn(l, t), e = (t.flags & 128) !== 0, n || e ? (n = t.stateNode, a = e && typeof a.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && e ? (t.child = qa(t, l.child, null, u), t.child = qa(t, null, a, u)) : Nl(l, t, a, u), t.memoizedState = n.state, l = t.child) : l = Xt(l, t, u), l
    }

    function Ko(l, t, a, e) {
        return Na(), t.flags |= 256, Nl(l, t, a, e), t.child
    }
    var vi = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0,
        hydrationErrors: null
    };

    function yi(l) {
        return {
            baseLanes: l,
            cachePool: Hs()
        }
    }

    function gi(l, t, a) {
        return l = l !== null ? l.childLanes & ~a : 0, t && (l |= nt), l
    }

    function Jo(l, t, a) {
        var e = t.pendingProps,
            u = !1,
            n = (t.flags & 128) !== 0,
            c;
        if ((c = n) || (c = l !== null && l.memoizedState === null ? !1 : (bl.current & 2) !== 0), c && (u = !0, t.flags &= -129), c = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
            if (F) {
                if (u ? ca(t) : ia(), (l = dl) ? (l = ld(l, rt), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
                        dehydrated: l,
                        treeContext: Pt !== null ? {
                            id: _t,
                            overflow: Et
                        } : null,
                        retryLane: 536870912,
                        hydrationErrors: null
                    }, a = As(l), a.return = t, t.child = a, Ml = t, dl = null)) : l = null, l === null) throw ta(t);
                return Pi(l) ? t.lanes = 32 : t.lanes = 536870912, null
            }
            var i = e.children;
            return e = e.fallback, u ? (ia(), u = t.mode, i = dn({
                mode: "hidden",
                children: i
            }, u), e = Oa(e, u, a, null), i.return = t, e.return = t, i.sibling = e, t.child = i, e = t.child, e.memoizedState = yi(a), e.childLanes = gi(l, c, a), t.memoizedState = vi, tu(null, e)) : (ca(t), bi(t, i))
        }
        var s = l.memoizedState;
        if (s !== null && (i = s.dehydrated, i !== null)) {
            if (n) t.flags & 256 ? (ca(t), t.flags &= -257, t = Si(l, t, a)) : t.memoizedState !== null ? (ia(), t.child = l.child, t.flags |= 128, t = null) : (ia(), i = e.fallback, u = t.mode, e = dn({
                mode: "visible",
                children: e.children
            }, u), i = Oa(i, u, a, null), i.flags |= 2, e.return = t, i.return = t, e.sibling = i, t.child = e, qa(t, l.child, null, a), e = t.child, e.memoizedState = yi(a), e.childLanes = gi(l, c, a), t.memoizedState = vi, t = tu(null, e));
            else if (ca(t), Pi(i)) {
                if (c = i.nextSibling && i.nextSibling.dataset, c) var v = c.dgst;
                c = v, e = Error(o(419)), e.stack = "", e.digest = c, Ve({
                    value: e,
                    source: null,
                    stack: null
                }), t = Si(l, t, a)
            } else if (pl || ce(l, t, a, !1), c = (a & l.childLanes) !== 0, pl || c) {
                if (c = sl, c !== null && (e = Df(c, a), e !== 0 && e !== s.retryLane)) throw s.retryLane = e, Ma(l, e), wl(c, l, e), mi;
                Ii(i) || zn(), t = Si(l, t, a)
            } else Ii(i) ? (t.flags |= 192, t.child = l.child, t = null) : (l = s.treeContext, dl = yt(i.nextSibling), Ml = t, F = !0, la = null, rt = !1, l !== null && xs(t, l), t = bi(t, e.children), t.flags |= 4096);
            return t
        }
        return u ? (ia(), i = e.fallback, u = t.mode, s = l.child, v = s.sibling, e = Ct(s, {
            mode: "hidden",
            children: e.children
        }), e.subtreeFlags = s.subtreeFlags & 65011712, v !== null ? i = Ct(v, i) : (i = Oa(i, u, a, null), i.flags |= 2), i.return = t, e.return = t, e.sibling = i, t.child = e, tu(null, e), e = t.child, i = l.child.memoizedState, i === null ? i = yi(a) : (u = i.cachePool, u !== null ? (s = Tl._currentValue, u = u.parent !== s ? {
            parent: s,
            pool: s
        } : u) : u = Hs(), i = {
            baseLanes: i.baseLanes | a,
            cachePool: u
        }), e.memoizedState = i, e.childLanes = gi(l, c, a), t.memoizedState = vi, tu(l.child, e)) : (ca(t), a = l.child, l = a.sibling, a = Ct(a, {
            mode: "visible",
            children: e.children
        }), a.return = t, a.sibling = null, l !== null && (c = t.deletions, c === null ? (t.deletions = [l], t.flags |= 16) : c.push(l)), t.child = a, t.memoizedState = null, a)
    }

    function bi(l, t) {
        return t = dn({
            mode: "visible",
            children: t
        }, l.mode), t.return = l, l.child = t
    }

    function dn(l, t) {
        return l = tt(22, l, null, t), l.lanes = 0, l
    }

    function Si(l, t, a) {
        return qa(t, l.child, null, a), l = bi(t, t.pendingProps.children), l.flags |= 2, t.memoizedState = null, l
    }

    function wo(l, t, a) {
        l.lanes |= t;
        var e = l.alternate;
        e !== null && (e.lanes |= t), Cc(l.return, t, a)
    }

    function Ti(l, t, a, e, u, n) {
        var c = l.memoizedState;
        c === null ? l.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: e,
            tail: a,
            tailMode: u,
            treeForkCount: n
        } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = e, c.tail = a, c.tailMode = u, c.treeForkCount = n)
    }

    function ko(l, t, a) {
        var e = t.pendingProps,
            u = e.revealOrder,
            n = e.tail;
        e = e.children;
        var c = bl.current,
            i = (c & 2) !== 0;
        if (i ? (c = c & 1 | 2, t.flags |= 128) : c &= 1, O(bl, c), Nl(l, t, e, a), e = F ? Ze : 0, !i && l !== null && (l.flags & 128) !== 0) l: for (l = t.child; l !== null;) {
            if (l.tag === 13) l.memoizedState !== null && wo(l, a, t);
            else if (l.tag === 19) wo(l, a, t);
            else if (l.child !== null) {
                l.child.return = l, l = l.child;
                continue
            }
            if (l === t) break l;
            for (; l.sibling === null;) {
                if (l.return === null || l.return === t) break l;
                l = l.return
            }
            l.sibling.return = l.return, l = l.sibling
        }
        switch (u) {
            case "forwards":
                for (a = t.child, u = null; a !== null;) l = a.alternate, l !== null && Pu(l) === null && (u = a), a = a.sibling;
                a = u, a === null ? (u = t.child, t.child = null) : (u = a.sibling, a.sibling = null), Ti(t, !1, u, a, n, e);
                break;
            case "backwards":
            case "unstable_legacy-backwards":
                for (a = null, u = t.child, t.child = null; u !== null;) {
                    if (l = u.alternate, l !== null && Pu(l) === null) {
                        t.child = u;
                        break
                    }
                    l = u.sibling, u.sibling = a, a = u, u = l
                }
                Ti(t, !0, a, null, n, e);
                break;
            case "together":
                Ti(t, !1, null, null, void 0, e);
                break;
            default:
                t.memoizedState = null
        }
        return t.child
    }

    function Xt(l, t, a) {
        if (l !== null && (t.dependencies = l.dependencies), oa |= t.lanes, (a & t.childLanes) === 0)
            if (l !== null) {
                if (ce(l, t, a, !1), (a & t.childLanes) === 0) return null
            } else return null;
        if (l !== null && t.child !== l.child) throw Error(o(153));
        if (t.child !== null) {
            for (l = t.child, a = Ct(l, l.pendingProps), t.child = a, a.return = t; l.sibling !== null;) l = l.sibling, a = a.sibling = Ct(l, l.pendingProps), a.return = t;
            a.sibling = null
        }
        return t.child
    }

    function zi(l, t) {
        return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Ku(l)))
    }

    function ir(l, t, a) {
        switch (t.tag) {
            case 3:
                Rl(t, t.stateNode.containerInfo), aa(t, Tl, l.memoizedState.cache), Na();
                break;
            case 27:
            case 5:
                xe(t);
                break;
            case 4:
                Rl(t, t.stateNode.containerInfo);
                break;
            case 10:
                aa(t, t.type, t.memoizedProps.value);
                break;
            case 31:
                if (t.memoizedState !== null) return t.flags |= 128, Jc(t), null;
                break;
            case 13:
                var e = t.memoizedState;
                if (e !== null) return e.dehydrated !== null ? (ca(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? Jo(l, t, a) : (ca(t), l = Xt(l, t, a), l !== null ? l.sibling : null);
                ca(t);
                break;
            case 19:
                var u = (l.flags & 128) !== 0;
                if (e = (a & t.childLanes) !== 0, e || (ce(l, t, a, !1), e = (a & t.childLanes) !== 0), u) {
                    if (e) return ko(l, t, a);
                    t.flags |= 128
                }
                if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), O(bl, bl.current), e) break;
                return null;
            case 22:
                return t.lanes = 0, Xo(l, t, a, t.pendingProps);
            case 24:
                aa(t, Tl, l.memoizedState.cache)
        }
        return Xt(l, t, a)
    }

    function Wo(l, t, a) {
        if (l !== null)
            if (l.memoizedProps !== t.pendingProps) pl = !0;
            else {
                if (!zi(l, a) && (t.flags & 128) === 0) return pl = !1, ir(l, t, a);
                pl = (l.flags & 131072) !== 0
            }
        else pl = !1, F && (t.flags & 1048576) !== 0 && Es(t, Ze, t.index);
        switch (t.lanes = 0, t.tag) {
            case 16:
                l: {
                    var e = t.pendingProps;
                    if (l = Ca(t.elementType), t.type = l, typeof l == "function") Ec(l) ? (e = Ya(l, e), t.tag = 1, t = Lo(null, t, l, e, a)) : (t.tag = 0, t = ri(null, t, l, e, a));
                    else {
                        if (l != null) {
                            var u = l.$$typeof;
                            if (u === it) {
                                t.tag = 11, t = Bo(null, t, l, e, a);
                                break l
                            } else if (u === $) {
                                t.tag = 14, t = Yo(null, t, l, e, a);
                                break l
                            }
                        }
                        throw t = Nt(l) || l, Error(o(306, t, ""))
                    }
                }
                return t;
            case 0:
                return ri(l, t, t.type, t.pendingProps, a);
            case 1:
                return e = t.type, u = Ya(e, t.pendingProps), Lo(l, t, e, u, a);
            case 3:
                l: {
                    if (Rl(t, t.stateNode.containerInfo), l === null) throw Error(o(387));e = t.pendingProps;
                    var n = t.memoizedState;u = n.element,
                    Qc(l, t),
                    $e(t, e, null, a);
                    var c = t.memoizedState;
                    if (e = c.cache, aa(t, Tl, e), e !== n.cache && Rc(t, [Tl], a, !0), We(), e = c.element, n.isDehydrated)
                        if (n = {
                                element: e,
                                isDehydrated: !1,
                                cache: c.cache
                            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
                            t = Ko(l, t, e, a);
                            break l
                        } else if (e !== u) {
                        u = ht(Error(o(424)), t), Ve(u), t = Ko(l, t, e, a);
                        break l
                    } else
                        for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, dl = yt(l.firstChild), Ml = t, F = !0, la = null, rt = !0, a = Gs(t, null, e, a), t.child = a; a;) a.flags = a.flags & -3 | 4096, a = a.sibling;
                    else {
                        if (Na(), e === u) {
                            t = Xt(l, t, a);
                            break l
                        }
                        Nl(l, t, e, a)
                    }
                    t = t.child
                }
                return t;
            case 26:
                return hn(l, t), l === null ? (a = cd(t.type, null, t.pendingProps, null)) ? t.memoizedState = a : F || (a = t.type, l = t.pendingProps, e = Mn(K.current).createElement(a), e[xl] = t, e[Ql] = l, Dl(e, a, l), _l(e), t.stateNode = e) : t.memoizedState = cd(t.type, l.memoizedProps, t.pendingProps, l.memoizedState), null;
            case 27:
                return xe(t), l === null && F && (e = t.stateNode = ed(t.type, t.pendingProps, K.current), Ml = t, rt = !0, u = dl, va(t.type) ? (lf = u, dl = yt(e.firstChild)) : dl = u), Nl(l, t, t.pendingProps.children, a), hn(l, t), l === null && (t.flags |= 4194304), t.child;
            case 5:
                return l === null && F && ((u = e = dl) && (e = Br(e, t.type, t.pendingProps, rt), e !== null ? (t.stateNode = e, Ml = t, dl = yt(e.firstChild), rt = !1, u = !0) : u = !1), u || ta(t)), xe(t), u = t.type, n = t.pendingProps, c = l !== null ? l.memoizedProps : null, e = n.children, Wi(u, n) ? e = null : c !== null && Wi(u, c) && (t.flags |= 32), t.memoizedState !== null && (u = kc(l, t, Im, null, null, a), yu._currentValue = u), hn(l, t), Nl(l, t, e, a), t.child;
            case 6:
                return l === null && F && ((l = a = dl) && (a = Yr(a, t.pendingProps, rt), a !== null ? (t.stateNode = a, Ml = t, dl = null, l = !0) : l = !1), l || ta(t)), null;
            case 13:
                return Jo(l, t, a);
            case 4:
                return Rl(t, t.stateNode.containerInfo), e = t.pendingProps, l === null ? t.child = qa(t, null, e, a) : Nl(l, t, e, a), t.child;
            case 11:
                return Bo(l, t, t.type, t.pendingProps, a);
            case 7:
                return Nl(l, t, t.pendingProps, a), t.child;
            case 8:
                return Nl(l, t, t.pendingProps.children, a), t.child;
            case 12:
                return Nl(l, t, t.pendingProps.children, a), t.child;
            case 10:
                return e = t.pendingProps, aa(t, t.type, e.value), Nl(l, t, e.children, a), t.child;
            case 9:
                return u = t.type._context, e = t.pendingProps.children, Ua(t), u = Ol(u), e = e(u), t.flags |= 1, Nl(l, t, e, a), t.child;
            case 14:
                return Yo(l, t, t.type, t.pendingProps, a);
            case 15:
                return Go(l, t, t.type, t.pendingProps, a);
            case 19:
                return ko(l, t, a);
            case 31:
                return cr(l, t, a);
            case 22:
                return Xo(l, t, a, t.pendingProps);
            case 24:
                return Ua(t), e = Ol(Tl), l === null ? (u = Yc(), u === null && (u = sl, n = qc(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= a), u = n), t.memoizedState = {
                    parent: e,
                    cache: u
                }, Xc(t), aa(t, Tl, u)) : ((l.lanes & a) !== 0 && (Qc(l, t), $e(t, null, null, a), We()), u = l.memoizedState, n = t.memoizedState, u.parent !== e ? (u = {
                    parent: e,
                    cache: e
                }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), aa(t, Tl, e)) : (e = n.cache, aa(t, Tl, e), e !== u.cache && Rc(t, [Tl], a, !0))), Nl(l, t, t.pendingProps.children, a), t.child;
            case 29:
                throw t.pendingProps
        }
        throw Error(o(156, t.tag))
    }

    function Qt(l) {
        l.flags |= 4
    }

    function pi(l, t, a, e, u) {
        if ((t = (l.mode & 32) !== 0) && (t = !1), t) {
            if (l.flags |= 16777216, (u & 335544128) === u)
                if (l.stateNode.complete) l.flags |= 8192;
                else if (ph()) l.flags |= 8192;
            else throw Ra = Wu, Gc
        } else l.flags &= -16777217
    }

    function $o(l, t) {
        if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0) l.flags &= -16777217;
        else if (l.flags |= 16777216, !hd(t))
            if (ph()) l.flags |= 8192;
            else throw Ra = Wu, Gc
    }

    function mn(l, t) {
        t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Mf() : 536870912, l.lanes |= t, be |= t)
    }

    function au(l, t) {
        if (!F) switch (l.tailMode) {
            case "hidden":
                t = l.tail;
                for (var a = null; t !== null;) t.alternate !== null && (a = t), t = t.sibling;
                a === null ? l.tail = null : a.sibling = null;
                break;
            case "collapsed":
                a = l.tail;
                for (var e = null; a !== null;) a.alternate !== null && (e = a), a = a.sibling;
                e === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : e.sibling = null
        }
    }

    function ml(l) {
        var t = l.alternate !== null && l.alternate.child === l.child,
            a = 0,
            e = 0;
        if (t)
            for (var u = l.child; u !== null;) a |= u.lanes | u.childLanes, e |= u.subtreeFlags & 65011712, e |= u.flags & 65011712, u.return = l, u = u.sibling;
        else
            for (u = l.child; u !== null;) a |= u.lanes | u.childLanes, e |= u.subtreeFlags, e |= u.flags, u.return = l, u = u.sibling;
        return l.subtreeFlags |= e, l.childLanes = a, t
    }

    function fr(l, t, a) {
        var e = t.pendingProps;
        switch (Nc(t), t.tag) {
            case 16:
            case 15:
            case 0:
            case 11:
            case 7:
            case 8:
            case 12:
            case 9:
            case 14:
                return ml(t), null;
            case 1:
                return ml(t), null;
            case 3:
                return a = t.stateNode, e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), Bt(Tl), gl(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (l === null || l.child === null) && (ne(t) ? Qt(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Uc())), ml(t), null;
            case 26:
                var u = t.type,
                    n = t.memoizedState;
                return l === null ? (Qt(t), n !== null ? (ml(t), $o(t, n)) : (ml(t), pi(t, u, null, e, a))) : n ? n !== l.memoizedState ? (Qt(t), ml(t), $o(t, n)) : (ml(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== e && Qt(t), ml(t), pi(t, u, l, e, a)), null;
            case 27:
                if (ju(t), a = K.current, u = t.type, l !== null && t.stateNode != null) l.memoizedProps !== e && Qt(t);
                else {
                    if (!e) {
                        if (t.stateNode === null) throw Error(o(166));
                        return ml(t), null
                    }
                    l = H.current, ne(t) ? Ms(t) : (l = ed(u, e, a), t.stateNode = l, Qt(t))
                }
                return ml(t), null;
            case 5:
                if (ju(t), u = t.type, l !== null && t.stateNode != null) l.memoizedProps !== e && Qt(t);
                else {
                    if (!e) {
                        if (t.stateNode === null) throw Error(o(166));
                        return ml(t), null
                    }
                    if (n = H.current, ne(t)) Ms(t);
                    else {
                        var c = Mn(K.current);
                        switch (n) {
                            case 1:
                                n = c.createElementNS("http://www.w3.org/2000/svg", u);
                                break;
                            case 2:
                                n = c.createElementNS("http://www.w3.org/1998/Math/MathML", u);
                                break;
                            default:
                                switch (u) {
                                    case "svg":
                                        n = c.createElementNS("http://www.w3.org/2000/svg", u);
                                        break;
                                    case "math":
                                        n = c.createElementNS("http://www.w3.org/1998/Math/MathML", u);
                                        break;
                                    case "script":
                                        n = c.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(n.firstChild);
                                        break;
                                    case "select":
                                        n = typeof e.is == "string" ? c.createElement("select", {
                                            is: e.is
                                        }) : c.createElement("select"), e.multiple ? n.multiple = !0 : e.size && (n.size = e.size);
                                        break;
                                    default:
                                        n = typeof e.is == "string" ? c.createElement(u, {
                                            is: e.is
                                        }) : c.createElement(u)
                                }
                        }
                        n[xl] = t, n[Ql] = e;
                        l: for (c = t.child; c !== null;) {
                            if (c.tag === 5 || c.tag === 6) n.appendChild(c.stateNode);
                            else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                                c.child.return = c, c = c.child;
                                continue
                            }
                            if (c === t) break l;
                            for (; c.sibling === null;) {
                                if (c.return === null || c.return === t) break l;
                                c = c.return
                            }
                            c.sibling.return = c.return, c = c.sibling
                        }
                        t.stateNode = n;
                        l: switch (Dl(n, u, e), u) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                e = !!e.autoFocus;
                                break l;
                            case "img":
                                e = !0;
                                break l;
                            default:
                                e = !1
                        }
                        e && Qt(t)
                    }
                }
                return ml(t), pi(t, t.type, l === null ? null : l.memoizedProps, t.pendingProps, a), null;
            case 6:
                if (l && t.stateNode != null) l.memoizedProps !== e && Qt(t);
                else {
                    if (typeof e != "string" && t.stateNode === null) throw Error(o(166));
                    if (l = K.current, ne(t)) {
                        if (l = t.stateNode, a = t.memoizedProps, e = null, u = Ml, u !== null) switch (u.tag) {
                            case 27:
                            case 5:
                                e = u.memoizedProps
                        }
                        l[xl] = t, l = !!(l.nodeValue === a || e !== null && e.suppressHydrationWarning === !0 || Jh(l.nodeValue, a)), l || ta(t, !0)
                    } else l = Mn(l).createTextNode(e), l[xl] = t, t.stateNode = l
                }
                return ml(t), null;
            case 31:
                if (a = t.memoizedState, l === null || l.memoizedState !== null) {
                    if (e = ne(t), a !== null) {
                        if (l === null) {
                            if (!e) throw Error(o(318));
                            if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(557));
                            l[xl] = t
                        } else Na(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
                        ml(t), l = !1
                    } else a = Uc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = a), l = !0;
                    if (!l) return t.flags & 256 ? (et(t), t) : (et(t), null);
                    if ((t.flags & 128) !== 0) throw Error(o(558))
                }
                return ml(t), null;
            case 13:
                if (e = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
                    if (u = ne(t), e !== null && e.dehydrated !== null) {
                        if (l === null) {
                            if (!u) throw Error(o(318));
                            if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(o(317));
                            u[xl] = t
                        } else Na(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
                        ml(t), u = !1
                    } else u = Uc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
                    if (!u) return t.flags & 256 ? (et(t), t) : (et(t), null)
                }
                return et(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = e !== null, l = l !== null && l.memoizedState !== null, a && (e = t.child, u = null, e.alternate !== null && e.alternate.memoizedState !== null && e.alternate.memoizedState.cachePool !== null && (u = e.alternate.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== u && (e.flags |= 2048)), a !== l && a && (t.child.flags |= 8192), mn(t, t.updateQueue), ml(t), null);
            case 4:
                return gl(), l === null && Li(t.stateNode.containerInfo), ml(t), null;
            case 10:
                return Bt(t.type), ml(t), null;
            case 19:
                if (A(bl), e = t.memoizedState, e === null) return ml(t), null;
                if (u = (t.flags & 128) !== 0, n = e.rendering, n === null)
                    if (u) au(e, !1);
                    else {
                        if (yl !== 0 || l !== null && (l.flags & 128) !== 0)
                            for (l = t.child; l !== null;) {
                                if (n = Pu(l), n !== null) {
                                    for (t.flags |= 128, au(e, !1), l = n.updateQueue, t.updateQueue = l, mn(t, l), t.subtreeFlags = 0, l = a, a = t.child; a !== null;) js(a, l), a = a.sibling;
                                    return O(bl, bl.current & 1 | 2), F && Rt(t, e.treeForkCount), t.child
                                }
                                l = l.sibling
                            }
                        e.tail !== null && Fl() > bn && (t.flags |= 128, u = !0, au(e, !1), t.lanes = 4194304)
                    }
                else {
                    if (!u)
                        if (l = Pu(n), l !== null) {
                            if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, mn(t, l), au(e, !0), e.tail === null && e.tailMode === "hidden" && !n.alternate && !F) return ml(t), null
                        } else 2 * Fl() - e.renderingStartTime > bn && a !== 536870912 && (t.flags |= 128, u = !0, au(e, !1), t.lanes = 4194304);
                    e.isBackwards ? (n.sibling = t.child, t.child = n) : (l = e.last, l !== null ? l.sibling = n : t.child = n, e.last = n)
                }
                return e.tail !== null ? (l = e.tail, e.rendering = l, e.tail = l.sibling, e.renderingStartTime = Fl(), l.sibling = null, a = bl.current, O(bl, u ? a & 1 | 2 : a & 1), F && Rt(t, e.treeForkCount), l) : (ml(t), null);
            case 22:
            case 23:
                return et(t), Kc(), e = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== e && (t.flags |= 8192) : e && (t.flags |= 8192), e ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (ml(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ml(t), a = t.updateQueue, a !== null && mn(t, a.retryQueue), a = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (a = l.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (t.flags |= 2048), l !== null && A(Ha), null;
            case 24:
                return a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Bt(Tl), ml(t), null;
            case 25:
                return null;
            case 30:
                return null
        }
        throw Error(o(156, t.tag))
    }

    function sr(l, t) {
        switch (Nc(t), t.tag) {
            case 1:
                return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
            case 3:
                return Bt(Tl), gl(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
            case 26:
            case 27:
            case 5:
                return ju(t), null;
            case 31:
                if (t.memoizedState !== null) {
                    if (et(t), t.alternate === null) throw Error(o(340));
                    Na()
                }
                return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
            case 13:
                if (et(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
                    if (t.alternate === null) throw Error(o(340));
                    Na()
                }
                return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
            case 19:
                return A(bl), null;
            case 4:
                return gl(), null;
            case 10:
                return Bt(t.type), null;
            case 22:
            case 23:
                return et(t), Kc(), l !== null && A(Ha), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
            case 24:
                return Bt(Tl), null;
            case 25:
                return null;
            default:
                return null
        }
    }

    function Fo(l, t) {
        switch (Nc(t), t.tag) {
            case 3:
                Bt(Tl), gl();
                break;
            case 26:
            case 27:
            case 5:
                ju(t);
                break;
            case 4:
                gl();
                break;
            case 31:
                t.memoizedState !== null && et(t);
                break;
            case 13:
                et(t);
                break;
            case 19:
                A(bl);
                break;
            case 10:
                Bt(t.type);
                break;
            case 22:
            case 23:
                et(t), Kc(), l !== null && A(Ha);
                break;
            case 24:
                Bt(Tl)
        }
    }

    function eu(l, t) {
        try {
            var a = t.updateQueue,
                e = a !== null ? a.lastEffect : null;
            if (e !== null) {
                var u = e.next;
                a = u;
                do {
                    if ((a.tag & l) === l) {
                        e = void 0;
                        var n = a.create,
                            c = a.inst;
                        e = n(), c.destroy = e
                    }
                    a = a.next
                } while (a !== u)
            }
        } catch (i) {
            el(t, t.return, i)
        }
    }

    function fa(l, t, a) {
        try {
            var e = t.updateQueue,
                u = e !== null ? e.lastEffect : null;
            if (u !== null) {
                var n = u.next;
                e = n;
                do {
                    if ((e.tag & l) === l) {
                        var c = e.inst,
                            i = c.destroy;
                        if (i !== void 0) {
                            c.destroy = void 0, u = t;
                            var s = a,
                                v = i;
                            try {
                                v()
                            } catch (S) {
                                el(u, s, S)
                            }
                        }
                    }
                    e = e.next
                } while (e !== n)
            }
        } catch (S) {
            el(t, t.return, S)
        }
    }

    function Io(l) {
        var t = l.updateQueue;
        if (t !== null) {
            var a = l.stateNode;
            try {
                Qs(t, a)
            } catch (e) {
                el(l, l.return, e)
            }
        }
    }

    function Po(l, t, a) {
        a.props = Ya(l.type, l.memoizedProps), a.state = l.memoizedState;
        try {
            a.componentWillUnmount()
        } catch (e) {
            el(l, t, e)
        }
    }

    function uu(l, t) {
        try {
            var a = l.ref;
            if (a !== null) {
                switch (l.tag) {
                    case 26:
                    case 27:
                    case 5:
                        var e = l.stateNode;
                        break;
                    case 30:
                        e = l.stateNode;
                        break;
                    default:
                        e = l.stateNode
                }
                typeof a == "function" ? l.refCleanup = a(e) : a.current = e
            }
        } catch (u) {
            el(l, t, u)
        }
    }

    function xt(l, t) {
        var a = l.ref,
            e = l.refCleanup;
        if (a !== null)
            if (typeof e == "function") try {
                e()
            } catch (u) {
                el(l, t, u)
            } finally {
                l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null)
            } else if (typeof a == "function") try {
                a(null)
            } catch (u) {
                el(l, t, u)
            } else a.current = null
    }

    function lh(l) {
        var t = l.type,
            a = l.memoizedProps,
            e = l.stateNode;
        try {
            l: switch (t) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                    a.autoFocus && e.focus();
                    break l;
                case "img":
                    a.src ? e.src = a.src : a.srcSet && (e.srcset = a.srcSet)
            }
        }
        catch (u) {
            el(l, l.return, u)
        }
    }

    function ji(l, t, a) {
        try {
            var e = l.stateNode;
            Dr(e, l.type, a, t), e[Ql] = t
        } catch (u) {
            el(l, l.return, u)
        }
    }

    function th(l) {
        return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && va(l.type) || l.tag === 4
    }

    function Ai(l) {
        l: for (;;) {
            for (; l.sibling === null;) {
                if (l.return === null || th(l.return)) return null;
                l = l.return
            }
            for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18;) {
                if (l.tag === 27 && va(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
                l.child.return = l, l = l.child
            }
            if (!(l.flags & 2)) return l.stateNode
        }
    }

    function _i(l, t, a) {
        var e = l.tag;
        if (e === 5 || e === 6) l = l.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(l, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(l), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Ut));
        else if (e !== 4 && (e === 27 && va(l.type) && (a = l.stateNode, t = null), l = l.child, l !== null))
            for (_i(l, t, a), l = l.sibling; l !== null;) _i(l, t, a), l = l.sibling
    }

    function rn(l, t, a) {
        var e = l.tag;
        if (e === 5 || e === 6) l = l.stateNode, t ? a.insertBefore(l, t) : a.appendChild(l);
        else if (e !== 4 && (e === 27 && va(l.type) && (a = l.stateNode), l = l.child, l !== null))
            for (rn(l, t, a), l = l.sibling; l !== null;) rn(l, t, a), l = l.sibling
    }

    function ah(l) {
        var t = l.stateNode,
            a = l.memoizedProps;
        try {
            for (var e = l.type, u = t.attributes; u.length;) t.removeAttributeNode(u[0]);
            Dl(t, e, a), t[xl] = l, t[Ql] = a
        } catch (n) {
            el(l, l.return, n)
        }
    }
    var Zt = !1,
        jl = !1,
        Ei = !1,
        eh = typeof WeakSet == "function" ? WeakSet : Set,
        El = null;

    function or(l, t) {
        if (l = l.containerInfo, wi = Rn, l = rs(l), Sc(l)) {
            if ("selectionStart" in l) var a = {
                start: l.selectionStart,
                end: l.selectionEnd
            };
            else l: {
                a = (a = l.ownerDocument) && a.defaultView || window;
                var e = a.getSelection && a.getSelection();
                if (e && e.rangeCount !== 0) {
                    a = e.anchorNode;
                    var u = e.anchorOffset,
                        n = e.focusNode;
                    e = e.focusOffset;
                    try {
                        a.nodeType, n.nodeType
                    } catch {
                        a = null;
                        break l
                    }
                    var c = 0,
                        i = -1,
                        s = -1,
                        v = 0,
                        S = 0,
                        j = l,
                        y = null;
                    t: for (;;) {
                        for (var g; j !== a || u !== 0 && j.nodeType !== 3 || (i = c + u), j !== n || e !== 0 && j.nodeType !== 3 || (s = c + e), j.nodeType === 3 && (c += j.nodeValue.length), (g = j.firstChild) !== null;) y = j, j = g;
                        for (;;) {
                            if (j === l) break t;
                            if (y === a && ++v === u && (i = c), y === n && ++S === e && (s = c), (g = j.nextSibling) !== null) break;
                            j = y, y = j.parentNode
                        }
                        j = g
                    }
                    a = i === -1 || s === -1 ? null : {
                        start: i,
                        end: s
                    }
                } else a = null
            }
            a = a || {
                start: 0,
                end: 0
            }
        } else a = null;
        for (ki = {
                focusedElem: l,
                selectionRange: a
            }, Rn = !1, El = t; El !== null;)
            if (t = El, l = t.child, (t.subtreeFlags & 1028) !== 0 && l !== null) l.return = t, El = l;
            else
                for (; El !== null;) {
                    switch (t = El, n = t.alternate, l = t.flags, t.tag) {
                        case 0:
                            if ((l & 4) !== 0 && (l = t.updateQueue, l = l !== null ? l.events : null, l !== null))
                                for (a = 0; a < l.length; a++) u = l[a], u.ref.impl = u.nextImpl;
                            break;
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if ((l & 1024) !== 0 && n !== null) {
                                l = void 0, a = t, u = n.memoizedProps, n = n.memoizedState, e = a.stateNode;
                                try {
                                    var U = Ya(a.type, u);
                                    l = e.getSnapshotBeforeUpdate(U, n), e.__reactInternalSnapshotBeforeUpdate = l
                                } catch (Y) {
                                    el(a, a.return, Y)
                                }
                            }
                            break;
                        case 3:
                            if ((l & 1024) !== 0) {
                                if (l = t.stateNode.containerInfo, a = l.nodeType, a === 9) Fi(l);
                                else if (a === 1) switch (l.nodeName) {
                                    case "HEAD":
                                    case "HTML":
                                    case "BODY":
                                        Fi(l);
                                        break;
                                    default:
                                        l.textContent = ""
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
                            if ((l & 1024) !== 0) throw Error(o(163))
                    }
                    if (l = t.sibling, l !== null) {
                        l.return = t.return, El = l;
                        break
                    }
                    El = t.return
                }
    }

    function uh(l, t, a) {
        var e = a.flags;
        switch (a.tag) {
            case 0:
            case 11:
            case 15:
                Lt(l, a), e & 4 && eu(5, a);
                break;
            case 1:
                if (Lt(l, a), e & 4)
                    if (l = a.stateNode, t === null) try {
                        l.componentDidMount()
                    } catch (c) {
                        el(a, a.return, c)
                    } else {
                        var u = Ya(a.type, t.memoizedProps);
                        t = t.memoizedState;
                        try {
                            l.componentDidUpdate(u, t, l.__reactInternalSnapshotBeforeUpdate)
                        } catch (c) {
                            el(a, a.return, c)
                        }
                    }
                e & 64 && Io(a), e & 512 && uu(a, a.return);
                break;
            case 3:
                if (Lt(l, a), e & 64 && (l = a.updateQueue, l !== null)) {
                    if (t = null, a.child !== null) switch (a.child.tag) {
                        case 27:
                        case 5:
                            t = a.child.stateNode;
                            break;
                        case 1:
                            t = a.child.stateNode
                    }
                    try {
                        Qs(l, t)
                    } catch (c) {
                        el(a, a.return, c)
                    }
                }
                break;
            case 27:
                t === null && e & 4 && ah(a);
            case 26:
            case 5:
                Lt(l, a), t === null && e & 4 && lh(a), e & 512 && uu(a, a.return);
                break;
            case 12:
                Lt(l, a);
                break;
            case 31:
                Lt(l, a), e & 4 && ih(l, a);
                break;
            case 13:
                Lt(l, a), e & 4 && fh(l, a), e & 64 && (l = a.memoizedState, l !== null && (l = l.dehydrated, l !== null && (a = Sr.bind(null, a), Gr(l, a))));
                break;
            case 22:
                if (e = a.memoizedState !== null || Zt, !e) {
                    t = t !== null && t.memoizedState !== null || jl, u = Zt;
                    var n = jl;
                    Zt = e, (jl = t) && !n ? Kt(l, a, (a.subtreeFlags & 8772) !== 0) : Lt(l, a), Zt = u, jl = n
                }
                break;
            case 30:
                break;
            default:
                Lt(l, a)
        }
    }

    function nh(l) {
        var t = l.alternate;
        t !== null && (l.alternate = null, nh(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && ac(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null
    }
    var rl = null,
        Vl = !1;

    function Vt(l, t, a) {
        for (a = a.child; a !== null;) ch(l, t, a), a = a.sibling
    }

    function ch(l, t, a) {
        if (Il && typeof Il.onCommitFiberUnmount == "function") try {
            Il.onCommitFiberUnmount(Me, a)
        } catch {}
        switch (a.tag) {
            case 26:
                jl || xt(a, t), Vt(l, t, a), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
                break;
            case 27:
                jl || xt(a, t);
                var e = rl,
                    u = Vl;
                va(a.type) && (rl = a.stateNode, Vl = !1), Vt(l, t, a), mu(a.stateNode), rl = e, Vl = u;
                break;
            case 5:
                jl || xt(a, t);
            case 6:
                if (e = rl, u = Vl, rl = null, Vt(l, t, a), rl = e, Vl = u, rl !== null)
                    if (Vl) try {
                        (rl.nodeType === 9 ? rl.body : rl.nodeName === "HTML" ? rl.ownerDocument.body : rl).removeChild(a.stateNode)
                    } catch (n) {
                        el(a, t, n)
                    } else try {
                        rl.removeChild(a.stateNode)
                    } catch (n) {
                        el(a, t, n)
                    }
                break;
            case 18:
                rl !== null && (Vl ? (l = rl, Ih(l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, a.stateNode), Ee(l)) : Ih(rl, a.stateNode));
                break;
            case 4:
                e = rl, u = Vl, rl = a.stateNode.containerInfo, Vl = !0, Vt(l, t, a), rl = e, Vl = u;
                break;
            case 0:
            case 11:
            case 14:
            case 15:
                fa(2, a, t), jl || fa(4, a, t), Vt(l, t, a);
                break;
            case 1:
                jl || (xt(a, t), e = a.stateNode, typeof e.componentWillUnmount == "function" && Po(a, t, e)), Vt(l, t, a);
                break;
            case 21:
                Vt(l, t, a);
                break;
            case 22:
                jl = (e = jl) || a.memoizedState !== null, Vt(l, t, a), jl = e;
                break;
            default:
                Vt(l, t, a)
        }
    }

    function ih(l, t) {
        if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
            l = l.dehydrated;
            try {
                Ee(l)
            } catch (a) {
                el(t, t.return, a)
            }
        }
    }

    function fh(l, t) {
        if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null)))) try {
            Ee(l)
        } catch (a) {
            el(t, t.return, a)
        }
    }

    function hr(l) {
        switch (l.tag) {
            case 31:
            case 13:
            case 19:
                var t = l.stateNode;
                return t === null && (t = l.stateNode = new eh), t;
            case 22:
                return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new eh), t;
            default:
                throw Error(o(435, l.tag))
        }
    }

    function vn(l, t) {
        var a = hr(l);
        t.forEach(function(e) {
            if (!a.has(e)) {
                a.add(e);
                var u = Tr.bind(null, l, e);
                e.then(u, u)
            }
        })
    }

    function Ll(l, t) {
        var a = t.deletions;
        if (a !== null)
            for (var e = 0; e < a.length; e++) {
                var u = a[e],
                    n = l,
                    c = t,
                    i = c;
                l: for (; i !== null;) {
                    switch (i.tag) {
                        case 27:
                            if (va(i.type)) {
                                rl = i.stateNode, Vl = !1;
                                break l
                            }
                            break;
                        case 5:
                            rl = i.stateNode, Vl = !1;
                            break l;
                        case 3:
                        case 4:
                            rl = i.stateNode.containerInfo, Vl = !0;
                            break l
                    }
                    i = i.return
                }
                if (rl === null) throw Error(o(160));
                ch(n, c, u), rl = null, Vl = !1, n = u.alternate, n !== null && (n.return = null), u.return = null
            }
        if (t.subtreeFlags & 13886)
            for (t = t.child; t !== null;) sh(t, l), t = t.sibling
    }
    var Tt = null;

    function sh(l, t) {
        var a = l.alternate,
            e = l.flags;
        switch (l.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                Ll(t, l), Kl(l), e & 4 && (fa(3, l, l.return), eu(3, l), fa(5, l, l.return));
                break;
            case 1:
                Ll(t, l), Kl(l), e & 512 && (jl || a === null || xt(a, a.return)), e & 64 && Zt && (l = l.updateQueue, l !== null && (e = l.callbacks, e !== null && (a = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = a === null ? e : a.concat(e))));
                break;
            case 26:
                var u = Tt;
                if (Ll(t, l), Kl(l), e & 512 && (jl || a === null || xt(a, a.return)), e & 4) {
                    var n = a !== null ? a.memoizedState : null;
                    if (e = l.memoizedState, a === null)
                        if (e === null)
                            if (l.stateNode === null) {
                                l: {
                                    e = l.type,
                                    a = l.memoizedProps,
                                    u = u.ownerDocument || u;t: switch (e) {
                                        case "title":
                                            n = u.getElementsByTagName("title")[0], (!n || n[De] || n[xl] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = u.createElement(e), u.head.insertBefore(n, u.querySelector("head > title"))), Dl(n, e, a), n[xl] = l, _l(n), e = n;
                                            break l;
                                        case "link":
                                            var c = sd("link", "href", u).get(e + (a.href || ""));
                                            if (c) {
                                                for (var i = 0; i < c.length; i++)
                                                    if (n = c[i], n.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && n.getAttribute("rel") === (a.rel == null ? null : a.rel) && n.getAttribute("title") === (a.title == null ? null : a.title) && n.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                                                        c.splice(i, 1);
                                                        break t
                                                    }
                                            }
                                            n = u.createElement(e), Dl(n, e, a), u.head.appendChild(n);
                                            break;
                                        case "meta":
                                            if (c = sd("meta", "content", u).get(e + (a.content || ""))) {
                                                for (i = 0; i < c.length; i++)
                                                    if (n = c[i], n.getAttribute("content") === (a.content == null ? null : "" + a.content) && n.getAttribute("name") === (a.name == null ? null : a.name) && n.getAttribute("property") === (a.property == null ? null : a.property) && n.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && n.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                                                        c.splice(i, 1);
                                                        break t
                                                    }
                                            }
                                            n = u.createElement(e), Dl(n, e, a), u.head.appendChild(n);
                                            break;
                                        default:
                                            throw Error(o(468, e))
                                    }
                                    n[xl] = l,
                                    _l(n),
                                    e = n
                                }
                                l.stateNode = e
                            }
                    else od(u, l.type, l.stateNode);
                    else l.stateNode = fd(u, e, l.memoizedProps);
                    else n !== e ? (n === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : n.count--, e === null ? od(u, l.type, l.stateNode) : fd(u, e, l.memoizedProps)) : e === null && l.stateNode !== null && ji(l, l.memoizedProps, a.memoizedProps)
                }
                break;
            case 27:
                Ll(t, l), Kl(l), e & 512 && (jl || a === null || xt(a, a.return)), a !== null && e & 4 && ji(l, l.memoizedProps, a.memoizedProps);
                break;
            case 5:
                if (Ll(t, l), Kl(l), e & 512 && (jl || a === null || xt(a, a.return)), l.flags & 32) {
                    u = l.stateNode;
                    try {
                        Wa(u, "")
                    } catch (U) {
                        el(l, l.return, U)
                    }
                }
                e & 4 && l.stateNode != null && (u = l.memoizedProps, ji(l, u, a !== null ? a.memoizedProps : u)), e & 1024 && (Ei = !0);
                break;
            case 6:
                if (Ll(t, l), Kl(l), e & 4) {
                    if (l.stateNode === null) throw Error(o(162));
                    e = l.memoizedProps, a = l.stateNode;
                    try {
                        a.nodeValue = e
                    } catch (U) {
                        el(l, l.return, U)
                    }
                }
                break;
            case 3:
                if (Dn = null, u = Tt, Tt = On(t.containerInfo), Ll(t, l), Tt = u, Kl(l), e & 4 && a !== null && a.memoizedState.isDehydrated) try {
                    Ee(t.containerInfo)
                } catch (U) {
                    el(l, l.return, U)
                }
                Ei && (Ei = !1, oh(l));
                break;
            case 4:
                e = Tt, Tt = On(l.stateNode.containerInfo), Ll(t, l), Kl(l), Tt = e;
                break;
            case 12:
                Ll(t, l), Kl(l);
                break;
            case 31:
                Ll(t, l), Kl(l), e & 4 && (e = l.updateQueue, e !== null && (l.updateQueue = null, vn(l, e)));
                break;
            case 13:
                Ll(t, l), Kl(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (gn = Fl()), e & 4 && (e = l.updateQueue, e !== null && (l.updateQueue = null, vn(l, e)));
                break;
            case 22:
                u = l.memoizedState !== null;
                var s = a !== null && a.memoizedState !== null,
                    v = Zt,
                    S = jl;
                if (Zt = v || u, jl = S || s, Ll(t, l), jl = S, Zt = v, Kl(l), e & 8192) l: for (t = l.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, u && (a === null || s || Zt || jl || Ga(l)), a = null, t = l;;) {
                    if (t.tag === 5 || t.tag === 26) {
                        if (a === null) {
                            s = a = t;
                            try {
                                if (n = s.stateNode, u) c = n.style, typeof c.setProperty == "function" ? c.setProperty("display", "none", "important") : c.display = "none";
                                else {
                                    i = s.stateNode;
                                    var j = s.memoizedProps.style,
                                        y = j != null && j.hasOwnProperty("display") ? j.display : null;
                                    i.style.display = y == null || typeof y == "boolean" ? "" : ("" + y).trim()
                                }
                            } catch (U) {
                                el(s, s.return, U)
                            }
                        }
                    } else if (t.tag === 6) {
                        if (a === null) {
                            s = t;
                            try {
                                s.stateNode.nodeValue = u ? "" : s.memoizedProps
                            } catch (U) {
                                el(s, s.return, U)
                            }
                        }
                    } else if (t.tag === 18) {
                        if (a === null) {
                            s = t;
                            try {
                                var g = s.stateNode;
                                u ? Ph(g, !0) : Ph(s.stateNode, !1)
                            } catch (U) {
                                el(s, s.return, U)
                            }
                        }
                    } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === l) && t.child !== null) {
                        t.child.return = t, t = t.child;
                        continue
                    }
                    if (t === l) break l;
                    for (; t.sibling === null;) {
                        if (t.return === null || t.return === l) break l;
                        a === t && (a = null), t = t.return
                    }
                    a === t && (a = null), t.sibling.return = t.return, t = t.sibling
                }
                e & 4 && (e = l.updateQueue, e !== null && (a = e.retryQueue, a !== null && (e.retryQueue = null, vn(l, a))));
                break;
            case 19:
                Ll(t, l), Kl(l), e & 4 && (e = l.updateQueue, e !== null && (l.updateQueue = null, vn(l, e)));
                break;
            case 30:
                break;
            case 21:
                break;
            default:
                Ll(t, l), Kl(l)
        }
    }

    function Kl(l) {
        var t = l.flags;
        if (t & 2) {
            try {
                for (var a, e = l.return; e !== null;) {
                    if (th(e)) {
                        a = e;
                        break
                    }
                    e = e.return
                }
                if (a == null) throw Error(o(160));
                switch (a.tag) {
                    case 27:
                        var u = a.stateNode,
                            n = Ai(l);
                        rn(l, n, u);
                        break;
                    case 5:
                        var c = a.stateNode;
                        a.flags & 32 && (Wa(c, ""), a.flags &= -33);
                        var i = Ai(l);
                        rn(l, i, c);
                        break;
                    case 3:
                    case 4:
                        var s = a.stateNode.containerInfo,
                            v = Ai(l);
                        _i(l, v, s);
                        break;
                    default:
                        throw Error(o(161))
                }
            } catch (S) {
                el(l, l.return, S)
            }
            l.flags &= -3
        }
        t & 4096 && (l.flags &= -4097)
    }

    function oh(l) {
        if (l.subtreeFlags & 1024)
            for (l = l.child; l !== null;) {
                var t = l;
                oh(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), l = l.sibling
            }
    }

    function Lt(l, t) {
        if (t.subtreeFlags & 8772)
            for (t = t.child; t !== null;) uh(l, t.alternate, t), t = t.sibling
    }

    function Ga(l) {
        for (l = l.child; l !== null;) {
            var t = l;
            switch (t.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                    fa(4, t, t.return), Ga(t);
                    break;
                case 1:
                    xt(t, t.return);
                    var a = t.stateNode;
                    typeof a.componentWillUnmount == "function" && Po(t, t.return, a), Ga(t);
                    break;
                case 27:
                    mu(t.stateNode);
                case 26:
                case 5:
                    xt(t, t.return), Ga(t);
                    break;
                case 22:
                    t.memoizedState === null && Ga(t);
                    break;
                case 30:
                    Ga(t);
                    break;
                default:
                    Ga(t)
            }
            l = l.sibling
        }
    }

    function Kt(l, t, a) {
        for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null;) {
            var e = t.alternate,
                u = l,
                n = t,
                c = n.flags;
            switch (n.tag) {
                case 0:
                case 11:
                case 15:
                    Kt(u, n, a), eu(4, n);
                    break;
                case 1:
                    if (Kt(u, n, a), e = n, u = e.stateNode, typeof u.componentDidMount == "function") try {
                        u.componentDidMount()
                    } catch (v) {
                        el(e, e.return, v)
                    }
                    if (e = n, u = e.updateQueue, u !== null) {
                        var i = e.stateNode;
                        try {
                            var s = u.shared.hiddenCallbacks;
                            if (s !== null)
                                for (u.shared.hiddenCallbacks = null, u = 0; u < s.length; u++) Xs(s[u], i)
                        } catch (v) {
                            el(e, e.return, v)
                        }
                    }
                    a && c & 64 && Io(n), uu(n, n.return);
                    break;
                case 27:
                    ah(n);
                case 26:
                case 5:
                    Kt(u, n, a), a && e === null && c & 4 && lh(n), uu(n, n.return);
                    break;
                case 12:
                    Kt(u, n, a);
                    break;
                case 31:
                    Kt(u, n, a), a && c & 4 && ih(u, n);
                    break;
                case 13:
                    Kt(u, n, a), a && c & 4 && fh(u, n);
                    break;
                case 22:
                    n.memoizedState === null && Kt(u, n, a), uu(n, n.return);
                    break;
                case 30:
                    break;
                default:
                    Kt(u, n, a)
            }
            t = t.sibling
        }
    }

    function xi(l, t) {
        var a = null;
        l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (a = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (l != null && l.refCount++, a != null && Le(a))
    }

    function Mi(l, t) {
        l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Le(l))
    }

    function zt(l, t, a, e) {
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null;) hh(l, t, a, e), t = t.sibling
    }

    function hh(l, t, a, e) {
        var u = t.flags;
        switch (t.tag) {
            case 0:
            case 11:
            case 15:
                zt(l, t, a, e), u & 2048 && eu(9, t);
                break;
            case 1:
                zt(l, t, a, e);
                break;
            case 3:
                zt(l, t, a, e), u & 2048 && (l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Le(l)));
                break;
            case 12:
                if (u & 2048) {
                    zt(l, t, a, e), l = t.stateNode;
                    try {
                        var n = t.memoizedProps,
                            c = n.id,
                            i = n.onPostCommit;
                        typeof i == "function" && i(c, t.alternate === null ? "mount" : "update", l.passiveEffectDuration, -0)
                    } catch (s) {
                        el(t, t.return, s)
                    }
                } else zt(l, t, a, e);
                break;
            case 31:
                zt(l, t, a, e);
                break;
            case 13:
                zt(l, t, a, e);
                break;
            case 23:
                break;
            case 22:
                n = t.stateNode, c = t.alternate, t.memoizedState !== null ? n._visibility & 2 ? zt(l, t, a, e) : nu(l, t) : n._visibility & 2 ? zt(l, t, a, e) : (n._visibility |= 2, ve(l, t, a, e, (t.subtreeFlags & 10256) !== 0 || !1)), u & 2048 && xi(c, t);
                break;
            case 24:
                zt(l, t, a, e), u & 2048 && Mi(t.alternate, t);
                break;
            default:
                zt(l, t, a, e)
        }
    }

    function ve(l, t, a, e, u) {
        for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null;) {
            var n = l,
                c = t,
                i = a,
                s = e,
                v = c.flags;
            switch (c.tag) {
                case 0:
                case 11:
                case 15:
                    ve(n, c, i, s, u), eu(8, c);
                    break;
                case 23:
                    break;
                case 22:
                    var S = c.stateNode;
                    c.memoizedState !== null ? S._visibility & 2 ? ve(n, c, i, s, u) : nu(n, c) : (S._visibility |= 2, ve(n, c, i, s, u)), u && v & 2048 && xi(c.alternate, c);
                    break;
                case 24:
                    ve(n, c, i, s, u), u && v & 2048 && Mi(c.alternate, c);
                    break;
                default:
                    ve(n, c, i, s, u)
            }
            t = t.sibling
        }
    }

    function nu(l, t) {
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null;) {
                var a = l,
                    e = t,
                    u = e.flags;
                switch (e.tag) {
                    case 22:
                        nu(a, e), u & 2048 && xi(e.alternate, e);
                        break;
                    case 24:
                        nu(a, e), u & 2048 && Mi(e.alternate, e);
                        break;
                    default:
                        nu(a, e)
                }
                t = t.sibling
            }
    }
    var cu = 8192;

    function ye(l, t, a) {
        if (l.subtreeFlags & cu)
            for (l = l.child; l !== null;) dh(l, t, a), l = l.sibling
    }

    function dh(l, t, a) {
        switch (l.tag) {
            case 26:
                ye(l, t, a), l.flags & cu && l.memoizedState !== null && Fr(a, Tt, l.memoizedState, l.memoizedProps);
                break;
            case 5:
                ye(l, t, a);
                break;
            case 3:
            case 4:
                var e = Tt;
                Tt = On(l.stateNode.containerInfo), ye(l, t, a), Tt = e;
                break;
            case 22:
                l.memoizedState === null && (e = l.alternate, e !== null && e.memoizedState !== null ? (e = cu, cu = 16777216, ye(l, t, a), cu = e) : ye(l, t, a));
                break;
            default:
                ye(l, t, a)
        }
    }

    function mh(l) {
        var t = l.alternate;
        if (t !== null && (l = t.child, l !== null)) {
            t.child = null;
            do t = l.sibling, l.sibling = null, l = t; while (l !== null)
        }
    }

    function iu(l) {
        var t = l.deletions;
        if ((l.flags & 16) !== 0) {
            if (t !== null)
                for (var a = 0; a < t.length; a++) {
                    var e = t[a];
                    El = e, vh(e, l)
                }
            mh(l)
        }
        if (l.subtreeFlags & 10256)
            for (l = l.child; l !== null;) rh(l), l = l.sibling
    }

    function rh(l) {
        switch (l.tag) {
            case 0:
            case 11:
            case 15:
                iu(l), l.flags & 2048 && fa(9, l, l.return);
                break;
            case 3:
                iu(l);
                break;
            case 12:
                iu(l);
                break;
            case 22:
                var t = l.stateNode;
                l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, yn(l)) : iu(l);
                break;
            default:
                iu(l)
        }
    }

    function yn(l) {
        var t = l.deletions;
        if ((l.flags & 16) !== 0) {
            if (t !== null)
                for (var a = 0; a < t.length; a++) {
                    var e = t[a];
                    El = e, vh(e, l)
                }
            mh(l)
        }
        for (l = l.child; l !== null;) {
            switch (t = l, t.tag) {
                case 0:
                case 11:
                case 15:
                    fa(8, t, t.return), yn(t);
                    break;
                case 22:
                    a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, yn(t));
                    break;
                default:
                    yn(t)
            }
            l = l.sibling
        }
    }

    function vh(l, t) {
        for (; El !== null;) {
            var a = El;
            switch (a.tag) {
                case 0:
                case 11:
                case 15:
                    fa(8, a, t);
                    break;
                case 23:
                case 22:
                    if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
                        var e = a.memoizedState.cachePool.pool;
                        e != null && e.refCount++
                    }
                    break;
                case 24:
                    Le(a.memoizedState.cache)
            }
            if (e = a.child, e !== null) e.return = a, El = e;
            else l: for (a = l; El !== null;) {
                e = El;
                var u = e.sibling,
                    n = e.return;
                if (nh(e), e === a) {
                    El = null;
                    break l
                }
                if (u !== null) {
                    u.return = n, El = u;
                    break l
                }
                El = n
            }
        }
    }
    var dr = {
            getCacheForType: function(l) {
                var t = Ol(Tl),
                    a = t.data.get(l);
                return a === void 0 && (a = l(), t.data.set(l, a)), a
            },
            cacheSignal: function() {
                return Ol(Tl).controller.signal
            }
        },
        mr = typeof WeakMap == "function" ? WeakMap : Map,
        ll = 0,
        sl = null,
        J = null,
        k = 0,
        al = 0,
        ut = null,
        sa = !1,
        ge = !1,
        Oi = !1,
        Jt = 0,
        yl = 0,
        oa = 0,
        Xa = 0,
        Ni = 0,
        nt = 0,
        be = 0,
        fu = null,
        Jl = null,
        Di = !1,
        gn = 0,
        yh = 0,
        bn = 1 / 0,
        Sn = null,
        ha = null,
        Al = 0,
        da = null,
        Se = null,
        wt = 0,
        Ui = 0,
        Hi = null,
        gh = null,
        su = 0,
        Ci = null;

    function ct() {
        return (ll & 2) !== 0 && k !== 0 ? k & -k : z.T !== null ? Xi() : Uf()
    }

    function bh() {
        if (nt === 0)
            if ((k & 536870912) === 0 || F) {
                var l = Eu;
                Eu <<= 1, (Eu & 3932160) === 0 && (Eu = 262144), nt = l
            } else nt = 536870912;
        return l = at.current, l !== null && (l.flags |= 32), nt
    }

    function wl(l, t, a) {
        (l === sl && (al === 2 || al === 9) || l.cancelPendingCommit !== null) && (Te(l, 0), ma(l, k, nt, !1)), Ne(l, a), ((ll & 2) === 0 || l !== sl) && (l === sl && ((ll & 2) === 0 && (Xa |= a), yl === 4 && ma(l, k, nt, !1)), Mt(l))
    }

    function Sh(l, t, a) {
        if ((ll & 6) !== 0) throw Error(o(327));
        var e = !a && (t & 127) === 0 && (t & l.expiredLanes) === 0 || Oe(l, t),
            u = e ? yr(l, t) : qi(l, t, !0),
            n = e;
        do {
            if (u === 0) {
                ge && !e && ma(l, t, 0, !1);
                break
            } else {
                if (a = l.current.alternate, n && !rr(a)) {
                    u = qi(l, t, !1), n = !1;
                    continue
                }
                if (u === 2) {
                    if (n = t, l.errorRecoveryDisabledLanes & n) var c = 0;
                    else c = l.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
                    if (c !== 0) {
                        t = c;
                        l: {
                            var i = l;u = fu;
                            var s = i.current.memoizedState.isDehydrated;
                            if (s && (Te(i, c).flags |= 256), c = qi(i, c, !1), c !== 2) {
                                if (Oi && !s) {
                                    i.errorRecoveryDisabledLanes |= n, Xa |= n, u = 4;
                                    break l
                                }
                                n = Jl, Jl = u, n !== null && (Jl === null ? Jl = n : Jl.push.apply(Jl, n))
                            }
                            u = c
                        }
                        if (n = !1, u !== 2) continue
                    }
                }
                if (u === 1) {
                    Te(l, 0), ma(l, t, 0, !0);
                    break
                }
                l: {
                    switch (e = l, n = u, n) {
                        case 0:
                        case 1:
                            throw Error(o(345));
                        case 4:
                            if ((t & 4194048) !== t) break;
                        case 6:
                            ma(e, t, nt, !sa);
                            break l;
                        case 2:
                            Jl = null;
                            break;
                        case 3:
                        case 5:
                            break;
                        default:
                            throw Error(o(329))
                    }
                    if ((t & 62914560) === t && (u = gn + 300 - Fl(), 10 < u)) {
                        if (ma(e, t, nt, !sa), Mu(e, 0, !0) !== 0) break l;
                        wt = t, e.timeoutHandle = $h(Th.bind(null, e, a, Jl, Sn, Di, t, nt, Xa, be, sa, n, "Throttled", -0, 0), u);
                        break l
                    }
                    Th(e, a, Jl, Sn, Di, t, nt, Xa, be, sa, n, null, -0, 0)
                }
            }
            break
        } while (!0);
        Mt(l)
    }

    function Th(l, t, a, e, u, n, c, i, s, v, S, j, y, g) {
        if (l.timeoutHandle = -1, j = t.subtreeFlags, j & 8192 || (j & 16785408) === 16785408) {
            j = {
                stylesheets: null,
                count: 0,
                imgCount: 0,
                imgBytes: 0,
                suspenseyImages: [],
                waitingForImages: !0,
                waitingForViewTransition: !1,
                unsuspend: Ut
            }, dh(t, n, j);
            var U = (n & 62914560) === n ? gn - Fl() : (n & 4194048) === n ? yh - Fl() : 0;
            if (U = Ir(j, U), U !== null) {
                wt = n, l.cancelPendingCommit = U(Mh.bind(null, l, t, n, a, e, u, c, i, s, S, j, null, y, g)), ma(l, n, c, !v);
                return
            }
        }
        Mh(l, t, n, a, e, u, c, i, s)
    }

    function rr(l) {
        for (var t = l;;) {
            var a = t.tag;
            if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
                for (var e = 0; e < a.length; e++) {
                    var u = a[e],
                        n = u.getSnapshot;
                    u = u.value;
                    try {
                        if (!lt(n(), u)) return !1
                    } catch {
                        return !1
                    }
                }
            if (a = t.child, t.subtreeFlags & 16384 && a !== null) a.return = t, t = a;
            else {
                if (t === l) break;
                for (; t.sibling === null;) {
                    if (t.return === null || t.return === l) return !0;
                    t = t.return
                }
                t.sibling.return = t.return, t = t.sibling
            }
        }
        return !0
    }

    function ma(l, t, a, e) {
        t &= ~Ni, t &= ~Xa, l.suspendedLanes |= t, l.pingedLanes &= ~t, e && (l.warmLanes |= t), e = l.expirationTimes;
        for (var u = t; 0 < u;) {
            var n = 31 - Pl(u),
                c = 1 << n;
            e[n] = -1, u &= ~c
        }
        a !== 0 && Of(l, a, t)
    }

    function Tn() {
        return (ll & 6) === 0 ? (ou(0), !1) : !0
    }

    function Ri() {
        if (J !== null) {
            if (al === 0) var l = J.return;
            else l = J, qt = Da = null, Fc(l), oe = null, Je = 0, l = J;
            for (; l !== null;) Fo(l.alternate, l), l = l.return;
            J = null
        }
    }

    function Te(l, t) {
        var a = l.timeoutHandle;
        a !== -1 && (l.timeoutHandle = -1, Cr(a)), a = l.cancelPendingCommit, a !== null && (l.cancelPendingCommit = null, a()), wt = 0, Ri(), sl = l, J = a = Ct(l.current, null), k = t, al = 0, ut = null, sa = !1, ge = Oe(l, t), Oi = !1, be = nt = Ni = Xa = oa = yl = 0, Jl = fu = null, Di = !1, (t & 8) !== 0 && (t |= t & 32);
        var e = l.entangledLanes;
        if (e !== 0)
            for (l = l.entanglements, e &= t; 0 < e;) {
                var u = 31 - Pl(e),
                    n = 1 << u;
                t |= l[u], e &= ~n
            }
        return Jt = t, Xu(), a
    }

    function zh(l, t) {
        V = null, z.H = lu, t === se || t === ku ? (t = qs(), al = 3) : t === Gc ? (t = qs(), al = 4) : al = t === mi ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, ut = t, J === null && (yl = 1, sn(l, ht(t, l.current)))
    }

    function ph() {
        var l = at.current;
        return l === null ? !0 : (k & 4194048) === k ? vt === null : (k & 62914560) === k || (k & 536870912) !== 0 ? l === vt : !1
    }

    function jh() {
        var l = z.H;
        return z.H = lu, l === null ? lu : l
    }

    function Ah() {
        var l = z.A;
        return z.A = dr, l
    }

    function zn() {
        yl = 4, sa || (k & 4194048) !== k && at.current !== null || (ge = !0), (oa & 134217727) === 0 && (Xa & 134217727) === 0 || sl === null || ma(sl, k, nt, !1)
    }

    function qi(l, t, a) {
        var e = ll;
        ll |= 2;
        var u = jh(),
            n = Ah();
        (sl !== l || k !== t) && (Sn = null, Te(l, t)), t = !1;
        var c = yl;
        l: do try {
                if (al !== 0 && J !== null) {
                    var i = J,
                        s = ut;
                    switch (al) {
                        case 8:
                            Ri(), c = 6;
                            break l;
                        case 3:
                        case 2:
                        case 9:
                        case 6:
                            at.current === null && (t = !0);
                            var v = al;
                            if (al = 0, ut = null, ze(l, i, s, v), a && ge) {
                                c = 0;
                                break l
                            }
                            break;
                        default:
                            v = al, al = 0, ut = null, ze(l, i, s, v)
                    }
                }
                vr(), c = yl;
                break
            } catch (S) {
                zh(l, S)
            }
            while (!0);
            return t && l.shellSuspendCounter++, qt = Da = null, ll = e, z.H = u, z.A = n, J === null && (sl = null, k = 0, Xu()), c
    }

    function vr() {
        for (; J !== null;) _h(J)
    }

    function yr(l, t) {
        var a = ll;
        ll |= 2;
        var e = jh(),
            u = Ah();
        sl !== l || k !== t ? (Sn = null, bn = Fl() + 500, Te(l, t)) : ge = Oe(l, t);
        l: do try {
                if (al !== 0 && J !== null) {
                    t = J;
                    var n = ut;
                    t: switch (al) {
                        case 1:
                            al = 0, ut = null, ze(l, t, n, 1);
                            break;
                        case 2:
                        case 9:
                            if (Cs(n)) {
                                al = 0, ut = null, Eh(t);
                                break
                            }
                            t = function() {
                                al !== 2 && al !== 9 || sl !== l || (al = 7), Mt(l)
                            }, n.then(t, t);
                            break l;
                        case 3:
                            al = 7;
                            break l;
                        case 4:
                            al = 5;
                            break l;
                        case 7:
                            Cs(n) ? (al = 0, ut = null, Eh(t)) : (al = 0, ut = null, ze(l, t, n, 7));
                            break;
                        case 5:
                            var c = null;
                            switch (J.tag) {
                                case 26:
                                    c = J.memoizedState;
                                case 5:
                                case 27:
                                    var i = J;
                                    if (c ? hd(c) : i.stateNode.complete) {
                                        al = 0, ut = null;
                                        var s = i.sibling;
                                        if (s !== null) J = s;
                                        else {
                                            var v = i.return;
                                            v !== null ? (J = v, pn(v)) : J = null
                                        }
                                        break t
                                    }
                            }
                            al = 0, ut = null, ze(l, t, n, 5);
                            break;
                        case 6:
                            al = 0, ut = null, ze(l, t, n, 6);
                            break;
                        case 8:
                            Ri(), yl = 6;
                            break l;
                        default:
                            throw Error(o(462))
                    }
                }
                gr();
                break
            } catch (S) {
                zh(l, S)
            }
            while (!0);
            return qt = Da = null, z.H = e, z.A = u, ll = a, J !== null ? 0 : (sl = null, k = 0, Xu(), yl)
    }

    function gr() {
        for (; J !== null && !Xd();) _h(J)
    }

    function _h(l) {
        var t = Wo(l.alternate, l, Jt);
        l.memoizedProps = l.pendingProps, t === null ? pn(l) : J = t
    }

    function Eh(l) {
        var t = l,
            a = t.alternate;
        switch (t.tag) {
            case 15:
            case 0:
                t = Vo(a, t, t.pendingProps, t.type, void 0, k);
                break;
            case 11:
                t = Vo(a, t, t.pendingProps, t.type.render, t.ref, k);
                break;
            case 5:
                Fc(t);
            default:
                Fo(a, t), t = J = js(t, Jt), t = Wo(a, t, Jt)
        }
        l.memoizedProps = l.pendingProps, t === null ? pn(l) : J = t
    }

    function ze(l, t, a, e) {
        qt = Da = null, Fc(t), oe = null, Je = 0;
        var u = t.return;
        try {
            if (nr(l, u, t, a, k)) {
                yl = 1, sn(l, ht(a, l.current)), J = null;
                return
            }
        } catch (n) {
            if (u !== null) throw J = u, n;
            yl = 1, sn(l, ht(a, l.current)), J = null;
            return
        }
        t.flags & 32768 ? (F || e === 1 ? l = !0 : ge || (k & 536870912) !== 0 ? l = !1 : (sa = l = !0, (e === 2 || e === 9 || e === 3 || e === 6) && (e = at.current, e !== null && e.tag === 13 && (e.flags |= 16384))), xh(t, l)) : pn(t)
    }

    function pn(l) {
        var t = l;
        do {
            if ((t.flags & 32768) !== 0) {
                xh(t, sa);
                return
            }
            l = t.return;
            var a = fr(t.alternate, t, Jt);
            if (a !== null) {
                J = a;
                return
            }
            if (t = t.sibling, t !== null) {
                J = t;
                return
            }
            J = t = l
        } while (t !== null);
        yl === 0 && (yl = 5)
    }

    function xh(l, t) {
        do {
            var a = sr(l.alternate, l);
            if (a !== null) {
                a.flags &= 32767, J = a;
                return
            }
            if (a = l.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (l = l.sibling, l !== null)) {
                J = l;
                return
            }
            J = l = a
        } while (l !== null);
        yl = 6, J = null
    }

    function Mh(l, t, a, e, u, n, c, i, s) {
        l.cancelPendingCommit = null;
        do jn(); while (Al !== 0);
        if ((ll & 6) !== 0) throw Error(o(327));
        if (t !== null) {
            if (t === l.current) throw Error(o(177));
            if (n = t.lanes | t.childLanes, n |= Ac, $d(l, a, n, c, i, s), l === sl && (J = sl = null, k = 0), Se = t, da = l, wt = a, Ui = n, Hi = u, gh = e, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, zr(Au, function() {
                    return Hh(), null
                })) : (l.callbackNode = null, l.callbackPriority = 0), e = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || e) {
                e = z.T, z.T = null, u = M.p, M.p = 2, c = ll, ll |= 4;
                try {
                    or(l, t, a)
                } finally {
                    ll = c, M.p = u, z.T = e
                }
            }
            Al = 1, Oh(), Nh(), Dh()
        }
    }

    function Oh() {
        if (Al === 1) {
            Al = 0;
            var l = da,
                t = Se,
                a = (t.flags & 13878) !== 0;
            if ((t.subtreeFlags & 13878) !== 0 || a) {
                a = z.T, z.T = null;
                var e = M.p;
                M.p = 2;
                var u = ll;
                ll |= 4;
                try {
                    sh(t, l);
                    var n = ki,
                        c = rs(l.containerInfo),
                        i = n.focusedElem,
                        s = n.selectionRange;
                    if (c !== i && i && i.ownerDocument && ms(i.ownerDocument.documentElement, i)) {
                        if (s !== null && Sc(i)) {
                            var v = s.start,
                                S = s.end;
                            if (S === void 0 && (S = v), "selectionStart" in i) i.selectionStart = v, i.selectionEnd = Math.min(S, i.value.length);
                            else {
                                var j = i.ownerDocument || document,
                                    y = j && j.defaultView || window;
                                if (y.getSelection) {
                                    var g = y.getSelection(),
                                        U = i.textContent.length,
                                        Y = Math.min(s.start, U),
                                        il = s.end === void 0 ? Y : Math.min(s.end, U);
                                    !g.extend && Y > il && (c = il, il = Y, Y = c);
                                    var m = ds(i, Y),
                                        h = ds(i, il);
                                    if (m && h && (g.rangeCount !== 1 || g.anchorNode !== m.node || g.anchorOffset !== m.offset || g.focusNode !== h.node || g.focusOffset !== h.offset)) {
                                        var r = j.createRange();
                                        r.setStart(m.node, m.offset), g.removeAllRanges(), Y > il ? (g.addRange(r), g.extend(h.node, h.offset)) : (r.setEnd(h.node, h.offset), g.addRange(r))
                                    }
                                }
                            }
                        }
                        for (j = [], g = i; g = g.parentNode;) g.nodeType === 1 && j.push({
                            element: g,
                            left: g.scrollLeft,
                            top: g.scrollTop
                        });
                        for (typeof i.focus == "function" && i.focus(), i = 0; i < j.length; i++) {
                            var p = j[i];
                            p.element.scrollLeft = p.left, p.element.scrollTop = p.top
                        }
                    }
                    Rn = !!wi, ki = wi = null
                } finally {
                    ll = u, M.p = e, z.T = a
                }
            }
            l.current = t, Al = 2
        }
    }

    function Nh() {
        if (Al === 2) {
            Al = 0;
            var l = da,
                t = Se,
                a = (t.flags & 8772) !== 0;
            if ((t.subtreeFlags & 8772) !== 0 || a) {
                a = z.T, z.T = null;
                var e = M.p;
                M.p = 2;
                var u = ll;
                ll |= 4;
                try {
                    uh(l, t.alternate, t)
                } finally {
                    ll = u, M.p = e, z.T = a
                }
            }
            Al = 3
        }
    }

    function Dh() {
        if (Al === 4 || Al === 3) {
            Al = 0, Qd();
            var l = da,
                t = Se,
                a = wt,
                e = gh;
            (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? Al = 5 : (Al = 0, Se = da = null, Uh(l, l.pendingLanes));
            var u = l.pendingLanes;
            if (u === 0 && (ha = null), lc(a), t = t.stateNode, Il && typeof Il.onCommitFiberRoot == "function") try {
                Il.onCommitFiberRoot(Me, t, void 0, (t.current.flags & 128) === 128)
            } catch {}
            if (e !== null) {
                t = z.T, u = M.p, M.p = 2, z.T = null;
                try {
                    for (var n = l.onRecoverableError, c = 0; c < e.length; c++) {
                        var i = e[c];
                        n(i.value, {
                            componentStack: i.stack
                        })
                    }
                } finally {
                    z.T = t, M.p = u
                }
            }(wt & 3) !== 0 && jn(), Mt(l), u = l.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? l === Ci ? su++ : (su = 0, Ci = l) : su = 0, ou(0)
        }
    }

    function Uh(l, t) {
        (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Le(t)))
    }

    function jn() {
        return Oh(), Nh(), Dh(), Hh()
    }

    function Hh() {
        if (Al !== 5) return !1;
        var l = da,
            t = Ui;
        Ui = 0;
        var a = lc(wt),
            e = z.T,
            u = M.p;
        try {
            M.p = 32 > a ? 32 : a, z.T = null, a = Hi, Hi = null;
            var n = da,
                c = wt;
            if (Al = 0, Se = da = null, wt = 0, (ll & 6) !== 0) throw Error(o(331));
            var i = ll;
            if (ll |= 4, rh(n.current), hh(n, n.current, c, a), ll = i, ou(0, !1), Il && typeof Il.onPostCommitFiberRoot == "function") try {
                Il.onPostCommitFiberRoot(Me, n)
            } catch {}
            return !0
        } finally {
            M.p = u, z.T = e, Uh(l, t)
        }
    }

    function Ch(l, t, a) {
        t = ht(a, t), t = di(l.stateNode, t, 2), l = na(l, t, 2), l !== null && (Ne(l, 2), Mt(l))
    }

    function el(l, t, a) {
        if (l.tag === 3) Ch(l, l, a);
        else
            for (; t !== null;) {
                if (t.tag === 3) {
                    Ch(t, l, a);
                    break
                } else if (t.tag === 1) {
                    var e = t.stateNode;
                    if (typeof t.type.getDerivedStateFromError == "function" || typeof e.componentDidCatch == "function" && (ha === null || !ha.has(e))) {
                        l = ht(a, l), a = Ro(2), e = na(t, a, 2), e !== null && (qo(a, e, t, l), Ne(e, 2), Mt(e));
                        break
                    }
                }
                t = t.return
            }
    }

    function Bi(l, t, a) {
        var e = l.pingCache;
        if (e === null) {
            e = l.pingCache = new mr;
            var u = new Set;
            e.set(t, u)
        } else u = e.get(t), u === void 0 && (u = new Set, e.set(t, u));
        u.has(a) || (Oi = !0, u.add(a), l = br.bind(null, l, t, a), t.then(l, l))
    }

    function br(l, t, a) {
        var e = l.pingCache;
        e !== null && e.delete(t), l.pingedLanes |= l.suspendedLanes & a, l.warmLanes &= ~a, sl === l && (k & a) === a && (yl === 4 || yl === 3 && (k & 62914560) === k && 300 > Fl() - gn ? (ll & 2) === 0 && Te(l, 0) : Ni |= a, be === k && (be = 0)), Mt(l)
    }

    function Rh(l, t) {
        t === 0 && (t = Mf()), l = Ma(l, t), l !== null && (Ne(l, t), Mt(l))
    }

    function Sr(l) {
        var t = l.memoizedState,
            a = 0;
        t !== null && (a = t.retryLane), Rh(l, a)
    }

    function Tr(l, t) {
        var a = 0;
        switch (l.tag) {
            case 31:
            case 13:
                var e = l.stateNode,
                    u = l.memoizedState;
                u !== null && (a = u.retryLane);
                break;
            case 19:
                e = l.stateNode;
                break;
            case 22:
                e = l.stateNode._retryCache;
                break;
            default:
                throw Error(o(314))
        }
        e !== null && e.delete(t), Rh(l, a)
    }

    function zr(l, t) {
        return $n(l, t)
    }
    var An = null,
        pe = null,
        Yi = !1,
        _n = !1,
        Gi = !1,
        ra = 0;

    function Mt(l) {
        l !== pe && l.next === null && (pe === null ? An = pe = l : pe = pe.next = l), _n = !0, Yi || (Yi = !0, jr())
    }

    function ou(l, t) {
        if (!Gi && _n) {
            Gi = !0;
            do
                for (var a = !1, e = An; e !== null;) {
                    if (l !== 0) {
                        var u = e.pendingLanes;
                        if (u === 0) var n = 0;
                        else {
                            var c = e.suspendedLanes,
                                i = e.pingedLanes;
                            n = (1 << 31 - Pl(42 | l) + 1) - 1, n &= u & ~(c & ~i), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0
                        }
                        n !== 0 && (a = !0, Gh(e, n))
                    } else n = k, n = Mu(e, e === sl ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), (n & 3) === 0 || Oe(e, n) || (a = !0, Gh(e, n));
                    e = e.next
                }
            while (a);
            Gi = !1
        }
    }

    function pr() {
        qh()
    }

    function qh() {
        _n = Yi = !1;
        var l = 0;
        ra !== 0 && Hr() && (l = ra);
        for (var t = Fl(), a = null, e = An; e !== null;) {
            var u = e.next,
                n = Bh(e, t);
            n === 0 ? (e.next = null, a === null ? An = u : a.next = u, u === null && (pe = a)) : (a = e, (l !== 0 || (n & 3) !== 0) && (_n = !0)), e = u
        }
        Al !== 0 && Al !== 5 || ou(l), ra !== 0 && (ra = 0)
    }

    function Bh(l, t) {
        for (var a = l.suspendedLanes, e = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n;) {
            var c = 31 - Pl(n),
                i = 1 << c,
                s = u[c];
            s === -1 ? ((i & a) === 0 || (i & e) !== 0) && (u[c] = Wd(i, t)) : s <= t && (l.expiredLanes |= i), n &= ~i
        }
        if (t = sl, a = k, a = Mu(l, l === t ? a : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1), e = l.callbackNode, a === 0 || l === t && (al === 2 || al === 9) || l.cancelPendingCommit !== null) return e !== null && e !== null && Fn(e), l.callbackNode = null, l.callbackPriority = 0;
        if ((a & 3) === 0 || Oe(l, a)) {
            if (t = a & -a, t === l.callbackPriority) return t;
            switch (e !== null && Fn(e), lc(a)) {
                case 2:
                case 8:
                    a = Ef;
                    break;
                case 32:
                    a = Au;
                    break;
                case 268435456:
                    a = xf;
                    break;
                default:
                    a = Au
            }
            return e = Yh.bind(null, l), a = $n(a, e), l.callbackPriority = t, l.callbackNode = a, t
        }
        return e !== null && e !== null && Fn(e), l.callbackPriority = 2, l.callbackNode = null, 2
    }

    function Yh(l, t) {
        if (Al !== 0 && Al !== 5) return l.callbackNode = null, l.callbackPriority = 0, null;
        var a = l.callbackNode;
        if (jn() && l.callbackNode !== a) return null;
        var e = k;
        return e = Mu(l, l === sl ? e : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1), e === 0 ? null : (Sh(l, e, t), Bh(l, Fl()), l.callbackNode != null && l.callbackNode === a ? Yh.bind(null, l) : null)
    }

    function Gh(l, t) {
        if (jn()) return null;
        Sh(l, t, !0)
    }

    function jr() {
        Rr(function() {
            (ll & 6) !== 0 ? $n(_f, pr) : qh()
        })
    }

    function Xi() {
        if (ra === 0) {
            var l = ie;
            l === 0 && (l = _u, _u <<= 1, (_u & 261888) === 0 && (_u = 256)), ra = l
        }
        return ra
    }

    function Xh(l) {
        return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Uu("" + l)
    }

    function Qh(l, t) {
        var a = t.ownerDocument.createElement("input");
        return a.name = t.name, a.value = t.value, l.id && a.setAttribute("form", l.id), t.parentNode.insertBefore(a, t), l = new FormData(l), a.parentNode.removeChild(a), l
    }

    function Ar(l, t, a, e, u) {
        if (t === "submit" && a && a.stateNode === u) {
            var n = Xh((u[Ql] || null).action),
                c = e.submitter;
            c && (t = (t = c[Ql] || null) ? Xh(t.formAction) : c.getAttribute("formAction"), t !== null && (n = t, c = null));
            var i = new qu("action", "action", null, e, u);
            l.push({
                event: i,
                listeners: [{
                    instance: null,
                    listener: function() {
                        if (e.defaultPrevented) {
                            if (ra !== 0) {
                                var s = c ? Qh(u, c) : new FormData(u);
                                ci(a, {
                                    pending: !0,
                                    data: s,
                                    method: u.method,
                                    action: n
                                }, null, s)
                            }
                        } else typeof n == "function" && (i.preventDefault(), s = c ? Qh(u, c) : new FormData(u), ci(a, {
                            pending: !0,
                            data: s,
                            method: u.method,
                            action: n
                        }, n, s))
                    },
                    currentTarget: u
                }]
            })
        }
    }
    for (var Qi = 0; Qi < jc.length; Qi++) {
        var Zi = jc[Qi],
            _r = Zi.toLowerCase(),
            Er = Zi[0].toUpperCase() + Zi.slice(1);
        St(_r, "on" + Er)
    }
    St(gs, "onAnimationEnd"), St(bs, "onAnimationIteration"), St(Ss, "onAnimationStart"), St("dblclick", "onDoubleClick"), St("focusin", "onFocus"), St("focusout", "onBlur"), St(Zm, "onTransitionRun"), St(Vm, "onTransitionStart"), St(Lm, "onTransitionCancel"), St(Ts, "onTransitionEnd"), wa("onMouseEnter", ["mouseout", "mouseover"]), wa("onMouseLeave", ["mouseout", "mouseover"]), wa("onPointerEnter", ["pointerout", "pointerover"]), wa("onPointerLeave", ["pointerout", "pointerover"]), Aa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Aa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Aa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), Aa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Aa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Aa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var hu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
        xr = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(hu));

    function Zh(l, t) {
        t = (t & 4) !== 0;
        for (var a = 0; a < l.length; a++) {
            var e = l[a],
                u = e.event;
            e = e.listeners;
            l: {
                var n = void 0;
                if (t)
                    for (var c = e.length - 1; 0 <= c; c--) {
                        var i = e[c],
                            s = i.instance,
                            v = i.currentTarget;
                        if (i = i.listener, s !== n && u.isPropagationStopped()) break l;
                        n = i, u.currentTarget = v;
                        try {
                            n(u)
                        } catch (S) {
                            Gu(S)
                        }
                        u.currentTarget = null, n = s
                    } else
                        for (c = 0; c < e.length; c++) {
                            if (i = e[c], s = i.instance, v = i.currentTarget, i = i.listener, s !== n && u.isPropagationStopped()) break l;
                            n = i, u.currentTarget = v;
                            try {
                                n(u)
                            } catch (S) {
                                Gu(S)
                            }
                            u.currentTarget = null, n = s
                        }
            }
        }
    }

    function w(l, t) {
        var a = t[tc];
        a === void 0 && (a = t[tc] = new Set);
        var e = l + "__bubble";
        a.has(e) || (Vh(t, l, 2, !1), a.add(e))
    }

    function Vi(l, t, a) {
        var e = 0;
        t && (e |= 4), Vh(a, l, e, t)
    }
    var En = "_reactListening" + Math.random().toString(36).slice(2);

    function Li(l) {
        if (!l[En]) {
            l[En] = !0, Rf.forEach(function(a) {
                a !== "selectionchange" && (xr.has(a) || Vi(a, !1, l), Vi(a, !0, l))
            });
            var t = l.nodeType === 9 ? l : l.ownerDocument;
            t === null || t[En] || (t[En] = !0, Vi("selectionchange", !1, t))
        }
    }

    function Vh(l, t, a, e) {
        switch (bd(t)) {
            case 2:
                var u = t0;
                break;
            case 8:
                u = a0;
                break;
            default:
                u = nf
        }
        a = u.bind(null, t, a, l), u = void 0, !oc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), e ? u !== void 0 ? l.addEventListener(t, a, {
            capture: !0,
            passive: u
        }) : l.addEventListener(t, a, !0) : u !== void 0 ? l.addEventListener(t, a, {
            passive: u
        }) : l.addEventListener(t, a, !1)
    }

    function Ki(l, t, a, e, u) {
        var n = e;
        if ((t & 1) === 0 && (t & 2) === 0 && e !== null) l: for (;;) {
            if (e === null) return;
            var c = e.tag;
            if (c === 3 || c === 4) {
                var i = e.stateNode.containerInfo;
                if (i === u) break;
                if (c === 4)
                    for (c = e.return; c !== null;) {
                        var s = c.tag;
                        if ((s === 3 || s === 4) && c.stateNode.containerInfo === u) return;
                        c = c.return
                    }
                for (; i !== null;) {
                    if (c = La(i), c === null) return;
                    if (s = c.tag, s === 5 || s === 6 || s === 26 || s === 27) {
                        e = n = c;
                        continue l
                    }
                    i = i.parentNode
                }
            }
            e = e.return
        }
        wf(function() {
            var v = n,
                S = fc(a),
                j = [];
            l: {
                var y = zs.get(l);
                if (y !== void 0) {
                    var g = qu,
                        U = l;
                    switch (l) {
                        case "keypress":
                            if (Cu(a) === 0) break l;
                        case "keydown":
                        case "keyup":
                            g = Tm;
                            break;
                        case "focusin":
                            U = "focus", g = rc;
                            break;
                        case "focusout":
                            U = "blur", g = rc;
                            break;
                        case "beforeblur":
                        case "afterblur":
                            g = rc;
                            break;
                        case "click":
                            if (a.button === 2) break l;
                        case "auxclick":
                        case "dblclick":
                        case "mousedown":
                        case "mousemove":
                        case "mouseup":
                        case "mouseout":
                        case "mouseover":
                        case "contextmenu":
                            g = $f;
                            break;
                        case "drag":
                        case "dragend":
                        case "dragenter":
                        case "dragexit":
                        case "dragleave":
                        case "dragover":
                        case "dragstart":
                        case "drop":
                            g = fm;
                            break;
                        case "touchcancel":
                        case "touchend":
                        case "touchmove":
                        case "touchstart":
                            g = jm;
                            break;
                        case gs:
                        case bs:
                        case Ss:
                            g = hm;
                            break;
                        case Ts:
                            g = _m;
                            break;
                        case "scroll":
                        case "scrollend":
                            g = cm;
                            break;
                        case "wheel":
                            g = xm;
                            break;
                        case "copy":
                        case "cut":
                        case "paste":
                            g = mm;
                            break;
                        case "gotpointercapture":
                        case "lostpointercapture":
                        case "pointercancel":
                        case "pointerdown":
                        case "pointermove":
                        case "pointerout":
                        case "pointerover":
                        case "pointerup":
                            g = If;
                            break;
                        case "toggle":
                        case "beforetoggle":
                            g = Om
                    }
                    var Y = (t & 4) !== 0,
                        il = !Y && (l === "scroll" || l === "scrollend"),
                        m = Y ? y !== null ? y + "Capture" : null : y;
                    Y = [];
                    for (var h = v, r; h !== null;) {
                        var p = h;
                        if (r = p.stateNode, p = p.tag, p !== 5 && p !== 26 && p !== 27 || r === null || m === null || (p = He(h, m), p != null && Y.push(du(h, p, r))), il) break;
                        h = h.return
                    }
                    0 < Y.length && (y = new g(y, U, null, a, S), j.push({
                        event: y,
                        listeners: Y
                    }))
                }
            }
            if ((t & 7) === 0) {
                l: {
                    if (y = l === "mouseover" || l === "pointerover", g = l === "mouseout" || l === "pointerout", y && a !== ic && (U = a.relatedTarget || a.fromElement) && (La(U) || U[Va])) break l;
                    if ((g || y) && (y = S.window === S ? S : (y = S.ownerDocument) ? y.defaultView || y.parentWindow : window, g ? (U = a.relatedTarget || a.toElement, g = v, U = U ? La(U) : null, U !== null && (il = D(U), Y = U.tag, U !== il || Y !== 5 && Y !== 27 && Y !== 6) && (U = null)) : (g = null, U = v), g !== U)) {
                        if (Y = $f, p = "onMouseLeave", m = "onMouseEnter", h = "mouse", (l === "pointerout" || l === "pointerover") && (Y = If, p = "onPointerLeave", m = "onPointerEnter", h = "pointer"), il = g == null ? y : Ue(g), r = U == null ? y : Ue(U), y = new Y(p, h + "leave", g, a, S), y.target = il, y.relatedTarget = r, p = null, La(S) === v && (Y = new Y(m, h + "enter", U, a, S), Y.target = r, Y.relatedTarget = il, p = Y), il = p, g && U) t: {
                            for (Y = Mr, m = g, h = U, r = 0, p = m; p; p = Y(p)) r++;p = 0;
                            for (var q = h; q; q = Y(q)) p++;
                            for (; 0 < r - p;) m = Y(m),
                            r--;
                            for (; 0 < p - r;) h = Y(h),
                            p--;
                            for (; r--;) {
                                if (m === h || h !== null && m === h.alternate) {
                                    Y = m;
                                    break t
                                }
                                m = Y(m), h = Y(h)
                            }
                            Y = null
                        }
                        else Y = null;
                        g !== null && Lh(j, y, g, Y, !1), U !== null && il !== null && Lh(j, il, U, Y, !0)
                    }
                }
                l: {
                    if (y = v ? Ue(v) : window, g = y.nodeName && y.nodeName.toLowerCase(), g === "select" || g === "input" && y.type === "file") var I = cs;
                    else if (us(y))
                        if (is) I = Gm;
                        else {
                            I = Bm;
                            var R = qm
                        }
                    else g = y.nodeName,
                    !g || g.toLowerCase() !== "input" || y.type !== "checkbox" && y.type !== "radio" ? v && cc(v.elementType) && (I = cs) : I = Ym;
                    if (I && (I = I(l, v))) {
                        ns(j, I, a, S);
                        break l
                    }
                    R && R(l, y, v),
                    l === "focusout" && v && y.type === "number" && v.memoizedProps.value != null && nc(y, "number", y.value)
                }
                switch (R = v ? Ue(v) : window, l) {
                    case "focusin":
                        (us(R) || R.contentEditable === "true") && (Pa = R, Tc = v, Qe = null);
                        break;
                    case "focusout":
                        Qe = Tc = Pa = null;
                        break;
                    case "mousedown":
                        zc = !0;
                        break;
                    case "contextmenu":
                    case "mouseup":
                    case "dragend":
                        zc = !1, vs(j, a, S);
                        break;
                    case "selectionchange":
                        if (Qm) break;
                    case "keydown":
                    case "keyup":
                        vs(j, a, S)
                }
                var L;
                if (yc) l: {
                    switch (l) {
                        case "compositionstart":
                            var W = "onCompositionStart";
                            break l;
                        case "compositionend":
                            W = "onCompositionEnd";
                            break l;
                        case "compositionupdate":
                            W = "onCompositionUpdate";
                            break l
                    }
                    W = void 0
                }
                else Ia ? as(l, a) && (W = "onCompositionEnd") : l === "keydown" && a.keyCode === 229 && (W = "onCompositionStart");W && (Pf && a.locale !== "ko" && (Ia || W !== "onCompositionStart" ? W === "onCompositionEnd" && Ia && (L = kf()) : (It = S, hc = "value" in It ? It.value : It.textContent, Ia = !0)), R = xn(v, W), 0 < R.length && (W = new Ff(W, l, null, a, S), j.push({
                    event: W,
                    listeners: R
                }), L ? W.data = L : (L = es(a), L !== null && (W.data = L)))),
                (L = Dm ? Um(l, a) : Hm(l, a)) && (W = xn(v, "onBeforeInput"), 0 < W.length && (R = new Ff("onBeforeInput", "beforeinput", null, a, S), j.push({
                    event: R,
                    listeners: W
                }), R.data = L)),
                Ar(j, l, v, a, S)
            }
            Zh(j, t)
        })
    }

    function du(l, t, a) {
        return {
            instance: l,
            listener: t,
            currentTarget: a
        }
    }

    function xn(l, t) {
        for (var a = t + "Capture", e = []; l !== null;) {
            var u = l,
                n = u.stateNode;
            if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = He(l, a), u != null && e.unshift(du(l, u, n)), u = He(l, t), u != null && e.push(du(l, u, n))), l.tag === 3) return e;
            l = l.return
        }
        return []
    }

    function Mr(l) {
        if (l === null) return null;
        do l = l.return; while (l && l.tag !== 5 && l.tag !== 27);
        return l || null
    }

    function Lh(l, t, a, e, u) {
        for (var n = t._reactName, c = []; a !== null && a !== e;) {
            var i = a,
                s = i.alternate,
                v = i.stateNode;
            if (i = i.tag, s !== null && s === e) break;
            i !== 5 && i !== 26 && i !== 27 || v === null || (s = v, u ? (v = He(a, n), v != null && c.unshift(du(a, v, s))) : u || (v = He(a, n), v != null && c.push(du(a, v, s)))), a = a.return
        }
        c.length !== 0 && l.push({
            event: t,
            listeners: c
        })
    }
    var Or = /\r\n?/g,
        Nr = /\u0000|\uFFFD/g;

    function Kh(l) {
        return (typeof l == "string" ? l : "" + l).replace(Or, `
`).replace(Nr, "")
    }

    function Jh(l, t) {
        return t = Kh(t), Kh(l) === t
    }

    function cl(l, t, a, e, u, n) {
        switch (a) {
            case "children":
                typeof e == "string" ? t === "body" || t === "textarea" && e === "" || Wa(l, e) : (typeof e == "number" || typeof e == "bigint") && t !== "body" && Wa(l, "" + e);
                break;
            case "className":
                Nu(l, "class", e);
                break;
            case "tabIndex":
                Nu(l, "tabindex", e);
                break;
            case "dir":
            case "role":
            case "viewBox":
            case "width":
            case "height":
                Nu(l, a, e);
                break;
            case "style":
                Kf(l, e, n);
                break;
            case "data":
                if (t !== "object") {
                    Nu(l, "data", e);
                    break
                }
            case "src":
            case "href":
                if (e === "" && (t !== "a" || a !== "href")) {
                    l.removeAttribute(a);
                    break
                }
                if (e == null || typeof e == "function" || typeof e == "symbol" || typeof e == "boolean") {
                    l.removeAttribute(a);
                    break
                }
                e = Uu("" + e), l.setAttribute(a, e);
                break;
            case "action":
            case "formAction":
                if (typeof e == "function") {
                    l.setAttribute(a, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                    break
                } else typeof n == "function" && (a === "formAction" ? (t !== "input" && cl(l, t, "name", u.name, u, null), cl(l, t, "formEncType", u.formEncType, u, null), cl(l, t, "formMethod", u.formMethod, u, null), cl(l, t, "formTarget", u.formTarget, u, null)) : (cl(l, t, "encType", u.encType, u, null), cl(l, t, "method", u.method, u, null), cl(l, t, "target", u.target, u, null)));
                if (e == null || typeof e == "symbol" || typeof e == "boolean") {
                    l.removeAttribute(a);
                    break
                }
                e = Uu("" + e), l.setAttribute(a, e);
                break;
            case "onClick":
                e != null && (l.onclick = Ut);
                break;
            case "onScroll":
                e != null && w("scroll", l);
                break;
            case "onScrollEnd":
                e != null && w("scrollend", l);
                break;
            case "dangerouslySetInnerHTML":
                if (e != null) {
                    if (typeof e != "object" || !("__html" in e)) throw Error(o(61));
                    if (a = e.__html, a != null) {
                        if (u.children != null) throw Error(o(60));
                        l.innerHTML = a
                    }
                }
                break;
            case "multiple":
                l.multiple = e && typeof e != "function" && typeof e != "symbol";
                break;
            case "muted":
                l.muted = e && typeof e != "function" && typeof e != "symbol";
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
                if (e == null || typeof e == "function" || typeof e == "boolean" || typeof e == "symbol") {
                    l.removeAttribute("xlink:href");
                    break
                }
                a = Uu("" + e), l.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a);
                break;
            case "contentEditable":
            case "spellCheck":
            case "draggable":
            case "value":
            case "autoReverse":
            case "externalResourcesRequired":
            case "focusable":
            case "preserveAlpha":
                e != null && typeof e != "function" && typeof e != "symbol" ? l.setAttribute(a, "" + e) : l.removeAttribute(a);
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
                e && typeof e != "function" && typeof e != "symbol" ? l.setAttribute(a, "") : l.removeAttribute(a);
                break;
            case "capture":
            case "download":
                e === !0 ? l.setAttribute(a, "") : e !== !1 && e != null && typeof e != "function" && typeof e != "symbol" ? l.setAttribute(a, e) : l.removeAttribute(a);
                break;
            case "cols":
            case "rows":
            case "size":
            case "span":
                e != null && typeof e != "function" && typeof e != "symbol" && !isNaN(e) && 1 <= e ? l.setAttribute(a, e) : l.removeAttribute(a);
                break;
            case "rowSpan":
            case "start":
                e == null || typeof e == "function" || typeof e == "symbol" || isNaN(e) ? l.removeAttribute(a) : l.setAttribute(a, e);
                break;
            case "popover":
                w("beforetoggle", l), w("toggle", l), Ou(l, "popover", e);
                break;
            case "xlinkActuate":
                Dt(l, "http://www.w3.org/1999/xlink", "xlink:actuate", e);
                break;
            case "xlinkArcrole":
                Dt(l, "http://www.w3.org/1999/xlink", "xlink:arcrole", e);
                break;
            case "xlinkRole":
                Dt(l, "http://www.w3.org/1999/xlink", "xlink:role", e);
                break;
            case "xlinkShow":
                Dt(l, "http://www.w3.org/1999/xlink", "xlink:show", e);
                break;
            case "xlinkTitle":
                Dt(l, "http://www.w3.org/1999/xlink", "xlink:title", e);
                break;
            case "xlinkType":
                Dt(l, "http://www.w3.org/1999/xlink", "xlink:type", e);
                break;
            case "xmlBase":
                Dt(l, "http://www.w3.org/XML/1998/namespace", "xml:base", e);
                break;
            case "xmlLang":
                Dt(l, "http://www.w3.org/XML/1998/namespace", "xml:lang", e);
                break;
            case "xmlSpace":
                Dt(l, "http://www.w3.org/XML/1998/namespace", "xml:space", e);
                break;
            case "is":
                Ou(l, "is", e);
                break;
            case "innerText":
            case "textContent":
                break;
            default:
                (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = um.get(a) || a, Ou(l, a, e))
        }
    }

    function Ji(l, t, a, e, u, n) {
        switch (a) {
            case "style":
                Kf(l, e, n);
                break;
            case "dangerouslySetInnerHTML":
                if (e != null) {
                    if (typeof e != "object" || !("__html" in e)) throw Error(o(61));
                    if (a = e.__html, a != null) {
                        if (u.children != null) throw Error(o(60));
                        l.innerHTML = a
                    }
                }
                break;
            case "children":
                typeof e == "string" ? Wa(l, e) : (typeof e == "number" || typeof e == "bigint") && Wa(l, "" + e);
                break;
            case "onScroll":
                e != null && w("scroll", l);
                break;
            case "onScrollEnd":
                e != null && w("scrollend", l);
                break;
            case "onClick":
                e != null && (l.onclick = Ut);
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
                if (!qf.hasOwnProperty(a)) l: {
                    if (a[0] === "o" && a[1] === "n" && (u = a.endsWith("Capture"), t = a.slice(2, u ? a.length - 7 : void 0), n = l[Ql] || null, n = n != null ? n[a] : null, typeof n == "function" && l.removeEventListener(t, n, u), typeof e == "function")) {
                        typeof n != "function" && n !== null && (a in l ? l[a] = null : l.hasAttribute(a) && l.removeAttribute(a)), l.addEventListener(t, e, u);
                        break l
                    }
                    a in l ? l[a] = e : e === !0 ? l.setAttribute(a, "") : Ou(l, a, e)
                }
        }
    }

    function Dl(l, t, a) {
        switch (t) {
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
                w("error", l), w("load", l);
                var e = !1,
                    u = !1,
                    n;
                for (n in a)
                    if (a.hasOwnProperty(n)) {
                        var c = a[n];
                        if (c != null) switch (n) {
                            case "src":
                                e = !0;
                                break;
                            case "srcSet":
                                u = !0;
                                break;
                            case "children":
                            case "dangerouslySetInnerHTML":
                                throw Error(o(137, t));
                            default:
                                cl(l, t, n, c, a, null)
                        }
                    } u && cl(l, t, "srcSet", a.srcSet, a, null), e && cl(l, t, "src", a.src, a, null);
                return;
            case "input":
                w("invalid", l);
                var i = n = c = u = null,
                    s = null,
                    v = null;
                for (e in a)
                    if (a.hasOwnProperty(e)) {
                        var S = a[e];
                        if (S != null) switch (e) {
                            case "name":
                                u = S;
                                break;
                            case "type":
                                c = S;
                                break;
                            case "checked":
                                s = S;
                                break;
                            case "defaultChecked":
                                v = S;
                                break;
                            case "value":
                                n = S;
                                break;
                            case "defaultValue":
                                i = S;
                                break;
                            case "children":
                            case "dangerouslySetInnerHTML":
                                if (S != null) throw Error(o(137, t));
                                break;
                            default:
                                cl(l, t, e, S, a, null)
                        }
                    } Qf(l, n, i, s, v, c, u, !1);
                return;
            case "select":
                w("invalid", l), e = c = n = null;
                for (u in a)
                    if (a.hasOwnProperty(u) && (i = a[u], i != null)) switch (u) {
                        case "value":
                            n = i;
                            break;
                        case "defaultValue":
                            c = i;
                            break;
                        case "multiple":
                            e = i;
                        default:
                            cl(l, t, u, i, a, null)
                    }
                t = n, a = c, l.multiple = !!e, t != null ? ka(l, !!e, t, !1) : a != null && ka(l, !!e, a, !0);
                return;
            case "textarea":
                w("invalid", l), n = u = e = null;
                for (c in a)
                    if (a.hasOwnProperty(c) && (i = a[c], i != null)) switch (c) {
                        case "value":
                            e = i;
                            break;
                        case "defaultValue":
                            u = i;
                            break;
                        case "children":
                            n = i;
                            break;
                        case "dangerouslySetInnerHTML":
                            if (i != null) throw Error(o(91));
                            break;
                        default:
                            cl(l, t, c, i, a, null)
                    }
                Vf(l, e, u, n);
                return;
            case "option":
                for (s in a) a.hasOwnProperty(s) && (e = a[s], e != null) && (s === "selected" ? l.selected = e && typeof e != "function" && typeof e != "symbol" : cl(l, t, s, e, a, null));
                return;
            case "dialog":
                w("beforetoggle", l), w("toggle", l), w("cancel", l), w("close", l);
                break;
            case "iframe":
            case "object":
                w("load", l);
                break;
            case "video":
            case "audio":
                for (e = 0; e < hu.length; e++) w(hu[e], l);
                break;
            case "image":
                w("error", l), w("load", l);
                break;
            case "details":
                w("toggle", l);
                break;
            case "embed":
            case "source":
            case "link":
                w("error", l), w("load", l);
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
                for (v in a)
                    if (a.hasOwnProperty(v) && (e = a[v], e != null)) switch (v) {
                        case "children":
                        case "dangerouslySetInnerHTML":
                            throw Error(o(137, t));
                        default:
                            cl(l, t, v, e, a, null)
                    }
                return;
            default:
                if (cc(t)) {
                    for (S in a) a.hasOwnProperty(S) && (e = a[S], e !== void 0 && Ji(l, t, S, e, a, void 0));
                    return
                }
        }
        for (i in a) a.hasOwnProperty(i) && (e = a[i], e != null && cl(l, t, i, e, a, null))
    }

    function Dr(l, t, a, e) {
        switch (t) {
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
                var u = null,
                    n = null,
                    c = null,
                    i = null,
                    s = null,
                    v = null,
                    S = null;
                for (g in a) {
                    var j = a[g];
                    if (a.hasOwnProperty(g) && j != null) switch (g) {
                        case "checked":
                            break;
                        case "value":
                            break;
                        case "defaultValue":
                            s = j;
                        default:
                            e.hasOwnProperty(g) || cl(l, t, g, null, e, j)
                    }
                }
                for (var y in e) {
                    var g = e[y];
                    if (j = a[y], e.hasOwnProperty(y) && (g != null || j != null)) switch (y) {
                        case "type":
                            n = g;
                            break;
                        case "name":
                            u = g;
                            break;
                        case "checked":
                            v = g;
                            break;
                        case "defaultChecked":
                            S = g;
                            break;
                        case "value":
                            c = g;
                            break;
                        case "defaultValue":
                            i = g;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (g != null) throw Error(o(137, t));
                            break;
                        default:
                            g !== j && cl(l, t, y, g, e, j)
                    }
                }
                uc(l, c, i, s, v, S, n, u);
                return;
            case "select":
                g = c = i = y = null;
                for (n in a)
                    if (s = a[n], a.hasOwnProperty(n) && s != null) switch (n) {
                        case "value":
                            break;
                        case "multiple":
                            g = s;
                        default:
                            e.hasOwnProperty(n) || cl(l, t, n, null, e, s)
                    }
                for (u in e)
                    if (n = e[u], s = a[u], e.hasOwnProperty(u) && (n != null || s != null)) switch (u) {
                        case "value":
                            y = n;
                            break;
                        case "defaultValue":
                            i = n;
                            break;
                        case "multiple":
                            c = n;
                        default:
                            n !== s && cl(l, t, u, n, e, s)
                    }
                t = i, a = c, e = g, y != null ? ka(l, !!a, y, !1) : !!e != !!a && (t != null ? ka(l, !!a, t, !0) : ka(l, !!a, a ? [] : "", !1));
                return;
            case "textarea":
                g = y = null;
                for (i in a)
                    if (u = a[i], a.hasOwnProperty(i) && u != null && !e.hasOwnProperty(i)) switch (i) {
                        case "value":
                            break;
                        case "children":
                            break;
                        default:
                            cl(l, t, i, null, e, u)
                    }
                for (c in e)
                    if (u = e[c], n = a[c], e.hasOwnProperty(c) && (u != null || n != null)) switch (c) {
                        case "value":
                            y = u;
                            break;
                        case "defaultValue":
                            g = u;
                            break;
                        case "children":
                            break;
                        case "dangerouslySetInnerHTML":
                            if (u != null) throw Error(o(91));
                            break;
                        default:
                            u !== n && cl(l, t, c, u, e, n)
                    }
                Zf(l, y, g);
                return;
            case "option":
                for (var U in a) y = a[U], a.hasOwnProperty(U) && y != null && !e.hasOwnProperty(U) && (U === "selected" ? l.selected = !1 : cl(l, t, U, null, e, y));
                for (s in e) y = e[s], g = a[s], e.hasOwnProperty(s) && y !== g && (y != null || g != null) && (s === "selected" ? l.selected = y && typeof y != "function" && typeof y != "symbol" : cl(l, t, s, y, e, g));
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
                for (var Y in a) y = a[Y], a.hasOwnProperty(Y) && y != null && !e.hasOwnProperty(Y) && cl(l, t, Y, null, e, y);
                for (v in e)
                    if (y = e[v], g = a[v], e.hasOwnProperty(v) && y !== g && (y != null || g != null)) switch (v) {
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (y != null) throw Error(o(137, t));
                            break;
                        default:
                            cl(l, t, v, y, e, g)
                    }
                return;
            default:
                if (cc(t)) {
                    for (var il in a) y = a[il], a.hasOwnProperty(il) && y !== void 0 && !e.hasOwnProperty(il) && Ji(l, t, il, void 0, e, y);
                    for (S in e) y = e[S], g = a[S], !e.hasOwnProperty(S) || y === g || y === void 0 && g === void 0 || Ji(l, t, S, y, e, g);
                    return
                }
        }
        for (var m in a) y = a[m], a.hasOwnProperty(m) && y != null && !e.hasOwnProperty(m) && cl(l, t, m, null, e, y);
        for (j in e) y = e[j], g = a[j], !e.hasOwnProperty(j) || y === g || y == null && g == null || cl(l, t, j, y, e, g)
    }

    function wh(l) {
        switch (l) {
            case "css":
            case "script":
            case "font":
            case "img":
            case "image":
            case "input":
            case "link":
                return !0;
            default:
                return !1
        }
    }

    function Ur() {
        if (typeof performance.getEntriesByType == "function") {
            for (var l = 0, t = 0, a = performance.getEntriesByType("resource"), e = 0; e < a.length; e++) {
                var u = a[e],
                    n = u.transferSize,
                    c = u.initiatorType,
                    i = u.duration;
                if (n && i && wh(c)) {
                    for (c = 0, i = u.responseEnd, e += 1; e < a.length; e++) {
                        var s = a[e],
                            v = s.startTime;
                        if (v > i) break;
                        var S = s.transferSize,
                            j = s.initiatorType;
                        S && wh(j) && (s = s.responseEnd, c += S * (s < i ? 1 : (i - v) / (s - v)))
                    }
                    if (--e, t += 8 * (n + c) / (u.duration / 1e3), l++, 10 < l) break
                }
            }
            if (0 < l) return t / l / 1e6
        }
        return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5
    }
    var wi = null,
        ki = null;

    function Mn(l) {
        return l.nodeType === 9 ? l : l.ownerDocument
    }

    function kh(l) {
        switch (l) {
            case "http://www.w3.org/2000/svg":
                return 1;
            case "http://www.w3.org/1998/Math/MathML":
                return 2;
            default:
                return 0
        }
    }

    function Wh(l, t) {
        if (l === 0) switch (t) {
            case "svg":
                return 1;
            case "math":
                return 2;
            default:
                return 0
        }
        return l === 1 && t === "foreignObject" ? 0 : l
    }

    function Wi(l, t) {
        return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
    }
    var $i = null;

    function Hr() {
        var l = window.event;
        return l && l.type === "popstate" ? l === $i ? !1 : ($i = l, !0) : ($i = null, !1)
    }
    var $h = typeof setTimeout == "function" ? setTimeout : void 0,
        Cr = typeof clearTimeout == "function" ? clearTimeout : void 0,
        Fh = typeof Promise == "function" ? Promise : void 0,
        Rr = typeof queueMicrotask == "function" ? queueMicrotask : typeof Fh < "u" ? function(l) {
            return Fh.resolve(null).then(l).catch(qr)
        } : $h;

    function qr(l) {
        setTimeout(function() {
            throw l
        })
    }

    function va(l) {
        return l === "head"
    }

    function Ih(l, t) {
        var a = t,
            e = 0;
        do {
            var u = a.nextSibling;
            if (l.removeChild(a), u && u.nodeType === 8)
                if (a = u.data, a === "/$" || a === "/&") {
                    if (e === 0) {
                        l.removeChild(u), Ee(t);
                        return
                    }
                    e--
                } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&") e++;
            else if (a === "html") mu(l.ownerDocument.documentElement);
            else if (a === "head") {
                a = l.ownerDocument.head, mu(a);
                for (var n = a.firstChild; n;) {
                    var c = n.nextSibling,
                        i = n.nodeName;
                    n[De] || i === "SCRIPT" || i === "STYLE" || i === "LINK" && n.rel.toLowerCase() === "stylesheet" || a.removeChild(n), n = c
                }
            } else a === "body" && mu(l.ownerDocument.body);
            a = u
        } while (a);
        Ee(t)
    }

    function Ph(l, t) {
        var a = l;
        l = 0;
        do {
            var e = a.nextSibling;
            if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), e && e.nodeType === 8)
                if (a = e.data, a === "/$") {
                    if (l === 0) break;
                    l--
                } else a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || l++;
            a = e
        } while (a)
    }

    function Fi(l) {
        var t = l.firstChild;
        for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
            var a = t;
            switch (t = t.nextSibling, a.nodeName) {
                case "HTML":
                case "HEAD":
                case "BODY":
                    Fi(a), ac(a);
                    continue;
                case "SCRIPT":
                case "STYLE":
                    continue;
                case "LINK":
                    if (a.rel.toLowerCase() === "stylesheet") continue
            }
            l.removeChild(a)
        }
    }

    function Br(l, t, a, e) {
        for (; l.nodeType === 1;) {
            var u = a;
            if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
                if (!e && (l.nodeName !== "INPUT" || l.type !== "hidden")) break
            } else if (e) {
                if (!l[De]) switch (t) {
                    case "meta":
                        if (!l.hasAttribute("itemprop")) break;
                        return l;
                    case "link":
                        if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence")) break;
                        if (n !== u.rel || l.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || l.getAttribute("title") !== (u.title == null ? null : u.title)) break;
                        return l;
                    case "style":
                        if (l.hasAttribute("data-precedence")) break;
                        return l;
                    case "script":
                        if (n = l.getAttribute("src"), (n !== (u.src == null ? null : u.src) || l.getAttribute("type") !== (u.type == null ? null : u.type) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop")) break;
                        return l;
                    default:
                        return l
                }
            } else if (t === "input" && l.type === "hidden") {
                var n = u.name == null ? null : "" + u.name;
                if (u.type === "hidden" && l.getAttribute("name") === n) return l
            } else return l;
            if (l = yt(l.nextSibling), l === null) break
        }
        return null
    }

    function Yr(l, t, a) {
        if (t === "") return null;
        for (; l.nodeType !== 3;)
            if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !a || (l = yt(l.nextSibling), l === null)) return null;
        return l
    }

    function ld(l, t) {
        for (; l.nodeType !== 8;)
            if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = yt(l.nextSibling), l === null)) return null;
        return l
    }

    function Ii(l) {
        return l.data === "$?" || l.data === "$~"
    }

    function Pi(l) {
        return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading"
    }

    function Gr(l, t) {
        var a = l.ownerDocument;
        if (l.data === "$~") l._reactRetry = t;
        else if (l.data !== "$?" || a.readyState !== "loading") t();
        else {
            var e = function() {
                t(), a.removeEventListener("DOMContentLoaded", e)
            };
            a.addEventListener("DOMContentLoaded", e), l._reactRetry = e
        }
    }

    function yt(l) {
        for (; l != null; l = l.nextSibling) {
            var t = l.nodeType;
            if (t === 1 || t === 3) break;
            if (t === 8) {
                if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
                if (t === "/$" || t === "/&") return null
            }
        }
        return l
    }
    var lf = null;

    function td(l) {
        l = l.nextSibling;
        for (var t = 0; l;) {
            if (l.nodeType === 8) {
                var a = l.data;
                if (a === "/$" || a === "/&") {
                    if (t === 0) return yt(l.nextSibling);
                    t--
                } else a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++
            }
            l = l.nextSibling
        }
        return null
    }

    function ad(l) {
        l = l.previousSibling;
        for (var t = 0; l;) {
            if (l.nodeType === 8) {
                var a = l.data;
                if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
                    if (t === 0) return l;
                    t--
                } else a !== "/$" && a !== "/&" || t++
            }
            l = l.previousSibling
        }
        return null
    }

    function ed(l, t, a) {
        switch (t = Mn(a), l) {
            case "html":
                if (l = t.documentElement, !l) throw Error(o(452));
                return l;
            case "head":
                if (l = t.head, !l) throw Error(o(453));
                return l;
            case "body":
                if (l = t.body, !l) throw Error(o(454));
                return l;
            default:
                throw Error(o(451))
        }
    }

    function mu(l) {
        for (var t = l.attributes; t.length;) l.removeAttributeNode(t[0]);
        ac(l)
    }
    var gt = new Map,
        ud = new Set;

    function On(l) {
        return typeof l.getRootNode == "function" ? l.getRootNode() : l.nodeType === 9 ? l : l.ownerDocument
    }
    var kt = M.d;
    M.d = {
        f: Xr,
        r: Qr,
        D: Zr,
        C: Vr,
        L: Lr,
        m: Kr,
        X: wr,
        S: Jr,
        M: kr
    };

    function Xr() {
        var l = kt.f(),
            t = Tn();
        return l || t
    }

    function Qr(l) {
        var t = Ka(l);
        t !== null && t.tag === 5 && t.type === "form" ? zo(t) : kt.r(l)
    }
    var je = typeof document > "u" ? null : document;

    function nd(l, t, a) {
        var e = je;
        if (e && typeof t == "string" && t) {
            var u = st(t);
            u = 'link[rel="' + l + '"][href="' + u + '"]', typeof a == "string" && (u += '[crossorigin="' + a + '"]'), ud.has(u) || (ud.add(u), l = {
                rel: l,
                crossOrigin: a,
                href: t
            }, e.querySelector(u) === null && (t = e.createElement("link"), Dl(t, "link", l), _l(t), e.head.appendChild(t)))
        }
    }

    function Zr(l) {
        kt.D(l), nd("dns-prefetch", l, null)
    }

    function Vr(l, t) {
        kt.C(l, t), nd("preconnect", l, t)
    }

    function Lr(l, t, a) {
        kt.L(l, t, a);
        var e = je;
        if (e && l && t) {
            var u = 'link[rel="preload"][as="' + st(t) + '"]';
            t === "image" && a && a.imageSrcSet ? (u += '[imagesrcset="' + st(a.imageSrcSet) + '"]', typeof a.imageSizes == "string" && (u += '[imagesizes="' + st(a.imageSizes) + '"]')) : u += '[href="' + st(l) + '"]';
            var n = u;
            switch (t) {
                case "style":
                    n = Ae(l);
                    break;
                case "script":
                    n = _e(l)
            }
            gt.has(n) || (l = C({
                rel: "preload",
                href: t === "image" && a && a.imageSrcSet ? void 0 : l,
                as: t
            }, a), gt.set(n, l), e.querySelector(u) !== null || t === "style" && e.querySelector(ru(n)) || t === "script" && e.querySelector(vu(n)) || (t = e.createElement("link"), Dl(t, "link", l), _l(t), e.head.appendChild(t)))
        }
    }

    function Kr(l, t) {
        kt.m(l, t);
        var a = je;
        if (a && l) {
            var e = t && typeof t.as == "string" ? t.as : "script",
                u = 'link[rel="modulepreload"][as="' + st(e) + '"][href="' + st(l) + '"]',
                n = u;
            switch (e) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script":
                    n = _e(l)
            }
            if (!gt.has(n) && (l = C({
                    rel: "modulepreload",
                    href: l
                }, t), gt.set(n, l), a.querySelector(u) === null)) {
                switch (e) {
                    case "audioworklet":
                    case "paintworklet":
                    case "serviceworker":
                    case "sharedworker":
                    case "worker":
                    case "script":
                        if (a.querySelector(vu(n))) return
                }
                e = a.createElement("link"), Dl(e, "link", l), _l(e), a.head.appendChild(e)
            }
        }
    }

    function Jr(l, t, a) {
        kt.S(l, t, a);
        var e = je;
        if (e && l) {
            var u = Ja(e).hoistableStyles,
                n = Ae(l);
            t = t || "default";
            var c = u.get(n);
            if (!c) {
                var i = {
                    loading: 0,
                    preload: null
                };
                if (c = e.querySelector(ru(n))) i.loading = 5;
                else {
                    l = C({
                        rel: "stylesheet",
                        href: l,
                        "data-precedence": t
                    }, a), (a = gt.get(n)) && tf(l, a);
                    var s = c = e.createElement("link");
                    _l(s), Dl(s, "link", l), s._p = new Promise(function(v, S) {
                        s.onload = v, s.onerror = S
                    }), s.addEventListener("load", function() {
                        i.loading |= 1
                    }), s.addEventListener("error", function() {
                        i.loading |= 2
                    }), i.loading |= 4, Nn(c, t, e)
                }
                c = {
                    type: "stylesheet",
                    instance: c,
                    count: 1,
                    state: i
                }, u.set(n, c)
            }
        }
    }

    function wr(l, t) {
        kt.X(l, t);
        var a = je;
        if (a && l) {
            var e = Ja(a).hoistableScripts,
                u = _e(l),
                n = e.get(u);
            n || (n = a.querySelector(vu(u)), n || (l = C({
                src: l,
                async: !0
            }, t), (t = gt.get(u)) && af(l, t), n = a.createElement("script"), _l(n), Dl(n, "link", l), a.head.appendChild(n)), n = {
                type: "script",
                instance: n,
                count: 1,
                state: null
            }, e.set(u, n))
        }
    }

    function kr(l, t) {
        kt.M(l, t);
        var a = je;
        if (a && l) {
            var e = Ja(a).hoistableScripts,
                u = _e(l),
                n = e.get(u);
            n || (n = a.querySelector(vu(u)), n || (l = C({
                src: l,
                async: !0,
                type: "module"
            }, t), (t = gt.get(u)) && af(l, t), n = a.createElement("script"), _l(n), Dl(n, "link", l), a.head.appendChild(n)), n = {
                type: "script",
                instance: n,
                count: 1,
                state: null
            }, e.set(u, n))
        }
    }

    function cd(l, t, a, e) {
        var u = (u = K.current) ? On(u) : null;
        if (!u) throw Error(o(446));
        switch (l) {
            case "meta":
            case "title":
                return null;
            case "style":
                return typeof a.precedence == "string" && typeof a.href == "string" ? (t = Ae(a.href), a = Ja(u).hoistableStyles, e = a.get(t), e || (e = {
                    type: "style",
                    instance: null,
                    count: 0,
                    state: null
                }, a.set(t, e)), e) : {
                    type: "void",
                    instance: null,
                    count: 0,
                    state: null
                };
            case "link":
                if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
                    l = Ae(a.href);
                    var n = Ja(u).hoistableStyles,
                        c = n.get(l);
                    if (c || (u = u.ownerDocument || u, c = {
                            type: "stylesheet",
                            instance: null,
                            count: 0,
                            state: {
                                loading: 0,
                                preload: null
                            }
                        }, n.set(l, c), (n = u.querySelector(ru(l))) && !n._p && (c.instance = n, c.state.loading = 5), gt.has(l) || (a = {
                            rel: "preload",
                            as: "style",
                            href: a.href,
                            crossOrigin: a.crossOrigin,
                            integrity: a.integrity,
                            media: a.media,
                            hrefLang: a.hrefLang,
                            referrerPolicy: a.referrerPolicy
                        }, gt.set(l, a), n || Wr(u, l, a, c.state))), t && e === null) throw Error(o(528, ""));
                    return c
                }
                if (t && e !== null) throw Error(o(529, ""));
                return null;
            case "script":
                return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = _e(a), a = Ja(u).hoistableScripts, e = a.get(t), e || (e = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null
                }, a.set(t, e)), e) : {
                    type: "void",
                    instance: null,
                    count: 0,
                    state: null
                };
            default:
                throw Error(o(444, l))
        }
    }

    function Ae(l) {
        return 'href="' + st(l) + '"'
    }

    function ru(l) {
        return 'link[rel="stylesheet"][' + l + "]"
    }

    function id(l) {
        return C({}, l, {
            "data-precedence": l.precedence,
            precedence: null
        })
    }

    function Wr(l, t, a, e) {
        l.querySelector('link[rel="preload"][as="style"][' + t + "]") ? e.loading = 1 : (t = l.createElement("link"), e.preload = t, t.addEventListener("load", function() {
            return e.loading |= 1
        }), t.addEventListener("error", function() {
            return e.loading |= 2
        }), Dl(t, "link", a), _l(t), l.head.appendChild(t))
    }

    function _e(l) {
        return '[src="' + st(l) + '"]'
    }

    function vu(l) {
        return "script[async]" + l
    }

    function fd(l, t, a) {
        if (t.count++, t.instance === null) switch (t.type) {
            case "style":
                var e = l.querySelector('style[data-href~="' + st(a.href) + '"]');
                if (e) return t.instance = e, _l(e), e;
                var u = C({}, a, {
                    "data-href": a.href,
                    "data-precedence": a.precedence,
                    href: null,
                    precedence: null
                });
                return e = (l.ownerDocument || l).createElement("style"), _l(e), Dl(e, "style", u), Nn(e, a.precedence, l), t.instance = e;
            case "stylesheet":
                u = Ae(a.href);
                var n = l.querySelector(ru(u));
                if (n) return t.state.loading |= 4, t.instance = n, _l(n), n;
                e = id(a), (u = gt.get(u)) && tf(e, u), n = (l.ownerDocument || l).createElement("link"), _l(n);
                var c = n;
                return c._p = new Promise(function(i, s) {
                    c.onload = i, c.onerror = s
                }), Dl(n, "link", e), t.state.loading |= 4, Nn(n, a.precedence, l), t.instance = n;
            case "script":
                return n = _e(a.src), (u = l.querySelector(vu(n))) ? (t.instance = u, _l(u), u) : (e = a, (u = gt.get(n)) && (e = C({}, a), af(e, u)), l = l.ownerDocument || l, u = l.createElement("script"), _l(u), Dl(u, "link", e), l.head.appendChild(u), t.instance = u);
            case "void":
                return null;
            default:
                throw Error(o(443, t.type))
        } else t.type === "stylesheet" && (t.state.loading & 4) === 0 && (e = t.instance, t.state.loading |= 4, Nn(e, a.precedence, l));
        return t.instance
    }

    function Nn(l, t, a) {
        for (var e = a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), u = e.length ? e[e.length - 1] : null, n = u, c = 0; c < e.length; c++) {
            var i = e[c];
            if (i.dataset.precedence === t) n = i;
            else if (n !== u) break
        }
        n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(l, t.firstChild))
    }

    function tf(l, t) {
        l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title)
    }

    function af(l, t) {
        l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity)
    }
    var Dn = null;

    function sd(l, t, a) {
        if (Dn === null) {
            var e = new Map,
                u = Dn = new Map;
            u.set(a, e)
        } else u = Dn, e = u.get(a), e || (e = new Map, u.set(a, e));
        if (e.has(l)) return e;
        for (e.set(l, null), a = a.getElementsByTagName(l), u = 0; u < a.length; u++) {
            var n = a[u];
            if (!(n[De] || n[xl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
                var c = n.getAttribute(t) || "";
                c = l + c;
                var i = e.get(c);
                i ? i.push(n) : e.set(c, [n])
            }
        }
        return e
    }

    function od(l, t, a) {
        l = l.ownerDocument || l, l.head.insertBefore(a, t === "title" ? l.querySelector("head > title") : null)
    }

    function $r(l, t, a) {
        if (a === 1 || t.itemProp != null) return !1;
        switch (l) {
            case "meta":
            case "title":
                return !0;
            case "style":
                if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
                return !0;
            case "link":
                if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
                return t.rel === "stylesheet" ? (l = t.disabled, typeof t.precedence == "string" && l == null) : !0;
            case "script":
                if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0
        }
        return !1
    }

    function hd(l) {
        return !(l.type === "stylesheet" && (l.state.loading & 3) === 0)
    }

    function Fr(l, t, a, e) {
        if (a.type === "stylesheet" && (typeof e.media != "string" || matchMedia(e.media).matches !== !1) && (a.state.loading & 4) === 0) {
            if (a.instance === null) {
                var u = Ae(e.href),
                    n = t.querySelector(ru(u));
                if (n) {
                    t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = Un.bind(l), t.then(l, l)), a.state.loading |= 4, a.instance = n, _l(n);
                    return
                }
                n = t.ownerDocument || t, e = id(e), (u = gt.get(u)) && tf(e, u), n = n.createElement("link"), _l(n);
                var c = n;
                c._p = new Promise(function(i, s) {
                    c.onload = i, c.onerror = s
                }), Dl(n, "link", e), a.instance = n
            }
            l.stylesheets === null && (l.stylesheets = new Map), l.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (l.count++, a = Un.bind(l), t.addEventListener("load", a), t.addEventListener("error", a))
        }
    }
    var ef = 0;

    function Ir(l, t) {
        return l.stylesheets && l.count === 0 && Cn(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(a) {
            var e = setTimeout(function() {
                if (l.stylesheets && Cn(l, l.stylesheets), l.unsuspend) {
                    var n = l.unsuspend;
                    l.unsuspend = null, n()
                }
            }, 6e4 + t);
            0 < l.imgBytes && ef === 0 && (ef = 62500 * Ur());
            var u = setTimeout(function() {
                if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Cn(l, l.stylesheets), l.unsuspend)) {
                    var n = l.unsuspend;
                    l.unsuspend = null, n()
                }
            }, (l.imgBytes > ef ? 50 : 800) + t);
            return l.unsuspend = a,
                function() {
                    l.unsuspend = null, clearTimeout(e), clearTimeout(u)
                }
        } : null
    }

    function Un() {
        if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
            if (this.stylesheets) Cn(this, this.stylesheets);
            else if (this.unsuspend) {
                var l = this.unsuspend;
                this.unsuspend = null, l()
            }
        }
    }
    var Hn = null;

    function Cn(l, t) {
        l.stylesheets = null, l.unsuspend !== null && (l.count++, Hn = new Map, t.forEach(Pr, l), Hn = null, Un.call(l))
    }

    function Pr(l, t) {
        if (!(t.state.loading & 4)) {
            var a = Hn.get(l);
            if (a) var e = a.get(null);
            else {
                a = new Map, Hn.set(l, a);
                for (var u = l.querySelectorAll("link[data-precedence],style[data-precedence]"), n = 0; n < u.length; n++) {
                    var c = u[n];
                    (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (a.set(c.dataset.precedence, c), e = c)
                }
                e && a.set(null, e)
            }
            u = t.instance, c = u.getAttribute("data-precedence"), n = a.get(c) || e, n === e && a.set(null, u), a.set(c, u), this.count++, e = Un.bind(this), u.addEventListener("load", e), u.addEventListener("error", e), n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(u, l.firstChild)), t.state.loading |= 4
        }
    }
    var yu = {
        $$typeof: Ul,
        Provider: null,
        Consumer: null,
        _currentValue: G,
        _currentValue2: G,
        _threadCount: 0
    };

    function l0(l, t, a, e, u, n, c, i, s) {
        this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = In(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = In(0), this.hiddenUpdates = In(null), this.identifierPrefix = e, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = s, this.incompleteTransitions = new Map
    }

    function dd(l, t, a, e, u, n, c, i, s, v, S, j) {
        return l = new l0(l, t, a, c, s, v, S, j, i), t = 1, n === !0 && (t |= 24), n = tt(3, null, null, t), l.current = n, n.stateNode = l, t = qc(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
            element: e,
            isDehydrated: a,
            cache: t
        }, Xc(n), l
    }

    function md(l) {
        return l ? (l = ae, l) : ae
    }

    function rd(l, t, a, e, u, n) {
        u = md(u), e.context === null ? e.context = u : e.pendingContext = u, e = ua(t), e.payload = {
            element: a
        }, n = n === void 0 ? null : n, n !== null && (e.callback = n), a = na(l, e, t), a !== null && (wl(a, l, t), ke(a, l, t))
    }

    function vd(l, t) {
        if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
            var a = l.retryLane;
            l.retryLane = a !== 0 && a < t ? a : t
        }
    }

    function uf(l, t) {
        vd(l, t), (l = l.alternate) && vd(l, t)
    }

    function yd(l) {
        if (l.tag === 13 || l.tag === 31) {
            var t = Ma(l, 67108864);
            t !== null && wl(t, l, 67108864), uf(l, 67108864)
        }
    }

    function gd(l) {
        if (l.tag === 13 || l.tag === 31) {
            var t = ct();
            t = Pn(t);
            var a = Ma(l, t);
            a !== null && wl(a, l, t), uf(l, t)
        }
    }
    var Rn = !0;

    function t0(l, t, a, e) {
        var u = z.T;
        z.T = null;
        var n = M.p;
        try {
            M.p = 2, nf(l, t, a, e)
        } finally {
            M.p = n, z.T = u
        }
    }

    function a0(l, t, a, e) {
        var u = z.T;
        z.T = null;
        var n = M.p;
        try {
            M.p = 8, nf(l, t, a, e)
        } finally {
            M.p = n, z.T = u
        }
    }

    function nf(l, t, a, e) {
        if (Rn) {
            var u = cf(e);
            if (u === null) Ki(l, t, e, qn, a), Sd(l, e);
            else if (u0(u, l, t, a, e)) e.stopPropagation();
            else if (Sd(l, e), t & 4 && -1 < e0.indexOf(l)) {
                for (; u !== null;) {
                    var n = Ka(u);
                    if (n !== null) switch (n.tag) {
                        case 3:
                            if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                                var c = ja(n.pendingLanes);
                                if (c !== 0) {
                                    var i = n;
                                    for (i.pendingLanes |= 2, i.entangledLanes |= 2; c;) {
                                        var s = 1 << 31 - Pl(c);
                                        i.entanglements[1] |= s, c &= ~s
                                    }
                                    Mt(n), (ll & 6) === 0 && (bn = Fl() + 500, ou(0))
                                }
                            }
                            break;
                        case 31:
                        case 13:
                            i = Ma(n, 2), i !== null && wl(i, n, 2), Tn(), uf(n, 2)
                    }
                    if (n = cf(e), n === null && Ki(l, t, e, qn, a), n === u) break;
                    u = n
                }
                u !== null && e.stopPropagation()
            } else Ki(l, t, e, null, a)
        }
    }

    function cf(l) {
        return l = fc(l), ff(l)
    }
    var qn = null;

    function ff(l) {
        if (qn = null, l = La(l), l !== null) {
            var t = D(l);
            if (t === null) l = null;
            else {
                var a = t.tag;
                if (a === 13) {
                    if (l = X(t), l !== null) return l;
                    l = null
                } else if (a === 31) {
                    if (l = ol(t), l !== null) return l;
                    l = null
                } else if (a === 3) {
                    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
                    l = null
                } else t !== l && (l = null)
            }
        }
        return qn = l, null
    }

    function bd(l) {
        switch (l) {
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
                switch (Zd()) {
                    case _f:
                        return 2;
                    case Ef:
                        return 8;
                    case Au:
                    case Vd:
                        return 32;
                    case xf:
                        return 268435456;
                    default:
                        return 32
                }
            default:
                return 32
        }
    }
    var sf = !1,
        ya = null,
        ga = null,
        ba = null,
        gu = new Map,
        bu = new Map,
        Sa = [],
        e0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");

    function Sd(l, t) {
        switch (l) {
            case "focusin":
            case "focusout":
                ya = null;
                break;
            case "dragenter":
            case "dragleave":
                ga = null;
                break;
            case "mouseover":
            case "mouseout":
                ba = null;
                break;
            case "pointerover":
            case "pointerout":
                gu.delete(t.pointerId);
                break;
            case "gotpointercapture":
            case "lostpointercapture":
                bu.delete(t.pointerId)
        }
    }

    function Su(l, t, a, e, u, n) {
        return l === null || l.nativeEvent !== n ? (l = {
            blockedOn: t,
            domEventName: a,
            eventSystemFlags: e,
            nativeEvent: n,
            targetContainers: [u]
        }, t !== null && (t = Ka(t), t !== null && yd(t)), l) : (l.eventSystemFlags |= e, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l)
    }

    function u0(l, t, a, e, u) {
        switch (t) {
            case "focusin":
                return ya = Su(ya, l, t, a, e, u), !0;
            case "dragenter":
                return ga = Su(ga, l, t, a, e, u), !0;
            case "mouseover":
                return ba = Su(ba, l, t, a, e, u), !0;
            case "pointerover":
                var n = u.pointerId;
                return gu.set(n, Su(gu.get(n) || null, l, t, a, e, u)), !0;
            case "gotpointercapture":
                return n = u.pointerId, bu.set(n, Su(bu.get(n) || null, l, t, a, e, u)), !0
        }
        return !1
    }

    function Td(l) {
        var t = La(l.target);
        if (t !== null) {
            var a = D(t);
            if (a !== null) {
                if (t = a.tag, t === 13) {
                    if (t = X(a), t !== null) {
                        l.blockedOn = t, Hf(l.priority, function() {
                            gd(a)
                        });
                        return
                    }
                } else if (t === 31) {
                    if (t = ol(a), t !== null) {
                        l.blockedOn = t, Hf(l.priority, function() {
                            gd(a)
                        });
                        return
                    }
                } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
                    l.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
                    return
                }
            }
        }
        l.blockedOn = null
    }

    function Bn(l) {
        if (l.blockedOn !== null) return !1;
        for (var t = l.targetContainers; 0 < t.length;) {
            var a = cf(l.nativeEvent);
            if (a === null) {
                a = l.nativeEvent;
                var e = new a.constructor(a.type, a);
                ic = e, a.target.dispatchEvent(e), ic = null
            } else return t = Ka(a), t !== null && yd(t), l.blockedOn = a, !1;
            t.shift()
        }
        return !0
    }

    function zd(l, t, a) {
        Bn(l) && a.delete(t)
    }

    function n0() {
        sf = !1, ya !== null && Bn(ya) && (ya = null), ga !== null && Bn(ga) && (ga = null), ba !== null && Bn(ba) && (ba = null), gu.forEach(zd), bu.forEach(zd)
    }

    function Yn(l, t) {
        l.blockedOn === t && (l.blockedOn = null, sf || (sf = !0, T.unstable_scheduleCallback(T.unstable_NormalPriority, n0)))
    }
    var Gn = null;

    function pd(l) {
        Gn !== l && (Gn = l, T.unstable_scheduleCallback(T.unstable_NormalPriority, function() {
            Gn === l && (Gn = null);
            for (var t = 0; t < l.length; t += 3) {
                var a = l[t],
                    e = l[t + 1],
                    u = l[t + 2];
                if (typeof e != "function") {
                    if (ff(e || a) === null) continue;
                    break
                }
                var n = Ka(a);
                n !== null && (l.splice(t, 3), t -= 3, ci(n, {
                    pending: !0,
                    data: u,
                    method: a.method,
                    action: e
                }, e, u))
            }
        }))
    }

    function Ee(l) {
        function t(s) {
            return Yn(s, l)
        }
        ya !== null && Yn(ya, l), ga !== null && Yn(ga, l), ba !== null && Yn(ba, l), gu.forEach(t), bu.forEach(t);
        for (var a = 0; a < Sa.length; a++) {
            var e = Sa[a];
            e.blockedOn === l && (e.blockedOn = null)
        }
        for (; 0 < Sa.length && (a = Sa[0], a.blockedOn === null);) Td(a), a.blockedOn === null && Sa.shift();
        if (a = (l.ownerDocument || l).$$reactFormReplay, a != null)
            for (e = 0; e < a.length; e += 3) {
                var u = a[e],
                    n = a[e + 1],
                    c = u[Ql] || null;
                if (typeof n == "function") c || pd(a);
                else if (c) {
                    var i = null;
                    if (n && n.hasAttribute("formAction")) {
                        if (u = n, c = n[Ql] || null) i = c.formAction;
                        else if (ff(u) !== null) continue
                    } else i = c.action;
                    typeof i == "function" ? a[e + 1] = i : (a.splice(e, 3), e -= 3), pd(a)
                }
            }
    }

    function jd() {
        function l(n) {
            n.canIntercept && n.info === "react-transition" && n.intercept({
                handler: function() {
                    return new Promise(function(c) {
                        return u = c
                    })
                },
                focusReset: "manual",
                scroll: "manual"
            })
        }

        function t() {
            u !== null && (u(), u = null), e || setTimeout(a, 20)
        }

        function a() {
            if (!e && !navigation.transition) {
                var n = navigation.currentEntry;
                n && n.url != null && navigation.navigate(n.url, {
                    state: n.getState(),
                    info: "react-transition",
                    history: "replace"
                })
            }
        }
        if (typeof navigation == "object") {
            var e = !1,
                u = null;
            return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100),
                function() {
                    e = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null)
                }
        }
    }

    function of(l) {
        this._internalRoot = l
    }
    Xn.prototype.render = of.prototype.render = function(l) {
        var t = this._internalRoot;
        if (t === null) throw Error(o(409));
        var a = t.current,
            e = ct();
        rd(a, e, l, t, null, null)
    }, Xn.prototype.unmount = of.prototype.unmount = function() {
        var l = this._internalRoot;
        if (l !== null) {
            this._internalRoot = null;
            var t = l.containerInfo;
            rd(l.current, 2, null, l, null, null), Tn(), t[Va] = null
        }
    };

    function Xn(l) {
        this._internalRoot = l
    }
    Xn.prototype.unstable_scheduleHydration = function(l) {
        if (l) {
            var t = Uf();
            l = {
                blockedOn: null,
                target: l,
                priority: t
            };
            for (var a = 0; a < Sa.length && t !== 0 && t < Sa[a].priority; a++);
            Sa.splice(a, 0, l), a === 0 && Td(l)
        }
    };
    var Ad = N.version;
    if (Ad !== "19.2.6") throw Error(o(527, Ad, "19.2.6"));
    M.findDOMNode = function(l) {
        var t = l._reactInternals;
        if (t === void 0) throw typeof l.render == "function" ? Error(o(188)) : (l = Object.keys(l).join(","), Error(o(268, l)));
        return l = b(t), l = l !== null ? B(l) : null, l = l === null ? null : l.stateNode, l
    };
    var c0 = {
        bundleType: 0,
        version: "19.2.6",
        rendererPackageName: "react-dom",
        currentDispatcherRef: z,
        reconcilerVersion: "19.2.6"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var Qn = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!Qn.isDisabled && Qn.supportsFiber) try {
            Me = Qn.inject(c0), Il = Qn
        } catch {}
    }
    return zu.createRoot = function(l, t) {
        if (!x(l)) throw Error(o(299));
        var a = !1,
            e = "",
            u = Do,
            n = Uo,
            c = Ho;
        return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (e = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = dd(l, 1, !1, null, null, a, e, null, u, n, c, jd), l[Va] = t.current, Li(l), new of(t)
    }, zu.hydrateRoot = function(l, t, a) {
        if (!x(l)) throw Error(o(299));
        var e = !1,
            u = "",
            n = Do,
            c = Uo,
            i = Ho,
            s = null;
        return a != null && (a.unstable_strictMode === !0 && (e = !0), a.identifierPrefix !== void 0 && (u = a.identifierPrefix), a.onUncaughtError !== void 0 && (n = a.onUncaughtError), a.onCaughtError !== void 0 && (c = a.onCaughtError), a.onRecoverableError !== void 0 && (i = a.onRecoverableError), a.formState !== void 0 && (s = a.formState)), t = dd(l, 1, !0, t, a ?? null, e, u, s, n, c, i, jd), t.context = md(null), a = t.current, e = ct(), e = Pn(e), u = ua(e), u.callback = null, na(a, u, e), a = e, t.current.lanes = a, Ne(t, a), Mt(t), l[Va] = t.current, Li(l), new Xn(t)
    }, zu.version = "19.2.6", zu
}
var Cd;

function y0() {
    if (Cd) return mf.exports;
    Cd = 1;

    function T() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(T)
        } catch (N) {
            console.error(N)
        }
    }
    return T(), mf.exports = v0(), mf.exports
}
var g0 = y0();

const b0 = [
        ["classroom", "/ˈklɑːsruːm/", "классная комната"],
        ["chalkboard", "/ˈtʃɔːkbɔːd/", "классная доска"],
        ["phantom", "/ˈfæntəm/", "фантом, призрак"],
        ["deduction", "/dɪˈdʌkʃən/", "дедукция, вывод"],
        ["theory", "/ˈθɪəri/", "теория"],
        ["mystery", "/ˈmɪstəri/", "тайна"],
        ["puzzle", "/ˈpʌzəl/", "головоломка"],
        ["chalk", "/tʃɔːk/", "мел"],
        ["desk", "/desk/", "парта"],
        ["exam", "/ɪɡˈzæm/", "экзамен"]
    ],
    S0 = [{
        modal: "must",
        certainty: "Почти уверен(а)",
        value: 95,
        color: "#f5b942",
        example: "The chalk is moving. It must be a phantom."
    }, {
        modal: "might",
        certainty: "Возможно",
        value: 50,
        color: "#a995e8",
        example: "The writer might be an old teacher."
    }, {
        modal: "could",
        certainty: "Один из вариантов",
        value: 40,
        color: "#69b9df",
        example: "The key could open the locked cupboard."
    }, {
        modal: "can't",
        certainty: "Уверен(а), что нет",
        value: 0,
        color: "#e77e88",
        example: "It can't be a student. The school is empty."
    }],
    Yd = [{
        clue: "The chalk is moving, but nobody is holding it.",
        answer: "must",
        reason: "Есть очень сильное доказательство сверхъестественного."
    }, {
        clue: "The school gates are locked and every student is at home.",
        answer: "can't",
        reason: "Ученик не мог попасть в закрытую школу."
    }, {
        clue: "The handwriting looks like Mr Grey's, but we are not sure.",
        answer: "might",
        reason: "Это возможная, но не доказанная версия."
    }, {
        clue: "There are wet footprints near the window.",
        answer: "could",
        reason: "Открыто несколько возможных объяснений."
    }, {
        clue: "The clock stopped at exactly midnight again.",
        answer: "must",
        reason: "Повторяющаяся точная улика даёт сильный вывод."
    }, {
        clue: "The shadow is too tall to be our youngest student.",
        answer: "can't",
        reason: "Рост исключает эту версию."
    }, {
        clue: "A key is lying beside the locked cupboard.",
        answer: "could",
        reason: "Ключ, возможно, подходит, но это ещё не проверено."
    }, {
        clue: "Someone erased only the wrong answers.",
        answer: "might",
        reason: "Возможно, наблюдатель хочет помочь."
    }, {
        clue: "The same equation appears in the old teacher's diary.",
        answer: "must",
        reason: "Совпадение — очень сильная улика."
    }],
    T0 = [{
        text: "The drawer is locked, but I can hear a watch ticking inside it.",
        answer: "must",
        question: "There ___ be a watch in the drawer."
    }, {
        text: "The object feels light and makes a dry scratching sound.",
        answer: "could",
        question: "It ___ be a piece of chalk."
    }, {
        text: "The drawer is far too small for a school bag.",
        answer: "can't",
        question: "It ___ be a school bag."
    }, {
        text: "I can see the corner of a folded white paper.",
        answer: "might",
        question: "It ___ be an exam paper."
    }, {
        text: "There is a metallic sound when the desk moves.",
        answer: "could",
        question: "There ___ be a key inside."
    }, {
        text: "The date on the paper is nineteen fifty-four.",
        answer: "can't",
        question: "It ___ be today's exam."
    }, {
        text: "The school badge belongs to the missing teacher.",
        answer: "must",
        question: "The drawer ___ have belonged to him."
    }, {
        text: "A blue light is shining through a small crack.",
        answer: "might",
        question: "There ___ be something magical inside."
    }],
    z0 = ["At twelve fifteen, Mira enters the north corridor with a torch.", "Fresh wet footprints lead from the locked classroom to an old portrait.", "The portrait shows Mr Grey, a teacher who disappeared seventy years ago.", "A bell rings once, although the electricity is off.", "Mira finds chalk dust on the portrait's wooden frame.", "The phantom does not chase her; it points towards the examination room.", "On the floor, Mira sees a note with one sentence: Finish my last lesson.", "She decides that the spirit must want a student to solve his final puzzle.", "The clues suggest that he can't be dangerous, but he might need help."],
    p0 = [
        ["Mira enters the south corridor.", !1],
        ["The footprints lead to an old portrait.", !0],
        ["Mr Grey disappeared seventy years ago.", !0],
        ["The electricity is working normally.", !1],
        ["There is chalk dust on the portrait.", !0],
        ["The phantom chases Mira down the corridor.", !1],
        ["The note asks Mira to finish a lesson.", !0],
        ["Mira thinks the spirit might need help.", !0]
    ],
    bf = [{
        wrong: "It must to be a ghost.",
        options: ["must be", "must to be", "must being", "must is"],
        answer: "must be"
    }, {
        wrong: "The writer can't is a student.",
        options: ["can't is", "can't to be", "can't be", "doesn't can be"],
        answer: "can't be"
    }, {
        wrong: "The key might opens this door.",
        options: ["might open", "might opens", "might to open", "may opens"],
        answer: "might open"
    }, {
        wrong: "There could to be chalk inside.",
        options: ["could is", "could being", "could to be", "could be"],
        answer: "could be"
    }, {
        wrong: "She must be know the answer.",
        options: ["must knows", "must know", "must to know", "must knowing"],
        answer: "must know"
    }, {
        wrong: "This can't belongs to Mira.",
        options: ["can't belong", "can't belongs", "can't to belong", "doesn't can belong"],
        answer: "can't belong"
    }, {
        wrong: "The phantom might was a teacher.",
        options: ["might was", "might to be", "might being", "might be"],
        answer: "might be"
    }, {
        wrong: "The note could contains a clue.",
        options: ["could contain", "could contains", "could to contain", "can contains"],
        answer: "could contain"
    }],
    j0 = [
        ["A light moves behind the locked door.", "It might be a torch. It can't be a student because the school is empty."],
        ["Fresh chalk dust lies under the clean board.", "Someone must have written on the board."],
        ["A desk moves five centimetres by itself.", "A phantom could be moving it."],
        ["The bell rings, but there is no electricity.", "It can't be the electric bell. It must be something else."],
        ["An old exam has today's date on it.", "It might be a warning from the invisible teacher."],
        ["Only the wrong equations disappear.", "The phantom must know mathematics."],
        ["A cold handprint appears on the window.", "Someone could be watching from outside."],
        ["The final message says, Well done, Mira.", "The spirit must be friendly. It can't want to hurt her."]
    ],
    Rd = Yd.slice(0, 9),
    qd = [
        ["The room is empty, but a chair is warm.", "Someone ___ have been here recently.", "must"],
        ["The window is open. The phantom ___ be outside.", "There are several possible explanations.", "might"],
        ["The mark is round. It ___ be a footprint.", "A shoe does not make a round mark.", "can't"],
        ["The ticking ___ come from an old watch.", "This is one possible source.", "could"],
        ["Every answer is correct. The writer ___ know maths well.", "The evidence is very strong.", "must"],
        ["The shadow is tiny. It ___ be the tall headmaster.", "The size makes this impossible.", "can't"],
        ["The note smells of smoke. It ___ be from the fireplace.", "We are not certain.", "might"],
        ["The silver key ___ open the cupboard.", "It is one reasonable possibility.", "could"]
    ],
    Bd = [
        ["The chalk is moving. It ___ be a ghost.", "must"],
        ["The gates are locked. It ___ be a pupil.", "can't"],
        ["The noise ___ come from the cupboard.", "might"],
        ["The old key ___ open the desk drawer.", "could"],
        ["All answers are right. The writer ___ be clever.", "must"],
        ["The figure has no shadow. It ___ be human.", "can't"],
        ["The message ___ be a warning.", "might"],
        ["This puzzle ___ have another answer.", "could"]
    ],
    Ln = [{
        id: "board",
        number: "01",
        title: "The Living Chalkboard",
        ru: "Живая доска",
        format: "Грамматика",
        image: "images/chalkboard-clue.jpg",
        task: "Сделай 9 логических выводов о надписях."
    }, {
        id: "drawer",
        number: "02",
        title: "The Locked Desk",
        ru: "Запертая парта",
        format: "Аудирование",
        image: "images/desk-drawer.jpg",
        task: "Прослушай 8 медленных британских аудиоулик."
    }, {
        id: "corridor",
        number: "03",
        title: "The North Corridor",
        ru: "Северный коридор",
        format: "Чтение",
        image: "images/phantom-corridor.jpg",
        task: "Прочитай 9 фраз истории и проверь 8 утверждений."
    }, {
        id: "archive",
        number: "04",
        title: "The Detective's Archive",
        ru: "Архив детектива",
        format: "Редактура",
        image: "images/ghost-classroom.jpg",
        task: "Исправь 8 ошибочных выводов ученицы."
    }, {
        id: "exam",
        number: "05",
        title: "The Midnight Exam",
        ru: "Полуночный тест",
        format: "Говорение",
        image: "images/midnight-exam.jpg",
        task: "Исследуй 8 ситуаций и объясни выводы вслух."
    }],
    Sf = ["must", "might", "could", "can't"],
    gf = {
        grammar: Array(9).fill(""),
        listening: Array(8).fill(""),
        reading: Array(8).fill(null),
        corrections: Array(8).fill(""),
        speaking: Array(8).fill(!1),
        speakText: Array(8).fill(""),
        wb1: Array(9).fill(""),
        wb2: Array(8).fill(""),
        wb3: Array(8).fill(""),
        wb4: Array(8).fill(""),
        notes: Array(4).fill(""),
        corrOrder: null,
        wb3Order: null
    },
    T0why = [
        "Тиканье — сильная улика: внутри почти наверняка часы.",
        "Лёгкий предмет и сухое царапанье — один из вариантов, мел.",
        "Парта слишком мала: школьный портфель туда не влезет.",
        "Виден угол белой бумаги — возможно, экзаменационный лист.",
        "Металлический звук — возможно, внутри ключ.",
        "Дата 1954: это не может быть сегодняшний экзамен.",
        "Значок пропавшего учителя — ящик почти наверняка его.",
        "Голубой свет из щели — возможно, внутри что-то необычное."
    ],
    p0why = [
        "Мира входит в северный коридор, не в южный.",
        "В тексте следы ведут к старому портрету.",
        "Мистер Грей исчез семьдесят лет назад — так и написано.",
        "Электричество выключено, колокол всё равно звенит.",
        "На раме портрета есть меловая пыль.",
        "Призрак её не преследует, а указывает на экзаменационную комнату.",
        "На записке одна фраза: Finish my last lesson.",
        "Мира думает, что духу, возможно, нужна помощь."
    ],
    RdHW = [{
        clue: "The candles go out whenever someone says the name Mr Grey.",
        answer: "must",
        reason: "Это повторяется каждый раз — очень сильный вывод."
    }, {
        clue: "A bicycle stands in the yard, but the yard is locked at night.",
        answer: "might",
        reason: "Возможно, велосипед оставили днём, но это не доказано."
    }, {
        clue: "The voice is too deep to belong to a little girl.",
        answer: "can't",
        reason: "Голос исключает эту версию."
    }, {
        clue: "We hear pages turning in an empty room.",
        answer: "could",
        reason: "Есть несколько возможных объяснений этого звука."
    }, {
        clue: "The same red mark appears in every old class register.",
        answer: "must",
        reason: "Одно и то же совпадение во всех журналах — сильная улика."
    }, {
        clue: "The muddy prints are far too small for Mr Grey's boots.",
        answer: "can't",
        reason: "Размер следов исключает его ботинки."
    }, {
        clue: "A faint perfume hangs near the teacher's chair.",
        answer: "might",
        reason: "Возможная, но не доказанная связь с учителем."
    }, {
        clue: "A second door is slightly open at the back of the hall.",
        answer: "could",
        reason: "Это один из возможных путей, ещё не проверенный."
    }, {
        clue: "The exam paper is already marked in the missing teacher's handwriting.",
        answer: "must",
        reason: "Почерк — очень сильная улика."
    }],
    bfHW = [{
        wrong: "It must to be Mr Grey.",
        options: ["must be", "must to be", "must being", "must is"],
        answer: "must be"
    }, {
        wrong: "The watcher can't is Mira.",
        options: ["can't is", "can't to be", "can't be", "doesn't can be"],
        answer: "can't be"
    }, {
        wrong: "The window might opens at midnight.",
        options: ["might open", "might opens", "might to open", "may opens"],
        answer: "might open"
    }, {
        wrong: "There could to be a diary here.",
        options: ["could is", "could being", "could to be", "could be"],
        answer: "could be"
    }, {
        wrong: "He must be know this classroom.",
        options: ["must knows", "must know", "must to know", "must knowing"],
        answer: "must know"
    }, {
        wrong: "This bag can't belongs to a teacher.",
        options: ["can't belong", "can't belongs", "can't to belong", "doesn't can belong"],
        answer: "can't belong"
    }, {
        wrong: "The visitor might was a parent.",
        options: ["might was", "might to be", "might being", "might be"],
        answer: "might be"
    }, {
        wrong: "The message could contains his name.",
        options: ["could contain", "could contains", "could to contain", "can contains"],
        answer: "could contain"
    }],
    speakBank = ["It must be", "It might be", "It could be", "It can't be", "a phantom", "Mr Grey", "a student", "because the school is empty", "because the electricity is off", "someone who wants to help", "mustn't be", "must to be"],
    noteBank = ["The phantom must be", "Mr Grey", "an old teacher", "It can't be a student", "because the school is empty", "He might need help", "He could be waiting for Mira", "He can't be dangerous", "mustn't be", "must to be a ghost"];

const TCK = "tutorcall-shadow-school-ghost-class-v1";
const TCCODE = "SS-GC-MRGREY";

function TcShuffle(r) {
    const z = [...r];
    for (let S = z.length - 1; S > 0; S--) {
        const x = Math.floor(Math.random() * (S + 1));
        [z[S], z[x]] = [z[x], z[S]]
    }
    return z
}

function TcLoad() {
    const base = {
        ...gf,
        corrOrder: bf.map(o => TcShuffle(o.options)),
        wb3Order: bfHW.map(o => TcShuffle(o.options))
    };
    try {
        const saved = JSON.parse(localStorage.getItem(TCK) || "{}");
        return {
            ...base,
            ...saved,
            corrOrder: Array.isArray(saved.corrOrder) && saved.corrOrder.length === bf.length ? saved.corrOrder : base.corrOrder,
            wb3Order: Array.isArray(saved.wb3Order) && saved.wb3Order.length === bfHW.length ? saved.wb3Order : base.wb3Order
        }
    } catch {
        return base
    }
}

function A0() {
    const [T, N] = Qa.useState(TcLoad);
    return Qa.useEffect(() => {
        try {
            localStorage.setItem(TCK, JSON.stringify(T))
        } catch {}
    }, [T]), {
        data: T,
        update: (o, x) => N(D => ({
            ...D,
            [o]: x
        })),
        reset: () => {
            if (!window.confirm("Начать урок заново? Весь прогресс по делу «Призрачный класс» будет удалён, варианты перемешаются, озвучка остановится.")) return;
            try {
                window.speechSynthesis && window.speechSynthesis.cancel()
            } catch {}
            try {
                localStorage.removeItem(TCK)
            } catch {}
            window.location.reload()
        }
    }
}

function kl({
    name: T,
    className: N = ""
}) {
    const E = {
        moon: f.jsxs(f.Fragment, {
            children: [f.jsx("path", {
                d: "M20.5 14.2A8.2 8.2 0 0 1 9.8 3.5a8.8 8.8 0 1 0 10.7 10.7Z"
            }), f.jsx("path", {
                d: "m16 4 .5 1.4L18 6l-1.5.6L16 8l-.6-1.4L14 6l1.4-.6L16 4Z"
            })]
        }),
        book: f.jsxs(f.Fragment, {
            children: [f.jsx("path", {
                d: "M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"
            }), f.jsx("path", {
                d: "M20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5a2.5 2.5 0 0 1 2.5 2.5v-16Z"
            })]
        }),
        sound: f.jsxs(f.Fragment, {
            children: [f.jsx("path", {
                d: "M11 5 6 9H3v6h3l5 4V5Z"
            }), f.jsx("path", {
                d: "M15 9a4 4 0 0 1 0 6"
            }), f.jsx("path", {
                d: "M18 6a8 8 0 0 1 0 12"
            })]
        }),
        menu: f.jsx("path", {
            d: "M4 7h16M4 12h16M4 17h16"
        }),
        close: f.jsx("path", {
            d: "m6 6 12 12M18 6 6 18"
        }),
        arrow: f.jsx("path", {
            d: "m5 12 14 0m-5-5 5 5-5 5"
        }),
        save: f.jsxs(f.Fragment, {
            children: [f.jsx("path", {
                d: "M5 3h12l2 2v16H5V3Z"
            }), f.jsx("path", {
                d: "M8 3v6h8V3M8 21v-7h8v7"
            })]
        })
    };
    return f.jsx("svg", {
        className: N,
        width: "20",
        height: "20",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: E[T]
    })
}

function Tf(T) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const N = new SpeechSynthesisUtterance(T),
        E = window.speechSynthesis.getVoices();
    N.voice = E.find(o => o.lang === "en-GB" && /female|serena|kate|google|natural/i.test(o.name)) || E.find(o => o.lang.startsWith("en-GB")) || null, N.lang = "en-GB", N.rate = .72, N.pitch = .96, window.speechSynthesis.speak(N)
}

function zf({
    value: T,
    answer: N,
    onChange: E,
    why: whyText
}) {
    const o = T === N;
    return f.jsxs("div", {
        className: "choice-row",
        children: [Sf.map(x => f.jsx("button", {
            className: `choice ${T===x?o?"correct":"wrong":""}`,
            onClick: () => E(x),
            children: x
        }, x)), T && f.jsx("span", {
            className: o ? "feedback ok" : "feedback no",
            children: o ? "Верно" : (whyText || "Почему: проверь степень уверенности. must — почти точно, might/could — возможно, can't — невозможно.")
        })]
    })
}

function Kn({
    chapter: T,
    title: N,
    text: E
}) {
    return f.jsxs("header", {
        className: "section-title reveal",
        children: [f.jsx("span", {
            children: T
        }), f.jsx("h2", {
            children: N
        }), f.jsx("p", {
            children: E
        })]
    })
}

function _0({
    open: T,
    close: N
}) {
    return f.jsxs("div", {
        className: `rule-overlay ${T?"open":""}`,
        "aria-hidden": !T,
        children: [f.jsx("button", {
            className: "rule-backdrop",
            onClick: N,
            "aria-label": "Закрыть памятку"
        }), f.jsxs("aside", {
            className: "rule-drawer",
            children: [f.jsxs("button", {
                className: "drawer-close",
                onClick: N,
                children: [f.jsx(kl, {
                    name: "close"
                }), " Закрыть"]
            }), f.jsx("p", {
                className: "eyebrow",
                children: "Памятка детектива"
            }), f.jsx("h2", {
                children: "Насколько ты уверен?"
            }), f.jsxs("p", {
                className: "drawer-intro",
                children: ["После модального глагола всегда используем глагол без ", f.jsx("b", {
                    children: "to"
                }), ": ", f.jsx("i", {
                    children: "must be"
                }), ", ", f.jsx("i", {
                    children: "might know"
                }), ", ", f.jsx("i", {
                    children: "could open"
                }), ", ", f.jsx("i", {
                    children: "can't belong"
                }), "."]
            }), f.jsxs("div", {
                className: "certainty-scale",
                children: [f.jsx("span", {
                    children: "0%"
                }), f.jsx("i", {}), f.jsx("span", {
                    children: "100%"
                })]
            }), S0.map(E => f.jsxs("article", {
                className: "rule-card",
                style: {
                    "--rule": E.color
                },
                children: [f.jsxs("div", {
                    children: [f.jsx("strong", {
                        children: E.modal
                    }), f.jsxs("small", {
                        children: [E.value, "%"]
                    })]
                }), f.jsx("h3", {
                    children: E.certainty
                }), f.jsx("p", {
                    children: E.example
                })]
            }, E.modal)), f.jsxs("div", {
                className: "rule-warning",
                children: [f.jsx("b", {
                    children: "Не путай:"
                }), " ", f.jsx("i", {
                    children: "mustn't"
                }), " означает «нельзя», а для невозможного вывода нужен ", f.jsx("i", {
                    children: "can't"
                }), "."]
            })]
        })]
    })
}

function E0({
    openRules: T,
    reset: resetFn
}) {
    const [N, E] = Qa.useState(!1);
    return f.jsxs("header", {
        className: "topbar",
        children: [f.jsxs("a", {
            href: "#top",
            className: "brand",
            children: [f.jsx("span", {
                className: "brand-mark",
                children: f.jsx(kl, {
                    name: "moon"
                })
            }), f.jsxs("span", {
                children: [f.jsx("b", {
                    children: "Shadow School"
                }), f.jsx("small", {
                    children: "Ghost Classroom · A2+"
                })]
            })]
        }), f.jsxs("nav", {
            className: N ? "open" : "",
            children: [f.jsx("a", {
                href: "#case",
                onClick: () => E(!1),
                children: "Дело"
            }), f.jsx("a", {
                href: "#locations",
                onClick: () => E(!1),
                children: "Локации"
            }), f.jsx("a", {
                href: "#vocabulary",
                onClick: () => E(!1),
                children: "Словарь"
            }), f.jsx("a", {
                href: "#workbook",
                onClick: () => E(!1),
                children: "Тетрадь"
            }), f.jsxs("button", {
                onClick: T,
                children: [f.jsx(kl, {
                    name: "book"
                }), " Правило"]
            }), f.jsx("button", {
                type: "button",
                className: "nav-reset",
                onClick: resetFn,
                children: "↺ Начать заново"
            })]
        }), f.jsx("button", {
            className: "menu-button",
            onClick: () => E(!N),
            "aria-label": "Открыть меню",
            children: f.jsx(kl, {
                name: N ? "close" : "menu"
            })
        })]
    })
}

function x0() {
    return f.jsxs("section", {
        id: "top",
        className: "hero",
        children: [f.jsx("div", {
            className: "hero-image"
        }), f.jsx("div", {
            className: "hero-shade"
        }), f.jsx("div", {
            className: "dust-layer",
            children: Array.from({
                length: 28
            }, (T, N) => f.jsx("i", {
                style: {
                    left: `${N*37%100}%`,
                    top: `${N*61%85}%`,
                    animationDelay: `${N%8*.55}s`
                }
            }, N))
        }), f.jsxs("div", {
            className: "hero-content",
            children: [f.jsx("p", {
                className: "hero-kicker",
                children: "Case file 02 · Modal verbs of deduction"
            }), f.jsxs("h1", {
                children: ["Призрачный ", f.jsx("em", {
                    children: "класс"
                })]
            }), f.jsx("p", {
                className: "hero-en",
                children: "The Ghost Classroom"
            }), f.jsx("p", {
                className: "hero-copy",
                children: "Ночной урок начинается в пустом классе. На доске мелом появляются уравнения, которые никто не писал. Цель урока: научиться выбирать must, might, could и can't, чтобы сделать логический вывод по уликам. Собери доказательства и вычисли, кто пишет на доске. В конце появится код для учителя."
            }), f.jsxs("div", {
                className: "hero-actions",
                children: [f.jsxs("a", {
                    className: "primary",
                    href: "#case",
                    children: ["Дальше: открыть дело ", f.jsx(kl, {
                        name: "arrow"
                    })]
                }), f.jsx("a", {
                    className: "secondary",
                    href: "#workbook",
                    children: "Рабочая тетрадь"
                })]
            }), f.jsxs("div", {
                className: "hero-facts",
                children: [f.jsxs("span", {
                    children: [f.jsx("b", {
                        children: "5"
                    }), " локаций"]
                }), f.jsxs("span", {
                    children: [f.jsx("b", {
                        children: "41"
                    }), " улика"]
                }), f.jsxs("span", {
                    children: [f.jsx("b", {
                        children: "4"
                    }), " задания дома"]
                }), f.jsxs("span", {
                    children: [f.jsx("b", {
                        children: "A2+"
                    }), " 7 класс"]
                })]
            })]
        }), f.jsxs("a", {
            href: "#case",
            className: "scroll-cue",
            children: ["Прокрути, чтобы войти ", f.jsx("i", {})]
        })]
    })
}

function M0() {
    return f.jsxs("section", {
        id: "case",
        className: "section case-intro",
        children: [f.jsx(Kn, {
            chapter: "Дело № 02 · 00:07",
            title: f.jsxs(f.Fragment, {
                children: ["Кто пишет на ", f.jsx("em", {
                    children: "доске?"
                })]
            }),
            text: "Ты остаёшься после занятий, когда в кабинете гаснет свет. На чистой доске сама собой появляется первая формула. У детектива есть только логика и четыре степени уверенности."
        }), f.jsxs("div", {
            className: "case-grid reveal",
            children: [f.jsxs("figure", {
                children: [f.jsx("img", {
                    src: "images/ghost-classroom.jpg",
                    alt: "Пустой призрачный класс ночью"
                }), f.jsx("figcaption", {
                    children: "Кабинет 13 · Северное крыло · полночь"
                })]
            }), f.jsxs("div", {
                className: "case-copy",
                children: [f.jsx("p", {
                    className: "eyebrow",
                    children: "Запись ученицы Миры"
                }), f.jsxs("blockquote", {
                    children: ["“The writer ", f.jsx("b", {
                        children: "must"
                    }), " know mathematics. It ", f.jsx("b", {
                        children: "can't"
                    }), " be a student. It ", f.jsx("b", {
                        children: "might"
                    }), " be Mr Grey's phantom, or it ", f.jsx("b", {
                        children: "could"
                    }), " be someone who wants us to finish the exam.”"]
                }), f.jsx("p", {
                    children: "Пройди пять локаций. В каждой тебя ждёт новый формат: грамматика, аудирование, чтение, редактура и индивидуальное говорение. Все ответы сохраняются автоматически."
                }), f.jsxs("a", {
                    href: "#locations",
                    children: ["Начать расследование ", f.jsx(kl, {
                        name: "arrow"
                    })]
                })]
            })]
        })]
    })
}

function pu({
    index: T,
    children: N
}) {
    const E = Ln[T];
    return f.jsxs("article", {
        id: E.id,
        className: "location reveal",
        children: [f.jsxs("div", {
            className: "location-image",
            children: [f.jsx("img", {
                src: E.image,
                alt: E.ru
            }), f.jsxs("span", {
                children: [E.number, " / 05"]
            }), f.jsxs("div", {
                children: [f.jsx("small", {
                    children: E.format
                }), f.jsx("h3", {
                    children: E.title
                }), f.jsx("p", {
                    children: E.ru
                })]
            })]
        }), f.jsxs("div", {
            className: "location-task",
            children: [f.jsxs("div", {
                className: "task-heading",
                children: [f.jsx("span", {
                    children: E.format
                }), f.jsx("h3", {
                    children: E.task
                })]
            }), N, f.jsx(TcNext, {
                index: T
            })]
        })]
    })
}

const TcNextMap = ["drawer", "corridor", "archive", "exam", "vocabulary", "workbook"];
const TcNextLabel = ["Дальше: запертая парта", "Дальше: северный коридор", "Дальше: архив детектива", "Дальше: полуночный тест", "Дальше: словарь", "Дальше: тетрадь"];

function TcNext({
    index: T
}) {
    const N = TcNextMap[T];
    return N ? f.jsx("div", {
        className: "next-wrap",
        children: f.jsx("a", {
            className: "primary next-btn",
            href: "#" + N,
            children: TcNextLabel[T]
        })
    }) : null
}

function O0({
    state: T,
    update: N
}) {
    const E = (o, x, D) => {
        const X = [...T[o]];
        X[x] = D, N(o, X)
    };
    return f.jsxs("section", {
        id: "locations",
        className: "section locations-section",
        children: [f.jsx(Kn, {
            chapter: "Маршрут расследования",
            title: f.jsxs(f.Fragment, {
                children: ["Пять ночных ", f.jsx("em", {
                    children: "локаций"
                })]
            }),
            text: "На каждой остановке 8–10 улик или фраз и свой способ работы. Короткие ответы, выбор и карточки вместо длинных сочинений."
        }), f.jsx("div", {
            className: "route reveal",
            children: Ln.map((o, x) => f.jsxs("a", {
                href: `#${o.id}`,
                children: [f.jsx("b", {
                    children: o.number
                }), f.jsx("span", {
                    children: o.ru
                }), x < 4 && f.jsx("i", {})]
            }, o.id))
        }), f.jsxs(pu, {
            index: 0,
            children: [f.jsxs("p", {
                className: "instruction",
                children: ["Выбери модальный глагол. ", f.jsx("b", {
                    children: "must"
                }), " — уверен(а), ", f.jsx("b", {
                    children: "might/could"
                }), " — возможно, ", f.jsx("b", {
                    children: "can't"
                }), " — невозможно."]
            }), f.jsx("div", {
                className: "clue-list",
                children: Yd.map((o, x) => f.jsxs("div", {
                    className: "clue",
                    children: [f.jsx("span", {
                        children: String(x + 1).padStart(2, "0")
                    }), f.jsxs("div", {
                        children: [f.jsx("p", {
                            children: o.clue
                        }), f.jsx(zf, {
                            value: T.grammar[x],
                            answer: o.answer,
                            why: "Почему: " + o.reason,
                            onChange: D => E("grammar", x, D)
                        }), T.grammar[x] && f.jsx("small", {
                            children: (T.grammar[x] === o.answer ? "" : "Почему: ") + o.reason
                        })]
                    })]
                }, o.clue))
            })]
        }), f.jsxs(pu, {
            index: 1,
            children: [f.jsxs("div", {
                className: "audio-banner",
                children: [f.jsx(kl, {
                    name: "sound"
                }), f.jsxs("div", {
                    children: [f.jsx("b", {
                        children: "Медленный британский акцент"
                    }), f.jsx("span", {
                        children: "Скорость 0.72× · каждую улику можно прослушать повторно"
                    })]
                })]
            }), f.jsx("div", {
                className: "audio-list",
                children: T0.map((o, x) => f.jsxs("div", {
                    className: "audio-item",
                    children: [f.jsxs("button", {
                        onClick: () => Tf(o.text),
                        children: [f.jsx(kl, {
                            name: "sound"
                        }), f.jsx("span", {
                            children: x + 1
                        })]
                    }), f.jsxs("div", {
                        children: [f.jsx("p", {
                            children: o.question
                        }), f.jsx(zf, {
                            value: T.listening[x],
                            answer: o.answer,
                            why: "Почему: " + T0why[x],
                            onChange: D => E("listening", x, D)
                        }), T.listening[x] && f.jsx("small", {
                            children: (T.listening[x] === o.answer ? "" : "Почему: ") + T0why[x]
                        })]
                    })]
                }, o.text))
            })]
        }), f.jsxs(pu, {
            index: 2,
            children: [f.jsxs("div", {
                className: "reading-sheet",
                children: [f.jsx("p", {
                    className: "eyebrow",
                    children: "Mira's case notes · прочитай 9 фраз"
                }), z0.map((o, x) => f.jsxs("p", {
                    children: [f.jsx("b", {
                        children: x + 1
                    }), o]
                }, o))]
            }), f.jsx("p", {
                className: "instruction",
                children: "Определи: True или False. Восемь коротких утверждений."
            }), f.jsx("div", {
                className: "tf-grid",
                children: p0.map(([o, x], D) => f.jsxs("div", {
                    className: "tf-item",
                    children: [f.jsxs("p", {
                        children: [D + 1, ". ", o]
                    }), f.jsxs("div", {
                        children: [f.jsx("button", {
                            className: T.reading[D] === !0 ? x ? "correct" : "wrong" : "",
                            onClick: () => {
                                const X = [...T.reading];
                                X[D] = !0, N("reading", X)
                            },
                            children: "True"
                        }), f.jsx("button", {
                            className: T.reading[D] === !1 ? x ? "wrong" : "correct" : "",
                            onClick: () => {
                                const X = [...T.reading];
                                X[D] = !1, N("reading", X)
                            },
                            children: "False"
                        })]
                    }), T.reading[D] !== null && T.reading[D] !== void 0 && f.jsx("small", {
                        children: (T.reading[D] === x ? "" : "Почему: ") + p0why[D]
                    })]
                }, o))
            })]
        }), f.jsxs(pu, {
            index: 3,
            children: [f.jsx("p", {
                className: "instruction",
                children: "Мира торопилась и сделала 8 ошибок. Замени неверную часть, выбрав один из четырёх вариантов."
            }), f.jsx("div", {
                className: "correction-list",
                children: bf.map((o, x) => f.jsxs("label", {
                    children: [f.jsx("span", {
                        children: x + 1
                    }), f.jsxs("div", {
                        children: [f.jsx("del", {
                            children: o.wrong
                        }), f.jsxs("select", {
                            value: T.corrections[x],
                            onChange: D => E("corrections", x, D.target.value),
                            className: T.corrections[x] ? T.corrections[x] === o.answer ? "correct" : "wrong" : "",
                            children: [f.jsx("option", {
                                value: "",
                                children: "Выбери исправление..."
                            }), (T.corrOrder && T.corrOrder[x] || o.options).map(D => f.jsx("option", {
                                value: D,
                                children: D
                            }, D))]
                        }), T.corrections[x] && T.corrections[x] !== o.answer && f.jsx("small", {
                            children: "Почему: после модального глагола нужен инфинитив без to. Правильно: " + o.answer + "."
                        })]
                    })]
                }, o.wrong))
            })]
        }), f.jsxs(pu, {
            index: 4,
            children: [f.jsx("p", {
                className: "instruction",
                children: "Индивидуальное говорение. Открой 8 карточек по очереди, сделай вывод вслух, затем сверься с образцом. Партнёр не нужен."
            }), f.jsx("div", {
                className: "speaking-grid",
                children: j0.map(([o, x], D) => f.jsxs("article", {
                    className: `speak-card ${(T.speakText && T.speakText[D] && T.speakText[D].trim())?"done":""}`,
                    children: [f.jsx("img", {
                        src: Ln[D % Ln.length].image,
                        alt: `Иллюстрация к ситуации ${D+1}`
                    }), f.jsxs("span", {
                        children: ["Situation ", String(D + 1).padStart(2, "0")]
                    }), f.jsx("h4", {
                        children: o
                    }), f.jsx("p", {
                        children: T.speaking[D] ? x : "Составь 1–2 предложения с must, might, could или can't из банка фраз и скажи их вслух."
                    }), f.jsx("textarea", {
                        value: (T.speakText && T.speakText[D]) || "",
                        rows: 3,
                        placeholder: "Write 1–2 sentences here...",
                        onChange: ev => {
                            const X = [...(T.speakText || Array(8).fill(""))];
                            X[D] = ev.target.value, N("speakText", X)
                        }
                    }), f.jsx("div", {
                        className: "phrase-bank",
                        children: speakBank.map(B => f.jsx("button", {
                            type: "button",
                            className: "chip",
                            onClick: () => {
                                const cur = (T.speakText && T.speakText[D]) || "";
                                const X = [...(T.speakText || Array(8).fill(""))];
                                X[D] = (cur ? cur + " " : "") + B, N("speakText", X)
                            },
                            children: B
                        }, B))
                    }), f.jsxs("div", {
                        children: [f.jsxs("button", {
                            onClick: () => Tf(((T.speakText && T.speakText[D]) || o)),
                            children: ["Слушать ", f.jsx(kl, {
                                name: "sound"
                            })]
                        }), f.jsx("button", {
                            onClick: () => {
                                const X = [...T.speaking];
                                X[D] = !X[D], N("speaking", X)
                            },
                            children: T.speaking[D] ? "Скрыть образец" : "Показать образец"
                        })]
                    })]
                }, o))
            })]
        }), f.jsxs("div", {
            className: "class-finale reveal" + (["grammar", "listening", "corrections"].every(k => T[k].filter(Boolean).length === T[k].length) && T.reading.every(o => o !== null) && (T.speakText || []).every(s => String(s).trim()) ? " solved" : ""),
            children: [["grammar", "listening", "corrections"].every(k => T[k].filter(Boolean).length === T[k].length) && T.reading.every(o => o !== null) && (T.speakText || []).every(s => String(s).trim()) ? f.jsxs("p", {
                children: ["Все 41 улика локаций собраны. Код для учителя: ", f.jsx("span", {
                    className: "ending-code",
                    children: TCCODE
                })]
            }) : f.jsx("p", {
                children: "Код появится, когда будут собраны все 41 улика пяти локаций — или когда тетрадь будет решена на 33 из 33."
            })]
        })]
    })
}

function N0() {
    return f.jsxs("section", {
        id: "vocabulary",
        className: "section vocabulary-section",
        children: [f.jsx(Kn, {
            chapter: "Evidence locker · 10 слов",
            title: f.jsxs(f.Fragment, {
                children: ["Словарь ", f.jsx("em", {
                    children: "расследования"
                })]
            }),
            text: "Нажми на слово, чтобы услышать его с медленным британским произношением."
        }), f.jsx("div", {
            className: "vocab-grid reveal",
            children: b0.map(([T, N, E], o) => f.jsxs("button", {
                onClick: () => Tf(T),
                children: [f.jsx("span", {
                    children: String(o + 1).padStart(2, "0")
                }), f.jsx("h3", {
                    children: T
                }), f.jsx("i", {
                    children: N
                }), f.jsx("p", {
                    children: E
                }), f.jsx(kl, {
                    name: "sound"
                })]
            }, T))
        }), f.jsx("div", {
            className: "next-wrap",
            children: f.jsx("a", {
                className: "primary next-btn",
                href: "#workbook",
                children: "Дальше: тетрадь"
            })
        })]
    })
}

function Zn({
    number: T,
    title: N,
    format: E,
    score: o,
    children: x
}) {
    return f.jsxs("article", {
        className: "workbook-task reveal",
        children: [f.jsxs("header", {
            children: [f.jsx("span", {
                children: T
            }), f.jsxs("div", {
                children: [f.jsx("small", {
                    children: E
                }), f.jsx("h3", {
                    children: N
                })]
            }), f.jsx("b", {
                children: o
            })]
        }), f.jsx("div", {
            className: "workbook-body",
            children: x
        })]
    })
}

function Vn({
    value: T,
    onChange: N,
    placeholder: E
}) {
    return f.jsxs("label", {
        className: "detective-note",
        children: [f.jsx("span", {
            children: "Короткая заметка детектива · по желанию"
        }), f.jsx("input", {
            value: T,
            onChange: o => N(o.target.value),
            placeholder: E
        }), f.jsxs("small", {
            children: [f.jsx(kl, {
                name: "save"
            }), " сохранено в браузере"]
        })]
    })
}


function TcNoteBank({
    value: T,
    onChange: N,
    placeholder: E
}) {
    return f.jsxs("div", {
        children: [f.jsx(Vn, {
            value: T,
            onChange: N,
            placeholder: E
        }), f.jsx("div", {
            className: "phrase-bank",
            children: noteBank.map(o => f.jsx("button", {
                type: "button",
                className: "chip",
                onClick: () => N((T ? T + " " : "") + o),
                children: o
            }, o))
        })]
    })
}

function D0({
    state: T,
    update: N,
    reset: E
}) {
    const o = (_, b, B) => {
            const C = [...T[_]];
            C[b] = B, N(_, C)
        },
        x = [T.wb1.filter((_, b) => _ === RdHW[b].answer).length, T.wb2.filter((_, b) => _ === qd[b][2]).length, T.wb3.filter((_, b) => _ === bfHW[b].answer).length, T.wb4.filter((_, b) => _ === Bd[b][1]).length],
        D = 33,
        X = x.reduce((_, b) => _ + b, 0),
        ol = (_, b) => {
            const B = [...T.notes];
            B[_] = b, N("notes", B)
        };
    return f.jsx("section", {
        id: "workbook",
        className: "workbook-section",
        children: f.jsxs("div", {
            className: "section workbook-inner",
            children: [f.jsx(Kn, {
                chapter: "Домашнее задание · автосохранение",
                title: f.jsxs(f.Fragment, {
                    children: ["Рабочая ", f.jsx("em", {
                        children: "тетрадь"
                    })]
                }),
                text: "Homework: four short tasks (8–9 items each). These sentences are new — they are not the same as the five classroom locations. Choose the modal, fix the mistake, and build a short note from the phrase bank. Your work is saved in this browser."
            }), f.jsxs("div", {
                className: "save-bar reveal",
                children: [f.jsx(kl, {
                    name: "save"
                }), f.jsxs("div", {
                    children: [f.jsx("b", {
                        children: "Результаты сохраняются автоматически"
                    }), f.jsx("span", {
                        children: "Можно закрыть страницу и продолжить позже на этом устройстве."
                    })]
                }), f.jsxs("strong", {
                    children: [X, " / ", D]
                }), f.jsx("button", {
                    onClick: E,
                    children: "↺ Начать заново"
                })]
            }), f.jsxs(Zn, {
                number: "01",
                title: "Урок призрака",
                format: "Выбери степень уверенности",
                score: `${x[0]} / 9`,
                children: [RdHW.map((_, b) => f.jsxs("div", {
                    className: "wb-line",
                    children: [f.jsx("span", {
                        children: b + 1
                    }), f.jsx("p", {
                        children: _.clue
                    }), f.jsxs("select", {
                        value: T.wb1[b],
                        onChange: B => o("wb1", b, B.target.value),
                        className: T.wb1[b] ? T.wb1[b] === _.answer ? "correct" : "wrong" : "",
                        children: [f.jsx("option", {
                            value: "",
                            children: "Выбери..."
                        }), Sf.map(B => f.jsx("option", {
                            children: B
                        }, B))]
                    }), T.wb1[b] && f.jsx("small", {
                        children: (T.wb1[b] === _.answer ? "" : "Почему: ") + _.reason
                    })]
                }, _.clue)), f.jsx(TcNoteBank, {
                    value: T.notes[0],
                    onChange: _ => ol(0, _),
                    placeholder: "One clue must be important because..."
                })]
            }), f.jsxs(Zn, {
                number: "02",
                title: "Что в ящике парты?",
                format: "Закончи 8 выводов",
                score: `${x[1]} / 8`,
                children: [qd.map(([_, b, B], C) => f.jsxs("div", {
                    className: "wb-option",
                    children: [f.jsx("span", {
                        children: C + 1
                    }), f.jsxs("div", {
                        children: [f.jsx("p", {
                            children: _
                        }), f.jsx("small", {
                            children: b
                        })]
                    }), f.jsx(zf, {
                        value: T.wb2[C],
                        answer: B,
                        why: "Почему: " + b,
                        onChange: hl => o("wb2", C, hl)
                    })]
                }, _)), f.jsx(TcNoteBank, {
                    value: T.notes[1],
                    onChange: _ => ol(1, _),
                    placeholder: "The most likely object might be..."
                })]
            }), f.jsxs(Zn, {
                number: "03",
                title: "Исправление выводов",
                format: "Редактор · 8 ошибок",
                score: `${x[2]} / 8`,
                children: [bfHW.map((_, b) => f.jsxs("div", {
                    className: "wb-line",
                    children: [f.jsx("span", {
                        children: b + 1
                    }), f.jsx("p", {
                        children: f.jsx("del", {
                            children: _.wrong
                        })
                    }), f.jsxs("select", {
                        value: T.wb3[b],
                        onChange: B => o("wb3", b, B.target.value),
                        className: T.wb3[b] ? T.wb3[b] === _.answer ? "correct" : "wrong" : "",
                        children: [f.jsx("option", {
                            value: "",
                            children: "Исправь..."
                        }), (T.wb3Order && T.wb3Order[b] || _.options).map(B => f.jsx("option", {
                            value: B,
                            children: B
                        }, B))]
                    }), T.wb3[b] && T.wb3[b] !== _.answer && f.jsx("small", {
                        children: "Почему: после модального глагола нужен инфинитив без to. Правильно: " + _.answer + "."
                    })]
                }, _.wrong)), f.jsx(TcNoteBank, {
                    value: T.notes[2],
                    onChange: _ => ol(2, _),
                    placeholder: "Remember: after a modal verb..."
                })]
            }), f.jsxs(Zn, {
                number: "04",
                title: "Полуночный тест",
                format: "Финальная дедукция · 8 фраз",
                score: `${x[3]} / 8`,
                children: [f.jsx("div", {
                    className: "final-test",
                    children: Bd.map(([_, b], B) => f.jsxs("div", {
                        children: [f.jsx("span", {
                            children: B + 1
                        }), f.jsx("p", {
                            children: _
                        }), f.jsx("div", {
                            children: Sf.map(C => f.jsx("button", {
                                className: T.wb4[B] === C ? C === b ? "correct" : "wrong" : "",
                                onClick: () => o("wb4", B, C),
                                children: C
                            }, C))
                        })]
                    }, _))
                }), f.jsx(TcNoteBank, {
                    value: T.notes[3],
                    onChange: _ => ol(3, _),
                    placeholder: "My final theory: the phantom must be..."
                })]
            }), f.jsxs("div", {
                className: `finale reveal ${X===D?"solved":""}`,
                children: [f.jsx("span", {
                    children: X === D ? "CASE SOLVED" : "CASE IN PROGRESS"
                }), f.jsx("h2", {
                    children: X === D ? "Невидимый учитель найден" : "Последняя теория ещё не доказана"
                }), f.jsx("p", {
                    children: X === D ? "Это должен быть мистер Грей. Он не может быть опасным: он исправлял ошибки и привёл Миру к последнему уроку. Призрак, возможно, ждал ученицу, которая завершит его экзамен." : `Собрано ${X} из ${D} верных выводов. Вернись к уликам или открой памятку в правом нижнем углу.`
                }), X === D && f.jsxs("p", {
                    className: "ending-code",
                    children: ["Код: ", TCCODE]
                }), f.jsx("a", {
                    href: "#top",
                    children: "Вернуться к началу"
                })]
            })]
        })
    })
}

function U0() {
    return f.jsxs("footer", {
        children: [f.jsxs("div", {
            children: [f.jsxs("a", {
                href: "#top",
                className: "brand",
                children: [f.jsx("span", {
                    className: "brand-mark",
                    children: f.jsx(kl, {
                        name: "moon"
                    })
                }), f.jsxs("span", {
                    children: [f.jsx("b", {
                        children: "Shadow School"
                    }), f.jsx("small", {
                        children: "Ghost Classroom · Modal Deduction"
                    })]
                })]
            }), f.jsx("p", {
                children: "Интерактивный урок для 7 класса · уровень A2+"
            })]
        }), f.jsxs("nav", {
            children: [f.jsx("a", {
                href: "#case",
                children: "Дело"
            }), f.jsx("a", {
                href: "#locations",
                children: "Локации"
            }), f.jsx("a", {
                href: "#vocabulary",
                children: "Словарь"
            }), f.jsx("a", {
                href: "#workbook",
                children: "Тетрадь"
            })]
        }), f.jsx("small", {
            children: "Все результаты хранятся только в браузере ученицы."
        })]
    })
}

function H0() {
    const [T, N] = Qa.useState(!1), {
        data: E,
        update: o,
        reset: x
    } = A0(), D = Qa.useMemo(() => {
        const answered = arr => arr.filter(v => v !== null && v !== undefined && v !== "").length;
        const spoken = (E.speakText || []).filter(s => String(s).trim()).length;
        return answered(E.grammar) + answered(E.listening) + answered(E.reading) + answered(E.corrections) + spoken
    }, [E]);
    return Qa.useEffect(() => {
        const X = new IntersectionObserver(ol => ol.forEach(_ => _.isIntersecting && _.target.classList.add("visible")), {
            threshold: .08
        });
        return document.querySelectorAll(".reveal").forEach(ol => {
            ol.classList.add("visible"), X.observe(ol)
        }), () => X.disconnect()
    }, []), f.jsxs("div", {
        className: "app-shell",
        children: [f.jsx(E0, {
            openRules: () => N(!0),
            reset: x
        }), f.jsxs("main", {
            children: [f.jsx(x0, {}), f.jsx(M0, {}), f.jsx(O0, {
                state: E,
                update: o
            }), f.jsx(N0, {}), f.jsx(D0, {
                state: E,
                update: o,
                reset: x
            })]
        }), f.jsx(U0, {}), f.jsxs("button", {
            className: "floating-rule",
            onClick: () => N(!0),
            children: [f.jsx(kl, {
                name: "book"
            }), f.jsx("span", {
                children: "Правило"
            }), f.jsxs("b", {
                children: [D, "/41"]
            })]
        }), f.jsx(_0, {
            open: T,
            close: () => N(!1)
        })]
    })
}
g0.createRoot(document.getElementById("root")).render(f.jsx(Qa.StrictMode, {
    children: f.jsx(H0, {})
}));
window.__GC = {
    key: TCK,
    code: TCCODE,
    grammar: Yd,
    listening: T0,
    reading: p0,
    story: z0,
    corrections: bf,
    speaking: j0,
    wb1: RdHW,
    wb2: qd,
    wb3: bfHW,
    wb4: Bd,
    vocab: b0
};