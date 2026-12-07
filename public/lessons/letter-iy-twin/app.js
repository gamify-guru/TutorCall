(function(){const z=document.createElement("link").relList;if(z&&z.supports&&z.supports("modulepreload"))return;for(const A of document.querySelectorAll('link[rel="modulepreload"]'))x(A);new MutationObserver(A=>{for(const T of A)if(T.type==="childList")for(const J of T.addedNodes)J.tagName==="LINK"&&J.rel==="modulepreload"&&x(J)}).observe(document,{childList:!0,subtree:!0});function S(A){const T={};return A.integrity&&(T.integrity=A.integrity),A.referrerPolicy&&(T.referrerPolicy=A.referrerPolicy),A.crossOrigin==="use-credentials"?T.credentials="include":A.crossOrigin==="anonymous"?T.credentials="omit":T.credentials="same-origin",T}function x(A){if(A.ep)return;A.ep=!0;const T=S(A);fetch(A.href,T)}})();var Ss={exports:{}},Wn={};var vd;function Hp(){if(vd)return Wn;vd=1;var r=Symbol.for("react.transitional.element"),z=Symbol.for("react.fragment");function S(x,A,T){var J=null;if(T!==void 0&&(J=""+T),A.key!==void 0&&(J=""+A.key),"key"in A){T={};for(var V in A)V!=="key"&&(T[V]=A[V])}else T=A;return A=T.ref,{$$typeof:r,type:x,key:J,ref:A!==void 0?A:null,props:T}}return Wn.Fragment=z,Wn.jsx=S,Wn.jsxs=S,Wn}var Td;function Mp(){return Td||(Td=1,Ss.exports=Hp()),Ss.exports}var i=Mp(),ks={exports:{}},U={};var Wd;function Pp(){if(Wd)return U;Wd=1;var r=Symbol.for("react.transitional.element"),z=Symbol.for("react.portal"),S=Symbol.for("react.fragment"),x=Symbol.for("react.strict_mode"),A=Symbol.for("react.profiler"),T=Symbol.for("react.consumer"),J=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),G=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),Z=Symbol.iterator;function K(j){return j===null||typeof j!="object"?null:(j=Z&&j[Z]||j["@@iterator"],typeof j=="function"?j:null)}var Q={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ot=Object.assign,I={};function lt(j,g,q){this.props=j,this.context=g,this.refs=I,this.updater=q||Q}lt.prototype.isReactComponent={},lt.prototype.setState=function(j,g){if(typeof j!="object"&&typeof j!="function"&&j!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,j,g,"setState")},lt.prototype.forceUpdate=function(j){this.updater.enqueueForceUpdate(this,j,"forceUpdate")};function Ht(){}Ht.prototype=lt.prototype;function ot(j,g,q){this.props=j,this.context=g,this.refs=I,this.updater=q||Q}var gt=ot.prototype=new Ht;gt.constructor=ot,Ot(gt,lt.prototype),gt.isPureReactComponent=!0;var St=Array.isArray;function Nt(){}var F={H:null,A:null,T:null,S:null},Qt=Object.prototype.hasOwnProperty;function ve(j,g,q){var D=q.ref;return{$$typeof:r,type:j,key:g,ref:D!==void 0?D:null,props:q}}function _a(j,g){return ve(j.type,g,j.props)}function Te(j){return typeof j=="object"&&j!==null&&j.$$typeof===r}function Ft(j){var g={"=":"=0",":":"=2"};return"$"+j.replace(/[=:]/g,function(q){return g[q]})}var Ta=/\/+/g;function Ne(j,g){return typeof j=="object"&&j!==null&&j.key!=null?Ft(""+j.key):g.toString(36)}function Pe(j){switch(j.status){case"fulfilled":return j.value;case"rejected":throw j.reason;default:switch(typeof j.status=="string"?j.then(Nt,Nt):(j.status="pending",j.then(function(g){j.status==="pending"&&(j.status="fulfilled",j.value=g)},function(g){j.status==="pending"&&(j.status="rejected",j.reason=g)})),j.status){case"fulfilled":return j.value;case"rejected":throw j.reason}}throw j}function H(j,g,q,D,X){var C=typeof j;(C==="undefined"||C==="boolean")&&(j=null);var it=!1;if(j===null)it=!0;else switch(C){case"bigint":case"string":case"number":it=!0;break;case"object":switch(j.$$typeof){case r:case z:it=!0;break;case G:return it=j._init,H(it(j._payload),g,q,D,X)}}if(it)return X=X(j),it=D===""?"."+Ne(j,0):D,St(X)?(q="",it!=null&&(q=it.replace(Ta,"$&/")+"/"),H(X,g,q,"",function(wl){return wl})):X!=null&&(Te(X)&&(X=_a(X,q+(X.key==null||j&&j.key===X.key?"":(""+X.key).replace(Ta,"$&/")+"/")+it)),g.push(X)),1;it=0;var Et=D===""?".":D+":";if(St(j))for(var Gt=0;Gt<j.length;Gt++)D=j[Gt],C=Et+Ne(D,Gt),it+=H(D,g,q,C,X);else if(Gt=K(j),typeof Gt=="function")for(j=Gt.call(j),Gt=0;!(D=j.next()).done;)D=D.value,C=Et+Ne(D,Gt++),it+=H(D,g,q,C,X);else if(C==="object"){if(typeof j.then=="function")return H(Pe(j),g,q,D,X);throw g=String(j),Error("Objects are not valid as a React child (found: "+(g==="[object Object]"?"object with keys {"+Object.keys(j).join(", ")+"}":g)+"). If you meant to render a collection of children, use an array instead.")}return it}function W(j,g,q){if(j==null)return j;var D=[],X=0;return H(j,D,"","",function(C){return g.call(q,C,X++)}),D}function B(j){if(j._status===-1){var g=j._result;g=g(),g.then(function(q){(j._status===0||j._status===-1)&&(j._status=1,j._result=q)},function(q){(j._status===0||j._status===-1)&&(j._status=2,j._result=q)}),j._status===-1&&(j._status=0,j._result=g)}if(j._status===1)return j._result.default;throw j._result}var ft=typeof reportError=="function"?reportError:function(j){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var g=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof j=="object"&&j!==null&&typeof j.message=="string"?String(j.message):String(j),error:j});if(!window.dispatchEvent(g))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",j);return}console.error(j)},bt={map:W,forEach:function(j,g,q){W(j,function(){g.apply(this,arguments)},q)},count:function(j){var g=0;return W(j,function(){g++}),g},toArray:function(j){return W(j,function(g){return g})||[]},only:function(j){if(!Te(j))throw Error("React.Children.only expected to receive a single React element child.");return j}};return U.Activity=v,U.Children=bt,U.Component=lt,U.Fragment=S,U.Profiler=A,U.PureComponent=ot,U.StrictMode=x,U.Suspense=h,U.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=F,U.__COMPILER_RUNTIME={__proto__:null,c:function(j){return F.H.useMemoCache(j)}},U.cache=function(j){return function(){return j.apply(null,arguments)}},U.cacheSignal=function(){return null},U.cloneElement=function(j,g,q){if(j==null)throw Error("The argument must be a React element, but you passed "+j+".");var D=Ot({},j.props),X=j.key;if(g!=null)for(C in g.key!==void 0&&(X=""+g.key),g)!Qt.call(g,C)||C==="key"||C==="__self"||C==="__source"||C==="ref"&&g.ref===void 0||(D[C]=g[C]);var C=arguments.length-2;if(C===1)D.children=q;else if(1<C){for(var it=Array(C),Et=0;Et<C;Et++)it[Et]=arguments[Et+2];D.children=it}return ve(j.type,X,D)},U.createContext=function(j){return j={$$typeof:J,_currentValue:j,_currentValue2:j,_threadCount:0,Provider:null,Consumer:null},j.Provider=j,j.Consumer={$$typeof:T,_context:j},j},U.createElement=function(j,g,q){var D,X={},C=null;if(g!=null)for(D in g.key!==void 0&&(C=""+g.key),g)Qt.call(g,D)&&D!=="key"&&D!=="__self"&&D!=="__source"&&(X[D]=g[D]);var it=arguments.length-2;if(it===1)X.children=q;else if(1<it){for(var Et=Array(it),Gt=0;Gt<it;Gt++)Et[Gt]=arguments[Gt+2];X.children=Et}if(j&&j.defaultProps)for(D in it=j.defaultProps,it)X[D]===void 0&&(X[D]=it[D]);return ve(j,C,X)},U.createRef=function(){return{current:null}},U.forwardRef=function(j){return{$$typeof:V,render:j}},U.isValidElement=Te,U.lazy=function(j){return{$$typeof:G,_payload:{_status:-1,_result:j},_init:B}},U.memo=function(j,g){return{$$typeof:p,type:j,compare:g===void 0?null:g}},U.startTransition=function(j){var g=F.T,q={};F.T=q;try{var D=j(),X=F.S;X!==null&&X(q,D),typeof D=="object"&&D!==null&&typeof D.then=="function"&&D.then(Nt,ft)}catch(C){ft(C)}finally{g!==null&&q.types!==null&&(g.types=q.types),F.T=g}},U.unstable_useCacheRefresh=function(){return F.H.useCacheRefresh()},U.use=function(j){return F.H.use(j)},U.useActionState=function(j,g,q){return F.H.useActionState(j,g,q)},U.useCallback=function(j,g){return F.H.useCallback(j,g)},U.useContext=function(j){return F.H.useContext(j)},U.useDebugValue=function(){},U.useDeferredValue=function(j,g){return F.H.useDeferredValue(j,g)},U.useEffect=function(j,g){return F.H.useEffect(j,g)},U.useEffectEvent=function(j){return F.H.useEffectEvent(j)},U.useId=function(){return F.H.useId()},U.useImperativeHandle=function(j,g,q){return F.H.useImperativeHandle(j,g,q)},U.useInsertionEffect=function(j,g){return F.H.useInsertionEffect(j,g)},U.useLayoutEffect=function(j,g){return F.H.useLayoutEffect(j,g)},U.useMemo=function(j,g){return F.H.useMemo(j,g)},U.useOptimistic=function(j,g){return F.H.useOptimistic(j,g)},U.useReducer=function(j,g,q){return F.H.useReducer(j,g,q)},U.useRef=function(j){return F.H.useRef(j)},U.useState=function(j){return F.H.useState(j)},U.useSyncExternalStore=function(j,g,q){return F.H.useSyncExternalStore(j,g,q)},U.useTransition=function(){return F.H.useTransition()},U.version="19.2.6",U}var qd;function Gs(){return qd||(qd=1,ks.exports=Pp()),ks.exports}var pt=Gs(),zs={exports:{}},qn={},As={exports:{}},Os={};var Vd;function gp(){return Vd||(Vd=1,(function(r){function z(H,W){var B=H.length;H.push(W);t:for(;0<B;){var ft=B-1>>>1,bt=H[ft];if(0<A(bt,W))H[ft]=W,H[B]=bt,B=ft;else break t}}function S(H){return H.length===0?null:H[0]}function x(H){if(H.length===0)return null;var W=H[0],B=H.pop();if(B!==W){H[0]=B;t:for(var ft=0,bt=H.length,j=bt>>>1;ft<j;){var g=2*(ft+1)-1,q=H[g],D=g+1,X=H[D];if(0>A(q,B))D<bt&&0>A(X,q)?(H[ft]=X,H[D]=B,ft=D):(H[ft]=q,H[g]=B,ft=g);else if(D<bt&&0>A(X,B))H[ft]=X,H[D]=B,ft=D;else break t}}return W}function A(H,W){var B=H.sortIndex-W.sortIndex;return B!==0?B:H.id-W.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var T=performance;r.unstable_now=function(){return T.now()}}else{var J=Date,V=J.now();r.unstable_now=function(){return J.now()-V}}var h=[],p=[],G=1,v=null,Z=3,K=!1,Q=!1,Ot=!1,I=!1,lt=typeof setTimeout=="function"?setTimeout:null,Ht=typeof clearTimeout=="function"?clearTimeout:null,ot=typeof setImmediate<"u"?setImmediate:null;function gt(H){for(var W=S(p);W!==null;){if(W.callback===null)x(p);else if(W.startTime<=H)x(p),W.sortIndex=W.expirationTime,z(h,W);else break;W=S(p)}}function St(H){if(Ot=!1,gt(H),!Q)if(S(h)!==null)Q=!0,Nt||(Nt=!0,Ft());else{var W=S(p);W!==null&&Pe(St,W.startTime-H)}}var Nt=!1,F=-1,Qt=5,ve=-1;function _a(){return I?!0:!(r.unstable_now()-ve<Qt)}function Te(){if(I=!1,Nt){var H=r.unstable_now();ve=H;var W=!0;try{t:{Q=!1,Ot&&(Ot=!1,Ht(F),F=-1),K=!0;var B=Z;try{e:{for(gt(H),v=S(h);v!==null&&!(v.expirationTime>H&&_a());){var ft=v.callback;if(typeof ft=="function"){v.callback=null,Z=v.priorityLevel;var bt=ft(v.expirationTime<=H);if(H=r.unstable_now(),typeof bt=="function"){v.callback=bt,gt(H),W=!0;break e}v===S(h)&&x(h),gt(H)}else x(h);v=S(h)}if(v!==null)W=!0;else{var j=S(p);j!==null&&Pe(St,j.startTime-H),W=!1}}break t}finally{v=null,Z=B,K=!1}W=void 0}}finally{W?Ft():Nt=!1}}}var Ft;if(typeof ot=="function")Ft=function(){ot(Te)};else if(typeof MessageChannel<"u"){var Ta=new MessageChannel,Ne=Ta.port2;Ta.port1.onmessage=Te,Ft=function(){Ne.postMessage(null)}}else Ft=function(){lt(Te,0)};function Pe(H,W){F=lt(function(){H(r.unstable_now())},W)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(H){H.callback=null},r.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Qt=0<H?Math.floor(1e3/H):5},r.unstable_getCurrentPriorityLevel=function(){return Z},r.unstable_next=function(H){switch(Z){case 1:case 2:case 3:var W=3;break;default:W=Z}var B=Z;Z=W;try{return H()}finally{Z=B}},r.unstable_requestPaint=function(){I=!0},r.unstable_runWithPriority=function(H,W){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var B=Z;Z=H;try{return W()}finally{Z=B}},r.unstable_scheduleCallback=function(H,W,B){var ft=r.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?ft+B:ft):B=ft,H){case 1:var bt=-1;break;case 2:bt=250;break;case 5:bt=1073741823;break;case 4:bt=1e4;break;default:bt=5e3}return bt=B+bt,H={id:G++,callback:W,priorityLevel:H,startTime:B,expirationTime:bt,sortIndex:-1},B>ft?(H.sortIndex=B,z(p,H),S(h)===null&&H===S(p)&&(Ot?(Ht(F),F=-1):Ot=!0,Pe(St,B-ft))):(H.sortIndex=bt,z(h,H),Q||K||(Q=!0,Nt||(Nt=!0,Ft()))),H},r.unstable_shouldYield=_a,r.unstable_wrapCallback=function(H){var W=Z;return function(){var B=Z;Z=W;try{return H.apply(this,arguments)}finally{Z=B}}}})(Os)),Os}var Zd;function Gp(){return Zd||(Zd=1,As.exports=gp()),As.exports}var Hs={exports:{}},It={};var Nd;function Jp(){if(Nd)return It;Nd=1;var r=Gs();function z(h){var p="https://react.dev/errors/"+h;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var G=2;G<arguments.length;G++)p+="&args[]="+encodeURIComponent(arguments[G])}return"Minified React error #"+h+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function S(){}var x={d:{f:S,r:function(){throw Error(z(522))},D:S,C:S,L:S,m:S,X:S,S,M:S},p:0,findDOMNode:null},A=Symbol.for("react.portal");function T(h,p,G){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:A,key:v==null?null:""+v,children:h,containerInfo:p,implementation:G}}var J=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function V(h,p){if(h==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return It.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,It.createPortal=function(h,p){var G=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(z(299));return T(h,p,null,G)},It.flushSync=function(h){var p=J.T,G=x.p;try{if(J.T=null,x.p=2,h)return h()}finally{J.T=p,x.p=G,x.d.f()}},It.preconnect=function(h,p){typeof h=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,x.d.C(h,p))},It.prefetchDNS=function(h){typeof h=="string"&&x.d.D(h)},It.preinit=function(h,p){if(typeof h=="string"&&p&&typeof p.as=="string"){var G=p.as,v=V(G,p.crossOrigin),Z=typeof p.integrity=="string"?p.integrity:void 0,K=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;G==="style"?x.d.S(h,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:v,integrity:Z,fetchPriority:K}):G==="script"&&x.d.X(h,{crossOrigin:v,integrity:Z,fetchPriority:K,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},It.preinitModule=function(h,p){if(typeof h=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var G=V(p.as,p.crossOrigin);x.d.M(h,{crossOrigin:G,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&x.d.M(h)},It.preload=function(h,p){if(typeof h=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var G=p.as,v=V(G,p.crossOrigin);x.d.L(h,G,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},It.preloadModule=function(h,p){if(typeof h=="string")if(p){var G=V(p.as,p.crossOrigin);x.d.m(h,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:G,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else x.d.m(h)},It.requestFormReset=function(h){x.d.r(h)},It.unstable_batchedUpdates=function(h,p){return h(p)},It.useFormState=function(h,p,G){return J.H.useFormState(h,p,G)},It.useFormStatus=function(){return J.H.useHostTransitionStatus()},It.version="19.2.6",It}var Dd;function hp(){if(Dd)return Hs.exports;Dd=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(z){console.error(z)}}return r(),Hs.exports=Jp(),Hs.exports}var wd;function vp(){if(wd)return qn;wd=1;var r=Gp(),z=Gs(),S=hp();function x(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function A(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function T(t){var e=t,a=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(a=e.return),t=e.return;while(t)}return e.tag===3?a:null}function J(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function V(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function h(t){if(T(t)!==t)throw Error(x(188))}function p(t){var e=t.alternate;if(!e){if(e=T(t),e===null)throw Error(x(188));return e!==t?null:t}for(var a=t,l=e;;){var n=a.return;if(n===null)break;var c=n.alternate;if(c===null){if(l=n.return,l!==null){a=l;continue}break}if(n.child===c.child){for(c=n.child;c;){if(c===a)return h(n),t;if(c===l)return h(n),e;c=c.sibling}throw Error(x(188))}if(a.return!==l.return)a=n,l=c;else{for(var u=!1,s=n.child;s;){if(s===a){u=!0,a=n,l=c;break}if(s===l){u=!0,l=n,a=c;break}s=s.sibling}if(!u){for(s=c.child;s;){if(s===a){u=!0,a=c,l=n;break}if(s===l){u=!0,l=c,a=n;break}s=s.sibling}if(!u)throw Error(x(189))}}if(a.alternate!==l)throw Error(x(190))}if(a.tag!==3)throw Error(x(188));return a.stateNode.current===a?t:e}function G(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=G(t),e!==null)return e;t=t.sibling}return null}var v=Object.assign,Z=Symbol.for("react.element"),K=Symbol.for("react.transitional.element"),Q=Symbol.for("react.portal"),Ot=Symbol.for("react.fragment"),I=Symbol.for("react.strict_mode"),lt=Symbol.for("react.profiler"),Ht=Symbol.for("react.consumer"),ot=Symbol.for("react.context"),gt=Symbol.for("react.forward_ref"),St=Symbol.for("react.suspense"),Nt=Symbol.for("react.suspense_list"),F=Symbol.for("react.memo"),Qt=Symbol.for("react.lazy"),ve=Symbol.for("react.activity"),_a=Symbol.for("react.memo_cache_sentinel"),Te=Symbol.iterator;function Ft(t){return t===null||typeof t!="object"?null:(t=Te&&t[Te]||t["@@iterator"],typeof t=="function"?t:null)}var Ta=Symbol.for("react.client.reference");function Ne(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Ta?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ot:return"Fragment";case lt:return"Profiler";case I:return"StrictMode";case St:return"Suspense";case Nt:return"SuspenseList";case ve:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case Q:return"Portal";case ot:return t.displayName||"Context";case Ht:return(t._context.displayName||"Context")+".Consumer";case gt:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case F:return e=t.displayName||null,e!==null?e:Ne(t.type)||"Memo";case Qt:e=t._payload,t=t._init;try{return Ne(t(e))}catch{}}return null}var Pe=Array.isArray,H=z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,W=S.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,B={pending:!1,data:null,method:null,action:null},ft=[],bt=-1;function j(t){return{current:t}}function g(t){0>bt||(t.current=ft[bt],ft[bt]=null,bt--)}function q(t,e){bt++,ft[bt]=t.current,t.current=e}var D=j(null),X=j(null),C=j(null),it=j(null);function Et(t,e){switch(q(C,e),q(X,t),q(D,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?td(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=td(e),t=ed(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}g(D),q(D,t)}function Gt(){g(D),g(X),g(C)}function wl(t){t.memoizedState!==null&&q(it,t);var e=D.current,a=ed(e,t.type);e!==a&&(q(X,t),q(D,a))}function Zn(t){X.current===t&&(g(D),g(X)),it.current===t&&(g(it),Jn._currentValue=B)}var eu,Js;function Wa(t){if(eu===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);eu=e&&e[1]||"",Js=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+eu+t+Js}var au=!1;function lu(t,e){if(!t||au)return"";au=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(e){var P=function(){throw Error()};if(Object.defineProperty(P.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(P,[])}catch(k){var o=k}Reflect.construct(t,[],P)}else{try{P.call()}catch(k){o=k}t.call(P.prototype)}}else{try{throw Error()}catch(k){o=k}(P=t())&&typeof P.catch=="function"&&P.catch(function(){})}}catch(k){if(k&&o&&typeof k.stack=="string")return[k.stack,o.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=l.DetermineComponentFrameRoot(),u=c[0],s=c[1];if(u&&s){var f=u.split(`
`),y=s.split(`
`);for(n=l=0;l<f.length&&!f[l].includes("DetermineComponentFrameRoot");)l++;for(;n<y.length&&!y[n].includes("DetermineComponentFrameRoot");)n++;if(l===f.length||n===y.length)for(l=f.length-1,n=y.length-1;1<=l&&0<=n&&f[l]!==y[n];)n--;for(;1<=l&&0<=n;l--,n--)if(f[l]!==y[n]){if(l!==1||n!==1)do if(l--,n--,0>n||f[l]!==y[n]){var O=`
`+f[l].replace(" at new "," at ");return t.displayName&&O.includes("<anonymous>")&&(O=O.replace("<anonymous>",t.displayName)),O}while(1<=l&&0<=n);break}}}finally{au=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Wa(a):""}function ej(t,e){switch(t.tag){case 26:case 27:case 5:return Wa(t.type);case 16:return Wa("Lazy");case 13:return t.child!==e&&e!==null?Wa("Suspense Fallback"):Wa("Suspense");case 19:return Wa("SuspenseList");case 0:case 15:return lu(t.type,!1);case 11:return lu(t.type.render,!1);case 1:return lu(t.type,!0);case 31:return Wa("Activity");default:return""}}function hs(t){try{var e="",a=null;do e+=ej(t,a),a=t,t=t.return;while(t);return e}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var nu=Object.prototype.hasOwnProperty,cu=r.unstable_scheduleCallback,uu=r.unstable_cancelCallback,aj=r.unstable_shouldYield,lj=r.unstable_requestPaint,ne=r.unstable_now,nj=r.unstable_getCurrentPriorityLevel,vs=r.unstable_ImmediatePriority,Ts=r.unstable_UserBlockingPriority,Nn=r.unstable_NormalPriority,cj=r.unstable_LowPriority,Ws=r.unstable_IdlePriority,uj=r.log,ij=r.unstable_setDisableYieldValue,Rl=null,ce=null;function ca(t){if(typeof uj=="function"&&ij(t),ce&&typeof ce.setStrictMode=="function")try{ce.setStrictMode(Rl,t)}catch{}}var ue=Math.clz32?Math.clz32:fj,sj=Math.log,rj=Math.LN2;function fj(t){return t>>>=0,t===0?32:31-(sj(t)/rj|0)|0}var Dn=256,wn=262144,Rn=4194304;function qa(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Yn(t,e,a){var l=t.pendingLanes;if(l===0)return 0;var n=0,c=t.suspendedLanes,u=t.pingedLanes;t=t.warmLanes;var s=l&134217727;return s!==0?(l=s&~c,l!==0?n=qa(l):(u&=s,u!==0?n=qa(u):a||(a=s&~t,a!==0&&(n=qa(a))))):(s=l&~c,s!==0?n=qa(s):u!==0?n=qa(u):a||(a=l&~t,a!==0&&(n=qa(a)))),n===0?0:e!==0&&e!==n&&(e&c)===0&&(c=n&-n,a=e&-e,c>=a||c===32&&(a&4194048)!==0)?e:n}function Yl(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function xj(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function qs(){var t=Rn;return Rn<<=1,(Rn&62914560)===0&&(Rn=4194304),t}function iu(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function Bl(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function dj(t,e,a,l,n,c){var u=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var s=t.entanglements,f=t.expirationTimes,y=t.hiddenUpdates;for(a=u&~a;0<a;){var O=31-ue(a),P=1<<O;s[O]=0,f[O]=-1;var o=y[O];if(o!==null)for(y[O]=null,O=0;O<o.length;O++){var k=o[O];k!==null&&(k.lane&=-536870913)}a&=~P}l!==0&&Vs(t,l,0),c!==0&&n===0&&t.tag!==0&&(t.suspendedLanes|=c&~(u&~e))}function Vs(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var l=31-ue(e);t.entangledLanes|=e,t.entanglements[l]=t.entanglements[l]|1073741824|a&261930}function Zs(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var l=31-ue(a),n=1<<l;n&e|t[l]&e&&(t[l]|=e),a&=~n}}function Ns(t,e){var a=e&-e;return a=(a&42)!==0?1:su(a),(a&(t.suspendedLanes|e))!==0?0:a}function su(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ru(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ds(){var t=W.p;return t!==0?t:(t=window.event,t===void 0?32:Hd(t.type))}function ws(t,e){var a=W.p;try{return W.p=t,e()}finally{W.p=a}}var ua=Math.random().toString(36).slice(2),Rt="__reactFiber$"+ua,Ct="__reactProps$"+ua,$a="__reactContainer$"+ua,fu="__reactEvents$"+ua,jj="__reactListeners$"+ua,pj="__reactHandles$"+ua,Rs="__reactResources$"+ua,Kl="__reactMarker$"+ua;function xu(t){delete t[Rt],delete t[Ct],delete t[fu],delete t[jj],delete t[pj]}function tl(t){var e=t[Rt];if(e)return e;for(var a=t.parentNode;a;){if(e=a[$a]||a[Rt]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=sd(t);t!==null;){if(a=t[Rt])return a;t=sd(t)}return e}t=a,a=t.parentNode}return null}function el(t){if(t=t[Rt]||t[$a]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Ul(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(x(33))}function al(t){var e=t[Rs];return e||(e=t[Rs]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Dt(t){t[Kl]=!0}var Ys=new Set,Bs={};function Va(t,e){ll(t,e),ll(t+"Capture",e)}function ll(t,e){for(Bs[t]=e,t=0;t<e.length;t++)Ys.add(e[t])}var mj=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ks={},Us={};function bj(t){return nu.call(Us,t)?!0:nu.call(Ks,t)?!1:mj.test(t)?Us[t]=!0:(Ks[t]=!0,!1)}function Bn(t,e,a){if(bj(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var l=e.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+a)}}function Kn(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+a)}}function De(t,e,a,l){if(l===null)t.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,""+l)}}function pe(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Is(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function yj(t,e,a){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var n=l.get,c=l.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return n.call(this)},set:function(u){a=""+u,c.call(this,u)}}),Object.defineProperty(t,e,{enumerable:l.enumerable}),{getValue:function(){return a},setValue:function(u){a=""+u},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function du(t){if(!t._valueTracker){var e=Is(t)?"checked":"value";t._valueTracker=yj(t,e,""+t[e])}}function Xs(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),l="";return t&&(l=Is(t)?t.checked?"true":"false":t.value),t=l,t!==a?(e.setValue(t),!0):!1}function Un(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var oj=/[\n"\\]/g;function me(t){return t.replace(oj,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function ju(t,e,a,l,n,c,u,s){t.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?t.type=u:t.removeAttribute("type"),e!=null?u==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+pe(e)):t.value!==""+pe(e)&&(t.value=""+pe(e)):u!=="submit"&&u!=="reset"||t.removeAttribute("value"),e!=null?pu(t,u,pe(e)):a!=null?pu(t,u,pe(a)):l!=null&&t.removeAttribute("value"),n==null&&c!=null&&(t.defaultChecked=!!c),n!=null&&(t.checked=n&&typeof n!="function"&&typeof n!="symbol"),s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?t.name=""+pe(s):t.removeAttribute("name")}function Es(t,e,a,l,n,c,u,s){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){du(t);return}a=a!=null?""+pe(a):"",e=e!=null?""+pe(e):a,s||e===t.value||(t.value=e),t.defaultValue=e}l=l??n,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=s?t.checked:!!l,t.defaultChecked=!!l,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.name=u),du(t)}function pu(t,e,a){e==="number"&&Un(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function nl(t,e,a,l){if(t=t.options,e){e={};for(var n=0;n<a.length;n++)e["$"+a[n]]=!0;for(a=0;a<t.length;a++)n=e.hasOwnProperty("$"+t[a].value),t[a].selected!==n&&(t[a].selected=n),n&&l&&(t[a].defaultSelected=!0)}else{for(a=""+pe(a),e=null,n=0;n<t.length;n++){if(t[n].value===a){t[n].selected=!0,l&&(t[n].defaultSelected=!0);return}e!==null||t[n].disabled||(e=t[n])}e!==null&&(e.selected=!0)}}function Ls(t,e,a){if(e!=null&&(e=""+pe(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+pe(a):""}function Qs(t,e,a,l){if(e==null){if(l!=null){if(a!=null)throw Error(x(92));if(Pe(l)){if(1<l.length)throw Error(x(93));l=l[0]}a=l}a==null&&(a=""),e=a}a=pe(e),t.defaultValue=a,l=t.textContent,l===a&&l!==""&&l!==null&&(t.value=l),du(t)}function cl(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var Sj=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Fs(t,e,a){var l=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":l?t.setProperty(e,a):typeof a!="number"||a===0||Sj.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function Cs(t,e,a){if(e!=null&&typeof e!="object")throw Error(x(62));if(t=t.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||e!=null&&e.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="");for(var n in e)l=e[n],e.hasOwnProperty(n)&&a[n]!==l&&Fs(t,n,l)}else for(var c in e)e.hasOwnProperty(c)&&Fs(t,c,e[c])}function mu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var kj=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),zj=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function In(t){return zj.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function we(){}var bu=null;function yu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ul=null,il=null;function _s(t){var e=el(t);if(e&&(t=e.stateNode)){var a=t[Ct]||null;t:switch(t=e.stateNode,e.type){case"input":if(ju(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+me(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var l=a[e];if(l!==t&&l.form===t.form){var n=l[Ct]||null;if(!n)throw Error(x(90));ju(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(e=0;e<a.length;e++)l=a[e],l.form===t.form&&Xs(l)}break t;case"textarea":Ls(t,a.value,a.defaultValue);break t;case"select":e=a.value,e!=null&&nl(t,!!a.multiple,e,!1)}}}var ou=!1;function $s(t,e,a){if(ou)return t(e,a);ou=!0;try{var l=t(e);return l}finally{if(ou=!1,(ul!==null||il!==null)&&(Tc(),ul&&(e=ul,t=il,il=ul=null,_s(e),t)))for(e=0;e<t.length;e++)_s(t[e])}}function Il(t,e){var a=t.stateNode;if(a===null)return null;var l=a[Ct]||null;if(l===null)return null;a=l[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(x(231,e,typeof a));return a}var Re=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Su=!1;if(Re)try{var Xl={};Object.defineProperty(Xl,"passive",{get:function(){Su=!0}}),window.addEventListener("test",Xl,Xl),window.removeEventListener("test",Xl,Xl)}catch{Su=!1}var ia=null,ku=null,Xn=null;function tr(){if(Xn)return Xn;var t,e=ku,a=e.length,l,n="value"in ia?ia.value:ia.textContent,c=n.length;for(t=0;t<a&&e[t]===n[t];t++);var u=a-t;for(l=1;l<=u&&e[a-l]===n[c-l];l++);return Xn=n.slice(t,1<l?1-l:void 0)}function En(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Ln(){return!0}function er(){return!1}function _t(t){function e(a,l,n,c,u){this._reactName=a,this._targetInst=n,this.type=l,this.nativeEvent=c,this.target=u,this.currentTarget=null;for(var s in t)t.hasOwnProperty(s)&&(a=t[s],this[s]=a?a(c):c[s]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Ln:er,this.isPropagationStopped=er,this}return v(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ln)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ln)},persist:function(){},isPersistent:Ln}),e}var Za={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Qn=_t(Za),El=v({},Za,{view:0,detail:0}),Aj=_t(El),zu,Au,Ll,Fn=v({},El,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ll&&(Ll&&t.type==="mousemove"?(zu=t.screenX-Ll.screenX,Au=t.screenY-Ll.screenY):Au=zu=0,Ll=t),zu)},movementY:function(t){return"movementY"in t?t.movementY:Au}}),ar=_t(Fn),Oj=v({},Fn,{dataTransfer:0}),Hj=_t(Oj),Mj=v({},El,{relatedTarget:0}),Ou=_t(Mj),Pj=v({},Za,{animationName:0,elapsedTime:0,pseudoElement:0}),gj=_t(Pj),Gj=v({},Za,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Jj=_t(Gj),hj=v({},Za,{data:0}),lr=_t(hj),vj={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Tj={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Wj={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qj(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Wj[t])?!!e[t]:!1}function Hu(){return qj}var Vj=v({},El,{key:function(t){if(t.key){var e=vj[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=En(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Tj[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hu,charCode:function(t){return t.type==="keypress"?En(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?En(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Zj=_t(Vj),Nj=v({},Fn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),nr=_t(Nj),Dj=v({},El,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hu}),wj=_t(Dj),Rj=v({},Za,{propertyName:0,elapsedTime:0,pseudoElement:0}),Yj=_t(Rj),Bj=v({},Fn,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Kj=_t(Bj),Uj=v({},Za,{newState:0,oldState:0}),Ij=_t(Uj),Xj=[9,13,27,32],Mu=Re&&"CompositionEvent"in window,Ql=null;Re&&"documentMode"in document&&(Ql=document.documentMode);var Ej=Re&&"TextEvent"in window&&!Ql,cr=Re&&(!Mu||Ql&&8<Ql&&11>=Ql),ur=" ",ir=!1;function sr(t,e){switch(t){case"keyup":return Xj.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function rr(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var sl=!1;function Lj(t,e){switch(t){case"compositionend":return rr(e);case"keypress":return e.which!==32?null:(ir=!0,ur);case"textInput":return t=e.data,t===ur&&ir?null:t;default:return null}}function Qj(t,e){if(sl)return t==="compositionend"||!Mu&&sr(t,e)?(t=tr(),Xn=ku=ia=null,sl=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return cr&&e.locale!=="ko"?null:e.data;default:return null}}var Fj={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fr(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Fj[t.type]:e==="textarea"}function xr(t,e,a,l){ul?il?il.push(l):il=[l]:ul=l,e=wc(e,"onChange"),0<e.length&&(a=new Qn("onChange","change",null,a,l),t.push({event:a,listeners:e}))}var Fl=null,Cl=null;function Cj(t){Lx(t,0)}function Cn(t){var e=Ul(t);if(Xs(e))return t}function dr(t,e){if(t==="change")return e}var jr=!1;if(Re){var Pu;if(Re){var gu="oninput"in document;if(!gu){var pr=document.createElement("div");pr.setAttribute("oninput","return;"),gu=typeof pr.oninput=="function"}Pu=gu}else Pu=!1;jr=Pu&&(!document.documentMode||9<document.documentMode)}function mr(){Fl&&(Fl.detachEvent("onpropertychange",br),Cl=Fl=null)}function br(t){if(t.propertyName==="value"&&Cn(Cl)){var e=[];xr(e,Cl,t,yu(t)),$s(Cj,e)}}function _j(t,e,a){t==="focusin"?(mr(),Fl=e,Cl=a,Fl.attachEvent("onpropertychange",br)):t==="focusout"&&mr()}function $j(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Cn(Cl)}function t2(t,e){if(t==="click")return Cn(e)}function e2(t,e){if(t==="input"||t==="change")return Cn(e)}function a2(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ie=typeof Object.is=="function"?Object.is:a2;function _l(t,e){if(ie(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),l=Object.keys(e);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var n=a[l];if(!nu.call(e,n)||!ie(t[n],e[n]))return!1}return!0}function yr(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function or(t,e){var a=yr(t);t=0;for(var l;a;){if(a.nodeType===3){if(l=t+a.textContent.length,t<=e&&l>=e)return{node:a,offset:e-t};t=l}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=yr(a)}}function Sr(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Sr(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function kr(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Un(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=Un(t.document)}return e}function Gu(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var l2=Re&&"documentMode"in document&&11>=document.documentMode,rl=null,Ju=null,$l=null,hu=!1;function zr(t,e,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;hu||rl==null||rl!==Un(l)||(l=rl,"selectionStart"in l&&Gu(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),$l&&_l($l,l)||($l=l,l=wc(Ju,"onSelect"),0<l.length&&(e=new Qn("onSelect","select",null,e,a),t.push({event:e,listeners:l}),e.target=rl)))}function Na(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var fl={animationend:Na("Animation","AnimationEnd"),animationiteration:Na("Animation","AnimationIteration"),animationstart:Na("Animation","AnimationStart"),transitionrun:Na("Transition","TransitionRun"),transitionstart:Na("Transition","TransitionStart"),transitioncancel:Na("Transition","TransitionCancel"),transitionend:Na("Transition","TransitionEnd")},vu={},Ar={};Re&&(Ar=document.createElement("div").style,"AnimationEvent"in window||(delete fl.animationend.animation,delete fl.animationiteration.animation,delete fl.animationstart.animation),"TransitionEvent"in window||delete fl.transitionend.transition);function Da(t){if(vu[t])return vu[t];if(!fl[t])return t;var e=fl[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in Ar)return vu[t]=e[a];return t}var Or=Da("animationend"),Hr=Da("animationiteration"),Mr=Da("animationstart"),n2=Da("transitionrun"),c2=Da("transitionstart"),u2=Da("transitioncancel"),Pr=Da("transitionend"),gr=new Map,Tu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Tu.push("scrollEnd");function ge(t,e){gr.set(t,e),Va(e,[t])}var _n=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},be=[],xl=0,Wu=0;function $n(){for(var t=xl,e=Wu=xl=0;e<t;){var a=be[e];be[e++]=null;var l=be[e];be[e++]=null;var n=be[e];be[e++]=null;var c=be[e];if(be[e++]=null,l!==null&&n!==null){var u=l.pending;u===null?n.next=n:(n.next=u.next,u.next=n),l.pending=n}c!==0&&Gr(a,n,c)}}function tc(t,e,a,l){be[xl++]=t,be[xl++]=e,be[xl++]=a,be[xl++]=l,Wu|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function qu(t,e,a,l){return tc(t,e,a,l),ec(t)}function wa(t,e){return tc(t,null,null,e),ec(t)}function Gr(t,e,a){t.lanes|=a;var l=t.alternate;l!==null&&(l.lanes|=a);for(var n=!1,c=t.return;c!==null;)c.childLanes|=a,l=c.alternate,l!==null&&(l.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(n=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,n&&e!==null&&(n=31-ue(a),t=c.hiddenUpdates,l=t[n],l===null?t[n]=[e]:l.push(e),e.lane=a|536870912),c):null}function ec(t){if(50<An)throw An=0,Ki=null,Error(x(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var dl={};function i2(t,e,a,l){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function se(t,e,a,l){return new i2(t,e,a,l)}function Vu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ye(t,e){var a=t.alternate;return a===null?(a=se(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Jr(t,e){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function ac(t,e,a,l,n,c){var u=0;if(l=t,typeof t=="function")Vu(t)&&(u=1);else if(typeof t=="string")u=dp(t,a,D.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case ve:return t=se(31,a,e,n),t.elementType=ve,t.lanes=c,t;case Ot:return Ra(a.children,n,c,e);case I:u=8,n|=24;break;case lt:return t=se(12,a,e,n|2),t.elementType=lt,t.lanes=c,t;case St:return t=se(13,a,e,n),t.elementType=St,t.lanes=c,t;case Nt:return t=se(19,a,e,n),t.elementType=Nt,t.lanes=c,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case ot:u=10;break t;case Ht:u=9;break t;case gt:u=11;break t;case F:u=14;break t;case Qt:u=16,l=null;break t}u=29,a=Error(x(130,t===null?"null":typeof t,"")),l=null}return e=se(u,a,e,n),e.elementType=t,e.type=l,e.lanes=c,e}function Ra(t,e,a,l){return t=se(7,t,l,e),t.lanes=a,t}function Zu(t,e,a){return t=se(6,t,null,e),t.lanes=a,t}function hr(t){var e=se(18,null,null,0);return e.stateNode=t,e}function Nu(t,e,a){return e=se(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var vr=new WeakMap;function ye(t,e){if(typeof t=="object"&&t!==null){var a=vr.get(t);return a!==void 0?a:(e={value:t,source:e,stack:hs(e)},vr.set(t,e),e)}return{value:t,source:e,stack:hs(e)}}var jl=[],pl=0,lc=null,tn=0,oe=[],Se=0,sa=null,We=1,qe="";function Be(t,e){jl[pl++]=tn,jl[pl++]=lc,lc=t,tn=e}function Tr(t,e,a){oe[Se++]=We,oe[Se++]=qe,oe[Se++]=sa,sa=t;var l=We;t=qe;var n=32-ue(l)-1;l&=~(1<<n),a+=1;var c=32-ue(e)+n;if(30<c){var u=n-n%5;c=(l&(1<<u)-1).toString(32),l>>=u,n-=u,We=1<<32-ue(e)+n|a<<n|l,qe=c+t}else We=1<<c|a<<n|l,qe=t}function Du(t){t.return!==null&&(Be(t,1),Tr(t,1,0))}function wu(t){for(;t===lc;)lc=jl[--pl],jl[pl]=null,tn=jl[--pl],jl[pl]=null;for(;t===sa;)sa=oe[--Se],oe[Se]=null,qe=oe[--Se],oe[Se]=null,We=oe[--Se],oe[Se]=null}function Wr(t,e){oe[Se++]=We,oe[Se++]=qe,oe[Se++]=sa,We=e.id,qe=e.overflow,sa=t}var Yt=null,kt=null,at=!1,ra=null,ke=!1,Ru=Error(x(519));function fa(t){var e=Error(x(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw en(ye(e,t)),Ru}function qr(t){var e=t.stateNode,a=t.type,l=t.memoizedProps;switch(e[Rt]=t,e[Ct]=l,a){case"dialog":$("cancel",e),$("close",e);break;case"iframe":case"object":case"embed":$("load",e);break;case"video":case"audio":for(a=0;a<Hn.length;a++)$(Hn[a],e);break;case"source":$("error",e);break;case"img":case"image":case"link":$("error",e),$("load",e);break;case"details":$("toggle",e);break;case"input":$("invalid",e),Es(e,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":$("invalid",e);break;case"textarea":$("invalid",e),Qs(e,l.value,l.defaultValue,l.children)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||l.suppressHydrationWarning===!0||_x(e.textContent,a)?(l.popover!=null&&($("beforetoggle",e),$("toggle",e)),l.onScroll!=null&&$("scroll",e),l.onScrollEnd!=null&&$("scrollend",e),l.onClick!=null&&(e.onclick=we),e=!0):e=!1,e||fa(t,!0)}function Vr(t){for(Yt=t.return;Yt;)switch(Yt.tag){case 5:case 31:case 13:ke=!1;return;case 27:case 3:ke=!0;return;default:Yt=Yt.return}}function ml(t){if(t!==Yt)return!1;if(!at)return Vr(t),at=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||ns(t.type,t.memoizedProps)),a=!a),a&&kt&&fa(t),Vr(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(x(317));kt=id(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(x(317));kt=id(t)}else e===27?(e=kt,Ha(t.type)?(t=rs,rs=null,kt=t):kt=e):kt=Yt?Ae(t.stateNode.nextSibling):null;return!0}function Ya(){kt=Yt=null,at=!1}function Yu(){var t=ra;return t!==null&&(ae===null?ae=t:ae.push.apply(ae,t),ra=null),t}function en(t){ra===null?ra=[t]:ra.push(t)}var Bu=j(null),Ba=null,Ke=null;function xa(t,e,a){q(Bu,e._currentValue),e._currentValue=a}function Ue(t){t._currentValue=Bu.current,g(Bu)}function Ku(t,e,a){for(;t!==null;){var l=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),t===a)break;t=t.return}}function Uu(t,e,a,l){var n=t.child;for(n!==null&&(n.return=t);n!==null;){var c=n.dependencies;if(c!==null){var u=n.child;c=c.firstContext;t:for(;c!==null;){var s=c;c=n;for(var f=0;f<e.length;f++)if(s.context===e[f]){c.lanes|=a,s=c.alternate,s!==null&&(s.lanes|=a),Ku(c.return,a,t),l||(u=null);break t}c=s.next}}else if(n.tag===18){if(u=n.return,u===null)throw Error(x(341));u.lanes|=a,c=u.alternate,c!==null&&(c.lanes|=a),Ku(u,a,t),u=null}else u=n.child;if(u!==null)u.return=n;else for(u=n;u!==null;){if(u===t){u=null;break}if(n=u.sibling,n!==null){n.return=u.return,u=n;break}u=u.return}n=u}}function bl(t,e,a,l){t=null;for(var n=e,c=!1;n!==null;){if(!c){if((n.flags&524288)!==0)c=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var u=n.alternate;if(u===null)throw Error(x(387));if(u=u.memoizedProps,u!==null){var s=n.type;ie(n.pendingProps.value,u.value)||(t!==null?t.push(s):t=[s])}}else if(n===it.current){if(u=n.alternate,u===null)throw Error(x(387));u.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(t!==null?t.push(Jn):t=[Jn])}n=n.return}t!==null&&Uu(e,t,a,l),e.flags|=262144}function nc(t){for(t=t.firstContext;t!==null;){if(!ie(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ka(t){Ba=t,Ke=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Bt(t){return Zr(Ba,t)}function cc(t,e){return Ba===null&&Ka(t),Zr(t,e)}function Zr(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},Ke===null){if(t===null)throw Error(x(308));Ke=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Ke=Ke.next=e;return a}var s2=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,l){t.push(l)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},r2=r.unstable_scheduleCallback,f2=r.unstable_NormalPriority,vt={$$typeof:ot,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Iu(){return{controller:new s2,data:new Map,refCount:0}}function an(t){t.refCount--,t.refCount===0&&r2(f2,function(){t.controller.abort()})}var ln=null,Xu=0,yl=0,ol=null;function x2(t,e){if(ln===null){var a=ln=[];Xu=0,yl=Qi(),ol={status:"pending",value:void 0,then:function(l){a.push(l)}}}return Xu++,e.then(Nr,Nr),e}function Nr(){if(--Xu===0&&ln!==null){ol!==null&&(ol.status="fulfilled");var t=ln;ln=null,yl=0,ol=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function d2(t,e){var a=[],l={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return t.then(function(){l.status="fulfilled",l.value=e;for(var n=0;n<a.length;n++)(0,a[n])(e)},function(n){for(l.status="rejected",l.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),l}var Dr=H.S;H.S=function(t,e){Ax=ne(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&x2(t,e),Dr!==null&&Dr(t,e)};var Ua=j(null);function Eu(){var t=Ua.current;return t!==null?t:yt.pooledCache}function uc(t,e){e===null?q(Ua,Ua.current):q(Ua,e.pool)}function wr(){var t=Eu();return t===null?null:{parent:vt._currentValue,pool:t}}var Sl=Error(x(460)),Lu=Error(x(474)),ic=Error(x(542)),sc={then:function(){}};function Rr(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Yr(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(we,we),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Kr(t),t;default:if(typeof e.status=="string")e.then(we,we);else{if(t=yt,t!==null&&100<t.shellSuspendCounter)throw Error(x(482));t=e,t.status="pending",t.then(function(l){if(e.status==="pending"){var n=e;n.status="fulfilled",n.value=l}},function(l){if(e.status==="pending"){var n=e;n.status="rejected",n.reason=l}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Kr(t),t}throw Xa=e,Sl}}function Ia(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Xa=a,Sl):a}}var Xa=null;function Br(){if(Xa===null)throw Error(x(459));var t=Xa;return Xa=null,t}function Kr(t){if(t===Sl||t===ic)throw Error(x(483))}var kl=null,nn=0;function rc(t){var e=nn;return nn+=1,kl===null&&(kl=[]),Yr(kl,t,e)}function cn(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function fc(t,e){throw e.$$typeof===Z?Error(x(525)):(t=Object.prototype.toString.call(e),Error(x(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Ur(t){function e(m,d){if(t){var b=m.deletions;b===null?(m.deletions=[d],m.flags|=16):b.push(d)}}function a(m,d){if(!t)return null;for(;d!==null;)e(m,d),d=d.sibling;return null}function l(m){for(var d=new Map;m!==null;)m.key!==null?d.set(m.key,m):d.set(m.index,m),m=m.sibling;return d}function n(m,d){return m=Ye(m,d),m.index=0,m.sibling=null,m}function c(m,d,b){return m.index=b,t?(b=m.alternate,b!==null?(b=b.index,b<d?(m.flags|=67108866,d):b):(m.flags|=67108866,d)):(m.flags|=1048576,d)}function u(m){return t&&m.alternate===null&&(m.flags|=67108866),m}function s(m,d,b,M){return d===null||d.tag!==6?(d=Zu(b,m.mode,M),d.return=m,d):(d=n(d,b),d.return=m,d)}function f(m,d,b,M){var R=b.type;return R===Ot?O(m,d,b.props.children,M,b.key):d!==null&&(d.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===Qt&&Ia(R)===d.type)?(d=n(d,b.props),cn(d,b),d.return=m,d):(d=ac(b.type,b.key,b.props,null,m.mode,M),cn(d,b),d.return=m,d)}function y(m,d,b,M){return d===null||d.tag!==4||d.stateNode.containerInfo!==b.containerInfo||d.stateNode.implementation!==b.implementation?(d=Nu(b,m.mode,M),d.return=m,d):(d=n(d,b.children||[]),d.return=m,d)}function O(m,d,b,M,R){return d===null||d.tag!==7?(d=Ra(b,m.mode,M,R),d.return=m,d):(d=n(d,b),d.return=m,d)}function P(m,d,b){if(typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint")return d=Zu(""+d,m.mode,b),d.return=m,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case K:return b=ac(d.type,d.key,d.props,null,m.mode,b),cn(b,d),b.return=m,b;case Q:return d=Nu(d,m.mode,b),d.return=m,d;case Qt:return d=Ia(d),P(m,d,b)}if(Pe(d)||Ft(d))return d=Ra(d,m.mode,b,null),d.return=m,d;if(typeof d.then=="function")return P(m,rc(d),b);if(d.$$typeof===ot)return P(m,cc(m,d),b);fc(m,d)}return null}function o(m,d,b,M){var R=d!==null?d.key:null;if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return R!==null?null:s(m,d,""+b,M);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case K:return b.key===R?f(m,d,b,M):null;case Q:return b.key===R?y(m,d,b,M):null;case Qt:return b=Ia(b),o(m,d,b,M)}if(Pe(b)||Ft(b))return R!==null?null:O(m,d,b,M,null);if(typeof b.then=="function")return o(m,d,rc(b),M);if(b.$$typeof===ot)return o(m,d,cc(m,b),M);fc(m,b)}return null}function k(m,d,b,M,R){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return m=m.get(b)||null,s(d,m,""+M,R);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case K:return m=m.get(M.key===null?b:M.key)||null,f(d,m,M,R);case Q:return m=m.get(M.key===null?b:M.key)||null,y(d,m,M,R);case Qt:return M=Ia(M),k(m,d,b,M,R)}if(Pe(M)||Ft(M))return m=m.get(b)||null,O(d,m,M,R,null);if(typeof M.then=="function")return k(m,d,b,rc(M),R);if(M.$$typeof===ot)return k(m,d,b,cc(d,M),R);fc(d,M)}return null}function N(m,d,b,M){for(var R=null,nt=null,w=d,L=d=0,et=null;w!==null&&L<b.length;L++){w.index>L?(et=w,w=null):et=w.sibling;var ct=o(m,w,b[L],M);if(ct===null){w===null&&(w=et);break}t&&w&&ct.alternate===null&&e(m,w),d=c(ct,d,L),nt===null?R=ct:nt.sibling=ct,nt=ct,w=et}if(L===b.length)return a(m,w),at&&Be(m,L),R;if(w===null){for(;L<b.length;L++)w=P(m,b[L],M),w!==null&&(d=c(w,d,L),nt===null?R=w:nt.sibling=w,nt=w);return at&&Be(m,L),R}for(w=l(w);L<b.length;L++)et=k(w,m,L,b[L],M),et!==null&&(t&&et.alternate!==null&&w.delete(et.key===null?L:et.key),d=c(et,d,L),nt===null?R=et:nt.sibling=et,nt=et);return t&&w.forEach(function(Ja){return e(m,Ja)}),at&&Be(m,L),R}function Y(m,d,b,M){if(b==null)throw Error(x(151));for(var R=null,nt=null,w=d,L=d=0,et=null,ct=b.next();w!==null&&!ct.done;L++,ct=b.next()){w.index>L?(et=w,w=null):et=w.sibling;var Ja=o(m,w,ct.value,M);if(Ja===null){w===null&&(w=et);break}t&&w&&Ja.alternate===null&&e(m,w),d=c(Ja,d,L),nt===null?R=Ja:nt.sibling=Ja,nt=Ja,w=et}if(ct.done)return a(m,w),at&&Be(m,L),R;if(w===null){for(;!ct.done;L++,ct=b.next())ct=P(m,ct.value,M),ct!==null&&(d=c(ct,d,L),nt===null?R=ct:nt.sibling=ct,nt=ct);return at&&Be(m,L),R}for(w=l(w);!ct.done;L++,ct=b.next())ct=k(w,m,L,ct.value,M),ct!==null&&(t&&ct.alternate!==null&&w.delete(ct.key===null?L:ct.key),d=c(ct,d,L),nt===null?R=ct:nt.sibling=ct,nt=ct);return t&&w.forEach(function(Op){return e(m,Op)}),at&&Be(m,L),R}function jt(m,d,b,M){if(typeof b=="object"&&b!==null&&b.type===Ot&&b.key===null&&(b=b.props.children),typeof b=="object"&&b!==null){switch(b.$$typeof){case K:t:{for(var R=b.key;d!==null;){if(d.key===R){if(R=b.type,R===Ot){if(d.tag===7){a(m,d.sibling),M=n(d,b.props.children),M.return=m,m=M;break t}}else if(d.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===Qt&&Ia(R)===d.type){a(m,d.sibling),M=n(d,b.props),cn(M,b),M.return=m,m=M;break t}a(m,d);break}else e(m,d);d=d.sibling}b.type===Ot?(M=Ra(b.props.children,m.mode,M,b.key),M.return=m,m=M):(M=ac(b.type,b.key,b.props,null,m.mode,M),cn(M,b),M.return=m,m=M)}return u(m);case Q:t:{for(R=b.key;d!==null;){if(d.key===R)if(d.tag===4&&d.stateNode.containerInfo===b.containerInfo&&d.stateNode.implementation===b.implementation){a(m,d.sibling),M=n(d,b.children||[]),M.return=m,m=M;break t}else{a(m,d);break}else e(m,d);d=d.sibling}M=Nu(b,m.mode,M),M.return=m,m=M}return u(m);case Qt:return b=Ia(b),jt(m,d,b,M)}if(Pe(b))return N(m,d,b,M);if(Ft(b)){if(R=Ft(b),typeof R!="function")throw Error(x(150));return b=R.call(b),Y(m,d,b,M)}if(typeof b.then=="function")return jt(m,d,rc(b),M);if(b.$$typeof===ot)return jt(m,d,cc(m,b),M);fc(m,b)}return typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint"?(b=""+b,d!==null&&d.tag===6?(a(m,d.sibling),M=n(d,b),M.return=m,m=M):(a(m,d),M=Zu(b,m.mode,M),M.return=m,m=M),u(m)):a(m,d)}return function(m,d,b,M){try{nn=0;var R=jt(m,d,b,M);return kl=null,R}catch(w){if(w===Sl||w===ic)throw w;var nt=se(29,w,null,m.mode);return nt.lanes=M,nt.return=m,nt}}}var Ea=Ur(!0),Ir=Ur(!1),da=!1;function Qu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Fu(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ja(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function pa(t,e,a){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(ut&2)!==0){var n=l.pending;return n===null?e.next=e:(e.next=n.next,n.next=e),l.pending=e,e=ec(t),Gr(t,null,a),e}return tc(t,l,e,a),ec(t)}function un(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var l=e.lanes;l&=t.pendingLanes,a|=l,e.lanes=a,Zs(t,a)}}function Cu(t,e){var a=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var n=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var u={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?n=c=u:c=c.next=u,a=a.next}while(a!==null);c===null?n=c=e:c=c.next=e}else n=c=e;a={baseState:l.baseState,firstBaseUpdate:n,lastBaseUpdate:c,shared:l.shared,callbacks:l.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var _u=!1;function sn(){if(_u){var t=ol;if(t!==null)throw t}}function rn(t,e,a,l){_u=!1;var n=t.updateQueue;da=!1;var c=n.firstBaseUpdate,u=n.lastBaseUpdate,s=n.shared.pending;if(s!==null){n.shared.pending=null;var f=s,y=f.next;f.next=null,u===null?c=y:u.next=y,u=f;var O=t.alternate;O!==null&&(O=O.updateQueue,s=O.lastBaseUpdate,s!==u&&(s===null?O.firstBaseUpdate=y:s.next=y,O.lastBaseUpdate=f))}if(c!==null){var P=n.baseState;u=0,O=y=f=null,s=c;do{var o=s.lane&-536870913,k=o!==s.lane;if(k?(tt&o)===o:(l&o)===o){o!==0&&o===yl&&(_u=!0),O!==null&&(O=O.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});t:{var N=t,Y=s;o=e;var jt=a;switch(Y.tag){case 1:if(N=Y.payload,typeof N=="function"){P=N.call(jt,P,o);break t}P=N;break t;case 3:N.flags=N.flags&-65537|128;case 0:if(N=Y.payload,o=typeof N=="function"?N.call(jt,P,o):N,o==null)break t;P=v({},P,o);break t;case 2:da=!0}}o=s.callback,o!==null&&(t.flags|=64,k&&(t.flags|=8192),k=n.callbacks,k===null?n.callbacks=[o]:k.push(o))}else k={lane:o,tag:s.tag,payload:s.payload,callback:s.callback,next:null},O===null?(y=O=k,f=P):O=O.next=k,u|=o;if(s=s.next,s===null){if(s=n.shared.pending,s===null)break;k=s,s=k.next,k.next=null,n.lastBaseUpdate=k,n.shared.pending=null}}while(!0);O===null&&(f=P),n.baseState=f,n.firstBaseUpdate=y,n.lastBaseUpdate=O,c===null&&(n.shared.lanes=0),Sa|=u,t.lanes=u,t.memoizedState=P}}function Xr(t,e){if(typeof t!="function")throw Error(x(191,t));t.call(e)}function Er(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Xr(a[t],e)}var zl=j(null),xc=j(0);function Lr(t,e){t=$e,q(xc,t),q(zl,e),$e=t|e.baseLanes}function $u(){q(xc,$e),q(zl,zl.current)}function ti(){$e=xc.current,g(zl),g(xc)}var re=j(null),ze=null;function ma(t){var e=t.alternate;q(Jt,Jt.current&1),q(re,t),ze===null&&(e===null||zl.current!==null||e.memoizedState!==null)&&(ze=t)}function ei(t){q(Jt,Jt.current),q(re,t),ze===null&&(ze=t)}function Qr(t){t.tag===22?(q(Jt,Jt.current),q(re,t),ze===null&&(ze=t)):ba()}function ba(){q(Jt,Jt.current),q(re,re.current)}function fe(t){g(re),ze===t&&(ze=null),g(Jt)}var Jt=j(0);function dc(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||is(a)||ss(a)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Ie=0,E=null,xt=null,Tt=null,jc=!1,Al=!1,La=!1,pc=0,fn=0,Ol=null,j2=0;function Mt(){throw Error(x(321))}function ai(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!ie(t[a],e[a]))return!1;return!0}function li(t,e,a,l,n,c){return Ie=c,E=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,H.H=t===null||t.memoizedState===null?Wf:oi,La=!1,c=a(l,n),La=!1,Al&&(c=Cr(e,a,l,n)),Fr(t),c}function Fr(t){H.H=jn;var e=xt!==null&&xt.next!==null;if(Ie=0,Tt=xt=E=null,jc=!1,fn=0,Ol=null,e)throw Error(x(300));t===null||Wt||(t=t.dependencies,t!==null&&nc(t)&&(Wt=!0))}function Cr(t,e,a,l){E=t;var n=0;do{if(Al&&(Ol=null),fn=0,Al=!1,25<=n)throw Error(x(301));if(n+=1,Tt=xt=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}H.H=qf,c=e(a,l)}while(Al);return c}function p2(){var t=H.H,e=t.useState()[0];return e=typeof e.then=="function"?xn(e):e,t=t.useState()[0],(xt!==null?xt.memoizedState:null)!==t&&(E.flags|=1024),e}function ni(){var t=pc!==0;return pc=0,t}function ci(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function ui(t){if(jc){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}jc=!1}Ie=0,Tt=xt=E=null,Al=!1,fn=pc=0,Ol=null}function Lt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Tt===null?E.memoizedState=Tt=t:Tt=Tt.next=t,Tt}function ht(){if(xt===null){var t=E.alternate;t=t!==null?t.memoizedState:null}else t=xt.next;var e=Tt===null?E.memoizedState:Tt.next;if(e!==null)Tt=e,xt=t;else{if(t===null)throw E.alternate===null?Error(x(467)):Error(x(310));xt=t,t={memoizedState:xt.memoizedState,baseState:xt.baseState,baseQueue:xt.baseQueue,queue:xt.queue,next:null},Tt===null?E.memoizedState=Tt=t:Tt=Tt.next=t}return Tt}function mc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function xn(t){var e=fn;return fn+=1,Ol===null&&(Ol=[]),t=Yr(Ol,t,e),e=E,(Tt===null?e.memoizedState:Tt.next)===null&&(e=e.alternate,H.H=e===null||e.memoizedState===null?Wf:oi),t}function bc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return xn(t);if(t.$$typeof===ot)return Bt(t)}throw Error(x(438,String(t)))}function ii(t){var e=null,a=E.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var l=E.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(e={data:l.data.map(function(n){return n.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=mc(),E.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),l=0;l<t;l++)a[l]=_a;return e.index++,a}function Xe(t,e){return typeof e=="function"?e(t):e}function yc(t){var e=ht();return si(e,xt,t)}function si(t,e,a){var l=t.queue;if(l===null)throw Error(x(311));l.lastRenderedReducer=a;var n=t.baseQueue,c=l.pending;if(c!==null){if(n!==null){var u=n.next;n.next=c.next,c.next=u}e.baseQueue=n=c,l.pending=null}if(c=t.baseState,n===null)t.memoizedState=c;else{e=n.next;var s=u=null,f=null,y=e,O=!1;do{var P=y.lane&-536870913;if(P!==y.lane?(tt&P)===P:(Ie&P)===P){var o=y.revertLane;if(o===0)f!==null&&(f=f.next={lane:0,revertLane:0,gesture:null,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null}),P===yl&&(O=!0);else if((Ie&o)===o){y=y.next,o===yl&&(O=!0);continue}else P={lane:0,revertLane:y.revertLane,gesture:null,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null},f===null?(s=f=P,u=c):f=f.next=P,E.lanes|=o,Sa|=o;P=y.action,La&&a(c,P),c=y.hasEagerState?y.eagerState:a(c,P)}else o={lane:P,revertLane:y.revertLane,gesture:y.gesture,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null},f===null?(s=f=o,u=c):f=f.next=o,E.lanes|=P,Sa|=P;y=y.next}while(y!==null&&y!==e);if(f===null?u=c:f.next=s,!ie(c,t.memoizedState)&&(Wt=!0,O&&(a=ol,a!==null)))throw a;t.memoizedState=c,t.baseState=u,t.baseQueue=f,l.lastRenderedState=c}return n===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function ri(t){var e=ht(),a=e.queue;if(a===null)throw Error(x(311));a.lastRenderedReducer=t;var l=a.dispatch,n=a.pending,c=e.memoizedState;if(n!==null){a.pending=null;var u=n=n.next;do c=t(c,u.action),u=u.next;while(u!==n);ie(c,e.memoizedState)||(Wt=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),a.lastRenderedState=c}return[c,l]}function _r(t,e,a){var l=E,n=ht(),c=at;if(c){if(a===void 0)throw Error(x(407));a=a()}else a=e();var u=!ie((xt||n).memoizedState,a);if(u&&(n.memoizedState=a,Wt=!0),n=n.queue,di(ef.bind(null,l,n,t),[t]),n.getSnapshot!==e||u||Tt!==null&&Tt.memoizedState.tag&1){if(l.flags|=2048,Hl(9,{destroy:void 0},tf.bind(null,l,n,a,e),null),yt===null)throw Error(x(349));c||(Ie&127)!==0||$r(l,e,a)}return a}function $r(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=E.updateQueue,e===null?(e=mc(),E.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function tf(t,e,a,l){e.value=a,e.getSnapshot=l,af(e)&&lf(t)}function ef(t,e,a){return a(function(){af(e)&&lf(t)})}function af(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!ie(t,a)}catch{return!0}}function lf(t){var e=wa(t,2);e!==null&&le(e,t,2)}function fi(t){var e=Lt();if(typeof t=="function"){var a=t;if(t=a(),La){ca(!0);try{a()}finally{ca(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xe,lastRenderedState:t},e}function nf(t,e,a,l){return t.baseState=a,si(t,xt,typeof l=="function"?l:Xe)}function m2(t,e,a,l,n){if(kc(t))throw Error(x(485));if(t=e.action,t!==null){var c={payload:n,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){c.listeners.push(u)}};H.T!==null?a(!0):c.isTransition=!1,l(c),a=e.pending,a===null?(c.next=e.pending=c,cf(e,c)):(c.next=a.next,e.pending=a.next=c)}}function cf(t,e){var a=e.action,l=e.payload,n=t.state;if(e.isTransition){var c=H.T,u={};H.T=u;try{var s=a(n,l),f=H.S;f!==null&&f(u,s),uf(t,e,s)}catch(y){xi(t,e,y)}finally{c!==null&&u.types!==null&&(c.types=u.types),H.T=c}}else try{c=a(n,l),uf(t,e,c)}catch(y){xi(t,e,y)}}function uf(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){sf(t,e,l)},function(l){return xi(t,e,l)}):sf(t,e,a)}function sf(t,e,a){e.status="fulfilled",e.value=a,rf(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,cf(t,a)))}function xi(t,e,a){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do e.status="rejected",e.reason=a,rf(e),e=e.next;while(e!==l)}t.action=null}function rf(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function ff(t,e){return e}function xf(t,e){if(at){var a=yt.formState;if(a!==null){t:{var l=E;if(at){if(kt){e:{for(var n=kt,c=ke;n.nodeType!==8;){if(!c){n=null;break e}if(n=Ae(n.nextSibling),n===null){n=null;break e}}c=n.data,n=c==="F!"||c==="F"?n:null}if(n){kt=Ae(n.nextSibling),l=n.data==="F!";break t}}fa(l)}l=!1}l&&(e=a[0])}}return a=Lt(),a.memoizedState=a.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ff,lastRenderedState:e},a.queue=l,a=hf.bind(null,E,l),l.dispatch=a,l=fi(!1),c=yi.bind(null,E,!1,l.queue),l=Lt(),n={state:e,dispatch:null,action:t,pending:null},l.queue=n,a=m2.bind(null,E,n,c,a),n.dispatch=a,l.memoizedState=t,[e,a,!1]}function df(t){var e=ht();return jf(e,xt,t)}function jf(t,e,a){if(e=si(t,e,ff)[0],t=yc(Xe)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var l=xn(e)}catch(u){throw u===Sl?ic:u}else l=e;e=ht();var n=e.queue,c=n.dispatch;return a!==e.memoizedState&&(E.flags|=2048,Hl(9,{destroy:void 0},b2.bind(null,n,a),null)),[l,c,t]}function b2(t,e){t.action=e}function pf(t){var e=ht(),a=xt;if(a!==null)return jf(e,a,t);ht(),e=e.memoizedState,a=ht();var l=a.queue.dispatch;return a.memoizedState=t,[e,l,!1]}function Hl(t,e,a,l){return t={tag:t,create:a,deps:l,inst:e,next:null},e=E.updateQueue,e===null&&(e=mc(),E.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(l=a.next,a.next=t,t.next=l,e.lastEffect=t),t}function mf(){return ht().memoizedState}function oc(t,e,a,l){var n=Lt();E.flags|=t,n.memoizedState=Hl(1|e,{destroy:void 0},a,l===void 0?null:l)}function Sc(t,e,a,l){var n=ht();l=l===void 0?null:l;var c=n.memoizedState.inst;xt!==null&&l!==null&&ai(l,xt.memoizedState.deps)?n.memoizedState=Hl(e,c,a,l):(E.flags|=t,n.memoizedState=Hl(1|e,c,a,l))}function bf(t,e){oc(8390656,8,t,e)}function di(t,e){Sc(2048,8,t,e)}function y2(t){E.flags|=4;var e=E.updateQueue;if(e===null)e=mc(),E.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function yf(t){var e=ht().memoizedState;return y2({ref:e,nextImpl:t}),function(){if((ut&2)!==0)throw Error(x(440));return e.impl.apply(void 0,arguments)}}function of(t,e){return Sc(4,2,t,e)}function Sf(t,e){return Sc(4,4,t,e)}function kf(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function zf(t,e,a){a=a!=null?a.concat([t]):null,Sc(4,4,kf.bind(null,e,t),a)}function ji(){}function Af(t,e){var a=ht();e=e===void 0?null:e;var l=a.memoizedState;return e!==null&&ai(e,l[1])?l[0]:(a.memoizedState=[t,e],t)}function Of(t,e){var a=ht();e=e===void 0?null:e;var l=a.memoizedState;if(e!==null&&ai(e,l[1]))return l[0];if(l=t(),La){ca(!0);try{t()}finally{ca(!1)}}return a.memoizedState=[l,e],l}function pi(t,e,a){return a===void 0||(Ie&1073741824)!==0&&(tt&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=Hx(),E.lanes|=t,Sa|=t,a)}function Hf(t,e,a,l){return ie(a,e)?a:zl.current!==null?(t=pi(t,a,l),ie(t,e)||(Wt=!0),t):(Ie&42)===0||(Ie&1073741824)!==0&&(tt&261930)===0?(Wt=!0,t.memoizedState=a):(t=Hx(),E.lanes|=t,Sa|=t,e)}function Mf(t,e,a,l,n){var c=W.p;W.p=c!==0&&8>c?c:8;var u=H.T,s={};H.T=s,yi(t,!1,e,a);try{var f=n(),y=H.S;if(y!==null&&y(s,f),f!==null&&typeof f=="object"&&typeof f.then=="function"){var O=d2(f,l);dn(t,e,O,je(t))}else dn(t,e,l,je(t))}catch(P){dn(t,e,{then:function(){},status:"rejected",reason:P},je())}finally{W.p=c,u!==null&&s.types!==null&&(u.types=s.types),H.T=u}}function o2(){}function mi(t,e,a,l){if(t.tag!==5)throw Error(x(476));var n=Pf(t).queue;Mf(t,n,e,B,a===null?o2:function(){return gf(t),a(l)})}function Pf(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:B,baseState:B,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xe,lastRenderedState:B},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xe,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function gf(t){var e=Pf(t);e.next===null&&(e=t.alternate.memoizedState),dn(t,e.next.queue,{},je())}function bi(){return Bt(Jn)}function Gf(){return ht().memoizedState}function Jf(){return ht().memoizedState}function S2(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=je();t=ja(a);var l=pa(e,t,a);l!==null&&(le(l,e,a),un(l,e,a)),e={cache:Iu()},t.payload=e;return}e=e.return}}function k2(t,e,a){var l=je();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},kc(t)?vf(e,a):(a=qu(t,e,a,l),a!==null&&(le(a,t,l),Tf(a,e,l)))}function hf(t,e,a){var l=je();dn(t,e,a,l)}function dn(t,e,a,l){var n={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(kc(t))vf(e,n);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var u=e.lastRenderedState,s=c(u,a);if(n.hasEagerState=!0,n.eagerState=s,ie(s,u))return tc(t,e,n,0),yt===null&&$n(),!1}catch{}if(a=qu(t,e,n,l),a!==null)return le(a,t,l),Tf(a,e,l),!0}return!1}function yi(t,e,a,l){if(l={lane:2,revertLane:Qi(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},kc(t)){if(e)throw Error(x(479))}else e=qu(t,a,l,2),e!==null&&le(e,t,2)}function kc(t){var e=t.alternate;return t===E||e!==null&&e===E}function vf(t,e){Al=jc=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function Tf(t,e,a){if((a&4194048)!==0){var l=e.lanes;l&=t.pendingLanes,a|=l,e.lanes=a,Zs(t,a)}}var jn={readContext:Bt,use:bc,useCallback:Mt,useContext:Mt,useEffect:Mt,useImperativeHandle:Mt,useLayoutEffect:Mt,useInsertionEffect:Mt,useMemo:Mt,useReducer:Mt,useRef:Mt,useState:Mt,useDebugValue:Mt,useDeferredValue:Mt,useTransition:Mt,useSyncExternalStore:Mt,useId:Mt,useHostTransitionStatus:Mt,useFormState:Mt,useActionState:Mt,useOptimistic:Mt,useMemoCache:Mt,useCacheRefresh:Mt};jn.useEffectEvent=Mt;var Wf={readContext:Bt,use:bc,useCallback:function(t,e){return Lt().memoizedState=[t,e===void 0?null:e],t},useContext:Bt,useEffect:bf,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,oc(4194308,4,kf.bind(null,e,t),a)},useLayoutEffect:function(t,e){return oc(4194308,4,t,e)},useInsertionEffect:function(t,e){oc(4,2,t,e)},useMemo:function(t,e){var a=Lt();e=e===void 0?null:e;var l=t();if(La){ca(!0);try{t()}finally{ca(!1)}}return a.memoizedState=[l,e],l},useReducer:function(t,e,a){var l=Lt();if(a!==void 0){var n=a(e);if(La){ca(!0);try{a(e)}finally{ca(!1)}}}else n=e;return l.memoizedState=l.baseState=n,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},l.queue=t,t=t.dispatch=k2.bind(null,E,t),[l.memoizedState,t]},useRef:function(t){var e=Lt();return t={current:t},e.memoizedState=t},useState:function(t){t=fi(t);var e=t.queue,a=hf.bind(null,E,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:ji,useDeferredValue:function(t,e){var a=Lt();return pi(a,t,e)},useTransition:function(){var t=fi(!1);return t=Mf.bind(null,E,t.queue,!0,!1),Lt().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var l=E,n=Lt();if(at){if(a===void 0)throw Error(x(407));a=a()}else{if(a=e(),yt===null)throw Error(x(349));(tt&127)!==0||$r(l,e,a)}n.memoizedState=a;var c={value:a,getSnapshot:e};return n.queue=c,bf(ef.bind(null,l,c,t),[t]),l.flags|=2048,Hl(9,{destroy:void 0},tf.bind(null,l,c,a,e),null),a},useId:function(){var t=Lt(),e=yt.identifierPrefix;if(at){var a=qe,l=We;a=(l&~(1<<32-ue(l)-1)).toString(32)+a,e="_"+e+"R_"+a,a=pc++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=j2++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:bi,useFormState:xf,useActionState:xf,useOptimistic:function(t){var e=Lt();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=yi.bind(null,E,!0,a),a.dispatch=e,[t,e]},useMemoCache:ii,useCacheRefresh:function(){return Lt().memoizedState=S2.bind(null,E)},useEffectEvent:function(t){var e=Lt(),a={impl:t};return e.memoizedState=a,function(){if((ut&2)!==0)throw Error(x(440));return a.impl.apply(void 0,arguments)}}},oi={readContext:Bt,use:bc,useCallback:Af,useContext:Bt,useEffect:di,useImperativeHandle:zf,useInsertionEffect:of,useLayoutEffect:Sf,useMemo:Of,useReducer:yc,useRef:mf,useState:function(){return yc(Xe)},useDebugValue:ji,useDeferredValue:function(t,e){var a=ht();return Hf(a,xt.memoizedState,t,e)},useTransition:function(){var t=yc(Xe)[0],e=ht().memoizedState;return[typeof t=="boolean"?t:xn(t),e]},useSyncExternalStore:_r,useId:Gf,useHostTransitionStatus:bi,useFormState:df,useActionState:df,useOptimistic:function(t,e){var a=ht();return nf(a,xt,t,e)},useMemoCache:ii,useCacheRefresh:Jf};oi.useEffectEvent=yf;var qf={readContext:Bt,use:bc,useCallback:Af,useContext:Bt,useEffect:di,useImperativeHandle:zf,useInsertionEffect:of,useLayoutEffect:Sf,useMemo:Of,useReducer:ri,useRef:mf,useState:function(){return ri(Xe)},useDebugValue:ji,useDeferredValue:function(t,e){var a=ht();return xt===null?pi(a,t,e):Hf(a,xt.memoizedState,t,e)},useTransition:function(){var t=ri(Xe)[0],e=ht().memoizedState;return[typeof t=="boolean"?t:xn(t),e]},useSyncExternalStore:_r,useId:Gf,useHostTransitionStatus:bi,useFormState:pf,useActionState:pf,useOptimistic:function(t,e){var a=ht();return xt!==null?nf(a,xt,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:ii,useCacheRefresh:Jf};qf.useEffectEvent=yf;function Si(t,e,a,l){e=t.memoizedState,a=a(l,e),a=a==null?e:v({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var ki={enqueueSetState:function(t,e,a){t=t._reactInternals;var l=je(),n=ja(l);n.payload=e,a!=null&&(n.callback=a),e=pa(t,n,l),e!==null&&(le(e,t,l),un(e,t,l))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var l=je(),n=ja(l);n.tag=1,n.payload=e,a!=null&&(n.callback=a),e=pa(t,n,l),e!==null&&(le(e,t,l),un(e,t,l))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=je(),l=ja(a);l.tag=2,e!=null&&(l.callback=e),e=pa(t,l,a),e!==null&&(le(e,t,a),un(e,t,a))}};function Vf(t,e,a,l,n,c,u){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,c,u):e.prototype&&e.prototype.isPureReactComponent?!_l(a,l)||!_l(n,c):!0}function Zf(t,e,a,l){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,l),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,l),e.state!==t&&ki.enqueueReplaceState(e,e.state,null)}function Qa(t,e){var a=e;if("ref"in e){a={};for(var l in e)l!=="ref"&&(a[l]=e[l])}if(t=t.defaultProps){a===e&&(a=v({},a));for(var n in t)a[n]===void 0&&(a[n]=t[n])}return a}function Nf(t){_n(t)}function Df(t){console.error(t)}function wf(t){_n(t)}function zc(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(l){setTimeout(function(){throw l})}}function Rf(t,e,a){try{var l=t.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function zi(t,e,a){return a=ja(a),a.tag=3,a.payload={element:null},a.callback=function(){zc(t,e)},a}function Yf(t){return t=ja(t),t.tag=3,t}function Bf(t,e,a,l){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var c=l.value;t.payload=function(){return n(c)},t.callback=function(){Rf(e,a,l)}}var u=a.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(t.callback=function(){Rf(e,a,l),typeof n!="function"&&(ka===null?ka=new Set([this]):ka.add(this));var s=l.stack;this.componentDidCatch(l.value,{componentStack:s!==null?s:""})})}function z2(t,e,a,l,n){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(e=a.alternate,e!==null&&bl(e,a,n,!0),a=re.current,a!==null){switch(a.tag){case 31:case 13:return ze===null?Wc():a.alternate===null&&Pt===0&&(Pt=3),a.flags&=-257,a.flags|=65536,a.lanes=n,l===sc?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([l]):e.add(l),Xi(t,l,n)),!1;case 22:return a.flags|=65536,l===sc?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([l]):a.add(l)),Xi(t,l,n)),!1}throw Error(x(435,a.tag))}return Xi(t,l,n),Wc(),!1}if(at)return e=re.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=n,l!==Ru&&(t=Error(x(422),{cause:l}),en(ye(t,a)))):(l!==Ru&&(e=Error(x(423),{cause:l}),en(ye(e,a))),t=t.current.alternate,t.flags|=65536,n&=-n,t.lanes|=n,l=ye(l,a),n=zi(t.stateNode,l,n),Cu(t,n),Pt!==4&&(Pt=2)),!1;var c=Error(x(520),{cause:l});if(c=ye(c,a),zn===null?zn=[c]:zn.push(c),Pt!==4&&(Pt=2),e===null)return!0;l=ye(l,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=n&-n,a.lanes|=t,t=zi(a.stateNode,l,t),Cu(a,t),!1;case 1:if(e=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ka===null||!ka.has(c))))return a.flags|=65536,n&=-n,a.lanes|=n,n=Yf(n),Bf(n,t,a,l),Cu(a,n),!1}a=a.return}while(a!==null);return!1}var Ai=Error(x(461)),Wt=!1;function Kt(t,e,a,l){e.child=t===null?Ir(e,null,a,l):Ea(e,t.child,a,l)}function Kf(t,e,a,l,n){a=a.render;var c=e.ref;if("ref"in l){var u={};for(var s in l)s!=="ref"&&(u[s]=l[s])}else u=l;return Ka(e),l=li(t,e,a,u,c,n),s=ni(),t!==null&&!Wt?(ci(t,e,n),Ee(t,e,n)):(at&&s&&Du(e),e.flags|=1,Kt(t,e,l,n),e.child)}function Uf(t,e,a,l,n){if(t===null){var c=a.type;return typeof c=="function"&&!Vu(c)&&c.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=c,If(t,e,c,l,n)):(t=ac(a.type,null,l,e,e.mode,n),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!hi(t,n)){var u=c.memoizedProps;if(a=a.compare,a=a!==null?a:_l,a(u,l)&&t.ref===e.ref)return Ee(t,e,n)}return e.flags|=1,t=Ye(c,l),t.ref=e.ref,t.return=e,e.child=t}function If(t,e,a,l,n){if(t!==null){var c=t.memoizedProps;if(_l(c,l)&&t.ref===e.ref)if(Wt=!1,e.pendingProps=l=c,hi(t,n))(t.flags&131072)!==0&&(Wt=!0);else return e.lanes=t.lanes,Ee(t,e,n)}return Oi(t,e,a,l,n)}function Xf(t,e,a,l){var n=l.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(l=e.child=t.child,n=0;l!==null;)n=n|l.lanes|l.childLanes,l=l.sibling;l=n&~c}else l=0,e.child=null;return Ef(t,e,c,a,l)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&uc(e,c!==null?c.cachePool:null),c!==null?Lr(e,c):$u(),Qr(e);else return l=e.lanes=536870912,Ef(t,e,c!==null?c.baseLanes|a:a,a,l)}else c!==null?(uc(e,c.cachePool),Lr(e,c),ba(),e.memoizedState=null):(t!==null&&uc(e,null),$u(),ba());return Kt(t,e,n,a),e.child}function pn(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Ef(t,e,a,l,n){var c=Eu();return c=c===null?null:{parent:vt._currentValue,pool:c},e.memoizedState={baseLanes:a,cachePool:c},t!==null&&uc(e,null),$u(),Qr(e),t!==null&&bl(t,e,l,!0),e.childLanes=n,null}function Ac(t,e){return e=Hc({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Lf(t,e,a){return Ea(e,t.child,null,a),t=Ac(e,e.pendingProps),t.flags|=2,fe(e),e.memoizedState=null,t}function A2(t,e,a){var l=e.pendingProps,n=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(at){if(l.mode==="hidden")return t=Ac(e,l),e.lanes=536870912,pn(null,t);if(ei(e),(t=kt)?(t=ud(t,ke),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:sa!==null?{id:We,overflow:qe}:null,retryLane:536870912,hydrationErrors:null},a=hr(t),a.return=e,e.child=a,Yt=e,kt=null)):t=null,t===null)throw fa(e);return e.lanes=536870912,null}return Ac(e,l)}var c=t.memoizedState;if(c!==null){var u=c.dehydrated;if(ei(e),n)if(e.flags&256)e.flags&=-257,e=Lf(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(x(558));else if(Wt||bl(t,e,a,!1),n=(a&t.childLanes)!==0,Wt||n){if(l=yt,l!==null&&(u=Ns(l,a),u!==0&&u!==c.retryLane))throw c.retryLane=u,wa(t,u),le(l,t,u),Ai;Wc(),e=Lf(t,e,a)}else t=c.treeContext,kt=Ae(u.nextSibling),Yt=e,at=!0,ra=null,ke=!1,t!==null&&Wr(e,t),e=Ac(e,l),e.flags|=4096;return e}return t=Ye(t.child,{mode:l.mode,children:l.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Oc(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(x(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function Oi(t,e,a,l,n){return Ka(e),a=li(t,e,a,l,void 0,n),l=ni(),t!==null&&!Wt?(ci(t,e,n),Ee(t,e,n)):(at&&l&&Du(e),e.flags|=1,Kt(t,e,a,n),e.child)}function Qf(t,e,a,l,n,c){return Ka(e),e.updateQueue=null,a=Cr(e,l,a,n),Fr(t),l=ni(),t!==null&&!Wt?(ci(t,e,c),Ee(t,e,c)):(at&&l&&Du(e),e.flags|=1,Kt(t,e,a,c),e.child)}function Ff(t,e,a,l,n){if(Ka(e),e.stateNode===null){var c=dl,u=a.contextType;typeof u=="object"&&u!==null&&(c=Bt(u)),c=new a(l,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=ki,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=l,c.state=e.memoizedState,c.refs={},Qu(e),u=a.contextType,c.context=typeof u=="object"&&u!==null?Bt(u):dl,c.state=e.memoizedState,u=a.getDerivedStateFromProps,typeof u=="function"&&(Si(e,a,u,l),c.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(u=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),u!==c.state&&ki.enqueueReplaceState(c,c.state,null),rn(e,l,c,n),sn(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),l=!0}else if(t===null){c=e.stateNode;var s=e.memoizedProps,f=Qa(a,s);c.props=f;var y=c.context,O=a.contextType;u=dl,typeof O=="object"&&O!==null&&(u=Bt(O));var P=a.getDerivedStateFromProps;O=typeof P=="function"||typeof c.getSnapshotBeforeUpdate=="function",s=e.pendingProps!==s,O||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(s||y!==u)&&Zf(e,c,l,u),da=!1;var o=e.memoizedState;c.state=o,rn(e,l,c,n),sn(),y=e.memoizedState,s||o!==y||da?(typeof P=="function"&&(Si(e,a,P,l),y=e.memoizedState),(f=da||Vf(e,a,f,l,o,y,u))?(O||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=y),c.props=l,c.state=y,c.context=u,l=f):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),l=!1)}else{c=e.stateNode,Fu(t,e),u=e.memoizedProps,O=Qa(a,u),c.props=O,P=e.pendingProps,o=c.context,y=a.contextType,f=dl,typeof y=="object"&&y!==null&&(f=Bt(y)),s=a.getDerivedStateFromProps,(y=typeof s=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(u!==P||o!==f)&&Zf(e,c,l,f),da=!1,o=e.memoizedState,c.state=o,rn(e,l,c,n),sn();var k=e.memoizedState;u!==P||o!==k||da||t!==null&&t.dependencies!==null&&nc(t.dependencies)?(typeof s=="function"&&(Si(e,a,s,l),k=e.memoizedState),(O=da||Vf(e,a,O,l,o,k,f)||t!==null&&t.dependencies!==null&&nc(t.dependencies))?(y||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(l,k,f),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(l,k,f)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||u===t.memoizedProps&&o===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&o===t.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=k),c.props=l,c.state=k,c.context=f,l=O):(typeof c.componentDidUpdate!="function"||u===t.memoizedProps&&o===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&o===t.memoizedState||(e.flags|=1024),l=!1)}return c=l,Oc(t,e),l=(e.flags&128)!==0,c||l?(c=e.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&l?(e.child=Ea(e,t.child,null,n),e.child=Ea(e,null,a,n)):Kt(t,e,a,n),e.memoizedState=c.state,t=e.child):t=Ee(t,e,n),t}function Cf(t,e,a,l){return Ya(),e.flags|=256,Kt(t,e,a,l),e.child}var Hi={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Mi(t){return{baseLanes:t,cachePool:wr()}}function Pi(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=de),t}function _f(t,e,a){var l=e.pendingProps,n=!1,c=(e.flags&128)!==0,u;if((u=c)||(u=t!==null&&t.memoizedState===null?!1:(Jt.current&2)!==0),u&&(n=!0,e.flags&=-129),u=(e.flags&32)!==0,e.flags&=-33,t===null){if(at){if(n?ma(e):ba(),(t=kt)?(t=ud(t,ke),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:sa!==null?{id:We,overflow:qe}:null,retryLane:536870912,hydrationErrors:null},a=hr(t),a.return=e,e.child=a,Yt=e,kt=null)):t=null,t===null)throw fa(e);return ss(t)?e.lanes=32:e.lanes=536870912,null}var s=l.children;return l=l.fallback,n?(ba(),n=e.mode,s=Hc({mode:"hidden",children:s},n),l=Ra(l,n,a,null),s.return=e,l.return=e,s.sibling=l,e.child=s,l=e.child,l.memoizedState=Mi(a),l.childLanes=Pi(t,u,a),e.memoizedState=Hi,pn(null,l)):(ma(e),gi(e,s))}var f=t.memoizedState;if(f!==null&&(s=f.dehydrated,s!==null)){if(c)e.flags&256?(ma(e),e.flags&=-257,e=Gi(t,e,a)):e.memoizedState!==null?(ba(),e.child=t.child,e.flags|=128,e=null):(ba(),s=l.fallback,n=e.mode,l=Hc({mode:"visible",children:l.children},n),s=Ra(s,n,a,null),s.flags|=2,l.return=e,s.return=e,l.sibling=s,e.child=l,Ea(e,t.child,null,a),l=e.child,l.memoizedState=Mi(a),l.childLanes=Pi(t,u,a),e.memoizedState=Hi,e=pn(null,l));else if(ma(e),ss(s)){if(u=s.nextSibling&&s.nextSibling.dataset,u)var y=u.dgst;u=y,l=Error(x(419)),l.stack="",l.digest=u,en({value:l,source:null,stack:null}),e=Gi(t,e,a)}else if(Wt||bl(t,e,a,!1),u=(a&t.childLanes)!==0,Wt||u){if(u=yt,u!==null&&(l=Ns(u,a),l!==0&&l!==f.retryLane))throw f.retryLane=l,wa(t,l),le(u,t,l),Ai;is(s)||Wc(),e=Gi(t,e,a)}else is(s)?(e.flags|=192,e.child=t.child,e=null):(t=f.treeContext,kt=Ae(s.nextSibling),Yt=e,at=!0,ra=null,ke=!1,t!==null&&Wr(e,t),e=gi(e,l.children),e.flags|=4096);return e}return n?(ba(),s=l.fallback,n=e.mode,f=t.child,y=f.sibling,l=Ye(f,{mode:"hidden",children:l.children}),l.subtreeFlags=f.subtreeFlags&65011712,y!==null?s=Ye(y,s):(s=Ra(s,n,a,null),s.flags|=2),s.return=e,l.return=e,l.sibling=s,e.child=l,pn(null,l),l=e.child,s=t.child.memoizedState,s===null?s=Mi(a):(n=s.cachePool,n!==null?(f=vt._currentValue,n=n.parent!==f?{parent:f,pool:f}:n):n=wr(),s={baseLanes:s.baseLanes|a,cachePool:n}),l.memoizedState=s,l.childLanes=Pi(t,u,a),e.memoizedState=Hi,pn(t.child,l)):(ma(e),a=t.child,t=a.sibling,a=Ye(a,{mode:"visible",children:l.children}),a.return=e,a.sibling=null,t!==null&&(u=e.deletions,u===null?(e.deletions=[t],e.flags|=16):u.push(t)),e.child=a,e.memoizedState=null,a)}function gi(t,e){return e=Hc({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Hc(t,e){return t=se(22,t,null,e),t.lanes=0,t}function Gi(t,e,a){return Ea(e,t.child,null,a),t=gi(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function $f(t,e,a){t.lanes|=e;var l=t.alternate;l!==null&&(l.lanes|=e),Ku(t.return,e,a)}function Ji(t,e,a,l,n,c){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:n,treeForkCount:c}:(u.isBackwards=e,u.rendering=null,u.renderingStartTime=0,u.last=l,u.tail=a,u.tailMode=n,u.treeForkCount=c)}function tx(t,e,a){var l=e.pendingProps,n=l.revealOrder,c=l.tail;l=l.children;var u=Jt.current,s=(u&2)!==0;if(s?(u=u&1|2,e.flags|=128):u&=1,q(Jt,u),Kt(t,e,l,a),l=at?tn:0,!s&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&$f(t,a,e);else if(t.tag===19)$f(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(n){case"forwards":for(a=e.child,n=null;a!==null;)t=a.alternate,t!==null&&dc(t)===null&&(n=a),a=a.sibling;a=n,a===null?(n=e.child,e.child=null):(n=a.sibling,a.sibling=null),Ji(e,!1,n,a,c,l);break;case"backwards":case"unstable_legacy-backwards":for(a=null,n=e.child,e.child=null;n!==null;){if(t=n.alternate,t!==null&&dc(t)===null){e.child=n;break}t=n.sibling,n.sibling=a,a=n,n=t}Ji(e,!0,a,null,c,l);break;case"together":Ji(e,!1,null,null,void 0,l);break;default:e.memoizedState=null}return e.child}function Ee(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),Sa|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(bl(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(x(153));if(e.child!==null){for(t=e.child,a=Ye(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=Ye(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function hi(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&nc(t)))}function O2(t,e,a){switch(e.tag){case 3:Et(e,e.stateNode.containerInfo),xa(e,vt,t.memoizedState.cache),Ya();break;case 27:case 5:wl(e);break;case 4:Et(e,e.stateNode.containerInfo);break;case 10:xa(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,ei(e),null;break;case 13:var l=e.memoizedState;if(l!==null)return l.dehydrated!==null?(ma(e),e.flags|=128,null):(a&e.child.childLanes)!==0?_f(t,e,a):(ma(e),t=Ee(t,e,a),t!==null?t.sibling:null);ma(e);break;case 19:var n=(t.flags&128)!==0;if(l=(a&e.childLanes)!==0,l||(bl(t,e,a,!1),l=(a&e.childLanes)!==0),n){if(l)return tx(t,e,a);e.flags|=128}if(n=e.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),q(Jt,Jt.current),l)break;return null;case 22:return e.lanes=0,Xf(t,e,a,e.pendingProps);case 24:xa(e,vt,t.memoizedState.cache)}return Ee(t,e,a)}function ex(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)Wt=!0;else{if(!hi(t,a)&&(e.flags&128)===0)return Wt=!1,O2(t,e,a);Wt=(t.flags&131072)!==0}else Wt=!1,at&&(e.flags&1048576)!==0&&Tr(e,tn,e.index);switch(e.lanes=0,e.tag){case 16:t:{var l=e.pendingProps;if(t=Ia(e.elementType),e.type=t,typeof t=="function")Vu(t)?(l=Qa(t,l),e.tag=1,e=Ff(null,e,t,l,a)):(e.tag=0,e=Oi(null,e,t,l,a));else{if(t!=null){var n=t.$$typeof;if(n===gt){e.tag=11,e=Kf(null,e,t,l,a);break t}else if(n===F){e.tag=14,e=Uf(null,e,t,l,a);break t}}throw e=Ne(t)||t,Error(x(306,e,""))}}return e;case 0:return Oi(t,e,e.type,e.pendingProps,a);case 1:return l=e.type,n=Qa(l,e.pendingProps),Ff(t,e,l,n,a);case 3:t:{if(Et(e,e.stateNode.containerInfo),t===null)throw Error(x(387));l=e.pendingProps;var c=e.memoizedState;n=c.element,Fu(t,e),rn(e,l,null,a);var u=e.memoizedState;if(l=u.cache,xa(e,vt,l),l!==c.cache&&Uu(e,[vt],a,!0),sn(),l=u.element,c.isDehydrated)if(c={element:l,isDehydrated:!1,cache:u.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=Cf(t,e,l,a);break t}else if(l!==n){n=ye(Error(x(424)),e),en(n),e=Cf(t,e,l,a);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,kt=Ae(t.firstChild),Yt=e,at=!0,ra=null,ke=!0,a=Ir(e,null,l,a),e.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ya(),l===n){e=Ee(t,e,a);break t}Kt(t,e,l,a)}e=e.child}return e;case 26:return Oc(t,e),t===null?(a=dd(e.type,null,e.pendingProps,null))?e.memoizedState=a:at||(a=e.type,t=e.pendingProps,l=Rc(C.current).createElement(a),l[Rt]=e,l[Ct]=t,Ut(l,a,t),Dt(l),e.stateNode=l):e.memoizedState=dd(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return wl(e),t===null&&at&&(l=e.stateNode=rd(e.type,e.pendingProps,C.current),Yt=e,ke=!0,n=kt,Ha(e.type)?(rs=n,kt=Ae(l.firstChild)):kt=n),Kt(t,e,e.pendingProps.children,a),Oc(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&at&&((n=l=kt)&&(l=$2(l,e.type,e.pendingProps,ke),l!==null?(e.stateNode=l,Yt=e,kt=Ae(l.firstChild),ke=!1,n=!0):n=!1),n||fa(e)),wl(e),n=e.type,c=e.pendingProps,u=t!==null?t.memoizedProps:null,l=c.children,ns(n,c)?l=null:u!==null&&ns(n,u)&&(e.flags|=32),e.memoizedState!==null&&(n=li(t,e,p2,null,null,a),Jn._currentValue=n),Oc(t,e),Kt(t,e,l,a),e.child;case 6:return t===null&&at&&((t=a=kt)&&(a=tp(a,e.pendingProps,ke),a!==null?(e.stateNode=a,Yt=e,kt=null,t=!0):t=!1),t||fa(e)),null;case 13:return _f(t,e,a);case 4:return Et(e,e.stateNode.containerInfo),l=e.pendingProps,t===null?e.child=Ea(e,null,l,a):Kt(t,e,l,a),e.child;case 11:return Kf(t,e,e.type,e.pendingProps,a);case 7:return Kt(t,e,e.pendingProps,a),e.child;case 8:return Kt(t,e,e.pendingProps.children,a),e.child;case 12:return Kt(t,e,e.pendingProps.children,a),e.child;case 10:return l=e.pendingProps,xa(e,e.type,l.value),Kt(t,e,l.children,a),e.child;case 9:return n=e.type._context,l=e.pendingProps.children,Ka(e),n=Bt(n),l=l(n),e.flags|=1,Kt(t,e,l,a),e.child;case 14:return Uf(t,e,e.type,e.pendingProps,a);case 15:return If(t,e,e.type,e.pendingProps,a);case 19:return tx(t,e,a);case 31:return A2(t,e,a);case 22:return Xf(t,e,a,e.pendingProps);case 24:return Ka(e),l=Bt(vt),t===null?(n=Eu(),n===null&&(n=yt,c=Iu(),n.pooledCache=c,c.refCount++,c!==null&&(n.pooledCacheLanes|=a),n=c),e.memoizedState={parent:l,cache:n},Qu(e),xa(e,vt,n)):((t.lanes&a)!==0&&(Fu(t,e),rn(e,null,null,a),sn()),n=t.memoizedState,c=e.memoizedState,n.parent!==l?(n={parent:l,cache:l},e.memoizedState=n,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=n),xa(e,vt,l)):(l=c.cache,xa(e,vt,l),l!==n.cache&&Uu(e,[vt],a,!0))),Kt(t,e,e.pendingProps.children,a),e.child;case 29:throw e.pendingProps}throw Error(x(156,e.tag))}function Le(t){t.flags|=4}function vi(t,e,a,l,n){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(n&335544128)===n)if(t.stateNode.complete)t.flags|=8192;else if(Gx())t.flags|=8192;else throw Xa=sc,Lu}else t.flags&=-16777217}function ax(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!yd(e))if(Gx())t.flags|=8192;else throw Xa=sc,Lu}function Mc(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?qs():536870912,t.lanes|=e,Gl|=e)}function mn(t,e){if(!at)switch(t.tailMode){case"hidden":e=t.tail;for(var a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null}}function zt(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,l=0;if(e)for(var n=t.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags&65011712,l|=n.flags&65011712,n.return=t,n=n.sibling;else for(n=t.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags,l|=n.flags,n.return=t,n=n.sibling;return t.subtreeFlags|=l,t.childLanes=a,e}function H2(t,e,a){var l=e.pendingProps;switch(wu(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return zt(e),null;case 1:return zt(e),null;case 3:return a=e.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),Ue(vt),Gt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ml(e)?Le(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Yu())),zt(e),null;case 26:var n=e.type,c=e.memoizedState;return t===null?(Le(e),c!==null?(zt(e),ax(e,c)):(zt(e),vi(e,n,null,l,a))):c?c!==t.memoizedState?(Le(e),zt(e),ax(e,c)):(zt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==l&&Le(e),zt(e),vi(e,n,t,l,a)),null;case 27:if(Zn(e),a=C.current,n=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&Le(e);else{if(!l){if(e.stateNode===null)throw Error(x(166));return zt(e),null}t=D.current,ml(e)?qr(e):(t=rd(n,l,a),e.stateNode=t,Le(e))}return zt(e),null;case 5:if(Zn(e),n=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&Le(e);else{if(!l){if(e.stateNode===null)throw Error(x(166));return zt(e),null}if(c=D.current,ml(e))qr(e);else{var u=Rc(C.current);switch(c){case 1:c=u.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:c=u.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":c=u.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":c=u.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":c=u.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof l.is=="string"?u.createElement("select",{is:l.is}):u.createElement("select"),l.multiple?c.multiple=!0:l.size&&(c.size=l.size);break;default:c=typeof l.is=="string"?u.createElement(n,{is:l.is}):u.createElement(n)}}c[Rt]=e,c[Ct]=l;t:for(u=e.child;u!==null;){if(u.tag===5||u.tag===6)c.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break t;for(;u.sibling===null;){if(u.return===null||u.return===e)break t;u=u.return}u.sibling.return=u.return,u=u.sibling}e.stateNode=c;t:switch(Ut(c,n,l),n){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&Le(e)}}return zt(e),vi(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==l&&Le(e);else{if(typeof l!="string"&&e.stateNode===null)throw Error(x(166));if(t=C.current,ml(e)){if(t=e.stateNode,a=e.memoizedProps,l=null,n=Yt,n!==null)switch(n.tag){case 27:case 5:l=n.memoizedProps}t[Rt]=e,t=!!(t.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||_x(t.nodeValue,a)),t||fa(e,!0)}else t=Rc(t).createTextNode(l),t[Rt]=e,e.stateNode=t}return zt(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(l=ml(e),a!==null){if(t===null){if(!l)throw Error(x(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(x(557));t[Rt]=e}else Ya(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;zt(e),t=!1}else a=Yu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(fe(e),e):(fe(e),null);if((e.flags&128)!==0)throw Error(x(558))}return zt(e),null;case 13:if(l=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(n=ml(e),l!==null&&l.dehydrated!==null){if(t===null){if(!n)throw Error(x(318));if(n=e.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(x(317));n[Rt]=e}else Ya(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;zt(e),n=!1}else n=Yu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),n=!0;if(!n)return e.flags&256?(fe(e),e):(fe(e),null)}return fe(e),(e.flags&128)!==0?(e.lanes=a,e):(a=l!==null,t=t!==null&&t.memoizedState!==null,a&&(l=e.child,n=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(n=l.alternate.memoizedState.cachePool.pool),c=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(c=l.memoizedState.cachePool.pool),c!==n&&(l.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),Mc(e,e.updateQueue),zt(e),null);case 4:return Gt(),t===null&&$i(e.stateNode.containerInfo),zt(e),null;case 10:return Ue(e.type),zt(e),null;case 19:if(g(Jt),l=e.memoizedState,l===null)return zt(e),null;if(n=(e.flags&128)!==0,c=l.rendering,c===null)if(n)mn(l,!1);else{if(Pt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=dc(t),c!==null){for(e.flags|=128,mn(l,!1),t=c.updateQueue,e.updateQueue=t,Mc(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)Jr(a,t),a=a.sibling;return q(Jt,Jt.current&1|2),at&&Be(e,l.treeForkCount),e.child}t=t.sibling}l.tail!==null&&ne()>hc&&(e.flags|=128,n=!0,mn(l,!1),e.lanes=4194304)}else{if(!n)if(t=dc(c),t!==null){if(e.flags|=128,n=!0,t=t.updateQueue,e.updateQueue=t,Mc(e,t),mn(l,!0),l.tail===null&&l.tailMode==="hidden"&&!c.alternate&&!at)return zt(e),null}else 2*ne()-l.renderingStartTime>hc&&a!==536870912&&(e.flags|=128,n=!0,mn(l,!1),e.lanes=4194304);l.isBackwards?(c.sibling=e.child,e.child=c):(t=l.last,t!==null?t.sibling=c:e.child=c,l.last=c)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=ne(),t.sibling=null,a=Jt.current,q(Jt,n?a&1|2:a&1),at&&Be(e,l.treeForkCount),t):(zt(e),null);case 22:case 23:return fe(e),ti(),l=e.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(e.flags|=8192):l&&(e.flags|=8192),l?(a&536870912)!==0&&(e.flags&128)===0&&(zt(e),e.subtreeFlags&6&&(e.flags|=8192)):zt(e),a=e.updateQueue,a!==null&&Mc(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),l=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),l!==a&&(e.flags|=2048),t!==null&&g(Ua),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Ue(vt),zt(e),null;case 25:return null;case 30:return null}throw Error(x(156,e.tag))}function M2(t,e){switch(wu(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ue(vt),Gt(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Zn(e),null;case 31:if(e.memoizedState!==null){if(fe(e),e.alternate===null)throw Error(x(340));Ya()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(fe(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(x(340));Ya()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return g(Jt),null;case 4:return Gt(),null;case 10:return Ue(e.type),null;case 22:case 23:return fe(e),ti(),t!==null&&g(Ua),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Ue(vt),null;case 25:return null;default:return null}}function lx(t,e){switch(wu(e),e.tag){case 3:Ue(vt),Gt();break;case 26:case 27:case 5:Zn(e);break;case 4:Gt();break;case 31:e.memoizedState!==null&&fe(e);break;case 13:fe(e);break;case 19:g(Jt);break;case 10:Ue(e.type);break;case 22:case 23:fe(e),ti(),t!==null&&g(Ua);break;case 24:Ue(vt)}}function bn(t,e){try{var a=e.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var n=l.next;a=n;do{if((a.tag&t)===t){l=void 0;var c=a.create,u=a.inst;l=c(),u.destroy=l}a=a.next}while(a!==n)}}catch(s){rt(e,e.return,s)}}function ya(t,e,a){try{var l=e.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var c=n.next;l=c;do{if((l.tag&t)===t){var u=l.inst,s=u.destroy;if(s!==void 0){u.destroy=void 0,n=e;var f=a,y=s;try{y()}catch(O){rt(n,f,O)}}}l=l.next}while(l!==c)}}catch(O){rt(e,e.return,O)}}function nx(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{Er(e,a)}catch(l){rt(t,t.return,l)}}}function cx(t,e,a){a.props=Qa(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(l){rt(t,e,l)}}function yn(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:l=t.stateNode;break;default:l=t.stateNode}typeof a=="function"?t.refCleanup=a(l):a.current=l}}catch(n){rt(t,e,n)}}function Ve(t,e){var a=t.ref,l=t.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(n){rt(t,e,n)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){rt(t,e,n)}else a.current=null}function ux(t){var e=t.type,a=t.memoizedProps,l=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break t;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(n){rt(t,t.return,n)}}function Ti(t,e,a){try{var l=t.stateNode;E2(l,t.type,a,e),l[Ct]=e}catch(n){rt(t,t.return,n)}}function ix(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ha(t.type)||t.tag===4}function Wi(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||ix(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ha(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function qi(t,e,a){var l=t.tag;if(l===5||l===6)t=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(t),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=we));else if(l!==4&&(l===27&&Ha(t.type)&&(a=t.stateNode,e=null),t=t.child,t!==null))for(qi(t,e,a),t=t.sibling;t!==null;)qi(t,e,a),t=t.sibling}function Pc(t,e,a){var l=t.tag;if(l===5||l===6)t=t.stateNode,e?a.insertBefore(t,e):a.appendChild(t);else if(l!==4&&(l===27&&Ha(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Pc(t,e,a),t=t.sibling;t!==null;)Pc(t,e,a),t=t.sibling}function sx(t){var e=t.stateNode,a=t.memoizedProps;try{for(var l=t.type,n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Ut(e,l,a),e[Rt]=t,e[Ct]=a}catch(c){rt(t,t.return,c)}}var Qe=!1,qt=!1,Vi=!1,rx=typeof WeakSet=="function"?WeakSet:Set,wt=null;function P2(t,e){if(t=t.containerInfo,as=Ec,t=kr(t),Gu(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var n=l.anchorOffset,c=l.focusNode;l=l.focusOffset;try{a.nodeType,c.nodeType}catch{a=null;break t}var u=0,s=-1,f=-1,y=0,O=0,P=t,o=null;e:for(;;){for(var k;P!==a||n!==0&&P.nodeType!==3||(s=u+n),P!==c||l!==0&&P.nodeType!==3||(f=u+l),P.nodeType===3&&(u+=P.nodeValue.length),(k=P.firstChild)!==null;)o=P,P=k;for(;;){if(P===t)break e;if(o===a&&++y===n&&(s=u),o===c&&++O===l&&(f=u),(k=P.nextSibling)!==null)break;P=o,o=P.parentNode}P=k}a=s===-1||f===-1?null:{start:s,end:f}}else a=null}a=a||{start:0,end:0}}else a=null;for(ls={focusedElem:t,selectionRange:a},Ec=!1,wt=e;wt!==null;)if(e=wt,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,wt=t;else for(;wt!==null;){switch(e=wt,c=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)n=t[a],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&c!==null){t=void 0,a=e,n=c.memoizedProps,c=c.memoizedState,l=a.stateNode;try{var N=Qa(a.type,n);t=l.getSnapshotBeforeUpdate(N,c),l.__reactInternalSnapshotBeforeUpdate=t}catch(Y){rt(a,a.return,Y)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,a=t.nodeType,a===9)us(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":us(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(x(163))}if(t=e.sibling,t!==null){t.return=e.return,wt=t;break}wt=e.return}}function fx(t,e,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:Ce(t,a),l&4&&bn(5,a);break;case 1:if(Ce(t,a),l&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(u){rt(a,a.return,u)}else{var n=Qa(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(n,e,t.__reactInternalSnapshotBeforeUpdate)}catch(u){rt(a,a.return,u)}}l&64&&nx(a),l&512&&yn(a,a.return);break;case 3:if(Ce(t,a),l&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{Er(t,e)}catch(u){rt(a,a.return,u)}}break;case 27:e===null&&l&4&&sx(a);case 26:case 5:Ce(t,a),e===null&&l&4&&ux(a),l&512&&yn(a,a.return);break;case 12:Ce(t,a);break;case 31:Ce(t,a),l&4&&jx(t,a);break;case 13:Ce(t,a),l&4&&px(t,a),l&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=V2.bind(null,a),ep(t,a))));break;case 22:if(l=a.memoizedState!==null||Qe,!l){e=e!==null&&e.memoizedState!==null||qt,n=Qe;var c=qt;Qe=l,(qt=e)&&!c?_e(t,a,(a.subtreeFlags&8772)!==0):Ce(t,a),Qe=n,qt=c}break;case 30:break;default:Ce(t,a)}}function xx(t){var e=t.alternate;e!==null&&(t.alternate=null,xx(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&xu(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var At=null,$t=!1;function Fe(t,e,a){for(a=a.child;a!==null;)dx(t,e,a),a=a.sibling}function dx(t,e,a){if(ce&&typeof ce.onCommitFiberUnmount=="function")try{ce.onCommitFiberUnmount(Rl,a)}catch{}switch(a.tag){case 26:qt||Ve(a,e),Fe(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:qt||Ve(a,e);var l=At,n=$t;Ha(a.type)&&(At=a.stateNode,$t=!1),Fe(t,e,a),Pn(a.stateNode),At=l,$t=n;break;case 5:qt||Ve(a,e);case 6:if(l=At,n=$t,At=null,Fe(t,e,a),At=l,$t=n,At!==null)if($t)try{(At.nodeType===9?At.body:At.nodeName==="HTML"?At.ownerDocument.body:At).removeChild(a.stateNode)}catch(c){rt(a,e,c)}else try{At.removeChild(a.stateNode)}catch(c){rt(a,e,c)}break;case 18:At!==null&&($t?(t=At,nd(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Zl(t)):nd(At,a.stateNode));break;case 4:l=At,n=$t,At=a.stateNode.containerInfo,$t=!0,Fe(t,e,a),At=l,$t=n;break;case 0:case 11:case 14:case 15:ya(2,a,e),qt||ya(4,a,e),Fe(t,e,a);break;case 1:qt||(Ve(a,e),l=a.stateNode,typeof l.componentWillUnmount=="function"&&cx(a,e,l)),Fe(t,e,a);break;case 21:Fe(t,e,a);break;case 22:qt=(l=qt)||a.memoizedState!==null,Fe(t,e,a),qt=l;break;default:Fe(t,e,a)}}function jx(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Zl(t)}catch(a){rt(e,e.return,a)}}}function px(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Zl(t)}catch(a){rt(e,e.return,a)}}function g2(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new rx),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new rx),e;default:throw Error(x(435,t.tag))}}function gc(t,e){var a=g2(t);e.forEach(function(l){if(!a.has(l)){a.add(l);var n=Z2.bind(null,t,l);l.then(n,n)}})}function te(t,e){var a=e.deletions;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l],c=t,u=e,s=u;t:for(;s!==null;){switch(s.tag){case 27:if(Ha(s.type)){At=s.stateNode,$t=!1;break t}break;case 5:At=s.stateNode,$t=!1;break t;case 3:case 4:At=s.stateNode.containerInfo,$t=!0;break t}s=s.return}if(At===null)throw Error(x(160));dx(c,u,n),At=null,$t=!1,c=n.alternate,c!==null&&(c.return=null),n.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)mx(e,t),e=e.sibling}var Ge=null;function mx(t,e){var a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:te(e,t),ee(t),l&4&&(ya(3,t,t.return),bn(3,t),ya(5,t,t.return));break;case 1:te(e,t),ee(t),l&512&&(qt||a===null||Ve(a,a.return)),l&64&&Qe&&(t=t.updateQueue,t!==null&&(l=t.callbacks,l!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?l:a.concat(l))));break;case 26:var n=Ge;if(te(e,t),ee(t),l&512&&(qt||a===null||Ve(a,a.return)),l&4){var c=a!==null?a.memoizedState:null;if(l=t.memoizedState,a===null)if(l===null)if(t.stateNode===null){t:{l=t.type,a=t.memoizedProps,n=n.ownerDocument||n;e:switch(l){case"title":c=n.getElementsByTagName("title")[0],(!c||c[Kl]||c[Rt]||c.namespaceURI==="http://www.w3.org/2000/svg"||c.hasAttribute("itemprop"))&&(c=n.createElement(l),n.head.insertBefore(c,n.querySelector("head > title"))),Ut(c,l,a),c[Rt]=t,Dt(c),l=c;break t;case"link":var u=md("link","href",n).get(l+(a.href||""));if(u){for(var s=0;s<u.length;s++)if(c=u[s],c.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&c.getAttribute("rel")===(a.rel==null?null:a.rel)&&c.getAttribute("title")===(a.title==null?null:a.title)&&c.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(s,1);break e}}c=n.createElement(l),Ut(c,l,a),n.head.appendChild(c);break;case"meta":if(u=md("meta","content",n).get(l+(a.content||""))){for(s=0;s<u.length;s++)if(c=u[s],c.getAttribute("content")===(a.content==null?null:""+a.content)&&c.getAttribute("name")===(a.name==null?null:a.name)&&c.getAttribute("property")===(a.property==null?null:a.property)&&c.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&c.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(s,1);break e}}c=n.createElement(l),Ut(c,l,a),n.head.appendChild(c);break;default:throw Error(x(468,l))}c[Rt]=t,Dt(c),l=c}t.stateNode=l}else bd(n,t.type,t.stateNode);else t.stateNode=pd(n,l,t.memoizedProps);else c!==l?(c===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):c.count--,l===null?bd(n,t.type,t.stateNode):pd(n,l,t.memoizedProps)):l===null&&t.stateNode!==null&&Ti(t,t.memoizedProps,a.memoizedProps)}break;case 27:te(e,t),ee(t),l&512&&(qt||a===null||Ve(a,a.return)),a!==null&&l&4&&Ti(t,t.memoizedProps,a.memoizedProps);break;case 5:if(te(e,t),ee(t),l&512&&(qt||a===null||Ve(a,a.return)),t.flags&32){n=t.stateNode;try{cl(n,"")}catch(N){rt(t,t.return,N)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,Ti(t,n,a!==null?a.memoizedProps:n)),l&1024&&(Vi=!0);break;case 6:if(te(e,t),ee(t),l&4){if(t.stateNode===null)throw Error(x(162));l=t.memoizedProps,a=t.stateNode;try{a.nodeValue=l}catch(N){rt(t,t.return,N)}}break;case 3:if(Kc=null,n=Ge,Ge=Yc(e.containerInfo),te(e,t),Ge=n,ee(t),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Zl(e.containerInfo)}catch(N){rt(t,t.return,N)}Vi&&(Vi=!1,bx(t));break;case 4:l=Ge,Ge=Yc(t.stateNode.containerInfo),te(e,t),ee(t),Ge=l;break;case 12:te(e,t),ee(t);break;case 31:te(e,t),ee(t),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,gc(t,l)));break;case 13:te(e,t),ee(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Jc=ne()),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,gc(t,l)));break;case 22:n=t.memoizedState!==null;var f=a!==null&&a.memoizedState!==null,y=Qe,O=qt;if(Qe=y||n,qt=O||f,te(e,t),qt=O,Qe=y,ee(t),l&8192)t:for(e=t.stateNode,e._visibility=n?e._visibility&-2:e._visibility|1,n&&(a===null||f||Qe||qt||Fa(t)),a=null,e=t;;){if(e.tag===5||e.tag===26){if(a===null){f=a=e;try{if(c=f.stateNode,n)u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none";else{s=f.stateNode;var P=f.memoizedProps.style,o=P!=null&&P.hasOwnProperty("display")?P.display:null;s.style.display=o==null||typeof o=="boolean"?"":(""+o).trim()}}catch(N){rt(f,f.return,N)}}}else if(e.tag===6){if(a===null){f=e;try{f.stateNode.nodeValue=n?"":f.memoizedProps}catch(N){rt(f,f.return,N)}}}else if(e.tag===18){if(a===null){f=e;try{var k=f.stateNode;n?cd(k,!0):cd(f.stateNode,!1)}catch(N){rt(f,f.return,N)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;a===e&&(a=null),e=e.return}a===e&&(a=null),e.sibling.return=e.return,e=e.sibling}l&4&&(l=t.updateQueue,l!==null&&(a=l.retryQueue,a!==null&&(l.retryQueue=null,gc(t,a))));break;case 19:te(e,t),ee(t),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,gc(t,l)));break;case 30:break;case 21:break;default:te(e,t),ee(t)}}function ee(t){var e=t.flags;if(e&2){try{for(var a,l=t.return;l!==null;){if(ix(l)){a=l;break}l=l.return}if(a==null)throw Error(x(160));switch(a.tag){case 27:var n=a.stateNode,c=Wi(t);Pc(t,c,n);break;case 5:var u=a.stateNode;a.flags&32&&(cl(u,""),a.flags&=-33);var s=Wi(t);Pc(t,s,u);break;case 3:case 4:var f=a.stateNode.containerInfo,y=Wi(t);qi(t,y,f);break;default:throw Error(x(161))}}catch(O){rt(t,t.return,O)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function bx(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;bx(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Ce(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)fx(t,e.alternate,e),e=e.sibling}function Fa(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:ya(4,e,e.return),Fa(e);break;case 1:Ve(e,e.return);var a=e.stateNode;typeof a.componentWillUnmount=="function"&&cx(e,e.return,a),Fa(e);break;case 27:Pn(e.stateNode);case 26:case 5:Ve(e,e.return),Fa(e);break;case 22:e.memoizedState===null&&Fa(e);break;case 30:Fa(e);break;default:Fa(e)}t=t.sibling}}function _e(t,e,a){for(a=a&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var l=e.alternate,n=t,c=e,u=c.flags;switch(c.tag){case 0:case 11:case 15:_e(n,c,a),bn(4,c);break;case 1:if(_e(n,c,a),l=c,n=l.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(y){rt(l,l.return,y)}if(l=c,n=l.updateQueue,n!==null){var s=l.stateNode;try{var f=n.shared.hiddenCallbacks;if(f!==null)for(n.shared.hiddenCallbacks=null,n=0;n<f.length;n++)Xr(f[n],s)}catch(y){rt(l,l.return,y)}}a&&u&64&&nx(c),yn(c,c.return);break;case 27:sx(c);case 26:case 5:_e(n,c,a),a&&l===null&&u&4&&ux(c),yn(c,c.return);break;case 12:_e(n,c,a);break;case 31:_e(n,c,a),a&&u&4&&jx(n,c);break;case 13:_e(n,c,a),a&&u&4&&px(n,c);break;case 22:c.memoizedState===null&&_e(n,c,a),yn(c,c.return);break;case 30:break;default:_e(n,c,a)}e=e.sibling}}function Zi(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&an(a))}function Ni(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&an(t))}function Je(t,e,a,l){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)yx(t,e,a,l),e=e.sibling}function yx(t,e,a,l){var n=e.flags;switch(e.tag){case 0:case 11:case 15:Je(t,e,a,l),n&2048&&bn(9,e);break;case 1:Je(t,e,a,l);break;case 3:Je(t,e,a,l),n&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&an(t)));break;case 12:if(n&2048){Je(t,e,a,l),t=e.stateNode;try{var c=e.memoizedProps,u=c.id,s=c.onPostCommit;typeof s=="function"&&s(u,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(f){rt(e,e.return,f)}}else Je(t,e,a,l);break;case 31:Je(t,e,a,l);break;case 13:Je(t,e,a,l);break;case 23:break;case 22:c=e.stateNode,u=e.alternate,e.memoizedState!==null?c._visibility&2?Je(t,e,a,l):on(t,e):c._visibility&2?Je(t,e,a,l):(c._visibility|=2,Ml(t,e,a,l,(e.subtreeFlags&10256)!==0||!1)),n&2048&&Zi(u,e);break;case 24:Je(t,e,a,l),n&2048&&Ni(e.alternate,e);break;default:Je(t,e,a,l)}}function Ml(t,e,a,l,n){for(n=n&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,u=e,s=a,f=l,y=u.flags;switch(u.tag){case 0:case 11:case 15:Ml(c,u,s,f,n),bn(8,u);break;case 23:break;case 22:var O=u.stateNode;u.memoizedState!==null?O._visibility&2?Ml(c,u,s,f,n):on(c,u):(O._visibility|=2,Ml(c,u,s,f,n)),n&&y&2048&&Zi(u.alternate,u);break;case 24:Ml(c,u,s,f,n),n&&y&2048&&Ni(u.alternate,u);break;default:Ml(c,u,s,f,n)}e=e.sibling}}function on(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,l=e,n=l.flags;switch(l.tag){case 22:on(a,l),n&2048&&Zi(l.alternate,l);break;case 24:on(a,l),n&2048&&Ni(l.alternate,l);break;default:on(a,l)}e=e.sibling}}var Sn=8192;function Pl(t,e,a){if(t.subtreeFlags&Sn)for(t=t.child;t!==null;)ox(t,e,a),t=t.sibling}function ox(t,e,a){switch(t.tag){case 26:Pl(t,e,a),t.flags&Sn&&t.memoizedState!==null&&jp(a,Ge,t.memoizedState,t.memoizedProps);break;case 5:Pl(t,e,a);break;case 3:case 4:var l=Ge;Ge=Yc(t.stateNode.containerInfo),Pl(t,e,a),Ge=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=Sn,Sn=16777216,Pl(t,e,a),Sn=l):Pl(t,e,a));break;default:Pl(t,e,a)}}function Sx(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function kn(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var l=e[a];wt=l,zx(l,t)}Sx(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)kx(t),t=t.sibling}function kx(t){switch(t.tag){case 0:case 11:case 15:kn(t),t.flags&2048&&ya(9,t,t.return);break;case 3:kn(t);break;case 12:kn(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Gc(t)):kn(t);break;default:kn(t)}}function Gc(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var l=e[a];wt=l,zx(l,t)}Sx(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:ya(8,e,e.return),Gc(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,Gc(e));break;default:Gc(e)}t=t.sibling}}function zx(t,e){for(;wt!==null;){var a=wt;switch(a.tag){case 0:case 11:case 15:ya(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:an(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,wt=l;else t:for(a=t;wt!==null;){l=wt;var n=l.sibling,c=l.return;if(xx(l),l===a){wt=null;break t}if(n!==null){n.return=c,wt=n;break t}wt=c}}}var G2={getCacheForType:function(t){var e=Bt(vt),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return Bt(vt).controller.signal}},J2=typeof WeakMap=="function"?WeakMap:Map,ut=0,yt=null,_=null,tt=0,st=0,xe=null,oa=!1,gl=!1,Di=!1,$e=0,Pt=0,Sa=0,Ca=0,wi=0,de=0,Gl=0,zn=null,ae=null,Ri=!1,Jc=0,Ax=0,hc=1/0,vc=null,ka=null,Zt=0,za=null,Jl=null,ta=0,Yi=0,Bi=null,Ox=null,An=0,Ki=null;function je(){return(ut&2)!==0&&tt!==0?tt&-tt:H.T!==null?Qi():Ds()}function Hx(){if(de===0)if((tt&536870912)===0||at){var t=wn;wn<<=1,(wn&3932160)===0&&(wn=262144),de=t}else de=536870912;return t=re.current,t!==null&&(t.flags|=32),de}function le(t,e,a){(t===yt&&(st===2||st===9)||t.cancelPendingCommit!==null)&&(hl(t,0),Aa(t,tt,de,!1)),Bl(t,a),((ut&2)===0||t!==yt)&&(t===yt&&((ut&2)===0&&(Ca|=a),Pt===4&&Aa(t,tt,de,!1)),Ze(t))}function Mx(t,e,a){if((ut&6)!==0)throw Error(x(327));var l=!a&&(e&127)===0&&(e&t.expiredLanes)===0||Yl(t,e),n=l?T2(t,e):Ii(t,e,!0),c=l;do{if(n===0){gl&&!l&&Aa(t,e,0,!1);break}else{if(a=t.current.alternate,c&&!h2(a)){n=Ii(t,e,!1),c=!1;continue}if(n===2){if(c=e,t.errorRecoveryDisabledLanes&c)var u=0;else u=t.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){e=u;t:{var s=t;n=zn;var f=s.current.memoizedState.isDehydrated;if(f&&(hl(s,u).flags|=256),u=Ii(s,u,!1),u!==2){if(Di&&!f){s.errorRecoveryDisabledLanes|=c,Ca|=c,n=4;break t}c=ae,ae=n,c!==null&&(ae===null?ae=c:ae.push.apply(ae,c))}n=u}if(c=!1,n!==2)continue}}if(n===1){hl(t,0),Aa(t,e,0,!0);break}t:{switch(l=t,c=n,c){case 0:case 1:throw Error(x(345));case 4:if((e&4194048)!==e)break;case 6:Aa(l,e,de,!oa);break t;case 2:ae=null;break;case 3:case 5:break;default:throw Error(x(329))}if((e&62914560)===e&&(n=Jc+300-ne(),10<n)){if(Aa(l,e,de,!oa),Yn(l,0,!0)!==0)break t;ta=e,l.timeoutHandle=ad(Px.bind(null,l,a,ae,vc,Ri,e,de,Ca,Gl,oa,c,"Throttled",-0,0),n);break t}Px(l,a,ae,vc,Ri,e,de,Ca,Gl,oa,c,null,-0,0)}}break}while(!0);Ze(t)}function Px(t,e,a,l,n,c,u,s,f,y,O,P,o,k){if(t.timeoutHandle=-1,P=e.subtreeFlags,P&8192||(P&16785408)===16785408){P={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:we},ox(e,c,P);var N=(c&62914560)===c?Jc-ne():(c&4194048)===c?Ax-ne():0;if(N=pp(P,N),N!==null){ta=c,t.cancelPendingCommit=N(qx.bind(null,t,e,c,a,l,n,u,s,f,O,P,null,o,k)),Aa(t,c,u,!y);return}}qx(t,e,c,a,l,n,u,s,f)}function h2(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var n=a[l],c=n.getSnapshot;n=n.value;try{if(!ie(c(),n))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Aa(t,e,a,l){e&=~wi,e&=~Ca,t.suspendedLanes|=e,t.pingedLanes&=~e,l&&(t.warmLanes|=e),l=t.expirationTimes;for(var n=e;0<n;){var c=31-ue(n),u=1<<c;l[c]=-1,n&=~u}a!==0&&Vs(t,a,e)}function Tc(){return(ut&6)===0?(On(0),!1):!0}function Ui(){if(_!==null){if(st===0)var t=_.return;else t=_,Ke=Ba=null,ui(t),kl=null,nn=0,t=_;for(;t!==null;)lx(t.alternate,t),t=t.return;_=null}}function hl(t,e){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,F2(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ta=0,Ui(),yt=t,_=a=Ye(t.current,null),tt=e,st=0,xe=null,oa=!1,gl=Yl(t,e),Di=!1,Gl=de=wi=Ca=Sa=Pt=0,ae=zn=null,Ri=!1,(e&8)!==0&&(e|=e&32);var l=t.entangledLanes;if(l!==0)for(t=t.entanglements,l&=e;0<l;){var n=31-ue(l),c=1<<n;e|=t[n],l&=~c}return $e=e,$n(),a}function gx(t,e){E=null,H.H=jn,e===Sl||e===ic?(e=Br(),st=3):e===Lu?(e=Br(),st=4):st=e===Ai?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,xe=e,_===null&&(Pt=1,zc(t,ye(e,t.current)))}function Gx(){var t=re.current;return t===null?!0:(tt&4194048)===tt?ze===null:(tt&62914560)===tt||(tt&536870912)!==0?t===ze:!1}function Jx(){var t=H.H;return H.H=jn,t===null?jn:t}function hx(){var t=H.A;return H.A=G2,t}function Wc(){Pt=4,oa||(tt&4194048)!==tt&&re.current!==null||(gl=!0),(Sa&134217727)===0&&(Ca&134217727)===0||yt===null||Aa(yt,tt,de,!1)}function Ii(t,e,a){var l=ut;ut|=2;var n=Jx(),c=hx();(yt!==t||tt!==e)&&(vc=null,hl(t,e)),e=!1;var u=Pt;t:do try{if(st!==0&&_!==null){var s=_,f=xe;switch(st){case 8:Ui(),u=6;break t;case 3:case 2:case 9:case 6:re.current===null&&(e=!0);var y=st;if(st=0,xe=null,vl(t,s,f,y),a&&gl){u=0;break t}break;default:y=st,st=0,xe=null,vl(t,s,f,y)}}v2(),u=Pt;break}catch(O){gx(t,O)}while(!0);return e&&t.shellSuspendCounter++,Ke=Ba=null,ut=l,H.H=n,H.A=c,_===null&&(yt=null,tt=0,$n()),u}function v2(){for(;_!==null;)vx(_)}function T2(t,e){var a=ut;ut|=2;var l=Jx(),n=hx();yt!==t||tt!==e?(vc=null,hc=ne()+500,hl(t,e)):gl=Yl(t,e);t:do try{if(st!==0&&_!==null){e=_;var c=xe;e:switch(st){case 1:st=0,xe=null,vl(t,e,c,1);break;case 2:case 9:if(Rr(c)){st=0,xe=null,Tx(e);break}e=function(){st!==2&&st!==9||yt!==t||(st=7),Ze(t)},c.then(e,e);break t;case 3:st=7;break t;case 4:st=5;break t;case 7:Rr(c)?(st=0,xe=null,Tx(e)):(st=0,xe=null,vl(t,e,c,7));break;case 5:var u=null;switch(_.tag){case 26:u=_.memoizedState;case 5:case 27:var s=_;if(u?yd(u):s.stateNode.complete){st=0,xe=null;var f=s.sibling;if(f!==null)_=f;else{var y=s.return;y!==null?(_=y,qc(y)):_=null}break e}}st=0,xe=null,vl(t,e,c,5);break;case 6:st=0,xe=null,vl(t,e,c,6);break;case 8:Ui(),Pt=6;break t;default:throw Error(x(462))}}W2();break}catch(O){gx(t,O)}while(!0);return Ke=Ba=null,H.H=l,H.A=n,ut=a,_!==null?0:(yt=null,tt=0,$n(),Pt)}function W2(){for(;_!==null&&!aj();)vx(_)}function vx(t){var e=ex(t.alternate,t,$e);t.memoizedProps=t.pendingProps,e===null?qc(t):_=e}function Tx(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=Qf(a,e,e.pendingProps,e.type,void 0,tt);break;case 11:e=Qf(a,e,e.pendingProps,e.type.render,e.ref,tt);break;case 5:ui(e);default:lx(a,e),e=_=Jr(e,$e),e=ex(a,e,$e)}t.memoizedProps=t.pendingProps,e===null?qc(t):_=e}function vl(t,e,a,l){Ke=Ba=null,ui(e),kl=null,nn=0;var n=e.return;try{if(z2(t,n,e,a,tt)){Pt=1,zc(t,ye(a,t.current)),_=null;return}}catch(c){if(n!==null)throw _=n,c;Pt=1,zc(t,ye(a,t.current)),_=null;return}e.flags&32768?(at||l===1?t=!0:gl||(tt&536870912)!==0?t=!1:(oa=t=!0,(l===2||l===9||l===3||l===6)&&(l=re.current,l!==null&&l.tag===13&&(l.flags|=16384))),Wx(e,t)):qc(e)}function qc(t){var e=t;do{if((e.flags&32768)!==0){Wx(e,oa);return}t=e.return;var a=H2(e.alternate,e,$e);if(a!==null){_=a;return}if(e=e.sibling,e!==null){_=e;return}_=e=t}while(e!==null);Pt===0&&(Pt=5)}function Wx(t,e){do{var a=M2(t.alternate,t);if(a!==null){a.flags&=32767,_=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){_=t;return}_=t=a}while(t!==null);Pt=6,_=null}function qx(t,e,a,l,n,c,u,s,f){t.cancelPendingCommit=null;do Vc();while(Zt!==0);if((ut&6)!==0)throw Error(x(327));if(e!==null){if(e===t.current)throw Error(x(177));if(c=e.lanes|e.childLanes,c|=Wu,dj(t,a,c,u,s,f),t===yt&&(_=yt=null,tt=0),Jl=e,za=t,ta=a,Yi=c,Bi=n,Ox=l,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,N2(Nn,function(){return wx(),null})):(t.callbackNode=null,t.callbackPriority=0),l=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||l){l=H.T,H.T=null,n=W.p,W.p=2,u=ut,ut|=4;try{P2(t,e,a)}finally{ut=u,W.p=n,H.T=l}}Zt=1,Vx(),Zx(),Nx()}}function Vx(){if(Zt===1){Zt=0;var t=za,e=Jl,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=H.T,H.T=null;var l=W.p;W.p=2;var n=ut;ut|=4;try{mx(e,t);var c=ls,u=kr(t.containerInfo),s=c.focusedElem,f=c.selectionRange;if(u!==s&&s&&s.ownerDocument&&Sr(s.ownerDocument.documentElement,s)){if(f!==null&&Gu(s)){var y=f.start,O=f.end;if(O===void 0&&(O=y),"selectionStart"in s)s.selectionStart=y,s.selectionEnd=Math.min(O,s.value.length);else{var P=s.ownerDocument||document,o=P&&P.defaultView||window;if(o.getSelection){var k=o.getSelection(),N=s.textContent.length,Y=Math.min(f.start,N),jt=f.end===void 0?Y:Math.min(f.end,N);!k.extend&&Y>jt&&(u=jt,jt=Y,Y=u);var m=or(s,Y),d=or(s,jt);if(m&&d&&(k.rangeCount!==1||k.anchorNode!==m.node||k.anchorOffset!==m.offset||k.focusNode!==d.node||k.focusOffset!==d.offset)){var b=P.createRange();b.setStart(m.node,m.offset),k.removeAllRanges(),Y>jt?(k.addRange(b),k.extend(d.node,d.offset)):(b.setEnd(d.node,d.offset),k.addRange(b))}}}}for(P=[],k=s;k=k.parentNode;)k.nodeType===1&&P.push({element:k,left:k.scrollLeft,top:k.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<P.length;s++){var M=P[s];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}Ec=!!as,ls=as=null}finally{ut=n,W.p=l,H.T=a}}t.current=e,Zt=2}}function Zx(){if(Zt===2){Zt=0;var t=za,e=Jl,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=H.T,H.T=null;var l=W.p;W.p=2;var n=ut;ut|=4;try{fx(t,e.alternate,e)}finally{ut=n,W.p=l,H.T=a}}Zt=3}}function Nx(){if(Zt===4||Zt===3){Zt=0,lj();var t=za,e=Jl,a=ta,l=Ox;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Zt=5:(Zt=0,Jl=za=null,Dx(t,t.pendingLanes));var n=t.pendingLanes;if(n===0&&(ka=null),ru(a),e=e.stateNode,ce&&typeof ce.onCommitFiberRoot=="function")try{ce.onCommitFiberRoot(Rl,e,void 0,(e.current.flags&128)===128)}catch{}if(l!==null){e=H.T,n=W.p,W.p=2,H.T=null;try{for(var c=t.onRecoverableError,u=0;u<l.length;u++){var s=l[u];c(s.value,{componentStack:s.stack})}}finally{H.T=e,W.p=n}}(ta&3)!==0&&Vc(),Ze(t),n=t.pendingLanes,(a&261930)!==0&&(n&42)!==0?t===Ki?An++:(An=0,Ki=t):An=0,On(0)}}function Dx(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,an(e)))}function Vc(){return Vx(),Zx(),Nx(),wx()}function wx(){if(Zt!==5)return!1;var t=za,e=Yi;Yi=0;var a=ru(ta),l=H.T,n=W.p;try{W.p=32>a?32:a,H.T=null,a=Bi,Bi=null;var c=za,u=ta;if(Zt=0,Jl=za=null,ta=0,(ut&6)!==0)throw Error(x(331));var s=ut;if(ut|=4,kx(c.current),yx(c,c.current,u,a),ut=s,On(0,!1),ce&&typeof ce.onPostCommitFiberRoot=="function")try{ce.onPostCommitFiberRoot(Rl,c)}catch{}return!0}finally{W.p=n,H.T=l,Dx(t,e)}}function Rx(t,e,a){e=ye(a,e),e=zi(t.stateNode,e,2),t=pa(t,e,2),t!==null&&(Bl(t,2),Ze(t))}function rt(t,e,a){if(t.tag===3)Rx(t,t,a);else for(;e!==null;){if(e.tag===3){Rx(e,t,a);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(ka===null||!ka.has(l))){t=ye(a,t),a=Yf(2),l=pa(e,a,2),l!==null&&(Bf(a,l,e,t),Bl(l,2),Ze(l));break}}e=e.return}}function Xi(t,e,a){var l=t.pingCache;if(l===null){l=t.pingCache=new J2;var n=new Set;l.set(e,n)}else n=l.get(e),n===void 0&&(n=new Set,l.set(e,n));n.has(a)||(Di=!0,n.add(a),t=q2.bind(null,t,e,a),e.then(t,t))}function q2(t,e,a){var l=t.pingCache;l!==null&&l.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,yt===t&&(tt&a)===a&&(Pt===4||Pt===3&&(tt&62914560)===tt&&300>ne()-Jc?(ut&2)===0&&hl(t,0):wi|=a,Gl===tt&&(Gl=0)),Ze(t)}function Yx(t,e){e===0&&(e=qs()),t=wa(t,e),t!==null&&(Bl(t,e),Ze(t))}function V2(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),Yx(t,a)}function Z2(t,e){var a=0;switch(t.tag){case 31:case 13:var l=t.stateNode,n=t.memoizedState;n!==null&&(a=n.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(x(314))}l!==null&&l.delete(e),Yx(t,a)}function N2(t,e){return cu(t,e)}var Zc=null,Tl=null,Ei=!1,Nc=!1,Li=!1,Oa=0;function Ze(t){t!==Tl&&t.next===null&&(Tl===null?Zc=Tl=t:Tl=Tl.next=t),Nc=!0,Ei||(Ei=!0,w2())}function On(t,e){if(!Li&&Nc){Li=!0;do for(var a=!1,l=Zc;l!==null;){if(t!==0){var n=l.pendingLanes;if(n===0)var c=0;else{var u=l.suspendedLanes,s=l.pingedLanes;c=(1<<31-ue(42|t)+1)-1,c&=n&~(u&~s),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,Ix(l,c))}else c=tt,c=Yn(l,l===yt?c:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(c&3)===0||Yl(l,c)||(a=!0,Ix(l,c));l=l.next}while(a);Li=!1}}function D2(){Bx()}function Bx(){Nc=Ei=!1;var t=0;Oa!==0&&Q2()&&(t=Oa);for(var e=ne(),a=null,l=Zc;l!==null;){var n=l.next,c=Kx(l,e);c===0?(l.next=null,a===null?Zc=n:a.next=n,n===null&&(Tl=a)):(a=l,(t!==0||(c&3)!==0)&&(Nc=!0)),l=n}Zt!==0&&Zt!==5||On(t),Oa!==0&&(Oa=0)}function Kx(t,e){for(var a=t.suspendedLanes,l=t.pingedLanes,n=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var u=31-ue(c),s=1<<u,f=n[u];f===-1?((s&a)===0||(s&l)!==0)&&(n[u]=xj(s,e)):f<=e&&(t.expiredLanes|=s),c&=~s}if(e=yt,a=tt,a=Yn(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,a===0||t===e&&(st===2||st===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&uu(l),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Yl(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(l!==null&&uu(l),ru(a)){case 2:case 8:a=Ts;break;case 32:a=Nn;break;case 268435456:a=Ws;break;default:a=Nn}return l=Ux.bind(null,t),a=cu(a,l),t.callbackPriority=e,t.callbackNode=a,e}return l!==null&&l!==null&&uu(l),t.callbackPriority=2,t.callbackNode=null,2}function Ux(t,e){if(Zt!==0&&Zt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Vc()&&t.callbackNode!==a)return null;var l=tt;return l=Yn(t,t===yt?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:(Mx(t,l,e),Kx(t,ne()),t.callbackNode!=null&&t.callbackNode===a?Ux.bind(null,t):null)}function Ix(t,e){if(Vc())return null;Mx(t,e,!0)}function w2(){C2(function(){(ut&6)!==0?cu(vs,D2):Bx()})}function Qi(){if(Oa===0){var t=yl;t===0&&(t=Dn,Dn<<=1,(Dn&261888)===0&&(Dn=256)),Oa=t}return Oa}function Xx(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:In(""+t)}function Ex(t,e){var a=e.ownerDocument.createElement("input");return a.name=e.name,a.value=e.value,t.id&&a.setAttribute("form",t.id),e.parentNode.insertBefore(a,e),t=new FormData(t),a.parentNode.removeChild(a),t}function R2(t,e,a,l,n){if(e==="submit"&&a&&a.stateNode===n){var c=Xx((n[Ct]||null).action),u=l.submitter;u&&(e=(e=u[Ct]||null)?Xx(e.formAction):u.getAttribute("formAction"),e!==null&&(c=e,u=null));var s=new Qn("action","action",null,l,n);t.push({event:s,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Oa!==0){var f=u?Ex(n,u):new FormData(n);mi(a,{pending:!0,data:f,method:n.method,action:c},null,f)}}else typeof c=="function"&&(s.preventDefault(),f=u?Ex(n,u):new FormData(n),mi(a,{pending:!0,data:f,method:n.method,action:c},c,f))},currentTarget:n}]})}}for(var Fi=0;Fi<Tu.length;Fi++){var Ci=Tu[Fi],Y2=Ci.toLowerCase(),B2=Ci[0].toUpperCase()+Ci.slice(1);ge(Y2,"on"+B2)}ge(Or,"onAnimationEnd"),ge(Hr,"onAnimationIteration"),ge(Mr,"onAnimationStart"),ge("dblclick","onDoubleClick"),ge("focusin","onFocus"),ge("focusout","onBlur"),ge(n2,"onTransitionRun"),ge(c2,"onTransitionStart"),ge(u2,"onTransitionCancel"),ge(Pr,"onTransitionEnd"),ll("onMouseEnter",["mouseout","mouseover"]),ll("onMouseLeave",["mouseout","mouseover"]),ll("onPointerEnter",["pointerout","pointerover"]),ll("onPointerLeave",["pointerout","pointerover"]),Va("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Va("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Va("onBeforeInput",["compositionend","keypress","textInput","paste"]),Va("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Va("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Va("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Hn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),K2=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Hn));function Lx(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var l=t[a],n=l.event;l=l.listeners;t:{var c=void 0;if(e)for(var u=l.length-1;0<=u;u--){var s=l[u],f=s.instance,y=s.currentTarget;if(s=s.listener,f!==c&&n.isPropagationStopped())break t;c=s,n.currentTarget=y;try{c(n)}catch(O){_n(O)}n.currentTarget=null,c=f}else for(u=0;u<l.length;u++){if(s=l[u],f=s.instance,y=s.currentTarget,s=s.listener,f!==c&&n.isPropagationStopped())break t;c=s,n.currentTarget=y;try{c(n)}catch(O){_n(O)}n.currentTarget=null,c=f}}}}function $(t,e){var a=e[fu];a===void 0&&(a=e[fu]=new Set);var l=t+"__bubble";a.has(l)||(Qx(e,t,2,!1),a.add(l))}function _i(t,e,a){var l=0;e&&(l|=4),Qx(a,t,l,e)}var Dc="_reactListening"+Math.random().toString(36).slice(2);function $i(t){if(!t[Dc]){t[Dc]=!0,Ys.forEach(function(a){a!=="selectionchange"&&(K2.has(a)||_i(a,!1,t),_i(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Dc]||(e[Dc]=!0,_i("selectionchange",!1,e))}}function Qx(t,e,a,l){switch(Hd(e)){case 2:var n=yp;break;case 8:n=op;break;default:n=ps}a=n.bind(null,e,a,t),n=void 0,!Su||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(n=!0),l?n!==void 0?t.addEventListener(e,a,{capture:!0,passive:n}):t.addEventListener(e,a,!0):n!==void 0?t.addEventListener(e,a,{passive:n}):t.addEventListener(e,a,!1)}function ts(t,e,a,l,n){var c=l;if((e&1)===0&&(e&2)===0&&l!==null)t:for(;;){if(l===null)return;var u=l.tag;if(u===3||u===4){var s=l.stateNode.containerInfo;if(s===n)break;if(u===4)for(u=l.return;u!==null;){var f=u.tag;if((f===3||f===4)&&u.stateNode.containerInfo===n)return;u=u.return}for(;s!==null;){if(u=tl(s),u===null)return;if(f=u.tag,f===5||f===6||f===26||f===27){l=c=u;continue t}s=s.parentNode}}l=l.return}$s(function(){var y=c,O=yu(a),P=[];t:{var o=gr.get(t);if(o!==void 0){var k=Qn,N=t;switch(t){case"keypress":if(En(a)===0)break t;case"keydown":case"keyup":k=Zj;break;case"focusin":N="focus",k=Ou;break;case"focusout":N="blur",k=Ou;break;case"beforeblur":case"afterblur":k=Ou;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":k=ar;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":k=Hj;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":k=wj;break;case Or:case Hr:case Mr:k=gj;break;case Pr:k=Yj;break;case"scroll":case"scrollend":k=Aj;break;case"wheel":k=Kj;break;case"copy":case"cut":case"paste":k=Jj;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":k=nr;break;case"toggle":case"beforetoggle":k=Ij}var Y=(e&4)!==0,jt=!Y&&(t==="scroll"||t==="scrollend"),m=Y?o!==null?o+"Capture":null:o;Y=[];for(var d=y,b;d!==null;){var M=d;if(b=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||b===null||m===null||(M=Il(d,m),M!=null&&Y.push(Mn(d,M,b))),jt)break;d=d.return}0<Y.length&&(o=new k(o,N,null,a,O),P.push({event:o,listeners:Y}))}}if((e&7)===0){t:{if(o=t==="mouseover"||t==="pointerover",k=t==="mouseout"||t==="pointerout",o&&a!==bu&&(N=a.relatedTarget||a.fromElement)&&(tl(N)||N[$a]))break t;if((k||o)&&(o=O.window===O?O:(o=O.ownerDocument)?o.defaultView||o.parentWindow:window,k?(N=a.relatedTarget||a.toElement,k=y,N=N?tl(N):null,N!==null&&(jt=T(N),Y=N.tag,N!==jt||Y!==5&&Y!==27&&Y!==6)&&(N=null)):(k=null,N=y),k!==N)){if(Y=ar,M="onMouseLeave",m="onMouseEnter",d="mouse",(t==="pointerout"||t==="pointerover")&&(Y=nr,M="onPointerLeave",m="onPointerEnter",d="pointer"),jt=k==null?o:Ul(k),b=N==null?o:Ul(N),o=new Y(M,d+"leave",k,a,O),o.target=jt,o.relatedTarget=b,M=null,tl(O)===y&&(Y=new Y(m,d+"enter",N,a,O),Y.target=b,Y.relatedTarget=jt,M=Y),jt=M,k&&N)e:{for(Y=U2,m=k,d=N,b=0,M=m;M;M=Y(M))b++;M=0;for(var R=d;R;R=Y(R))M++;for(;0<b-M;)m=Y(m),b--;for(;0<M-b;)d=Y(d),M--;for(;b--;){if(m===d||d!==null&&m===d.alternate){Y=m;break e}m=Y(m),d=Y(d)}Y=null}else Y=null;k!==null&&Fx(P,o,k,Y,!1),N!==null&&jt!==null&&Fx(P,jt,N,Y,!0)}}t:{if(o=y?Ul(y):window,k=o.nodeName&&o.nodeName.toLowerCase(),k==="select"||k==="input"&&o.type==="file")var nt=dr;else if(fr(o))if(jr)nt=e2;else{nt=$j;var w=_j}else k=o.nodeName,!k||k.toLowerCase()!=="input"||o.type!=="checkbox"&&o.type!=="radio"?y&&mu(y.elementType)&&(nt=dr):nt=t2;if(nt&&(nt=nt(t,y))){xr(P,nt,a,O);break t}w&&w(t,o,y),t==="focusout"&&y&&o.type==="number"&&y.memoizedProps.value!=null&&pu(o,"number",o.value)}switch(w=y?Ul(y):window,t){case"focusin":(fr(w)||w.contentEditable==="true")&&(rl=w,Ju=y,$l=null);break;case"focusout":$l=Ju=rl=null;break;case"mousedown":hu=!0;break;case"contextmenu":case"mouseup":case"dragend":hu=!1,zr(P,a,O);break;case"selectionchange":if(l2)break;case"keydown":case"keyup":zr(P,a,O)}var L;if(Mu)t:{switch(t){case"compositionstart":var et="onCompositionStart";break t;case"compositionend":et="onCompositionEnd";break t;case"compositionupdate":et="onCompositionUpdate";break t}et=void 0}else sl?sr(t,a)&&(et="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(et="onCompositionStart");et&&(cr&&a.locale!=="ko"&&(sl||et!=="onCompositionStart"?et==="onCompositionEnd"&&sl&&(L=tr()):(ia=O,ku="value"in ia?ia.value:ia.textContent,sl=!0)),w=wc(y,et),0<w.length&&(et=new lr(et,t,null,a,O),P.push({event:et,listeners:w}),L?et.data=L:(L=rr(a),L!==null&&(et.data=L)))),(L=Ej?Lj(t,a):Qj(t,a))&&(et=wc(y,"onBeforeInput"),0<et.length&&(w=new lr("onBeforeInput","beforeinput",null,a,O),P.push({event:w,listeners:et}),w.data=L)),R2(P,t,y,a,O)}Lx(P,e)})}function Mn(t,e,a){return{instance:t,listener:e,currentTarget:a}}function wc(t,e){for(var a=e+"Capture",l=[];t!==null;){var n=t,c=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||c===null||(n=Il(t,a),n!=null&&l.unshift(Mn(t,n,c)),n=Il(t,e),n!=null&&l.push(Mn(t,n,c))),t.tag===3)return l;t=t.return}return[]}function U2(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Fx(t,e,a,l,n){for(var c=e._reactName,u=[];a!==null&&a!==l;){var s=a,f=s.alternate,y=s.stateNode;if(s=s.tag,f!==null&&f===l)break;s!==5&&s!==26&&s!==27||y===null||(f=y,n?(y=Il(a,c),y!=null&&u.unshift(Mn(a,y,f))):n||(y=Il(a,c),y!=null&&u.push(Mn(a,y,f)))),a=a.return}u.length!==0&&t.push({event:e,listeners:u})}var I2=/\r\n?/g,X2=/\u0000|\uFFFD/g;function Cx(t){return(typeof t=="string"?t:""+t).replace(I2,`
`).replace(X2,"")}function _x(t,e){return e=Cx(e),Cx(t)===e}function dt(t,e,a,l,n,c){switch(a){case"children":typeof l=="string"?e==="body"||e==="textarea"&&l===""||cl(t,l):(typeof l=="number"||typeof l=="bigint")&&e!=="body"&&cl(t,""+l);break;case"className":Kn(t,"class",l);break;case"tabIndex":Kn(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Kn(t,a,l);break;case"style":Cs(t,l,c);break;case"data":if(e!=="object"){Kn(t,"data",l);break}case"src":case"href":if(l===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(a);break}l=In(""+l),t.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(e!=="input"&&dt(t,e,"name",n.name,n,null),dt(t,e,"formEncType",n.formEncType,n,null),dt(t,e,"formMethod",n.formMethod,n,null),dt(t,e,"formTarget",n.formTarget,n,null)):(dt(t,e,"encType",n.encType,n,null),dt(t,e,"method",n.method,n,null),dt(t,e,"target",n.target,n,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(a);break}l=In(""+l),t.setAttribute(a,l);break;case"onClick":l!=null&&(t.onclick=we);break;case"onScroll":l!=null&&$("scroll",t);break;case"onScrollEnd":l!=null&&$("scrollend",t);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(x(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(x(60));t.innerHTML=a}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}a=In(""+l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,""+l):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":l===!0?t.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,l):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(a,l):t.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(a):t.setAttribute(a,l);break;case"popover":$("beforetoggle",t),$("toggle",t),Bn(t,"popover",l);break;case"xlinkActuate":De(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":De(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":De(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":De(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":De(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":De(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":De(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":De(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":De(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Bn(t,"is",l);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=kj.get(a)||a,Bn(t,a,l))}}function es(t,e,a,l,n,c){switch(a){case"style":Cs(t,l,c);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(x(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(x(60));t.innerHTML=a}}break;case"children":typeof l=="string"?cl(t,l):(typeof l=="number"||typeof l=="bigint")&&cl(t,""+l);break;case"onScroll":l!=null&&$("scroll",t);break;case"onScrollEnd":l!=null&&$("scrollend",t);break;case"onClick":l!=null&&(t.onclick=we);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Bs.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),e=a.slice(2,n?a.length-7:void 0),c=t[Ct]||null,c=c!=null?c[a]:null,typeof c=="function"&&t.removeEventListener(e,c,n),typeof l=="function")){typeof c!="function"&&c!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(e,l,n);break t}a in t?t[a]=l:l===!0?t.setAttribute(a,""):Bn(t,a,l)}}}function Ut(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":$("error",t),$("load",t);var l=!1,n=!1,c;for(c in a)if(a.hasOwnProperty(c)){var u=a[c];if(u!=null)switch(c){case"src":l=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(x(137,e));default:dt(t,e,c,u,a,null)}}n&&dt(t,e,"srcSet",a.srcSet,a,null),l&&dt(t,e,"src",a.src,a,null);return;case"input":$("invalid",t);var s=c=u=n=null,f=null,y=null;for(l in a)if(a.hasOwnProperty(l)){var O=a[l];if(O!=null)switch(l){case"name":n=O;break;case"type":u=O;break;case"checked":f=O;break;case"defaultChecked":y=O;break;case"value":c=O;break;case"defaultValue":s=O;break;case"children":case"dangerouslySetInnerHTML":if(O!=null)throw Error(x(137,e));break;default:dt(t,e,l,O,a,null)}}Es(t,c,s,f,y,u,n,!1);return;case"select":$("invalid",t),l=u=c=null;for(n in a)if(a.hasOwnProperty(n)&&(s=a[n],s!=null))switch(n){case"value":c=s;break;case"defaultValue":u=s;break;case"multiple":l=s;default:dt(t,e,n,s,a,null)}e=c,a=u,t.multiple=!!l,e!=null?nl(t,!!l,e,!1):a!=null&&nl(t,!!l,a,!0);return;case"textarea":$("invalid",t),c=n=l=null;for(u in a)if(a.hasOwnProperty(u)&&(s=a[u],s!=null))switch(u){case"value":l=s;break;case"defaultValue":n=s;break;case"children":c=s;break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(x(91));break;default:dt(t,e,u,s,a,null)}Qs(t,l,n,c);return;case"option":for(f in a)a.hasOwnProperty(f)&&(l=a[f],l!=null)&&(f==="selected"?t.selected=l&&typeof l!="function"&&typeof l!="symbol":dt(t,e,f,l,a,null));return;case"dialog":$("beforetoggle",t),$("toggle",t),$("cancel",t),$("close",t);break;case"iframe":case"object":$("load",t);break;case"video":case"audio":for(l=0;l<Hn.length;l++)$(Hn[l],t);break;case"image":$("error",t),$("load",t);break;case"details":$("toggle",t);break;case"embed":case"source":case"link":$("error",t),$("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(y in a)if(a.hasOwnProperty(y)&&(l=a[y],l!=null))switch(y){case"children":case"dangerouslySetInnerHTML":throw Error(x(137,e));default:dt(t,e,y,l,a,null)}return;default:if(mu(e)){for(O in a)a.hasOwnProperty(O)&&(l=a[O],l!==void 0&&es(t,e,O,l,a,void 0));return}}for(s in a)a.hasOwnProperty(s)&&(l=a[s],l!=null&&dt(t,e,s,l,a,null))}function E2(t,e,a,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,c=null,u=null,s=null,f=null,y=null,O=null;for(k in a){var P=a[k];if(a.hasOwnProperty(k)&&P!=null)switch(k){case"checked":break;case"value":break;case"defaultValue":f=P;default:l.hasOwnProperty(k)||dt(t,e,k,null,l,P)}}for(var o in l){var k=l[o];if(P=a[o],l.hasOwnProperty(o)&&(k!=null||P!=null))switch(o){case"type":c=k;break;case"name":n=k;break;case"checked":y=k;break;case"defaultChecked":O=k;break;case"value":u=k;break;case"defaultValue":s=k;break;case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(x(137,e));break;default:k!==P&&dt(t,e,o,k,l,P)}}ju(t,u,s,f,y,O,c,n);return;case"select":k=u=s=o=null;for(c in a)if(f=a[c],a.hasOwnProperty(c)&&f!=null)switch(c){case"value":break;case"multiple":k=f;default:l.hasOwnProperty(c)||dt(t,e,c,null,l,f)}for(n in l)if(c=l[n],f=a[n],l.hasOwnProperty(n)&&(c!=null||f!=null))switch(n){case"value":o=c;break;case"defaultValue":s=c;break;case"multiple":u=c;default:c!==f&&dt(t,e,n,c,l,f)}e=s,a=u,l=k,o!=null?nl(t,!!a,o,!1):!!l!=!!a&&(e!=null?nl(t,!!a,e,!0):nl(t,!!a,a?[]:"",!1));return;case"textarea":k=o=null;for(s in a)if(n=a[s],a.hasOwnProperty(s)&&n!=null&&!l.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:dt(t,e,s,null,l,n)}for(u in l)if(n=l[u],c=a[u],l.hasOwnProperty(u)&&(n!=null||c!=null))switch(u){case"value":o=n;break;case"defaultValue":k=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(x(91));break;default:n!==c&&dt(t,e,u,n,l,c)}Ls(t,o,k);return;case"option":for(var N in a)o=a[N],a.hasOwnProperty(N)&&o!=null&&!l.hasOwnProperty(N)&&(N==="selected"?t.selected=!1:dt(t,e,N,null,l,o));for(f in l)o=l[f],k=a[f],l.hasOwnProperty(f)&&o!==k&&(o!=null||k!=null)&&(f==="selected"?t.selected=o&&typeof o!="function"&&typeof o!="symbol":dt(t,e,f,o,l,k));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Y in a)o=a[Y],a.hasOwnProperty(Y)&&o!=null&&!l.hasOwnProperty(Y)&&dt(t,e,Y,null,l,o);for(y in l)if(o=l[y],k=a[y],l.hasOwnProperty(y)&&o!==k&&(o!=null||k!=null))switch(y){case"children":case"dangerouslySetInnerHTML":if(o!=null)throw Error(x(137,e));break;default:dt(t,e,y,o,l,k)}return;default:if(mu(e)){for(var jt in a)o=a[jt],a.hasOwnProperty(jt)&&o!==void 0&&!l.hasOwnProperty(jt)&&es(t,e,jt,void 0,l,o);for(O in l)o=l[O],k=a[O],!l.hasOwnProperty(O)||o===k||o===void 0&&k===void 0||es(t,e,O,o,l,k);return}}for(var m in a)o=a[m],a.hasOwnProperty(m)&&o!=null&&!l.hasOwnProperty(m)&&dt(t,e,m,null,l,o);for(P in l)o=l[P],k=a[P],!l.hasOwnProperty(P)||o===k||o==null&&k==null||dt(t,e,P,o,l,k)}function $x(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function L2(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),l=0;l<a.length;l++){var n=a[l],c=n.transferSize,u=n.initiatorType,s=n.duration;if(c&&s&&$x(u)){for(u=0,s=n.responseEnd,l+=1;l<a.length;l++){var f=a[l],y=f.startTime;if(y>s)break;var O=f.transferSize,P=f.initiatorType;O&&$x(P)&&(f=f.responseEnd,u+=O*(f<s?1:(s-y)/(f-y)))}if(--l,e+=8*(c+u)/(n.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var as=null,ls=null;function Rc(t){return t.nodeType===9?t:t.ownerDocument}function td(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function ed(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function ns(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var cs=null;function Q2(){var t=window.event;return t&&t.type==="popstate"?t===cs?!1:(cs=t,!0):(cs=null,!1)}var ad=typeof setTimeout=="function"?setTimeout:void 0,F2=typeof clearTimeout=="function"?clearTimeout:void 0,ld=typeof Promise=="function"?Promise:void 0,C2=typeof queueMicrotask=="function"?queueMicrotask:typeof ld<"u"?function(t){return ld.resolve(null).then(t).catch(_2)}:ad;function _2(t){setTimeout(function(){throw t})}function Ha(t){return t==="head"}function nd(t,e){var a=e,l=0;do{var n=a.nextSibling;if(t.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(l===0){t.removeChild(n),Zl(e);return}l--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")l++;else if(a==="html")Pn(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Pn(a);for(var c=a.firstChild;c;){var u=c.nextSibling,s=c.nodeName;c[Kl]||s==="SCRIPT"||s==="STYLE"||s==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=u}}else a==="body"&&Pn(t.ownerDocument.body);a=n}while(a);Zl(e)}function cd(t,e){var a=t;t=0;do{var l=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),l&&l.nodeType===8)if(a=l.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=l}while(a)}function us(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":us(a),xu(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function $2(t,e,a,l){for(;t.nodeType===1;){var n=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[Kl])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==n.rel||t.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||t.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||t.getAttribute("title")!==(n.title==null?null:n.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(n.src==null?null:n.src)||t.getAttribute("type")!==(n.type==null?null:n.type)||t.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=n.name==null?null:""+n.name;if(n.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ae(t.nextSibling),t===null)break}return null}function tp(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ae(t.nextSibling),t===null))return null;return t}function ud(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Ae(t.nextSibling),t===null))return null;return t}function is(t){return t.data==="$?"||t.data==="$~"}function ss(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function ep(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var l=function(){e(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function Ae(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var rs=null;function id(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return Ae(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function sd(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function rd(t,e,a){switch(e=Rc(a),t){case"html":if(t=e.documentElement,!t)throw Error(x(452));return t;case"head":if(t=e.head,!t)throw Error(x(453));return t;case"body":if(t=e.body,!t)throw Error(x(454));return t;default:throw Error(x(451))}}function Pn(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);xu(t)}var Oe=new Map,fd=new Set;function Yc(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var ea=W.d;W.d={f:ap,r:lp,D:np,C:cp,L:up,m:ip,X:rp,S:sp,M:fp};function ap(){var t=ea.f(),e=Tc();return t||e}function lp(t){var e=el(t);e!==null&&e.tag===5&&e.type==="form"?gf(e):ea.r(t)}var Wl=typeof document>"u"?null:document;function xd(t,e,a){var l=Wl;if(l&&typeof e=="string"&&e){var n=me(e);n='link[rel="'+t+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),fd.has(n)||(fd.add(n),t={rel:t,crossOrigin:a,href:e},l.querySelector(n)===null&&(e=l.createElement("link"),Ut(e,"link",t),Dt(e),l.head.appendChild(e)))}}function np(t){ea.D(t),xd("dns-prefetch",t,null)}function cp(t,e){ea.C(t,e),xd("preconnect",t,e)}function up(t,e,a){ea.L(t,e,a);var l=Wl;if(l&&t&&e){var n='link[rel="preload"][as="'+me(e)+'"]';e==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+me(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+me(a.imageSizes)+'"]')):n+='[href="'+me(t)+'"]';var c=n;switch(e){case"style":c=ql(t);break;case"script":c=Vl(t)}Oe.has(c)||(t=v({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),Oe.set(c,t),l.querySelector(n)!==null||e==="style"&&l.querySelector(gn(c))||e==="script"&&l.querySelector(Gn(c))||(e=l.createElement("link"),Ut(e,"link",t),Dt(e),l.head.appendChild(e)))}}function ip(t,e){ea.m(t,e);var a=Wl;if(a&&t){var l=e&&typeof e.as=="string"?e.as:"script",n='link[rel="modulepreload"][as="'+me(l)+'"][href="'+me(t)+'"]',c=n;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Vl(t)}if(!Oe.has(c)&&(t=v({rel:"modulepreload",href:t},e),Oe.set(c,t),a.querySelector(n)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Gn(c)))return}l=a.createElement("link"),Ut(l,"link",t),Dt(l),a.head.appendChild(l)}}}function sp(t,e,a){ea.S(t,e,a);var l=Wl;if(l&&t){var n=al(l).hoistableStyles,c=ql(t);e=e||"default";var u=n.get(c);if(!u){var s={loading:0,preload:null};if(u=l.querySelector(gn(c)))s.loading=5;else{t=v({rel:"stylesheet",href:t,"data-precedence":e},a),(a=Oe.get(c))&&fs(t,a);var f=u=l.createElement("link");Dt(f),Ut(f,"link",t),f._p=new Promise(function(y,O){f.onload=y,f.onerror=O}),f.addEventListener("load",function(){s.loading|=1}),f.addEventListener("error",function(){s.loading|=2}),s.loading|=4,Bc(u,e,l)}u={type:"stylesheet",instance:u,count:1,state:s},n.set(c,u)}}}function rp(t,e){ea.X(t,e);var a=Wl;if(a&&t){var l=al(a).hoistableScripts,n=Vl(t),c=l.get(n);c||(c=a.querySelector(Gn(n)),c||(t=v({src:t,async:!0},e),(e=Oe.get(n))&&xs(t,e),c=a.createElement("script"),Dt(c),Ut(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},l.set(n,c))}}function fp(t,e){ea.M(t,e);var a=Wl;if(a&&t){var l=al(a).hoistableScripts,n=Vl(t),c=l.get(n);c||(c=a.querySelector(Gn(n)),c||(t=v({src:t,async:!0,type:"module"},e),(e=Oe.get(n))&&xs(t,e),c=a.createElement("script"),Dt(c),Ut(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},l.set(n,c))}}function dd(t,e,a,l){var n=(n=C.current)?Yc(n):null;if(!n)throw Error(x(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(e=ql(a.href),a=al(n).hoistableStyles,l=a.get(e),l||(l={type:"style",instance:null,count:0,state:null},a.set(e,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=ql(a.href);var c=al(n).hoistableStyles,u=c.get(t);if(u||(n=n.ownerDocument||n,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,u),(c=n.querySelector(gn(t)))&&!c._p&&(u.instance=c,u.state.loading=5),Oe.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Oe.set(t,a),c||xp(n,t,a,u.state))),e&&l===null)throw Error(x(528,""));return u}if(e&&l!==null)throw Error(x(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Vl(a),a=al(n).hoistableScripts,l=a.get(e),l||(l={type:"script",instance:null,count:0,state:null},a.set(e,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(x(444,t))}}function ql(t){return'href="'+me(t)+'"'}function gn(t){return'link[rel="stylesheet"]['+t+"]"}function jd(t){return v({},t,{"data-precedence":t.precedence,precedence:null})}function xp(t,e,a,l){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?l.loading=1:(e=t.createElement("link"),l.preload=e,e.addEventListener("load",function(){return l.loading|=1}),e.addEventListener("error",function(){return l.loading|=2}),Ut(e,"link",a),Dt(e),t.head.appendChild(e))}function Vl(t){return'[src="'+me(t)+'"]'}function Gn(t){return"script[async]"+t}function pd(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var l=t.querySelector('style[data-href~="'+me(a.href)+'"]');if(l)return e.instance=l,Dt(l),l;var n=v({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),Dt(l),Ut(l,"style",n),Bc(l,a.precedence,t),e.instance=l;case"stylesheet":n=ql(a.href);var c=t.querySelector(gn(n));if(c)return e.state.loading|=4,e.instance=c,Dt(c),c;l=jd(a),(n=Oe.get(n))&&fs(l,n),c=(t.ownerDocument||t).createElement("link"),Dt(c);var u=c;return u._p=new Promise(function(s,f){u.onload=s,u.onerror=f}),Ut(c,"link",l),e.state.loading|=4,Bc(c,a.precedence,t),e.instance=c;case"script":return c=Vl(a.src),(n=t.querySelector(Gn(c)))?(e.instance=n,Dt(n),n):(l=a,(n=Oe.get(c))&&(l=v({},a),xs(l,n)),t=t.ownerDocument||t,n=t.createElement("script"),Dt(n),Ut(n,"link",l),t.head.appendChild(n),e.instance=n);case"void":return null;default:throw Error(x(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(l=e.instance,e.state.loading|=4,Bc(l,a.precedence,t));return e.instance}function Bc(t,e,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=l.length?l[l.length-1]:null,c=n,u=0;u<l.length;u++){var s=l[u];if(s.dataset.precedence===e)c=s;else if(c!==n)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function fs(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function xs(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Kc=null;function md(t,e,a){if(Kc===null){var l=new Map,n=Kc=new Map;n.set(a,l)}else n=Kc,l=n.get(a),l||(l=new Map,n.set(a,l));if(l.has(t))return l;for(l.set(t,null),a=a.getElementsByTagName(t),n=0;n<a.length;n++){var c=a[n];if(!(c[Kl]||c[Rt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var u=c.getAttribute(e)||"";u=t+u;var s=l.get(u);s?s.push(c):l.set(u,[c])}}return l}function bd(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function dp(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function yd(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function jp(t,e,a,l){if(a.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var n=ql(l.href),c=e.querySelector(gn(n));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Uc.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=c,Dt(c);return}c=e.ownerDocument||e,l=jd(l),(n=Oe.get(n))&&fs(l,n),c=c.createElement("link"),Dt(c);var u=c;u._p=new Promise(function(s,f){u.onload=s,u.onerror=f}),Ut(c,"link",l),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Uc.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var ds=0;function pp(t,e){return t.stylesheets&&t.count===0&&Xc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var l=setTimeout(function(){if(t.stylesheets&&Xc(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&ds===0&&(ds=62500*L2());var n=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Xc(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>ds?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(n)}}:null}function Uc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xc(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Ic=null;function Xc(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Ic=new Map,e.forEach(mp,t),Ic=null,Uc.call(t))}function mp(t,e){if(!(e.state.loading&4)){var a=Ic.get(t);if(a)var l=a.get(null);else{a=new Map,Ic.set(t,a);for(var n=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<n.length;c++){var u=n[c];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(a.set(u.dataset.precedence,u),l=u)}l&&a.set(null,l)}n=e.instance,u=n.getAttribute("data-precedence"),c=a.get(u)||l,c===l&&a.set(null,n),a.set(u,n),this.count++,l=Uc.bind(this),n.addEventListener("load",l),n.addEventListener("error",l),c?c.parentNode.insertBefore(n,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(n,t.firstChild)),e.state.loading|=4}}var Jn={$$typeof:ot,Provider:null,Consumer:null,_currentValue:B,_currentValue2:B,_threadCount:0};function bp(t,e,a,l,n,c,u,s,f){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=iu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=iu(0),this.hiddenUpdates=iu(null),this.identifierPrefix=l,this.onUncaughtError=n,this.onCaughtError=c,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=f,this.incompleteTransitions=new Map}function od(t,e,a,l,n,c,u,s,f,y,O,P){return t=new bp(t,e,a,u,f,y,O,P,s),e=1,c===!0&&(e|=24),c=se(3,null,null,e),t.current=c,c.stateNode=t,e=Iu(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:l,isDehydrated:a,cache:e},Qu(c),t}function Sd(t){return t?(t=dl,t):dl}function kd(t,e,a,l,n,c){n=Sd(n),l.context===null?l.context=n:l.pendingContext=n,l=ja(e),l.payload={element:a},c=c===void 0?null:c,c!==null&&(l.callback=c),a=pa(t,l,e),a!==null&&(le(a,t,e),un(a,t,e))}function zd(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function js(t,e){zd(t,e),(t=t.alternate)&&zd(t,e)}function Ad(t){if(t.tag===13||t.tag===31){var e=wa(t,67108864);e!==null&&le(e,t,67108864),js(t,67108864)}}function Od(t){if(t.tag===13||t.tag===31){var e=je();e=su(e);var a=wa(t,e);a!==null&&le(a,t,e),js(t,e)}}var Ec=!0;function yp(t,e,a,l){var n=H.T;H.T=null;var c=W.p;try{W.p=2,ps(t,e,a,l)}finally{W.p=c,H.T=n}}function op(t,e,a,l){var n=H.T;H.T=null;var c=W.p;try{W.p=8,ps(t,e,a,l)}finally{W.p=c,H.T=n}}function ps(t,e,a,l){if(Ec){var n=ms(l);if(n===null)ts(t,e,l,Lc,a),Md(t,l);else if(kp(n,t,e,a,l))l.stopPropagation();else if(Md(t,l),e&4&&-1<Sp.indexOf(t)){for(;n!==null;){var c=el(n);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var u=qa(c.pendingLanes);if(u!==0){var s=c;for(s.pendingLanes|=2,s.entangledLanes|=2;u;){var f=1<<31-ue(u);s.entanglements[1]|=f,u&=~f}Ze(c),(ut&6)===0&&(hc=ne()+500,On(0))}}break;case 31:case 13:s=wa(c,2),s!==null&&le(s,c,2),Tc(),js(c,2)}if(c=ms(l),c===null&&ts(t,e,l,Lc,a),c===n)break;n=c}n!==null&&l.stopPropagation()}else ts(t,e,l,null,a)}}function ms(t){return t=yu(t),bs(t)}var Lc=null;function bs(t){if(Lc=null,t=tl(t),t!==null){var e=T(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=J(e),t!==null)return t;t=null}else if(a===31){if(t=V(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Lc=t,null}function Hd(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(nj()){case vs:return 2;case Ts:return 8;case Nn:case cj:return 32;case Ws:return 268435456;default:return 32}default:return 32}}var ys=!1,Ma=null,Pa=null,ga=null,hn=new Map,vn=new Map,Ga=[],Sp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Md(t,e){switch(t){case"focusin":case"focusout":Ma=null;break;case"dragenter":case"dragleave":Pa=null;break;case"mouseover":case"mouseout":ga=null;break;case"pointerover":case"pointerout":hn.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":vn.delete(e.pointerId)}}function Tn(t,e,a,l,n,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:a,eventSystemFlags:l,nativeEvent:c,targetContainers:[n]},e!==null&&(e=el(e),e!==null&&Ad(e)),t):(t.eventSystemFlags|=l,e=t.targetContainers,n!==null&&e.indexOf(n)===-1&&e.push(n),t)}function kp(t,e,a,l,n){switch(e){case"focusin":return Ma=Tn(Ma,t,e,a,l,n),!0;case"dragenter":return Pa=Tn(Pa,t,e,a,l,n),!0;case"mouseover":return ga=Tn(ga,t,e,a,l,n),!0;case"pointerover":var c=n.pointerId;return hn.set(c,Tn(hn.get(c)||null,t,e,a,l,n)),!0;case"gotpointercapture":return c=n.pointerId,vn.set(c,Tn(vn.get(c)||null,t,e,a,l,n)),!0}return!1}function Pd(t){var e=tl(t.target);if(e!==null){var a=T(e);if(a!==null){if(e=a.tag,e===13){if(e=J(a),e!==null){t.blockedOn=e,ws(t.priority,function(){Od(a)});return}}else if(e===31){if(e=V(a),e!==null){t.blockedOn=e,ws(t.priority,function(){Od(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Qc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=ms(t.nativeEvent);if(a===null){a=t.nativeEvent;var l=new a.constructor(a.type,a);bu=l,a.target.dispatchEvent(l),bu=null}else return e=el(a),e!==null&&Ad(e),t.blockedOn=a,!1;e.shift()}return!0}function gd(t,e,a){Qc(t)&&a.delete(e)}function zp(){ys=!1,Ma!==null&&Qc(Ma)&&(Ma=null),Pa!==null&&Qc(Pa)&&(Pa=null),ga!==null&&Qc(ga)&&(ga=null),hn.forEach(gd),vn.forEach(gd)}function Fc(t,e){t.blockedOn===e&&(t.blockedOn=null,ys||(ys=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,zp)))}var Cc=null;function Gd(t){Cc!==t&&(Cc=t,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Cc===t&&(Cc=null);for(var e=0;e<t.length;e+=3){var a=t[e],l=t[e+1],n=t[e+2];if(typeof l!="function"){if(bs(l||a)===null)continue;break}var c=el(a);c!==null&&(t.splice(e,3),e-=3,mi(c,{pending:!0,data:n,method:a.method,action:l},l,n))}}))}function Zl(t){function e(f){return Fc(f,t)}Ma!==null&&Fc(Ma,t),Pa!==null&&Fc(Pa,t),ga!==null&&Fc(ga,t),hn.forEach(e),vn.forEach(e);for(var a=0;a<Ga.length;a++){var l=Ga[a];l.blockedOn===t&&(l.blockedOn=null)}for(;0<Ga.length&&(a=Ga[0],a.blockedOn===null);)Pd(a),a.blockedOn===null&&Ga.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var n=a[l],c=a[l+1],u=n[Ct]||null;if(typeof c=="function")u||Gd(a);else if(u){var s=null;if(c&&c.hasAttribute("formAction")){if(n=c,u=c[Ct]||null)s=u.formAction;else if(bs(n)!==null)continue}else s=u.action;typeof s=="function"?a[l+1]=s:(a.splice(l,3),l-=3),Gd(a)}}}function Jd(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(u){return n=u})},focusReset:"manual",scroll:"manual"})}function e(){n!==null&&(n(),n=null),l||setTimeout(a,20)}function a(){if(!l&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,n=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),n!==null&&(n(),n=null)}}}function os(t){this._internalRoot=t}_c.prototype.render=os.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(x(409));var a=e.current,l=je();kd(a,l,t,e,null,null)},_c.prototype.unmount=os.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;kd(t.current,2,null,t,null,null),Tc(),e[$a]=null}};function _c(t){this._internalRoot=t}_c.prototype.unstable_scheduleHydration=function(t){if(t){var e=Ds();t={blockedOn:null,target:t,priority:e};for(var a=0;a<Ga.length&&e!==0&&e<Ga[a].priority;a++);Ga.splice(a,0,t),a===0&&Pd(t)}};var hd=z.version;if(hd!=="19.2.6")throw Error(x(527,hd,"19.2.6"));W.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(x(188)):(t=Object.keys(t).join(","),Error(x(268,t)));return t=p(e),t=t!==null?G(t):null,t=t===null?null:t.stateNode,t};var Ap={bundleType:0,version:"19.2.6",rendererPackageName:"react-dom",currentDispatcherRef:H,reconcilerVersion:"19.2.6"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var $c=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!$c.isDisabled&&$c.supportsFiber)try{Rl=$c.inject(Ap),ce=$c}catch{}}return qn.createRoot=function(t,e){if(!A(t))throw Error(x(299));var a=!1,l="",n=Nf,c=Df,u=wf;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(n=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(u=e.onRecoverableError)),e=od(t,1,!1,null,null,a,l,null,n,c,u,Jd),t[$a]=e.current,$i(t),new os(e)},qn.hydrateRoot=function(t,e,a){if(!A(t))throw Error(x(299));var l=!1,n="",c=Nf,u=Df,s=wf,f=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(u=a.onCaughtError),a.onRecoverableError!==void 0&&(s=a.onRecoverableError),a.formState!==void 0&&(f=a.formState)),e=od(t,1,!0,e,a??null,l,n,f,c,u,s,Jd),e.context=Sd(null),a=e.current,l=je(),l=su(l),n=ja(l),n.callback=null,pa(a,n,l),a=l,e.current.lanes=a,Bl(e,a),Ze(e),t[$a]=e.current,$i(t),new _c(e)},qn.version="19.2.6",qn}var Rd;function Tp(){if(Rd)return zs.exports;Rd=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(z){console.error(z)}}return r(),zs.exports=vp(),zs.exports}var Wp=Tp();
const Vt = {
    closed: {
      id: "closed",
      hex: "#ef5da8",
      bg: "bg-[#ef5da8]",
      bgLight: "bg-[#fdeaf3]",
      bgSoft: "bg-[#fbd4e6]",
      border: "border-[#ef5da8]",
      text: "text-[#d43d87]",
      ring: "ring-[#ef5da8]",
      grad: "from-[#f78bc3] to-[#e0409a]",
      dot: "bg-[#ef5da8]",
      chip: "bg-[#ef5da8]",
      on: "text-white",
      solid: "#a01558",
      solidClass: "bg-[#d43d87]"
    },
    magic: {
      id: "magic",
      hex: "#57b65a",
      bg: "bg-[#57b65a]",
      bgLight: "bg-[#e9f7ea]",
      bgSoft: "bg-[#d2f0d4]",
      border: "border-[#57b65a]",
      text: "text-[#3a8f3d]",
      ring: "ring-[#57b65a]",
      grad: "from-[#8ed68f] to-[#4aa24e]",
      dot: "bg-[#57b65a]",
      chip: "bg-[#57b65a]",
      on: "text-white",
      solid: "#2a6b2d",
      solidClass: "bg-[#3a8f3d]"
    },
    ir: {
      id: "ir",
      hex: "#f0a32e",
      bg: "bg-[#f0a32e]",
      bgLight: "bg-[#fff4de]",
      bgSoft: "bg-[#ffe8b8]",
      border: "border-[#f0a32e]",
      text: "text-[#a06800]",
      ring: "ring-[#f0a32e]",
      grad: "from-[#ffc53d] to-[#eb9310]",
      dot: "bg-[#f0a32e]",
      chip: "bg-[#f0a32e]",
      on: "text-white",
      solid: "#a06800",
      solidClass: "bg-[#a06800]"
    },
    ire: {
      id: "ire",
      hex: "#4c9be8",
      bg: "bg-[#4c9be8]",
      bgLight: "bg-[#e8f2fd]",
      bgSoft: "bg-[#cfe5fa]",
      border: "border-[#4c9be8]",
      text: "text-[#2f7cc7]",
      ring: "ring-[#4c9be8]",
      grad: "from-[#82bdf2] to-[#3a86d0]",
      dot: "bg-[#4c9be8]",
      chip: "bg-[#4c9be8]",
      on: "text-white",
      solid: "#1a5f9c",
      solidClass: "bg-[#2f7cc7]"
    }
  },
  Xt = [{
    id: "closed",
    number: 1,
    title: "Закрытый слог",
    maskName: "Короткая I",
    pattern: "i + согл.",
    sound: "[ɪ]",
    soundWord: "короткая I «пищит», как в pig",
    signWord: "PIG",
    signEmoji: "🐷",
    ruleShort: "Справа от I — согласная и стоп. I читается коротко: [ɪ], «пищит».",
    ruleDetail: "Слог закрыт согласной: после I идёт согласная буква, и слово (или слог) на ней заканчивается. Тогда I звучит коротко — [ɪ]. Пример: pig, sit, milk, hill.",
    neighborHint: "согласная и стоп",
    examples: ["pig", "sit", "milk", "hill", "win", "list", "mill", "will"],
    yTwin: "Y в середине играет ту же маску: gym, system"
  }, {
    id: "magic",
    number: 2,
    title: "Magic E (открытый)",
    maskName: "I говорит имя",
    pattern: "i_e",
    sound: "[aɪ]",
    soundWord: "I «тянется как резинка», как в fine",
    signWord: "FINE",
    signEmoji: "🌞",
    ruleShort: "На конце слова немая E. I говорит своё имя: [aɪ], «тянется как резинка».",
    ruleDetail: "После I идёт согласная, а за ней — немая E на конце слова. Волшебная E молчит, но заставляет I назвать своё имя — [aɪ]. Пример: fine, kite, like, bike.",
    neighborHint: "e на конце",
    examples: ["fine", "kite", "like", "bike", "line", "nice", "life", "Mike"],
    yTwin: "Y на конце короткого слова — та же маска: sky, my, bye"
  }, {
    id: "ir",
    number: 3,
    title: "Слог с R",
    maskName: "Маска IR",
    pattern: "ir",
    sound: "[ɜː]",
    soundWord: "IR звучит как долгое «ё» без губ, как в shirt",
    signWord: "SHIRT",
    signEmoji: "👕",
    ruleShort: "Справа от I — буква R и стоп. Пара IR читается одним звуком [ɜː].",
    ruleDetail: "После I стоит R, и дальше нет гласной. I и R сливаются в один долгий звук [ɜː]. Пример: shirt, girl, skirt, Sir.",
    neighborHint: "r и стоп",
    examples: ["shirt", "girl", "skirt", "Sir", "first", "third", "birthday", "dirty"],
    yTwin: "Y с R — та же маска: Byrd"
  }, {
    id: "ire",
    number: 4,
    title: "Слог с R + E",
    maskName: "Маска IRE",
    pattern: "ire",
    sound: "[aɪə]",
    soundWord: "IRE скользит «ай-э», как в hire",
    signWord: "HIRE",
    signEmoji: "🤝",
    ruleShort: "После I идёт R, а за ней — немая E. Тройка IRE читается [aɪə].",
    ruleDetail: "После I стоит R, а на конце слова — немая E. Получается скользящий звук [aɪə]: «ай-э» слитно. Пример: hire, fire, tire, wire.",
    neighborHint: "r + e",
    examples: ["hire", "fire", "tire", "wire", "mire", "spire"]
  }],
  Qd = [{
    id: "y-end",
    mask: "magic",
    where: "Y на конце короткого слова",
    sound: "[aɪ]",
    examples: ["sky", "my", "bye", "fly", "cry"],
    twin: "kite"
  }, {
    id: "y-mid",
    mask: "closed",
    where: "Y в закрытом слоге / в середине",
    sound: "[ɪ]",
    examples: ["gym", "system", "myth", "lyric"],
    twin: "pig"
  }, {
    id: "y-r",
    mask: "ir",
    where: "Y с R",
    sound: "[ɜː]",
    examples: ["Byrd"],
    twin: "shirt"
  }],
  tu = [{
    word: "fine",
    type: "magic",
    neighbor: "n…e — немая e на конце",
    hiStart: 1,
    hiLen: 3
  }, {
    word: "pig",
    type: "closed",
    neighbor: "g — согласная и стоп",
    hiStart: 1,
    hiLen: 2
  }, {
    word: "shirt",
    type: "ir",
    neighbor: "r и стоп",
    hiStart: 2,
    hiLen: 2
  }, {
    word: "hire",
    type: "ire",
    neighbor: "r + немая e",
    hiStart: 1,
    hiLen: 3
  }],
  Ms = [{
    word: "kite",
    type: "magic"
  }, {
    word: "sit",
    type: "closed"
  }, {
    word: "shirt",
    type: "ir"
  }, {
    word: "hire",
    type: "ire"
  }, {
    word: "milk",
    type: "closed"
  }, {
    word: "fine",
    type: "magic"
  }, {
    word: "girl",
    type: "ir"
  }, {
    word: "tire",
    type: "ire"
  }, {
    word: "hill",
    type: "closed"
  }, {
    word: "like",
    type: "magic"
  }, {
    word: "skirt",
    type: "ir"
  }, {
    word: "fire",
    type: "ire"
  }, {
    word: "win",
    type: "closed"
  }, {
    word: "bike",
    type: "magic"
  }, {
    word: "Sir",
    type: "ir"
  }, {
    word: "wire",
    type: "ire"
  }],
  Nl = [{
    word: "my",
    mask: "magic",
    twin: "kite"
  }, {
    word: "sky",
    mask: "magic",
    twin: "kite"
  }, {
    word: "bye",
    mask: "magic",
    twin: "kite"
  }, {
    word: "gym",
    mask: "closed",
    twin: "pig"
  }, {
    word: "system",
    mask: "closed",
    twin: "pig"
  }, {
    word: "Byrd",
    mask: "ir",
    twin: "shirt"
  }],
  Yd = [{
    twin: "kite",
    mask: "magic",
    label: "как в kite [aɪ]"
  }, {
    twin: "pig",
    mask: "closed",
    label: "как в pig [ɪ]"
  }, {
    twin: "shirt",
    mask: "ir",
    label: "как в shirt [ɜː]"
  }],
  ha = [{
    word: "sit",
    type: "closed"
  }, {
    word: "fine",
    type: "magic"
  }, {
    word: "shirt",
    type: "ir"
  }, {
    word: "hire",
    type: "ire"
  }, {
    word: "hill",
    type: "closed"
  }, {
    word: "kite",
    type: "magic"
  }, {
    word: "girl",
    type: "ir"
  }, {
    word: "fire",
    type: "ire"
  }],
  qp = {
    a: {
      id: "a",
      label: "a)",
      words: ["time", "sky", "pretty", "like", "tiger"],
      oddIndex: 2,
      reason: "в «pretty» Y на конце, но без ударения — читается [i], а не как имя I."
    },
    b: {
      id: "b",
      label: "b)",
      words: ["fish", "gym", "swim", "bird", "system"],
      oddIndex: 3,
      reason: "«bird» — маска IR [ɜː] среди коротких [ɪ]."
    },
    c: {
      id: "c",
      label: "c)",
      words: ["shirt", "milk", "Byrd", "dirty", "third"],
      oddIndex: 1,
      reason: "«milk» — короткая I [ɪ], все остальные — маска IR [ɜː]."
    },
    f: {
      id: "f",
      label: "f)",
      words: ["yes", "yard", "bye", "yell", "you"],
      oddIndex: 2,
      reason: "в «bye» Y — гласная, играет имя I [aɪ]; в остальных словах y — согласный звук в начале."
    }
  },
  Bd = [{
    id: "A",
    title: "Путь А · «Пищит или тянется»",
    subtitle: "Бьём pig / fine и Y на конце: sky против pretty.",
    rows: ["a", "f"],
    tail: [{
      word: "line",
      type: "magic"
    }, {
      word: "nice",
      type: "magic"
    }, {
      word: "list",
      type: "closed"
    }, {
      word: "hike",
      type: "magic"
    }]
  }, {
    id: "B",
    title: "Путь B · «Маски с R»",
    subtitle: "Бьём shirt / hire и двойника Byrd.",
    rows: ["c", "b"],
    tail: [{
      word: "tire",
      type: "ire"
    }, {
      word: "wire",
      type: "ire"
    }, {
      word: "skirt",
      type: "ir"
    }, {
      word: "Sir",
      type: "ir"
    }]
  }],
  Vp = [{
    id: "fm-1",
    sentence: "The pig sits on the hill.",
    target: "pig",
    type: "closed",
    translation: "Поросёнок сидит на холме."
  }, {
    id: "fm-2",
    sentence: "Mike likes his bike.",
    target: "Mike",
    type: "magic",
    translation: "Майк любит свой велосипед."
  }, {
    id: "fm-3",
    sentence: "Her shirt is fine.",
    target: "shirt",
    type: "ir",
    translation: "Её рубашка отличная."
  }, {
    id: "fm-4",
    sentence: "Dad will hire a car.",
    target: "hire",
    type: "ire",
    translation: "Папа возьмёт машину напрокат."
  }, {
    id: "fm-5",
    sentence: "My kite is in the sky.",
    target: "sky",
    type: "magic",
    translation: "Мой воздушный змей в небе."
  }, {
    id: "fm-6",
    sentence: "Tim swims at the gym.",
    target: "gym",
    type: "closed",
    translation: "Тим плавает в спортзале."
  }],
  Zp = [{
    id: "hw-1",
    sentence: "Bill will sit on the hill.",
    target: "hill",
    type: "closed",
    translation: "Билл посидит на холме."
  }, {
    id: "hw-2",
    sentence: "I like my white kite.",
    target: "kite",
    type: "magic",
    translation: "Мне нравится мой белый воздушный змей."
  }, {
    id: "hw-3",
    sentence: "The girl has a dirty skirt.",
    target: "skirt",
    type: "ir",
    translation: "У девочки грязная юбка."
  }, {
    id: "hw-4",
    sentence: "The tire is flat.",
    target: "tire",
    type: "ire",
    translation: "Шина спущена."
  }, {
    id: "hw-5",
    sentence: "We fly in the sky.",
    target: "fly",
    type: "magic",
    translation: "Мы летим в небе."
  }, {
    id: "hw-6",
    sentence: "This gym has a good system.",
    target: "system",
    type: "closed",
    translation: "В этом спортзале хорошая система."
  }, {
    id: "hw-7",
    sentence: "Sir, your shirt is nice!",
    target: "shirt",
    type: "ir",
    translation: "Сэр, ваша рубашка красивая!"
  }, {
    id: "hw-8",
    sentence: "Look at the fire!",
    target: "fire",
    type: "ire",
    translation: "Посмотри на огонь!"
  }],
  Kd = [{
    id: "g1",
    word: "kite",
    type: "magic"
  }, {
    id: "g2",
    word: "sky",
    type: "magic"
  }, {
    id: "g3",
    word: "pig",
    type: "closed"
  }, {
    id: "g4",
    word: "gym",
    type: "closed"
  }, {
    id: "g5",
    word: "shirt",
    type: "ir"
  }, {
    id: "g6",
    word: "Byrd",
    type: "ir"
  }, {
    id: "g7",
    word: "hire",
    type: "ire"
  }, {
    id: "g8",
    word: "fire",
    type: "ire"
  }],
  Ud = [{
    id: "hero",
    label: "Дело",
    icon: "🕵️"
  }, {
    id: "rules",
    label: "Досье",
    icon: "📖"
  }, {
    id: "masks",
    label: "Маски I",
    icon: "🎭"
  }, {
    id: "clues",
    label: "Улики",
    icon: "🧺"
  }, {
    id: "twin",
    label: "Двойник Y",
    icon: "🪞"
  }, {
    id: "garden",
    label: "Сад",
    icon: "🌱"
  }, {
    id: "spy",
    label: "Шпионы",
    icon: "🔦"
  }, {
    id: "game",
    label: "Игра",
    icon: "🎲"
  }, {
    id: "final",
    label: "Финал",
    icon: "🚪"
  }, {
    id: "homework",
    label: "Домашка",
    icon: "🏡"
  }];

const TCK = "tutorcall-letter-iy-twin-v1";
const TCCODE = "IY-TWIN-KALITKA";
function TCload() {
  try {
    const S = window.localStorage.getItem(TCK);
    return S ? JSON.parse(S) : {}
  } catch {
    return {}
  }
}
function TCsave(S) {
  try {
    window.localStorage.setItem(TCK, JSON.stringify(S))
  } catch {}
}
function aa(r, z) {
  try {
    const S = TCload();
    return Object.prototype.hasOwnProperty.call(S, r) ? S[r] : z
  } catch {
    return z
  }
}
const Id = 6,
  Xd = 16;

function Ed() {
  const r = aa("letterIY_masks", {
      checked: !1
    }),
    z = aa("letterIY_clues", {
      done: [],
      mistakes: 0
    }),
    S = aa("letterIY_twin", {
      checked: !1
    }),
    x = aa("letterIY_garden", {
      checked: !1
    }),
    A = aa("letterIY_spy", {
      checked: !1
    }),
    T = aa("letterIY_final", {
      checked: !1
    }),
    J = aa("letterIY_game_completed", !1),
    V = aa("letterIY_homework_exercise", {
      checked: !1
    }),
    h = aa("letterIY_hw_checklist", {}),
    p = Object.values(h).filter(Boolean).length,
    G = z.done.length >= Xd,
    v = [r.checked ? 1 : 0, G ? 1 : z.done.length / Xd, S.checked ? 1 : 0, x.checked ? 1 : 0, A.checked ? 1 : 0, J ? 1 : 0, T.checked ? 1 : 0, (V.checked ? .5 : 0) + p / Id * .5];
  return {
    percent: Math.round(v.reduce((K, Q) => K + Q, 0) / v.length * 100),
    steps: {
      masks: r.checked,
      clues: G,
      twin: S.checked,
      garden: x.checked,
      spy: A.checked,
      game: J,
      final: T.checked,
      homework: V.checked && p === Id
    }
  }
}

function Fd() {
  const [r, z] = pt.useState(Ed);
  return pt.useEffect(() => {
    const S = () => z(Ed());
    S();
    const x = setInterval(S, 700);
    return window.addEventListener("focus", S), document.addEventListener("visibilitychange", S), () => {
      clearInterval(x), window.removeEventListener("focus", S), document.removeEventListener("visibilitychange", S)
    }
  }, []), r
}

function TClive(r, z) {
  const [S, x] = pt.useState(() => aa(r, z));
  return pt.useEffect(() => {
    const A = (T) => { if (!T || !T.detail || T.detail === r) x(aa(r, z)) };
    return window.addEventListener("tcstore", A), () => window.removeEventListener("tcstore", A)
  }, [r]), S
}

function TCfinalItems() {
  const ids = Vp.map((e) => e.id), types = Vp.map((e) => e.type).join();
  const ok = (o) => Array.isArray(o) && o.length === ids.length && ids.every((d) => o.includes(d));
  const A = TCload();
  let o = A.__finalOrder;
  if (!ok(o)) {
    let g = 0;
    do {
      o = ids.slice();
      for (let k = o.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [o[k], o[j]] = [o[j], o[k]] }
      g++
    } while (g < 500 && (o.some((d, k) => d === ids[k]) || o.map((d) => Vp.find((e) => e.id === d).type).join() === types));
    A.__finalOrder = o, TCsave(A)
  }
  return o.map((d) => Vp.find((e) => e.id === d))
}

function Np() {
  if (!window.confirm("Начать урок заново? Весь прогресс по делу «I / Y» будет удалён, карточки перемешаются, озвучка остановится.")) return;
  try {
    window.speechSynthesis && window.speechSynthesis.cancel()
  } catch {}
  try {
    window.localStorage.removeItem(TCK)
  } catch {}
  window.location.reload()
}

function Dp() {
  const r = Fd(),
    [z, S] = pt.useState(!1),
    [x, A] = pt.useState(!1);
  pt.useEffect(() => {
    const J = () => A(window.scrollY > 12);
    return J(), window.addEventListener("scroll", J), () => window.removeEventListener("scroll", J)
  }, []);

  function T(J) {
    S(!1), document.getElementById(J)?.scrollIntoView({
      behavior: "smooth"
    })
  }
  return i.jsxs("header", {
    className: `sticky top-0 z-40 border-b-[3px] border-[#2b2274] transition-colors ${x?"bg-[#fbf6e6]":"bg-[#c7eaf5]"}`,
    children: [i.jsxs("div", {
      className: "mx-auto flex max-w-6xl items-center gap-3 px-4 py-2 sm:px-6 lg:px-8",
      children: [i.jsxs("button", {
        onClick: () => T("hero"),
        className: "flex shrink-0 items-center gap-2 font-display text-lg font-700 uppercase tracking-[0.08em] text-[#2b2274]",
        children: [i.jsx("span", {
          className: "flex h-9 w-9 items-center justify-center rounded-md border-[3px] border-[#2b2274] bg-[#ffd23f] text-sm shadow-[3px_3px_0_#2b2274]",
          children: "I·Y"
        }), i.jsx("span", {
          className: "hidden sm:inline",
          children: "Дело «I / Y»"
        })]
      }), i.jsx("nav", {
        className: "ml-2 hidden flex-1 items-center gap-1 overflow-x-auto lg:flex",
        children: Ud.map(J => i.jsxs("button", {
          onClick: () => T(J.id),
          className: "flex shrink-0 items-center gap-1 rounded-md border-2 border-transparent px-2.5 py-1.5 text-sm font-700 text-[#2b2274]/80 transition hover:border-[#2b2274] hover:bg-[#ffd23f] hover:text-[#2b2274]",
          children: [i.jsx("span", {
            children: J.icon
          }), J.label]
        }, J.id))
      }), i.jsxs("div", {
        className: "ml-auto flex items-center gap-2",
        children: [i.jsxs("div", {
          className: "hidden items-center gap-2 sm:flex",
          children: [i.jsx("div", {
            className: "h-3 w-24 overflow-hidden rounded-full border-2 border-[#2b2274] bg-white",
            children: i.jsx("div", {
              className: "h-full bg-[#ef5da8] transition-all duration-500",
              style: {
                width: `${r.percent}%`
              }
            })
          }), i.jsxs("span", {
            className: "font-display text-xs font-700 uppercase tracking-[0.14em] text-[#2b2274]",
            children: [r.percent, "%"]
          })]
        }), i.jsx("button", {
          type: "button",
          onClick: Np,
          title: "Начать заново",
          "aria-label": "Начать заново",
          className: "hidden shrink-0 items-center justify-center rounded-md border-2 border-[#2b2274] bg-white px-2 py-1 font-display text-[10px] font-700 uppercase tracking-[0.08em] text-[#2b2274] transition hover:bg-[#ef5da8] hover:text-white sm:flex",
          children: "↺ Начать заново"
        }), i.jsx("button", {
          onClick: () => S(J => !J),
          "aria-label": "Меню",
          className: "flex h-9 w-9 items-center justify-center rounded-md border-[3px] border-[#2b2274] bg-[#ffd23f] text-lg text-[#2b2274] shadow-[3px_3px_0_#2b2274] lg:hidden",
          children: z ? "✕" : "☰"
        })]
      })]
    }), z && i.jsxs("div", {
      className: "border-t-[3px] border-[#2b2274] bg-[#fbf6e6] px-4 py-3 lg:hidden",
      children: [i.jsxs("div", {
        className: "mb-3 flex items-center gap-2",
        children: [i.jsx("div", {
          className: "h-3 flex-1 overflow-hidden rounded-full border-2 border-[#2b2274] bg-white",
          children: i.jsx("div", {
            className: "h-full bg-[#ef5da8]",
            style: {
              width: `${r.percent}%`
            }
          })
        }), i.jsxs("span", {
          className: "font-display text-xs font-700 uppercase tracking-[0.14em] text-[#2b2274]",
          children: [r.percent, "%"]
        })]
      }), i.jsx("button", {
        type: "button",
        onClick: () => {
          S(!1), Np()
        },
        className: "mb-3 w-full rounded-md border-2 border-[#2b2274] bg-white px-3 py-2 text-left text-sm font-700 text-[#2b2274] shadow-[2px_2px_0_#2b2274]",
        children: "↺ Начать заново"
      }), i.jsx("div", {
        className: "grid grid-cols-2 gap-2",
        children: Ud.map(J => i.jsxs("button", {
          onClick: () => T(J.id),
          className: "flex items-center gap-2 rounded-md border-2 border-[#2b2274] bg-white px-3 py-2 text-sm font-700 text-[#2b2274] shadow-[2px_2px_0_#2b2274]",
          children: [i.jsx("span", {
            children: J.icon
          }), J.label]
        }, J.id))
      })]
    })]
  })
}
const wp="images/hero.webp";
function va({
  children: r,
  className: z = "",
  tone: S = "cream"
}) {
  const x = {
    cream: "bg-[#fbf6e6]",
    olive: "bg-[#cbd88f]",
    white: "bg-white",
    ink: "bg-[#2b2274] text-white"
  };
  return i.jsx("div", {
    className: `ink rounded-[18px] pop ${x[S]} ${z}`,
    children: r
  })
}

