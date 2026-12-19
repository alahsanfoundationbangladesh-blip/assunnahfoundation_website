import{b as p}from"./react-BU3su7BP.js";var d={exports:{}},m={};/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h;function D(){if(h)return m;h=1;var n=p();function E(r,u){return r===u&&(r!==0||1/r===1/u)||r!==r&&u!==u}var V=typeof Object.is=="function"?Object.is:E,j=n.useSyncExternalStore,w=n.useRef,z=n.useEffect,M=n.useMemo,_=n.useDebugValue;return m.useSyncExternalStoreWithSelector=function(r,u,v,s,c){var t=w(null);if(t.current===null){var o={hasValue:!1,value:null};t.current=o}else o=t.current;t=M(function(){function S(e){if(!b){if(b=!0,a=e,e=s(e),c!==void 0&&o.hasValue){var i=o.value;if(c(i,e))return l=i}return l=e}if(i=l,V(a,e))return i;var W=s(e);return c!==void 0&&c(i,W)?(a=e,i):(a=e,l=W)}var b=!1,a,l,R=v===void 0?null:v;return[function(){return S(u())},R===null?void 0:function(){return S(R())}]},[u,v,s,c]);var f=j(r,t[0],t[1]);return z(function(){o.hasValue=!0,o.value=f},[f]),_(f),f},m}var y;function O(){return y||(y=1,d.exports=D()),d.exports}var q=O();export{q as w};
