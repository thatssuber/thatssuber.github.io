/* That's Suber: small page runtime. Preact 10.26.4 (MIT, github.com/preactjs/preact) is included below. */
!function(n,t){"object"==typeof exports&&"undefined"!=typeof module?t(exports):"function"==typeof define&&define.amd?define(["exports"],t):t((n||self).preact={})}(this,function(n){var t,i,e,r,f,o,u,c,s,a,h,p,l,y="http://www.w3.org/2000/svg",v="http://www.w3.org/1999/xhtml",d=null,w=void 0,g={},_=[],b=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,m=Array.isArray;function k(n,t){for(var i in t)n[i]=t[i];return n}function x(n){n&&n.parentNode&&n.parentNode.removeChild(n)}function S(n,i,e){var r,f,o,u={};for(o in i)"key"==o?r=i[o]:"ref"==o?f=i[o]:u[o]=i[o];if(arguments.length>2&&(u.children=arguments.length>3?t.call(arguments,2):e),"function"==typeof n&&n.defaultProps!=d)for(o in n.defaultProps)u[o]===w&&(u[o]=n.defaultProps[o]);return M(n,u,r,f,d)}function M(n,t,r,f,o){var u={type:n,props:t,key:r,ref:f,__k:d,__:d,__b:0,__e:d,__c:d,constructor:w,__v:o==d?++e:o,__i:-1,__u:0};return o==d&&i.vnode!=d&&i.vnode(u),u}function T(n){return n.children}function $(n,t){this.props=n,this.context=t}function C(n,t){if(t==d)return n.__?C(n.__,n.__i+1):d;for(var i;t<n.__k.length;t++)if((i=n.__k[t])!=d&&i.__e!=d)return i.__e;return"function"==typeof n.type?C(n):d}function I(n){var t,i;if((n=n.__)!=d&&n.__c!=d){for(n.__e=n.__c.base=d,t=0;t<n.__k.length;t++)if((i=n.__k[t])!=d&&i.__e!=d){n.__e=n.__c.base=i.__e;break}return I(n)}}function P(n){(!n.__d&&(n.__d=!0)&&f.push(n)&&!j.__r++||o!==i.debounceRendering)&&((o=i.debounceRendering)||u)(j)}function j(){for(var n,t,e,r,o,u,s,a=1;f.length;)f.length>a&&f.sort(c),n=f.shift(),a=f.length,n.__d&&(e=void 0,o=(r=(t=n).__v).__e,u=[],s=[],t.__P&&((e=k({},r)).__v=r.__v+1,i.vnode&&i.vnode(e),V(t.__P,e,r,t.__n,t.__P.namespaceURI,32&r.__u?[o]:d,u,o==d?C(r):o,!!(32&r.__u),s),e.__v=r.__v,e.__.__k[e.__i]=e,q(u,e,s),e.__e!=o&&I(e)));j.__r=0}function A(n,t,i,e,r,f,o,u,c,s,a){var h,p,l,y,v,b,m=e&&e.__k||_,k=t.length;for(c=H(i,t,m,c,k),h=0;h<k;h++)(l=i.__k[h])!=d&&(p=-1===l.__i?g:m[l.__i]||g,l.__i=h,b=V(n,l,p,r,f,o,u,c,s,a),y=l.__e,l.ref&&p.ref!=l.ref&&(p.ref&&E(p.ref,d,l),a.push(l.ref,l.__c||y,l)),v==d&&y!=d&&(v=y),4&l.__u||p.__k===l.__k?c=L(l,c,n):"function"==typeof l.type&&b!==w?c=b:y&&(c=y.nextSibling),l.__u&=-7);return i.__e=v,c}function H(n,t,i,e,r){var f,o,u,c,s,a=i.length,h=a,p=0;for(n.__k=new Array(r),f=0;f<r;f++)(o=t[f])!=d&&"boolean"!=typeof o&&"function"!=typeof o?(c=f+p,(o=n.__k[f]="string"==typeof o||"number"==typeof o||"bigint"==typeof o||o.constructor==String?M(d,o,d,d,d):m(o)?M(T,{children:o},d,d,d):o.constructor===w&&o.__b>0?M(o.type,o.props,o.key,o.ref?o.ref:d,o.__v):o).__=n,o.__b=n.__b+1,s=o.__i=F(o,i,c,h),u=d,-1!==s&&(h--,(u=i[s])&&(u.__u|=2)),u==d||u.__v===d?(-1==s&&(r>a?p--:r<a&&p++),"function"!=typeof o.type&&(o.__u|=4)):s!=c&&(s==c-1?p--:s==c+1?p++:(s>c?p--:p++,o.__u|=4))):n.__k[f]=d;if(h)for(f=0;f<a;f++)(u=i[f])!=d&&0==(2&u.__u)&&(u.__e==e&&(e=C(u)),G(u,u));return e}function L(n,t,i){var e,r;if("function"==typeof n.type){for(e=n.__k,r=0;e&&r<e.length;r++)e[r]&&(e[r].__=n,t=L(e[r],t,i));return t}n.__e!=t&&(t&&n.type&&!i.contains(t)&&(t=C(n)),i.insertBefore(n.__e,t||d),t=n.__e);do{t=t&&t.nextSibling}while(t!=d&&8==t.nodeType);return t}function F(n,t,i,e){var r,f,o=n.key,u=n.type,c=t[i];if(c===d&&null==n.key||c&&o==c.key&&u===c.type&&0==(2&c.__u))return i;if(e>(c!=d&&0==(2&c.__u)?1:0))for(r=i-1,f=i+1;r>=0||f<t.length;){if(r>=0){if((c=t[r])&&0==(2&c.__u)&&o==c.key&&u===c.type)return r;r--}if(f<t.length){if((c=t[f])&&0==(2&c.__u)&&o==c.key&&u===c.type)return f;f++}}return-1}function O(n,t,i){"-"==t[0]?n.setProperty(t,i==d?"":i):n[t]=i==d?"":"number"!=typeof i||b.test(t)?i:i+"px"}function z(n,t,i,e,r){var f;n:if("style"==t)if("string"==typeof i)n.style.cssText=i;else{if("string"==typeof e&&(n.style.cssText=e=""),e)for(t in e)i&&t in i||O(n.style,t,"");if(i)for(t in i)e&&i[t]===e[t]||O(n.style,t,i[t])}else if("o"==t[0]&&"n"==t[1])f=t!=(t=t.replace(s,"$1")),t=t.toLowerCase()in n||"onFocusOut"==t||"onFocusIn"==t?t.toLowerCase().slice(2):t.slice(2),n.l||(n.l={}),n.l[t+f]=i,i?e?i.t=e.t:(i.t=a,n.addEventListener(t,f?p:h,f)):n.removeEventListener(t,f?p:h,f);else{if(r==y)t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if("width"!=t&&"height"!=t&&"href"!=t&&"list"!=t&&"form"!=t&&"tabIndex"!=t&&"download"!=t&&"rowSpan"!=t&&"colSpan"!=t&&"role"!=t&&"popover"!=t&&t in n)try{n[t]=i==d?"":i;break n}catch(n){}"function"==typeof i||(i==d||!1===i&&"-"!=t[4]?n.removeAttribute(t):n.setAttribute(t,"popover"==t&&1==i?"":i))}}function N(n){return function(t){if(this.l){var e=this.l[t.type+n];if(t.i==d)t.i=a++;else if(t.i<e.t)return;return e(i.event?i.event(t):t)}}}function V(n,t,e,r,f,o,u,c,s,a){var h,p,l,y,v,g,_,b,S,M,C,I,P,j,H,L,F,O=t.type;if(t.constructor!==w)return d;128&e.__u&&(s=!!(32&e.__u),o=[c=t.__e=e.__e]),(h=i.__b)&&h(t);n:if("function"==typeof O)try{if(b=t.props,S="prototype"in O&&O.prototype.render,M=(h=O.contextType)&&r[h.__c],C=h?M?M.props.value:h.__:r,e.__c?_=(p=t.__c=e.__c).__=p.__E:(S?t.__c=p=new O(b,C):(t.__c=p=new $(b,C),p.constructor=O,p.render=J),M&&M.sub(p),p.props=b,p.state||(p.state={}),p.context=C,p.__n=r,l=p.__d=!0,p.__h=[],p._sb=[]),S&&p.__s==d&&(p.__s=p.state),S&&O.getDerivedStateFromProps!=d&&(p.__s==p.state&&(p.__s=k({},p.__s)),k(p.__s,O.getDerivedStateFromProps(b,p.__s))),y=p.props,v=p.state,p.__v=t,l)S&&O.getDerivedStateFromProps==d&&p.componentWillMount!=d&&p.componentWillMount(),S&&p.componentDidMount!=d&&p.__h.push(p.componentDidMount);else{if(S&&O.getDerivedStateFromProps==d&&b!==y&&p.componentWillReceiveProps!=d&&p.componentWillReceiveProps(b,C),!p.__e&&(p.shouldComponentUpdate!=d&&!1===p.shouldComponentUpdate(b,p.__s,C)||t.__v==e.__v)){for(t.__v!=e.__v&&(p.props=b,p.state=p.__s,p.__d=!1),t.__e=e.__e,t.__k=e.__k,t.__k.some(function(n){n&&(n.__=t)}),I=0;I<p._sb.length;I++)p.__h.push(p._sb[I]);p._sb=[],p.__h.length&&u.push(p);break n}p.componentWillUpdate!=d&&p.componentWillUpdate(b,p.__s,C),S&&p.componentDidUpdate!=d&&p.__h.push(function(){p.componentDidUpdate(y,v,g)})}if(p.context=C,p.props=b,p.__P=n,p.__e=!1,P=i.__r,j=0,S){for(p.state=p.__s,p.__d=!1,P&&P(t),h=p.render(p.props,p.state,p.context),H=0;H<p._sb.length;H++)p.__h.push(p._sb[H]);p._sb=[]}else do{p.__d=!1,P&&P(t),h=p.render(p.props,p.state,p.context),p.state=p.__s}while(p.__d&&++j<25);p.state=p.__s,p.getChildContext!=d&&(r=k(k({},r),p.getChildContext())),S&&!l&&p.getSnapshotBeforeUpdate!=d&&(g=p.getSnapshotBeforeUpdate(y,v)),L=h,h!=d&&h.type===T&&h.key==d&&(L=B(h.props.children)),c=A(n,m(L)?L:[L],t,e,r,f,o,u,c,s,a),p.base=t.__e,t.__u&=-161,p.__h.length&&u.push(p),_&&(p.__E=p.__=d)}catch(n){if(t.__v=d,s||o!=d)if(n.then){for(t.__u|=s?160:128;c&&8==c.nodeType&&c.nextSibling;)c=c.nextSibling;o[o.indexOf(c)]=d,t.__e=c}else for(F=o.length;F--;)x(o[F]);else t.__e=e.__e,t.__k=e.__k;i.__e(n,t,e)}else o==d&&t.__v==e.__v?(t.__k=e.__k,t.__e=e.__e):c=t.__e=D(e.__e,t,e,r,f,o,u,s,a);return(h=i.diffed)&&h(t),128&t.__u?void 0:c}function q(n,t,e){for(var r=0;r<e.length;r++)E(e[r],e[++r],e[++r]);i.__c&&i.__c(t,n),n.some(function(t){try{n=t.__h,t.__h=[],n.some(function(n){n.call(t)})}catch(n){i.__e(n,t.__v)}})}function B(n){return"object"!=typeof n||n==d?n:m(n)?n.map(B):k({},n)}function D(n,e,r,f,o,u,c,s,a){var h,p,l,_,b,k,S,M=r.props,T=e.props,$=e.type;if("svg"==$?o=y:"math"==$?o="http://www.w3.org/1998/Math/MathML":o||(o=v),u!=d)for(h=0;h<u.length;h++)if((b=u[h])&&"setAttribute"in b==!!$&&($?b.localName==$:3==b.nodeType)){n=b,u[h]=d;break}if(n==d){if($==d)return document.createTextNode(T);n=document.createElementNS(o,$,T.is&&T),s&&(i.__m&&i.__m(e,u),s=!1),u=d}if($===d)M===T||s&&n.data===T||(n.data=T);else{if(u=u&&t.call(n.childNodes),M=r.props||g,!s&&u!=d)for(M={},h=0;h<n.attributes.length;h++)M[(b=n.attributes[h]).name]=b.value;for(h in M)if(b=M[h],"children"==h);else if("dangerouslySetInnerHTML"==h)l=b;else if(!(h in T)){if("value"==h&&"defaultValue"in T||"checked"==h&&"defaultChecked"in T)continue;z(n,h,d,b,o)}for(h in T)b=T[h],"children"==h?_=b:"dangerouslySetInnerHTML"==h?p=b:"value"==h?k=b:"checked"==h?S=b:s&&"function"!=typeof b||M[h]===b||z(n,h,b,M[h],o);if(p)s||l&&(p.__html===l.__html||p.__html===n.innerHTML)||(n.innerHTML=p.__html),e.__k=[];else if(l&&(n.innerHTML=""),A("template"===e.type?n.content:n,m(_)?_:[_],e,r,f,"foreignObject"==$?v:o,u,c,u?u[0]:r.__k&&C(r,0),s,a),u!=d)for(h=u.length;h--;)x(u[h]);s||(h="value","progress"==$&&k==d?n.removeAttribute("value"):k!==w&&(k!==n[h]||"progress"==$&&!k||"option"==$&&k!==M[h])&&z(n,h,k,M[h],o),h="checked",S!==w&&S!==n[h]&&z(n,h,S,M[h],o))}return n}function E(n,t,e){try{if("function"==typeof n){var r="function"==typeof n.__u;r&&n.__u(),r&&t==d||(n.__u=n(t))}else n.current=t}catch(n){i.__e(n,e)}}function G(n,t,e){var r,f;if(i.unmount&&i.unmount(n),(r=n.ref)&&(r.current&&r.current!==n.__e||E(r,d,t)),(r=n.__c)!=d){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(n){i.__e(n,t)}r.base=r.__P=d}if(r=n.__k)for(f=0;f<r.length;f++)r[f]&&G(r[f],t,e||"function"!=typeof n.type);e||x(n.__e),n.__c=n.__=n.__e=w}function J(n,t,i){return this.constructor(n,i)}function K(n,e,r){var f,o,u,c;e==document&&(e=document.documentElement),i.__&&i.__(n,e),o=(f="function"==typeof r)?d:r&&r.__k||e.__k,u=[],c=[],V(e,n=(!f&&r||e).__k=S(T,d,[n]),o||g,g,e.namespaceURI,!f&&r?[r]:o?d:e.firstChild?t.call(e.childNodes):d,u,!f&&r?r:o?o.__e:e.firstChild,f,c),q(u,n,c)}t=_.slice,i={__e:function(n,t,i,e){for(var r,f,o;t=t.__;)if((r=t.__c)&&!r.__)try{if((f=r.constructor)&&f.getDerivedStateFromError!=d&&(r.setState(f.getDerivedStateFromError(n)),o=r.__d),r.componentDidCatch!=d&&(r.componentDidCatch(n,e||{}),o=r.__d),o)return r.__E=r}catch(t){n=t}throw n}},e=0,r=function(n){return n!=d&&n.constructor==w},$.prototype.setState=function(n,t){var i;i=this.__s!=d&&this.__s!==this.state?this.__s:this.__s=k({},this.state),"function"==typeof n&&(n=n(k({},i),this.props)),n&&k(i,n),n!=d&&this.__v&&(t&&this._sb.push(t),P(this))},$.prototype.forceUpdate=function(n){this.__v&&(this.__e=!0,n&&this.__h.push(n),P(this))},$.prototype.render=T,f=[],u="function"==typeof Promise?Promise.prototype.then.bind(Promise.resolve()):setTimeout,c=function(n,t){return n.__v.__b-t.__v.__b},j.__r=0,s=/(PointerCapture)$|Capture$/i,a=0,h=N(!1),p=N(!0),l=0,n.Component=$,n.Fragment=T,n.cloneElement=function(n,i,e){var r,f,o,u,c=k({},n.props);for(o in n.type&&n.type.defaultProps&&(u=n.type.defaultProps),i)"key"==o?r=i[o]:"ref"==o?f=i[o]:c[o]=i[o]===w&&u!==w?u[o]:i[o];return arguments.length>2&&(c.children=arguments.length>3?t.call(arguments,2):e),M(n.type,c,r||n.key,f||n.ref,d)},n.createContext=function(n){function t(n){var i,e;return this.getChildContext||(i=new Set,(e={})[t.__c]=this,this.getChildContext=function(){return e},this.componentWillUnmount=function(){i=d},this.shouldComponentUpdate=function(n){this.props.value!==n.value&&i.forEach(function(n){n.__e=!0,P(n)})},this.sub=function(n){i.add(n);var t=n.componentWillUnmount;n.componentWillUnmount=function(){i&&i.delete(n),t&&t.call(n)}}),n.children}return t.__c="__cC"+l++,t.__=n,t.Provider=t.__l=(t.Consumer=function(n,t){return n.children(t)}).contextType=t,t},n.createElement=S,n.createRef=function(){return{current:d}},n.h=S,n.hydrate=function n(t,i){K(t,i,n)},n.isValidElement=r,n.options=i,n.render=K,n.toChildArray=function n(t,i){return i=i||[],t==d||"boolean"==typeof t||(m(t)?t.some(function(t){n(t,i)}):i.push(t)),i}});