function Rp({
  children: r,
  className: z = ""
}) {
  return i.jsx("div", {
    className: `relative inline-block anim-floaty ${z}`,
    children: i.jsx("div", {
      className: "burst bg-[#ffd23f] px-9 py-8 sm:px-12 sm:py-10",
      children: i.jsx("div", {
        className: "flex h-full items-center justify-center text-center",
        children: r
      })
    })
  })
}

function na({
  children: r,
  color: z = "#2b2274"
}) {
  return i.jsx("span", {
    style: {
      backgroundColor: z
    },
    className: "inline-block -rotate-2 rounded-md border-[3px] border-[#2b2274] px-3 py-1 font-display text-xs font-600 uppercase tracking-[0.18em] text-white pop-sm",
    children: r
  })
}

function he({
  children: r,
  className: z = ""
}) {
  return i.jsx("h2", {
    className: `font-display text-3xl font-700 uppercase leading-[0.95] tracking-[0.02em] text-[#2b2274] sm:text-5xl ${z}`,
    children: r
  })
}

function Cd({
  className: r = ""
}) {
  return i.jsx("div", {
    role: "img",
    "aria-label": "Детектив Стеф с лупой и тетрадью WORD STUDY",
    className: `bg-no-repeat ${r}`,
    style: {
      backgroundImage: `url(${wp})`,
      backgroundSize: "auto 260%",
      backgroundPosition: "22% 62%"
    }
  })
}

