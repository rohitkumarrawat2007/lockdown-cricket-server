!function(e){function t(t){for(var n,c,i=t[0],u=t[1],f=t[2],s=0,d=[];s<i.length;s++)c=i[s],Object.prototype.hasOwnProperty.call(o,c)&&o[c]&&d.push(o[c][0]),o[c]=0;for(n in u)Object.prototype.hasOwnProperty.call(u,n)&&(e[n]=u[n]);for(l&&l(t);d.length;)d.shift()();return a.push.apply(a,f||[]),r()}function r(){for(var e,t=0;t<a.length;t++){for(var r=a[t],n=!0,i=1;i<r.length;i++){var u=r[i];0!==o[u]&&(n=!1)}n&&(a.splice(t--,1),e=c(c.s=r[0]))}return e}var n={},o={27:0},a=[];function c(t){if(n[t])return n[t].exports;var r=n[t]={i:t,l:!1,exports:{}};return e[t].call(r.exports,r,r.exports,c),r.l=!0,r.exports}c.e=function(e){var t=[],r=o[e];if(0!==r)if(r)t.push(r[2]);else{var n=new Promise((function(t,n){r=o[e]=[t,n]}));t.push(r[2]=n);var a,i=document.createElement("script");i.charset="utf-8",i.timeout=120,c.nc&&i.setAttribute("nonce",c.nc),i.src=function(e){return c.p+"static/js/"+({1:"Arcade",2:"CoinToss",3:"FAQ",4:"GameCreated",5:"GameResult",6:"Gameplay",7:"Home",8:"HowToPlay",9:"InteractiveTutorial",10:"JoinGame",11:"Leaderboard",12:"Login",13:"MyProfile",14:"Online",15:"Privacy",16:"Register",17:"SelectAvatar",18:"SelectOvers",19:"SelectPlayersnew",20:"SelectTeamnew",21:"SelectVenue",22:"Settings",23:"Solo",24:"VerifyEmail",25:"WatchVideo"}[e]||e)+"."+{1:"83faffed",2:"ddb649da",3:"cb325daf",4:"b921610b",5:"f7542d03",6:"36051f07",7:"dae77249",8:"4d0b822e",9:"d053f01b",10:"ca04646c",11:"8f19796c",12:"58265855",13:"cfe0afd9",14:"3b3b8bb3",15:"6c0ff66b",16:"7378f4bd",17:"933d9ebc",18:"ea448069",19:"a4748226",20:"44faf8e6",21:"1564157b",22:"00b0d942",23:"71566913",24:"84e7617a",25:"0c4231ff"}[e]+".chunk.js"}(e);var u=new Error;a=function(t){i.onerror=i.onload=null,clearTimeout(f);var r=o[e];if(0!==r){if(r){var n=t&&("load"===t.type?"missing":t.type),a=t&&t.target&&t.target.src;u.message="Loading chunk "+e+" failed.\n("+n+": "+a+")",u.name="ChunkLoadError",u.type=n,u.request=a,r[1](u)}o[e]=void 0}};var f=setTimeout((function(){a({type:"timeout",target:i})}),12e4);i.onerror=i.onload=a,document.head.appendChild(i)}return Promise.all(t)},c.m=e,c.c=n,c.d=function(e,t,r){c.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:r})},c.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},c.t=function(e,t){if(1&t&&(e=c(e)),8&t)return e;if(4&t&&"object"==typeof e&&e&&e.__esModule)return e;var r=Object.create(null);if(c.r(r),Object.defineProperty(r,"default",{enumerable:!0,value:e}),2&t&&"string"!=typeof e)for(var n in e)c.d(r,n,function(t){return e[t]}.bind(null,n));return r},c.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e};return c.d(t,"a",t),t},c.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},c.p="./",c.oe=function(e){throw console.error(e),e};var i=this.webpackJsonplockdowncricket=this.webpackJsonplockdowncricket||[],u=i.push.bind(i);i.push=t,i=i.slice();for(var f=0;f<i.length;f++)t(i[f]);var l=u;r()}([])
 
        
        function loadJS(path) {
            var script = document.createElement('script');
            script.src = path;
            script.type = 'text/javascript';
            document.body.appendChild(script);
          }
    loadJS("./static/js/vendor.61cf4309.chunk.js")
    loadJS("./static/js/main.6f92de0c.chunk.js")
    if (typeof Object.assign != 'function') {
        // Must be writable: true, enumerable: false, configurable: true
        Object.defineProperty(Object, "assign", {
          value: function assign(target, varArgs) { // .length of function is 2
            'use strict';
            if (target == null) { // TypeError if undefined or null
              throw new TypeError('Cannot convert undefined or null to object');
            }
      
            var to = Object(target);
      
            for (var index = 1; index < arguments.length; index++) {
              var nextSource = arguments[index];
      
              if (nextSource != null) { // Skip over if undefined or null
                for (var nextKey in nextSource) {
                  // Avoid bugs when hasOwnProperty is shadowed
                  if (Object.prototype.hasOwnProperty.call(nextSource, nextKey)) {
                    to[nextKey] = nextSource[nextKey];
                  }
                }
              }
            }
            return to;
          },
          writable: true,
          configurable: true
        });
      }