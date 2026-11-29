(function(){const f=document.createElement("link").relList;if(f&&f.supports&&f.supports("modulepreload"))return;for(const m of document.querySelectorAll('link[rel="modulepreload"]'))r(m);new MutationObserver(m=>{for(const b of m)if(b.type==="childList")for(const A of b.addedNodes)A.tagName==="LINK"&&A.rel==="modulepreload"&&r(A)}).observe(document,{childList:!0,subtree:!0});function d(m){const b={};return m.integrity&&(b.integrity=m.integrity),m.referrerPolicy&&(b.referrerPolicy=m.referrerPolicy),m.crossOrigin==="use-credentials"?b.credentials="include":m.crossOrigin==="anonymous"?b.credentials="omit":b.credentials="same-origin",b}function r(m){if(m.ep)return;m.ep=!0;const b=d(m);fetch(m.href,b)}})();var Pu={exports:{}},ts={};var bm;function qg(){if(bm)return ts;bm=1;var u=Symbol.for("react.transitional.element"),f=Symbol.for("react.fragment");function d(r,m,b){var A=null;if(b!==void 0&&(A=""+b),m.key!==void 0&&(A=""+m.key),"key"in m){b={};for(var H in m)H!=="key"&&(b[H]=m[H])}else b=m;return m=b.ref,{$$typeof:u,type:r,key:A,ref:m!==void 0?m:null,props:b}}return ts.Fragment=f,ts.jsx=d,ts.jsxs=d,ts}var vm;function Lg(){return vm||(vm=1,Pu.exports=qg()),Pu.exports}var i=Lg(),Ju={exports:{}},se={};var ym;function Fg(){if(ym)return se;ym=1;var u=Symbol.for("react.transitional.element"),f=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),b=Symbol.for("react.consumer"),A=Symbol.for("react.context"),H=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),O=Symbol.for("react.lazy"),y=Symbol.for("react.activity"),C=Symbol.iterator;function N(v){return v===null||typeof v!="object"?null:(v=C&&v[C]||v["@@iterator"],typeof v=="function"?v:null)}var L={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},q=Object.assign,ee={};function D(v,k,F){this.props=v,this.context=k,this.refs=ee,this.updater=F||L}D.prototype.isReactComponent={},D.prototype.setState=function(v,k){if(typeof v!="object"&&typeof v!="function"&&v!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,v,k,"setState")},D.prototype.forceUpdate=function(v){this.updater.enqueueForceUpdate(this,v,"forceUpdate")};function K(){}K.prototype=D.prototype;function P(v,k,F){this.props=v,this.context=k,this.refs=ee,this.updater=F||L}var M=P.prototype=new K;M.constructor=P,q(M,D.prototype),M.isPureReactComponent=!0;var Y=Array.isArray;function ce(){}var te={H:null,A:null,T:null,S:null},J=Object.prototype.hasOwnProperty;function Qe(v,k,F){var I=F.ref;return{$$typeof:u,type:v,key:k,ref:I!==void 0?I:null,props:F}}function Jt(v,k){return Qe(v.type,k,v.props)}function ht(v){return typeof v=="object"&&v!==null&&v.$$typeof===u}function Ze(v){var k={"=":"=0",":":"=2"};return"$"+v.replace(/[=:]/g,function(F){return k[F]})}var Kt=/\/+/g;function pt(v,k){return typeof v=="object"&&v!==null&&v.key!=null?Ze(""+v.key):k.toString(36)}function Be(v){switch(v.status){case"fulfilled":return v.value;case"rejected":throw v.reason;default:switch(typeof v.status=="string"?v.then(ce,ce):(v.status="pending",v.then(function(k){v.status==="pending"&&(v.status="fulfilled",v.value=k)},function(k){v.status==="pending"&&(v.status="rejected",v.reason=k)})),v.status){case"fulfilled":return v.value;case"rejected":throw v.reason}}throw v}function X(v,k,F,I,ne){var re=typeof v;(re==="undefined"||re==="boolean")&&(v=null);var le=!1;if(v===null)le=!0;else switch(re){case"bigint":case"string":case"number":le=!0;break;case"object":switch(v.$$typeof){case u:case f:le=!0;break;case O:return le=v._init,X(le(v._payload),k,F,I,ne)}}if(le)return ne=ne(v),le=I===""?"."+pt(v,0):I,Y(ne)?(F="",le!=null&&(F=le.replace(Kt,"$&/")+"/"),X(ne,k,F,"",function(Yt){return Yt})):ne!=null&&(ht(ne)&&(ne=Jt(ne,F+(ne.key==null||v&&v.key===ne.key?"":(""+ne.key).replace(Kt,"$&/")+"/")+le)),k.push(ne)),1;le=0;var We=I===""?".":I+":";if(Y(v))for(var Xe=0;Xe<v.length;Xe++)I=v[Xe],re=We+pt(I,Xe),le+=X(I,k,F,re,ne);else if(Xe=N(v),typeof Xe=="function")for(v=Xe.call(v),Xe=0;!(I=v.next()).done;)I=I.value,re=We+pt(I,Xe++),le+=X(I,k,F,re,ne);else if(re==="object"){if(typeof v.then=="function")return X(Be(v),k,F,I,ne);throw k=String(v),Error("Objects are not valid as a React child (found: "+(k==="[object Object]"?"object with keys {"+Object.keys(v).join(", ")+"}":k)+"). If you meant to render a collection of children, use an array instead.")}return le}function Z(v,k,F){if(v==null)return v;var I=[],ne=0;return X(v,I,"","",function(re){return k.call(F,re,ne++)}),I}function Q(v){if(v._status===-1){var k=v._result;k=k(),k.then(function(F){(v._status===0||v._status===-1)&&(v._status=1,v._result=F)},function(F){(v._status===0||v._status===-1)&&(v._status=2,v._result=F)}),v._status===-1&&(v._status=0,v._result=k)}if(v._status===1)return v._result.default;throw v._result}var ye=typeof reportError=="function"?reportError:function(v){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var k=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof v=="object"&&v!==null&&typeof v.message=="string"?String(v.message):String(v),error:v});if(!window.dispatchEvent(k))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",v);return}console.error(v)},Ae={map:Z,forEach:function(v,k,F){Z(v,function(){k.apply(this,arguments)},F)},count:function(v){var k=0;return Z(v,function(){k++}),k},toArray:function(v){return Z(v,function(k){return k})||[]},only:function(v){if(!ht(v))throw Error("React.Children.only expected to receive a single React element child.");return v}};return se.Activity=y,se.Children=Ae,se.Component=D,se.Fragment=d,se.Profiler=m,se.PureComponent=P,se.StrictMode=r,se.Suspense=x,se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=te,se.__COMPILER_RUNTIME={__proto__:null,c:function(v){return te.H.useMemoCache(v)}},se.cache=function(v){return function(){return v.apply(null,arguments)}},se.cacheSignal=function(){return null},se.cloneElement=function(v,k,F){if(v==null)throw Error("The argument must be a React element, but you passed "+v+".");var I=q({},v.props),ne=v.key;if(k!=null)for(re in k.key!==void 0&&(ne=""+k.key),k)!J.call(k,re)||re==="key"||re==="__self"||re==="__source"||re==="ref"&&k.ref===void 0||(I[re]=k[re]);var re=arguments.length-2;if(re===1)I.children=F;else if(1<re){for(var le=Array(re),We=0;We<re;We++)le[We]=arguments[We+2];I.children=le}return Qe(v.type,ne,I)},se.createContext=function(v){return v={$$typeof:A,_currentValue:v,_currentValue2:v,_threadCount:0,Provider:null,Consumer:null},v.Provider=v,v.Consumer={$$typeof:b,_context:v},v},se.createElement=function(v,k,F){var I,ne={},re=null;if(k!=null)for(I in k.key!==void 0&&(re=""+k.key),k)J.call(k,I)&&I!=="key"&&I!=="__self"&&I!=="__source"&&(ne[I]=k[I]);var le=arguments.length-2;if(le===1)ne.children=F;else if(1<le){for(var We=Array(le),Xe=0;Xe<le;Xe++)We[Xe]=arguments[Xe+2];ne.children=We}if(v&&v.defaultProps)for(I in le=v.defaultProps,le)ne[I]===void 0&&(ne[I]=le[I]);return Qe(v,re,ne)},se.createRef=function(){return{current:null}},se.forwardRef=function(v){return{$$typeof:H,render:v}},se.isValidElement=ht,se.lazy=function(v){return{$$typeof:O,_payload:{_status:-1,_result:v},_init:Q}},se.memo=function(v,k){return{$$typeof:p,type:v,compare:k===void 0?null:k}},se.startTransition=function(v){var k=te.T,F={};te.T=F;try{var I=v(),ne=te.S;ne!==null&&ne(F,I),typeof I=="object"&&I!==null&&typeof I.then=="function"&&I.then(ce,ye)}catch(re){ye(re)}finally{k!==null&&F.types!==null&&(k.types=F.types),te.T=k}},se.unstable_useCacheRefresh=function(){return te.H.useCacheRefresh()},se.use=function(v){return te.H.use(v)},se.useActionState=function(v,k,F){return te.H.useActionState(v,k,F)},se.useCallback=function(v,k){return te.H.useCallback(v,k)},se.useContext=function(v){return te.H.useContext(v)},se.useDebugValue=function(){},se.useDeferredValue=function(v,k){return te.H.useDeferredValue(v,k)},se.useEffect=function(v,k){return te.H.useEffect(v,k)},se.useEffectEvent=function(v){return te.H.useEffectEvent(v)},se.useId=function(){return te.H.useId()},se.useImperativeHandle=function(v,k,F){return te.H.useImperativeHandle(v,k,F)},se.useInsertionEffect=function(v,k){return te.H.useInsertionEffect(v,k)},se.useLayoutEffect=function(v,k){return te.H.useLayoutEffect(v,k)},se.useMemo=function(v,k){return te.H.useMemo(v,k)},se.useOptimistic=function(v,k){return te.H.useOptimistic(v,k)},se.useReducer=function(v,k,F){return te.H.useReducer(v,k,F)},se.useRef=function(v){return te.H.useRef(v)},se.useState=function(v){return te.H.useState(v)},se.useSyncExternalStore=function(v,k,F){return te.H.useSyncExternalStore(v,k,F)},se.useTransition=function(){return te.H.useTransition()},se.version="19.2.6",se}var wm;function fr(){return wm||(wm=1,Ju.exports=Fg()),Ju.exports}var ae=fr(),_u={exports:{}},ls={},$u={exports:{}},er={};var Am;function Kg(){return Am||(Am=1,(function(u){function f(X,Z){var Q=X.length;X.push(Z);e:for(;0<Q;){var ye=Q-1>>>1,Ae=X[ye];if(0<m(Ae,Z))X[ye]=Z,X[Q]=Ae,Q=ye;else break e}}function d(X){return X.length===0?null:X[0]}function r(X){if(X.length===0)return null;var Z=X[0],Q=X.pop();if(Q!==Z){X[0]=Q;e:for(var ye=0,Ae=X.length,v=Ae>>>1;ye<v;){var k=2*(ye+1)-1,F=X[k],I=k+1,ne=X[I];if(0>m(F,Q))I<Ae&&0>m(ne,F)?(X[ye]=ne,X[I]=Q,ye=I):(X[ye]=F,X[k]=Q,ye=k);else if(I<Ae&&0>m(ne,Q))X[ye]=ne,X[I]=Q,ye=I;else break e}}return Z}function m(X,Z){var Q=X.sortIndex-Z.sortIndex;return Q!==0?Q:X.id-Z.id}if(u.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var b=performance;u.unstable_now=function(){return b.now()}}else{var A=Date,H=A.now();u.unstable_now=function(){return A.now()-H}}var x=[],p=[],O=1,y=null,C=3,N=!1,L=!1,q=!1,ee=!1,D=typeof setTimeout=="function"?setTimeout:null,K=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function M(X){for(var Z=d(p);Z!==null;){if(Z.callback===null)r(p);else if(Z.startTime<=X)r(p),Z.sortIndex=Z.expirationTime,f(x,Z);else break;Z=d(p)}}function Y(X){if(q=!1,M(X),!L)if(d(x)!==null)L=!0,ce||(ce=!0,Ze());else{var Z=d(p);Z!==null&&Be(Y,Z.startTime-X)}}var ce=!1,te=-1,J=5,Qe=-1;function Jt(){return ee?!0:!(u.unstable_now()-Qe<J)}function ht(){if(ee=!1,ce){var X=u.unstable_now();Qe=X;var Z=!0;try{e:{L=!1,q&&(q=!1,K(te),te=-1),N=!0;var Q=C;try{t:{for(M(X),y=d(x);y!==null&&!(y.expirationTime>X&&Jt());){var ye=y.callback;if(typeof ye=="function"){y.callback=null,C=y.priorityLevel;var Ae=ye(y.expirationTime<=X);if(X=u.unstable_now(),typeof Ae=="function"){y.callback=Ae,M(X),Z=!0;break t}y===d(x)&&r(x),M(X)}else r(x);y=d(x)}if(y!==null)Z=!0;else{var v=d(p);v!==null&&Be(Y,v.startTime-X),Z=!1}}break e}finally{y=null,C=Q,N=!1}Z=void 0}}finally{Z?Ze():ce=!1}}}var Ze;if(typeof P=="function")Ze=function(){P(ht)};else if(typeof MessageChannel<"u"){var Kt=new MessageChannel,pt=Kt.port2;Kt.port1.onmessage=ht,Ze=function(){pt.postMessage(null)}}else Ze=function(){D(ht,0)};function Be(X,Z){te=D(function(){X(u.unstable_now())},Z)}u.unstable_IdlePriority=5,u.unstable_ImmediatePriority=1,u.unstable_LowPriority=4,u.unstable_NormalPriority=3,u.unstable_Profiling=null,u.unstable_UserBlockingPriority=2,u.unstable_cancelCallback=function(X){X.callback=null},u.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):J=0<X?Math.floor(1e3/X):5},u.unstable_getCurrentPriorityLevel=function(){return C},u.unstable_next=function(X){switch(C){case 1:case 2:case 3:var Z=3;break;default:Z=C}var Q=C;C=Z;try{return X()}finally{C=Q}},u.unstable_requestPaint=function(){ee=!0},u.unstable_runWithPriority=function(X,Z){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var Q=C;C=X;try{return Z()}finally{C=Q}},u.unstable_scheduleCallback=function(X,Z,Q){var ye=u.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?ye+Q:ye):Q=ye,X){case 1:var Ae=-1;break;case 2:Ae=250;break;case 5:Ae=1073741823;break;case 4:Ae=1e4;break;default:Ae=5e3}return Ae=Q+Ae,X={id:O++,callback:Z,priorityLevel:X,startTime:Q,expirationTime:Ae,sortIndex:-1},Q>ye?(X.sortIndex=Q,f(p,X),d(x)===null&&X===d(p)&&(q?(K(te),te=-1):q=!0,Be(Y,Q-ye))):(X.sortIndex=Ae,f(x,X),L||N||(L=!0,ce||(ce=!0,Ze()))),X},u.unstable_shouldYield=Jt,u.unstable_wrapCallback=function(X){var Z=C;return function(){var Q=C;C=Z;try{return X.apply(this,arguments)}finally{C=Q}}}})(er)),er}var Nm;function Yg(){return Nm||(Nm=1,$u.exports=Kg()),$u.exports}var tr={exports:{}},at={};var jm;function Zg(){if(jm)return at;jm=1;var u=fr();function f(x){var p="https://react.dev/errors/"+x;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var O=2;O<arguments.length;O++)p+="&args[]="+encodeURIComponent(arguments[O])}return"Minified React error #"+x+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(){}var r={d:{f:d,r:function(){throw Error(f(522))},D:d,C:d,L:d,m:d,X:d,S:d,M:d},p:0,findDOMNode:null},m=Symbol.for("react.portal");function b(x,p,O){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:m,key:y==null?null:""+y,children:x,containerInfo:p,implementation:O}}var A=u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function H(x,p){if(x==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return at.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,at.createPortal=function(x,p){var O=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(f(299));return b(x,p,null,O)},at.flushSync=function(x){var p=A.T,O=r.p;try{if(A.T=null,r.p=2,x)return x()}finally{A.T=p,r.p=O,r.d.f()}},at.preconnect=function(x,p){typeof x=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(x,p))},at.prefetchDNS=function(x){typeof x=="string"&&r.d.D(x)},at.preinit=function(x,p){if(typeof x=="string"&&p&&typeof p.as=="string"){var O=p.as,y=H(O,p.crossOrigin),C=typeof p.integrity=="string"?p.integrity:void 0,N=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;O==="style"?r.d.S(x,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:y,integrity:C,fetchPriority:N}):O==="script"&&r.d.X(x,{crossOrigin:y,integrity:C,fetchPriority:N,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},at.preinitModule=function(x,p){if(typeof x=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var O=H(p.as,p.crossOrigin);r.d.M(x,{crossOrigin:O,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&r.d.M(x)},at.preload=function(x,p){if(typeof x=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var O=p.as,y=H(O,p.crossOrigin);r.d.L(x,O,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},at.preloadModule=function(x,p){if(typeof x=="string")if(p){var O=H(p.as,p.crossOrigin);r.d.m(x,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:O,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else r.d.m(x)},at.requestFormReset=function(x){r.d.r(x)},at.unstable_batchedUpdates=function(x,p){return x(p)},at.useFormState=function(x,p,O){return A.H.useFormState(x,p,O)},at.useFormStatus=function(){return A.H.useHostTransitionStatus()},at.version="19.2.6",at}var zm;function Ig(){if(zm)return tr.exports;zm=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(f){console.error(f)}}return u(),tr.exports=Zg(),tr.exports}var Tm;function Rg(){if(Tm)return ls;Tm=1;var u=Yg(),f=fr(),d=Ig();function r(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)t+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function m(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function b(e){var t=e,l=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(l=t.return),e=t.return;while(e)}return t.tag===3?l:null}function A(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function H(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function x(e){if(b(e)!==e)throw Error(r(188))}function p(e){var t=e.alternate;if(!t){if(t=b(e),t===null)throw Error(r(188));return t!==e?null:e}for(var l=e,a=t;;){var n=l.return;if(n===null)break;var s=n.alternate;if(s===null){if(a=n.return,a!==null){l=a;continue}break}if(n.child===s.child){for(s=n.child;s;){if(s===l)return x(n),e;if(s===a)return x(n),t;s=s.sibling}throw Error(r(188))}if(l.return!==a.return)l=n,a=s;else{for(var c=!1,o=n.child;o;){if(o===l){c=!0,l=n,a=s;break}if(o===a){c=!0,a=n,l=s;break}o=o.sibling}if(!c){for(o=s.child;o;){if(o===l){c=!0,l=s,a=n;break}if(o===a){c=!0,a=s,l=n;break}o=o.sibling}if(!c)throw Error(r(189))}}if(l.alternate!==a)throw Error(r(190))}if(l.tag!==3)throw Error(r(188));return l.stateNode.current===l?e:t}function O(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=O(e),t!==null)return t;e=e.sibling}return null}var y=Object.assign,C=Symbol.for("react.element"),N=Symbol.for("react.transitional.element"),L=Symbol.for("react.portal"),q=Symbol.for("react.fragment"),ee=Symbol.for("react.strict_mode"),D=Symbol.for("react.profiler"),K=Symbol.for("react.consumer"),P=Symbol.for("react.context"),M=Symbol.for("react.forward_ref"),Y=Symbol.for("react.suspense"),ce=Symbol.for("react.suspense_list"),te=Symbol.for("react.memo"),J=Symbol.for("react.lazy"),Qe=Symbol.for("react.activity"),Jt=Symbol.for("react.memo_cache_sentinel"),ht=Symbol.iterator;function Ze(e){return e===null||typeof e!="object"?null:(e=ht&&e[ht]||e["@@iterator"],typeof e=="function"?e:null)}var Kt=Symbol.for("react.client.reference");function pt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Kt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case q:return"Fragment";case D:return"Profiler";case ee:return"StrictMode";case Y:return"Suspense";case ce:return"SuspenseList";case Qe:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case L:return"Portal";case P:return e.displayName||"Context";case K:return(e._context.displayName||"Context")+".Consumer";case M:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case te:return t=e.displayName||null,t!==null?t:pt(e.type)||"Memo";case J:t=e._payload,e=e._init;try{return pt(e(t))}catch{}}return null}var Be=Array.isArray,X=f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z=d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q={pending:!1,data:null,method:null,action:null},ye=[],Ae=-1;function v(e){return{current:e}}function k(e){0>Ae||(e.current=ye[Ae],ye[Ae]=null,Ae--)}function F(e,t){Ae++,ye[Ae]=e.current,e.current=t}var I=v(null),ne=v(null),re=v(null),le=v(null);function We(e,t){switch(F(re,t),F(ne,e),F(I,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Fd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Fd(t),e=Kd(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}k(I),F(I,e)}function Xe(){k(I),k(ne),k(re)}function Yt(e){e.memoizedState!==null&&F(le,e);var t=I.current,l=Kd(t,e.type);t!==l&&(F(ne,e),F(I,l))}function vl(e){ne.current===e&&(k(I),k(ne)),le.current===e&&(k(le),Jn._currentValue=Q)}var yl,pr;function Jl(e){if(yl===void 0)try{throw Error()}catch(l){var t=l.stack.trim().match(/\n( *(at )?)/);yl=t&&t[1]||"",pr=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+yl+e+pr}var Vi=!1;function ki(e,t){if(!e||Vi)return"";Vi=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var E=function(){throw Error()};if(Object.defineProperty(E.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(E,[])}catch(S){var T=S}Reflect.construct(e,[],E)}else{try{E.call()}catch(S){T=S}e.call(E.prototype)}}else{try{throw Error()}catch(S){T=S}(E=e())&&typeof E.catch=="function"&&E.catch(function(){})}}catch(S){if(S&&T&&typeof S.stack=="string")return[S.stack,T.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=a.DetermineComponentFrameRoot(),c=s[0],o=s[1];if(c&&o){var h=c.split(`
`),z=o.split(`
`);for(n=a=0;a<h.length&&!h[a].includes("DetermineComponentFrameRoot");)a++;for(;n<z.length&&!z[n].includes("DetermineComponentFrameRoot");)n++;if(a===h.length||n===z.length)for(a=h.length-1,n=z.length-1;1<=a&&0<=n&&h[a]!==z[n];)n--;for(;1<=a&&0<=n;a--,n--)if(h[a]!==z[n]){if(a!==1||n!==1)do if(a--,n--,0>n||h[a]!==z[n]){var U=`
`+h[a].replace(" at new "," at ");return e.displayName&&U.includes("<anonymous>")&&(U=U.replace("<anonymous>",e.displayName)),U}while(1<=a&&0<=n);break}}}finally{Vi=!1,Error.prepareStackTrace=l}return(l=e?e.displayName||e.name:"")?Jl(l):""}function gh(e,t){switch(e.tag){case 26:case 27:case 5:return Jl(e.type);case 16:return Jl("Lazy");case 13:return e.child!==t&&t!==null?Jl("Suspense Fallback"):Jl("Suspense");case 19:return Jl("SuspenseList");case 0:case 15:return ki(e.type,!1);case 11:return ki(e.type.render,!1);case 1:return ki(e.type,!0);case 31:return Jl("Activity");default:return""}}function gr(e){try{var t="",l=null;do t+=gh(e,l),l=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Ei=Object.prototype.hasOwnProperty,Oi=u.unstable_scheduleCallback,Di=u.unstable_cancelCallback,xh=u.unstable_shouldYield,bh=u.unstable_requestPaint,gt=u.unstable_now,vh=u.unstable_getCurrentPriorityLevel,xr=u.unstable_ImmediatePriority,br=u.unstable_UserBlockingPriority,ns=u.unstable_NormalPriority,yh=u.unstable_LowPriority,vr=u.unstable_IdlePriority,wh=u.log,Ah=u.unstable_setDisableYieldValue,rn=null,xt=null;function wl(e){if(typeof wh=="function"&&Ah(e),xt&&typeof xt.setStrictMode=="function")try{xt.setStrictMode(rn,e)}catch{}}var bt=Math.clz32?Math.clz32:zh,Nh=Math.log,jh=Math.LN2;function zh(e){return e>>>=0,e===0?32:31-(Nh(e)/jh|0)|0}var ss=256,is=262144,cs=4194304;function _l(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function us(e,t,l){var a=e.pendingLanes;if(a===0)return 0;var n=0,s=e.suspendedLanes,c=e.pingedLanes;e=e.warmLanes;var o=a&134217727;return o!==0?(a=o&~s,a!==0?n=_l(a):(c&=o,c!==0?n=_l(c):l||(l=o&~e,l!==0&&(n=_l(l))))):(o=a&~s,o!==0?n=_l(o):c!==0?n=_l(c):l||(l=a&~e,l!==0&&(n=_l(l)))),n===0?0:t!==0&&t!==n&&(t&s)===0&&(s=n&-n,l=t&-t,s>=l||s===32&&(l&4194048)!==0)?t:n}function on(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Th(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function yr(){var e=cs;return cs<<=1,(cs&62914560)===0&&(cs=4194304),e}function Qi(e){for(var t=[],l=0;31>l;l++)t.push(e);return t}function fn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Sh(e,t,l,a,n,s){var c=e.pendingLanes;e.pendingLanes=l,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=l,e.entangledLanes&=l,e.errorRecoveryDisabledLanes&=l,e.shellSuspendCounter=0;var o=e.entanglements,h=e.expirationTimes,z=e.hiddenUpdates;for(l=c&~l;0<l;){var U=31-bt(l),E=1<<U;o[U]=0,h[U]=-1;var T=z[U];if(T!==null)for(z[U]=null,U=0;U<T.length;U++){var S=T[U];S!==null&&(S.lane&=-536870913)}l&=~E}a!==0&&wr(e,a,0),s!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=s&~(c&~t))}function wr(e,t,l){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-bt(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|l&261930}function Ar(e,t){var l=e.entangledLanes|=t;for(e=e.entanglements;l;){var a=31-bt(l),n=1<<a;n&t|e[a]&t&&(e[a]|=t),l&=~n}}function Nr(e,t){var l=t&-t;return l=(l&42)!==0?1:qi(l),(l&(e.suspendedLanes|t))!==0?0:l}function qi(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Li(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function jr(){var e=Z.p;return e!==0?e:(e=window.event,e===void 0?32:fm(e.type))}function zr(e,t){var l=Z.p;try{return Z.p=e,t()}finally{Z.p=l}}var Al=Math.random().toString(36).slice(2),Je="__reactFiber$"+Al,it="__reactProps$"+Al,va="__reactContainer$"+Al,Fi="__reactEvents$"+Al,Hh="__reactListeners$"+Al,Xh="__reactHandles$"+Al,Tr="__reactResources$"+Al,dn="__reactMarker$"+Al;function Ki(e){delete e[Je],delete e[it],delete e[Fi],delete e[Hh],delete e[Xh]}function ya(e){var t=e[Je];if(t)return t;for(var l=e.parentNode;l;){if(t=l[va]||l[Je]){if(l=t.alternate,t.child!==null||l!==null&&l.child!==null)for(e=Gd(e);e!==null;){if(l=e[Je])return l;e=Gd(e)}return t}e=l,l=e.parentNode}return null}function wa(e){if(e=e[Je]||e[va]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function mn(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(r(33))}function Aa(e){var t=e[Tr];return t||(t=e[Tr]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Ge(e){e[dn]=!0}var Sr=new Set,Hr={};function $l(e,t){Na(e,t),Na(e+"Capture",t)}function Na(e,t){for(Hr[e]=t,e=0;e<t.length;e++)Sr.add(t[e])}var Ch=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Xr={},Cr={};function Uh(e){return Ei.call(Cr,e)?!0:Ei.call(Xr,e)?!1:Ch.test(e)?Cr[e]=!0:(Xr[e]=!0,!1)}function rs(e,t,l){if(Uh(t))if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+l)}}function os(e,t,l){if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+l)}}function _t(e,t,l,a){if(a===null)e.removeAttribute(l);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(l);return}e.setAttributeNS(t,l,""+a)}}function St(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ur(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Mh(e,t,l){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var n=a.get,s=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(c){l=""+c,s.call(this,c)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(c){l=""+c},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Yi(e){if(!e._valueTracker){var t=Ur(e)?"checked":"value";e._valueTracker=Mh(e,t,""+e[t])}}function Mr(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var l=t.getValue(),a="";return e&&(a=Ur(e)?e.checked?"true":"false":e.value),e=a,e!==l?(t.setValue(e),!0):!1}function fs(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Vh=/[\n"\\]/g;function Ht(e){return e.replace(Vh,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Zi(e,t,l,a,n,s,c,o){e.name="",c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.type=c:e.removeAttribute("type"),t!=null?c==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+St(t)):e.value!==""+St(t)&&(e.value=""+St(t)):c!=="submit"&&c!=="reset"||e.removeAttribute("value"),t!=null?Ii(e,c,St(t)):l!=null?Ii(e,c,St(l)):a!=null&&e.removeAttribute("value"),n==null&&s!=null&&(e.defaultChecked=!!s),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+St(o):e.removeAttribute("name")}function Vr(e,t,l,a,n,s,c,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.type=s),t!=null||l!=null){if(!(s!=="submit"&&s!=="reset"||t!=null)){Yi(e);return}l=l!=null?""+St(l):"",t=t!=null?""+St(t):l,o||t===e.value||(e.value=t),e.defaultValue=t}a=a??n,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=o?e.checked:!!a,e.defaultChecked=!!a,c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(e.name=c),Yi(e)}function Ii(e,t,l){t==="number"&&fs(e.ownerDocument)===e||e.defaultValue===""+l||(e.defaultValue=""+l)}function ja(e,t,l,a){if(e=e.options,t){t={};for(var n=0;n<l.length;n++)t["$"+l[n]]=!0;for(l=0;l<e.length;l++)n=t.hasOwnProperty("$"+e[l].value),e[l].selected!==n&&(e[l].selected=n),n&&a&&(e[l].defaultSelected=!0)}else{for(l=""+St(l),t=null,n=0;n<e.length;n++){if(e[n].value===l){e[n].selected=!0,a&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function kr(e,t,l){if(t!=null&&(t=""+St(t),t!==e.value&&(e.value=t),l==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=l!=null?""+St(l):""}function Er(e,t,l,a){if(t==null){if(a!=null){if(l!=null)throw Error(r(92));if(Be(a)){if(1<a.length)throw Error(r(93));a=a[0]}l=a}l==null&&(l=""),t=l}l=St(t),e.defaultValue=l,a=e.textContent,a===l&&a!==""&&a!==null&&(e.value=a),Yi(e)}function za(e,t){if(t){var l=e.firstChild;if(l&&l===e.lastChild&&l.nodeType===3){l.nodeValue=t;return}}e.textContent=t}var kh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Or(e,t,l){var a=t.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,l):typeof l!="number"||l===0||kh.has(t)?t==="float"?e.cssFloat=l:e[t]=(""+l).trim():e[t]=l+"px"}function Dr(e,t,l){if(t!=null&&typeof t!="object")throw Error(r(62));if(e=e.style,l!=null){for(var a in l)!l.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="");for(var n in t)a=t[n],t.hasOwnProperty(n)&&l[n]!==a&&Or(e,n,a)}else for(var s in t)t.hasOwnProperty(s)&&Or(e,s,t[s])}function Ri(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Eh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Oh=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ds(e){return Oh.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function $t(){}var Bi=null;function Wi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ta=null,Sa=null;function Qr(e){var t=wa(e);if(t&&(e=t.stateNode)){var l=e[it]||null;e:switch(e=t.stateNode,t.type){case"input":if(Zi(e,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),t=l.name,l.type==="radio"&&t!=null){for(l=e;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+Ht(""+t)+'"][type="radio"]'),t=0;t<l.length;t++){var a=l[t];if(a!==e&&a.form===e.form){var n=a[it]||null;if(!n)throw Error(r(90));Zi(a,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<l.length;t++)a=l[t],a.form===e.form&&Mr(a)}break e;case"textarea":kr(e,l.value,l.defaultValue);break e;case"select":t=l.value,t!=null&&ja(e,!!l.multiple,t,!1)}}}var Gi=!1;function qr(e,t,l){if(Gi)return e(t,l);Gi=!0;try{var a=e(t);return a}finally{if(Gi=!1,(Ta!==null||Sa!==null)&&($s(),Ta&&(t=Ta,e=Sa,Sa=Ta=null,Qr(t),e)))for(t=0;t<e.length;t++)Qr(e[t])}}function hn(e,t){var l=e.stateNode;if(l===null)return null;var a=l[it]||null;if(a===null)return null;l=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(l&&typeof l!="function")throw Error(r(231,t,typeof l));return l}var el=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Pi=!1;if(el)try{var pn={};Object.defineProperty(pn,"passive",{get:function(){Pi=!0}}),window.addEventListener("test",pn,pn),window.removeEventListener("test",pn,pn)}catch{Pi=!1}var Nl=null,Ji=null,ms=null;function Lr(){if(ms)return ms;var e,t=Ji,l=t.length,a,n="value"in Nl?Nl.value:Nl.textContent,s=n.length;for(e=0;e<l&&t[e]===n[e];e++);var c=l-e;for(a=1;a<=c&&t[l-a]===n[s-a];a++);return ms=n.slice(e,1<a?1-a:void 0)}function hs(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ps(){return!0}function Fr(){return!1}function ct(e){function t(l,a,n,s,c){this._reactName=l,this._targetInst=n,this.type=a,this.nativeEvent=s,this.target=c,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(l=e[o],this[o]=l?l(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ps:Fr,this.isPropagationStopped=Fr,this}return y(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=ps)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=ps)},persist:function(){},isPersistent:ps}),t}var ea={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},gs=ct(ea),gn=y({},ea,{view:0,detail:0}),Dh=ct(gn),_i,$i,xn,xs=y({},gn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==xn&&(xn&&e.type==="mousemove"?(_i=e.screenX-xn.screenX,$i=e.screenY-xn.screenY):$i=_i=0,xn=e),_i)},movementY:function(e){return"movementY"in e?e.movementY:$i}}),Kr=ct(xs),Qh=y({},xs,{dataTransfer:0}),qh=ct(Qh),Lh=y({},gn,{relatedTarget:0}),ec=ct(Lh),Fh=y({},ea,{animationName:0,elapsedTime:0,pseudoElement:0}),Kh=ct(Fh),Yh=y({},ea,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Zh=ct(Yh),Ih=y({},ea,{data:0}),Yr=ct(Ih),Rh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Bh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Wh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Gh(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Wh[e])?!!t[e]:!1}function tc(){return Gh}var Ph=y({},gn,{key:function(e){if(e.key){var t=Rh[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=hs(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Bh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tc,charCode:function(e){return e.type==="keypress"?hs(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?hs(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Jh=ct(Ph),_h=y({},xs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Zr=ct(_h),$h=y({},gn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tc}),ep=ct($h),tp=y({},ea,{propertyName:0,elapsedTime:0,pseudoElement:0}),lp=ct(tp),ap=y({},xs,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),np=ct(ap),sp=y({},ea,{newState:0,oldState:0}),ip=ct(sp),cp=[9,13,27,32],lc=el&&"CompositionEvent"in window,bn=null;el&&"documentMode"in document&&(bn=document.documentMode);var up=el&&"TextEvent"in window&&!bn,Ir=el&&(!lc||bn&&8<bn&&11>=bn),Rr=" ",Br=!1;function Wr(e,t){switch(e){case"keyup":return cp.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Gr(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ha=!1;function rp(e,t){switch(e){case"compositionend":return Gr(t);case"keypress":return t.which!==32?null:(Br=!0,Rr);case"textInput":return e=t.data,e===Rr&&Br?null:e;default:return null}}function op(e,t){if(Ha)return e==="compositionend"||!lc&&Wr(e,t)?(e=Lr(),ms=Ji=Nl=null,Ha=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ir&&t.locale!=="ko"?null:t.data;default:return null}}var fp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Pr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!fp[e.type]:t==="textarea"}function Jr(e,t,l,a){Ta?Sa?Sa.push(a):Sa=[a]:Ta=a,t=ii(t,"onChange"),0<t.length&&(l=new gs("onChange","change",null,l,a),e.push({event:l,listeners:t}))}var vn=null,yn=null;function dp(e){Ed(e,0)}function bs(e){var t=mn(e);if(Mr(t))return e}function _r(e,t){if(e==="change")return t}var $r=!1;if(el){var ac;if(el){var nc="oninput"in document;if(!nc){var eo=document.createElement("div");eo.setAttribute("oninput","return;"),nc=typeof eo.oninput=="function"}ac=nc}else ac=!1;$r=ac&&(!document.documentMode||9<document.documentMode)}function to(){vn&&(vn.detachEvent("onpropertychange",lo),yn=vn=null)}function lo(e){if(e.propertyName==="value"&&bs(yn)){var t=[];Jr(t,yn,e,Wi(e)),qr(dp,t)}}function mp(e,t,l){e==="focusin"?(to(),vn=t,yn=l,vn.attachEvent("onpropertychange",lo)):e==="focusout"&&to()}function hp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return bs(yn)}function pp(e,t){if(e==="click")return bs(t)}function gp(e,t){if(e==="input"||e==="change")return bs(t)}function xp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var vt=typeof Object.is=="function"?Object.is:xp;function wn(e,t){if(vt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var l=Object.keys(e),a=Object.keys(t);if(l.length!==a.length)return!1;for(a=0;a<l.length;a++){var n=l[a];if(!Ei.call(t,n)||!vt(e[n],t[n]))return!1}return!0}function ao(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function no(e,t){var l=ao(e);e=0;for(var a;l;){if(l.nodeType===3){if(a=e+l.textContent.length,e<=t&&a>=t)return{node:l,offset:t-e};e=a}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=ao(l)}}function so(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?so(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function io(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=fs(e.document);t instanceof e.HTMLIFrameElement;){try{var l=typeof t.contentWindow.location.href=="string"}catch{l=!1}if(l)e=t.contentWindow;else break;t=fs(e.document)}return t}function sc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var bp=el&&"documentMode"in document&&11>=document.documentMode,Xa=null,ic=null,An=null,cc=!1;function co(e,t,l){var a=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;cc||Xa==null||Xa!==fs(a)||(a=Xa,"selectionStart"in a&&sc(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),An&&wn(An,a)||(An=a,a=ii(ic,"onSelect"),0<a.length&&(t=new gs("onSelect","select",null,t,l),e.push({event:t,listeners:a}),t.target=Xa)))}function ta(e,t){var l={};return l[e.toLowerCase()]=t.toLowerCase(),l["Webkit"+e]="webkit"+t,l["Moz"+e]="moz"+t,l}var Ca={animationend:ta("Animation","AnimationEnd"),animationiteration:ta("Animation","AnimationIteration"),animationstart:ta("Animation","AnimationStart"),transitionrun:ta("Transition","TransitionRun"),transitionstart:ta("Transition","TransitionStart"),transitioncancel:ta("Transition","TransitionCancel"),transitionend:ta("Transition","TransitionEnd")},uc={},uo={};el&&(uo=document.createElement("div").style,"AnimationEvent"in window||(delete Ca.animationend.animation,delete Ca.animationiteration.animation,delete Ca.animationstart.animation),"TransitionEvent"in window||delete Ca.transitionend.transition);function la(e){if(uc[e])return uc[e];if(!Ca[e])return e;var t=Ca[e],l;for(l in t)if(t.hasOwnProperty(l)&&l in uo)return uc[e]=t[l];return e}var ro=la("animationend"),oo=la("animationiteration"),fo=la("animationstart"),vp=la("transitionrun"),yp=la("transitionstart"),wp=la("transitioncancel"),mo=la("transitionend"),ho=new Map,rc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");rc.push("scrollEnd");function Dt(e,t){ho.set(e,t),$l(t,[e])}var vs=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Xt=[],Ua=0,oc=0;function ys(){for(var e=Ua,t=oc=Ua=0;t<e;){var l=Xt[t];Xt[t++]=null;var a=Xt[t];Xt[t++]=null;var n=Xt[t];Xt[t++]=null;var s=Xt[t];if(Xt[t++]=null,a!==null&&n!==null){var c=a.pending;c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n}s!==0&&po(l,n,s)}}function ws(e,t,l,a){Xt[Ua++]=e,Xt[Ua++]=t,Xt[Ua++]=l,Xt[Ua++]=a,oc|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function fc(e,t,l,a){return ws(e,t,l,a),As(e)}function aa(e,t){return ws(e,null,null,t),As(e)}function po(e,t,l){e.lanes|=l;var a=e.alternate;a!==null&&(a.lanes|=l);for(var n=!1,s=e.return;s!==null;)s.childLanes|=l,a=s.alternate,a!==null&&(a.childLanes|=l),s.tag===22&&(e=s.stateNode,e===null||e._visibility&1||(n=!0)),e=s,s=s.return;return e.tag===3?(s=e.stateNode,n&&t!==null&&(n=31-bt(l),e=s.hiddenUpdates,a=e[n],a===null?e[n]=[t]:a.push(t),t.lane=l|536870912),s):null}function As(e){if(50<Zn)throw Zn=0,yu=null,Error(r(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ma={};function Ap(e,t,l,a){this.tag=e,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function yt(e,t,l,a){return new Ap(e,t,l,a)}function dc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function tl(e,t){var l=e.alternate;return l===null?(l=yt(e.tag,t,e.key,e.mode),l.elementType=e.elementType,l.type=e.type,l.stateNode=e.stateNode,l.alternate=e,e.alternate=l):(l.pendingProps=t,l.type=e.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=e.flags&65011712,l.childLanes=e.childLanes,l.lanes=e.lanes,l.child=e.child,l.memoizedProps=e.memoizedProps,l.memoizedState=e.memoizedState,l.updateQueue=e.updateQueue,t=e.dependencies,l.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},l.sibling=e.sibling,l.index=e.index,l.ref=e.ref,l.refCleanup=e.refCleanup,l}function go(e,t){e.flags&=65011714;var l=e.alternate;return l===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=l.childLanes,e.lanes=l.lanes,e.child=l.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=l.memoizedProps,e.memoizedState=l.memoizedState,e.updateQueue=l.updateQueue,e.type=l.type,t=l.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ns(e,t,l,a,n,s){var c=0;if(a=e,typeof e=="function")dc(e)&&(c=1);else if(typeof e=="string")c=Sg(e,l,I.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case Qe:return e=yt(31,l,t,n),e.elementType=Qe,e.lanes=s,e;case q:return na(l.children,n,s,t);case ee:c=8,n|=24;break;case D:return e=yt(12,l,t,n|2),e.elementType=D,e.lanes=s,e;case Y:return e=yt(13,l,t,n),e.elementType=Y,e.lanes=s,e;case ce:return e=yt(19,l,t,n),e.elementType=ce,e.lanes=s,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case P:c=10;break e;case K:c=9;break e;case M:c=11;break e;case te:c=14;break e;case J:c=16,a=null;break e}c=29,l=Error(r(130,e===null?"null":typeof e,"")),a=null}return t=yt(c,l,t,n),t.elementType=e,t.type=a,t.lanes=s,t}function na(e,t,l,a){return e=yt(7,e,a,t),e.lanes=l,e}function mc(e,t,l){return e=yt(6,e,null,t),e.lanes=l,e}function xo(e){var t=yt(18,null,null,0);return t.stateNode=e,t}function hc(e,t,l){return t=yt(4,e.children!==null?e.children:[],e.key,t),t.lanes=l,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var bo=new WeakMap;function Ct(e,t){if(typeof e=="object"&&e!==null){var l=bo.get(e);return l!==void 0?l:(t={value:e,source:t,stack:gr(t)},bo.set(e,t),t)}return{value:e,source:t,stack:gr(t)}}var Va=[],ka=0,js=null,Nn=0,Ut=[],Mt=0,jl=null,Zt=1,It="";function ll(e,t){Va[ka++]=Nn,Va[ka++]=js,js=e,Nn=t}function vo(e,t,l){Ut[Mt++]=Zt,Ut[Mt++]=It,Ut[Mt++]=jl,jl=e;var a=Zt;e=It;var n=32-bt(a)-1;a&=~(1<<n),l+=1;var s=32-bt(t)+n;if(30<s){var c=n-n%5;s=(a&(1<<c)-1).toString(32),a>>=c,n-=c,Zt=1<<32-bt(t)+n|l<<n|a,It=s+e}else Zt=1<<s|l<<n|a,It=e}function pc(e){e.return!==null&&(ll(e,1),vo(e,1,0))}function gc(e){for(;e===js;)js=Va[--ka],Va[ka]=null,Nn=Va[--ka],Va[ka]=null;for(;e===jl;)jl=Ut[--Mt],Ut[Mt]=null,It=Ut[--Mt],Ut[Mt]=null,Zt=Ut[--Mt],Ut[Mt]=null}function yo(e,t){Ut[Mt++]=Zt,Ut[Mt++]=It,Ut[Mt++]=jl,Zt=t.id,It=t.overflow,jl=e}var _e=null,Ce=null,ge=!1,zl=null,Vt=!1,xc=Error(r(519));function Tl(e){var t=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw jn(Ct(t,e)),xc}function wo(e){var t=e.stateNode,l=e.type,a=e.memoizedProps;switch(t[Je]=e,t[it]=a,l){case"dialog":me("cancel",t),me("close",t);break;case"iframe":case"object":case"embed":me("load",t);break;case"video":case"audio":for(l=0;l<Rn.length;l++)me(Rn[l],t);break;case"source":me("error",t);break;case"img":case"image":case"link":me("error",t),me("load",t);break;case"details":me("toggle",t);break;case"input":me("invalid",t),Vr(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":me("invalid",t);break;case"textarea":me("invalid",t),Er(t,a.value,a.defaultValue,a.children)}l=a.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||t.textContent===""+l||a.suppressHydrationWarning===!0||qd(t.textContent,l)?(a.popover!=null&&(me("beforetoggle",t),me("toggle",t)),a.onScroll!=null&&me("scroll",t),a.onScrollEnd!=null&&me("scrollend",t),a.onClick!=null&&(t.onclick=$t),t=!0):t=!1,t||Tl(e,!0)}function Ao(e){for(_e=e.return;_e;)switch(_e.tag){case 5:case 31:case 13:Vt=!1;return;case 27:case 3:Vt=!0;return;default:_e=_e.return}}function Ea(e){if(e!==_e)return!1;if(!ge)return Ao(e),ge=!0,!1;var t=e.tag,l;if((l=t!==3&&t!==27)&&((l=t===5)&&(l=e.type,l=!(l!=="form"&&l!=="button")||Eu(e.type,e.memoizedProps)),l=!l),l&&Ce&&Tl(e),Ao(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Ce=Wd(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Ce=Wd(e)}else t===27?(t=Ce,Ll(e.type)?(e=Lu,Lu=null,Ce=e):Ce=t):Ce=_e?Et(e.stateNode.nextSibling):null;return!0}function sa(){Ce=_e=null,ge=!1}function bc(){var e=zl;return e!==null&&(ft===null?ft=e:ft.push.apply(ft,e),zl=null),e}function jn(e){zl===null?zl=[e]:zl.push(e)}var vc=v(null),ia=null,al=null;function Sl(e,t,l){F(vc,t._currentValue),t._currentValue=l}function nl(e){e._currentValue=vc.current,k(vc)}function yc(e,t,l){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===l)break;e=e.return}}function wc(e,t,l,a){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var s=n.dependencies;if(s!==null){var c=n.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=n;for(var h=0;h<t.length;h++)if(o.context===t[h]){s.lanes|=l,o=s.alternate,o!==null&&(o.lanes|=l),yc(s.return,l,e),a||(c=null);break e}s=o.next}}else if(n.tag===18){if(c=n.return,c===null)throw Error(r(341));c.lanes|=l,s=c.alternate,s!==null&&(s.lanes|=l),yc(c,l,e),c=null}else c=n.child;if(c!==null)c.return=n;else for(c=n;c!==null;){if(c===e){c=null;break}if(n=c.sibling,n!==null){n.return=c.return,c=n;break}c=c.return}n=c}}function Oa(e,t,l,a){e=null;for(var n=t,s=!1;n!==null;){if(!s){if((n.flags&524288)!==0)s=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var c=n.alternate;if(c===null)throw Error(r(387));if(c=c.memoizedProps,c!==null){var o=n.type;vt(n.pendingProps.value,c.value)||(e!==null?e.push(o):e=[o])}}else if(n===le.current){if(c=n.alternate,c===null)throw Error(r(387));c.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(Jn):e=[Jn])}n=n.return}e!==null&&wc(t,e,l,a),t.flags|=262144}function zs(e){for(e=e.firstContext;e!==null;){if(!vt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ca(e){ia=e,al=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function $e(e){return No(ia,e)}function Ts(e,t){return ia===null&&ca(e),No(e,t)}function No(e,t){var l=t._currentValue;if(t={context:t,memoizedValue:l,next:null},al===null){if(e===null)throw Error(r(308));al=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else al=al.next=t;return l}var Np=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(l,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(l){return l()})}},jp=u.unstable_scheduleCallback,zp=u.unstable_NormalPriority,qe={$$typeof:P,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ac(){return{controller:new Np,data:new Map,refCount:0}}function zn(e){e.refCount--,e.refCount===0&&jp(zp,function(){e.controller.abort()})}var Tn=null,Nc=0,Da=0,Qa=null;function Tp(e,t){if(Tn===null){var l=Tn=[];Nc=0,Da=Tu(),Qa={status:"pending",value:void 0,then:function(a){l.push(a)}}}return Nc++,t.then(jo,jo),t}function jo(){if(--Nc===0&&Tn!==null){Qa!==null&&(Qa.status="fulfilled");var e=Tn;Tn=null,Da=0,Qa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Sp(e,t){var l=[],a={status:"pending",value:null,reason:null,then:function(n){l.push(n)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var n=0;n<l.length;n++)(0,l[n])(t)},function(n){for(a.status="rejected",a.reason=n,n=0;n<l.length;n++)(0,l[n])(void 0)}),a}var zo=X.S;X.S=function(e,t){rd=gt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Tp(e,t),zo!==null&&zo(e,t)};var ua=v(null);function jc(){var e=ua.current;return e!==null?e:He.pooledCache}function Ss(e,t){t===null?F(ua,ua.current):F(ua,t.pool)}function To(){var e=jc();return e===null?null:{parent:qe._currentValue,pool:e}}var qa=Error(r(460)),zc=Error(r(474)),Hs=Error(r(542)),Xs={then:function(){}};function So(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Ho(e,t,l){switch(l=e[l],l===void 0?e.push(t):l!==t&&(t.then($t,$t),t=l),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Co(e),e;default:if(typeof t.status=="string")t.then($t,$t);else{if(e=He,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=a}},function(a){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Co(e),e}throw oa=t,qa}}function ra(e){try{var t=e._init;return t(e._payload)}catch(l){throw l!==null&&typeof l=="object"&&typeof l.then=="function"?(oa=l,qa):l}}var oa=null;function Xo(){if(oa===null)throw Error(r(459));var e=oa;return oa=null,e}function Co(e){if(e===qa||e===Hs)throw Error(r(483))}var La=null,Sn=0;function Cs(e){var t=Sn;return Sn+=1,La===null&&(La=[]),Ho(La,e,t)}function Hn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Us(e,t){throw t.$$typeof===C?Error(r(525)):(e=Object.prototype.toString.call(t),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Uo(e){function t(w,g){if(e){var j=w.deletions;j===null?(w.deletions=[g],w.flags|=16):j.push(g)}}function l(w,g){if(!e)return null;for(;g!==null;)t(w,g),g=g.sibling;return null}function a(w){for(var g=new Map;w!==null;)w.key!==null?g.set(w.key,w):g.set(w.index,w),w=w.sibling;return g}function n(w,g){return w=tl(w,g),w.index=0,w.sibling=null,w}function s(w,g,j){return w.index=j,e?(j=w.alternate,j!==null?(j=j.index,j<g?(w.flags|=67108866,g):j):(w.flags|=67108866,g)):(w.flags|=1048576,g)}function c(w){return e&&w.alternate===null&&(w.flags|=67108866),w}function o(w,g,j,V){return g===null||g.tag!==6?(g=mc(j,w.mode,V),g.return=w,g):(g=n(g,j),g.return=w,g)}function h(w,g,j,V){var _=j.type;return _===q?U(w,g,j.props.children,V,j.key):g!==null&&(g.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===J&&ra(_)===g.type)?(g=n(g,j.props),Hn(g,j),g.return=w,g):(g=Ns(j.type,j.key,j.props,null,w.mode,V),Hn(g,j),g.return=w,g)}function z(w,g,j,V){return g===null||g.tag!==4||g.stateNode.containerInfo!==j.containerInfo||g.stateNode.implementation!==j.implementation?(g=hc(j,w.mode,V),g.return=w,g):(g=n(g,j.children||[]),g.return=w,g)}function U(w,g,j,V,_){return g===null||g.tag!==7?(g=na(j,w.mode,V,_),g.return=w,g):(g=n(g,j),g.return=w,g)}function E(w,g,j){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=mc(""+g,w.mode,j),g.return=w,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case N:return j=Ns(g.type,g.key,g.props,null,w.mode,j),Hn(j,g),j.return=w,j;case L:return g=hc(g,w.mode,j),g.return=w,g;case J:return g=ra(g),E(w,g,j)}if(Be(g)||Ze(g))return g=na(g,w.mode,j,null),g.return=w,g;if(typeof g.then=="function")return E(w,Cs(g),j);if(g.$$typeof===P)return E(w,Ts(w,g),j);Us(w,g)}return null}function T(w,g,j,V){var _=g!==null?g.key:null;if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return _!==null?null:o(w,g,""+j,V);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case N:return j.key===_?h(w,g,j,V):null;case L:return j.key===_?z(w,g,j,V):null;case J:return j=ra(j),T(w,g,j,V)}if(Be(j)||Ze(j))return _!==null?null:U(w,g,j,V,null);if(typeof j.then=="function")return T(w,g,Cs(j),V);if(j.$$typeof===P)return T(w,g,Ts(w,j),V);Us(w,j)}return null}function S(w,g,j,V,_){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return w=w.get(j)||null,o(g,w,""+V,_);if(typeof V=="object"&&V!==null){switch(V.$$typeof){case N:return w=w.get(V.key===null?j:V.key)||null,h(g,w,V,_);case L:return w=w.get(V.key===null?j:V.key)||null,z(g,w,V,_);case J:return V=ra(V),S(w,g,j,V,_)}if(Be(V)||Ze(V))return w=w.get(j)||null,U(g,w,V,_,null);if(typeof V.then=="function")return S(w,g,j,Cs(V),_);if(V.$$typeof===P)return S(w,g,j,Ts(g,V),_);Us(g,V)}return null}function R(w,g,j,V){for(var _=null,be=null,G=g,ue=g=0,pe=null;G!==null&&ue<j.length;ue++){G.index>ue?(pe=G,G=null):pe=G.sibling;var ve=T(w,G,j[ue],V);if(ve===null){G===null&&(G=pe);break}e&&G&&ve.alternate===null&&t(w,G),g=s(ve,g,ue),be===null?_=ve:be.sibling=ve,be=ve,G=pe}if(ue===j.length)return l(w,G),ge&&ll(w,ue),_;if(G===null){for(;ue<j.length;ue++)G=E(w,j[ue],V),G!==null&&(g=s(G,g,ue),be===null?_=G:be.sibling=G,be=G);return ge&&ll(w,ue),_}for(G=a(G);ue<j.length;ue++)pe=S(G,w,ue,j[ue],V),pe!==null&&(e&&pe.alternate!==null&&G.delete(pe.key===null?ue:pe.key),g=s(pe,g,ue),be===null?_=pe:be.sibling=pe,be=pe);return e&&G.forEach(function(Il){return t(w,Il)}),ge&&ll(w,ue),_}function $(w,g,j,V){if(j==null)throw Error(r(151));for(var _=null,be=null,G=g,ue=g=0,pe=null,ve=j.next();G!==null&&!ve.done;ue++,ve=j.next()){G.index>ue?(pe=G,G=null):pe=G.sibling;var Il=T(w,G,ve.value,V);if(Il===null){G===null&&(G=pe);break}e&&G&&Il.alternate===null&&t(w,G),g=s(Il,g,ue),be===null?_=Il:be.sibling=Il,be=Il,G=pe}if(ve.done)return l(w,G),ge&&ll(w,ue),_;if(G===null){for(;!ve.done;ue++,ve=j.next())ve=E(w,ve.value,V),ve!==null&&(g=s(ve,g,ue),be===null?_=ve:be.sibling=ve,be=ve);return ge&&ll(w,ue),_}for(G=a(G);!ve.done;ue++,ve=j.next())ve=S(G,w,ue,ve.value,V),ve!==null&&(e&&ve.alternate!==null&&G.delete(ve.key===null?ue:ve.key),g=s(ve,g,ue),be===null?_=ve:be.sibling=ve,be=ve);return e&&G.forEach(function(Qg){return t(w,Qg)}),ge&&ll(w,ue),_}function Se(w,g,j,V){if(typeof j=="object"&&j!==null&&j.type===q&&j.key===null&&(j=j.props.children),typeof j=="object"&&j!==null){switch(j.$$typeof){case N:e:{for(var _=j.key;g!==null;){if(g.key===_){if(_=j.type,_===q){if(g.tag===7){l(w,g.sibling),V=n(g,j.props.children),V.return=w,w=V;break e}}else if(g.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===J&&ra(_)===g.type){l(w,g.sibling),V=n(g,j.props),Hn(V,j),V.return=w,w=V;break e}l(w,g);break}else t(w,g);g=g.sibling}j.type===q?(V=na(j.props.children,w.mode,V,j.key),V.return=w,w=V):(V=Ns(j.type,j.key,j.props,null,w.mode,V),Hn(V,j),V.return=w,w=V)}return c(w);case L:e:{for(_=j.key;g!==null;){if(g.key===_)if(g.tag===4&&g.stateNode.containerInfo===j.containerInfo&&g.stateNode.implementation===j.implementation){l(w,g.sibling),V=n(g,j.children||[]),V.return=w,w=V;break e}else{l(w,g);break}else t(w,g);g=g.sibling}V=hc(j,w.mode,V),V.return=w,w=V}return c(w);case J:return j=ra(j),Se(w,g,j,V)}if(Be(j))return R(w,g,j,V);if(Ze(j)){if(_=Ze(j),typeof _!="function")throw Error(r(150));return j=_.call(j),$(w,g,j,V)}if(typeof j.then=="function")return Se(w,g,Cs(j),V);if(j.$$typeof===P)return Se(w,g,Ts(w,j),V);Us(w,j)}return typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint"?(j=""+j,g!==null&&g.tag===6?(l(w,g.sibling),V=n(g,j),V.return=w,w=V):(l(w,g),V=mc(j,w.mode,V),V.return=w,w=V),c(w)):l(w,g)}return function(w,g,j,V){try{Sn=0;var _=Se(w,g,j,V);return La=null,_}catch(G){if(G===qa||G===Hs)throw G;var be=yt(29,G,null,w.mode);return be.lanes=V,be.return=w,be}}}var fa=Uo(!0),Mo=Uo(!1),Hl=!1;function Tc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Sc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Xl(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Cl(e,t,l){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(we&2)!==0){var n=a.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),a.pending=t,t=As(e),po(e,null,l),t}return ws(e,a,t,l),As(e)}function Xn(e,t,l){if(t=t.updateQueue,t!==null&&(t=t.shared,(l&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,l|=a,t.lanes=l,Ar(e,l)}}function Hc(e,t){var l=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,l===a)){var n=null,s=null;if(l=l.firstBaseUpdate,l!==null){do{var c={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};s===null?n=s=c:s=s.next=c,l=l.next}while(l!==null);s===null?n=s=t:s=s.next=t}else n=s=t;l={baseState:a.baseState,firstBaseUpdate:n,lastBaseUpdate:s,shared:a.shared,callbacks:a.callbacks},e.updateQueue=l;return}e=l.lastBaseUpdate,e===null?l.firstBaseUpdate=t:e.next=t,l.lastBaseUpdate=t}var Xc=!1;function Cn(){if(Xc){var e=Qa;if(e!==null)throw e}}function Un(e,t,l,a){Xc=!1;var n=e.updateQueue;Hl=!1;var s=n.firstBaseUpdate,c=n.lastBaseUpdate,o=n.shared.pending;if(o!==null){n.shared.pending=null;var h=o,z=h.next;h.next=null,c===null?s=z:c.next=z,c=h;var U=e.alternate;U!==null&&(U=U.updateQueue,o=U.lastBaseUpdate,o!==c&&(o===null?U.firstBaseUpdate=z:o.next=z,U.lastBaseUpdate=h))}if(s!==null){var E=n.baseState;c=0,U=z=h=null,o=s;do{var T=o.lane&-536870913,S=T!==o.lane;if(S?(he&T)===T:(a&T)===T){T!==0&&T===Da&&(Xc=!0),U!==null&&(U=U.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var R=e,$=o;T=t;var Se=l;switch($.tag){case 1:if(R=$.payload,typeof R=="function"){E=R.call(Se,E,T);break e}E=R;break e;case 3:R.flags=R.flags&-65537|128;case 0:if(R=$.payload,T=typeof R=="function"?R.call(Se,E,T):R,T==null)break e;E=y({},E,T);break e;case 2:Hl=!0}}T=o.callback,T!==null&&(e.flags|=64,S&&(e.flags|=8192),S=n.callbacks,S===null?n.callbacks=[T]:S.push(T))}else S={lane:T,tag:o.tag,payload:o.payload,callback:o.callback,next:null},U===null?(z=U=S,h=E):U=U.next=S,c|=T;if(o=o.next,o===null){if(o=n.shared.pending,o===null)break;S=o,o=S.next,S.next=null,n.lastBaseUpdate=S,n.shared.pending=null}}while(!0);U===null&&(h=E),n.baseState=h,n.firstBaseUpdate=z,n.lastBaseUpdate=U,s===null&&(n.shared.lanes=0),El|=c,e.lanes=c,e.memoizedState=E}}function Vo(e,t){if(typeof e!="function")throw Error(r(191,e));e.call(t)}function ko(e,t){var l=e.callbacks;if(l!==null)for(e.callbacks=null,e=0;e<l.length;e++)Vo(l[e],t)}var Fa=v(null),Ms=v(0);function Eo(e,t){e=ml,F(Ms,e),F(Fa,t),ml=e|t.baseLanes}function Cc(){F(Ms,ml),F(Fa,Fa.current)}function Uc(){ml=Ms.current,k(Fa),k(Ms)}var wt=v(null),kt=null;function Ul(e){var t=e.alternate;F(Oe,Oe.current&1),F(wt,e),kt===null&&(t===null||Fa.current!==null||t.memoizedState!==null)&&(kt=e)}function Mc(e){F(Oe,Oe.current),F(wt,e),kt===null&&(kt=e)}function Oo(e){e.tag===22?(F(Oe,Oe.current),F(wt,e),kt===null&&(kt=e)):Ml()}function Ml(){F(Oe,Oe.current),F(wt,wt.current)}function At(e){k(wt),kt===e&&(kt=null),k(Oe)}var Oe=v(0);function Vs(e){for(var t=e;t!==null;){if(t.tag===13){var l=t.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||Qu(l)||qu(l)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var sl=0,ie=null,ze=null,Le=null,ks=!1,Ka=!1,da=!1,Es=0,Mn=0,Ya=null,Hp=0;function Ve(){throw Error(r(321))}function Vc(e,t){if(t===null)return!1;for(var l=0;l<t.length&&l<e.length;l++)if(!vt(e[l],t[l]))return!1;return!0}function kc(e,t,l,a,n,s){return sl=s,ie=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,X.H=e===null||e.memoizedState===null?yf:Gc,da=!1,s=l(a,n),da=!1,Ka&&(s=Qo(t,l,a,n)),Do(e),s}function Do(e){X.H=En;var t=ze!==null&&ze.next!==null;if(sl=0,Le=ze=ie=null,ks=!1,Mn=0,Ya=null,t)throw Error(r(300));e===null||Fe||(e=e.dependencies,e!==null&&zs(e)&&(Fe=!0))}function Qo(e,t,l,a){ie=e;var n=0;do{if(Ka&&(Ya=null),Mn=0,Ka=!1,25<=n)throw Error(r(301));if(n+=1,Le=ze=null,e.updateQueue!=null){var s=e.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}X.H=wf,s=t(l,a)}while(Ka);return s}function Xp(){var e=X.H,t=e.useState()[0];return t=typeof t.then=="function"?Vn(t):t,e=e.useState()[0],(ze!==null?ze.memoizedState:null)!==e&&(ie.flags|=1024),t}function Ec(){var e=Es!==0;return Es=0,e}function Oc(e,t,l){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l}function Dc(e){if(ks){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}ks=!1}sl=0,Le=ze=ie=null,Ka=!1,Mn=Es=0,Ya=null}function nt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Le===null?ie.memoizedState=Le=e:Le=Le.next=e,Le}function De(){if(ze===null){var e=ie.alternate;e=e!==null?e.memoizedState:null}else e=ze.next;var t=Le===null?ie.memoizedState:Le.next;if(t!==null)Le=t,ze=e;else{if(e===null)throw ie.alternate===null?Error(r(467)):Error(r(310));ze=e,e={memoizedState:ze.memoizedState,baseState:ze.baseState,baseQueue:ze.baseQueue,queue:ze.queue,next:null},Le===null?ie.memoizedState=Le=e:Le=Le.next=e}return Le}function Os(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vn(e){var t=Mn;return Mn+=1,Ya===null&&(Ya=[]),e=Ho(Ya,e,t),t=ie,(Le===null?t.memoizedState:Le.next)===null&&(t=t.alternate,X.H=t===null||t.memoizedState===null?yf:Gc),e}function Ds(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Vn(e);if(e.$$typeof===P)return $e(e)}throw Error(r(438,String(e)))}function Qc(e){var t=null,l=ie.updateQueue;if(l!==null&&(t=l.memoCache),t==null){var a=ie.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),l===null&&(l=Os(),ie.updateQueue=l),l.memoCache=t,l=t.data[t.index],l===void 0)for(l=t.data[t.index]=Array(e),a=0;a<e;a++)l[a]=Jt;return t.index++,l}function il(e,t){return typeof t=="function"?t(e):t}function Qs(e){var t=De();return qc(t,ze,e)}function qc(e,t,l){var a=e.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=l;var n=e.baseQueue,s=a.pending;if(s!==null){if(n!==null){var c=n.next;n.next=s.next,s.next=c}t.baseQueue=n=s,a.pending=null}if(s=e.baseState,n===null)e.memoizedState=s;else{t=n.next;var o=c=null,h=null,z=t,U=!1;do{var E=z.lane&-536870913;if(E!==z.lane?(he&E)===E:(sl&E)===E){var T=z.revertLane;if(T===0)h!==null&&(h=h.next={lane:0,revertLane:0,gesture:null,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null}),E===Da&&(U=!0);else if((sl&T)===T){z=z.next,T===Da&&(U=!0);continue}else E={lane:0,revertLane:z.revertLane,gesture:null,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null},h===null?(o=h=E,c=s):h=h.next=E,ie.lanes|=T,El|=T;E=z.action,da&&l(s,E),s=z.hasEagerState?z.eagerState:l(s,E)}else T={lane:E,revertLane:z.revertLane,gesture:z.gesture,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null},h===null?(o=h=T,c=s):h=h.next=T,ie.lanes|=E,El|=E;z=z.next}while(z!==null&&z!==t);if(h===null?c=s:h.next=o,!vt(s,e.memoizedState)&&(Fe=!0,U&&(l=Qa,l!==null)))throw l;e.memoizedState=s,e.baseState=c,e.baseQueue=h,a.lastRenderedState=s}return n===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Lc(e){var t=De(),l=t.queue;if(l===null)throw Error(r(311));l.lastRenderedReducer=e;var a=l.dispatch,n=l.pending,s=t.memoizedState;if(n!==null){l.pending=null;var c=n=n.next;do s=e(s,c.action),c=c.next;while(c!==n);vt(s,t.memoizedState)||(Fe=!0),t.memoizedState=s,t.baseQueue===null&&(t.baseState=s),l.lastRenderedState=s}return[s,a]}function qo(e,t,l){var a=ie,n=De(),s=ge;if(s){if(l===void 0)throw Error(r(407));l=l()}else l=t();var c=!vt((ze||n).memoizedState,l);if(c&&(n.memoizedState=l,Fe=!0),n=n.queue,Yc(Ko.bind(null,a,n,e),[e]),n.getSnapshot!==t||c||Le!==null&&Le.memoizedState.tag&1){if(a.flags|=2048,Za(9,{destroy:void 0},Fo.bind(null,a,n,l,t),null),He===null)throw Error(r(349));s||(sl&127)!==0||Lo(a,t,l)}return l}function Lo(e,t,l){e.flags|=16384,e={getSnapshot:t,value:l},t=ie.updateQueue,t===null?(t=Os(),ie.updateQueue=t,t.stores=[e]):(l=t.stores,l===null?t.stores=[e]:l.push(e))}function Fo(e,t,l,a){t.value=l,t.getSnapshot=a,Yo(t)&&Zo(e)}function Ko(e,t,l){return l(function(){Yo(t)&&Zo(e)})}function Yo(e){var t=e.getSnapshot;e=e.value;try{var l=t();return!vt(e,l)}catch{return!0}}function Zo(e){var t=aa(e,2);t!==null&&dt(t,e,2)}function Fc(e){var t=nt();if(typeof e=="function"){var l=e;if(e=l(),da){wl(!0);try{l()}finally{wl(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:il,lastRenderedState:e},t}function Io(e,t,l,a){return e.baseState=l,qc(e,ze,typeof a=="function"?a:il)}function Cp(e,t,l,a,n){if(Fs(e))throw Error(r(485));if(e=t.action,e!==null){var s={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(c){s.listeners.push(c)}};X.T!==null?l(!0):s.isTransition=!1,a(s),l=t.pending,l===null?(s.next=t.pending=s,Ro(t,s)):(s.next=l.next,t.pending=l.next=s)}}function Ro(e,t){var l=t.action,a=t.payload,n=e.state;if(t.isTransition){var s=X.T,c={};X.T=c;try{var o=l(n,a),h=X.S;h!==null&&h(c,o),Bo(e,t,o)}catch(z){Kc(e,t,z)}finally{s!==null&&c.types!==null&&(s.types=c.types),X.T=s}}else try{s=l(n,a),Bo(e,t,s)}catch(z){Kc(e,t,z)}}function Bo(e,t,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(a){Wo(e,t,a)},function(a){return Kc(e,t,a)}):Wo(e,t,l)}function Wo(e,t,l){t.status="fulfilled",t.value=l,Go(t),e.state=l,t=e.pending,t!==null&&(l=t.next,l===t?e.pending=null:(l=l.next,t.next=l,Ro(e,l)))}function Kc(e,t,l){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=l,Go(t),t=t.next;while(t!==a)}e.action=null}function Go(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Po(e,t){return t}function Jo(e,t){if(ge){var l=He.formState;if(l!==null){e:{var a=ie;if(ge){if(Ce){t:{for(var n=Ce,s=Vt;n.nodeType!==8;){if(!s){n=null;break t}if(n=Et(n.nextSibling),n===null){n=null;break t}}s=n.data,n=s==="F!"||s==="F"?n:null}if(n){Ce=Et(n.nextSibling),a=n.data==="F!";break e}}Tl(a)}a=!1}a&&(t=l[0])}}return l=nt(),l.memoizedState=l.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Po,lastRenderedState:t},l.queue=a,l=xf.bind(null,ie,a),a.dispatch=l,a=Fc(!1),s=Wc.bind(null,ie,!1,a.queue),a=nt(),n={state:t,dispatch:null,action:e,pending:null},a.queue=n,l=Cp.bind(null,ie,n,s,l),n.dispatch=l,a.memoizedState=e,[t,l,!1]}function _o(e){var t=De();return $o(t,ze,e)}function $o(e,t,l){if(t=qc(e,t,Po)[0],e=Qs(il)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Vn(t)}catch(c){throw c===qa?Hs:c}else a=t;t=De();var n=t.queue,s=n.dispatch;return l!==t.memoizedState&&(ie.flags|=2048,Za(9,{destroy:void 0},Up.bind(null,n,l),null)),[a,s,e]}function Up(e,t){e.action=t}function ef(e){var t=De(),l=ze;if(l!==null)return $o(t,l,e);De(),t=t.memoizedState,l=De();var a=l.queue.dispatch;return l.memoizedState=e,[t,a,!1]}function Za(e,t,l,a){return e={tag:e,create:l,deps:a,inst:t,next:null},t=ie.updateQueue,t===null&&(t=Os(),ie.updateQueue=t),l=t.lastEffect,l===null?t.lastEffect=e.next=e:(a=l.next,l.next=e,e.next=a,t.lastEffect=e),e}function tf(){return De().memoizedState}function qs(e,t,l,a){var n=nt();ie.flags|=e,n.memoizedState=Za(1|t,{destroy:void 0},l,a===void 0?null:a)}function Ls(e,t,l,a){var n=De();a=a===void 0?null:a;var s=n.memoizedState.inst;ze!==null&&a!==null&&Vc(a,ze.memoizedState.deps)?n.memoizedState=Za(t,s,l,a):(ie.flags|=e,n.memoizedState=Za(1|t,s,l,a))}function lf(e,t){qs(8390656,8,e,t)}function Yc(e,t){Ls(2048,8,e,t)}function Mp(e){ie.flags|=4;var t=ie.updateQueue;if(t===null)t=Os(),ie.updateQueue=t,t.events=[e];else{var l=t.events;l===null?t.events=[e]:l.push(e)}}function af(e){var t=De().memoizedState;return Mp({ref:t,nextImpl:e}),function(){if((we&2)!==0)throw Error(r(440));return t.impl.apply(void 0,arguments)}}function nf(e,t){return Ls(4,2,e,t)}function sf(e,t){return Ls(4,4,e,t)}function cf(e,t){if(typeof t=="function"){e=e();var l=t(e);return function(){typeof l=="function"?l():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function uf(e,t,l){l=l!=null?l.concat([e]):null,Ls(4,4,cf.bind(null,t,e),l)}function Zc(){}function rf(e,t){var l=De();t=t===void 0?null:t;var a=l.memoizedState;return t!==null&&Vc(t,a[1])?a[0]:(l.memoizedState=[e,t],e)}function of(e,t){var l=De();t=t===void 0?null:t;var a=l.memoizedState;if(t!==null&&Vc(t,a[1]))return a[0];if(a=e(),da){wl(!0);try{e()}finally{wl(!1)}}return l.memoizedState=[a,t],a}function Ic(e,t,l){return l===void 0||(sl&1073741824)!==0&&(he&261930)===0?e.memoizedState=t:(e.memoizedState=l,e=fd(),ie.lanes|=e,El|=e,l)}function ff(e,t,l,a){return vt(l,t)?l:Fa.current!==null?(e=Ic(e,l,a),vt(e,t)||(Fe=!0),e):(sl&42)===0||(sl&1073741824)!==0&&(he&261930)===0?(Fe=!0,e.memoizedState=l):(e=fd(),ie.lanes|=e,El|=e,t)}function df(e,t,l,a,n){var s=Z.p;Z.p=s!==0&&8>s?s:8;var c=X.T,o={};X.T=o,Wc(e,!1,t,l);try{var h=n(),z=X.S;if(z!==null&&z(o,h),h!==null&&typeof h=="object"&&typeof h.then=="function"){var U=Sp(h,a);kn(e,t,U,zt(e))}else kn(e,t,a,zt(e))}catch(E){kn(e,t,{then:function(){},status:"rejected",reason:E},zt())}finally{Z.p=s,c!==null&&o.types!==null&&(c.types=o.types),X.T=c}}function Vp(){}function Rc(e,t,l,a){if(e.tag!==5)throw Error(r(476));var n=mf(e).queue;df(e,n,t,Q,l===null?Vp:function(){return hf(e),l(a)})}function mf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Q,baseState:Q,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:il,lastRenderedState:Q},next:null};var l={};return t.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:il,lastRenderedState:l},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function hf(e){var t=mf(e);t.next===null&&(t=e.alternate.memoizedState),kn(e,t.next.queue,{},zt())}function Bc(){return $e(Jn)}function pf(){return De().memoizedState}function gf(){return De().memoizedState}function kp(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var l=zt();e=Xl(l);var a=Cl(t,e,l);a!==null&&(dt(a,t,l),Xn(a,t,l)),t={cache:Ac()},e.payload=t;return}t=t.return}}function Ep(e,t,l){var a=zt();l={lane:a,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Fs(e)?bf(t,l):(l=fc(e,t,l,a),l!==null&&(dt(l,e,a),vf(l,t,a)))}function xf(e,t,l){var a=zt();kn(e,t,l,a)}function kn(e,t,l,a){var n={lane:a,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null};if(Fs(e))bf(t,n);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=t.lastRenderedReducer,s!==null))try{var c=t.lastRenderedState,o=s(c,l);if(n.hasEagerState=!0,n.eagerState=o,vt(o,c))return ws(e,t,n,0),He===null&&ys(),!1}catch{}if(l=fc(e,t,n,a),l!==null)return dt(l,e,a),vf(l,t,a),!0}return!1}function Wc(e,t,l,a){if(a={lane:2,revertLane:Tu(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Fs(e)){if(t)throw Error(r(479))}else t=fc(e,l,a,2),t!==null&&dt(t,e,2)}function Fs(e){var t=e.alternate;return e===ie||t!==null&&t===ie}function bf(e,t){Ka=ks=!0;var l=e.pending;l===null?t.next=t:(t.next=l.next,l.next=t),e.pending=t}function vf(e,t,l){if((l&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,l|=a,t.lanes=l,Ar(e,l)}}var En={readContext:$e,use:Ds,useCallback:Ve,useContext:Ve,useEffect:Ve,useImperativeHandle:Ve,useLayoutEffect:Ve,useInsertionEffect:Ve,useMemo:Ve,useReducer:Ve,useRef:Ve,useState:Ve,useDebugValue:Ve,useDeferredValue:Ve,useTransition:Ve,useSyncExternalStore:Ve,useId:Ve,useHostTransitionStatus:Ve,useFormState:Ve,useActionState:Ve,useOptimistic:Ve,useMemoCache:Ve,useCacheRefresh:Ve};En.useEffectEvent=Ve;var yf={readContext:$e,use:Ds,useCallback:function(e,t){return nt().memoizedState=[e,t===void 0?null:t],e},useContext:$e,useEffect:lf,useImperativeHandle:function(e,t,l){l=l!=null?l.concat([e]):null,qs(4194308,4,cf.bind(null,t,e),l)},useLayoutEffect:function(e,t){return qs(4194308,4,e,t)},useInsertionEffect:function(e,t){qs(4,2,e,t)},useMemo:function(e,t){var l=nt();t=t===void 0?null:t;var a=e();if(da){wl(!0);try{e()}finally{wl(!1)}}return l.memoizedState=[a,t],a},useReducer:function(e,t,l){var a=nt();if(l!==void 0){var n=l(t);if(da){wl(!0);try{l(t)}finally{wl(!1)}}}else n=t;return a.memoizedState=a.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},a.queue=e,e=e.dispatch=Ep.bind(null,ie,e),[a.memoizedState,e]},useRef:function(e){var t=nt();return e={current:e},t.memoizedState=e},useState:function(e){e=Fc(e);var t=e.queue,l=xf.bind(null,ie,t);return t.dispatch=l,[e.memoizedState,l]},useDebugValue:Zc,useDeferredValue:function(e,t){var l=nt();return Ic(l,e,t)},useTransition:function(){var e=Fc(!1);return e=df.bind(null,ie,e.queue,!0,!1),nt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,l){var a=ie,n=nt();if(ge){if(l===void 0)throw Error(r(407));l=l()}else{if(l=t(),He===null)throw Error(r(349));(he&127)!==0||Lo(a,t,l)}n.memoizedState=l;var s={value:l,getSnapshot:t};return n.queue=s,lf(Ko.bind(null,a,s,e),[e]),a.flags|=2048,Za(9,{destroy:void 0},Fo.bind(null,a,s,l,t),null),l},useId:function(){var e=nt(),t=He.identifierPrefix;if(ge){var l=It,a=Zt;l=(a&~(1<<32-bt(a)-1)).toString(32)+l,t="_"+t+"R_"+l,l=Es++,0<l&&(t+="H"+l.toString(32)),t+="_"}else l=Hp++,t="_"+t+"r_"+l.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Bc,useFormState:Jo,useActionState:Jo,useOptimistic:function(e){var t=nt();t.memoizedState=t.baseState=e;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=l,t=Wc.bind(null,ie,!0,l),l.dispatch=t,[e,t]},useMemoCache:Qc,useCacheRefresh:function(){return nt().memoizedState=kp.bind(null,ie)},useEffectEvent:function(e){var t=nt(),l={impl:e};return t.memoizedState=l,function(){if((we&2)!==0)throw Error(r(440));return l.impl.apply(void 0,arguments)}}},Gc={readContext:$e,use:Ds,useCallback:rf,useContext:$e,useEffect:Yc,useImperativeHandle:uf,useInsertionEffect:nf,useLayoutEffect:sf,useMemo:of,useReducer:Qs,useRef:tf,useState:function(){return Qs(il)},useDebugValue:Zc,useDeferredValue:function(e,t){var l=De();return ff(l,ze.memoizedState,e,t)},useTransition:function(){var e=Qs(il)[0],t=De().memoizedState;return[typeof e=="boolean"?e:Vn(e),t]},useSyncExternalStore:qo,useId:pf,useHostTransitionStatus:Bc,useFormState:_o,useActionState:_o,useOptimistic:function(e,t){var l=De();return Io(l,ze,e,t)},useMemoCache:Qc,useCacheRefresh:gf};Gc.useEffectEvent=af;var wf={readContext:$e,use:Ds,useCallback:rf,useContext:$e,useEffect:Yc,useImperativeHandle:uf,useInsertionEffect:nf,useLayoutEffect:sf,useMemo:of,useReducer:Lc,useRef:tf,useState:function(){return Lc(il)},useDebugValue:Zc,useDeferredValue:function(e,t){var l=De();return ze===null?Ic(l,e,t):ff(l,ze.memoizedState,e,t)},useTransition:function(){var e=Lc(il)[0],t=De().memoizedState;return[typeof e=="boolean"?e:Vn(e),t]},useSyncExternalStore:qo,useId:pf,useHostTransitionStatus:Bc,useFormState:ef,useActionState:ef,useOptimistic:function(e,t){var l=De();return ze!==null?Io(l,ze,e,t):(l.baseState=e,[e,l.queue.dispatch])},useMemoCache:Qc,useCacheRefresh:gf};wf.useEffectEvent=af;function Pc(e,t,l,a){t=e.memoizedState,l=l(a,t),l=l==null?t:y({},t,l),e.memoizedState=l,e.lanes===0&&(e.updateQueue.baseState=l)}var Jc={enqueueSetState:function(e,t,l){e=e._reactInternals;var a=zt(),n=Xl(a);n.payload=t,l!=null&&(n.callback=l),t=Cl(e,n,a),t!==null&&(dt(t,e,a),Xn(t,e,a))},enqueueReplaceState:function(e,t,l){e=e._reactInternals;var a=zt(),n=Xl(a);n.tag=1,n.payload=t,l!=null&&(n.callback=l),t=Cl(e,n,a),t!==null&&(dt(t,e,a),Xn(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var l=zt(),a=Xl(l);a.tag=2,t!=null&&(a.callback=t),t=Cl(e,a,l),t!==null&&(dt(t,e,l),Xn(t,e,l))}};function Af(e,t,l,a,n,s,c){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,s,c):t.prototype&&t.prototype.isPureReactComponent?!wn(l,a)||!wn(n,s):!0}function Nf(e,t,l,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(l,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(l,a),t.state!==e&&Jc.enqueueReplaceState(t,t.state,null)}function ma(e,t){var l=t;if("ref"in t){l={};for(var a in t)a!=="ref"&&(l[a]=t[a])}if(e=e.defaultProps){l===t&&(l=y({},l));for(var n in e)l[n]===void 0&&(l[n]=e[n])}return l}function jf(e){vs(e)}function zf(e){console.error(e)}function Tf(e){vs(e)}function Ks(e,t){try{var l=e.onUncaughtError;l(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Sf(e,t,l){try{var a=e.onCaughtError;a(l.value,{componentStack:l.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function _c(e,t,l){return l=Xl(l),l.tag=3,l.payload={element:null},l.callback=function(){Ks(e,t)},l}function Hf(e){return e=Xl(e),e.tag=3,e}function Xf(e,t,l,a){var n=l.type.getDerivedStateFromError;if(typeof n=="function"){var s=a.value;e.payload=function(){return n(s)},e.callback=function(){Sf(t,l,a)}}var c=l.stateNode;c!==null&&typeof c.componentDidCatch=="function"&&(e.callback=function(){Sf(t,l,a),typeof n!="function"&&(Ol===null?Ol=new Set([this]):Ol.add(this));var o=a.stack;this.componentDidCatch(a.value,{componentStack:o!==null?o:""})})}function Op(e,t,l,a,n){if(l.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=l.alternate,t!==null&&Oa(t,l,n,!0),l=wt.current,l!==null){switch(l.tag){case 31:case 13:return kt===null?ei():l.alternate===null&&ke===0&&(ke=3),l.flags&=-257,l.flags|=65536,l.lanes=n,a===Xs?l.flags|=16384:(t=l.updateQueue,t===null?l.updateQueue=new Set([a]):t.add(a),Nu(e,a,n)),!1;case 22:return l.flags|=65536,a===Xs?l.flags|=16384:(t=l.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},l.updateQueue=t):(l=t.retryQueue,l===null?t.retryQueue=new Set([a]):l.add(a)),Nu(e,a,n)),!1}throw Error(r(435,l.tag))}return Nu(e,a,n),ei(),!1}if(ge)return t=wt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,a!==xc&&(e=Error(r(422),{cause:a}),jn(Ct(e,l)))):(a!==xc&&(t=Error(r(423),{cause:a}),jn(Ct(t,l))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,a=Ct(a,l),n=_c(e.stateNode,a,n),Hc(e,n),ke!==4&&(ke=2)),!1;var s=Error(r(520),{cause:a});if(s=Ct(s,l),Yn===null?Yn=[s]:Yn.push(s),ke!==4&&(ke=2),t===null)return!0;a=Ct(a,l),l=t;do{switch(l.tag){case 3:return l.flags|=65536,e=n&-n,l.lanes|=e,e=_c(l.stateNode,a,e),Hc(l,e),!1;case 1:if(t=l.type,s=l.stateNode,(l.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Ol===null||!Ol.has(s))))return l.flags|=65536,n&=-n,l.lanes|=n,n=Hf(n),Xf(n,e,l,a),Hc(l,n),!1}l=l.return}while(l!==null);return!1}var $c=Error(r(461)),Fe=!1;function et(e,t,l,a){t.child=e===null?Mo(t,null,l,a):fa(t,e.child,l,a)}function Cf(e,t,l,a,n){l=l.render;var s=t.ref;if("ref"in a){var c={};for(var o in a)o!=="ref"&&(c[o]=a[o])}else c=a;return ca(t),a=kc(e,t,l,c,s,n),o=Ec(),e!==null&&!Fe?(Oc(e,t,n),cl(e,t,n)):(ge&&o&&pc(t),t.flags|=1,et(e,t,a,n),t.child)}function Uf(e,t,l,a,n){if(e===null){var s=l.type;return typeof s=="function"&&!dc(s)&&s.defaultProps===void 0&&l.compare===null?(t.tag=15,t.type=s,Mf(e,t,s,a,n)):(e=Ns(l.type,null,a,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(s=e.child,!cu(e,n)){var c=s.memoizedProps;if(l=l.compare,l=l!==null?l:wn,l(c,a)&&e.ref===t.ref)return cl(e,t,n)}return t.flags|=1,e=tl(s,a),e.ref=t.ref,e.return=t,t.child=e}function Mf(e,t,l,a,n){if(e!==null){var s=e.memoizedProps;if(wn(s,a)&&e.ref===t.ref)if(Fe=!1,t.pendingProps=a=s,cu(e,n))(e.flags&131072)!==0&&(Fe=!0);else return t.lanes=e.lanes,cl(e,t,n)}return eu(e,t,l,a,n)}function Vf(e,t,l,a){var n=a.children,s=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(s=s!==null?s.baseLanes|l:l,e!==null){for(a=t.child=e.child,n=0;a!==null;)n=n|a.lanes|a.childLanes,a=a.sibling;a=n&~s}else a=0,t.child=null;return kf(e,t,s,l,a)}if((l&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ss(t,s!==null?s.cachePool:null),s!==null?Eo(t,s):Cc(),Oo(t);else return a=t.lanes=536870912,kf(e,t,s!==null?s.baseLanes|l:l,l,a)}else s!==null?(Ss(t,s.cachePool),Eo(t,s),Ml(),t.memoizedState=null):(e!==null&&Ss(t,null),Cc(),Ml());return et(e,t,n,l),t.child}function On(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function kf(e,t,l,a,n){var s=jc();return s=s===null?null:{parent:qe._currentValue,pool:s},t.memoizedState={baseLanes:l,cachePool:s},e!==null&&Ss(t,null),Cc(),Oo(t),e!==null&&Oa(e,t,a,!0),t.childLanes=n,null}function Ys(e,t){return t=Is({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Ef(e,t,l){return fa(t,e.child,null,l),e=Ys(t,t.pendingProps),e.flags|=2,At(t),t.memoizedState=null,e}function Dp(e,t,l){var a=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ge){if(a.mode==="hidden")return e=Ys(t,a),t.lanes=536870912,On(null,e);if(Mc(t),(e=Ce)?(e=Bd(e,Vt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:jl!==null?{id:Zt,overflow:It}:null,retryLane:536870912,hydrationErrors:null},l=xo(e),l.return=t,t.child=l,_e=t,Ce=null)):e=null,e===null)throw Tl(t);return t.lanes=536870912,null}return Ys(t,a)}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(Mc(t),n)if(t.flags&256)t.flags&=-257,t=Ef(e,t,l);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(r(558));else if(Fe||Oa(e,t,l,!1),n=(l&e.childLanes)!==0,Fe||n){if(a=He,a!==null&&(c=Nr(a,l),c!==0&&c!==s.retryLane))throw s.retryLane=c,aa(e,c),dt(a,e,c),$c;ei(),t=Ef(e,t,l)}else e=s.treeContext,Ce=Et(c.nextSibling),_e=t,ge=!0,zl=null,Vt=!1,e!==null&&yo(t,e),t=Ys(t,a),t.flags|=4096;return t}return e=tl(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Zs(e,t){var l=t.ref;if(l===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(r(284));(e===null||e.ref!==l)&&(t.flags|=4194816)}}function eu(e,t,l,a,n){return ca(t),l=kc(e,t,l,a,void 0,n),a=Ec(),e!==null&&!Fe?(Oc(e,t,n),cl(e,t,n)):(ge&&a&&pc(t),t.flags|=1,et(e,t,l,n),t.child)}function Of(e,t,l,a,n,s){return ca(t),t.updateQueue=null,l=Qo(t,a,l,n),Do(e),a=Ec(),e!==null&&!Fe?(Oc(e,t,s),cl(e,t,s)):(ge&&a&&pc(t),t.flags|=1,et(e,t,l,s),t.child)}function Df(e,t,l,a,n){if(ca(t),t.stateNode===null){var s=Ma,c=l.contextType;typeof c=="object"&&c!==null&&(s=$e(c)),s=new l(a,s),t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Jc,t.stateNode=s,s._reactInternals=t,s=t.stateNode,s.props=a,s.state=t.memoizedState,s.refs={},Tc(t),c=l.contextType,s.context=typeof c=="object"&&c!==null?$e(c):Ma,s.state=t.memoizedState,c=l.getDerivedStateFromProps,typeof c=="function"&&(Pc(t,l,c,a),s.state=t.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(c=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),c!==s.state&&Jc.enqueueReplaceState(s,s.state,null),Un(t,a,s,n),Cn(),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){s=t.stateNode;var o=t.memoizedProps,h=ma(l,o);s.props=h;var z=s.context,U=l.contextType;c=Ma,typeof U=="object"&&U!==null&&(c=$e(U));var E=l.getDerivedStateFromProps;U=typeof E=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,U||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||z!==c)&&Nf(t,s,a,c),Hl=!1;var T=t.memoizedState;s.state=T,Un(t,a,s,n),Cn(),z=t.memoizedState,o||T!==z||Hl?(typeof E=="function"&&(Pc(t,l,E,a),z=t.memoizedState),(h=Hl||Af(t,l,h,a,T,z,c))?(U||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=z),s.props=a,s.state=z,s.context=c,a=h):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{s=t.stateNode,Sc(e,t),c=t.memoizedProps,U=ma(l,c),s.props=U,E=t.pendingProps,T=s.context,z=l.contextType,h=Ma,typeof z=="object"&&z!==null&&(h=$e(z)),o=l.getDerivedStateFromProps,(z=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(c!==E||T!==h)&&Nf(t,s,a,h),Hl=!1,T=t.memoizedState,s.state=T,Un(t,a,s,n),Cn();var S=t.memoizedState;c!==E||T!==S||Hl||e!==null&&e.dependencies!==null&&zs(e.dependencies)?(typeof o=="function"&&(Pc(t,l,o,a),S=t.memoizedState),(U=Hl||Af(t,l,U,a,T,S,h)||e!==null&&e.dependencies!==null&&zs(e.dependencies))?(z||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(a,S,h),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(a,S,h)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||c===e.memoizedProps&&T===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&T===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=S),s.props=a,s.state=S,s.context=h,a=U):(typeof s.componentDidUpdate!="function"||c===e.memoizedProps&&T===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&T===e.memoizedState||(t.flags|=1024),a=!1)}return s=a,Zs(e,t),a=(t.flags&128)!==0,s||a?(s=t.stateNode,l=a&&typeof l.getDerivedStateFromError!="function"?null:s.render(),t.flags|=1,e!==null&&a?(t.child=fa(t,e.child,null,n),t.child=fa(t,null,l,n)):et(e,t,l,n),t.memoizedState=s.state,e=t.child):e=cl(e,t,n),e}function Qf(e,t,l,a){return sa(),t.flags|=256,et(e,t,l,a),t.child}var tu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function lu(e){return{baseLanes:e,cachePool:To()}}function au(e,t,l){return e=e!==null?e.childLanes&~l:0,t&&(e|=jt),e}function qf(e,t,l){var a=t.pendingProps,n=!1,s=(t.flags&128)!==0,c;if((c=s)||(c=e!==null&&e.memoizedState===null?!1:(Oe.current&2)!==0),c&&(n=!0,t.flags&=-129),c=(t.flags&32)!==0,t.flags&=-33,e===null){if(ge){if(n?Ul(t):Ml(),(e=Ce)?(e=Bd(e,Vt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:jl!==null?{id:Zt,overflow:It}:null,retryLane:536870912,hydrationErrors:null},l=xo(e),l.return=t,t.child=l,_e=t,Ce=null)):e=null,e===null)throw Tl(t);return qu(e)?t.lanes=32:t.lanes=536870912,null}var o=a.children;return a=a.fallback,n?(Ml(),n=t.mode,o=Is({mode:"hidden",children:o},n),a=na(a,n,l,null),o.return=t,a.return=t,o.sibling=a,t.child=o,a=t.child,a.memoizedState=lu(l),a.childLanes=au(e,c,l),t.memoizedState=tu,On(null,a)):(Ul(t),nu(t,o))}var h=e.memoizedState;if(h!==null&&(o=h.dehydrated,o!==null)){if(s)t.flags&256?(Ul(t),t.flags&=-257,t=su(e,t,l)):t.memoizedState!==null?(Ml(),t.child=e.child,t.flags|=128,t=null):(Ml(),o=a.fallback,n=t.mode,a=Is({mode:"visible",children:a.children},n),o=na(o,n,l,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,fa(t,e.child,null,l),a=t.child,a.memoizedState=lu(l),a.childLanes=au(e,c,l),t.memoizedState=tu,t=On(null,a));else if(Ul(t),qu(o)){if(c=o.nextSibling&&o.nextSibling.dataset,c)var z=c.dgst;c=z,a=Error(r(419)),a.stack="",a.digest=c,jn({value:a,source:null,stack:null}),t=su(e,t,l)}else if(Fe||Oa(e,t,l,!1),c=(l&e.childLanes)!==0,Fe||c){if(c=He,c!==null&&(a=Nr(c,l),a!==0&&a!==h.retryLane))throw h.retryLane=a,aa(e,a),dt(c,e,a),$c;Qu(o)||ei(),t=su(e,t,l)}else Qu(o)?(t.flags|=192,t.child=e.child,t=null):(e=h.treeContext,Ce=Et(o.nextSibling),_e=t,ge=!0,zl=null,Vt=!1,e!==null&&yo(t,e),t=nu(t,a.children),t.flags|=4096);return t}return n?(Ml(),o=a.fallback,n=t.mode,h=e.child,z=h.sibling,a=tl(h,{mode:"hidden",children:a.children}),a.subtreeFlags=h.subtreeFlags&65011712,z!==null?o=tl(z,o):(o=na(o,n,l,null),o.flags|=2),o.return=t,a.return=t,a.sibling=o,t.child=a,On(null,a),a=t.child,o=e.child.memoizedState,o===null?o=lu(l):(n=o.cachePool,n!==null?(h=qe._currentValue,n=n.parent!==h?{parent:h,pool:h}:n):n=To(),o={baseLanes:o.baseLanes|l,cachePool:n}),a.memoizedState=o,a.childLanes=au(e,c,l),t.memoizedState=tu,On(e.child,a)):(Ul(t),l=e.child,e=l.sibling,l=tl(l,{mode:"visible",children:a.children}),l.return=t,l.sibling=null,e!==null&&(c=t.deletions,c===null?(t.deletions=[e],t.flags|=16):c.push(e)),t.child=l,t.memoizedState=null,l)}function nu(e,t){return t=Is({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Is(e,t){return e=yt(22,e,null,t),e.lanes=0,e}function su(e,t,l){return fa(t,e.child,null,l),e=nu(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Lf(e,t,l){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),yc(e.return,t,l)}function iu(e,t,l,a,n,s){var c=e.memoizedState;c===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:l,tailMode:n,treeForkCount:s}:(c.isBackwards=t,c.rendering=null,c.renderingStartTime=0,c.last=a,c.tail=l,c.tailMode=n,c.treeForkCount=s)}function Ff(e,t,l){var a=t.pendingProps,n=a.revealOrder,s=a.tail;a=a.children;var c=Oe.current,o=(c&2)!==0;if(o?(c=c&1|2,t.flags|=128):c&=1,F(Oe,c),et(e,t,a,l),a=ge?Nn:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Lf(e,l,t);else if(e.tag===19)Lf(e,l,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"forwards":for(l=t.child,n=null;l!==null;)e=l.alternate,e!==null&&Vs(e)===null&&(n=l),l=l.sibling;l=n,l===null?(n=t.child,t.child=null):(n=l.sibling,l.sibling=null),iu(t,!1,n,l,s,a);break;case"backwards":case"unstable_legacy-backwards":for(l=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&Vs(e)===null){t.child=n;break}e=n.sibling,n.sibling=l,l=n,n=e}iu(t,!0,l,null,s,a);break;case"together":iu(t,!1,null,null,void 0,a);break;default:t.memoizedState=null}return t.child}function cl(e,t,l){if(e!==null&&(t.dependencies=e.dependencies),El|=t.lanes,(l&t.childLanes)===0)if(e!==null){if(Oa(e,t,l,!1),(l&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(r(153));if(t.child!==null){for(e=t.child,l=tl(e,e.pendingProps),t.child=l,l.return=t;e.sibling!==null;)e=e.sibling,l=l.sibling=tl(e,e.pendingProps),l.return=t;l.sibling=null}return t.child}function cu(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&zs(e)))}function Qp(e,t,l){switch(t.tag){case 3:We(t,t.stateNode.containerInfo),Sl(t,qe,e.memoizedState.cache),sa();break;case 27:case 5:Yt(t);break;case 4:We(t,t.stateNode.containerInfo);break;case 10:Sl(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Mc(t),null;break;case 13:var a=t.memoizedState;if(a!==null)return a.dehydrated!==null?(Ul(t),t.flags|=128,null):(l&t.child.childLanes)!==0?qf(e,t,l):(Ul(t),e=cl(e,t,l),e!==null?e.sibling:null);Ul(t);break;case 19:var n=(e.flags&128)!==0;if(a=(l&t.childLanes)!==0,a||(Oa(e,t,l,!1),a=(l&t.childLanes)!==0),n){if(a)return Ff(e,t,l);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),F(Oe,Oe.current),a)break;return null;case 22:return t.lanes=0,Vf(e,t,l,t.pendingProps);case 24:Sl(t,qe,e.memoizedState.cache)}return cl(e,t,l)}function Kf(e,t,l){if(e!==null)if(e.memoizedProps!==t.pendingProps)Fe=!0;else{if(!cu(e,l)&&(t.flags&128)===0)return Fe=!1,Qp(e,t,l);Fe=(e.flags&131072)!==0}else Fe=!1,ge&&(t.flags&1048576)!==0&&vo(t,Nn,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=ra(t.elementType),t.type=e,typeof e=="function")dc(e)?(a=ma(e,a),t.tag=1,t=Df(null,t,e,a,l)):(t.tag=0,t=eu(null,t,e,a,l));else{if(e!=null){var n=e.$$typeof;if(n===M){t.tag=11,t=Cf(null,t,e,a,l);break e}else if(n===te){t.tag=14,t=Uf(null,t,e,a,l);break e}}throw t=pt(e)||e,Error(r(306,t,""))}}return t;case 0:return eu(e,t,t.type,t.pendingProps,l);case 1:return a=t.type,n=ma(a,t.pendingProps),Df(e,t,a,n,l);case 3:e:{if(We(t,t.stateNode.containerInfo),e===null)throw Error(r(387));a=t.pendingProps;var s=t.memoizedState;n=s.element,Sc(e,t),Un(t,a,null,l);var c=t.memoizedState;if(a=c.cache,Sl(t,qe,a),a!==s.cache&&wc(t,[qe],l,!0),Cn(),a=c.element,s.isDehydrated)if(s={element:a,isDehydrated:!1,cache:c.cache},t.updateQueue.baseState=s,t.memoizedState=s,t.flags&256){t=Qf(e,t,a,l);break e}else if(a!==n){n=Ct(Error(r(424)),t),jn(n),t=Qf(e,t,a,l);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ce=Et(e.firstChild),_e=t,ge=!0,zl=null,Vt=!0,l=Mo(t,null,a,l),t.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(sa(),a===n){t=cl(e,t,l);break e}et(e,t,a,l)}t=t.child}return t;case 26:return Zs(e,t),e===null?(l=$d(t.type,null,t.pendingProps,null))?t.memoizedState=l:ge||(l=t.type,e=t.pendingProps,a=ci(re.current).createElement(l),a[Je]=t,a[it]=e,tt(a,l,e),Ge(a),t.stateNode=a):t.memoizedState=$d(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Yt(t),e===null&&ge&&(a=t.stateNode=Pd(t.type,t.pendingProps,re.current),_e=t,Vt=!0,n=Ce,Ll(t.type)?(Lu=n,Ce=Et(a.firstChild)):Ce=n),et(e,t,t.pendingProps.children,l),Zs(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ge&&((n=a=Ce)&&(a=hg(a,t.type,t.pendingProps,Vt),a!==null?(t.stateNode=a,_e=t,Ce=Et(a.firstChild),Vt=!1,n=!0):n=!1),n||Tl(t)),Yt(t),n=t.type,s=t.pendingProps,c=e!==null?e.memoizedProps:null,a=s.children,Eu(n,s)?a=null:c!==null&&Eu(n,c)&&(t.flags|=32),t.memoizedState!==null&&(n=kc(e,t,Xp,null,null,l),Jn._currentValue=n),Zs(e,t),et(e,t,a,l),t.child;case 6:return e===null&&ge&&((e=l=Ce)&&(l=pg(l,t.pendingProps,Vt),l!==null?(t.stateNode=l,_e=t,Ce=null,e=!0):e=!1),e||Tl(t)),null;case 13:return qf(e,t,l);case 4:return We(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=fa(t,null,a,l):et(e,t,a,l),t.child;case 11:return Cf(e,t,t.type,t.pendingProps,l);case 7:return et(e,t,t.pendingProps,l),t.child;case 8:return et(e,t,t.pendingProps.children,l),t.child;case 12:return et(e,t,t.pendingProps.children,l),t.child;case 10:return a=t.pendingProps,Sl(t,t.type,a.value),et(e,t,a.children,l),t.child;case 9:return n=t.type._context,a=t.pendingProps.children,ca(t),n=$e(n),a=a(n),t.flags|=1,et(e,t,a,l),t.child;case 14:return Uf(e,t,t.type,t.pendingProps,l);case 15:return Mf(e,t,t.type,t.pendingProps,l);case 19:return Ff(e,t,l);case 31:return Dp(e,t,l);case 22:return Vf(e,t,l,t.pendingProps);case 24:return ca(t),a=$e(qe),e===null?(n=jc(),n===null&&(n=He,s=Ac(),n.pooledCache=s,s.refCount++,s!==null&&(n.pooledCacheLanes|=l),n=s),t.memoizedState={parent:a,cache:n},Tc(t),Sl(t,qe,n)):((e.lanes&l)!==0&&(Sc(e,t),Un(t,null,null,l),Cn()),n=e.memoizedState,s=t.memoizedState,n.parent!==a?(n={parent:a,cache:a},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),Sl(t,qe,a)):(a=s.cache,Sl(t,qe,a),a!==n.cache&&wc(t,[qe],l,!0))),et(e,t,t.pendingProps.children,l),t.child;case 29:throw t.pendingProps}throw Error(r(156,t.tag))}function ul(e){e.flags|=4}function uu(e,t,l,a,n){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if(pd())e.flags|=8192;else throw oa=Xs,zc}else e.flags&=-16777217}function Yf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!nm(t))if(pd())e.flags|=8192;else throw oa=Xs,zc}function Rs(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?yr():536870912,e.lanes|=t,Wa|=t)}function Dn(e,t){if(!ge)switch(e.tailMode){case"hidden":t=e.tail;for(var l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?e.tail=null:l.sibling=null;break;case"collapsed":l=e.tail;for(var a=null;l!==null;)l.alternate!==null&&(a=l),l=l.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null}}function Ue(e){var t=e.alternate!==null&&e.alternate.child===e.child,l=0,a=0;if(t)for(var n=e.child;n!==null;)l|=n.lanes|n.childLanes,a|=n.subtreeFlags&65011712,a|=n.flags&65011712,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)l|=n.lanes|n.childLanes,a|=n.subtreeFlags,a|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=a,e.childLanes=l,t}function qp(e,t,l){var a=t.pendingProps;switch(gc(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ue(t),null;case 1:return Ue(t),null;case 3:return l=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),nl(qe),Xe(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(e===null||e.child===null)&&(Ea(t)?ul(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,bc())),Ue(t),null;case 26:var n=t.type,s=t.memoizedState;return e===null?(ul(t),s!==null?(Ue(t),Yf(t,s)):(Ue(t),uu(t,n,null,a,l))):s?s!==e.memoizedState?(ul(t),Ue(t),Yf(t,s)):(Ue(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&ul(t),Ue(t),uu(t,n,e,a,l)),null;case 27:if(vl(t),l=re.current,n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&ul(t);else{if(!a){if(t.stateNode===null)throw Error(r(166));return Ue(t),null}e=I.current,Ea(t)?wo(t):(e=Pd(n,a,l),t.stateNode=e,ul(t))}return Ue(t),null;case 5:if(vl(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&ul(t);else{if(!a){if(t.stateNode===null)throw Error(r(166));return Ue(t),null}if(s=I.current,Ea(t))wo(t);else{var c=ci(re.current);switch(s){case 1:s=c.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:s=c.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":s=c.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":s=c.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":s=c.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof a.is=="string"?c.createElement("select",{is:a.is}):c.createElement("select"),a.multiple?s.multiple=!0:a.size&&(s.size=a.size);break;default:s=typeof a.is=="string"?c.createElement(n,{is:a.is}):c.createElement(n)}}s[Je]=t,s[it]=a;e:for(c=t.child;c!==null;){if(c.tag===5||c.tag===6)s.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===t)break e;for(;c.sibling===null;){if(c.return===null||c.return===t)break e;c=c.return}c.sibling.return=c.return,c=c.sibling}t.stateNode=s;e:switch(tt(s,n,a),n){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&ul(t)}}return Ue(t),uu(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,l),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&ul(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(r(166));if(e=re.current,Ea(t)){if(e=t.stateNode,l=t.memoizedProps,a=null,n=_e,n!==null)switch(n.tag){case 27:case 5:a=n.memoizedProps}e[Je]=t,e=!!(e.nodeValue===l||a!==null&&a.suppressHydrationWarning===!0||qd(e.nodeValue,l)),e||Tl(t,!0)}else e=ci(e).createTextNode(a),e[Je]=t,t.stateNode=e}return Ue(t),null;case 31:if(l=t.memoizedState,e===null||e.memoizedState!==null){if(a=Ea(t),l!==null){if(e===null){if(!a)throw Error(r(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[Je]=t}else sa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),e=!1}else l=bc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),e=!0;if(!e)return t.flags&256?(At(t),t):(At(t),null);if((t.flags&128)!==0)throw Error(r(558))}return Ue(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=Ea(t),a!==null&&a.dehydrated!==null){if(e===null){if(!n)throw Error(r(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(r(317));n[Je]=t}else sa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),n=!1}else n=bc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(At(t),t):(At(t),null)}return At(t),(t.flags&128)!==0?(t.lanes=l,t):(l=a!==null,e=e!==null&&e.memoizedState!==null,l&&(a=t.child,n=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(n=a.alternate.memoizedState.cachePool.pool),s=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(s=a.memoizedState.cachePool.pool),s!==n&&(a.flags|=2048)),l!==e&&l&&(t.child.flags|=8192),Rs(t,t.updateQueue),Ue(t),null);case 4:return Xe(),e===null&&Cu(t.stateNode.containerInfo),Ue(t),null;case 10:return nl(t.type),Ue(t),null;case 19:if(k(Oe),a=t.memoizedState,a===null)return Ue(t),null;if(n=(t.flags&128)!==0,s=a.rendering,s===null)if(n)Dn(a,!1);else{if(ke!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(s=Vs(e),s!==null){for(t.flags|=128,Dn(a,!1),e=s.updateQueue,t.updateQueue=e,Rs(t,e),t.subtreeFlags=0,e=l,l=t.child;l!==null;)go(l,e),l=l.sibling;return F(Oe,Oe.current&1|2),ge&&ll(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&gt()>Js&&(t.flags|=128,n=!0,Dn(a,!1),t.lanes=4194304)}else{if(!n)if(e=Vs(s),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,Rs(t,e),Dn(a,!0),a.tail===null&&a.tailMode==="hidden"&&!s.alternate&&!ge)return Ue(t),null}else 2*gt()-a.renderingStartTime>Js&&l!==536870912&&(t.flags|=128,n=!0,Dn(a,!1),t.lanes=4194304);a.isBackwards?(s.sibling=t.child,t.child=s):(e=a.last,e!==null?e.sibling=s:t.child=s,a.last=s)}return a.tail!==null?(e=a.tail,a.rendering=e,a.tail=e.sibling,a.renderingStartTime=gt(),e.sibling=null,l=Oe.current,F(Oe,n?l&1|2:l&1),ge&&ll(t,a.treeForkCount),e):(Ue(t),null);case 22:case 23:return At(t),Uc(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(l&536870912)!==0&&(t.flags&128)===0&&(Ue(t),t.subtreeFlags&6&&(t.flags|=8192)):Ue(t),l=t.updateQueue,l!==null&&Rs(t,l.retryQueue),l=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==l&&(t.flags|=2048),e!==null&&k(ua),null;case 24:return l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),nl(qe),Ue(t),null;case 25:return null;case 30:return null}throw Error(r(156,t.tag))}function Lp(e,t){switch(gc(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return nl(qe),Xe(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return vl(t),null;case 31:if(t.memoizedState!==null){if(At(t),t.alternate===null)throw Error(r(340));sa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(At(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(r(340));sa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return k(Oe),null;case 4:return Xe(),null;case 10:return nl(t.type),null;case 22:case 23:return At(t),Uc(),e!==null&&k(ua),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return nl(qe),null;case 25:return null;default:return null}}function Zf(e,t){switch(gc(t),t.tag){case 3:nl(qe),Xe();break;case 26:case 27:case 5:vl(t);break;case 4:Xe();break;case 31:t.memoizedState!==null&&At(t);break;case 13:At(t);break;case 19:k(Oe);break;case 10:nl(t.type);break;case 22:case 23:At(t),Uc(),e!==null&&k(ua);break;case 24:nl(qe)}}function Qn(e,t){try{var l=t.updateQueue,a=l!==null?l.lastEffect:null;if(a!==null){var n=a.next;l=n;do{if((l.tag&e)===e){a=void 0;var s=l.create,c=l.inst;a=s(),c.destroy=a}l=l.next}while(l!==n)}}catch(o){je(t,t.return,o)}}function Vl(e,t,l){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var s=n.next;a=s;do{if((a.tag&e)===e){var c=a.inst,o=c.destroy;if(o!==void 0){c.destroy=void 0,n=t;var h=l,z=o;try{z()}catch(U){je(n,h,U)}}}a=a.next}while(a!==s)}}catch(U){je(t,t.return,U)}}function If(e){var t=e.updateQueue;if(t!==null){var l=e.stateNode;try{ko(t,l)}catch(a){je(e,e.return,a)}}}function Rf(e,t,l){l.props=ma(e.type,e.memoizedProps),l.state=e.memoizedState;try{l.componentWillUnmount()}catch(a){je(e,t,a)}}function qn(e,t){try{var l=e.ref;if(l!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:a=e.stateNode;break;default:a=e.stateNode}typeof l=="function"?e.refCleanup=l(a):l.current=a}}catch(n){je(e,t,n)}}function Rt(e,t){var l=e.ref,a=e.refCleanup;if(l!==null)if(typeof a=="function")try{a()}catch(n){je(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(n){je(e,t,n)}else l.current=null}function Bf(e){var t=e.type,l=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":l.autoFocus&&a.focus();break e;case"img":l.src?a.src=l.src:l.srcSet&&(a.srcset=l.srcSet)}}catch(n){je(e,e.return,n)}}function ru(e,t,l){try{var a=e.stateNode;ug(a,e.type,l,t),a[it]=t}catch(n){je(e,e.return,n)}}function Wf(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ll(e.type)||e.tag===4}function ou(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Wf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ll(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function fu(e,t,l){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(e,t):(t=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,t.appendChild(e),l=l._reactRootContainer,l!=null||t.onclick!==null||(t.onclick=$t));else if(a!==4&&(a===27&&Ll(e.type)&&(l=e.stateNode,t=null),e=e.child,e!==null))for(fu(e,t,l),e=e.sibling;e!==null;)fu(e,t,l),e=e.sibling}function Bs(e,t,l){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?l.insertBefore(e,t):l.appendChild(e);else if(a!==4&&(a===27&&Ll(e.type)&&(l=e.stateNode),e=e.child,e!==null))for(Bs(e,t,l),e=e.sibling;e!==null;)Bs(e,t,l),e=e.sibling}function Gf(e){var t=e.stateNode,l=e.memoizedProps;try{for(var a=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);tt(t,a,l),t[Je]=e,t[it]=l}catch(s){je(e,e.return,s)}}var rl=!1,Ke=!1,du=!1,Pf=typeof WeakSet=="function"?WeakSet:Set,Pe=null;function Fp(e,t){if(e=e.containerInfo,Vu=hi,e=io(e),sc(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var a=l.getSelection&&l.getSelection();if(a&&a.rangeCount!==0){l=a.anchorNode;var n=a.anchorOffset,s=a.focusNode;a=a.focusOffset;try{l.nodeType,s.nodeType}catch{l=null;break e}var c=0,o=-1,h=-1,z=0,U=0,E=e,T=null;t:for(;;){for(var S;E!==l||n!==0&&E.nodeType!==3||(o=c+n),E!==s||a!==0&&E.nodeType!==3||(h=c+a),E.nodeType===3&&(c+=E.nodeValue.length),(S=E.firstChild)!==null;)T=E,E=S;for(;;){if(E===e)break t;if(T===l&&++z===n&&(o=c),T===s&&++U===a&&(h=c),(S=E.nextSibling)!==null)break;E=T,T=E.parentNode}E=S}l=o===-1||h===-1?null:{start:o,end:h}}else l=null}l=l||{start:0,end:0}}else l=null;for(ku={focusedElem:e,selectionRange:l},hi=!1,Pe=t;Pe!==null;)if(t=Pe,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,Pe=e;else for(;Pe!==null;){switch(t=Pe,s=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(l=0;l<e.length;l++)n=e[l],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&s!==null){e=void 0,l=t,n=s.memoizedProps,s=s.memoizedState,a=l.stateNode;try{var R=ma(l.type,n);e=a.getSnapshotBeforeUpdate(R,s),a.__reactInternalSnapshotBeforeUpdate=e}catch($){je(l,l.return,$)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,l=e.nodeType,l===9)Du(e);else if(l===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Du(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(r(163))}if(e=t.sibling,e!==null){e.return=t.return,Pe=e;break}Pe=t.return}}function Jf(e,t,l){var a=l.flags;switch(l.tag){case 0:case 11:case 15:fl(e,l),a&4&&Qn(5,l);break;case 1:if(fl(e,l),a&4)if(e=l.stateNode,t===null)try{e.componentDidMount()}catch(c){je(l,l.return,c)}else{var n=ma(l.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(c){je(l,l.return,c)}}a&64&&If(l),a&512&&qn(l,l.return);break;case 3:if(fl(e,l),a&64&&(e=l.updateQueue,e!==null)){if(t=null,l.child!==null)switch(l.child.tag){case 27:case 5:t=l.child.stateNode;break;case 1:t=l.child.stateNode}try{ko(e,t)}catch(c){je(l,l.return,c)}}break;case 27:t===null&&a&4&&Gf(l);case 26:case 5:fl(e,l),t===null&&a&4&&Bf(l),a&512&&qn(l,l.return);break;case 12:fl(e,l);break;case 31:fl(e,l),a&4&&ed(e,l);break;case 13:fl(e,l),a&4&&td(e,l),a&64&&(e=l.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(l=Pp.bind(null,l),gg(e,l))));break;case 22:if(a=l.memoizedState!==null||rl,!a){t=t!==null&&t.memoizedState!==null||Ke,n=rl;var s=Ke;rl=a,(Ke=t)&&!s?dl(e,l,(l.subtreeFlags&8772)!==0):fl(e,l),rl=n,Ke=s}break;case 30:break;default:fl(e,l)}}function _f(e){var t=e.alternate;t!==null&&(e.alternate=null,_f(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ki(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Me=null,ut=!1;function ol(e,t,l){for(l=l.child;l!==null;)$f(e,t,l),l=l.sibling}function $f(e,t,l){if(xt&&typeof xt.onCommitFiberUnmount=="function")try{xt.onCommitFiberUnmount(rn,l)}catch{}switch(l.tag){case 26:Ke||Rt(l,t),ol(e,t,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:Ke||Rt(l,t);var a=Me,n=ut;Ll(l.type)&&(Me=l.stateNode,ut=!1),ol(e,t,l),Wn(l.stateNode),Me=a,ut=n;break;case 5:Ke||Rt(l,t);case 6:if(a=Me,n=ut,Me=null,ol(e,t,l),Me=a,ut=n,Me!==null)if(ut)try{(Me.nodeType===9?Me.body:Me.nodeName==="HTML"?Me.ownerDocument.body:Me).removeChild(l.stateNode)}catch(s){je(l,t,s)}else try{Me.removeChild(l.stateNode)}catch(s){je(l,t,s)}break;case 18:Me!==null&&(ut?(e=Me,Id(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,l.stateNode),ln(e)):Id(Me,l.stateNode));break;case 4:a=Me,n=ut,Me=l.stateNode.containerInfo,ut=!0,ol(e,t,l),Me=a,ut=n;break;case 0:case 11:case 14:case 15:Vl(2,l,t),Ke||Vl(4,l,t),ol(e,t,l);break;case 1:Ke||(Rt(l,t),a=l.stateNode,typeof a.componentWillUnmount=="function"&&Rf(l,t,a)),ol(e,t,l);break;case 21:ol(e,t,l);break;case 22:Ke=(a=Ke)||l.memoizedState!==null,ol(e,t,l),Ke=a;break;default:ol(e,t,l)}}function ed(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ln(e)}catch(l){je(t,t.return,l)}}}function td(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ln(e)}catch(l){je(t,t.return,l)}}function Kp(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Pf),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Pf),t;default:throw Error(r(435,e.tag))}}function Ws(e,t){var l=Kp(e);t.forEach(function(a){if(!l.has(a)){l.add(a);var n=Jp.bind(null,e,a);a.then(n,n)}})}function rt(e,t){var l=t.deletions;if(l!==null)for(var a=0;a<l.length;a++){var n=l[a],s=e,c=t,o=c;e:for(;o!==null;){switch(o.tag){case 27:if(Ll(o.type)){Me=o.stateNode,ut=!1;break e}break;case 5:Me=o.stateNode,ut=!1;break e;case 3:case 4:Me=o.stateNode.containerInfo,ut=!0;break e}o=o.return}if(Me===null)throw Error(r(160));$f(s,c,n),Me=null,ut=!1,s=n.alternate,s!==null&&(s.return=null),n.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ld(t,e),t=t.sibling}var Qt=null;function ld(e,t){var l=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:rt(t,e),ot(e),a&4&&(Vl(3,e,e.return),Qn(3,e),Vl(5,e,e.return));break;case 1:rt(t,e),ot(e),a&512&&(Ke||l===null||Rt(l,l.return)),a&64&&rl&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(l=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=l===null?a:l.concat(a))));break;case 26:var n=Qt;if(rt(t,e),ot(e),a&512&&(Ke||l===null||Rt(l,l.return)),a&4){var s=l!==null?l.memoizedState:null;if(a=e.memoizedState,l===null)if(a===null)if(e.stateNode===null){e:{a=e.type,l=e.memoizedProps,n=n.ownerDocument||n;t:switch(a){case"title":s=n.getElementsByTagName("title")[0],(!s||s[dn]||s[Je]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=n.createElement(a),n.head.insertBefore(s,n.querySelector("head > title"))),tt(s,a,l),s[Je]=e,Ge(s),a=s;break e;case"link":var c=lm("link","href",n).get(a+(l.href||""));if(c){for(var o=0;o<c.length;o++)if(s=c[o],s.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&s.getAttribute("rel")===(l.rel==null?null:l.rel)&&s.getAttribute("title")===(l.title==null?null:l.title)&&s.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){c.splice(o,1);break t}}s=n.createElement(a),tt(s,a,l),n.head.appendChild(s);break;case"meta":if(c=lm("meta","content",n).get(a+(l.content||""))){for(o=0;o<c.length;o++)if(s=c[o],s.getAttribute("content")===(l.content==null?null:""+l.content)&&s.getAttribute("name")===(l.name==null?null:l.name)&&s.getAttribute("property")===(l.property==null?null:l.property)&&s.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&s.getAttribute("charset")===(l.charSet==null?null:l.charSet)){c.splice(o,1);break t}}s=n.createElement(a),tt(s,a,l),n.head.appendChild(s);break;default:throw Error(r(468,a))}s[Je]=e,Ge(s),a=s}e.stateNode=a}else am(n,e.type,e.stateNode);else e.stateNode=tm(n,a,e.memoizedProps);else s!==a?(s===null?l.stateNode!==null&&(l=l.stateNode,l.parentNode.removeChild(l)):s.count--,a===null?am(n,e.type,e.stateNode):tm(n,a,e.memoizedProps)):a===null&&e.stateNode!==null&&ru(e,e.memoizedProps,l.memoizedProps)}break;case 27:rt(t,e),ot(e),a&512&&(Ke||l===null||Rt(l,l.return)),l!==null&&a&4&&ru(e,e.memoizedProps,l.memoizedProps);break;case 5:if(rt(t,e),ot(e),a&512&&(Ke||l===null||Rt(l,l.return)),e.flags&32){n=e.stateNode;try{za(n,"")}catch(R){je(e,e.return,R)}}a&4&&e.stateNode!=null&&(n=e.memoizedProps,ru(e,n,l!==null?l.memoizedProps:n)),a&1024&&(du=!0);break;case 6:if(rt(t,e),ot(e),a&4){if(e.stateNode===null)throw Error(r(162));a=e.memoizedProps,l=e.stateNode;try{l.nodeValue=a}catch(R){je(e,e.return,R)}}break;case 3:if(oi=null,n=Qt,Qt=ui(t.containerInfo),rt(t,e),Qt=n,ot(e),a&4&&l!==null&&l.memoizedState.isDehydrated)try{ln(t.containerInfo)}catch(R){je(e,e.return,R)}du&&(du=!1,ad(e));break;case 4:a=Qt,Qt=ui(e.stateNode.containerInfo),rt(t,e),ot(e),Qt=a;break;case 12:rt(t,e),ot(e);break;case 31:rt(t,e),ot(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Ws(e,a)));break;case 13:rt(t,e),ot(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Ps=gt()),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Ws(e,a)));break;case 22:n=e.memoizedState!==null;var h=l!==null&&l.memoizedState!==null,z=rl,U=Ke;if(rl=z||n,Ke=U||h,rt(t,e),Ke=U,rl=z,ot(e),a&8192)e:for(t=e.stateNode,t._visibility=n?t._visibility&-2:t._visibility|1,n&&(l===null||h||rl||Ke||ha(e)),l=null,t=e;;){if(t.tag===5||t.tag===26){if(l===null){h=l=t;try{if(s=h.stateNode,n)c=s.style,typeof c.setProperty=="function"?c.setProperty("display","none","important"):c.display="none";else{o=h.stateNode;var E=h.memoizedProps.style,T=E!=null&&E.hasOwnProperty("display")?E.display:null;o.style.display=T==null||typeof T=="boolean"?"":(""+T).trim()}}catch(R){je(h,h.return,R)}}}else if(t.tag===6){if(l===null){h=t;try{h.stateNode.nodeValue=n?"":h.memoizedProps}catch(R){je(h,h.return,R)}}}else if(t.tag===18){if(l===null){h=t;try{var S=h.stateNode;n?Rd(S,!0):Rd(h.stateNode,!1)}catch(R){je(h,h.return,R)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;l===t&&(l=null),t=t.return}l===t&&(l=null),t.sibling.return=t.return,t=t.sibling}a&4&&(a=e.updateQueue,a!==null&&(l=a.retryQueue,l!==null&&(a.retryQueue=null,Ws(e,l))));break;case 19:rt(t,e),ot(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Ws(e,a)));break;case 30:break;case 21:break;default:rt(t,e),ot(e)}}function ot(e){var t=e.flags;if(t&2){try{for(var l,a=e.return;a!==null;){if(Wf(a)){l=a;break}a=a.return}if(l==null)throw Error(r(160));switch(l.tag){case 27:var n=l.stateNode,s=ou(e);Bs(e,s,n);break;case 5:var c=l.stateNode;l.flags&32&&(za(c,""),l.flags&=-33);var o=ou(e);Bs(e,o,c);break;case 3:case 4:var h=l.stateNode.containerInfo,z=ou(e);fu(e,z,h);break;default:throw Error(r(161))}}catch(U){je(e,e.return,U)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function ad(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;ad(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function fl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Jf(e,t.alternate,t),t=t.sibling}function ha(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Vl(4,t,t.return),ha(t);break;case 1:Rt(t,t.return);var l=t.stateNode;typeof l.componentWillUnmount=="function"&&Rf(t,t.return,l),ha(t);break;case 27:Wn(t.stateNode);case 26:case 5:Rt(t,t.return),ha(t);break;case 22:t.memoizedState===null&&ha(t);break;case 30:ha(t);break;default:ha(t)}e=e.sibling}}function dl(e,t,l){for(l=l&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var a=t.alternate,n=e,s=t,c=s.flags;switch(s.tag){case 0:case 11:case 15:dl(n,s,l),Qn(4,s);break;case 1:if(dl(n,s,l),a=s,n=a.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(z){je(a,a.return,z)}if(a=s,n=a.updateQueue,n!==null){var o=a.stateNode;try{var h=n.shared.hiddenCallbacks;if(h!==null)for(n.shared.hiddenCallbacks=null,n=0;n<h.length;n++)Vo(h[n],o)}catch(z){je(a,a.return,z)}}l&&c&64&&If(s),qn(s,s.return);break;case 27:Gf(s);case 26:case 5:dl(n,s,l),l&&a===null&&c&4&&Bf(s),qn(s,s.return);break;case 12:dl(n,s,l);break;case 31:dl(n,s,l),l&&c&4&&ed(n,s);break;case 13:dl(n,s,l),l&&c&4&&td(n,s);break;case 22:s.memoizedState===null&&dl(n,s,l),qn(s,s.return);break;case 30:break;default:dl(n,s,l)}t=t.sibling}}function mu(e,t){var l=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==l&&(e!=null&&e.refCount++,l!=null&&zn(l))}function hu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&zn(e))}function qt(e,t,l,a){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)nd(e,t,l,a),t=t.sibling}function nd(e,t,l,a){var n=t.flags;switch(t.tag){case 0:case 11:case 15:qt(e,t,l,a),n&2048&&Qn(9,t);break;case 1:qt(e,t,l,a);break;case 3:qt(e,t,l,a),n&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&zn(e)));break;case 12:if(n&2048){qt(e,t,l,a),e=t.stateNode;try{var s=t.memoizedProps,c=s.id,o=s.onPostCommit;typeof o=="function"&&o(c,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(h){je(t,t.return,h)}}else qt(e,t,l,a);break;case 31:qt(e,t,l,a);break;case 13:qt(e,t,l,a);break;case 23:break;case 22:s=t.stateNode,c=t.alternate,t.memoizedState!==null?s._visibility&2?qt(e,t,l,a):Ln(e,t):s._visibility&2?qt(e,t,l,a):(s._visibility|=2,Ia(e,t,l,a,(t.subtreeFlags&10256)!==0||!1)),n&2048&&mu(c,t);break;case 24:qt(e,t,l,a),n&2048&&hu(t.alternate,t);break;default:qt(e,t,l,a)}}function Ia(e,t,l,a,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var s=e,c=t,o=l,h=a,z=c.flags;switch(c.tag){case 0:case 11:case 15:Ia(s,c,o,h,n),Qn(8,c);break;case 23:break;case 22:var U=c.stateNode;c.memoizedState!==null?U._visibility&2?Ia(s,c,o,h,n):Ln(s,c):(U._visibility|=2,Ia(s,c,o,h,n)),n&&z&2048&&mu(c.alternate,c);break;case 24:Ia(s,c,o,h,n),n&&z&2048&&hu(c.alternate,c);break;default:Ia(s,c,o,h,n)}t=t.sibling}}function Ln(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var l=e,a=t,n=a.flags;switch(a.tag){case 22:Ln(l,a),n&2048&&mu(a.alternate,a);break;case 24:Ln(l,a),n&2048&&hu(a.alternate,a);break;default:Ln(l,a)}t=t.sibling}}var Fn=8192;function Ra(e,t,l){if(e.subtreeFlags&Fn)for(e=e.child;e!==null;)sd(e,t,l),e=e.sibling}function sd(e,t,l){switch(e.tag){case 26:Ra(e,t,l),e.flags&Fn&&e.memoizedState!==null&&Hg(l,Qt,e.memoizedState,e.memoizedProps);break;case 5:Ra(e,t,l);break;case 3:case 4:var a=Qt;Qt=ui(e.stateNode.containerInfo),Ra(e,t,l),Qt=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Fn,Fn=16777216,Ra(e,t,l),Fn=a):Ra(e,t,l));break;default:Ra(e,t,l)}}function id(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Kn(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var l=0;l<t.length;l++){var a=t[l];Pe=a,ud(a,e)}id(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)cd(e),e=e.sibling}function cd(e){switch(e.tag){case 0:case 11:case 15:Kn(e),e.flags&2048&&Vl(9,e,e.return);break;case 3:Kn(e);break;case 12:Kn(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Gs(e)):Kn(e);break;default:Kn(e)}}function Gs(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var l=0;l<t.length;l++){var a=t[l];Pe=a,ud(a,e)}id(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Vl(8,t,t.return),Gs(t);break;case 22:l=t.stateNode,l._visibility&2&&(l._visibility&=-3,Gs(t));break;default:Gs(t)}e=e.sibling}}function ud(e,t){for(;Pe!==null;){var l=Pe;switch(l.tag){case 0:case 11:case 15:Vl(8,l,t);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var a=l.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:zn(l.memoizedState.cache)}if(a=l.child,a!==null)a.return=l,Pe=a;else e:for(l=e;Pe!==null;){a=Pe;var n=a.sibling,s=a.return;if(_f(a),a===l){Pe=null;break e}if(n!==null){n.return=s,Pe=n;break e}Pe=s}}}var Yp={getCacheForType:function(e){var t=$e(qe),l=t.data.get(e);return l===void 0&&(l=e(),t.data.set(e,l)),l},cacheSignal:function(){return $e(qe).controller.signal}},Zp=typeof WeakMap=="function"?WeakMap:Map,we=0,He=null,de=null,he=0,Ne=0,Nt=null,kl=!1,Ba=!1,pu=!1,ml=0,ke=0,El=0,pa=0,gu=0,jt=0,Wa=0,Yn=null,ft=null,xu=!1,Ps=0,rd=0,Js=1/0,_s=null,Ol=null,Ie=0,Dl=null,Ga=null,hl=0,bu=0,vu=null,od=null,Zn=0,yu=null;function zt(){return(we&2)!==0&&he!==0?he&-he:X.T!==null?Tu():jr()}function fd(){if(jt===0)if((he&536870912)===0||ge){var e=is;is<<=1,(is&3932160)===0&&(is=262144),jt=e}else jt=536870912;return e=wt.current,e!==null&&(e.flags|=32),jt}function dt(e,t,l){(e===He&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)&&(Pa(e,0),Ql(e,he,jt,!1)),fn(e,l),((we&2)===0||e!==He)&&(e===He&&((we&2)===0&&(pa|=l),ke===4&&Ql(e,he,jt,!1)),Bt(e))}function dd(e,t,l){if((we&6)!==0)throw Error(r(327));var a=!l&&(t&127)===0&&(t&e.expiredLanes)===0||on(e,t),n=a?Bp(e,t):Au(e,t,!0),s=a;do{if(n===0){Ba&&!a&&Ql(e,t,0,!1);break}else{if(l=e.current.alternate,s&&!Ip(l)){n=Au(e,t,!1),s=!1;continue}if(n===2){if(s=t,e.errorRecoveryDisabledLanes&s)var c=0;else c=e.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){t=c;e:{var o=e;n=Yn;var h=o.current.memoizedState.isDehydrated;if(h&&(Pa(o,c).flags|=256),c=Au(o,c,!1),c!==2){if(pu&&!h){o.errorRecoveryDisabledLanes|=s,pa|=s,n=4;break e}s=ft,ft=n,s!==null&&(ft===null?ft=s:ft.push.apply(ft,s))}n=c}if(s=!1,n!==2)continue}}if(n===1){Pa(e,0),Ql(e,t,0,!0);break}e:{switch(a=e,s=n,s){case 0:case 1:throw Error(r(345));case 4:if((t&4194048)!==t)break;case 6:Ql(a,t,jt,!kl);break e;case 2:ft=null;break;case 3:case 5:break;default:throw Error(r(329))}if((t&62914560)===t&&(n=Ps+300-gt(),10<n)){if(Ql(a,t,jt,!kl),us(a,0,!0)!==0)break e;hl=t,a.timeoutHandle=Yd(md.bind(null,a,l,ft,_s,xu,t,jt,pa,Wa,kl,s,"Throttled",-0,0),n);break e}md(a,l,ft,_s,xu,t,jt,pa,Wa,kl,s,null,-0,0)}}break}while(!0);Bt(e)}function md(e,t,l,a,n,s,c,o,h,z,U,E,T,S){if(e.timeoutHandle=-1,E=t.subtreeFlags,E&8192||(E&16785408)===16785408){E={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:$t},sd(t,s,E);var R=(s&62914560)===s?Ps-gt():(s&4194048)===s?rd-gt():0;if(R=Xg(E,R),R!==null){hl=s,e.cancelPendingCommit=R(wd.bind(null,e,t,s,l,a,n,c,o,h,U,E,null,T,S)),Ql(e,s,c,!z);return}}wd(e,t,s,l,a,n,c,o,h)}function Ip(e){for(var t=e;;){var l=t.tag;if((l===0||l===11||l===15)&&t.flags&16384&&(l=t.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var a=0;a<l.length;a++){var n=l[a],s=n.getSnapshot;n=n.value;try{if(!vt(s(),n))return!1}catch{return!1}}if(l=t.child,t.subtreeFlags&16384&&l!==null)l.return=t,t=l;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ql(e,t,l,a){t&=~gu,t&=~pa,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var n=t;0<n;){var s=31-bt(n),c=1<<s;a[s]=-1,n&=~c}l!==0&&wr(e,l,t)}function $s(){return(we&6)===0?(In(0),!1):!0}function wu(){if(de!==null){if(Ne===0)var e=de.return;else e=de,al=ia=null,Dc(e),La=null,Sn=0,e=de;for(;e!==null;)Zf(e.alternate,e),e=e.return;de=null}}function Pa(e,t){var l=e.timeoutHandle;l!==-1&&(e.timeoutHandle=-1,fg(l)),l=e.cancelPendingCommit,l!==null&&(e.cancelPendingCommit=null,l()),hl=0,wu(),He=e,de=l=tl(e.current,null),he=t,Ne=0,Nt=null,kl=!1,Ba=on(e,t),pu=!1,Wa=jt=gu=pa=El=ke=0,ft=Yn=null,xu=!1,(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var n=31-bt(a),s=1<<n;t|=e[n],a&=~s}return ml=t,ys(),l}function hd(e,t){ie=null,X.H=En,t===qa||t===Hs?(t=Xo(),Ne=3):t===zc?(t=Xo(),Ne=4):Ne=t===$c?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Nt=t,de===null&&(ke=1,Ks(e,Ct(t,e.current)))}function pd(){var e=wt.current;return e===null?!0:(he&4194048)===he?kt===null:(he&62914560)===he||(he&536870912)!==0?e===kt:!1}function gd(){var e=X.H;return X.H=En,e===null?En:e}function xd(){var e=X.A;return X.A=Yp,e}function ei(){ke=4,kl||(he&4194048)!==he&&wt.current!==null||(Ba=!0),(El&134217727)===0&&(pa&134217727)===0||He===null||Ql(He,he,jt,!1)}function Au(e,t,l){var a=we;we|=2;var n=gd(),s=xd();(He!==e||he!==t)&&(_s=null,Pa(e,t)),t=!1;var c=ke;e:do try{if(Ne!==0&&de!==null){var o=de,h=Nt;switch(Ne){case 8:wu(),c=6;break e;case 3:case 2:case 9:case 6:wt.current===null&&(t=!0);var z=Ne;if(Ne=0,Nt=null,Ja(e,o,h,z),l&&Ba){c=0;break e}break;default:z=Ne,Ne=0,Nt=null,Ja(e,o,h,z)}}Rp(),c=ke;break}catch(U){hd(e,U)}while(!0);return t&&e.shellSuspendCounter++,al=ia=null,we=a,X.H=n,X.A=s,de===null&&(He=null,he=0,ys()),c}function Rp(){for(;de!==null;)bd(de)}function Bp(e,t){var l=we;we|=2;var a=gd(),n=xd();He!==e||he!==t?(_s=null,Js=gt()+500,Pa(e,t)):Ba=on(e,t);e:do try{if(Ne!==0&&de!==null){t=de;var s=Nt;t:switch(Ne){case 1:Ne=0,Nt=null,Ja(e,t,s,1);break;case 2:case 9:if(So(s)){Ne=0,Nt=null,vd(t);break}t=function(){Ne!==2&&Ne!==9||He!==e||(Ne=7),Bt(e)},s.then(t,t);break e;case 3:Ne=7;break e;case 4:Ne=5;break e;case 7:So(s)?(Ne=0,Nt=null,vd(t)):(Ne=0,Nt=null,Ja(e,t,s,7));break;case 5:var c=null;switch(de.tag){case 26:c=de.memoizedState;case 5:case 27:var o=de;if(c?nm(c):o.stateNode.complete){Ne=0,Nt=null;var h=o.sibling;if(h!==null)de=h;else{var z=o.return;z!==null?(de=z,ti(z)):de=null}break t}}Ne=0,Nt=null,Ja(e,t,s,5);break;case 6:Ne=0,Nt=null,Ja(e,t,s,6);break;case 8:wu(),ke=6;break e;default:throw Error(r(462))}}Wp();break}catch(U){hd(e,U)}while(!0);return al=ia=null,X.H=a,X.A=n,we=l,de!==null?0:(He=null,he=0,ys(),ke)}function Wp(){for(;de!==null&&!xh();)bd(de)}function bd(e){var t=Kf(e.alternate,e,ml);e.memoizedProps=e.pendingProps,t===null?ti(e):de=t}function vd(e){var t=e,l=t.alternate;switch(t.tag){case 15:case 0:t=Of(l,t,t.pendingProps,t.type,void 0,he);break;case 11:t=Of(l,t,t.pendingProps,t.type.render,t.ref,he);break;case 5:Dc(t);default:Zf(l,t),t=de=go(t,ml),t=Kf(l,t,ml)}e.memoizedProps=e.pendingProps,t===null?ti(e):de=t}function Ja(e,t,l,a){al=ia=null,Dc(t),La=null,Sn=0;var n=t.return;try{if(Op(e,n,t,l,he)){ke=1,Ks(e,Ct(l,e.current)),de=null;return}}catch(s){if(n!==null)throw de=n,s;ke=1,Ks(e,Ct(l,e.current)),de=null;return}t.flags&32768?(ge||a===1?e=!0:Ba||(he&536870912)!==0?e=!1:(kl=e=!0,(a===2||a===9||a===3||a===6)&&(a=wt.current,a!==null&&a.tag===13&&(a.flags|=16384))),yd(t,e)):ti(t)}function ti(e){var t=e;do{if((t.flags&32768)!==0){yd(t,kl);return}e=t.return;var l=qp(t.alternate,t,ml);if(l!==null){de=l;return}if(t=t.sibling,t!==null){de=t;return}de=t=e}while(t!==null);ke===0&&(ke=5)}function yd(e,t){do{var l=Lp(e.alternate,e);if(l!==null){l.flags&=32767,de=l;return}if(l=e.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!t&&(e=e.sibling,e!==null)){de=e;return}de=e=l}while(e!==null);ke=6,de=null}function wd(e,t,l,a,n,s,c,o,h){e.cancelPendingCommit=null;do li();while(Ie!==0);if((we&6)!==0)throw Error(r(327));if(t!==null){if(t===e.current)throw Error(r(177));if(s=t.lanes|t.childLanes,s|=oc,Sh(e,l,s,c,o,h),e===He&&(de=He=null,he=0),Ga=t,Dl=e,hl=l,bu=s,vu=n,od=a,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,_p(ns,function(){return Td(),null})):(e.callbackNode=null,e.callbackPriority=0),a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=X.T,X.T=null,n=Z.p,Z.p=2,c=we,we|=4;try{Fp(e,t,l)}finally{we=c,Z.p=n,X.T=a}}Ie=1,Ad(),Nd(),jd()}}function Ad(){if(Ie===1){Ie=0;var e=Dl,t=Ga,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=X.T,X.T=null;var a=Z.p;Z.p=2;var n=we;we|=4;try{ld(t,e);var s=ku,c=io(e.containerInfo),o=s.focusedElem,h=s.selectionRange;if(c!==o&&o&&o.ownerDocument&&so(o.ownerDocument.documentElement,o)){if(h!==null&&sc(o)){var z=h.start,U=h.end;if(U===void 0&&(U=z),"selectionStart"in o)o.selectionStart=z,o.selectionEnd=Math.min(U,o.value.length);else{var E=o.ownerDocument||document,T=E&&E.defaultView||window;if(T.getSelection){var S=T.getSelection(),R=o.textContent.length,$=Math.min(h.start,R),Se=h.end===void 0?$:Math.min(h.end,R);!S.extend&&$>Se&&(c=Se,Se=$,$=c);var w=no(o,$),g=no(o,Se);if(w&&g&&(S.rangeCount!==1||S.anchorNode!==w.node||S.anchorOffset!==w.offset||S.focusNode!==g.node||S.focusOffset!==g.offset)){var j=E.createRange();j.setStart(w.node,w.offset),S.removeAllRanges(),$>Se?(S.addRange(j),S.extend(g.node,g.offset)):(j.setEnd(g.node,g.offset),S.addRange(j))}}}}for(E=[],S=o;S=S.parentNode;)S.nodeType===1&&E.push({element:S,left:S.scrollLeft,top:S.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<E.length;o++){var V=E[o];V.element.scrollLeft=V.left,V.element.scrollTop=V.top}}hi=!!Vu,ku=Vu=null}finally{we=n,Z.p=a,X.T=l}}e.current=t,Ie=2}}function Nd(){if(Ie===2){Ie=0;var e=Dl,t=Ga,l=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||l){l=X.T,X.T=null;var a=Z.p;Z.p=2;var n=we;we|=4;try{Jf(e,t.alternate,t)}finally{we=n,Z.p=a,X.T=l}}Ie=3}}function jd(){if(Ie===4||Ie===3){Ie=0,bh();var e=Dl,t=Ga,l=hl,a=od;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Ie=5:(Ie=0,Ga=Dl=null,zd(e,e.pendingLanes));var n=e.pendingLanes;if(n===0&&(Ol=null),Li(l),t=t.stateNode,xt&&typeof xt.onCommitFiberRoot=="function")try{xt.onCommitFiberRoot(rn,t,void 0,(t.current.flags&128)===128)}catch{}if(a!==null){t=X.T,n=Z.p,Z.p=2,X.T=null;try{for(var s=e.onRecoverableError,c=0;c<a.length;c++){var o=a[c];s(o.value,{componentStack:o.stack})}}finally{X.T=t,Z.p=n}}(hl&3)!==0&&li(),Bt(e),n=e.pendingLanes,(l&261930)!==0&&(n&42)!==0?e===yu?Zn++:(Zn=0,yu=e):Zn=0,In(0)}}function zd(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,zn(t)))}function li(){return Ad(),Nd(),jd(),Td()}function Td(){if(Ie!==5)return!1;var e=Dl,t=bu;bu=0;var l=Li(hl),a=X.T,n=Z.p;try{Z.p=32>l?32:l,X.T=null,l=vu,vu=null;var s=Dl,c=hl;if(Ie=0,Ga=Dl=null,hl=0,(we&6)!==0)throw Error(r(331));var o=we;if(we|=4,cd(s.current),nd(s,s.current,c,l),we=o,In(0,!1),xt&&typeof xt.onPostCommitFiberRoot=="function")try{xt.onPostCommitFiberRoot(rn,s)}catch{}return!0}finally{Z.p=n,X.T=a,zd(e,t)}}function Sd(e,t,l){t=Ct(l,t),t=_c(e.stateNode,t,2),e=Cl(e,t,2),e!==null&&(fn(e,2),Bt(e))}function je(e,t,l){if(e.tag===3)Sd(e,e,l);else for(;t!==null;){if(t.tag===3){Sd(t,e,l);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Ol===null||!Ol.has(a))){e=Ct(l,e),l=Hf(2),a=Cl(t,l,2),a!==null&&(Xf(l,a,t,e),fn(a,2),Bt(a));break}}t=t.return}}function Nu(e,t,l){var a=e.pingCache;if(a===null){a=e.pingCache=new Zp;var n=new Set;a.set(t,n)}else n=a.get(t),n===void 0&&(n=new Set,a.set(t,n));n.has(l)||(pu=!0,n.add(l),e=Gp.bind(null,e,t,l),t.then(e,e))}function Gp(e,t,l){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&l,e.warmLanes&=~l,He===e&&(he&l)===l&&(ke===4||ke===3&&(he&62914560)===he&&300>gt()-Ps?(we&2)===0&&Pa(e,0):gu|=l,Wa===he&&(Wa=0)),Bt(e)}function Hd(e,t){t===0&&(t=yr()),e=aa(e,t),e!==null&&(fn(e,t),Bt(e))}function Pp(e){var t=e.memoizedState,l=0;t!==null&&(l=t.retryLane),Hd(e,l)}function Jp(e,t){var l=0;switch(e.tag){case 31:case 13:var a=e.stateNode,n=e.memoizedState;n!==null&&(l=n.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(r(314))}a!==null&&a.delete(t),Hd(e,l)}function _p(e,t){return Oi(e,t)}var ai=null,_a=null,ju=!1,ni=!1,zu=!1,ql=0;function Bt(e){e!==_a&&e.next===null&&(_a===null?ai=_a=e:_a=_a.next=e),ni=!0,ju||(ju=!0,eg())}function In(e,t){if(!zu&&ni){zu=!0;do for(var l=!1,a=ai;a!==null;){if(e!==0){var n=a.pendingLanes;if(n===0)var s=0;else{var c=a.suspendedLanes,o=a.pingedLanes;s=(1<<31-bt(42|e)+1)-1,s&=n&~(c&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(l=!0,Md(a,s))}else s=he,s=us(a,a===He?s:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(s&3)===0||on(a,s)||(l=!0,Md(a,s));a=a.next}while(l);zu=!1}}function $p(){Xd()}function Xd(){ni=ju=!1;var e=0;ql!==0&&og()&&(e=ql);for(var t=gt(),l=null,a=ai;a!==null;){var n=a.next,s=Cd(a,t);s===0?(a.next=null,l===null?ai=n:l.next=n,n===null&&(_a=l)):(l=a,(e!==0||(s&3)!==0)&&(ni=!0)),a=n}Ie!==0&&Ie!==5||In(e),ql!==0&&(ql=0)}function Cd(e,t){for(var l=e.suspendedLanes,a=e.pingedLanes,n=e.expirationTimes,s=e.pendingLanes&-62914561;0<s;){var c=31-bt(s),o=1<<c,h=n[c];h===-1?((o&l)===0||(o&a)!==0)&&(n[c]=Th(o,t)):h<=t&&(e.expiredLanes|=o),s&=~o}if(t=He,l=he,l=us(e,e===t?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,l===0||e===t&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&Di(a),e.callbackNode=null,e.callbackPriority=0;if((l&3)===0||on(e,l)){if(t=l&-l,t===e.callbackPriority)return t;switch(a!==null&&Di(a),Li(l)){case 2:case 8:l=br;break;case 32:l=ns;break;case 268435456:l=vr;break;default:l=ns}return a=Ud.bind(null,e),l=Oi(l,a),e.callbackPriority=t,e.callbackNode=l,t}return a!==null&&a!==null&&Di(a),e.callbackPriority=2,e.callbackNode=null,2}function Ud(e,t){if(Ie!==0&&Ie!==5)return e.callbackNode=null,e.callbackPriority=0,null;var l=e.callbackNode;if(li()&&e.callbackNode!==l)return null;var a=he;return a=us(e,e===He?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(dd(e,a,t),Cd(e,gt()),e.callbackNode!=null&&e.callbackNode===l?Ud.bind(null,e):null)}function Md(e,t){if(li())return null;dd(e,t,!0)}function eg(){dg(function(){(we&6)!==0?Oi(xr,$p):Xd()})}function Tu(){if(ql===0){var e=Da;e===0&&(e=ss,ss<<=1,(ss&261888)===0&&(ss=256)),ql=e}return ql}function Vd(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ds(""+e)}function kd(e,t){var l=t.ownerDocument.createElement("input");return l.name=t.name,l.value=t.value,e.id&&l.setAttribute("form",e.id),t.parentNode.insertBefore(l,t),e=new FormData(e),l.parentNode.removeChild(l),e}function tg(e,t,l,a,n){if(t==="submit"&&l&&l.stateNode===n){var s=Vd((n[it]||null).action),c=a.submitter;c&&(t=(t=c[it]||null)?Vd(t.formAction):c.getAttribute("formAction"),t!==null&&(s=t,c=null));var o=new gs("action","action",null,a,n);e.push({event:o,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(ql!==0){var h=c?kd(n,c):new FormData(n);Rc(l,{pending:!0,data:h,method:n.method,action:s},null,h)}}else typeof s=="function"&&(o.preventDefault(),h=c?kd(n,c):new FormData(n),Rc(l,{pending:!0,data:h,method:n.method,action:s},s,h))},currentTarget:n}]})}}for(var Su=0;Su<rc.length;Su++){var Hu=rc[Su],lg=Hu.toLowerCase(),ag=Hu[0].toUpperCase()+Hu.slice(1);Dt(lg,"on"+ag)}Dt(ro,"onAnimationEnd"),Dt(oo,"onAnimationIteration"),Dt(fo,"onAnimationStart"),Dt("dblclick","onDoubleClick"),Dt("focusin","onFocus"),Dt("focusout","onBlur"),Dt(vp,"onTransitionRun"),Dt(yp,"onTransitionStart"),Dt(wp,"onTransitionCancel"),Dt(mo,"onTransitionEnd"),Na("onMouseEnter",["mouseout","mouseover"]),Na("onMouseLeave",["mouseout","mouseover"]),Na("onPointerEnter",["pointerout","pointerover"]),Na("onPointerLeave",["pointerout","pointerover"]),$l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),$l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),$l("onBeforeInput",["compositionend","keypress","textInput","paste"]),$l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),$l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),$l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Rn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ng=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Rn));function Ed(e,t){t=(t&4)!==0;for(var l=0;l<e.length;l++){var a=e[l],n=a.event;a=a.listeners;e:{var s=void 0;if(t)for(var c=a.length-1;0<=c;c--){var o=a[c],h=o.instance,z=o.currentTarget;if(o=o.listener,h!==s&&n.isPropagationStopped())break e;s=o,n.currentTarget=z;try{s(n)}catch(U){vs(U)}n.currentTarget=null,s=h}else for(c=0;c<a.length;c++){if(o=a[c],h=o.instance,z=o.currentTarget,o=o.listener,h!==s&&n.isPropagationStopped())break e;s=o,n.currentTarget=z;try{s(n)}catch(U){vs(U)}n.currentTarget=null,s=h}}}}function me(e,t){var l=t[Fi];l===void 0&&(l=t[Fi]=new Set);var a=e+"__bubble";l.has(a)||(Od(t,e,2,!1),l.add(a))}function Xu(e,t,l){var a=0;t&&(a|=4),Od(l,e,a,t)}var si="_reactListening"+Math.random().toString(36).slice(2);function Cu(e){if(!e[si]){e[si]=!0,Sr.forEach(function(l){l!=="selectionchange"&&(ng.has(l)||Xu(l,!1,e),Xu(l,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[si]||(t[si]=!0,Xu("selectionchange",!1,t))}}function Od(e,t,l,a){switch(fm(t)){case 2:var n=Mg;break;case 8:n=Vg;break;default:n=Iu}l=n.bind(null,t,l,e),n=void 0,!Pi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),a?n!==void 0?e.addEventListener(t,l,{capture:!0,passive:n}):e.addEventListener(t,l,!0):n!==void 0?e.addEventListener(t,l,{passive:n}):e.addEventListener(t,l,!1)}function Uu(e,t,l,a,n){var s=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var c=a.tag;if(c===3||c===4){var o=a.stateNode.containerInfo;if(o===n)break;if(c===4)for(c=a.return;c!==null;){var h=c.tag;if((h===3||h===4)&&c.stateNode.containerInfo===n)return;c=c.return}for(;o!==null;){if(c=ya(o),c===null)return;if(h=c.tag,h===5||h===6||h===26||h===27){a=s=c;continue e}o=o.parentNode}}a=a.return}qr(function(){var z=s,U=Wi(l),E=[];e:{var T=ho.get(e);if(T!==void 0){var S=gs,R=e;switch(e){case"keypress":if(hs(l)===0)break e;case"keydown":case"keyup":S=Jh;break;case"focusin":R="focus",S=ec;break;case"focusout":R="blur",S=ec;break;case"beforeblur":case"afterblur":S=ec;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":S=Kr;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":S=qh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":S=ep;break;case ro:case oo:case fo:S=Kh;break;case mo:S=lp;break;case"scroll":case"scrollend":S=Dh;break;case"wheel":S=np;break;case"copy":case"cut":case"paste":S=Zh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":S=Zr;break;case"toggle":case"beforetoggle":S=ip}var $=(t&4)!==0,Se=!$&&(e==="scroll"||e==="scrollend"),w=$?T!==null?T+"Capture":null:T;$=[];for(var g=z,j;g!==null;){var V=g;if(j=V.stateNode,V=V.tag,V!==5&&V!==26&&V!==27||j===null||w===null||(V=hn(g,w),V!=null&&$.push(Bn(g,V,j))),Se)break;g=g.return}0<$.length&&(T=new S(T,R,null,l,U),E.push({event:T,listeners:$}))}}if((t&7)===0){e:{if(T=e==="mouseover"||e==="pointerover",S=e==="mouseout"||e==="pointerout",T&&l!==Bi&&(R=l.relatedTarget||l.fromElement)&&(ya(R)||R[va]))break e;if((S||T)&&(T=U.window===U?U:(T=U.ownerDocument)?T.defaultView||T.parentWindow:window,S?(R=l.relatedTarget||l.toElement,S=z,R=R?ya(R):null,R!==null&&(Se=b(R),$=R.tag,R!==Se||$!==5&&$!==27&&$!==6)&&(R=null)):(S=null,R=z),S!==R)){if($=Kr,V="onMouseLeave",w="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&($=Zr,V="onPointerLeave",w="onPointerEnter",g="pointer"),Se=S==null?T:mn(S),j=R==null?T:mn(R),T=new $(V,g+"leave",S,l,U),T.target=Se,T.relatedTarget=j,V=null,ya(U)===z&&($=new $(w,g+"enter",R,l,U),$.target=j,$.relatedTarget=Se,V=$),Se=V,S&&R)t:{for($=sg,w=S,g=R,j=0,V=w;V;V=$(V))j++;V=0;for(var _=g;_;_=$(_))V++;for(;0<j-V;)w=$(w),j--;for(;0<V-j;)g=$(g),V--;for(;j--;){if(w===g||g!==null&&w===g.alternate){$=w;break t}w=$(w),g=$(g)}$=null}else $=null;S!==null&&Dd(E,T,S,$,!1),R!==null&&Se!==null&&Dd(E,Se,R,$,!0)}}e:{if(T=z?mn(z):window,S=T.nodeName&&T.nodeName.toLowerCase(),S==="select"||S==="input"&&T.type==="file")var be=_r;else if(Pr(T))if($r)be=gp;else{be=hp;var G=mp}else S=T.nodeName,!S||S.toLowerCase()!=="input"||T.type!=="checkbox"&&T.type!=="radio"?z&&Ri(z.elementType)&&(be=_r):be=pp;if(be&&(be=be(e,z))){Jr(E,be,l,U);break e}G&&G(e,T,z),e==="focusout"&&z&&T.type==="number"&&z.memoizedProps.value!=null&&Ii(T,"number",T.value)}switch(G=z?mn(z):window,e){case"focusin":(Pr(G)||G.contentEditable==="true")&&(Xa=G,ic=z,An=null);break;case"focusout":An=ic=Xa=null;break;case"mousedown":cc=!0;break;case"contextmenu":case"mouseup":case"dragend":cc=!1,co(E,l,U);break;case"selectionchange":if(bp)break;case"keydown":case"keyup":co(E,l,U)}var ue;if(lc)e:{switch(e){case"compositionstart":var pe="onCompositionStart";break e;case"compositionend":pe="onCompositionEnd";break e;case"compositionupdate":pe="onCompositionUpdate";break e}pe=void 0}else Ha?Wr(e,l)&&(pe="onCompositionEnd"):e==="keydown"&&l.keyCode===229&&(pe="onCompositionStart");pe&&(Ir&&l.locale!=="ko"&&(Ha||pe!=="onCompositionStart"?pe==="onCompositionEnd"&&Ha&&(ue=Lr()):(Nl=U,Ji="value"in Nl?Nl.value:Nl.textContent,Ha=!0)),G=ii(z,pe),0<G.length&&(pe=new Yr(pe,e,null,l,U),E.push({event:pe,listeners:G}),ue?pe.data=ue:(ue=Gr(l),ue!==null&&(pe.data=ue)))),(ue=up?rp(e,l):op(e,l))&&(pe=ii(z,"onBeforeInput"),0<pe.length&&(G=new Yr("onBeforeInput","beforeinput",null,l,U),E.push({event:G,listeners:pe}),G.data=ue)),tg(E,e,z,l,U)}Ed(E,t)})}function Bn(e,t,l){return{instance:e,listener:t,currentTarget:l}}function ii(e,t){for(var l=t+"Capture",a=[];e!==null;){var n=e,s=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||s===null||(n=hn(e,l),n!=null&&a.unshift(Bn(e,n,s)),n=hn(e,t),n!=null&&a.push(Bn(e,n,s))),e.tag===3)return a;e=e.return}return[]}function sg(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Dd(e,t,l,a,n){for(var s=t._reactName,c=[];l!==null&&l!==a;){var o=l,h=o.alternate,z=o.stateNode;if(o=o.tag,h!==null&&h===a)break;o!==5&&o!==26&&o!==27||z===null||(h=z,n?(z=hn(l,s),z!=null&&c.unshift(Bn(l,z,h))):n||(z=hn(l,s),z!=null&&c.push(Bn(l,z,h)))),l=l.return}c.length!==0&&e.push({event:t,listeners:c})}var ig=/\r\n?/g,cg=/\u0000|\uFFFD/g;function Qd(e){return(typeof e=="string"?e:""+e).replace(ig,`
`).replace(cg,"")}function qd(e,t){return t=Qd(t),Qd(e)===t}function Te(e,t,l,a,n,s){switch(l){case"children":typeof a=="string"?t==="body"||t==="textarea"&&a===""||za(e,a):(typeof a=="number"||typeof a=="bigint")&&t!=="body"&&za(e,""+a);break;case"className":os(e,"class",a);break;case"tabIndex":os(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":os(e,l,a);break;case"style":Dr(e,a,s);break;case"data":if(t!=="object"){os(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||l!=="href")){e.removeAttribute(l);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(l);break}a=ds(""+a),e.setAttribute(l,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(l==="formAction"?(t!=="input"&&Te(e,t,"name",n.name,n,null),Te(e,t,"formEncType",n.formEncType,n,null),Te(e,t,"formMethod",n.formMethod,n,null),Te(e,t,"formTarget",n.formTarget,n,null)):(Te(e,t,"encType",n.encType,n,null),Te(e,t,"method",n.method,n,null),Te(e,t,"target",n.target,n,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(l);break}a=ds(""+a),e.setAttribute(l,a);break;case"onClick":a!=null&&(e.onclick=$t);break;case"onScroll":a!=null&&me("scroll",e);break;case"onScrollEnd":a!=null&&me("scrollend",e);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(r(61));if(l=a.__html,l!=null){if(n.children!=null)throw Error(r(60));e.innerHTML=l}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}l=ds(""+a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(l,""+a):e.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(l,""):e.removeAttribute(l);break;case"capture":case"download":a===!0?e.setAttribute(l,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(l,a):e.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(l,a):e.removeAttribute(l);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(l):e.setAttribute(l,a);break;case"popover":me("beforetoggle",e),me("toggle",e),rs(e,"popover",a);break;case"xlinkActuate":_t(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":_t(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":_t(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":_t(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":_t(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":_t(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":_t(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":_t(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":_t(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":rs(e,"is",a);break;case"innerText":case"textContent":break;default:(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")&&(l=Eh.get(l)||l,rs(e,l,a))}}function Mu(e,t,l,a,n,s){switch(l){case"style":Dr(e,a,s);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(r(61));if(l=a.__html,l!=null){if(n.children!=null)throw Error(r(60));e.innerHTML=l}}break;case"children":typeof a=="string"?za(e,a):(typeof a=="number"||typeof a=="bigint")&&za(e,""+a);break;case"onScroll":a!=null&&me("scroll",e);break;case"onScrollEnd":a!=null&&me("scrollend",e);break;case"onClick":a!=null&&(e.onclick=$t);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Hr.hasOwnProperty(l))e:{if(l[0]==="o"&&l[1]==="n"&&(n=l.endsWith("Capture"),t=l.slice(2,n?l.length-7:void 0),s=e[it]||null,s=s!=null?s[l]:null,typeof s=="function"&&e.removeEventListener(t,s,n),typeof a=="function")){typeof s!="function"&&s!==null&&(l in e?e[l]=null:e.hasAttribute(l)&&e.removeAttribute(l)),e.addEventListener(t,a,n);break e}l in e?e[l]=a:a===!0?e.setAttribute(l,""):rs(e,l,a)}}}function tt(e,t,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":me("error",e),me("load",e);var a=!1,n=!1,s;for(s in l)if(l.hasOwnProperty(s)){var c=l[s];if(c!=null)switch(s){case"src":a=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,t));default:Te(e,t,s,c,l,null)}}n&&Te(e,t,"srcSet",l.srcSet,l,null),a&&Te(e,t,"src",l.src,l,null);return;case"input":me("invalid",e);var o=s=c=n=null,h=null,z=null;for(a in l)if(l.hasOwnProperty(a)){var U=l[a];if(U!=null)switch(a){case"name":n=U;break;case"type":c=U;break;case"checked":h=U;break;case"defaultChecked":z=U;break;case"value":s=U;break;case"defaultValue":o=U;break;case"children":case"dangerouslySetInnerHTML":if(U!=null)throw Error(r(137,t));break;default:Te(e,t,a,U,l,null)}}Vr(e,s,o,h,z,c,n,!1);return;case"select":me("invalid",e),a=c=s=null;for(n in l)if(l.hasOwnProperty(n)&&(o=l[n],o!=null))switch(n){case"value":s=o;break;case"defaultValue":c=o;break;case"multiple":a=o;default:Te(e,t,n,o,l,null)}t=s,l=c,e.multiple=!!a,t!=null?ja(e,!!a,t,!1):l!=null&&ja(e,!!a,l,!0);return;case"textarea":me("invalid",e),s=n=a=null;for(c in l)if(l.hasOwnProperty(c)&&(o=l[c],o!=null))switch(c){case"value":a=o;break;case"defaultValue":n=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(r(91));break;default:Te(e,t,c,o,l,null)}Er(e,a,n,s);return;case"option":for(h in l)l.hasOwnProperty(h)&&(a=l[h],a!=null)&&(h==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":Te(e,t,h,a,l,null));return;case"dialog":me("beforetoggle",e),me("toggle",e),me("cancel",e),me("close",e);break;case"iframe":case"object":me("load",e);break;case"video":case"audio":for(a=0;a<Rn.length;a++)me(Rn[a],e);break;case"image":me("error",e),me("load",e);break;case"details":me("toggle",e);break;case"embed":case"source":case"link":me("error",e),me("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(z in l)if(l.hasOwnProperty(z)&&(a=l[z],a!=null))switch(z){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,t));default:Te(e,t,z,a,l,null)}return;default:if(Ri(t)){for(U in l)l.hasOwnProperty(U)&&(a=l[U],a!==void 0&&Mu(e,t,U,a,l,void 0));return}}for(o in l)l.hasOwnProperty(o)&&(a=l[o],a!=null&&Te(e,t,o,a,l,null))}function ug(e,t,l,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,s=null,c=null,o=null,h=null,z=null,U=null;for(S in l){var E=l[S];if(l.hasOwnProperty(S)&&E!=null)switch(S){case"checked":break;case"value":break;case"defaultValue":h=E;default:a.hasOwnProperty(S)||Te(e,t,S,null,a,E)}}for(var T in a){var S=a[T];if(E=l[T],a.hasOwnProperty(T)&&(S!=null||E!=null))switch(T){case"type":s=S;break;case"name":n=S;break;case"checked":z=S;break;case"defaultChecked":U=S;break;case"value":c=S;break;case"defaultValue":o=S;break;case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(r(137,t));break;default:S!==E&&Te(e,t,T,S,a,E)}}Zi(e,c,o,h,z,U,s,n);return;case"select":S=c=o=T=null;for(s in l)if(h=l[s],l.hasOwnProperty(s)&&h!=null)switch(s){case"value":break;case"multiple":S=h;default:a.hasOwnProperty(s)||Te(e,t,s,null,a,h)}for(n in a)if(s=a[n],h=l[n],a.hasOwnProperty(n)&&(s!=null||h!=null))switch(n){case"value":T=s;break;case"defaultValue":o=s;break;case"multiple":c=s;default:s!==h&&Te(e,t,n,s,a,h)}t=o,l=c,a=S,T!=null?ja(e,!!l,T,!1):!!a!=!!l&&(t!=null?ja(e,!!l,t,!0):ja(e,!!l,l?[]:"",!1));return;case"textarea":S=T=null;for(o in l)if(n=l[o],l.hasOwnProperty(o)&&n!=null&&!a.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Te(e,t,o,null,a,n)}for(c in a)if(n=a[c],s=l[c],a.hasOwnProperty(c)&&(n!=null||s!=null))switch(c){case"value":T=n;break;case"defaultValue":S=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(r(91));break;default:n!==s&&Te(e,t,c,n,a,s)}kr(e,T,S);return;case"option":for(var R in l)T=l[R],l.hasOwnProperty(R)&&T!=null&&!a.hasOwnProperty(R)&&(R==="selected"?e.selected=!1:Te(e,t,R,null,a,T));for(h in a)T=a[h],S=l[h],a.hasOwnProperty(h)&&T!==S&&(T!=null||S!=null)&&(h==="selected"?e.selected=T&&typeof T!="function"&&typeof T!="symbol":Te(e,t,h,T,a,S));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var $ in l)T=l[$],l.hasOwnProperty($)&&T!=null&&!a.hasOwnProperty($)&&Te(e,t,$,null,a,T);for(z in a)if(T=a[z],S=l[z],a.hasOwnProperty(z)&&T!==S&&(T!=null||S!=null))switch(z){case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(r(137,t));break;default:Te(e,t,z,T,a,S)}return;default:if(Ri(t)){for(var Se in l)T=l[Se],l.hasOwnProperty(Se)&&T!==void 0&&!a.hasOwnProperty(Se)&&Mu(e,t,Se,void 0,a,T);for(U in a)T=a[U],S=l[U],!a.hasOwnProperty(U)||T===S||T===void 0&&S===void 0||Mu(e,t,U,T,a,S);return}}for(var w in l)T=l[w],l.hasOwnProperty(w)&&T!=null&&!a.hasOwnProperty(w)&&Te(e,t,w,null,a,T);for(E in a)T=a[E],S=l[E],!a.hasOwnProperty(E)||T===S||T==null&&S==null||Te(e,t,E,T,a,S)}function Ld(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function rg(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,l=performance.getEntriesByType("resource"),a=0;a<l.length;a++){var n=l[a],s=n.transferSize,c=n.initiatorType,o=n.duration;if(s&&o&&Ld(c)){for(c=0,o=n.responseEnd,a+=1;a<l.length;a++){var h=l[a],z=h.startTime;if(z>o)break;var U=h.transferSize,E=h.initiatorType;U&&Ld(E)&&(h=h.responseEnd,c+=U*(h<o?1:(o-z)/(h-z)))}if(--a,t+=8*(s+c)/(n.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Vu=null,ku=null;function ci(e){return e.nodeType===9?e:e.ownerDocument}function Fd(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Kd(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Eu(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ou=null;function og(){var e=window.event;return e&&e.type==="popstate"?e===Ou?!1:(Ou=e,!0):(Ou=null,!1)}var Yd=typeof setTimeout=="function"?setTimeout:void 0,fg=typeof clearTimeout=="function"?clearTimeout:void 0,Zd=typeof Promise=="function"?Promise:void 0,dg=typeof queueMicrotask=="function"?queueMicrotask:typeof Zd<"u"?function(e){return Zd.resolve(null).then(e).catch(mg)}:Yd;function mg(e){setTimeout(function(){throw e})}function Ll(e){return e==="head"}function Id(e,t){var l=t,a=0;do{var n=l.nextSibling;if(e.removeChild(l),n&&n.nodeType===8)if(l=n.data,l==="/$"||l==="/&"){if(a===0){e.removeChild(n),ln(t);return}a--}else if(l==="$"||l==="$?"||l==="$~"||l==="$!"||l==="&")a++;else if(l==="html")Wn(e.ownerDocument.documentElement);else if(l==="head"){l=e.ownerDocument.head,Wn(l);for(var s=l.firstChild;s;){var c=s.nextSibling,o=s.nodeName;s[dn]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||l.removeChild(s),s=c}}else l==="body"&&Wn(e.ownerDocument.body);l=n}while(l);ln(t)}function Rd(e,t){var l=e;e=0;do{var a=l.nextSibling;if(l.nodeType===1?t?(l._stashedDisplay=l.style.display,l.style.display="none"):(l.style.display=l._stashedDisplay||"",l.getAttribute("style")===""&&l.removeAttribute("style")):l.nodeType===3&&(t?(l._stashedText=l.nodeValue,l.nodeValue=""):l.nodeValue=l._stashedText||""),a&&a.nodeType===8)if(l=a.data,l==="/$"){if(e===0)break;e--}else l!=="$"&&l!=="$?"&&l!=="$~"&&l!=="$!"||e++;l=a}while(l)}function Du(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var l=t;switch(t=t.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":Du(l),Ki(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}e.removeChild(l)}}function hg(e,t,l,a){for(;e.nodeType===1;){var n=l;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[dn])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(s=e.getAttribute("rel"),s==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(s!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(s=e.getAttribute("src"),(s!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&s&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var s=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===s)return e}else return e;if(e=Et(e.nextSibling),e===null)break}return null}function pg(e,t,l){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!l||(e=Et(e.nextSibling),e===null))return null;return e}function Bd(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Et(e.nextSibling),e===null))return null;return e}function Qu(e){return e.data==="$?"||e.data==="$~"}function qu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function gg(e,t){var l=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||l.readyState!=="loading")t();else{var a=function(){t(),l.removeEventListener("DOMContentLoaded",a)};l.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Et(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Lu=null;function Wd(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var l=e.data;if(l==="/$"||l==="/&"){if(t===0)return Et(e.nextSibling);t--}else l!=="$"&&l!=="$!"&&l!=="$?"&&l!=="$~"&&l!=="&"||t++}e=e.nextSibling}return null}function Gd(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var l=e.data;if(l==="$"||l==="$!"||l==="$?"||l==="$~"||l==="&"){if(t===0)return e;t--}else l!=="/$"&&l!=="/&"||t++}e=e.previousSibling}return null}function Pd(e,t,l){switch(t=ci(l),e){case"html":if(e=t.documentElement,!e)throw Error(r(452));return e;case"head":if(e=t.head,!e)throw Error(r(453));return e;case"body":if(e=t.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function Wn(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ki(e)}var Ot=new Map,Jd=new Set;function ui(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var pl=Z.d;Z.d={f:xg,r:bg,D:vg,C:yg,L:wg,m:Ag,X:jg,S:Ng,M:zg};function xg(){var e=pl.f(),t=$s();return e||t}function bg(e){var t=wa(e);t!==null&&t.tag===5&&t.type==="form"?hf(t):pl.r(e)}var $a=typeof document>"u"?null:document;function _d(e,t,l){var a=$a;if(a&&typeof t=="string"&&t){var n=Ht(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof l=="string"&&(n+='[crossorigin="'+l+'"]'),Jd.has(n)||(Jd.add(n),e={rel:e,crossOrigin:l,href:t},a.querySelector(n)===null&&(t=a.createElement("link"),tt(t,"link",e),Ge(t),a.head.appendChild(t)))}}function vg(e){pl.D(e),_d("dns-prefetch",e,null)}function yg(e,t){pl.C(e,t),_d("preconnect",e,t)}function wg(e,t,l){pl.L(e,t,l);var a=$a;if(a&&e&&t){var n='link[rel="preload"][as="'+Ht(t)+'"]';t==="image"&&l&&l.imageSrcSet?(n+='[imagesrcset="'+Ht(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(n+='[imagesizes="'+Ht(l.imageSizes)+'"]')):n+='[href="'+Ht(e)+'"]';var s=n;switch(t){case"style":s=en(e);break;case"script":s=tn(e)}Ot.has(s)||(e=y({rel:"preload",href:t==="image"&&l&&l.imageSrcSet?void 0:e,as:t},l),Ot.set(s,e),a.querySelector(n)!==null||t==="style"&&a.querySelector(Gn(s))||t==="script"&&a.querySelector(Pn(s))||(t=a.createElement("link"),tt(t,"link",e),Ge(t),a.head.appendChild(t)))}}function Ag(e,t){pl.m(e,t);var l=$a;if(l&&e){var a=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+Ht(a)+'"][href="'+Ht(e)+'"]',s=n;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=tn(e)}if(!Ot.has(s)&&(e=y({rel:"modulepreload",href:e},t),Ot.set(s,e),l.querySelector(n)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(Pn(s)))return}a=l.createElement("link"),tt(a,"link",e),Ge(a),l.head.appendChild(a)}}}function Ng(e,t,l){pl.S(e,t,l);var a=$a;if(a&&e){var n=Aa(a).hoistableStyles,s=en(e);t=t||"default";var c=n.get(s);if(!c){var o={loading:0,preload:null};if(c=a.querySelector(Gn(s)))o.loading=5;else{e=y({rel:"stylesheet",href:e,"data-precedence":t},l),(l=Ot.get(s))&&Fu(e,l);var h=c=a.createElement("link");Ge(h),tt(h,"link",e),h._p=new Promise(function(z,U){h.onload=z,h.onerror=U}),h.addEventListener("load",function(){o.loading|=1}),h.addEventListener("error",function(){o.loading|=2}),o.loading|=4,ri(c,t,a)}c={type:"stylesheet",instance:c,count:1,state:o},n.set(s,c)}}}function jg(e,t){pl.X(e,t);var l=$a;if(l&&e){var a=Aa(l).hoistableScripts,n=tn(e),s=a.get(n);s||(s=l.querySelector(Pn(n)),s||(e=y({src:e,async:!0},t),(t=Ot.get(n))&&Ku(e,t),s=l.createElement("script"),Ge(s),tt(s,"link",e),l.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},a.set(n,s))}}function zg(e,t){pl.M(e,t);var l=$a;if(l&&e){var a=Aa(l).hoistableScripts,n=tn(e),s=a.get(n);s||(s=l.querySelector(Pn(n)),s||(e=y({src:e,async:!0,type:"module"},t),(t=Ot.get(n))&&Ku(e,t),s=l.createElement("script"),Ge(s),tt(s,"link",e),l.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},a.set(n,s))}}function $d(e,t,l,a){var n=(n=re.current)?ui(n):null;if(!n)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(t=en(l.href),l=Aa(n).hoistableStyles,a=l.get(t),a||(a={type:"style",instance:null,count:0,state:null},l.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){e=en(l.href);var s=Aa(n).hoistableStyles,c=s.get(e);if(c||(n=n.ownerDocument||n,c={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(e,c),(s=n.querySelector(Gn(e)))&&!s._p&&(c.instance=s,c.state.loading=5),Ot.has(e)||(l={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},Ot.set(e,l),s||Tg(n,e,l,c.state))),t&&a===null)throw Error(r(528,""));return c}if(t&&a!==null)throw Error(r(529,""));return null;case"script":return t=l.async,l=l.src,typeof l=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=tn(l),l=Aa(n).hoistableScripts,a=l.get(t),a||(a={type:"script",instance:null,count:0,state:null},l.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function en(e){return'href="'+Ht(e)+'"'}function Gn(e){return'link[rel="stylesheet"]['+e+"]"}function em(e){return y({},e,{"data-precedence":e.precedence,precedence:null})}function Tg(e,t,l,a){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?a.loading=1:(t=e.createElement("link"),a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2}),tt(t,"link",l),Ge(t),e.head.appendChild(t))}function tn(e){return'[src="'+Ht(e)+'"]'}function Pn(e){return"script[async]"+e}function tm(e,t,l){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+Ht(l.href)+'"]');if(a)return t.instance=a,Ge(a),a;var n=y({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Ge(a),tt(a,"style",n),ri(a,l.precedence,e),t.instance=a;case"stylesheet":n=en(l.href);var s=e.querySelector(Gn(n));if(s)return t.state.loading|=4,t.instance=s,Ge(s),s;a=em(l),(n=Ot.get(n))&&Fu(a,n),s=(e.ownerDocument||e).createElement("link"),Ge(s);var c=s;return c._p=new Promise(function(o,h){c.onload=o,c.onerror=h}),tt(s,"link",a),t.state.loading|=4,ri(s,l.precedence,e),t.instance=s;case"script":return s=tn(l.src),(n=e.querySelector(Pn(s)))?(t.instance=n,Ge(n),n):(a=l,(n=Ot.get(s))&&(a=y({},l),Ku(a,n)),e=e.ownerDocument||e,n=e.createElement("script"),Ge(n),tt(n,"link",a),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(r(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,ri(a,l.precedence,e));return t.instance}function ri(e,t,l){for(var a=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=a.length?a[a.length-1]:null,s=n,c=0;c<a.length;c++){var o=a[c];if(o.dataset.precedence===t)s=o;else if(s!==n)break}s?s.parentNode.insertBefore(e,s.nextSibling):(t=l.nodeType===9?l.head:l,t.insertBefore(e,t.firstChild))}function Fu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Ku(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var oi=null;function lm(e,t,l){if(oi===null){var a=new Map,n=oi=new Map;n.set(l,a)}else n=oi,a=n.get(l),a||(a=new Map,n.set(l,a));if(a.has(e))return a;for(a.set(e,null),l=l.getElementsByTagName(e),n=0;n<l.length;n++){var s=l[n];if(!(s[dn]||s[Je]||e==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var c=s.getAttribute(t)||"";c=e+c;var o=a.get(c);o?o.push(s):a.set(c,[s])}}return a}function am(e,t,l){e=e.ownerDocument||e,e.head.insertBefore(l,t==="title"?e.querySelector("head > title"):null)}function Sg(e,t,l){if(l===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function nm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Hg(e,t,l,a){if(l.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(l.state.loading&4)===0){if(l.instance===null){var n=en(a.href),s=t.querySelector(Gn(n));if(s){t=s._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=fi.bind(e),t.then(e,e)),l.state.loading|=4,l.instance=s,Ge(s);return}s=t.ownerDocument||t,a=em(a),(n=Ot.get(n))&&Fu(a,n),s=s.createElement("link"),Ge(s);var c=s;c._p=new Promise(function(o,h){c.onload=o,c.onerror=h}),tt(s,"link",a),l.instance=s}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(l,t),(t=l.state.preload)&&(l.state.loading&3)===0&&(e.count++,l=fi.bind(e),t.addEventListener("load",l),t.addEventListener("error",l))}}var Yu=0;function Xg(e,t){return e.stylesheets&&e.count===0&&mi(e,e.stylesheets),0<e.count||0<e.imgCount?function(l){var a=setTimeout(function(){if(e.stylesheets&&mi(e,e.stylesheets),e.unsuspend){var s=e.unsuspend;e.unsuspend=null,s()}},6e4+t);0<e.imgBytes&&Yu===0&&(Yu=62500*rg());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&mi(e,e.stylesheets),e.unsuspend)){var s=e.unsuspend;e.unsuspend=null,s()}},(e.imgBytes>Yu?50:800)+t);return e.unsuspend=l,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(n)}}:null}function fi(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)mi(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var di=null;function mi(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,di=new Map,t.forEach(Cg,e),di=null,fi.call(e))}function Cg(e,t){if(!(t.state.loading&4)){var l=di.get(e);if(l)var a=l.get(null);else{l=new Map,di.set(e,l);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<n.length;s++){var c=n[s];(c.nodeName==="LINK"||c.getAttribute("media")!=="not all")&&(l.set(c.dataset.precedence,c),a=c)}a&&l.set(null,a)}n=t.instance,c=n.getAttribute("data-precedence"),s=l.get(c)||a,s===a&&l.set(null,n),l.set(c,n),this.count++,a=fi.bind(this),n.addEventListener("load",a),n.addEventListener("error",a),s?s.parentNode.insertBefore(n,s.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var Jn={$$typeof:P,Provider:null,Consumer:null,_currentValue:Q,_currentValue2:Q,_threadCount:0};function Ug(e,t,l,a,n,s,c,o,h){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Qi(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qi(0),this.hiddenUpdates=Qi(null),this.identifierPrefix=a,this.onUncaughtError=n,this.onCaughtError=s,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=h,this.incompleteTransitions=new Map}function sm(e,t,l,a,n,s,c,o,h,z,U,E){return e=new Ug(e,t,l,c,h,z,U,E,o),t=1,s===!0&&(t|=24),s=yt(3,null,null,t),e.current=s,s.stateNode=e,t=Ac(),t.refCount++,e.pooledCache=t,t.refCount++,s.memoizedState={element:a,isDehydrated:l,cache:t},Tc(s),e}function im(e){return e?(e=Ma,e):Ma}function cm(e,t,l,a,n,s){n=im(n),a.context===null?a.context=n:a.pendingContext=n,a=Xl(t),a.payload={element:l},s=s===void 0?null:s,s!==null&&(a.callback=s),l=Cl(e,a,t),l!==null&&(dt(l,e,t),Xn(l,e,t))}function um(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var l=e.retryLane;e.retryLane=l!==0&&l<t?l:t}}function Zu(e,t){um(e,t),(e=e.alternate)&&um(e,t)}function rm(e){if(e.tag===13||e.tag===31){var t=aa(e,67108864);t!==null&&dt(t,e,67108864),Zu(e,67108864)}}function om(e){if(e.tag===13||e.tag===31){var t=zt();t=qi(t);var l=aa(e,t);l!==null&&dt(l,e,t),Zu(e,t)}}var hi=!0;function Mg(e,t,l,a){var n=X.T;X.T=null;var s=Z.p;try{Z.p=2,Iu(e,t,l,a)}finally{Z.p=s,X.T=n}}function Vg(e,t,l,a){var n=X.T;X.T=null;var s=Z.p;try{Z.p=8,Iu(e,t,l,a)}finally{Z.p=s,X.T=n}}function Iu(e,t,l,a){if(hi){var n=Ru(a);if(n===null)Uu(e,t,a,pi,l),dm(e,a);else if(Eg(n,e,t,l,a))a.stopPropagation();else if(dm(e,a),t&4&&-1<kg.indexOf(e)){for(;n!==null;){var s=wa(n);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var c=_l(s.pendingLanes);if(c!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;c;){var h=1<<31-bt(c);o.entanglements[1]|=h,c&=~h}Bt(s),(we&6)===0&&(Js=gt()+500,In(0))}}break;case 31:case 13:o=aa(s,2),o!==null&&dt(o,s,2),$s(),Zu(s,2)}if(s=Ru(a),s===null&&Uu(e,t,a,pi,l),s===n)break;n=s}n!==null&&a.stopPropagation()}else Uu(e,t,a,null,l)}}function Ru(e){return e=Wi(e),Bu(e)}var pi=null;function Bu(e){if(pi=null,e=ya(e),e!==null){var t=b(e);if(t===null)e=null;else{var l=t.tag;if(l===13){if(e=A(t),e!==null)return e;e=null}else if(l===31){if(e=H(t),e!==null)return e;e=null}else if(l===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return pi=e,null}function fm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(vh()){case xr:return 2;case br:return 8;case ns:case yh:return 32;case vr:return 268435456;default:return 32}default:return 32}}var Wu=!1,Fl=null,Kl=null,Yl=null,_n=new Map,$n=new Map,Zl=[],kg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function dm(e,t){switch(e){case"focusin":case"focusout":Fl=null;break;case"dragenter":case"dragleave":Kl=null;break;case"mouseover":case"mouseout":Yl=null;break;case"pointerover":case"pointerout":_n.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":$n.delete(t.pointerId)}}function es(e,t,l,a,n,s){return e===null||e.nativeEvent!==s?(e={blockedOn:t,domEventName:l,eventSystemFlags:a,nativeEvent:s,targetContainers:[n]},t!==null&&(t=wa(t),t!==null&&rm(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function Eg(e,t,l,a,n){switch(t){case"focusin":return Fl=es(Fl,e,t,l,a,n),!0;case"dragenter":return Kl=es(Kl,e,t,l,a,n),!0;case"mouseover":return Yl=es(Yl,e,t,l,a,n),!0;case"pointerover":var s=n.pointerId;return _n.set(s,es(_n.get(s)||null,e,t,l,a,n)),!0;case"gotpointercapture":return s=n.pointerId,$n.set(s,es($n.get(s)||null,e,t,l,a,n)),!0}return!1}function mm(e){var t=ya(e.target);if(t!==null){var l=b(t);if(l!==null){if(t=l.tag,t===13){if(t=A(l),t!==null){e.blockedOn=t,zr(e.priority,function(){om(l)});return}}else if(t===31){if(t=H(l),t!==null){e.blockedOn=t,zr(e.priority,function(){om(l)});return}}else if(t===3&&l.stateNode.current.memoizedState.isDehydrated){e.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}e.blockedOn=null}function gi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var l=Ru(e.nativeEvent);if(l===null){l=e.nativeEvent;var a=new l.constructor(l.type,l);Bi=a,l.target.dispatchEvent(a),Bi=null}else return t=wa(l),t!==null&&rm(t),e.blockedOn=l,!1;t.shift()}return!0}function hm(e,t,l){gi(e)&&l.delete(t)}function Og(){Wu=!1,Fl!==null&&gi(Fl)&&(Fl=null),Kl!==null&&gi(Kl)&&(Kl=null),Yl!==null&&gi(Yl)&&(Yl=null),_n.forEach(hm),$n.forEach(hm)}function xi(e,t){e.blockedOn===t&&(e.blockedOn=null,Wu||(Wu=!0,u.unstable_scheduleCallback(u.unstable_NormalPriority,Og)))}var bi=null;function pm(e){bi!==e&&(bi=e,u.unstable_scheduleCallback(u.unstable_NormalPriority,function(){bi===e&&(bi=null);for(var t=0;t<e.length;t+=3){var l=e[t],a=e[t+1],n=e[t+2];if(typeof a!="function"){if(Bu(a||l)===null)continue;break}var s=wa(l);s!==null&&(e.splice(t,3),t-=3,Rc(s,{pending:!0,data:n,method:l.method,action:a},a,n))}}))}function ln(e){function t(h){return xi(h,e)}Fl!==null&&xi(Fl,e),Kl!==null&&xi(Kl,e),Yl!==null&&xi(Yl,e),_n.forEach(t),$n.forEach(t);for(var l=0;l<Zl.length;l++){var a=Zl[l];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Zl.length&&(l=Zl[0],l.blockedOn===null);)mm(l),l.blockedOn===null&&Zl.shift();if(l=(e.ownerDocument||e).$$reactFormReplay,l!=null)for(a=0;a<l.length;a+=3){var n=l[a],s=l[a+1],c=n[it]||null;if(typeof s=="function")c||pm(l);else if(c){var o=null;if(s&&s.hasAttribute("formAction")){if(n=s,c=s[it]||null)o=c.formAction;else if(Bu(n)!==null)continue}else o=c.action;typeof o=="function"?l[a+1]=o:(l.splice(a,3),a-=3),pm(l)}}}function gm(){function e(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(c){return n=c})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),a||setTimeout(l,20)}function l(){if(!a&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(l,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function Gu(e){this._internalRoot=e}vi.prototype.render=Gu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(r(409));var l=t.current,a=zt();cm(l,a,e,t,null,null)},vi.prototype.unmount=Gu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;cm(e.current,2,null,e,null,null),$s(),t[va]=null}};function vi(e){this._internalRoot=e}vi.prototype.unstable_scheduleHydration=function(e){if(e){var t=jr();e={blockedOn:null,target:e,priority:t};for(var l=0;l<Zl.length&&t!==0&&t<Zl[l].priority;l++);Zl.splice(l,0,e),l===0&&mm(e)}};var xm=f.version;if(xm!=="19.2.6")throw Error(r(527,xm,"19.2.6"));Z.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=p(t),e=e!==null?O(e):null,e=e===null?null:e.stateNode,e};var Dg={bundleType:0,version:"19.2.6",rendererPackageName:"react-dom",currentDispatcherRef:X,reconcilerVersion:"19.2.6"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var yi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!yi.isDisabled&&yi.supportsFiber)try{rn=yi.inject(Dg),xt=yi}catch{}}return ls.createRoot=function(e,t){if(!m(e))throw Error(r(299));var l=!1,a="",n=jf,s=zf,c=Tf;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=sm(e,1,!1,null,null,l,a,null,n,s,c,gm),e[va]=t.current,Cu(e),new Gu(t)},ls.hydrateRoot=function(e,t,l){if(!m(e))throw Error(r(299));var a=!1,n="",s=jf,c=zf,o=Tf,h=null;return l!=null&&(l.unstable_strictMode===!0&&(a=!0),l.identifierPrefix!==void 0&&(n=l.identifierPrefix),l.onUncaughtError!==void 0&&(s=l.onUncaughtError),l.onCaughtError!==void 0&&(c=l.onCaughtError),l.onRecoverableError!==void 0&&(o=l.onRecoverableError),l.formState!==void 0&&(h=l.formState)),t=sm(e,1,!0,t,l??null,a,n,h,s,c,o,gm),t.context=im(null),l=t.current,a=zt(),a=qi(a),n=Xl(a),n.callback=null,Cl(l,n,a),l=a,t.current.lanes=l,fn(t,l),Bt(t),e[va]=t.current,Cu(e),new vi(t)},ls.version="19.2.6",ls}var Sm;function Bg(){if(Sm)return _u.exports;Sm=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(f){console.error(f)}}return u(),_u.exports=Rg(),_u.exports}var Wg=Bg();

const Gg = "images/hero.webp",
  Pg = "images/hall.webp",
  Jg = "images/cave1.webp",
  _g = "images/cave2.webp",
  $g = "images/cave3.webp",
  ex = "images/fireplace.webp",
  tx = "images/daisy.webp",
  lx = "images/ella.webp",
  ax = "images/flo.webp",
  nx = "images/luke.webp";

const mt = {
    hero: Gg,
    hall: Pg,
    cave1: Jg,
    cave2: _g,
    cave3: $g,
    fireplace: ex,
    daisy: tx,
    ella: lx,
    flo: ax,
    luke: nx
  },
  Bm = ae.createContext(null);

function Ye() {
  const u = ae.useContext(Bm);
  if (!u) throw new Error("useLesson must be used inside <LessonContext.Provider>");
  return u
}
const FM_KEY = "tutorcall-frozen-museum-night-v1",
  FM_CODE = "FMN-AS3-U8L6",
  FM_AUDIO = "audio.mp3";
let fmAudioEl = null;

function fmStopAudio() {
  try {
    document.querySelectorAll("audio").forEach(a => {
      a.pause()
    });
    if (fmAudioEl) fmAudioEl.pause();
    window.speechSynthesis && window.speechSynthesis.cancel()
  } catch {}
}

function fmLoad() {
  try {
    const d = window.localStorage.getItem(FM_KEY);
    return d ? JSON.parse(d) : {}
  } catch {
    return {}
  }
}

function fmSave(all) {
  try {
    window.localStorage.setItem(FM_KEY, JSON.stringify(all))
  } catch {}
}

function Wm(u, f) {
  const all = fmLoad();
  return Object.prototype.hasOwnProperty.call(all, u) ? all[u] : f
}

function sx(u, f) {
  const all = fmLoad();
  all[u] = f, fmSave(all)
}

function ix() {
  fmStopAudio();
  try {
    window.localStorage.removeItem(FM_KEY)
  } catch {}
}

function fmShuffle(u) {
  const f = u.slice();
  for (let d = f.length - 1; d > 0; d--) {
    const r = Math.floor(Math.random() * (d + 1));
    [f[d], f[r]] = [f[r], f[d]]
  }
  return f
}

function fmFmt(u) {
  if (!isFinite(u) || u < 0) return "0:00";
  const f = Math.floor(u),
    d = Math.floor(f / 60),
    r = String(f % 60).padStart(2, "0");
  return d + ":" + r
}

function FmPlayer({
  start: u = 0,
  end: f = 0,
  title: d
}) {
  const r = ae.useRef(null),
    [m, b] = ae.useState(!1),
    [A, H] = ae.useState(0),
    [x, p] = ae.useState(0);
  ae.useEffect(() => {
    const O = r.current;
    if (!O) return;
    fmAudioEl = O;
    const y = () => {
        b(!O.paused);
        H(O.currentTime || 0);
        p(O.duration || 0)
      },
      C = () => b(!1);
    O.addEventListener("timeupdate", y);
    O.addEventListener("play", y);
    O.addEventListener("pause", C);
    O.addEventListener("ended", C);
    O.addEventListener("loadedmetadata", y);
    return () => {
      O.removeEventListener("timeupdate", y);
      O.removeEventListener("play", y);
      O.removeEventListener("pause", C);
      O.removeEventListener("ended", C);
      O.removeEventListener("loadedmetadata", y)
    }
  }, []);
  ae.useEffect(() => {
    const O = r.current;
    if (!O) return;
    const y = Math.max(0, u || 0);
    if (Math.abs((O.currentTime || 0) - y) > 1.2) {
      try {
        O.currentTime = y
      } catch {}
    }
  }, [u]);
  ae.useEffect(() => {
    const O = r.current;
    if (!O || !f) return;
    const y = () => {
      if (O.currentTime >= f - .05) {
        O.pause();
        try {
          O.currentTime = f
        } catch {}
      }
    };
    O.addEventListener("timeupdate", y);
    return () => O.removeEventListener("timeupdate", y)
  }, [f]);
  const O = () => {
      const y = r.current;
      if (!y) return;
      if (y.paused) {
        if (f && (y.currentTime < u - .2 || y.currentTime >= f - .05)) {
          try {
            y.currentTime = u
          } catch {}
        }
        y.play().catch(() => {})
      } else y.pause()
    },
    y = C => {
      const N = r.current;
      if (!N) return;
      const L = Number(C.target.value);
      try {
        N.currentTime = L
      } catch {}
      H(L)
    },
    C = Math.max(x || f || 0, .01),
    N = u || 0,
    L = f && f > N ? f : C,
    q = Math.min(Math.max(A, 0), C);
  return i.jsxs("div", {
    className: "fm-player",
    children: [i.jsx("audio", {
      ref: r,
      src: FM_AUDIO,
      preload: "metadata",
      "data-fm-audio": 1
    }), i.jsxs("div", {
      className: "fm-player-row",
      children: [i.jsx("button", {
        type: "button",
        className: "fm-play",
        "aria-label": m ? "Pause audio" : "Play audio",
        onClick: O,
        children: m ? "❚❚" : "▶"
      }), i.jsxs("div", {
        className: "fm-player-meta",
        children: [i.jsx("p", {
          className: "fm-player-title",
          children: d || "Course-book audio"
        }), i.jsxs("div", {
          className: "fm-player-times",
          children: [i.jsx("span", {
            children: fmFmt(q)
          }), i.jsx("span", {
            children: fmFmt(C)
          })]
        }), i.jsx("input", {
          type: "range",
          className: "fm-seek",
          min: 0,
          max: C,
          step: .1,
          value: q,
          "aria-label": "Seek",
          onChange: y
        })]
      })]
    }), i.jsx("p", {
      className: "fm-player-note",
      children: "Academy Stars 3 · Unit 8 · Lesson 6 · Activity 2. Press play — the audio does not start by itself."
    })]
  })
}

function Tt(u, f) {
  const [d, r] = ae.useState(() => Wm(u, f));
  return ae.useEffect(() => {
    sx(u, d)
  }, [u, d]), [d, r]
}

function cx() {
  const u = ae.useRef(null);
  return ae.useEffect(() => {
    const f = u.current;
    if (!f || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const d = f.getContext("2d");
    if (!d) return;
    const r = Math.min(window.devicePixelRatio || 1, 1.5);
    let m = 0,
      b = 0,
      A = 0,
      H = [];
    const x = C => ({
        x: Math.random() * m,
        y: C ? Math.random() * b : -10,
        r: .8 + Math.random() * 2.4,
        v: .35 + Math.random() * .9,
        p: Math.random() * Math.PI * 2,
        a: .3 + Math.random() * .55
      }),
      p = () => {
        m = window.innerWidth, b = window.innerHeight, f.width = Math.floor(m * r), f.height = Math.floor(b * r), f.style.width = `${m}px`, f.style.height = `${b}px`, d.setTransform(r, 0, 0, r, 0, 0);
        const C = Math.round(Math.min(110, Math.max(40, m / 13)));
        H = Array.from({
          length: C
        }, () => x(!0))
      },
      O = () => {
        d.clearRect(0, 0, m, b);
        for (const C of H) C.p += .012, C.y += C.v * (.6 + C.r / 3), C.x += Math.sin(C.p) * .45 + .18, (C.y > b + 6 || C.x > m + 10) && Object.assign(C, x(!1), {
          x: Math.random() * m
        }), d.beginPath(), d.fillStyle = `rgba(235,246,255,${C.a})`, d.arc(C.x, C.y, C.r, 0, Math.PI * 2), d.fill();
        A = requestAnimationFrame(O)
      },
      y = () => {
        cancelAnimationFrame(A), document.hidden || (A = requestAnimationFrame(O))
      };
    return p(), A = requestAnimationFrame(O), window.addEventListener("resize", p), document.addEventListener("visibilitychange", y), () => {
      cancelAnimationFrame(A), window.removeEventListener("resize", p), document.removeEventListener("visibilitychange", y)
    }
  }, []), i.jsx("canvas", {
    ref: u,
    "aria-hidden": !0,
    className: "pointer-events-none fixed inset-0 z-[5]"
  })
}

function Gm(u) {
  var f, d, r = "";
  if (typeof u == "string" || typeof u == "number") r += u;
  else if (typeof u == "object")
    if (Array.isArray(u)) {
      var m = u.length;
      for (f = 0; f < m; f++) u[f] && (d = Gm(u[f])) && (r && (r += " "), r += d)
    } else
      for (d in u) u[d] && (r && (r += " "), r += d);
  return r
}

function ux() {
  for (var u, f, d = 0, r = "", m = arguments.length; d < m; d++)(u = arguments[d]) && (f = Gm(u)) && (r && (r += " "), r += f);
  return r
}
const rx = (u, f) => {
    const d = new Array(u.length + f.length);
    for (let r = 0; r < u.length; r++) d[r] = u[r];
    for (let r = 0; r < f.length; r++) d[u.length + r] = f[r];
    return d
  },
  ox = (u, f) => ({
    classGroupId: u,
    validator: f
  }),
  Pm = (u = new Map, f = null, d) => ({
    nextPart: u,
    validators: f,
    classGroupId: d
  }),
  Ti = "-",
  Hm = [],
  fx = "arbitrary..",
  dx = u => {
    const f = hx(u),
      {
        conflictingClassGroups: d,
        conflictingClassGroupModifiers: r
      } = u;
    return {
      getClassGroupId: A => {
        if (A.startsWith("[") && A.endsWith("]")) return mx(A);
        const H = A.split(Ti),
          x = H[0] === "" && H.length > 1 ? 1 : 0;
        return Jm(H, x, f)
      },
      getConflictingClassGroupIds: (A, H) => {
        if (H) {
          const x = r[A],
            p = d[A];
          return x ? p ? rx(p, x) : x : p || Hm
        }
        return d[A] || Hm
      }
    }
  },
  Jm = (u, f, d) => {
    if (u.length - f === 0) return d.classGroupId;
    const m = u[f],
      b = d.nextPart.get(m);
    if (b) {
      const p = Jm(u, f + 1, b);
      if (p) return p
    }
    const A = d.validators;
    if (A === null) return;
    const H = f === 0 ? u.join(Ti) : u.slice(f).join(Ti),
      x = A.length;
    for (let p = 0; p < x; p++) {
      const O = A[p];
      if (O.validator(H)) return O.classGroupId
    }
  },
  mx = u => u.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
    const f = u.slice(1, -1),
      d = f.indexOf(":"),
      r = f.slice(0, d);
    return r ? fx + r : void 0
  })(),
  hx = u => {
    const {
      theme: f,
      classGroups: d
    } = u;
    return px(d, f)
  },
  px = (u, f) => {
    const d = Pm();
    for (const r in u) {
      const m = u[r];
      mr(m, d, r, f)
    }
    return d
  },
  mr = (u, f, d, r) => {
    const m = u.length;
    for (let b = 0; b < m; b++) {
      const A = u[b];
      gx(A, f, d, r)
    }
  },
  gx = (u, f, d, r) => {
    if (typeof u == "string") {
      xx(u, f, d);
      return
    }
    if (typeof u == "function") {
      bx(u, f, d, r);
      return
    }
    vx(u, f, d, r)
  },
  xx = (u, f, d) => {
    const r = u === "" ? f : _m(f, u);
    r.classGroupId = d
  },
  bx = (u, f, d, r) => {
    if (yx(u)) {
      mr(u(r), f, d, r);
      return
    }
    f.validators === null && (f.validators = []), f.validators.push(ox(d, u))
  },
  vx = (u, f, d, r) => {
    const m = Object.entries(u),
      b = m.length;
    for (let A = 0; A < b; A++) {
      const [H, x] = m[A];
      mr(x, _m(f, H), d, r)
    }
  },
  _m = (u, f) => {
    let d = u;
    const r = f.split(Ti),
      m = r.length;
    for (let b = 0; b < m; b++) {
      const A = r[b];
      let H = d.nextPart.get(A);
      H || (H = Pm(), d.nextPart.set(A, H)), d = H
    }
    return d
  },
  yx = u => "isThemeGetter" in u && u.isThemeGetter === !0,
  wx = u => {
    if (u < 1) return {
      get: () => {},
      set: () => {}
    };
    let f = 0,
      d = Object.create(null),
      r = Object.create(null);
    const m = (b, A) => {
      d[b] = A, f++, f > u && (f = 0, r = d, d = Object.create(null))
    };
    return {
      get(b) {
        let A = d[b];
        if (A !== void 0) return A;
        if ((A = r[b]) !== void 0) return m(b, A), A
      },
      set(b, A) {
        b in d ? d[b] = A : m(b, A)
      }
    }
  },
  ir = "!",
  Xm = ":",
  Ax = [],
  Cm = (u, f, d, r, m) => ({
    modifiers: u,
    hasImportantModifier: f,
    baseClassName: d,
    maybePostfixModifierPosition: r,
    isExternal: m
  }),
  Nx = u => {
    const {
      prefix: f,
      experimentalParseClassName: d
    } = u;
    let r = m => {
      const b = [];
      let A = 0,
        H = 0,
        x = 0,
        p;
      const O = m.length;
      for (let q = 0; q < O; q++) {
        const ee = m[q];
        if (A === 0 && H === 0) {
          if (ee === Xm) {
            b.push(m.slice(x, q)), x = q + 1;
            continue
          }
          if (ee === "/") {
            p = q;
            continue
          }
        }
        ee === "[" ? A++ : ee === "]" ? A-- : ee === "(" ? H++ : ee === ")" && H--
      }
      const y = b.length === 0 ? m : m.slice(x);
      let C = y,
        N = !1;
      y.endsWith(ir) ? (C = y.slice(0, -1), N = !0) : y.startsWith(ir) && (C = y.slice(1), N = !0);
      const L = p && p > x ? p - x : void 0;
      return Cm(b, N, C, L)
    };
    if (f) {
      const m = f + Xm,
        b = r;
      r = A => A.startsWith(m) ? b(A.slice(m.length)) : Cm(Ax, !1, A, void 0, !0)
    }
    if (d) {
      const m = r;
      r = b => d({
        className: b,
        parseClassName: m
      })
    }
    return r
  },
  jx = u => {
    const f = new Map;
    return u.orderSensitiveModifiers.forEach((d, r) => {
      f.set(d, 1e6 + r)
    }), d => {
      const r = [];
      let m = [];
      for (let b = 0; b < d.length; b++) {
        const A = d[b],
          H = A[0] === "[",
          x = f.has(A);
        H || x ? (m.length > 0 && (m.sort(), r.push(...m), m = []), r.push(A)) : m.push(A)
      }
      return m.length > 0 && (m.sort(), r.push(...m)), r
    }
  },
  zx = u => ({
    cache: wx(u.cacheSize),
    parseClassName: Nx(u),
    sortModifiers: jx(u),
    ...dx(u)
  }),
  Tx = /\s+/,
  Sx = (u, f) => {
    const {
      parseClassName: d,
      getClassGroupId: r,
      getConflictingClassGroupIds: m,
      sortModifiers: b
    } = f, A = [], H = u.trim().split(Tx);
    let x = "";
    for (let p = H.length - 1; p >= 0; p -= 1) {
      const O = H[p],
        {
          isExternal: y,
          modifiers: C,
          hasImportantModifier: N,
          baseClassName: L,
          maybePostfixModifierPosition: q
        } = d(O);
      if (y) {
        x = O + (x.length > 0 ? " " + x : x);
        continue
      }
      let ee = !!q,
        D = r(ee ? L.substring(0, q) : L);
      if (!D) {
        if (!ee) {
          x = O + (x.length > 0 ? " " + x : x);
          continue
        }
        if (D = r(L), !D) {
          x = O + (x.length > 0 ? " " + x : x);
          continue
        }
        ee = !1
      }
      const K = C.length === 0 ? "" : C.length === 1 ? C[0] : b(C).join(":"),
        P = N ? K + ir : K,
        M = P + D;
      if (A.indexOf(M) > -1) continue;
      A.push(M);
      const Y = m(D, ee);
      for (let ce = 0; ce < Y.length; ++ce) {
        const te = Y[ce];
        A.push(P + te)
      }
      x = O + (x.length > 0 ? " " + x : x)
    }
    return x
  },
  Hx = (...u) => {
    let f = 0,
      d, r, m = "";
    for (; f < u.length;)(d = u[f++]) && (r = $m(d)) && (m && (m += " "), m += r);
    return m
  },
  $m = u => {
    if (typeof u == "string") return u;
    let f, d = "";
    for (let r = 0; r < u.length; r++) u[r] && (f = $m(u[r])) && (d && (d += " "), d += f);
    return d
  },
  Xx = (u, ...f) => {
    let d, r, m, b;
    const A = x => {
        const p = f.reduce((O, y) => y(O), u());
        return d = zx(p), r = d.cache.get, m = d.cache.set, b = H, H(x)
      },
      H = x => {
        const p = r(x);
        if (p) return p;
        const O = Sx(x, d);
        return m(x, O), O
      };
    return b = A, (...x) => b(Hx(...x))
  },
  Cx = [],
  Re = u => {
    const f = d => d[u] || Cx;
    return f.isThemeGetter = !0, f
  },
  eh = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
  th = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
  Ux = /^\d+\/\d+$/,
  Mx = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  Vx = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  kx = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
  Ex = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  Ox = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  an = u => Ux.test(u),
  oe = u => !!u && !Number.isNaN(Number(u)),
  Rl = u => !!u && Number.isInteger(Number(u)),
  lr = u => u.endsWith("%") && oe(u.slice(0, -1)),
  gl = u => Mx.test(u),
  Dx = () => !0,
  Qx = u => Vx.test(u) && !kx.test(u),
  lh = () => !1,
  qx = u => Ex.test(u),
  Lx = u => Ox.test(u),
  Fx = u => !B(u) && !W(u),
  Kx = u => sn(u, sh, lh),
  B = u => eh.test(u),
  ga = u => sn(u, ih, Qx),
  ar = u => sn(u, Bx, oe),
  Um = u => sn(u, ah, lh),
  Yx = u => sn(u, nh, Lx),
  wi = u => sn(u, ch, qx),
  W = u => th.test(u),
  as = u => cn(u, ih),
  Zx = u => cn(u, Wx),
  Mm = u => cn(u, ah),
  Ix = u => cn(u, sh),
  Rx = u => cn(u, nh),
  Ai = u => cn(u, ch, !0),
  sn = (u, f, d) => {
    const r = eh.exec(u);
    return r ? r[1] ? f(r[1]) : d(r[2]) : !1
  },
  cn = (u, f, d = !1) => {
    const r = th.exec(u);
    return r ? r[1] ? f(r[1]) : d : !1
  },
  ah = u => u === "position" || u === "percentage",
  nh = u => u === "image" || u === "url",
  sh = u => u === "length" || u === "size" || u === "bg-size",
  ih = u => u === "length",
  Bx = u => u === "number",
  Wx = u => u === "family-name",
  ch = u => u === "shadow",
  Gx = () => {
    const u = Re("color"),
      f = Re("font"),
      d = Re("text"),
      r = Re("font-weight"),
      m = Re("tracking"),
      b = Re("leading"),
      A = Re("breakpoint"),
      H = Re("container"),
      x = Re("spacing"),
      p = Re("radius"),
      O = Re("shadow"),
      y = Re("inset-shadow"),
      C = Re("text-shadow"),
      N = Re("drop-shadow"),
      L = Re("blur"),
      q = Re("perspective"),
      ee = Re("aspect"),
      D = Re("ease"),
      K = Re("animate"),
      P = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"],
      M = () => ["center", "top", "bottom", "left", "right", "top-left", "left-top", "top-right", "right-top", "bottom-right", "right-bottom", "bottom-left", "left-bottom"],
      Y = () => [...M(), W, B],
      ce = () => ["auto", "hidden", "clip", "visible", "scroll"],
      te = () => ["auto", "contain", "none"],
      J = () => [W, B, x],
      Qe = () => [an, "full", "auto", ...J()],
      Jt = () => [Rl, "none", "subgrid", W, B],
      ht = () => ["auto", {
        span: ["full", Rl, W, B]
      }, Rl, W, B],
      Ze = () => [Rl, "auto", W, B],
      Kt = () => ["auto", "min", "max", "fr", W, B],
      pt = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"],
      Be = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"],
      X = () => ["auto", ...J()],
      Z = () => [an, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...J()],
      Q = () => [u, W, B],
      ye = () => [...M(), Mm, Um, {
        position: [W, B]
      }],
      Ae = () => ["no-repeat", {
        repeat: ["", "x", "y", "space", "round"]
      }],
      v = () => ["auto", "cover", "contain", Ix, Kx, {
        size: [W, B]
      }],
      k = () => [lr, as, ga],
      F = () => ["", "none", "full", p, W, B],
      I = () => ["", oe, as, ga],
      ne = () => ["solid", "dashed", "dotted", "double"],
      re = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"],
      le = () => [oe, lr, Mm, Um],
      We = () => ["", "none", L, W, B],
      Xe = () => ["none", oe, W, B],
      Yt = () => ["none", oe, W, B],
      vl = () => [oe, W, B],
      yl = () => [an, "full", ...J()];
    return {
      cacheSize: 500,
      theme: {
        animate: ["spin", "ping", "pulse", "bounce"],
        aspect: ["video"],
        blur: [gl],
        breakpoint: [gl],
        color: [Dx],
        container: [gl],
        "drop-shadow": [gl],
        ease: ["in", "out", "in-out"],
        font: [Fx],
        "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
        "inset-shadow": [gl],
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
        perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
        radius: [gl],
        shadow: [gl],
        spacing: ["px", oe],
        text: [gl],
        "text-shadow": [gl],
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
      },
      classGroups: {
        aspect: [{
          aspect: ["auto", "square", an, B, W, ee]
        }],
        container: ["container"],
        columns: [{
          columns: [oe, B, W, H]
        }],
        "break-after": [{
          "break-after": P()
        }],
        "break-before": [{
          "break-before": P()
        }],
        "break-inside": [{
          "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
        }],
        "box-decoration": [{
          "box-decoration": ["slice", "clone"]
        }],
        box: [{
          box: ["border", "content"]
        }],
        display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
        sr: ["sr-only", "not-sr-only"],
        float: [{
          float: ["right", "left", "none", "start", "end"]
        }],
        clear: [{
          clear: ["left", "right", "both", "none", "start", "end"]
        }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [{
          object: ["contain", "cover", "fill", "none", "scale-down"]
        }],
        "object-position": [{
          object: Y()
        }],
        overflow: [{
          overflow: ce()
        }],
        "overflow-x": [{
          "overflow-x": ce()
        }],
        "overflow-y": [{
          "overflow-y": ce()
        }],
        overscroll: [{
          overscroll: te()
        }],
        "overscroll-x": [{
          "overscroll-x": te()
        }],
        "overscroll-y": [{
          "overscroll-y": te()
        }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{
          inset: Qe()
        }],
        "inset-x": [{
          "inset-x": Qe()
        }],
        "inset-y": [{
          "inset-y": Qe()
        }],
        start: [{
          start: Qe()
        }],
        end: [{
          end: Qe()
        }],
        top: [{
          top: Qe()
        }],
        right: [{
          right: Qe()
        }],
        bottom: [{
          bottom: Qe()
        }],
        left: [{
          left: Qe()
        }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{
          z: [Rl, "auto", W, B]
        }],
        basis: [{
          basis: [an, "full", "auto", H, ...J()]
        }],
        "flex-direction": [{
          flex: ["row", "row-reverse", "col", "col-reverse"]
        }],
        "flex-wrap": [{
          flex: ["nowrap", "wrap", "wrap-reverse"]
        }],
        flex: [{
          flex: [oe, an, "auto", "initial", "none", B]
        }],
        grow: [{
          grow: ["", oe, W, B]
        }],
        shrink: [{
          shrink: ["", oe, W, B]
        }],
        order: [{
          order: [Rl, "first", "last", "none", W, B]
        }],
        "grid-cols": [{
          "grid-cols": Jt()
        }],
        "col-start-end": [{
          col: ht()
        }],
        "col-start": [{
          "col-start": Ze()
        }],
        "col-end": [{
          "col-end": Ze()
        }],
        "grid-rows": [{
          "grid-rows": Jt()
        }],
        "row-start-end": [{
          row: ht()
        }],
        "row-start": [{
          "row-start": Ze()
        }],
        "row-end": [{
          "row-end": Ze()
        }],
        "grid-flow": [{
          "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
        }],
        "auto-cols": [{
          "auto-cols": Kt()
        }],
        "auto-rows": [{
          "auto-rows": Kt()
        }],
        gap: [{
          gap: J()
        }],
        "gap-x": [{
          "gap-x": J()
        }],
        "gap-y": [{
          "gap-y": J()
        }],
        "justify-content": [{
          justify: [...pt(), "normal"]
        }],
        "justify-items": [{
          "justify-items": [...Be(), "normal"]
        }],
        "justify-self": [{
          "justify-self": ["auto", ...Be()]
        }],
        "align-content": [{
          content: ["normal", ...pt()]
        }],
        "align-items": [{
          items: [...Be(), {
            baseline: ["", "last"]
          }]
        }],
        "align-self": [{
          self: ["auto", ...Be(), {
            baseline: ["", "last"]
          }]
        }],
        "place-content": [{
          "place-content": pt()
        }],
        "place-items": [{
          "place-items": [...Be(), "baseline"]
        }],
        "place-self": [{
          "place-self": ["auto", ...Be()]
        }],
        p: [{
          p: J()
        }],
        px: [{
          px: J()
        }],
        py: [{
          py: J()
        }],
        ps: [{
          ps: J()
        }],
        pe: [{
          pe: J()
        }],
        pt: [{
          pt: J()
        }],
        pr: [{
          pr: J()
        }],
        pb: [{
          pb: J()
        }],
        pl: [{
          pl: J()
        }],
        m: [{
          m: X()
        }],
        mx: [{
          mx: X()
        }],
        my: [{
          my: X()
        }],
        ms: [{
          ms: X()
        }],
        me: [{
          me: X()
        }],
        mt: [{
          mt: X()
        }],
        mr: [{
          mr: X()
        }],
        mb: [{
          mb: X()
        }],
        ml: [{
          ml: X()
        }],
        "space-x": [{
          "space-x": J()
        }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{
          "space-y": J()
        }],
        "space-y-reverse": ["space-y-reverse"],
        size: [{
          size: Z()
        }],
        w: [{
          w: [H, "screen", ...Z()]
        }],
        "min-w": [{
          "min-w": [H, "screen", "none", ...Z()]
        }],
        "max-w": [{
          "max-w": [H, "screen", "none", "prose", {
            screen: [A]
          }, ...Z()]
        }],
        h: [{
          h: ["screen", "lh", ...Z()]
        }],
        "min-h": [{
          "min-h": ["screen", "lh", "none", ...Z()]
        }],
        "max-h": [{
          "max-h": ["screen", "lh", ...Z()]
        }],
        "font-size": [{
          text: ["base", d, as, ga]
        }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [{
          font: [r, W, ar]
        }],
        "font-stretch": [{
          "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", lr, B]
        }],
        "font-family": [{
          font: [Zx, B, f]
        }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [{
          tracking: [m, W, B]
        }],
        "line-clamp": [{
          "line-clamp": [oe, "none", W, ar]
        }],
        leading: [{
          leading: [b, ...J()]
        }],
        "list-image": [{
          "list-image": ["none", W, B]
        }],
        "list-style-position": [{
          list: ["inside", "outside"]
        }],
        "list-style-type": [{
          list: ["disc", "decimal", "none", W, B]
        }],
        "text-alignment": [{
          text: ["left", "center", "right", "justify", "start", "end"]
        }],
        "placeholder-color": [{
          placeholder: Q()
        }],
        "text-color": [{
          text: Q()
        }],
        "text-decoration": ["underline", "overline", "line-through", "no-underline"],
        "text-decoration-style": [{
          decoration: [...ne(), "wavy"]
        }],
        "text-decoration-thickness": [{
          decoration: [oe, "from-font", "auto", W, ga]
        }],
        "text-decoration-color": [{
          decoration: Q()
        }],
        "underline-offset": [{
          "underline-offset": [oe, "auto", W, B]
        }],
        "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{
          text: ["wrap", "nowrap", "balance", "pretty"]
        }],
        indent: [{
          indent: J()
        }],
        "vertical-align": [{
          align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", W, B]
        }],
        whitespace: [{
          whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
        }],
        break: [{
          break: ["normal", "words", "all", "keep"]
        }],
        wrap: [{
          wrap: ["break-word", "anywhere", "normal"]
        }],
        hyphens: [{
          hyphens: ["none", "manual", "auto"]
        }],
        content: [{
          content: ["none", W, B]
        }],
        "bg-attachment": [{
          bg: ["fixed", "local", "scroll"]
        }],
        "bg-clip": [{
          "bg-clip": ["border", "padding", "content", "text"]
        }],
        "bg-origin": [{
          "bg-origin": ["border", "padding", "content"]
        }],
        "bg-position": [{
          bg: ye()
        }],
        "bg-repeat": [{
          bg: Ae()
        }],
        "bg-size": [{
          bg: v()
        }],
        "bg-image": [{
          bg: ["none", {
            linear: [{
              to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
            }, Rl, W, B],
            radial: ["", W, B],
            conic: [Rl, W, B]
          }, Rx, Yx]
        }],
        "bg-color": [{
          bg: Q()
        }],
        "gradient-from-pos": [{
          from: k()
        }],
        "gradient-via-pos": [{
          via: k()
        }],
        "gradient-to-pos": [{
          to: k()
        }],
        "gradient-from": [{
          from: Q()
        }],
        "gradient-via": [{
          via: Q()
        }],
        "gradient-to": [{
          to: Q()
        }],
        rounded: [{
          rounded: F()
        }],
        "rounded-s": [{
          "rounded-s": F()
        }],
        "rounded-e": [{
          "rounded-e": F()
        }],
        "rounded-t": [{
          "rounded-t": F()
        }],
        "rounded-r": [{
          "rounded-r": F()
        }],
        "rounded-b": [{
          "rounded-b": F()
        }],
        "rounded-l": [{
          "rounded-l": F()
        }],
        "rounded-ss": [{
          "rounded-ss": F()
        }],
        "rounded-se": [{
          "rounded-se": F()
        }],
        "rounded-ee": [{
          "rounded-ee": F()
        }],
        "rounded-es": [{
          "rounded-es": F()
        }],
        "rounded-tl": [{
          "rounded-tl": F()
        }],
        "rounded-tr": [{
          "rounded-tr": F()
        }],
        "rounded-br": [{
          "rounded-br": F()
        }],
        "rounded-bl": [{
          "rounded-bl": F()
        }],
        "border-w": [{
          border: I()
        }],
        "border-w-x": [{
          "border-x": I()
        }],
        "border-w-y": [{
          "border-y": I()
        }],
        "border-w-s": [{
          "border-s": I()
        }],
        "border-w-e": [{
          "border-e": I()
        }],
        "border-w-t": [{
          "border-t": I()
        }],
        "border-w-r": [{
          "border-r": I()
        }],
        "border-w-b": [{
          "border-b": I()
        }],
        "border-w-l": [{
          "border-l": I()
        }],
        "divide-x": [{
          "divide-x": I()
        }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{
          "divide-y": I()
        }],
        "divide-y-reverse": ["divide-y-reverse"],
        "border-style": [{
          border: [...ne(), "hidden", "none"]
        }],
        "divide-style": [{
          divide: [...ne(), "hidden", "none"]
        }],
        "border-color": [{
          border: Q()
        }],
        "border-color-x": [{
          "border-x": Q()
        }],
        "border-color-y": [{
          "border-y": Q()
        }],
        "border-color-s": [{
          "border-s": Q()
        }],
        "border-color-e": [{
          "border-e": Q()
        }],
        "border-color-t": [{
          "border-t": Q()
        }],
        "border-color-r": [{
          "border-r": Q()
        }],
        "border-color-b": [{
          "border-b": Q()
        }],
        "border-color-l": [{
          "border-l": Q()
        }],
        "divide-color": [{
          divide: Q()
        }],
        "outline-style": [{
          outline: [...ne(), "none", "hidden"]
        }],
        "outline-offset": [{
          "outline-offset": [oe, W, B]
        }],
        "outline-w": [{
          outline: ["", oe, as, ga]
        }],
        "outline-color": [{
          outline: Q()
        }],
        shadow: [{
          shadow: ["", "none", O, Ai, wi]
        }],
        "shadow-color": [{
          shadow: Q()
        }],
        "inset-shadow": [{
          "inset-shadow": ["none", y, Ai, wi]
        }],
        "inset-shadow-color": [{
          "inset-shadow": Q()
        }],
        "ring-w": [{
          ring: I()
        }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{
          ring: Q()
        }],
        "ring-offset-w": [{
          "ring-offset": [oe, ga]
        }],
        "ring-offset-color": [{
          "ring-offset": Q()
        }],
        "inset-ring-w": [{
          "inset-ring": I()
        }],
        "inset-ring-color": [{
          "inset-ring": Q()
        }],
        "text-shadow": [{
          "text-shadow": ["none", C, Ai, wi]
        }],
        "text-shadow-color": [{
          "text-shadow": Q()
        }],
        opacity: [{
          opacity: [oe, W, B]
        }],
        "mix-blend": [{
          "mix-blend": [...re(), "plus-darker", "plus-lighter"]
        }],
        "bg-blend": [{
          "bg-blend": re()
        }],
        "mask-clip": [{
          "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
        }, "mask-no-clip"],
        "mask-composite": [{
          mask: ["add", "subtract", "intersect", "exclude"]
        }],
        "mask-image-linear-pos": [{
          "mask-linear": [oe]
        }],
        "mask-image-linear-from-pos": [{
          "mask-linear-from": le()
        }],
        "mask-image-linear-to-pos": [{
          "mask-linear-to": le()
        }],
        "mask-image-linear-from-color": [{
          "mask-linear-from": Q()
        }],
        "mask-image-linear-to-color": [{
          "mask-linear-to": Q()
        }],
        "mask-image-t-from-pos": [{
          "mask-t-from": le()
        }],
        "mask-image-t-to-pos": [{
          "mask-t-to": le()
        }],
        "mask-image-t-from-color": [{
          "mask-t-from": Q()
        }],
        "mask-image-t-to-color": [{
          "mask-t-to": Q()
        }],
        "mask-image-r-from-pos": [{
          "mask-r-from": le()
        }],
        "mask-image-r-to-pos": [{
          "mask-r-to": le()
        }],
        "mask-image-r-from-color": [{
          "mask-r-from": Q()
        }],
        "mask-image-r-to-color": [{
          "mask-r-to": Q()
        }],
        "mask-image-b-from-pos": [{
          "mask-b-from": le()
        }],
        "mask-image-b-to-pos": [{
          "mask-b-to": le()
        }],
        "mask-image-b-from-color": [{
          "mask-b-from": Q()
        }],
        "mask-image-b-to-color": [{
          "mask-b-to": Q()
        }],
        "mask-image-l-from-pos": [{
          "mask-l-from": le()
        }],
        "mask-image-l-to-pos": [{
          "mask-l-to": le()
        }],
        "mask-image-l-from-color": [{
          "mask-l-from": Q()
        }],
        "mask-image-l-to-color": [{
          "mask-l-to": Q()
        }],
        "mask-image-x-from-pos": [{
          "mask-x-from": le()
        }],
        "mask-image-x-to-pos": [{
          "mask-x-to": le()
        }],
        "mask-image-x-from-color": [{
          "mask-x-from": Q()
        }],
        "mask-image-x-to-color": [{
          "mask-x-to": Q()
        }],
        "mask-image-y-from-pos": [{
          "mask-y-from": le()
        }],
        "mask-image-y-to-pos": [{
          "mask-y-to": le()
        }],
        "mask-image-y-from-color": [{
          "mask-y-from": Q()
        }],
        "mask-image-y-to-color": [{
          "mask-y-to": Q()
        }],
        "mask-image-radial": [{
          "mask-radial": [W, B]
        }],
        "mask-image-radial-from-pos": [{
          "mask-radial-from": le()
        }],
        "mask-image-radial-to-pos": [{
          "mask-radial-to": le()
        }],
        "mask-image-radial-from-color": [{
          "mask-radial-from": Q()
        }],
        "mask-image-radial-to-color": [{
          "mask-radial-to": Q()
        }],
        "mask-image-radial-shape": [{
          "mask-radial": ["circle", "ellipse"]
        }],
        "mask-image-radial-size": [{
          "mask-radial": [{
            closest: ["side", "corner"],
            farthest: ["side", "corner"]
          }]
        }],
        "mask-image-radial-pos": [{
          "mask-radial-at": M()
        }],
        "mask-image-conic-pos": [{
          "mask-conic": [oe]
        }],
        "mask-image-conic-from-pos": [{
          "mask-conic-from": le()
        }],
        "mask-image-conic-to-pos": [{
          "mask-conic-to": le()
        }],
        "mask-image-conic-from-color": [{
          "mask-conic-from": Q()
        }],
        "mask-image-conic-to-color": [{
          "mask-conic-to": Q()
        }],
        "mask-mode": [{
          mask: ["alpha", "luminance", "match"]
        }],
        "mask-origin": [{
          "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
        }],
        "mask-position": [{
          mask: ye()
        }],
        "mask-repeat": [{
          mask: Ae()
        }],
        "mask-size": [{
          mask: v()
        }],
        "mask-type": [{
          "mask-type": ["alpha", "luminance"]
        }],
        "mask-image": [{
          mask: ["none", W, B]
        }],
        filter: [{
          filter: ["", "none", W, B]
        }],
        blur: [{
          blur: We()
        }],
        brightness: [{
          brightness: [oe, W, B]
        }],
        contrast: [{
          contrast: [oe, W, B]
        }],
        "drop-shadow": [{
          "drop-shadow": ["", "none", N, Ai, wi]
        }],
        "drop-shadow-color": [{
          "drop-shadow": Q()
        }],
        grayscale: [{
          grayscale: ["", oe, W, B]
        }],
        "hue-rotate": [{
          "hue-rotate": [oe, W, B]
        }],
        invert: [{
          invert: ["", oe, W, B]
        }],
        saturate: [{
          saturate: [oe, W, B]
        }],
        sepia: [{
          sepia: ["", oe, W, B]
        }],
        "backdrop-filter": [{
          "backdrop-filter": ["", "none", W, B]
        }],
        "backdrop-blur": [{
          "backdrop-blur": We()
        }],
        "backdrop-brightness": [{
          "backdrop-brightness": [oe, W, B]
        }],
        "backdrop-contrast": [{
          "backdrop-contrast": [oe, W, B]
        }],
        "backdrop-grayscale": [{
          "backdrop-grayscale": ["", oe, W, B]
        }],
        "backdrop-hue-rotate": [{
          "backdrop-hue-rotate": [oe, W, B]
        }],
        "backdrop-invert": [{
          "backdrop-invert": ["", oe, W, B]
        }],
        "backdrop-opacity": [{
          "backdrop-opacity": [oe, W, B]
        }],
        "backdrop-saturate": [{
          "backdrop-saturate": [oe, W, B]
        }],
        "backdrop-sepia": [{
          "backdrop-sepia": ["", oe, W, B]
        }],
        "border-collapse": [{
          border: ["collapse", "separate"]
        }],
        "border-spacing": [{
          "border-spacing": J()
        }],
        "border-spacing-x": [{
          "border-spacing-x": J()
        }],
        "border-spacing-y": [{
          "border-spacing-y": J()
        }],
        "table-layout": [{
          table: ["auto", "fixed"]
        }],
        caption: [{
          caption: ["top", "bottom"]
        }],
        transition: [{
          transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", W, B]
        }],
        "transition-behavior": [{
          transition: ["normal", "discrete"]
        }],
        duration: [{
          duration: [oe, "initial", W, B]
        }],
        ease: [{
          ease: ["linear", "initial", D, W, B]
        }],
        delay: [{
          delay: [oe, W, B]
        }],
        animate: [{
          animate: ["none", K, W, B]
        }],
        backface: [{
          backface: ["hidden", "visible"]
        }],
        perspective: [{
          perspective: [q, W, B]
        }],
        "perspective-origin": [{
          "perspective-origin": Y()
        }],
        rotate: [{
          rotate: Xe()
        }],
        "rotate-x": [{
          "rotate-x": Xe()
        }],
        "rotate-y": [{
          "rotate-y": Xe()
        }],
        "rotate-z": [{
          "rotate-z": Xe()
        }],
        scale: [{
          scale: Yt()
        }],
        "scale-x": [{
          "scale-x": Yt()
        }],
        "scale-y": [{
          "scale-y": Yt()
        }],
        "scale-z": [{
          "scale-z": Yt()
        }],
        "scale-3d": ["scale-3d"],
        skew: [{
          skew: vl()
        }],
        "skew-x": [{
          "skew-x": vl()
        }],
        "skew-y": [{
          "skew-y": vl()
        }],
        transform: [{
          transform: [W, B, "", "none", "gpu", "cpu"]
        }],
        "transform-origin": [{
          origin: Y()
        }],
        "transform-style": [{
          transform: ["3d", "flat"]
        }],
        translate: [{
          translate: yl()
        }],
        "translate-x": [{
          "translate-x": yl()
        }],
        "translate-y": [{
          "translate-y": yl()
        }],
        "translate-z": [{
          "translate-z": yl()
        }],
        "translate-none": ["translate-none"],
        accent: [{
          accent: Q()
        }],
        appearance: [{
          appearance: ["none", "auto"]
        }],
        "caret-color": [{
          caret: Q()
        }],
        "color-scheme": [{
          scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
        }],
        cursor: [{
          cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", W, B]
        }],
        "field-sizing": [{
          "field-sizing": ["fixed", "content"]
        }],
        "pointer-events": [{
          "pointer-events": ["auto", "none"]
        }],
        resize: [{
          resize: ["none", "", "y", "x"]
        }],
        "scroll-behavior": [{
          scroll: ["auto", "smooth"]
        }],
        "scroll-m": [{
          "scroll-m": J()
        }],
        "scroll-mx": [{
          "scroll-mx": J()
        }],
        "scroll-my": [{
          "scroll-my": J()
        }],
        "scroll-ms": [{
          "scroll-ms": J()
        }],
        "scroll-me": [{
          "scroll-me": J()
        }],
        "scroll-mt": [{
          "scroll-mt": J()
        }],
        "scroll-mr": [{
          "scroll-mr": J()
        }],
        "scroll-mb": [{
          "scroll-mb": J()
        }],
        "scroll-ml": [{
          "scroll-ml": J()
        }],
        "scroll-p": [{
          "scroll-p": J()
        }],
        "scroll-px": [{
          "scroll-px": J()
        }],
        "scroll-py": [{
          "scroll-py": J()
        }],
        "scroll-ps": [{
          "scroll-ps": J()
        }],
        "scroll-pe": [{
          "scroll-pe": J()
        }],
        "scroll-pt": [{
          "scroll-pt": J()
        }],
        "scroll-pr": [{
          "scroll-pr": J()
        }],
        "scroll-pb": [{
          "scroll-pb": J()
        }],
        "scroll-pl": [{
          "scroll-pl": J()
        }],
        "snap-align": [{
          snap: ["start", "end", "center", "align-none"]
        }],
        "snap-stop": [{
          snap: ["normal", "always"]
        }],
        "snap-type": [{
          snap: ["none", "x", "y", "both"]
        }],
        "snap-strictness": [{
          snap: ["mandatory", "proximity"]
        }],
        touch: [{
          touch: ["auto", "none", "manipulation"]
        }],
        "touch-x": [{
          "touch-pan": ["x", "left", "right"]
        }],
        "touch-y": [{
          "touch-pan": ["y", "up", "down"]
        }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{
          select: ["none", "text", "all", "auto"]
        }],
        "will-change": [{
          "will-change": ["auto", "scroll", "contents", "transform", W, B]
        }],
        fill: [{
          fill: ["none", ...Q()]
        }],
        "stroke-w": [{
          stroke: [oe, as, ga, ar]
        }],
        stroke: [{
          stroke: ["none", ...Q()]
        }],
        "forced-color-adjust": [{
          "forced-color-adjust": ["auto", "none"]
        }]
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        translate: ["translate-x", "translate-y", "translate-none"],
        "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
        "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"]
      },
      conflictingClassGroupModifiers: {
        "font-size": ["leading"]
      },
      orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
    }
  },
  Px = Xx(Gx);

function xe(...u) {
  return Px(ux(u))
}
const lt = [{
    id: "m1",
    no: 1,
    icon: "🧦",
    title: "The Three Stockings",
    kind: "Vocabulary · Reading",
    minutes: 6,
    blurb: "Read each child’s note — they match the course-book audio — and hang 12 cards in the right stocking: Ella, Flo or Luke.",
    max: 24
  }, {
    id: "m2",
    no: 2,
    icon: "🎧",
    title: "Secret Mission: Thaw the Files",
    kind: "Secret Mission · Listening",
    minutes: 11,
    blurb: "Listen to the course-book audio. Aunt Daisy talks to Ella, Flo and Luke about their favourite caves. Answer Was there…? / Were there…?",
    max: 16
  }, {
    id: "m3",
    no: 3,
    icon: "🔍",
    title: "The Picture File",
    kind: "Picture · there was / there were",
    minutes: 8,
    blurb: "Open a cave photo, find 8 things and turn “There is…” into the past.",
    max: 16
  }, {
    id: "m4",
    no: 4,
    icon: "🔦",
    title: "Role Mission: Describe the Cave",
    kind: "Role Mission · Speaking",
    minutes: 10,
    blurb: "You are the night guide. Describe the picture in 6–8 sentences and answer the visitor’s questions.",
    max: 8
  }, {
    id: "m5",
    no: 5,
    icon: "❄️",
    title: "The Exhibition Plaque",
    kind: "Ice Fragments · Writing",
    minutes: 10,
    blurb: "Join 8 ice fragments into a snowflake, open the safe and write the plaque (5–6 sentences).",
    max: 22
  }],
  Gl = [{
    id: "hw1",
    no: 1,
    icon: "🏔️",
    title: "My Favourite Cave",
    kind: "Writing · 5–7 sentences",
    blurb: "Write your own short report about your favourite cave — what was there and what wasn’t.",
    max: 6
  }, {
    id: "hw2",
    no: 2,
    icon: "🛠️",
    title: "Fix the Broken Files",
    kind: "Grammar · Error correction",
    blurb: "Aunt Daisy’s computer made 8 mistakes with there was / there were. Can you repair them?",
    max: 16
  }, {
    id: "hw3",
    no: 3,
    icon: "📋",
    title: "The Field Notes Quiz",
    kind: "Reading · Multiple choice",
    blurb: "Read the fact sheet of one cave and answer 8 Was there…? / Were there…? questions.",
    max: 16
  }, {
    id: "hw4",
    no: 4,
    icon: "🖼️",
    title: "Describe the Picture",
    kind: "Gap-fill · Model text",
    blurb: "Look at the new cave picture and complete the model description.",
    max: 16
  }, {
    id: "hw5",
    no: 5,
    icon: "✉️",
    title: "Notes from Ella, Flo & Luke",
    kind: "Writing · 3 short notes",
    blurb: "Write three short notes from the children about what was in their caves.",
    max: 6
  }],
  Jx = {
    m1: "m2",
    m2: "m3",
    m3: "m4",
    m4: "m5",
    m5: "vault",
    hw1: "hw2",
    hw2: "hw3",
    hw3: "hw4",
    hw4: "hw5",
    hw5: "results"
  },
  _x = {
    m1: "Mission 2",
    m2: "Mission 3",
    m3: "Mission 4",
    m4: "Mission 5",
    m5: "Open the vault",
    hw1: "Next task",
    hw2: "Next task",
    hw3: "Next task",
    hw4: "Next task",
    hw5: "See my results"
  };

function $x() {
  return i.jsxs("svg", {
    viewBox: "0 0 40 40",
    className: "size-9 shrink-0",
    "aria-hidden": !0,
    children: [i.jsx("circle", {
      cx: "20",
      cy: "20",
      r: "19",
      fill: "#123526",
      stroke: "#e8c46e",
      strokeWidth: "1.6"
    }), Array.from({
      length: 6
    }).map((u, f) => i.jsx("g", {
      transform: `rotate(${f*60} 20 20)`,
      children: i.jsx("path", {
        d: "M20 20 V7 M20 12 L16 8.5 M20 12 L24 8.5",
        stroke: "#c4e8f8",
        strokeWidth: "1.7",
        strokeLinecap: "round",
        fill: "none"
      })
    }, f)), i.jsx("circle", {
      cx: "20",
      cy: "20",
      r: "2.2",
      fill: "#fff"
    })]
  })
}

function eb() {
  const {
    screen: u,
    go: f,
    results: d,
    openRules: r,
    requestReset: m,
    hubTab: b
  } = Ye(), A = lt.filter(x => d[x.id]).length, H = [{
    label: "Map",
    target: "hub",
    active: u === "hub" && b === "class" || /^m\d|vault/.test(u)
  }, {
    label: "Homework",
    target: "hw",
    active: u === "hub" && b === "hw" || u.startsWith("hw")
  }, {
    label: "Results",
    target: "results",
    active: u === "results"
  }];
  return i.jsxs("header", {
    className: "sticky top-0 z-40 border-b border-gold/20 bg-night/80 backdrop-blur-md",
    children: [i.jsxs("div", {
      className: "mx-auto flex h-16 max-w-6xl items-center gap-3 px-3 sm:px-6",
      children: [i.jsxs("button", {
        type: "button",
        onClick: () => f("start"),
        className: "group flex min-w-0 cursor-pointer items-center gap-2.5 text-left",
        "aria-label": "The Frozen Museum Night — home",
        children: [i.jsx("span", {
          className: "transition-transform duration-500 group-hover:rotate-[60deg]",
          children: i.jsx($x, {})
        }), i.jsxs("span", {
          className: "hidden min-w-0 leading-tight sm:block",
          children: [i.jsx("span", {
            className: "block truncate font-display text-lg font-extrabold",
            children: "The Frozen Museum Night"
          }), i.jsx("span", {
            className: "block truncate font-stamp text-[0.68rem] uppercase tracking-[0.16em] text-gold/80",
            children: "Academy Stars 3 · Unit 8 · Lesson 6"
          })]
        })]
      }), u !== "start" && i.jsx("nav", {
        "aria-label": "Lesson sections",
        className: "ml-2 hidden items-center gap-1 md:flex",
        children: H.map(x => i.jsx("button", {
          type: "button",
          onClick: () => f(x.target),
          "aria-current": x.active ? "page" : void 0,
          className: xe("cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-bold transition-all", x.active ? "bg-gold/15 text-gold ring-1 ring-gold/50" : "text-parchment/75 hover:bg-white/10 hover:text-white"),
          children: x.label
        }, x.label))
      }), i.jsxs("div", {
        className: "ml-auto flex items-center gap-2",
        children: [i.jsxs("div", {
          className: "flex items-center gap-1.5 rounded-full border border-ice/30 bg-ice/10 px-3 py-1.5",
          title: "Class missions finished",
          "aria-label": `${A} of ${lt.length} class missions finished`,
          children: [i.jsx("span", {
            "aria-hidden": !0,
            className: "text-ice",
            children: "❄"
          }), i.jsxs("span", {
            className: "font-stamp text-sm tracking-wider text-ice",
            children: [A, "/", lt.length]
          })]
        }), i.jsxs("button", {
          type: "button",
          onClick: () => r(),
          "aria-label": "Open Aunt Daisy’s Notes (grammar rules)",
          className: "btn btn-gold btn-sm",
          children: [i.jsx("span", {
            "aria-hidden": !0,
            children: "📖"
          }), i.jsx("span", {
            className: "hidden sm:inline",
            children: "Aunt Daisy’s Notes"
          }), i.jsx("span", {
            className: "sm:hidden",
            children: "Rules"
          })]
        }), i.jsxs("button", {
          type: "button",
          onClick: m,
          "aria-label": "Начать заново",
          title: "Начать заново",
          className: "btn btn-ghost btn-sm !px-3",
          children: [i.jsx("span", {
            "aria-hidden": !0,
            children: "↺"
          }), i.jsx("span", {
            className: "hidden lg:inline",
            children: "↺ Начать заново"
          })]
        })]
      })]
    }), u !== "start" && i.jsx("nav", {
      "aria-label": "Lesson sections",
      className: "flex items-center justify-center gap-1 border-t border-gold/10 px-2 py-1.5 md:hidden",
      children: H.map(x => i.jsx("button", {
        type: "button",
        onClick: () => f(x.target),
        "aria-current": x.active ? "page" : void 0,
        className: xe("flex-1 cursor-pointer rounded-full px-3 py-1.5 text-sm font-bold transition-all", x.active ? "bg-gold/15 text-gold ring-1 ring-gold/50" : "text-parchment/75"),
        children: x.label
      }, x.label))
    })]
  })
}

function fe({
  variant: u = "gold",
  size: f = "md",
  className: d,
  ...r
}) {
  return i.jsx("button", {
    type: "button",
    ...r,
    className: xe("btn", `btn-${u}`, f === "sm" && "btn-sm", f === "lg" && "btn-lg", d)
  })
}
const cr = {
  daisy: {
    name: "Aunt Daisy",
    img: mt.daisy
  },
  ella: {
    name: "Ella",
    img: mt.ella
  },
  flo: {
    name: "Flo",
    img: mt.flo
  },
  luke: {
    name: "Luke",
    img: mt.luke
  }
};

function Pl({
  who: u,
  className: f
}) {
  return i.jsx("img", {
    src: cr[u].img,
    alt: cr[u].name,
    loading: "lazy",
    decoding: "async",
    className: xe("aspect-square rounded-full border-2 border-gold/70 object-cover shadow-lg shadow-black/50", f)
  })
}

function Ee({
  who: u = "daisy",
  tone: f = "info",
  ruleId: d,
  children: r,
  className: m
}) {
  const {
    openRules: b
  } = Ye(), A = f === "good" ? "border-emerald-400/50 bg-emerald-500/10" : f === "warn" ? "border-amber-300/60 bg-amber-400/10" : "border-ice/40 bg-ice/10";
  return i.jsxs("div", {
    role: "status",
    "aria-live": "polite",
    className: xe("anim-rise flex items-start gap-3 rounded-2xl border p-3 sm:p-4", A, m),
    children: [i.jsx(Pl, {
      who: u,
      className: "size-11 shrink-0 sm:size-12"
    }), i.jsxs("div", {
      className: "min-w-0 flex-1 text-[0.95rem] leading-relaxed",
      children: [i.jsx("p", {
        className: "font-stamp text-[0.68rem] uppercase tracking-[0.16em] text-gold/90",
        children: cr[u].name
      }), i.jsx("div", {
        children: r
      }), d && i.jsx("button", {
        type: "button",
        onClick: () => b(d),
        className: "mt-1.5 cursor-pointer text-sm font-bold text-ice underline decoration-dotted underline-offset-4 transition-colors hover:text-white",
        children: "📖 Open Aunt Daisy’s note"
      })]
    })]
  })
}

function st({
  children: u,
  delay: f = 0,
  className: d
}) {
  const r = ae.useRef(null),
    [m, b] = ae.useState(!1);
  return ae.useEffect(() => {
    const A = r.current;
    if (!A) return;
    if (typeof IntersectionObserver > "u") {
      b(!0);
      return
    }
    const H = new IntersectionObserver(x => {
      x.forEach(p => {
        p.isIntersecting && (b(!0), H.disconnect())
      })
    }, {
      threshold: .1,
      rootMargin: "0px 0px -5% 0px"
    });
    return H.observe(A), () => H.disconnect()
  }, []), i.jsx("div", {
    ref: r,
    className: xe("reveal", m && "in", d),
    style: {
      "--d": `${f}ms`
    },
    children: u
  })
}

function ur({
  value: u,
  max: f,
  label: d
}) {
  const r = f > 0 ? Math.round(u / f * 100) : 0;
  return i.jsxs("div", {
    className: "w-full",
    role: "progressbar",
    "aria-valuemin": 0,
    "aria-valuemax": f,
    "aria-valuenow": u,
    "aria-label": d,
    children: [i.jsxs("div", {
      className: "mb-1.5 flex items-center justify-between text-sm font-bold",
      children: [i.jsx("span", {
        className: "text-parchment/80",
        children: d
      }), i.jsxs("span", {
        className: "font-stamp tracking-wider text-gold",
        children: [u, "/", f]
      })]
    }), i.jsx("div", {
      className: "h-3 overflow-hidden rounded-full bg-black/45 ring-1 ring-gold/25",
      children: i.jsx("div", {
        className: "h-full rounded-full bg-gradient-to-r from-ice-deep via-ice to-white transition-[width] duration-700 ease-out",
        style: {
          width: `${r}%`
        }
      })
    })]
  })
}

function uh({
  count: u,
  total: f = 3
}) {
  return i.jsx("div", {
    className: "flex gap-1.5",
    "aria-label": `${u} of ${f} stars`,
    children: Array.from({
      length: f
    }).map((d, r) => i.jsx("span", {
      className: xe("text-4xl transition-all", r < u ? "anim-pop drop-shadow-[0_0_10px_rgba(255,214,120,.8)]" : "opacity-25 grayscale"),
      style: {
        animationDelay: `${r*140}ms`
      },
      children: "⭐"
    }, r))
  })
}

function Gt({
  area: u = "class",
  no: f,
  tag: d,
  title: r,
  intro: m,
  progress: b,
  children: A
}) {
  const {
    go: H
  } = Ye();
  return i.jsxs("section", {
    className: "anim-screen mx-auto w-full max-w-6xl px-4 pb-24 pt-5 sm:px-6",
    children: [i.jsxs("div", {
      className: "mb-4 flex flex-wrap items-center gap-3",
      children: [i.jsxs(fe, {
        variant: "ghost",
        size: "sm",
        onClick: () => H(u === "hw" ? "hw" : "hub"),
        children: ["← ", u === "hw" ? "Homework" : "Mission map"]
      }), i.jsx("span", {
        className: "stamp",
        children: d
      })]
    }), i.jsxs("header", {
      className: "panel mb-6 grid gap-5 p-5 sm:p-7 lg:grid-cols-[1fr_minmax(240px,340px)] lg:items-center",
      children: [i.jsxs("div", {
        children: [i.jsxs("p", {
          className: "font-stamp text-sm uppercase tracking-[0.2em] text-ice",
          children: [u === "hw" ? "Homework" : "Mission", " ", f]
        }), i.jsx("h1", {
          className: "mt-1 font-display text-3xl font-extrabold leading-tight text-parchment sm:text-4xl",
          children: r
        }), i.jsx("div", {
          className: "mt-2 max-w-2xl text-[1.02rem] leading-relaxed text-parchment/85",
          children: m
        })]
      }), b && i.jsx(ur, {
        ...b
      })]
    }), A]
  })
}

function Pt({
  id: u,
  score: f,
  max: d,
  message: r,
  onReplay: m
}) {
  const {
    go: b
  } = Ye(), A = Jx[u], H = d > 0 ? f / d : 1, x = H >= .85 ? 3 : H >= .55 ? 2 : 1;
  return i.jsxs("div", {
    className: "panel anim-pop relative mt-6 overflow-hidden border-gold/60 p-5 sm:p-7",
    children: [i.jsx("div", {
      "aria-hidden": !0,
      className: "pointer-events-none absolute -right-10 -top-16 size-56 rounded-full bg-gold/20 blur-3xl"
    }), i.jsxs("div", {
      className: "relative flex flex-col gap-5 md:flex-row md:items-center",
      children: [i.jsx(uh, {
        count: x
      }), i.jsxs("div", {
        className: "flex-1",
        children: [i.jsx("p", {
          className: "stamp",
          children: "Complete"
        }), i.jsxs("p", {
          className: "mt-2 font-display text-2xl font-extrabold",
          children: [f, " / ", d, " points"]
        }), i.jsx("p", {
          className: "mt-1 text-parchment/85",
          children: r
        })]
      }), i.jsxs("div", {
        className: "flex flex-wrap gap-2.5",
        children: [m && i.jsx(fe, {
          variant: "ghost",
          onClick: m,
          children: "↺ Replay"
        }), A && i.jsxs(fe, {
          onClick: () => b(A),
          children: [_x[u], " →"]
        })]
      })]
    })]
  })
}

function tb({
  open: u,
  title: f,
  text: d,
  confirmLabel: r,
  onConfirm: m,
  onCancel: b
}) {
  return ae.useEffect(() => {
    if (!u) return;
    const A = H => H.key === "Escape" && b();
    return window.addEventListener("keydown", A), () => window.removeEventListener("keydown", A)
  }, [u, b]), u ? i.jsxs("div", {
    className: "fixed inset-0 z-[90] grid place-items-center p-4",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": f,
    children: [i.jsx("div", {
      className: "absolute inset-0 bg-black/70 backdrop-blur-sm",
      style: {
        animation: "fade .25s both"
      },
      onClick: b
    }), i.jsxs("div", {
      className: "panel anim-pop relative w-full max-w-md p-6 sm:p-7",
      children: [i.jsx("h2", {
        className: "font-display text-2xl font-extrabold",
        children: f
      }), i.jsx("p", {
        className: "mt-2 text-parchment/85",
        children: d
      }), i.jsxs("div", {
        className: "mt-6 flex flex-wrap justify-end gap-3",
        children: [i.jsx(fe, {
          variant: "ghost",
          onClick: b,
          children: "Keep my progress"
        }), i.jsx(fe, {
          onClick: m,
          children: r
        })]
      })]
    })]
  }) : null
}
const nn = [{
    id: "was",
    icon: "1",
    title: "There was + one thing",
    ru: "Один предмет → there was. Отрицание → there wasn’t.",
    formulas: [{
      label: "+",
      parts: [{
        t: "There",
        tone: "plain"
      }, {
        t: "was",
        tone: "was"
      }, {
        t: "a / an + one thing",
        tone: "plain"
      }]
    }, {
      label: "−",
      parts: [{
        t: "There",
        tone: "plain"
      }, {
        t: "wasn’t",
        tone: "neg"
      }, {
        t: "a / an + one thing",
        tone: "plain"
      }]
    }],
    examples: [{
      icon: "🔥",
      text: "There was a fire in the middle of the cave."
    }, {
      icon: "🎨",
      text: "There was a painting on the wall."
    }, {
      icon: "📿",
      text: "There was a necklace on the rock."
    }, {
      icon: "🗿",
      text: "There wasn’t a sculpture in the cave."
    }],
    tips: ["Use a before a consonant sound (a fire, a bowl) and an before a vowel sound (an axe, an animal bone).", "Aunt Daisy’s trick: count the things. One? → was."]
  }, {
    id: "were",
    icon: "2",
    title: "There were + many things",
    ru: "Несколько предметов → there were. Отрицание → there weren’t + any.",
    formulas: [{
      label: "+",
      parts: [{
        t: "There",
        tone: "plain"
      }, {
        t: "were",
        tone: "were"
      }, {
        t: "tools / two bowls / musical instruments",
        tone: "plain"
      }]
    }, {
      label: "−",
      parts: [{
        t: "There",
        tone: "plain"
      }, {
        t: "weren’t",
        tone: "neg"
      }, {
        t: "any bowls / any tools",
        tone: "plain"
      }]
    }],
    examples: [{
      icon: "🪓",
      text: "There were stone tools on the floor."
    }, {
      icon: "🥣",
      text: "There were two bowls near the fire."
    }, {
      icon: "🎶",
      text: "There were musical instruments in the cave."
    }, {
      icon: "📿",
      text: "There weren’t any necklaces."
    }],
    tips: ["Numbers and words like some, lots of, many → were.", "In negative sentences with many things we use any: There weren’t any bowls."]
  }, {
    id: "questions",
    icon: "3",
    title: "Questions: Was there…? Were there…?",
    ru: "В вопросе was / were идёт перед there.",
    formulas: [{
      label: "one",
      parts: [{
        t: "Was",
        tone: "q"
      }, {
        t: "there",
        tone: "plain"
      }, {
        t: "a fire?",
        tone: "plain"
      }]
    }, {
      label: "many",
      parts: [{
        t: "Were",
        tone: "q"
      }, {
        t: "there",
        tone: "plain"
      }, {
        t: "any tools?",
        tone: "plain"
      }]
    }],
    examples: [{
      icon: "🦴",
      text: "Was there a bone flute?"
    }, {
      icon: "🎨",
      text: "Were there any paintings on the wall?"
    }, {
      icon: "🥣",
      text: "Were there any bowls on the floor?"
    }],
    tips: ["Word order: Was / Were → there → the thing.", "With many things we usually say any: Were there any bowls?"]
  }, {
    id: "answers",
    icon: "4",
    title: "Short answers",
    ru: "Короткий ответ: Yes / No + there + was / were. Больше ничего не повторяем.",
    tips: ["Don’t repeat the thing: ✅ Yes, there was. ❌ Yes, there was a fire.", "Use there, not it: ✅ Yes, there was. ❌ Yes, it was."]
  }, {
    id: "describe",
    icon: "5",
    title: "Describe a picture in the past",
    ru: "Описываем картинку по шагам — всё в прошедшем времени.",
    tips: ["Aunt Daisy’s rule: big things first, small things last."]
  }, {
    id: "mistakes",
    icon: "6",
    title: "Typical mistakes",
    ru: "Частые ошибки — проверь себя перед ответом."
  }, {
    id: "pictures",
    icon: "7",
    title: "Cave examples",
    ru: "Короткие примеры по картинкам пещер."
  }],
  lb = [{
    text: "Yes, there was.",
    q: "Was there a fire?",
    tone: "was"
  }, {
    text: "No, there wasn’t.",
    q: "Was there a sculpture?",
    tone: "neg"
  }, {
    text: "Yes, there were.",
    q: "Were there any bowls?",
    tone: "were"
  }, {
    text: "No, there weren’t.",
    q: "Were there any tools?",
    tone: "neg"
  }],
  ab = [{
    n: 1,
    title: "Set the scene",
    text: "The picture showed a cave. It was dark and cold."
  }, {
    n: 2,
    title: "Biggest thing first",
    text: "In the middle, there was a fire."
  }, {
    n: 3,
    title: "Say where",
    text: "on the left / on the right / on the wall / on the floor / next to / behind / in front of"
  }, {
    n: 4,
    title: "Count the things",
    text: "There were two bowls on the floor."
  }, {
    n: 5,
    title: "What wasn’t there?",
    text: "There wasn’t a table, but there were bones."
  }, {
    n: 6,
    title: "Your opinion",
    text: "I liked the painting of the mammoth."
  }],
  nb = [{
    bad: "There were a fire.",
    good: "There was a fire.",
    ru: "Один предмет → was."
  }, {
    bad: "There was two bowls.",
    good: "There were two bowls.",
    ru: "Два предмета → were."
  }, {
    bad: "Was there tools?",
    good: "Were there any tools?",
    ru: "Много предметов → Were there any…?"
  }, {
    bad: "Yes, there was a fire.",
    good: "Yes, there was.",
    ru: "В коротком ответе не повторяем предмет."
  }, {
    bad: "There weren’t a necklace.",
    good: "There wasn’t a necklace.",
    ru: "Один предмет → wasn’t."
  }, {
    bad: "There is a fire (yesterday).",
    good: "There was a fire.",
    ru: "Рассказ о прошлом → was / were."
  }],
  sb = [{
    img: "cave1",
    sentences: ["There was a fire in the middle.", "There were two clay bowls on the left.", "There wasn’t a person in the cave."]
  }, {
    img: "cave2",
    sentences: ["There was a girl with a bone flute.", "There were three bowls on the floor.", "There weren’t any windows."]
  }, {
    img: "cave3",
    sentences: ["There was a big mammoth sculpture.", "There were four bowls near the fire.", "There weren’t any people."]
  }],
  ib = {
    was: "There was",
    were: "There were",
    questions: "Questions",
    answers: "Answers",
    describe: "Describe",
    mistakes: "Mistakes",
    pictures: "Examples"
  },
  cb = {
    was: "bg-sky-200 text-sky-900 border-sky-400",
    were: "bg-amber-200 text-amber-900 border-amber-500",
    neg: "bg-rose-200 text-rose-900 border-rose-400",
    q: "bg-violet-200 text-violet-900 border-violet-400",
    plain: "bg-white/70 text-ink border-ink/20"
  };

function Vm({
  tone: u,
  children: f
}) {
  return i.jsx("span", {
    className: xe("rounded-lg border px-2.5 py-1 text-[0.95rem] font-extrabold", cb[u]),
    children: f
  })
}

function ub({
  card: u
}) {
  return i.jsxs("div", {
    className: "space-y-4",
    children: [i.jsxs("p", {
      className: "rounded-xl border border-ink/15 bg-white/45 p-3 text-[0.95rem] font-semibold leading-snug",
      children: [i.jsx("span", {
        className: "font-stamp mr-1.5 text-xs uppercase tracking-widest text-gold-deep",
        children: "По-русски"
      }), u.ru]
    }), u.formulas && i.jsx("div", {
      className: "space-y-2.5",
      children: u.formulas.map(f => i.jsxs("div", {
        className: "flex flex-wrap items-center gap-2",
        children: [i.jsx("span", {
          className: "grid size-8 place-items-center rounded-full bg-ink text-sm font-extrabold text-gold",
          children: f.label.length <= 1 ? f.label : f.label.slice(0, 1).toUpperCase()
        }), f.label.length > 1 && i.jsx("span", {
          className: "text-xs font-bold uppercase tracking-wider text-ink/60",
          children: f.label
        }), f.parts.map(d => i.jsx(Vm, {
          tone: d.tone,
          children: d.t
        }, d.t))]
      }, f.label + f.parts.map(d => d.t).join("")))
    }), u.examples && i.jsx("ul", {
      className: "space-y-2",
      children: u.examples.map(f => i.jsxs("li", {
        className: "flex items-center gap-3 rounded-xl bg-white/55 px-3 py-2.5 font-semibold",
        children: [i.jsx("span", {
          className: "text-2xl",
          "aria-hidden": !0,
          children: f.icon
        }), f.text]
      }, f.text))
    }), u.id === "answers" && i.jsx("div", {
      className: "grid gap-2.5 sm:grid-cols-2",
      children: lb.map(f => i.jsxs("div", {
        className: "rounded-xl bg-white/55 p-3",
        children: [i.jsx("p", {
          className: "text-xs font-bold uppercase tracking-wider text-ink/60",
          children: f.q
        }), i.jsx("p", {
          className: "mt-1.5",
          children: i.jsx(Vm, {
            tone: f.tone,
            children: f.text
          })
        })]
      }, f.text))
    }), u.id === "describe" && i.jsxs(i.Fragment, {
      children: [i.jsx("ol", {
        className: "space-y-2",
        children: ab.map(f => i.jsxs("li", {
          className: "flex gap-3 rounded-xl bg-white/55 p-3",
          children: [i.jsx("span", {
            className: "grid size-8 shrink-0 place-items-center rounded-full bg-forest text-sm font-extrabold text-gold",
            children: f.n
          }), i.jsxs("div", {
            children: [i.jsx("p", {
              className: "font-extrabold leading-tight",
              children: f.title
            }), i.jsx("p", {
              className: "text-[0.95rem] italic text-ink/85",
              children: f.text
            })]
          })]
        }, f.n))
      }), i.jsxs("blockquote", {
        className: "rounded-xl border-l-4 border-forest bg-white/55 p-3 font-display text-[0.98rem] italic leading-relaxed",
        children: ["The picture showed a cave. It was dark and cold. In the middle, there ", i.jsx("b", {
          children: "was"
        }), " a fire. On the wall, there", " ", i.jsx("b", {
          children: "were"
        }), " paintings of deer. There ", i.jsx("b", {
          children: "were"
        }), " two bowls on the floor, but there ", i.jsx("b", {
          children: "wasn’t"
        }), " a necklace."]
      })]
    }), u.id === "mistakes" && i.jsx("ul", {
      className: "space-y-2.5",
      children: nb.map(f => i.jsxs("li", {
        className: "rounded-xl bg-white/55 p-3",
        children: [i.jsxs("p", {
          className: "font-semibold text-rose-800 line-through decoration-2",
          children: ["❌ ", f.bad]
        }), i.jsxs("p", {
          className: "font-extrabold text-emerald-800",
          children: ["✅ ", f.good]
        }), i.jsx("p", {
          className: "mt-0.5 text-sm text-ink/70",
          children: f.ru
        })]
      }, f.bad))
    }), u.id === "pictures" && i.jsx("div", {
      className: "space-y-3",
      children: sb.map(f => i.jsxs("div", {
        className: "overflow-hidden rounded-2xl border border-ink/15 bg-white/55",
        children: [i.jsx("img", {
          src: mt[f.img],
          alt: "",
          loading: "lazy",
          className: "h-32 w-full object-cover sm:h-36"
        }), i.jsx("ul", {
          className: "space-y-1 p-3 text-[0.95rem] font-semibold",
          children: f.sentences.map(d => i.jsxs("li", {
            children: ["• ", d]
          }, d))
        })]
      }, f.img))
    }), u.tips && i.jsx("ul", {
      className: "space-y-2",
      children: u.tips.map(f => i.jsxs("li", {
        className: "flex gap-2 text-[0.95rem] leading-snug",
        children: [i.jsx("span", {
          "aria-hidden": !0,
          children: "💡"
        }), i.jsx("span", {
          children: f
        })]
      }, f))
    })]
  })
}

function rb({
  open: u,
  cardId: f,
  nonce: d,
  onClose: r
}) {
  const [m, b] = ae.useState(0), A = ae.useRef(null), H = ae.useRef(null), x = ae.useRef(null);
  if (ae.useEffect(() => {
      if (!u || !f) return;
      const O = nn.findIndex(y => y.id === f);
      O >= 0 && b(O)
    }, [u, f, d]), ae.useEffect(() => {
      H.current?.scrollTo({
        top: 0
      })
    }, [m, u]), ae.useEffect(() => {
      if (!u) return;
      x.current = document.activeElement;
      const O = document.body.style.overflow;
      document.body.style.overflow = "hidden", A.current?.focus();
      const y = C => {
        C.key === "Escape" && r(), C.key === "ArrowRight" && b(N => Math.min(nn.length - 1, N + 1)), C.key === "ArrowLeft" && b(N => Math.max(0, N - 1))
      };
      return window.addEventListener("keydown", y), () => {
        document.body.style.overflow = O, window.removeEventListener("keydown", y), x.current?.focus?.()
      }
    }, [u, r]), !u) return null;
  const p = nn[m];
  return i.jsxs("div", {
    className: "fixed inset-0 z-[80]",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "Aunt Daisy’s Notes",
    children: [i.jsx("div", {
      className: "absolute inset-0 bg-black/65 backdrop-blur-sm",
      style: {
        animation: "fade .3s both"
      },
      onClick: r
    }), i.jsxs("aside", {
      className: xe("panel absolute bottom-0 right-0 flex h-[92svh] w-full flex-col overflow-hidden rounded-b-none rounded-t-[28px]", "sm:top-0 sm:h-full sm:max-w-[540px] sm:rounded-l-[28px] sm:rounded-r-none sm:rounded-t-[28px]", "animate-[slide-up_.4s_cubic-bezier(.2,.7,.2,1)_both] sm:animate-[slide-left_.4s_cubic-bezier(.2,.7,.2,1)_both]"),
      children: [i.jsxs("header", {
        className: "flex items-center gap-3 border-b border-gold/20 p-4 sm:p-5",
        children: [i.jsx(Pl, {
          who: "daisy",
          className: "size-14"
        }), i.jsxs("div", {
          className: "min-w-0 flex-1",
          children: [i.jsx("h2", {
            className: "font-display text-xl font-extrabold leading-tight sm:text-2xl",
            children: "Aunt Daisy’s Notes"
          }), i.jsx("p", {
            className: "text-sm text-parchment/70",
            children: "Open any time — your progress stays safe."
          })]
        }), i.jsx("button", {
          ref: A,
          type: "button",
          onClick: r,
          "aria-label": "Close notes",
          className: "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-gold/40 bg-white/5 text-xl transition-all hover:rotate-90 hover:bg-white/15",
          children: "✕"
        })]
      }), i.jsx("nav", {
        "aria-label": "Rule cards",
        className: "scroll-gold flex shrink-0 gap-2 overflow-x-auto border-b border-gold/15 px-4 py-3 sm:px-5",
        children: nn.map((O, y) => i.jsx("button", {
          type: "button",
          onClick: () => b(y),
          "aria-current": y === m,
          className: xe("shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-bold transition-all", y === m ? "border-gold bg-gold text-ink shadow-[0_6px_18px_-8px_rgba(240,160,40,.9)]" : "border-gold/30 bg-white/5 text-parchment/85 hover:border-gold hover:bg-white/10"),
          children: ib[O.id]
        }, O.id))
      }), i.jsx("div", {
        ref: H,
        className: "scroll-gold min-h-0 flex-1 overflow-y-auto p-4 sm:p-5",
        children: i.jsxs("article", {
          className: "parchment anim-rise rounded-2xl p-4 sm:p-5",
          children: [i.jsxs("div", {
            className: "mb-4 flex items-start gap-3",
            children: [i.jsx("span", {
              className: "grid size-10 shrink-0 place-items-center rounded-full bg-ink font-stamp text-lg text-gold",
              children: p.icon
            }), i.jsx("h3", {
              className: "font-display text-xl font-extrabold leading-tight sm:text-2xl",
              children: p.title
            })]
          }), i.jsx(ub, {
            card: p
          })]
        }, p.id)
      }), i.jsxs("footer", {
        className: "flex items-center justify-between gap-2 border-t border-gold/20 p-3 sm:p-4",
        children: [i.jsx(fe, {
          variant: "ghost",
          size: "sm",
          disabled: m === 0,
          onClick: () => b(m - 1),
          children: "← Back"
        }), i.jsxs("span", {
          className: "font-stamp text-sm tracking-widest text-gold",
          children: [m + 1, " / ", nn.length]
        }), m < nn.length - 1 ? i.jsx(fe, {
          variant: "ghost",
          size: "sm",
          onClick: () => b(m + 1),
          children: "Next →"
        }) : i.jsx(fe, {
          size: "sm",
          onClick: r,
          children: "Back to mission"
        })]
      })]
    })]
  })
}
const ob = [{
  who: "daisy",
  role: "Museum keeper",
  line: "Owner of the flashlight and the keys. She asks the children about their favourite caves."
}, {
  who: "ella",
  role: "Paintings, bowls & a sculpture",
  line: "She saw a painting of a fire and animals, some bowls, and a sculpture too."
}, {
  who: "flo",
  role: "Instruments, knives & a stone sculpture",
  line: "She found amazing musical instruments and knives. There wasn’t a fire in her cave."
}, {
  who: "luke",
  role: "A necklace, instruments & a fire painting",
  line: "There wasn’t a sculpture in his cave — but there was a necklace."
}];

function fb() {
  const {
    go: u,
    openRules: f,
    results: d
  } = Ye(), r = Object.keys(d).length > 0;
  return i.jsxs("div", {
    className: "anim-screen pb-16",
    children: [i.jsxs("section", {
      className: "mx-auto max-w-[1240px] px-2 pt-3 sm:px-6 sm:pt-5",
      children: [i.jsxs("div", {
        className: "hero-frame relative mx-auto overflow-hidden rounded-[20px] border-2 border-gold/60 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.95)] sm:rounded-[28px]",
        style: {
          width: "min(100%, calc((100svh - 100px) * 1.3333))",
          aspectRatio: "4 / 3"
        },
        children: [i.jsx("img", {
          src: mt.hero,
          alt: "Aunt Daisy, Ella, Flo and Luke gather around a frozen old computer in the museum hall, with a Christmas tree decorated with mammoth ornaments behind them.",
          className: "absolute inset-0 size-full object-cover",
          fetchPriority: "high"
        }), i.jsx("div", {
          className: "absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_100%,transparent_55%,rgba(10,6,4,0.55))]",
          "aria-hidden": !0
        }), i.jsx("div", {
          className: "absolute inset-x-0 top-[2.6%] px-[3%]",
          children: i.jsxs("div", {
            className: "ribbon anim-rise",
            children: [i.jsx("span", {
              className: "ribbon-wing ribbon-wing--l",
              "aria-hidden": !0
            }), i.jsx("span", {
              className: "ribbon-wing ribbon-wing--r",
              "aria-hidden": !0
            }), i.jsxs("div", {
              className: "ribbon-plate",
              children: [i.jsx("h1", {
                className: "ribbon-title",
                children: "The Case of the Scrambled Cave Files"
              }), i.jsx("p", {
                className: "ribbon-sub mt-[0.2em]",
                children: "The Frozen Museum Night"
              })]
            })]
          })
        }), i.jsx("div", {
          className: "absolute bottom-[4%] right-[3%] hidden sm:block",
          children: i.jsxs(fe, {
            size: "lg",
            onClick: () => u("hub"),
            children: [r ? "Continue the case" : "Start the mission", " ", i.jsx("span", {
              "aria-hidden": !0,
              children: "→"
            })]
          })
        })]
      }), i.jsxs("div", {
        className: "mt-5 flex flex-col items-stretch gap-3 sm:hidden",
        children: [i.jsxs(fe, {
          size: "lg",
          onClick: () => u("hub"),
          children: [r ? "Continue the case" : "Start the mission", " ", i.jsx("span", {
            "aria-hidden": !0,
            children: "→"
          })]
        }), i.jsx(fe, {
          variant: "ghost",
          onClick: () => f(),
          children: "📖 Open Aunt Daisy’s Notes"
        })]
      })]
    }), i.jsxs("section", {
      className: "mx-auto mt-10 grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-[1.35fr_1fr]",
      children: [i.jsx(st, {
        children: i.jsxs("article", {
          className: "panel h-full p-6 sm:p-8",
          children: [i.jsx("p", {
            className: "font-stamp text-sm uppercase tracking-[0.2em] text-ice",
            children: "Case file · 23 December"
          }), i.jsx("h2", {
            className: "mt-2 font-display text-3xl font-extrabold leading-tight sm:text-4xl",
            children: "The museum is closing — and the files are frozen"
          }), i.jsxs("div", {
            className: "mt-4 space-y-3 text-[1.05rem] leading-relaxed text-parchment/90",
            children: [i.jsxs("p", {
              children: ["It’s the night before the holidays. A blizzard is howling outside the tall windows of the hall", " ", i.jsx("b", {
                className: "text-gold",
                children: "“Prehistoric Christmas”"
              }), ", where a big tree glows with tiny mammoth ornaments."]
            }), i.jsxs("p", {
              children: ["Then — click! The power goes out. In the old archive computer, every audio file about the caves is", " ", i.jsx("b", {
                className: "text-ice",
                children: "scrambled and frozen"
              }), ". Aunt Daisy must open the exhibition tomorrow morning."]
            }), i.jsxs("p", {
              children: ["You are her night assistant. Thaw the files, describe the caves and write the plaque. It’s all about what", " ", i.jsx("b", {
                className: "text-gold",
                children: "was"
              }), " and ", i.jsx("b", {
                className: "text-gold",
                children: "were"
              }), " in the caves."]
            })]
          }), i.jsxs("p", {
            className: "mt-5 rounded-xl border border-gold/20 bg-black/25 p-3 text-sm leading-relaxed text-parchment/75",
            children: [i.jsx("span", {
              className: "font-stamp mr-1.5 text-xs uppercase tracking-widest text-gold",
              children: "По-русски"
            }), "23 декабря, метель, в музее пропало электричество, и файлы о пещерах «заморозились». Помоги тёте Дейзи восстановить архив и подписать табличку. ", i.jsx("b", {
              children: "Цель урока:"
            }), " слушать аудио из учебника и правильно употреблять ", i.jsx("i", {
              children: "there was / there were"
            }), " (было / были) — в утверждениях, отрицаниях и коротких ответах."]
          }), i.jsx("div", {
            className: "mt-5 flex flex-wrap gap-2",
            children: ["Academy Stars 3", "Unit 8 · Lesson 6", "Listening + Speaking", "A2 · 45 min"].map(m => i.jsx("span", {
              className: "chip",
              children: m
            }, m))
          }), i.jsxs("div", {
            className: "mt-6 hidden flex-wrap gap-3 sm:flex",
            children: [i.jsxs(fe, {
              size: "lg",
              onClick: () => u("hub"),
              children: [r ? "Дальше: Continue the case" : "Дальше: Open the case file", " →"]
            }), i.jsx(fe, {
              variant: "ghost",
              size: "lg",
              onClick: () => f(),
              children: "📖 Aunt Daisy’s Notes"
            })]
          })]
        })
      }), i.jsx(st, {
        delay: 120,
        children: i.jsxs("aside", {
          className: "panel h-full p-6 sm:p-8",
          children: [i.jsx("h2", {
            className: "font-display text-2xl font-extrabold",
            children: "Tonight’s plan"
          }), i.jsxs("ol", {
            className: "mt-4 space-y-3",
            children: [lt.map(m => i.jsxs("li", {
              className: "group flex items-center gap-3 rounded-xl border border-gold/15 bg-white/[0.03] p-3 transition-all hover:-translate-y-0.5 hover:border-gold/50 hover:bg-white/[0.07]",
              children: [i.jsx("span", {
                className: "grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-forest to-forest-deep text-2xl ring-1 ring-gold/40 transition-transform group-hover:scale-110",
                children: m.icon
              }), i.jsxs("span", {
                className: "min-w-0 flex-1 leading-tight",
                children: [i.jsx("span", {
                  className: "block font-bold",
                  children: m.title
                }), i.jsx("span", {
                  className: "text-sm text-parchment/65",
                  children: m.kind
                })]
              }), i.jsxs("span", {
                className: "font-stamp text-sm text-gold",
                children: [m.minutes, "′"]
              })]
            }, m.id)), i.jsxs("li", {
              className: "flex items-center gap-3 rounded-xl border border-dashed border-ice/40 bg-ice/5 p-3",
              children: [i.jsx("span", {
                className: "grid size-11 shrink-0 place-items-center rounded-xl bg-ice/15 text-2xl",
                children: "🔐"
              }), i.jsxs("span", {
                className: "leading-tight",
                children: [i.jsx("span", {
                  className: "block font-bold",
                  children: "The Vault"
                }), i.jsx("span", {
                  className: "text-sm text-parchment/65",
                  children: "Open the safe, see your plaque. Then — homework!"
                })]
              })]
            })]
          })]
        })
      })]
    }), i.jsxs("section", {
      className: "mx-auto mt-12 max-w-6xl px-4 sm:px-6",
      children: [i.jsxs(st, {
        children: [i.jsx("h2", {
          className: "font-display text-3xl font-extrabold sm:text-4xl",
          children: "Meet the night crew"
        }), i.jsx("p", {
          className: "mt-1 max-w-2xl text-parchment/75",
          children: "You are the hero of this story. They are your team."
        })]
      }), i.jsx("div", {
        className: "mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4",
        children: ob.map((m, b) => i.jsx(st, {
          delay: b * 90,
          children: i.jsxs("article", {
            className: "panel group h-full overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_30px_60px_-24px_rgba(240,160,40,0.4)]",
            children: [i.jsx("div", {
              className: "overflow-hidden",
              children: i.jsx(Pl, {
                who: m.who,
                className: "!aspect-[4/4] w-full !rounded-none !border-0 !shadow-none transition-transform duration-700 group-hover:scale-110"
              })
            }), i.jsxs("div", {
              className: "p-4",
              children: [i.jsx("h3", {
                className: "font-display text-xl font-extrabold capitalize",
                children: m.who === "daisy" ? "Aunt Daisy" : m.who
              }), i.jsx("p", {
                className: "font-stamp text-xs uppercase tracking-[0.14em] text-ice",
                children: m.role
              }), i.jsx("p", {
                className: "mt-2 text-sm leading-snug text-parchment/75",
                children: m.line
              })]
            })]
          })
        }, m.who))
      })]
    }), i.jsx("section", {
      className: "mx-auto mt-12 max-w-6xl px-4 sm:px-6",
      children: i.jsx(st, {
        children: i.jsxs("div", {
          className: "panel flex flex-col items-center gap-4 p-8 text-center sm:p-10",
          children: [i.jsx("span", {
            className: "anim-float text-5xl",
            "aria-hidden": !0,
            children: "🔦"
          }), i.jsx("h2", {
            className: "font-display text-3xl font-extrabold sm:text-4xl",
            children: "Ready, night assistant?"
          }), i.jsx("p", {
            className: "max-w-xl text-parchment/80",
            children: "Aunt Daisy’s Notes are always one tap away. Mistakes are fine — you always get a second try."
          }), i.jsxs(fe, {
            size: "lg",
            onClick: () => u("hub"),
            children: [r ? "Дальше: Continue the case" : "Дальше: Start the mission", " →"]
          })]
        })
      })
    })]
  })
}

function km({
  m: u,
  delay: f,
  area: d
}) {
  const {
    go: r,
    results: m
  } = Ye(), b = m[u.id];
  return i.jsx(st, {
    delay: f,
    children: i.jsxs("button", {
      type: "button",
      onClick: () => r(u.id),
      className: "panel group relative flex h-full w-full cursor-pointer flex-col gap-3 p-5 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_30px_60px_-26px_rgba(240,160,40,0.45)] sm:p-6",
      children: [i.jsxs("div", {
        className: "flex items-start gap-4",
        children: [i.jsx("span", {
          className: "grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-forest to-forest-deep text-3xl ring-1 ring-gold/50 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110",
          children: u.icon
        }), i.jsxs("div", {
          className: "min-w-0 flex-1",
          children: [i.jsxs("div", {
            className: "flex flex-wrap items-center gap-2",
            children: [i.jsxs("span", {
              className: "stamp",
              children: [d === "hw" ? "Task" : "Mission", " ", u.no]
            }), u.minutes && i.jsxs("span", {
              className: "chip",
              children: ["⏱ ", u.minutes, " min"]
            }), b && i.jsxs("span", {
              className: "chip border-emerald-400/60 bg-emerald-400/15 text-emerald-200",
              children: ["✓ ", b.score, "/", b.max]
            })]
          }), i.jsx("h3", {
            className: "mt-2 font-display text-xl font-extrabold leading-snug",
            children: u.title
          }), i.jsx("p", {
            className: "text-sm font-bold text-ice",
            children: u.kind
          })]
        })]
      }), i.jsx("p", {
        className: "text-[0.97rem] leading-relaxed text-parchment/80",
        children: u.blurb
      }), i.jsxs("span", {
        className: "mt-auto pt-1 text-sm font-extrabold text-gold transition-transform group-hover:translate-x-1",
        children: [b ? "Review or replay" : "Start", " →"]
      })]
    })
  })
}

function db() {
  const {
    hubTab: u,
    setHubTab: f,
    results: d,
    go: r,
    openRules: m
  } = Ye(), b = lt.filter(p => d[p.id]).length, A = Gl.filter(p => d[p.id]).length, H = !!d.m5, x = b === 0 ? "Welcome, night assistant! Start with Mission 1 — but you can choose any mission. My Notes are always in the top corner." : b < lt.length ? `${b} of ${lt.length} missions done. The archive is warming up — keep going!` : "All five missions are finished! Open the vault and see your plaque.";
  return i.jsxs("div", {
    className: "anim-screen mx-auto w-full max-w-6xl px-4 pb-20 pt-6 sm:px-6",
    children: [i.jsx("div", {
      role: "tablist",
      "aria-label": "Lesson part",
      className: "mx-auto mb-7 flex w-full max-w-md rounded-full border border-gold/30 bg-black/40 p-1.5 backdrop-blur",
      children: [
        ["class", "In class"],
        ["hw", "Homework"]
      ].map(([p, O]) => i.jsx("button", {
        role: "tab",
        type: "button",
        "aria-selected": u === p,
        onClick: () => f(p),
        className: xe("flex-1 cursor-pointer rounded-full px-4 py-2.5 text-sm font-extrabold transition-all", u === p ? "bg-gold text-ink shadow-[0_8px_22px_-10px_rgba(240,160,40,0.9)]" : "text-parchment/80 hover:bg-white/10"),
        children: O
      }, p))
    }), u === "class" ? i.jsxs(i.Fragment, {
      children: [i.jsx(st, {
        children: i.jsxs("section", {
          className: "panel mb-7 grid gap-5 p-5 sm:p-7 md:grid-cols-[auto_1fr_minmax(220px,300px)] md:items-center",
          children: [i.jsx(Pl, {
            who: "daisy",
            className: "size-20 sm:size-24"
          }), i.jsxs("div", {
            children: [i.jsx("p", {
              className: "font-stamp text-sm uppercase tracking-[0.2em] text-ice",
              children: "Case file · The Frozen Museum Night"
            }), i.jsx("h1", {
              className: "mt-1 font-display text-3xl font-extrabold leading-tight sm:text-4xl",
              children: "Mission map"
            }), i.jsx("p", {
              className: "mt-2 max-w-xl text-parchment/85",
              children: x
            })]
          }), i.jsxs("div", {
            className: "space-y-3",
            children: [i.jsx(ur, {
              value: b,
              max: lt.length,
              label: "Missions finished"
            }), i.jsx(fe, {
              variant: "ghost",
              size: "sm",
              className: "w-full",
              onClick: () => m(),
              children: "📖 Aunt Daisy’s Notes"
            })]
          })]
        })
      }), i.jsxs("div", {
        className: "grid gap-5 md:grid-cols-2",
        children: [lt.map((p, O) => i.jsx(km, {
          m: p,
          delay: O % 2 * 90,
          area: "class"
        }, p.id)), i.jsx(st, {
          delay: 90,
          children: i.jsxs("button", {
            type: "button",
            onClick: () => r("vault"),
            className: xe("panel group flex h-full w-full cursor-pointer flex-col gap-3 p-5 text-left transition-all duration-300 hover:-translate-y-1.5 sm:p-6", H ? "border-ice/60 hover:shadow-[0_30px_60px_-26px_rgba(107,187,224,0.55)]" : "border-dashed opacity-90"),
            children: [i.jsxs("div", {
              className: "flex items-start gap-4",
              children: [i.jsx("span", {
                className: "grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-slate-500 to-slate-800 text-3xl ring-1 ring-gold/50 transition-transform duration-300 group-hover:scale-110",
                children: H ? "🔓" : "🔒"
              }), i.jsxs("div", {
                children: [i.jsx("span", {
                  className: "stamp",
                  children: "Final"
                }), i.jsx("h3", {
                  className: "mt-2 font-display text-xl font-extrabold",
                  children: "The Vault"
                }), i.jsx("p", {
                  className: "text-sm font-bold text-ice",
                  children: "Open any time — your plaque is waiting"
                })]
              })]
            }), i.jsx("p", {
              className: "text-parchment/80",
              children: "The safe with the exhibition plaque — your words, engraved in brass."
            }), i.jsxs("span", {
              className: "mt-auto text-sm font-extrabold text-gold transition-transform group-hover:translate-x-1",
              children: "Open the safe →"
            })]
          })
        })]
      })]
    }) : i.jsxs(i.Fragment, {
      children: [i.jsx(st, {
        children: i.jsxs("section", {
          className: "panel mb-7 grid gap-5 p-5 sm:p-7 md:grid-cols-[1fr_minmax(220px,300px)] md:items-center",
          children: [i.jsxs("div", {
            children: [i.jsx("p", {
              className: "font-stamp text-sm uppercase tracking-[0.2em] text-ice",
              children: "Take-home case files"
            }), i.jsx("h1", {
              className: "mt-1 font-display text-3xl font-extrabold leading-tight sm:text-4xl",
              children: "Homework"
            }), i.jsx("p", {
              className: "mt-2 max-w-xl text-parchment/85",
              children: "Five new tasks — different from the lesson. Do them in any order; everything is saved. Open Aunt Daisy’s Notes whenever you need a hint."
            })]
          }), i.jsxs("div", {
            className: "space-y-3",
            children: [i.jsx(ur, {
              value: A,
              max: Gl.length,
              label: "Tasks finished"
            }), i.jsx(fe, {
              variant: "ghost",
              size: "sm",
              className: "w-full",
              onClick: () => m(),
              children: "📖 Aunt Daisy’s Notes"
            })]
          })]
        })
      }), i.jsxs("div", {
        className: "grid gap-5 md:grid-cols-2",
        children: [Gl.map((p, O) => i.jsx(km, {
          m: p,
          delay: O % 2 * 90,
          area: "hw"
        }, p.id)), i.jsx(st, {
          delay: 90,
          children: i.jsxs("button", {
            type: "button",
            onClick: () => r("results"),
            className: "panel group flex h-full w-full cursor-pointer flex-col justify-center gap-3 border-gold/50 p-5 text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-26px_rgba(240,160,40,0.45)] sm:p-6",
            children: [i.jsx("span", {
              className: "text-4xl transition-transform group-hover:scale-110",
              "aria-hidden": !0,
              children: "🏆"
            }), i.jsx("h3", {
              className: "font-display text-xl font-extrabold",
              children: "My results"
            }), i.jsx("p", {
              className: "text-parchment/80",
              children: "See your points for the lesson and the homework."
            }), i.jsx("span", {
              className: "text-sm font-extrabold text-gold transition-transform group-hover:translate-x-1",
              children: "Open results →"
            })]
          })
        })]
      })]
    })]
  })
}

function Si({
  lit: u,
  active: f,
  onSelect: d,
  className: r,
  decorative: m
}) {
  const b = u.length > 0 && u.every(Boolean);
  return i.jsxs("svg", {
    viewBox: "0 0 200 200",
    className: xe("overflow-visible", b && "anim-glow", r),
    role: m ? void 0 : "img",
    "aria-hidden": m,
    "aria-label": `Snowflake: ${u.filter(Boolean).length} of ${u.length} fragments assembled`,
    children: [i.jsxs("defs", {
      children: [i.jsxs("linearGradient", {
        id: "iceGrad",
        x1: "0",
        y1: "0",
        x2: "0",
        y2: "1",
        children: [i.jsx("stop", {
          offset: "0",
          stopColor: "#ffffff"
        }), i.jsx("stop", {
          offset: "0.5",
          stopColor: "#c4e8f8"
        }), i.jsx("stop", {
          offset: "1",
          stopColor: "#6bbbe0"
        })]
      }), i.jsxs("radialGradient", {
        id: "iceCore",
        children: [i.jsx("stop", {
          offset: "0",
          stopColor: "#ffffff"
        }), i.jsx("stop", {
          offset: "1",
          stopColor: "#9fd8f2"
        })]
      })]
    }), u.map((A, H) => {
      const x = f === H;
      return i.jsxs("g", {
        transform: `rotate(${H*45} 100 100)`,
        role: d ? "button" : void 0,
        tabIndex: d ? 0 : void 0,
        "aria-label": d ? `Fragment ${H+1}${A?" (assembled)":""}` : void 0,
        onClick: d ? () => d(H) : void 0,
        onKeyDown: d ? p => {
          (p.key === "Enter" || p.key === " ") && (p.preventDefault(), d(H))
        } : void 0,
        style: {
          cursor: d ? "pointer" : void 0,
          outline: "none"
        },
        children: [i.jsx("polygon", {
          points: "100,100 88,66 100,12 112,66",
          fill: A ? "url(#iceGrad)" : "rgba(196,232,248,0.06)",
          stroke: x ? "#e8c46e" : A ? "#f2fbff" : "rgba(196,232,248,0.34)",
          strokeWidth: x ? 3 : A ? 1.6 : 1.3,
          strokeDasharray: A ? void 0 : "4 4",
          style: {
            transition: "all .6s ease"
          }
        }), i.jsx("path", {
          d: "M100 62 L84 46 M100 62 L116 46 M100 40 L89 28 M100 40 L111 28",
          fill: "none",
          stroke: A ? "#ffffff" : "rgba(196,232,248,0.3)",
          strokeWidth: A ? 2.4 : 1.4,
          strokeLinecap: "round",
          style: {
            transition: "all .6s ease"
          }
        }), A && i.jsx("circle", {
          cx: "100",
          cy: "12",
          r: "3.2",
          fill: "#fff",
          className: "anim-twinkle"
        })]
      }, H)
    }), i.jsx("circle", {
      cx: "100",
      cy: "100",
      r: "11",
      fill: b ? "url(#iceCore)" : "rgba(196,232,248,0.1)",
      stroke: b ? "#fff" : "rgba(196,232,248,0.4)",
      strokeWidth: "1.6",
      style: {
        transition: "all .8s ease"
      }
    })]
  })
}

function Em({
  m: u
}) {
  const {
    results: f,
    go: d
  } = Ye(), r = f[u.id], m = r && r.max > 0 ? Math.round(r.score / r.max * 100) : 0;
  return i.jsx("li", {
    children: i.jsxs("button", {
      type: "button",
      onClick: () => d(u.id),
      className: "group flex w-full cursor-pointer items-center gap-3 rounded-xl border border-gold/15 bg-white/[0.03] p-3 text-left transition-all hover:-translate-y-0.5 hover:border-gold/50 hover:bg-white/[0.07]",
      children: [i.jsx("span", {
        className: "grid size-10 shrink-0 place-items-center rounded-xl bg-forest text-xl",
        children: u.icon
      }), i.jsxs("span", {
        className: "min-w-0 flex-1",
        children: [i.jsxs("span", {
          className: "flex items-baseline justify-between gap-2",
          children: [i.jsx("span", {
            className: "truncate font-bold",
            children: u.title
          }), i.jsx("span", {
            className: "shrink-0 font-stamp text-sm text-gold",
            children: r ? `${r.score}/${r.max}` : "—"
          })]
        }), i.jsx("span", {
          className: "mt-1.5 block h-2 overflow-hidden rounded-full bg-black/45",
          children: i.jsx("span", {
            className: "block h-full rounded-full bg-gradient-to-r from-ice-deep to-white transition-[width] duration-1000",
            style: {
              width: `${m}%`
            }
          })
        })]
      })]
    })
  })
}

function mb() {
  const {
    results: u,
    go: f,
    requestReset: d,
    openRules: r
  } = Ye(), b = [...lt, ...Gl].filter(L => u[L.id]), A = b.reduce((L, q) => L + u[q.id].score, 0), H = b.reduce((L, q) => L + u[q.id].max, 0), x = H > 0 ? A / H : 0, p = b.length === 0 ? 0 : x >= .85 ? 3 : x >= .55 ? 2 : 1, O = b.length === 0 ? "Rookie Night Guard" : x >= .85 ? "Chief Curator" : x >= .6 ? "Senior Archivist" : "Junior Archivist", y = lt.filter(L => u[L.id]).length, C = Gl.filter(L => u[L.id]).length, N = b.length === 0 ? "No files restored yet. Your first mission is waiting on the map!" : y === lt.length && C === Gl.length ? "The whole archive is thawed and the homework is done. The exhibition will be wonderful — thank you!" : y === lt.length ? "The exhibition is ready! Finish the homework to complete your case file." : "Good progress! A few more files are still frozen — come back to them any time.";
  return i.jsxs("div", {
    className: "anim-screen mx-auto w-full max-w-6xl px-4 pb-20 pt-6 sm:px-6",
    children: [i.jsx(st, {
      children: i.jsxs("section", {
        className: "panel relative overflow-hidden p-6 sm:p-9",
        children: [i.jsx(Si, {
          decorative: !0,
          lit: Array.from({
            length: 8
          }, (L, q) => q < Math.round(x * 8)),
          className: "anim-spin-slow pointer-events-none absolute -right-16 -top-16 size-72 opacity-25"
        }), i.jsxs("div", {
          className: "relative grid gap-6 md:grid-cols-[auto_1fr] md:items-center",
          children: [i.jsx(Pl, {
            who: "daisy",
            className: "size-24 sm:size-28"
          }), i.jsxs("div", {
            children: [i.jsx("p", {
              className: "font-stamp text-sm uppercase tracking-[0.2em] text-ice",
              children: "Case closed? · Results"
            }), i.jsx("h1", {
              className: "mt-1 font-display text-3xl font-extrabold leading-tight sm:text-5xl",
              children: i.jsx("span", {
                className: "gold-text",
                children: O
              })
            }), i.jsx("p", {
              className: "mt-2 max-w-2xl text-lg text-parchment/90",
              children: N
            }), i.jsxs("div", {
              className: "mt-4 flex flex-wrap items-center gap-5",
              children: [i.jsx(uh, {
                count: p
              }), i.jsxs("p", {
                className: "font-display text-3xl font-extrabold",
                children: [A, i.jsxs("span", {
                  className: "text-xl text-parchment/60",
                  children: [" / ", H, " points"]
                })]
              })]
            })]
          })]
        }), y === lt.length && i.jsxs("div", {
          className: "relative mt-6 rounded-2xl border border-gold/50 bg-black/30 p-4 text-center sm:p-5",
          children: [i.jsx("p", {
            className: "font-stamp text-xs uppercase tracking-[0.2em] text-gold",
            children: "Night code"
          }), i.jsx("p", {
            className: "mt-1 font-display text-3xl font-extrabold tracking-wide text-gold sm:text-4xl",
            children: FM_CODE
          }), i.jsx("p", {
            className: "mt-2 text-sm text-parchment/75",
            children: "Покажи этот код учительнице, когда все пять миссий класса готовы."
          })]
        }), i.jsxs("div", {
          className: "relative mt-4 rounded-2xl border border-ice/30 bg-ice/5 p-4 sm:p-5",
          children: [i.jsx("p", {
            className: "font-stamp text-xs uppercase tracking-[0.2em] text-ice",
            children: "Рефлексия"
          }), i.jsx("p", {
            className: "mt-2 text-parchment/90",
            children: "Что получилось лучше всего? Где было трудно: there was, there were или короткие ответы? Что ты запомнишь про любимые пещеры Эллы, Фло и Люка?"
          })]
        })]
      })
    }), i.jsxs("div", {
      className: "mt-6 grid gap-6 md:grid-cols-2",
      children: [i.jsx(st, {
        children: i.jsxs("section", {
          className: "panel h-full p-5 sm:p-6",
          children: [i.jsxs("div", {
            className: "mb-4 flex items-center justify-between",
            children: [i.jsx("h2", {
              className: "font-display text-2xl font-extrabold",
              children: "In class"
            }), i.jsxs("span", {
              className: "chip",
              children: [y, "/", lt.length]
            })]
          }), i.jsx("ul", {
            className: "space-y-2.5",
            children: lt.map(L => i.jsx(Em, {
              m: L
            }, L.id))
          })]
        })
      }), i.jsx(st, {
        delay: 100,
        children: i.jsxs("section", {
          className: "panel h-full p-5 sm:p-6",
          children: [i.jsxs("div", {
            className: "mb-4 flex items-center justify-between",
            children: [i.jsx("h2", {
              className: "font-display text-2xl font-extrabold",
              children: "Homework"
            }), i.jsxs("span", {
              className: "chip",
              children: [C, "/", Gl.length]
            })]
          }), i.jsx("ul", {
            className: "space-y-2.5",
            children: Gl.map(L => i.jsx(Em, {
              m: L
            }, L.id))
          })]
        })
      })]
    }), i.jsxs(st, {
      children: [i.jsxs("div", {
        className: "mt-8 flex flex-wrap items-center justify-center gap-3",
        children: [i.jsx(fe, {
          variant: "ghost",
          size: "lg",
          onClick: () => f("hub"),
          children: "← Mission map"
        }), i.jsx(fe, {
          variant: "ghost",
          size: "lg",
          onClick: () => f("hw"),
          children: "Homework"
        }), i.jsx(fe, {
          variant: "ice",
          size: "lg",
          onClick: () => r(),
          children: "📖 Notes"
        }), i.jsx(fe, {
          size: "lg",
          onClick: d,
          children: "↺ Начать заново"
        })]
      }), i.jsx("p", {
        className: "mt-3 text-center text-sm text-parchment/60",
        children: "«Начать заново» стирает весь прогресс на этом устройстве и возвращает на стартовый экран."
      })]
    })]
  })
}

function rh({
  title: u,
  text: f,
  className: d,
  placeholder: r = "Your plaque text will appear here…"
}) {
  const m = f.trim().length > 0;
  return i.jsxs("div", {
    className: xe("plaque", d),
    children: [i.jsx("p", {
      className: "font-stamp text-[0.7rem] uppercase tracking-[0.3em] text-[#5b3d0e]/80",
      children: "The Frozen Museum · Hall of Caves"
    }), i.jsx("h3", {
      className: "plaque-title mt-2",
      children: u.trim() || "The Cave of Ice and Fire"
    }), i.jsx("div", {
      className: "mx-auto my-3 h-px w-2/3 bg-gradient-to-r from-transparent via-[#5b3d0e]/60 to-transparent"
    }), i.jsx("p", {
      className: xe("plaque-text whitespace-pre-line text-[0.98rem] sm:text-[1.05rem]", !m && "italic opacity-60"),
      children: m ? f.trim() : r
    }), i.jsx("p", {
      className: "mt-3 text-sm",
      "aria-hidden": !0,
      children: "❄ ✦ ❄"
    })]
  })
}
const un = u => u.toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, " ").trim(),
  hb = u => un(u).replace(/[.!?]+$/g, "").replace(/\bwasnt\b/g, "wasn't").replace(/\bwerent\b/g, "weren't").trim();

function pb(u) {
  return (u.match(/[^.!?\n]+[.!?]*/g) ?? []).map(d => d.trim()).filter(d => /[a-z]{2,}/i.test(d) && d.split(/\s+/).length >= 3)
}
const oh = u => /\bthere (was|wasn't|wasnt)\b/.test(un(u)),
  fh = u => /\bthere (were|weren't|werent)\b/.test(un(u)),
  gb = u => /\bthere (wasn't|wasnt|weren't|werent)\b/.test(un(u)),
  dh = u => /\b(was|were) there\b/.test(un(u)),
  xb = u => oh(u) || fh(u) || dh(u);

function bb(u) {
  const f = un(u);
  return /\bthere were (a|an|one)\b/.test(f) ? "One thing → “there was”." : /\bthere was (two|three|four|five|six|some|many|lots|several)\b/.test(f) ? "Many things → “there were”." : /\bwere there (a|an)\b/.test(f) ? "One thing → “Was there a…?”" : /\bwas there (two|three|four|five|six|some|many)\b/.test(f) ? "Many things → “Were there…?”" : /\bthere weren't (a|an)\b/.test(f) ? "One thing → “there wasn’t”." : /\bthere (is|are)\b/.test(f) ? "We are in the past — use was / were." : null
}

function Hi(u) {
  const f = pb(u),
    d = [];
  let r = 0;
  for (const m of f) {
    xb(m) && r++;
    const b = bb(m);
    b && d.push({
      sentence: m,
      msg: b
    })
  }
  return {
    sentences: f,
    target: r,
    hasWas: f.some(oh),
    hasWere: f.some(fh),
    hasNeg: f.some(gb),
    hasQ: f.some(dh),
    warnings: d
  }
}

function Xi(u, f, d) {
  const r = u ?? {
    wrong: [],
    pts: null
  };
  if (r.pts !== null) return r;
  if (f === d) return {
    wrong: r.wrong,
    pts: r.wrong.length === 0 ? 2 : 1
  };
  const m = [...r.wrong, f];
  return {
    wrong: m,
    pts: m.length >= 2 ? 0 : null
  }
}
const Ci = (u, f) => f.reduce((d, r) => d + (u[r]?.pts ?? 0), 0),
  Ui = (u, f) => f.filter(d => u[d]?.pts !== null && u[d]?.pts !== void 0).length;

function mh({
  word: u
}) {
  return i.jsx("span", {
    className: xe("gap", u && "gap-filled"),
    children: u ?? "   "
  })
}

function Mi({
  index: u,
  prompt: f,
  options: d,
  correct: r,
  state: m,
  onPick: b,
  hint: A,
  why: H,
  ruleId: x,
  evidence: p,
  footer: O,
  cols: y = 2
}) {
  const C = m?.wrong.length ?? 0,
    N = m?.pts !== null && m?.pts !== void 0,
    L = m?.pts ?? null;
  return i.jsxs("article", {
    className: "panel p-5 sm:p-6",
    children: [i.jsxs("div", {
      className: "flex items-start gap-3",
      children: [u !== void 0 && i.jsxs("span", {
        className: "stamp mt-1.5 shrink-0",
        children: ["Q", u]
      }), i.jsx("h3", {
        className: "font-display text-xl font-bold leading-snug sm:text-2xl",
        children: f
      })]
    }), i.jsx("div", {
      className: xe("mt-4 grid gap-2.5", y === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"),
      children: d.map(q => {
        const ee = m?.wrong.includes(q) ?? !1,
          D = N && q === r;
        return i.jsxs("button", {
          type: "button",
          disabled: N || ee,
          onClick: () => b(q),
          className: xe("opt", ee && "opt-wrong", D && "opt-right"),
          children: [i.jsx("span", {
            "aria-hidden": !0,
            className: "text-lg",
            children: D ? "✅" : ee ? "✖" : "○"
          }), q]
        }, q)
      })
    }), i.jsxs("div", {
      className: "mt-4 space-y-3",
      "aria-live": "polite",
      children: [!N && C === 1 && i.jsxs(Ee, {
        tone: "warn",
        ruleId: x,
        children: ["Not quite — and that’s fine! Try once more. ", A]
      }), N && L === 2 && i.jsxs(Ee, {
        tone: "good",
        children: ["Spot on! First try. ", H]
      }), N && L === 1 && i.jsxs(Ee, {
        tone: "good",
        children: ["You found it on the second try — that counts! ", H]
      }), N && L === 0 && i.jsxs(Ee, {
        tone: "info",
        ruleId: x,
        children: ["No worries. The answer is “", r, "” ", H]
      }), N && p && i.jsxs("div", {
        className: "rounded-xl border border-gold/25 bg-black/30 p-3 text-sm text-parchment/90",
        children: [i.jsx("span", {
          className: "font-stamp text-xs uppercase tracking-widest text-gold",
          children: "Evidence · "
        }), p]
      }), N && O]
    })]
  })
}

function vb(u, f) {
  return u.trim() ? /\s$/.test(u) ? u + f : u + " " + f : f
}

function hr({
  value: u,
  onChange: f,
  starters: d,
  placeholder: r,
  rows: m = 7,
  label: b,
  disabled: A
}) {
  const H = ae.useRef(null);
  return i.jsxs("div", {
    children: [i.jsx("label", {
      className: "mb-2 block text-sm font-bold text-parchment/85",
      htmlFor: b,
      children: b
    }), i.jsx("textarea", {
      id: b,
      ref: H,
      rows: m,
      value: u,
      disabled: A,
      onChange: x => f(x.target.value),
      placeholder: r,
      className: "field resize-y font-medium",
      spellCheck: !1
    }), i.jsx("div", {
      className: "mt-3 flex flex-wrap gap-2",
      "aria-label": "Sentence starters",
      children: d.map(x => i.jsxs("button", {
        type: "button",
        disabled: A,
        onClick: () => {
          f(vb(u, x)), H.current?.focus()
        },
        className: "cursor-pointer rounded-full border border-ice/40 bg-ice/10 px-3 py-1.5 text-sm font-semibold text-ice transition-all hover:-translate-y-0.5 hover:bg-ice/20 hover:text-white disabled:cursor-not-allowed disabled:opacity-40",
        children: ["+ ", x, "…"]
      }, x))
    })]
  })
}

function hh({
  a: u
}) {
  const f = [{
    ok: u.hasWas,
    label: "there was"
  }, {
    ok: u.hasWere,
    label: "there were"
  }, {
    ok: u.hasNeg,
    label: "wasn’t / weren’t"
  }];
  return i.jsx("div", {
    className: "flex flex-wrap gap-2",
    "aria-label": "Grammar used",
    children: f.map(d => i.jsxs("span", {
      className: xe("chip transition-all", d.ok ? "border-emerald-400/60 bg-emerald-400/15 text-emerald-200" : "opacity-60"),
      children: [d.ok ? "✓" : "○", " ", d.label]
    }, d.label))
  })
}

function ph({
  count: u,
  min: f,
  max: d
}) {
  const r = u >= f;
  return i.jsxs("div", {
    className: "flex items-center gap-3",
    children: [i.jsx("div", {
      className: "flex gap-1.5",
      "aria-hidden": !0,
      children: Array.from({
        length: d
      }).map((m, b) => i.jsx("span", {
        className: xe("size-3.5 rounded-full border transition-all duration-300", b < u ? "scale-110 border-ice bg-ice shadow-[0_0_10px_rgba(196,232,248,.9)]" : "border-gold/40 bg-black/30")
      }, b))
    }), i.jsxs("p", {
      className: "text-sm font-bold",
      children: [i.jsx("span", {
        className: r ? "text-emerald-300" : "text-gold",
        children: u
      }), i.jsxs("span", {
        className: "text-parchment/70",
        children: [" ", "/ ", f, "–", d, " sentences"]
      })]
    })]
  })
}
const Lt = [{
    id: "g1",
    pre: "There",
    post: "a big fire in the middle of the cave.",
    options: ["was", "were", "wasn’t"],
    correct: "was",
    hint: "One fire — one or many?",
    why: "One fire → was."
  }, {
    id: "g2",
    pre: "There",
    post: "colourful paintings on the wall.",
    options: ["was", "were", "weren’t"],
    correct: "were",
    hint: "Paintings — that’s many things.",
    why: "Many paintings → were."
  }, {
    id: "g3",
    pre: "There",
    post: "any bowls on the floor.",
    options: ["wasn’t", "weren’t", "were"],
    correct: "weren’t",
    hint: "“any bowls” is a negative sentence with many things.",
    why: "No bowls (many things) → weren’t."
  }, {
    id: "g4",
    pre: "",
    post: "there a bone flute next to the fire?",
    options: ["Was", "Were"],
    correct: "Was",
    hint: "A bone flute — one thing.",
    why: "One flute → Was there…?"
  }, {
    id: "g5",
    pre: "Were there any stone tools? — Yes, there",
    post: ".",
    options: ["was", "were", "weren’t"],
    correct: "were",
    hint: "The question starts with Were, and the answer is yes.",
    why: "Yes + many things → Yes, there were."
  }, {
    id: "g6",
    pre: "There",
    post: "a necklace in this cave. It was in the next one.",
    options: ["wasn’t", "weren’t", "were"],
    correct: "wasn’t",
    hint: "The necklace was somewhere else.",
    why: "No necklace here → there wasn’t."
  }, {
    id: "g7",
    pre: "There",
    post: "a small stone sculpture of a bear.",
    options: ["was", "were", "wasn’t"],
    correct: "was",
    hint: "One sculpture.",
    why: "One sculpture → was."
  }, {
    id: "g8",
    pre: "There",
    post: "lots of animal bones in the cave.",
    options: ["was", "were", "wasn’t"],
    correct: "were",
    hint: "Lots of bones — many things.",
    why: "Lots of bones → were."
  }],
  Om = Lt.map(u => u.id);
Lt.forEach(u => u.options = fmShuffle(u.options.slice()));
const _LtOpts = () => Lt.forEach(u => u.options = fmShuffle(u.options.slice()));
const   yb = ["In the middle of the cave, there was", "On the wall, there were", "Next to the fire, there was", "On the floor, there were", "There wasn’t", "There weren’t any"],
  rr = {
    frag: {},
    cur: 0,
    opened: !1,
    title: "",
    text: ""
  };

function wb() {
  const {
    results: u,
    complete: f,
    uncomplete: d
  } = Ye(), [r, m] = Tt("m5", rr), b = Ui(r.frag, Om), A = Ci(r.frag, Om), H = b === Lt.length, x = Lt.map(M => r.frag[M.id]?.pts !== null && r.frag[M.id]?.pts !== void 0), p = Lt[r.cur] ?? Lt[0], O = r.frag[p.id], y = x[r.cur], C = Hi(r.text), N = C.sentences.length >= 5 && C.target >= 4, L = (C.sentences.length >= 5 ? 2 : 0) + (C.hasWas && C.hasWere ? 2 : 0) + (C.hasNeg ? 2 : 0), q = !!u.m5;
  ae.useEffect(() => {
    (r.cur < 0 || r.cur >= Lt.length) && m(M => ({
      ...M,
      cur: 0
    }))
  }, [r.cur, m]);
  const ee = () => {
      for (let M = 1; M <= Lt.length; M++) {
        const Y = (r.cur + M) % Lt.length;
        if (!x[Y]) return Y
      }
      return -1
    },
    D = M => m(Y => ({
      ...Y,
      frag: {
        ...Y.frag,
        [p.id]: Xi(Y.frag[p.id], M, p.correct)
      }
    })),
    K = () => {
      _LtOpts(), m(rr), d("m5")
    },
    P = (() => {
      const M = C.sentences.length;
      return M === 0 ? {
        tone: "info",
        text: "Tap a starter below or write your own. Say what was in the cave — and what wasn’t."
      } : M < 5 ? {
        tone: "info",
        text: `Nice start! Write ${5-M} more sentence${5-M>1?"s":""} for the plaque.`
      } : C.warnings.length > 0 ? {
        tone: "warn",
        text: `Check this one: “${C.warnings[0].sentence}” — ${C.warnings[0].msg}`
      } : C.target < 4 ? {
        tone: "warn",
        text: `Use there was / there were in at least 4 sentences (now: ${C.target}). A plaque describes what was in the cave.`
      } : M > 6 ? {
        tone: "good",
        text: "Great text! A plaque should be short — 5 or 6 sentences are enough, but you can keep it."
      } : {
        tone: "good",
        text: "Excellent plaque! Press the button to lock it into the safe."
      }
    })();
  return i.jsxs(Gt, {
    no: 5,
    tag: "Ice Fragments · Writing",
    title: "The Exhibition Plaque",
    intro: r.opened ? i.jsxs(i.Fragment, {
      children: ["The snowflake is complete and the safe is open! Write ", i.jsx("b", {
        children: "5–6 sentences"
      }), " for the exhibition plaque. Use", " ", i.jsx("b", {
        children: "there was"
      }), ", ", i.jsx("b", {
        children: "there were"
      }), " and at least one negative."]
    }) : i.jsxs(i.Fragment, {
      children: ["The safe has a snowflake lock made of ", i.jsx("b", {
        children: "8 ice fragments"
      }), ". Each fragment melts into place when you choose the right word. Complete the snowflake to open the safe!"]
    }),
    progress: {
      value: b,
      max: Lt.length,
      label: "Ice fragments"
    },
    children: [r.opened ? i.jsxs(i.Fragment, {
      children: [i.jsxs("div", {
        className: "panel-soft mb-6 flex items-center gap-4 p-3 sm:p-4",
        children: [i.jsx(Si, {
          lit: x,
          decorative: !0,
          className: "size-16 shrink-0"
        }), i.jsxs("p", {
          className: "flex-1 font-bold",
          children: ["❄ All 8 ice fragments assembled ", i.jsxs("span", {
            className: "text-parchment/60",
            children: ["· ", A, "/16 points"]
          })]
        }), i.jsx(fe, {
          variant: "ghost",
          size: "sm",
          onClick: () => m(M => ({
            ...M,
            opened: !1
          })),
          children: "Review"
        })]
      }), i.jsxs("div", {
        className: "grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-start",
        children: [i.jsxs("section", {
          className: "panel space-y-5 p-5 sm:p-7",
          "aria-label": "Write the plaque",
          children: [i.jsxs("div", {
            children: [i.jsx("label", {
              htmlFor: "plaque-title",
              className: "mb-2 block text-sm font-bold text-parchment/85",
              children: "1. Name the cave"
            }), i.jsx("input", {
              id: "plaque-title",
              className: "field font-display text-lg font-bold",
              maxLength: 48,
              value: r.title,
              onChange: M => m(Y => ({
                ...Y,
                title: M.target.value
              })),
              placeholder: "e.g. The Cave of Fire and Ice"
            })]
          }), i.jsx(hr, {
            label: "2. Write 5–6 sentences for the plaque",
            value: r.text,
            onChange: M => m(Y => ({
              ...Y,
              text: M
            })),
            starters: yb,
            placeholder: "In the middle of the cave, there was a big fire. On the wall, there were …",
            rows: 8
          }), i.jsxs("div", {
            className: "space-y-3 rounded-2xl border border-gold/20 bg-black/25 p-4",
            children: [i.jsx(ph, {
              count: C.sentences.length,
              min: 5,
              max: 6
            }), i.jsx(hh, {
              a: C
            })]
          }), i.jsx(Ee, {
            tone: P.tone,
            ruleId: P.tone === "warn" ? "mistakes" : "describe",
            children: P.text
          }), !q && i.jsx(fe, {
            size: "lg",
            className: "w-full",
            disabled: !N,
            onClick: () => f("m5", A + L, 22),
            children: N ? "Lock the plaque into the safe →" : "Write 5 sentences to continue"
          })]
        }), i.jsxs("aside", {
          className: "space-y-3 lg:sticky lg:top-24",
          children: [i.jsx("p", {
            className: "font-stamp text-xs uppercase tracking-[0.2em] text-gold",
            children: "Live preview"
          }), i.jsx(rh, {
            title: r.title,
            text: r.text
          })]
        })]
      })]
    }) : i.jsxs("div", {
      className: "grid gap-6 lg:grid-cols-[minmax(260px,420px)_1fr] lg:items-start",
      children: [i.jsxs("aside", {
        className: "panel flex flex-col items-center gap-4 p-5 sm:p-7 lg:sticky lg:top-24",
        children: [i.jsx(Si, {
          lit: x,
          active: H ? void 0 : r.cur,
          onSelect: M => m(Y => ({
            ...Y,
            cur: M
          })),
          className: "w-full max-w-[340px]"
        }), i.jsxs("p", {
          className: "font-stamp text-lg tracking-[0.2em] text-ice",
          children: ["ICE FRAGMENTS ", b, "/", Lt.length]
        }), i.jsx("div", {
          className: "flex flex-wrap justify-center gap-2",
          "aria-label": "Fragments",
          children: Lt.map((M, Y) => i.jsx("button", {
            type: "button",
            onClick: () => m(ce => ({
              ...ce,
              cur: Y
            })),
            "aria-label": `Fragment ${Y+1}${x[Y]?" (assembled)":""}`,
            "aria-current": r.cur === Y,
            className: xe("grid size-10 cursor-pointer place-items-center rounded-full border-2 font-extrabold transition-all hover:-translate-y-0.5", x[Y] ? "border-ice bg-ice text-ink shadow-[0_0_14px_rgba(196,232,248,0.8)]" : "border-gold/40 bg-black/30 hover:border-gold", r.cur === Y && "ring-2 ring-gold ring-offset-2 ring-offset-cave"),
            children: x[Y] ? "✓" : Y + 1
          }, M.id))
        })]
      }), i.jsxs("div", {
        className: "space-y-5",
        children: [H ? i.jsxs("div", {
          className: "panel anim-pop relative overflow-hidden border-ice/60 p-6 text-center sm:p-9",
          children: [i.jsx("div", {
            "aria-hidden": !0,
            className: "pointer-events-none absolute left-1/2 top-0 size-64 -translate-x-1/2 rounded-full bg-ice/20 blur-3xl"
          }), i.jsx("p", {
            className: "relative text-5xl",
            "aria-hidden": !0,
            children: "❄️🔓"
          }), i.jsx("h2", {
            className: "relative mt-3 font-display text-3xl font-extrabold",
            children: "The snowflake is complete!"
          }), i.jsx("p", {
            className: "relative mx-auto mt-2 max-w-lg text-parchment/85",
            children: "Click! The ice lock melts and the heavy safe door starts to move. Inside is an empty plaque — it’s waiting for your words."
          }), i.jsx(fe, {
            size: "lg",
            className: "relative mt-5",
            onClick: () => m(M => ({
              ...M,
              opened: !0
            })),
            children: "Open the safe →"
          })]
        }) : i.jsx(Mi, {
          index: r.cur + 1,
          cols: p.options.length > 2 ? 3 : 2,
          prompt: i.jsxs("span", {
            children: [p.pre && i.jsxs(i.Fragment, {
              children: [p.pre, " "]
            }), i.jsx(mh, {
              word: y ? p.correct : void 0
            }), " ", p.post]
          }),
          options: p.options,
          correct: p.correct,
          state: O,
          onPick: D,
          hint: p.hint,
          why: p.why,
          ruleId: "was",
          footer: ee() !== -1 && i.jsx(fe, {
            variant: "ice",
            size: "sm",
            onClick: () => m(M => ({
              ...M,
              cur: ee()
            })),
            children: "Next fragment →"
          })
        }, p.id), !H && !y && i.jsx(Ee, {
          ruleId: "was",
          children: "Choose the word that fits the gap. You can pick any fragment on the snowflake — they melt in any order."
        })]
      })]
    }), q && i.jsx(Pt, {
      id: "m5",
      score: u.m5.score,
      max: u.m5.max,
      message: "The plaque is ready, and the safe is waiting. Go and see your words engraved in brass!",
      onReplay: K
    })]
  })
}

function Ab() {
  const {
    results: u,
    go: f
  } = Ye(), d = !!u.m5, r = Wm("m5", rr), [m, b] = ae.useState(!1);
  ae.useEffect(() => {
    if (!d) return;
    const p = window.setTimeout(() => b(!0), 800);
    return () => window.clearTimeout(p)
  }, [d]);
  const A = lt.filter(p => u[p.id]),
    H = A.reduce((p, O) => p + u[O.id].score, 0),
    x = A.reduce((p, O) => p + u[O.id].max, 0);
  return i.jsxs("section", {
    className: "anim-screen mx-auto w-full max-w-4xl px-4 pb-24 pt-5 sm:px-6",
    children: [i.jsxs("div", {
      className: "mb-4 flex flex-wrap items-center gap-3",
      children: [i.jsx(fe, {
        variant: "ghost",
        size: "sm",
        onClick: () => f("hub"),
        children: "← Mission map"
      }), i.jsx("span", {
        className: "stamp",
        children: "Final · The Vault"
      })]
    }), i.jsxs("header", {
      className: "mb-6 text-center",
      children: [i.jsx("h1", {
        className: "font-display text-4xl font-extrabold sm:text-5xl",
        children: i.jsx("span", {
          className: "gold-text",
          children: d ? "The exhibition is open!" : "The Vault"
        })
      }), i.jsx("p", {
        className: "mx-auto mt-2 max-w-xl text-parchment/80",
        children: d ? "The snowflake lock melted and the safe is open. Here is the plaque you wrote." : "The safe is closed by a snowflake lock. Finish Mission 5 to open it."
      })]
    }), i.jsxs("div", {
      className: "safe",
      children: [i.jsx("div", {
        className: "safe-inside grid min-h-[360px] place-items-center p-5 sm:min-h-[440px] sm:p-12",
        children: d ? i.jsx(rh, {
          className: "w-full max-w-xl",
          title: r.title,
          text: r.text
        }) : i.jsx("p", {
          className: "font-stamp text-sm uppercase tracking-[0.3em] text-parchment/50",
          children: "Empty"
        })
      }), i.jsx("div", {
        className: "safe-door",
        "data-open": m,
        "aria-hidden": !0,
        children: i.jsxs("div", {
          className: "flex flex-col items-center gap-5",
          children: [i.jsx("div", {
            className: "dial",
            children: i.jsx(Si, {
              decorative: !0,
              lit: Array.from({
                length: 8
              }, () => d),
              className: "absolute inset-[17%] size-[66%]"
            })
          }), i.jsx("p", {
            className: "font-stamp text-xs uppercase tracking-[0.35em] text-gold sm:text-sm",
            children: "Frozen Museum Archive"
          })]
        })
      })]
    }), d ? i.jsx(st, {
      className: "mt-8",
      children: i.jsxs("div", {
        className: "space-y-5",
        children: [i.jsx(Ee, {
          tone: "good",
          children: "It’s perfect! Every visitor will know what was — and what wasn’t — in the cave. The archive is thawed and the exhibition opens tomorrow. Thank you, night assistant!"
        }), i.jsxs("div", {
          className: "panel flex flex-col items-center gap-4 p-6 text-center sm:flex-row sm:text-left",
          children: [i.jsxs("div", {
            className: "flex-1",
            children: [i.jsx("p", {
              className: "stamp",
              children: "Class score"
            }), i.jsxs("p", {
              className: "mt-2 font-display text-3xl font-extrabold",
              children: [H, " ", i.jsxs("span", {
                className: "text-xl text-parchment/60",
                children: ["/ ", x, " points"]
              })]
            }), i.jsxs("p", {
              className: "text-parchment/75",
              children: [A.length, " of ", lt.length, " missions finished"]
            })]
          }), i.jsxs("div", {
            className: "flex flex-wrap justify-center gap-3",
            children: [i.jsx(fe, {
              variant: "ghost",
              onClick: () => f("m5"),
              children: "✎ Edit the plaque"
            }), i.jsx(fe, {
              variant: "ice",
              onClick: () => f("results"),
              children: "🏆 Results"
            }), i.jsx(fe, {
              onClick: () => f("hw"),
              children: "Homework →"
            })]
          })]
        })]
      })
    }) : i.jsx("div", {
      className: "mt-8 flex justify-center",
      children: i.jsx(fe, {
        size: "lg",
        onClick: () => f("m5"),
        children: "Go to Mission 5 →"
      })
    })]
  })
}
const bl = {
    ella: {
      name: "Ella",
      color: "#a3333b",
      cuff: "Paintings, bowls, a sculpture",
      clue: "There was a painting of a fire on the wall and some prehistoric animals too. There were bowls, and there was a sculpture too."
    },
    flo: {
      name: "Flo",
      color: "#1f6b48",
      cuff: "Instruments, knives, a sculpture",
      clue: "There were some amazing musical instruments. There wasn’t a fire. There were some knives, and there was a sculpture made of stone."
    },
    luke: {
      name: "Luke",
      color: "#223466",
      cuff: "A necklace and instruments",
      clue: "There wasn’t a sculpture. But there was a necklace. There were musical instruments, and there was a painting of a fire and prehistoric animals."
    }
  },
  xl = [{
    id: "ella-firepaint",
    emoji: "🔥",
    text: "a painting of a fire on the wall",
    to: "ella"
  }, {
    id: "ella-animals",
    emoji: "🦣",
    text: "prehistoric animals (in a painting)",
    to: "ella"
  }, {
    id: "ella-bowls",
    emoji: "🥣",
    text: "bowls",
    to: "ella"
  }, {
    id: "ella-sculpt",
    emoji: "🗿",
    text: "a sculpture too",
    to: "ella"
  }, {
    id: "flo-music",
    emoji: "🎶",
    text: "amazing musical instruments",
    to: "flo"
  }, {
    id: "flo-nofire",
    emoji: "🚫",
    text: "there wasn’t a fire",
    to: "flo"
  }, {
    id: "flo-knives",
    emoji: "🔪",
    text: "some knives",
    to: "flo"
  }, {
    id: "flo-sculpt",
    emoji: "🪨",
    text: "a sculpture made of stone",
    to: "flo"
  }, {
    id: "luke-nosculpt",
    emoji: "❌",
    text: "there wasn’t a sculpture",
    to: "luke"
  }, {
    id: "luke-neck",
    emoji: "📿",
    text: "a necklace",
    to: "luke"
  }, {
    id: "luke-music",
    emoji: "🎵",
    text: "musical instruments",
    to: "luke"
  }, {
    id: "luke-paint",
    emoji: "🎨",
    text: "a painting of a fire and animals",
    to: "luke"
  }],
  Dm = {
    placed: {},
    tries: {},
    pts: {},
    order: null
  };

function Nb({
  id: u
}) {
  const f = bl[u];
  return i.jsxs("svg", {
    viewBox: "0 0 120 150",
    className: "h-32 w-auto drop-shadow-[0_10px_14px_rgba(0,0,0,0.55)] sm:h-36",
    "aria-hidden": !0,
    children: [i.jsx("path", {
      d: "M44 14 C44 2 76 2 76 14",
      fill: "none",
      stroke: "#e8c46e",
      strokeWidth: "3",
      strokeLinecap: "round"
    }), i.jsx("path", {
      d: "M34 26 H86 V80 Q86 92 74 99 L42 120 Q26 134 12 122 Q2 110 16 102 L34 90 Z",
      fill: f.color,
      stroke: "rgba(255,255,255,0.28)",
      strokeWidth: "1.5"
    }), i.jsx("path", {
      d: "M40 34 H80 V80 Q80 88 70 94 L40 112",
      fill: "none",
      stroke: "rgba(255,255,255,0.28)",
      strokeWidth: "1.4",
      strokeDasharray: "3 4"
    }), i.jsx("rect", {
      x: "26",
      y: "14",
      width: "68",
      height: "24",
      rx: "12",
      fill: "#fff7e6"
    }), [34, 46, 58, 70, 82].map(d => i.jsx("circle", {
      cx: d,
      cy: "26",
      r: "6",
      fill: "#f3e6c8"
    }, d)), i.jsx("text", {
      x: "60",
      y: "66",
      textAnchor: "middle",
      fontFamily: "'Playfair Display Variable', Georgia, serif",
      fontWeight: "800",
      fontSize: "17",
      fill: "#fff3d0",
      children: f.name
    }), i.jsx("text", {
      x: "60",
      y: "86",
      textAnchor: "middle",
      fontSize: "14",
      fill: "#fff3d0",
      opacity: "0.85",
      children: "❄"
    })]
  })
}

function jb() {
  const {
    results: u,
    complete: f,
    uncomplete: d
  } = Ye(), [r, m] = Tt("m1", Dm), [b, A] = ae.useState(null), [H, x] = ae.useState(null), [p, O] = ae.useState(null), y = Object.keys(r.placed).length, C = xl.reduce((K, P) => K + (r.pts[P.id] ?? 0), 0), N = (r.order && r.order.length === xl.length ? r.order.map(K => xl.find(P => P.id === K)).filter(Boolean) : xl).filter(K => !r.placed[K.id]);
  ae.useEffect(() => {
    m(K => K.order && K.order.length === xl.length ? K : {
      ...K,
      order: fmShuffle(xl.map(P => P.id))
    })
  }, []), ae.useEffect(() => {
    y === xl.length && !u.m1 && f("m1", C, xl.length * 2)
  }, [y, u.m1, f, C]), ae.useEffect(() => {
    if (!H) return;
    const K = window.setTimeout(() => x(null), 550);
    return () => window.clearTimeout(K)
  }, [H]);
  const L = (K, P, M, Y) => {
      m(ce => ({
        placed: {
          ...ce.placed,
          [K.id]: K.to
        },
        tries: {
          ...ce.tries,
          [K.id]: Y
        },
        pts: {
          ...ce.pts,
          [K.id]: M
        }
      })), A(null)
    },
    q = (K, P) => {
      if (!K) {
        O({
          tone: "info",
          text: "First tap a card — then tap the stocking where it belongs. You can also drag it."
        });
        return
      }
      const M = xl.find(te => te.id === K);
      if (!M || r.placed[M.id]) return;
      const Y = r.tries[M.id] ?? 0;
      if (M.to === P) {
        L(M, P, Y === 0 ? 2 : 1, Y), O({
          tone: "good",
          text: Y === 0 ? `Yes! “${M.text}” was in ${bl[P].name}’s cave.` : `Got it! “${M.text}” belongs to ${bl[P].name}.`
        });
        return
      }
      x(P);
      const ce = Y + 1;
      ce >= 2 ? (L(M, M.to, 0, ce), O({
        tone: "info",
        text: `No worries — I’ll hang it for you. “${M.text}” goes to ${bl[M.to].name}: “${bl[M.to].clue}”`
      })) : (m(te => ({
        ...te,
        tries: {
          ...te.tries,
          [M.id]: ce
        }
      })), O({
        tone: "warn",
        text: `Hmm, not this one. Read ${bl[P].name}’s tag again: “${bl[P].clue}” Does “${M.text}” fit? Try another stocking.`
      }))
    },
    ee = () => {
      m({
        ...Dm,
        order: fmShuffle(xl.map(K => K.id))
      }), A(null), O(null), d("m1")
    },
    D = y === xl.length;
  return i.jsxs(Gt, {
    no: 1,
    tag: "Vocabulary · Reading",
    title: "The Three Stockings",
    intro: i.jsxs(i.Fragment, {
      children: ["Aunt Daisy hung three stockings by the fireplace and left a ", i.jsx("b", {
        children: "clue tag"
      }), " on each one. Read the tags, then hang every cave card in the right stocking: ", i.jsx("b", {
        children: "Ella"
      }), ", ", i.jsx("b", {
        children: "Flo"
      }), " or ", i.jsx("b", {
        children: "Luke"
      }), "."]
    }),
    progress: {
      value: y,
      max: xl.length,
      label: "Cards in stockings"
    },
    children: [i.jsx("section", {
      className: "relative overflow-hidden rounded-[26px] border border-gold/40 p-3 shadow-[0_30px_70px_-34px_rgba(0,0,0,0.95)] sm:p-6",
      style: {
        backgroundImage: `linear-gradient(rgba(15,10,7,.5), rgba(15,10,7,.86)), url(${mt.fireplace})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      },
      children: i.jsx("div", {
        className: "grid gap-4 md:grid-cols-3",
        children: Object.keys(bl).map(K => {
          const P = bl[K],
            M = xl.filter(Y => r.placed[Y.id] === K);
          return i.jsxs("div", {
            onClick: () => q(b, K),
            onDragOver: Y => Y.preventDefault(),
            onDrop: Y => {
              Y.preventDefault(), q(Y.dataTransfer.getData("text/plain") || b, K)
            },
            className: xe("panel flex flex-col items-center gap-3 p-4 text-center transition-all duration-300", b && "cursor-pointer hover:-translate-y-1 hover:border-ice hover:shadow-[0_0_0_3px_rgba(127,208,242,0.5)]", H === K && "anim-shake"),
            children: [i.jsx("button", {
              type: "button",
              "aria-label": `${P.name}’s stocking: ${P.cuff}. ${M.length} cards inside.`,
              className: "cursor-pointer",
              children: i.jsx(Nb, {
                id: K
              })
            }), i.jsxs("p", {
              className: "parchment rounded-xl px-3 py-2 text-sm font-semibold italic leading-snug",
              children: [i.jsx("span", {
                className: "font-stamp not-italic text-[0.68rem] uppercase tracking-widest text-gold-deep",
                children: "Tag · "
              }), "“", P.clue, "”"]
            }), i.jsx("ul", {
              className: "flex min-h-[2.75rem] flex-wrap justify-center gap-1.5",
              "aria-label": `Cards in ${P.name}’s stocking`,
              children: M.map(Y => i.jsxs("li", {
                className: "anim-pop chip border-gold/40 bg-gold/15 text-parchment",
                children: [i.jsx("span", {
                  "aria-hidden": !0,
                  children: Y.emoji
                }), " ", Y.text]
              }, Y.id))
            }), i.jsxs("p", {
              className: "font-stamp text-xs tracking-widest text-gold",
              children: [M.length, " / 4"]
            })]
          }, K)
        })
      })
    }), i.jsx("div", {
      className: "mt-5 space-y-4",
      "aria-live": "polite",
      children: p ? i.jsx(Ee, {
        tone: p.tone,
        ruleId: p.tone === "warn" ? "was" : void 0,
        children: p.text
      }) : i.jsx(Ee, {
        children: "Tap a card, then tap a stocking (or drag it there). Wrong guess? No problem — you get a second try, and I’ll help if you need it."
      })
    }), !D && i.jsxs("section", {
      className: "mt-6",
      "aria-label": "Cave cards",
      children: [i.jsxs("div", {
        className: "mb-3 flex items-center justify-between",
        children: [i.jsx("h2", {
          className: "font-display text-2xl font-extrabold",
          children: "Cave cards"
        }), i.jsxs("span", {
          className: "chip",
          children: [N.length, " left"]
        })]
      }), i.jsx("div", {
        className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4",
        children: N.map(K => i.jsxs("button", {
          type: "button",
          draggable: !0,
          "aria-pressed": b === K.id,
          "data-selected": b === K.id,
          onClick: () => A(b === K.id ? null : K.id),
          onDragStart: P => {
            P.dataTransfer.setData("text/plain", K.id), A(K.id)
          },
          className: "cardx",
          children: [i.jsx("span", {
            className: "text-3xl",
            "aria-hidden": !0,
            children: K.emoji
          }), i.jsx("span", {
            className: "text-[0.98rem]",
            children: K.text
          })]
        }, K.id))
      })]
    }), D && i.jsx(Pt, {
      id: "m1",
      score: C,
      max: xl.length * 2,
      message: "All 12 cards are in the right stockings. Ella talked about a fire painting, animals, bowls and a sculpture; Flo about instruments, knives and a stone sculpture (no fire); Luke about a necklace, instruments and a fire painting (no sculpture). Now listen and check!",
      onReplay: ee
    })]
  })
}
const zb = ["Yes, there was.", "No, there wasn’t.", "Yes, there were.", "No, there weren’t."],
  Ft = [{
    id: "f1",
    emoji: "🎨",
    title: "Ella’s cave",
    subtitle: "First favourite cave",
    start: 9.9,
    end: 56,
    lines: [{
      who: "daisy",
      text: "Ella, did you enjoy your visit to the prehistoric caves?"
    }, {
      who: "ella",
      text: "Yes, very much, Aunt Daisy."
    }, {
      who: "daisy",
      text: "Good. Tell me about your favourite cave. Was there a fire?"
    }, {
      who: "ella",
      text: "Yes, there was. There was a painting of a fire on the wall and some prehistoric animals too."
    }, {
      who: "daisy",
      text: "Wonderful! And were there any bowls?"
    }, {
      who: "ella",
      text: "Yes, there were. And there was a sculpture too."
    }, {
      who: "daisy",
      text: "Wow! That does sound interesting."
    }],
    qs: [{
      id: "q1",
      prompt: "Was there a fire in Ella’s favourite cave?",
      correct: "Yes, there was.",
      evidence: "Ella: “Yes, there was. There was a painting of a fire on the wall and some prehistoric animals too.”",
      hint: "Aunt Daisy asks “Was there a fire?” What does Ella say first?",
      why: "Ella answers “Yes, there was.” (It was a painting of a fire on the wall.) Один предмет → there was."
    }, {
      id: "q2",
      prompt: "Were there any bowls in Ella’s favourite cave?",
      correct: "Yes, there were.",
      evidence: "Daisy: “And were there any bowls?” Ella: “Yes, there were. And there was a sculpture too.”",
      hint: "Listen for bowls. Does Ella say yes or no?",
      why: "Bowls are many things, and Ella says yes → there were."
    }]
  }, {
    id: "f2",
    emoji: "🎶",
    title: "Flo’s cave",
    subtitle: "Second favourite cave",
    start: 56,
    end: 100.5,
    lines: [{
      who: "daisy",
      text: "How about you, Flo? What was there in your favourite cave?"
    }, {
      who: "flo",
      text: "Well, there were some amazing musical instruments."
    }, {
      who: "daisy",
      text: "Were there? Musical instruments? Wow! And was there a cave painting of a fire?"
    }, {
      who: "flo",
      text: "No, there wasn’t. There wasn’t a fire."
    }, {
      who: "daisy",
      text: "How about tools? Were there any tools?"
    }, {
      who: "flo",
      text: "Yes, there were some knives. And there was a sculpture made of stone."
    }],
    qs: [{
      id: "q3",
      prompt: "Were there any musical instruments in Flo’s favourite cave?",
      correct: "Yes, there were.",
      evidence: "Flo: “Well, there were some amazing musical instruments.”",
      hint: "What is the first thing Flo mentions?",
      why: "Some instruments = many things, and the answer is yes → there were."
    }, {
      id: "q4",
      prompt: "Was there a fire in Flo’s favourite cave?",
      correct: "No, there wasn’t.",
      evidence: "Daisy: “And was there a cave painting of a fire?” Flo: “No, there wasn’t. There wasn’t a fire.”",
      hint: "Aunt Daisy asks about a cave painting of a fire. What does Flo say?",
      why: "Flo says no — there wasn’t a fire. Один предмет, отрицание → there wasn’t."
    }, {
      id: "q5",
      prompt: "Were there any tools in Flo’s favourite cave?",
      correct: "Yes, there were.",
      evidence: "Flo: “Yes, there were some knives. And there was a sculpture made of stone.”",
      hint: "Listen for tools or knives after Aunt Daisy asks “How about tools?”",
      why: "Some knives (tools) → there were."
    }]
  }, {
    id: "f3",
    emoji: "📿",
    title: "Luke’s cave",
    subtitle: "Third favourite cave",
    start: 100.5,
    end: 140.9,
    lines: [{
      who: "luke",
      text: "Can I tell you about my favourite cave, Aunt Daisy?"
    }, {
      who: "daisy",
      text: "OK, Luke. Was there a sculpture in your favourite cave?"
    }, {
      who: "luke",
      text: "No, there wasn’t. There wasn’t a sculpture. But there was a necklace."
    }, {
      who: "daisy",
      text: "A necklace? Amazing! Were there any musical instruments, Luke?"
    }, {
      who: "luke",
      text: "Yes, there were. There were musical instruments. And there was a painting of a fire and prehistoric animals."
    }, {
      who: "daisy",
      text: "Wow!"
    }],
    qs: [{
      id: "q6",
      prompt: "Was there a sculpture in Luke’s favourite cave?",
      correct: "No, there wasn’t.",
      evidence: "Daisy: “Was there a sculpture in your favourite cave?” Luke: “No, there wasn’t. There wasn’t a sculpture.”",
      hint: "This is Aunt Daisy’s first question to Luke.",
      why: "Luke says no — there wasn’t a sculpture."
    }, {
      id: "q7",
      prompt: "Was there a necklace in Luke’s favourite cave?",
      correct: "Yes, there was.",
      evidence: "Luke: “But there was a necklace.”",
      hint: "After “there wasn’t a sculpture”, Luke says “but…”.",
      why: "One necklace → there was."
    }, {
      id: "q8",
      prompt: "Were there any musical instruments in Luke’s favourite cave?",
      correct: "Yes, there were.",
      evidence: "Daisy: “Were there any musical instruments, Luke?” Luke: “Yes, there were. There were musical instruments.”",
      hint: "Listen for musical instruments in Luke’s answers.",
      why: "Instruments are many things, and Luke says yes → there were."
    }]
  }],
  Tb = Ft.flatMap(u => u.qs),
  Ni = Tb.map(u => u.id),
  Qm = {
    qs: {},
    cur: 0
  };

function Sb() {
  const {
    results: u,
    complete: f,
    uncomplete: d
  } = Ye(), [r, m] = Tt("m2", Qm), [b, A] = ae.useState({}), H = M => Ui(r.qs, M.qs.map(Y => Y.id)), x = Ft.filter(M => H(M) === M.qs.length).length, p = Ci(r.qs, Ni), O = x === Ft.length;
  ae.useEffect(() => {
    O && !u.m2 && f("m2", p, Ni.length * 2)
  }, [O, u.m2, f, p]);
  const y = Ft[r.cur] ?? Ft[0],
    C = M => r.qs[M]?.pts !== null && r.qs[M]?.pts !== void 0,
    N = y.qs.findIndex(M => !C(M.id)),
    L = N === -1 ? y.qs.length : N + 1,
    q = H(y) === y.qs.length,
    ee = !!b[y.id] || q,
    D = (() => {
      for (let M = 1; M <= Ft.length; M++) {
        const Y = (r.cur + M) % Ft.length;
        if (H(Ft[Y]) < Ft[Y].qs.length) return Y
      }
      return -1
    })(),
    K = (M, Y) => m(ce => ({
      ...ce,
      qs: {
        ...ce.qs,
        [M.id]: Xi(ce.qs[M.id], Y, M.correct)
      }
    })),
    P = () => {
      m(Qm), A({}), d("m2")
    };
  return i.jsxs(Gt, {
    no: 2,
    tag: "Secret Mission · Listening",
    title: "Thaw the Files",
    intro: i.jsxs(i.Fragment, {
      children: ["Play the ", i.jsx("b", {
        children: "course-book audio"
      }), " — Aunt Daisy talks to Ella, Flo and Luke about their favourite caves. ", i.jsx("b", {
        children: "Listen"
      }), ", ", i.jsx("b", {
        children: "analyse"
      }), " what was and what wasn’t in each cave, and answer the questions. After you answer, the ice melts and you can read the script."]
    }),
    progress: {
      value: x,
      max: Ft.length,
      label: "Files thawed"
    },
    children: [i.jsx("div", {
      className: "grid grid-cols-2 gap-3 md:grid-cols-4",
      role: "tablist",
      "aria-label": "Audio files",
      children: Ft.map((M, Y) => {
        const ce = H(M),
          te = ce === M.qs.length;
        return i.jsxs("button", {
          role: "tab",
          type: "button",
          "aria-selected": r.cur === Y,
          onClick: () => m(J => ({
            ...J,
            cur: Y
          })),
          style: {
            "--frost": 1 - ce / M.qs.length
          },
          className: xe("group relative cursor-pointer overflow-hidden rounded-2xl border-2 bg-cave-2 p-4 text-left transition-all duration-300 hover:-translate-y-1", r.cur === Y ? "border-gold shadow-[0_0_0_3px_rgba(232,196,110,0.25)]" : "border-gold/25 hover:border-ice", te && "border-emerald-400/60"),
          children: [i.jsx("span", {
            className: "frost",
            "aria-hidden": !0
          }), i.jsxs("span", {
            className: "relative z-10 block [text-shadow:0_1px_4px_rgba(0,0,0,0.9)]",
            children: [i.jsxs("span", {
              className: "flex items-center justify-between",
              children: [i.jsx("span", {
                className: "text-3xl",
                "aria-hidden": !0,
                children: M.emoji
              }), i.jsxs("span", {
                className: "font-stamp text-[0.7rem] uppercase tracking-widest text-parchment",
                children: ["File ", Y + 1]
              })]
            }), i.jsx("span", {
              className: "mt-2 block font-display text-lg font-extrabold leading-tight",
              children: M.title
            }), i.jsx("span", {
              className: "block text-sm text-parchment/85",
              children: M.subtitle
            }), i.jsxs("span", {
              className: xe("mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-extrabold", te ? "bg-emerald-400/90 text-emerald-950 [text-shadow:none]" : "bg-black/55 text-ice"),
              children: [te ? "✓ Thawed" : ce === 0 ? "❄ Frozen" : "💧 Melting", " · ", ce, "/", M.qs.length]
            })]
          })]
        }, M.id)
      })
    }), i.jsxs("div", {
      className: "mt-6 grid gap-6 lg:grid-cols-[minmax(270px,390px)_1fr] lg:items-start",
      children: [i.jsxs("aside", {
        className: "panel p-5 sm:p-6 lg:sticky lg:top-24",
        children: [i.jsxs("p", {
          className: "font-stamp text-xs uppercase tracking-[0.2em] text-ice",
          children: ["Listening · File ", r.cur + 1]
        }), i.jsxs("h2", {
          className: "mt-1 font-display text-2xl font-extrabold",
          children: [y.title, " ", i.jsxs("span", {
            className: "text-lg font-semibold text-parchment/60",
            children: ["— ", y.subtitle]
          })]
        }), i.jsx("div", {
          className: "wave my-4 justify-center",
          "aria-hidden": !0,
          children: Array.from({
            length: 30
          }).map((M, Y) => i.jsx("span", {
            style: {
              animationDelay: `${Y%9*.13}s`,
              animationDuration: `${1.2+Y%5*.18}s`,
              opacity: q ? 1 : .7
            }
          }, Y))
        }), i.jsx(FmPlayer, {
          start: y.start,
          end: y.end,
          title: "File " + (r.cur + 1) + " · " + y.title
        }), i.jsxs(Ee, {
          className: "mt-4",
          ruleId: "questions",
          children: ["Count the things as you listen: ", i.jsx("b", {
            children: "one"
          }), " → was, ", i.jsx("b", {
            children: "many"
          }), " → were. And listen for ", i.jsx("i", {
            children: "yes"
          }), " or ", i.jsx("i", {
            children: "no"
          }), "!"]
        }), i.jsx(fe, {
          variant: "ghost",
          size: "sm",
          className: "mt-4 w-full",
          disabled: q,
          onClick: () => A(M => ({
            ...M,
            [y.id]: !M[y.id]
          })),
          children: ee ? "🙈 Hide the script" : "👩‍🏫 Teacher script — show"
        }), ee && i.jsx("ol", {
          className: "anim-rise mt-4 space-y-2.5",
          "aria-label": "Dialogue script",
          children: y.lines.map((M, Y) => i.jsxs("li", {
            className: "flex items-start gap-2.5",
            children: [i.jsx(Pl, {
              who: M.who,
              className: "size-9 shrink-0"
            }), i.jsxs("p", {
              className: "rounded-2xl rounded-tl-sm bg-white/[0.07] px-3 py-2 text-[0.95rem] leading-snug",
              children: [i.jsxs("b", {
                className: "mr-1 text-gold",
                children: [M.who === "daisy" ? "Aunt Daisy" : M.who[0].toUpperCase() + M.who.slice(1), ":"]
              }), M.text]
            })]
          }, Y))
        })]
      }), i.jsxs("div", {
        className: "space-y-5",
        children: [y.qs.slice(0, L).map(M => i.jsx(Mi, {
          index: Ni.indexOf(M.id) + 1,
          prompt: M.prompt,
          options: zb,
          correct: M.correct,
          state: r.qs[M.id],
          onPick: Y => K(M, Y),
          hint: M.hint,
          why: M.why,
          ruleId: "answers",
          evidence: M.evidence
        }, M.id)), q && i.jsxs("div", {
          className: "panel anim-pop relative overflow-hidden border-ice/60 p-5 sm:p-6",
          children: [i.jsx("div", {
            "aria-hidden": !0,
            className: "pointer-events-none absolute -right-8 -top-10 size-40 rounded-full bg-ice/25 blur-3xl"
          }), i.jsxs("div", {
            className: "relative flex flex-col gap-4 sm:flex-row sm:items-center",
            children: [i.jsx("span", {
              className: "text-5xl",
              "aria-hidden": !0,
              children: "💧"
            }), i.jsxs("div", {
              className: "flex-1",
              children: [i.jsxs("p", {
                className: "font-display text-2xl font-extrabold",
                children: ["File ", r.cur + 1, " is thawed!"]
              }), i.jsx("p", {
                className: "text-parchment/80",
                children: "The ice melted and the script is open — read it and check your answers."
              })]
            }), D !== -1 && i.jsx(fe, {
              variant: "ice",
              onClick: () => m(M => ({
                ...M,
                cur: D
              })),
              children: "Next file →"
            })]
          })]
        })]
      })]
    }), O && i.jsx(Pt, {
      id: "m2",
      score: p,
      max: Ni.length * 2,
      message: "All three parts of the course-book audio are thawed! You analysed what was — and what wasn’t — in Ella’s, Flo’s and Luke’s favourite caves. Now let’s look at a real picture.",
      onReplay: P
    })]
  })
}
const Wt = [{
    id: "fire",
    n: 1,
    x: 45,
    y: 66,
    emoji: "🔥",
    name: "fire",
    present: "There is a fire in the middle of the cave.",
    after: "a fire in the middle of the cave.",
    correct: "was"
  }, {
    id: "paint",
    n: 2,
    x: 24,
    y: 38,
    emoji: "🎨",
    name: "paintings",
    present: "There are paintings of deer and a mammoth on the wall.",
    after: "paintings of deer and a mammoth on the wall.",
    correct: "were"
  }, {
    id: "bowls",
    n: 3,
    x: 26,
    y: 65,
    emoji: "🥣",
    name: "bowls",
    present: "There are two clay bowls on the floor.",
    after: "two clay bowls on the floor.",
    correct: "were"
  }, {
    id: "sculpt",
    n: 4,
    x: 67,
    y: 49,
    emoji: "🗿",
    name: "sculpture",
    present: "There is a stone bear sculpture on the rock.",
    after: "a stone bear sculpture on the rock.",
    correct: "was"
  }, {
    id: "neck",
    n: 5,
    x: 68,
    y: 31,
    emoji: "📿",
    name: "necklace",
    present: "There is a bead necklace on the wall.",
    after: "a bead necklace on the wall.",
    correct: "was"
  }, {
    id: "flute",
    n: 6,
    x: 91,
    y: 72,
    emoji: "🦴",
    name: "bone flute",
    present: "There is a bone flute on a flat stone.",
    after: "a bone flute on a flat stone.",
    correct: "was"
  }, {
    id: "tools",
    n: 7,
    x: 18,
    y: 84,
    emoji: "🪓",
    name: "tools",
    present: "There are stone axes and tools on the floor.",
    after: "stone axes and tools on the floor.",
    correct: "were"
  }, {
    id: "bones",
    n: 8,
    x: 84,
    y: 87,
    emoji: "🦴",
    name: "animal bones",
    present: "There are animal bones on the floor.",
    after: "animal bones on the floor.",
    correct: "were"
  }],
  qm = Wt.map(u => u.id),
  Lm = {
    items: {},
    sel: null
  },
  nr = 3.3,
  Hb = 933 / 1400,
  Xb = 10 / 16,
  Fm = (u, f) => Math.min(100, Math.max(0, 100 * (.5 - u / 100 * f) / (1 - f)));

function Cb() {
  const {
    results: u,
    complete: f,
    uncomplete: d
  } = Ye(), [r, m] = Tt("m3", Lm), b = Ui(r.items, qm), A = Ci(r.items, qm), H = b === Wt.length, x = Wt.find(N => N.id === r.sel) ?? null;
  ae.useEffect(() => {
    H && !u.m3 && f("m3", A, Wt.length * 2)
  }, [H, u.m3, f, A]);
  const p = N => r.items[N]?.pts !== null && r.items[N]?.pts !== void 0,
    O = (N, L) => m(q => ({
      ...q,
      items: {
        ...q.items,
        [N.id]: Xi(q.items[N.id], L, N.correct)
      }
    })),
    y = () => Wt.find(N => !p(N.id) && N.id !== r.sel) ?? null,
    C = () => {
      m(Lm), d("m3")
    };
  return i.jsxs(Gt, {
    no: 3,
    tag: "Picture · there was / there were",
    title: "The Picture File",
    intro: i.jsxs(i.Fragment, {
      children: ["File opened! This cave photo is from ", i.jsx("b", {
        children: "long ago"
      }), ". Tap the glowing numbers, find 8 things and change Aunt Daisy’s museum notes (", i.jsx("i", {
        children: "There is…"
      }), ") into the ", i.jsx("b", {
        children: "past"
      }), ": ", i.jsx("b", {
        children: "was"
      }), " or ", i.jsx("b", {
        children: "were"
      }), "?"]
    }),
    progress: {
      value: b,
      max: Wt.length,
      label: "Things found"
    },
    children: [i.jsxs("div", {
      className: "grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-start",
      children: [i.jsxs("div", {
        className: "space-y-4",
        children: [i.jsx("div", {
          className: "panel overflow-hidden p-2 sm:p-3",
          children: i.jsxs("div", {
            className: "relative overflow-hidden rounded-2xl",
            children: [i.jsx("img", {
              src: mt.cave1,
              alt: "A prehistoric cave with a campfire, wall paintings of deer and a mammoth, clay bowls, a bear sculpture, a necklace, a bone flute, stone tools and animal bones.",
              className: "block w-full select-none",
              draggable: !1
            }), Wt.map(N => i.jsx("button", {
              type: "button",
              className: "hotspot",
              style: {
                left: `${N.x}%`,
                top: `${N.y}%`
              },
              "data-done": p(N.id),
              "data-active": r.sel === N.id,
              "aria-label": `Item ${N.n}: ${N.name}${p(N.id)?" (done)":""}`,
              onClick: () => m(L => ({
                ...L,
                sel: N.id
              })),
              children: p(N.id) ? "✓" : N.n
            }, N.id))]
          })
        }), i.jsx("div", {
          className: "flex flex-wrap gap-2",
          "aria-label": "Items list",
          children: Wt.map(N => i.jsxs("button", {
            type: "button",
            onClick: () => m(L => ({
              ...L,
              sel: N.id
            })),
            className: xe("chip cursor-pointer !px-3 !py-1.5 text-sm transition-all hover:-translate-y-0.5 hover:bg-white/15", r.sel === N.id && "border-ice bg-ice/20 text-white", p(N.id) && "border-emerald-400/60 bg-emerald-400/15 text-emerald-200"),
            children: [p(N.id) ? "✓" : N.n, " ", N.emoji, " ", N.name]
          }, N.id))
        })]
      }), i.jsxs("div", {
        className: "space-y-5 lg:sticky lg:top-24",
        children: [x ? i.jsxs(i.Fragment, {
          children: [i.jsx("div", {
            className: "anim-pop h-0 overflow-hidden rounded-2xl border-2 border-gold/60 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.9)]",
            style: {
              paddingBottom: "62.5%",
              backgroundImage: `url(${mt.cave1})`,
              backgroundSize: `${nr*100}% auto`,
              backgroundPosition: `${Fm(x.x,nr)}% ${Fm(x.y,nr*Hb/Xb)}%`
            },
            role: "img",
            "aria-label": `Close-up: ${x.name}`
          }, x.id + "zoom"), i.jsx(Mi, {
            index: x.n,
            cols: 2,
            prompt: i.jsxs("span", {
              className: "block",
              children: [i.jsxs("span", {
                className: "mb-1 block font-sans text-base font-semibold text-parchment/70",
                children: [x.emoji, " Museum note today: “", x.present, "”"]
              }), i.jsxs("span", {
                children: ["Long ago: There", " ", i.jsx(mh, {
                  word: p(x.id) ? x.correct : void 0
                }), " ", x.after]
              })]
            }),
            options: ["was", "were"],
            correct: x.correct,
            state: r.items[x.id],
            onPick: N => O(x, N),
            hint: `Look at the picture: is it one ${x.name.replace(/s$/,"")} or many?`,
            why: x.correct === "was" ? "One thing → there was." : "Many things → there were.",
            ruleId: x.correct === "was" ? "was" : "were",
            footer: i.jsxs("div", {
              className: "space-y-3",
              children: [i.jsxs("div", {
                className: "rounded-xl border border-gold/40 bg-gold/10 p-3 font-display text-lg font-bold",
                children: ["🗣 Say it aloud: “There ", x.correct, " ", x.after, "”"]
              }), y() && i.jsx("button", {
                type: "button",
                onClick: () => m(N => ({
                  ...N,
                  sel: y()?.id ?? N.sel
                })),
                className: "btn btn-ice btn-sm",
                children: "Next item →"
              })]
            })
          }, x.id)]
        }) : i.jsx("div", {
          className: "panel p-5 sm:p-6",
          children: i.jsxs(Ee, {
            ruleId: "describe",
            children: ["Tap a glowing number on the picture. Remember: today in the museum we say ", i.jsx("b", {
              children: "is / are"
            }), ". Long ago it was ", i.jsx("b", {
              children: "was / were"
            }), "."]
          })
        }), b > 0 && i.jsxs("div", {
          className: "panel-soft p-4",
          children: [i.jsx("h2", {
            className: "font-display text-lg font-extrabold",
            children: "📁 My Picture File"
          }), i.jsx("ul", {
            className: "mt-2 space-y-1.5 text-[0.95rem]",
            children: Wt.filter(N => p(N.id)).map(N => i.jsxs("li", {
              className: "anim-rise",
              children: ["✓ There ", i.jsx("b", {
                className: "text-gold",
                children: N.correct
              }), " ", N.after]
            }, N.id))
          })]
        })]
      })]
    }), H && i.jsx(Pt, {
      id: "m3",
      score: A,
      max: Wt.length * 2,
      message: "The Picture File is complete: 8 things in the cave, all in the past. Next you’ll describe a cave with your own words.",
      onReplay: C
    })]
  })
}
const ji = [{
    id: "p1",
    icon: "🏞️",
    title: "Set the scene",
    starter: "The picture showed a cave. It was …",
    tip: "dark? warm? quiet?"
  }, {
    id: "p2",
    icon: "🔥",
    title: "The fire",
    starter: "On the left, there was a …",
    tip: "Where was the fire?"
  }, {
    id: "p3",
    icon: "🎨",
    title: "The wall",
    starter: "On the wall, there were paintings of …",
    tip: "horses, bison, red handprints"
  }, {
    id: "p4",
    icon: "🥣",
    title: "Count the bowls",
    starter: "There were … bowls on the …",
    tip: "How many? Where?"
  }, {
    id: "p5",
    icon: "🗿",
    title: "The big rock",
    starter: "On the rock, there was a … and a …",
    tip: "sculpture, necklace"
  }, {
    id: "p6",
    icon: "👧",
    title: "The girl",
    starter: "There was a girl with a …",
    tip: "bone flute, fur tunic — and a puppy!"
  }, {
    id: "p7",
    icon: "❌",
    title: "What wasn’t there?",
    starter: "There wasn’t a … / There weren’t any …",
    tip: "window? table? TV?"
  }, {
    id: "p8",
    icon: "⭐",
    title: "Your favourite",
    starter: "My favourite thing was …",
    tip: "say why you liked it"
  }],
  sr = [{
    id: "v1",
    q: "Was there a fire in the cave?",
    a: "Yes, there was. (On the left.)"
  }, {
    id: "v2",
    q: "Were there any bowls? How many?",
    a: "Yes, there were. Three bowls."
  }, {
    id: "v3",
    q: "Was there an animal in the cave?",
    a: "Yes, there was. A small wolf puppy was sleeping."
  }, {
    id: "v4",
    q: "Were there any windows?",
    a: "No, there weren’t. (There was a cave entrance.)"
  }, {
    id: "v5",
    q: "What colour were the handprints?",
    a: "They were red."
  }, {
    id: "v6",
    q: "Was there a necklace? Where was it?",
    a: "Yes, there was. It was on a rock on the right."
  }],
  Km = {
    ticks: {},
    asked: {}
  };

function Ub() {
  const {
    results: u,
    complete: f,
    uncomplete: d
  } = Ye(), [r, m] = Tt("m4", Km), [b, A] = ae.useState(!1), [H, x] = ae.useState({
    x: 50,
    y: 50
  }), [p, O] = ae.useState(!1), y = ji.filter(D => r.ticks[D.id]).length, C = sr.filter(D => r.asked[D.id]).length, N = y >= 6, L = !!u.m4, q = D => {
    if (!b) return;
    const K = D.currentTarget.getBoundingClientRect();
    x({
      x: (D.clientX - K.left) / K.width * 100,
      y: (D.clientY - K.top) / K.height * 100
    })
  }, ee = () => {
    m(Km), d("m4")
  };
  return i.jsxs(Gt, {
    no: 4,
    tag: "Role Mission · Speaking",
    title: "Describe the Cave",
    intro: i.jsxs(i.Fragment, {
      children: [i.jsx("b", {
        children: "Your role: the night guide."
      }), " A visitor can’t see the picture on the old screen — so tell them about it! Speak", i.jsx("b", {
        children: " 6–8 sentences"
      }), " in the ", i.jsx("b", {
        children: "past"
      }), ". Tick each point when you have said it. Then answer the visitor’s questions."]
    }),
    progress: {
      value: y,
      max: ji.length,
      label: "Sentences said"
    },
    children: [i.jsxs("div", {
      className: "grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-start",
      children: [i.jsxs("div", {
        className: "space-y-5",
        children: [i.jsxs("div", {
          className: "panel p-2 sm:p-3",
          children: [i.jsxs("div", {
            className: "relative overflow-hidden rounded-2xl",
            onPointerMove: q,
            onPointerDown: q,
            style: {
              touchAction: b ? "none" : void 0,
              cursor: b ? "none" : void 0
            },
            children: [i.jsx("img", {
              src: mt.cave2,
              alt: "A prehistoric cave: a girl in a fur tunic plays a bone flute beside a campfire, a sleeping wolf puppy, a wall with horses, bison and red handprints, three clay bowls, a small stone figure, a shell necklace, stone tools and a spear.",
              className: "block w-full select-none",
              draggable: !1
            }), i.jsx("div", {
              className: "flashlight",
              "aria-hidden": !0,
              style: {
                opacity: b ? 1 : 0,
                "--fx": `${H.x}%`,
                "--fy": `${H.y}%`
              }
            })]
          }), i.jsxs("div", {
            className: "flex flex-wrap items-center justify-between gap-3 px-1 pb-1 pt-3",
            children: [i.jsxs(fe, {
              variant: b ? "gold" : "ghost",
              size: "sm",
              "aria-pressed": b,
              onClick: () => A(D => !D),
              children: ["🔦 Flashlight: ", b ? "ON" : "OFF"]
            }), i.jsx("p", {
              className: "text-sm text-parchment/70",
              children: b ? "Move your mouse or finger over the picture." : "Optional: switch on the flashlight, like a real night guide."
            })]
          })]
        }), i.jsxs("section", {
          className: "panel p-5 sm:p-6",
          "aria-label": "Visitor questions",
          children: [i.jsxs("div", {
            className: "flex items-start gap-3",
            children: [i.jsx(Pl, {
              who: "daisy",
              className: "size-12 shrink-0"
            }), i.jsxs("div", {
              className: "flex-1",
              children: [i.jsx("h2", {
                className: "font-display text-2xl font-extrabold",
                children: "The visitor’s questions"
              }), i.jsx("p", {
                className: "text-sm text-parchment/75",
                children: "Your teacher is the visitor. Ask one question at a time and tap it when it’s answered."
              })]
            }), i.jsxs("span", {
              className: "chip",
              children: [C, "/", sr.length]
            })]
          }), i.jsx("ul", {
            className: "mt-4 space-y-2.5",
            children: sr.map(D => i.jsx("li", {
              children: i.jsxs("button", {
                type: "button",
                "aria-pressed": !!r.asked[D.id],
                onClick: () => m(K => ({
                  ...K,
                  asked: {
                    ...K.asked,
                    [D.id]: !K.asked[D.id]
                  }
                })),
                className: xe("flex w-full cursor-pointer items-start gap-3 rounded-xl border p-3 text-left transition-all hover:-translate-y-0.5", r.asked[D.id] ? "border-emerald-400/60 bg-emerald-400/10" : "border-gold/25 bg-white/[0.04] hover:border-gold/60 hover:bg-white/[0.08]"),
                children: [i.jsx("span", {
                  className: "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-gold/50 text-sm",
                  children: r.asked[D.id] ? "✓" : ""
                }), i.jsxs("span", {
                  children: [i.jsx("span", {
                    className: "font-bold",
                    children: D.q
                  }), p && i.jsxs("span", {
                    className: "anim-rise mt-0.5 block text-sm text-ice",
                    children: ["↳ ", D.a]
                  })]
                })]
              })
            }, D.id))
          }), i.jsxs(fe, {
            variant: "ghost",
            size: "sm",
            className: "mt-4",
            "aria-pressed": p,
            onClick: () => O(D => !D),
            children: ["👩‍🏫 ", p ? "Hide" : "Show", " answer key (teacher)"]
          })]
        })]
      }), i.jsxs("div", {
        className: "space-y-5 lg:sticky lg:top-24",
        children: [i.jsxs("section", {
          className: "panel p-5 sm:p-6",
          "aria-label": "Speaking checklist",
          children: [i.jsx("h2", {
            className: "font-display text-2xl font-extrabold",
            children: "Your speaking plan"
          }), i.jsx("p", {
            className: "mt-1 text-sm text-parchment/75",
            children: "Say at least 6 of these 8 sentences. Tap the card when you’ve said it."
          }), i.jsx("ol", {
            className: "mt-4 space-y-2.5",
            children: ji.map((D, K) => i.jsx("li", {
              children: i.jsxs("button", {
                type: "button",
                "aria-pressed": !!r.ticks[D.id],
                onClick: () => m(P => ({
                  ...P,
                  ticks: {
                    ...P.ticks,
                    [D.id]: !P.ticks[D.id]
                  }
                })),
                className: xe("group flex w-full cursor-pointer items-start gap-3 rounded-xl border p-3 text-left transition-all hover:-translate-y-0.5", r.ticks[D.id] ? "border-emerald-400/60 bg-emerald-400/10" : "border-gold/25 bg-white/[0.04] hover:border-gold/60 hover:bg-white/[0.08]"),
                children: [i.jsx("span", {
                  className: xe("grid size-9 shrink-0 place-items-center rounded-full text-lg transition-transform group-hover:scale-110", r.ticks[D.id] ? "bg-emerald-400 text-emerald-950" : "bg-forest"),
                  children: r.ticks[D.id] ? "✓" : D.icon
                }), i.jsxs("span", {
                  className: "min-w-0",
                  children: [i.jsxs("span", {
                    className: "block font-extrabold leading-tight",
                    children: [K + 1, ". ", D.title]
                  }), i.jsxs("span", {
                    className: "block text-[0.95rem] italic text-gold",
                    children: ["“", D.starter, "”"]
                  }), i.jsx("span", {
                    className: "block text-sm text-parchment/65",
                    children: D.tip
                  })]
                })]
              })
            }, D.id))
          })]
        }), i.jsx(Ee, {
          ruleId: "describe",
          children: N ? "Wonderful — that’s a real guide’s description! Press the button to finish the mission." : y === 0 ? "Start with the whole picture, then go to small things. Need help? Open my note about describing a picture." : `${y} sentence${y>1?"s":""} said. ${6-y} more to go — you’re doing great!`
        }), !L && i.jsx(fe, {
          size: "lg",
          className: "w-full",
          disabled: !N,
          onClick: () => f("m4", y, ji.length),
          children: N ? "Finish the mission →" : `Say ${6-y} more to finish`
        })]
      })]
    }), L && i.jsx(Pt, {
      id: "m4",
      score: u.m4.score,
      max: u.m4.max,
      message: "You described the whole cave like a real museum guide — with was, were, wasn’t and weren’t. One more mission to open the safe!",
      onReplay: ee
    })]
  })
}
const Ym = {
    title: "",
    text: "",
    pic: null
  },
  Mb = [{
    id: "cave1",
    label: "Fire Cave"
  }, {
    id: "cave2",
    label: "Hand Cave"
  }, {
    id: "cave3",
    label: "Mammoth Cave"
  }],
  Vb = ["My favourite cave was", "It was", "In the cave, there was", "There were", "There wasn’t a", "There weren’t any", "I liked it because"];

function kb() {
  const {
    results: u,
    complete: f,
    uncomplete: d
  } = Ye(), [r, m] = Tt("hw1", Ym), b = Hi(r.text), A = b.sentences.length, H = A >= 5 && b.target >= 3, x = !!u.hw1, p = (A >= 5 ? 2 : 0) + (b.hasWas && b.hasWere ? 2 : 0) + (b.hasNeg ? 2 : 0), O = A === 0 ? {
    tone: "info",
    text: "Pick a cave picture for ideas — or imagine your own cave. Then tap a starter and write."
  } : A < 5 ? {
    tone: "info",
    text: `Good start! ${5-A} more sentence${5-A>1?"s":""} to go.`
  } : b.warnings.length > 0 ? {
    tone: "warn",
    text: `Check: “${b.warnings[0].sentence}” — ${b.warnings[0].msg}`
  } : b.target < 3 ? {
    tone: "warn",
    text: `Use there was / there were in at least 3 sentences (now: ${b.target}).`
  } : A > 7 ? {
    tone: "good",
    text: "A lovely long report! For the best result keep it to 5–7 sentences."
  } : {
    tone: "good",
    text: "Great report! Read it aloud once, then press the button."
  }, y = () => {
    m(Ym), d("hw1")
  };
  return i.jsxs(Gt, {
    area: "hw",
    no: 1,
    tag: "Writing · 5–7 sentences",
    title: "My Favourite Cave",
    intro: i.jsxs(i.Fragment, {
      children: ["Write your own short report about ", i.jsx("b", {
        children: "your favourite cave"
      }), ". Say what it was like, what ", i.jsx("b", {
        children: "was"
      }), " there and what", i.jsx("b", {
        children: " wasn’t"
      }), ". Use ", i.jsx("b", {
        children: "there was"
      }), ", ", i.jsx("b", {
        children: "there were"
      }), " and one negative sentence."]
    }),
    progress: {
      value: Math.min(A, 5),
      max: 5,
      label: "Sentences (goal: 5–7)"
    },
    children: [i.jsxs("div", {
      className: "grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-start",
      children: [i.jsxs("section", {
        className: "panel space-y-5 p-5 sm:p-7",
        children: [i.jsxs("div", {
          children: [i.jsx("label", {
            htmlFor: "hw1-title",
            className: "mb-2 block text-sm font-bold text-parchment/85",
            children: "1. The name of your cave"
          }), i.jsx("input", {
            id: "hw1-title",
            className: "field font-display text-lg font-bold",
            maxLength: 48,
            value: r.title,
            onChange: C => m(N => ({
              ...N,
              title: C.target.value
            })),
            placeholder: "e.g. The Cave of the Blue Mushrooms"
          })]
        }), i.jsx(hr, {
          label: "2. Your report",
          value: r.text,
          onChange: C => m(N => ({
            ...N,
            text: C
          })),
          starters: Vb,
          placeholder: "My favourite cave was … It was dark but warm. In the cave, there was …",
          rows: 9
        }), i.jsxs("div", {
          className: "space-y-3 rounded-2xl border border-gold/20 bg-black/25 p-4",
          children: [i.jsx(ph, {
            count: A,
            min: 5,
            max: 7
          }), i.jsx(hh, {
            a: b
          })]
        }), i.jsx(Ee, {
          tone: O.tone,
          ruleId: O.tone === "warn" ? "mistakes" : "describe",
          children: O.text
        }), !x && i.jsx(fe, {
          size: "lg",
          className: "w-full",
          disabled: !H,
          onClick: () => f("hw1", p, 6),
          children: H ? "Hand in my report →" : "Write 5 sentences to hand in"
        })]
      }), i.jsxs("aside", {
        className: "space-y-5 lg:sticky lg:top-24",
        children: [i.jsxs("div", {
          className: "panel p-4 sm:p-5",
          children: [i.jsx("h2", {
            className: "font-display text-xl font-extrabold",
            children: "Need an idea?"
          }), i.jsx("p", {
            className: "text-sm text-parchment/75",
            children: "Choose a cave. Look closely: what was there?"
          }), i.jsx("div", {
            className: "mt-3 grid grid-cols-3 gap-2",
            children: Mb.map(C => i.jsxs("button", {
              type: "button",
              "aria-pressed": r.pic === C.id,
              onClick: () => m(N => ({
                ...N,
                pic: N.pic === C.id ? null : C.id
              })),
              className: xe("group cursor-pointer overflow-hidden rounded-xl border-2 text-xs font-bold transition-all hover:-translate-y-0.5", r.pic === C.id ? "border-gold" : "border-gold/25 hover:border-gold/70"),
              children: [i.jsx("img", {
                src: mt[C.id],
                alt: "",
                loading: "lazy",
                className: "aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-110"
              }), i.jsx("span", {
                className: "block bg-black/50 py-1",
                children: C.label
              })]
            }, C.id))
          }), r.pic && i.jsx("img", {
            src: mt[r.pic],
            alt: "Cave picture for ideas",
            className: "anim-pop mt-3 w-full rounded-xl border border-gold/40"
          })]
        }), i.jsxs("details", {
          className: "panel-soft group p-4",
          children: [i.jsx("summary", {
            className: "cursor-pointer font-bold marker:text-gold",
            children: "📄 Show a model report"
          }), i.jsx("p", {
            className: "mt-3 font-display leading-relaxed text-parchment/90",
            children: "My favourite cave was the Cave of Hands. It was dark but warm. There was a small fire near the entrance. There were red paintings of horses on the wall. There were two bowls and a bone flute on the floor. There wasn’t a necklace, but I liked the cave because it was so quiet."
          })]
        })]
      })]
    }), x && i.jsx(Pt, {
      id: "hw1",
      score: u.hw1.score,
      max: u.hw1.max,
      message: "Your report about a favourite cave is handed in. It will look great on the museum wall!",
      onReplay: y
    })]
  })
}
const xa = [{
    id: "e1",
    bad: "There were a fire in the cave.",
    ok: ["there was a fire in the cave"],
    hint: "One fire — was or were?",
    fixed: "There was a fire in the cave."
  }, {
    id: "e2",
    bad: "There was two bowls on the floor.",
    ok: ["there were two bowls on the floor"],
    hint: "How many bowls? Two!",
    fixed: "There were two bowls on the floor."
  }, {
    id: "e3",
    bad: "There wasn’t any paintings on the wall.",
    ok: ["there weren't any paintings on the wall"],
    hint: "Paintings = many things, even in a negative sentence.",
    fixed: "There weren’t any paintings on the wall."
  }, {
    id: "e4",
    bad: "Was there any tools in the cave?",
    ok: ["were there any tools in the cave"],
    hint: "Tools are many things — change the first word.",
    fixed: "Were there any tools in the cave?"
  }, {
    id: "e5",
    bad: "Were there a bone flute?",
    ok: ["was there a bone flute"],
    hint: "A bone flute = one thing.",
    fixed: "Was there a bone flute?"
  }, {
    id: "e6",
    context: "Were there any necklaces?",
    bad: "Yes, there was.",
    ok: ["yes there were"],
    hint: "The question has Were — and the answer says yes.",
    fixed: "Yes, there were."
  }, {
    id: "e7",
    bad: "There weren’t a sculpture in the cave.",
    ok: ["there wasn't a sculpture in the cave"],
    hint: "One sculpture — negative.",
    fixed: "There wasn’t a sculpture in the cave."
  }, {
    id: "e8",
    bad: "There was many animals on the wall.",
    ok: ["there were many animals on the wall"],
    hint: "Many animals → …",
    fixed: "There were many animals on the wall."
  }],
  zi = u => hb(u).replace(/[,;:]/g, "");

function Eb() {
  const {
    results: u,
    complete: f,
    uncomplete: d
  } = Ye(), [r, m] = Tt("hw2", {}), [b, A] = ae.useState(null), H = xa.filter(N => r[N.id]?.pts !== null && r[N.id]?.pts !== void 0).length, x = xa.reduce((N, L) => N + (r[L.id]?.pts ?? 0), 0), p = H === xa.length;
  ae.useEffect(() => {
    p && !u.hw2 && f("hw2", x, xa.length * 2)
  }, [p, u.hw2, f, x]);
  const O = (N, L) => m(q => ({
      ...q,
      [N]: {
        tries: q[N]?.tries ?? 0,
        pts: q[N]?.pts ?? null,
        value: L
      }
    })),
    y = N => {
      const L = r[N.id] ?? {
        tries: 0,
        pts: null
      };
      if (L.pts !== null) return;
      const q = L.value ?? N.bad;
      if (zi(q) === zi(N.bad)) {
        A(N.id);
        return
      }
      A(null), N.ok.some(D => zi(D) === zi(q)) ? m(D => ({
        ...D,
        [N.id]: {
          value: q,
          tries: L.tries,
          pts: L.tries === 0 ? 2 : 1
        }
      })) : L.tries + 1 >= 2 ? m(D => ({
        ...D,
        [N.id]: {
          value: N.fixed,
          tries: L.tries + 1,
          pts: 0
        }
      })) : m(D => ({
        ...D,
        [N.id]: {
          value: q,
          tries: L.tries + 1,
          pts: null
        }
      }))
    },
    C = () => {
      m({}), A(null), d("hw2")
    };
  return i.jsxs(Gt, {
    area: "hw",
    no: 2,
    tag: "Grammar · Error correction",
    title: "Fix the Broken Files",
    intro: i.jsxs(i.Fragment, {
      children: ["Aunt Daisy’s computer made ", i.jsx("b", {
        children: "8 mistakes"
      }), " with ", i.jsx("i", {
        children: "there was / there were"
      }), ". Each sentence is already in the box —", i.jsx("b", {
        children: " change it"
      }), " so it is correct, then press ", i.jsx("b", {
        children: "Check"
      }), ". You have two tries for each file."]
    }),
    progress: {
      value: H,
      max: xa.length,
      label: "Files repaired"
    },
    children: [i.jsx("ol", {
      className: "space-y-4",
      children: xa.map((N, L) => {
        const q = r[N.id],
          ee = q?.pts ?? null,
          D = ee !== null;
        return i.jsx("li", {
          children: i.jsx("article", {
            className: xe("panel p-4 sm:p-5", D && "border-emerald-400/40"),
            children: i.jsxs("div", {
              className: "flex items-start gap-3",
              children: [i.jsxs("span", {
                className: "stamp mt-1 shrink-0",
                children: ["#", L + 1]
              }), i.jsxs("div", {
                className: "min-w-0 flex-1",
                children: [N.context && i.jsxs("p", {
                  className: "mb-1 text-sm text-parchment/75",
                  children: ["Question: ", i.jsxs("b", {
                    children: ["“", N.context, "”"]
                  })]
                }), i.jsx("p", {
                  className: "font-semibold text-rose-300 line-through decoration-2",
                  children: N.bad
                }), i.jsxs("div", {
                  className: "mt-3 flex flex-col gap-2.5 sm:flex-row",
                  children: [i.jsx("input", {
                    "aria-label": `Correct sentence ${L+1}`,
                    className: "field font-semibold",
                    value: q?.value ?? N.bad,
                    disabled: D,
                    onChange: K => O(N.id, K.target.value),
                    onKeyDown: K => K.key === "Enter" && y(N),
                    spellCheck: !1
                  }), i.jsx(fe, {
                    disabled: D,
                    onClick: () => y(N),
                    className: "sm:w-36",
                    children: D ? "✓ Fixed" : "Check"
                  })]
                }), i.jsxs("div", {
                  className: "mt-3 space-y-2",
                  "aria-live": "polite",
                  children: [b === N.id && !D && i.jsx(Ee, {
                    tone: "info",
                    children: "Change the sentence first — find the mistake and fix it!"
                  }), !D && (q?.tries ?? 0) === 1 && b !== N.id && i.jsxs(Ee, {
                    tone: "warn",
                    ruleId: "mistakes",
                    children: ["Almost — try once more! ", N.hint]
                  }), ee === 2 && i.jsx(Ee, {
                    tone: "good",
                    children: "Fixed on the first try! ✨"
                  }), ee === 1 && i.jsx(Ee, {
                    tone: "good",
                    children: "Repaired on the second try — well done!"
                  }), ee === 0 && i.jsxs(Ee, {
                    tone: "info",
                    ruleId: "mistakes",
                    children: ["No worries. The correct sentence is: ", i.jsx("b", {
                      children: N.fixed
                    }), " ", N.hint]
                  })]
                })]
              })]
            })
          })
        }, N.id)
      })
    }), p && i.jsx(Pt, {
      id: "hw2",
      score: x,
      max: xa.length * 2,
      message: "All the broken files are repaired. Your was / were is getting stronger!",
      onReplay: C
    })]
  })
}
const Ob = [{
    id: "fire",
    icon: "🔥",
    name: "fire",
    yes: !0,
    note: "1"
  }, {
    id: "bowls",
    icon: "🥣",
    name: "bowls",
    yes: !0,
    note: "3"
  }, {
    id: "paint",
    icon: "🎨",
    name: "paintings",
    yes: !0,
    note: "lots"
  }, {
    id: "sculpt",
    icon: "🗿",
    name: "sculpture",
    yes: !1,
    note: "—"
  }, {
    id: "neck",
    icon: "📿",
    name: "necklace",
    yes: !0,
    note: "1"
  }, {
    id: "tools",
    icon: "🪓",
    name: "tools",
    yes: !1,
    note: "—"
  }, {
    id: "flute",
    icon: "🦴",
    name: "bone flute",
    yes: !0,
    note: "1"
  }, {
    id: "people",
    icon: "🧑",
    name: "people",
    yes: !1,
    note: "—"
  }],
  Wl = [{
    id: "h1",
    prompt: "Was there a fire in the cave?",
    singular: !0,
    yes: !0
  }, {
    id: "h2",
    prompt: "Was there a sculpture in the cave?",
    singular: !0,
    yes: !1
  }, {
    id: "h3",
    prompt: "Were there any bowls?",
    singular: !1,
    yes: !0
  }, {
    id: "h4",
    prompt: "Were there any tools?",
    singular: !1,
    yes: !1
  }, {
    id: "h5",
    prompt: "Was there a bone flute?",
    singular: !0,
    yes: !0
  }, {
    id: "h6",
    prompt: "Were there any people in the cave?",
    singular: !1,
    yes: !1
  }, {
    id: "h7",
    prompt: "Were there any paintings on the wall?",
    singular: !1,
    yes: !0
  }, {
    id: "h8",
    prompt: "Was there a necklace?",
    singular: !0,
    yes: !0
  }],
  Zm = Wl.map(u => u.id);

function Db(u, f) {
  const d = u.singular ? "was" : "were",
    r = u.singular ? "wasn’t" : "weren’t",
    m = u.singular ? "were" : "was",
    b = u.singular ? "weren’t" : "wasn’t",
    A = u.yes ? `Yes, there ${d}.` : `No, there ${r}.`,
    H = u.yes ? `No, there ${r}.` : `Yes, there ${d}.`,
    x = u.yes ? `Yes, there ${m}.` : `No, there ${b}.`,
    p = [A, H, x],
    O = f % 3;
  return {
    correct: A,
    options: [...p.slice(O), ...p.slice(0, O)]
  }
}

function Qb() {
  const {
    results: u,
    complete: f,
    uncomplete: d
  } = Ye(), [r, m] = Tt("hw3", {}), b = Ui(r, Zm), A = Ci(r, Zm), H = b === Wl.length;
  ae.useEffect(() => {
    H && !u.hw3 && f("hw3", A, Wl.length * 2)
  }, [H, u.hw3, f, A]);
  const x = () => {
      m({}), d("hw3")
    },
    p = Wl.findIndex(y => r[y.id]?.pts === null || r[y.id]?.pts === void 0),
    O = p === -1 ? Wl.length : p + 1;
  return i.jsxs(Gt, {
    area: "hw",
    no: 3,
    tag: "Reading · Multiple choice",
    title: "The Field Notes Quiz",
    intro: i.jsxs(i.Fragment, {
      children: ["Aunt Daisy visited the ", i.jsx("b", {
        children: "Cave of the Blue Mushrooms"
      }), " and wrote a fact sheet. Read it, then choose the correct answer to each ", i.jsx("b", {
        children: "Was there…? / Were there…?"
      }), " question."]
    }),
    progress: {
      value: b,
      max: Wl.length,
      label: "Questions answered"
    },
    children: [i.jsxs("div", {
      className: "grid gap-6 lg:grid-cols-[minmax(280px,400px)_1fr] lg:items-start",
      children: [i.jsxs("aside", {
        className: "parchment rounded-3xl p-5 sm:p-6 lg:sticky lg:top-24",
        "aria-label": "Fact sheet",
        children: [i.jsx("p", {
          className: "font-stamp text-xs uppercase tracking-[0.2em] text-gold-deep",
          children: "Aunt Daisy’s field notes"
        }), i.jsx("h2", {
          className: "mt-1 font-display text-2xl font-extrabold leading-tight",
          children: "Cave of the Blue Mushrooms"
        }), i.jsx("p", {
          className: "text-sm italic text-ink/70",
          children: "What was in the cave when we visited?"
        }), i.jsxs("table", {
          className: "mt-4 w-full border-separate border-spacing-y-1.5 text-left",
          children: [i.jsx("thead", {
            children: i.jsxs("tr", {
              className: "font-stamp text-[0.68rem] uppercase tracking-widest text-ink/60",
              children: [i.jsx("th", {
                className: "pb-1 pl-2",
                children: "Thing"
              }), i.jsx("th", {
                className: "pb-1 text-center",
                children: "Yes / No"
              }), i.jsx("th", {
                className: "pb-1 pr-2 text-right",
                children: "How many?"
              })]
            })
          }), i.jsx("tbody", {
            children: Ob.map(y => i.jsxs("tr", {
              className: "bg-white/55 font-semibold",
              children: [i.jsxs("td", {
                className: "rounded-l-lg py-2 pl-2",
                children: [i.jsx("span", {
                  "aria-hidden": !0,
                  className: "mr-1.5",
                  children: y.icon
                }), y.name]
              }), i.jsx("td", {
                className: "text-center text-xl",
                "aria-label": y.yes ? "yes" : "no",
                children: y.yes ? "✅" : "❌"
              }), i.jsx("td", {
                className: xe("rounded-r-lg pr-2 text-right font-stamp", !y.yes && "text-ink/40"),
                children: y.note
              })]
            }, y.id))
          })]
        })]
      }), i.jsxs("div", {
        className: "space-y-5",
        children: [i.jsxs(Ee, {
          ruleId: "answers",
          children: ["Look at the table: is there a ✅ or a ❌? Is it ", i.jsx("b", {
            children: "one"
          }), " thing or ", i.jsx("b", {
            children: "many"
          }), "? Then choose the short answer."]
        }), Wl.slice(0, O).map((y, C) => {
          const N = Db(y, C);
          return i.jsx(Mi, {
            index: C + 1,
            cols: 3,
            prompt: y.prompt,
            options: N.options,
            correct: N.correct,
            state: r[y.id],
            onPick: L => m(q => ({
              ...q,
              [y.id]: Xi(q[y.id], L, N.correct)
            })),
            hint: "Check the fact sheet: ✅ or ❌? One thing or many?",
            why: y.singular ? "One thing → was / wasn’t." : "Many things → were / weren’t.",
            ruleId: "answers"
          }, y.id)
        })]
      })]
    }), H && i.jsx(Pt, {
      id: "hw3",
      score: A,
      max: Wl.length * 2,
      message: "You read the field notes carefully and answered every question. Great analysing!",
      onReplay: x
    })]
  })
}
const or = {
    a: "was",
    b: "was",
    c: "was",
    d: "were",
    e: "was",
    f: "were",
    g: "weren’t",
    h: "wasn’t"
  },
  Bl = Object.keys(or),
  qb = ["This picture shows a cave from long ago. In the middle, there ", {
    g: "a"
  }, " a big stone sculpture of a mammoth. On the back wall, there ", {
    g: "b"
  }, " a painting of a bison and a deer. On the right, there ", {
    g: "c"
  }, " a small fire, and next to it there ", {
    g: "d"
  }, " four clay bowls. On the left, there ", {
    g: "e"
  }, " a necklace made of animal teeth. There ", {
    g: "f"
  }, " stone tools on a flat rock, and a bone flute lay on a fur rug. There ", {
    g: "g"
  }, " any people in the cave, so it was very quiet. There ", {
    g: "h"
  }, " a window, but soft blue light came from the entrance."],
  Lb = ["was", "were", "wasn’t", "weren’t"],
  Im = {
    vals: {},
    pts: {},
    bad: {},
    checks: 0
  };

function Fb() {
  const {
    results: u,
    complete: f,
    uncomplete: d
  } = Ye(), [r, m] = Tt("hw4", Im), b = Bl.every(y => r.vals[y]), A = !!u.hw4, H = Bl.filter(y => r.bad[y]).length, x = () => {
    const y = {
        ...r.vals
      },
      C = {
        ...r.pts
      },
      N = {},
      L = r.checks === 0;
    for (const q of Bl) q in C || (y[q] === or[q] ? C[q] = L ? 2 : 1 : L ? N[q] = !0 : (y[q] = or[q], C[q] = 0));
    m({
      vals: y,
      pts: C,
      bad: N,
      checks: r.checks + 1
    }), Bl.every(q => q in C) && f("hw4", Bl.reduce((q, ee) => q + C[ee], 0), Bl.length * 2)
  }, p = () => {
    m(Im), d("hw4")
  }, O = (y, C) => m(N => ({
    ...N,
    vals: {
      ...N.vals,
      [y]: C
    },
    bad: {
      ...N.bad,
      [y]: !1
    }
  }));
  return i.jsxs(Gt, {
    area: "hw",
    no: 4,
    tag: "Gap-fill · Model text",
    title: "Describe the Picture",
    intro: i.jsxs(i.Fragment, {
      children: ["Here is a ", i.jsx("b", {
        children: "new cave"
      }), " and a model description of it. Look at the picture and choose ", i.jsx("b", {
        children: "was, were, wasn’t"
      }), " or", " ", i.jsx("b", {
        children: "weren’t"
      }), " for each gap. After ", i.jsx("b", {
        children: "Check"
      }), " you get one more try."]
    }),
    progress: {
      value: Object.keys(r.pts).length,
      max: Bl.length,
      label: "Gaps completed"
    },
    children: [i.jsxs("div", {
      className: "grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-start",
      children: [i.jsx("div", {
        className: "panel overflow-hidden p-2 sm:p-3 lg:sticky lg:top-24",
        children: i.jsx("img", {
          src: mt.cave3,
          alt: "A cave with a large stone mammoth sculpture in the middle, a bison and deer painting on the back wall, a small fire and four clay bowls on the right, a tooth necklace on a stick on the left, stone tools on a flat rock and a bone flute on a fur rug.",
          className: "block w-full rounded-2xl"
        })
      }), i.jsxs("div", {
        className: "space-y-5",
        children: [i.jsxs("section", {
          className: "parchment rounded-3xl p-5 sm:p-7",
          "aria-label": "Model text with gaps",
          children: [i.jsx("p", {
            className: "font-stamp text-xs uppercase tracking-[0.2em] text-gold-deep",
            children: "Model description"
          }), i.jsx("p", {
            className: "mt-3 font-display text-[1.08rem] font-semibold leading-[2.5] sm:text-[1.15rem]",
            children: qb.map((y, C) => typeof y == "string" ? i.jsx(ae.Fragment, {
              children: y
            }, C) : i.jsxs("select", {
              className: "gap-select",
              "aria-label": `Gap ${Bl.indexOf(y.g)+1}`,
              value: r.vals[y.g] ?? "",
              disabled: y.g in r.pts,
              "data-state": y.g in r.pts ? "ok" : r.bad[y.g] ? "bad" : void 0,
              onChange: N => O(y.g, N.target.value),
              children: [i.jsx("option", {
                value: "",
                disabled: !0,
                children: "…"
              }), Lb.map(N => i.jsx("option", {
                value: N,
                children: N
              }, N))]
            }, C))
          })]
        }), i.jsxs("div", {
          "aria-live": "polite",
          className: "space-y-3",
          children: [r.checks === 0 && i.jsxs(Ee, {
            ruleId: "describe",
            children: ["Count the things in the picture: ", i.jsx("b", {
              children: "one"
            }), " → was, ", i.jsx("b", {
              children: "many"
            }), " → were. Negative sentences with ", i.jsx("i", {
              children: "any"
            }), " and many things use ", i.jsx("b", {
              children: "weren’t"
            }), "."]
          }), r.checks === 1 && !A && i.jsxs(Ee, {
            tone: "warn",
            ruleId: "mistakes",
            children: [H, " gap", H > 1 ? "s" : "", " need", H > 1 ? "" : "s", " another look (red). Look at the picture again — one or many? Positive or negative? Then press Check."]
          })]
        }), !A && i.jsx(fe, {
          size: "lg",
          className: "w-full",
          disabled: !b,
          onClick: x,
          children: b ? r.checks === 0 ? "Check my answers" : "Check again" : "Fill in all 8 gaps"
        })]
      })]
    }), A && i.jsx(Pt, {
      id: "hw4",
      score: u.hw4.score,
      max: u.hw4.max,
      message: "Your model description is complete. Now you can describe any cave picture in the past!",
      onReplay: p
    })]
  })
}
const ba = [{
    who: "ella",
    name: "Ella",
    facts: [{
      icon: "🔥",
      name: "a painting of a fire",
      yes: !0
    }, {
      icon: "🥣",
      name: "bowls",
      yes: !0
    }, {
      icon: "🗿",
      name: "a sculpture",
      yes: !0
    }],
    starters: ["In my favourite cave, there was", "There were", "There was also"]
  }, {
    who: "flo",
    name: "Flo",
    facts: [{
      icon: "🎶",
      name: "musical instruments",
      yes: !0
    }, {
      icon: "🔥",
      name: "a fire",
      yes: !1
    }, {
      icon: "🔪",
      name: "knives",
      yes: !0
    }],
    starters: ["In my favourite cave, there were", "There was", "There wasn’t a"]
  }, {
    who: "luke",
    name: "Luke",
    facts: [{
      icon: "📿",
      name: "a necklace",
      yes: !0
    }, {
      icon: "🗿",
      name: "a sculpture",
      yes: !1
    }, {
      icon: "🎶",
      name: "musical instruments",
      yes: !0
    }],
    starters: ["In my favourite cave, there was", "There were", "There wasn’t a"]
  }],
  Rm = {
    texts: {},
    pinned: {}
  };

function Kb() {
  const {
    results: u,
    complete: f,
    uncomplete: d
  } = Ye(), [r, m] = Tt("hw5", Rm), b = ba.filter(y => r.pinned[y.who] !== void 0).length, A = ba.reduce((y, C) => y + (r.pinned[C.who] ?? 0), 0), H = b === ba.length;
  ae.useEffect(() => {
    H && !u.hw5 && f("hw5", A, ba.length * 2)
  }, [H, u.hw5, f, A]);
  const x = y => {
      const C = Hi(r.texts[y] ?? ""),
        N = (C.sentences.length >= 2 && C.target >= 1 ? 1 : 0) + (C.hasNeg ? 1 : 0);
      m(L => ({
        ...L,
        pinned: {
          ...L.pinned,
          [y]: N
        }
      }))
    },
    p = y => m(C => {
      const {
        [y]: N, ...L
      } = C.pinned;
      return {
        ...C,
        pinned: L
      }
    }),
    O = () => {
      m(Rm), d("hw5")
    };
  return i.jsxs(Gt, {
    area: "hw",
    no: 5,
    tag: "Writing · 3 short notes",
    title: "Notes from Ella, Flo & Luke",
    intro: i.jsxs(i.Fragment, {
      children: ["The children left ", i.jsx("b", {
        children: "three notes"
      }), " for Aunt Daisy, but the ink froze! Write each note for them: ", i.jsx("b", {
        children: "2–3 sentences"
      }), "about what ", i.jsx("b", {
        children: "was"
      }), " in their cave — and what ", i.jsx("b", {
        children: "wasn’t"
      }), " (✅ = there, ❌ = not there)."]
    }),
    progress: {
      value: b,
      max: ba.length,
      label: "Notes pinned"
    },
    children: [i.jsx("div", {
      className: "grid gap-6 lg:grid-cols-3",
      children: ba.map((y, C) => {
        const N = r.texts[y.who] ?? "",
          L = Hi(N),
          q = r.pinned[y.who] !== void 0,
          ee = L.sentences.length >= 2 && L.target >= 1,
          D = L.warnings[0];
        return i.jsxs("article", {
          className: xe("panel flex flex-col gap-4 p-5", q && "border-emerald-400/40"),
          children: [i.jsxs("div", {
            className: "flex items-center gap-3",
            children: [i.jsx(Pl, {
              who: y.who,
              className: "size-14"
            }), i.jsxs("div", {
              children: [i.jsxs("p", {
                className: "font-stamp text-xs uppercase tracking-[0.18em] text-ice",
                children: ["Note ", C + 1]
              }), i.jsxs("h2", {
                className: "font-display text-xl font-extrabold",
                children: ["From ", y.name]
              })]
            })]
          }), i.jsx("ul", {
            className: "flex flex-wrap gap-2",
            "aria-label": `${y.name}’s cave`,
            children: y.facts.map(K => i.jsxs("li", {
              className: xe("chip", K.yes ? "border-emerald-400/50 bg-emerald-400/10" : "border-rose-400/50 bg-rose-400/10 text-parchment/80"),
              children: [K.yes ? "✅" : "❌", " ", K.icon, " ", K.name]
            }, K.name))
          }), q ? i.jsxs("div", {
            className: "anim-pop parchment relative -rotate-1 rounded-2xl p-4",
            children: [i.jsx("span", {
              className: "absolute -top-3 left-1/2 -translate-x-1/2 text-2xl drop-shadow",
              "aria-hidden": !0,
              children: "📌"
            }), i.jsx("p", {
              className: "font-stamp text-xs uppercase tracking-widest text-gold-deep",
              children: "Dear Aunt Daisy,"
            }), i.jsx("p", {
              className: "mt-2 whitespace-pre-line font-display font-semibold leading-relaxed",
              children: N.trim()
            }), i.jsxs("p", {
              className: "mt-2 text-right font-display italic",
              children: ["— ", y.name]
            })]
          }) : i.jsxs(i.Fragment, {
            children: [i.jsx(hr, {
              label: `Note from ${y.name}`,
              value: N,
              onChange: K => m(P => ({
                ...P,
                texts: {
                  ...P.texts,
                  [y.who]: K
                }
              })),
              starters: y.starters,
              placeholder: `In my cave, there ${y.who==="flo"?"were":"was"} …`,
              rows: 5
            }), i.jsx("div", {
              className: "text-sm",
              "aria-live": "polite",
              children: D ? i.jsxs("p", {
                className: "rounded-xl border border-amber-300/50 bg-amber-400/10 p-2.5",
                children: ["✏️ “", D.sentence, "” — ", D.msg]
              }) : i.jsxs("p", {
                className: "text-parchment/70",
                children: [L.sentences.length, " sentence", L.sentences.length === 1 ? "" : "s", " · ", L.hasNeg ? "✓ negative used" : "tip: add a negative (wasn’t / weren’t)"]
              })
            })]
          }), i.jsx(fe, {
            className: "mt-auto",
            variant: q ? "ghost" : "gold",
            disabled: !q && !ee,
            onClick: () => q ? p(y.who) : x(y.who),
            children: q ? "✎ Edit the note" : ee ? "📌 Pin the note" : "Write 2 sentences"
          })]
        }, y.who)
      })
    }), i.jsx("div", {
      className: "mt-5",
      children: i.jsxs(Ee, {
        ruleId: "describe",
        children: ["Each note is a tiny story: say what ", i.jsx("b", {
          children: "was"
        }), " there, then what ", i.jsx("b", {
          children: "wasn’t"
        }), ". Example: “There was a fire. There weren’t any bowls.”"]
      })
    }), H && i.jsx(Pt, {
      id: "hw5",
      score: A,
      max: ba.length * 2,
      message: "All three notes are pinned to the board. Aunt Daisy is smiling — you finished all the homework!",
      onReplay: O
    })]
  })
}

function Yb() {
  const [u, f] = ae.useState(0), d = ae.useCallback(() => {
    ix(), f(r => r + 1)
  }, []);
  ae.useEffect(() => {
    window.__fmqa = {
      slug: "frozen-museum-night",
      storage: FM_KEY,
      code: FM_CODE,
      audio: FM_AUDIO
    }
  }, []);
  return i.jsx(Zb, {
    onReset: d
  }, u)
}

function Zb({
  onReset: u
}) {
  const [f, d] = Tt("screen", "start"), [r, m] = Tt("hubTab", "class"), [b, A] = Tt("results", {}), [H, x] = ae.useState({
    open: !1,
    n: 0
  }), [p, O] = ae.useState(!1), y = ae.useCallback(K => {
    K === "hw" ? (m("hw"), d("hub")) : K === "hub" ? (m("class"), d("hub")) : d(K)
  }, [m, d]), C = ae.useCallback((K, P, M) => A(Y => ({
    ...Y,
    [K]: {
      score: P,
      max: M
    }
  })), [A]), N = ae.useCallback(K => A(P => {
    const {
      [K]: M, ...Y
    } = P;
    return Y
  }), [A]), L = ae.useCallback(K => x(P => ({
    open: !0,
    card: K,
    n: P.n + 1
  })), []), q = ae.useCallback(() => x(K => ({
    ...K,
    open: !1
  })), []), ee = ae.useMemo(() => ({
    screen: f,
    go: y,
    openRules: L,
    results: b,
    complete: C,
    uncomplete: N,
    hubTab: r,
    setHubTab: m,
    requestReset: () => O(!0)
  }), [f, y, L, b, C, N, r, m]);
  ae.useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "auto"
    })
  }, [f, r]);
  let D;
  switch (f) {
    case "start":
      D = i.jsx(fb, {});
      break;
    case "m1":
      D = i.jsx(jb, {});
      break;
    case "m2":
      D = i.jsx(Sb, {});
      break;
    case "m3":
      D = i.jsx(Cb, {});
      break;
    case "m4":
      D = i.jsx(Ub, {});
      break;
    case "m5":
      D = i.jsx(wb, {});
      break;
    case "vault":
      D = i.jsx(Ab, {});
      break;
    case "hw1":
      D = i.jsx(kb, {});
      break;
    case "hw2":
      D = i.jsx(Eb, {});
      break;
    case "hw3":
      D = i.jsx(Qb, {});
      break;
    case "hw4":
      D = i.jsx(Fb, {});
      break;
    case "hw5":
      D = i.jsx(Kb, {});
      break;
    case "results":
      D = i.jsx(mb, {});
      break;
    default:
      D = i.jsx(db, {})
  }
  return i.jsxs(Bm.Provider, {
    value: ee,
    children: [i.jsx("div", {
      className: "stage",
      style: {
        backgroundImage: `url(${mt.hall})`
      },
      "aria-hidden": !0
    }), i.jsx("div", {
      className: "stage-shade",
      "aria-hidden": !0
    }), i.jsx(cx, {}), i.jsxs("div", {
      className: "relative z-10 flex min-h-svh flex-col",
      children: [i.jsx(eb, {}), i.jsx("main", {
        className: "flex-1",
        children: D
      }), i.jsxs("footer", {
        className: "border-t border-gold/10 px-4 py-6 text-center text-sm text-parchment/60",
        children: [i.jsx("p", {
          className: "font-stamp uppercase tracking-[0.18em]",
          children: "The Frozen Museum Night · Academy Stars 3 · Unit 8 · Lesson 6"
        }), i.jsx("p", {
          className: "mt-1",
          children: "Your answers and progress are saved on this device."
        })]
      })]
    }), i.jsx(rb, {
      open: H.open,
      cardId: H.card,
      nonce: H.n,
      onClose: q
    }), i.jsx(tb, {
      open: p,
      title: "Начать заново?",
      text: "Весь прогресс, ответы, баллы и домашние задания на этом устройстве будут удалены. Аудио остановится, карточки заново перемешаются, и урок начнётся сначала.",
      confirmLabel: "Да, начать заново",
      onCancel: () => O(!1),
      onConfirm: () => {
        O(!1), u()
      }
    })]
  })
}
Wg.createRoot(document.getElementById("root")).render(i.jsx(ae.StrictMode, {
  children: i.jsx(Yb, {})
}));