function la({
  word: r,
  type: z,
  emoji: S,
  className: x = "",
  size: A = "md"
}) {
  const T = Vt[z],
    J = A === "lg" ? {
      sign: "px-5 pt-3 pb-4",
      word: "text-2xl sm:text-3xl",
      emoji: "text-4xl sm:text-5xl",
      stick: "h-10 w-3"
    } : A === "sm" ? {
      sign: "px-2.5 pt-1.5 pb-2",
      word: "text-sm",
      emoji: "text-xl",
      stick: "h-5 w-2"
    } : {
      sign: "px-4 pt-2 pb-3",
      word: "text-xl",
      emoji: "text-3xl",
      stick: "h-8 w-2.5"
    };
  return i.jsxs("div", {
    className: `flex flex-col items-center ${x}`,
    children: [i.jsxs("div", {
      className: `ink relative flex flex-col items-center gap-1 rounded-xl ${J.sign} pop-sm`,
      style: {
        backgroundColor: T.hex
      },
      children: [i.jsx("span", {
        className: "absolute -top-1.5 left-2 h-2 w-2 rounded-full border border-[#2b2274] bg-[#ffd23f]"
      }), i.jsx("span", {
        className: "absolute -top-1.5 right-2 h-2 w-2 rounded-full border border-[#2b2274] bg-[#ffd23f]"
      }), i.jsx("span", {
        className: `font-display ${J.word} font-700 uppercase tracking-[0.08em] text-[#1b1b2a]`,
        style: {
          textShadow: "1px 1px 0 rgba(255,255,255,0.35)"
        },
        children: r
      }), i.jsx("span", {
        className: J.emoji,
        "aria-hidden": "true",
        children: S
      })]
    }), i.jsx("div", {
      className: `${J.stick} rounded-b-md border-x-[3px] border-b-[3px] border-[#2b2274] bg-[#a3742c]`
    })]
  })
}

