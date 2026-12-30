// Copyright (c) 2026 The Stdlib Authors. License is Apache-2.0: http://www.apache.org/licenses/LICENSE-2.0
/// <reference types="./index.d.ts" />
import{REGEXP as t}from"https://cdn.jsdelivr.net/gh/stdlib-js/regexp-utf16-surrogate-pair@v0.2.3-esm/index.mjs";var r=/[\uDC00-\uDFFF]/,e=/[\uD800-\uDBFF]/;function s(s,i){var u,n,f,a,g,o;if(u=s.length,n="",g=0,""===s||0===i)return"";if(1===i)return s=s.substring(u-2,u),t.test(s)?s:s[s.length-1];for(o=u-1;o>=0;o--){if(n=(f=s[o])+n,g+=1,r.test(f)){if(0===o)break;a=s[o-1],e.test(a)&&(n=a+n,o-=1)}if(g===i)break}return n}export{s as default};
//# sourceMappingURL=index.mjs.map