(function () {
  const { h, render, Component } = window.preact;
  const HOLE = /\{\{\s*([\w$.]+)\s*\}\}/g, ONE = /^\{\{\s*([\w$.]+)\s*\}\}$/;
  const read = (scope, path) => path === 'true' ? true : path === 'false' ? false : path.split('.').reduce((v, k) => (v == null ? v : v[k]), scope);
  const value = (text) => { const m = ONE.exec(text); if (m) return (s) => read(s, m[1]); if (!text.includes('{{')) return () => text; return (s) => text.replace(HOLE, (_, p) => { const v = read(s, p); return v == null ? '' : v; }); };
  const parts = {};
  const compile = (node) => {
    if (node.nodeType === 3) return value(node.data);
    if (node.nodeType !== 1) return () => null;
    const tag = node.localName, kids = [...node.childNodes].map(compile), inner = (s) => kids.map((k) => k(s)), at = {};
    for (const a of node.attributes) if (!a.name.startsWith('hint-')) at[a.name] = value(a.value);
    if (tag === 'sc-for') { const list = at.list, as = node.getAttribute('as'); return (s) => (list(s) || []).map((item) => inner({ ...s, [as]: item })); }
    if (tag === 'sc-if') return (s) => (at.value(s) ? inner(s) : null);
    const names = Object.keys(at), props = (s) => Object.fromEntries(names.map((n) => [n, at[n](s)]));
    if (tag === 'dc-import') return (s) => { const { name, ...rest } = props(s); return h(parts[name], rest); };
    return (s) => h(tag, props(s), inner(s));
  };
  window.Liquid = class extends Component {
    render() { const C = this.constructor; C.view = C.view || [...C.template.content.childNodes].map(compile); return h(window.preact.Fragment, null, C.view.map((v) => v(this.renderVals()))); }
  };
  window.Liquid.part = (name, C, html) => { C.template = document.createElement('template'); C.template.innerHTML = html; parts[name] = C; };
  window.Liquid.place = (el, name, props) => render(h(parts[name], props), el);
  const shut = (keep) => document.querySelectorAll('details.menu[open]').forEach((d) => { if (d !== keep) d.open = false; });
  document.addEventListener('click', (e) => shut(e.target.closest('details.menu')));
  document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; const d = document.querySelector('details.menu[open]'); if (d) { d.open = false; d.querySelector('summary').focus(); } });
  window.Liquid.start = (C) => { C.template = document.getElementById('page'); const root = document.getElementById('site'); root.textContent = ''; render(h(C), root); };
})();
(function () {
const FORMS = {
  triangle: { p: [[0, -60], [66, 46], [-66, 46]], r: 36, face: [0, 14] },
  play: { p: [[-46, -58], [66, 0], [-46, 58]], r: 34, face: [-20, -10] },
  phone: { p: [[-30, -72], [30, -72], [30, 62], [-30, 62]], r: 26, face: [0, -18] },
  square: { p: [[-52, -52], [52, -52], [52, 52], [-52, 52]], r: 32, face: [0, -12] }
};
const N = 90;
const distance = (pts, x, y) => {
  let d = 1e9, inside = true;
  pts.forEach(([ax, ay], i) => {
    const [bx, by] = pts[(i + 1) % pts.length], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay;
    const t = Math.max(0, Math.min(1, (wx * ex + wy * ey) / (ex * ex + ey * ey)));
    d = Math.min(d, Math.hypot(wx - ex * t, wy - ey * t));
    if (ex * wy - ey * wx < 0) inside = false;
  });
  return inside ? -d : d;
};
const radii = (form) => Array.from({ length: N }, (_, i) => {
  const a = i / N * Math.PI * 2;
  let lo = 0, hi = 160;
  for (let k = 0; k < 22; k++) { const m = (lo + hi) / 2; if (distance(form.p, Math.cos(a) * m, Math.sin(a) * m) < form.r) lo = m; else hi = m; }
  return lo;
});
const RAD = Object.fromEntries(Object.entries(FORMS).map(([k, f]) => [k, radii(f)]));
const outline = (rs) => {
  const p = rs.map((r, i) => [Math.cos(i / N * Math.PI * 2) * r, Math.sin(i / N * Math.PI * 2) * r]);
  const mid = (a, b) => `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`;
  return 'M' + mid(p[N - 1], p[0]) + p.map((q, i) => `Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${mid(q, p[(i + 1) % N])}`).join('') + 'Z';
};
class Component extends window.Liquid {
  constructor(props) {
    super(props);
    const s = FORMS[props.shape] ? props.shape : 'triangle';
    this.goal = s;
    this.r = RAD[s].slice(); this.v = this.r.map(() => 0);
    this.f = FORMS[s].face.slice(); this.look = [0, 0]; this.aim = [0, 0];
    this.first = outline(this.r); this.place = `translate(${this.f[0]} ${this.f[1]})`;
    this.root = (el) => { this.el = el; };
  }
  componentDidMount() {
    this.calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.watch = (ev) => {
      if (!this.el || this.calm.matches) return;
      const b = this.el.getBoundingClientRect(), dx = ev.clientX - b.left - b.width / 2, dy = ev.clientY - b.top - b.height / 2, m = Math.hypot(dx, dy) || 1, k = Math.min(1, m / 60) * 7;
      this.aim = [dx / m * k, dy / m * k]; this.run();
    };
    window.addEventListener('pointermove', this.watch);
    this.blink = setInterval(() => {
      const eyes = this.el && this.el.children[2].children[0];
      if (!eyes || this.calm.matches) return;
      eyes.setAttribute('transform', 'scale(1 .12)');
      setTimeout(() => eyes.setAttribute('transform', 'scale(1 1)'), 130);
    }, 4300);
  }
  componentDidUpdate() { const s = this.props.shape || 'triangle'; if (s !== this.was) { this.was = s; this.become(s); } }
  componentWillUnmount() { window.removeEventListener('pointermove', this.watch); clearInterval(this.blink); cancelAnimationFrame(this.raf); }
  become(s) {
    if (!FORMS[s]) return;
    this.goal = s;
    if (!this.calm || !this.calm.matches) this.v = this.v.map((v, i) => v + Math.sin(i / N * Math.PI * 4) * 2.6);
    this.run();
  }
  run() {
    if (this.raf || !this.el) return;
    const step = () => {
      const to = RAD[this.goal], face = FORMS[this.goal].face, old = this.r.slice();
      let busy = 0;
      if (this.calm.matches) { this.r = to.slice(); this.f = face.slice(); }
      else this.r.forEach((r, i) => {
        const pull = (to[i] - r) * 0.028 + (old[(i + 1) % N] + old[(i + N - 1) % N] - 2 * r) * 0.16;
        this.v[i] = (this.v[i] + pull) * 0.9; this.r[i] = r + this.v[i];
        busy = Math.max(busy, Math.abs(this.v[i]));
      });
      [0, 1].forEach((k) => {
        this.f[k] += (face[k] - this.f[k]) * 0.06; this.look[k] += (this.aim[k] - this.look[k]) * 0.16;
        busy = Math.max(busy, Math.abs(face[k] - this.f[k]), Math.abs(this.aim[k] - this.look[k]));
      });
      const el = this.el;
      if (!el) { this.raf = 0; return; }
      el.children[1].setAttribute('d', outline(this.r));
      el.children[2].setAttribute('transform', `translate(${this.f[0].toFixed(2)} ${this.f[1].toFixed(2)})`);
      const eyes = el.children[2].children[0].children;
      [2, 3].forEach((n) => eyes[n].setAttribute('transform', `translate(${this.look[0].toFixed(2)} ${this.look[1].toFixed(2)})`));
      this.raf = busy > 0.03 ? requestAnimationFrame(step) : 0;
    };
    this.raf = requestAnimationFrame(step);
  }
  renderVals() {
    const flip = this.props.tone === 'white', hue = { green: '#17B26A', orange: '#FF7A2F', yellow: '#FFC928', pink: '#F02BB4', teal: '#2CC4B0' }[this.props.tone], home = this.props.shape || 'triangle';
    const next = { triangle: 'play', play: 'triangle', phone: 'square', square: 'phone' }[home];
    return {
      root: this.root, body: this.first, facePlace: this.place,
      ink: hue || (flip ? '#FFFFFF' : '#1D4BFF'), legs: this.props.tone === 'pink' ? '#8B3FD9' : this.props.tone === 'teal' ? '#FF5F52' : hue ? '#1D4BFF' : '#FF7A2F', mouth: hue ? '#0A1F5C' : flip ? '#1D4BFF' : '#FFFFFF', white: flip ? '#1D4BFF' : '#FFFFFF', pupil: flip ? '#FFFFFF' : '#0A1F5C',
      enter: () => this.become(next), leave: () => this.become(home)
    };
  }
}
window.Liquid.part('Mascot', Component, `<svg ref="{{ root }}" viewBox="-120 -112 240 244" role="img" aria-label="Subi, a smiling rounded triangle with two eyes and little legs" onPointerEnter="{{ enter }}" onPointerLeave="{{ leave }}" style="display: block; width: 100%; height: auto; overflow: visible">
<path d="M-28 50V114H-42M28 50V114H42" fill="none" stroke="{{ legs }}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="{{ body }}" fill="{{ ink }}"></path>
<g transform="{{ facePlace }}">
<g><circle cx="-23" cy="0" r="17" fill="{{ white }}"></circle><circle cx="23" cy="0" r="17" fill="{{ white }}"></circle><circle cx="-23" cy="0" r="8.5" fill="{{ pupil }}"></circle><circle cx="23" cy="0" r="8.5" fill="{{ pupil }}"></circle></g>
<path d="M-13 26Q0 40 13 26" fill="none" stroke="{{ mouth }}" stroke-width="7" stroke-linecap="round"></path>
</g>
</svg>`);
})();