function Dl({
  letter: r,
  className: z = "",
  mask: S = !1
}) {
  return i.jsxs("div", {
    className: `relative inline-flex flex-col items-center ${z}`,
    children: [i.jsx("span", {
      className: "relative select-none font-display font-700 leading-none text-[#ffc53d]",
      style: {
        fontSize: "1em",
        WebkitTextStroke: "0.045em #2b2274",
        textShadow: "0.07em 0.07em 0 #e8901a, 0.1em 0.1em 0 #2b2274"
      },
      "aria-hidden": "true",
      children: r
    }), i.jsxs("span", {
      className: "pointer-events-none absolute left-1/2 top-[52%] flex -translate-x-1/2 flex-col items-center",
      "aria-hidden": "true",
      children: [S && i.jsx("span", {
        className: "mb-[0.02em] block h-[0.13em] w-[0.52em] rounded-full border-[0.02em] border-[#2b2274] bg-[#2b2274]/85"
      }), i.jsxs("span", {
        className: "flex gap-[0.14em]",
        children: [i.jsx("span", {
          className: `block h-[0.075em] w-[0.075em] rounded-full ${S?"bg-white":"bg-[#2b2274]"} ${S?"-mt-[0.11em]":""}`
        }), i.jsx("span", {
          className: `block h-[0.075em] w-[0.075em] rounded-full ${S?"bg-white":"bg-[#2b2274]"} ${S?"-mt-[0.11em]":""}`
        })]
      }), i.jsx("span", {
        className: "mt-[0.035em] block h-[0.05em] w-[0.16em] rounded-b-full border-b-[0.035em] border-[#2b2274]"
      })]
    })]
  })
}

function _d({
  open: r = !1,
  className: z = ""
}) {
  return i.jsxs("svg", {
    viewBox: "0 0 200 170",
    className: z,
    role: "img",
    "aria-label": r ? "Калитка I/Y открыта" : "Калитка I/Y на замке",
    children: [i.jsx("ellipse", {
      cx: "24",
      cy: "150",
      rx: "34",
      ry: "26",
      fill: "#57b65a",
      stroke: "#2b2274",
      strokeWidth: "4"
    }), i.jsx("ellipse", {
      cx: "176",
      cy: "150",
      rx: "34",
      ry: "26",
      fill: "#57b65a",
      stroke: "#2b2274",
      strokeWidth: "4"
    }), i.jsx("circle", {
      cx: "30",
      cy: "128",
      r: "6",
      fill: "#ef5da8",
      stroke: "#2b2274",
      strokeWidth: "2.5"
    }), i.jsx("circle", {
      cx: "172",
      cy: "126",
      r: "6",
      fill: "#4c9be8",
      stroke: "#2b2274",
      strokeWidth: "2.5"
    }), i.jsx("path", {
      d: "M40 165 V72 Q100 8 160 72 V165",
      fill: "#c98f45",
      stroke: "#2b2274",
      strokeWidth: "5"
    }), [62, 84, 106, 128].map(S => i.jsx("line", {
      x1: S,
      y1: S === 84 || S === 106 ? 30 : 44,
      x2: S,
      y2: 160,
      stroke: "#2b2274",
      strokeWidth: "3",
      opacity: "0.55"
    }, S)), i.jsx("text", {
      x: "78",
      y: "70",
      fontFamily: "Oswald, sans-serif",
      fontWeight: "700",
      fontSize: "30",
      fill: "#ffd23f",
      stroke: "#2b2274",
      strokeWidth: "1.5",
      children: "I"
    }), i.jsx("text", {
      x: "102",
      y: "70",
      fontFamily: "Oswald, sans-serif",
      fontWeight: "700",
      fontSize: "30",
      fill: "#ffd23f",
      stroke: "#2b2274",
      strokeWidth: "1.5",
      children: "Y"
    }), r ? i.jsxs(i.Fragment, {
      children: [i.jsx("path", {
        d: "M100 165 V34",
        stroke: "#2b2274",
        strokeWidth: "4"
      }), i.jsx("path", {
        d: "M100 96 L152 78 L152 120 Z",
        fill: "#ffd23f",
        opacity: "0.85",
        stroke: "#2b2274",
        strokeWidth: "3"
      }), i.jsx("circle", {
        cx: "92",
        cy: "104",
        r: "6",
        fill: "#ffd23f",
        stroke: "#2b2274",
        strokeWidth: "3"
      })]
    }) : i.jsxs(i.Fragment, {
      children: [i.jsx("rect", {
        x: "84",
        y: "96",
        width: "32",
        height: "26",
        rx: "6",
        fill: "#8f6a1d",
        stroke: "#2b2274",
        strokeWidth: "4"
      }), i.jsx("path", {
        d: "M91 96 v-8 a9 9 0 0 1 18 0 v8",
        fill: "none",
        stroke: "#2b2274",
        strokeWidth: "5"
      }), i.jsx("circle", {
        cx: "100",
        cy: "108",
        r: "4",
        fill: "#2b2274"
      })]
    })]
  })
}

function Yp({
  children: r,
  className: z = ""
}) {
  return i.jsx("span", {
    className: `inline-block -rotate-6 rounded-lg border-4 border-[#d43d87] px-4 py-2 font-display text-xl font-700 uppercase tracking-[0.14em] text-[#d43d87] sm:text-2xl ${z}`,
    style: {
      boxShadow: "0 0 0 2px rgba(212,61,135,0.25) inset"
    },
    children: r
  })
}

function Bp({
  onStart: r
}) {
  const S = Fd().steps,
    x = [{
      icon: "🎭",
      label: "4 маски I",
      done: S.masks
    }, {
      icon: "🧺",
      label: "Улики",
      done: S.clues
    }, {
      icon: "🪞",
      label: "Двойник Y",
      done: S.twin
    }, {
      icon: "🌱",
      label: "Грядки",
      done: S.garden
    }, {
      icon: "🗝️",
      label: "Ключ",
      done: S.spy
    }, {
      icon: "🚪",
      label: "Калитка",
      done: S.final
    }];
  return i.jsx("section", {
    id: "hero",
    className: "relative overflow-hidden pb-14 pt-8 sm:pt-12",
    children: i.jsxs("div", {
      className: "mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:px-8",
      children: [i.jsxs("div", {
        children: [i.jsx(Rp, {
          className: "max-w-[22rem]",
          children: i.jsxs("p", {
            className: "font-display text-sm font-700 uppercase leading-[1.25] tracking-[0.04em] text-[#2b2274] sm:text-base",
            children: ["Слогопут перепутал", i.jsx("br", {}), "две грядки сразу!", i.jsx("br", {}), i.jsx("span", {
              className: "text-base tracking-[0.12em] sm:text-lg",
              children: "ENGLISHLAND"
            })]
          })
        }), i.jsxs(he, {
          className: "mt-6",
          children: ["Дело «", i.jsx("span", {
            className: "text-[#d43d87]",
            children: "I / Y"
          }), "»:", i.jsx("br", {}), "буква и её двойник"]
        }), i.jsxs("p", {
          className: "mt-5 max-w-md text-base leading-relaxed text-[#1b1b2a]/80",
          children: ["Y притворяется, что она «не про это дело». Стеф уже знает: Y часто играет ту же роль, что I. Ты — ", i.jsx("b", {
            className: "text-[#2b2274]",
            children: "младший детектив"
          }), ". Не повторяй список — смотри: ", i.jsx("b", {
            className: "text-[#2b2274]",
            children: "кто справа от I? где стоит Y? какая маска?"
          })]
        }), i.jsxs("p", {
          className: "mt-3 max-w-md text-sm leading-relaxed text-[#1b1b2a]",
          children: ["Цель: смотреть на соседа справа от I и узнавать четыре маски — закрытый слог [ɪ], Magic E [aɪ], IR [ɜː], IRE [aɪə] — и видеть, когда двойник Y берёт ту же маску. Собери 4 маски I, поймай 3 маски Y и выгони шпионов. В конце, когда калитка откроется, появится код для учителя."]
        }), i.jsxs("div", {
          className: "mt-6 flex flex-wrap items-center gap-4",
          children: [i.jsx("button", {
            type: "button",
            onClick: r,
            className: "rounded-xl border-[3px] border-[#2b2274] bg-[#d43d87] px-7 py-3 font-display text-lg font-700 uppercase tracking-[0.08em] text-white pop transition hover:-translate-y-1 hover:shadow-[10px_10px_0_#2b2274] active:translate-y-0 active:shadow-[4px_4px_0_#2b2274]",
            children: "Дальше: открыть дело"
          }), i.jsxs("p", {
            className: "font-hand text-xl font-700 leading-tight text-[#4a3fa0]",
            children: ["«I не меняется просто так.", i.jsx("br", {}), "Меняются соседи!»"]
          })]
        }), i.jsx("div", {
          className: "dots-ink mt-6 flex max-w-lg flex-wrap items-center gap-2 rounded-[14px] border-[3px] border-[#2b2274] bg-[#fbf6e6] px-3 py-2.5 pop-sm",
          children: x.map(A => i.jsxs("span", {
            className: `flex items-center gap-1.5 rounded-md border-2 border-[#2b2274] px-2 py-1 font-display text-[10px] font-600 uppercase tracking-[0.1em] transition ${A.done?"bg-[#ffd23f] text-[#2b2274]":"bg-white text-[#2b2274]"}`,
            title: A.done ? "Готово" : "Ещё впереди",
            children: [i.jsx("span", {
              className: A.done ? "" : "",
              children: A.icon
            }), A.label, A.done && " ✓"]
          }, A.label))
        })]
      }), i.jsxs(va, {
        className: "overflow-hidden p-2",
        tone: "white",
        children: [i.jsxs("div", {
          className: "halftone relative overflow-hidden rounded-[10px] bg-gradient-to-b from-[#ffe9b3] via-[#ffd98a] to-[#9fd08a] px-3 pb-3 pt-4",
          children: [i.jsx("div", {
            className: "rays absolute inset-[-30%]",
            "aria-hidden": "true"
          }), i.jsxs("div", {
            className: "relative flex items-end justify-between gap-2",
            children: [i.jsx(Cd, {
              className: "h-52 w-32 shrink-0 sm:h-64 sm:w-40"
            }), i.jsxs("div", {
              className: "flex items-end gap-1 pb-2 sm:gap-2",
              children: [i.jsx(Dl, {
                letter: "I",
                className: "text-[7rem] sm:text-[9rem]"
              }), i.jsx(Dl, {
                letter: "Y",
                mask: !0,
                className: "text-[6rem] sm:text-[7.5rem]"
              })]
            }), i.jsx(_d, {
              className: "hidden w-28 shrink-0 sm:block"
            })]
          }), i.jsxs("div", {
            className: "relative mt-1 grid grid-cols-4 items-end gap-1.5 sm:gap-3",
            children: [i.jsx(la, {
              word: "PIG",
              type: "closed",
              emoji: "🐷",
              size: "sm",
              className: "sm:hidden"
            }), i.jsx(la, {
              word: "FINE",
              type: "magic",
              emoji: "🌞",
              size: "sm",
              className: "sm:hidden"
            }), i.jsx(la, {
              word: "SHIRT",
              type: "ir",
              emoji: "👕",
              size: "sm",
              className: "sm:hidden"
            }), i.jsx(la, {
              word: "HIRE",
              type: "ire",
              emoji: "🤝",
              size: "sm",
              className: "sm:hidden"
            }), i.jsx(la, {
              word: "PIG",
              type: "closed",
              emoji: "🐷",
              className: "hidden sm:flex"
            }), i.jsx(la, {
              word: "FINE",
              type: "magic",
              emoji: "🌞",
              className: "hidden sm:flex"
            }), i.jsx(la, {
              word: "SHIRT",
              type: "ir",
              emoji: "👕",
              className: "hidden sm:flex"
            }), i.jsx(la, {
              word: "HIRE",
              type: "ire",
              emoji: "🤝",
              className: "hidden sm:flex"
            })]
          })]
        }), i.jsxs("div", {
          className: "dots-ink flex items-center justify-between gap-2 px-2 pb-1 pt-2",
          children: [i.jsx("span", {
            className: "font-display text-xs font-600 uppercase tracking-[0.18em] text-[#2b2274]",
            children: "Word study · дело I/Y"
          }), i.jsx("span", {
            className: "font-hand text-lg font-700 text-[#d43d87]",
            children: "4 маски + двойник"
          })]
        })]
      })]
    })
  })
}

function He(r) {
  if (!(typeof window > "u" || !("speechSynthesis" in window))) try {
    window.speechSynthesis.cancel();
    const z = new SpeechSynthesisUtterance(r);
    z.lang = "en-GB", z.rate = .85, z.pitch = 1.05;
    const S = window.speechSynthesis.getVoices() || [];
    const x = S.find(A => A.lang === "en-GB") || S.find(A => /^en-GB/i.test(A.lang)) || S.find(A => /United Kingdom|UK English/i.test(A.name));
    if (x) z.voice = x;
    window.speechSynthesis.speak(z)
  } catch {}
}

function Vn({
  text: r,
  size: z = "md"
}) {
  const S = z === "sm" ? "h-7 w-7 text-sm" : "h-9 w-9 text-base";
  return i.jsx("button", {
    type: "button",
    onClick: x => {
      x.stopPropagation(), He(r)
    },
    "aria-label": `Прослушать: ${r}`,
    className: `inline-flex ${S} shrink-0 items-center justify-center rounded-md border-[3px] border-[#2b2274] bg-[#ffd23f] text-[#2b2274] shadow-[3px_3px_0_#2b2274] transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#2b2274] active:translate-y-0 active:shadow-[2px_2px_0_#2b2274]`,
    children: "🔊"
  })
}

function $d({
  type: r,
  compact: z = !1
}) {
  const S = Vt[r.id];
  return i.jsxs("article", {
    className: "ink flex h-full flex-col overflow-hidden rounded-[18px] bg-[#fbf6e6] pop transition duration-200 hover:-translate-y-1 hover:shadow-[10px_10px_0_#2b2274]",
    children: [i.jsxs("div", {
      className: "dots-ink relative flex items-end justify-between gap-2 px-4 pb-0 pt-3",
      children: [i.jsxs("span", {
        className: `mb-3 inline-block rotate-[-3deg] self-start rounded-md border-[3px] border-[#2b2274] px-2.5 py-1 font-display text-[11px] font-600 uppercase tracking-[0.16em] text-white shadow-[3px_3px_0_#2b2274] ${S.solidClass}`,
        children: ["Маска ", r.number]
      }), i.jsx(la, {
        word: r.signWord,
        type: r.id,
        emoji: r.signEmoji,
        size: "sm",
        className: "translate-y-[2px]"
      })]
    }), i.jsx("div", {
      className: "h-[3px] bg-[#2b2274]/20"
    }), i.jsxs("div", {
      className: "flex flex-1 flex-col gap-3 px-4 pb-4 pt-3",
      children: [i.jsx("h3", {
        className: "font-display text-xl font-700 uppercase leading-tight tracking-[0.02em] text-[#2b2274]",
        children: r.title
      }), i.jsxs("div", {
        className: "flex flex-wrap items-center gap-2",
        children: [i.jsx("span", {
          className: `rounded-md border-[3px] border-[#2b2274] px-2.5 py-1 font-display text-lg font-700 text-[#2b2274] ${S.bgLight}`,
          children: r.sound
        }), i.jsx("span", {
          className: "font-hand text-lg font-700 text-[#4a3fa0]",
          children: r.pattern
        }), i.jsxs("span", {
          className: "rounded-md border-2 border-dashed border-[#2b2274]/40 bg-white px-2 py-0.5 text-xs font-700 text-[#1b1b2a]/70",
          children: ["сосед: ", r.neighborHint]
        })]
      }), i.jsx("p", {
        className: "text-sm leading-snug text-[#1b1b2a]",
        children: r.ruleShort
      }), !z && i.jsx("p", {
        className: "text-xs leading-relaxed text-[#1b1b2a]/70",
        children: r.ruleDetail
      }), i.jsxs("div", {
        className: "mt-1",
        children: [i.jsx("p", {
          className: "mb-1.5 font-display text-[11px] font-600 uppercase tracking-[0.18em] text-[#4a3fa0]",
          children: "Примеры"
        }), i.jsx("div", {
          className: "flex flex-wrap gap-1.5",
          children: (z ? r.examples.slice(0, 5) : r.examples).map(x => i.jsx("button", {
            type: "button",
            onClick: () => He(x),
            className: `rounded-md border-2 border-[#2b2274] px-2 py-0.5 font-display text-sm font-600 uppercase tracking-wide text-[#2b2274] shadow-[2px_2px_0_#2b2274] transition hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#2b2274] ${S.bgLight}`,
            children: x
          }, x))
        })]
      }), r.yTwin && i.jsxs("p", {
        className: "rounded-md border-2 border-[#2b2274]/30 bg-white/70 px-2 py-1.5 text-xs font-700 leading-snug text-[#1b1b2a]/80",
        children: ["🪞 ", r.yTwin]
      }), i.jsxs("div", {
        className: "mt-auto flex items-center justify-between gap-2 border-t-2 border-dashed border-[#2b2274]/30 pt-3",
        children: [i.jsx("span", {
          className: "font-hand text-base font-700 leading-tight text-[#4a3fa0]",
          children: r.soundWord
        }), i.jsx(Vn, {
          text: r.examples[0],
          size: "sm"
        })]
      })]
    })]
  })
}

function mt({
  children: r,
  className: z = "",
  delay: S = 0
}) {
  const x = pt.useRef(null),
    [A, T] = pt.useState(!0);
  return pt.useEffect(() => {
    const J = x.current;
    if (!J) return;
    const V = new IntersectionObserver(([h]) => {
      h.isIntersecting && (T(!0), V.disconnect())
    }, {
      threshold: .12
    });
    return V.observe(J), () => V.disconnect()
  }, []), i.jsx("div", {
    ref: x,
    style: {
      transitionDelay: `${S}ms`
    },
    className: `transition-all duration-300 ease-out ${A?"translate-y-0 scale-100 opacity-100":"translate-y-6 scale-[0.9] opacity-0"} ${z}`,
    children: r
  })
}

function Kp() {
  return i.jsx("section", {
    id: "rules",
    className: "relative py-14 sm:py-20",
    children: i.jsxs("div", {
      className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
      children: [i.jsx(mt, {
        children: i.jsxs("div", {
          className: "mb-8 flex flex-col items-start gap-4 lg:flex-row lg:items-end lg:justify-between",
          children: [i.jsxs("div", {
            children: [i.jsx(na, {
              color: "#1a5f9c",
              children: "Досье · Шпаргалка"
            }), i.jsx(he, {
              className: "mt-3",
              children: "Карточки-маски I и Y"
            }), i.jsxs("p", {
              className: "mt-3 max-w-xl text-base leading-relaxed text-[#1b1b2a]/80",
              children: ["Четыре маски I + три роли двойника Y. Карточки всегда под рукой: нажми на плавающую кнопку ", i.jsx("b", {
                className: "text-[#2b2274]",
                children: "«Досье»"
              }), " в любой момент урока."]
            })]
          }), i.jsx("div", {
            className: "rounded-xl border-[3px] border-[#2b2274] bg-[#ffd23f] px-4 py-2 font-display text-sm font-600 uppercase tracking-[0.14em] text-[#2b2274] pop-sm anim-wobble",
            children: "Смотри на соседа справа!"
          })]
        })
      }), i.jsx("div", {
        className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
        children: Xt.map((r, z) => i.jsx(mt, {
          delay: z * 80,
          children: i.jsx($d, {
            type: r,
            compact: !0
          })
        }, r.id))
      }), i.jsx(mt, {
        delay: 120,
        children: i.jsxs("div", {
          className: "dots-ink mt-8 rounded-[18px] border-[3px] border-[#2b2274] bg-[#fbf6e6] p-5 pop sm:p-6",
          children: [i.jsxs("div", {
            className: "flex flex-wrap items-center gap-3",
            children: [i.jsx("span", {
              className: "rounded-md border-[3px] border-[#2b2274] bg-[#2b2274] px-3 py-1 font-display text-xs font-600 uppercase tracking-[0.16em] text-white",
              children: "🪞 Двойник Y"
            }), i.jsx("p", {
              className: "font-hand text-xl font-700 text-[#4a3fa0]",
              children: "«Y не новая гласная. Она берёт маску I»."
            })]
          }), i.jsx("div", {
            className: "mt-4 grid gap-3 md:grid-cols-3",
            children: Qd.map(r => {
              const z = Vt[r.mask];
              return i.jsxs("div", {
                className: `ink rounded-[14px] p-3 shadow-[4px_4px_0_#2b2274] ${z.bgLight}`,
                children: [i.jsxs("div", {
                  className: "flex items-center justify-between gap-2",
                  children: [i.jsx("span", {
                    className: "text-sm font-700 leading-tight text-[#1b1b2a]",
                    children: r.where
                  }), i.jsx("span", {
                    className: `shrink-0 rounded-md border-2 border-[#2b2274] bg-white px-2 py-0.5 font-display text-base font-700 ${z.text}`,
                    children: r.sound
                  })]
                }), i.jsx("div", {
                  className: "mt-2 flex flex-wrap gap-1.5",
                  children: r.examples.map(S => i.jsx("button", {
                    type: "button",
                    onClick: () => He(S),
                    className: "rounded-md border-2 border-[#2b2274] bg-white px-2 py-0.5 font-display text-sm font-600 uppercase tracking-wide text-[#2b2274] shadow-[2px_2px_0_#2b2274] transition hover:-translate-y-0.5",
                    children: S
                  }, S))
                }), i.jsxs("p", {
                  className: "mt-2 text-xs font-700 text-[#1b1b2a]/70",
                  children: ["близнец: ", r.twin]
                })]
              }, r.id)
            })
          })]
        })
      })]
    })
  })
}

function Me(r, z) {
  const [S, x] = pt.useState(() => {
    const A = typeof z === "function" ? z() : z;
    return aa(r, A)
  });
  return pt.useEffect(() => {
    const A = TCload();
    A[r] = S, TCsave(A);
    try { window.dispatchEvent(new CustomEvent("tcstore", { detail: r })) } catch {}
  }, [r, S]), [S, x]
}

function Up({
  word: r,
  hiStart: z,
  hiLen: S
}) {
  return i.jsx("span", {
    className: "font-display text-4xl font-700 uppercase tracking-[0.06em] text-[#2b2274] sm:text-5xl",
    children: r.split("").map((x, A) => i.jsx("span", {
      className: A >= z && A < z + S ? "rounded-sm bg-[#ffd23f] px-[2px] underline decoration-[#2b2274] decoration-[3px] underline-offset-4" : "",
      children: x
    }, A))
  })
}

function Ip() {
  const [r, z] = Me("letterIY_masks", {
    answers: {},
    checked: !1
  }), S = Object.keys(r.answers).length, x = pt.useMemo(() => tu.reduce((A, T) => r.answers[T.word] === T.type ? A + 1 : A, 0), [r.answers]);
  return i.jsx("section", {
    id: "masks",
    className: "relative py-14 sm:py-20",
    children: i.jsxs("div", {
      className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
      children: [i.jsxs(mt, {
        children: [i.jsx(na, {
          color: "#a01558",
          children: "Этап 1 · Mystery"
        }), i.jsx(he, {
          className: "mt-3",
          children: "Четыре маски I"
        }), i.jsxs("p", {
          className: "mt-3 max-w-2xl text-base leading-relaxed text-[#1b1b2a]/80",
          children: ["Стеф кладёт на стол 4 карточки. На каждое слово — три удара:", " ", i.jsx("b", {
            className: "text-[#2b2274]",
            children: "1) кто справа от I? 2) какая маска? 3) I пищит или тянется?"
          }), " ", "Сосед уже подсвечен. Подпиши маску!"]
        })]
      }), i.jsx("div", {
        className: "mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
        children: tu.map((A, T) => {
          const J = r.answers[A.word],
            V = r.checked && J === A.type,
            h = r.checked && J !== A.type,
            p = Xt.find(G => G.id === A.type);
          return i.jsx(mt, {
            delay: T * 70,
            children: i.jsxs("div", {
              className: `ink dots-ink flex h-full flex-col items-center gap-3 rounded-[18px] bg-[#fbf6e6] p-4 text-center shadow-[5px_5px_0_#2b2274] ${h?"border-[#d43d87]":V?"border-[#3a8f3d]":""}`,
              children: [i.jsxs("div", {
                className: "flex w-full items-center justify-between",
                children: [i.jsxs("span", {
                  className: "rounded-md border-2 border-[#2b2274] bg-white px-2 py-0.5 font-display text-xs font-700 text-[#2b2274]",
                  children: ["№", T + 1]
                }), i.jsx(Vn, {
                  text: A.word,
                  size: "sm"
                })]
              }), i.jsx(Up, {
                word: A.word,
                hiStart: A.hiStart,
                hiLen: A.hiLen
              }), i.jsxs("p", {
                className: "font-hand text-lg font-700 leading-tight text-[#4a3fa0]",
                children: ["сосед справа: ", A.neighbor]
              }), i.jsx("div", {
                className: "mt-auto grid w-full grid-cols-2 gap-1.5",
                children: Xt.map(G => {
                  const v = Vt[G.id],
                    Z = J === G.id;
                  return i.jsxs("button", {
                    type: "button",
                    disabled: r.checked,
                    onClick: () => z(K => ({
                      ...K,
                      answers: {
                        ...K.answers,
                        [A.word]: G.id
                      }
                    })),
                    className: `rounded-md border-2 border-[#2b2274] px-1.5 py-1.5 font-display text-[11px] font-600 uppercase leading-tight tracking-[0.04em] transition disabled:cursor-not-allowed ${Z?"text-white shadow-[3px_3px_0_#2b2274]":`${v.bgLight} text-[#2b2274] shadow-[2px_2px_0_#2b2274] hover:-translate-y-0.5`}`,
                    style: {
                      backgroundColor: Z ? v.solid : void 0
                    },
                    children: [G.maskName, i.jsx("span", {
                      className: "block text-[10px] opacity-80",
                      children: G.sound
                    })]
                  }, G.id)
                })
              }), r.checked && i.jsx("p", {
                className: `w-full rounded-md border-2 border-dashed px-2 py-1 text-xs font-700 ${V?"border-[#3a8f3d]/50 bg-[#e9f7ea] text-[#3a8f3d]":"border-[#d43d87]/50 bg-[#fdeaf3] text-[#d43d87]"}`,
                children: V ? `✓ Маска: ${p.maskName} ${p.sound}` : `✗ Почему: это ${p.maskName} ${p.sound}. Сосед справа — ${p.neighborHint}.`
              })]
            })
          }, A.word)
        })
      }), i.jsx("div", {
        className: "mt-7 flex flex-col items-center gap-3",
        children: r.checked ? i.jsxs("div", {
          className: "flex flex-col items-center gap-3",
          children: [i.jsx("p", {
            className: "rounded-xl border-[3px] border-[#2b2274] bg-[#ffd23f] px-5 py-3 text-center font-display text-lg font-700 uppercase tracking-[0.06em] text-[#2b2274] pop-sm",
            children: x === 4 ? "🎭 4 маски на столе!" : `Масок на столе: ${x} из 4`
          }), x < 4 && i.jsx("button", {
            type: "button",
            onClick: () => z({
              answers: {},
              checked: !1
            }),
            className: "rounded-md border-[3px] border-[#2b2274] bg-white px-5 py-2 font-display text-sm font-600 uppercase tracking-[0.12em] text-[#2b2274] shadow-[3px_3px_0_#2b2274] transition hover:-translate-y-0.5",
            children: "Попробовать снова"
          })]
        }) : i.jsx("button", {
          type: "button",
          disabled: S < tu.length,
          onClick: () => {
            z(A => ({
              ...A,
              checked: !0
            }))
          },
          className: "rounded-xl border-[3px] border-[#2b2274] bg-[#3a8f3d] px-8 py-3 font-display text-lg font-700 uppercase tracking-[0.08em] text-white pop transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0",
          children: "Снять маски"
        })
      })]
    })
  })
}

function Xp() {
  const [r, z] = Me("letterIY_clues", () => ({
    done: [],
    mistakes: 0,
    order: Ld(Ms.map(p => p.word))
  })), [S, x] = pt.useState(null), [A, T] = pt.useState(!1), J = (Array.isArray(r.order) && r.order.length === Ms.length ? r.order : Ms.map(p => p.word)).map(p => Ms.find(G => G.word === p)).filter(Boolean).find(p => !r.done.includes(p.word)), V = !J;

  function h(p) {
    J && (p === J.type ? (He(J.word), T(!1), z(G => ({
      ...G,
      done: [...G.done, J.word]
    }))) : (x(p), T(!0), z(G => ({
      ...G,
      mistakes: G.mistakes + 1
    })), setTimeout(() => x(null), 450)))
  }
  return i.jsx("section", {
    id: "clues",
    className: "relative py-14 sm:py-20",
    children: i.jsxs("div", {
      className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
      children: [i.jsxs(mt, {
        children: [i.jsx(na, {
          color: "#2a6b2d",
          children: "Этап 2 · Осмотр улик"
        }), i.jsx(he, {
          className: "mt-3",
          children: "Улики падают на грядку I"
        }), i.jsx("p", {
          className: "mt-3 max-w-2xl text-base leading-relaxed text-[#1b1b2a]/80",
          children: "На экране одно слово. Прочитай вслух → брось в корзину нужного цвета → назови маску. 4 верные карточки одного цвета = грядка спасена!"
        })]
      }), i.jsx(mt, {
        delay: 80,
        children: i.jsx("div", {
          className: "dots-ink mx-auto mt-8 max-w-xl rounded-[18px] border-[3px] border-[#2b2274] bg-[#fbf6e6] p-5 text-center pop sm:p-7",
          children: V ? i.jsxs("div", {
            className: "flex flex-col items-center gap-3",
            children: [i.jsx("p", {
              className: "font-display text-2xl font-700 uppercase tracking-[0.06em] text-[#2b2274]",
              children: "🧺 Все 16 улик разобраны!"
            }), i.jsxs("p", {
              className: "text-sm text-[#1b1b2a]/70",
              children: ["Промахов по пути: ", r.mistakes, ". ", r.mistakes === 0 ? "Чистая работа, детектив!" : "Каждый промах — тоже улика."]
            }), i.jsx("button", {
              type: "button",
              onClick: () => z({
                done: [],
                mistakes: 0,
                order: Ld(Ms.map(p => p.word))
              }),
              className: "rounded-md border-[3px] border-[#2b2274] bg-white px-5 py-2 font-display text-sm font-600 uppercase tracking-[0.12em] text-[#2b2274] shadow-[3px_3px_0_#2b2274] transition hover:-translate-y-0.5",
              children: "Разобрать заново"
            })]
          }) : i.jsxs(i.Fragment, {
            children: [i.jsxs("p", {
              className: "font-display text-xs font-600 uppercase tracking-[0.18em] text-[#4a3fa0]",
              children: ["Улика ", r.done.length + 1, " из ", Ms.length]
            }), i.jsxs("div", {
              className: "mt-3 flex items-center justify-center gap-3",
              children: [i.jsx("span", {
                className: "font-display text-5xl font-700 uppercase tracking-[0.06em] text-[#2b2274] sm:text-6xl",
                children: J.word
              }), i.jsx(Vn, {
                text: J.word
              })]
            }), A && J && i.jsx("p", {
              className: "mx-auto mt-3 max-w-sm rounded-md border-2 border-dashed border-[#d43d87]/50 bg-[#fdeaf3] px-3 py-2 text-sm font-700 text-[#d43d87]",
              children: `Не та корзина. Почему: спрячь слово и смотри на соседа справа — это ${Xt.find(p => p.id === J.type)?.maskName || ""} ${Xt.find(p => p.id === J.type)?.sound || ""}. e на конце есть? сразу r? гласная закрыта?`
            }), i.jsx("div", {
              className: "mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4",
              children: Xt.map(p => {
                const G = Vt[p.id];
                return i.jsxs("button", {
                  type: "button",
                  onClick: () => h(p.id),
                  className: `flex flex-col items-center gap-0.5 rounded-lg border-[3px] border-[#2b2274] px-2 py-2.5 font-display text-xs font-600 uppercase tracking-[0.06em] text-white shadow-[3px_3px_0_#2b2274] transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#2b2274] ${S===p.id?"anim-shake":""}`,
                  style: {
                    backgroundColor: G.solid
                  },
                  children: [i.jsx("span", {
                    className: "text-base",
                    children: "🧺"
                  }), p.maskName, i.jsxs("span", {
                    className: "text-[10px] opacity-85",
                    children: [p.sound, " · ", p.signWord.toLowerCase()]
                  })]
                }, p.id)
              })
            })]
          })
        })
      }), i.jsx("div", {
        className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
        children: Xt.map((p, G) => {
          const v = Vt[p.id],
            Z = Ms.filter(Q => Q.type === p.id && r.done.includes(Q.word)),
            K = Z.length === 4;
          return i.jsx(mt, {
            delay: G * 60,
            children: i.jsxs("div", {
              className: `ink rounded-[14px] p-3 shadow-[4px_4px_0_#2b2274] ${v.bgLight}`,
              children: [i.jsxs("div", {
                className: "flex items-center justify-between",
                children: [i.jsxs("span", {
                  className: `font-display text-xs font-700 uppercase tracking-[0.1em] ${v.text}`,
                  children: ["Грядка ", p.sound]
                }), i.jsx("span", {
                  className: "font-display text-xs font-700 text-[#2b2274]",
                  children: K ? "✓ спасена!" : `${Z.length}/4`
                })]
              }), i.jsx("div", {
                className: "mt-2 flex min-h-[2.2rem] flex-wrap gap-1.5",
                children: Z.map(Q => i.jsx("button", {
                  type: "button",
                  onClick: () => He(Q.word),
                  className: "rounded-md border-2 border-[#2b2274] px-2 py-0.5 font-display text-xs font-600 uppercase text-white shadow-[2px_2px_0_#2b2274]",
                  style: {
                    backgroundColor: v.solid
                  },
                  children: Q.word
                }, Q.word))
              })]
            })
          }, p.id)
        })
      })]
    })
  })
}

function Ep() {
  const [r, z] = Me("letterIY_twin", {
    answers: {},
    checked: !1
  }), S = Object.keys(r.answers).length, x = pt.useMemo(() => Nl.reduce((A, T) => r.answers[T.word] === T.mask ? A + 1 : A, 0), [r.answers]);
  return i.jsx("section", {
    id: "twin",
    className: "relative py-14 sm:py-20",
    children: i.jsxs("div", {
      className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
      children: [i.jsx(mt, {
        children: i.jsxs("div", {
          className: "grid items-center gap-6 lg:grid-cols-[1fr_auto]",
          children: [i.jsxs("div", {
            children: [i.jsx(na, {
              color: "#a06800",
              children: "Этап 3 · Второе досье"
            }), i.jsx(he, {
              className: "mt-3",
              children: "Кто притворяется I?"
            }), i.jsxs("p", {
              className: "mt-3 max-w-2xl text-base leading-relaxed text-[#1b1b2a]/80",
              children: ["Y — не новая гласная. ", i.jsx("b", {
                className: "text-[#2b2274]",
                children: "Она берёт маску I."
              }), " Положи каждую карточку Y рядом с её близнецом и скажи вслух:", " ", i.jsx("span", {
                className: "font-hand text-lg font-700 text-[#4a3fa0]",
                children: "«Y здесь играет как I в маске ___»."
              })]
            })]
          }), i.jsx(va, {
            tone: "white",
            className: "hidden items-center justify-center px-6 py-3 lg:flex",
            children: i.jsxs("div", {
              className: "flex items-end gap-2",
              children: [i.jsx(Dl, {
                letter: "I",
                className: "text-[5rem]"
              }), i.jsx(Dl, {
                letter: "Y",
                mask: !0,
                className: "text-[4.5rem]"
              })]
            })
          })]
        })
      }), i.jsx("div", {
        className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
        children: Nl.map((A, T) => {
          const J = r.answers[A.word],
            V = r.checked && J === A.mask,
            h = r.checked && J !== A.mask,
            p = Yd.find(G => G.mask === A.mask);
          return i.jsx(mt, {
            delay: T % 3 * 60,
            children: i.jsxs("div", {
              className: `ink dots-ink flex h-full flex-col gap-3 rounded-[18px] bg-[#fbf6e6] p-4 shadow-[5px_5px_0_#2b2274] ${h?"border-[#d43d87]":V?"border-[#3a8f3d]":""}`,
              children: [i.jsxs("div", {
                className: "flex items-center justify-between",
                children: [i.jsx("span", {
                  className: "font-display text-3xl font-700 uppercase tracking-[0.05em] text-[#2b2274]",
                  children: A.word
                }), i.jsx(Vn, {
                  text: A.word,
                  size: "sm"
                })]
              }), i.jsx("div", {
                className: "flex flex-col gap-1.5",
                children: Yd.map(G => {
                  const v = Vt[G.mask],
                    Z = J === G.mask;
                  return i.jsxs("button", {
                    type: "button",
                    disabled: r.checked,
                    onClick: () => {
                      He(G.twin), z(K => ({
                        ...K,
                        answers: {
                          ...K.answers,
                          [A.word]: G.mask
                        }
                      }))
                    },
                    className: `flex items-center justify-between rounded-md border-2 border-[#2b2274] px-2.5 py-1.5 font-display text-sm font-600 uppercase tracking-[0.04em] transition disabled:cursor-not-allowed ${Z?"text-white shadow-[3px_3px_0_#2b2274]":`${v.bgLight} text-[#2b2274] shadow-[2px_2px_0_#2b2274] hover:-translate-y-0.5`}`,
                    style: {
                      backgroundColor: Z ? v.solid : void 0
                    },
                    children: [i.jsxs("span", {
                      children: ["рядом с ", G.twin]
                    }), i.jsx("span", {
                      className: "text-[11px] opacity-80",
                      children: G.label.split("как в ")[1]
                    })]
                  }, G.twin)
                })
              }), r.checked && i.jsx("p", {
                className: `rounded-md border-2 border-dashed px-2 py-1 text-xs font-700 leading-snug ${V?"border-[#3a8f3d]/50 bg-[#e9f7ea] text-[#3a8f3d]":"border-[#d43d87]/50 bg-[#fdeaf3] text-[#d43d87]"}`,
                children: V ? `✓ ${A.word} рядом с ${A.twin} — маска ${Xt.find(G=>G.id===A.mask)?.sound}` : `✗ ${A.word} играет как I рядом с ${p.twin} (${Xt.find(G=>G.id===A.mask)?.sound})`
              })]
            })
          }, A.word)
        })
      }), i.jsx("div", {
        className: "mt-7 flex flex-col items-center gap-3",
        children: r.checked ? i.jsxs("div", {
          className: "flex flex-col items-center gap-3",
          children: [i.jsx("p", {
            className: "rounded-xl border-[3px] border-[#2b2274] bg-[#ffd23f] px-5 py-3 text-center font-display text-lg font-700 uppercase tracking-[0.06em] text-[#2b2274] pop-sm",
            children: x === Nl.length ? "🪞 Двойник пойман! Y носит маски I." : `Поймано ${x} из ${Nl.length}`
          }), x < Nl.length && i.jsx("button", {
            type: "button",
            onClick: () => z({
              answers: {},
              checked: !1
            }),
            className: "rounded-md border-[3px] border-[#2b2274] bg-white px-5 py-2 font-display text-sm font-600 uppercase tracking-[0.12em] text-[#2b2274] shadow-[3px_3px_0_#2b2274] transition hover:-translate-y-0.5",
            children: "Попробовать снова"
          })]
        }) : i.jsx("button", {
          type: "button",
          disabled: S < Nl.length,
          onClick: () => z(A => ({
            ...A,
            checked: !0
          })),
          className: "rounded-xl border-[3px] border-[#2b2274] bg-[#a06800] px-8 py-3 font-display text-lg font-700 uppercase tracking-[0.08em] text-white pop transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0",
          children: "Поймать двойника"
        })
      })]
    })
  })
}

function Lp() {
  const [r, z] = Me("letterIY_garden", {
    paint: {},
    checked: !1
  }), [S, x] = Me("letterIY_garden_brush", "closed"), A = Object.keys(r.paint).length, T = pt.useMemo(() => r.checked ? ha.reduce((V, h) => r.paint[h.word] === h.type ? V + 1 : V, 0) : 0, [r.checked, r.paint]);

  function J(V) {
    r.checked || !S || (z(h => {
      const p = {
        ...h.paint
      };
      return p[V] === S ? delete p[V] : p[V] = S, {
        ...h,
        paint: p
      }
    }), He(V))
  }
  return i.jsx("section", {
    id: "garden",
    className: "relative py-14 sm:py-20",
    children: i.jsxs("div", {
      className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
      children: [i.jsx(mt, {
        children: i.jsxs("div", {
          className: "flex flex-col gap-6 lg:flex-row lg:items-start",
          children: [i.jsxs("div", {
            className: "flex shrink-0 items-end justify-center gap-2 lg:w-56 lg:flex-col lg:items-center",
            children: [i.jsx("div", {
              className: "burst anim-floaty bg-[#ffd23f] px-7 py-6",
              children: i.jsxs("p", {
                className: "text-center font-display text-xs font-700 uppercase leading-[1.3] tracking-[0.04em] text-[#2b2274]",
                children: ["Помоги Стефу", i.jsx("br", {}), "спасти грядки", i.jsx("br", {}), "I и Y", i.jsx("br", {}), i.jsx("span", {
                  className: "tracking-[0.12em]",
                  children: "ENGLISHLAND"
                })]
              })
            }), i.jsx(Cd, {
              className: "h-40 w-28 shrink-0 lg:h-64 lg:w-40"
            })]
          }), i.jsxs(va, {
            tone: "olive",
            className: "flex-1 p-5 sm:p-7",
            children: [i.jsx(na, {
              color: "#1a5f9c",
              children: "Этап 4 · Задание"
            }), i.jsx(he, {
              className: "mt-3 text-2xl sm:text-3xl",
              children: "Сад: раскрась 8 растений"
            }), i.jsxs("ul", {
              className: "mt-4 space-y-2 text-[15px] leading-relaxed text-[#1b1b2a]",
              children: [i.jsxs("li", {
                className: "flex gap-2",
                children: [i.jsx("span", {
                  className: "mt-2 h-2 w-2 shrink-0 bg-[#2b2274]"
                }), "Слогопут перепутал цвета на грядках I и Y. Каждое слово должно быть своего цвета!"]
              }), i.jsxs("li", {
                className: "flex gap-2",
                children: [i.jsx("span", {
                  className: "mt-2 h-2 w-2 shrink-0 bg-[#2b2274]"
                }), "Прочитай слово, посмотри на соседа справа от I — и раскрась слово в цвет его маски."]
              }), i.jsxs("li", {
                className: "flex gap-2",
                children: [i.jsx("span", {
                  className: "mt-2 h-2 w-2 shrink-0 bg-[#2b2274]"
                }), "Выбери кисть нужного цвета и нажимай на слова. Ещё раз — сотрёшь краску."]
              })]
            }), i.jsxs("div", {
              className: "mt-4 flex flex-wrap items-center gap-2",
              children: [i.jsx("span", {
                className: "font-display text-xs font-600 uppercase tracking-[0.18em] text-[#2b2274]",
                children: "Цветовой код:"
              }), Xt.map(V => {
                const h = Vt[V.id];
                return i.jsxs("span", {
                  className: "flex items-center gap-1.5 text-sm font-700 text-[#1b1b2a]",
                  children: [i.jsx("span", {
                    style: {
                      backgroundColor: h.hex
                    },
                    className: "h-3.5 w-3.5 rounded-full border-2 border-[#2b2274]"
                  }), V.maskName, " ", i.jsx("span", {
                    className: `font-display ${h.text}`,
                    children: V.sound
                  })]
                }, V.id)
              })]
            })]
          })]
        })
      }), i.jsx(mt, {
        delay: 80,
        children: i.jsxs("div", {
          className: "mt-8 flex flex-wrap items-center justify-center gap-3 rounded-[18px] border-[3px] border-[#2b2274] bg-[#fbf6e6] px-4 py-4 pop",
          children: [i.jsx("span", {
            className: "font-display text-xs font-600 uppercase tracking-[0.18em] text-[#4a3fa0]",
            children: "Кисть:"
          }), Xt.map(V => {
            const h = Vt[V.id],
              p = S === V.id;
            return i.jsxs("button", {
              type: "button",
              disabled: r.checked,
              onClick: () => x(V.id),
              className: `flex items-center gap-2 rounded-md border-[3px] border-[#2b2274] px-3 py-2 font-display text-xs font-600 uppercase tracking-[0.12em] text-[#2b2274] transition disabled:opacity-40 ${p?"translate-y-[-2px] shadow-[5px_5px_0_#2b2274]":"shadow-[2px_2px_0_#2b2274] hover:shadow-[4px_4px_0_#2b2274]"} ${h.bgLight}`,
              children: [i.jsx("span", {
                style: {
                  backgroundColor: h.hex
                },
                className: "h-4 w-4 rounded-full border-2 border-[#2b2274]"
              }), V.maskName]
            }, V.id)
          })]
        })
      }), i.jsx(mt, {
        delay: 140,
        children: i.jsx("div", {
          className: "dots-ink mt-6 rounded-[18px] border-[3px] border-[#2b2274] bg-white/70 p-5 pop sm:p-7",
          children: i.jsx("div", {
            className: "flex flex-wrap justify-center gap-3",
            children: ha.map(V => {
              const h = r.paint[V.word],
                p = h ? Vt[h] : null,
                G = r.checked && h === V.type,
                v = Vt[V.type];
              return i.jsxs("button", {
                type: "button",
                onClick: () => J(V.word),
                disabled: r.checked,
                className: `rounded-lg border-[3px] border-[#2b2274] px-4 py-2 font-display text-lg font-600 uppercase tracking-wide transition disabled:cursor-default sm:text-xl ${r.checked||p?v.on:"text-[#2b2274]/60"} ${r.checked||p?"":"border-dashed border-[#2b2274]/50 bg-white hover:bg-[#fbf6e6]"} ${G?"shadow-[5px_5px_0_#2b2274]":r.checked?"shadow-[3px_3px_0_#d43d87]":"shadow-[3px_3px_0_#2b2274] hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#2b2274]"}`,
                style: {
                  backgroundColor: r.checked ? v.solid : p ? p.solid : void 0
                },
                children: [V.word, r.checked && i.jsx("span", {
                  className: "ml-1.5 text-sm",
                  children: G ? "✓" : "✗"
                })]
              }, V.word)
            })
          })
        })
      }), i.jsxs("div", {
        className: "mt-7 flex flex-col items-center gap-3",
        children: [i.jsx("div", {
          className: "h-3 w-full max-w-sm overflow-hidden rounded-full border-2 border-[#2b2274] bg-white",
          children: i.jsx("div", {
            className: "h-full bg-[#ffd23f] transition-all duration-500",
            style: {
              width: `${A/ha.length*100}%`
            }
          })
        }), i.jsxs("p", {
          className: "font-display text-sm font-600 uppercase tracking-[0.14em] text-[#2b2274]",
          children: ["Раскрашено ", A, " из ", ha.length]
        }), r.checked ? i.jsxs("div", {
          className: "flex flex-col items-center gap-3",
          children: [i.jsxs("p", {
            className: "rounded-xl border-[3px] border-[#2b2274] bg-[#ffd23f] px-5 py-3 font-display text-xl font-700 uppercase tracking-[0.06em] text-[#2b2274] pop-sm",
            children: [T === ha.length ? "🌱 Грядка спасена! " : T >= ha.length - 2 ? "Почти! " : "Хорошая попытка! ", T, " / ", ha.length]
          }), i.jsx("button", {
            type: "button",
            onClick: () => z({
              paint: {},
              checked: !1
            }),
            className: "rounded-md border-[3px] border-[#2b2274] bg-white px-5 py-2 font-display text-sm font-600 uppercase tracking-[0.12em] text-[#2b2274] shadow-[3px_3px_0_#2b2274] transition hover:-translate-y-0.5",
            children: "Попробовать снова"
          })]
        }) : i.jsx("button", {
          type: "button",
          disabled: A < ha.length,
          onClick: () => z(V => ({
            ...V,
            checked: !0
          })),
          className: "rounded-xl border-[3px] border-[#2b2274] bg-[#3a8f3d] px-8 py-3 font-display text-lg font-700 uppercase tracking-[0.08em] text-white pop transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0",
          children: "Проверить сад"
        })]
      })]
    })
  })
}
const Ps = {
  path: null,
  tail: {},
  picks: {},
  checked: !1,
  decks: {}
};

function IYspyStart(pathId) {
  const S = Bd.find(p => p.id === pathId);
  const decks = {};
  S && S.rows.forEach(p => {
    const G = qp[p],
      v = Ld([...G.words]),
      Z = G.words[G.oddIndex];
    decks[p] = {
      words: v,
      oddIndex: v.indexOf(Z)
    }
  });
  return {
    ...Ps,
    path: pathId,
    decks
  }
}

function Qp() {
  const [r, z] = Me("letterIY_spy", Ps), S = Bd.find(p => p.id === r.path) ?? null, x = S ? S.rows.map(p => {
    const G = qp[p],
      v = r.decks && r.decks[p];
    return v ? {
      ...G,
      words: v.words,
      oddIndex: v.oddIndex
    } : G
  }) : [], A = S ? S.tail.every(p => r.tail[p.word]) : !1, T = x.every(p => r.picks[p.id] !== void 0), J = pt.useMemo(() => x.reduce((p, G) => r.picks[G.id] === G.oddIndex ? p + 1 : p, 0), [x, r.picks]), V = pt.useMemo(() => S ? S.tail.reduce((p, G) => r.tail[G.word] === G.type ? p + 1 : p, 0) : 0, [S, r.tail]), h = r.checked && J === x.length;
  return i.jsx("section", {
    id: "spy",
    className: "relative py-14 sm:py-20",
    children: i.jsxs("div", {
      className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
      children: [i.jsxs(mt, {
        children: [i.jsx(na, {
          color: "#2b2274",
          children: "Этап 5 · Момент выбора"
        }), i.jsx(he, {
          className: "mt-3",
          children: "Каких шпионов ловить?"
        }), i.jsxs("p", {
          className: "mt-3 max-w-2xl text-base leading-relaxed text-[#1b1b2a]/80",
          children: ["В Слогоград пробрались шпионы — слова, которые притворяются «своими». Выбери свой путь: оба ведут к ", i.jsx("b", {
            className: "text-[#2b2274]",
            children: "ключу от калитки 🗝️"
          }), ". Ты сам показываешь, где I тебя ещё обманывает."]
        })]
      }), i.jsx("div", {
        className: "mt-7 grid gap-5 sm:grid-cols-2",
        children: Bd.map((p, G) => {
          const v = r.path === p.id;
          return i.jsx(mt, {
            delay: G * 80,
            children: i.jsxs("button", {
              type: "button",
              onClick: () => {
                r.path !== p.id && z(IYspyStart(p.id))
              },
              className: `ink dots-ink block h-full w-full rounded-[18px] p-5 text-left transition ${v?"bg-[#ffd23f] shadow-[7px_7px_0_#2b2274]":"bg-[#fbf6e6] shadow-[4px_4px_0_#2b2274] hover:-translate-y-1 hover:shadow-[7px_7px_0_#2b2274]"}`,
              children: [i.jsxs("span", {
                className: "font-display text-lg font-700 uppercase tracking-[0.04em] text-[#2b2274]",
                children: [v ? "🔦 " : "", p.title]
              }), i.jsx("p", {
                className: "mt-2 text-sm leading-relaxed text-[#1b1b2a]/80",
                children: p.subtitle
              }), i.jsx("p", {
                className: "mt-3 font-hand text-lg font-700 text-[#4a3fa0]",
                children: v ? "Путь выбран! Фонарик у тебя." : "Нажми, чтобы выбрать этот путь"
              })]
            })
          }, p.id)
        })
      }), S && i.jsxs(i.Fragment, {
        children: [i.jsx(mt, {
          children: i.jsxs(va, {
            tone: "white",
            className: "mt-8 p-5 sm:p-6",
            children: [i.jsx("h3", {
              className: "font-display text-lg font-700 uppercase tracking-[0.04em] text-[#2b2274]",
              children: "1. Хвост из сада: раскрась 4 слова"
            }), i.jsx("div", {
              className: "mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
              children: S.tail.map(p => {
                const G = r.tail[p.word],
                  v = G ? Vt[G] : null,
                  Z = Vt[p.type],
                  K = r.checked && G === p.type;
                return i.jsxs("div", {
                  className: "flex flex-col items-center gap-2",
                  children: [i.jsxs("button", {
                    type: "button",
                    onClick: () => He(p.word),
                    className: `w-full rounded-lg border-[3px] border-[#2b2274] px-3 py-2 text-center font-display text-xl font-600 uppercase tracking-wide shadow-[3px_3px_0_#2b2274] ${v||r.checked?"text-white":"bg-[#fbf6e6] text-[#2b2274]"}`,
                    style: {
                      backgroundColor: r.checked ? Z.solid : v ? v.solid : void 0
                    },
                    children: [p.word, r.checked && i.jsx("span", {
                      className: "ml-1 text-sm",
                      children: K ? "✓" : "✗"
                    })]
                  }), i.jsx("div", {
                    className: "flex gap-1.5",
                    children: Xt.map(Q => {
                      const Ot = Vt[Q.id],
                        I = G === Q.id;
                      return i.jsx("button", {
                        type: "button",
                        disabled: r.checked,
                        onClick: () => z(lt => ({
                          ...lt,
                          tail: {
                            ...lt.tail,
                            [p.word]: Q.id
                          }
                        })),
                        "aria-label": `${p.word}: ${Q.maskName}`,
                        style: {
                          backgroundColor: Ot.hex
                        },
                        className: `h-7 w-7 rounded-md border-[3px] border-[#2b2274] transition disabled:cursor-not-allowed disabled:opacity-40 ${I?"scale-110 shadow-[3px_3px_0_#2b2274]":"shadow-[2px_2px_0_#2b2274] hover:-translate-y-0.5"}`
                      }, Q.id)
                    })
                  })]
                }, p.word)
              })
            })]
          })
        }), i.jsx(mt, {
          delay: 60,
          children: i.jsxs(va, {
            tone: "olive",
            className: "mt-6 p-5 sm:p-6",
            children: [i.jsx("h3", {
              className: "font-display text-lg font-700 uppercase tracking-[0.04em] text-[#2b2274]",
              children: "2. Найди шпиона в каждой строке"
            }), i.jsx("p", {
              className: "mt-1 text-sm text-[#1b1b2a]/75",
              children: "Прочитай строку вслух, найди лишнего и нажми на него. Скажи причину одной фразой: «другая маска» / «это не I, это Y-согласная»."
            }), i.jsx("div", {
              className: "mt-4 grid gap-4 lg:grid-cols-2",
              children: x.map(p => {
                const G = r.picks[p.id],
                  v = G === p.oddIndex;
                return i.jsxs("div", {
                  className: `ink flex flex-col gap-3 rounded-[14px] bg-[#fbf6e6] p-4 shadow-[4px_4px_0_#2b2274] ${r.checked?v?"border-[#3a8f3d]":"border-[#d43d87]":""}`,
                  children: [i.jsxs("div", {
                    className: "flex items-center gap-2",
                    children: [i.jsx("span", {
                      className: "rounded-md border-2 border-[#2b2274] bg-white px-2 py-0.5 font-display text-sm font-700 text-[#2b2274]",
                      children: p.label
                    }), r.checked && i.jsx("span", {
                      className: "font-display text-xs font-700 uppercase tracking-[0.12em] text-[#2b2274]",
                      children: v ? "Пойман! ✓" : "Шпион ушёл ✗"
                    })]
                  }), i.jsx("div", {
                    className: "flex flex-wrap gap-2",
                    children: p.words.map((Z, K) => {
                      const Q = G === K,
                        Ot = r.checked && K === p.oddIndex;
                      return i.jsx("button", {
                        type: "button",
                        disabled: r.checked,
                        onClick: () => {
                          He(Z), z(I => ({
                            ...I,
                            picks: {
                              ...I.picks,
                              [p.id]: K
                            }
                          }))
                        },
                        className: `rounded-md border-[3px] border-[#2b2274] px-2.5 py-1 font-display text-base font-600 uppercase tracking-wide text-[#2b2274] transition disabled:cursor-default ${Q&&!r.checked?"-rotate-2 bg-[#d43d87] text-white shadow-[4px_4px_0_#2b2274]":"bg-white shadow-[2px_2px_0_#2b2274] hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#2b2274]"} ${Ot?"border-[#d43d87] bg-[#fdeaf3] line-through":""} ${r.checked&&Q&&!v?"opacity-40":""}`,
                        children: Z
                      }, Z)
                    })
                  }), r.checked && i.jsxs("p", {
                    className: "rounded-md border-2 border-dashed border-[#2b2274]/40 bg-white/70 px-2 py-1.5 text-sm leading-snug text-[#1b1b2a]",
                    children: [i.jsx("b", {
                      children: "Шпион:"
                    }), " ", p.words[p.oddIndex], " — ", p.reason]
                  })]
                }, p.id)
              })
            })]
          })
        }), i.jsx("div", {
          className: "mt-7 flex flex-col items-center gap-3",
          children: r.checked ? i.jsxs("div", {
            className: "flex flex-col items-center gap-3",
            children: [i.jsx("p", {
              className: "rounded-xl border-[3px] border-[#2b2274] bg-[#ffd23f] px-5 py-3 text-center font-display text-lg font-700 uppercase tracking-[0.06em] text-[#2b2274] pop-sm",
              children: h ? `🗝️ Ключ получен! Хвост: ${V}/4` : `Шпион ускользнул: строки ${J}/${x.length}, хвост ${V}/4`
            }), i.jsx("button", {
              type: "button",
              onClick: () => z(p => IYspyStart(p.path)),
              className: "rounded-md border-[3px] border-[#2b2274] bg-white px-5 py-2 font-display text-sm font-600 uppercase tracking-[0.12em] text-[#2b2274] shadow-[3px_3px_0_#2b2274] transition hover:-translate-y-0.5",
              children: h ? "Пройти другой путь" : "Попробовать снова"
            })]
          }) : i.jsx("button", {
            type: "button",
            disabled: !A || !T,
            onClick: () => z(p => ({
              ...p,
              checked: !0
            })),
            className: "rounded-xl border-[3px] border-[#2b2274] bg-[#2f7cc7] px-8 py-3 font-display text-lg font-700 uppercase tracking-[0.08em] text-white pop transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0",
            children: "Сдать рапорт"
          })
        })]
      })]
    })
  })
}

function Ld(r) {
  const z = [...r];
  for (let S = z.length - 1; S > 0; S--) {
    const x = Math.floor(Math.random() * (S + 1));
    [z[S], z[x]] = [z[x], z[S]]
  }
  return z
}

function Fp(r) {
  return Xt.find(z => z.id === r)?.sound ?? ""
}

function Cp() {
  const [St, zt] = Me("letterIY_game_deck", () => Ld(Kd).map(p => p.id)), r = (Array.isArray(St) ? St : []).map(p => Kd.find(G => G.id === p)).filter(Boolean), z = p => zt(Array.isArray(p) ? p.map(G => G.id) : p), [S, x] = pt.useState([]), [A, T] = pt.useState([]), [J, V] = pt.useState(0), [h, p] = pt.useState([]), [G, v] = Me("letterIY_game_best", null), [, Z] = Me("letterIY_game_completed", !1), K = A.length === r.length && r.length > 0;
  pt.useEffect(() => {
    if (S.length !== 2) return;
    const [I, lt] = S, Ht = r.find(St => St.id === I), ot = r.find(St => St.id === lt);
    if (!Ht || !ot) return;
    if (V(St => St + 1), Ht.type === ot.type) {
      const St = setTimeout(() => {
        T(Nt => [...Nt, I, lt]), x([])
      }, 450);
      return () => clearTimeout(St)
    }
    p([I, lt]);
    const gt = setTimeout(() => {
      x([]), p([])
    }, 850);
    return () => clearTimeout(gt)
  }, [S, r]), pt.useEffect(() => {
    K && (Z(!0), v(I => I === null || J < I ? J : I))
  }, [K]);

  function Q(I) {
    if (S.length >= 2 || S.includes(I) || A.includes(I)) return;
    const lt = r.find(Ht => Ht.id === I);
    lt && He(lt.word), x(Ht => [...Ht, I])
  }

  function Ot() {
    z(Ld(Kd)), x([]), T([]), V(0), p([])
  }
  return i.jsx("section", {
    id: "game",
    className: "relative py-14 sm:py-20",
    children: i.jsxs("div", {
      className: "mx-auto max-w-5xl px-4 sm:px-6 lg:px-8",
      children: [i.jsx(mt, {
        children: i.jsxs("div", {
          className: "grid items-center gap-6 lg:grid-cols-[1.15fr_1fr]",
          children: [i.jsxs("div", {
            children: [i.jsx(na, {
              color: "#a06800",
              children: "Этап 6 · Игра"
            }), i.jsx(he, {
              className: "mt-3",
              children: "«Найди пару масок»"
            }), i.jsxs("p", {
              className: "mt-3 text-base leading-relaxed text-[#1b1b2a]/80",
              children: ["Открывай по две карточки. Совпадают слова с ", i.jsx("b", {
                className: "text-[#2b2274]",
                children: "одной маской"
              }), " — даже если одно с I, а другое с Y: ", i.jsx("i", {
                children: "kite + sky"
              }), ", ", i.jsx("i", {
                children: "pig + gym"
              }), ",", " ", i.jsx("i", {
                children: "shirt + Byrd"
              }), ", ", i.jsx("i", {
                children: "hire + fire"
              }), ". Так правила запомнятся сами!"]
            })]
          }), i.jsxs(va, {
            tone: "white",
            className: "flex items-center justify-center gap-3 p-4",
            children: [i.jsxs("div", {
              className: "flex items-end gap-2",
              children: [i.jsx(Dl, {
                letter: "I",
                className: "text-[4.5rem]"
              }), i.jsx(Dl, {
                letter: "Y",
                mask: !0,
                className: "text-[4rem]"
              })]
            }), i.jsx("div", {
              className: "grid grid-cols-2 gap-1.5",
              children: ["🐷", "🪁", "👕", "🔥"].map(I => i.jsx("span", {
                className: "flex h-10 w-10 items-center justify-center rounded-md border-2 border-[#2b2274] bg-[#fbf6e6] text-xl shadow-[2px_2px_0_#2b2274]",
                children: I
              }, I))
            })]
          })]
        })
      }), i.jsx(mt, {
        delay: 80,
        children: i.jsxs("div", {
          className: "mt-7 flex flex-wrap items-center justify-center gap-3",
          children: [i.jsxs("span", {
            className: "rounded-md border-[3px] border-[#2b2274] bg-white px-4 py-1.5 font-display text-sm font-600 uppercase tracking-[0.12em] text-[#2b2274] shadow-[3px_3px_0_#2b2274]",
            children: ["Ходы: ", J]
          }), i.jsxs("span", {
            className: "rounded-md border-[3px] border-[#2b2274] bg-white px-4 py-1.5 font-display text-sm font-600 uppercase tracking-[0.12em] text-[#2b2274] shadow-[3px_3px_0_#2b2274]",
            children: ["Пары: ", A.length / 2, "/", r.length / 2]
          }), G !== null && i.jsxs("span", {
            className: "rounded-md border-[3px] border-[#2b2274] bg-[#3a8f3d] px-4 py-1.5 font-display text-sm font-600 uppercase tracking-[0.12em] text-white shadow-[3px_3px_0_#2b2274]",
            children: ["Рекорд: ", G]
          }), i.jsx("button", {
            type: "button",
            onClick: Ot,
            className: "rounded-md border-[3px] border-[#2b2274] bg-[#ffd23f] px-4 py-1.5 font-display text-sm font-600 uppercase tracking-[0.12em] text-[#2b2274] shadow-[3px_3px_0_#2b2274] transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#2b2274]",
            children: "Новая игра"
          })]
        })
      }), i.jsx(mt, {
        delay: 120,
        children: i.jsx("div", {
          className: "dots-ink mx-auto mt-7 grid max-w-2xl grid-cols-2 gap-4 rounded-[18px] border-[3px] border-[#2b2274] bg-[#fbf6e6] p-5 pop sm:grid-cols-4",
          children: r.map(I => {
            const lt = S.includes(I.id) || A.includes(I.id),
              Ht = A.includes(I.id),
              ot = h.includes(I.id),
              gt = Vt[I.type];
            return i.jsx("button", {
              type: "button",
              onClick: () => Q(I.id),
              disabled: lt,
              "aria-label": lt ? `Слово ${I.word}` : "Закрытая карточка",
              className: "aspect-square [perspective:800px]",
              children: i.jsxs("div", {
                className: `relative h-full w-full rounded-xl transition-transform duration-300 [transform-style:preserve-3d] ${lt?"[transform:rotateY(180deg)]":""} ${ot?"anim-shake":""}`,
                children: [i.jsx("div", {
                  className: "absolute inset-0 flex items-center justify-center rounded-xl border-[3px] border-[#2b2274] bg-[#2f7cc7] shadow-[4px_4px_0_#2b2274] [backface-visibility:hidden]",
                  children: i.jsx("span", {
                    className: "font-display text-3xl font-700 text-white",
                    children: "I·Y"
                  })
                }), i.jsxs("div", {
                  className: `absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-xl border-[3px] border-[#2b2274] p-1 text-center shadow-[4px_4px_0_#2b2274] [backface-visibility:hidden] [transform:rotateY(180deg)] ${Ht?gt.bgLight:"bg-white"}`,
                  children: [i.jsx("span", {
                    className: "font-display text-lg font-700 uppercase tracking-wide text-[#2b2274]",
                    children: I.word
                  }), Ht && i.jsx("span", {
                    className: `font-display text-sm font-700 ${gt.text}`,
                    children: Fp(I.type)
                  })]
                })]
              })
            }, I.id)
          })
        })
      }), K && i.jsx(mt, {
        children: i.jsxs("div", {
          className: "mx-auto mt-7 max-w-md rounded-[18px] border-[3px] border-[#2b2274] bg-[#ffd23f] p-5 text-center pop",
          children: [i.jsxs("p", {
            className: "font-display text-xl font-700 uppercase tracking-[0.06em] text-[#2b2274]",
            children: ["Bingo! Пары найдены за ", J, " ходов"]
          }), i.jsx("p", {
            className: "mt-1 font-hand text-xl font-700 text-[#4a3fa0]",
            children: "I и Y носят одни маски — ты это доказал!"
          })]
        })
      })]
    })
  })
}

function _p(r, z) {
  const S = r.toLowerCase().indexOf(z.toLowerCase());
  return S === -1 ? {
    before: r,
    word: "",
    after: ""
  } : {
    before: r.slice(0, S),
    word: r.slice(S, S + z.length),
    after: r.slice(S + z.length)
  }
}

function tj({
  storageKey: r,
  items: z,
  stepLabel: S,
  title: x,
  subtitle: A,
  accent: T = "#a01558"
}) {
  const [J, V] = Me(r, {
    answers: {},
    checked: !1
  }), h = Object.keys(J.answers).length, p = h === z.length, G = pt.useMemo(() => J.checked ? z.reduce((Z, K) => J.answers[K.id] === K.type ? Z + 1 : Z, 0) : 0, [J.checked, J.answers, z]);

  function v(Z, K) {
    J.checked || V(Q => ({
      ...Q,
      answers: {
        ...Q.answers,
        [Z]: K
      }
    }))
  }
  return i.jsxs("div", {
    children: [i.jsxs(mt, {
      children: [i.jsx(na, {
        color: T,
        children: S
      }), i.jsx(he, {
        className: "mt-3",
        children: x
      }), i.jsx("p", {
        className: "mt-3 max-w-2xl text-base leading-relaxed text-[#1b1b2a]/80",
        children: A
      })]
    }), i.jsx(mt, {
      delay: 80,
      children: i.jsx("div", {
        className: "mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-[18px] border-[3px] border-[#2b2274] bg-[#fbf6e6] px-5 py-3 pop",
        children: Xt.map(Z => {
          const K = Vt[Z.id];
          return i.jsxs("span", {
            className: "flex items-center gap-2 text-sm font-700 text-[#1b1b2a]",
            children: [i.jsx("span", {
              style: {
                backgroundColor: K.hex
              },
              className: "h-4 w-4 rounded-full border-2 border-[#2b2274]"
            }), Z.maskName, " ", i.jsx("span", {
              className: `font-display ${K.text}`,
              children: Z.sound
            })]
          }, Z.id)
        })
      })
    }), i.jsx("div", {
      className: "mt-7 grid gap-5 md:grid-cols-2",
      children: z.map((Z, K) => {
        const {
          before: Q,
          word: Ot,
          after: I
        } = _p(Z.sentence, Z.target), lt = J.answers[Z.id], Ht = lt === Z.type, ot = lt ? Vt[lt] : null, gt = Xt.find(St => St.id === Z.type);
        return i.jsx(mt, {
          delay: K % 4 * 60,
          children: i.jsxs("div", {
            className: `ink flex h-full flex-col gap-3 rounded-[18px] bg-[#fbf6e6] p-4 shadow-[5px_5px_0_#2b2274] transition ${J.checked?Ht?"border-[#3a8f3d]":"border-[#d43d87]":""}`,
            children: [i.jsxs("div", {
              className: "flex items-start justify-between gap-2",
              children: [i.jsx("span", {
                className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 border-[#2b2274] bg-white font-display text-sm font-700 text-[#2b2274]",
                children: K + 1
              }), i.jsx(Vn, {
                text: Z.sentence,
                size: "sm"
              })]
            }), i.jsxs("p", {
              className: "text-[17px] font-700 leading-relaxed text-[#1b1b2a]",
              children: [Q, i.jsx("span", {
                className: `mx-0.5 rounded-md border-[3px] border-[#2b2274] px-1.5 py-0.5 font-display uppercase tracking-wide transition-colors ${ot?ot.on:"bg-white text-[#2b2274]"}`,
                style: {
                  backgroundColor: ot ? ot.solid : void 0
                },
                children: Ot
              }), I]
            }), i.jsx("p", {
              className: "font-hand text-lg font-700 leading-tight text-[#4a3fa0]",
              children: Z.translation
            }), i.jsxs("div", {
              className: "mt-auto flex items-center justify-between gap-2 pt-1",
              children: [i.jsx("div", {
                className: "flex gap-2",
                children: Xt.map(St => {
                  const Nt = Vt[St.id],
                    F = lt === St.id;
                  return i.jsx("button", {
                    type: "button",
                    disabled: J.checked,
                    onClick: () => v(Z.id, St.id),
                    "aria-label": `Окрасить слово: ${St.maskName}`,
                    style: {
                      backgroundColor: Nt.hex
                    },
                    className: `h-8 w-8 rounded-md border-[3px] border-[#2b2274] transition disabled:cursor-not-allowed disabled:opacity-40 ${F?"scale-110 shadow-[4px_4px_0_#2b2274]":"shadow-[2px_2px_0_#2b2274] hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#2b2274]"}`
                  }, St.id)
                })
              }), J.checked && i.jsx("span", {
                className: "font-display text-xl font-700",
                children: Ht ? "✓" : "✗"
              })]
            }), J.checked && !Ht && i.jsxs("p", {
              className: "rounded-md border-2 border-dashed border-[#2b2274]/40 bg-white/70 px-2 py-1 text-xs font-700 text-[#1b1b2a]",
              children: ["Почему: верная маска — ", gt.maskName, " ", gt.sound, ". Сосед справа: ", gt.neighborHint, "."]
            })]
          })
        }, Z.id)
      })
    }), i.jsxs("div", {
      className: "mt-8 flex flex-col items-center gap-3",
      children: [i.jsx("div", {
        className: "h-3 w-full max-w-sm overflow-hidden rounded-full border-2 border-[#2b2274] bg-white",
        children: i.jsx("div", {
          className: "h-full bg-[#ffd23f] transition-all duration-500",
          style: {
            width: `${h/z.length*100}%`
          }
        })
      }), i.jsxs("p", {
        className: "font-display text-sm font-600 uppercase tracking-[0.14em] text-[#2b2274]",
        children: ["Раскрашено ", h, " из ", z.length]
      }), J.checked ? i.jsxs("div", {
        className: "flex flex-col items-center gap-3",
        children: [i.jsxs("p", {
          className: "rounded-xl border-[3px] border-[#2b2274] bg-[#ffd23f] px-5 py-3 font-display text-xl font-700 uppercase tracking-[0.06em] text-[#2b2274] pop-sm",
          children: [G === z.length ? "Bingo! " : G >= z.length - 2 ? "Отлично! " : "Хорошая попытка! ", G, " / ", z.length]
        }), i.jsx("button", {
          type: "button",
          onClick: () => V({
            answers: {},
            checked: !1
          }),
          className: "rounded-md border-[3px] border-[#2b2274] bg-white px-5 py-2 font-display text-sm font-600 uppercase tracking-[0.12em] text-[#2b2274] shadow-[3px_3px_0_#2b2274] transition hover:-translate-y-0.5",
          children: "Попробовать снова"
        })]
      }) : i.jsx("button", {
        type: "button",
        disabled: !p,
        onClick: () => V(Z => ({
          ...Z,
          checked: !0
        })),
        className: "rounded-xl border-[3px] border-[#2b2274] bg-[#3a8f3d] px-8 py-3 font-display text-lg font-700 uppercase tracking-[0.08em] text-white pop transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0",
        children: "Проверить"
      })]
    })]
  })
}
const $p = [{
  id: "q1",
  text: "Что ты узнаёшь сразу?",
  options: ["Короткая [ɪ]", "Имя [aɪ]", "IR [ɜː]", "IRE [aɪə]"]
}, {
  id: "q2",
  text: "Y сегодня больше помогала или путала?",
  options: ["Помогала", "Путала", "50 / 50"]
}, {
  id: "q3",
  text: "Что смотришь первым?",
  options: ["Всё слово", "Соседа справа"]
}];

function t1() {
  const r = TClive("letterIY_final", {
    answers: {},
    checked: !1
  }), [z, S] = Me("letterIY_reflection", {}), x = r.checked, TCfi = pt.useMemo(TCfinalItems, []);
  return i.jsx("section", {
    id: "final",
    className: "relative py-14 sm:py-20",
    children: i.jsxs("div", {
      className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
      children: [i.jsx(mt, {
        children: i.jsxs("div", {
          className: "grid items-center gap-6 lg:grid-cols-[1.2fr_1fr]",
          children: [i.jsx("div", {
            children: i.jsx(tj, {
              storageKey: "letterIY_final",
              items: TCfi,
              stepLabel: "Этап 7 · Финальная миссия",
              title: "Открой калитку I/Y",
              subtitle: "Шпаргалки больше нет. Прочитай карточку вслух, найди слово с I или Y и назови его маску — раскрась в нужный цвет. Порядок выбираешь сам.",
              accent: "#a01558"
            })
          }), i.jsx("div", {
            className: "order-first lg:order-last",
            children: i.jsxs(va, {
              tone: "white",
              className: "relative flex flex-col items-center p-5",
              children: [i.jsx(_d, {
                open: x,
                className: "w-full max-w-[16rem]"
              }), x ? i.jsxs("div", {
                className: "mt-3 flex flex-col items-center gap-2",
                children: [i.jsx(Yp, {
                  children: "Дело I/Y закрыто"
                }), i.jsx("p", {
                  className: "text-center font-hand text-xl font-700 text-[#4a3fa0]",
                  children: "Стеф ставит штамп. Калитка открыта!"
                }), i.jsxs("p", {
                  className: "rounded-xl border-[3px] border-[#2b2274] bg-[#ffd23f] px-4 py-2 text-center font-display text-lg font-700 uppercase tracking-[0.12em] text-[#2b2274]",
                  children: ["Код: ", TCCODE]
                })]
              }) : i.jsx("p", {
                className: "mt-3 text-center font-display text-sm font-600 uppercase tracking-[0.14em] text-[#2b2274]/80",
                children: "🔒 Калитка откроется после проверки карточек"
              })]
            })
          })]
        })
      }), i.jsx(mt, {
        delay: 80,
        children: i.jsxs("div", {
          className: "dots-ink mt-10 rounded-[18px] border-[3px] border-[#2b2274] bg-[#fbf6e6] p-5 pop sm:p-7",
          children: [i.jsx("h3", {
            className: "font-display text-xl font-700 uppercase tracking-[0.04em] text-[#2b2274]",
            children: "Три вопроса детектива"
          }), i.jsx("div", {
            className: "mt-4 grid gap-4 md:grid-cols-3",
            children: $p.map(A => i.jsxs("div", {
              className: "rounded-[14px] border-2 border-[#2b2274]/25 bg-white/70 p-3",
              children: [i.jsx("p", {
                className: "text-sm font-700 text-[#1b1b2a]",
                children: A.text
              }), i.jsx("div", {
                className: "mt-2 flex flex-wrap gap-1.5",
                children: A.options.map(T => {
                  const J = z[A.id] === T;
                  return i.jsx("button", {
                    type: "button",
                    onClick: () => S(V => ({
                      ...V,
                      [A.id]: T
                    })),
                    className: `rounded-md border-2 border-[#2b2274] px-2.5 py-1 font-display text-xs font-600 uppercase tracking-[0.06em] transition ${J?"bg-[#2b2274] text-white shadow-[3px_3px_0_#ffd23f]":"bg-white text-[#2b2274] shadow-[2px_2px_0_#2b2274] hover:-translate-y-0.5"}`,
                    children: T
                  }, T)
                })
              })]
            }, A.id))
          }), i.jsx("p", {
            className: "mt-4 font-hand text-xl font-700 leading-snug text-[#4a3fa0]",
            children: "«I не меняется просто так. Y не прячется просто так. Меняются соседи. Ты сегодня смотрел на них»."
          })]
        })
      })]
    })
  })
}
const gs = ["Повторил(-а) 4 маски I в «Досье» (плавающая кнопка)", "Разобрал(-а) все 16 улик по корзинам", "Нашёл(-ла) двойников Y: sky, gym, Byrd", "Раскрасил(-а) сад и поймал(-а) шпионов на своём пути", "Прочитал(-а) 8 предложений ниже вслух 3 раза", "Придумал(-а) своё слово на каждую маску I"];


const IYhwBank = [{
  id: "closed",
  label: "Маска 1 · pig [ɪ]",
  options: ["sit", "milk", "hill", "gym", "system", "kite", "shirt", "hire"],
  ok: ["sit", "milk", "hill", "gym", "system"]
}, {
  id: "magic",
  label: "Маска 2 · fine [aɪ]",
  options: ["kite", "like", "sky", "my", "bye", "pig", "shirt", "fire"],
  ok: ["kite", "like", "sky", "my", "bye"]
}, {
  id: "ir",
  label: "Маска 3 · shirt [ɜː]",
  options: ["girl", "skirt", "Sir", "first", "Byrd", "hire", "milk", "sky"],
  ok: ["girl", "skirt", "Sir", "first", "Byrd"]
}, {
  id: "ire",
  label: "Маска 4 · hire [aɪə]",
  options: ["fire", "tire", "wire", "spire", "shirt", "fine", "gym", "my"],
  ok: ["fire", "tire", "wire", "spire"]
}];

function IYhwWords() {
  const [r, z] = Me("letterIY_hw_words", {});
  return i.jsxs("div", {
    className: "dots-ink mt-7 rounded-[18px] border-[3px] border-[#2b2274] bg-[#fbf6e6] p-5 pop sm:p-7",
    children: [i.jsx("h3", {
      className: "font-display text-xl font-700 uppercase tracking-[0.04em] text-[#2b2274]",
      children: "Своё слово на каждую маску"
    }), i.jsx("p", {
      className: "mt-2 text-sm leading-relaxed text-[#1b1b2a]/80",
      children: "Choose one word for each mask from the bank. There are trick words in every row. Tap a word — do not type it."
    }), i.jsx("div", {
      className: "mt-4 grid gap-4 md:grid-cols-2",
      children: IYhwBank.map(T => {
        const J = r[T.id],
          V = T.ok.includes(J);
        return i.jsxs("div", {
          className: "rounded-[14px] border-2 border-[#2b2274]/30 bg-white/70 p-3",
          children: [i.jsx("p", {
            className: "text-sm font-700 text-[#1b1b2a]",
            children: T.label
          }), i.jsx("div", {
            className: "mt-2 flex flex-wrap gap-1.5",
            children: T.options.map(h => {
              const p = J === h;
              return i.jsx("button", {
                type: "button",
                onClick: () => {
                  He(h), z(G => ({
                    ...G,
                    [T.id]: h
                  }))
                },
                className: `rounded-md border-2 border-[#2b2274] px-2 py-1 font-display text-xs font-600 uppercase tracking-[0.06em] transition ${p?V?"bg-[#3a8f3d] text-white shadow-[3px_3px_0_#2b2274]":"bg-[#d43d87] text-white shadow-[3px_3px_0_#2b2274]":"bg-white text-[#2b2274] shadow-[2px_2px_0_#2b2274] hover:-translate-y-0.5"}`,
                children: h
              }, h)
            })
          }), J && i.jsx("p", {
            className: `mt-2 text-xs font-700 ${V?"text-[#3a8f3d]":"text-[#d43d87]"}`,
            children: V ? "✓ Эта маска подходит." : "✗ Почему: это слово другой маски. Посмотри на соседа справа."
          })]
        }, T.id)
      })
    })]
  })
}
function e1() {
  const [r, z] = Me("letterIY_hw_checklist", {}), S = Object.values(r).filter(Boolean).length;
  return i.jsx("section", {
    id: "homework",
    className: "relative py-14 sm:py-20",
    children: i.jsxs("div", {
      className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
      children: [i.jsx(mt, {
        children: i.jsxs(va, {
          tone: "olive",
          className: "p-5 sm:p-7",
          children: [i.jsx(na, {
            color: "#1a5f9c",
            children: "Этап 8 · Домашнее задание"
          }), i.jsx(he, {
            className: "mt-3 text-2xl sm:text-3xl",
            children: "Досье на дом"
          }), i.jsx("p", {
            className: "mt-3 max-w-2xl text-[15px] leading-relaxed text-[#1b1b2a]",
            children: "Homework: tick the list, choose one word for each I-mask from the word bank, and colour the words in the sentences. These sentences are new — they are not the same as the gate cards in class. Your progress is saved in this browser."
          }), i.jsx("p", {
            className: "mt-2 max-w-2xl text-sm leading-relaxed text-[#1b1b2a]/80",
            children: "Закрепи дело дома: отметь пункты чек-листа, выбери своё слово на каждую маску I из банка и раскрась слова в новых предложениях."
          }), i.jsx("div", {
            className: "mt-4 flex flex-wrap gap-2",
            children: Xt.map(x => {
              const A = Vt[x.id];
              return i.jsxs("span", {
                style: {
                  backgroundColor: A.solid
                },
                className: "rounded-md border-2 border-[#2b2274] px-2.5 py-1 font-display text-xs font-600 uppercase tracking-[0.12em] text-white shadow-[2px_2px_0_#2b2274]",
                children: [x.maskName, " ", x.sound]
              }, x.id)
            })
          })]
        })
      }), i.jsx(mt, {
        delay: 80,
        children: i.jsxs("div", {
          className: "dots-ink mt-7 rounded-[18px] border-[3px] border-[#2b2274] bg-[#fbf6e6] p-5 pop sm:p-7",
          children: [i.jsx("h3", {
            className: "font-display text-xl font-700 uppercase tracking-[0.04em] text-[#2b2274]",
            children: "Чек-лист детектива ✅"
          }), i.jsx("ul", {
            className: "mt-4 grid gap-1.5 sm:grid-cols-2",
            children: gs.map((x, A) => i.jsx("li", {
              children: i.jsxs("label", {
                className: "flex cursor-pointer items-center gap-3 rounded-md border-2 border-transparent px-2 py-2 transition hover:border-[#2b2274]/20 hover:bg-white/60",
                children: [i.jsx("input", {
                  type: "checkbox",
                  checked: !!r[A],
                  onChange: () => z(T => ({
                    ...T,
                    [A]: !T[A]
                  })),
                  className: "h-5 w-5 shrink-0 accent-[#d43d87]"
                }), i.jsx("span", {
                  className: `text-sm font-700 sm:text-base ${r[A]?"text-[#1b1b2a]/45 line-through":"text-[#1b1b2a]"}`,
                  children: x
                })]
              })
            }, A))
          }), i.jsx("div", {
            className: "mt-4 h-3 w-full overflow-hidden rounded-full border-2 border-[#2b2274] bg-white",
            children: i.jsx("div", {
              className: "h-full bg-[#ffd23f] transition-all duration-500",
              style: {
                width: `${S/gs.length*100}%`
              }
            })
          }), i.jsxs("p", {
            className: "mt-2 text-right font-display text-xs font-600 uppercase tracking-[0.16em] text-[#4a3fa0]",
            children: [S, " / ", gs.length, " выполнено"]
          })]
        })
      }), i.jsx(mt, {
        delay: 100,
        children: i.jsx(IYhwWords, {})
      }), i.jsx("div", {
        className: "mt-12",
        children: i.jsx(tj, {
          storageKey: "letterIY_homework_exercise",
          items: Zp,
          stepLabel: "Задание на дом",
          title: "Раскрась слово в предложении",
          subtitle: "Как в классе: прочитай предложение вслух, найди слово с I или Y и закрась его в цвет маски. Кнопка 🔊 подскажет произношение.",
          accent: "#2a6b2d"
        })
      })]
    })
  })
}

function a1() {
  return i.jsx("footer", {
    className: "border-t-[3px] border-[#2b2274] bg-[#2b2274] py-10 text-white",
    children: i.jsxs("div", {
      className: "mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-center sm:px-6 lg:px-8",
      children: [i.jsxs("div", {
        className: "flex items-center gap-2 font-display text-xl font-700 uppercase tracking-[0.08em]",
        children: [i.jsx("span", {
          className: "flex h-9 w-9 items-center justify-center rounded-md border-[3px] border-white bg-[#ffd23f] text-lg text-[#2b2274]",
          children: "I·Y"
        }), "Дело «I / Y»: буква и её двойник"]
      }), i.jsx("div", {
        className: "flex flex-wrap justify-center gap-2",
        children: [
          ["#a01558", "короткая [ɪ] · pig"],
          ["#2a6b2d", "имя [aɪ] · fine"],
          ["#7a4e00", "IR [ɜː] · shirt"],
          ["#1a5f9c", "IRE [aɪə] · hire"]
        ].map(([r, z]) => i.jsx("span", {
          style: {
            backgroundColor: r
          },
          className: "rounded-md border-2 border-white px-2.5 py-1 font-display text-xs font-600 uppercase tracking-[0.12em] text-white",
          children: z
        }, z))
      }), i.jsx("p", {
        className: "max-w-lg font-hand text-xl font-700 text-[#ffd23f]",
        children: "«I не меняется просто так. Y не прячется просто так. Меняются соседи — смотри на них!»"
      }), i.jsx("p", {
        className: "text-xs text-white/60",
        children: "Прогресс сохраняется автоматически в этом браузере."
      })]
    })
  })
}

function l1({
  onClick: r
}) {
  return i.jsxs("button", {
    type: "button",
    onClick: r,
    "aria-label": "Открыть досье с масками I и ролями Y",
    className: "fixed bottom-20 right-4 z-50 flex items-center gap-2 rounded-xl border-[3px] border-[#2b2274] bg-[#ffd23f] py-2.5 pl-3.5 pr-4 font-display text-base font-700 uppercase tracking-[0.12em] text-[#2b2274] shadow-[6px_6px_0_#2b2274] transition hover:-translate-y-1 hover:shadow-[9px_9px_0_#2b2274] active:translate-y-0 active:shadow-[3px_3px_0_#2b2274] sm:bottom-24 sm:right-8",
    children: [i.jsx("span", {
      className: "text-xl",
      children: "🎭"
    }), i.jsx("span", {
      className: "hidden sm:inline",
      children: "Досье"
    }), i.jsx("span", {
      className: "absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#2b2274] bg-[#d43d87] font-display text-[10px] font-700 text-white",
      children: "4"
    })]
  })
}

function n1({
  open: r,
  onClose: z
}) {
  return pt.useEffect(() => {
    if (!r) return;
    const S = x => x.key === "Escape" && z();
    return document.addEventListener("keydown", S), document.body.style.overflow = "hidden", () => {
      document.removeEventListener("keydown", S), document.body.style.overflow = ""
    }
  }, [r, z]), r ? i.jsx("div", {
    className: "fixed inset-0 z-[100] flex items-end justify-center bg-[#2b2274]/60 p-0 backdrop-blur-[2px] sm:items-center sm:p-6",
    onClick: z,
    children: i.jsxs("div", {
      className: "relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-t-[22px] border-[3px] border-[#2b2274] bg-[#fbf6e6] p-5 shadow-[0_-6px_0_#2b2274] sm:rounded-[18px] sm:p-8 sm:shadow-[10px_10px_0_#2b2274]",
      onClick: S => S.stopPropagation(),
      children: [i.jsxs("div", {
        className: "mb-5 flex items-start justify-between gap-4",
        children: [i.jsxs("div", {
          children: [i.jsx("span", {
            className: "inline-block -rotate-2 rounded-md border-[3px] border-[#2b2274] bg-[#2f7cc7] px-3 py-1 font-display text-xs font-600 uppercase tracking-[0.18em] text-white pop-sm",
            children: "Досье младшего детектива"
          }), i.jsx(he, {
            className: "mt-3 text-2xl sm:text-3xl",
            children: "Маски I и роли Y"
          }), i.jsx("p", {
            className: "mt-2 text-sm text-[#1b1b2a]/70",
            children: "Возвращайся сюда в любой момент. Сначала смотри на соседа справа!"
          })]
        }), i.jsx("button", {
          type: "button",
          onClick: z,
          "aria-label": "Закрыть",
          className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-[3px] border-[#2b2274] bg-[#ffd23f] font-display text-lg font-700 text-[#2b2274] shadow-[4px_4px_0_#2b2274] transition hover:rotate-6 active:translate-y-0.5",
          children: "✕"
        })]
      }), i.jsx("div", {
        className: "grid gap-5 sm:grid-cols-2",
        children: Xt.map(S => i.jsx($d, {
          type: S
        }, S.id))
      }), i.jsxs("div", {
        className: "mt-5 rounded-[14px] border-[3px] border-[#2b2274] bg-white p-4",
        children: [i.jsx("p", {
          className: "font-display text-sm font-700 uppercase tracking-[0.1em] text-[#2b2274]",
          children: "🪞 Двойник Y — берёт маску I"
        }), i.jsx("div", {
          className: "mt-3 grid gap-2 sm:grid-cols-3",
          children: Qd.map(S => {
            const x = Vt[S.mask];
            return i.jsxs("div", {
              className: `rounded-md border-2 border-[#2b2274] p-2 ${x.bgLight}`,
              children: [i.jsx("p", {
                className: "text-xs font-700 text-[#1b1b2a]",
                children: S.where
              }), i.jsx("p", {
                className: `font-display text-base font-700 ${x.text}`,
                children: S.sound
              }), i.jsx("div", {
                className: "mt-1 flex flex-wrap gap-1",
                children: S.examples.slice(0, 3).map(A => i.jsx("button", {
                  type: "button",
                  onClick: () => He(A),
                  className: "rounded border border-[#2b2274] bg-white px-1.5 text-xs font-700 text-[#2b2274]",
                  children: A
                }, A))
              })]
            }, S.id)
          })
        })]
      })]
    })
  }) : null
}

function Dalwe({
  to: r,
  label: z = "Дальше"
}) {
  return i.jsx("div", {
    className: "flex justify-center px-4 pb-2",
    children: i.jsx("button", {
      type: "button",
      onClick: () => document.getElementById(r)?.scrollIntoView({
        behavior: "smooth"
      }),
      className: "rounded-xl border-[3px] border-[#2b2274] bg-[#ffd23f] px-7 py-2.5 font-display text-base font-700 uppercase tracking-[0.08em] text-[#2b2274] shadow-[4px_4px_0_#2b2274] transition hover:-translate-y-1 hover:shadow-[7px_7px_0_#2b2274]",
      children: z
    })
  })
}

function c1() {
  const [r, z] = pt.useState(!1);
  return i.jsxs("div", {
    className: "relative min-h-screen overflow-x-hidden bg-[#93d5ea] font-sans text-[#1b1b2a]",
    children: [i.jsx("div", {
      className: "pointer-events-none fixed inset-0 z-0 halftone opacity-60",
      "aria-hidden": "true",
      children: i.jsx("div", {
        className: "rays absolute inset-[-40%]"
      })
    }), i.jsxs("div", {
      className: "relative z-10",
      children: [i.jsx(Dp, {}), i.jsxs("main", {
        children: [i.jsx(Bp, {
          onStart: () => document.getElementById("rules")?.scrollIntoView({
            behavior: "smooth"
          })
        }), i.jsx(Kp, {}), i.jsx(Dalwe, {
          to: "masks",
          label: "Дальше: маски I"
        }), i.jsx(Ip, {}), i.jsx(Dalwe, {
          to: "clues",
          label: "Дальше: улики"
        }), i.jsx(Xp, {}), i.jsx(Dalwe, {
          to: "twin",
          label: "Дальше: двойник Y"
        }), i.jsx(Ep, {}), i.jsx(Dalwe, {
          to: "garden",
          label: "Дальше: сад"
        }), i.jsx(Lp, {}), i.jsx(Dalwe, {
          to: "spy",
          label: "Дальше: шпионы"
        }), i.jsx(Qp, {}), i.jsx(Dalwe, {
          to: "game",
          label: "Дальше: игра"
        }), i.jsx(Cp, {}), i.jsx(Dalwe, {
          to: "final",
          label: "Дальше: калитка"
        }), i.jsx(t1, {}), i.jsx(Dalwe, {
          to: "homework",
          label: "Дальше: домашка"
        }), i.jsx(e1, {})]
      }), i.jsx(a1, {})]
    }), i.jsx(l1, {
      onClick: () => z(!0)
    }), i.jsx(n1, {
      open: r,
      onClose: () => z(!1)
    })]
  })
}
Wp.createRoot(document.getElementById("root")).render(i.jsx(pt.StrictMode, {
  children: i.jsx(c1, {})
}));
window.__IY = {
  key: TCK,
  code: TCCODE,
  masks: tu,
  clues: Ms,
  twins: Nl,
  garden: ha,
  spy: qp,
  paths: Bd,
  final: Vp,
  homework: Zp,
  hwBank: IYhwBank,
  checklist: gs
};
